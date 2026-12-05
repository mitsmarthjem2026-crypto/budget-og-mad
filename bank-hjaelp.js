// Budget og Mad – bedre indlæsning af CSV-filer fra banken + vejledning med billeder (version 231, 5. dec. 2026)
// Kører inde i budget.html. Rører ikke ved, hvordan posterne gemmes: den bruger Budgets egen indlæsning (parseBank og listen
// »Indlæs fra banken«) og hjælper kun, når filen er svær at læse:
//  • banker med »Ind« og »Ud« i hver sin kolonne, og filer uden overskrifter
//  • »⚙️ Ret kolonner«: vælg selv dato, tekst, beløb, overskrift og tegnsæt – med forhåndsvisning
//  • »📖 Sådan henter du filen« med tegnede trin for Nykredit og Coop Bank (og tekst for andre banker) + print på A4
// Filen læses kun på denne enhed. Intet sendes nogen steder hen.
(function start(forsoeg) {
  forsoeg = forsoeg || 0;
  const $ = id => document.getElementById(id), esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const close = () => { const sh = $('sheet'); if (sh) sh.classList.remove('open') };
  const klar = typeof parseBank === 'function' && typeof csvRows === 'function' && $('bankf') && $('bankf').onchange;
  if (!klar) { if (forsoeg < 100) setTimeout(() => start(forsoeg + 1), 100); return }
  if (window.bankHjaelpAaben) return;
  const inp = $('bankf'), orgCh = inp.onchange;
  let valg = null, fil = null, buf = null;
  const dec = (b, enc) => { if (enc === 'utf-8') return new TextDecoder('utf-8').decode(b); if (enc === 'windows-1252') return new TextDecoder('windows-1252').decode(b); let t = new TextDecoder('utf-8').decode(b); if (t.includes('�')) t = new TextDecoder('windows-1252').decode(b); return t.replace(/^﻿/, '') };
  function byg(rows, v) {
    const ud = [];
    rows.slice(v.h + 1).forEach(r => {
      const date = pDate(r[v.d] || ''); let a = v.b >= 0 ? pAmt(r[v.b] || '') : null;
      if (v.u >= 0) { const i = a == null ? 0 : Math.abs(a), u = pAmt(r[v.u] || ''); a = i - (u == null ? 0 : Math.abs(u)) }
      if (!date || a == null || !a) return; ud.push({date, amt: a, note: v.t >= 0 ? r[v.t] : ''});
    });
    return ud;
  }
  function gaet(rows) {
    for (let i = 0; i < Math.min(8, rows.length); i++) {
      const h = rows[i].map(c => c.toLowerCase()), d = h.findIndex(c => /dato|date/.test(c)); if (d < 0) continue;
      let b = h.findIndex(c => /bel(ø|o)b|amount/.test(c) && !/valuta/.test(c)), u = -1;
      if (b < 0) { b = h.findIndex(c => /^(ind\b|indsat|indbetal|kredit|credit)/.test(c)); u = h.findIndex(c => /^(ud\b|hævet|udbetal|debet|debit)/.test(c)) }
      if (b < 0 && u < 0) continue;
      return {h: i, d, b, u, t: h.findIndex(c => /tekst|beskriv|modtager|navn|text|description/.test(c))};
    }
    const nc = Math.max(...rows.map(r => r.length)), sc = [...Array(nc)].map((_, c) => ({d: rows.filter(r => r[c] && pDate(r[c])).length, a: rows.filter(r => r[c] && pAmt(r[c]) !== null).length}));
    const d = sc.map((x, i) => [x.d, i]).sort((a, b) => b[0] - a[0])[0][1], b = sc.findIndex((x, i) => i !== d && x.a > rows.length * .6);
    let t = -1, bl = -1; for (let c = 0; c < nc; c++) { if (c === d || c === b) continue; const l = rows.reduce((x, r) => x + ((r[c] || '').replace(/[\d.,\-\s]/g, '').length), 0); if (l > bl) { bl = l; t = c } }
    return {h: -1, d, b, u: -1, t};
  }
  // Budgets egen indlæsning (parseBank) spørger her først: valgte kolonner, eller banker med »Ind« og »Ud« i hver sin kolonne
  window.bankKolonner = function (text) {
    try {
      if (valg) return byg(csvRows(valg.text), valg);
      const rows = csvRows(text), v = gaet(rows);
      if (v.h >= 0 && v.u >= 0) return byg(rows, v); // ind/ud i hver sin kolonne – det kan Budget ikke selv
    } catch (x) {}
    return null;
  };
  const koer = () => { orgCh.call(inp, {target: {files: [fil], value: ''}}); setTimeout(retKnap, 120) };
  inp.onchange = async ev => {
    const f = ev.target.files[0]; ev.target.value = ''; if (!f) return; valg = null; fil = f;
    if (/\.(pdf|xlsx?|docx?)$/i.test(f.name)) { confirmSheet('Det er ikke en CSV-fil', 'Vælg CSV, når du henter filen i banken – ikke PDF eller Excel. Tryk »📖 Sådan henter du filen« for at se hvordan.', 'OK', () => {}); return }
    buf = await f.arrayBuffer();
    let n = 0; try { n = parseBank(dec(buf, 'auto')).length } catch (x) {}
    if (n) koer(); else aabnValg('auto', null);
  };
  function retKnap() {
    const ok = $('imok'); if (!ok || $('bhret')) return;
    const b = document.createElement('button'); b.className = 'save ghost'; b.id = 'bhret'; b.textContent = '⚙️ Ret kolonner (dato, tekst, beløb)'; b.onclick = () => aabnValg(valg ? valg.enc : 'auto', valg);
    ok.parentNode.insertBefore(b, ok.nextSibling);
  }

  // ---------- ⚙️ Ret kolonner ----------
  function aabnValg(enc, v) {
    const text = dec(buf, enc), rows = csvRows(text); if (!rows.length) { confirmSheet('Filen er tom', 'Der er ingen linjer i filen.', 'OK', () => {}); return }
    v = Object.assign({}, v || gaet(rows), {enc, text});
    const n = Math.max(...rows.slice(0, 20).map(r => r.length)), bog = i => String.fromCharCode(65 + i), navn = i => (v.h >= 0 && rows[v.h][i] ? rows[v.h][i] : 'Kolonne ' + bog(i)).slice(0, 24);
    const sel = (k, tit, ingen) => `<label style="display:block;margin:8px 0 0;font-weight:600">${tit}<select data-k="${k}" style="width:100%;margin-top:4px;font:inherit;font-size:16px;padding:10px;border-radius:12px;background:var(--card2);color:inherit;border:1px solid var(--line)">${ingen ? `<option value="-1" ${v[k] < 0 ? 'selected' : ''}>${ingen}</option>` : ''}${Array.from({length: n}, (_, i) => `<option value="${i}" ${v[k] === i ? 'selected' : ''}>${bog(i)}: ${esc(navn(i))}</option>`).join('')}</select></label>`;
    const fv = i => i === v.d ? '#dbeafe' : i === v.t ? '#fef3c7' : (i === v.b || i === v.u) ? '#dcfce7' : '#fff';
    const antal = byg(rows, v).length;
    $('panel').innerHTML = `<div class="grip"></div><h1 style="font-size:24px;margin-bottom:6px">⚙️ Hvilke kolonner er hvad?</h1>
     <p style="color:var(--mute);margin:0;font-size:15px">Se de første linjer fra filen herunder, og vælg, hvor dato, tekst og beløb står.</p>
     ${sel('d', '📅 Dato')}${sel('t', '📝 Tekst (hvad det er)', 'Ingen tekst')}${sel('b', v.u >= 0 ? '💵 Penge ind' : '💵 Beløb (minus = penge ud)', 'Ingen')}${sel('u', '💸 Penge ud – kun hvis banken har ind og ud i hver sin kolonne', 'Ingen – beløbet står i én kolonne')}
     <label style="display:flex;gap:10px;align-items:center;margin:10px 0 0"><input type="checkbox" id="bhh" ${v.h >= 0 ? 'checked' : ''} style="width:22px;height:22px">Første linje er overskrifter</label>
     <label style="display:block;margin:8px 0 0;font-weight:600">🔤 Tegnsæt <span style="color:var(--mute);font-weight:400">– ser æ, ø og å forkerte ud, så prøv et andet</span><select id="bhenc" style="width:100%;margin-top:4px;font:inherit;font-size:16px;padding:10px;border-radius:12px;background:var(--card2);color:inherit;border:1px solid var(--line)">${[['auto', 'Automatisk'], ['utf-8', 'UTF-8'], ['windows-1252', 'Windows (ANSI)']].map(([a, t]) => `<option value="${a}" ${enc === a ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
     <div style="overflow-x:auto;margin-top:10px;border-radius:12px"><table style="border-collapse:collapse;font-size:13px;min-width:100%;color:#222">${`<tr>${Array.from({length: n}, (_, i) => `<th style="border:1px solid #cbd5e1;padding:4px 6px;text-align:left;white-space:nowrap;background:${fv(i)}">${bog(i)}${v.h >= 0 ? `<br><small>${esc(navn(i))}</small>` : ''}</th>`).join('')}</tr>`}${rows.slice(v.h + 1, v.h + 7).map(r => `<tr>${Array.from({length: n}, (_, i) => `<td style="border:1px solid #cbd5e1;padding:4px 6px;white-space:nowrap;background:${fv(i)}">${esc((r[i] || '').slice(0, 30))}</td>`).join('')}</tr>`).join('')}</table></div>
     <p style="margin:8px 0 0;font-size:14px;color:var(--mute)">🔵 dato · 🟡 tekst · 🟢 beløb</p>
     <p style="margin:8px 0 0;font-weight:600;${antal ? '' : 'color:#f87171'}">${antal ? `Fundet: ${antal} poster` : 'Ingen poster fundet endnu – vælg dato og beløb.'}</p>
     <button class="save" id="bhok" ${antal ? '' : 'disabled'}>Brug disse kolonner</button><button class="save ghost" id="bhno">Annuller</button>`;
    $('panel').querySelectorAll('select[data-k]').forEach(s => s.onchange = () => { v[s.dataset.k] = +s.value; aabnValg(enc, v) });
    $('bhh').onchange = e => { v.h = e.target.checked ? 0 : -1; aabnValg(enc, v) };
    $('bhenc').onchange = e => aabnValg(e.target.value, v);
    $('bhno').onclick = close;
    $('bhok').onclick = () => { valg = v; koer() };
    $('sheet').classList.add('open');
  }

  // ---------- 📖 Sådan henter du filen (med billeder) ----------
  const st = document.createElement('style');
  st.textContent = `.bvwrap{--card:#fff;--felt:#f1f5f9;--line:#cbd5e1;--txt:#111;--muted:#555;background:#fff;color:#111;border-radius:16px;padding:12px;margin-top:10px}
   .bvwrap h2{font-size:19px;margin:12px 0 6px;color:#111}.bvwrap h3{font-size:16px;margin:10px 0 2px;color:#111}.bvwrap p,.bvwrap li{color:#111}.bvwrap .bvlille{color:#555}.bvboks{border:2px solid #e11d48;border-radius:12px;padding:10px 12px;margin:8px 0;background:#fff1f2;font-size:15px}.bvboks.groen{border-color:#16a34a;background:#f0fdf4}
   .bvfig{margin:10px 0;border:1.5px solid #cbd5e1;border-radius:14px;padding:8px}.bvfig svg{display:block;width:100%;height:auto}.bvfig figcaption{font-size:17px;margin-top:6px;line-height:1.35}
   .bvfig figcaption b{display:inline-block;background:#e11d48;color:#fff;border-radius:50%;width:30px;height:30px;text-align:center;line-height:30px;margin-right:8px}
   .bvliste{padding-left:24px}.bvliste li{margin:6px 0;font-size:16px}.bvlille{font-size:13px;color:#555}
   .bvchips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.bvchips button{border-radius:20px;padding:9px 14px;background:var(--card2);font:inherit;font-size:15px;color:inherit;border:1px solid var(--line)}.bvchips button.on{background:var(--rose);color:#1a0f1f;border-color:transparent;font-weight:600}`;
  document.head.appendChild(st);
  let hjBank = 'Nykredit';
  function aabnHjaelp(b) {
    if (b) hjBank = b;
    $('panel').innerHTML = `<div class="grip"></div><h1 style="font-size:24px;margin-bottom:6px">📖 Sådan henter du filen fra banken</h1>
     <p style="color:var(--mute);margin:0;font-size:15px">Vælg din bank. Følg de røde pile og numrene.</p>
     <div class="bvchips">${BANK_ALLE.map(x => `<button data-b="${esc(x)}" class="${x === hjBank ? 'on' : ''}">${esc(x)}</button>`).join('')}</div>
     <button class="save" id="bhprint">🖨️ Print vejledningen på A4</button>
     <div class="bvwrap">${bankVejledningHTML(hjBank, false)}</div>
     <button class="save ghost" id="bhluk">Luk</button>`;
    $('panel').querySelectorAll('[data-b]').forEach(x => x.onclick = () => { aabnHjaelp(x.dataset.b); $('panel').scrollTop = 0 });
    $('bhprint').onclick = () => { const w = window.open('bank-vejledning.html?bank=' + encodeURIComponent(hjBank) + '&print=1', '_blank'); if (!w) location.href = 'bank-vejledning.html?bank=' + encodeURIComponent(hjBank) };
    $('bhluk').onclick = close;
    $('sheet').classList.add('open');
  }
  window.bankHjaelpAaben = aabnHjaelp;
  // knap ved siden af »Indlæs poster fra banken« (både under Poster og i Mere)
  function knapper() {
    ['bankbtn', 'bankbtn2'].forEach(id => {
      const b = $(id); if (!b || b.nextElementSibling && b.nextElementSibling.classList.contains('bhguide')) return;
      const g = document.createElement('button'); g.className = 'dbtn wide bhguide'; g.style.cssText = 'width:100%;margin-top:8px;justify-content:center'; g.textContent = '📖 Sådan henter du filen i din bank (med billeder)'; g.onclick = () => aabnHjaelp();
      b.parentNode.insertBefore(g, b.nextSibling);
    });
  }
  knapper(); new MutationObserver(knapper).observe(document.body, {childList: true, subtree: true});
})();
