from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class EquipmentBase(BaseModel):
    name: str = Field(..., max_length=255)
    code: str = Field(..., max_length=100)
    status: str = Field(..., max_length=100)


class EquipmentCreate(EquipmentBase):
    pass


class EquipmentUpdate(BaseModel):
    name: str | None = Field(None, max_length=255)
    code: str | None = Field(None, max_length=100)
    status: str | None = Field(None, max_length=100)


class EquipmentResponse(EquipmentBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
