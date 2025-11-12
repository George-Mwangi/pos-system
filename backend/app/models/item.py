from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey
from datetime import datetime
from app.database import Base


class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    product_group = Column(String, nullable=True)
    sku = Column(String, nullable=True)
    barcode = Column(String, nullable=True)
    measurement_unit = Column(String, default="pcs")
    cost = Column(Float, default=0.0)
    markup = Column(Float, default=0.0)
    price = Column(Float, default=0.0)
    tax = Column(Float, default=0.0)
    is_tax_inclusive_price = Column(Boolean, default=True)
    is_price_change_allowed = Column(Boolean, default=True)
    is_using_default_quantity = Column(Boolean, default=True)
    is_service = Column(Boolean, default=False)
    is_enabled = Column(Boolean, default=True)
    description = Column(String, nullable=True)
    quantity = Column(Integer, default=0)
    supplier = Column(String, nullable=True)
    reorder_point = Column(Integer, default=0)
    preferred_quantity = Column(Integer, default=0)
    low_stock_warning = Column(Boolean, default=True)
    warning_quantity = Column(Integer, default=5)
    image_url = Column(String, nullable=True)

    # Audit fields
    created_by = Column(String, nullable=True)
    updated_by = Column(String, nullable=True)
    active = Column(Boolean, default=True)
    archived = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
