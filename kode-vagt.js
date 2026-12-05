// 🛡️ Kode-vagt (5. dec. 2026) – appen må ALDRIG blive ved med at sende en kode, der ikke virker.
// Baggrund: Hvert kald med en slettet/slukket kode tæller på serveren som et »forkert forsøg«. Efter 20 lukker serveren
// ALLE koder fra den internetforbindelse i 24 timer – det låste Sørens hjem to gange den 5. dec.
// Regel: Svarer serveren, at koden er lukket (min_status ok:false / tjek_kode false), eller kommer »for mange«, så
//  • huskes koden som »fejlet«, den gemte kode fjernes, og login-vinduet vises
//  • ALLE kald med den kode stoppes her i appen – de når aldrig serveren (gælder alle timere: status, statistik, »på nu«, beskeder …)
//  • kun når man SELV skriver en kode (tjek_kode), prøves der igen. Virker den, er spærringen væk.
(function () {
  if (typeof rpc !== 'function') return;
  var FK = KEY + '-kodefejl';
  function fejlKode() { try { return localStorage.getItem(FK) || '' } catch (e) { return '' } }
  var vist = false;
  function fejlet(k, mange) {
    try { localStorage.setItem(FK, k) } catch (e) {}
    var g = null; try { g = loginGemt() } catch (e) {}
    if (g && g.kode === k) {
      try { localStorage.removeItem(KEY + '-login') } catch (e) {}
      var d = document.getElementById('logind');
      if (!vist && !(d && d.open) && typeof visLogin === 'function') {
        vist = true;
        try { if (typeof dlg !== 'undefined' && dlg.open) dlg.close() } catch (e) {}
        visLogin(mange ? 'Der er prøvet for mange gange fra denne internetforbindelse. Vent lidt, og skriv så din kode igen.' : 'Din kode er lukket. Kontakt ' + (typeof EJER === 'string' ? EJER : 'Søren') + ', hvis du skal bruge appen igen. Er du ' + (typeof EJER === 'string' ? EJER : 'Søren') + '? Så skriv din egen ejerkode.');
      }
    }
  }
  var foer = rpc;
  rpc = async function (navn, d) {
    var k = d && typeof d.k === 'string' ? d.k : '';
    // Baggrundskald med en kode, der allerede er fejlet: stop her – intet sendes
    if (navn !== 'tjek_kode' && k && k === fejlKode()) throw new Error('Koden virker ikke – appen prøver ikke igen af sig selv.');
    try {
      var r = await foer.apply(this, arguments);
      if (navn === 'tjek_kode' && k) {
        if (r === true) { if (fejlKode() === k) { try { localStorage.removeItem(FK) } catch (e) {} vist = false } }
        else if (r === false) fejlet(k, false);
      }
      if (navn === 'min_status' && k && r && r.ok === false) fejlet(k, false);
      return r;
    } catch (e) {
      if (k && /for mange/i.test(String(e && e.message))) fejlet(k, true);
      throw e;
    }
  };
  window.kodeVagt = { fejlKode: fejlKode };
})();
