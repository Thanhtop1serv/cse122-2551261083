const oPhepTinh = document.getElementById('phep-tinh');
const oKetQua = document.getElementById('ket-qua');
const banPhim = document.getElementById('ban-phim');

const CAC_PHEP_TINH = ['+', '−', '×', '÷', '%'];

let bieuThuc = '';

function hienThiBieuThuc() {
  oPhepTinh.textContent = bieuThuc;
}

function themKyTu(kyTu) {
  if (CAC_PHEP_TINH.includes(kyTu)) {
    bieuThuc = bieuThuc.trimEnd() + ' ' + kyTu + ' ';
  } else {
    bieuThuc += kyTu;
  }
  hienThiBieuThuc();
}

function luiLai() {
  bieuThuc = bieuThuc.trimEnd().slice(0, -1).trimEnd();
  hienThiBieuThuc();
}

function xoaHet() {
  bieuThuc = '';
  hienThiBieuThuc();
  oKetQua.textContent = '0';
}

function tinhBieuThuc(chuoi) {
  const s = chuoi
    .replace(/\s+/g, '')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-');

  if (s === '') {
    return null;
  }

  let viTri = 0;

  function docSo() {
    const batDau = viTri;
    while (viTri < s.length && ((s[viTri] >= '0' && s[viTri] <= '9') || s[viTri] === '.')) {
      viTri++;
    }
    if (viTri === batDau) {
      return null;
    }
    const so = Number(s.slice(batDau, viTri));
    return Number.isFinite(so) ? so : null;
  }

  function docNhanTu() {
    if (s[viTri] === '+' || s[viTri] === '-') {
      const dau = s[viTri];
      viTri++;
      const giaTri = docNhanTu();
      if (giaTri === null) {
        return null;
      }
      return dau === '-' ? -giaTri : giaTri;
    }
    if (s[viTri] === '(') {
      viTri++;
      const giaTri = docBieuThuc();
      if (giaTri === null || s[viTri] !== ')') {
        return null;
      }
      viTri++;
      return giaTri;
    }
    return docSo();
  }

  function docHang() {
    let giaTri = docNhanTu();
    if (giaTri === null) {
      return null;
    }
    while (s[viTri] === '*' || s[viTri] === '/' || s[viTri] === '%') {
      const phep = s[viTri];
      viTri++;
      const benPhai = docNhanTu();
      if (benPhai === null) {
        return null;
      }
      if (phep === '*') {
        giaTri *= benPhai;
      } else if (phep === '/') {
        giaTri /= benPhai;
      } else {
        giaTri %= benPhai;
      }
    }
    return giaTri;
  }

  function docBieuThuc() {
    let giaTri = docHang();
    if (giaTri === null) {
      return null;
    }
    while (s[viTri] === '+' || s[viTri] === '-') {
      const phep = s[viTri];
      viTri++;
      const benPhai = docHang();
      if (benPhai === null) {
        return null;
      }
      giaTri = phep === '+' ? giaTri + benPhai : giaTri - benPhai;
    }
    return giaTri;
  }

  const ketQua = docBieuThuc();
  if (ketQua === null || viTri !== s.length || !Number.isFinite(ketQua)) {
    return null;
  }
  return Math.round(ketQua * 1e10) / 1e10;
}

function tinhKetQua() {
  const ketQua = tinhBieuThuc(bieuThuc);
  if (ketQua !== null) {
    oKetQua.textContent = ketQua;
  }
}

banPhim.addEventListener('click', function (suKien) {
  const nut = suKien.target.closest('button');
  if (!nut) {
    return;
  }
  const giaTri = nut.dataset.value;

  if (giaTri === 'C') {
    xoaHet();
  } else if (giaTri === '=') {
    tinhKetQua();
  } else {
    themKyTu(giaTri);
  }
});

document.addEventListener('keydown', function (suKien) {
  const phim = suKien.key;

  if (phim >= '0' && phim <= '9') {
    themKyTu(phim);
  } else if (phim === '.' || phim === ',') {
    themKyTu('.');
  } else if (phim === '+') {
    themKyTu('+');
  } else if (phim === '-') {
    themKyTu('−');
  } else if (phim === '*') {
    themKyTu('×');
  } else if (phim === '/') {
    suKien.preventDefault();
    themKyTu('÷');
  } else if (phim === '%') {
    themKyTu('%');
  } else if (phim === '(' || phim === ')') {
    themKyTu(phim);
  } else if (phim === 'Backspace') {
    luiLai();
  } else if (phim === 'Enter' || phim === '=') {
    tinhKetQua();
  } else if (phim === 'Escape' || phim === 'Delete') {
    xoaHet();
  }
});
