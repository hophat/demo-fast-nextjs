from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from . import models, schemas


class EquipmentService:
    @staticmethod
    def list(db: Session) -> list[models.Equipment]:
        stmt = select(models.Equipment).order_by(models.Equipment.created_at.desc())
        return list(db.execute(stmt).scalars().all())

    @staticmethod
    def get(db: Session, equipment_id: int) -> models.Equipment | None:
        return db.get(models.Equipment, equipment_id)

    @staticmethod
    def create(db: Session, payload: schemas.EquipmentCreate) -> models.Equipment:
        equipment = models.Equipment(**payload.model_dump())
        db.add(equipment)
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            raise
        db.refresh(equipment)
        return equipment

    @staticmethod
    def update(
        db: Session, equipment: models.Equipment, payload: schemas.EquipmentUpdate
    ) -> models.Equipment:
        for field, value in payload.model_dump(exclude_unset=True).items():
            setattr(equipment, field, value)
        try:
            db.commit()
        except IntegrityError:
            db.rollback()
            raise
        db.refresh(equipment)
        return equipment

    @staticmethod
    def delete(db: Session, equipment: models.Equipment) -> None:
        db.delete(equipment)
        db.commit()
