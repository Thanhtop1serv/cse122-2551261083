/* Bài 29 - Chuyển trạng thái active trên thanh phân trang (khuyến khích) */
const pagination = document.getElementById('phanTrang');
const announcement = document.getElementById('thongBaoTrang');

if (pagination) {
  const pageLinks = Array.from(pagination.querySelectorAll('a.page-link[data-page]'));

  const setActivePage = (page) => {
    pageLinks.forEach((link) => {
      const item = link.closest('.page-item');
      const isActive = link.dataset.page === String(page);
      item.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
    if (announcement) {
      announcement.textContent = `Đang chọn trang ${page}`;
    }
  };

  pagination.addEventListener('click', (event) => {
    const link = event.target.closest('a.page-link[data-page]');
    if (!link) return;
    event.preventDefault();

    const current = pagination.querySelector('.page-item.active a.page-link');
    const currentPage = Number(current ? current.dataset.page : 1);
    const target = link.dataset.page === 'next'
      ? Math.min(currentPage + 1, 3)
      : Number(link.dataset.page);

    setActivePage(target);
  });
}
