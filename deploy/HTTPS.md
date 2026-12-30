# HTTPS

## Máy lập trình (mkcert)

Cài mkcert (Windows: `winget install FiloSottile.mkcert`), rồi chạy ở thư mục gốc:

    mkcert -install
    mkdir certs
    mkcert -cert-file certs/localhost.pem -key-file certs/localhost-key.pem localhost 127.0.0.1 ::1

Khởi động lại frontend và mở https://localhost:5173. Mỗi máy tự tạo chứng chỉ, không chia sẻ file khóa.

## Backend (AWS EC2 + Caddy)

1. Gắn Elastic IP, trỏ bản ghi A của api.ten-mien về IP đó.
2. Security Group: mở 80 và 443; SSH (22) chỉ cho IP của nhóm; không mở 3306, 4000.
3. Cài Node.js 24, MySQL, PM2, Caddy.
4. Tạo backend/.env: NODE_ENV=production, HOST=127.0.0.1, CLIENT_URL=https://ten-mien-frontend.
5. Chạy:

       cd backend && npm ci && pm2 start ecosystem.config.cjs && pm2 save
       sudo cp ../deploy/Caddyfile /etc/caddy/Caddyfile   # sửa tên miền trước
       sudo systemctl reload caddy

6. Kiểm tra: `curl -i https://api.ten-mien/api/health`

## Frontend (Vercel)

Root Directory: `frontend`. HTTPS được cấp tự động. Đặt VITE_API_URL=https://api.ten-mien.
