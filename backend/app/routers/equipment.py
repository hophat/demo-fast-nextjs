from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from .. import crud, models, schemas
from ..database import get_db

router = APIRouter(prefix="/equipment", tags=["equipment"])


@router.get("/", response_model=list[schemas.EquipmentResponse])
def list_equipment(db: Session = Depends(get_db)):
    return crud.EquipmentService.list(db)


@router.get("/{equipment_id}", response_model=schemas.EquipmentResponse)
def retrieve_equipment(equipment_id: int, db: Session = Depends(get_db)):
    equipment = crud.EquipmentService.get(db, equipment_id)
    if equipment is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Equipment not found")
    return equipment


@router.post("/", response_model=schemas.EquipmentResponse, status_code=status.HTTP_201_CREATED)
def create_equipment(payload: schemas.EquipmentCreate, db: Session = Depends(get_db)):
    try:
        return crud.EquipmentService.create(db, payload)
    except IntegrityError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Equipment with this code already exists",
        )


@router.put("/{equipment_id}", response_model=schemas.EquipmentResponse)
def update_equipment(
    equipment_id: int, payload: schemas.EquipmentUpdate, db: Session = Depends(get_db)
):
    equipment = crud.EquipmentService.get(db, equipment_id)
    if equipment is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Equipment not found")
    try:
        return crud.EquipmentService.update(db, equipment, payload)
    except IntegrityError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Equipment with this code already exists",
        )


@router.delete("/{equipment_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_equipment(equipment_id: int, db: Session = Depends(get_db)):
    equipment = crud.EquipmentService.get(db, equipment_id)
    if equipment is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Equipment not found")
    crud.EquipmentService.delete(db, equipment)
    return None
