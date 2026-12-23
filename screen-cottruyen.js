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
  if (dong >= cotTruyen.length) return;         // hết truyện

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

// Chạm vào khung: hiện hết cốt truyện ngay
function hienHetTruyen() {
  luotGhi++;
  var khung = document.getElementById('cottruyen');
  khung.innerHTML = '';
  for (var i = 0; i < cotTruyen.length; i++) {
    var doan = document.createElement('p');
    doan.textContent = cotTruyen[i];
    khung.appendChild(doan);
  }
}
