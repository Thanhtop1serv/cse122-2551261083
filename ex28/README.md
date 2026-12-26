# Bài 28 — Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

## Description
Xây dựng trang giới thiệu hành trình du lịch **"Khám phá điểm đến"** kết hợp **Carousel** (trình chiếu ảnh dựa trên CSS scroll-snap) và **Nav Pills / Tab Content** (chuyển đổi thông tin tour) của **Bootstrap 6 (6.0.0-alpha.2)**. Trang nạp Bootstrap 6 qua CDN, JavaScript nạp dạng `type="module"`; toàn bộ CSS tuỳ biến đặt trong `css/style.css` và nạp qua `<link rel="stylesheet">`. Đề được cập nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

![Demo Carousel & Tabs Bài 28](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex28/
    ├── index.html                 (trang chính: carousel + nav pills + tab content)
    ├── css/
    │   └── style.css              (toàn bộ CSS tuỳ biến, nạp trong <head>)
    ├── images/
    │   ├── 1-vinh-ha-tong.jpg     (slide 1 - Vịnh Hạ Long)
    │   ├── 2-son-doong.jpg        (slide 2 - Hang Sơn Đoòng)
    │   ├── 3-thac-ban-gioc.jpg    (slide 3 - Thác Bản Giốc)
    │   └── demo-giao-dien.png     (ảnh minh họa cho README)
    └── README.md
```
Cấu trúc đúng quy chuẩn: `cse122-<mã sinh viên>/ex28/index.html`, `ex28/css/style.css`, `ex28/images/`; tên tệp và thư mục tiếng Anh, chữ thường, nối bằng dấu gạch ngang, dùng đường dẫn tương đối.

## Usage
1. Mở thư mục `ex28/` và mở `index.html` trong trình duyệt có kết nối Internet để nạp Bootstrap 6 alpha từ jsDelivr CDN.
2. Carousel tự chạy khi mở trang nhờ `data-bs-autoplay="true"`; nhấn nút **Trước** / **Tiếp** hoặc 3 chấm chỉ mục để chuyển slide, di chuột lên ảnh sẽ tạm dừng.
3. Nhấn **Giới thiệu**, **Lịch trình** hoặc **Chi phí** để đổi nội dung trong khung thông tin phía dưới (không cần viết thêm JavaScript).
4. Dùng phím mũi tên trái/phải khi carousel được focus hoặc phím `Tab` để điều hướng các nút điều khiển và tab.

## Effects
- **Nền & tiêu đề:** `<body class="bg-1">`; nội dung trong `.container` giới hạn `max-width: 900px`; `h1.text-center` "Khám phá điểm đến" màu xanh đậm `#0b3d6b`.
- **Carousel:** `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` với `data-bs-autoplay="true"` (thay cho `data-bs-ride` của v5). `.carousel-inner` chứa 3 `.carousel-item.position-relative`, ảnh `img.d-block.w-100` cao `360px`, `object-fit: cover`; slide đầu có `.active`.
- **Chữ thích tự dựng:** Bootstrap 6 không còn `.carousel-caption`, nên mỗi slide dùng `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` gồm `h5` tiêu đề và `p.mb-0` mô tả: Vịnh Hạ Long ("Kỳ quan thiên nhiên thế giới"), Hang Sơn Đoòng ("Khám phá lòng đất kỳ vĩ"), Thác Bản Giốc ("Vẻ đẹp biên cương Việt Nam").
- **Điều khiển:** `.carousel-overlay-controls` đặt sau `.carousel-inner` bên trong `#trinh`, gồm nút lùi `button.btn-icon.btn-subtle.theme-secondary` (`span.carousel-icon-prev` + `span.visually-hidden` "Trước"), `.carousel-indicators` với 3 nút `data-bs-target="#trinh"` / `data-bs-slide-to="0|1|2"` (nút đầu `.active`) và nút tới tương tự (`span.carousel-icon-next`, "Tiếp").
- **Tabs:** `ul.nav.nav-pills.justify-content-center.mt-7` gồm 3 `button.nav-link` dùng chung `data-bs-toggle="tab"` với `data-bs-target="#t1|#t2|#t3"`; khung `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `.tab-pane`, `#t1` có `.show.active`, không dùng `.fade`.
- **Chất lượng:** có `:root` variables, `.khung-anh`, `transition`, `:focus-visible`, `@media (max-width: 768px)` / `(max-width: 576px)` và `prefers-reduced-motion`.

## Commit plan
Nên chia lịch sử thành 10–30 commit có ý nghĩa, ví dụ: khởi tạo cấu trúc ex28, nạp CDN Bootstrap 6 dạng module, thêm nền `.bg-1` và tiêu đề căn giữa, dựng khung `#trinh.carousel.carousel-overlay.slide`, thêm slide 1 Vịnh Hạ Long, thêm slide 2 Hang Sơn Đoòng, thêm slide 3 Thác Bản Giốc, tạo 3 ảnh địa danh, thêm hộp chữ thích tự dựng, thêm điều khiển và chỉ mục, bật `data-bs-autoplay`, dựng `ul.nav.nav-pills`, thêm 3 `.tab-pane` nội dung tour, hoàn thiện `css/style.css`, thêm responsive và reduced-motion, cập nhật README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Chương 4: Thiết kế Giao diện Responsive với Bootstrap 6
- Bài làm: `ex28` (Bài 28)
