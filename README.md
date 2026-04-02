# DevOps Mini Project - Todo App

## 1. Thong tin ung dung
- Ten ung dung: Todo Manager
- Mo ta: Ung dung quan ly cong viec voi Frontend + Backend + PostgreSQL
- Muc tieu: dap ung day du checklist giua ky DevOps

## 2. Tinh nang
- Quan ly todo: xem danh sach, them, cap nhat trang thai, xoa
- Endpoint `GET /health` tra ve `{ "status": "ok" }`
- Endpoint `GET /about` tra ve thong tin sinh vien
- Su dung bien moi truong: `PORT`, `DB_HOST`/`DB_URL`, `APP_NAME`

## 3. Cau truc thu muc
- `backend/`: Express API + ket noi PostgreSQL
- `frontend/`: giao dien HTML/CSS/JS + Nginx reverse proxy
- `db/`: SQL khoi tao schema
- `docker-compose.yml`: chay dong bo Backend + Frontend + Database

## 4. Huong dan chay voi Docker Compose
1. Tao file `.env` tu `.env.example` va dien thong tin sinh vien.
2. Chay lenh:
   ```bash
   docker compose up --build
   ```
3. Truy cap:
- Frontend: http://localhost:8080
- Backend health: http://localhost:3000/health
- Backend about: http://localhost:3000/about

## 5. API chinh
- `GET /api/todos`
- `POST /api/todos` body: `{ "title": "Hoc docker" }`
- `PUT /api/todos/:id` body: `{ "title": "...", "completed": true }`
- `DELETE /api/todos/:id`

## 6. Docker Hub (bo sung khi nop bai)
- Build image backend/frontend va push len Docker Hub theo tai khoan cua ban.

## 7. Checklist doi chieu de bai
- [x] Co BE + FE + DB
- [x] Co `/about`
- [x] Co `/health`
- [x] Co bien moi truong (`PORT`, `DB_HOST`/`DB_URL`, `APP_NAME`)
- [x] Co Dockerfile cho Backend + Frontend
- [x] Co `docker-compose.yml`
- [ ] Commit history (tu tao trong qua trinh nop bai)
- [ ] Push Docker Hub (thuc hien sau khi build image)
