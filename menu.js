// Burger-Menü schließen: nach Klick auf einen Link oder mit Escape
(function () {
  var menu = document.querySelector('.burger');
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a[href]')) menu.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
})();
