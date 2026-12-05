// 📴 Uden net (Mit Køkken v242 / Mad 4 v203, 5. dec. 2026)
// • Banner »📴 Uden net – appen virker stadig« i stedet for fejl.
// • Udbakke: beskeder og fejlrapporter gemmes, når der ikke er net, og sendes af sig selv, når nettet er tilbage
//   (gennem de samme sikkerhedstjek). »📤 N venter på nettet«.
// • »📥 Gem alle billeder til brug uden net« under Indstillinger (ca. 130 MB – kun når man selv trykker).
// Login: en kode, der én gang er godkendt på enheden, virker uden net, og et nedbrud logger aldrig ud.
(function () {
  if (typeof rpc !== 'function') return;
  const UD = 'madapp-v1-udbakke', KOE = ['besked_send'];
  const hent = () => { try { return JSON.parse(localStorage.getItem(UD) || '[]') } catch (x) { return [] } };
  const gem = l => { try { localStorage.setItem(UD, JSON.stringify(l)) } catch (x) {} };
  const t = (s, f) => { try { (typeof toast === 'function' ? toast : alert)(s, f) } catch (x) {} };
  function banner() {
    let b = document.getElementById('netbanner'); const off = navigator.onLine === false, n = hent().length;
    if (!off && !n) { if (b) b.remove(); return }
    if (!b) { b = document.createElement('div'); b.id = 'netbanner'; b.setAttribute('role', 'status'); b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99998;background:#1f2937;color:#fff;text-align:center;font:600 14px system-ui,sans-serif;padding:6px 10px;padding-top:max(6px,env(safe-area-inset-top))'; document.body.appendChild(b) }
    b.textContent = (off ? '📴 Uden net – appen virker stadig' : '🔄 Sender det, der venter …') + (n ? ' · 📤 ' + n + ' venter på nettet' : '');
  }
  window.addEventListener('online', () => { banner(); setTimeout(toemUd, 800) });
  window.addEventListener('offline', banner);
  const rpcFoer = rpc;
  function koe(navn, d) {
    if (typeof tjekUd === 'function') { const r = tjekUd(String(d && d.tekst || '').replace(/\n\n\(app-version \d+\)$/, ''), (d && d.billeder) || []); if (r.fund.length) { alert('🛡️ Beskeden er IKKE gemt. Sikkerhedstjekket fandt:\n\n' + r.fund.map(f => '⛔ ' + f).join('\n')); return false } }
    const l = hent(); if (l.length >= 50) { alert('Der venter allerede 50 ting på nettet. Prøv igen, når der er net.'); return false }
    l.push({navn, d, tid: Date.now()}); gem(l); banner(); setTimeout(() => t('📤 Gemt – sendes af sig selv, når nettet er tilbage'), 600);
    return true;
  }
  rpc = async function (navn, d) {
    if (KOE.indexOf(navn) >= 0) {
      if (navigator.onLine === false) return koe(navn, d);
      try { return await rpcFoer.apply(this, arguments) } catch (e) { if (e instanceof TypeError) return koe(navn, d); throw e }
    }
    try { return await rpcFoer.apply(this, arguments) }
    catch (e) { if (navigator.onLine !== false && typeof fejlLog === 'function' && e instanceof TypeError) fejlLog('N-02', 'Serveren svarer ikke'); throw e }
  };
  let travl = false;
  async function toemUd() {
    if (travl || navigator.onLine === false) return; const l = hent(); if (!l.length) return; travl = true; const rest = [];
    let afvist = 0;
    for (const x of l) { try { const ok = await rpcFoer(x.navn, x.d); if (ok === false) afvist++; else if (ok !== true) rest.push(x) } catch (e) { rest.push(x) } }
    gem(rest); travl = false; banner(); const n = l.length - rest.length - afvist;
    if (n > 0) t('📤 ' + n + ' sendt, nu hvor nettet er tilbage ✔');
    if (afvist) setTimeout(() => t('⚠️ ' + afvist + ' ting kunne ikke sendes (serveren sagde nej). Skriv igen, eller kontakt Søren.'), n > 0 ? 3500 : 0);
  }
  window.udbakkeAntal = () => hent().length;
  // 📥 Gem alle billeder til brug uden net
  window.gemAlleBilleder = async function () {
    let l = []; try { l = await (await fetch('fotoliste.json', {cache: 'no-store'})).json() } catch (x) { alert('Listen over billeder kunne ikke hentes. Er du på nettet?'); return }
    const mb = Math.round((l.reduce((s, x) => s + (x[1] || 0), 0)) / 1e6);
    const mobil = navigator.connection && /cellular/.test(navigator.connection.type || '');
    if (!confirm(`Gem alle ${l.length} billeder på denne enhed, så de kan ses uden net?\n\nDet fylder ca. ${mb} MB${mobil ? ' – og du er på mobildata. Gør det helst på wifi.' : '.'}`)) return;
    let n = 0, fejl = 0; const st = document.createElement('div'); st.style.cssText = 'position:fixed;left:12px;right:12px;bottom:90px;z-index:99999;background:#111827;color:#fff;border-radius:14px;padding:12px;font:600 15px system-ui'; document.body.appendChild(st);
    const k = [...l]; const arb = async () => { while (k.length) { const [f] = k.shift(); try { const r = await fetch(f); if (!r.ok) fejl++ } catch (x) { fejl++ } n++; st.textContent = `📥 Gemmer billeder … ${n} af ${l.length}` } };
    await Promise.all([arb(), arb(), arb(), arb()]);
    st.textContent = `✔ ${n - fejl} billeder er gemt til brug uden net${fejl ? ' (' + fejl + ' kunne ikke hentes)' : ''}`; setTimeout(() => st.remove(), 5000);
  };
  if (typeof visIndstillinger === 'function') {
    const viFoer = visIndstillinger;
    visIndstillinger = function () {
      viFoer.apply(this, arguments);
      if (dlgin.querySelector('#gemfotoknap')) return; const h2 = dlgin.querySelector('h2'); if (!h2) return;
      const b = document.createElement('button'); b.className = 'l'; b.id = 'gemfotoknap'; b.style.cssText = 'width:100%;margin:8px 0;min-height:48px'; b.textContent = '📥 Gem alle billeder til brug uden net'; b.onclick = () => gemAlleBilleder();
      h2.after(b);
    };
  }
  banner(); setTimeout(toemUd, 3000);
})();
