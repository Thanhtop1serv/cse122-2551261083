const formDk = document.getElementById('form-dk');
const oMatKhau = document.getElementById('mat-khau');

const truongHoTen = {
  input: document.getElementById('ho-ten'),
  thongBao: document.getElementById('tb-ho-ten'),
  kiemTra: function (giaTri) {
    const ten = giaTri.trim();
    if (ten === '') return 'Họ và tên không được để trống';
    if (ten.length < 2) return 'Họ và tên phải có ít nhất 2 ký tự';
    return '';
  }
};

const truongEmail = {
  input: document.getElementById('email'),
  thongBao: document.getElementById('tb-email'),
  kiemTra: function (giaTri) {
    const email = giaTri.trim();
    if (email === '') return 'Email không được để trống';
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return '';
    if (email.indexOf('@') !== -1 && email.indexOf('.', email.indexOf('@')) === -1) {
      return 'Email không hợp lệ (thiếu tên miền)';
    }
    return 'Email không hợp lệ';
  }
};

const truongMatKhau = {
  input: oMatKhau,
  thongBao: document.getElementById('tb-mat-khau'),
  kiemTra: function (giaTri) {
    return giaTri.length >= 6 ? '' : 'Mật khẩu phải có ít nhất 6 ký tự';
  }
};

const truongXacNhan = {
  input: document.getElementById('xac-nhan'),
  thongBao: document.getElementById('tb-xac-nhan'),
  daGo: false,
  kiemTra: function (giaTri) {
    if (giaTri === '') return 'Xác nhận mật khẩu không được để trống';
    if (giaTri !== oMatKhau.value) return 'Mật khẩu xác nhận không khớp';
    return '';
  }
};

const cacTruong = [truongHoTen, truongEmail, truongMatKhau, truongXacNhan];

function hienThiKetQua(truong, loi) {
  truong.input.classList.remove('loi', 'ok');
  truong.thongBao.classList.remove('loi', 'ok');

  if (loi === '') {
    truong.input.classList.add('ok');
    truong.thongBao.classList.add('ok');
    truong.thongBao.textContent = '✓ Hợp lệ';
  } else {
    truong.input.classList.add('loi');
    truong.thongBao.classList.add('loi');
    truong.thongBao.textContent = '✗ ' + loi;
  }
}

function kiemTraTruong(truong) {
  const loi = truong.kiemTra(truong.input.value);
  hienThiKetQua(truong, loi);
  return loi === '';
}

function xoaTrangThai(truong) {
  truong.input.classList.remove('loi', 'ok');
  truong.thongBao.classList.remove('loi', 'ok');
  truong.thongBao.textContent = '';
}

cacTruong.forEach(function (truong) {
  truong.input.addEventListener('input', function () {
    kiemTraTruong(truong);
    if (truong === truongMatKhau && truongXacNhan.daGo) {
      kiemTraTruong(truongXacNhan);
    }
  });
});

truongXacNhan.input.addEventListener('input', function () {
  truongXacNhan.daGo = true;
});

formDk.addEventListener('submit', function (event) {
  event.preventDefault();

  let truongLoiDauTien = null;
  cacTruong.forEach(function (truong) {
    const hopLe = kiemTraTruong(truong);
    if (!hopLe && truongLoiDauTien === null) {
      truongLoiDauTien = truong;
    }
  });

  if (truongLoiDauTien !== null) {
    truongLoiDauTien.input.focus();
    return;
  }

  alert('Đăng ký thành công!');
  formDk.reset();
  cacTruong.forEach(xoaTrangThai);
  truongXacNhan.daGo = false;
});
