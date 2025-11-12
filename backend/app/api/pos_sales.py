from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models.sale import Sale, Payment
from app.schemas.sale import SaleCreate, SaleOut
from datetime import datetime

router = APIRouter(prefix="/pos/sales", tags=["Sales"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/", response_model=SaleOut, status_code=status.HTTP_201_CREATED)
def create_sale(payload: SaleCreate, db: Session = Depends(get_db)):
    total_payments = sum(p.amount for p in payload.payments)
    if total_payments < payload.total:
        raise HTTPException(status_code=400, detail="Payments do not cover total sale amount")

    sale = Sale(total_amount=payload.total, created_by="system")
    db.add(sale)
    db.commit()
    db.refresh(sale)

    # Create linked payments
    for p in payload.payments:
        payment = Payment(
            sale_id=sale.id,
            method=p.method,
            amount=p.amount,
            created_at=datetime.utcnow()
        )
        db.add(payment)

    db.commit()
    db.refresh(sale)
    return sale
