# OnlineClassroom

## 1. Giới thiệu dự án

OnlineClassroom là hệ thống quản lý lớp học trực tuyến được xây dựng nhằm hỗ trợ hoạt động giảng dạy và học tập thông qua nền tảng web.

Dự án sử dụng kiến trúc MERN, bao gồm MongoDB, Express.js, React.js và Node.js.

## 2. Công nghệ sử dụng

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- BcryptJS
- Multer

## 3. Chức năng chính

- Đăng ký tài khoản.
- Đăng nhập và đăng xuất.
- Xác thực và phân quyền Admin, Teacher, Student.
- Bảo vệ các trang yêu cầu đăng nhập.
- Quản lý thông tin cá nhân.
- Cập nhật thông tin tài khoản.

## 4. Cấu trúc dự án

```text
OnlineClassroom/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## 5. Yêu cầu môi trường

- Node.js và npm.
- MongoDB đang hoạt động.
- Git.

## 6. Hướng dẫn cài đặt và chạy dự án

### Bước 1: Clone dự án

```bash
git clone <GITHUB_REPOSITORY_URL>
cd OnlineClassroom
```

### Bước 2: Cài đặt và chạy Backend

```bash
cd backend
npm install
```

Tạo file `.env` trong thư mục `backend` bằng cách sao chép nội dung từ `.env.example`.

Cấu hình các biến môi trường:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/OnlineClassroom
JWT_SECRET=your_long_random_secret
```

Khởi chạy Backend:

```bash
npm run dev
```

Backend mặc định chạy tại:

http://localhost:5000

### Bước 3: Cài đặt và chạy Frontend

Mở một cửa sổ terminal mới tại thư mục dự án:

```bash
cd OnlineClassroom/frontend
npm install
npm run dev
```

Frontend mặc định chạy tại:

http://localhost:5173

## 7. Lưu ý bảo mật

- Không đưa file `.env` lên GitHub.
- Không đưa thư mục `node_modules` lên GitHub.
- Không công khai JWT Secret hoặc các thông tin xác thực.
- Mỗi người dùng cần tự tạo file `.env` theo hướng dẫn trước khi chạy Backend.

## 8. Tác giả

OnlineClassroom – Dự án xây dựng hệ thống quản lý lớp học trực tuyến.
