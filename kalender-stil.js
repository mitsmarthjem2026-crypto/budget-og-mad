// Budget og Mad – nyt udseende til kalenderen (version 232, 5. dec. 2026)
// To forslag: A »Lys og rolig« og B »Store kort«. Valget gemmes kun på denne enhed ('madapp-v1-kalstil').
// '' = det gamle udseende. Ingen data ændres – kun farver og former.
(function () {
  if (typeof SIDER !== 'object' || typeof SIDER.kalender !== 'function') return;
  const KEY = 'madapp-v1-kalstil';
  const stil = () => { const v = localStorage.getItem(KEY); return v === null ? 'A' : v };
  window.kalStil = v => { localStorage.setItem(KEY, v); vis() };
  // årstid: vinter, forår, sommer, efterår
  const AAR = m => m === 12 || m <= 2 ? ['#e0f2fe', '#7dd3fc', '#0c4a6e', '❄️'] : m <= 5 ? ['#dcfce7', '#86efac', '#14532d', '🌷'] : m <= 8 ? ['#fef9c3', '#fdba74', '#7c2d12', '☀️'] : ['#ffedd5', '#fb923c', '#7c2d12', '🍂'];
  const css = document.createElement('style');
  css.textContent = `
  /* ---------- A: Lys og rolig ---------- */
  .kfest.kstilA{background:#fff!important}
  .kfest.kstilA .kmdbanner{background:linear-gradient(135deg,var(--s1),var(--s2))!important;color:var(--s3)!important;box-shadow:0 6px 18px rgba(0,0,0,.08)}
  .kfest.kstilA .kmdbanner .ktitel,.kfest.kstilA .kmdbanner .knav{color:var(--s3)!important;text-shadow:none!important}
  .kfest.kstilA .kmdbanner .knav{background:rgba(255,255,255,.7)!important}
  .kfest.kstilA .kuge span{background:none!important;color:#64748b!important;font-weight:700;text-transform:uppercase;font-size:12px;letter-spacing:.5px}
  .kfest.kstilA .kgrid{gap:6px}
  .kfest.kstilA .kdag{background:#fff!important;border:1px solid #eef2f0!important;border-radius:14px!important;box-shadow:0 1px 4px rgba(15,23,42,.06)!important;color:#1f2937!important;min-height:64px}
  .kfest.kstilA .kdag b{font-size:17px;font-weight:700;display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;margin:2px auto 0}
  .kfest.kstilA .kdag.weekend{background:#f6faf7!important}
  .kfest.kstilA .kdag.khelig,.kfest.kstilA .kdag.kmaerke{background:#fff5f5!important}.kfest.kstilA .kdag.khelig b,.kfest.kstilA .kdag.kmaerke b{color:#dc2626}
  .kfest.kstilA .kdag.idag b{background:var(--acc);color:#fff!important;box-shadow:0 3px 8px rgba(0,0,0,.18)}
  .kfest.kstilA .kdag.idag .kidag{display:none}
  .kfest.kstilA .kdag.valgt{outline:2.5px solid var(--acc)!important;outline-offset:-2px;background:#fff!important;transform:none!important}
  .kfest.kstilA .kdag.valgt:not(.idag) b{color:#1f2937!important;background:none!important}.kfest.kstilA .kdag.valgt.khelig:not(.idag) b,.kfest.kstilA .kdag.valgt.kmaerke:not(.idag) b{color:#dc2626!important}
  .kfest.kstilA .kdag i em{font-size:0!important;display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--kf);margin:0 1.5px;vertical-align:middle}
  .kfest.kstilA .kvaerk button,.kfest.kstilA .kseg button{border-radius:12px}
  /* ---------- B: Store kort ---------- */
  .kfest.kstilB .kmdbanner{background:linear-gradient(rgba(10,20,30,.45),rgba(10,20,30,.55)),url(fotos/kalender.jpg) center/cover!important;min-height:92px;border-radius:22px!important}
  .kfest.kstilB .kmdbanner .ktitel{font-size:26px!important;color:#fff!important}
  .kfest.kstilB .kuge span{background:var(--felt)!important;border-radius:20px!important;font-weight:700}
  .kfest.kstilB .kgrid{gap:8px}
  .kfest.kstilB .kdag{border:0!important;border-radius:18px!important;background:var(--card)!important;box-shadow:0 4px 14px rgba(15,23,42,.08)!important;min-height:72px;text-align:left!important;padding:6px 8px!important;display:flex!important;flex-direction:column;align-items:flex-start!important;color:#1f2937!important}
  .kfest.kstilB .kdag b{font-size:21px;font-weight:800}
  .kfest.kstilB .kdag.weekend b{color:var(--acc)}
  .kfest.kstilB .kdag.khelig b,.kfest.kstilB .kdag.kmaerke b{color:#dc2626}
  .kfest.kstilB .kdag.idag .kidag{display:none}.kfest.kstilB .kdag.idag{background:var(--grad)!important;color:#fff!important}.kfest.kstilB .kdag.idag b{color:#fff}
  .kfest.kstilB .kdag.valgt{outline:3px solid var(--acc)!important;outline-offset:-3px}
  .kfest.kstilB .kdag i{margin-top:auto}
  .kfest.kstilB .kdag i em{font-size:0!important;display:inline-block;width:22px;height:5px;border-radius:3px;background:var(--kf);margin-right:3px}
  /* ---------- fælles for A og B ---------- */
  .kfest.kstilA .kdag u.kemo.kjul,.kfest.kstilB .kdag u.kemo.kjul{font-size:40px!important;margin:-4px 0 -6px}
  .kfest.kstilA .kdag u.kemo,.kfest.kstilB .kdag u.kemo{font-size:18px}
  @media (prefers-color-scheme:dark){.kfest.kstilA{background:var(--card)!important}.kfest.kstilA .kdag,.kfest.kstilA .kdag.valgt{background:var(--card)!important;border-color:var(--line)!important;color:var(--txt)!important}.kfest.kstilA .kdag.weekend{background:var(--felt)!important}.kfest.kstilA .kdag.khelig,.kfest.kstilA .kdag.kmaerke{background:#3a1520!important}.kfest.kstilB .kdag{color:var(--txt)!important}}
  @media (max-width:600px){.kfest.kstilA .kdag{min-height:54px}.kfest.kstilA .kdag b{font-size:16px;width:28px;height:28px}.kfest.kstilB .kdag{min-height:60px;padding:4px 5px!important}.kfest.kstilB .kdag b{font-size:18px}.kfest.kstilA .kdag u.kemo.kjul,.kfest.kstilB .kdag u.kemo.kjul{font-size:32px!important}.kfest.kstilB .kdag i em{width:12px}}
  .kfest.kstilA .kdag i,.kfest.kstilB .kdag i{display:block!important;visibility:visible!important;line-height:1}
  .kstilvalg{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:10px 0 0;font-size:14px}.kstilvalg button{font:inherit;font-size:14px;border:1px solid var(--line);background:var(--card);color:var(--txt);border-radius:20px;padding:6px 12px;cursor:pointer}.kstilvalg button.on{background:var(--acc);color:#fff;border-color:transparent}`;
  document.head.appendChild(css);
  const org = SIDER.kalender;
  SIDER.kalender = function () {
    let h = org.apply(this, arguments); const s = stil();
    if (window._kfane && window._kfane !== 'kal') return h;
    const m = +((window._km || (window._kd || new Date().toISOString()).slice(0, 7)).slice(5, 7)) || new Date().getMonth() + 1, a = AAR(m);
    if (s) h = h.replace(/class="card khoved kfest/, `style="--s1:${a[0]};--s2:${a[1]};--s3:${a[2]}" class="card khoved kfest kstil${s}`);
    const valg = `<div class="kstilvalg"><span class="muted">🎨 Udseende:</span>${[['A', 'Lys og rolig'], ['B', 'Store kort'], ['', 'Som før']].map(([k, t]) => `<button class="${s === k ? 'on' : ''}" onclick="kalStil('${k}')">${t}</button>`).join('')}<span class="muted" style="margin-left:6px">🎈 Mærkedage:</span><button class="${localStorage.getItem('madapp-v1-maerkedage') === '0' ? '' : 'on'}" onclick="localStorage.setItem('madapp-v1-maerkedage',localStorage.getItem('madapp-v1-maerkedage')==='0'?'1':'0');vis()">${localStorage.getItem('madapp-v1-maerkedage') === '0' ? 'Fra' : 'Til'}</button></div>`;
    return h.replace(/(<div class="kuge">)/, valg + '$1');
  };
})();
