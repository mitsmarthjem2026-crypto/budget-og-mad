// Budget og Mad – 📈 Diagrammer over brug (version 233, 5. dec. 2026) – KUN for ejeren.
// Bygger på de brugstal, appen allerede samler (tabellen brug_steder: tid og antal pr. del pr. dag pr. kode).
// Kun folk, der har sagt ja til brugsstatistik, er med. Aldrig hvad folk skriver, deres tal eller billeder.
// Tallene hentes med ejer-koden gennem Supabase-funktioner, der afviser alle andre koder (ejer_tjek).
// Dag / Uge / Måned / År – for alle samlet eller for én person. Tegnet med ren HTML/SVG (intet bibliotek).
(function () {
  if (typeof rpc !== 'function' || typeof erEjer !== 'function') return;
  const e = s => (typeof esc === 'function' ? esc(s) : String(s ?? ''));
  const nv = k => typeof stedNavn === 'function' ? stedNavn(k) : k;
  const isoD = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dag = s => new Date(s + 'T12:00:00');
  const MDR = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
  const UGD = ['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn'];
  const minF = m => m >= 60 ? Math.floor(m / 60) + ' t ' + Math.round(m % 60) + ' min' : Math.round(m) + ' min';
  const FARVER = ['#16a34a', '#2563eb', '#f97316', '#db2777', '#8b5cf6', '#0d9488', '#ca8a04', '#dc2626', '#64748b'];
  let S = {per: 'uge', ref: isoD(new Date()), hvem: 'alle', rk: null, kort: false, koder: []};

  async function hent() {
    const fra = new Date(); fra.setDate(fra.getDate() - 400);
    try { const r = await rpc('ejer_brug_periode', {k: ejerKode(), fra: isoD(fra)}); if (Array.isArray(r)) { S.kort = false; return r } } catch (x) {}
    try { const r = await rpc('ejer_brug_dage', {k: ejerKode()}); if (Array.isArray(r)) { S.kort = true; return r } } catch (x) {}
    return null;
  }
  // en række → {kode, dag, min: {del: minutter}, aab}
  function ryd(r) {
    const st = r.steder || {}, min = {}; let aab = +st.aabning || 0;
    Object.entries(st).forEach(([k, v]) => { if (!k.startsWith('t:')) return; const n = k.slice(2); if (/^(forside|indstillinger)$/.test(n)) return; min[n] = (min[n] || 0) + (+v || 0) / 60 });
    return {kode: r.kode, dag: String(r.dag).slice(0, 10), min, aab};
  }
  function periode() {
    const r = dag(S.ref);
    if (S.per === 'dag') return {fra: S.ref, til: S.ref, navn: r.toLocaleDateString('da-DK', {weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'}), led: [[S.ref, '']]};
    if (S.per === 'uge') { const m = new Date(r); m.setDate(r.getDate() - (r.getDay() + 6) % 7); const led = UGD.map((t, i) => { const d = new Date(m); d.setDate(m.getDate() + i); return [isoD(d), t] }); const t = new Date(m); t.setDate(m.getDate() + 6);
      const u = (() => { const d = new Date(Date.UTC(m.getFullYear(), m.getMonth(), m.getDate() + 3)); const y = new Date(Date.UTC(d.getUTCFullYear(), 0, 4)); return 1 + Math.round(((d - y) / 864e5 - 3 + (y.getUTCDay() + 6) % 7) / 7) })();
      return {fra: led[0][0], til: led[6][0], navn: `Uge ${u} · ${m.getDate()}. ${MDR[m.getMonth()]} – ${t.getDate()}. ${MDR[t.getMonth()]} ${t.getFullYear()}`, led} }
    if (S.per === 'maaned') { const y = r.getFullYear(), mo = r.getMonth(), n = new Date(y, mo + 1, 0).getDate(); const led = Array.from({length: n}, (_, i) => [isoD(new Date(y, mo, i + 1)), String(i + 1)]); return {fra: led[0][0], til: led[n - 1][0], navn: r.toLocaleDateString('da-DK', {month: 'long', year: 'numeric'}).replace(/^./, c => c.toUpperCase()), led} }
    const y = r.getFullYear(); return {fra: y + '-01-01', til: y + '-12-31', navn: String(y), led: MDR.map((t, i) => [y + '-' + String(i + 1).padStart(2, '0'), t]), aar: true};
  }
  window.statFlyt = n => { const r = dag(S.ref); if (S.per === 'dag') r.setDate(r.getDate() + n); else if (S.per === 'uge') r.setDate(r.getDate() + 7 * n); else if (S.per === 'maaned') r.setMonth(r.getMonth() + n, 1); else r.setFullYear(r.getFullYear() + n); S.ref = isoD(r); tegn() };
  window.statPer = p => { S.per = p; tegn() };
  window.statHvem = h => { S.hvem = h; tegn() };
  window.statIdag = () => { S.ref = isoD(new Date()); tegn() };

  function soejler(dele) {
    const l = Object.entries(dele).sort((a, b) => b[1] - a[1]), mx = Math.max(1, ...l.map(x => x[1]));
    if (!l.length) return '<p class="muted" style="margin:6px 0">Ingen tid i denne periode.</p>';
    return l.map(([k, m], i) => `<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;gap:8px;font-size:16px"><span>${e(nv(k))}</span><b style="white-space:nowrap">${minF(m)}</b></div><div style="height:14px;background:rgba(0,0,0,.07);border-radius:7px;overflow:hidden"><div style="height:100%;width:${Math.max(3, Math.round(m * 100 / mx))}%;background:${FARVER[i % FARVER.length]};border-radius:7px"></div></div></div>`).join('');
  }
  function forloeb(vaerdier, labels) {
    const n = vaerdier.length, mx = Math.max(1, ...vaerdier), W = 320, H = 160, b = W / n, vis = n <= 12 ? 1 : n <= 16 ? 2 : 5;
    const top = Math.ceil(mx / 5) * 5 || 5;
    const bar = vaerdier.map((v, i) => { const h = v ? Math.max(2, v / top * (H - 44)) : 0, x = i * b + b * .15, w = b * .7, y = H - 18 - h;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(4, w / 3).toFixed(1)}" fill="var(--acc,#16a34a)"><title>${e(labels[i])}: ${minF(v)}</title></rect>${v && n <= 12 ? `<text x="${(x + w / 2).toFixed(1)}" y="${(y - 3).toFixed(1)}" text-anchor="middle" font-size="9" fill="currentColor">${Math.round(v)}</text>` : ''}${(i % vis === 0 || i === n - 1) ? `<text x="${(i * b + b / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" font-size="9" fill="currentColor" opacity=".7">${e(labels[i])}</text>` : ''}` }).join('');
    const linjer = [0, .5, 1].map(f => { const y = H - 18 - f * (H - 44); return `<line x1="0" x2="${W}" y1="${y}" y2="${y}" stroke="currentColor" opacity=".12"/>${f ? `<text x="${W - 2}" y="${y - 2}" text-anchor="end" font-size="8" fill="currentColor" opacity=".55">${Math.round(top * f)} min</text>` : ''}` }).join('');
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:560px;margin:4px auto 0;height:auto;display:block" role="img" aria-label="Minutter over tid">${linjer}${bar}</svg>`;
  }
  function tegn() {
    if (!S.rk) return;
    const p = periode(), navn = k => (S.koder.find(x => x.kode === k) || {}).navn || ('Kode ' + k);
    const rk = S.rk.filter(r => r.dag >= p.fra && r.dag <= p.til && (S.hvem === 'alle' || r.kode === S.hvem));
    const dele = {}, prPers = {}; let ialt = 0, aab = 0; const dage = new Set();
    rk.forEach(r => { Object.entries(r.min).forEach(([k, m]) => { dele[k] = (dele[k] || 0) + m; ialt += m; prPers[r.kode] = (prPers[r.kode] || 0) + m }); aab += r.aab; dage.add(r.dag) });
    const vaerdier = p.led.map(([k]) => rk.filter(r => p.aar ? r.dag.slice(0, 7) === k : r.dag === k).reduce((s, r) => s + Object.values(r.min).reduce((a, b) => a + b, 0), 0));
    const personer = [...new Set(S.rk.map(r => r.kode))].sort((a, b) => navn(a).localeCompare(navn(b), 'da'));
    const kort = (t, v) => `<div style="flex:1;min-width:90px;background:var(--acc2);border-radius:12px;padding:8px;text-align:center"><div style="font-size:21px;font-weight:800">${v}</div><div class="muted" style="font-size:13px">${t}</div></div>`;
    const per = [['dag', 'Dag'], ['uge', 'Uge'], ['maaned', 'Måned'], ['aar', 'År']];
    dlgin.innerHTML = `<h2>📈 Diagrammer over brug</h2>
     <p class="muted" style="margin-top:-6px;font-size:14px">Kun du kan se dette. Kun tid i hver del – aldrig hvad folk skriver. Kun folk, der har sagt ja til brugsstatistik.</p>
     ${S.kort ? `<div style="background:#fff7ed;border-radius:12px;padding:10px 12px;font-size:15px;margin:6px 0"><b>Lige nu kan appen kun hente de sidste 30 dage.</b> Vil du se et helt år, så tryk her én gang og kør opsætningen i Supabase (samme måde som før). Herefter gemmes brugstal i 13 måneder.<button class="b" style="width:100%;margin-top:8px" onclick="kopierBrugSql()">📋 Kopiér og åbn Supabase</button></div>` : ''}
     <div class="chips" style="flex-wrap:wrap;overflow:visible">${per.map(([k, t]) => `<button class="chip ${S.per === k ? 'on' : ''}" onclick="statPer('${k}')">${t}</button>`).join('')}</div>
     <div class="row" style="align-items:center;margin:4px 0 8px"><button class="l" onclick="statFlyt(-1)" aria-label="Forrige">‹</button><b style="flex:1;text-align:center;font-size:16px">${e(p.navn)}</b><button class="l" onclick="statFlyt(1)" aria-label="Næste">›</button></div>
     <label style="display:block;font-weight:700;margin-bottom:6px">👤 Hvem<select onchange="statHvem(this.value)" style="width:100%;margin-top:4px;font:inherit;font-size:16px;padding:10px;border-radius:12px"><option value="alle">👥 Alle samlet</option>${personer.map(k => `<option value="${e(k)}" ${S.hvem === k ? 'selected' : ''}>${e(navn(k))}</option>`).join('')}</select></label>
     <div style="display:flex;gap:8px;flex-wrap:wrap;margin:8px 0">${kort('minutter i alt', Math.round(ialt))}${S.hvem === 'alle' ? kort('personer', Object.keys(prPers).length) : kort('dage brugt', dage.size)}${kort('gange åbnet', aab || '–')}</div>
     <div style="background:var(--felt);border-radius:14px;padding:12px;margin:8px 0"><b style="font-size:17px">Hvad bruges mest</b>${soejler(dele)}</div>
     ${p.led.length > 1 ? `<div style="background:var(--felt);border-radius:14px;padding:12px;margin:8px 0"><b style="font-size:17px">Minutter ${S.per === 'aar' ? 'pr. måned' : 'pr. dag'}</b>${forloeb(vaerdier, p.led.map(x => x[1]))}</div>` : ''}
     ${S.hvem === 'alle' && Object.keys(prPers).length ? `<div style="background:var(--felt);border-radius:14px;padding:12px;margin:8px 0"><b style="font-size:17px">Hver person</b>${Object.entries(prPers).sort((a, b) => b[1] - a[1]).map(([k, m]) => `<div onclick="statHvem('${e(k)}')" style="cursor:pointer;display:flex;justify-content:space-between;gap:8px;font-size:16px;padding:8px 0;border-top:1px dashed var(--line)"><span>${e(navn(k))}</span><b>${minF(m)} ›</b></div>`).join('')}</div>` : ''}
     <div class="row" style="margin-top:10px"><button class="l" style="flex:1" onclick="statIdag()">I dag</button><button class="l" style="flex:1" onclick="visBrugSamlet()">‹ Tilbage</button></div>`;
    if (!dlg.open) dlg.showModal();
  }
  window.visStatistik = async function () {
    if (!erEjer()) return;
    dlgin.innerHTML = '<h2>📈 Diagrammer over brug</h2><p class="muted">Henter tal…</p>'; if (!dlg.open) dlg.showModal();
    if (typeof hentSql === 'function') hentSql();
    let koder = (typeof ejerListe !== 'undefined' && ejerListe) || []; if (!koder.length) { try { koder = await rpc('ejer_koder', {k: ejerKode()}) || [] } catch (x) {} }
    S.koder = koder; const r = await hent();
    if (!r) { dlgin.innerHTML = '<h2>📈 Diagrammer over brug</h2><p style="font-size:17px">Kunne ikke hente tallene. Tjek internettet – eller kør opsætningen i Supabase én gang.</p><button class="b" style="width:100%" onclick="kopierBrugSql()">📋 Kopiér og åbn Supabase</button><button class="l" style="width:100%;margin-top:8px" onclick="visBrugSamlet()">‹ Tilbage</button>'; return }
    S.rk = r.map(ryd); tegn();
  };
  // knap øverst i »Det bruger folk appen til«
  if (typeof visBrugSamlet === 'function') {
    const org = visBrugSamlet;
    visBrugSamlet = async function () { await org.apply(this, arguments); if (!erEjer() || !dlg.open || dlgin.querySelector('#statknap')) return; const h = dlgin.querySelector('h2'); if (!h) return; const b = document.createElement('button'); b.className = 'b'; b.id = 'statknap'; b.style.cssText = 'width:100%;font-size:18px;padding:14px;margin:4px 0 8px'; b.textContent = '📈 Diagrammer: dag, uge, måned og år'; b.onclick = () => visStatistik(); h.insertAdjacentElement('afterend', b) };
  }
})();
