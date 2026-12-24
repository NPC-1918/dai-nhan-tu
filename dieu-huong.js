// Chuyển qua lại giữa các trang
var dangChuyen = false;

// Bấm nút: màn hình nhiễu rồi sang trang mới
function chuyenTrang(ten) {
  if (dangChuyen) return;
  dangChuyen = true;
  document.getElementById('batdau').classList.add('nhieu');

  setTimeout(function () {
    document.getElementById('batdau').hidden = true;
    document.getElementById(ten).hidden = false;

    // trang Bắt đầu: cốt truyện hiện ra từ từ
    if (ten === 'trang-choi') {
      batDauGhi();
    }
  }, 900);
}

// Bấm Quay lại: về màn hình bắt đầu
function veBatDau() {
  dungGhi();
  dongChiSo();
  var trang = document.querySelectorAll('.trang');
  for (var i = 0; i < trang.length; i++) {
    trang[i].hidden = true;
  }
  document.getElementById('batdau').classList.remove('nhieu');
  document.getElementById('batdau').hidden = false;
  dangChuyen = false;
}
