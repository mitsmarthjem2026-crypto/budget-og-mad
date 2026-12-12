// 💾 Backup for alle (Mit Køkken v243 / Mad 4 v204, 5. dec. 2026)
// • Indstillinger → 💾 Backup: Gem kopi, Hent kopi, Automatisk backup Til/Fra, »Sidste backup: dato«.
// • Kopien kan nu hentes på en NY telefon. Den har et fingeraftryk (SHA-256) og skal igennem 5 tjek, før den hentes:
//   1 form og dato · 2 indhold · 3 fingeraftryk (ødelagt/ændret fil stoppes) · 4 skjult kode · 5 billeder.
// • Med i kopien: alle dine ting i appen, gemte rejser og dine låste private noter (som de er: krypteret med din PIN).
//   »Mig«-kortet kommer ikke med (det er ikke krypteret).
// • Kopien ligger KUN hos dig (fil på telefonen/PC'en eller sendt til dig selv). Den sendes aldrig til en server.
// • Automatisk backup: appen gemmer en kopi på telefonen hver uge (de 3 seneste) og minder dig om at gemme en fil.
(function () {
  if (typeof tilGem !== 'function') return;
  const APP = /budget-og-mad-4/.test(location.pathname) || /Mad 4/.test(document.title) ? 'Mad 4' : 'Mit Køkken';
  const AUTO = 'madapp-v1-autobackup', INFO = 'madapp-v1-backupinfo', SIDST = (typeof KEY === 'string' ? KEY : 'madapp-v1') + '-sidstkopi';
  const EKSTRA = ['madapp-v1-boks', 'madapp-v1-boks-dage', 'rejse-app-1-library', 'rejse-app-1-library-cur', 'rejse-app-1-trip', 'rejse-app-1-cars'];
  const e = s => (typeof esc === 'function' ? esc(s) : String(s ?? ''));
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  const sha = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)));
  const dato = t => new Date(+t || t).toLocaleString('da-DK', {day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit'});

  async function lavKopi() {
    const ekstra = {}; EKSTRA.forEach(k => { const v = localStorage.getItem(k); if (v != null) ekstra[k] = v });
    const indhold = JSON.stringify({data: JSON.parse(tilGem()), ekstra});
    return {type: 'budget-og-mad-kopi', v: 2, app: APP, dato: new Date().toISOString(), sha256: await sha(indhold), indhold};
  }
  // Gem kopi som fil (erstatter den gamle »Gem kopi«)
  eksport = async function () {
    const k = await lavKopi(), navn = (APP === 'Mad 4' ? 'mad4' : 'mit-koekken') + '-kopi-' + new Date().toISOString().slice(0, 10) + '.json';
    const blob = new Blob([JSON.stringify(k)], {type: 'application/json'}), fil = new File([blob], navn, {type: 'application/json'});
    const ok = () => { localStorage.setItem(SIDST, Date.now()); if (document.getElementById('bkvis')) visBackup() };
    if (navigator.canShare && navigator.canShare({files: [fil]})) { try { await navigator.share({files: [fil], title: 'Kopi af ' + APP}); ok(); toast('Kopien er gemt 💾'); return } catch (x) { if (x.name === 'AbortError') return } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = navn; a.click(); ok(); toast('Kopien er gemt i Overførsler 💾');
  };
  // 5 tjek før en kopi må hentes
  async function tjekKopi(tekst) {
    const fund = [];
    let n; try { n = JSON.parse(tekst) } catch (x) { return {fund: ['Tjek 1 – filen kan ikke læses (den er ødelagt).']} }
    // 1 form og dato
    if (!n || n.type !== 'budget-og-mad-kopi') fund.push('Tjek 1 – det er ikke en kopi fra appen.');
    const d = n && n.dato && new Date(n.dato); if (!d || isNaN(d)) fund.push('Tjek 1 – kopien har ingen gyldig dato.'); else if (d - Date.now() > 10 * 60000) fund.push('Tjek 1 – kopiens dato ligger i fremtiden.');
    if (tekst.length > 60e6) fund.push('Tjek 1 – filen er alt for stor.');
    // 2 indhold + 3 fingeraftryk
    let data = null, ekstra = {};
    if (n && n.v === 2) {
      if (typeof n.indhold !== 'string' || !/^[0-9a-f]{64}$/.test(n.sha256 || '')) fund.push('Tjek 2 – kopien mangler indhold eller fingeraftryk.');
      else { if (await sha(n.indhold) !== n.sha256) fund.push('Tjek 3 – fingeraftrykket passer ikke: filen er ødelagt eller ændret.'); try { const i = JSON.parse(n.indhold); data = i.data; ekstra = i.ekstra || {} } catch (x) { fund.push('Tjek 2 – indholdet kan ikke læses.') } }
    } else if (n && n.data) { data = n.data; } // gammel kopi (uden fingeraftryk) – resten af tjekkene gælder stadig
    if (data && (typeof data !== 'object' || !Array.isArray(data.opskrifter))) fund.push('Tjek 2 – indholdet har en forkert form.');
    if (!data) fund.push('Tjek 2 – kopien er tom.');
    if (ekstra && typeof ekstra === 'object') Object.keys(ekstra).forEach(k => { if (EKSTRA.indexOf(k) < 0 || typeof ekstra[k] !== 'string') fund.push('Tjek 2 – kopien indeholder noget, der ikke hører til.') });
    // 4 skjult kode
    const alt = JSON.stringify(data || {}) + JSON.stringify(ekstra || {});
    if (/<\s*\/?\s*(script|iframe|object|embed|svg|style|link|meta|form)\b|javascript\s*:|vbscript\s*:|data\s*:\s*text\/html|\bon[a-z]+\s*=\s*\\?["']/i.test(alt)) fund.push('Tjek 4 – der er skjult kode i kopien.');
    // 5 billeder
    const bil = alt.match(/data:[a-z]+\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+/gi) || [];
    if (bil.some(b => !ægteBillede(b))) fund.push('Tjek 5 – kopien indeholder et billede, der ikke er et almindeligt foto.');
    return {fund: [...new Set(fund)], n, data, ekstra};
  }
  // ægte JPEG/PNG/WEBP (filens første bytes) og ingen skjult kode inde i billedet – ingen størrelsesgrænse for dine egne fotos
  function ægteBillede(x) {
    const m = String(x).match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/); if (!m) return false;
    let b; try { b = atob(m[2].slice(0, 32)) } catch (y) { return false } const k = [...b].map(c => c.charCodeAt(0));
    const ok = m[1] === 'jpeg' ? (k[0] === 0xFF && k[1] === 0xD8 && k[2] === 0xFF) : m[1] === 'png' ? (k[0] === 0x89 && k[1] === 0x50 && k[2] === 0x4E && k[3] === 0x47) : (b.slice(0, 4) === 'RIFF' && b.slice(8, 12) === 'WEBP');
    if (!ok) return false; try { return !/<script|<\?php|<html|<svg|javascript:/i.test(atob(m[2])) } catch (y) { return false }
  }
  importer = function (inp) {
    const f = inp.files && inp.files[0]; if (!f) return; inp.value = '';
    f.text().then(async tx => {
      const r = await tjekKopi(tx);
      if (r.fund.length) { if (typeof fejlLog === 'function') fejlLog('D-01', 'Kopien kunne ikke hentes'); alert('🛡️ Kopien er IKKE hentet. Tjekket fandt:\n\n' + r.fund.map(x => '⛔ ' + x).join('\n')); return }
      const n = r.n, antal = (r.data.opskrifter || []).length;
      const ok = await (typeof appSpoerg === 'function' ? appSpoerg : (t => Promise.resolve(confirm(t))))(`Hent kopien fra ${dato(n.dato)}${n.app ? ' (' + n.app + ')' : ''}?\n\nAlt i appen bliver erstattet med kopien. Kopien er tjekket 5 gange og er i orden.\n\nDu kan fortryde lige bagefter.`);
      if (!ok) return;
      const s = snap(); D = r.data; flet(); save();
      Object.entries(r.ekstra || {}).forEach(([k, v]) => { try { localStorage.setItem(k, v) } catch (x) {} });
      vis(); toast('Kopien er hentet ✔', fortrydTil(s));
    });
  };

  // ---------- Automatisk backup (på telefonen, de 3 seneste) ----------
  function db() { return new Promise((ok, fejl) => { const r = indexedDB.open('madapp-backup', 1); r.onupgradeneeded = () => r.result.createObjectStore('kopier'); r.onsuccess = () => ok(r.result); r.onerror = () => fejl(r.error) }) }
  async function autoListe() { try { const d = await db(); return await new Promise(ok => { const t = d.transaction('kopier').objectStore('kopier').getAll(); t.onsuccess = () => ok((t.result || []).sort((a, b) => b.dato.localeCompare(a.dato))); t.onerror = () => ok([]) }) } catch (x) { return [] } }
  async function autoGem() {
    try { const k = await lavKopi(), d = await db(); const l = await autoListe();
      await new Promise(ok => { const s = d.transaction('kopier', 'readwrite').objectStore('kopier'); s.put(k, k.dato); l.slice(2).forEach(x => s.delete(x.dato)); s.transaction.oncomplete = ok; s.transaction.onerror = ok });
      localStorage.setItem(AUTO + '-sidst', Date.now());
    } catch (x) {}
  }
  async function autoTjek() {
    if (localStorage.getItem(AUTO) !== '1') return;
    const sidst = +localStorage.getItem(AUTO + '-sidst') || 0; if (Date.now() - sidst < 7 * 864e5) return;
    await autoGem();
    const fil = +localStorage.getItem(SIDST) || 0;
    if (Date.now() - fil > 7 * 864e5) setTimeout(() => toast('💾 Tid til backup: gem en kopi som fil, så du har den, hvis du skifter telefon.', () => eksport()), 2500);
  }
  window.backupHentAuto = async function (i) { const l = await autoListe(), k = l[i]; if (!k) return; const fake = {files: [new File([JSON.stringify(k)], 'auto.json')], value: ''}; importer(fake) };

  // ---------- Indstillinger → 💾 Backup ----------
  window.visBackup = async function () {
    const auto = localStorage.getItem(AUTO) === '1', sidst = +localStorage.getItem(SIDST) || 0, l = await autoListe();
    dlgin.innerHTML = `<div id="bkvis"><h2>💾 Backup</h2><p class="muted" style="margin-top:-6px">Gem en kopi af dine ting, så du ikke mister dem – heller ikke hvis du skifter telefon. Kopien ligger kun hos dig.</p>
     <p style="font-size:16px;margin:6px 0"><b>Sidste backup som fil:</b> ${sidst ? e(dato(sidst)) : 'aldrig'}</p>
     <div class="row"><button class="b" style="flex:1" onclick="eksport()">💾 Gem kopi</button><label class="l" style="flex:1;text-align:center;cursor:pointer;margin:0">📂 Hent kopi<input type="file" accept=".json,application/json" hidden onchange="importer(this)"></label></div>
     <div style="background:var(--felt);border-radius:14px;padding:12px;margin:12px 0"><div class="row" style="align-items:center"><span style="flex:1"><b>🔄 Automatisk backup</b><br><span class="muted" style="font-size:14px">Gemmer en kopi på telefonen hver uge (de 3 seneste) og minder dig om at gemme en fil.</span></span><button class="${auto ? 'b' : 'l'}" onclick="localStorage.setItem('${AUTO}','${auto ? '0' : '1'}');${auto ? '' : "localStorage.removeItem('" + AUTO + "-sidst');"}visBackup()">${auto ? 'Til' : 'Fra'}</button></div>
      ${l.length ? `<ul class="list" style="margin-top:8px">${l.map((k, i) => `<li><span class="n">📦 ${e(dato(k.dato))}</span><button class="l" onclick="backupHentAuto(${i})">Hent</button></li>`).join('')}</ul>` : ''}</div>
     <p class="muted" style="font-size:13px">Kopien kan hentes på en ny telefon. Den tjekkes 5 gange, før den hentes – en ødelagt eller ændret fil bliver stoppet. Dine private noter kommer med, låst med din PIN. Kopien sendes aldrig til en server, og ${e(typeof EJER === 'string' ? EJER : 'ejeren')} kan ikke se den.</p>
     <button class="l" style="width:100%" onclick="dlg.close()">Luk</button></div>`;
    if (!dlg.open) dlg.showModal();
    if (auto && !(+localStorage.getItem(AUTO + '-sidst'))) { await autoGem(); }
  };
  if (typeof visIndstillinger === 'function') {
    const viFoer = visIndstillinger;
    visIndstillinger = function () { viFoer.apply(this, arguments); if (dlgin.querySelector('#backupknap')) return; const h2 = dlgin.querySelector('h2'); if (!h2) return; const b = document.createElement('button'); b.className = 'b'; b.id = 'backupknap'; b.style.cssText = 'width:100%;margin:8px 0;min-height:52px;font-size:18px'; b.textContent = '💾 Backup'; b.onclick = () => visBackup(); h2.after(b) };
  }

  // ---------- Velkomst: fortæl om backup (én gang) ----------
  function velkomst() {
    if (localStorage.getItem(INFO) || (typeof LAAST !== 'undefined' && LAAST) || dlg.open || document.querySelector('dialog[open]') || (document.getElementById('jurabox') && document.getElementById('jurabox').offsetParent)) { if (!localStorage.getItem(INFO)) setTimeout(velkomst, 4000); return }
    dlgin.innerHTML = `<h2>💾 Gem dine ting</h2><p style="font-size:17px;line-height:1.5">Du kan gemme en kopi af dine ting, så du ikke mister dem – heller ikke hvis du skifter telefon. Det finder du under <b>⚙️ Indstillinger → 💾 Backup</b>.</p>
     <div class="row" style="margin-top:12px"><button class="b" style="flex:1" onclick="localStorage.setItem('${INFO}','ja');localStorage.setItem('${AUTO}','1');localStorage.removeItem('${AUTO}-sidst');dlg.close();toast('🔄 Automatisk backup er slået til')">🔄 Slå automatisk backup til</button><button class="l" onclick="localStorage.setItem('${INFO}','nej');dlg.close()">Ikke nu</button></div>`;
    dlg.showModal();
  }
  setTimeout(velkomst, 5000);
  setTimeout(autoTjek, 6000);
})();
