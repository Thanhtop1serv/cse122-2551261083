const oGioChuc = document.getElementById('gio-chuc');
const oGioDonVi = document.getElementById('gio-don-vi');
const oPhutChuc = document.getElementById('phut-chuc');
const oPhutDonVi = document.getElementById('phut-don-vi');
const oGiayChuc = document.getElementById('giay-chuc');
const oGiayDonVi = document.getElementById('giay-don-vi');
const loiChao = document.getElementById('loi-chao');
const dsHaiCham = document.querySelectorAll('.hai-cham');

function datAnh(oAnh, chiSo) {
  oAnh.src = 'images/0' + chiSo + '.gif';
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  datAnh(oGioChuc, Math.floor(gio / 10));
  datAnh(oGioDonVi, gio % 10);
  datAnh(oPhutChuc, Math.floor(phut / 10));
  datAnh(oPhutDonVi, phut % 10);
  datAnh(oGiayChuc, Math.floor(giay / 10));
  datAnh(oGiayDonVi, giay % 10);

  const dangSang = giay % 2 === 0;
  dsHaiCham.forEach(function (anh) {
    anh.classList.toggle('nhap-nhay-an', !dangSang);
  });

  let chao = 'Chào buổi tối';
  if (gio < 12) {
    chao = 'Chào buổi sáng';
  } else if (gio < 18) {
    chao = 'Chào buổi chiều';
  }
  loiChao.textContent = chao;
}

capNhat();
setInterval(capNhat, 1000);
