from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class ItemBase(BaseModel):
    name: str
    product_group: Optional[str] = None
    sku: Optional[str] = None
    barcode: Optional[str] = None
    measurement_unit: Optional[str] = "pcs"
    cost: Optional[float] = 0.0
    markup: Optional[float] = 0.0
    price: Optional[float] = 0.0
    tax: Optional[float] = 0.0
    is_tax_inclusive_price: Optional[bool] = True
    is_price_change_allowed: Optional[bool] = True
    is_using_default_quantity: Optional[bool] = True
    is_service: Optional[bool] = False
    is_enabled: Optional[bool] = True
    description: Optional[str] = None
    quantity: Optional[int] = 0
    supplier: Optional[str] = None
    reorder_point: Optional[int] = 0
    preferred_quantity: Optional[int] = 0
    low_stock_warning: Optional[bool] = True
    warning_quantity: Optional[int] = 5
    image_url: Optional[str] = None

    # From AuditMixin
    created_by: Optional[str] = None
    updated_by: Optional[str] = None
    active: Optional[bool] = True
    archived: Optional[bool] = False


class ItemCreate(ItemBase):
    pass


class ItemUpdate(ItemBase):
    pass


class ItemOut(ItemBase):
    id: int
    created_at: Optional[datetime]
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True