# backend/app/api/auth_routes.py
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
from app.database import SessionLocal
from app.models.user import User as UserModel
from app.schemas.user import UserCreate, UserPublic
from app.auth.auth import (
    hash_password,
    verify_password,
    create_access_token,
    is_strong_password,
    is_allowed_weak_password,
)

# ✅ No prefix here — main.py will handle that
router = APIRouter(tags=["Authentication"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/register", response_model=UserPublic)
def register_user(payload: UserCreate, db: Session = Depends(get_db)):
    """
    Registers user. In production, restrict this endpoint (only super-admin or invitations).
    Rules enforced:
     - If role_level == 9 (super admin), email required and strong password required.
     - For role_level < 9, allow PIN or weak password as long as min rules pass.
    """
    # username uniqueness
    if db.query(UserModel).filter(UserModel.username == payload.username).first():
        raise HTTPException(status_code=400, detail="Username already exists")

    # email unique if provided
    if payload.email and db.query(UserModel).filter(UserModel.email == payload.email).first():
        raise HTTPException(status_code=400, detail="Email already registered")

    if payload.role_level == 9:
        if not payload.email:
            raise HTTPException(status_code=400, detail="Email required for super admin (level 9)")
        if not is_strong_password(payload.password):
            raise HTTPException(
                status_code=400,
                detail="Super admin password must be strong (min12, upper, lower, digit, special)",
            )
    else:
        if not is_allowed_weak_password(payload.password):
            raise HTTPException(
                status_code=400,
                detail="Password must be 4-6 digit PIN or at least 6 characters",
            )

    user = UserModel(
        username=payload.username,
        email=payload.email,
        password_hash=hash_password(payload.password),
        role_level=payload.role_level,
        permissions=payload.permissions,
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


@router.post("/token")
def login_for_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)
):
    user = db.query(UserModel).filter(UserModel.username == form_data.username).first()
    if not user or not verify_password(form_data.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect username or password"
        )
    if not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    access_token = create_access_token(subject=user.username, role_level=user.role_level)
    return {"access_token": access_token, "token_type": "bearer", "role_level": user.role_level}