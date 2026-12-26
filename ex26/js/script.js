/* =========================================================
   Bài 26 - Xử lý form đăng ký CLB Lập trình Web
   Kiểm tra bắt buộc bằng checkValidity(), hiện thông báo
   thành công vào #ketQua, ẩn lại khi nhấn "Nhập lại".
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('frmClb');
  const ketQua = document.getElementById('ketQua');

  if (!form || !ketQua) {
    return;
  }

  const hoTen = document.getElementById('hoTen');
  const maSV = document.getElementById('maSV');
  const lop = document.getElementById('lop');

  form.addEventListener('submit', (e) => {
    // Chặn tải lại trang
    e.preventDefault();

    // Kiểm tra các trường bắt buộc theo chuẩn HTML5
    if (!form.checkValidity()) {
      ketQua.classList.add('d-none');
      ketQua.textContent = '';
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    const kyNang = form.querySelector('input[name="kyNang"]:checked');
    const tenKyNang = kyNang ? kyNang.value : 'Chưa chọn';

    // Dùng textContent để an toàn trước ký tự đặc biệt do người dùng nhập
    ketQua.textContent =
      `Đăng ký thành công: ${hoTen.value.trim()} (${maSV.value.trim()} - ${lop.value}) / Kỹ năng: ${tenKyNang}`;
    ketQua.classList.remove('d-none');
  });

  // Khi nhấn "Nhập lại" thì ẩn hộp thông báo
  form.addEventListener('reset', () => {
    ketQua.classList.add('d-none');
    ketQua.textContent = '';
  });
});
