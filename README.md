CSE122 — Tổng hợp 30 bài thực hành Lập trình Web

Mã sinh viên: cse122-2551261083 · Môn học: Lập trình Web (CSE.TLU) · Tổng số bài: 30 (ex01 – ex30)

Overview (EN)

This repository documents all 30 graded lab exercises of the CSE122 Web Programming course, arranged in four chapters: HTML5 fundamentals (Bài 01–11), interactive JavaScript (Bài 12–17), modern CSS3 layouts & effects (Bài 18–24), and responsive interfaces with Bootstrap 6 (6.0.0-alpha.2) (Bài 25–30). Bài 30 is the capstone Admin Dashboard. Each exercise follows the submission standard cse122-<mã sinh viên>/exNN/ with lowercase hyphenated English names, relative paths and a descriptive README.md. The assignment sheets were updated on 10/12/2026 from Bootstrap 5.3 to Bootstrap 6 (CDN CSS + type="module" JS); submissions before that date follow the older specification.

Chương 1: HTML5 Cơ Bản Thế Nghĩa (Bài 01 – 11)

Bài	Thư mục	Tên bài tập
01	ex01/	Trang thơ "Bốn mùa"
02	ex02/	Quảng cáo tour du lịch "Hành trình Trung Hoa"
03	ex03/	Trang giới thiệu Di sản Vịnh Hạ Long
04	ex04/	Trang giới thiệu thành phố Đà Nẵng
05	ex05/	Trang giới thiệu Công ty Hoa tươi Nhân Ái
06	ex06/	Bảng danh sách "Các món ngon Hà Nội"
07	ex07/	Trang chương trình khuyến mãi đầu gội Double Rich
08	ex08/	Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?"
09	ex09/	Trang Hồ sơ cá nhân trực tuyến (CV Online)
10	ex10/	Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)
11	ex11/	Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

Chương 2: Lập Trình Tương Tác Với JavaScript (Bài 12 – 17)

Bài	Thư mục	Tên bài tập
12	ex12/	Ứng dụng In lịch theo Ngày – Tháng – Năm
13	ex13/	Đồng hồ số điện tử thời gian thực (setInterval)
14	ex14/	Trang chuyển đề "6 Kỳ quan thiên nhiên Việt Nam"
15	ex15/	Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
16	ex16/	Ứng dụng Quản lý danh sách việc cần làm (To-do List)
17	ex17/	Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

Chương 3: CSS3 Hiện Đại — Bố Cục & Hiệu Ứng Nâng Cao (Bài 18 – 24)

Bài	Thư mục	Tên bài tập
18	ex18/	Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột
19	ex19/	Trang địa danh "Mũi Né — Huyền bí và quyến rũ"
20	ex20/	Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter
21	ex21/	Bố cục công thông tin 4 vùng với CSS Grid Areas
22	ex22/	Chuyển đổi giao diện Sáng / Tối với CSS Variables
23	ex23/	Thư viện ảnh nghệ thuật với Zoom hiệu ứng Hover
24	ex24/	Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Chương 4: Thiết Kế Giao Diện Responsive Với Bootstrap 6 (Bài 25 – 30)

Bài	Thư mục	Tên bài tập
25	ex25/	Trang du lịch với Navbar & Grid
26	ex26/	Form đăng ký CLB Lập trình Web
27	ex27/	Trang sản phẩm du lịch với Card, Dialog & Accordion (đề gốc: Card, Modal & Accordion)
28	ex28/	Trình chiếu ảnh Carousel & Tabs
29	ex29/	Bảng dữ liệu sinh viên & Phân trang
30	ex30/	Bảng điều khiển quản trị Admin Dashboard (bài tổng hợp khép lại)

Structure

cse122-2551261083/
├── README.md                  (tài liệu tổng thể về 30 bài tập — tệp này)
├── ex01/ ... ex20/            (Chương 1–3: đã nộp & đã chấm tại repository gốc)
├── ex21/ ... ex24/            (Chương 3: CSS3 hiện đại — có trong bản sao này)
└── ex25/ ... ex30/            (Chương 4: Bootstrap 6 — có trong bản sao này)

Quy chuẩn nộp bài áp dụng cho mọi bài: cse122-<mã sinh viên>/exNN/index.html, exNN/css/style.css, exNN/js/script.js (khi cần tương tác), exNN/images/ (khi cần ảnh) và exNN/README.md. Mọi tên tệp/thư mục dùng tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu cách hay tiếng Việt, và mọi đường dẫn đều là đường dẫn tương đối. Các thư mục ex01/ – ex20/ đã được nộp và chấm điểm ở repository gốc (điểm ghi nhận trong hệ thống nộp bài); bản sao workspace hiện tại chứa đầy đủ ex21/ – ex30/ kèm README.md riêng và ảnh demo.

Usage

1. Chọn thư mục bài cần xem rồi mở index.html trong trình duyệt; không cần bước build hay cài đặt.
2. Các bài ex01/ – ex24/ dùng HTML5/CSS3/JavaScript thuần; từ ex25/ trở đi nạp Bootstrap 6 6.0.0-alpha.2 từ jsDelivr CDN nên cần kết nối Internet, trong đó JS của Bootstrap được nạp với type="module".
3. Mỗi bài trong ex21/ – ex30/ có images/demo-giao-dien.png (hoặc ảnh demo tương ứng) minh họa giao diện trong README.md của bài đó.
4. Để kiểm tra responsive, thu nhỏ cửa sổ xuống 375px (xem thanh cuộn ngang của bảng ở ex29, sidebar chuyển ngang ở ex30, lưới 1 cột ở ex25/ex27).

Tiêu chuẩn chất lượng & kinh nghiệm từ phản hồi chấm điểm

- HTML: đóng đủ thẻ (</script>, </html>, …), dùng thẻ ngữ nghĩa, scope="col"/scope="row", thuộc tính aria-pressed, aria-current, aria-live, aria-label.
- CSS: khai báo :root với --button-background: #2b343a, --active-color: #0d6efd, --frame-background: #1c2226; khung .khung-anh nền tối, bo góc 12px, căn giữa; có transition mượt, :focus-visible, @media responsive và prefers-reduced-motion.
- JavaScript: tách riêng js/script.js và nạp bằng defer thay vì viết inline trong index.html; dùng hàm tái sử dụng và cập nhật trạng thái accessibility cho trình đọc màn hình.
- Tài liệu & lịch sử: mỗi README.md tối thiểu 20 dòng với Description, Structure, Usage, Effects, Author và ảnh demo; lịch sử nên có 10–30 commit có ý nghĩa (trong môi trường hiện tại chưa cài git, nên kế hoạch commit được ghi rõ trong từng README).

Lưu ý khi chuyển từ Bootstrap 5.3 sang Bootstrap 6

- Áp dụng cho ex25/ – ex30/: nạp CSS/JS từ https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/; JS chỉ có dạng module ES (type="module").
- Thay thế lớp đã bỏ: .modal → <dialog class="dialog">, .collapse → <details>/<summary>, .form-select → select.form-control, .btn-primary/.text-bg-* → btn-solid theme-* / badge theme-*, .table-dark → data-bs-theme="dark", .bg-dark/.text-white → bg-inverse/fg-white/fg-opacity-50, data-bs-ride → data-bs-autoplay, .carousel-caption → hộp chữ thích tự dựng trong .carousel-overlay-controls.
- Thang khoảng cách là 0–12 (5 = 1rem, 7 = 1.5rem, 9 = 2rem, 12 = 3rem); cột có tiền tố breakpoint dạng md:col-3, lg:col-4; CSS của Bootstrap nằm trong @layer nên quy tắc trong css/style.css thắng mà không cần !important.

Author

- Mã sinh viên: cse122-2551261083
- Môn học: Lập trình Web — CSE.TLU
- Phạm vi: 30 bài thực hành ex01 – ex30, cập nhật theo đề Bootstrap 6 ngày 10/12/2026.
