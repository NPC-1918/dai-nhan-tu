// Cốt truyện hiện ra từ từ, từng chữ một
var luotGhi = 0;   // mỗi lần ghi mới có một số riêng, để biết lúc nào cần dừng

// Bắt đầu ghi từ đầu
function batDauGhi() {
  document.getElementById('cottruyen').innerHTML = '';
  luotGhi++;
  ghiDong(0, 0, luotGhi);
}

// Ghi dần dòng số "dong", đã ghi "chu" chữ
function ghiDong(dong, chu, luot) {
  if (luot !== luotGhi) return;                 // đã bị dừng thì thôi
  if (dong >= cotTruyen.length) {               // hết truyện: nghỉ một lát rồi ra màn hình chính
    setTimeout(function () {
      if (luot === luotGhi) sangManChinh();
    }, 2500);
    return;
  }

  var khung = document.getElementById('cottruyen');
  var chuVan = cotTruyen[dong];

  if (chu === 0) {
    khung.appendChild(document.createElement('p'));   // mở đoạn mới
  }
  var doan = khung.lastChild;

  if (chu < chuVan.length) {
    doan.textContent = chuVan.slice(0, chu + 1);
    setTimeout(function () { ghiDong(dong, chu + 1, luot); }, 60);
  } else {
    setTimeout(function () { ghiDong(dong + 1, 0, luot); }, 900);   // nghỉ rồi sang đoạn kế
  }
}

// Dừng ghi (khi thoát trang)
function dungGhi() {
  luotGhi++;
}

// Bấm nút bỏ qua: sang màn hình chính ngay
function boQuaTruyen() {
  sangManChinh();
}
