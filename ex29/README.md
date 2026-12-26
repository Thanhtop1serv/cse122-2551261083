# Bài 29 — Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

## Description
Xây dựng trang **"Bảng kết quả học tập"** trình bày dữ liệu 5 sinh viên theo chuẩn quản trị kèm **huy hiệu học kỳ**, **badge trạng thái** và **thanh phân trang** bằng **Bootstrap 6 (6.0.0-alpha.2)** nạp qua jsDelivr CDN (CSS `<link rel="stylesheet">`, JS `type="module"`). Không dùng ảnh ngoài; toàn bộ CSS tuỳ biến nằm trong `css/style.css`, phần script nhỏ chuyển trang nằm riêng trong `js/script.js`. Đề được cập nhật ngày 10/12/2026 từ Bootstrap 5.3 sang Bootstrap 6.

![Demo Bảng kết quả học tập Bài 29](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex29/
    ├── index.html               (trang chính: tiêu đề, bảng, phân trang)
    ├── css/
    │   └── style.css            (toàn bộ CSS tuỳ biến, nạp trong <head>)
    ├── js/
    │   └── script.js            (chuyển .active / aria-current khi bấm số trang)
    ├── images/
    │   └── demo-giao-dien.png   (ảnh minh hoa cho README)
    └── README.md
```
Đúng quy chuẩn nộp bài: `cse122-<mã sinh viên>/ex29/index.html`, `ex29/css/style.css`; tên tệp và thư mục tiếng Anh, chữ thường, nối bằng dấu gạch ngang, dùng đường dẫn tương đối.

## Usage
1. Mở `ex29/index.html` trong trình duyệt có kết nối Internet để nạp Bootstrap 6 alpha từ CDN; không cần cài đặt hay máy chủ cục bộ.
2. Kéo ngang bảng trên màn hình nhỏ (thử thu nhỏ xuống `375px`) để thấy `.table-responsive` tạo thanh cuộn ngang, tránh tràn khung trang.
3. Di chuột qua từng dòng để thấy hiệu ứng `.table-hover`; các dòng sọc xen kẽ nhờ `.table-striped`.
4. Bấm **1 / 2 / 3** hoặc **Sau** trên thanh phân trang để chuyển lớp `.active` và `aria-current="page"` sang trang tương ứng (thông báo cho trình đọc màn hình qua `aria-live="polite"`). Nút **Trước** ở trạng thái `.disabled` vì đang ở trang 1.

## Effects
- **Nền & khung:** `<body class="bg-1 py-7">` nền xám nhạt; nội dung nằm trong `.container > .card.shadow-sm > .card-body.p-7`.
- **Thanh tiêu đề:** `.d-flex.justify-content-between.align-items-center.gap-3.mb-5.flex-wrap` gồm tiêu đề "Bảng kết quả học tập" bên trái và `span.badge.badge-lg.theme-primary` "Học kỳ 2 - 2026" bên phải.
- **Bảng:** `.table-responsive > table.table.table-striped.table-hover.align-middle.mb-0#bangSV` với `<thead data-bs-theme="dark">` (thay cho `.table-dark` đã bỏ) gồm 6 cột `<th scope="col">`: `#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`. Dữ liệu: 2251172001 Nguyễn Văn An (64KTPM1, 8.6, Đạt), 2251172002 Trần Thị Bình (64KTPM1, 7.9, Đạt), 2251172003 Lê Hoàng Cường (64KTPM2, 6.5, Đạt), 2251172004 Phạm Minh Dũng (64KTPM2, 4.2, Thi lại), 2251172005 Hoàng Thu Hà (64CNTT1, 9.1, Đạt).
- **Huy hiệu trạng thái:** dùng `span.badge.theme-success` ("Đạt") và `span.badge.theme-warning` ("Thi lại") — Bootstrap 6 tự chọn màu chữ tương phản thay cho `text-bg-*` đã bỏ.
- **Phân trang:** `<nav aria-label="..."> > ul.pagination.justify-content-center.mb-0` gồm `li.page-item.disabled` "Trước", `li.page-item.active` trang 1 (`a.page-link[aria-current="page"]`), trang 2, trang 3 và nút "Sau"; mỗi mục là `li.page-item > a.page-link`.
- **Chất lượng:** có `:root` variables (`--button-background`, `--active-color`, `--frame-background`), `.khung-anh`, `transition`, `:focus-visible`, `@media` responsive và `prefers-reduced-motion`.

## Commit plan
Nên chia lịch sử thành 10–30 commit có ý nghĩa, ví dụ: khởi tạo cấu trúc ex29, nạp Bootstrap 6 CDN dạng module, thêm nền `.bg-1` và khung `.card`, dựng thanh tiêu đề và badge học kỳ, tạo `.table-responsive` và `<thead>` tối, thêm 6 cột `<th scope="col">`, thêm 5 dòng dữ liệu sinh viên, thêm badge `theme-success`/`theme-warning`, dựng `ul.pagination` với Trước/1/2/3/Sau, đánh dấu `.disabled` và `aria-current`, viết `js/script.js` chuyển trang, hoàn thiện `css/style.css` với biến màu, thêm responsive và reduced-motion, tạo ảnh demo và cập nhật README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Chương 4: Thiết kế Giao diện Responsive với Bootstrap 6
- Bài làm: `ex29` (Bài 29)
