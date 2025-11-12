from pydantic import BaseModel, Field, EmailStr
from typing import Optional, Dict, Any

class UserBase(BaseModel):
    username: str = Field(..., min_length=3, max_length=100)
    email: Optional[EmailStr] = None
    role_level: int = Field(0, ge=0, le=9)
    is_active: bool = True
    permissions: Optional[Dict[str, Any]] = None

    model_config = {"extra": "ignore"}

class UserCreate(UserBase):
    password: str = Field(..., min_length=4)

class UserPublic(UserBase):
    id: int

    model_config = {"from_attributes": True}
