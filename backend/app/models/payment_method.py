from sqlalchemy import Column, Integer, String, Boolean
from sqlalchemy.types import JSON
from app.database import Base
from app.models.base_model import AuditMixin

class PaymentMethod(Base, AuditMixin):
    __tablename__ = "payment_methods"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False, unique=True)
    active = Column(Boolean, default=True)
    requires_approval = Column(Boolean, default=False)
    require_customer = Column(Boolean, default=False)
    shortcut = Column(String, nullable=True)
    allowed_levels = Column(JSON, default=[])