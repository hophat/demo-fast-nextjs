# Hệ thống Quản lý Thiết bị

Dự án mẫu hệ thống quản lý thiết bị với FastAPI backend, Next.js frontend và PostgreSQL database. Toàn bộ stack được containerized bằng Docker Compose.

## Yêu cầu hệ thống

- Docker
- Docker Compose

## Cách chạy dự án

### 1. Clone repository

```bash
git clone <repository-url>
cd test-demo-pv
```

### 2. Chạy với Docker (Khuyến nghị)

```bash
docker compose up --build
```

Lệnh này sẽ:
- Build và khởi động tất cả services (PostgreSQL, Backend, Frontend)
- Tự động tạo database và chạy migrations
- Khởi động ứng dụng

### 3. Truy cập ứng dụng

- **Frontend**: http://localhost:3000 (Giao diện quản lý thiết bị)
- **Backend API**: http://localhost:8000 (API docs tại `/docs`)
- **Database**: localhost:5432 (user: `postgres`, password: `postgres`, db: `equipment_db`)

## Tính năng chính

### API Endpoints

| Phương thức | Đường dẫn | Mô tả |
| --- | --- | --- |
| GET | `/equipment/` | Lấy danh sách thiết bị |
| GET | `/equipment/{id}` | Lấy thông tin 1 thiết bị |
| POST | `/equipment/` | Tạo thiết bị mới |
| PUT | `/equipment/{id}` | Cập nhật thiết bị |
| DELETE | `/equipment/{id}` | Xóa thiết bị |

### Giao diện Frontend

- `/equipment` - Danh sách thiết bị với chức năng sửa/xóa
- `/equipment/new` - Form tạo thiết bị mới
- `/equipment/[id]/edit` - Form chỉnh sửa thiết bị

## Phát triển local (không dùng Docker)

### Backend

```bash
cd backend
pip install -r requirements.txt
alembic upgrade head
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Cấu trúc dự án

```
├── backend/                 # FastAPI backend
│   ├── app/                # Source code
│   ├── alembic/            # Database migrations
│   ├── requirements.txt    # Python dependencies
│   └── Dockerfile         # Backend container
├── frontend/               # Next.js frontend
│   ├── app/               # App Router pages
│   ├── components/        # React components
│   ├── lib/              # Utilities
│   ├── package.json      # Node dependencies
│   └── Dockerfile        # Frontend container
└── docker-compose.yml     # Docker services
