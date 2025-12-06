"""create equipment table

Revision ID: 20241206_01
Revises: 
Create Date: 2024-12-06 05:00:00.000000

"""

from __future__ import annotations

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = "20241206_01"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        "equipment",
        sa.Column("id", sa.Integer(), primary_key=True),
        sa.Column("name", sa.String(length=255), nullable=False),
        sa.Column("code", sa.String(length=100), nullable=False, unique=True),
        sa.Column("status", sa.String(length=100), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), server_default=sa.func.now(), nullable=False),
    )
    op.create_index("ix_equipment_id", "equipment", ["id"], unique=False)
    op.create_index("ix_equipment_code", "equipment", ["code"], unique=True)


def downgrade() -> None:
    op.drop_index("ix_equipment_code", table_name="equipment")
    op.drop_index("ix_equipment_id", table_name="equipment")
    op.drop_table("equipment")
