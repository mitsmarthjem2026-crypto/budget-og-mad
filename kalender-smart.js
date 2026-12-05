// Budget og Mad – smartere kalender (version 232, 5. dec. 2026)
// • 🍽️ Madplan: dagens ret står på dagen (tryk for at se opskriften).
// • 💸 Regninger: faste udgifter fra Budget vises på den dag, de trækkes (kun dine egne tal på denne enhed – sendes ingen steder hen).
// • ✈️ Rejser: gemte ture fra Rejser vises som en farvet streg over dagene.
// • 🔔 Påmindelser: når du åbner appen, minder den dig om dagens og morgendagens aftaler, fødselsdage og regninger.
//   Det virker kun, når appen bliver åbnet – appen har ingen server, der kan sende beskeder af sig selv.
(function () {
  if (typeof SIDER !== 'object' || typeof SIDER.kalender !== 'function' || typeof dagensTing !== 'function') return;
  const e = s => (typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])));
  const PKEY = 'madapp-v1-paamind', VIST = 'madapp-v1-paamind-vist';
  const isoD = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const plus = (ds, n) => { const d = new Date(ds + 'T12:00'); d.setDate(d.getDate() + n); return isoD(d) };
  const kr = n => Math.round(n).toLocaleString('da-DK') + ' kr.';

  // ---------- Hvad sker der ellers på en dag ----------
  function madplan(ds) {
    const v = D.madplan && D.madplan[ds]; if (!v || !(v.opskrift || v.tekst)) return null;
    const o = v.opskrift && (D.opskrifter || []).find(x => x.id === v.opskrift);
    return {navn: o ? o.navn : v.tekst, oid: o ? o.id : ''};
  }
  function regninger(ds) {
    const r = D.budget && D.budget.raaderum; if (!r || !Array.isArray(r.fix)) return [];
    const [y, m, d] = ds.split('-').map(Number), mk = y * 12 + (m - 1), sidste = new Date(y, m, 0).getDate();
    return r.fix.filter(x => {
      if (!x || !(+x.a > 0)) return false;
      const dag = Math.min(Math.max(1, +x.day || 1), sidste); if (dag !== d) return false;
      const f = new Date((x.from || '2000-01-01') + 'T12:00'), fk = f.getFullYear() * 12 + f.getMonth(), fq = +x.freq || 1;
      return mk >= fk && (mk - fk) % fq === 0;
    }).map(x => ({navn: x.n || 'Regning', belob: +x.a}));
  }
  function ture() {
    let lib = {}; try { lib = JSON.parse(localStorage.getItem('rejse-app-1-library') || '{}') || {} } catch (x) {}
    return Object.values(lib).map(t => { const f = t && t.snap && t.snap.form || {}; return {navn: t.name || ((f.from || '') + ' → ' + (f.to || '')), til: f.to || '', d1: f.d1, d2: f.d2 || f.d1} }).filter(t => /^\d{4}-\d\d-\d\d$/.test(t.d1 || '') && /^\d{4}-\d\d-\d\d$/.test(t.d2 || '') && t.d2 >= t.d1);
  }
  const RFARVER = ['#8b5cf6', '#0ea5e9', '#f97316', '#14b8a6'];
  function rejserPaa(ds, alle) { return alle.map((t, i) => ({...t, farve: RFARVER[i % RFARVER.length]})).filter(t => ds >= t.d1 && ds <= t.d2) }
  window.kalEkstra = ds => ({mad: madplan(ds), regn: regninger(ds), rejser: rejserPaa(ds, ture())});

  // ---------- Kalenderen ----------
  const org = SIDER.kalender;
  SIDER.kalender = function () {
    let h = org.apply(this, arguments);
    if (window._kfane && window._kfane !== 'kal') return h;
    const alle = ture();
    // små mærker i månedens felter
    h = h.replace(/<button class="(kdag[^"]*)"([^>]*?)onclick="kalTryk\('(\d{4}-\d\d-\d\d)'\)"([^>]*)>([\s\S]*?)<i>/g, (hel, kl, a1, ds, a2, ind) => {
      const m = madplan(ds), r = regninger(ds), rj = rejserPaa(ds, alle); let ekstra = '', kls = kl;
      if (m) ekstra += '<em style="--kf:#16a34a" title="Madplan">🍽️</em>';
      if (r.length) ekstra += '<em style="--kf:#dc2626" title="Regning">💸</em>';
      if (rj.length) { kls += ' krejse'; ekstra += `<span class="krejsestreg${rj[0].d1 === ds ? ' kstart' : ''}${rj[0].d2 === ds ? ' kslut' : ''}" style="--kr:${rj[0].farve}" title="${e(rj[0].navn)}"></span>` }
      return `<button class="${kls}"${a1}onclick="kalTryk('${ds}')"${a2}>${ind}<i>${ekstra}`;
    });
    const ds = window._kd || isoD(new Date()), m = madplan(ds), r = regninger(ds), rj = rejserPaa(ds, alle);
    const dato = new Date(ds + 'T12:00').toLocaleDateString('da-DK', {weekday: 'long', day: 'numeric', month: 'long'});
    const linjer = [
      ...(m ? [`<li style="cursor:${m.oid ? 'pointer' : 'default'}" ${m.oid ? `onclick="visOpskrift('${m.oid}')"` : ''}><span class="ksik">🍽️</span><span class="n"><b>${e(m.navn)}</b><br><span class="muted">Madplan</span></span>${m.oid ? '<span>›</span>' : ''}</li>`] : []),
      ...r.map(x => `<li><span class="ksik">💸</span><span class="n"><b>${e(x.navn)}</b><br><span class="muted">Regning fra Budget</span></span><b>${kr(x.belob)}</b></li>`),
      ...rj.map(t => { const n = Math.round((new Date(ds) - new Date(t.d1)) / 864e5) + 1, af = Math.round((new Date(t.d2) - new Date(t.d1)) / 864e5) + 1; return `<li style="cursor:pointer" onclick="location.href='rejse-app.html'"><span class="ksik" style="color:${t.farve}">✈️</span><span class="n"><b>${e(t.navn)}</b><br><span class="muted">Rejse · dag ${n} af ${af}</span></span><span>›</span></li>` })
    ];
    // kommende regninger (14 dage)
    const kom = []; for (let i = 0; i < 14; i++) { const d = plus(isoD(new Date()), i); regninger(d).forEach(x => kom.push({...x, d})) }
    const til = localStorage.getItem(PKEY) === '1';
    const kort = `<div class="card ksmart"><b>📌 ${e(dato.charAt(0).toUpperCase() + dato.slice(1))}</b>
     ${linjer.length ? `<ul class="list" style="margin-top:6px">${linjer.join('')}</ul>` : '<p class="muted" style="margin:6px 0 0;font-size:14px">Ingen madplan, regninger eller rejser denne dag.</p>'}
     ${kom.length ? `<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">💸 Regninger de næste 14 dage (${kom.length}) – i alt ${kr(kom.reduce((s, x) => s + x.belob, 0))}</summary><ul class="list" style="margin-top:6px">${kom.map(x => `<li><span class="n">${e(new Date(x.d + 'T12:00').toLocaleDateString('da-DK', {weekday: 'short', day: 'numeric', month: 'short'}))} · <b>${e(x.navn)}</b></span><b>${kr(x.belob)}</b></li>`).join('')}</ul></details>` : ''}
     <div class="row" style="margin-top:10px;align-items:center"><span style="flex:1"><b>🔔 Påmindelser</b><br><span class="muted" style="font-size:13px">Når du åbner appen: dagens og morgendagens aftaler, fødselsdage og regninger.</span></span><button class="${til ? 'b' : 'l'}" onclick="kalPaamind(${til ? 0 : 1})">${til ? 'Til' : 'Fra'}</button></div>
     <p class="muted" style="font-size:12px;margin:6px 0 0">Regninger kommer fra dine egne tal i Budget og bliver kun på denne enhed. Rejser er dine gemte ture i Rejser.</p></div>`;
    return h.replace(/(<\/div>)\s*$/, kort + '$1');
  };
  const st = document.createElement('style');
  st.textContent = `.kdag{position:relative}.krejsestreg{position:absolute;left:-4px;right:-4px;bottom:3px;height:5px;background:var(--kr);opacity:.85}.krejsestreg.kstart{left:6px;border-radius:3px 0 0 3px}.krejsestreg.kslut{right:6px;border-radius:0 3px 3px 0}.krejsestreg.kstart.kslut{border-radius:3px}
   .ksmart .ksik{font-size:22px;width:32px;text-align:center;flex:none}.ksmart li{display:flex;gap:8px;align-items:center}`;
  document.head.appendChild(st);

  // ---------- 🔔 Påmindelser ----------
  window.kalPaamind = async function (v) {
    localStorage.setItem(PKEY, v ? '1' : '0');
    if (v && 'Notification' in window && Notification.permission === 'default') { try { await Notification.requestPermission() } catch (x) {} }
    if (v) { localStorage.removeItem(VIST); setTimeout(paamind, 300); toast('Påmindelser er slået til 🔔') } else toast('Påmindelser er slået fra');
    vis();
  };
  function paamind() {
    if (localStorage.getItem(PKEY) !== '1') return;
    const idag = isoD(new Date()), imorgen = plus(idag, 1); let vist = {}; try { vist = JSON.parse(localStorage.getItem(VIST) || '{}') } catch (x) {}
    Object.keys(vist).forEach(k => { if (k < idag) delete vist[k] });
    const beskeder = [];
    [[idag, 'I dag'], [imorgen, 'I morgen']].forEach(([ds, hvornaar]) => {
      let ting = []; try { ting = dagensTing(ds) } catch (x) {}
      ting.forEach(z => {
        if (z.t === 'a') beskeder.push([ds + '|a|' + (z.x.id || z.x.titel), `${hvornaar}${z.x.tid ? ' kl. ' + z.x.tid : ''}: ${z.x.titel}`]);
        if (z.t === 'f') beskeder.push([ds + '|f|' + (z.k.id || z.k.navn), `${hvornaar}: ${z.k.navn} har fødselsdag 🎂`]);
      });
      regninger(ds).forEach(x => beskeder.push([ds + '|b|' + x.navn, `${hvornaar}: ${x.navn} (${kr(x.belob)}) trækkes`]));
    });
    const nye = beskeder.filter(([k]) => !vist[k]); if (!nye.length) return;
    nye.forEach(([k]) => vist[k] = 1); localStorage.setItem(VIST, JSON.stringify(vist));
    const tekst = nye.map(x => x[1]).join('\n');
    if ('Notification' in window && Notification.permission === 'granted') { try { new Notification('🔔 Budget og Mad', {body: tekst, icon: 'ikoner/ikon-192.png'}) } catch (x) {} }
    toast('🔔 ' + nye.map(x => x[1]).slice(0, 2).join(' · ') + (nye.length > 2 ? ' · +' + (nye.length - 2) + ' mere' : ''));
  }
  setTimeout(paamind, 2500);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') setTimeout(paamind, 800) });
})();
