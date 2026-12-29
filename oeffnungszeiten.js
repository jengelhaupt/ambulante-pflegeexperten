/* Öffnungszeiten aus dem Google-Unternehmensprofil.
   Wird erst nach Einwilligung geladen (siehe oeffnungszeiten.html). */
(function () {
  var API_KEY  = 'HIER_API_KEY_EINTRAGEN';   // in der Google Cloud auf eure Domain beschränken
  var PLACE_ID = 'HIER_PLACE_ID_EINTRAGEN';  // "Place ID Finder" von Google

  var status = document.getElementById('zeiten-status');
  var liste = document.getElementById('zeiten-liste');
  var quelle = document.getElementById('zeiten-quelle');

  function fehler() {
    status.textContent = 'Die Öffnungszeiten können gerade nicht geladen werden. Bitte rufen Sie uns an: 03622 6599430.';
  }

  window.zeigeOeffnungszeiten = async function () {
    try {
      var lib = await google.maps.importLibrary('places');
      var ort = new lib.Place({ id: PLACE_ID, requestedLanguage: 'de' });
      await ort.fetchFields({ fields: ['regularOpeningHours'] });
      var tage = ort.regularOpeningHours && ort.regularOpeningHours.weekdayDescriptions;
      if (!tage || !tage.length) return fehler();
      tage.forEach(function (zeile) {
        var li = document.createElement('li');
        li.textContent = zeile;
        liste.appendChild(li);
      });
      status.hidden = true;
      quelle.hidden = false;
    } catch (e) {
      console.error(e);
      fehler();
    }
  };
  window.gm_authFailure = fehler;  // ungültiger oder gesperrter Schlüssel

  status.textContent = 'Öffnungszeiten werden geladen …';
  var s = document.createElement('script');
  s.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(API_KEY) +
          '&loading=async&language=de&region=DE&callback=zeigeOeffnungszeiten';
  s.onerror = fehler;
  document.head.appendChild(s);
})();
