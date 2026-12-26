# Bài 30 — Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

## Description
Bài tập tổng hợp khép lại chuỗi 30 bài thực hành giao diện Web: xây dựng trang **"Bảng điều khiển quản trị — CSE.TLU Admin"** toàn màn hình với **Sidebar**, **4 thẻ chỉ số KPI kèm Progress**, và **Danh sách tiến độ theo chương (List Group + Badge)** bằng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua jsDelivr CDN (CSS `<link rel="stylesheet">`, JS `type="module"`). Không dùng ảnh ngoài; toàn bộ CSS tuỳ biến nằm trong `css/style.css`, tương tác nhỏ nằm riêng trong `js/script.js`. Đề được cập nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

![Demo Admin Dashboard Bài 30](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex30/
    ├── index.html               (trang chính: sidebar, KPI, list group)
    ├── css/
    │   └── style.css            (toàn bộ CSS tuỳ biến, nạp trong <head>)
    ├── js/
    │   └── script.js            (đổi mục menu active & phản hồi nút thêm bài tập)
    ├── images/
    │   └── demo-giao-dien.png   (ảnh minh hoa cho README)
    └── README.md
```
Đúng quy chuẩn nộp bài: `cse122-<mã sinh viên>/ex30/index.html`, `ex30/css/style.css`; tên tệp và thư mục tiếng Anh, chữ thường, nối bằng dấu gạch ngang, dùng đường dẫn tương đối.

## Usage
1. Mở `ex30/index.html` trong trình duyệt có kết nối Internet để nạp Bootstrap 6 alpha từ CDN; trang lấp đầy `100vh`.
2. Nhấn **Tổng quan / Sinh viên / Bài tập / Báo cáo** ở thanh bên để chuyển mục `.active` và `aria-current="page"`; vùng `aria-live="polite"` thông báo mục vừa chọn cho trình đọc màn hình.
3. Nhấn nút **+ Thêm bài tập** để xem phản hồi trạng thái (không để nút "chết").
4. Thu nhỏ cửa sổ xuống dưới `768px`: sidebar chuyển thành thanh ngang phía trên, 4 thẻ KPI xếp thành một cột nhờ `.col-12.md:col-3`.

## Effects
- **Khung tổng thể:** `<body class="bg-1">` > `.container-fluid.px-0 > .row.g-0.min-vh-100` (cao tối thiểu `100vh`, không khoảng hở giữa 2 cột).
- **Sidebar:** `aside.sidebar.bg-inverse.fg-white` rộng `230px` định nghĩa trong `css/style.css`; tiêu đề `h5.fw-bold.border-bottom.pb-3` "CSE.TLU Admin"; menu dọc `ul.nav.flex-column.gap-1`, mỗi mục `li.nav-item > a.nav-link.w-100.justify-content-start`; "Tổng quan" có `.active` + `aria-current="page"`, 3 mục còn lại `.fg-white.fg-opacity-50`.
- **Nội dung chính:** `main.col.p-7`; đầu trang `.d-flex.justify-content-between.align-items-center.mb-7` gồm `h3.fw-bold.mb-0` "Bảng điều khiển học phần Web" và `button.btn-solid.theme-primary` "+ Thêm bài tập".
- **4 thẻ KPI:** `.row.g-5.mb-7`, mỗi cột `.col-12.md:col-3` chứa `.card.shadow-sm.border-0.h-100 > .card-body` gồm nhãn `.fg-3.text-sm`, số lớn `h3.fw-bold.fg-*`, và `.progress` cao `6px` (`--bs-progress-height: 6px`) với `role="progressbar"`, `aria-valuenow` > `.progress-bar.theme-*`:
  - Sinh viên: **128**, `.fg-primary`, `.theme-primary`, 80%;
  - Đã nộp: **96**, `.fg-success`, `.theme-success`, 75%;
  - Chưa nộp: **32**, `.fg-warning`, `.theme-warning`, 25%;
  - Điểm TB: **7.8**, `.fg-danger`, `.theme-danger`, 78%.
- **Tiến độ theo chương:** `.card.shadow-sm.border-0` + `ul.list-group.list-group-flush`, 4 dòng `.d-flex.justify-content-between.align-items-center`: Chương 1 "HTML5 cơ bản" (`badge theme-success` "Hoàn thành 100%"), Chương 2 "JavaScript DOM" (`badge theme-primary` "Đang học 85%"), Chương 3 "CSS3 Hiện đại" (`badge theme-info` "Đang học 70%"), Chương 4 "Bootstrap 6" (`badge theme-warning` "Mới 50%").
- **Chất lượng:** Bootstrap 6 dùng `@layer`, nên quy tắc trong `css/style.css` thắng mà không cần `!important`; có `:root` variables (`--button-background`, `--active-color`, `--frame-background`), `.khung-anh`, `transition`, `:focus-visible`, `@media` responsive và `prefers-reduced-motion`.

## Commit plan
Nên chia lịch sử thành 10–30 commit có ý nghĩa, ví dụ: khởi tạo cấu trúc ex30, nạp Bootstrap 6 CDN dạng module, dựng khung `.container-fluid` và `.row.g-0.min-vh-100`, tạo `.sidebar` rộng 230px với nền `bg-inverse`, thêm tiêu đề "CSE.TLU Admin" và menu dọc `.nav.flex-column`, đánh dấu "Tổng quan" `.active` + `aria-current`, dựng head `main.col.p-7` và nút `btn-solid theme-primary`, thêm hàng 4 cột `.col-12.md:col-3`, xây thẻ KPI Sinh viên & progress 80%, thêm 3 thẻ Đã nộp / Chưa nộp / Điểm TB, chỉnh `.progress` cao 6px, dựng thẻ "Tiến độ theo chương" với `list-group-flush`, thêm 4 badge `theme-*`, viết `js/script.js` đổi menu và phản hồi nút, hoàn thiện CSS biến màu/responsive/reduced-motion, tạo ảnh demo và cập nhật README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Chương 4: Thiết kế Giao diện Responsive với Bootstrap 6
- Bài làm: `ex30` (Bài 30)
