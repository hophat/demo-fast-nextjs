#!/bin/bash
set -e

echo "Starting backend with environment:"
echo "DATABASE_HOST=${DATABASE_HOST}"
echo "DATABASE_PORT=${DATABASE_PORT}"
echo "DATABASE_USER=${DATABASE_USER}"
echo "DATABASE_NAME=${DATABASE_NAME}"

# Wait for database
echo "Waiting for database..."
python -m app.startup

# Create tables directly (skip Alembic for now)
echo "Creating database tables..."
python -c "
from app.database import engine, Base
Base.metadata.create_all(bind=engine)
print('Tables created successfully')
"

# Start the application
echo "Starting FastAPI application..."
exec uvicorn app.main:app --host 0.0.0.0 --port 8000
