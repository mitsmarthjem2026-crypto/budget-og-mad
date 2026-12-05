// Budget og Mad – ejerens styring + brugstal (version 51)
// Brugstal sendes KUN, hvis brugeren selv har sagt ja (juraStatistikOK). Kun antal minutter og dele – aldrig brugerens egne tal.
var STYR_KEY = 'madapp-v1-styring', BRUG_KEY = 'madapp-v1-brug';
var STYR_DELE = [['opskrifter', '📖 Opskrifter'], ['madplan', '📅 Madplan'], ['indkob', '🛒 Indkøb'], ['lager', '🥫 Lager'], ['budget', '💰 Budget'], ['kalender', '🗓️ Kalender'], ['motion', '🏃 Motion']];
var STYR_NAVN = { forside: '🏠 Forsiden' }; STYR_DELE.forEach(function (d) { STYR_NAVN[d[0]] = d[1] });

function styrLoggetInd() { try { return LOGIN_TIL && loginGemt() && loginGemt().kode } catch (e) { return false } }
function styrStatus() { try { return JSON.parse(localStorage.getItem(STYR_KEY) || 'null') || {} } catch (e) { return {} } }

// ---------- Hvad må brugeren se? ----------
// Den lille app: kun disse dele vises, for alle.
var ANDRE_DELE = ['budget', 'opskrifter', 'madplan', 'indkob', 'lager', 'kalender', 'motion', 'spil']; // Hovedappen: alle dele vises
function styringSkjult(del) {
  return !!(ANDRE_DELE && typeof FOTO !== 'undefined' && FOTO[del] && ANDRE_DELE.indexOf(del) < 0);
}
// Genveje (fx på forsiden) til skjulte dele skjules også
function styringGenveje() {
  var st = document.getElementById('styrskjul');
  if (!st) { st = document.createElement('style'); st.id = 'styrskjul'; document.head.appendChild(st) }
  // Genveje, der hører til en del, personen ikke har fået
  var GENVEJ = { madplan: ['vdag', 'pengeTilMadplan'], indkob: ['opskriftTilIndkob', 'ugeTilIndkob', 'pengeTilIndkob'], opskrifter: ['visHarDialog', 'fraOpskrifter'], budget: ['visPengeDialog'] };
  var css = typeof FOTO === 'undefined' ? '' : Object.keys(FOTO).filter(function (d) { return !styringMaa(d) }).map(function (d) {
    return (GENVEJ[d] || []).map(function (g) { return '[onclick*="' + g + '"]{display:none!important}' }).join('') + '#main .card:has([onclick*="gaaTil(\'' + d + '\')"]),[onclick*="gaaTil(\'' + d + '\')"]{display:none!important}';
  }).join('');
  if (css) css += '@media(min-width:761px){.tiles:has(>.tile:nth-child(4):last-child){grid-template-columns:1fr 1fr}}';
  if (st.textContent !== css) st.textContent = css;
}
// »Se appen som …« er fjernet (5-12-2026) – det findes kun i Kontrolcentret.
var proevSom = null;
function styringMaa(del) {
  if (styringSkjult(del)) return false;
  if (proevSom && erEjer()) return !proevSom.dele || proevSom.dele.indexOf(del) >= 0 || del === 'forside';
  if (!styrLoggetInd() || erEjer()) return true;
  var s = styrStatus();
  if (!s.dele || !STYR_NAVN[del] || del === 'forside') return true;
  return s.dele.indexOf(del) >= 0;
}
function styringIkke(del) { toast((STYR_NAVN[del] || 'Den del') + ' er ikke åben for dig endnu.') }

// ---------- Kort på forsiden: besked + dagens ret ----------
function styringForside() {
  if (!styrLoggetInd()) return '';
  var s = styrStatus(), h = '';
  var set = +(localStorage.getItem(STYR_KEY + '-set') || 0);
  if (s.besked && s.besked_id && s.besked_id !== set) {
    h += '<div style="background:var(--card);border-radius:20px;padding:14px;margin:12px 0;box-shadow:0 6px 20px rgba(0,0,0,.08)"><b style="font-size:17px">📣 Besked fra ' + esc(EJER) + '</b><p style="margin:6px 0 10px;white-space:pre-wrap">' + esc(s.besked) + '</p><button class="l" onclick="localStorage.setItem(STYR_KEY+\'-set\',\'' + (+s.besked_id) + '\');vis()">OK, læst</button></div>';
  }
  if (s.dagens_ret && styringMaa('opskrifter')) {
    h += '<div style="background:var(--acc2);border-radius:20px;padding:14px;margin:12px 0;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:180px"><b>🍽️ Dagens ret</b><div style="font-size:18px;font-weight:800">' + esc(s.dagens_ret) + '</div></div><button class="b" onclick="window._q=' + esc(JSON.stringify(s.dagens_ret)).replace(/"/g, '&quot;') + ';gaaTil(\'opskrifter\')">Se opskriften</button></div>';
  }
  return h;
}

// ---------- Pause ----------
function styringPause(s) {
  var d = document.getElementById('styrpause');
  if (s && s.pause) {
    if (!d) { d = document.createElement('dialog'); d.id = 'styrpause'; d.addEventListener('cancel', function (e) { e.preventDefault() }); document.body.appendChild(d) }
    d.innerHTML = '<div class="in" style="text-align:center"><div style="font-size:54px">🛠️</div><h2>Appen holder en lille pause</h2><p>' + esc(s.pause_tekst || 'Der bliver rettet lidt. Prøv igen om lidt.') + '</p><p class="muted" style="font-size:16px">Dine tal er stadig gemt på din telefon.</p><button class="b" style="width:100%" onclick="styringStart()">Prøv igen</button></div>';
    if (!d.open) d.showModal();
  } else if (d && d.open) d.close();
}

// ---------- Hent status fra serveren ----------
async function styringStart() {
  if (!styrLoggetInd() || navigator.onLine === false) return;
  var s;
  try { s = await rpc('min_status', { k: loginGemt().kode }) } catch (e) { return }
  if (!s || !s.ok) return;
  var foer = localStorage.getItem(STYR_KEY);
  localStorage.setItem(STYR_KEY, JSON.stringify(s));
  if (!window._brugAaben) { window._brugAaben = 1; brugTael(0, true) }
  styringPause(s);
  styringBeskyt();
  if (!styringMaa(side)) { side = 'forside'; localStorage.setItem(KEY + '-side', side) }
  if (foer !== JSON.stringify(s) && (side === 'forside' || !styringMaa(side)) && !dlg.open) vis();
  brugSend();
}

// ---------- Brugstal (kun med samtykke) ----------
function brugData() { try { return JSON.parse(localStorage.getItem(BRUG_KEY) || '{}') } catch (e) { return {} } }
function brugDag() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
var brugSidstSynlig = Date.now();
function brugTael(sek, aabning) {
  if (!styrLoggetInd() || erEjer() || typeof juraStatistikOK !== 'function' || !juraStatistikOK()) { localStorage.removeItem(BRUG_KEY); return }
  var b = brugData(), dag = brugDag(), x = b[dag] || (b[dag] = { a: 0, s: 0, d: {} });
  if (aabning) x.a++;
  if (sek) { x.s += sek; var del = STYR_NAVN[side] ? side : 'forside'; x.d[del] = (x.d[del] || 0) + sek }
  Object.keys(b).sort().slice(0, -14).forEach(function (k) { delete b[k] });
  localStorage.setItem(BRUG_KEY, JSON.stringify(b));
}
async function brugSend() {
  if (!styrLoggetInd() || erEjer() || typeof juraStatistikOK !== 'function' || !juraStatistikOK() || navigator.onLine === false) return;
  var b = brugData(), sendt = JSON.parse(localStorage.getItem(BRUG_KEY + '-sendt') || '{}'), dage = Object.keys(b);
  for (var i = 0; i < dage.length; i++) {
    var dag = dage[i], x = b[dag], sig = JSON.stringify(x);
    if (sendt[dag] === sig) continue;
    var dele = {}; Object.keys(x.d).forEach(function (k) { dele[k] = Math.round(x.d[k] / 60) });
    try { await rpc('brug_meld', { k: loginGemt().kode, dag: dag, aabninger: x.a, minutter: Math.round(x.s / 60), dele: dele }); sendt[dag] = sig } catch (e) { return }
  }
  Object.keys(sendt).forEach(function (k) { if (!b[k]) delete sendt[k] });
  localStorage.setItem(BRUG_KEY + '-sendt', JSON.stringify(sendt));
}
setInterval(function () { if (document.visibilityState === 'visible') brugTael(15, false) }, 15000);
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'hidden') { brugSidstSynlig = Date.now(); brugSend() }
  else { if (Date.now() - brugSidstSynlig > 30 * 60000) { brugTael(0, true); styringStart() } }
});
setInterval(function () { styringStart() }, 5 * 60000);
styringStart();

// Ejerens side (koder, adgang, pause, besked til alle, brugstal) er fjernet 5-12-2026 – det hele ligger i 🎛️ Kontrolcentret.

// ================= Beskyttelse mod kopiering (ikke for ejeren) =================
// Skærmbilleder kan ikke stoppes på iPhone/PC. Men tekst og billeder kan ikke markeres, kopieres eller gemmes med langt tryk,
// og der står et svagt mærke med brugerens kode på skærmen, så et skærmbillede kan spores.
(function () {
  var st = document.createElement('style');
  st.textContent = 'body.beskyt{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}' +
    'body.beskyt input,body.beskyt textarea,body.beskyt [contenteditable]{-webkit-user-select:text;user-select:text}' +
    'body.beskyt img{-webkit-user-drag:none}' +
    '#beskytmaerke{position:fixed;inset:0;pointer-events:none;z-index:-1;opacity:.05}';
  document.head.appendChild(st);
  function stop(e) { var t = e.target; if (document.body.classList.contains('beskyt') && !(t && t.closest && t.closest('input,textarea,[contenteditable]'))) e.preventDefault() }
  ['copy', 'cut', 'contextmenu', 'dragstart'].forEach(function (n) { document.addEventListener(n, stop) });
})();
function styringBeskyt() {
  var paa = !!styrLoggetInd() && !erEjer();
  document.body.classList.toggle('beskyt', paa);
  var m = document.getElementById('beskytmaerke');
  if (paa) {
    if (!m) { m = document.createElement('div'); m.id = 'beskytmaerke'; document.body.appendChild(m) }
    var k = String(loginGemt().kode).replace(/[^A-Z0-9]/gi, '');
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="140"><text x="10" y="80" transform="rotate(-25 110 70)" font-family="Arial" font-size="20" font-weight="700" fill="#000">' + k + '</text></svg>';
    m.style.backgroundImage = 'url("data:image/svg+xml;utf8,' + encodeURIComponent(svg) + '")';
  } else if (m) m.remove();
}
styringBeskyt();
setInterval(styringBeskyt, 10000);
styringGenveje();
setInterval(styringGenveje, 3000);
// Forsiden er tegnet, før denne fil er læst: tegn den igen med de dele, koden må se
if (!styringMaa(side)) { side = 'forside'; localStorage.setItem(KEY + '-side', side) }
vis();
