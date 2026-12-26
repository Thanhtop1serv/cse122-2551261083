Bài 25 — Trang du lịch với Navbar & Grid (Bootstrap 6)

Description

Xây dựng trang CSE.TLU Travel giới thiệu các điểm đến nổi bật của Việt Nam bằng Bootstrap 6 (6.0.0-alpha.2) nạp qua CDN. Giao diện gồm thanh điều hướng chuyển sang dạng drawer trượt từ phải khi màn hình dưới 1024px, khối Hero "Khám phá Việt Nam", lưới 12 cột với 3 thẻ điểm đến bằng nhau và chân trang màu đen. Đề được cập nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

Structure

cse122-2551261083/
└── ex25/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── 1-vinh-ha-long.jpg
    │   ├── 3-thac-ban-gioc.jpg
    │   ├── 4-fansipan.jpg
    │   └── demo-giao-dien.png   (ảnh minh họa cho README)
    └── README.md

Tất cả thư mục và tệp đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu tiếng Việt và không khoảng trắng theo đúng quy chuẩn nộp bài.

Usage

1. Mở thư mục ex25/.
2. Mở index.html bằng trình duyệt có kết nối Internet để nạp Bootstrap 6 từ jsDelivr CDN (không cần máy chủ).
3. Hoặc chạy máy chủ tĩnh tại thư mục ex25: python -m http.server 8000, rồi truy cập http://localhost:8000.
4. Thu nhỏ cửa sổ xuống dưới 1024px để xuất hiện nút hamburger; nhấn vào để mở menu drawer-end, nhấn nút "Đóng menu" để đóng.

Effects

- Navbar: <nav class="navbar lg:navbar-expand bg-primary">, thương hiệu .navbar-brand.fw-bold "CSE.TLU Travel", nút .btn-icon.navbar-toggler với data-bs-toggle="drawer" / data-bs-target="#menu".
- Drawer: <dialog class="drawer drawer-end" id="menu"> gồm .drawer-header (.drawer-title, .btn-close) và .drawer-body chứa <ul class="nav navbar-nav ms-auto"> với 3 mục: Trang chủ (.active), Điểm đến, Liên hệ.
- Hero Banner: .container.py-7 > .p-7.mb-7.bg-white.rounded-5.shadow-sm với h1.fs-3xl.fw-bold "Khám phá Việt Nam" và p.fg-3.mb-0.
- Lưới 3 thẻ: .row.g-7, mỗi thẻ .md:col-4 (không dùng col-md-4) chứa .card.h-100.shadow-sm; .card-img-top cao 180px, object-fit: cover; .card-body là Flexbox dọc để nút btn-outline theme-primary btn-sm align-self-start "Xem thêm" thẳng hàng ở đáy.
- Chân trang: .bg-black.fg-white.text-center.py-5.mt-7 — "© 2026 CSE.TLU - Bootstrap 6".
- Lưu ý quan trọng: JS của Bootstrap 6 phải nạp dạng type="module", nếu thiếu thì nút hamburger không mở được drawer; prefers-reduced-motion tắt hiệu ứng chuyển động.

Commit plan

Nên chia lịch sử thành 10–30 commit theo từng bước phát triển (mỗi commit một thay đổi có ý nghĩa, thông điệp rõ ràng), ví dụ: khởi tạo cấu trúc, thêm CDN Bootstrap 6, dựng navbar và drawer, thêm Hero Banner, thêm lưới .row.g-7, thêm 3 thẻ điểm đến, thêm ảnh địa danh, cân bằng chiều cao thẻ, tuỳ biến css/style.css, thêm footer, kiểm tra responsive 1024px, hoàn thiện README.

Author

- Mã sinh viên: cse122-2551261083
- Môn học: Lập trình Web — Chương 3: CSS3 Hiện Đại / Bootstrap 6
- Bài làm: ex25 (Bài 25)
