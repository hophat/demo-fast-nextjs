# Equipment Management Test

This repository contains a sample Equipment Management system with a FastAPI backend, a Next.js frontend, and PostgreSQL. The stack is containerised via Docker Compose.

## Requirements

- Docker + Docker Compose

## Running with Docker

```bash
docker compose up --build
```

Services exposed:

- Backend API: http://localhost:8000 (FastAPI, interactive docs at `/docs`)
- Frontend: http://localhost:3000 (Next.js App Router)
- PostgreSQL: localhost:5432 (user `postgres`, password `postgres`, db `equipment_db`)

The backend container waits for PostgreSQL, applies Alembic migrations automatically, then starts Uvicorn. The frontend consumes the backend via environment variables set in `docker-compose.yml`.

## API Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/equipment/` | List equipment |
| GET | `/equipment/{id}` | Retrieve one item |
| POST | `/equipment/` | Create equipment |
| PUT | `/equipment/{id}` | Update equipment |
| DELETE | `/equipment/{id}` | Delete equipment |

Health check: `GET /health`

## Frontend Pages

- `/equipment` &mdash; shows a table of equipment with edit/delete actions
- `/equipment/new` &mdash; create form
- `/equipment/[id]/edit` &mdash; update form

## Environment Variables

Copy `backend/.env.example` to `backend/.env` when running locally without Docker. Default values target the Docker Compose network.

Frontend uses:

- `NEXT_PUBLIC_API_BASE_URL` (browser calls)
- `INTERNAL_API_BASE_URL` (server actions)

Both default to `http://localhost:8000` outside Docker.

## Development Notes

- Backend dependencies listed in `backend/requirements.txt`
- Frontend dependencies defined in `frontend/package.json`
- Alembic migration creating the `equipment` table lives in `backend/alembic/versions/20241206_01_create_equipment_table.py`

Run migrations manually (local env):

```bash
cd backend
alembic upgrade head
```

Run backend locally (after installing deps and setting env vars):

```bash
uvicorn app.main:app --reload
```

Run frontend locally:

```bash
cd frontend
npm install
npm run dev
```

## Deliverables

- Source code (this repo)
- Docker setup (`Dockerfile`s and `docker-compose.yml`)
- README (this file)
- Please add screenshots / demo video in your submission as requested.
