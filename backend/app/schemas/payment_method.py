from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class PaymentMethodBase(BaseModel):
    name: str
    active: bool = True
    requires_approval: bool = False
    require_customer: bool = False
    shortcut: Optional[str] = None
    allowed_levels: List[int] = []
    created_by: Optional[str] = None
    updated_by: Optional[str] = None
    archived: bool = False

class PaymentMethodCreate(PaymentMethodBase):
    pass

class PaymentMethodUpdate(PaymentMethodBase):
    pass

class PaymentMethodOut(PaymentMethodBase):
    id: int
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True