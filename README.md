# Harmony Market - Premium Digital Music Store

Harmony Market là một dự án nền tảng thương mại điện tử chuyên cung cấp âm nhạc kỹ thuật số định dạng chất lượng cao (Lossless Master) dành riêng cho cộng đồng Audiophile. Dự án tập trung mạnh mẽ vào trải nghiệm người dùng (UX/UI), mang lại cảm giác cao cấp, tối giản và hiện đại.

## 🌟 Tính Năng Nổi Bật

### Giao Diện (Frontend)
- **Thiết kế Premium:** Sử dụng tông màu Dark Mode sâu thẳm kết hợp với các hiệu ứng kính mờ (Glassmorphism), gradient phát sáng và phông chữ `Inter` chuẩn mực.
- **Trang chủ lộng lẫy:** Hero Section full màn hình với dàn ảnh bìa Album 3D lơ lửng được tạo ra bằng trí tuệ nhân tạo (AI).
- **Khám phá & Bộ lọc:** Tìm kiếm trực tiếp (Live search), lọc theo thể loại, tầm giá và tự động sắp xếp thông minh.
- **Giỏ hàng & Thanh toán:** Quản lý giỏ hàng cục bộ (LocalStorage) và giả lập quy trình thanh toán mượt mà.
- **Thư viện cá nhân:** Tự động đồng bộ hóa nhạc đã mua vào kho lưu trữ cá nhân.

### Máy Chủ & Quản Trị (Backend)
- **API RESTful:** Hệ thống API hoàn chỉnh viết bằng Node.js (Express) phục vụ trích xuất dữ liệu bài hát.
- **Cơ sở dữ liệu SQLite:** Lưu trữ an toàn, gọn nhẹ với cấu trúc bảng thông minh.
- **Admin Dashboard:** Cung cấp đầy đủ tính năng CRUD (Thêm, Sửa, Xóa) bài hát với giao diện tương tác trực tiếp qua Modal, không cần tải lại trang.

## 🛠 Công Nghệ Sử Dụng

- **Frontend:** HTML5, CSS3 (Vanilla), JavaScript (ES6+). Không sử dụng Framework phức tạp để đảm bảo cấu trúc dễ hiểu nhất.
- **Backend:** Node.js, Express.js.
- **Database:** SQLite3.
- **Khác:** Fetch API, LocalStorage.

## 🚀 Hướng Dẫn Cài Đặt & Chạy Dự Án

### 1. Yêu cầu hệ thống
- Môi trường: Đã cài đặt [Node.js](https://nodejs.org/) (phiên bản 14.x trở lên).

### 2. Cài đặt thư viện
Mở Terminal/Command Prompt tại thư mục gốc của dự án (chứa tệp `package.json` trong thư mục `backend`) và chạy lệnh:
```bash
cd backend
npm install
```

### 3. Khởi tạo Cơ sở dữ liệu (Tùy chọn)
Nếu bạn muốn tạo lại dữ liệu gốc với 100 bài hát giả lập, hãy chạy lệnh sau:
```bash
cd backend/database
node init.js
node seed.js
```
*(Lưu ý: Quá trình này sẽ ghi đè file `database.sqlite` hiện có).*

### 4. Khởi động Máy chủ
Bật server Node.js bằng lệnh:
```bash
cd backend
node server.js
```
Server sẽ chạy tại `http://localhost:3000`.

### 5. Truy cập Website
Mở trình duyệt web của bạn và truy cập vào:
- **Trang khách hàng:** `http://localhost:3000/index.html`
- **Trang quản trị (Admin):** `http://localhost:3000/admin-dashboard.html`

## 📁 Cấu Trúc Thư Mục

```text
📦 Website Bán nhạc
 ┣ 📂 backend
 ┃ ┣ 📂 controllers       # Logic xử lý của các API (songController.js)
 ┃ ┣ 📂 database          # File lưu trữ SQLite và script tạo dữ liệu (init.js, seed.js)
 ┃ ┣ 📂 models            # Model giao tiếp với cơ sở dữ liệu (songModel.js)
 ┃ ┣ 📂 routes            # Định tuyến API (songRoutes.js)
 ┃ ┣ 📜 server.js         # File khởi chạy máy chủ Express
 ┃ ┗ 📜 package.json      # Danh sách thư viện Node.js
 ┗ 📂 frontend
   ┣ 📂 assets            # Hình ảnh tĩnh và hình ảnh Album do AI tạo
   ┣ 📂 css               # File styles.css chứa toàn bộ Design System
   ┣ 📂 js                # File app.js chứa logic giao diện dùng chung
   ┗ 📂 pages             # Các trang HTML (index, search, cart, library, admin...)
```

## 🔮 Định Hướng Phát Triển (Phase 2)
Dự án được cấu trúc bài bản để dễ dàng mở rộng trong tương lai:
1. Tích hợp Authentication (Đăng nhập/Đăng ký) bằng JWT.
2. Kết nối cổng thanh toán thật (Stripe, VNPay).
3. Xây dựng Audio Player phát nhạc trực tuyến từ Cloud.
4. Cổng thông tin riêng dành cho nghệ sĩ tự tải nhạc lên.

---
*Dự án được xây dựng với mục tiêu mang lại trải nghiệm tối giản, cao cấp và đặt người yêu nhạc làm trung tâm.*
