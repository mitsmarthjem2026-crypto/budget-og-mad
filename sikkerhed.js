// 🛡️ STRENGT sikkerhedstjek af alt, der sendes og modtages (Mit Køkken v241–242 / Mad 4 v202–203, 5. dec. 2026)
// Samme regler som Kontrolcentret (Kontrolcentret/kode/sikkerhed.js v20), så alle apps tjekker ens.
// Regel fra ejeren: den MINDSTE fejl = STOP. Intet med fund sendes, og intet med fund åbnes.
//  • Før afsendelse: 2 tjek (teksten som den er + pakket ud for skjult kodning).
//  • Før modtagelse: 5 tjek (form/dato, indhold, skjult kodning, billeder, afsender).
//  • Brugere (Mad 4) ser kun »⚠️ Der er noget galt …« + »🐞 Send fejlrapport«. Ejeren (Mit Køkken) ser årsagen.
// To rettelser i forhold til Kontrolcentret: emoji (❤️, 👨‍👩‍👧) tæller ikke som skjulte tegn, og datoer er ikke telefonnumre.
(function () {
  const BRUGER_APP = false; // true i Mad 4, false i Mit Køkken
  const FARLIGE_FILER = /\.(exe|bat|cmd|com|scr|pif|msi|msp|ps1|psm1|vbs|vbe|js|jse|wsf|wsh|jar|apk|ipa|dmg|pkg|deb|rpm|dll|sys|lnk|url|hta|reg|inf|iso|img|vhd|zip|rar|7z|gz|tar|cab|html?|xhtml|svg|xml|php|asp|aspx|sh|py|pl|rb|docm|xlsm|pptm|dotm|xltm)(\b|$)/i;
  const KORTE_LINKS = /(^|\.)(bit\.ly|tinyurl\.com|t\.co|goo\.gl|ow\.ly|is\.gd|cutt\.ly|rb\.gy|shorturl\.at|tiny\.cc|buff\.ly|rebrand\.ly|t\.ly|s\.id|v\.gd)$/i;
  // Kun disse sider må der linkes til. Alt andet stoppes.
  const TILLADTE = /(^|\.)(mitsmarthjem2026-crypto\.github\.io|delfin1643\.workers\.dev|claude\.ai|google\.com|google\.dk|apple\.com|github\.com|supabase\.co|supabase\.com|cloudflare\.com|dr\.dk|tv2\.dk|borger\.dk|sundhed\.dk|skat\.dk|mitid\.dk|nykredit\.dk|coopbank\.dk|danskebank\.dk|nordea\.dk|jyskebank\.dk|youtube\.com|wikipedia\.org|valdemarsro\.dk|arla\.dk|madensverden\.dk)$/i;
  const SVINDEL = /\b(du har vundet|vundet en|gevinst|gratis iphone|klik her|klik på linket|bekræft din konto|bekræft dine oplysninger|opdater dine oplysninger|din konto er (spærret|lukket|låst)|log ind her|haster|inden for 24 timer|sidste chance|pakke venter|told(gebyr)?|betal (nu|her)|mobilepay mig|overfør|bitcoin|krypto|investering|lån uden|arv|prins)\b/i;
  const PERSONFOELSOMT = /\b(adgangskode|password|kodeord|pinkode|pin-kode|mitid|nem-?id|cpr|personnummer|kortnummer|kreditkort|debetkort|cvv|cvc|udløbsdato|kontonummer|reg\.?\s?nr|iban|swift)\b/i;
  const SKJULTE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F­͏؜ᅟᅠ឴឵᠎​-‏‪-‮⁠-⁤⁦-⁯ㅤ︀-️﻿ﾠ]/;
  const KYRILLISK = /[Ѐ-ӿ]/, GRAESK = /[Ͱ-Ͽ]/, LATIN = /[A-Za-zÆØÅæøå]/;

  // Tjek en tekst. ALLE fund er STOP.
  window.sikkerTjek = function (t, billeder) {
    t = String(t || ''); const fund = [];
    const s = x => fund.push(x);
    if (t.length > 4000) s('Beskeden er for lang (over 4000 tegn).');
    if (/<\s*\/?\s*[a-z!?]/i.test(t) || /\bon\w+\s*=/i.test(t) || /&#x?[0-9a-f]+;/i.test(t)) s('Teksten indeholder kode (HTML, skript eller kodede tegn).');
    if (/(javascript|vbscript|livescript|data|file|blob|filesystem)\s*:/i.test(t)) s('Teksten indeholder et farligt link-type (javascript, data, file …).');
    const utenEmoji = t.replace(/(\p{Extended_Pictographic}|\p{Regional_Indicator}|[#*0-9])(\uFE0F|\u20E3|\u200D\p{Extended_Pictographic}|\p{Emoji_Modifier})*/gu, 'x'); // rettelse: emoji er ikke skjulte tegn
    if (SKJULTE.test(utenEmoji)) s('Teksten indeholder skjulte eller usynlige tegn, som kan bruges til at snyde.');
    if (KYRILLISK.test(t) && LATIN.test(t) || GRAESK.test(t) && LATIN.test(t)) s('Teksten blander almindelige og fremmede bogstaver, der ligner hinanden (snyde-bogstaver).');
    if (/[A-Za-z0-9+/]{120,}={0,2}/.test(t)) s('Teksten indeholder en lang kodet blok (kan være skjult indhold).');
    if (/\b[0-9a-f]{64,}\b/i.test(t)) s('Teksten indeholder en lang kode-streng.');
    if (/(.)\1{30,}/.test(t)) s('Teksten indeholder mærkelige gentagelser.');
    if (/\b[\w.+-]+@[\w-]+\.[\w.-]+\b/.test(t)) s('Teksten indeholder en mailadresse. Mails må ikke sendes i beskeder.');
    const utenDato = t.replace(/\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}[./-]\d{1,2}[./-]\d{2,4}\b|\b\d{1,2}:\d{2}\b/g, ' '); // rettelse: datoer og klokkeslæt er ikke telefonnumre
    if (/(?:\+45[\s-]?)?\b\d{2}[\s-]?\d{2}[\s-]?\d{2}[\s-]?\d{2}\b/.test(utenDato)) s('Teksten indeholder et telefonnummer eller lignende tal.');
    if (/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/.test(t)) s('Teksten ligner et kortnummer.');
    if (/\b\d{6}[\s-]?\d{4}\b/.test(t)) s('Teksten ligner et CPR-nummer.');
    if (PERSONFOELSOMT.test(t)) s('Beskeden handler om koder, MitID, CPR eller kort/konto. Den slags må aldrig sendes.');
    if (SVINDEL.test(t)) s('Beskeden ligner svindel (fx »du har vundet«, »bekræft din konto«, »betal nu«).');
    const links = t.match(/\b(?:[a-z][a-z0-9+.-]*:\/\/|www\.)[^\s<>"']+|\b[a-z0-9-]+\.(?:dk|com|net|org|io|dev|app|ly|co|me|info|xyz|ru|cn|tk|top|biz)\b[^\s<>"']*/gi) || [];
    links.forEach(l => {
      let u; try { u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(l) ? l : 'https://' + l) } catch (e) { s('Et link ser forkert ud: ' + l); return }
      const v = u.hostname;
      if (u.protocol !== 'https:') s('Link uden sikker forbindelse (ikke https): ' + v);
      if (u.username || u.password || /@/.test(l)) s('Linket gemmer en anden adresse bag et @: ' + l);
      if (u.port) s('Link til en usædvanlig port: ' + v + ':' + u.port);
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(v) || v.indexOf(':') >= 0) s('Link til en IP-adresse i stedet for et navn: ' + v);
      if (/xn--/.test(v)) s('Link med snyde-bogstaver (punycode): ' + v);
      if (KORTE_LINKS.test(v)) s('Forkortet link – man kan ikke se, hvor det fører hen: ' + v);
      if (FARLIGE_FILER.test(u.pathname)) s('Link til en fil, der kan indeholde virus: ' + u.pathname.split('/').pop());
      if (/[?&](url|redirect|next|goto|r|u|link)=/i.test(u.search)) s('Linket sender videre til en anden side: ' + v);
      if (!TILLADTE.test(v)) s('Link til en side, der ikke er godkendt: ' + v);
    });
    (billeder || []).forEach((b, i) => { const f = billedFejl(b); if (f) s('Billede ' + (i + 1) + ': ' + f) });
    return fund;
  };
  // Tjek at et billede VIRKELIG er et almindeligt foto (filens første bytes, ikke kun navnet)
  function billedFejl(x) {
    x = String(x || '');
    const m = x.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (!m) return 'ukendt eller farlig filtype (kun JPEG, PNG og WEBP er tilladt).';
    if (m[2].length > 2.8e6) return 'billedet er for stort (over ca. 2 MB).';
    let b; try { b = atob(m[2].slice(0, 32)) } catch (e) { return 'billedet er ødelagt.' }
    const k = [...b].map(c => c.charCodeAt(0));
    const ok = m[1] === 'jpeg' ? (k[0] === 0xFF && k[1] === 0xD8 && k[2] === 0xFF) : m[1] === 'png' ? (k[0] === 0x89 && k[1] === 0x50 && k[2] === 0x4E && k[3] === 0x47) : (b.slice(0, 4) === 'RIFF' && b.slice(8, 12) === 'WEBP');
    if (!ok) return 'filen lader som om, den er et billede, men er det ikke.';
    let hel; try { hel = atob(m[2]) } catch (e) { return 'billedet er ødelagt.' }
    if (/<script|<\?php|<html|<svg|javascript:/i.test(hel)) return 'der er skjult kode inde i billedet.';
    return '';
  }
  window.kcBilledFejl = billedFejl;

  // Normalisering: afslør tekst, der er gemt bag kodning (fx %3Cscript, fuld-bredde bogstaver)
  function normaliser(t) {
    let x = String(t || '');
    try { x = x.normalize('NFKC') } catch (e) {}
    for (let i = 0; i < 3; i++) { try { const y = decodeURIComponent(x.replace(/\+/g, ' ')); if (y === x) break; x = y } catch (e) { break } }
    x = x.replace(/&(lt|gt|quot|apos|amp);/gi, m => ({ '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'", '&amp;': '&' })[m.toLowerCase()]);
    return x;
  }
  const fRens = f => f; // fund er tekster
  window.tjekUd = function (tekst, billeder) {
    const t1 = sikkerTjek(tekst, billeder), t2 = sikkerTjek(normaliser(tekst), billeder).filter(f => t1.indexOf(f) < 0);
    return {trin: [{navn: 'Tjek 1 – teksten som den er', fund: t1}, {navn: 'Tjek 2 – teksten pakket ud (skjult kodning)', fund: t2}], fund: t1.concat(t2)};
  };
  // 5 tjek før modtagelse. fraEjer = beskeden skal komme fra ejeren (brugerens app); ellers fra en bruger (ejerens app).
  window.tjekInd = function (b, fraEjer) {
    const s1 = [], bil = (b && b.billeder) || [], t = String((b && b.tekst) || '');
    if (!b || typeof b !== 'object') s1.push('Beskeden har en forkert form.');
    else {
      if (typeof b.tekst !== 'string') s1.push('Teksten mangler eller har forkert form.');
      if (!Array.isArray(bil)) s1.push('Billed-listen har forkert form.');
      if (!b.dato || isNaN(new Date(b.dato))) s1.push('Datoen er ugyldig.');
      else if (new Date(b.dato) - Date.now() > 5 * 60000) s1.push('Datoen ligger i fremtiden.');
      if (Array.isArray(bil) && bil.length > 5) s1.push('For mange billeder i én besked.');
    }
    const ren = t.replace(/\n\n\(app-version \d+\)$/, ''); // appens egen version-linje
    const s2 = sikkerTjek(ren, []), s3 = sikkerTjek(normaliser(ren), []).filter(f => s2.indexOf(f) < 0);
    const s4 = (Array.isArray(bil) ? bil : []).map((x, i) => { const f = billedFejl(x); return f ? 'Billede ' + (i + 1) + ': ' + f : '' }).filter(Boolean);
    const s5 = [];
    if (fraEjer && !(b && b.fra_ejer === true)) s5.push('Beskeden kommer ikke fra ejeren.');
    if (!fraEjer && b && b.fra_ejer === true) s5.push('Beskeden siger, den er fra ejeren, men ligger blandt brugernes beskeder.');
    if (!fraEjer && typeof ejerListe !== 'undefined' && ejerListe && ejerListe.length && b && b.kode) { const k = ejerListe.find(x => x.kode === b.kode); if (!k) s5.push('Afsenderen findes ikke blandt dine koder.'); else if (k.aktiv === false) s5.push('Afsenderens kode er slukket.') }
    const trin = [{navn: 'Tjek 1 – form og dato', fund: s1}, {navn: 'Tjek 2 – indhold', fund: s2}, {navn: 'Tjek 3 – skjult kodning', fund: s3}, {navn: 'Tjek 4 – billeder', fund: s4}, {navn: 'Tjek 5 – afsender', fund: s5}];
    return {trin, fund: [].concat(s1, s2, s3, s4, s5), foersteTrin: (trin.find(x => x.fund.length) || {}).navn || ''};
  };
  const e = s => (typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])));
  const EJERNAVN = typeof EJER === 'string' ? EJER : 'ejeren';

  // ---------- Før afsendelse (2 tjek) ----------
  if (typeof rpc === 'function') {
    const rpcFoer = rpc;
    rpc = async function (navn, d) {
      if ((navn === 'ejer_svar' || navn === 'besked_send') && d) {
        const bil = Array.isArray(d.billeder) ? d.billeder : [];
        const r = tjekUd(String(d.tekst || '').replace(/\n\n\(app-version \d+\)$/, ''), bil);
        if (r.fund.length) { alert('🛡️ Beskeden er IKKE sendt. Sikkerhedstjekket fandt:\n\n' + r.fund.map(f => '⛔ ' + f).join('\n') + '\n\nRet beskeden og prøv igen.'); return false }
      }
      return rpcFoer.apply(this, arguments);
    };
  }

  // ---------- Før modtagelse (5 tjek) – karantæne ----------
  window.karantaeneHtml = function (r) {
    if (BRUGER_APP) { const kode = 'S-0' + ((r.foersteTrin.match(/Tjek (\d)/) || [])[1] || '2'); if (typeof fejlLog === 'function') fejlLog(kode, 'En besked kunne ikke åbnes');
      return `<div class="bsk spaerret" style="background:#fff7ed;border:2px solid #f59e0b;max-width:100%"><div style="font-weight:800">⚠️ Der er noget galt med denne besked (fejlkode ${kode}). Den kan ikke åbnes. Kontakt ${e(EJERNAVN)}.</div><button class="l" style="margin-top:8px" onclick="sendFejlrapport('En besked kunne ikke åbnes', '${e(r.foersteTrin)}', '${kode}')">🐞 Send fejlkoden til ${e(EJERNAVN)}</button></div>` }
    return `<div class="bsk spaerret" style="background:#fef2f2;border:2px solid #dc2626;max-width:100%"><div style="font-weight:800">🔒 Spærret besked</div><div style="font-size:14px;margin-top:4px">${r.trin.filter(x => x.fund.length).map(x => `<b>${e(x.navn)}:</b> ${x.fund.map(e).join(' · ')}`).join('<br>')}</div><div class="muted" style="font-size:12px;margin-top:4px">Beskeden er ikke vist. Tekst, billeder og links er skjult.</div></div>`;
  };
  if (typeof beskedHtml === 'function') {
    const bhFoer = beskedHtml;
    beskedHtml = function (b, mig) {
      const egen = mig ? !b.fra_ejer : b.fra_ejer;
      if (egen) return bhFoer.apply(this, arguments);
      const r = tjekInd(b, !!mig); // mig=true: brugerens egen tråd → modparten er ejeren
      if (r.fund.length) return karantaeneHtml(r);
      return bhFoer.apply(this, arguments).replace(/<span>([^<]*)<\/span><\/div>$/, '<div style="font-size:12px;font-weight:700;margin-top:4px;color:#1e8e4e">🛡️ 5 tjek – ok</div><span>$1</span></div>');
    };
  }
  // Ejerens beskeder i Mit Køkken (index.html: visBeskederSamlet) – byt farlige ud med karantæne
  if (typeof visBeskederSamlet === 'function') {
    const visFoer = visBeskederSamlet;
    visBeskederSamlet = async function () {
      const res = await visFoer.apply(this, arguments);
      try {
        const liste = (typeof bskListe !== 'undefined' && bskListe) || [];
        // Sammenlign uden mellemrum og linjeskift (beskeder med flere linjer vises med <br>).
        // Sikkerhedsnet: en modtaget boble, der ikke kan findes i listen og tjekkes, bliver altid spærret.
        const sq = x => String(x || '').replace(/\s+/g, '');
        [...dlgin.querySelectorAll('.bsk')].forEach(el => {
          if (el.dataset.tjekket || el.classList.contains('egen') || el.classList.contains('spaerret')) return; el.dataset.tjekket = '1';
          const t = sq(el.textContent), b = liste.find(x => !x.fra_ejer && sq(x.tekst) && t.indexOf(sq(x.tekst).slice(0, 40)) >= 0);
          const r = b ? tjekInd(b, false) : {trin: [{navn: 'Tjek 1 – form og dato', fund: ['Beskeden kunne ikke tjekkes og er derfor spærret.']}], fund: ['ikke tjekket'], foersteTrin: 'Tjek 1 – form og dato'};
          if (r.fund.length) el.outerHTML = karantaeneHtml(r);
        });
      } catch (x) {}
      return res;
    };
  }

  // ---------- 🐞 Fejlrapport (kun brugerens app) ----------
  function enhed() { const u = navigator.userAgent, app = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; return (/iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) ? 'iPad' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows-PC' : /Macintosh/.test(u) ? 'Mac' : 'Ukendt') + (app ? ' (app)' : ' (browser)') }
  window.sendFejlrapport = async function (hvad, tjek, kode) {
    if (!BRUGER_APP) return;
    const KEY_R = 'madapp-v1-fejlrapporter', nu = Date.now(); let l = []; try { l = JSON.parse(localStorage.getItem(KEY_R) || '[]').filter(x => nu - x < 3600000) } catch (x) {}
    if (l.length >= 5) { alert('Du har sendt 5 fejlrapporter den sidste time. Prøv igen lidt senere.'); return }
    const g = typeof loginGemt === 'function' && loginGemt(); if (!g || !g.kode) { alert('Du skal være logget ind for at sende en fejlrapport.'); return }
    const tekst = ['🐞 FEJLRAPPORT', kode ? 'Fejlkode: ' + kode : '', 'Hvad: ' + String(hvad || 'Ikke beskrevet').slice(0, 300), 'Hvor: Mad 4, version ' + (typeof APP_VERSION !== 'undefined' ? APP_VERSION : '?'), 'Enhed: ' + enhed(), tjek ? 'Tjek der fejlede: ' + tjek : ''].filter(Boolean).join('\n');
    try { const ok = await rpc('besked_send', {k: g.kode, tekst, billeder: []}); if (ok === true) { l.push(nu); localStorage.setItem(KEY_R, JSON.stringify(l)); toast('🐞 Fejlrapporten er sendt til ' + EJERNAVN + ' ✔') } else if (ok === false) {} else alert('Fejlrapporten kunne ikke sendes. Prøv igen senere.') }
    catch (x) { alert('Fejlrapporten kunne ikke sendes. Er du på internettet?') }
  };
  window.meldFejl = function () {
    dlgin.innerHTML = `<h2>🐞 Meld en fejl</h2><p class="muted" style="margin-top:-6px">Skriv kort, hvad der ikke virker. ${e(EJERNAVN)} får beskeden. Skriv ikke mails, telefonnumre, links eller koder – så bliver den stoppet.</p>
     <textarea id="mfhvad" rows="4" style="width:100%" placeholder="Fx: Kalenderen viser ikke mine aftaler"></textarea>
     <div class="row" style="margin-top:10px"><button class="b" style="flex:1" onclick="sendFejlrapport(document.getElementById('mfhvad').value.trim()||'Ikke beskrevet','','');dlg.close()">📤 Send</button><button class="l" onclick="dlg.close()">Annullér</button></div>`;
    if (!dlg.open) dlg.showModal();
  };
  if (BRUGER_APP && typeof visIndstillinger === 'function') {
    const viFoer = visIndstillinger;
    visIndstillinger = function () { viFoer.apply(this, arguments); const h2 = dlgin.querySelector('h2'); if (!h2 || dlgin.querySelector('#meldfejlknap')) return; const k = document.createElement('button'); k.className = 'l'; k.id = 'meldfejlknap'; k.style.cssText = 'width:100%;margin:8px 0;min-height:48px'; k.textContent = '🐞 Meld en fejl'; k.onclick = () => meldFejl(); h2.after(k) };
  }

  // ---------- Opdatering stoppet af tjekket (besked fra service workeren) ----------
  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', ev => {
    const d = ev.data; if (!d || d.type !== 'opdatering-spaerret') return;
    let box = document.getElementById('opdspaerret');
    if (!box) { box = document.createElement('div'); box.id = 'opdspaerret'; box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:90px;z-index:99999;background:#fff7ed;border:2px solid #f59e0b;border-radius:16px;padding:14px;box-shadow:0 8px 24px rgba(0,0,0,.2);font-size:16px;color:#222'; document.body.appendChild(box) }
    box.innerHTML = BRUGER_APP
      ? (typeof fejlLog === 'function' && fejlLog('U-01', 'Opdateringen kunne ikke åbnes'), `<b>⚠️ Der er noget galt med opdateringen (fejlkode U-01). Den kan ikke åbnes. Kontakt ${e(EJERNAVN)}.</b><div class="muted" style="font-size:13px;margin:4px 0 8px">Du bruger stadig den tidligere version, så intet er gået tabt.</div><div class="row"><button class="l" onclick="sendFejlrapport('Opdateringen kunne ikke åbnes','Opdateringstjek – SHA-256','U-01')">🐞 Send fejlkoden til ${e(EJERNAVN)}</button><button class="l" onclick="this.closest('#opdspaerret').remove()">Luk</button></div>`)
      : `<b>🔒 Opdateringen blev stoppet af tjekket</b><div style="font-size:14px;margin:4px 0 8px">${e(d.grund || '')}</div><div class="muted" style="font-size:13px">Den gamle version kører videre. Tjek, at lav-tjeksum.py blev kørt før udgivelsen.</div><button class="l" style="margin-top:8px" onclick="this.closest('#opdspaerret').remove()">Luk</button>`;
  });
})();
