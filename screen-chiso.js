// Bảng chỉ số: bấm avatar để mở, bấm Đóng hoặc bấm ra ngoài để đóng
function moChiSo() {
  var danhSach = document.getElementById('danhsach-chiso');
  danhSach.innerHTML = '';

  // viết từng dòng chỉ số từ data-chiso.js
  for (var i = 0; i < chiSo.length; i++) {
    var dong = document.createElement('div');
    dong.className = 'dong';

    var ten = document.createElement('span');
    ten.textContent = chiSo[i][0];

    var giaTri = document.createElement('b');
    giaTri.textContent = chiSo[i][1];

    dong.appendChild(ten);
    dong.appendChild(giaTri);
    danhSach.appendChild(dong);
  }

  // vẽ các ô của túi đồ (chỉ vẽ một lần)
  var tui = document.getElementById('tui-do');
  if (tui.children.length === 0) {
    for (var k = 0; k < soOTui; k++) {
      var o = document.createElement('div');
      o.className = 'o-tui';
      tui.appendChild(o);
    }
  }

  document.getElementById('thongtin-nhanvat').textContent = thongTin.ten + ' · ' + thongTin.cap;
  document.getElementById('bangchiso').hidden = false;
}

function dongChiSo() {
  document.getElementById('bangchiso').hidden = true;
}
