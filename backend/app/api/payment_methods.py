from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import SessionLocal
from app.models.payment_method import PaymentMethod
from app.schemas.payment_method import PaymentMethodCreate, PaymentMethodUpdate, PaymentMethodOut

router = APIRouter(prefix="/management/payment-methods", tags=["Payment Methods"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/")
def list_payment_methods():
    return [
        {"id": 1, "name": "Cash"},
        {"id": 2, "name": "Card"},
        {"id": 3, "name": "M-Pesa"},
        {"id": 4, "name": "Credit"},
        {"id": 5, "name": "FOC"},
    ]

@router.post("/", response_model=PaymentMethodOut, status_code=status.HTTP_201_CREATED)
def create_payment_method(payload: PaymentMethodCreate, db: Session = Depends(get_db)):
    existing = db.query(PaymentMethod).filter(PaymentMethod.name == payload.name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Payment method already exists")

    new_method = PaymentMethod(**payload.dict(), created_by="system")
    db.add(new_method)
    db.commit()
    db.refresh(new_method)
    return new_method

@router.put("/{method_id}", response_model=PaymentMethodOut)
def update_payment_method(method_id: int, payload: PaymentMethodUpdate, db: Session = Depends(get_db)):
    method = db.query(PaymentMethod).filter(PaymentMethod.id == method_id).first()
    if not method:
        raise HTTPException(status_code=404, detail="Payment method not found")

    for key, value in payload.dict().items():
        setattr(method, key, value)
    method.updated_by = "system"
    db.commit()
    db.refresh(method)
    return method

@router.delete("/{method_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_payment_method(method_id: int, db: Session = Depends(get_db)):
    method = db.query(PaymentMethod).filter(PaymentMethod.id == method_id).first()
    if not method:
        raise HTTPException(status_code=404, detail="Payment method not found")

    db.delete(method)
    db.commit()
    return {"detail": "Deleted successfully"}