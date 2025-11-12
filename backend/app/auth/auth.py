# backend/app/auth/auth.py
import os
import re
from passlib.context import CryptContext
from datetime import datetime, timedelta
from jose import jwt
from typing import Optional

SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-me")  # set in prod env
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", 60 * 24))

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain: str, hashed: str) -> bool:
    return pwd_context.verify(plain, hashed)

def create_access_token(subject: str, role_level: int, expires_minutes: Optional[int] = None) -> str:
    expire = datetime.utcnow() + timedelta(minutes=(expires_minutes or ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode = {"sub": subject, "role_level": role_level, "exp": expire}
    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

# Password rules:
def is_strong_password(password: str) -> bool:
    # Super admin requirement: min 12 chars with upper, lower, digit, special
    if len(password) < 12:
        return False
    checks = [
        re.search(r"[A-Z]", password),
        re.search(r"[a-z]", password),
        re.search(r"\d", password),
        re.search(r"[^\w\s]", password),
    ]
    return all(checks)

def is_allowed_weak_password(password: str) -> bool:
    # Allow PIN (4-6 digits) OR password length >= 6
    if re.fullmatch(r"\d{4,6}", password):
        return True
    if len(password) >= 6:
        return True
    return False
