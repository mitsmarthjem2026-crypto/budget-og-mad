// Budget og Mad · Kodelås (version 29)
// Man kan selv vælge under ⚙️ Indstillinger at sætte en kode på hele appen eller kun på Budget.
// Koden gemmes kun på denne telefon (som en krypteret »fingeraftryk«-værdi, aldrig som selve koden).
// Glemt kode: 1) få en kode på mail og lav en ny, eller 2) bed ejeren om at lukke dig ind / give dig en ny kode.
(function () {
  var LK = KEY + '-laas';
  var GENLAAS_MIN = 5;           // låses igen, når appen har været lukket/i baggrunden i 5 minutter
  var aaben = false, skjultTid = 0;

  function hent() { try { var x = JSON.parse(localStorage.getItem(LK) || 'null'); return x && x.hash ? x : null } catch (e) { return null } }
  function gem(x) { if (x) localStorage.setItem(LK, JSON.stringify(x)); else localStorage.removeItem(LK) }
  function el(id) { return document.getElementById(id) }
  function rens(k) { return String(k || '').replace(/\D/g, '') }
  function maskMail(m) { m = String(m || ''); var i = m.indexOf('@'); if (i < 1) return m; return m.slice(0, Math.min(2, i)) + '•••' + m.slice(i) }
  function gyldigMail(m) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(m || '').trim()) }

  async function hash(kode, salt) {
    var t = salt + ':' + kode + ':budget-og-mad';
    try {
      var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2) }).join('');
    } catch (e) { // reserve, hvis browseren ikke kan SHA-256 (fx åbnet som fil)
      var h = 5381; for (var i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return 'x' + (h >>> 0).toString(16);
    }
  }
  function nySalt() { var a = new Uint8Array(12); try { crypto.getRandomValues(a) } catch (e) { for (var i = 0; i < 12; i++) a[i] = Math.random() * 256 } return Array.prototype.map.call(a, function (x) { return ('0' + x.toString(16)).slice(-2) }).join('') }
  async function saetKode(kode, hvor, mail) {
    var salt = nySalt();
    var g = hent() || {};
    gem({ hvor: hvor || g.hvor || 'app', salt: salt, hash: await hash(kode, salt), mail: mail != null ? mail : (g.mail || '') });
  }
  async function kodeOK(kode) { var g = hent(); return !g || (await hash(kode, g.salt)) === g.hash }

  // ---------- Ejeren har lukket op / givet ny kode? ----------
  async function tjekEjer() {
    var g = hent(), l = typeof loginGemt === 'function' && loginGemt();
    if (!g || !l || !l.kode || typeof rpc !== 'function' || navigator.onLine === false) return null;
    var r; try { r = await rpc('laas_hent', { k: l.kode }) } catch (e) { return 'fejl' }
    if (!r || !r.hvad) return null;
    if (r.hvad === 'aaben') { gem(null); return 'aaben' }
    if (r.hvad === 'ny' && r.ny) { await saetKode(rens(r.ny)); return 'ny' }
    return null;
  }

  // ---------- Selve låse-skærmen (bruges både til hele appen og til Budget) ----------
  // boks = elementet, der skal vises i. hvor = 'app' eller 'budget'. naarAaben = kaldes, når koden er rigtig.
  function tegnLaas(boks, hvor, naarAaben) {
    var g = hent(); if (!g) { naarAaben(); return }
    boks.innerHTML = '<div style="text-align:center;max-width:380px;margin:0 auto">' +
      '<div style="font-size:54px;line-height:1;margin-top:6px">🔒</div>' +
      '<h2 style="margin:8px 0 4px">' + (hvor === 'budget' ? 'Budget er låst' : 'Budget og Mad er låst') + '</h2>' +
      '<p class="muted" style="margin:0 0 12px">Skriv din kode.</p>' +
      '<input id="lkode" type="password" inputmode="numeric" autocomplete="off" maxlength="8" placeholder="••••" style="font-size:28px;text-align:center;letter-spacing:8px;width:100%">' +
      '<button class="b" id="lknap" style="width:100%;font-size:19px;padding:14px;margin-top:12px">Lås op</button>' +
      '<p id="lbesked" role="alert" style="min-height:22px;margin:10px 0 0;font-weight:700;color:#c0392b"></p>' +
      '<button class="l" id="lglemt" style="width:100%;margin-top:4px">🤔 Glemt kode?</button></div>';
    var inp = boks.querySelector('#lkode'), b = boks.querySelector('#lbesked'), forkert = 0;
    async function proev() {
      var k = rens(inp.value); if (!k) { b.textContent = 'Skriv din kode først'; return }
      if (await kodeOK(k)) { naarAaben(); return }
      forkert++; inp.value = ''; b.textContent = forkert >= 3 ? 'Forkert kode. Tryk »Glemt kode?«, hvis du ikke kan huske den.' : 'Forkert kode. Prøv igen.';
      inp.focus();
    }
    boks.querySelector('#lknap').onclick = proev;
    inp.onkeydown = function (e) { if (e.key === 'Enter') proev() };
    boks.querySelector('#lglemt').onclick = function () { tegnGlemt(boks, hvor, naarAaben) };
    setTimeout(function () { try { inp.focus() } catch (e) {} }, 60);
    // Har ejeren lukket op i mellemtiden? Så åbner appen af sig selv.
    tjekEjer().then(function (r) { if (r === 'aaben') { toast('🔓 ' + EJER + ' har fjernet din kode'); naarAaben() } else if (r === 'ny') { b.style.color = 'inherit'; b.textContent = EJER + ' har givet dig en ny kode. Skriv den.' } });
  }

  function tegnGlemt(boks, hvor, naarAaben) {
    var g = hent(); if (!g) { naarAaben(); return }
    var harMail = gyldigMail(g.mail);
    boks.innerHTML = '<div style="max-width:420px;margin:0 auto">' +
      '<h2 style="margin:6px 0 8px;text-align:center">🤔 Glemt kode?</h2>' +
      '<div style="background:var(--felt,#f3f3f3);border-radius:14px;padding:12px;margin-bottom:10px"><b>📧 1. Få en kode på mail</b>' +
      (harMail ? '<p class="muted" style="margin:6px 0">Vi sender en kode til <b>' + esc(maskMail(g.mail)) + '</b>. Så kan du lave en ny kode.</p><button class="b" id="gmail" style="width:100%">Send kode til min mail</button>'
               : '<p class="muted" style="margin:6px 0">Du har ikke skrevet en mail ind, da du lavede koden. Brug punkt 2.</p>') +
      '</div>' +
      '<div style="background:var(--felt,#f3f3f3);border-radius:14px;padding:12px"><b>🙋 2. Spørg ' + esc(EJER) + '</b>' +
      '<p class="muted" style="margin:6px 0">Bed ' + esc(EJER) + ' om at lukke dig ind. ' + esc(EJER) + ' kan fjerne koden eller give dig en ny. Tryk så på knappen her.</p>' +
      '<button class="l" id="gejer" style="width:100%">🔄 Har ' + esc(EJER) + ' lukket mig ind?</button></div>' +
      '<p id="gbesked" role="alert" style="min-height:22px;margin:10px 0 0;font-weight:700"></p>' +
      '<button class="l" id="gtilbage" style="width:100%">← Tilbage</button></div>';
    var b = boks.querySelector('#gbesked');
    boks.querySelector('#gtilbage').onclick = function () { tegnLaas(boks, hvor, naarAaben) };
    boks.querySelector('#gejer').onclick = async function () {
      b.style.color = 'inherit'; b.textContent = 'Tjekker…';
      var r = await tjekEjer();
      if (r === 'aaben') { toast('🔓 ' + EJER + ' har fjernet din kode'); naarAaben(); return }
      if (r === 'ny') { tegnLaas(boks, hvor, naarAaben); var x = boks.querySelector('#lbesked'); if (x) { x.style.color = 'inherit'; x.textContent = EJER + ' har givet dig en ny kode. Skriv den.' } return }
      b.style.color = '#c0392b';
      b.textContent = navigator.onLine === false ? 'Du har ikke internet. Prøv igen, når du har net.' : r === 'fejl' ? 'Kan ikke tjekke lige nu. Prøv igen om lidt.' : EJER + ' har ikke lukket dig ind endnu. Prøv igen om lidt.';
    };
    var gm = boks.querySelector('#gmail');
    if (gm) gm.onclick = async function () {
      gm.disabled = true; gm.textContent = 'Sender…'; b.style.color = 'inherit'; b.textContent = '';
      try { await sendMailKode(g.mail); tegnMailKode(boks, hvor, naarAaben, g.mail) }
      catch (e) { gm.disabled = false; gm.textContent = 'Send kode til min mail'; b.style.color = '#c0392b'; b.textContent = mailFejl(e) }
    };
  }

  function tegnMailKode(boks, hvor, naarAaben, mail) {
    boks.innerHTML = '<div style="text-align:center;max-width:380px;margin:0 auto">' +
      '<div style="font-size:46px;line-height:1;margin-top:6px">📬</div>' +
      '<h2 style="margin:8px 0 4px">Tjek din mail</h2>' +
      '<p class="muted" style="margin:0 0 12px">Vi har sendt en kode til <b>' + esc(maskMail(mail)) + '</b>. Kig også i spam/uønsket post. Skriv koden fra mailen her:</p>' +
      '<input id="mkode" inputmode="numeric" autocomplete="one-time-code" maxlength="10" placeholder="123456" style="font-size:26px;text-align:center;letter-spacing:6px;width:100%">' +
      '<button class="b" id="mknap" style="width:100%;font-size:18px;padding:12px;margin-top:12px">Videre</button>' +
      '<p id="mbesked" role="alert" style="min-height:22px;margin:10px 0 0;font-weight:700;color:#c0392b"></p>' +
      '<button class="l" id="mtilbage" style="width:100%">← Tilbage</button></div>';
    var inp = boks.querySelector('#mkode'), b = boks.querySelector('#mbesked'), knap = boks.querySelector('#mknap');
    boks.querySelector('#mtilbage').onclick = function () { tegnGlemt(boks, hvor, naarAaben) };
    async function videre() {
      var t = rens(inp.value); if (t.length < 6) { b.textContent = 'Skriv hele koden fra mailen'; return }
      knap.disabled = true; knap.textContent = 'Tjekker…'; b.textContent = '';
      try {
        if (await tjekMailKode(mail, t)) { tegnNyKode(boks, function () { toast('Din nye kode er gemt 🔒'); naarAaben() }); return }
        b.textContent = 'Koden passer ikke, eller den er for gammel. Prøv igen eller send en ny.';
      } catch (e) { b.textContent = mailFejl(e) }
      knap.disabled = false; knap.textContent = 'Videre';
    }
    knap.onclick = videre; inp.onkeydown = function (e) { if (e.key === 'Enter') videre() };
    setTimeout(function () { try { inp.focus() } catch (e) {} }, 60);
  }

  // Lav en ny kode (efter mail) – samme form som i Indstillinger
  function tegnNyKode(boks, naarGemt) {
    boks.innerHTML = '<div style="max-width:380px;margin:0 auto"><h2 style="margin:6px 0 8px;text-align:center">🔑 Lav en ny kode</h2>' + kodeFelter() +
      '<p id="nbesked" role="alert" style="min-height:22px;margin:10px 0 0;font-weight:700;color:#c0392b"></p>' +
      '<button class="b" id="ngem" style="width:100%;font-size:18px;padding:12px">Gem ny kode</button></div>';
    boks.querySelector('#ngem').onclick = async function () {
      var k = laesKodeFelter(boks.querySelector('#nbesked')); if (!k) return;
      await saetKode(k); naarGemt();
    };
  }
  function kodeFelter() {
    return '<label>Ny kode (4-8 tal)</label><input id="kny1" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8" style="width:100%;font-size:22px;letter-spacing:6px;text-align:center">' +
      '<label>Skriv koden igen</label><input id="kny2" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8" style="width:100%;font-size:22px;letter-spacing:6px;text-align:center">';
  }
  function laesKodeFelter(b) {
    var a = el('kny1').value, c = el('kny2').value;
    if (!/^\d{4,8}$/.test(a)) { b.textContent = 'Koden skal være 4 til 8 tal'; return null }
    if (a !== c) { b.textContent = 'De to koder er ikke ens'; return null }
    return a;
  }

  // ---------- Mail via Supabase (samme server, som appens login bruger) ----------
  function authUrl(sti) { return LOGIN.url.replace(/\/+$/, '') + '/auth/v1/' + sti }
  function authHeaders() { var h = { 'Content-Type': 'application/json', apikey: LOGIN.noegle }; if (LOGIN.noegle.indexOf('eyJ') === 0) h.Authorization = 'Bearer ' + LOGIN.noegle; return h }
  async function authFejl(r) { var m = ''; try { var j = await r.json(); m = j.msg || j.message || j.error_description || j.error || '' } catch (e) {} return new Error(m || ('server ' + r.status)) }
  async function sendMailKode(mail) {
    if (!LOGIN_TIL) throw new Error('ingen server');
    var r = await fetch(authUrl('otp'), { method: 'POST', headers: authHeaders(), cache: 'no-store', body: JSON.stringify({ email: String(mail).trim(), create_user: true }) });
    if (!r.ok) throw await authFejl(r);
  }
  async function tjekMailKode(mail, token) {
    var typer = ['email', 'signup', 'magiclink'], sidst = null;
    for (var i = 0; i < typer.length; i++) {
      var r = await fetch(authUrl('verify'), { method: 'POST', headers: authHeaders(), cache: 'no-store', body: JSON.stringify({ type: typer[i], email: String(mail).trim(), token: token }) });
      if (r.ok) return true;
      sidst = await authFejl(r);
      if (r.status >= 500 || r.status === 429) throw sidst;
    }
    return false;
  }
  function mailFejl(e) {
    var m = String(e && e.message || '').toLowerCase();
    if (navigator.onLine === false) return 'Du har ikke internet. Prøv igen, når du har net.';
    if (/seconds|rate|too many|for security/.test(m)) return 'Vent et minut, og prøv igen.';
    if (/not authorized|smtp|sending|email address.*invalid|error sending/.test(m)) return 'Mailen kunne ikke sendes lige nu. Spørg ' + EJER + ' i stedet (punkt 2).';
    return 'Det virkede ikke lige nu. Prøv igen om lidt, eller spørg ' + EJER + '.';
  }

  // ---------- Kode på hele appen ----------
  function visAppLaas() {
    var g = hent(); if (!g || g.hvor !== 'app' || aaben) return;
    LAAST = true;
    var d = el('laasd');
    if (!d) { d = document.createElement('dialog'); d.id = 'laasd'; d.addEventListener('cancel', function (e) { e.preventDefault() }); document.body.appendChild(d) }
    d.innerHTML = '<div class="in" id="laasin"></div>';
    tegnLaas(d.querySelector('#laasin'), 'app', function () {
      aaben = true; d.close();
      var login = el('logind');
      if (!(login && login.open)) { LAAST = false; if (dlgVenter) { dlgVenter = false; _visDlg() } }
      if (side === 'forside' || side === 'budget') vis();
    });
    if (!d.open) d.showModal();
  }

  // ---------- Kode kun på Budget ----------
  var gammelBudget = SIDER.budget;
  SIDER.budget = function () {
    var g = hent();
    if (!g || aaben) return gammelBudget.apply(this, arguments);
    setTimeout(function () { var bx = el('budlaas'); if (bx) tegnLaas(bx, g.hvor === 'app' ? 'app' : 'budget', function () { aaben = true; vis() }) }, 0);
    return '<div class="card" id="budlaas" style="padding:22px 16px"></div>';
  };
  for (var k in gammelBudget) if (Object.prototype.hasOwnProperty.call(gammelBudget, k)) SIDER.budget[k] = gammelBudget[k];
  var gammelKnap = window.raKnapTekst;
  window.raKnapTekst = function () { if (hent() && !aaben) return '🔒 Låst med kode'; return typeof gammelKnap === 'function' ? gammelKnap() : null };

  // Lås igen, når appen har ligget i baggrunden et stykke tid
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { skjultTid = Date.now(); return }
    if (!hent() || !aaben || !skjultTid || Date.now() - skjultTid < GENLAAS_MIN * 60000) return;
    aaben = false;
    if (hent().hvor === 'app') visAppLaas(); else if (side === 'budget' || side === 'forside') vis();
  });

  // ---------- ⚙️ Indstillinger ----------
  window.laasIndstil = function () {
    var g = hent(), hvor = g ? g.hvor : 'ingen';
    var valg = [['ingen', 'Ingen kode'], ['app', 'Kode på hele appen'], ['budget', 'Kode kun på Budget']];
    return '<h3>🔒 Kode på appen</h3><div class="chips">' + valg.map(function (v) {
      return '<button class="chip ' + (hvor === v[0] ? 'on' : '') + '" onclick="laasVaelg(\'' + v[0] + '\')">' + v[1] + '</button>';
    }).join('') + '</div>' +
      '<p class="muted" style="margin:6px 0 0;font-size:16px">' + (g ? (g.hvor === 'app' ? 'Appen beder om din kode, når den åbner.' : 'Budget beder om din kode, når du åbner det.') +
        (gyldigMail(g.mail) ? ' Glemt kode sendes til ' + esc(maskMail(g.mail)) + '.' : ' ⚠️ Du har ingen mail til »Glemt kode«.') : 'Vælg, om appen eller kun Budget skal have en kode. Koden gemmes kun på denne telefon.') + '</p>' +
      (g ? '<div class="row" style="margin-top:8px"><button class="l" onclick="laasSkift()">🔑 Skift kode eller mail</button></div>' : '');
  };
  // Alle ændringer kræver den nuværende kode (eller »Glemt kode?«)
  function kraevKode(saa) {
    if (!hent()) { saa(); return }
    dlgin.innerHTML = '<div id="kkboks"></div>';
    if (!dlg.open) dlg.showModal();
    tegnLaas(el('kkboks'), 'indstil', function () { saa() });
    var h = el('kkboks').querySelector('h2'); if (h) h.textContent = 'Skriv din nuværende kode';
    var t = document.createElement('button'); t.className = 'l'; t.style.cssText = 'width:100%;margin-top:8px'; t.textContent = 'Annullér'; t.onclick = function () { visIndstillinger() };
    el('kkboks').firstChild.appendChild(t);
  }
  window.laasVaelg = function (hvor) {
    var g = hent();
    if (hvor === 'ingen') { if (!g) return; kraevKode(function () { gem(null); aaben = false; toast('Koden er fjernet'); visIndstillinger(); if (side === 'forside') vis() }); return }
    if (g && g.hvor === hvor) return;
    if (g) { kraevKode(function () { g = hent() || g; g.hvor = hvor; gem(g); aaben = true; toast(hvor === 'app' ? 'Nu har hele appen kode 🔒' : 'Nu har kun Budget kode 🔒'); visIndstillinger() }); return }
    visKodeForm(hvor, '');
  };
  window.laasSkift = function () { var g = hent(); if (!g) return; kraevKode(function () { visKodeForm(g.hvor, g.mail || '') }) };
  function visKodeForm(hvor, mail) {
    dlgin.innerHTML = '<h2>🔒 ' + (hvor === 'app' ? 'Kode på hele appen' : 'Kode kun på Budget') + '</h2>' + kodeFelter() +
      '<label>Din mail – til »Glemt kode?«</label><input id="kmail" type="email" autocomplete="email" value="' + esc(mail || '') + '" placeholder="navn@mail.dk" style="width:100%">' +
      '<p class="muted" style="font-size:15px;margin:4px 0 0">Mailen gemmes kun på denne telefon. Den bruges kun, hvis du glemmer koden. ' + esc(EJER) + ' kan også altid lukke dig ind.</p>' +
      '<p id="kbesked" role="alert" style="min-height:22px;margin:8px 0 0;font-weight:700;color:#c0392b"></p>' +
      '<div class="row"><button class="b" style="flex:1" id="kgem">Gem kode</button><button class="l" onclick="visIndstillinger()">Annullér</button></div>';
    if (!dlg.open) dlg.showModal();
    el('kgem').onclick = async function () {
      var b = el('kbesked'), k = laesKodeFelter(b); if (!k) return;
      var m = el('kmail').value.trim();
      if (m && !gyldigMail(m)) { b.textContent = 'Mailen ser forkert ud'; return }
      if (!m && !confirm('Uden mail kan du kun få hjælp af ' + EJER + ', hvis du glemmer koden. Vil du fortsætte?')) return;
      await saetKode(k, hvor, m); aaben = true;
      toast('Koden er gemt 🔒'); visIndstillinger(); if (side === 'forside') vis();
    };
    setTimeout(function () { try { el('kny1').focus() } catch (e) {} }, 60);
  }

  // ---------- Ejeren: luk en bruger ind igen ----------
  window.laasEjerHTML = function (kode) {
    return '<div style="background:var(--felt);border-radius:14px;padding:12px;margin-top:14px"><b>🔓 Har personen glemt sin kode til appen?</b>' +
      '<p class="muted" style="font-size:15px;margin:4px 0 8px">Virker næste gang personen åbner appen med internet, eller trykker »Glemt kode?« → »Har ' + esc(EJER) + ' lukket mig ind?«.</p>' +
      '<button class="b" style="width:100%" onclick="laasEjer(\'' + esc(kode) + '\',\'aaben\')">🔓 Luk op – fjern personens kode</button>' +
      '<div class="row" style="margin-top:8px;flex-wrap:nowrap"><input id="laasny" inputmode="numeric" maxlength="8" placeholder="Ny kode, 4-8 tal" style="flex:1"><button class="l" onclick="laasEjer(\'' + esc(kode) + '\',\'ny\')">Giv ny kode</button></div></div>';
  };
  window.laasEjer = async function (kode, hvad) {
    var ny = null;
    if (hvad === 'ny') { ny = rens((el('laasny') || {}).value); if (!/^\d{4,8}$/.test(ny)) { alert('Den nye kode skal være 4 til 8 tal'); return } }
    try {
      await rpc('ejer_laas', { k: ejerKode(), hvilken: kode, hvad: hvad, ny_kode: ny });
      toast(hvad === 'ny' ? 'Ny kode sendt ✔ Sig koden ' + ny + ' til personen' : 'Personen bliver lukket ind ✔');
    } catch (e) {
      alert(/function|schema|not find|404/i.test(String(e && e.message)) ? 'Det virker først, når den nye del er lagt ind i Supabase (se vejledningen).' : 'Det virkede ikke. Tjek at du har internet, og prøv igen.');
    }
  };
  if (typeof styringAdgang === 'function') {
    var gammelAdgang = styringAdgang;
    styringAdgang = function (kode) {
      gammelAdgang(kode);
      var r = dlgin.lastElementChild;
      if (r && dlgin.querySelector('#styrtil')) r.insertAdjacentHTML('beforebegin', laasEjerHTML(kode));
    };
  }

  // Start: lås appen, hvis man har valgt kode på hele appen
  visAppLaas();
  if (side === 'budget' || side === 'forside') vis();
})();
