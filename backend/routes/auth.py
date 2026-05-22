from fastapi import APIRouter, HTTPException
from datetime import datetime, timezone
from passlib.context import CryptContext
from auth.google import verify_google_token
from auth.jwt import create_access_token
from auth.middleware import get_current_user
from database import users_collection
from models.user import UserCreate, UserLogin, GoogleAuthRequest, AdminLoginRequest
from services.profile_builder import create_default_profile
from config import ADMIN_PASSWORD
from fastapi import Depends

router = APIRouter(prefix="/auth", tags=["auth"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


@router.post("/google")
async def google_auth(request: GoogleAuthRequest):
    """Authenticate with Google OAuth token."""
    try:
        google_user = await verify_google_token(request.token)
    except ValueError as e:
        raise HTTPException(status_code=401, detail=str(e))
    
    # Check if user exists
    user = await users_collection.find_one({"google_id": google_user["google_id"]})
    
    if not user:
        # Create new user
        user_doc = {
            "google_id": google_user["google_id"],
            "email": google_user["email"],
            "name": google_user["name"],
            "picture": google_user["picture"],
            "auth_type": "google",
            "created_at": datetime.now(timezone.utc).isoformat(),
            "last_active": datetime.now(timezone.utc).isoformat(),
        }
        result = await users_collection.insert_one(user_doc)
        user_id = str(result.inserted_id)
        
        # Create default profile
        await create_default_profile(user_id)
    else:
        user_id = str(user["_id"])
        await users_collection.update_one(
            {"_id": user["_id"]},
            {"$set": {"last_active": datetime.now(timezone.utc).isoformat()}}
        )
    
    token = create_access_token({
        "user_id": user_id,
        "email": google_user["email"],
        "name": google_user["name"],
        "picture": google_user.get("picture", ""),
    })
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "email": google_user["email"],
            "name": google_user["name"],
            "picture": google_user.get("picture", ""),
        }
    }


@router.post("/register")
async def register(request: UserCreate):
    """Register with email and password."""
    # Check if email already exists
    existing = await users_collection.find_one({"email": request.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = pwd_context.hash(request.password)
    
    user_doc = {
        "email": request.email,
        "name": request.name,
        "password": hashed_password,
        "picture": "",
        "auth_type": "email",
        "created_at": datetime.now(timezone.utc).isoformat(),
        "last_active": datetime.now(timezone.utc).isoformat(),
    }
    
    result = await users_collection.insert_one(user_doc)
    user_id = str(result.inserted_id)
    
    # Create default profile
    await create_default_profile(user_id)
    
    token = create_access_token({
        "user_id": user_id,
        "email": request.email,
        "name": request.name,
        "picture": "",
    })
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "email": request.email,
            "name": request.name,
            "picture": "",
        }
    }


@router.post("/login")
async def login(request: UserLogin):
    """Login with email and password."""
    user = await users_collection.find_one({"email": request.email, "auth_type": "email"})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not pwd_context.verify(request.password, user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    user_id = str(user["_id"])
    
    await users_collection.update_one(
        {"_id": user["_id"]},
        {"$set": {"last_active": datetime.now(timezone.utc).isoformat()}}
    )
    
    token = create_access_token({
        "user_id": user_id,
        "email": user["email"],
        "name": user["name"],
        "picture": user.get("picture", ""),
    })
    
    return {
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "email": user["email"],
            "name": user["name"],
            "picture": user.get("picture", ""),
        }
    }


@router.get("/me")
async def get_me(current_user: dict = Depends(get_current_user)):
    """Get current user info from JWT."""
    return {
        "id": current_user["user_id"],
        "email": current_user["email"],
        "name": current_user["name"],
        "picture": current_user.get("picture", ""),
    }


@router.post("/admin/login")
async def admin_login(request: AdminLoginRequest):
    """Admin login with password."""
    if request.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Invalid admin password")
    
    token = create_access_token({
        "user_id": "admin",
        "email": "admin@careerguidance.ai",
        "name": "Admin",
        "is_admin": True,
    })
    
    return {
        "access_token": token,
        "token_type": "bearer",
    }
