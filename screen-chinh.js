// Màn hình chính: bấm tab để đổi nội dung
function chonTab(ten, nut) {
  var tab = document.querySelectorAll('#manhinh-chinh .tab');
  for (var i = 0; i < tab.length; i++) {
    tab[i].classList.remove('chon');
  }
  nut.classList.add('chon');
  document.getElementById('tieude-tab').textContent = ten;
}
