# Bài 24 — Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Description
Xây dựng trang `index.html` hiển thị **Bảng giá khóa học** với 3 gói dịch vụ xếp trên lưới 3 cột bằng **CSS Grid thuần** (không nộp Bootstrap, không dùng ảnh ngoài). Gói **Pro** ở giữa được làm nổi bật bằng viền `2px solid #4f46e5`, nhấc cao `transform: translateY(-10px)` và đổ bóng `rgba(79, 70, 229, 0.22)`. Ba thẻ có chiều cao bằng nhau và nút bấm luôn thẳng hàng ở đáy nhờ Flexbox dọc trong từng thẻ với danh sách quyền lợi `flex: 1`.

![Demo bảng giá Bài 24](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex24/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   └── demo-giao-dien.png   (ảnh minh họa cho README, không dùng trong giao diện)
    └── README.md
```
Tất cả thư mục và tệp đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu tiếng Việt và không khoảng trắng theo đúng quy chuẩn nộp bài.

## Usage
1. Mở thư mục `ex24/`.
2. Mở trực tiếp `index.html` bằng trình duyệt (không cần máy chủ, mọi đường dẫn đều là đường dẫn tương đối).
3. Hoặc chạy máy chủ tĩnh tại thư mục `ex24`: `python -m http.server 8000`, rồi truy cập `http://localhost:8000`.
4. Thu nhỏ cửa sổ xuống `≤ 768px` để kiểm tra bố cục 1 cột và hiệu ứng nhấc cao của gói Pro bị bỏ.

## Effects
- **Gói 1 — Starter (Cơ bản):** `0đ` • 12 bài HTML/CSS • Video hướng dẫn • Hỗ trợ qua email • nút "Bắt đầu".
- **Gói 2 — Pro (Phổ biến nhất):** `499k/tháng` • 30 bài HTML/CSS/JS • **Bootstrap 6** (cập nhật đề ngày 10/12/2026) • Chấm bài + phản hồi • Hỗ trợ 1-1 • nút "Đăng ký ngay" nền `#4f46e5`, chữ trắng.
- **Gói 3 — Team (Nâng cao):** `1.2tr/tháng` • Mọi quyền của gói Pro • Đăng nhóm • Mentor riêng • nút "Liên hệ".
- **Làm nổi bật gói giữa:** `.phan.hot { border: 2px solid #4f46e5; transform: translateY(-10px); box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22); }`.
- **Thẻ cao bằng nhau & nút thẳng hàng:** `.phan` là `flex-direction: column`, `.phan__quyen { flex: 1; }`.
- **Responsive & chuyển động:** `@media (max-width: 768px)` chuyển `repeat(3, 1fr)` thành 1 cột và đặt `transform: none` cho `.phan.hot`; `prefers-reduced-motion` tắt transition.

## Commit plan
Nên chia lịch sử thành 10–30 commit theo từng bước phát triển (mỗi commit một thay đổi có ý nghĩa, thông điệp rõ ràng), ví dụ: khởi tạo cấu trúc, thêm HTML 3 gói, thêm lưới `repeat(3, 1fr)`, thêm Flexbox cân bằng thẻ, thêm biến màu `:root`, làm nổi bật `.phan.hot`, thêm nút `#4f46e5`, thêm `transition`, thêm responsive `768px`, thêm `prefers-reduced-motion`, hoàn thiện README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Chương 3: CSS3 Hiện Đại
- Bài làm: `ex24` (Bài 24)
