// Burger-Menü: fährt von rechts herein
(function () {
  var menu = document.querySelector('.burger');
  var knopf = menu.querySelector('button');
  function setzen(offen) {
    menu.classList.toggle('offen', offen);
    document.body.classList.toggle('menue-offen', offen);
    knopf.setAttribute('aria-expanded', offen);
  }
  knopf.addEventListener('click', function () { setzen(!menu.classList.contains('offen')); });
  // Schließen: Klick auf einen Link, Klick neben das Menü, Escape, Wechsel zur Desktop-Breite
  document.addEventListener('click', function (e) {
    if (e.target.closest('.burger a[href]') || !e.target.closest('.burger button, .burger nav')) setzen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('offen')) { setzen(false); knopf.focus(); }
  });
  matchMedia('(min-width: 768px)').addEventListener('change', function () { setzen(false); });
})();
