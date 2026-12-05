// Budget og Mad – 🥫 Lager som fane i Kalender (version 231, 5. dec. 2026)
// • Hvad har jeg derhjemme: Køleskab, Fryser og Skabe, med holdbarhed i farver.
// • 📷 Scan varer med kameraet: »➕ Køb ind« lægger på lager (+1), »➖ Brugt« tager af lager (−1).
//   Kun stregkodens nummer sendes til Open Food Facts for at finde navnet. Navnet huskes på telefonen (D.stregkoder).
// • 🧊 Foto af køleskabet: appen ser efter varer på billedet (gratis, på telefonen selv: TensorFlow COCO-SSD + tekst på pakker
//   med Tesseract) – du retter listen, før noget gemmes. Det seneste billede gemmes kun på denne enhed (localStorage).
// Alt gemmes kun på denne telefon/PC – intet sendes til en server.
(function () {
  if (typeof SIDER !== 'object' || typeof SIDER.kalender !== 'function') return;
  if (!Array.isArray(D.lager)) D.lager = [];
  const FOTO_KEY = 'madapp-v1-koelfoto';
  const STEDER = {koel: ['🧊', 'Køleskab'], frys: ['❄️', 'Fryser'], skab: ['🗄️', 'Skabe']};
  const e = s => (typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])));
  const nrm = s => String(s || '').toLowerCase().replace(/[^a-zæøåéü0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const ens = (a, b) => nrm(a) === nrm(b);
  const KODER = () => (D.stregkoder && typeof D.stregkoder === 'object' && !Array.isArray(D.stregkoder)) ? D.stregkoder : (D.stregkoder = {});
  const brugtListe = () => Array.isArray(D.lagerBrugt) ? D.lagerBrugt : (D.lagerBrugt = []);
  // Er varen på lager? (bruges også af andre dele, fx opskrifter)
  window.iLager = window.iLager || function (navn) { const w = nrm(navn).split(' ').filter(x => x.length > 1); if (!w.length) return null; return D.lager.find(l => { const a = nrm(l.navn).split(' ').filter(x => x.length > 1); return a.length && (a.every(x => w.includes(x)) || w.every(x => a.includes(x))) }) || null };

  // ---------- Hvor står den, og hvornår udløber den ----------
  const FROST = /frost|frossen|frosne|fryse|is\b|pizza/i, KOEL = /mælk|fløde|ost|smør|yoghurt|skyr|æg|kød|kylling|fisk|laks|pølse|skinke|bacon|hakket|pålæg|leverpostej|salat|agurk|tomat|juice|creme|fraiche|remoulade|mayonnaise/i;
  const gaetSted = navn => FROST.test(navn) ? 'frys' : KOEL.test(navn) ? 'koel' : 'skab';
  const stedAf = x => STEDER[x.sted] ? x.sted : gaetSted(x.navn);
  const plusDage = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10) };
  const dageTil = x => { if (!x.udlob) return null; const d = new Date(); d.setHours(0, 0, 0, 0); return Math.round((new Date(x.udlob) - d) / 864e5) };
  function hold(x) {
    const d = dageTil(x); if (d == null) return ['', ''];
    if (d < 0) return ['#dc2626', 'Udløbet']; if (d === 0) return ['#ea580c', 'I dag']; if (d === 1) return ['#ea580c', 'I morgen']; if (d <= 3) return ['#ea580c', 'Om ' + d + ' dage'];
    if (d <= 7) return ['#ca8a04', 'Om ' + d + ' dage']; return ['#16a34a', new Date(x.udlob).toLocaleDateString('da-DK', {day: 'numeric', month: 'short'})];
  }
  const maengde = x => x.maengde != null ? (x.enhed === 'stk' ? x.maengde + ' stk.' : x.maengde + (x.enhed ? ' ' + x.enhed : '')) : '';

  // ---------- Siden ----------
  function lagerSide() {
    const filt = window._lfilt || 'alle', alle = D.lager;
    const ant = k => alle.filter(x => stedAf(x) === k).length, snart = alle.filter(x => { const d = dageTil(x); return d != null && d <= 3 }).length;
    const vis = alle.filter(x => filt === 'alle' || (filt === 'snart' ? (dageTil(x) ?? 99) <= 3 : stedAf(x) === filt)).sort((a, b) => (dageTil(a) ?? 999) - (dageTil(b) ?? 999) || a.navn.localeCompare(b.navn, 'da'));
    const grp = filt === 'alle' ? Object.keys(STEDER).map(k => [k, vis.filter(x => stedAf(x) === k)]).filter(g => g[1].length) : [[filt, vis]];
    const linje = x => { const [f, t] = hold(x); return `<li class="lgv"><span class="n" style="cursor:pointer" onclick="lgRet('${x.id}')"><b>${e(x.navn)}</b>${maengde(x) ? ` <span class="muted">· ${e(maengde(x))}</span>` : ''}${t ? `<br><span style="color:${f};font-weight:700;font-size:14px">⏰ ${t}</span>` : ''}</span><button class="l" title="Brug én / brugt op" onclick="lgBrug('${x.id}')">➖</button><button class="x" title="Slet" onclick="lgSlet('${x.id}')">🗑️</button></li>` };
    const igen = brugtListe().filter(n => !iLager(n)).slice(0, 10);
    const ldato = window._ldato || '';
    return `<div class="card"><b>📷 Scan varer</b> <span class="muted">– med kameraet</span>
     <div class="row" style="margin-top:8px"><button class="b" style="flex:1" onclick="scanLager('ind')">➕ Køb ind</button><button class="b" style="flex:1" onclick="scanLager('ud')">➖ Brugt</button></div>
     <p class="muted" style="font-size:14px;margin:6px 0 0">Scan stregkoden på varerne én efter én. »Køb ind« lægger dem på lager, »Brugt« tager dem af.</p></div>
    <div class="card"><b>➕ Læg på lager</b>
     <div class="row" style="margin-top:8px"><input class="grow" id="nylager" placeholder="Fx 500 g pasta" onkeydown="if(event.key==='Enter')lgTilfoj()"><select id="nysted" title="Hvor skal den stå?"><option value="">📍 Gæt selv</option>${Object.entries(STEDER).map(([k, v]) => `<option value="${k}">${v[0]} ${v[1]}</option>`).join('')}</select><button class="b" onclick="lgTilfoj()">Tilføj</button></div>
     <div class="chips" style="margin-top:8px;flex-wrap:wrap;overflow:visible"><span class="muted" style="align-self:center">Holdbar til:</span>${[['3 dage', 3], ['1 uge', 7], ['2 uger', 14], ['1 md.', 30], ['3 mdr.', 90]].map(([t, n]) => `<button class="chip ${ldato === plusDage(n) ? 'on' : ''}" onclick="lgDato(${n})">${t}</button>`).join('')}<input type="date" id="nyudlob" value="${ldato}" onchange="window._ldato=this.value"></div></div>
    <div class="chips" style="flex-wrap:wrap;overflow:visible">${[['alle', '📦 Alle', alle.length], ...Object.entries(STEDER).map(([k, v]) => [k, v[0] + ' ' + v[1], ant(k)]), ['snart', '⏰ Udløber snart', snart]].map(([k, t, n]) => `<button class="chip ${filt === k ? 'on' : ''}" onclick="window._lfilt='${k}';vis()">${t} (${n})</button>`).join('')}</div>
    <div class="card">${grp.length ? grp.map(([k, l]) => `<div style="font-weight:800;margin:6px 0 2px">${STEDER[k] ? STEDER[k][0] + ' ' + STEDER[k][1] : '⏰ Udløber snart'} <span class="muted">(${l.length})</span></div><ul class="list">${l.map(linje).join('')}</ul>`).join('') : `<p class="muted" style="text-align:center;margin:10px 0">${alle.length ? 'Intet her.' : 'Lageret er tomt. Scan dine varer, eller skriv dem ind ovenfor.'}</p>`}
     ${alle.length ? '<p class="muted" style="font-size:13px;margin:8px 0 0">Tryk på en vare for at rette den. ➖ bruger én (eller fjerner den, når den er brugt op).</p>' : ''}</div>
    ${igen.length ? `<div class="card"><b>🛒 Brugt op – skal du købe igen?</b><ul class="list" style="margin-top:6px">${igen.map(n => `<li><span class="n">${e(n)}</span><button class="l" onclick="lgKoeb('${e(n).replace(/'/g, '&#39;')}')">+ Indkøb</button><button class="x" title="Glem" onclick="lgGlem('${e(n).replace(/'/g, '&#39;')}')">✕</button></li>`).join('')}</ul></div>` : ''}
    ${koelKort()}`;
  }
  window.lgDato = n => { const d = plusDage(n); window._ldato = window._ldato === d ? '' : d; const v = (document.getElementById('nylager') || {}).value || ''; vis(); const i = document.getElementById('nylager'); if (i) { i.value = v; i.focus() } };
  window.lgTilfoj = function () {
    const i = document.getElementById('nylager'); if (!i || !i.value.trim()) return; const s = snap();
    const p = typeof parseIng === 'function' ? parseIng(i.value) : {navn: i.value.trim(), maengde: null, enhed: ''};
    const sted = (document.getElementById('nysted') || {}).value || gaetSted(p.navn);
    D.lager.push({id: id(), navn: p.navn, maengde: p.maengde ?? null, enhed: p.enhed || '', udlob: (document.getElementById('nyudlob') || {}).value || '', sted});
    D.lagerBrugt = brugtListe().filter(n => !ens(n, p.navn)); save(); vis(); toast(STEDER[sted][0] + ' ' + p.navn + ' lagt i ' + STEDER[sted][1].toLowerCase(), fortrydTil(s));
    const ny = document.getElementById('nylager'); if (ny) ny.focus();
  };
  function brugtOp(x) { D.lager = D.lager.filter(y => y !== x); if (!iLager(x.navn)) { const l = brugtListe().filter(n => !ens(n, x.navn)); l.unshift(x.navn); D.lagerBrugt = l.slice(0, 15) } }
  window.lgBrug = function (lid) { const x = D.lager.find(y => y.id === lid); if (!x) return; const s = snap(); if (x.enhed === 'stk' && x.maengde > 1) x.maengde--; else brugtOp(x); save(); vis(); toast(D.lager.includes(x) ? x.navn + ': ' + maengde(x) + ' tilbage' : x.navn + ' er brugt op ✔', fortrydTil(s)) };
  window.lgSlet = function (lid) { const s = snap(); D.lager = D.lager.filter(y => y.id !== lid); save(); vis(); toast('Slettet fra lager 🗑️', fortrydTil(s)) };
  window.lgKoeb = function (navn) { const s = snap(); if (typeof tilIndkob === 'function') tilIndkob([{navn, maengde: null, enhed: ''}]); D.lagerBrugt = brugtListe().filter(n => !ens(n, navn)); save(); vis(); toast(navn + ' er på indkøbslisten 🛒', fortrydTil(s)) };
  window.lgGlem = function (navn) { D.lagerBrugt = brugtListe().filter(n => !ens(n, navn)); save(); vis() };
  window.lgRet = function (lid) {
    const x = D.lager.find(y => y.id === lid); if (!x) return;
    dlgin.innerHTML = `<h2>✏️ Ret vare</h2><label>Navn</label><input id="lgn" value="${e(x.navn)}" style="width:100%">
     <div class="row" style="margin-top:8px"><label style="flex:1">Antal / mængde<input id="lgm" type="number" inputmode="decimal" value="${x.maengde ?? ''}" style="width:100%"></label><label style="flex:1">Enhed<input id="lge" value="${e(x.enhed || '')}" placeholder="stk, g, l" style="width:100%"></label></div>
     <label style="display:block;margin-top:8px">Hvor<select id="lgs" style="width:100%">${Object.entries(STEDER).map(([k, v]) => `<option value="${k}" ${stedAf(x) === k ? 'selected' : ''}>${v[0]} ${v[1]}</option>`).join('')}</select></label>
     <label style="display:block;margin-top:8px">Holdbar til<input id="lgd" type="date" value="${x.udlob || ''}" style="width:100%"></label>
     <div class="row" style="margin-top:12px"><button class="b" style="flex:1" id="lgok">Gem</button><button class="l" onclick="dlg.close()">Annullér</button></div>`;
    dlg.showModal();
    document.getElementById('lgok').onclick = () => { const s = snap(); x.navn = document.getElementById('lgn').value.trim() || x.navn; const m = document.getElementById('lgm').value; x.maengde = m === '' ? null : +m; x.enhed = document.getElementById('lge').value.trim(); x.sted = document.getElementById('lgs').value; x.udlob = document.getElementById('lgd').value; save(); dlg.close(); vis(); toast('Gemt ✔', fortrydTil(s)) };
  };

  // ---------- Fane i Kalender ----------
  const orgKal = SIDER.kalender;
  SIDER.kalender = function () {
    const fane = window._kfane || 'kal';
    const knap = `<button class="${fane === 'lager' ? 'on' : ''}" onclick="window._kfane='lager';vis()">🥫 Lager</button>`;
    if (fane === 'lager') {
      window._kfane = 'kal'; let h = orgKal.apply(this, arguments); window._kfane = 'lager';
      const m = h.match(/<div class="kfaner">[\s\S]*?<\/div>/); const faner = m ? m[0].replace(/ class="on"/g, ' class=""').replace(/<\/div>$/, knap + '</div>') : '';
      return `<div class="kgroen">${faner}${lagerSide()}</div>`;
    }
    return orgKal.apply(this, arguments).replace(/(<div class="kfaner">[\s\S]*?)(<\/div>)/, '$1' + knap + '$2');
  };
  // version 243: forsideknappen »🥫 Lager« viser samme fane som i Kalender
  SIDER.lager = function () { window._kfane = 'lager'; return SIDER.kalender.apply(this, arguments) };
  window.visLager = () => { window._kfane = 'lager'; if (typeof gaaTil === 'function') gaaTil('kalender'); else vis() };

  // ---------- 📷 Scan varer ind og ud ----------
  let mode = 'ind', log = [], fortryd = [], stopFn = null, sidst = {kode: '', t: 0}, venter = null, travl = false, ac = null;
  function bip(ok) {
    try { navigator.vibrate && navigator.vibrate(ok ? 60 : [60, 60, 60]) } catch (x) {}
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = ok ? 1250 : 380; g.gain.value = .08; o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + .12) } catch (x) {}
  }
  const find = (kode, navn) => D.lager.find(x => kode && x.kode === kode) || D.lager.find(x => ens(x.navn, navn)) || null;
  function udfoer(kode, navn) {
    fortryd.push(snap()); let x = find(kode, navn), t;
    if (mode === 'ind') {
      if (x && (x.enhed === 'stk' || x.maengde == null)) { x.maengde = (x.enhed === 'stk' && x.maengde ? x.maengde : 1) + 1; x.enhed = 'stk'; if (kode) x.kode = kode; t = `➕ ${navn} · nu ${x.maengde} stk.` }
      else { D.lager.push({id: id(), navn, maengde: 1, enhed: 'stk', udlob: '', kode, sted: gaetSted(navn)}); t = `➕ ${navn} lagt på lager` }
      D.lagerBrugt = brugtListe().filter(n => !ens(n, navn));
    } else {
      if (!x) x = iLager(navn);
      if (!x) { fortryd.pop(); bip(false); log.unshift({t: `⚠️ ${navn} er ikke på lageret`, fejl: true}); return }
      if (x.enhed === 'stk' && x.maengde > 1) { x.maengde--; t = `➖ ${x.navn} · ${x.maengde} stk. tilbage` } else { brugtOp(x); t = `➖ ${x.navn} er brugt op` }
    }
    save(); bip(true); log.unshift({t});
  }
  async function kodeFundet(kode) {
    kode = String(kode || '').replace(/\D/g, ''); if (kode.length < 8) { stat('Skriv hele tallet under stregkoden (8–13 cifre).'); return }
    const nu = Date.now(); if (kode === sidst.kode && nu - sidst.t < 2500) return; sidst = {kode, t: nu};
    if (venter || travl) return;
    if (KODER()[kode]) { udfoer(kode, KODER()[kode]); tegnLog(); stat('Klar til næste vare'); return }
    travl = true; stat('Slår varen op…'); let navn = '';
    try { const r = await fetch('https://world.openfoodfacts.org/api/v2/product/' + kode + '.json?fields=product_name,product_name_da,brands').then(r => r.json()); const p = r.product || {}; navn = (p.product_name_da || p.product_name || '').trim(); if (navn && p.brands) navn += ' (' + p.brands.split(',')[0].trim() + ')' } catch (x) {}
    travl = false;
    if (navn) { KODER()[kode] = navn.slice(0, 60); udfoer(kode, KODER()[kode]); tegnLog(); stat('Klar til næste vare'); return }
    bip(false); venter = kode; tegnUkendt();
    stat(navigator.onLine === false ? 'Du har ikke internet, så varen kan ikke slås op. Skriv navnet herunder.' : 'Varen findes ikke i Open Food Facts. Skriv navnet herunder – så husker appen den.');
  }
  window.scanUkendtGem = function () { const i = document.getElementById('sukendt'), n = (i && i.value || '').trim(); if (!n || !venter) return; KODER()[venter] = n.slice(0, 60); udfoer(venter, KODER()[venter]); venter = null; tegnUkendt(); tegnLog(); stat('Klar til næste vare') };
  window.scanUkendtDrop = function () { venter = null; tegnUkendt(); stat('Klar til næste vare') };
  window.scanManuel = function () { const i = document.getElementById('smanuel'), v = (i && i.value || '').trim(); if (!v) return; i.value = ''; if (/^\d{8,14}$/.test(v.replace(/\s/g, ''))) { sidst = {kode: '', t: 0}; kodeFundet(v) } else { udfoer('', v.charAt(0).toUpperCase() + v.slice(1)); tegnLog() } };
  function stat(t) { const s = document.getElementById('sstat'); if (s) s.textContent = t }
  function tegnLog() { const l = document.getElementById('slog'); if (!l) return; l.innerHTML = log.length ? log.slice(0, 30).map(x => `<li style="${x.fejl ? 'color:var(--warn)' : ''}">${e(x.t)}</li>`).join('') : '<li class="muted">Ingen varer scannet endnu.</li>'; const f = document.getElementById('sfortryd'); if (f) f.disabled = !fortryd.length }
  function tegnUkendt() { const u = document.getElementById('sukendtboks'); if (!u) return; u.innerHTML = venter ? `<div style="background:var(--felt);border-radius:14px;padding:10px;margin:8px 0"><b>❓ Ukendt vare</b> <span class="muted">(${e(venter)})</span><div class="row" style="margin-top:6px"><input id="sukendt" class="grow" placeholder="Hvad hedder varen? Fx Letmælk" onkeydown="if(event.key==='Enter')scanUkendtGem()"><button class="b" onclick="scanUkendtGem()">Gem</button><button class="l" onclick="scanUkendtDrop()">Spring over</button></div></div>` : ''; if (venter) setTimeout(() => { const i = document.getElementById('sukendt'); if (i) i.focus() }, 50) }
  function tegnMode() { document.querySelectorAll('#smode button').forEach(b => b.classList.toggle('on', b.dataset.m === mode)); const h = document.getElementById('shint'); if (h) h.textContent = mode === 'ind' ? 'Hver vare, du scanner, lægges på lageret (+1).' : 'Hver vare, du scanner, tages af lageret (−1). Er den brugt op, kommer den på »Brugt op – skal du købe igen?«.' }
  window.scanMode = function (m) { mode = m; tegnMode(); stat('Klar – scan en vare') };
  window.scanFortryd = function () { if (!fortryd.length) return; D = JSON.parse(fortryd.pop()); if (typeof flet === 'function') flet(); if (!Array.isArray(D.lager)) D.lager = []; save(); log.shift(); tegnLog(); toast('Sidste scan er fortrudt') };
  window.scanLager = function (m) {
    mode = m || 'ind'; log = []; fortryd = []; venter = null; sidst = {kode: '', t: 0};
    dlgin.innerHTML = `<h2>📷 Scan varer</h2>
     <div id="smode" class="chips" style="flex-wrap:wrap;overflow:visible"><button class="chip" data-m="ind" onclick="scanMode('ind')">➕ Køb ind – læg på lager</button><button class="chip" data-m="ud" onclick="scanMode('ud')">➖ Brugt – tag af lager</button></div>
     <p id="shint" class="muted" style="margin:0 0 8px;font-size:14px"></p>
     <div style="position:relative"><video id="scanvid" playsinline muted style="width:100%;border-radius:16px;background:#000;max-height:42vh;display:block"></video><div style="position:absolute;left:12%;right:12%;top:50%;height:2px;background:#ef4444;box-shadow:0 0 8px #ef4444"></div></div>
     <div id="sstat" class="muted" style="margin:8px 0">Starter kameraet…</div><div id="sukendtboks"></div>
     <div class="row"><input id="smanuel" class="grow" placeholder="…eller skriv tallene under stregkoden eller varens navn" onkeydown="if(event.key==='Enter')scanManuel()"><button class="b" onclick="scanManuel()">OK</button></div>
     <ul id="slog" class="list" style="margin-top:10px;max-height:28vh;overflow:auto"></ul>
     <div class="row" style="margin-top:10px"><button class="l" id="sfortryd" onclick="scanFortryd()" disabled>↩️ Fortryd sidste</button><button class="b" style="flex:1" onclick="dlg.close()">✓ Færdig</button></div>
     <p class="muted" style="font-size:13px;margin:8px 0 0">Kun stregkodens nummer sendes til Open Food Facts for at finde navnet.</p>`;
    tegnMode(); tegnLog(); if (!dlg.open) dlg.showModal(); startKamera();
  };
  function hentZX() { return window.ZXingBrowser ? Promise.resolve() : new Promise((ok, fejl) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@zxing/browser@0.1.5/umd/zxing-browser.min.js'; s.onload = ok; s.onerror = () => fejl(new Error('net')); document.head.appendChild(s) }) }
  async function startKamera() {
    const vid = document.getElementById('scanvid');
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new Error('kamera');
      if ('BarcodeDetector' in window) {
        const strom = await navigator.mediaDevices.getUserMedia({video: {facingMode: 'environment'}}); vid.srcObject = strom; await vid.play();
        const bd = new BarcodeDetector({formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e']}); let kor = true; stopFn = () => { kor = false; strom.getTracks().forEach(x => x.stop()) };
        const loop = async () => { if (!kor) return; try { const r = await bd.detect(vid); if (r.length) kodeFundet(r[0].rawValue) } catch (x) {} setTimeout(loop, 150) }; loop();
      } else {
        stat('Henter scanneren…'); await hentZX();
        const ctrl = await new ZXingBrowser.BrowserMultiFormatReader().decodeFromConstraints({video: {facingMode: 'environment'}}, vid, r => { if (r) kodeFundet(r.getText()) }); stopFn = () => ctrl.stop();
      }
      stat('Klar – scan en vare');
    } catch (x) { stat(x.message === 'net' ? 'Scanneren kræver internet første gang. Du kan skrive tallene eller navnet herunder.' : 'Kameraet kunne ikke starte. Giv appen lov til kameraet – eller skriv tallene eller navnet herunder.') }
  }
  dlg.addEventListener('close', () => {
    if (stopFn) { try { stopFn() } catch (x) {} stopFn = null }
    if (document.getElementById('slog')) { const n = log.filter(x => !x.fejl).length; if (n) toast(n + (n === 1 ? ' vare' : ' varer') + ' scannet ✔'); dlgin.innerHTML = ''; vis() }
  });

  // ---------- 🧊 Foto af køleskabet ----------
  const COCO_DA = {banana: 'Bananer', apple: 'Æbler', orange: 'Appelsiner', broccoli: 'Broccoli', carrot: 'Gulerødder', 'hot dog': 'Pølser', pizza: 'Pizza', donut: 'Donuts', cake: 'Kage', sandwich: 'Sandwich', bottle: 'Flaske (fx mælk/juice)', cup: 'Bæger (fx yoghurt)', bowl: 'Skål med rester'};
  const ORD = ['mælk', 'skyr', 'yoghurt', 'smør', 'ost', 'æg', 'juice', 'fløde', 'pålæg', 'skinke', 'leverpostej', 'rugbrød', 'toast', 'pasta', 'ris', 'havregryn', 'kyllingebryst', 'hakket', 'bacon', 'pølser', 'agurk', 'tomat', 'tomater', 'peberfrugt', 'salat', 'løg', 'kartofler', 'creme', 'fraiche', 'remoulade', 'ketchup', 'sennep', 'mayonnaise', 'leverpostej', 'hummus', 'pesto'];
  function script(src) { return new Promise((ok, fejl) => { if (document.querySelector('script[src="' + src + '"]')) return ok(); const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => fejl(new Error('net')); document.head.appendChild(s) }) }
  let coco = null;
  async function hentCoco() { if (coco) return coco; await script('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js'); await script('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js'); coco = await cocoSsd.load({base: 'mobilenet_v2'}); return coco }
  function gemFoto(fil) {
    return new Promise(ok => { const img = new Image(), url = URL.createObjectURL(fil);
      img.onload = () => { try { const mx = 900, sk = Math.min(1, mx / Math.max(img.width, img.height)), c = document.createElement('canvas'); c.width = Math.round(img.width * sk); c.height = Math.round(img.height * sk); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); localStorage.setItem(FOTO_KEY, JSON.stringify({data: c.toDataURL('image/jpeg', .62), tid: Date.now()})) } catch (x) { toast('Billedet kunne ikke gemmes – telefonen har ikke plads nok') } ok(img) };
      img.onerror = () => ok(null); img.src = url });
  }
  window.koeleskabFoto = async function (inp) {
    const fl = inp.files && inp.files[0]; if (!fl) return; inp.value = '';
    toast('Ser på billedet… første gang skal appen hente genkendelsen – det kan tage lidt tid');
    const img = await gemFoto(fl); vis(); const fund = new Map();
    try { if (img) (await (await hentCoco()).detect(img, 30, .35)).forEach(p => { const da = COCO_DA[p.class]; if (da) fund.set(da, (fund.get(da) || 0) + 1) }) } catch (x) {}
    try { if (typeof hentTesseract === 'function') { await hentTesseract(); const r = await Tesseract.recognize(fl, 'dan'); const set = new Set(); r.data.text.toLowerCase().replace(/[^a-zæøå\s]/g, ' ').split(/\s+/).forEach(w => { if (w.length >= 3 && ORD.includes(w)) set.add(w) }); set.forEach(w => { const n = w.charAt(0).toUpperCase() + w.slice(1); if (![...fund.keys()].some(k => nrm(k).includes(w))) fund.set(n, 1) }) } } catch (x) {}
    const liste = [...fund.entries()];
    dlgin.innerHTML = `<h2>🧊 Det kunne jeg se</h2><p class="muted" style="margin-top:-6px">${liste.length ? 'Tjek listen. Fjern fluebenet ved det forkerte, og skriv det, jeg ikke fandt.' : 'Jeg kunne ikke genkende noget på billedet. Skriv selv, hvad der er i køleskabet.'}</p>
     <ul class="list" id="kslist">${liste.map(([n, a], i) => `<li class="row" style="flex-wrap:nowrap"><input type="checkbox" checked id="ks${i}" style="width:22px;height:22px"><input id="kn${i}" value="${e(a > 1 ? a + ' ' + n : n)}" style="flex:1"></li>`).join('')}</ul>
     <label>Mangler der noget? (komma mellem varerne)</label><textarea id="ksekstra" style="min-height:60px;width:100%" placeholder="Fx mælk, æg, smør"></textarea>
     <p class="muted" style="font-size:13px">Appen kan kun genkende nogle få ting på billeder (fx frugt, gulerødder, broccoli, flasker) og læse tekst på pakker. Billedet sendes ikke nogen steder hen.</p>
     <div class="row" style="margin-top:10px"><button class="b" style="flex:1" onclick="lgGemKoel(${liste.length})">🥫 Læg i køleskabet</button><button class="l" onclick="dlg.close()">Annullér</button></div>`;
    if (!dlg.open) dlg.showModal();
  };
  window.lgGemKoel = function (n) {
    const s = snap(), navne = []; let k = 0;
    for (let i = 0; i < n; i++) { if (!document.getElementById('ks' + i).checked) continue; const v = document.getElementById('kn' + i).value.trim(); if (v) navne.push(v) }
    document.getElementById('ksekstra').value.split(/[,\n]+/).map(x => x.trim()).filter(Boolean).forEach(v => navne.push(v));
    navne.forEach(v => { const p = typeof parseIng === 'function' ? parseIng(v) : {navn: v}; if (iLager(p.navn)) return; D.lager.push({id: id(), navn: p.navn, maengde: p.maengde ?? null, enhed: p.enhed || '', udlob: '', sted: 'koel'}); k++ });
    save(); dlg.close(); vis(); toast(k ? k + ' varer lagt i køleskabet 🧊' : 'Det hele var allerede på lager', k ? fortrydTil(s) : null);
  };
  const hentFoto = () => { try { const f = JSON.parse(localStorage.getItem(FOTO_KEY) || 'null'); return f && f.data ? f : null } catch (x) { return null } };
  window.koelFotoSlet = function () { if (!confirm('Slet billedet af køleskabet?')) return; localStorage.removeItem(FOTO_KEY); vis() };
  window.koelFotoVis = function () { const f = hentFoto(); if (!f) return; dlgin.innerHTML = `<h2>🧊 Køleskabet</h2><p class="muted" style="margin-top:-6px">Taget ${e(new Date(f.tid).toLocaleString('da-DK', {weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit'}))}</p><img src="${f.data}" alt="Seneste billede af køleskabet" style="width:100%;border-radius:16px"><div class="row" style="margin-top:10px"><button class="b" style="flex:1" onclick="dlg.close()">Luk</button></div>`; dlg.showModal() };
  function koelKort() {
    const f = hentFoto(), tag = t => `<label class="b" style="flex:1;text-align:center;cursor:pointer;margin:0">📸 ${t}<input type="file" accept="image/*" capture="environment" hidden onchange="koeleskabFoto(this)"></label>`;
    if (!f) return `<div class="card"><b>🧊 Foto af køleskabet</b><p class="muted" style="font-size:14px;margin:6px 0 8px">Tag et billede af det åbne køleskab. Appen ser efter varer, og du retter listen, før den gemmes. Billedet bliver kun på denne enhed.</p><div class="row">${tag('Tag billede af køleskabet')}</div></div>`;
    const dage = Math.floor((Date.now() - f.tid) / 864e5), naar = dage === 0 ? 'i dag' : dage === 1 ? 'i går' : dage + ' dage siden';
    return `<div class="card"><b>🧊 Sådan så køleskabet ud</b> <span class="muted">– ${naar}</span>
     <img src="${f.data}" alt="Seneste billede af køleskabet" onclick="koelFotoVis()" style="display:block;width:100%;max-height:260px;object-fit:cover;border-radius:14px;margin-top:8px;cursor:zoom-in">
     <div class="row" style="margin-top:8px">${tag('Tag nyt billede')}<button class="l" onclick="koelFotoSlet()">🗑️</button></div>
     <p class="muted" style="font-size:13px;margin:6px 0 0">Billedet er kun gemt på denne enhed.</p></div>`;
  }
})();
