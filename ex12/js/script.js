const form = document.getElementById('form-lich');
const oNgay = document.getElementById('ngay');
const oThang = document.getElementById('thang');
const oNam = document.getElementById('nam');
const toLich = document.getElementById('ket-qua');
const loiChao = document.getElementById('loi-chao');

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function capNhatLich(ngay, thang, nam) {
  const ngayThang = new Date(nam, thang - 1, ngay);

  toLich.querySelector('.nam').textContent = ngayThang.getFullYear();
  toLich.querySelector('.thang').textContent = 'Tháng ' + (ngayThang.getMonth() + 1);
  toLich.querySelector('.ngay').textContent = ngayThang.getDate();
  toLich.querySelector('.thu').textContent = dinhDangThu.format(ngayThang);
}

function capNhatLoiChao() {
  const gio = new Date().getHours();
  let chao = 'Chào buổi tối!';

  if (gio < 12) {
    chao = 'Chào buổi sáng!';
  } else if (gio < 18) {
    chao = 'Chào buổi chiều!';
  }

  loiChao.textContent = chao;
}

const homNay = new Date();
oNgay.value = homNay.getDate();
oThang.value = homNay.getMonth() + 1;
oNam.value = homNay.getFullYear();

capNhatLich(homNay.getDate(), homNay.getMonth() + 1, homNay.getFullYear());
capNhatLoiChao();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  capNhatLich(Number(oNgay.value), Number(oThang.value), Number(oNam.value));
  capNhatLoiChao();
});
