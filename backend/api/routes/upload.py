import os
import re
import cloudinary
import cloudinary.uploader
from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from core.security import get_current_user

router = APIRouter(prefix="/upload", tags=["upload"])

# Configure Cloudinary using environment variables (loaded by main.py via dotenv)
cloudinary.config(
    cloud_name=os.getenv("CLOUDINARY_CLOUD_NAME"),
    api_key=os.getenv("CLOUDINARY_API_KEY"),
    api_secret=os.getenv("CLOUDINARY_API_SECRET"),
    secure=True
)


_ALLOWED_FOLDER_PREFIX = "moment-crafter/"


def _sanitize_user_folder(folder: str, uid: str) -> str:
    """Restrict uploads to a moment-crafter subfolder scoped by user UID."""
    clean = (folder or "").strip().strip("/")
    if not clean.startswith("moment-crafter") or ".." in clean:
        raise HTTPException(status_code=400, detail="Invalid upload folder.")
    # Prevent duplicate trailing uid if already appended
    if clean.endswith(f"/{uid}"):
        return clean
    return f"{clean}/{uid}"


def _extract_public_id(url: str) -> str | None:
    if not url or "res.cloudinary.com" not in url or "moment-crafter" not in url:
        return None
    match = re.search(r'/upload/(?:v\d+/)?(moment-crafter/[^.]+)', url)
    return match.group(1) if match else None


@router.post("/image")
async def upload_image(
    file: UploadFile = File(...),
    folder: str = "moment-crafter/user-moments",
    user: dict = Depends(get_current_user)
):
    """
    Accepts an image file, uploads it to a user-scoped folder in Cloudinary.
    """
    uid = user["uid"]
    target_folder = _sanitize_user_folder(folder, uid)

    # Basic content-type validation
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Only image files are accepted.")

    # 5 MB size limit
    contents = await file.read()
    if len(contents) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Image must be smaller than 5 MB.")

    try:
        result = cloudinary.uploader.upload(
            contents,
            folder=target_folder,
            resource_type="image",
            overwrite=False,
            unique_filename=True,
        )
        return {"url": result["secure_url"]}

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Cloudinary upload failed: {str(e)}")


@router.delete("/image")
async def delete_image(
    url: str,
    user: dict = Depends(get_current_user)
):
    """
    Deletes an image from Cloudinary using its URL.
    Only allows deletion if the URL belongs to the authenticated user's folder.
    """
    uid = user["uid"]
    public_id = _extract_public_id(url)
    if not public_id or f"/{uid}/" not in public_id:
        raise HTTPException(status_code=403, detail="Not authorised to delete this image.")
    delete_cloudinary_image(url)
    return {"status": "success", "message": "Image deleted if it existed"}


def delete_cloudinary_image(url: str):
    """
    Extracts the public_id from a Cloudinary URL and deletes it from Cloudinary.
    """
    public_id = _extract_public_id(url)
    if public_id:
        try:
            cloudinary.uploader.destroy(public_id)
            print(f"Deleted from Cloudinary: {public_id}")
        except Exception as e:
            print(f"Failed to delete {public_id} from Cloudinary: {e}")
