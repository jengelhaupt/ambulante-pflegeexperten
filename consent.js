/* Einwilligungs-Banner (§ 25 TDDDG / DSGVO)
   Optionale Inhalte erst nach Zustimmung laden – so einbinden:
   <script type="text/plain" data-consent="extern" data-src="https://..."></script>
   <iframe data-consent="extern" data-src="https://..." title="Karte"></iframe>  */
(function () {
  var KEY = 'einwilligung', VERSION = 1, MAX = 180 * 24 * 60 * 60 * 1000;

  function lesen() {
    try {
      var d = JSON.parse(localStorage.getItem(KEY));
      return d && d.version === VERSION && Date.now() - d.zeit < MAX ? d : null;
    } catch (e) { return null; }
  }
  function speichern(extern) {
    try { localStorage.setItem(KEY, JSON.stringify({ version: VERSION, extern: extern, zeit: Date.now() })); } catch (e) {}
  }
  function freischalten() {
    document.querySelectorAll('[data-consent="extern"][data-src]').forEach(function (el) {
      var neu = el;
      if (el.tagName === 'SCRIPT') { neu = document.createElement('script'); neu.src = el.dataset.src; el.replaceWith(neu); }
      else { el.src = el.dataset.src; el.removeAttribute('data-src'); }
    });
  }

  var box = document.createElement('div');
  box.className = 'consent';
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Datenschutz-Einstellungen');
  box.hidden = true;
  box.innerHTML =
    '<p><strong>Ihre Privatsphäre</strong><br>Externe Dienste (z. B. Karten oder Videos) laden wir nur mit Ihrer Einwilligung. ' +
    'Dabei können Daten wie Ihre IP-Adresse an Drittanbieter übertragen werden. Ihre Auswahl speichern wir 180 Tage in Ihrem Browser. ' +
    'Sie können sie jederzeit unten auf der Seite unter „Cookie-Einstellungen“ ändern.</p>' +
    '<div><button type="button" data-wahl="nein">Ablehnen</button><button type="button" data-wahl="ja">Akzeptieren</button></div>';
  document.body.appendChild(box);

  function zeigen(an) {
    box.hidden = !an;
    document.body.style.paddingBottom = an ? box.offsetHeight + 'px' : '';
  }

  box.addEventListener('click', function (e) {
    var wahl = e.target.dataset.wahl;
    if (!wahl) return;
    var vorher = lesen();
    speichern(wahl === 'ja');
    zeigen(false);
    if (wahl === 'ja') freischalten();
    else if (vorher && vorher.extern) location.reload();  // Widerruf: geladene Dienste entfernen
  });

  document.querySelectorAll('[data-consent-oeffnen]').forEach(function (b) {
    b.addEventListener('click', function () { zeigen(true); });
  });

  var stand = lesen();
  if (!stand) zeigen(true);
  else if (stand.extern) freischalten();
})();
