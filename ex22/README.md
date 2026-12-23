# Bài 22 — Chuyển đổi giao diện Sáng / Tối với CSS Variables

## Description
Xây dựng trang `index.html` minh họa kỹ thuật **Dark / Light Theme** hiện đại bằng **CSS Custom Properties** (biến màu CSS) kết hợp nút gạt **Toggle Switch** điều khiển bằng JavaScript. Toàn bộ màu sắc được khai báo trong `:root` cho chế độ Sáng và ghi đè trong `body.toi` cho chế độ Tối, nhờ đó chỉ cần thêm/bớt một lớp CSS trên `body` là toàn bộ giao diện đổi màu đồng bộ, kèm hiệu ứng `transition` mượt mà. Bài này **không dùng ảnh ngoài** cho giao diện.

![Demo chế độ Sáng / Tối](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex22/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── images/
    │   └── demo-giao-dien.png   (ảnh minh họa cho README, không dùng trong giao diện)
    └── README.md
```
Tất cả thư mục và tệp đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu tiếng Việt và không khoảng trắng theo đúng quy chuẩn nộp bài.

## Usage
1. Mở thư mục `ex22/`.
2. Mở trực tiếp `index.html` bằng trình duyệt (không cần máy chủ, mọi đường dẫn đều là đường dẫn tương đối).
3. Hoặc chạy máy chủ tĩnh tại thư mục `ex22`: `python -m http.server 8000`, rồi truy cập `http://localhost:8000`.
4. Nhấn vào nút gạt `.cong-gat` ở thanh đầu trang (hoặc nút "Đổi chế độ ngay") để chuyển giữa Sáng và Tối; lựa chọn được lưu trong `localStorage`.

## Effects
- **Biến màu Sáng (`:root`):** `--nen: #ffffff`, `--chu: #0f172a`, `--the: #f1f5f9`, `--vien: #e2e8f0`, `--nhan: #2563eb`.
- **Biến màu Tối (`body.toi`):** `--nen: #0f172a`, `--chu: #e2e8f0`, `--the: #1e293b`, `--vien: #334155`, `--nhan: #60a5fa`.
- **Thanh đầu (`.thanh-dau`):** tiêu đề "Chế độ Tối/Sáng" bên trái, nút gạt hình viên thuốc `.cong-gat` kích thước `64px x 32px` bên phải với chấm tròn trắng trượt sang phải khi bật chế độ Tối.
- **JavaScript (`js/script.js`):** bật/tắt lớp `toi` trên `body`, cập nhật `aria-checked` / `aria-pressed` và thông báo trạng thái qua `aria-live="polite"`, đồng bộ lựa chọn với `localStorage`.
- **Chuyển màu mượt:** `transition: background-color 350ms ease, color 350ms ease, border-color 350ms ease` và `transform` cho chấm tròn; tắt hoàn toàn trong `@media (prefers-reduced-motion: reduce)`.
- **Responsive:** lưới thẻ `auto-fit`, nút bấm xếp dọc và giảm padding ở `@media (max-width: 600px)`.

## Commit plan
Nên chia lịch sử thành 10–30 commit theo từng bước phát triển (mỗi commit một thay đổi có ý nghĩa, thông điệp rõ ràng), ví dụ: khởi tạo cấu trúc, thêm HTML thanh đầu và nội dung, thêm biến màu `:root`, thêm ghi đè `body.toi`, tạo nút gạt `.cong-gat`, viết `js/script.js`, thêm `transition`, thêm `aria-live` và `localStorage`, thêm `prefers-reduced-motion`, thêm responsive, hoàn thiện README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Bài tập HTML/CSS/JS
- Bài làm: `ex22` (Bài 22)
