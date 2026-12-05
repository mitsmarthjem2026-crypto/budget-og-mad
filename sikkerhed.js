// Mit Køkken · 🛡️ Sikkerhedstjek af alt, der sendes og modtages (version 240, 5. dec. 2026)
// Samme regler som Kontrolcentret (Kontrolcentret/kode/sikkerhed.js), så alle apps tjekker ens:
// ⛔ stoppes altid: skjult kode (HTML/skript), javascript:/data:-links, skjulte tegn, links til farlige filer, ukendte billedtyper.
// ⚠️ spørg først: http uden s, IP-links, forkortede links, snyde-navne (xn--), ukendte sider, tekst om koder/MitID/CPR/kort.
// Beskeder vises altid som ren tekst (esc), links er aldrig klikbare, og billeder tegnes om til JPEG (metadata fjernes).
(function () {
  const FARLIGE_FILER = /\.(exe|bat|cmd|com|scr|msi|ps1|vbs|js|jar|apk|dll|lnk|hta|reg|iso|img|zip|rar|7z|html?|svg)(\b|$)/i;
  const KORTE_LINKS = /\b(bit\.ly|tinyurl\.com|t\.co|goo\.gl|ow\.ly|is\.gd|cutt\.ly|rb\.gy|shorturl\.at)\b/i;
  const KENDTE = /(^|\.)(mitsmarthjem2026-crypto\.github\.io|delfin1643\.workers\.dev|claude\.ai|google\.com|apple\.com|github\.com|supabase\.co|supabase\.com|cloudflare\.com|dr\.dk|borger\.dk|mitid\.dk|nykredit\.dk|coopbank\.dk|danskebank\.dk|nordea\.dk|jyskebank\.dk)$/i;

  // Tjek en tekst. Svarer med en liste over fund: {niveau:'stop'|'advar', tekst}
  window.sikkerTjek = function (t) {
    t = String(t || ''); const fund = [];
    if (/<\s*(script|iframe|object|embed|form|img|svg|style|link|meta)\b/i.test(t) || /\bon\w+\s*=/.test(t)) fund.push({ niveau: 'stop', tekst: 'Teksten indeholder kode (HTML/skript). Det er ikke tilladt.' });
    if (/javascript\s*:|data\s*:\s*text\/html|vbscript\s*:/i.test(t)) fund.push({ niveau: 'stop', tekst: 'Teksten indeholder et farligt link (javascript/data).' });
    if (/[​-‏‪-‮⁦-⁩]/.test(t)) fund.push({ niveau: 'stop', tekst: 'Teksten indeholder skjulte tegn, som kan bruges til at snyde.' });
    const links = t.match(/\b(?:https?:\/\/|www\.)[^\s<>"']+/gi) || [];
    links.forEach(l => {
      let vaert = ''; try { vaert = new URL(l.startsWith('http') ? l : 'https://' + l).hostname } catch (e) { fund.push({ niveau: 'advar', tekst: 'Et link ser forkert ud: ' + l }); return }
      if (/^http:\/\//i.test(l)) fund.push({ niveau: 'advar', tekst: 'Usikkert link (ikke https): ' + vaert });
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(vaert)) fund.push({ niveau: 'advar', tekst: 'Link til en IP-adresse i stedet for et navn: ' + vaert });
      if (KORTE_LINKS.test(vaert)) fund.push({ niveau: 'advar', tekst: 'Forkortet link – man kan ikke se, hvor det fører hen: ' + vaert });
      if (/xn--/.test(vaert)) fund.push({ niveau: 'advar', tekst: 'Link med snyde-bogstaver (ligner et kendt navn): ' + vaert });
      { let sti = ''; try { sti = new URL(l.startsWith('http') ? l : 'https://' + l).pathname } catch (e) {} // kun filnavnet – ikke domænet (.com er ikke en fil her)
        if (FARLIGE_FILER.test(sti)) fund.push({ niveau: 'stop', tekst: 'Link til en fil, der kan indeholde virus: ' + sti.split('/').pop() }) }
      if (!KENDTE.test(vaert) && !fund.some(f => f.tekst.indexOf(vaert) >= 0)) fund.push({ niveau: 'advar', tekst: 'Link til en side, appen ikke kender: ' + vaert });
    });
    if (/\b(adgangskode|password|kodeord|mitid|cpr|kortnummer|kreditkort|cvv|pinkode)\b/i.test(t)) fund.push({ niveau: 'advar', tekst: 'Beskeden nævner koder eller kortoplysninger. Send aldrig den slags i en besked.' });
    return fund;
  };
  function vurdering(fund) { return fund.some(f => f.niveau === 'stop') ? 'stop' : fund.length ? 'advar' : 'ok' }
  function forklar(fund) { return fund.map(f => (f.niveau === 'stop' ? '⛔ ' : '⚠️ ') + f.tekst).join('\n') }
  window.kcSikkerVurdering = t => vurdering(sikkerTjek(t));


  // ---------- 1) Alt, der SENDES, tjekkes først ----------
  if (typeof rpc === 'function') {
    const rpcFoer = rpc;
    rpc = async function (navn, d) {
      if ((navn === 'ejer_svar' || navn === 'besked_send') && d && d.tekst != null) {
        const fund = sikkerTjek(d.tekst), v = vurdering(fund);
        if (v === 'stop') { alert('🛡️ Beskeden er stoppet af sikkerhedstjekket:\n\n' + forklar(fund) + '\n\nRet beskeden og prøv igen.'); return false }
        if (v === 'advar' && !window._skOK) { if (!confirm('🛡️ Sikkerhedstjekket fandt noget:\n\n' + forklar(fund) + '\n\nVil du sende alligevel?')) return false; window._skOK = true; setTimeout(() => { window._skOK = false }, 60000) }
        d.tekst = String(d.tekst).replace(/[​-‏‪-‮⁦-⁩]/g, '');
      }
      if (navn === 'besked_send' && d && Array.isArray(d.billeder)) d.billeder = d.billeder.filter(x => /^data:image\/(jpeg|png|webp);base64,/.test(String(x)) && String(x).length < 2800000);
      return rpcFoer.apply(this, arguments);
    };
  }
  // ---------- 2) Alt, der MODTAGES, tjekkes og mærkes ----------
  function maerke(b) {
    const fund = sikkerTjek(b.tekst);
    (b.billeder || []).forEach(x => { if (!/^data:image\/(jpeg|png|webp);base64,/.test(String(x))) fund.push({niveau: 'stop', tekst: 'Et vedhæftet billede havde en ukendt filtype og er skjult.'}) });
    const v = vurdering(fund);
    return {v, html: '<div style="font-size:13px;font-weight:700;margin-top:4px;color:' + (v === 'ok' ? '#1e8e4e' : v === 'advar' ? '#a35c00' : '#c0392b') + '">' + esc(v === 'ok' ? '🛡️ Tjekket – ser sikker ud' : v === 'advar' ? '🛡️ Pas på: ' + fund.map(f => f.tekst).join(' · ') : '🛡️ Farligt indhold fundet: ' + fund.map(f => f.tekst).join(' · ')) + '</div>'};
  }
  // beskeder i kobling.js (Indstillinger → Beskeder / indbakke)
  if (typeof beskedHtml === 'function') {
    const bhFoer = beskedHtml;
    beskedHtml = function (b, mig) {
      const egen = mig ? !b.fra_ejer : b.fra_ejer; const m = maerke(b);
      let h = bhFoer.call(this, m.v === 'stop' ? {...b, billeder: []} : b, mig);
      return egen ? h : h.replace(/<span>([^<]*)<\/span><\/div>$/, m.html + '<span>$1</span></div>');
    };
  }
  // beskeder på Koder-siden (index.html)
  if (typeof visBeskederSamlet === 'function') {
    const visFoer = visBeskederSamlet;
    visBeskederSamlet = async function () { const r = await visFoer.apply(this, arguments); try { maerk() } catch (e) {} return r };
  }
  function maerk() {
    ((typeof bskListe !== 'undefined' && bskListe) || []).forEach(b => {
      if (b.fra_ejer) return;
      const el = [...dlgin.querySelectorAll('.bsk')].find(x => !x.dataset.tjekket && x.textContent.indexOf(String(b.tekst || '').slice(0, 30)) >= 0);
      if (!el) return; el.dataset.tjekket = '1';
      const fund = sikkerTjek(b.tekst), v = vurdering(fund);
      // billeder: kun JPEG/PNG/WEBP som data-billeder er tilladt – alt andet skjules
      (b.billeder || []).forEach(x => { if (!/^data:image\/(jpeg|png|webp);base64,/.test(String(x))) fund.push({ niveau: 'stop', tekst: 'Et vedhæftet billede havde en ukendt filtype og er skjult.' }) });
      const v2 = vurdering(fund);
      const maerke = document.createElement('div');
      maerke.style.cssText = 'font-size:13px;font-weight:700;margin-top:4px;color:' + (v2 === 'ok' ? '#1e8e4e' : v2 === 'advar' ? '#a35c00' : '#c0392b');
      maerke.textContent = v2 === 'ok' ? '🛡️ Tjekket – ser sikker ud' : v2 === 'advar' ? '🛡️ Pas på: ' + fund.map(f => f.tekst).join(' · ') : '🛡️ Farligt indhold fundet: ' + fund.map(f => f.tekst).join(' · ');
      el.appendChild(maerke);
      if (v2 === 'stop') el.querySelectorAll('img').forEach(i => i.remove());
    });
  }

  window.sikkerTjekVis = t => forklar(sikkerTjek(t)) || '✅ Ser sikker ud';
})();
