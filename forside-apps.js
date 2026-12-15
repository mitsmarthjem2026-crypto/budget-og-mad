// Fjern og tilføj apps på forsiden (version 273)
// En app, der fjernes, bliver kun gemt væk – den kan altid hentes frem igen under »Fjernede apps«.
// Hvad der er fjernet, ligger i D.indstil.fjernedeApps, så det følger med i »Gem kopi«.
(function () {
  if (typeof SIDER === 'undefined' || typeof SIDER.forside !== 'function') return;

  var st = document.createElement('style');
  st.id = 'fjernede-apps-stil';
  document.head.appendChild(st);
  var fast = document.createElement('style');
  fast.textContent =
    '.appsknap{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;margin-top:14px;min-height:56px;border:0;border-radius:18px;font:inherit;font-size:18px;font-weight:700;cursor:pointer;background:var(--felt,#eef3ef);color:var(--txt,#173c33)}' +
    '.appsliste{display:flex;flex-direction:column;gap:10px;margin:10px 0 18px}' +
    '.appsraekke{display:flex;align-items:center;gap:12px;padding:8px;border-radius:16px;background:var(--felt,#eef3ef)}' +
    '.appsraekke .foto{flex:0 0 56px;width:56px;height:56px;border-radius:14px;background-size:cover;background-position:center;background-color:#cfd8d3}' +
    '.appsraekke .navn{flex:1;min-width:0;font-size:18px;font-weight:700;overflow-wrap:anywhere}' +
    '.appsraekke button{flex:0 0 auto;min-height:48px;padding:10px 14px;border:0;border-radius:14px;font:inherit;font-size:16px;font-weight:700;cursor:pointer;color:#fff}' +
    '.appsraekke .fjern{background:#b63737}.appsraekke .tilfoej{background:#176348}' +
    '.appstom{padding:12px;border-radius:14px;background:var(--felt,#eef3ef);color:var(--txt,#173c33)}';
  document.head.appendChild(fast);

  function fjernede() {
    try {
      var a = D.indstil && D.indstil.fjernedeApps;
      return Array.isArray(a) ? a.filter(function (k) { return /^[a-z0-9-]+$/i.test(k); }) : [];
    } catch (e) { return []; }
  }
  function saetStil() {
    var css = fjernede().map(function (k) { return '.tiles>.tile.t-' + k + '{display:none!important}'; }).join('');
    if (st.textContent !== css) st.textContent = css;
  }
  function gemListe(a) {
    D.indstil = D.indstil || {};
    D.indstil.fjernedeApps = a;
    save();
    saetStil();
  }
  function noegle(el) {
    var m = String(el.className).match(/(?:^|\s)t-([a-z0-9-]+)/i);
    return m ? m[1] : null;
  }
  // Alle apps, der findes på forsiden lige nu – også dem, der er fjernet.
  // Apps, som brugeren slet ikke har adgang til (skjult af andre regler), tages ikke med.
  function alleApps() {
    var ud = [], set = {};
    st.disabled = true;
    try {
      document.querySelectorAll('.tiles>.tile').forEach(function (el) {
        var k = noegle(el);
        if (!k || set[k]) return;
        if (getComputedStyle(el).display === 'none') return;
        set[k] = 1;
        var tn = el.querySelector('.tn'), te = el.querySelector('.te');
        ud.push({
          k: k,
          navn: ((te ? te.textContent.trim() + ' ' : '') + (tn ? tn.textContent.trim() : k)).trim(),
          foto: el.style.backgroundImage || ''
        });
      });
    } finally { st.disabled = false; }
    return ud;
  }
  function tekst(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function raekke(a, fjernet) {
    return '<div class="appsraekke"><span class="foto" style="background-image:' + tekst(a.foto) + '"></span><span class="navn">' + tekst(a.navn) + '</span>' +
      (fjernet
        ? '<button class="tilfoej" onclick="appTilfoej(\'' + a.k + '\')">➕ Tilføj igen</button>'
        : '<button class="fjern" onclick="appFjern(\'' + a.k + '\')">🗑 Fjern</button>') + '</div>';
  }

  var aaben = false;
  window.visForsideApps = function () {
    var alle = alleApps(), f = fjernede();
    var paa = alle.filter(function (a) { return f.indexOf(a.k) < 0; });
    var vaek = alle.filter(function (a) { return f.indexOf(a.k) >= 0; });
    dlgin.innerHTML =
      '<h2>🧩 Apps på forsiden</h2>' +
      '<p class="muted" style="margin-top:-6px">Fjern de apps, du ikke bruger. Intet bliver slettet – du kan altid hente dem frem igen.</p>' +
      '<h3>På forsiden</h3><div class="appsliste">' +
      (paa.length ? paa.map(function (a) { return raekke(a, false); }).join('') : '<div class="appstom">Der er ingen apps på forsiden lige nu.</div>') +
      '</div><h3>Fjernede apps</h3><div class="appsliste">' +
      (vaek.length ? vaek.map(function (a) { return raekke(a, true); }).join('') : '<div class="appstom">Du har ikke fjernet nogen apps.</div>') +
      '</div>' +
      (vaek.length > 1 ? '<button class="l" style="width:100%;min-height:52px;margin-bottom:10px" onclick="appTilfoejAlle()">➕ Tilføj alle igen</button>' : '') +
      '<button class="b" style="width:100%;min-height:52px" onclick="dlg.close()">✅ Færdig</button>';
    aaben = true;
    if (!dlg.open) dlg.showModal();
  };
  window.appFjern = function (k) {
    var f = fjernede();
    if (f.indexOf(k) < 0) f.push(k);
    gemListe(f);
    visForsideApps();
  };
  window.appTilfoej = function (k) {
    gemListe(fjernede().filter(function (x) { return x !== k; }));
    visForsideApps();
  };
  window.appTilfoejAlle = function () {
    gemListe([]);
    visForsideApps();
  };

  var gf = SIDER.forside;
  SIDER.forside = function () {
    var h = gf.apply(this, arguments);
    saetStil();
    var n = fjernede().length;
    return h + '<button class="appsknap" onclick="visForsideApps()">🧩 Fjern eller tilføj apps' + (n ? ' (' + n + ' fjernet)' : '') + '</button>';
  };
  // Når vinduet lukkes, tegnes forsiden igen, så tallet på knappen passer.
  try {
    dlg.addEventListener('close', function () {
      if (!aaben) return;
      aaben = false;
      if (typeof side !== 'undefined' && side === 'forside') vis();
    });
  } catch (e) {}
  saetStil();
  try { if (typeof side !== 'undefined' && side === 'forside' && document.querySelector('.tiles')) vis(); } catch (e) {}
})();
