from sqlalchemy import Column, Integer, String, DateTime, Boolean, func

class AuditMixin:
    created_by = Column(String, nullable=True)
    updated_by = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    active = Column(Boolean, default=True)
    archived = Column(Boolean, default=False)