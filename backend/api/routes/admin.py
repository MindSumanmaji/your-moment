from fastapi import APIRouter, Depends, HTTPException, Body
from firebase_admin import firestore
from datetime import datetime, timezone
from core.security import get_current_admin
from pydantic import BaseModel

router = APIRouter(prefix="/admin", tags=["admin"])
db = firestore.client()

import firebase_admin
from firebase_admin import auth as firebase_auth

class SeedAdminPayload(BaseModel):
    email: str
    password: str

@router.post("/seed")
async def seed_admin_endpoint(payload: SeedAdminPayload, admin: dict = Depends(get_current_admin)):
    """
    Seed the admin user into Firebase Auth and Firestore.
    """
    try:
        # Check if user already exists in Auth
        user = firebase_auth.get_user_by_email(payload.email)
        uid = user.uid
        firebase_auth.set_custom_user_claims(uid, {"admin": True})
        msg = f"Admin user already exists with UID: {uid} (Custom claims updated)"
    except firebase_admin.auth.UserNotFoundError:
        try:
            user = firebase_auth.create_user(
                email=payload.email,
                password=payload.password,
                email_verified=True,
                display_name="MomentCrafter Admin"
            )
            uid = user.uid
            firebase_auth.set_custom_user_claims(uid, {"admin": True})
            msg = f"Admin user created successfully! UID: {uid} (Custom claims set)"
        except Exception as e:
            raise HTTPException(status_code=500, detail=str(e))
            
    # Ensure Firestore document exists
    try:
        user_ref = db.collection("users").document(uid)
        user_doc = user_ref.get()
        if not user_doc.exists:
            user_ref.set({
                "email": payload.email,
                "displayName": "MomentCrafter Admin",
                "role": "admin",
                "wishbits": 0,
                "createdAt": datetime.now(timezone.utc)
            })
            msg += " (Firestore document created)"
        else:
            # Just ensure role is admin
            user_ref.update({"role": "admin"})
            msg += " (Firestore document updated)"
            
        return {
            "status": "success", 
            "message": msg,
            "email": payload.email
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Firestore error: {str(e)}")

@router.get("/transactions")
async def get_transactions(admin: dict = Depends(get_current_admin)):
    """
    Fetch all transactions using a collection group query to find them inside user subcollections.
    """
    try:
        # Fetch only WISHBIT_PURCHASE transactions to save read costs
        docs = db.collection_group("transactions").where("category", "==", "WISHBIT_PURCHASE").stream()
        
        transactions = []
        user_cache = {}
        
        for doc in docs:
            t_data = doc.to_dict()
            t_data["id"] = doc.id
            
            # Extract userId from the document path
            parent_ref = doc.reference.parent.parent
            user_id = parent_ref.id if parent_ref else "unknown"
            t_data["userId"] = user_id
                
            # Normalize status to lowercase for the frontend
            status = str(t_data.get("status", "")).lower()
            
            # Skip transactions that are already approved or rejected
            if status != "pending":
                continue
                
            t_data["status"] = status
            
            # Fetch user details
            if user_id != "unknown":
                if user_id not in user_cache:
                    user_doc = db.collection("users").document(user_id).get()
                    if user_doc.exists:
                        u_data = user_doc.to_dict()
                        user_cache[user_id] = {
                            "name": u_data.get("displayName", "Unknown User"),
                            "email": u_data.get("email", "No Email")
                        }
                    else:
                        user_cache[user_id] = {"name": "Unknown User", "email": "No Email"}
                
                t_data["userName"] = user_cache[user_id]["name"]
                t_data["userEmail"] = user_cache[user_id]["email"]
            else:
                t_data["userName"] = "Unknown User"
                t_data["userEmail"] = "No Email"
            
            # Extract price for frontend table (from metadata.pricePaid if exists)
            metadata = t_data.get("metadata", {})
            if "price" not in t_data:
                t_data["price"] = metadata.get("pricePaid", 0)
            
            # Handle timestamp correctly for python sorting
            ts = t_data.get("timestamp")
            if ts:
                # Firestore returns a DatetimeWithNanoseconds object
                t_data["_sort_time"] = getattr(ts, 'timestamp', lambda: 0)()
            else:
                t_data["_sort_time"] = 0
                
            # Flatten screenshotUrl
            if "screenshotUrl" not in t_data and "screenshotUrl" in metadata:
                t_data["screenshotUrl"] = metadata["screenshotUrl"]
                
            transactions.append(t_data)
            
        # Sort descending by timestamp in memory
        transactions.sort(key=lambda x: x["_sort_time"], reverse=True)
        
        # Remove the temporary sort key
        for t in transactions:
            t.pop("_sort_time", None)
            
        return {"status": "success", "data": transactions}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class ActionPayload(BaseModel):
    userId: str
    reason: str | None = None

@firestore.transactional
def approve_transaction_txn(transaction, txn_ref, user_ref):
    txn_doc = txn_ref.get(transaction=transaction)
    if not txn_doc.exists:
        raise HTTPException(status_code=404, detail="Transaction not found.")
        
    txn_data = txn_doc.to_dict()
    status = str(txn_data.get("status", "")).upper()
    
    if status != "PENDING":
        raise HTTPException(status_code=400, detail=f"Transaction is already {status}.")
        
    amount = txn_data.get("amount", 0)
    
    user_doc = user_ref.get(transaction=transaction)
    if not user_doc.exists:
        raise HTTPException(status_code=404, detail="User not found.")
        
    current_bits = user_doc.to_dict().get("wishbits", 0)
    new_bits = current_bits + amount
    
    # Update user
    transaction.update(user_ref, {"wishbits": new_bits})
    
    # Update transaction and remove screenshotUrl
    update_data = {
        "status": "SUCCESS",
        "updatedAt": datetime.now(timezone.utc)
    }
    
    # Check if there is a screenshotUrl in metadata
    metadata = txn_data.get("metadata", {})
    screenshot_url = metadata.get("screenshotUrl")
    if screenshot_url:
        from api.routes.upload import delete_cloudinary_image
        # Delete from Cloudinary
        delete_cloudinary_image(screenshot_url)
        # Delete field from Firestore
        from firebase_admin import firestore
        update_data["metadata.screenshotUrl"] = firestore.DELETE_FIELD
        
    transaction.update(txn_ref, update_data)
    
    return {"status": "success", "message": f"Approved {amount} wishbits.", "newBalance": new_bits}


@router.post("/transactions/{order_id}/approve")
async def approve_transaction(order_id: str, payload: ActionPayload, admin: dict = Depends(get_current_admin)):
    """
    Approve a pending transaction and credit wishbits.
    """
    if not payload.userId or payload.userId == "Unknown":
        raise HTTPException(status_code=400, detail="Invalid userId provided.")
        
    user_ref = db.collection("users").document(payload.userId)
    txn_ref = user_ref.collection("transactions").document(order_id)
    
    transaction = db.transaction()
    return approve_transaction_txn(transaction, txn_ref, user_ref)


@router.post("/transactions/{order_id}/reject")
async def reject_transaction(order_id: str, payload: ActionPayload, admin: dict = Depends(get_current_admin)):
    """
    Reject a pending transaction.
    """
    if not payload.userId or payload.userId == "Unknown":
        raise HTTPException(status_code=400, detail="Invalid userId provided.")
        
    txn_ref = db.collection("users").document(payload.userId).collection("transactions").document(order_id)
    txn_doc = txn_ref.get()
    
    if not txn_doc.exists:
        raise HTTPException(status_code=404, detail="Transaction not found.")
        
    status = str(txn_doc.to_dict().get("status", "")).upper()
    
    if status != "PENDING":
        raise HTTPException(status_code=400, detail=f"Transaction is already {status}.")
        
    update_data = {
        "status": "FAILED",
        "reason": payload.reason or "Rejected by admin",
        "updatedAt": datetime.now(timezone.utc)
    }
    
    # Check if there is a screenshotUrl in metadata
    metadata = txn_doc.to_dict().get("metadata", {})
    screenshot_url = metadata.get("screenshotUrl")
    if screenshot_url:
        from api.routes.upload import delete_cloudinary_image
        # Delete from Cloudinary
        delete_cloudinary_image(screenshot_url)
        # Delete field from Firestore
        from firebase_admin import firestore
        update_data["metadata.screenshotUrl"] = firestore.DELETE_FIELD
        
    txn_ref.update(update_data)
    
    return {"status": "success", "message": "Transaction rejected."}

# --- CONFIGURATION ROUTES ---

@router.get("/config")
async def get_all_config(admin: dict = Depends(get_current_admin)):
    """Fetch all admin configurations."""
    try:
        # 1. Global Settings
        settings_doc = db.collection("app_config").document("wishbit_settings").get()
        settings = settings_doc.to_dict() if settings_doc.exists else {}
        
        # 2. Packs
        packs_doc = db.collection("app_config").document("wishbit_packs").get()
        packs = packs_doc.to_dict().get("packs", []) if packs_doc.exists else []
        
        # 3. Templates Info
        templates = []
        t_docs = db.collection("templates_info").stream()
        for doc in t_docs:
            t_data = doc.to_dict()
            t_data["id"] = doc.id
            templates.append(t_data)
            
        return {
            "status": "success",
            "data": {
                "settings": settings,
                "packs": packs,
                "templates": templates
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class SettingsPayload(BaseModel):
    settings: dict

@router.put("/settings")
async def update_settings(payload: SettingsPayload, admin: dict = Depends(get_current_admin)):
    try:
        db.collection("app_config").document("wishbit_settings").set(payload.settings, merge=True)
        from api.routes.moments import invalidate_cache
        invalidate_cache()
        return {"status": "success", "message": "Settings updated"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class PacksPayload(BaseModel):
    packs: list

@router.put("/packs")
async def update_packs(payload: PacksPayload, admin: dict = Depends(get_current_admin)):
    try:
        db.collection("app_config").document("wishbit_packs").set({"packs": payload.packs})
        return {"status": "success", "message": "Packs updated"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class TemplateUpdate(BaseModel):
    id: str
    price: int

class TemplatesPayload(BaseModel):
    templates: list[TemplateUpdate]

@router.put("/templates")
async def update_templates(payload: TemplatesPayload, admin: dict = Depends(get_current_admin)):
    try:
        batch = db.batch()
        for t in payload.templates:
            t_ref = db.collection("templates_info").document(t.id)
            batch.set(t_ref, {"price": t.price}, merge=True)
        batch.commit()
        from api.routes.moments import invalidate_cache
        invalidate_cache()
        return {"status": "success", "message": "Templates updated"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
