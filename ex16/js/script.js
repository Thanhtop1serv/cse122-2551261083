const thanhNhap = document.getElementById('thanh-nhap');
const oNhap = document.getElementById('o-nhap');
const danhSach = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');

let demId = 0;
let dsViec = [
  { ten: 'Đọc chương HTML5 cơ bản', xong: true },
  { ten: 'Làm bài tập CSS Grid', xong: false },
  { ten: 'Quay video OBS nộp bài', xong: false }
].map(taoViec);

function taoViec({ ten, xong }) {
  demId += 1;
  return { id: demId, ten: ten, xong: xong };
}

function taoDong(viec) {
  const dong = document.createElement('li');
  dong.className = 'viec' + (viec.xong ? ' done' : '');
  dong.dataset.id = viec.id;

  const oKiem = document.createElement('button');
  oKiem.type = 'button';
  oKiem.className = 'o-kiem';
  oKiem.title = viec.xong ? 'Bỏ đánh dấu hoàn thành' : 'Đánh dấu hoàn thành';
  oKiem.setAttribute('aria-label', oKiem.title);
  oKiem.setAttribute('aria-pressed', viec.xong ? 'true' : 'false');

  const ten = document.createElement('span');
  ten.className = 'ten-viec';
  ten.textContent = viec.ten;

  const nutXoa = document.createElement('button');
  nutXoa.type = 'button';
  nutXoa.className = 'nut-xoa';
  nutXoa.textContent = 'Xoá';

  dong.append(oKiem, ten, nutXoa);
  return dong;
}

function veDanhSach() {
  danhSach.textContent = '';
  dsViec.forEach(function (viec) {
    danhSach.appendChild(taoDong(viec));
  });

  const soChuaXong = dsViec.filter(function (viec) {
    return !viec.xong;
  }).length;
  chanTrang.textContent = 'Còn ' + soChuaXong + ' việc chưa hoàn thành';
}

thanhNhap.addEventListener('submit', function (event) {
  event.preventDefault();
  const ten = oNhap.value.trim();
  if (ten === '') {
    oNhap.focus();
    return;
  }
  dsViec.push(taoViec({ ten: ten, xong: false }));
  oNhap.value = '';
  veDanhSach();
  oNhap.focus();
});

danhSach.addEventListener('click', function (event) {
  const dong = event.target.closest('li');
  if (!dong) return;

  const viec = dsViec.find(function (muc) {
    return muc.id === Number(dong.dataset.id);
  });
  if (!viec) return;

  if (event.target.closest('.o-kiem')) {
    viec.xong = !viec.xong;
  } else if (event.target.closest('.nut-xoa')) {
    dsViec = dsViec.filter(function (muc) {
      return muc !== viec;
    });
  } else {
    return;
  }
  veDanhSach();
});

veDanhSach();
