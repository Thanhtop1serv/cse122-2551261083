# Bài 23 — Thư viện ảnh nghệ thuật với Zoom hiệu ứng Hover

## Description
Xây dựng trang `index.html` hiển thị **Thư viện ảnh — Hiệu ứng Hover** gồm 6 ảnh danh lam thắng cảnh Việt Nam xếp trên lưới 3 cột. Mỗi ô ảnh bo góc 12px, đổ bóng mềm, cắt phần ảnh tràn bằng `overflow: hidden`; khi rê chuột hoặc dùng phím Tab, ảnh phóng to mượt mà với `transform: scale(1.12)` và lộ ra lớp phủ tên địa danh có nền `linear-gradient` từ trong suốt sang xanh đậm.

![Demo thư viện ảnh Bài 23](images/demo-giao-dien.png)

## Structure
```
cse122-2551261083/
└── ex23/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   ├── 1-vinh-ha-long.jpg
    │   ├── 2-pho-co-hoi-an.jpg
    │   ├── 3-sa-pa.jpg
    │   ├── 4-dao-phu-quoc.jpg
    │   ├── 5-hoang-thanh-thang-long.jpg
    │   ├── 6-phong-nha.jpg
    │   └── demo-giao-dien.png   (ảnh minh họa cho README)
    └── README.md
```
Tất cả thư mục và tệp đặt tên tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dấu tiếng Việt và không khoảng trắng theo đúng quy chuẩn nộp bài.

## Usage
1. Mở thư mục `ex23/`.
2. Mở trực tiếp `index.html` bằng trình duyệt (không cần máy chủ, mọi đường dẫn ảnh đều là đường dẫn tương đối).
3. Hoặc chạy máy chủ tĩnh tại thư mục `ex23`: `python -m http.server 8000`, rồi truy cập `http://localhost:8000`.
4. Rê chuột vào từng ô ảnh hoặc nhấn `Tab` để chuyển tiêu điểm và xem hiệu ứng phóng to cùng tên địa danh.

## Effects
- **Lưới 3 cột:** `grid-template-columns: repeat(3, minmax(0, 1fr))`, chuyển 2 cột ở `820px` và 1 cột ở `560px`.
- **Ô ảnh (`.o-anh`):** `border-radius: 12px`, `overflow: hidden`, `box-shadow` mềm; thẻ `<img>` cao `180px` với `object-fit: cover`.
- **Hover Zoom:** `.o-anh:hover img` (và `:focus-visible img`) dùng `transform: scale(1.12)` với `transition: transform 350ms ease`.
- **Lớp phủ (`.lop-phu`):** `position: absolute; inset: 0` + `linear-gradient(to top, rgba(8, 68, 96, 0.85), rgba(8, 68, 96, 0) 70%)`, chuyển `opacity` mượt để hiện tên địa danh.
- **Khả năng truy cập:** mỗi ảnh có `alt` mô tả, ô ảnh nhận tiêu điểm bàn phím, có `aria-live="polite"`, lớp phủ luôn hiển thị trên màn hình cảm ứng và `prefers-reduced-motion` tắt phóng to.

## Commit plan
Nên chia lịch sử thành 10–30 commit theo từng bước phát triển (mỗi commit một thay đổi có ý nghĩa, thông điệp rõ ràng), ví dụ: khởi tạo cấu trúc, thêm HTML lưới 6 ảnh, thêm CSS lưới 3 cột, thêm bo góc và đổ bóng, thêm `overflow: hidden`, thêm `transform: scale(1.12)`, thêm `.lop-phu` gradient, thêm `transition`, thêm responsive 2/1 cột, thêm `prefers-reduced-motion` và `alt`, hoàn thiện README.

## Author
- Mã sinh viên: `cse122-2551261083`
- Môn học: Lập trình Web — Bài tập HTML/CSS
- Bài làm: `ex23` (Bài 23)
