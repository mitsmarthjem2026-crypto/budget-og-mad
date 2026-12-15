// 🔕 Stille app (Mad 4 v206 / Mit Køkken v245, 5. dec. 2026) – Sørens regel: vi må aldrig vække eller forstyrre folk.
// • NATTERO: i tidsrummet (standard kl. 18–08, Søren kan ændre det i Kontrolcentret: rpc('nattero')) siger appen INTET
//   om ting fra Søren: ingen pop-up, ingen besked-boble, ingen lyd eller vibration. Det vises stille, når man åbner appen om dagen.
// • Brugeren vælger selv under Indstillinger: »Giv mig besked om opdateringer og beskeder fra Søren« – Fra som standard.
// • Opdateringer: højst én »✨ Ny opdatering«-boks om ugen, »Vent« = 7 dage, og appen genindlæser aldrig af sig selv.
//   Er beskeder slået fra (eller er det nat), ligger opdateringen klar under Indstillinger → »✨ Opdatering klar«.
// • Brugerens EGNE påmindelser (fx i kalenderen) er deres eget valg og bliver ikke rørt.
(function () {
  const NK = 'madapp-v1-nattero', VALG = 'madapp-v1-sorenbeskeder', VIST = 'madapp-v1-opdvist', KEYP = typeof KEY === 'string' ? KEY : 'madapp-v1';
  const EJ = typeof EJER === 'string' ? EJER : 'Søren';
  const hentNat = () => { try { const n = JSON.parse(localStorage.getItem(NK) || 'null'); if (n && n.fra >= 0 && n.fra <= 23 && n.til >= 0 && n.til <= 23) return n } catch (x) {} return {fra: 18, til: 8} };
  window.erNat = function (nu) {
    const n = hentNat(), h = (nu || new Date()).getHours();
    return n.fra === n.til ? false : n.fra > n.til ? (h >= n.fra || h < n.til) : (h >= n.fra && h < n.til);
  };
  window.beskederFraSoeren = () => localStorage.getItem(VALG) !== '0'; // Mit Køkken (ejerens egen app): Til som standard
  window.maaForstyrre = () => beskederFraSoeren() && !erNat();
  async function hentNattero() { if (typeof rpc !== 'function' || navigator.onLine === false) return; try { const r = await rpc('nattero', {}); if (r && typeof r.fra === 'number' && typeof r.til === 'number') localStorage.setItem(NK, JSON.stringify({fra: r.fra, til: r.til})) } catch (x) {} }
  hentNattero(); setInterval(hentNattero, 30 * 60000);

  // Beskeder/bobler, der handler om ting fra Søren, vises ikke, når det ikke er tilladt
  const FRA_SOEREN = new RegExp('fra ' + EJ + '|svar fra|📩|📋|SPØRGESKEMA|FLERE OPSKRIFTER|Ny opdatering', 'i'), PAAMIND = /Tid til backup|🔔 /;
  if (typeof toast === 'function') {
    const toastFoer = toast;
    toast = function (t) {
      t = String(t || '');
      if (FRA_SOEREN.test(t) && !maaForstyrre()) { gemTilSenere(t); return } // ting fra Søren: kun hvis brugeren har sagt ja, og aldrig om natten
      if (PAAMIND.test(t) && erNat()) { gemTilSenere(t); return }           // appens egne påmindelser: aldrig om natten
      return toastFoer.apply(this, arguments);
    };
  }
  // Det, der blev holdt tilbage, vises stille én gang, når man åbner appen om dagen (uden lyd, uden pop-up – kun i Indstillinger)
  function gemTilSenere(t) { try { const l = JSON.parse(localStorage.getItem('madapp-v1-senere') || '[]'); if (!l.includes(t)) l.push(t); localStorage.setItem('madapp-v1-senere', JSON.stringify(l.slice(-10))) } catch (x) {} }

  // ---------- Opdateringer: højst én boks om ugen, »Vent« = 7 dage, ingen selv-genindlæsning ----------
  let ventende = null;
  if (typeof visOpdatering === 'function') {
    const opdFoer = visOpdatering;
    visOpdatering = function (w, selv) { // selv = brugeren har selv trykket »Søg efter opdatering« (version 271)
      ventende = w;
      const sidst = +localStorage.getItem(VIST) || 0, vent = +localStorage.getItem(KEYP + '-vent') || 0;
      if (!selv && (!maaForstyrre() || Date.now() - sidst < 7 * 864e5 || Date.now() < vent)) return; // ligger klar under Indstillinger
      localStorage.setItem(VIST, Date.now());
      opdFoer.apply(this, arguments);
      setTimeout(() => { const v = document.getElementById('opdvent'); if (v) v.onclick = () => { localStorage.setItem(KEYP + '-vent', Date.now() + 7 * 864e5); const d = document.getElementById('opd'); if (d) d.remove(); (typeof toast === 'function' ? toast : alert)('OK – opdateringen ligger klar under ⚙️ Indstillinger. Jeg spørger igen om en uge.') } }, 300);
    };
  }
  window.opdaterNu = function () { if (!ventende) { (typeof toast === 'function' ? toast : alert)('Der er ingen ny opdatering lige nu ✔'); return } localStorage.setItem(KEYP + '-test', Date.now()); ventende.postMessage('OPDATER') };

  // ---------- Indstillinger ----------
  if (typeof visIndstillinger === 'function') {
    const viFoer = visIndstillinger;
    visIndstillinger = function () {
      viFoer.apply(this, arguments);
      if (dlgin.querySelector('#stilleboks')) return; const h2 = dlgin.querySelector('h2'); if (!h2) return;
      const n = hentNat(), til = beskederFraSoeren(), b = document.createElement('div'); b.id = 'stilleboks';
      b.style.cssText = 'background:var(--felt);border-radius:14px;padding:12px;margin:8px 0';
      b.innerHTML = `${ventende ? '<button class="b" style="width:100%;margin-bottom:8px" onclick="opdaterNu()">✨ Opdatering klar – opdater nu</button>' : ''}
        <div class="row" style="align-items:center"><span style="flex:1"><b>🔔 Giv mig besked om opdateringer</b><br><span class="muted" style="font-size:13px">Aldrig om natten (kl. ${String(n.fra).padStart(2, '0')}–${String(n.til).padStart(2, '0')}). Ingen lyd og ingen vibration.</span></span><button class="${til ? 'b' : 'l'}" onclick="localStorage.setItem('${VALG}','${til ? '0' : '1'}');visIndstillinger()">${til ? 'Til' : 'Fra'}</button></div>`;
      h2.after(b);
    };
  }
})();
