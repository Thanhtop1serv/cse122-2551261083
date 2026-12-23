# Bài 21 — Bố cục công thông tin 4 vùng với CSS Grid Areas

## Description
Xây dựng trang `index.html` chia giao diện thành 4 vùng rõ rệt bằng **CSS Grid Areas**, thay thế hoàn toàn thẻ `<frameset>` của các bản bài tập trước. Bản đồ vùng được khai báo bằng `grid-template-areas` với Banner kéo dài suốt 3 cột, Menu dọc rộng 200px, Nội dung chính ở giữa và Quảng cáo bên phải. Khi xem trên thiết bị di động, quy tắc `@media` gộp toàn bộ bố cục về 1 cột. Ngoài ra, phần nội dung tích hợp khung ảnh có các nút chuyển hiệu ứng để bảo đảm đầy đủ tiêu chí về tương tác, khả năng truy cập và responsive.

![Demo giao diện Bài 21](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex21/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── app.js
    ├── images/
    │   ├── LogoTT.gif
    │   ├── Nen_banner.jpg
    │   ├── Qcao01.gif
    │   ├── Qcao02.gif
    │   ├── anh-mau.jpg
    │   └── demo-giao-dien.png
    └── README.md
```
Tất cả thư mục và tệp đều đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu tiếng Việt và không khoảng trắng theo đúng quy chuẩn nộp bài.

## Usage
1. Mở thư mục `ex21/`.
2. Mở trực tiếp `index.html` bằng trình duyệt (không cần máy chủ, mọi đường dẫn đều là đường dẫn tương đối).
3. Hoặc chạy máy chủ tĩnh tại thư mục `ex21`: `python -m http.server 8000`, sau đó truy cập `http://localhost:8000`.
4. Thu nhỏ cửa sổ xuống dưới 600px để kiểm tra bố cục 1 cột trên thiết bị di động.

## Effects
- **Bố cục 4 vùng:** `grid-template-areas: "banner banner banner" "menu content ads"`, chuyển thành 1 cột ở `@media (max-width: 600px)`.
- **Banner:** nền đỏ `#C62828` kết hợp ảnh `Nen_banner.jpg`, logo `LogoTT.gif` và tiêu đề "Hệ thống bài tập Lập trình Web".
- **Menu dọc:** chuyển sắc `#C62828` → `#8E0000`, 4 mục liên kết.
- **Hiệu ứng ảnh:** các nút "Bản gốc", "Đen trắng", "Làm mờ", "Phóng to" cập nhật `image.dataset.effect`, đặt lại `aria-pressed` cho toàn bộ nút và thông báo trạng thái qua `aria-live="polite"`.
- **Chuyển động mượt:** `.khung-anh img` có `transition: filter 350ms ease, transform 350ms ease`, bị tắt khi hệ điều hành bật `prefers-reduced-motion`.
- **Responsive:** `img { max-width: 100%; height: auto; }`, giảm padding, xếp chồng chú thích và nút bấm trên màn hình nhỏ.

## Commit plan
Nộp bài nên chia lịch sử thành 10–30 commit theo từng bước phát triển (mỗi commit một thay đổi có ý nghĩa, thông điệp rõ ràng), ví dụ: khởi tạo cấu trúc thư mục, thêm HTML 4 vùng, thêm CSS Grid Areas, thêm biến màu `:root`, tạo ảnh nền và logo, hoàn thiện menu, thêm khung ảnh, viết JS chuyển hiệu ứng, thêm transition, thêm responsive, thêm prefers-reduced-motion, hoàn thiện README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Bài tập HTML/CSS
- Bài làm: `ex21` (Bài 21)
