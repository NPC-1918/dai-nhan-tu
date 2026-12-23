// Các nút tan biến, đổi chỗ cho nhau, lặp đi lặp lại
function doiCho() {
  // đang ở trang khác thì chờ, chưa đổi chỗ
  if (dangChuyen) {
    setTimeout(doiCho, 2000);
    return;
  }

  var menu = document.getElementById('menu');
  var nut = menu.querySelectorAll('button');

  // chọn ngẫu nhiên 2 nút khác nhau
  var a = Math.floor(Math.random() * nut.length);
  var b = (a + 1 + Math.floor(Math.random() * (nut.length - 1))) % nut.length;
  var nutA = nut[a];
  var nutB = nut[b];

  // 1) giựt giựt báo hiệu
  menu.classList.add('giut');

  setTimeout(function () {
    // 2) hai nút tan biến
    nutA.classList.add('tan');
    nutB.classList.add('tan');
  }, 900);

  setTimeout(function () {
    // 3) lúc đã biến mất: đổi chỗ, ngừng giựt
    var cho = document.createElement('span');
    menu.insertBefore(cho, nutA);
    menu.insertBefore(nutA, nutB);
    menu.insertBefore(nutB, cho);
    menu.removeChild(cho);
    menu.classList.remove('giut');

    // 4) hiện lại
    nutA.classList.remove('tan');
    nutB.classList.remove('tan');
  }, 2300);

  // lần sau: chờ 4 đến 8 giây
  setTimeout(doiCho, 2300 + 4000 + Math.random() * 4000);
}

setTimeout(doiCho, 3000);
