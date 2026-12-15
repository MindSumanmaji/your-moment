import os
# Trigger reload
from fastapi import FastAPI, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
load_dotenv(override=True)  # Load .env and override existing variables

from api.routes import users, moments, upload, admin

# --- APP INITIALIZATION ---
app = FastAPI(title="MomentCrafter API")

# --- CORS SETTINGS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- REGISTER ROUTERS ---
app.include_router(users.router)
app.include_router(moments.router)
app.include_router(upload.router)
app.include_router(admin.router)

@app.get("/health")
def health():
    # Used by Render and Docker HEALTHCHECK (must remain open)
    return {"status": "ok", "service": "Moment Crafter API"}

@app.get("/config")
def get_config():
    """
    Returns public configuration values needed by the frontend.
    """
    return {
        "upiId": os.getenv("UPI_ID", "momentcrafter@upi")
    }

@app.get("/cron/keep-alive")
def keep_alive(x_cron_secret: str | None = Header(None)):
    """
    Endpoint for cron-job.org to keep the Render instance awake.
    Requires an X-Cron-Secret header that matches the CRON_SECRET_KEY env var.
    """
    expected_secret = os.getenv("CRON_SECRET_KEY")
    
    if not expected_secret:
        raise HTTPException(status_code=500, detail="CRON_SECRET_KEY not configured on server")
        
    if x_cron_secret != expected_secret:
        raise HTTPException(status_code=401, detail="Unauthorized cron request")
        
    return {"status": "awake", "message": "Instance kept alive successfully"}
