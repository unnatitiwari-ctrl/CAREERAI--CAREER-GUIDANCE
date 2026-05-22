from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


class UserCreate(BaseModel):
    email: str
    password: str
    name: str


class UserLogin(BaseModel):
    email: str
    password: str


class GoogleAuthRequest(BaseModel):
    token: str


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    picture: Optional[str] = ""
    created_at: Optional[str] = None
    last_active: Optional[str] = None


class AdminLoginRequest(BaseModel):
    password: str
