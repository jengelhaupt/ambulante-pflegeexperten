(function () {
  var form = document.querySelector('.formular');
  var datei = form.querySelector('input[type="file"]');
  var meldung = document.getElementById('meldung');

  datei.addEventListener('change', function () {
    var summe = Array.from(datei.files).reduce(function (s, f) { return s + f.size; }, 0);
    datei.setCustomValidity(summe > 5 * 1024 * 1024 ? 'Die Dateien dürfen zusammen höchstens 5 MB groß sein.' : '');
    datei.reportValidity();
  });

  var status = new URLSearchParams(location.search).get('status');
  if (status) {
    meldung.textContent = status === 'ok'
      ? 'Vielen Dank! Ihre Anfrage wurde gesendet.'
      : 'Die Anfrage konnte nicht gesendet werden. Bitte prüfen Sie Ihre Angaben oder rufen Sie uns an.';
    meldung.hidden = false;
  }
})();
