from pydantic import BaseModel
from typing import List
from datetime import datetime


class PaymentCreate(BaseModel):
    method: str
    amount: float


class SaleCreate(BaseModel):
    items: list
    total: float
    payments: List[PaymentCreate]


class PaymentOut(BaseModel):
    id: int
    method: str
    amount: float
    created_at: datetime

    class Config:
        from_attributes = True


class SaleOut(BaseModel):
    id: int
    total_amount: float
    created_at: datetime
    payments: List[PaymentOut]

    class Config:
        from_attributes = True
