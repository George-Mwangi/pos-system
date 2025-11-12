from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.database import SessionLocal
from app.models.item import Item
from app.schemas.item import ItemCreate, ItemUpdate, ItemOut

router = APIRouter(prefix="/management/items", tags=["Items"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/", response_model=List[ItemOut])
def list_items(db: Session = Depends(get_db)):
    """List all active, non-archived items."""
    return db.query(Item).filter(Item.archived == False).order_by(Item.name.asc()).all()


@router.post("/", response_model=ItemOut, status_code=status.HTTP_201_CREATED)
def create_item(payload: ItemCreate, db: Session = Depends(get_db)):
    """Create new item."""
    existing = db.query(Item).filter(Item.name == payload.name).first()
    if existing:
        raise HTTPException(status_code=400, detail="Item with this name already exists")

    data = payload.dict(exclude={"created_by", "updated_by", "active", "archived"})
    new_item = Item(**data, created_by="system")
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item


@router.put("/{item_id}", response_model=ItemOut)
def update_item(item_id: int, payload: ItemUpdate, db: Session = Depends(get_db)):
    """Update an item."""
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")

    for key, value in payload.dict().items():
        setattr(item, key, value)
    item.updated_by = "system"
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_item(item_id: int, db: Session = Depends(get_db)):
    """Soft-delete an item."""
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")

    item.archived = True
    item.active = False
    db.commit()
    return {"detail": "Item archived successfully"}