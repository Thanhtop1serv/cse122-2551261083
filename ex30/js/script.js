/* Bài 30 - Chuyển mục menu đang chọn & phản hồi nút "+ Thêm bài tập" */
const menu = document.getElementById('menuQuanTri');
const addButton = document.getElementById('themBaiTap');
const notice = document.getElementById('thongBao');

if (menu) {
  menu.addEventListener('click', (event) => {
    const link = event.target.closest('a.nav-link');
    if (!link) return;
    event.preventDefault();

    menu.querySelectorAll('a.nav-link').forEach((item) => {
      item.classList.remove('active');
      item.removeAttribute('aria-current');
    });
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
    if (notice) notice.textContent = `Đã chọn mục ${link.textContent.trim()}`;
  });
}

if (addButton) {
  addButton.addEventListener('click', () => {
    if (notice) notice.textContent = 'Đã kích hoạt nút thêm bài tập.';
  });
}
