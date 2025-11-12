from sqlalchemy import Column, Integer, String, Boolean, DateTime, JSON
from app.database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, index=True, nullable=False)
    email = Column(String(320), unique=True, index=True, nullable=True)
    password_hash = Column(String, nullable=False)
    role_level = Column(Integer, default=0)  # 0 .. 9 (higher = more privileges). default 0 = cashier-like
    is_active = Column(Boolean, default=True)
    permissions = Column(JSON, nullable=True)  # flexible permissions map stored per-user (or per-level)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)