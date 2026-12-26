# Bài 27 — Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)

## Description
Xây dựng trang **"Danh lam thắng cảnh"** kết hợp 3 thành phần của **Bootstrap 6 (6.0.0-alpha.2)**: lưới `.card` responsive 3 địa danh, hộp thoại chi tiết `<dialog class="dialog">` (thay thế Modal của Bootstrap 5) và Accordion dùng thẻ gốc `<details name="ac">` / `<summary>` (không cần JavaScript để đóng mở độc quyền). Trang nạp Bootstrap 6 qua CDN với JS dạng `type="module"`; đề được cập nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

![Demo danh lam thắng cảnh Bài 27](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex27/
    ├── index.html                 (trang chính + script lắng nghe show.bs.dialog)
    ├── css/
    │   └── style.css              (toàn bộ CSS tuỳ biến, nạp trong <head>)
    ├── images/
    │   ├── 2-son-doong.jpg        (Hang Sơn Đoòng)
    │   ├── 5-nekong.jpg           (Đồng bằng sông Cửu Long)
    │   ├── 6-phong-nha.jpg        (Động Phong Nha)
    │   └── demo-giao-dien.png     (ảnh minh họa cho README)
    └── README.md
```
Tất cả thư mục và tệp đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu tiếng Việt và không khoảng trắn theo đúng quy chuẩn nộp bài.

## Usage
1. Mở thư mục `ex27/`.
2. Mở `index.html` bằng trình duyệt có kết nối Internet để nạp Bootstrap 6 alpha từ jsDelivr CDN (không cần máy chủ).
3. Nhấn nút **Chi tiết** trên bất kỳ thẻ nào: hộp thoại `<dialog>` mở ra với tiêu đề và thông tin lịch trình, giá vé tương ứng; đóng bằng nút **Đóng**, nút `×`, phím `Esc` hoặc nhấn ra ngoài nền mờ.
4. Nhấn vào mục **Kinh nghiệm du lịch** hoặc **Chi phí dự kiến**: mở một mục thì mục còn lại tự đóng nhờ thuộc tính `name="ac"` trên `<details>`.
5. Thu nhỏ cửa sổ để kiểm tra lưới: 1 cột dưới `576px`, 2 cột từ `sm` (`576px`), 3 cột từ `lg` (`1024px`).

## Effects
- **Nền & tiêu đề:** `<body class="bg-1">`, nội dung trong `.container.py-7`; `h2.text-center.fg-danger.fw-bold.mb-7` "Danh lam thắng cảnh".
- **Lưới 3 thẻ:** `.row.g-7` (khoảng cách `1.5rem`), mỗi cột `sm:col-6 lg:col-4`; thẻ `.card.h-100.shadow-sm` có `.card-img-top` cao `175px` với `object-fit: cover` và `.card-body` (vốn là Flexbox dọc trong Bootstrap 6).
- **Nội dung thẻ:** `h5.card-title`, `p.card-text.fg-3`, nút `button.btn-solid.theme-danger.mt-auto.w-100` "Chi tiết" với `data-bs-toggle="dialog"`, `data-bs-target="#md"`, kèm `data-title` và `data-info`.
- **Ba địa danh:** Hang Sơn Đoòng (`images/2-son-doong.jpg`), Đồng bằng sông Cửu Long (`images/5-nekong.jpg`), Động Phong Nha (`images/6-phong-nha.jpg`).
- **Accordion:** `div.accordion.theme-primary.mt-7.shadow-sm#ac` chứa 2 `<details class="accordion-item" name="ac">`; mỗi mục có `<summary class="accordion-header">` kèm `<svg class="accordion-icon">` và `.accordion-body`. Mục 1 "Kinh nghiệm du lịch" mặc định `open`; mục 2 "Chi phí dự kiến" mặc định đóng. Không dùng `.collapse`.
- **Dialog:** `<dialog class="dialog" id="md" aria-labelledby="mdTitle">` gồm `.dialog-header` (`h5.dialog-title#mdTitle` + `.btn-close` `data-bs-dismiss="dialog"`), `.dialog-body#mdBody` và `.dialog-footer` với `button.btn-solid.theme-secondary` "Đóng".
- **JavaScript:** `<script>` cuối trang lắng nghe sự kiện `show.bs.dialog` trên `#md`, lấy nút bấm qua `event.relatedTarget` và gán `data-title` / `data-info` vào `#mdTitle` / `#mdBody`.
- **Lưu ý phiên bản:** Bootstrap 6 không còn biến toàn cục `bootstrap`, không dùng `.modal`, `.collapse`, `.btn-danger`, `.text-muted` hay `col-sm-6`; `.card-title` / `.card-text` được bổ sung trong `css/style.css`. Có `:focus-visible`, `prefers-reduced-motion` và `@media (max-width: 768px)`.

## Commit plan
Nên chia lịch sử thành 10–30 commit theo từng bước phát triển (mỗi commit một thay đổi có ý nghĩa, thông điệp rõ ràng), ví dụ: khởi tạo cấu trúc ex27, nạp CDN Bootstrap 6 dạng module, thêm tiêu đề đỏ và nền `.bg-1`, dựng `.row.g-7`, thêm thẻ Hang Sơn Đoòng, thêm thẻ Đồng bằng sông Cửu Long, thêm thẻ Động Phong Nha, thêm 3 ảnh địa danh, cân bằng chiều cao thẻ, thêm Accordion `<details name="ac">`, thêm `<dialog class="dialog" id="md">`, viết JS cập nhật `#mdTitle` / `#mdBody`, tuỳ biến `css/style.css`, thêm responsive và reduced-motion, hoàn thiện README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Chương 4: Thiết kế Giao diện Responsive với Bootstrap 6
- Bài làm: `ex27` (Bài 27)
