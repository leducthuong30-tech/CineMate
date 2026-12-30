# CineMate

Hệ thống đặt vé xem phim trực tuyến tích hợp chatbot AI.

## Cài đặt (Node.js 24, Docker)

    docker compose up -d
    cp backend/.env.example backend/.env
    cp frontend/.env.example frontend/.env
    cd backend && npm install && npm run dev
    cd frontend && npm install && npm run dev   # mở terminal khác

Kiểm tra: http://localhost:4000/api/health

## Quy trình Git

- `main`: bản ổn định. `develop`: tích hợp.
- Mỗi chức năng một nhánh `feature/PBxx-ten-chuc-nang`, tạo từ `develop`.
- Gộp bằng pull request, cần một thành viên khác duyệt.

## HTTPS

Xem [deploy/HTTPS.md](deploy/HTTPS.md). Khi đã có chứng chỉ, frontend chạy tại https://localhost:5173.
