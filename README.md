# HueIC Virtual Lab 3D – MVP

Prototype phòng thực hành Điện công nghiệp 3D trên trình duyệt, dùng Three.js + Vite. Chức năng:
- Không gian phòng 3D có sàn, tường, bàn và các trạm thiết bị.
- Xoay camera, zoom, reset góc nhìn; chế độ di chuyển WASD + chuột (Pointer Lock, ESC để thoát).
- Click tủ biến tần hoặc động cơ để mở thông tin thiết bị.
- Bảng điều khiển biến tần 0–50 Hz, preset tần số, Start/Stop.
- Mô phỏng tốc độ động cơ 4 cực n = 30 × f, rotor quay hoạt ảnh, dòng và điện áp minh họa.
- Giao diện responsive, có thể triển khai Netlify.

## Chạy local
Yêu cầu Node.js 20+.

```bash
npm install
npm run dev
```
Mở URL Vite hiển thị (thường http://localhost:5173).

## Build kiểm tra
```bash
npm run build
npm run preview
```

## Triển khai Netlify qua GitHub
1. Tạo GitHub repository `hueic-virtual-lab-mvp`.
2. Upload/push toàn bộ nội dung thư mục này lên repository (không upload `node_modules`).
3. Netlify → Add new site / Import an existing project → GitHub → chọn repository.
4. Build command: `npm run build`; Publish directory: `dist` (Netlify thường tự nhận theo `netlify.toml`).
5. Deploy. Mỗi lần push commit lên branch deploy, Netlify tự build và cập nhật website.

## Lưu ý
Đây là MVP mô phỏng nguyên lý, không phải mô hình điều khiển chính xác theo dữ liệu hãng và không kết nối thiết bị điện thật. Dòng/điện áp là số minh họa. Trước khi dùng trong đánh giá chính thức, cần kiểm định nội dung kỹ thuật, bổ sung bài tập, rubric và cơ chế lưu kết quả. Mô hình hiện tại là geometry dựng bằng Three.js; có thể thay từng thiết bị bằng file GLB xuất từ Blender.
