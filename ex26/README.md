# Bài 26 — Form đăng ký CLB Lập trình Web với Bootstrap 6

## Description
Xây dựng biểu mẫu **"Đăng ký Câu lạc bộ Lập trình Web"** bằng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua CDN. Giao diện gồm thẻ `.card.club-card` căn giữa trang với tiêu đề nền xanh lá, lưới biểu mẫu `.row.g-5` gồm 6 hàng (họ tên, mã sinh viên, email, lớp, kỹ năng yêu thích, mục tiêu, cam kết và nút bấm), hộp thông báo `.alert.theme-success` ẩn sẵn và xử lý gửi form bằng JavaScript thuần. Không dùng ảnh ngoài trong giao diện.

![Demo form đăng ký CLB Bài 26](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex26/
    ├── index.html              (trang chính, nạp Bootstrap 6 qua CDN)
    ├── css/
    │   └── style.css           (toàn bộ CSS tuỳ biến, nạp trong <head>)
    ├── js/
    │   └── script.js           (toàn bộ JavaScript, nạp trước </body>)
    ├── images/
    │   └── demo-giao-dien.png  (ảnh minh họa cho README)
    └── README.md
```
Tất cả thư mục và tệp đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu tiếng Việt và không khoảng trắng theo đúng quy chuẩn nộp bài.

## Usage
1. Mở thư mục `ex26/`.
2. Mở `index.html` bằng trình duyệt có kết nối Internet để nạp Bootstrap 6 alpha từ jsDelivr CDN.
3. Điền họ tên, mã sinh viên, email, chọn lớp, chọn kỹ năng, gõ mục tiêu và giữ ô cam kết.
4. Nhấn **Đăng ký ngay**: nếu hợp lệ, hộp thông báo hiện dòng `Đăng ký thành công: Họ tên (Mã SV - Lớp) / Kỹ năng: ...`.
5. Nhấn **Nhập lại**: form trở về mặc định (HTML5 / CSS3 được chọn sẵn, ô cam kết checked) và hộp thông báo bị ẩn lại.

## Effects
- **Card & Header:** `.card.club-card.mx-auto.shadow-sm` tối đa `720px`; `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg.py-5` hiển thị "Đăng ký Câu lạc bộ Lập trình Web".
- **Lưới biểu mẫu:** `<form id="frmClb" data-bs-validate="valid" novalidate>` chứa `.row.g-5`; mỗi ô nhập vừa là cột vừa là `.form-field` (nhãn `.form-label.fw-semibold` ở trên, điều khiển `.form-control` ở dưới, `.invalid-feedback` báo lỗi).
- **Hàng 1:** `.md:col-6` "Họ và tên" (`placeholder="Nguyễn Văn A"`, required) và "Mã sinh viên" (`placeholder="2251172001"`, required).
- **Hàng 2:** `.md:col-6` "Email" (`type="email"`, required) và "Lớp" `<select id="lop" class="form-control">` với các lớp `64KTPM1`, `64KTPM2`, `64CNTT1`, `64HTTT1` (Bootstrap 6 dùng `select.form-control` với mũi tên SVG sẵn, không có `.form-select`).
- **Hàng 3:** `.col-12.form-group` "Kỹ năng yêu thích" + `.d-flex.flex-wrap.gap-7` (cách `1.5rem`) chứa 3 `.form-field` radio `.radio`: `HTML5 / CSS3` (mặc định `checked`), `JavaScript`, `Bootstrap 6` — không dùng `.form-check`.
- **Hàng 4:** `.col-12.form-field` "Mục tiêu tham gia" với `<textarea class="form-control">`.
- **Hàng 5:** `.col-12.form-field` checkbox `.check` (`checked required`) kèm nhãn "Tôi cam kết tham gia đầy đủ các buổi sinh hoạt CLB".
- **Hàng 6:** `.col-12.text-end` với `button.btn-solid.theme-secondary.me-3` "Nhập lại" và `button.btn-solid.theme-success` "Đăng ký ngay" (không dùng `.btn`).
- **Thông báo & JS:** `<div id="ketQua" class="alert theme-success mt-5 mb-0 d-none" role="status" aria-live="polite">`; `js/script.js` gọi `e.preventDefault()`, `form.checkValidity()`, ghi kết quả bằng `textContent`, bỏ lớp `d-none` khi hợp lệ và ẩn lại lúc reset. `data-bs-validate` chỉ tô viền đỏ sau khi người dùng tương tác, không dùng `.was-validated`.
- **Chất lượng:** `:focus-visible`, `prefers-reduced-motion`, `@media (max-width: 768px)` xếp chồng nút; Bootstrap 6 JS bắt buộc nạp dạng `type="module"` nếu dùng thành phần JS.

## Commit plan
Nên chia lịch sử thành 10–30 commit theo từng bước phát triển (mỗi commit một thay đổi có ý nghĩa, thông điệp rõ ràng), ví dụ: khởi tạo cấu trúc ex26, nạp CDN Bootstrap 6 dạng module, dựng thẻ `.club-card` và header màu, thêm `.row.g-5`, thêm hàng 1 họ tên/mã SV, thêm hàng 2 email/lớp, thêm 3 radio kỹ năng ngang, thêm textarea mục tiêu, thêm checkbox cam kết, thêm 2 nút bấm, thêm hộp `.alert.theme-success`, viết `js/script.js` xử lý submit, xử lý reset, tuỳ biến `css/style.css`, thêm responsive và reduced-motion, hoàn thiện README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Chương 3: CSS3 Hiện Đại / Bootstrap 6
- Bài làm: `ex26` (Bài 26)
