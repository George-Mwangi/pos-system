# backend/app/api/users.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.user import User as UserModel
from app.schemas.user import UserPublic, UserBase
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
import os

SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-me")
ALGORITHM = "HS256"

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/token")
router = APIRouter(prefix="/users", tags=["users"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)) -> UserModel:
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    user = db.query(UserModel).filter(UserModel.username == username).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user

# Flexible permission check helper (not enforced globally yet)
def requires_min_level(min_level: int):
    def inner(current_user: UserModel = Depends(get_current_user)):
        # NOTE: higher number = more privileges. allow if user.role_level >= min_level
        if current_user.role_level < min_level:
            raise HTTPException(status_code=403, detail="Insufficient privileges")
        return current_user
    return inner

@router.get("/me", response_model=UserPublic)
def read_me(current_user: UserModel = Depends(get_current_user)):
    return current_user

@router.get("/", response_model=list[UserPublic])
def list_users(current_user: UserModel = Depends(get_current_user), db: Session = Depends(get_db)):
    # For now returns list if authenticated; fine-grained permission later
    users = db.query(UserModel).all()
    return users

@router.put("/{user_id}", response_model=UserPublic)
def update_user(user_id: int, payload: UserBase, current_user: UserModel = Depends(get_current_user), db: Session = Depends(get_db)):
    # Example: allow update only by users with level >= 8 (super admins/managers) — you may remove or change
    if current_user.role_level < 8:
        raise HTTPException(status_code=403, detail="Insufficient privileges to edit users")
    user = db.query(UserModel).filter(UserModel.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    user.username = payload.username
    user.email = payload.email
    user.role_level = payload.role_level
    user.is_active = payload.is_active
    user.permissions = payload.permissions
    db.commit()
    db.refresh(user)
    return user
