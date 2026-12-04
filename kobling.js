// Budget og Mad – delene snakker sammen (den lille app)
// Madplan og Indkøb viser, hvad der er tilbage til mad i Budget. Kun tal, der allerede er i appen.
function koblingTilbage() {
  if (typeof styringMaa === 'function' && !styringMaa('budget')) return '';
  var i = madPeriodeInfo();
  if (!i || !i.aktiv) return '<button class="l" style="width:100%" onclick="gaaTil(\'budget\')">💰 Skriv dit madbudget i Budget</button>';
  var t = i.total - i.brugtFoer - i.brugtIdag;
  return '<div class="row"><span style="flex:1">💰 Tilbage til mad: <b style="color:' + (t < 0 ? 'var(--warn)' : 'inherit') + '">' + kr(t) + '</b></span><button class="l" onclick="gaaTil(\'budget\')">Se budget</button></div>';
}
function koblingKort(h) { return h ? '<div class="card" style="margin-top:14px">' + h + '</div>' : '' }
function koblingMadplan() {
  var sum = 0, n = 0, med = 0;
  for (var i = 0; i < 7; i++) {
    var d = new Date(ugeStart); d.setDate(d.getDate() + i);
    var v = D.madplan[iso(d)], o = v && v.opskrift && D.opskrifter.find(function (x) { return x.id === v.opskrift });
    if (!o) continue;
    n++; var p = caPris(o, 2); if (p) { sum += p; med++ }
  }
  return koblingKort((med ? '<p style="margin:0 0 8px">🍽️ Ugens mad: <b>' + kr(sum) + '</b> for 2 personer <span class="muted">(' + med + ' af ' + n + (n === 1 ? ' ret' : ' retter') + ' har en pris)</span></p>' : '') + koblingTilbage());
}
// ---------- Enkelt budget til mobilen (version 3) ----------
function enkeltBudget() {
  var md = budgetMd, navn = new Date(md + '-01').toLocaleDateString('da-DK', { month: 'long', year: 'numeric' });
  var iMd = function (x) { return x.dato.slice(0, 7) === md }, sum = function (l) { return l.reduce(function (s, x) { return s + x.belob }, 0) };
  var ind = D.budget.ind.filter(iMd), faste = D.budget.faste, kob = D.budget.udgifter.filter(iMd).sort(function (a, b) { return b.dato.localeCompare(a.dato) });
  var si = sum(ind), sf = sum(faste), sk = sum(kob), rest = si - sf - sk, mb = D.budget.maaned || 0;
  var dag = function (x) { return new Date(x.dato).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) };
  var li = function (x, type, slet, under) { return `<li><span class="n">${esc(x.tekst)}${under ? `<br><small class="muted">${under(x)}</small>` : ''}</span><b>${kr(x.belob)}</b><button class="x" title="Ret" onclick="retPost('${type}','${x.id}')">✏️</button><button class="x" title="Slet" onclick="${slet}('${x.id}')">🗑️</button></li>` };
  var boks = function (titel, tal, felter, knap, liste, under) { return `<div class="card eb"><div class="ebt"><b>${titel}</b><b>${tal}</b></div>${under || ''}<div class="ebf">${felter}</div><button class="b" onclick="${knap}">+ Tilføj</button>${liste ? `<ul class="list">${liste}</ul>` : ''}</div>` };
  var belob = function (id) { return `<input type="text" inputmode="decimal" id="${id}" aria-label="Beløb" placeholder="kr">` };
  return `<div class="ebw"><div class="row" style="flex-wrap:nowrap;margin-bottom:10px"><button class="l" aria-label="Forrige måned" onclick="skiftMd(-1)">‹</button><h2 style="flex:1;text-align:center;margin:0;font-size:20px">${navn}</h2><button class="l" aria-label="Næste måned" onclick="skiftMd(1)">›</button></div>
  <div class="card ebrest"><div>Tilbage</div><div class="ebstor" style="color:${rest < 0 ? 'var(--warn)' : 'inherit'}">${kr(rest)}</div><div class="muted">${kr(si)} ind − ${kr(sf)} faste − ${kr(sk)} mad og køb</div></div>
  ${boks('💵 Penge ind', kr(si), '<input id="itekst" aria-label="Tekst" placeholder="Fx løn">' + belob('ibelob'), 'tilfojInd()', ind.map(function (x) { return li(x, 'ind', 'sletInd') }).join(''))}
  ${boks('🏠 Faste udgifter', kr(sf), '<input id="ftekst" aria-label="Tekst" placeholder="Fx husleje">' + belob('fbelob') + '<input type="hidden" id="fdag" value="">', 'tilfojFast()', faste.map(function (x) { return li(x, 'fast', 'sletFast') }).join(''), '<p class="muted ebp">Går fra hver måned.</p>')}
  <div class="card eb"><div class="ebt"><b>🍽️ Budget til mad</b><b>${mb ? kr(mb) : ''}</b></div><p class="muted ebp">${mb ? `Brugt ${kr(sk)} · Tilbage <b style="color:${mb - sk < 0 ? 'var(--warn)' : 'inherit'}">${kr(mb - sk)}</b>` : 'Hvor meget må du bruge på mad om måneden?'}</p>
  ${mb ? `<div class="bar"><i class="${sk > mb ? 'over' : ''}" style="width:${Math.min(100, sk / mb * 100)}%"></i></div>` : ''}<div class="ebf"><input type="text" inputmode="decimal" id="mbudget" aria-label="Budget til mad" value="${mb ? String(mb).replace('.', ',') : ''}" placeholder="kr pr. måned"><button class="l" onclick="setBudget()">Gem</button></div></div>
  ${boks('🛒 Mad og køb', kr(sk), `<input type="hidden" id="udato" value="${datoIMd()}"><input id="utekst" aria-label="Tekst" placeholder="Fx Netto">` + belob('ubelob'), 'tilfojUdgift()', kob.map(function (x) { return li(x, 'kob', 'sletUdgift', dag) }).join(''), '<p class="muted ebp">Det, du har købt fra Indkøb, kommer selv herind.</p>')}</div>`;
}
// ---------- Kun på mobil (version 3) – gælder ikke ejeren ----------
function kunMobil() {
  var pc = /^(Windows-PC|Mac|Linux-PC)/.test(enhedSlags()) && !!styrLoggetInd() && !erEjer() && styrStatus().ejer === false;
  var d = document.getElementById('kunmobil');
  if (pc && !d) { d = document.createElement('dialog'); d.id = 'kunmobil'; d.addEventListener('cancel', function (e) { e.preventDefault() }); d.innerHTML = '<div class="in" style="text-align:center"><div style="font-size:54px">📱</div><h2>Åbn appen på din mobil</h2><p>Budget og Mad virker kun på mobilen. Åbn det samme link på din telefon.</p></div>'; document.body.appendChild(d) }
  if (pc && !d.open) d.showModal();
  if (!pc && d) d.remove();
}
(function () {
  var st = document.createElement('style');
  st.textContent = '.ebw{max-width:640px;margin:0 auto}.ebrest{text-align:center}.ebstor{font-size:46px;font-weight:900;line-height:1.15}.ebt{display:flex;justify-content:space-between;gap:10px;font-size:19px}.ebp{margin:4px 0 0}.ebf{display:flex;gap:8px;margin:10px 0 8px}.ebf input{flex:2;min-width:0;min-height:48px;font-size:17px}.ebf input[inputmode]{flex:1}.ebf .l{min-height:48px}.eb>.b{width:100%;min-height:48px;font-size:17px}.eb .list{margin-top:8px}';
  document.head.appendChild(st);
  kunMobil(); setInterval(kunMobil, 2000);
})();
// ---------- Enkelt Indkøb til mobilen (version 6) ----------
function ikNavn(x) { var m = x.maengde != null ? String(x.maengde).replace('.', ',') + (x.enhed ? ' ' + x.enhed : '') : ''; var n = x.navn.charAt(0).toUpperCase() + x.navn.slice(1); return '<span class="ikn">' + esc(n) + '</span>' + (m ? '<span class="ikm">' + esc(m) + '</span>' : '') }
function enkeltIndkob() {
  var mangler = D.indkob.filter(function (x) { return !x.kobt }), kobte = D.indkob.filter(function (x) { return x.kobt });
  var li = function (x) { return `<li class="ikr ${x.kobt ? 'ikk' : ''}"><button class="ikt" role="checkbox" aria-checked="${!!x.kobt}" aria-label="${esc(x.navn)}" onclick="ikFlueben('${x.id}')"><span class="ikb">${x.kobt ? '✓' : ''}</span><span class="ikcol"><span class="ikrow">${ikNavn(x)}</span>${ikRetTekst(x)}</span></button>${(function () { var p = ikPris(x); return `<button class="ikpr ${p ? (p.egen ? 'egen' : '') : 'ingen'}" aria-label="Pris på ${esc(x.navn)}" onclick="ikSaetPris('${x.id}')">${p ? String(p.kr).replace('.', ',') + ' kr' : 'Sæt pris'}</button>` })()}<button class="iks" aria-label="Slet ${esc(x.navn)}" onclick="sletVare('${x.id}')">🗑️</button></li>` };
  var i_alt = D.indkob.length, pct = i_alt ? kobte.length / i_alt * 100 : 0;
  return `<div class="ebw">${hero('indkob', i_alt ? (mangler.length ? mangler.length + (mangler.length === 1 ? ' vare mangler' : ' varer mangler') : 'Alt er købt 🎉') : 'Indkøbsliste', i_alt ? kobte.length + ' af ' + i_alt + ' er købt' : 'Skriv det første, du mangler', (i_alt ? `<div class="h4b"><i style="width:${pct}%"></i></div>` : '') + `<form class="ikf" onsubmit="ikTilfoj();return false"><input id="iknavn" aria-label="Vare" autocomplete="off" enterkeyhint="next" placeholder="Hvilken vare? Fx mælk" oninput="ikForslag()"><button class="b" type="submit">Tilføj</button></form>${window._ikMere ? '' : '<button type="button" class="ikmere" onclick="window._ikMere=true;vis();setTimeout(function(){var e=document.getElementById(\'ikmaengde\');if(e)e.focus()},50)">+ Skriv hvor meget og til hvilken ret</button>'}<div class="ikf2" ${window._ikMere ? '' : 'hidden'}><input id="ikmaengde" aria-label="Hvor meget" autocomplete="off" placeholder="Hvor meget? Fx 2 eller 500 g"><input id="ikretf" aria-label="Til hvilken ret" list="ikretl" autocomplete="off" placeholder="Til hvilken ret? (kan udelades)"><datalist id="ikretl">${D.opskrifter.slice(0, 400).map(function (o) { return '<option value="' + esc(o.navn) + '">' }).join('')}</datalist></div>`)}<div id="ikfors"></div>
  ${hurtigKort(mangler)}
  ${styringMaaIk('madplan') ? '<button class="l ikmp" onclick="ikFraMadplan()">📅 Hent varer fra madplanen</button>' : ''}
  <div class="card"><div class="ebt"><b>🛒 Mangler</b><b>${mangler.length}</b></div><div class="ikknap"><button class="l" onclick="fortrydSidste()" ${HIST.length ? '' : 'disabled'}>↩️ Fortryd</button><button class="l" onclick="ikGemListe()" ${mangler.length ? '' : 'disabled'}>💾 Gem listen</button></div>${mangler.length ? `<ul class="ikl">${mangler.map(li).join('')}</ul>${(function () { var t = ikSum(mangler); return `<div class="iksum"><span>Pris i alt</span><b>${t.s} kr</b></div><p class="muted ebp" style="margin-top:4px">Priserne er butikkernes almindelige priser. Tryk på en pris for at skrive den rigtige${t.u ? ' · ' + t.u + (t.u === 1 ? ' vare' : ' varer') + ' uden pris' : ''}.</p>` })()}` : '<p class="muted" style="margin:10px 0 4px">Listen er tom. Skriv en vare ovenfor.</p>'}</div>
  ${kobte.length ? `<div class="card"><div class="ebt"><b>✅ Købt</b><b>${kobte.length}</b></div><ul class="ikl">${kobte.map(li).join('')}</ul>
  ${styringMaaIk('budget') ? '<div class="ebf" style="margin-top:14px"><input type="text" inputmode="decimal" id="ikpris" aria-label="Hvad kostede det i alt?" placeholder="Hvad kostede det i alt? (kr)" style="flex:1"></div>' : ''}<button class="b ikfa" onclick="ikFaerdig()">Færdig med at handle</button>${styringMaaIk('budget') ? '<p class="muted ebp">Beløbet kommer i Budget. Du kan lade det være tomt.</p>' : ''}</div>` : ''}
  ${D.indkob.length ? '<div class="ik2"><button class="l" onclick="ikGemListe()">💾 Gem listen</button><button class="l" onclick="ikSletAlt()">🗑️ Slet hele listen</button></div>' : ''}
  ${ikGemte()}
  ${koblingKort(koblingTilbage())}</div>`;
}
function styringMaaIk(d) { return typeof styringMaa !== 'function' || styringMaa(d) }
function ikFlueben(vid) { var x = D.indkob.find(function (y) { return y.id === vid }); if (!x) return; x.kobt = !x.kobt; save(); vis() }
function ikTilfoj() {
  var e = document.getElementById('iknavn'), t = e.value.trim(); if (!t) { e.focus(); return }
  var me = document.getElementById('ikmaengde'), re = document.getElementById('ikretf'), mt = me ? me.value.trim() : '', ret = re ? re.value.trim() : '';
  var p = parseIng(mt ? mt + ' ' + t : t), f = D.indkob.find(function (x) { return !x.kobt && sammeNavn(x.navn, p.navn) && (x.enhed || '') === (p.enhed || '') });
  if (f) { if (p.maengde != null) f.maengde = (f.maengde != null ? f.maengde : 0) + p.maengde; else if (f.maengde == null && !ret) toast(f.navn + ' står allerede på listen'); if (ret) ikRetTil(f, ret, p.maengde, p.enhed) }
  else { f = { id: id(), navn: p.navn, maengde: p.maengde, enhed: p.enhed, pris: null, kobt: false }; if (ret) ikRetTil(f, ret, p.maengde, p.enhed); D.indkob.unshift(f) }
  save(); vis(); toast('✔ ' + p.navn + ' er sat på listen', null); var n = document.getElementById('iknavn'); if (n) n.focus();
}
// Varer fra madplanen. Kan trykkes flere gange uden at varerne bliver dobbelt.
function ikPlan(dage) {
  var sum = {};
  dage.forEach(function (k) {
    var v = D.madplan[k], o = v && v.opskrift && D.opskrifter.find(function (x) { return x.id === v.opskrift }); if (!o) return;
    o.ing.forEach(function (i) { if (harAltid(i.navn)) return; var n = norm(i.navn) + '|' + (i.enhed || ''); if (!sum[n]) sum[n] = { navn: i.navn, enhed: i.enhed || '', maengde: null }; if (i.maengde != null) sum[n].maengde = Math.round(((sum[n].maengde || 0) + i.maengde) * 100) / 100 });
  });
  var retter = dage.filter(function (k) { return D.madplan[k] && D.madplan[k].opskrift }).length;
  if (!retter) { toast('Der er ingen retter på madplanen endnu'); return }
  var s = snap(), nye = 0;
  Object.keys(sum).forEach(function (n) {
    var i = sum[n];
    if (D.indkob.some(function (x) { return x.kobt && x.fraPlan != null && norm(x.navn) === norm(i.navn) && (x.enhed || '') === i.enhed })) return;
    var f = D.indkob.find(function (x) { return !x.kobt && norm(x.navn) === norm(i.navn) && (x.enhed || '') === i.enhed });
    if (f) { if (i.maengde != null) f.maengde = Math.round(((f.maengde || 0) - (f.fraPlan || 0) + i.maengde) * 100) / 100; f.fraPlan = i.maengde || 0 }
    else { D.indkob.push({ id: id(), navn: i.navn, maengde: i.maengde, enhed: i.enhed, pris: null, kobt: false, fraPlan: i.maengde || 0 }); nye++ }
  });
  save(); vis(); toast(nye ? nye + (nye === 1 ? ' vare er lagt på indkøbslisten' : ' varer er lagt på indkøbslisten') : 'Varerne står allerede på listen', nye ? fortrydTil(s) : null);
}
function ikDage(start) { var l = []; for (var i = 0; i < 7; i++) { var d = new Date(start); d.setDate(d.getDate() + i); l.push(iso(d)) } return l }
function ikFraMadplan() { ikPlan(ikDage(new Date())) }
ugeTilIndkob = function () { ikPlan(ikDage(ugeStart)) };
function ikFaerdig() {
  var k = D.indkob.filter(function (x) { return x.kobt }), e = document.getElementById('ikpris'), b = 0;
  if (!k.length) return;
  if (e && e.value.trim()) { b = tal('ikpris'); if (!(b > 0)) { alert('Skriv beløbet som et tal, fx 249,95'); return } }
  var s = snap();
  if (b) D.budget.udgifter.push({ id: id(), dato: iso(new Date()), tekst: 'Indkøb (' + k.length + (k.length === 1 ? ' vare)' : ' varer)'), belob: b });
  D.indkob = D.indkob.filter(function (x) { return !x.kobt }); save(); vis(); toast('Færdig ✔' + (b ? ' ' + kr(b) + ' er lagt i Budget' : ''), fortrydTil(s));
}
function ikSletAlt() { if (!confirm('Vil du slette hele indkøbslisten?')) return; var s = snap(); D.indkob = []; save(); vis(); toast('Listen er slettet', fortrydTil(s)) }
(function () {
  var st = document.createElement('style');
  st.textContent = '.ikf{display:flex;gap:8px;margin-bottom:10px}.ikf input{flex:1;min-width:0;min-height:52px;font-size:17px}.ikf .b{min-height:52px;font-size:17px;padding:0 18px}.ikmp{width:100%;min-height:50px;font-size:17px;margin-bottom:12px}.ikl{list-style:none;margin:8px 0 0;padding:0}.ikr{display:flex;align-items:stretch;border-bottom:1px solid var(--line)}.ikr:last-child{border-bottom:0}.ikt{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:54px;border:0;background:none;font:inherit;font-size:18px;color:inherit;text-align:left;padding:6px 0;cursor:pointer}.ikb{flex:none;width:30px;height:30px;border:2px solid var(--acc);border-radius:9px;display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff}.ikk .ikb{background:var(--acc)}.ikn{flex:1;min-width:0;overflow-wrap:anywhere}.ikm{flex:none;color:var(--muted);font-size:16px}.ikk .ikn{text-decoration:line-through;color:var(--muted)}.iks{flex:none;width:50px;border:0;background:none;font-size:20px;cursor:pointer}.ikfa{width:100%;min-height:52px;font-size:18px}';
  document.head.appendChild(st);
})();
// ---------- Enkle Opskrifter til mobilen (version 6) ----------
var opVis = { q: '', kat: '', n: 30 };
function opListe() {
  var q = opVis.q.trim().toLowerCase(), k = opVis.kat;
  return D.opskrifter.filter(function (o) {
    if (k === '#fav' && ((D.indstil && D.indstil.fav) || []).indexOf(o.id) < 0) return false;
    if (k === '#dansk' && (o.tags || []).indexOf('dansk') < 0) return false;
    if (k === '#hurtig' && !(o.tid && o.tid <= 30)) return false;
    if (k === '#mine' && erStd(o.id)) return false;
    if (k === '#billig' && !((o.tags || []).indexOf('billig') >= 0 || (caPris(o, 2) > 0 && caPris(o, 2) <= 25))) return false;
    if (k === '#let' && !((o.tags || []).indexOf('let') >= 0 || o.kat === 'Slankemad')) return false;
    if (k === '#udensukker' && !udenSukker(o)) return false;
    if (k === '#jul' && !(/^Jul/.test(o.kat || '') || (o.tags || []).indexOf('jul') >= 0)) return false;
    if (k && k[0] !== '#' && o.kat !== k) return false;
    return !q || (o.navn + ' ' + o.ing.map(function (i) { return i.navn }).join(' ')).toLowerCase().indexOf(q) >= 0;
  });
}
function opKort() {
  var l = opListe();
  return '<p class="muted" style="margin:0 0 10px">' + l.length + (l.length === 1 ? ' opskrift' : ' opskrifter') + '</p>' + (l.length ? '<div class="opg">' + l.slice(0, opVis.n).map(function (o) {
    return `<div class="opkw"><button class="opk" onclick="visOpskrift('${o.id}')"><span class="opf ${o.foto ? '' : 'tom'}" ${o.foto ? `style="background-image:url('${esc(o.foto)}')"` : ''}>${o.foto ? '' : '🍽️'}</span><span class="opn">${esc(o.navn)}</span><span class="opt">${o.tid ? '⏱️ ' + o.tid + ' min' : ''}${caPris(o, 2) ? (o.tid ? ' · ' : '') + '💰 ' + caPris(o, 2) + ' kr for 2' : ''}</span></button><button class="opfav" aria-label="Gem ${esc(o.navn)}" onclick="opFav('${o.id}')">${((D.indstil && D.indstil.fav) || []).indexOf(o.id) >= 0 ? '⭐' : '☆'}</button></div>`;
  }).join('') + '</div>' + (l.length > opVis.n ? '<button class="b ikmp" style="margin-top:14px" onclick="opVis.n+=30;opTegn()">Vis flere</button>' : '') : '<div class="card empty">Ingen opskrifter passer. Prøv et andet ord.</div>');
}
function opTegn() { var e = document.getElementById('opres'); if (e) e.innerHTML = opKort() }
function opValg(k) { opVis.kat = opVis.kat === k ? '' : k; opVis.n = 30; vis() }
function enkelteOpskrifter() {
  if (window._q) { opVis.q = window._q; window._q = '' }
  var kats = []; D.opskrifter.forEach(function (o) { if (o.kat && kats.indexOf(o.kat) < 0) kats.push(o.kat) });
  var top = ['Julemad', 'Julebag', 'Slankemad', 'Danske klassikere', 'Bagning & kager', 'Wok', 'Få ting', 'Billigt & sundt']; kats.sort(function (a, b) { var x = top.indexOf(a), y = top.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y) });
  var chip = function (k, t) { return '<button class="chip ' + (opVis.kat === k ? 'on' : '') + '" onclick="opValg(\'' + esc(k).replace(/'/g, '') + '\')">' + esc(t) + '</button>' };
  opFavSaet();
  return `${hero('opskrifter', 'Hvad skal vi spise?', D.opskrifter.length + ' opskrifter', '')}<button class="b" style="width:100%;min-height:60px;font-size:19px;margin:0 0 12px" onclick="visHarDialog()">🧺 Hvad kan jeg lave af det, jeg har?</button><div class="ikf"><input id="opsoeg" type="search" aria-label="Søg" placeholder="🔎 Søg ret eller vare" value="${esc(opVis.q)}" oninput="opVis.q=this.value;opVis.n=30;opTegn()"></div>
  ${window._opAaben ? `<div class="chips opc">${chip('#jul', '🎄 Jul')}${chip('#billig', '💰 Billig')}${chip('#let', '🥗 Slankemad')}${chip('#udensukker', '🚫 Uden sukker')}${chip('#fav', '⭐ Gemte')}${chip('#dansk', '🇩🇰 Dansk')}${chip('#hurtig', '⏱️ Hurtig')}${chip('#mine', '✏️ Mine')}</div>` : (opVis.kat && opVis.kat.charAt(0) === '#' ? `<div class="chips opc">${chip(opVis.kat, '✕ Vis alle')}</div>` : '')}<div class="julknap"><button class="${opVis.kat === 'Julemad' ? 'on' : ''}" onclick="opValg('Julemad')">🎄 Julemad</button><button class="${opVis.kat === 'Julebag' ? 'on' : ''}" onclick="opValg('Julebag')">🍪 Julebag og julekager</button></div><button class="hvpil" style="margin:4px 0 10px" onclick="window._opAaben=!window._opAaben;vis()">${window._opAaben ? '▲ Skjul' : '▼ Vælg slags mad'}</button><div class="chips opc">${(window._opAaben || (opVis.kat && opVis.kat.charAt(0) !== '#') ? kats.filter(function (k) { return window._opAaben || opVis.kat === k }) : []).map(function (k) { return `<button class="chip ${opVis.kat === k ? 'on' : ''}" data-kat="${esc(k)}" onclick="opValg(this.dataset.kat)">${esc(k)}</button>` }).join('')}</div>
  <div id="opres">${opKort()}</div><button class="l ikmp" style="margin-top:14px" onclick="redigerOpskrift()">+ Skriv min egen opskrift</button>`;
}
var opNu = null;
visOpskrift = function (oid, port) {
  var o = D.opskrifter.find(function (x) { return x.id === oid }); if (!o) return;
  if (!opNu || opNu.id !== oid) opNu = { id: oid, fra: {}, plan: false };
  var p = Math.max(1, Math.min(50, port || (opNu.p || 2))); opNu.p = p; visPort = p; // ejeren 4.12.2026: alle opskrifter starter med mad til 2
  var dage = []; for (var i = 0; i < 7; i++) { var d = new Date(); d.setDate(d.getDate() + i); dage.push(d) }
  var ing = opIng(o), antal = ing.filter(function (x, i) { return !opNu.fra[i] }).length, kilde = typeof FOTO_KILDE === 'object' && FOTO_KILDE[o.foto];
  dlgin.innerHTML = `${o.foto ? `<div class="dfoto" style="background-image:url('${esc(o.foto)}')"></div>${o.gruppefoto ? '<p class="muted" style="font-size:14px;margin:4px 0 0">📷 Billedet viser denne slags ret – ikke præcis denne opskrift.</p>' : ''}${o.gruppefoto ? '' : o.auto ? '<p class="muted" style="font-size:14px;margin:4px 0 0">ℹ️ Variant af en grundopskrift – lavet automatisk.</p>' : ''}${typeof FOTO_TEGNING === 'object' && FOTO_TEGNING[o.id] ? '<p class="muted" style="font-size:15px;margin:4px 0 0">Tegning af rettens slags og ingredienser – der er endnu ikke et foto af netop denne ret.</p>' : typeof FOTO_LIGNENDE === 'object' && FOTO_LIGNENDE[o.id] && !o.gruppefoto && o.foto.indexOf('fotos/') === 0 ? '<p class="muted" style="font-size:15px;margin:4px 0 0">Billedet viser en lignende ret med samme hovedingrediens.</p>' : ''}` : ''}<label class="l" style="display:inline-block;margin:8px 0 0;cursor:pointer;font-size:15px">📷 ${o.foto ? 'Brug mit eget billede' : 'Tag et billede af retten'}<input type="file" accept="image/*" hidden onchange="retFoto('${oid}',this)"></label><h2>${esc(o.navn)}</h2>
  <p class="muted" style="margin:0 0 12px">${o.tid ? '⏱️ ' + o.tid + ' min' : ''}</p>
  ${!o.portioner ? '<p class="muted" style="margin:0 0 6px">Mængderne er til hele opskriften.</p>' : `<div class="opp"><button class="l" aria-label="Færre personer" onclick="visOpskrift('${oid}',${Math.max(1, p - 1)})">−</button><label class="oppl"><input type="number" class="oppin" min="1" max="50" inputmode="numeric" value="${p}" aria-label="Antal personer" onchange="visOpskrift('${oid}',Math.max(1,Math.min(50,parseInt(this.value)||2)))" onkeydown="if(event.key==='Enter')this.blur()"><b>${p === 1 ? 'person' : 'personer'}</b></label><button class="l" aria-label="Flere personer" onclick="visOpskrift('${oid}',${p + 1})">+</button></div>`}
  <h3>Du skal bruge</h3>${styringMaaIk('indkob') ? '<p class="muted" style="margin:0 0 4px">Fjern fluebenet ved det, du har.</p>' : ''}
  <ul class="ikl">${ing.map(function (x, i) { return `<li class="ikr ${opNu.fra[i] ? '' : 'ikk opi'}"><button class="ikt" role="checkbox" aria-checked="${!opNu.fra[i]}" onclick="opHar(${i})"><span class="ikb">${opNu.fra[i] ? '' : '✓'}</span>${ikNavn(x)}</button></li>` }).join('')}</ul>
  <h3>Sådan gør du</h3>${o.trin && o.trin.length ? '<ol class="trin">' + o.trin.map(function (t) { return '<li>' + esc(t) + '</li>' }).join('') + '</ol>' : '<div style="white-space:pre-wrap">' + esc(o.frem || '') + '</div>'}
  ${o.kilde ? `<p class="muted" style="font-size:15px">Opskrift: <a href="${esc(o.kilde)}" target="_blank" rel="noopener">WikiKogebogen</a> · CC BY-SA 4.0 (forkortet)</p>` : ''}
  ${kilde ? `<p class="muted" style="font-size:15px">Foto: <a href="${esc(kilde[2])}" target="_blank" rel="noopener">${esc(kilde[0])}</a> · ${esc(kilde[1])} (gjort mindre)</p>` : ''}
  <div class="row" style="margin-top:10px"><button class="l" onclick="opFav('${oid}')">${((D.indstil && D.indstil.fav) || []).indexOf(oid) >= 0 ? '⭐ Gemt' : '☆ Gem'}</button><button class="l" onclick="redigerOpskrift('${oid}')">✏️ Ret</button><button class="l" onclick="del('opskrift:${oid}')">📤 Del</button><button class="l" onclick="opSlet('${oid}')">🗑️ Slet</button></div>
  ${styringMaaIk('madplan') ? `<div id="opdage" ${opNu.plan ? '' : 'hidden'} class="opd"><b>Hvilken dag?</b><div class="chips">${dage.map(function (d) { return `<button class="chip" onclick="opPlan('${oid}','${iso(d)}')">${d.toLocaleDateString('da-DK', { weekday: 'short', day: 'numeric' })}</button>` }).join('')}</div></div>` : ''}
  <div class="opbar">${styringMaaIk('indkob') ? `<button class="b" id="oplaeg" onclick="opLaeg('${oid}')" ${antal ? '' : 'disabled'}>🛒 Læg ${antal} ${antal === 1 ? 'vare' : 'varer'} på indkøbslisten</button>` : ''}${styringMaaIk('madplan') ? `<button class="l" onclick="opDage()">📅 Madplan</button>` : ''}<button class="l" onclick="dlg.close()">Luk</button></div>`;
  if (!dlg.open) dlg.showModal();
};
function opIng(o) { var p = opNu ? opNu.p : o.portioner; return o.ing.map(function (i) { return skal(i, o, p) }) }
function opHar(i) { var y = dlg.scrollTop, yi = dlgin.scrollTop; opNu.fra[i] = !opNu.fra[i]; visOpskrift(opNu.id, opNu.p); dlg.scrollTop = y; dlgin.scrollTop = yi }
function opDage() { opNu.plan = true; var e = document.getElementById('opdage'); e.hidden = false; e.scrollIntoView({ block: 'center' }) }
function opPlan(oid, k) { var s = snap(); setPlan(k, 'opskrift', oid); opNu.plan = false; dlg.close(); vis(); toast('Retten er sat på ' + new Date(k).toLocaleDateString('da-DK', { weekday: 'long' }) + ' 📅', fortrydTil(s)) }
// Opskriften sendes til indkøbslisten: kun de varer, der er flueben ved
function opLaeg(oid) {
  var o = D.opskrifter.find(function (x) { return x.id === oid }); if (!o) return;
  var s = snap(), n = 0;
  opIng(o).forEach(function (i, nr) {
    if (opNu.fra[nr]) return; n++;
    var f = D.indkob.find(function (x) { return !x.kobt && norm(x.navn) === norm(i.navn) && (x.enhed || '') === (i.enhed || '') });
    if (f) { if (i.maengde != null) f.maengde = Math.round(((f.maengde || 0) + i.maengde) * 100) / 100; ikRetTil(f, o.navn, i.maengde, i.enhed) }
    else { f = { id: id(), navn: i.navn, maengde: i.maengde, enhed: i.enhed || '', pris: null, kobt: false }; ikRetTil(f, o.navn, i.maengde, i.enhed); D.indkob.push(f) }
  });
  if (!n) return;
  save(); opNu = null; opEfterListe(o, n, s);
}
opskriftTilIndkob = function (oid) { if (!opNu || opNu.id !== oid) { var o = D.opskrifter.find(function (x) { return x.id === oid }); opNu = { id: oid, fra: {}, p: o && o.portioner || 4 } } opLaeg(oid) };
function opSlet(oid) { var o = D.opskrifter.find(function (x) { return x.id === oid }); if (!o || !confirm('Vil du slette »' + o.navn + '«?')) return; sletOpskrift(oid) }
// ---------- Flot og enkelt Budget (version 6) ----------
var BG_IK = [[/løn|su\b|dagpenge|pension/i, '💼'], [/husleje|bolig|leje|lån/i, '🏠'], [/\bel\b|strøm|varme|vand/i, '💡'], [/mobil|telefon|internet|bredbånd/i, '📱'], [/tv|netflix|streaming|spotify/i, '📺'], [/bil|benzin|diesel/i, '🚗'], [/bus|tog|transport/i, '🚌'], [/forsikring/i, '🛡️'], [/netto|rema|lidl|føtex|bilka|coop|kvickly|meny|spar|indkøb|mad/i, '🛒'], [/takeaway|pizza|burger|mcdonald|wolt|just eat/i, '🍕'], [/tøj|sko\b/i, '👕'], [/børn|institution|skole/i, '🧸'], [/gave|jul/i, '🎁']];
function bgIkon(t, std) { var f = BG_IK.find(function (x) { return x[0].test(t) }); return f ? f[1] : std }
function bgTal(n) { return '<span style="color:' + (n < 0 ? '#dc2626' : n > 0 ? '#0f8a43' : 'inherit') + '">' + (n < 0 ? '−' : n > 0 ? '+' : '') + kr(Math.abs(n)) + '</span>' }
var BG_HURTIG = { ind: [['💼', 'Løn'], ['🎓', 'SU'], ['🧸', 'Børnepenge'], ['🎁', 'Gave']], faste: [['🏠', 'Husleje'], ['💡', 'El'], ['📱', 'Mobil'], ['📺', 'TV'], ['🛡️', 'Forsikring'], ['🚗', 'Bil']], kob: [['🛒', 'Netto'], ['🛒', 'Rema 1000'], ['🛒', 'Lidl'], ['⛽', 'Benzin'], ['🍕', 'Takeaway'], ['👕', 'Tøj']] };
function bgHurtig(k, t) { var f = { ind: ['itekst', 'ibelob'], faste: ['ftekst', 'fbelob'], kob: ['utekst', 'ubelob'] }[k]; document.getElementById(f[0]).value = t; document.getElementById(f[1]).focus() }
// Hvor går pengene hen? Kun brugerens egne tal
function bgHvor(faste, kob) {
  var G = {}, navn = { '🏠': 'Bolig', '💡': 'El, vand og varme', '📱': 'Mobil og net', '📺': 'TV', '🚗': 'Bil', '🚌': 'Bus og tog', '🛡️': 'Forsikring', '🛒': 'Mad og indkøb', '🧸': 'Børn', '🎁': 'Gaver', '🍕': 'Takeaway', '👕': 'Tøj' };
  faste.forEach(function (x) { var i = bgIkon(x.tekst, '📌'); G[i] = (G[i] || 0) + x.belob }); kob.forEach(function (x) { var i = bgIkon(x.tekst, '🛍️'); G[i] = (G[i] || 0) + x.belob });
  var l = Object.keys(G).sort(function (a, b) { return G[b] - G[a] }).slice(0, 6); if (l.length < 2) return '';
  var m = G[l[0]];
  return '<div class="card bgs" style="--f:#dc2626"><div class="bgh"><span class="bgi">🔎</span><b class="bgt">Her bruger du mest</b></div>' + l.map(function (i, n) { return `<div class="bghv"><span class="bgi">${i}</span><div class="bgt"><div class="ebt" style="font-size:16px"><span>${navn[i] || 'Andet'}</span>${bgTal(-G[i])}</div><div class="bgbar" style="margin-top:4px"><i style="width:${Math.max(4, G[i] / m * 100)}%;background:hsl(${352 + n * 9} 80% ${48 + n * 4}%)"></i></div></div></div>` }).join('') + '</div>';
}
// De sidste 6 måneder: grøn ind, rød ud
function bgMdr(md) {
  var l = []; for (var i = 5; i >= 0; i--) { var d = new Date(md + '-01'); d.setMonth(d.getMonth() - i); l.push(iso(d).slice(0, 7)) }
  var sum = function (a, m) { return a.filter(function (x) { return x.dato.slice(0, 7) === m }).reduce(function (s, x) { return s + x.belob }, 0) };
  var sf = D.budget.faste.reduce(function (s, x) { return s + x.belob }, 0), t = l.map(function (m) { var a = sum(D.budget.ind, m), b = sum(D.budget.udgifter, m); return { m: m, a: a, b: b ? b + sf : a ? sf : 0 } });
  if (t.filter(function (x) { return x.a || x.b }).length < 2) return '';
  var mx = Math.max.apply(null, t.map(function (x) { return Math.max(x.a, x.b) })) || 1;
  return '<div class="card bgs" style="--f:#12a150"><div class="bgh"><span class="bgi">📊</span><b class="bgt">De sidste 6 måneder</b></div><div class="bgsoe">' + t.map(function (x) { return `<div><div class="bgs2"><i style="height:${x.a / mx * 100}%;background:#16a34a" title="Ind ${kr(x.a)}"></i><i style="height:${x.b / mx * 100}%;background:#dc2626" title="Ud ${kr(x.b)}"></i></div><small>${new Date(x.m + '-01').toLocaleDateString('da-DK', { month: 'short' }).replace('.', '')}</small></div>` }).join('') + '</div><div class="bgleg" style="color:var(--muted)"><span><i style="background:#16a34a"></i>Ind</span><span><i style="background:#dc2626"></i>Udgifter</span></div></div>';
}
// Små felter med overblik
function bgFelter(o) {
  var mad = o.kob.filter(function (x) { return bgIkon(x.tekst, '') === '🛒' }).reduce(function (s, x) { return s + x.belob }, 0);
  var f = function (ik, t, v, k) { return '<div class="bgf"><span>' + ik + '</span><small>' + t + '</small><b style="color:' + (k || 'inherit') + '">' + v + '</b></div>' };
  var gron = '#0f8a43', rod = '#dc2626', dage = Math.max(1, o.igen);
  return '<div class="bgfs">' + f('📆', o.erNu ? 'Tilbage pr. dag' : 'Tilbage i alt', kr(Math.round(o.erNu ? o.rest / dage : o.rest)), o.rest < 0 ? rod : gron) + f('🍽️', 'Brugt på mad', kr(mad), mad ? rod : '') + (o.mb ? f('🎯', 'Madbudget tilbage', kr(o.mb - o.sk), o.mb < o.sk ? rod : gron) : f('🛍️', 'Antal køb', o.kob.length)) + f('🏠', 'Faste pr. år', kr(o.sf * 12), o.sf ? rod : '') + '</div>';
}
var bgAaben = null;
function bgVis(k) { bgAaben = bgAaben === k ? null : k; vis(); var e = document.getElementById('bg-' + k); if (bgAaben && e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }) }
enkeltBudget = function () {
  var md = budgetMd, navn = new Date(md + '-01').toLocaleDateString('da-DK', { month: 'long', year: 'numeric' });
  var iMd = function (x) { return x.dato.slice(0, 7) === md }, sum = function (l) { return l.reduce(function (s, x) { return s + x.belob }, 0) };
  var ind = D.budget.ind.filter(iMd), faste = D.budget.faste, kob = D.budget.udgifter.filter(iMd).sort(function (a, b) { return b.dato.localeCompare(a.dato) });
  var si = sum(ind), sf = sum(faste), sk = sum(kob), rest = si - sf - sk, mb = D.budget.maaned || 0, idag = new Date(), erNu = md === iso(idag).slice(0, 7), igen = new Date(idag.getFullYear(), idag.getMonth() + 1, 0).getDate() - idag.getDate() + 1;
  var R = 70, O = 2 * Math.PI * R, tot = Math.max(si, sf + sk), bue = function (v, fra, f) { return tot > 0 && v > 0 ? `<circle cx="90" cy="90" r="${R}" fill="none" stroke="${f}" stroke-width="20" stroke-dasharray="${v / tot * O} ${O}" stroke-dashoffset="${-fra / tot * O}" transform="rotate(-90 90 90)"/>` : '' };
  var dag = function (x) { return new Date(x.dato).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) };
  var li = function (x, type, slet, ik, u) { return `<li class="bgl"><span class="bgi">${bgIkon(x.tekst, ik)}</span><span class="bgt">${esc(x.tekst)}${u ? `<small>${u(x)}</small>` : ''}</span><b>${bgTal(type === 'ind' ? x.belob : -x.belob)}</b><button class="x" aria-label="Ret" title="Ret" onclick="retPost('${type}','${x.id}')">✏️</button><button class="x" aria-label="Slet" title="Slet" onclick="${slet}('${x.id}')">🗑️</button></li>` };
  var sek = function (k, f, ik, titel, tal, felter, knap, liste, top) { var aa = bgAaben === k || (!bgAaben && !liste && k === 'ind'); return `<div class="card bgs" id="bg-${k}" style="--f:${f}"><div class="bgh"><span class="bgi">${ik}</span><b class="bgt">${titel}</b><b>${tal}</b><button class="bgp" aria-expanded="${aa}" aria-label="Tilføj til ${titel}" onclick="bgVis('${k}')">${aa ? '−' : '+'}</button></div>${top || ''}${aa ? `<div class="bgchips">${BG_HURTIG[k].map(function (t) { return `<button type="button" class="chip" data-t="${t[1]}" onclick="bgHurtig('${k}',this.dataset.t)">${t[0]} ${t[1]}</button>` }).join('')}</div><div class="ebf">${felter}</div><button class="b bgk" onclick="${knap}">Gem</button>` : ''}${liste ? `<ul class="bgul">${liste}</ul>` : ''}</div>` };
  var be = function (i) { return `<input type="text" inputmode="decimal" id="${i}" aria-label="Beløb" placeholder="kr">` };
  var pct = mb ? Math.min(100, sk / mb * 100) : 0;
  return `<div class="ebw"><div class="bghero"><div class="bgm"><button aria-label="Forrige måned" onclick="skiftMd(-1)">‹</button><b>${navn.charAt(0).toUpperCase() + navn.slice(1)}</b><button aria-label="Næste måned" onclick="skiftMd(1)">›</button></div>
  <div class="bgring"><svg viewBox="0 0 180 180" role="img" aria-label="Fordeling af pengene"><circle cx="90" cy="90" r="${R}" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="20"/>${bue(sf, 0, '#ff4d5e')}${bue(sk, sf, '#ff8a5c')}${rest > 0 ? bue(rest, sf + sk, '#4ade80') : ''}</svg><div class="bgmid"><em>${!si && !sf && !sk ? '👋' : rest < 0 ? '😟' : rest > si * .3 ? '🤩' : rest > si * .1 ? '😊' : '🙂'}</em><span>${rest < 0 ? 'Du mangler' : 'Tilbage'}</span><b>${kr(Math.abs(Math.round(rest)))}</b></div></div>
  <div class="bgleg"><span><i style="background:#ff4d5e"></i>Faste</span><span><i style="background:#ff8a5c"></i>Mad og køb</span><span><i style="background:#4ade80"></i>Tilbage</span></div>
  <div class="bgto"><div class="bgin"><span>⬇️ Penge ind</span><b>${kr(si)}</b></div><div class="bgud"><span>⬆️ Udgifter</span><b>${kr(sf + sk)}</b></div></div>
  ${erNu && rest > 0 && igen > 1 ? `<div class="bgtip">Ca. ${kr(Math.floor(rest / igen))} om dagen resten af måneden</div>` : rest < 0 ? '<div class="bgtip">Der går mere ud, end der kommer ind</div>' : ''}</div>
  ${si || sf || sk ? bgFelter({ kob: kob, igen: igen, erNu: erNu, rest: rest, mb: mb, sk: sk, sf: sf }) + bgHvor(faste, kob) + bgMdr(md) : ''}
  ${sek('ind', '#12a150', '💵', 'Penge ind', bgTal(si), '<input id="itekst" aria-label="Tekst" placeholder="Fx løn">' + be('ibelob'), 'tilfojInd()', ind.map(function (x) { return li(x, 'ind', 'sletInd', '💵') }).join(''))}
  ${sek('faste', '#dc2626', '🏠', 'Faste udgifter', bgTal(-sf), '<input id="ftekst" aria-label="Tekst" placeholder="Fx husleje">' + be('fbelob') + '<input type="hidden" id="fdag" value="">', 'tilfojFast()', faste.map(function (x) { return li(x, 'fast', 'sletFast', '📌') }).join(''))}
  ${sek('kob', '#e11d48', '🛒', 'Mad og køb', bgTal(-sk), `<input type="hidden" id="udato" value="${datoIMd()}"><input id="utekst" aria-label="Tekst" placeholder="Fx Netto">` + be('ubelob'), 'tilfojUdgift()', kob.map(function (x) { return li(x, 'kob', 'sletUdgift', '🛍️', dag) }).join(''), (mb ? `<div class="bgbar"><i style="width:${pct}%;background:${sk > mb ? 'var(--warn)' : 'var(--f)'}"></i></div><p class="muted ebp">${sk > mb ? kr(sk - mb) + ' over dit madbudget' : kr(mb - sk) + ' tilbage af ' + kr(mb) + ' til mad'}</p>` : ''))}
  <div class="card bgs" style="--f:#c2410c"><div class="bgh"><span class="bgi">🍽️</span><b class="bgt">Budget til mad</b></div><p class="muted ebp">Hvor meget vil du højst bruge på mad om måneden?</p><div class="ebf"><input type="text" inputmode="decimal" id="mbudget" aria-label="Budget til mad" value="${mb ? String(mb).replace('.', ',') : ''}" placeholder="kr pr. måned"><button class="b" style="flex:none" onclick="setBudget()">Gem</button></div></div></div>`;
};
(function () {
  var st = document.createElement('style');
  st.textContent = '.opg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}.opk{border:0;padding:0;border-radius:18px;overflow:hidden;background:var(--card);font:inherit;color:inherit;text-align:left;box-shadow:0 4px 14px rgba(0,0,0,.08);display:flex;flex-direction:column;cursor:pointer}.opf{display:flex;align-items:center;justify-content:center;width:100%;aspect-ratio:4/3;background:var(--felt) center/cover;font-size:40px}.opn{font-weight:800;font-size:17px;line-height:1.2;padding:10px 12px 2px;overflow-wrap:anywhere}.opt{padding:0 12px 12px;color:var(--muted);font-size:15px}.opc{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:8px;margin-bottom:12px;padding-bottom:4px}.opc .chip{flex:none;min-height:44px}.opp{display:flex;align-items:center;justify-content:center;gap:16px;font-size:19px;background:var(--felt);border-radius:16px;padding:8px}.opp .l{width:54px;min-height:48px;font-size:24px;font-weight:800}.ikr.opi .ikn{text-decoration:none;color:inherit}.ikr:not(.opi) .ikt .ikn{}.opbar{position:sticky;bottom:0;background:var(--card);display:flex;flex-wrap:wrap;gap:8px;padding:12px 0 max(8px,env(safe-area-inset-bottom));margin-top:14px;border-top:1px solid var(--line);z-index:3}.opbar .b{flex:1 0 100%;min-height:54px;font-size:18px}.opbar .l{flex:1;min-height:48px;font-size:16px}.opbar .b:disabled{opacity:.45}.opd{background:var(--acc2);border-radius:16px;padding:12px;margin-top:12px}.opd .chips{flex-wrap:wrap;overflow:visible;margin:8px 0 0}.opd .chip{min-height:46px}' +
    '.bghero{border-radius:26px;padding:16px;margin-bottom:14px;color:#fff;background:radial-gradient(circle at 15% 0%,#7c3aed 0,transparent 45%),radial-gradient(circle at 100% 20%,#0ea5e9 0,transparent 50%),linear-gradient(160deg,#1e1b4b,#0f766e 75%,#16a34a);box-shadow:0 12px 30px rgba(10,50,50,.28)}.bgm{display:flex;align-items:center;justify-content:space-between;font-size:20px}.bgm button{width:48px;height:48px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:26px;cursor:pointer}.bgring{position:relative;width:230px;max-width:76%;margin:4px auto 0}.bgring svg{display:block;width:100%}.bgmid{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}.bgmid span{font-size:15px;opacity:.9}.bgmid em{font-style:normal;font-size:38px;line-height:1.1;animation:bgpop .6s ease}.bgto{display:flex;gap:10px;margin-top:12px}.bgto div{flex:1;min-width:0;border-radius:18px;padding:11px 12px;background:rgba(255,255,255,.95)}.bgto span{display:block;font-size:16px;color:#475569;font-weight:700}.bgto b{font-size:21px;font-weight:900}.bgin b{color:#0f8a43}.bgud b{color:#dc2626}.bgring svg circle+circle{animation:bgind .9s ease both}@keyframes bgind{from{opacity:0;stroke-width:4}to{opacity:1}}@keyframes bgpop{0%{transform:scale(.3)}70%{transform:scale(1.25)}100%{transform:scale(1)}}@media(prefers-reduced-motion:reduce){.bgmid em,.bgring svg circle+circle{animation:none}}.bgfs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.bgf{background:var(--card);border-radius:20px;padding:12px 14px;box-shadow:0 4px 14px rgba(0,0,0,.07)}.bgf span{font-size:24px}.bgf small{display:block;color:var(--muted);font-size:16px;margin-top:2px}.bgf b{font-size:20px;font-weight:900;overflow-wrap:anywhere}.bgchips{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.bgchips .chip{min-height:44px}.bghv{display:flex;align-items:center;gap:10px;padding:8px 0}.bgsoe{display:flex;gap:8px;margin-top:12px}.bgsoe>div{flex:1;text-align:center}.bgs2{height:120px;display:flex;align-items:flex-end;justify-content:center;gap:3px}.bgs2 i{display:block;width:40%;max-width:18px;border-radius:6px 6px 0 0;min-height:2px}.bgsoe small{font-size:16px;color:var(--muted)}.bgmid b{font-size:27px;font-weight:900;line-height:1.1}.bgleg{display:flex;justify-content:center;gap:16px;margin-top:8px;font-size:15px}.bgleg i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px}.bgtip{text-align:center;margin-top:10px;background:rgba(255,255,255,.16);border-radius:14px;padding:9px;font-size:16px;font-weight:700}.bgs{border-left:6px solid var(--f)}.bgh{display:flex;align-items:center;gap:10px;font-size:19px}.bgt{flex:1;min-width:0;overflow-wrap:anywhere}.bgt small{display:block;color:var(--muted);font-size:16px}.bgi{flex:none;width:42px;height:42px;border-radius:13px;display:flex;align-items:center;justify-content:center;font-size:22px;background:var(--felt)}.bgp{width:46px;height:46px;border:0;border-radius:50%;background:var(--f);color:#fff;font-size:26px;font-weight:700;line-height:1;cursor:pointer}.bgk{width:100%;min-height:50px;font-size:17px}.bgul{list-style:none;margin:8px 0 0;padding:0}.bgl{display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid var(--line);font-size:17px}.bgl .x{min-width:40px;min-height:44px}.bgbar{height:14px;border-radius:8px;background:var(--felt);overflow:hidden;margin-top:12px}.bgbar i{display:block;height:100%;border-radius:8px}.ebp{margin-top:6px}';
  document.head.appendChild(st);
})();
// ---------- Faner mellem de 4 dele + flotte toppe (version 6) ----------
var DELE4 = [['budget', '💰', 'Budget', '#0f766e'], ['opskrifter', '📖', 'Opskrifter', '#c2410c'], ['madplan', '📅', 'Madplan', '#6d28d9'], ['indkob', '🛒', 'Indkøb', '#15803d']];
banner = function (p) {
  // Ejeren 2.12.2026: de 4 knapper øverst skal ikke vises inde i delene.
  // Ejeren 3.12.2026: Tilbage-knap på alle sider i de 4 dele.
  if (p === 'budget' || p === 'forside') return '';
  if (true) return '<div class="tilbagebar"><button class="tilbagek" onclick="gaaTil(\'forside\')" aria-label="Tilbage til forsiden">‹ Tilbage</button></div>';
  return '';
  if (!DELE4.some(function (d) { return d[0] === p })) return '';
  return '<div class="faner" role="tablist">' + DELE4.filter(function (d) { return styringMaaIk(d[0]) }).map(function (d) { return `<button role="tab" aria-selected="${d[0] === p}" class="${d[0] === p ? 'on' : ''}" style="--f:${d[3]}" onclick="gaaTil('${d[0]}')"><span>${d[1]}</span>${d[2]}</button>` }).join('') + '</div>';
};
function hero(p, titel, under, ekstra) { var f = DELE4.find(function (d) { return d[0] === p }); return `<div class="hero4" style="background-image:linear-gradient(150deg,${f[3]}f5,${f[3]}e0),url('${esc(knapFoto(p))}')"><div class="h4t">${f[1]} ${titel}</div>${under ? `<div class="h4u">${under}</div>` : ''}${ekstra || ''}</div>` }
// ---------- Flot og enkel Madplan (version 6) ----------
function mpPris() { var s = 0, n = 0; ikDage(ugeStart).forEach(function (k) { var v = D.madplan[k], o = v && v.opskrift && D.opskrifter.find(function (x) { return x.id === v.opskrift }), p = o && caPris(o, 2); if (p) { s += p; n++ } }); return n ? 'Ca. ' + kr(s) + ' for 2 personer (' + n + (n === 1 ? ' ret har pris)' : ' retter har pris)') : '' }
function enkelMadplan() {
  var dage = ikDage(ugeStart), idag = iso(new Date()), valgt = dage.filter(function (k) { return D.madplan[k] }).length, pris = mpPris();
  var d0 = new Date(dage[0]), d6 = new Date(dage[6]), f = function (d) { return d.toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }) };
  return `<div class="ebw">${hero('madplan', 'Uge ' + ugenr(ugeStart), f(d0) + ' – ' + f(d6) + '<br>' + valgt + ' af 7 dage er planlagt' + (pris ? '<br>' + pris : ''), `<div class="h4n"><button aria-label="Forrige uge" onclick="skiftUge(-1)">‹</button><button onclick="ugeStart=mandag(new Date());vis()">Denne uge</button><button aria-label="Næste uge" onclick="skiftUge(1)">›</button></div>`)}
  ${dage.map(function (k) {
    var v = D.madplan[k] || {}, o = v.opskrift && D.opskrifter.find(function (x) { return x.id === v.opskrift }), navn = o ? o.navn : v.tekst, d = new Date(k);
    return `<div class="mpd ${k === idag ? 'idag' : ''}"><button class="mpf ${o && o.foto ? '' : 'tom'}" ${o && o.foto ? `style="background-image:url('${esc(o.foto)}')"` : ''} aria-label="${navn ? esc(navn) : 'Vælg ret'}" onclick="${o ? `visOpskrift('${o.id}')` : `mpVaelg('${k}')`}">${o && o.foto ? '' : navn ? '🍽️' : '+'}</button>
    <button class="mpt" onclick="${o ? `visOpskrift('${o.id}')` : `mpVaelg('${k}')`}"><small>${k === idag ? 'I dag, ' : ''}${d.toLocaleDateString('da-DK', { weekday: 'long', day: 'numeric' })}</small><b>${navn ? esc(navn) : 'Vælg en ret'}</b></button>
    ${navn ? `<button class="mpx" aria-label="Skift ret" onclick="mpVaelg('${k}')">🔄</button><button class="mpx" aria-label="Slet ret" onclick="mpSlet('${k}')">🗑️</button>` : ''}</div>`;
  }).join('')}
  ${styringMaaIk('indkob') ? '<button class="b ikmp" style="margin-top:6px" onclick="mpTilIndkob()">🛒 Læg ugens varer på indkøbslisten</button>' : ''}
  <button class="l ikmp" onclick="foreslaaUge()">✨ Foreslå mad til de tomme dage</button>
  ${valgt ? '<button class="l ikmp" onclick="mpSletUge()">🗑️ Slet hele ugen</button>' : ''}${koblingKort(koblingTilbage())}</div>`;
}
foreslaaUge = function () {
  var s = snap(), n = 0, nej = /smoothie|bagning|kage|sovs|dessert/i, dage = ikDage(ugeStart), brugt = dage.map(function (k) { return (D.madplan[k] || {}).opskrift });
  var l = D.opskrifter.filter(function (o) { return !nej.test(o.kat || '') && !/smoothie|grød|øllebrød|overnight|hummus|salat/i.test(o.navn) && brugt.indexOf(o.id) < 0 }).map(function (o) { return [((o.tags || []).indexOf('dansk') >= 0 || o.kat === 'Wok' ? .35 : 0) + Math.random(), o] }).sort(function (a, b) { return b[0] - a[0] });
  dage.forEach(function (k) { if (D.madplan[k] || !l[n]) return; D.madplan[k] = { opskrift: l[n][1].id }; n++ });
  save(); vis(); toast(n ? '✨ ' + n + (n === 1 ? ' dag' : ' dage') + ' er fyldt med mad' : 'Ugen er allerede fyldt', n ? fortrydTil(s) : null);
};
function mpTilIndkob() { var n = D.indkob.length; ikPlan(ikDage(ugeStart)); if (D.indkob.length > n || ikDage(ugeStart).some(function (k) { return D.madplan[k] && D.madplan[k].opskrift })) gaaTil('indkob') }
function mpSlet(k) { var s = snap(); delete D.madplan[k]; save(); vis(); toast('Retten er slettet', fortrydTil(s)) }
function mpSletUge() { if (!confirm('Vil du slette alle retter i denne uge?')) return; var s = snap(); ikDage(ugeStart).forEach(function (k) { delete D.madplan[k] }); save(); vis(); toast('Ugen er slettet', fortrydTil(s)) }
var mpNu = null;
function mpVaelg(k) {
  mpNu = k; var v = D.madplan[k] || {};
  dlgin.innerHTML = `<h2>${new Date(k).toLocaleDateString('da-DK', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
  <input id="mpsoeg" type="search" aria-label="Søg ret" placeholder="🔎 Søg en ret" style="width:100%;min-height:52px;font-size:17px" oninput="mpTegn()"><div id="mpres"></div>
  <h3>Eller skriv selv</h3><div class="ebf"><input id="mptekst" aria-label="Skriv selv" placeholder="Fx rester" value="${esc(v.tekst || '')}"><button class="b" style="flex:none" onclick="mpGemTekst()">Gem</button></div>
  <div class="opbar"><button class="l" onclick="dlg.close()">Luk</button></div>`;
  mpTegn(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
function mpTegn() {
  var q = document.getElementById('mpsoeg').value.trim().toLowerCase();
  var l = D.opskrifter.filter(function (o) { return !q || (o.navn + ' ' + (o.kat || '') + ' ' + o.ing.map(function (i) { return i.navn }).join(' ')).toLowerCase().indexOf(q) >= 0 });
  if (!q) l = l.filter(function (o) { return o.fav }).concat(l.filter(function (o) { return !o.fav }));
  document.getElementById('mpres').innerHTML = l.length ? '<ul class="ikl">' + l.slice(0, 25).map(function (o) { return `<li class="ikr"><button class="ikt" onclick="mpGem('${o.id}')"><span class="mpm" style="background-image:url('${esc(o.foto || '')}')"></span><span class="ikn">${esc(o.navn)}</span><span class="ikm">${o.tid ? o.tid + ' min' : ''}</span></button></li>` }).join('') + '</ul>' + (l.length > 25 ? '<p class="muted">Skriv i søg for at finde flere.</p>' : '') : '<p class="muted">Ingen retter passer.</p>';
}
function mpGem(oid) { var s = snap(); D.madplan[mpNu] = { opskrift: oid }; save(); dlg.close(); vis(); toast('Gemt på madplanen 📅', fortrydTil(s)) }
function mpGemTekst() { var t = document.getElementById('mptekst').value.trim(); if (!t) { toast('Skriv en ret først'); return } var s = snap(); D.madplan[mpNu] = { tekst: t }; save(); dlg.close(); vis(); toast('Gemt på madplanen 📅', fortrydTil(s)) }
// ---------- Indkøb: forslag mens man skriver + gem lister ----------
function ikForslag() {
  var e = document.getElementById('iknavn'), r = document.getElementById('ikfors'); if (!e || !r) return;
  var p = parseIng(e.value), q = norm(p.navn || ''); if (q.length < 2) { r.innerHTML = ''; return }
  var set = {}; D.opskrifter.forEach(function (o) { o.ing.forEach(function (i) { var n = norm(i.navn); if (n.indexOf(q) === 0 && n !== q) set[i.navn.toLowerCase()] = (set[i.navn.toLowerCase()] || 0) + 1 }) });
  var l = Object.keys(set).sort(function (a, b) { return set[b] - set[a] }).slice(0, 4);
  r.innerHTML = l.map(function (n) { return `<button type="button" class="chip" data-n="${esc(n)}" onclick="ikBrug(this.dataset.n)">${esc(n)}</button>` }).join('');
}
function ikBrug(n) { var e = document.getElementById('iknavn'), p = parseIng(e.value); e.value = (p.maengde != null ? String(p.maengde).replace('.', ',') + (p.enhed ? ' ' + p.enhed : '') + ' ' : '') + n; ikTilfoj() }
function ikGemListe() {
  var l = D.indkob.filter(function (x) { return !x.kobt }); if (!l.length) { toast('Listen er tom'); return }
  dlgin.innerHTML = `<h2>💾 Gem listen</h2><label>Hvad skal listen hedde?</label><input id="iklnavn" style="width:100%;min-height:50px" placeholder="Fx Ugens faste" maxlength="40"><div class="opbar"><button class="b" onclick="ikGemNu()">Gem</button><button class="l" onclick="dlg.close()">Luk</button></div>`;
  if (!dlg.open) dlg.showModal();
}
function ikGemNu() { var n = document.getElementById('iklnavn').value.trim() || 'Liste ' + new Date().toLocaleDateString('da-DK', { day: 'numeric', month: 'short' }), s = snap(); D.gemteLister.unshift({ id: id(), navn: n, dato: iso(new Date()), varer: D.indkob.filter(function (x) { return !x.kobt }).map(function (x) { return { navn: x.navn, maengde: x.maengde, enhed: x.enhed, retter: x.retter, fra: x.fra } }) }); save(); dlg.close(); vis(); toast('Listen »' + n + '« er gemt 💾', fortrydTil(s)) }
function ikGemte() { return (D.gemteLister || []).length ? `<div class="card"><div class="ebt"><b>📋 Gemte lister</b></div><ul class="ikl">${D.gemteLister.map(function (g) { return `<li class="ikr"><span class="ikt"><span class="ikn">${esc(g.navn)}<small class="muted" style="display:block;font-size:16px">${g.varer.length} ${g.varer.length === 1 ? 'vare' : 'varer'}</small></span></span><button class="l" style="align-self:center;min-height:44px" onclick="ikBrugListe('${g.id}')">Brug</button><button class="iks" aria-label="Slet listen ${esc(g.navn)}" onclick="sletListe('${g.id}')">🗑️</button></li>` }).join('')}</ul></div>` : '' }
function ikBrugListe(gid) { var g = D.gemteLister.find(function (x) { return x.id === gid }); if (!g) return; var s = snap(), n = 0; g.varer.forEach(function (v) { if (D.indkob.some(function (x) { return !x.kobt && norm(x.navn) === norm(v.navn) })) return; D.indkob.push({ id: id(), navn: v.navn, maengde: v.maengde, enhed: v.enhed || '', pris: null, kobt: false, retter: v.retter || undefined, fra: v.fra || undefined }); n++ }); save(); vis(); toast(n ? n + ' varer er lagt på listen' : 'Varerne står allerede på listen', n ? fortrydTil(s) : null) }
// ---------- Gem opskrift som favorit ----------
function opFav(oid) { var o = D.opskrifter.find(function (x) { return x.id === oid }); if (!o) return; D.indstil.fav = D.indstil.fav || []; var i = D.indstil.fav.indexOf(oid); if (i >= 0) D.indstil.fav.splice(i, 1); else D.indstil.fav.push(oid); save(); opFavSaet(); if (dlg.open && opNu) { var y = dlg.scrollTop; visOpskrift(oid, opNu.p); dlg.scrollTop = y } if (side === 'opskrifter') opTegn(); toast(i >= 0 ? 'Fjernet fra gemte' : 'Gemt ⭐') }
function opFavSaet() { var f = (D.indstil && D.indstil.fav) || []; D.opskrifter.forEach(function (o) { if (f.indexOf(o.id) >= 0) Object.defineProperty(o, 'fav', { value: true, configurable: true, enumerable: false }); else if (o.fav) delete o.fav }) }
(function () {
  var st = document.createElement('style');
  st.textContent = '.tilbagek{display:inline-flex;align-items:center;gap:6px;min-height:52px;padding:0 22px 0 16px;margin:0 0 12px;border:0;border-radius:26px;background:#1f2937;color:#fff;font:inherit;font-size:19px;font-weight:800;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.25)}#toast{min-width:min(340px,88vw)}.faner{display:flex;gap:6px;margin:0 auto 12px;max-width:640px}.faner button{flex:1;min-width:0;border:0;border-radius:16px;background:var(--card);color:var(--txt);font:inherit;font-size:15px;font-weight:800;padding:8px 2px;min-height:58px;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.07)}.faner button span{display:block;font-size:22px;line-height:1.2}.faner .on{background:var(--f);color:#fff;box-shadow:0 8px 18px rgba(0,0,0,.22)}.hero4{border-radius:26px;padding:20px 18px;margin:0 auto 14px;color:#fff;background-size:cover;background-position:center;box-shadow:0 12px 28px rgba(0,0,0,.2)}.h4t{font-size:28px;font-weight:900;line-height:1.1}.h4u{font-size:16px;margin-top:6px;font-weight:600}.h4n{display:flex;gap:8px;margin-top:14px}.h4n button{flex:none;min-width:50px;min-height:48px;border:0;border-radius:16px;background:rgba(255,255,255,.24);color:#fff;font:inherit;font-size:17px;font-weight:800;cursor:pointer}.h4n button:nth-child(2){flex:1}.h4b{height:14px;border-radius:8px;background:rgba(255,255,255,.3);overflow:hidden;margin-top:12px}.h4b i{display:block;height:100%;background:#fff;border-radius:8px}.hero4 .ikf{margin:14px 0 0}.mpd{display:flex;align-items:center;gap:10px;background:var(--card);border-radius:20px;padding:8px;margin-bottom:10px;box-shadow:0 4px 14px rgba(0,0,0,.07)}.mpd.idag{outline:3px solid #6d28d9}.mpf{flex:none;width:78px;height:78px;border:0;border-radius:15px;background:var(--felt) center/cover;font-size:30px;color:#6d28d9;font-weight:800;cursor:pointer}.mpt{flex:1;min-width:0;border:0;background:none;font:inherit;color:inherit;text-align:left;padding:6px 0;cursor:pointer;min-height:60px}.mpt small{display:block;color:var(--muted);font-size:16px}.mpt small::first-letter{text-transform:uppercase}.mpt b{font-size:17px;line-height:1.2;overflow-wrap:anywhere}.mpx{flex:none;width:44px;min-height:48px;border:0;background:none;font-size:20px;cursor:pointer}.mpm{flex:none;width:50px;height:50px;border-radius:12px;background:var(--felt) center/cover}#ikfors{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px}#ikfors:empty{display:none}#ikfors .chip{min-height:44px}.ik2{display:flex;gap:8px;margin-bottom:12px}.ik2 .l{flex:1;min-height:50px;font-size:16px;margin:0}.opfav{position:absolute;right:8px;top:8px;width:46px;height:46px;border:0;border-radius:50%;background:rgba(255,255,255,.92);font-size:24px;line-height:1;color:#b45309;cursor:pointer}.opkw{position:relative;display:flex}.opkw .opk{flex:1;min-width:0}';
  document.head.appendChild(st);
})();
(function () {
  
  SIDER.madplan = enkelMadplan;
  SIDER.budget = enkeltBudget; SIDER.budget._fold = true;
  SIDER.indkob = enkeltIndkob;
  SIDER.opskrifter = enkelteOpskrifter;
  if (side !== 'forside') vis();
})();

// Ejeren 3.12.2026: Tilbage-knap øverst i alle vinduer, der åbner i appen.
(function () {
  function saet() {
    var d = document.getElementById('dlg'), ind = document.getElementById('dlgin');
    if (!d || !ind || !d.open || ind.querySelector('.dlgtilbage')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'tilbagek dlgtilbage'; b.textContent = '‹ Tilbage';
    var fraHar = (window._tilbageTil === 'har' && !document.getElementById('hartekst')) || (window._tilbageTil === 'idag' && !document.querySelector('#dlgin .idagk'));
    if (fraHar) b.textContent = window._tilbageTil === 'idag' ? '‹ Tilbage til forslagene' : '‹ Tilbage til listen';
    b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); if (window._tilbageTil === 'idag' && !document.querySelector('#dlgin .idagk')) { window._tilbageTil = null; visIdag(); return } if (window._tilbageTil === 'har' && !document.getElementById('hartekst')) { window._tilbageTil = null; var y = window._harY || 0; visHarDialog(); setTimeout(function () { var r = document.getElementById('harres'); if (r) r.scrollIntoView({ block: 'start' }) }, 50); return } window._tilbageTil = null; d.close() };
    ind.prepend(b);
  }
  function start() {
    var d = document.getElementById('dlg'), ind = document.getElementById('dlgin'); if (!d || !ind) return;
    new MutationObserver(saet).observe(ind, { childList: true });
    new MutationObserver(saet).observe(d, { attributes: true, attributeFilter: ['open'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  var st = document.createElement('style'); st.textContent = '.dlgtilbage{position:sticky;top:0;z-index:5;margin:0 0 10px}'; document.head.appendChild(st);
})();

// Ejeren 3.12.2026: ingen side-scroll – en lille pil åbner alle slags mad, delt i grupper.
var VAREGRUPPER = [
  ['🥛 Mejeri og æg', ['Mælk', 'Letmælk', 'Yoghurt', 'Skyr', 'Smør', 'Ost', 'Revet ost', 'Fløde', 'Creme fraiche', 'Æg']],
  ['🍞 Brød', ['Brød', 'Rugbrød', 'Boller', 'Toastbrød', 'Knækbrød', 'Tortillas']],
  ['🍎 Frugt', ['Bananer', 'Æbler', 'Pærer', 'Appelsiner', 'Vindruer', 'Citroner', 'Bær']],
  ['🥕 Grønt', ['Kartofler', 'Løg', 'Gulerødder', 'Agurk', 'Tomater', 'Salat', 'Peberfrugt', 'Broccoli', 'Hvidløg', 'Avocado']],
  ['🥩 Kød og fisk', ['Hakket kød', 'Kylling', 'Pålæg', 'Leverpostej', 'Bacon', 'Pølser', 'Laks', 'Torsk', 'Rejer', 'Tun på dåse']],
  ['🍝 Kolonial', ['Pasta', 'Ris', 'Havregryn', 'Mel', 'Sukker', 'Olie', 'Hakkede tomater', 'Ketchup', 'Syltetøj', 'Müsli', 'Krydderier']],
  ['❄️ Frost', ['Frosne grøntsager', 'Frosne bær', 'Fiskefileter', 'Pizza', 'Is']],
  ['☕ Drikke', ['Kaffe', 'The', 'Juice', 'Sodavand', 'Vand']],
  ['🧻 Hjemmet', ['Toiletpapir', 'Køkkenrulle', 'Opvaskemiddel', 'Vaskemiddel', 'Sæbe', 'Tandpasta', 'Skraldeposer', 'Bleer']]
];
function hurtigKort(mangler) {
  var har = function (v) { return mangler.some(function (x) { return sammeNavn(x.navn, v) }) };
  var knap = function (v) { return har(v) ? `<button class="chip pa" disabled>✓ ${esc(v)}</button>` : `<button class="chip" data-v="${esc(v)}" onclick="hurtigVare(this.dataset.v)">+ ${esc(v)}</button>` };
  var aaben = !!window._hvAaben;
  var top = HURTIGVARER.slice(0, 8);
  return `<div class="card hv">
   <button class="hvpil" onclick="window._hvAaben=!window._hvAaben;vis()">${aaben ? '▲ Skjul varerne' : '▼ Vælg varer fra en liste'}</button>
   ${aaben ? VAREGRUPPER.map(function (g) { return `<div class="hvg"><div class="hvgt">${g[0]}</div><div class="hvwrap">${g[1].map(knap).join('')}</div></div>` }).join('') : ''}</div>`;
}
(function () { var st = document.createElement('style'); st.textContent = '.ikmere{display:block;margin:10px 0 0;border:0;background:none;color:#fff;font:inherit;font-size:16px;font-weight:700;text-decoration:underline;cursor:pointer;padding:4px 0}.hv .hvpil{margin-top:0}.hvwrap{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.hvwrap .chip{flex:0 0 auto}.hvwrap .chip.pa{opacity:.55}.hvpil{display:block;width:100%;margin-top:12px;min-height:52px;border:0;border-radius:16px;background:var(--acc,#15803d);color:#fff;font:inherit;font-size:18px;font-weight:800;cursor:pointer}.hvg{margin-top:14px}.hvgt{font-weight:800;font-size:17px}'; document.head.appendChild(st) })();

// Ejeren 3.12.2026: intet må skinne igennem i bunden (Hjem/Indstillinger) eller i toppen.
(function () {
  var st = document.createElement('style');
  st.textContent =
    '@media (max-width:820px){' +
    '#nav{left:0!important;right:0!important;bottom:0!important;margin:0!important;border-radius:24px 24px 0 0!important;border:0!important;border-top:1px solid var(--line)!important;background:var(--card)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;box-shadow:none!important;padding:8px 10px max(10px,env(safe-area-inset-bottom))!important}' +
    '}' +
    '#topdaekke{position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top,0px);background:var(--bg);z-index:40;pointer-events:none}' +
    '.tilbagebar{position:sticky;top:0;z-index:30;background:var(--bg);margin:calc(-14px - env(safe-area-inset-top,0px)) -12px 10px;padding:calc(env(safe-area-inset-top,0px) + 6px) 12px 6px;box-shadow:0 6px 10px -6px rgba(0,0,0,.12)}.tilbagebar .tilbagek{margin:0;min-height:44px;font-size:17px;padding:0 18px 0 14px;box-shadow:none}' +
    '.hero4{background-blend-mode:normal}.hero4 button,.hero4 .l{background:rgba(255,255,255,.95)!important;color:#1f2937!important;backdrop-filter:none!important}';
  document.head.appendChild(st);
  function d() { if (!document.getElementById('topdaekke')) { var x = document.createElement('div'); x.id = 'topdaekke'; document.body.appendChild(x) } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', d); else d();
})();

// Ejeren 3.12.2026: priser på varerne i indkøbslisten. Ca.-priser (dansk discount, pakke/stk) – kan rettes ved at trykke på prisen.
var CA_VAREPRIS = [
  // [ord, kr, pr. stk?]
  ['letmælk', 11], ['kærnemælk', 12], ['mælk', 12], ['skyr', 25], ['yoghurt', 20], ['revet ost', 18], ['flødeost', 15], ['hytteost', 15], ['mozzarella', 15], ['parmesan', 30], ['feta', 20], ['ost', 45], ['smør', 25], ['margarine', 15], ['piskefløde', 20], ['madlavningsfløde', 15], ['fløde', 20], ['creme fraiche', 12], ['æg', 30],
  ['rugbrød', 22], ['toastbrød', 15], ['franskbrød', 20], ['brød', 25], ['burgerboller', 18], ['pølsebrød', 15], ['boller', 20], ['knækbrød', 20], ['tortillas', 15], ['wraps', 15], ['pitabrød', 15],
  ['banan', 15], ['æble', 20], ['pære', 20], ['appelsin', 20], ['vindruer', 25], ['citron', 4, 1], ['lime', 4, 1], ['frosne bær', 30], ['bær', 30], ['dadler', 25], ['rosiner', 15],
  ['kartoffel', 20], ['kartofler', 20], ['rødløg', 12], ['forårsløg', 8], ['hvidløg', 5, 1], ['løg', 10], ['gulerød', 10], ['gulerødder', 10], ['agurk', 8, 1], ['cherrytomater', 18], ['tomat', 20], ['salat', 12, 1], ['peberfrugt', 8, 1], ['broccoli', 12, 1], ['blomkål', 15, 1], ['avocado', 8, 1], ['champignon', 15], ['svampe', 15], ['spinat', 15], ['porre', 8, 1], ['squash', 10, 1], ['aubergine', 12, 1], ['rødkål', 15, 1], ['hvidkål', 12, 1], ['spidskål', 12, 1], ['selleri', 12], ['rødbede', 12], ['pastinak', 15], ['græskar', 20, 1], ['ingefær', 8], ['chili', 5], ['persille', 10], ['dild', 10], ['purløg', 10], ['basilikum', 15], ['mynte', 15], ['frosne ærter', 15], ['ærter', 15], ['frosne grøntsager', 20], ['wokgrøntsager', 20], ['majs', 8, 1],
  ['hakket kylling', 45], ['hakket kalkun', 45], ['kalkun', 60], ['hakket svinekød', 35], ['hakket oksekød', 45], ['hakket kød', 45], ['kyllingebryst', 55], ['kyllingelår', 35], ['kyllingeunderlår', 30], ['kylling', 55], ['bacon', 15], ['pølser', 25], ['medister', 45], ['leverpostej', 15], ['pålæg', 15], ['skinke', 15], ['mørbrad', 60], ['flæskesteg', 80], ['ribbensteg', 80], ['and', 120], ['oksekød', 60], ['svinekød', 50], ['laks', 60], ['torsk', 50], ['sej', 40], ['fiskefars', 40], ['fiskefileter', 40], ['fisk', 45], ['rejer', 40], ['tun', 12, 1], ['makrel', 10, 1], ['sild', 25],
  ['pasta', 10], ['spaghetti', 10], ['lasagneplader', 15], ['nudler', 15], ['grødris', 15], ['risottoris', 25], ['ris', 15], ['havregryn', 12], ['müsli', 25], ['hvedemel', 12], ['mel', 12], ['flormelis', 15], ['sukker', 12], ['vaniljesukker', 15], ['bagepulver', 10], ['gær', 3, 1], ['kakao', 25], ['chokolade', 15], ['marcipan', 30], ['mandler', 25], ['valnødder', 25], ['hasselnødder', 25], ['olie', 25], ['eddike', 10], ['hakkede tomater', 6, 1], ['tomatpuré', 8], ['kokosmælk', 10, 1], ['bouillon', 15], ['kidneybønner', 8, 1], ['bønner', 8, 1], ['kikærter', 8, 1], ['linser', 15], ['bulgur', 15], ['quinoa', 25], ['sojasovs', 18], ['ketchup', 18], ['mayonnaise', 20], ['remoulade', 15], ['sennep', 12], ['syltetøj', 20], ['honning', 30], ['sirup', 20], ['hummus', 20], ['pesto', 20], ['salsa', 20], ['tacokrydderi', 8], ['tortillachips', 18], ['rasp', 10], ['krydderier', 15], ['kanel', 15], ['karry', 15], ['paprika', 15], ['laurbær', 10],
  ['pizza', 30], ['is', 35],
  ['kaffe', 55], ['the', 20], ['te', 20], ['juice', 15], ['sodavand', 15], ['vand', 6],
  ['toiletpapir', 35], ['køkkenrulle', 25], ['opvaskemiddel', 15], ['vaskemiddel', 50], ['sæbe', 15], ['tandpasta', 15], ['skraldeposer', 20], ['bleer', 90]
].sort(function (a, b) { return b[0].length - a[0].length });
function ikCaPris(x) {
  var n = String(x.navn || '').toLowerCase().trim();
  for (var i = 0; i < CA_VAREPRIS.length; i++) {
    var o = CA_VAREPRIS[i], ord = o[0];
    var ok = n === ord || new RegExp('(^|[^a-zæøå])' + ord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(er|r|e|n)?($|[^a-zæøå])').test(n);
    if (!ok) continue;
    var kr = o[1];
    if (o[2] && x.maengde > 1 && (!x.enhed || x.enhed === 'stk' || x.enhed === 'dåse' || x.enhed === 'dåser')) kr = kr * Math.min(x.maengde, 20);
    return Math.round(kr);
  }
  return null;
}
function ikPris(x) { var p = D.priser && D.priser[norm(x.navn)]; if (p > 0) return { kr: p, egen: true }; if (x.pris > 0) return { kr: x.pris, egen: true }; var c = ikCaPris(x); return c ? { kr: c, egen: false } : null }
function ikSaetPris(vid) {
  var x = D.indkob.find(function (y) { return y.id === vid }); if (!x) return;
  var p = ikPris(x), v = prompt('Hvad koster ' + x.navn + '? (kr)', p ? String(p.kr).replace('.', ',') : '');
  if (v === null) return; v = v.replace(',', '.').trim();
  if (v === '') { x.pris = null; delete D.priser[norm(x.navn)] } else { var t = parseFloat(v); if (!(t >= 0)) { alert('Skriv kun et tal, fx 25'); return } x.pris = t; D.priser[norm(x.navn)] = t }
  save(); vis();
}
function ikSum(l) { var s = 0, u = 0; l.forEach(function (x) { var p = ikPris(x); if (p) s += p.kr; else u++ }); return { s: Math.round(s), u: u } }
(function () { var st = document.createElement('style'); st.textContent = '.ikpr{flex:none;align-self:center;height:auto;min-height:40px;border:0;background:var(--acc2,#e8f3ec);color:var(--txt);font:inherit;font-size:15px;font-weight:700;border-radius:12px;padding:8px 10px;margin:0 4px;cursor:pointer;white-space:nowrap}.ikpr.egen{background:#dcfce7}.ikpr.ingen{background:#fef3c7;font-weight:600}.iksum{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding:12px 14px;border-radius:14px;background:var(--acc2,#e8f3ec);font-size:18px}.iksum b{font-size:22px}'; document.head.appendChild(st) })();

// Ejeren 3.12.2026: sig hvilken ret varerne er til, og spørg om listen skal gemmes til senere.
function opEfterListe(o, n, s) {
  var varer = D.indkob.filter(function (x) { return !x.kobt && x.retter && x.retter.indexOf(o.navn) >= 0 });
  var sum = ikSum(varer).s;
  dlgin.innerHTML = `<h2>🛒 ${n} ${n === 1 ? 'vare' : 'varer'} til ${esc(o.navn)}</h2>
   <p style="font-size:18px;margin:4px 0 6px">er sat på indkøbslisten${sum ? ` · <b>${sum} kr</b>` : ''}.</p>
   <p class="muted" style="margin:0 0 14px">Skal du handle nu, eller vil du gemme listen og købe ind senere?</p>
   <button class="b" style="width:100%;min-height:60px;font-size:19px;margin-bottom:10px" onclick="dlg.close();gaaTil('indkob')">🛒 Jeg skal handle nu – vis listen</button>
   <button class="l" style="width:100%;min-height:60px;font-size:19px;margin-bottom:10px" onclick="opGemTilSenere('${esc(o.navn).replace(/'/g, '')}')">💾 Gem listen – jeg køber ind senere</button>
   <button class="l" style="width:100%;min-height:52px" onclick="dlg.close()">Bliv i opskrifterne</button>`;
  if (!dlg.open) dlg.showModal();
  toast('🛒 Varerne til ' + o.navn + ' er på listen', fortrydTil(s));
}
function opGemTilSenere(navn) {
  var varer = D.indkob.filter(function (x) { return !x.kobt && x.retter && x.retter.some(function (r) { return r.replace(/'/g, '') === navn }) });
  if (!varer.length) { dlg.close(); return }
  var s = snap(); D.gemteLister = D.gemteLister || [];
  D.gemteLister.unshift({ id: id(), navn: navn, dato: iso(new Date()), varer: varer.map(function (x) { return { navn: x.navn, maengde: x.maengde, enhed: x.enhed, retter: x.retter, fra: x.fra } }) });
  D.indkob = D.indkob.filter(function (x) { return varer.indexOf(x) < 0 || (x.retter || []).length > 1 });
  save(); dlg.close(); vis(); toast('Listen »' + navn + '« er gemt til senere. Tryk »Brug« under Indkøb › Gemte lister, når du skal handle 💾', fortrydTil(s));
}

// Ejeren 3.12.2026: »Jeg har det her – hvad kan jeg lave?« med to tydelige valg: uden at handle, eller jeg vil gerne handle.
visHarDialog = function () {
  var v = window._har || { tekst: '', kun: true };
  var alle = []; VAREGRUPPER.slice(0, 6).forEach(function (g) { alle = alle.concat(g[1]) });
  var harL = v.tekst.split(/[,\n;]+/).map(function (s) { return s.trim().toLowerCase() }).filter(Boolean);
  dlgin.innerHTML = `<h2>🧺 Hvad kan jeg lave af det, jeg har?</h2>
   <p class="muted" style="margin-top:-4px">Tryk på det, du har – eller skriv det.</p>
   <div class="hvwrap">${alle.map(function (a) { var on = harL.indexOf(a.toLowerCase()) >= 0; return `<button class="chip ${on ? 'on' : ''}" data-a="${esc(a)}" onclick="harToggle(this.dataset.a)">${on ? '✓ ' : '+ '}${esc(a)}</button>` }).join('')}</div>
   <input id="hartekst" style="width:100%;min-height:54px;margin-top:12px;font-size:18px;box-sizing:border-box" placeholder="Skriv det, du har – fx kylling" value="${esc(v.tekst)}" oninput="harSkriv()" autocomplete="off">
   <div class="harvalg">
    <button class="${v.kun ? 'on' : ''}" onclick="harFind(true)">🏠 Kun det jeg har<small>Jeg skal ikke ud at handle</small></button>
    <button class="${v.kun ? '' : 'on'}" onclick="harFind(false)">🛒 Jeg vil gerne handle<small>Vis retter, hvor jeg mangler lidt</small></button>
   </div>
   <div id="harres"></div>`;
  if (!dlg.open) dlg.showModal();
  if (v.tekst) findRetter();
};
function harToggle(a) {
  var e = document.getElementById('hartekst'), l = e.value.split(/[,\n;]+/).map(function (s) { return s.trim() }).filter(Boolean);
  var i = l.findIndex(function (x) { return x.toLowerCase() === a.toLowerCase() }); if (i >= 0) l.splice(i, 1); else l.push(a);
  window._har = { tekst: l.join(', '), kun: (window._har || { kun: true }).kun }; var y = dlg.scrollTop; visHarDialog(); dlg.scrollTop = y;
}
function harFind(kun) { var t = document.getElementById('hartekst').value; window._har = { tekst: t, kun: kun }; if (!t.trim()) { alert('Tryk på mindst én madvare, du har – eller skriv den.'); visHarDialog(); return } visHarDialog(); var r = document.getElementById('harres'); if (r) r.scrollIntoView({ block: 'start' }) }
findRetter = function () {
  var v = window._har || { tekst: '', kun: true }, kun = v.kun;
  var har = v.tekst.split(/[,\n;]+/).map(function (s) { return s.trim() }).filter(Boolean); if (!har.length) return;
  var l = D.opskrifter.map(function (o) { var m = harMatch(o, har); m.o = o; return m }).filter(function (x) { return x.har > 0 });
  var alleL = l.slice(), faldTilbage = false;
  if (kun) { l = l.filter(function (x) { return x.mangler.length === 0 }); if (l.length < 6) { l = l.concat(alleL.filter(function (x) { return x.mangler.length > 0 })); faldTilbage = true } }
  else l = l.filter(function (x) { return x.mangler.length > 0 });
  l.sort(function (a, b) { return a.mangler.length - b.mangler.length || b.har - a.har }); l = l.slice(0, 30);
  window._harL = l;
  document.getElementById('harres').innerHTML = `<h3>${l.length ? (l.length === 1 ? '1 ret' : l.length + ' retter') + (kun && !faldTilbage ? ' du kan lave uden at handle' : ' med ' + esc(har.join(', ')) + (faldTilbage ? ' – du mangler lidt' : ' – du mangler lidt')) : 'Ingen retter passer'}</h3>
  ${l.length ? `<div class="mini">${l.map(function (x, i) { return `<div class="harkort"><button class="minikort" onclick="visOpskrift('${x.o.id}')"><span class="rfoto ${x.o.foto ? '' : 'tom'}" ${x.o.foto ? `style="background-image:url(${x.o.foto})"` : ''}>${x.o.foto ? '' : '🍽️'}</span><b>${esc(x.o.navn)}</b><span class="muted">${x.mangler.length ? 'Mangler: ' + esc(x.mangler.map(function (i) { return i.navn }).join(', ')) : '✅ Du har det hele'}</span></button>${x.mangler.length ? `<button class="b harkob" onclick="harKob(${i})">🛒 Læg det, der mangler, på listen</button>` : ''}</div>` }).join('')}</div>` : `<p class="muted">${kun ? 'Med kun det, du har, passer ingen retter endnu. Tryk på flere ting, du har – eller tryk »Jeg vil gerne handle«.' : 'Tryk på flere ting, du har.'}</p>`}`;
};
function harKob(i) {
  var x = (window._harL || [])[i]; if (!x) return; var s = snap(), n = 0;
  x.mangler.forEach(function (m) { var f = D.indkob.find(function (y) { return !y.kobt && norm(y.navn) === norm(m.navn) }); if (f) { ikRetTil(f, x.o.navn, m.maengde, m.enhed); return } f = { id: id(), navn: m.navn, maengde: m.maengde, enhed: m.enhed || '', pris: null, kobt: false }; ikRetTil(f, x.o.navn, m.maengde, m.enhed); D.indkob.push(f); n++ });
  save(); opEfterListe(x.o, n || x.mangler.length, s);
}
(function () { var st = document.createElement('style'); st.textContent = '.ikret{display:block;font-size:15px;color:var(--muted);font-weight:500;margin-top:2px}.harvalg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}.harvalg button{border:2px solid var(--line);background:var(--card);border-radius:18px;padding:14px 10px;font:inherit;font-size:17px;font-weight:800;color:var(--txt);cursor:pointer;display:flex;flex-direction:column;gap:4px;align-items:center;text-align:center}.harvalg button small{font-size:15px;font-weight:500;color:var(--muted)}.harvalg button.on{border-color:var(--acc);background:var(--acc2)}.harkort{display:flex;flex-direction:column;gap:6px}.harkob{min-height:48px;font-size:15px}#dlgin .chip.on{background:var(--acc);color:#fff}'; document.head.appendChild(st) })();

// Ejeren 3.12.2026: vis hvor meget der skal bruges til hver ret.
function ikMaengdeTekst(m, e) { return m != null && m !== '' ? String(Math.round(m * 100) / 100).replace('.', ',') + (e ? ' ' + e : '') : '' }
function ikRetTil(f, ret, m, e) {
  f.retter = f.retter || []; if (f.retter.indexOf(ret) < 0) f.retter.push(ret);
  f.fra = f.fra || []; var g = f.fra.find(function (z) { return z.ret === ret && (z.enhed || '') === (e || '') });
  if (g) { if (m != null) g.maengde = (g.maengde || 0) + m } else f.fra.push({ ret: ret, maengde: m != null ? m : null, enhed: e || '' });
}
function ikRetTekst(x) {
  if (x.fra && x.fra.length) return `<small class="ikret">${x.fra.map(function (z) { var t = ikMaengdeTekst(z.maengde, z.enhed); return (t ? '<b>' + esc(t) + '</b> ' : '') + 'til ' + esc(z.ret) }).join('<br>')}</small>`;
  if (x.retter && x.retter.length) return `<small class="ikret">til ${esc(x.retter.join(', '))}</small>`;
  return '';
}
(function () { var st = document.createElement('style'); st.textContent = '.ikf2[hidden]{display:none!important}.ikf2{display:grid;grid-template-columns:1fr;gap:8px;margin-top:8px}.ikf2 input{width:100%;min-height:50px;border-radius:14px;border:0;padding:0 14px;font:inherit;font-size:17px;background:rgba(255,255,255,.95);box-sizing:border-box}.ikknap{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 4px}.ikknap button{min-height:50px;font-size:17px}.ikknap button:disabled{opacity:.45}.ikret b{color:var(--txt)}.ikcol{display:flex;flex-direction:column;flex:1 1 auto;min-width:0;text-align:left}.ikrow{display:flex;align-items:center;gap:8px;min-width:0}.ikrow>*{min-width:0}.ikret{margin-top:4px;line-height:1.3}'; document.head.appendChild(st) })();

var harT = null;
function harSkriv() { clearTimeout(harT); harT = setTimeout(function () { var e = document.getElementById('hartekst'); if (!e) return; window._har = { tekst: e.value, kun: (window._har || { kun: true }).kun }; if (e.value.trim().length >= 2) findRetter(); else { var r = document.getElementById('harres'); if (r) r.innerHTML = '' } }, 350) }

// Ejeren 3.12.2026: én ting man har skal finde retter – også når ordet sidder i et længere ord (kylling → kyllingebryst).
harMatch = function (o, har) {
  var h = har.map(function (s) { return norm(s) }).filter(function (s) { return s.length >= 2 });
  var findes = function (n) { var w = norm(n); return h.some(function (a) { if (!a) return false; if (w === a) return true; var ord = w.split(' '); return ord.some(function (x) { return x === a || ((a.length >= 3 && x.indexOf(a) === 0) || (a.length >= 4 && x.slice(-a.length) === a)) }) || (a.indexOf(' ') > 0 && w.indexOf(a) >= 0) }) };
  var ing = (o.ing || []).filter(function (i) { return ALTID.indexOf(norm(i.navn)) < 0 });
  var mangler = ing.filter(function (i) { return !findes(i.navn) });
  return { har: ing.length - mangler.length, af: ing.length, mangler: mangler };
};
(function () { var st = document.createElement('style'); st.textContent = '.julknap{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 8px}.julknap button{min-height:56px;border:0;border-radius:16px;background:#b91c1c;color:#fff;font:inherit;font-size:17px;font-weight:800;cursor:pointer}.julknap button.on{background:#14532d}'; document.head.appendChild(st) })();
// Ejeren 3.12.2026: toppen må ikke fylde så meget – mindre overskrift og knapper på alle sider.
(function () {
  var st = document.createElement('style');
  st.textContent =
    '#main .hero4{padding:12px 16px!important;min-height:0!important;border-radius:18px!important;margin-bottom:10px!important}' +
    '#main .hero4 .h4t{font-size:20px!important;line-height:1.2!important}' +
    '#main .hero4 .h4u{font-size:16px!important;margin-top:2px!important}' +
    '#main .hero4 .h4b{margin-top:8px!important;height:8px!important}' +
    '#main .hero4 .ikf{margin-top:10px!important}' +
    '.julknap{gap:6px!important;margin-bottom:6px!important}.julknap button{min-height:44px!important;font-size:15px!important;border-radius:12px!important}' +
    '#main .hvpil{min-height:44px!important;font-size:16px!important;border-radius:12px!important;margin:4px 0 8px!important}' +
    '#main .b[onclick="visHarDialog()"]{min-height:46px!important;font-size:16px!important;margin-bottom:8px!important;border-radius:12px!important}' +
    '#main .ikf input{min-height:46px}#main .mpd{padding:5px!important;margin-bottom:6px!important;border-radius:14px!important;gap:8px!important}#main .mpf{width:52px!important;height:52px!important;font-size:22px!important;border-radius:11px!important}#main .mpd .mpt{font-size:15px!important}#main .mpd b{font-size:16px!important}';
  document.head.appendChild(st);
})();

// Ejeren 3.12.2026: »Gør det meget bedre – vis flotte billeder i starten. Overrask mig.«
var FOTO_RANG = {"fotos/retter/pasta/fetapasta.jpg": 0, "fotos/retter/v7/k-lammegryde.jpg": 1, "fotos/retter/v40/aeg-curry.jpg": 2, "fotos/retter/v9/d-flaeskesteg.jpg": 3, "fotos/retter/v3/std-tortillapizza.jpg": 4, "fotos/retter/v4/s-hummus.jpg": 5, "fotos/retter/v4/w-orange.jpg": 6, "fotos/retter/v9/bg-fragilite.jpg": 7, "fotos/retter/ny/karbonader.jpg": 8, "fotos/retter/v4/so-bearnaise.jpg": 9, "fotos/retter/v7/k-oksekoed-med-sesamfroe.jpg": 10, "fotos/retter/v4/s-gulerodssuppe.jpg": 11, "fotos/retter/v7/k-lynstegt-oksekoed-med-hvidloeg-og-peberf.jpg": 12, "fotos/retter/pasta/tunfad.jpg": 13, "fotos/retter/pasta/tunpasta.jpg": 14, "fotos/retter/pasta/arrabbiata.jpg": 15, "fotos/retter/gulearter.jpg": 16, "fotos/retter/chili.jpg": 17, "fotos/retter/v4/b-vafler.jpg": 18, "fotos/retter/pasta/baconaerter.jpg": 19, "fotos/retter/v9/d-hvidkaalssuppe.jpg": 20, "fotos/retter/v9/u-nuggets.jpg": 21, "fotos/retter/v7/k-fredsfisk-vegetarisk.jpg": 22, "fotos/retter/linsesuppe.jpg": 23, "fotos/retter/pasta/mozzpastasalat.jpg": 24, "fotos/retter/ny/bagtekartofler.jpg": 25, "fotos/retter/v7/k-pasta-med-salsiccia.jpg": 26, "fotos/retter/v4/w-sursoed.jpg": 27, "fotos/retter/v4/w-cashew.jpg": 28, "fotos/retter/v4/w-mapo.jpg": 29, "fotos/retter/v7/k-mexicansk-bolognese.jpg": 30, "fotos/retter/v3/p-singapore.jpg": 31, "fotos/retter/v9/std-wok.jpg": 32, "fotos/retter/v7/k-pizza-napoli.jpg": 33, "fotos/retter/pasta/chorizoflode.jpg": 34, "fotos/retter/v40/honningkager.jpg": 35, "fotos/retter/v9/d-fastelavnsboller.jpg": 36, "fotos/retter/v4/s-linsesalat.jpg": 37, "fotos/retter/v9/d-kartoffelpostej.jpg": 38, "fotos/retter/v9/d-wienerschnitzel.jpg": 39, "fotos/retter/pasta/glasnudel.jpg": 40, "fotos/retter/pasta/padthai.jpg": 41, "fotos/retter/v40/linsefrikadeller.jpg": 42, "fotos/retter/v4/u-sodkartofler.jpg": 43, "fotos/retter/v7/k-andesteg.jpg": 44, "fotos/retter/pasta/lasagnette.jpg": 45, "fotos/retter/v7/k-spicy-rejer-i-hot-tomatsovs.jpg": 46, "fotos/retter/v4/u-nachos.jpg": 47, "fotos/retter/v4/so-karry.jpg": 48, "fotos/retter/v40/rejer-ris.jpg": 49, "fotos/retter/v9/d-torsksennep.jpg": 50, "fotos/retter/v9/d-boeflindstroem.jpg": 51, "fotos/retter/pizza.jpg": 52, "fotos/retter/v4/s-minestrone.jpg": 53, "fotos/retter/v4/w-peanutkylling.jpg": 54, "fotos/retter/v9/bg-citronkage.jpg": 55, "fotos/retter/v7/k-pasta-med-oksekoed-i-strimler-i-floedeso.jpg": 56, "fotos/retter/v4/d-groenlangkaal.jpg": 57, "fotos/retter/v3/std-kyllingesuppe.jpg": 58, "fotos/retter/v4/w-sesam.jpg": 59, "fotos/retter/v7/k-oksekoed-i-strimler-med-roed-karry-og-ko.jpg": 60, "fotos/retter/v9/d-sammenkogt.jpg": 61, "fotos/retter/v7/k-aeblemuffins-med-abrikoser.jpg": 62, "fotos/retter/v9/d-oksesteg.jpg": 63, "fotos/retter/v4/w-kungpao.jpg": 64, "fotos/retter/v7/k-kikaertepandekage.jpg": 65, "fotos/retter/pasta/ragu.jpg": 66, "fotos/retter/v9/b-kanelsnegle.jpg": 67, "fotos/retter/v9/u-smash.jpg": 68, "fotos/retter/v3/p-pasta-blaeksprutte.jpg": 69, "fotos/retter/v4/u-burrito.jpg": 70, "fotos/retter/v9/d-roedspaette.jpg": 71, "fotos/retter/v7/k-salat-med-rejer-og-avocado.jpg": 72, "fotos/retter/tomatsuppe.jpg": 73, "fotos/retter/pasta/roedbede.jpg": 74, "fotos/retter/ny/spinatpasta.jpg": 75, "fotos/retter/v4/d-aeblekage.jpg": 76, "fotos/retter/v9/d-hamburgerryg.jpg": 77, "fotos/retter/pandekager.jpg": 78, "fotos/retter/ny/kaalsuppe.jpg": 79, "fotos/retter/pasta/rejepasta.jpg": 80, "fotos/retter/v4/s-ratatouille.jpg": 81, "fotos/retter/v7/k-vandmelonsalat-med-feta-og-oliven.jpg": 82, "fotos/retter/v7/k-mongolian-beef-med-foraarsloeg.jpg": 83, "fotos/retter/v4/w-nasigoreng.jpg": 84, "fotos/retter/pasta/laksa.jpg": 85, "fotos/retter/v4/d-labskovs.jpg": 86, "fotos/retter/v7/k-tomatsalsa.jpg": 87, "fotos/retter/tacos.jpg": 88, "fotos/retter/v4/w-padseew.jpg": 89, "fotos/retter/v7/k-wraps-med-spicy-kylling.jpg": 90, "fotos/retter/v9/d-lagkage.jpg": 91, "fotos/retter/v3/p-udon-teriyaki.jpg": 92, "fotos/retter/pasta/fetapastasalat.jpg": 93, "fotos/retter/v40/fisk-karry.jpg": 94, "fotos/retter/v4/so-hvid.jpg": 95, "fotos/retter/v3/p-alla-norma.jpg": 96, "fotos/retter/shakshuka.jpg": 97, "fotos/retter/v9/d-paneretsvin.jpg": 98, "fotos/retter/v4/f-ostetoast.jpg": 99, "fotos/retter/v4/u-butterchicken.jpg": 100, "fotos/retter/pasta/gnocchisalvie.jpg": 101, "fotos/retter/v7/k-kyllinge-og-majssuppe.jpg": 102, "fotos/retter/havregrod.jpg": 103, "fotos/retter/v9/d-klejner.jpg": 104, "fotos/retter/quesadilla.jpg": 105, "fotos/retter/ny/aeggekagebroccoli.jpg": 106, "fotos/retter/v40/frugtsalat.jpg": 107, "fotos/retter/v9/d-bofsandwich.jpg": 108, "fotos/retter/v40/french-toast.jpg": 109, "fotos/retter/v7/k-gulashsuppe.jpg": 110, "fotos/retter/v9/d-rabarbergroed.jpg": 111, "fotos/retter/v9/bg-muslibarer.jpg": 112, "fotos/retter/v9/bg-pita.jpg": 113, "fotos/retter/v9/d-stegtesild.jpg": 114, "fotos/retter/v9/bg-marmorkage.jpg": 115, "fotos/retter/v7/k-asiatisk-salat-med-foraarsloeg.jpg": 116, "fotos/retter/v4/sm-kiwi.jpg": 117, "fotos/retter/pasta/citronpasta.jpg": 118, "fotos/retter/v4/f-aegris.jpg": 119, "fotos/retter/v9/bg-aebletaerte.jpg": 120, "fotos/retter/v4/s-tabbouleh.jpg": 121, "fotos/retter/v3/p-puttanesca.jpg": 122, "fotos/retter/v4/s-chana.jpg": 123, "fotos/retter/v7/k-ovnbagt-pastaret-med-hakket-oksekoed.jpg": 124, "fotos/retter/v7/k-culotte.jpg": 125, "fotos/retter/braendende-egen.jpg": 126, "fotos/retter/v9/bg-blondie.jpg": 127, "fotos/retter/v9/bg-havrekager.jpg": 128, "fotos/retter/v4/w-ingefaersvin.jpg": 129, "fotos/retter/v7/k-pulled-pork.jpg": 130, "fotos/retter/ny/kyllingbaade.jpg": 131, "fotos/retter/v3/p-onepot-chorizo.jpg": 132, "fotos/retter/v7/k-joedekager.jpg": 133, "fotos/retter/v9/std-frikadeller.jpg": 134, "fotos/retter/v4/w-broccolibeef.jpg": 135, "fotos/retter/v7/k-droemmekage.jpg": 136, "fotos/retter/v9/sm-skovbaer.jpg": 137, "fotos/retter/boller.jpg": 138, "fotos/retter/v4/d-kartoffelsuppe.jpg": 139, "fotos/retter/v7/k-enchiladas-pulled-pork.jpg": 140, "fotos/retter/v9/bg-franskbroed.jpg": 141, "fotos/retter/pasta/kodboller.jpg": 142, "fotos/retter/pasta/gnocchitomat.jpg": 143, "fotos/retter/v9/bg-rabarberkage.jpg": 144, "fotos/retter/omelet.jpg": 145, "fotos/retter/v4/f-tomatsuppe.jpg": 146, "fotos/retter/v9/p-tagliatelle-laks.jpg": 147, "fotos/retter/v9/so-tomat.jpg": 148, "fotos/retter/spaghetti.jpg": 149, "fotos/retter/v7/k-shepherd-s-pie.jpg": 150, "fotos/retter/pasta/broccolipasta.jpg": 151, "fotos/retter/v4/u-poke.jpg": 152, "fotos/retter/v9/d-kylling.jpg": 153, "fotos/retter/chilicon.jpg": 154, "fotos/retter/pasta/japchae.jpg": 155, "fotos/retter/v9/d-hvidkaal.jpg": 156, "fotos/retter/v4/u-kebab.jpg": 157, "fotos/retter/v7/k-kylling-i-karry-med-kokosmaelk.jpg": 158, "fotos/retter/v7/k-general-tso-s-kylling.jpg": 159, "fotos/retter/millionbof.jpg": 160, "fotos/retter/v7/k-spansk-kartoffeltortilla.jpg": 161, "fotos/retter/falafel.jpg": 162, "fotos/retter/v9/bg-banankage.jpg": 163, "fotos/retter/v7/k-risotto-med-svampe-og-parmesan.jpg": 164, "fotos/retter/v4/d-hoensesalat.jpg": 165, "fotos/retter/v7/k-mormors-sild.jpg": 166, "fotos/retter/v4/w-loegokse.jpg": 167, "fotos/retter/v4/u-fajitas.jpg": 168, "fotos/retter/v9/std-biksemad.jpg": 169, "fotos/retter/v7/k-surkaal-med-poelser-sauerkraut.jpg": 170, "fotos/retter/v7/k-and-i-roed-karry.jpg": 171, "fotos/retter/v9/k-rosmarinkartofler.jpg": 172, "fotos/retter/v3/p-lomein-okse.jpg": 173, "fotos/retter/burger.jpg": 174, "fotos/retter/v7/k-teriyakikylling-i-wok.jpg": 175, "fotos/retter/stegtris.jpg": 176, "fotos/retter/pasta/skinkefad.jpg": 177, "fotos/retter/pasta/graeskar.jpg": 178, "fotos/retter/v9/d-aeblegroed.jpg": 179, "fotos/retter/taerte.jpg": 180, "fotos/retter/pasta/nudelsuppe.jpg": 181, "fotos/retter/v40/guacamole.jpg": 182, "fotos/retter/v40/peberkagehus.jpg": 183, "fotos/retter/v9/d-kalvelever.jpg": 184, "fotos/retter/v4/d-gullasch.jpg": 185, "fotos/retter/v7/k-cevapcici.jpg": 186, "fotos/retter/v7/k-roedbedeboeffer.jpg": 187, "fotos/retter/wraps.jpg": 188, "fotos/retter/pasta/tunpastasalat.jpg": 189, "fotos/retter/v4/w-rejeris.jpg": 190, "fotos/retter/v9/d-gullaschmos.jpg": 191, "fotos/retter/v4/f-bagtaeble.jpg": 192, "fotos/retter/v4/b-cookies.jpg": 193, "fotos/retter/v9/bg-foccacia.jpg": 194, "fotos/retter/v9/k-brunede-kartofler.jpg": 195, "fotos/retter/v3/p-pastasalat-karry.jpg": 196, "fotos/retter/v9/d-fiskesuppe.jpg": 197, "fotos/retter/v9/d-rejemad.jpg": 198, "fotos/retter/v9/w-groentris.jpg": 199, "fotos/retter/v4/b-scones.jpg": 200, "fotos/retter/biksemad.jpg": 201, "fotos/retter/v9/b-banan.jpg": 202, "fotos/retter/pesto.jpg": 203, "fotos/retter/pasta/ravioli.jpg": 204, "fotos/retter/carbonara.jpg": 205, "fotos/retter/pasta/boennepasta.jpg": 206, "fotos/retter/v4/d-farsbroed.jpg": 207, "fotos/retter/v4/b-muffins.jpg": 208, "fotos/retter/aeblecrumble.jpg": 209, "fotos/retter/v9/bg-noeddekage.jpg": 210, "fotos/retter/v4/d-fyldtpeber.jpg": 211, "fotos/retter/v4/w-rejer.jpg": 212, "fotos/retter/v9/bg-knaekbroed.jpg": 213, "fotos/retter/kyllingkarry.jpg": 214, "fotos/retter/pasta/oksenudler.jpg": 215, "fotos/retter/v4/w-yakisoba.jpg": 216, "fotos/retter/pasta/muslinger.jpg": 217, "fotos/retter/v4/w-teriyaki.jpg": 218, "fotos/retter/v4/f-smoerpasta.jpg": 219, "fotos/retter/v9/d-kartoffelsalat.jpg": 220, "fotos/retter/v4/w-krapao.jpg": 221, "fotos/retter/v4/d-stjerneskud.jpg": 222, "fotos/retter/v7/k-ayam-percik.jpg": 223, "fotos/retter/v7/k-kylling-med-pesto-og-parmaskinke.jpg": 224, "fotos/retter/v4/d-roedgroed.jpg": 225, "fotos/retter/v40/kyllingeburger.jpg": 226, "fotos/retter/v3/std-oellebroed.jpg": 227, "fotos/retter/v4/w-ananas.jpg": 228, "fotos/retter/v9/d-snobroed.jpg": 229, "fotos/retter/v4/b-klatkager.jpg": 230, "fotos/retter/v9/d-krebinet.jpg": 231, "fotos/retter/v9/bg-kanelstang.jpg": 232, "fotos/retter/v3/p-lasagnette-kylling.jpg": 233, "fotos/retter/v7/k-pasta-med-chorizo.jpg": 234, "fotos/retter/v7/k-coq-au-vin.jpg": 235, "fotos/retter/v9/d-aebleskiver.jpg": 236, "fotos/retter/v40/fiskegratin.jpg": 237, "fotos/retter/v40/b2-kaalruller.jpg": 238, "fotos/retter/v4/b-brownies.jpg": 239, "fotos/retter/v9/bg-kokosmakroner.jpg": 240, "fotos/retter/v4/sm-mangolassi.jpg": 241, "fotos/retter/pasta/phoboi.jpg": 242, "fotos/retter/ny/hvidebonner.jpg": 243, "fotos/retter/pasta/peanut.jpg": 244, "fotos/retter/pasta/soltorret.jpg": 245, "fotos/retter/v7/k-kylling-teriyaki.jpg": 246, "fotos/retter/pasta/dandan.jpg": 247, "fotos/retter/v3/p-asparges-parma.jpg": 248, "fotos/retter/pasta/aertemynte.jpg": 249, "fotos/retter/ny/kikaertspinat.jpg": 250, "fotos/retter/v40/jm-leverpostej.jpg": 251, "fotos/retter/v3/p-valnoeddesovs.jpg": 252, "fotos/retter/v4/w-aegnudler.jpg": 253, "fotos/retter/v7/k-mac-and-cheese-med-bacon.jpg": 254, "fotos/retter/v9/d-poelserkartoffelsalat.jpg": 255, "fotos/retter/v9/s55-kaalfars.jpg": 256, "fotos/retter/v9/d-floedekartofler.jpg": 257, "fotos/retter/v4/d-aebleflaesk.jpg": 258, "fotos/retter/v3/p-artiskok-citron.jpg": 259, "fotos/retter/v40/b2-aeg-i-ovn.jpg": 260, "fotos/retter/v7/k-pasta-med-gorgonzola-og-bacon.jpg": 261, "fotos/retter/v9/d-leverpostej.jpg": 262, "fotos/retter/spejlaeg.jpg": 263, "fotos/retter/v7/k-barbecuesovs.jpg": 264, "fotos/retter/v40/ovnpoelser.jpg": 265, "fotos/retter/v9/bg-poelsehorn.jpg": 266, "fotos/retter/pasta/ostesovs.jpg": 267, "fotos/retter/v3/std-aeggekage.jpg": 268, "fotos/retter/v7/k-chili-con-carne-klassisk.jpg": 269, "fotos/retter/pasta/tortellini.jpg": 270, "fotos/retter/v9/bg-hotdogbroed.jpg": 271, "fotos/retter/v4/u-hotdog.jpg": 272, "fotos/retter/lasagne.jpg": 273, "fotos/retter/v9/bg-boller.jpg": 274, "fotos/retter/v4/f-roraeg.jpg": 275, "fotos/retter/v4/d-kartoffelmad.jpg": 276, "fotos/retter/pasta/squash.jpg": 277, "fotos/retter/v9/k-speltbroed.jpg": 278, "fotos/retter/v3/p-spaetzle.jpg": 279, "fotos/retter/pasta/soba.jpg": 280, "fotos/retter/v9/w-boenner.jpg": 281, "fotos/retter/v4/f-tomatpasta.jpg": 282, "fotos/retter/v7/k-rugbroed.jpg": 283, "fotos/retter/v40/b-forloren-hare.jpg": 284, "fotos/retter/v4/s-torsk.jpg": 285, "fotos/retter/v4/d-aeggesalat.jpg": 286, "fotos/retter/v3/p-linsebolognese.jpg": 287, "fotos/retter/v4/f-ovnkartofler.jpg": 288, "fotos/retter/v7/k-roastbeef.jpg": 289, "fotos/retter/pasta/orzofeta.jpg": 290, "fotos/retter/v4/b-pizzasnegle.jpg": 291, "fotos/retter/v4/b-bananbroed.jpg": 292, "fotos/retter/v3/p-blomkaal-bacon.jpg": 293, "fotos/retter/v4/d-koldskaal.jpg": 294, "fotos/retter/v7/k-roedkaal.jpg": 295, "fotos/retter/pasta/pestokylling.jpg": 296, "fotos/retter/pasta/aglio.jpg": 297, "fotos/retter/v4/d-toastaeg.jpg": 298, "fotos/retter/v7/k-kokosris.jpg": 299, "fotos/retter/v40/b2-banan-pandekager.jpg": 300, "fotos/retter/v4/d-medister.jpg": 301, "fotos/retter/v4/sm-blaabaer.jpg": 302, "fotos/retter/v9/bg-chokoladekage.jpg": 303, "fotos/retter/v4/w-tofu.jpg": 304, "fotos/retter/v40/b-brodsuppe.jpg": 305, "fotos/retter/v9/bg-vandbakkelser.jpg": 306, "fotos/retter/v9/d-kalvefrikasse.jpg": 307, "fotos/retter/v9/bg-chokomuffins.jpg": 308, "fotos/retter/pasta/vegelasagne.jpg": 309, "fotos/retter/v4/so-champignon.jpg": 310, "fotos/retter/v9/bg-grovboller.jpg": 311, "fotos/retter/v7/k-kibinai.jpg": 312, "fotos/retter/pasta/macncheese.jpg": 313, "fotos/retter/v7/k-grillet-kyllingebryst.jpg": 314, "fotos/retter/v40/laks-ovn.jpg": 315, "fotos/retter/v7/k-creme-brulee.jpg": 316, "fotos/retter/v9/s-byggotto.jpg": 317, "fotos/retter/pasta/alfredo.jpg": 318, "fotos/retter/v4/d-fiskefilet.jpg": 319, "fotos/retter/v3/p-cannelloni.jpg": 320, "fotos/retter/tunsalat.jpg": 321, "fotos/retter/pasta/linsepesto.jpg": 322, "fotos/retter/v9/d-koteletmos.jpg": 323, "fotos/retter/pasta/chowmeingroent.jpg": 324, "fotos/retter/v40/tzatziki.jpg": 325, "fotos/retter/v4/b-havregrynskugler.jpg": 326, "fotos/retter/v3/std-fiskefrikadeller.jpg": 327, "fotos/retter/pasta/yakisoba.jpg": 328, "fotos/retter/v9/d-romkugler.jpg": 329, "fotos/retter/v40/svampesuppe.jpg": 330, "fotos/retter/v4/b-gulerodskage.jpg": 331, "fotos/retter/v9/std-stegt-flaesk.jpg": 332, "fotos/retter/v4/s-hvidkaalssalat.jpg": 333, "fotos/retter/v3/p-ansjos-rasp.jpg": 334, "fotos/retter/v4/w-mongolsk.jpg": 335, "fotos/retter/v3/std-hakkeboef.jpg": 336, "fotos/retter/v4/w-kaal.jpg": 337, "fotos/retter/v4/f-aegrugbroed.jpg": 338, "fotos/retter/v9/bg-sandkage.jpg": 339, "fotos/retter/v40/jm-medister.jpg": 340, "fotos/retter/v4/d-makrelmad.jpg": 341, "fotos/retter/frikadeller.jpg": 342, "fotos/retter/v40/kartoffelsuppe-bacon.jpg": 343, "fotos/retter/kyllingpasta.jpg": 344, "fotos/retter/v4/sm-hindbaer.jpg": 345, "fotos/retter/v40/b2-chili-con-carne-billig.jpg": 346, "fotos/retter/v9/d-hindbaersnitter.jpg": 347, "fotos/retter/v3/p-avocadocreme.jpg": 348, "fotos/retter/v7/k-risotto-klassisk.jpg": 349, "fotos/retter/pasta/svampepasta.jpg": 350, "fotos/retter/v7/k-lasagne-fra-bunden.jpg": 351, "fotos/retter/ny/rugbrodaeg.jpg": 352, "fotos/retter/risengrod.jpg": 353, "fotos/retter/v7/k-oksekoed-i-oesterssauce-med-champignon-o.jpg": 354, "fotos/retter/v40/broccolisuppe.jpg": 355, "fotos/retter/v40/b-makaroni-ost.jpg": 356, "fotos/retter/v4/so-peber.jpg": 357, "fotos/retter/v4/b-boller.jpg": 358, "fotos/retter/v9/f-bananpandekager.jpg": 359, "fotos/retter/v4/s-overnight.jpg": 360, "fotos/retter/v40/kanelstjerner.jpg": 361, "fotos/retter/v3/p-groenkaal-valnoed.jpg": 362, "fotos/retter/v9/d-hoensekoedsuppe.jpg": 363, "fotos/retter/v3/p-lakselasagne.jpg": 364, "fotos/retter/ny/rodfrugter.jpg": 365, "fotos/retter/v3/p-orzo-kylling.jpg": 366, "fotos/retter/v4/sm-tropisk.jpg": 367, "fotos/retter/v9/w-ingefaer.jpg": 368, "fotos/retter/v9/f-kartoffelmos.jpg": 369, "fotos/retter/v4/sm-groen.jpg": 370, "fotos/retter/v40/waldorfsalat.jpg": 371, "fotos/retter/v40/pasta-bacon-fløde.jpg": 372, "fotos/retter/v4/f-osteomelet.jpg": 373, "fotos/retter/v7/k-citronfromage.jpg": 374, "fotos/retter/v9/bg-rundstykker.jpg": 375, "fotos/retter/v4/sm-gulerod.jpg": 376, "fotos/retter/pasta/chowmein.jpg": 377, "fotos/retter/v4/sm-peanut.jpg": 378, "fotos/retter/v4/so-persille.jpg": 379, "fotos/retter/v9/bg-finskbroed.jpg": 380, "fotos/retter/v7/k-bechamelsauce.jpg": 381, "fotos/retter/pasta/kyllingfad.jpg": 382, "fotos/retter/v7/k-baconrisotto.jpg": 383, "fotos/retter/v9/std-falafel-pita.jpg": 384, "fotos/retter/v40/vaniljekranse.jpg": 385, "fotos/retter/pasta/ramen.jpg": 386, "fotos/retter/v4/u-pariser.jpg": 387, "fotos/retter/v9/d-risalamande.jpg": 388, "fotos/retter/v9/bg-teboller.jpg": 389, "fotos/retter/pasta/khaosoi.jpg": 390, "fotos/retter/porresuppe.jpg": 391, "fotos/retter/v4/d-frikasse.jpg": 392, "fotos/retter/v4/s-blomkaalssuppe.jpg": 393, "fotos/retter/v4/sm-kakao.jpg": 394, "fotos/retter/v4/b-amerikanske.jpg": 395, "fotos/retter/v9/bg-cheesecake.jpg": 396, "fotos/retter/dhal.jpg": 397, "fotos/retter/v9/bg-marengs.jpg": 398, "fotos/retter/v40/chokomousse.jpg": 399, "fotos/retter/v4/so-brun.jpg": 400, "fotos/retter/v40/trifli.jpg": 401, "fotos/retter/v9/d-pebernoedder.jpg": 402, "fotos/retter/v40/aertesuppe.jpg": 403, "fotos/retter/pasta/tortellinisuppe.jpg": 404, "fotos/retter/v4/sm-jordbaer.jpg": 405};
var FLOTTE = ["p-bagt-feta", "d-flaeskesteg", "std-tortillapizza", "w-orange", "bg-fragilite", "s55-karbonader", "k-oksekoed-med-sesamfroe", "k-lynstegt-oksekoed-med-hvidloeg-og-peberf", "p-tun-tomat", "p-arrabbiata", "b-vafler", "p-bacon-aerter", "p-pastasalat-mozzarella", "s55-bagtekartofler", "w-cashew", "k-mexicansk-bolognese", "std-wok", "k-pizza-napoli", "p-chorizo-floedeost", "d-wienerschnitzel", "p-padthai-kylling", "n24-linsefrikadeller", "u-nachos", "std-chili-sin-carne", "std-linsesuppe", "w-sursoed", "w-mapo", "p-singapore", "s-linsesalat", "d-kartoffelpostej"];
function dagNr() { var d = new Date(); return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5) }
function flotteIdag(n) { var l = FLOTTE.map(function (id) { return D.opskrifter.find(function (o) { return o.id === id && o.foto }) }).filter(Boolean); if (!l.length) return []; var s = dagNr() % l.length, ud = []; for (var i = 0; i < Math.min(n, l.length); i++) ud.push(l[(s + i * 7) % l.length]); return ud }
function opStart() {
  if (opVis.q.trim() || opVis.kat) return '';
  var f = flotteIdag(7); if (!f.length) return '';
  var d = f[0], resten = f.slice(1);
  var tid = function (o) { return o.tid ? '⏱️ ' + o.tid + ' min' : '' };
  return `<button class="dagret" onclick="visOpskrift('${d.id}')" style="background-image:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.78)),url('${esc(d.foto)}')"><span class="dagmaerke">✨ Dagens ret</span><span class="dagnavn">${esc(d.navn)}</span><span class="dagtid">${tid(d)} · Tryk og se opskriften ›</span></button>
  <div class="flotte"><div class="flottet">😋 Lækre retter at prøve</div><div class="flotteg">${resten.map(function (o) { return `<button class="flk" onclick="visOpskrift('${o.id}')"><span class="flb" style="background-image:url('${esc(o.foto)}')"></span><span class="fln">${esc(o.navn)}</span>${o.tid ? `<span class="flt">⏱️ ${o.tid} min</span>` : ''}</button>` }).join('')}</div></div>
  <div class="flottet" style="margin-top:6px">📖 Alle opskrifter</div>`;
}
(function () {
  var gl = opListe;
  opListe = function () {
    var l = gl();
    if (!opVis.q.trim() && !opVis.kat) { var nk = D.opskrifter.length + ':' + l.length; if (opListe._k === nk && opListe._d === D) return opListe._l; }
    if (!opVis.q.trim() && !opVis.kat) l = l.slice().sort(function (a, b) { var LG = typeof FOTO_LIGNENDE === 'object' ? FOTO_LIGNENDE : {}, x = (a.foto in FOTO_RANG ? FOTO_RANG[a.foto] : (a.foto ? 500 : 9999)) + (LG[a.id] ? 1000 : 0), y = (b.foto in FOTO_RANG ? FOTO_RANG[b.foto] : (b.foto ? 500 : 9999)) + (LG[b.id] ? 1000 : 0); return x - y });
    if (!opVis.q.trim() && !opVis.kat) { opListe._k = D.opskrifter.length + ':' + l.length; opListe._d = D; opListe._l = l }
    return l;
  };
  var gt = opTegn;
  opTegn = function () { gt(); var e = document.getElementById('opstart'); if (e) e.innerHTML = opStart() };
  var gs = enkelteOpskrifter;
  enkelteOpskrifter = function () {
    var h = gs(), m = '<div class="ikf"><input id="opsoeg"', i = h.indexOf(m);
    if (i < 0) return h;
    var j = h.indexOf('</div>', i) + 6;
    return h.slice(0, j) + '<div id="opstart">' + opStart() + '</div>' + h.slice(j);
  };
  if (typeof SIDER === 'object' && SIDER.opskrifter) { var f = SIDER.opskrifter; SIDER.opskrifter = enkelteOpskrifter; for (var p in f) SIDER.opskrifter[p] = f[p] }
  var st = document.createElement('style');
  st.textContent = '.dagret{display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;width:100%;height:250px;border:0;border-radius:22px;padding:16px 18px;margin:0 0 14px;background:#333 center/cover;color:#fff;text-align:left;cursor:pointer;box-shadow:0 10px 28px rgba(0,0,0,.22);font:inherit}' +
    '.dagmaerke{background:#fff;color:#c2410c;font-weight:800;font-size:16px;border-radius:999px;padding:5px 12px;margin-bottom:auto}' +
    '.dagnavn{font-size:26px;font-weight:800;line-height:1.15;text-shadow:0 2px 8px rgba(0,0,0,.5)}.dagtid{font-size:15px;font-weight:600;opacity:.95;margin-top:4px}' +
    '.flottet{font-size:19px;font-weight:800;margin:0 0 10px}.flotte{margin-bottom:14px}' +
    '.flotteg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
    '.flk{border:0;border-radius:16px;background:var(--card);display:flex;flex-direction:column;align-items:stretch;padding:0;overflow:hidden;color:var(--txt);text-align:left;font:inherit;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.1)}' +
    '.flb{display:block;width:100%;aspect-ratio:4/3;background:#ddd center/cover}' +
    '.fln{display:block;padding:8px 10px 2px;font-size:16px;font-weight:800;line-height:1.2}' +
    '.flt{display:block;padding:0 10px 10px;font-size:15px;color:var(--muted)}' +
    '#opres>p.muted{display:none}';
  document.head.appendChild(st);
})();

// Ejeren 3.12.2026: »Del dem op i forskellige grupper – og det skal bare være flot.«
var OPGRUPPER = [
  ['kylling', '🍗', 'Kylling', function (o) { return /kylling/i.test(o.navn) && !/kage|bag/i.test(o.kat) }],
  ['kod', '🥩', 'Kød og fars', function (o) { return (o.kat === 'Kød & fars' && !/kylling/i.test(o.navn)) }],
  ['fisk', '🐟', 'Fisk og skaldyr', function (o) { return o.kat === 'Fisk' || /laks|torsk|sej|rejer|tun\b|sild|makrel|rødspætte|fisk/i.test(o.navn) }],
  ['pasta', '🍝', 'Pasta', function (o) { return o.kat === 'Pasta & nudler' || /pasta|spaghetti|lasagne|makaroni|tagliatelle|gnocchi/i.test(o.navn) }],
  ['kina', '🥡', 'Kinesisk mad', function (o) { return o.kat === 'Kinesisk' || /kung pao|mapo|chow mein|kinesisk|sursød|sød og sur|wonton|dumpling|forårsrul|chop suey|lo mein|hoisin/i.test(o.navn) }],
  ['wok', '🥢', 'Wok og asiatisk', function (o) { return o.kat === 'Wok' || /karry|thai|teriyaki|nudler|sushi|curry/i.test(o.navn) }],
  ['supper', '🍲', 'Supper', function (o) { return o.kat === 'Supper' || /suppe/i.test(o.navn) }],
  ['ovn', '🔥', 'Ovnretter og gratiner', function (o) { return /i ovn|ovnbagt|ovnret|gratin|tærte|lasagne|i fad/i.test(o.navn) && !/kage/i.test(o.kat) }],
  ['salat', '🥗', 'Salater', function (o) { return /salat/i.test(o.navn) && !/kartoffelsalat med pølser/i.test(o.navn) }],
  ['vegetar', '🥕', 'Vegetar', function (o) { return (o.tags || []).indexOf('vegetar') >= 0 && !/Kage|Bagning|Julebag|Smoothies/.test(o.kat) }],
  ['billig', '💰', 'Billig mad', function (o) { return ((o.tags || []).indexOf('billig') >= 0 || (caPris(o, 2) > 0 && caPris(o, 2) <= 25)) && !/Julebag|Bagning|Smoothies|Sovser/.test(o.kat) }],
  ['hurtig', '⏱️', 'Hurtig mad', function (o) { return o.tid && o.tid <= 25 && !/Kage|Bagning|Julebag|Smoothies|Sovser/.test(o.kat) }],
  ['let', '💚', 'Slankemad', function (o) { return o.kat === 'Slankemad' || (o.tags || []).indexOf('let') >= 0 }],
  ['udensukker', '🚫', 'Uden sukker', function (o) { return udenSukker(o) }],
  // Ejeren 3.12.2026: »Anbring under lande Danmark som en af de første«
  ['dansk', '🇩🇰', 'Danmark', function (o) { return o.kat === 'Danske klassikere' || (o.tags || []).indexOf('dansk') >= 0 }],
  ['italien', '🇮🇹', 'Italien', function (o) { return /^(Italien)$/.test(o.kat || '') || /pasta|risotto|lasagne|pizza|bruschetta|carbonara|gnocchi|caprese|focaccia|saltimbocca|osso/i.test(o.navn) }],
  ['indien', '🇮🇳', 'Indien', function (o) { return /^(Indien)$/.test(o.kat || '') || /tikka|masala|dal\b|dhal|biryani|naan|paneer|raita|butter chicken|aloo/i.test(o.navn) }],
  ['thailand', '🇹🇭', 'Thailand', function (o) { return /^(Thailand)$/.test(o.kat || '') || /thai|pad thai|grøn karry|rød karry|tom kha|massaman|satay|larb/i.test(o.navn) }],
  ['japan', '🇯🇵', 'Japan', function (o) { return /^(Japan)$/.test(o.kat || '') || /sushi|ramen|teriyaki|miso|yakitori/i.test(o.navn) }],
  ['korea', '🇰🇷', 'Korea', function (o) { return /^(Korea)$/.test(o.kat || '') || /bibimbap|kimchi|korea/i.test(o.navn) }],
  ['vietnam', '🇻🇳', 'Vietnam', function (o) { return /^(Vietnam)$/.test(o.kat || '') || /pho\b|banh mi|vietnam/i.test(o.navn) }],
  ['graekenland', '🇬🇷', 'Grækenland', function (o) { return /^(Grækenland)$/.test(o.kat || '') || /græsk|moussaka|souvlaki|gyros|tzatziki|feta|spanakopita/i.test(o.navn) }],
  ['mellemoesten', '🧆', 'Mellemøsten', function (o) { return /^(Mellemøsten)$/.test(o.kat || '') || /falafel|hummus|shawarma|shakshuka|kofta|taboul|fattoush|mujaddara/i.test(o.navn) }],
  ['marokko', '🇲🇦', 'Marokko', function (o) { return /^(Marokko)$/.test(o.kat || '') || /tagine|couscous/i.test(o.navn) }],
  ['frankrig', '🇫🇷', 'Frankrig', function (o) { return /^(Frankrig)$/.test(o.kat || '') || /coq au vin|ratatouille|quiche|croque|bourguignon|crêpe/i.test(o.navn) }],
  ['spanien', '🇪🇸', 'Spanien', function (o) { return /^(Spanien)$/.test(o.kat || '') || /paella|tortilla española|gazpacho|albóndigas|patatas|spansk/i.test(o.navn) }],
  ['usa', '🇺🇸', 'USA', function (o) { return /^(USA)$/.test(o.kat || '') || /burger|mac and cheese|pulled|pancakes|hotdog|texas|bbq|nuggets|brownie/i.test(o.navn) }],
  ['tyskland', '🇩🇪', 'Tyskland', function (o) { return /^(Tyskland)$/.test(o.kat || '') || /schnitzel|currywurst|tysk/i.test(o.navn) }],
  ['norden', '🇸🇪', 'Norden (Sverige og Norge)', function (o) { return /^(Sverige|Norge)$/.test(o.kat || '') || /svensk|norsk/i.test(o.navn) }],
  ['polen', '🇵🇱', 'Polen', function (o) { return /^(Polen)$/.test(o.kat || '') || /pierogi|bigos/i.test(o.navn) }],
  ['england', '🇬🇧', 'England', function (o) { return /^(England)$/.test(o.kat || '') || /shepherd|fish pie|engelsk|fish and chips/i.test(o.navn) }],
  ['ungarn', '🇭🇺', 'Ungarn', function (o) { return /^(Ungarn)$/.test(o.kat || '') || /ungarsk|paprikash|gullasch/i.test(o.navn) }],
  ['latin', '🌎', 'Sydamerika og Caribien', function (o) { return /^(Brasilien|Peru|Caribien|Argentina)$/.test(o.kat || '') || /feijoada|ceviche|jerk|empanada|chimichurri/i.test(o.navn) }],
  ['tyrkiet', '🇹🇷', 'Tyrkiet', function (o) { return /^(Tyrkiet)$/.test(o.kat || '') || /tyrkisk|kebab|köfte|lahmacun|baklava/i.test(o.navn) }],
  ['portugal', '🇵🇹', 'Portugal', function (o) { return /^(Portugal)$/.test(o.kat || '') || /portugisisk|piri piri|bacalhau|pastéis/i.test(o.navn) }],
  ['indonesien', '🌴', 'Indonesien og Filippinerne', function (o) { return /^(Indonesien)$/.test(o.kat || '') || /nasi goreng|satay|rendang|gado|adobo|lumpia|laksa/i.test(o.navn) }],
  ['afrika', '🌍', 'Afrika', function (o) { return /^(Afrika)$/.test(o.kat || '') || /jollof|bobotie|koshari|afrikansk|etiopisk/i.test(o.navn) }],
  ['osteuropa', '🥟', 'Rusland og Østeuropa', function (o) { return /^(Østeuropa)$/.test(o.kat || '') || /borsjtj|stroganoff|pelmeni|blini|kiev/i.test(o.navn) }],
  ['mex', '🌮', 'Mexicansk og wraps', function (o) { return o.kat === 'Mexicansk & street food' }],
  ['born', '🍕', 'Børnenes favoritter', function (o) { return o.kat === 'Unges favoritter' || /pizza|burger|nuggets|pølsehorn|hotdog|pommes/i.test(o.navn) }],
  ['morgen', '🍳', 'Morgenmad og æg', function (o) { return o.kat === 'Æg & hurtigt' || o.kat === 'Ris, korn & grød' }],
  ['forret', '🥂', 'Forretter', function (o) { return o.kat === 'Forretter' || /forret|crostini|bruschetta|carpaccio|tartelet|rejecocktail|stjerneskud/i.test(o.navn) }],
  ['julemad', '🎄', 'Julemad', function (o) { return o.kat === 'Julemad' }],
  ['julebag', '🍪', 'Julebag og julekager', function (o) { return o.kat === 'Julebag' }],
  ['kager', '🎂', 'Kager og bagværk', function (o) { return o.kat === 'Bagning & kager' }],
  ['dessert', '🍮', 'Desserter', function (o) { return o.kat === 'Kage & dessert' }],
  ['smoothie', '🥤', 'Smoothies og sovser', function (o) { return o.kat === 'Smoothies' || o.kat === 'Sovser' }],
  ['fav', '⭐', 'Mine gemte', function (o) { return ((D.indstil && D.indstil.fav) || []).indexOf(o.id) >= 0 }],
  ['mine', '✏️', 'Mine egne', function (o) { return !erStd(o.id) }]
];
var OPG_FORETRUK = { kina: /forårsrul|kung pao|chow mein|appelsinkylling|sesam/i, dessert: /trifli|cheesecake|mousse|fromage|crumble|is/i,  kod: /bøf|hakkebøf|frikadelle|flæskesteg|kotelet|schnitzel|karbonade/i, fisk: /laks|rejer|torsk|fiskefrikadeller|rødspætte/i, ovn: /lasagne|gratin|tærte|i fad/i, salat: /salat/i, supper: /suppe/i, vegetar: /salat|falafel|hummus|grønt/i, billig: /frikadeller|boller|pasta|grød/i, dansk: /flæskesteg|frikadeller|stegt flæsk|æbleskiver/i, morgen: /pandekager|vafler|æg/i, born: /pizza|burger/i };
var OPG_FOTO = {}, OPG_ANTAL = {};
(function () { var st = document.createElement('style'); st.textContent = '.opglande{grid-column:1/-1;font-weight:800;font-size:18px;margin:10px 2px 0}'; document.head.appendChild(st) })();
function opgBeregn() {
  // Hurtigere med 20.000 opskrifter: regn kun grupperne ud igen, når opskrifterne ændrer sig
  var nk = D.opskrifter.length + ':' + (D.opskrifter[D.opskrifter.length - 1] || {}).id; if (opgBeregn._k === nk && opgBeregn._d === D) return; opgBeregn._k = nk; opgBeregn._d = D;
  OPG_FOTO = {}; OPG_ANTAL = {}; var brugt = {};
  var sorteret = D.opskrifter.filter(function (o) { return o.foto }).sort(function (a, b) { return (a.foto in FOTO_RANG ? FOTO_RANG[a.foto] : 999) - (b.foto in FOTO_RANG ? FOTO_RANG[b.foto] : 999) });
  OPGRUPPER.forEach(function (g) {
    OPG_ANTAL[g[0]] = D.opskrifter.filter(g[3]).length;
    var pf = OPG_FORETRUK[g[0]], f = null;
    if (pf) f = sorteret.find(function (o) { return pf.test(o.navn) && g[3](o) && !brugt[o.foto] });
    f = f || sorteret.find(function (o) { return g[3](o) && !brugt[o.foto] }) || sorteret.find(g[3]);
    if (f) { OPG_FOTO[g[0]] = f.foto; brugt[f.foto] = 1 }
  });
}
function opGruppe(k) { opVis.kat = '#g:' + k; opVis.q = ''; opVis.n = 30; vis(); var e = document.getElementById('opres'); if (e) setTimeout(function () { scrollTo(0, 0) }, 0) }
function opGrupperHtml() {
  opgBeregn();
  return `<div class="flottet">🍽️ Vælg en gruppe</div><div class="opgr">${OPGRUPPER.filter(function (g) { return OPG_ANTAL[g[0]] > 0 }).map(function (g) {
    var f = OPG_FOTO[g[0]];
    return (g[0] === 'dansk' ? '<div class="opglande">🌍 Lande</div>' : '') + `<button class="opgk ${f ? '' : 'ingen'}" onclick="opGruppe('${g[0]}')" ${f ? `style="background-image:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(0,0,0,.78)),url('${esc(f)}')"` : ''}><span class="opgi">${g[1]}</span><span class="opgn">${g[2]}</span><span class="opga">${OPG_ANTAL[g[0]]} ${OPG_ANTAL[g[0]] === 1 ? 'ret' : 'retter'}</span></button>`;
  }).join('')}</div>`;
}
(function () {
  var gl2 = opListe;
  opListe = function () {
    var k = opVis.kat || '';
    if (k.indexOf('#g:') === 0) {
      var g = OPGRUPPER.find(function (x) { return '#g:' + x[0] === k });
      var gem = opVis.kat; opVis.kat = ''; var l = gl2(); opVis.kat = gem;
      return g ? l.filter(g[3]) : l;
    }
    return gl2();
  };
  var gs2 = opStart;
  opStart = function () {
    var k = opVis.kat || '';
    if (k.indexOf('#g:') === 0) {
      var g = OPGRUPPER.find(function (x) { return '#g:' + x[0] === k }); if (!g) return '';
      opgBeregn(); var f = OPG_FOTO[g[0]];
      return `<div class="opgtop" ${f ? `style="background-image:linear-gradient(180deg,rgba(0,0,0,.15),rgba(0,0,0,.75)),url('${esc(f)}')"` : ''}><button class="opgtilbage" onclick="opVis.kat='';opVis.n=30;vis()">‹ Alle grupper</button><div class="opgtt">${g[1]} ${g[2]}</div><div class="opgtu">${OPG_ANTAL[g[0]]} retter</div></div>`;
    }
    if (opVis.q.trim() || opVis.kat) return '';
    var s = gs2();
    var i = s.indexOf('<div class="flotte">');
    return i < 0 ? s + opGrupperHtml() : s.slice(0, i) + opGrupperHtml() + s.slice(i);
  };
  var gs3 = enkelteOpskrifter;
  enkelteOpskrifter = function () {
    var h = gs3(), a = h.indexOf('</div><div id="opstart">'), b = h.indexOf('<div id="opres">');
    if (a < 0 || b < 0) return h;
    var c = h.indexOf('</div>', h.indexOf('<div id="opstart">')) ;
    // fjern de gamle små knapper (Julemad/Julebag/Vælg slags mad/chips) mellem opstart og opres – grupperne erstatter dem
    var slutStart = h.indexOf('<div id="opstart">');
    var startHtml = '<div id="opstart">' + opStart() + '</div>';
    return h.slice(0, slutStart) + startHtml + h.slice(b);
  };
  if (typeof SIDER === 'object' && SIDER.opskrifter) { var f = SIDER.opskrifter; SIDER.opskrifter = enkelteOpskrifter; for (var p in f) SIDER.opskrifter[p] = f[p] }
  var st = document.createElement('style');
  st.textContent = '.opgr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:16px}' +
    '.opgk{position:relative;aspect-ratio:4/3;border:0;border-radius:18px;background:#e7ddd3 center/cover;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:10px 12px;color:#fff;text-align:left;font:inherit;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.14);overflow:hidden}' +
    '.opgk.ingen{background:linear-gradient(150deg,#f97316,#c2410c)}' +
    '.opgi{position:absolute;top:8px;left:8px;width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.95);display:grid;place-items:center;font-size:20px;box-shadow:0 2px 6px rgba(0,0,0,.2)}' +
    '.opgn{font-size:17px;font-weight:800;line-height:1.15;text-shadow:0 1px 6px rgba(0,0,0,.6)}' +
    '.opga{font-size:15px;font-weight:600;opacity:.95;text-shadow:0 1px 4px rgba(0,0,0,.6)}' +
    '.opgtop{border-radius:22px;background:linear-gradient(150deg,#f97316,#c2410c) center/cover;color:#fff;padding:14px 16px 18px;margin:0 0 14px;min-height:150px;display:flex;flex-direction:column;justify-content:flex-end;box-shadow:0 8px 22px rgba(0,0,0,.18)}' +
    '.opgtilbage{align-self:flex-start;margin-bottom:auto;border:0;border-radius:999px;background:rgba(255,255,255,.95);color:#1f2937;font:inherit;font-weight:800;font-size:15px;padding:8px 14px;cursor:pointer}' +
    '.opgtt{font-size:26px;font-weight:800;text-shadow:0 2px 8px rgba(0,0,0,.5);margin-top:16px}.opgtu{font-size:15px;font-weight:600;opacity:.95}';
  document.head.appendChild(st);
})();

// ===== Nationalretter (ejeren 4.12.2026: »find nationalret til hvert land og skriv, det er dets nationalret«) =====
// [land, officiel?] – officiel = valgt eller anerkendt som nationalret; ellers »regnes ofte som«.
var NATIONALRET = {
  'std-stegt-flaesk': ['Danmarks', 1], 'n24-it2-pizza-margherita': ['Italiens', 0], 'n24-nat-khichdi': ['Indiens', 0], 'n24-th6-pad-thai': ['Thailands', 0],
  'n24-nat-maki-sushi': ['Japans', 0], 'n24-nat-kimchi': ['Koreas', 0], 'n24-vi4-pho-bo': ['Vietnams', 0], 'n24-gr3-moussaka': ['Grækenlands', 0],
  'n24-me2-kibbeh': ['Libanons', 0], 'n24-ma3-couscous-groent': ['Marokkos', 0], 'n24-nat-pot-au-feu': ['Frankrigs', 0], 'n24-es-paella': ['Spaniens', 0],
  'std-burgere': ['USA\'s', 0], 'n24-nat-sauerbraten': ['Tysklands', 0], 'n24-se3-kottbullar': ['Sveriges', 0], 'n24-no2-faarikal': ['Norges', 1],
  'n24-pl-pierogi': ['Polens', 0], 'n24-uk2-fish-chips': ['Englands', 0], 'n24-hu-gullasch-suppe': ['Ungarns', 0], 'n24-br-feijoada': ['Brasiliens', 0],
  'n24-pe-ceviche': ['Perus', 1], 'n24-nat-asado': ['Argentinas', 0], 'n24-tr-iskender': ['Tyrkiets (kebab)', 0], 'n24-pt-bacalhau': ['Portugals (bacalhau)', 0],
  'n24-id-nasi-goreng': ['Indonesiens', 1], 'n24-ph-adobo': ['Filippinernes', 0], 'n24-af-jollof': ['Nigerias og Ghanas', 0], 'n24-af-koshari': ['Egyptens', 0],
  'n24-af-bobotie': ['Sydafrikas', 0], 'n24-nat-doro-wat': ['Etiopiens', 0], 'n24-ru-borsjtj': ['Ukraines', 1], 'n24-ru-pelmeni': ['Ruslands', 0],
  'n24-mx8-pollo-mole': ['Mexicos (mole)', 0], 'n24-kin5-peking-pandekager': ['Kinas (pekingand)', 0]
};
function natTekst(id) { var n = NATIONALRET[id]; return n ? (n[1] ? '🏅 ' + n[0] + ' nationalret' : '🏅 Regnes ofte som ' + n[0] + ' nationalret') : '' }
(function () {
  var vo = visOpskrift;
  visOpskrift = function (oid, p) {
    vo(oid, p);
    var t = natTekst(oid), h = document.querySelector('#dlgin h2');
    if (t && h && !document.querySelector('#dlgin .natret')) h.insertAdjacentHTML('afterend', '<p class="natret" style="margin:2px 0 10px;font-weight:800;color:#b45309">' + t + '</p>');
  };
  var ol = opListe;
  opListe = function () {
    var l = ol();
    if ((opVis.kat || '').indexOf('#g:') === 0 && !opVis.q.trim()) l = l.filter(function (o) { return NATIONALRET[o.id] }).concat(l.filter(function (o) { return !NATIONALRET[o.id] }));
    return l;
  };
  var ok = opKort;
  opKort = function () {
    var h = ok();
    Object.keys(NATIONALRET).forEach(function (id) {
      var i = h.indexOf("visOpskrift('" + id + "')");
      if (i < 0) return;
      var j = h.indexOf('<span class="opn">', i);
      if (j > 0) h = h.slice(0, j) + '<span class="natm" style="display:block;font-size:15px;font-weight:800;color:#b45309;padding:6px 10px 0">🏅 Nationalret</span>' + h.slice(j);
    });
    return h;
  };
})();

// ===== Tydelig indkøbsliste (ejeren 4.12.2026: »mere tydeligt at man kan skrive en indkøbsliste og gemme den eller slette den eller fortryde«) =====
(function () {
  var gammel = enkeltIndkob;
  enkeltIndkob = function () {
    var h = gammel(), mangler = D.indkob.filter(function (x) { return !x.kobt }).length, alle = D.indkob.length, gemte = (D.gemteLister || []).length;
    // fjern de gamle små knapper – de samles i én tydelig bjælke
    h = h.replace(/<div class="ikknap">[\s\S]*?<\/div>/, '').replace(/<div class="ik2">[\s\S]*?<\/div>/, '');
    h = h.replace('<b>📋 Gemte lister</b></div>', '<b>📋 Dine gemte lister</b></div><p class="muted" style="margin:4px 0 0">Tryk »Hent« for at lægge en gemt liste på indkøbslisten igen.</p>').replace(/>Brug<\/button>/g, '>Hent</button>');
    var bjaelke = `<div class="card ikbar"><div class="ikbt"><b>📝 Din indkøbsliste</b><span class="muted">${alle ? alle + (alle === 1 ? ' vare' : ' varer') : 'Tom'}</span></div>
      <p class="muted" style="margin:2px 0 10px">${alle ? 'Skriv flere varer i feltet ovenfor. Gem listen, hvis du vil bruge den igen en anden gang.' : 'Skriv en vare i feltet ovenfor, og tryk »Tilføj«. Så kommer den på listen.'}</p>
      <div class="ikbk">
        <button class="ikbb gem" onclick="ikGemListe()" ${mangler ? '' : 'disabled'}><span>💾</span><b>Gem listen</b><small>til en anden gang</small></button>
        <button class="ikbb fort" onclick="fortrydSidste()" ${HIST.length ? '' : 'disabled'}><span>↩️</span><b>Fortryd</b><small>det sidste du gjorde</small></button>
        <button class="ikbb slet" onclick="ikSletAlt()" ${alle ? '' : 'disabled'}><span>🗑️</span><b>Slet listen</b><small>start forfra</small></button>
      </div>${gemte ? `<button class="l" style="width:100%;margin-top:10px;min-height:48px" onclick="var e=document.querySelector('.ikgemt');e&&e.scrollIntoView({behavior:'smooth'})">📋 ${gemte === 1 ? 'Se din gemte liste' : 'Se dine ' + gemte + ' gemte lister'}</button>` : ''}</div>`;
    var m = '<div class="card"><div class="ebt"><b>🛒 Mangler</b>', i = h.indexOf(m), hk = hurtigKort(D.indkob.filter(function (x) { return !x.kobt })), j = hk ? h.indexOf(hk) : -1;
    var pos = j >= 0 && (i < 0 || j < i) ? j : i;
    h = pos >= 0 ? h.slice(0, pos) + bjaelke + h.slice(pos) : h + bjaelke;
    h = h.replace('<div class="card"><div class="ebt"><b>📋 Dine gemte lister', '<div class="card ikgemt"><div class="ebt"><b>📋 Dine gemte lister');
    return h;
  };
  SIDER.indkob = enkeltIndkob;
  var gs = ikSletAlt;
  ikSletAlt = function () {
    if (!D.indkob.length) return;
    dlgin.innerHTML = '<h2>🗑️ Slet hele listen?</h2><p>Alle ' + D.indkob.length + ' varer bliver fjernet. Du kan fortryde bagefter.</p><div class="opbar"><button class="b" style="background:#dc2626" onclick="dlg.close();(function(){var s=snap();D.indkob=[];save();vis();toast(\'Listen er slettet\',fortrydTil(s))})()">Ja, slet listen</button><button class="l" onclick="dlg.close()">Nej, behold den</button></div>';
    if (!dlg.open) dlg.showModal();
  };
  var st = document.createElement('style');
  st.textContent = '.ikbar{border:2px solid #16a34a}.ikbt{display:flex;justify-content:space-between;align-items:baseline;font-size:20px}.ikbk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}' +
    '.ikbb{display:flex;flex-direction:column;align-items:center;gap:2px;min-height:96px;padding:10px 6px;border:0;border-radius:18px;font:inherit;cursor:pointer;color:#fff;text-align:center}.ikbb span{font-size:26px}.ikbb b{font-size:16px}.ikbb small{font-size:15px;opacity:.9}' +
    '.ikbb.gem{background:#16a34a}.ikbb.fort{background:#2563eb}.ikbb.slet{background:#dc2626}.ikbb:disabled{background:#d1d5db;color:#6b7280;cursor:default}';
  document.head.appendChild(st);
  if (typeof side !== 'undefined' && side === 'indkob') vis();
})();

// ===== Rigtige priser (ejeren 4.12.2026 skrev sine priser ind) =====
// [søgeord, pris for pakken, pakkens størrelse, enhed (g/ml/stk), vægt pr. stk i g]
var EJER_PRISER = [
  ['[a-zæøå]*bouillon|fond', 10, 10000, 'ml'], ['ægnudler|risnudler|nudler|glasnudler|udonnudler|ramennudler', 5, 250, 'g'],
  ['hvidløg', 4, 1, 'stk', 50, 10], ['forårsløg', 10, 1000, 'g', 25], ['rødløg', 10, 1000, 'g', 125], ['løg', 10, 1000, 'g', 125],
  ['gulerødder|gulerod', 10, 1000, 'g', 80], ['søde kartofler|sød kartoffel', 18, 2000, 'g', 300], ['kartofler|kartoffel', 18, 2000, 'g', 100],
  ['broccoli', 12, 1, 'stk', 400], ['blomkål', 18, 1, 'stk', 800], ['squash', 10, 1, 'stk', 300], ['porre', 7, 1, 'stk', 250], ['peberfrugt', 8, 1, 'stk', 180],
  ['spinat', 15, 200, 'g'], ['spidskål|hvidkål|kinakål', 15, 1, 'stk', 800], ['hjertesalat|salat', 7.5, 1, 'stk', 200], ['agurk', 8, 1, 'stk', 400],
  ['cherrytomater|tomater|tomat', 12, 250, 'g', 80], ['champignon|svampe', 15, 250, 'g'], ['citron', 4, 1, 'stk', 100], ['lime', 4, 1, 'stk', 70], ['ingefær', 5, 100, 'g', 100],
  ['grønne bønner', 12, 500, 'g'], ['ærter', 12, 500, 'g'], ['majs', 8, 1, 'stk', 340],
  ['kyllingelår|kyllingeoverlår|kyllingeunderlår', 65, 1000, 'g', 150], ['hakket kylling|kyllingebryst|kylling', 69, 1000, 'g', 150], ['hakket oksekød|hakket kød|hakket okse', 45, 500, 'g'],
  ['hakket svinekød|hakket svin|medister', 25, 500, 'g'], ['svinekød|svinemørbrad|mørbrad|nakke|kotelet', 35, 500, 'g', 150], ['oksekød|bøf|okse', 50, 400, 'g', 150],
  ['kalkun', 40, 500, 'g', 150], ['bacon', 10, 150, 'g'], ['stegeflæsk|flæskesteg|ribbensteg|flæsk', 35, 500, 'g', 100], ['pølser|pølse', 20, 8, 'stk'], ['laks', 60, 400, 'g', 125], ['torsk|sej|hvid fisk|fiskefilet|fisk', 45, 400, 'g', 125],
  ['rejer', 35, 300, 'g', 10], ['tun', 12, 1, 'stk'],
  ['madlavningsfløde', 12, 250, 'ml'], ['piskefløde|fløde', 15, 250, 'ml'], ['creme fraiche|cremefraiche', 12, 250, 'ml'], ['yoghurt|skyr', 15, 1000, 'ml'], ['mælk', 12, 1000, 'ml'],
  ['smør', 25, 250, 'g'], ['feta', 18, 150, 'g'], ['revet ost|mozzarella|parmesan|cheddar|ost', 20, 175, 'g'], ['æg', 22, 10, 'stk'],
  ['basmatiris|jasminris|grødris|risottoris|ris', 18, 1000, 'g'], ['pasta|spaghetti|makaroni|penne|tagliatelle|lasagneplader|fusilli', 8, 500, 'g'],
  ['bulgur', 15, 500, 'g'], ['couscous', 15, 500, 'g'], ['hvedemel|mel', 10, 1000, 'g'],
  ['hakkede tomater|flåede tomater', 7, 1, 'stk', 400], ['kokosmælk', 12, 1, 'stk', 400], ['kikærter', 8, 1, 'stk', 400], ['kidneybønner|sorte bønner|bønner', 8, 1, 'stk', 400],
  ['sojasovs|soja', 15, 500, 'ml'], ['tortillas|tortilla', 12, 8, 'stk'], ['pitabrød|burgerboller|pølsebrød|hotdogbrød', 15, 6, 'stk'], ['brød|baguette', 15, 1, 'stk'], ['tofu', 20, 400, 'g']
].map(function (r) { return { re: new RegExp('(^|[^a-zæøå])(' + r[0] + ')', 'i'), kr: r[1], str: r[2], enh: r[3], stk: r[4] || 0, perstk: r[5] || 0 } });
var SKAB_IKKE = /\b(salt|peber|olie|olivenolie|vand|krydderi|spidskommen|paprika|karry|oregano|timian|kanel|chili|laurbær|nelliker|kardemomme|muskat|allehånde|garam masala|gurkemeje|rosmarin|basilikum|persille|dild|purløg|koriander|mynte|eddike|sukker|honning|sennep|kulør|bagepulver|natron|vanilje|ketchup|grillspyd|cocktailpinde)\b/i;
function maengdeIGram(i, r) {
  var m = i.maengde, e = (i.enhed || '').toLowerCase(), n = String(i.navn || '');
  if (/^skive/i.test(n) && m != null && !e) return r.enh === 'stk' ? m / 20 / r.str : m * 20 / r.str;
  if (m == null) { var f = n.match(/^(½|¼|¾)\s/); m = f ? ({ '½': .5, '¼': .25, '¾': .75 })[f[1]] : 1; e = 'stk' }
  var x;
  if (e === 'g') x = m; else if (e === 'kg') x = m * 1000; else if (e === 'ml') x = m; else if (e === 'cl') x = m * 10; else if (e === 'dl') x = m * 100; else if (e === 'l') x = m * 1000;
  else if (e === 'spsk') x = m * 15; else if (e === 'tsk' || e === 'knsp') x = m * 5; else if (e === 'fed') return r.perstk ? m / r.perstk : m * .1; else x = null;
  if (r.enh === 'stk') { if (x == null) return m / r.str; return r.stk ? x / (r.stk * r.str) : m / r.str }
  if (x == null) return (r.stk ? m * r.stk : m * 100) / r.str;
  return x / r.str;
}
var PRIS_HUSK = {}, PRIS_ORD = {};
function prisRegel(n) { if (n in PRIS_ORD) return PRIS_ORD[n]; var r = null; for (var k = 0; k < EJER_PRISER.length; k++) if (EJER_PRISER[k].re.test(n)) { r = EJER_PRISER[k]; break } if (!r && !SKAB_IKKE.test(n)) { var c = typeof ikCaPris === 'function' ? ikCaPris({ navn: n, maengde: null }) : null; r = c ? { fast: c * 0.5 } : 0 } return (PRIS_ORD[n] = r || 0) }
function prisFraVarer(o) {
  if (!o || !o.ing) return 0;
  if (PRIS_HUSK[o.id] != null) return PRIS_HUSK[o.id];
  var sum = 0;
  o.ing.forEach(function (i) {
    var n = String(i.navn || i).toLowerCase().split(/,\s*\d| og \d/)[0], r = prisRegel(n);
    if (!r) return; if (r.fast) { sum += r.fast; return }
    var a = maengdeIGram(typeof i === 'string' ? parseIng(i) : i, r); if (a > 0) sum += Math.min(a, 6) * r.kr;
  });
  return (PRIS_HUSK[o.id] = Math.round(sum));
}
caPris = function (o, p) {
  try { var tot = prisFraVarer(o), por = o.portioner || 4; if (tot > 0) return Math.max(1, Math.round(tot * (p || 2) / por)); var v = typeof CA_PRIS === 'object' && CA_PRIS[o.id]; return v ? Math.round(v * (p || 2) / 2) : 0 } catch (e) { return 0 }
};

// ===== Bedre forklaringer i opskrifterne (ejeren 4.12.2026: »mangler forklaring hvordan man koger kartofler og ser hvornår de er færdige … meget bedre forklaring … og billeder af hvordan retten bliver lavet«) =====
// Under hvert trin, der bruger en grundteknik, kommer en boks: »📖 Sådan gør du« med en tegning, trin for trin og »Sådan ser du, at det er færdigt«.
var TEGN = {
  gryde: function (indhold, ekstra) { return '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><ellipse cx="110" cy="122" rx="80" ry="6" fill="#00000018"/><rect x="40" y="40" width="140" height="78" rx="12" fill="#9ca3af"/><rect x="30" y="36" width="160" height="12" rx="6" fill="#6b7280"/><rect x="16" y="50" width="26" height="8" rx="4" fill="#6b7280"/><rect x="178" y="50" width="26" height="8" rx="4" fill="#6b7280"/><rect x="48" y="54" width="124" height="56" rx="8" fill="#bfdbfe"/>' + indhold + '<path d="M70 30c4-8-4-12 0-20M110 30c4-8-4-12 0-20M150 30c4-8-4-12 0-20" stroke="#cbd5e1" stroke-width="4" fill="none" stroke-linecap="round"/>' + (ekstra || '') + '</svg>' },
  pande: function (indhold, ekstra) { return '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><ellipse cx="100" cy="120" rx="80" ry="6" fill="#00000018"/><ellipse cx="100" cy="88" rx="78" ry="28" fill="#374151"/><ellipse cx="100" cy="84" rx="68" ry="22" fill="#4b5563"/><rect x="170" y="78" width="48" height="10" rx="5" fill="#1f2937"/>' + indhold + (ekstra || '') + '</svg>' }
};
var KART = '<ellipse cx="80" cy="92" rx="16" ry="12" fill="#d4a373"/><ellipse cx="112" cy="96" rx="18" ry="12" fill="#e0b07a"/><ellipse cx="145" cy="90" rx="15" ry="11" fill="#d4a373"/><ellipse cx="96" cy="76" rx="14" ry="10" fill="#e9c08a"/><ellipse cx="130" cy="75" rx="15" ry="10" fill="#d4a373"/>';
var KNIV = '<g transform="rotate(-35 150 40)"><rect x="140" y="-10" width="8" height="70" rx="3" fill="#e5e7eb" stroke="#9ca3af"/><rect x="138" y="-34" width="12" height="28" rx="4" fill="#78350f"/></g><text x="8" y="20" font-size="13" font-weight="700" fill="#166534">Kniven glider let ind = færdig</text>';
var TEKNIKKER = [
  { re: /kog(?:e)? (?:\S+ )?kartofl|kartoflerne møre|kog kartoflerne|kogte kartofler|nye kartofler med persille|kog (?:de )?(?:små |nye )?kartofler/i, t: 'Sådan koger du kartofler', svg: TEGN.gryde(KART, KNIV),
    d: ['Skræl kartoflerne – eller skrub dem rene, hvis det er nye kartofler. Skær store kartofler over, så de er lige store. Så bliver de færdige samtidig.', 'Læg dem i en gryde, og hæld <b>koldt vand</b> på, så det lige dækker. Kom 1 tsk salt pr. liter vand i.', 'Læg låg på, og bring vandet i kog ved høj varme.', 'Når det koger, så skru ned til middel varme, og lad låget stå lidt på skrå, så det ikke koger over.', 'Kog små og nye kartofler i 12–15 min. Mellemstore skal have 15–20 min, og store skal have 20–25 min.'],
    f: 'Stik en tynd kniv eller en gaffel ind i den største kartoffel. <b>Glider kniven let ind, og glider kartoflen selv af kniven, er den færdig.</b> Mærker du modstand i midten, så kog 3–5 min mere. Hæld vandet fra, og lad kartoflerne dampe af i gryden 1 minut uden låg.' },
  { re: /kartoffelmos|mos (?:dem|kartoflerne)/i, t: 'Sådan laver du kartoffelmos', svg: TEGN.gryde('<path d="M56 96q54-30 108 0v14H56z" fill="#fde68a"/><rect x="104" y="20" width="10" height="60" rx="4" fill="#92400e"/>'),
    d: ['Kog kartoflerne helt møre (se ovenfor), og hæld vandet fra.', 'Varm mælken, før du kommer den i – kold mælk gør mosen kold og klistret.', 'Mos kartoflerne med en kartoffelmoser eller et piskeris, og rør mælk og smør i lidt ad gangen.', 'Brug ikke stavblender – så bliver mosen sej som lim.'],
    f: 'Mosen er færdig, når den er blød, luftig og uden klumper. Smag til med salt og evt. lidt muskat.' },
  { re: /kog (?:\S+ )?ris|ris(?:ene)? efter pakken|kog jasminris|kog basmatiris|servér med ris/i, t: 'Sådan koger du ris', svg: TEGN.gryde('<path d="M56 96q54-24 108 0v14H56z" fill="#f8fafc"/><g fill="#e5e7eb">' + Array.apply(null, Array(14)).map(function (x, i) { return '<ellipse cx="' + (66 + i * 7) + '" cy="' + (94 + (i % 3) * 4) + '" rx="3" ry="1.5"/>' }).join('') + '</g>'),
    d: ['Skyl risene i en sigte under koldt vand, til vandet er klart. Så klistrer de ikke.', 'Kom 1 del ris og 1½ del vand i en gryde (fx 3 dl ris og 4½ dl vand) med lidt salt.', 'Kog op ved høj varme. Skru derefter helt ned, og læg låg på.', 'Lad risene simre i 12 min uden at løfte låget. Tag gryden af varmen, og lad dem trække 5 min.'],
    f: 'Risene er færdige, når alt vandet er suget op, og der er små huller i overfladen. Smag et riskorn – det skal være mørt, men ikke grødet. Løsn dem med en gaffel.' },
  { re: /kog (?:\S+ )?(pasta|spaghetti|makaroni|nudler|penne|tagliatelle)|pastaen/i, t: 'Sådan koger du pasta og nudler', svg: TEGN.gryde('<g stroke="#fcd34d" stroke-width="3" fill="none"><path d="M60 100q20-20 40 0t40 0 20-10"/><path d="M58 90q24-18 48 0t50-4"/></g>'),
    d: ['Brug en stor gryde med masser af vand – ca. 1 liter pr. 100 g pasta.', 'Kog vandet op, og kom 1 spsk salt i. Kom pastaen i, og rør med det samme, så den ikke klistrer.', 'Kog uden låg i den tid, der står på pakken. Rør et par gange undervejs.', 'Gem en kop af kogevandet, før du hælder vandet fra – det er godt til sovsen.'],
    f: 'Smag på pastaen 1 minut før tiden. Den er færdig, når den er mør, men stadig har lidt bid i midten (»al dente«).' },
  { re: /frikadell|bøffer|hakkebøf|krebinet|karbonade|kødboller|kødkager|köttbullar|burger/i, t: 'Sådan steger du frikadeller og bøffer', svg: TEGN.pande('<ellipse cx="80" cy="82" rx="18" ry="10" fill="#7c2d12"/><ellipse cx="118" cy="86" rx="18" ry="10" fill="#92400e"/><ellipse cx="100" cy="72" rx="16" ry="9" fill="#7c2d12"/>', '<rect x="150" y="10" width="6" height="60" rx="3" fill="#ef4444"/><circle cx="153" cy="10" r="10" fill="#fff" stroke="#ef4444" stroke-width="3"/><text x="140" y="14" font-size="9" font-weight="700" fill="#b91c1c">75°</text>'),
    d: ['Rør farsen godt, og lad den hvile 15 min i køleskabet. Så holder den bedre sammen.', 'Form frikadellerne med en våd spiseske eller våde hænder.', 'Varm panden ved middel varme med smør eller olie, til smørret holder op med at bruse.', 'Steg 4–5 min på hver side. Vend dem kun én eller to gange, så de får en flot brun skorpe.'],
    f: 'Tryk let på midten – den skal føles fast. Skær én over: <b>den må ikke være rød eller lyserød indeni</b>, og saften skal være klar. Har du et stegetermometer, skal det vise 75 grader i midten.' },
  { re: /kylling|kalkun/i, t: 'Sådan ser du, at kylling og kalkun er færdige', svg: TEGN.pande('<path d="M60 84q20-26 60-12q30 10 20 20q-30 14-80-8z" fill="#f59e0b"/>', '<rect x="150" y="10" width="6" height="60" rx="3" fill="#ef4444"/><circle cx="153" cy="10" r="10" fill="#fff" stroke="#ef4444" stroke-width="3"/><text x="140" y="14" font-size="9" font-weight="700" fill="#b91c1c">75°</text>'),
    d: ['Tag kyllingen ud af køleskabet 15 min før, så den steger mere jævnt.', 'Dup den tør med køkkenrulle – så bliver den gylden og ikke grå.', 'Steg den ved middel til høj varme. Skru ned, hvis den bliver for mørk, før den er stegt igennem.'],
    f: 'Skær ind til midten af det tykkeste stykke: kødet skal være <b>hvidt hele vejen igennem – ikke lyserødt</b> – og saften skal være klar. Et stegetermometer skal vise 75 grader. Spis aldrig kylling, der ikke er stegt helt igennem.' },
  { re: /laks|torsk|sej|rødspætte|fisk|makrel/i, t: 'Sådan ser du, at fisken er færdig', svg: TEGN.pande('<path d="M58 84q40-24 84 0q-40 22-84 0z" fill="#fdba74"/><path d="M142 84l18-12v24z" fill="#fdba74"/><path d="M80 78v12M95 76v16M110 76v16M125 78v12" stroke="#fff" stroke-width="2"/>'),
    d: ['Dup fisken tør, og krydr den lige før den skal steges.', 'Steg den mest på den ene side (skindsiden, hvis den har skind), og vend den kun én gang.', 'Fisk bliver hurtigt tør – hellere et minut for lidt end for meget. Den steger lidt videre, når den er taget af panden.'],
    f: 'Tryk forsigtigt med en gaffel: fisken er færdig, når den <b>skifter fra blank til mat og hvid (eller lyserød for laks) og deler sig i flager</b>. Er den stadig blank og glasagtig i midten, så giv den 1–2 min mere.' },
  { re: /brun (?:\S+ )?(kød|kødet|oksekød|svinekød|lam)|brun(?:e)? kødet/i, t: 'Sådan bruner du kød', svg: TEGN.pande('<rect x="62" y="74" width="22" height="16" rx="4" fill="#7c2d12"/><rect x="92" y="78" width="22" height="16" rx="4" fill="#92400e"/><rect x="122" y="72" width="22" height="16" rx="4" fill="#7c2d12"/>'),
    d: ['Dup kødet tørt med køkkenrulle.', 'Varm panden eller gryden godt op med lidt olie – den skal være rigtig varm.', 'Brun kødet i små portioner. Kommer der for meget på én gang, koger det i sin egen saft og bliver gråt.', 'Lad stykkerne ligge stille 2–3 min, før du vender dem.'],
    f: 'Kødet er brunet, når det har en mørk, gyldenbrun stegeskorpe på alle sider. Det skal ikke være gennemstegt endnu – det simrer færdigt i gryden bagefter.' },
  { re: /sovs|opbagning|jævn/i, t: 'Sådan laver du en jævn sovs uden klumper', svg: TEGN.gryde('<path d="M56 98q54-22 108 0v12H56z" fill="#a16207"/><g transform="rotate(20 110 60)"><path d="M104 20v50M116 20v50" stroke="#6b7280" stroke-width="3"/><ellipse cx="110" cy="78" rx="12" ry="18" fill="none" stroke="#6b7280" stroke-width="3"/></g>'),
    d: ['Smelt smørret i en gryde, og rør melet i. Lad det boble 1 minut under omrøring.', 'Hæld væsken (mælk, bouillon eller fond) i <b>lidt ad gangen</b>, mens du pisker hele tiden med et piskeris.', 'Kog sovsen ved svag varme i 3–5 min, så den ikke smager af mel.', 'Smag til med salt og peber. Er den for tyk, så pisk lidt mere væske i.'],
    f: 'Sovsen er færdig, når den er blank og glat og <b>dækker bagsiden af en ske</b>. Har den klumper, så pisk den kraftigt eller si den.' },
  { re: /simr|kog .* under låg|lad (?:den|det|gryden) småkoge/i, t: 'Hvad betyder »simre«?', svg: TEGN.gryde('<path d="M56 98q54-22 108 0v12H56z" fill="#b45309"/><circle cx="80" cy="100" r="3" fill="#fde68a"/><circle cx="120" cy="96" r="2.5" fill="#fde68a"/><circle cx="140" cy="102" r="2" fill="#fde68a"/>'),
    d: ['At simre er at koge meget stille. Bring det først i kog, og skru så ned til lav varme.', 'Der skal kun komme små, rolige bobler op i ny og næ – ikke et kraftigt kog.', 'Rør i bunden en gang imellem, så intet brænder på.'],
    f: 'Gryderetten er færdig, når kødet er mørt (det falder fra hinanden, når du trykker med en gaffel), og grøntsagerne er bløde.' },
  { re: /kog (?:\S+ )?æg|æggene i \d|blødkogt|hårdkogt|kogte æg/i, t: 'Sådan koger du æg', svg: TEGN.gryde('<ellipse cx="88" cy="94" rx="12" ry="15" fill="#fff7ed"/><ellipse cx="118" cy="96" rx="12" ry="15" fill="#fff7ed"/><ellipse cx="146" cy="94" rx="11" ry="14" fill="#fff7ed"/>'),
    d: ['Kog vandet op først. Læg æggene forsigtigt ned med en ske.', 'Blødkogte: 6 min. Smilende (lidt blød blomme): 7–8 min. Hårdkogte: 9–10 min.', 'Hæld vandet fra, og kom koldt vand på med det samme. Så er de lettere at pille.'],
    f: 'Hårdkogte æg har en helt fast, lysegul blomme. Er blommen grå i kanten, er de kogt lidt for længe – de kan stadig sagtens spises.' },
  { re: /steg (?:\S+ )?løg|løgene bløde|bløde løg|svits/i, t: 'Sådan steger du løg', svg: TEGN.pande('<g fill="#fde68a" stroke="#d97706" stroke-width="1.5">' + Array.apply(null, Array(9)).map(function (x, i) { return '<path d="M' + (64 + i * 9) + ' ' + (78 + (i % 3) * 5) + 'q6-6 12 0" fill="none"/>' }).join('') + '</g>'),
    d: ['Pil løget, og hak det fint eller skær det i tynde skiver.', 'Varm lidt smør eller olie ved <b>middel varme</b> – ikke for varmt, så brænder løgene.', '»Svitse« betyder at stege løget blødt uden at det bliver brunt: 4–5 min.', 'Til bløde, brune løg (fx til hakkebøf) skal de have 15–20 min ved lav varme. Rør jævnligt.'],
    f: 'Svitsede løg er bløde, blanke og gennemsigtige. Brune løg er søde, bløde og gyldenbrune – ikke sorte.' },
  { re: /damp|kog (?:\S+ )?(broccoli|ærter|bønner|grønt|grøntsager|gulerødder)/i, t: 'Sådan koger eller damper du grøntsager', svg: TEGN.gryde('<g fill="#16a34a"><circle cx="86" cy="92" r="10"/><circle cx="100" cy="86" r="11"/><circle cx="116" cy="94" r="10"/></g><g fill="#f97316"><rect x="128" y="86" width="26" height="8" rx="4"/></g>'),
    d: ['Skær grøntsagerne i lige store stykker.', 'Kog dem i kogende vand med lidt salt – eller damp dem i en si over kogende vand med låg på.', 'Broccoli og sukkerærter: 3–4 min. Ærter og grønne bønner: 4–5 min. Gulerødder: 8–10 min.'],
    f: 'Grøntsagerne er færdige, når farven er klar og stærk, og de er møre, men stadig lidt sprøde. Bliver de blege og bløde, er de kogt for længe.' },
  { re: /bag (?:\S+ )?ved \d|ovnen|i ovn|bag i \d|tænd ovnen/i, t: 'Gode råd om ovnen', svg: '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><rect x="40" y="10" width="140" height="110" rx="10" fill="#4b5563"/><rect x="56" y="34" width="108" height="72" rx="6" fill="#fbbf24" opacity=".85"/><rect x="66" y="66" width="88" height="22" rx="4" fill="#92400e"/><circle cx="70" cy="22" r="5" fill="#e5e7eb"/><circle cx="90" cy="22" r="5" fill="#e5e7eb"/><text x="120" y="26" font-size="12" font-weight="700" fill="#fff">200°</text></svg>',
    d: ['Tænd altid ovnen 10–15 min før, så den er varm, når retten kommer ind.', 'Står der »varmluft«, så brug 20 grader mindre end ved almindelig over- og undervarme.', 'Sæt retten i midten af ovnen, medmindre der står andet.'],
    f: 'Kager er færdige, når du stikker en kødpind i midten, og den kommer <b>ren ud</b>. Gratiner er færdige, når de bobler i kanten og er gyldne ovenpå. Kød og kylling: brug et stegetermometer.' },
  { re: /hæve|hæver|efterhæve/i, t: 'Sådan hæver dejen', svg: '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><ellipse cx="70" cy="100" rx="40" ry="10" fill="#d1d5db"/><path d="M38 98q32-40 64 0z" fill="#fde68a"/><text x="104" y="80" font-size="22" fill="#6b7280">→</text><ellipse cx="170" cy="100" rx="40" ry="10" fill="#d1d5db"/><path d="M134 98q36-64 72 0z" fill="#fcd34d"/><text x="122" y="20" font-size="12" font-weight="700" fill="#166534">dobbelt så stor</text></svg>',
    d: ['Lun mælken eller vandet til ca. 37 grader – det skal føles lunkent på håndryggen, ikke varmt. For varm væske dræber gæren.', 'Dæk skålen med et viskestykke, og stil den et lunt sted uden træk.'],
    f: 'Dejen har hævet nok, når den er <b>dobbelt så stor</b>. Tryk en finger ned i den – bliver hullet stående, er den klar.' },
  { re: /blend/i, t: 'Sådan blender du suppe sikkert', svg: TEGN.gryde('<path d="M56 98q54-22 108 0v12H56z" fill="#fb923c"/><rect x="104" y="6" width="12" height="70" rx="5" fill="#374151"/>'),
    d: ['Tag gryden af varmen først.', 'Brug en stavblender direkte i gryden, og hold den helt nede i suppen, så det ikke sprøjter.', 'Bruger du en almindelig blender, så fyld den højst halvt op med varm suppe, og hold på låget med et viskestykke.'],
    f: 'Suppen er færdig, når den er helt glat. Er den for tyk, så rør lidt vand eller bouillon i.' }
];
function teknikHtml(t) {
  return '<details class="teknik"><summary>📖 ' + t.t + '</summary><div class="tkind">' + (t.svg || '') + '<ol>' + t.d.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ol><p class="tkf"><b>✅ Sådan ser du, at det er færdigt:</b> ' + t.f + '</p><p class="muted" style="font-size:15px;margin:6px 0 0">Tegningen viser fremgangsmåden – det er ikke et foto af netop denne ret.</p></div></details>';
}
(function () {
  var vo = visOpskrift;
  visOpskrift = function (oid, p) {
    vo(oid, p);
    var lis = document.querySelectorAll('#dlgin ol.trin > li'), brugt = {};
    if (!lis.length) return;
    lis.forEach(function (li) {
      if (li.querySelector('.teknik')) return;
      var txt = li.textContent, h = '';
      TEKNIKKER.forEach(function (t, i) { if (!brugt[i] && t.re.test(txt)) { brugt[i] = 1; h += teknikHtml(t) } });
      if (h) li.insertAdjacentHTML('beforeend', h);
    });
  };
  var st = document.createElement('style');
  st.textContent = '.teknik{margin:8px 0 4px;border:2px solid #fde68a;border-radius:14px;background:#fffbeb;color:#1f2937}.teknik summary{cursor:pointer;padding:10px 12px;font-weight:800;font-size:15px;list-style:none}.teknik summary::-webkit-details-marker{display:none}.teknik[open] summary{border-bottom:1px solid #fde68a}.tkind{padding:8px 12px 12px;font-size:15px;line-height:1.45}.tkind ol{margin:6px 0;padding-left:20px}.tkind li{margin:4px 0}.tksvg{display:block;width:100%;max-width:280px;margin:0 auto 6px;background:#fff;border-radius:12px}.tkf{background:#dcfce7;border-radius:10px;padding:8px 10px;margin:8px 0 0}';
  document.head.appendChild(st);
})();

// ===== Mad til fryseren (ejeren 4.12.2026: »råd til madplan – lav store mængder, frys ned og spar tid i hverdagen«) =====
var FRYS_RE = /gryde|suppe|kødsovs|bolognese|chili|lasagne|frikadelle|kødboller|karbonade|gullasch|karry|curry|tagine|stroganoff|frikassé|labskovs|boller i|pastitsio|moussaka|gratin|bøffer|burgerbøf|boller\b|brød|bolle|kage|muffins|pizzasnegle|tærte|grød|bønnegryde|dal\b|kikærtegryde|biksemad|farsbrød|forloren hare/i;
var FRYS_IKKE = /salat|sushi|ceviche|smørrebrød|rugbrødsbid|smoothie|koldskål|tartar|carpaccio|fyldte æg|gravad|is\b|parfait|mousse|panna cotta|trifli|røræg|omelet|spejlæg|pandekager/i;
function kanFryses(o) { return FRYS_RE.test(o.navn) && !FRYS_IKKE.test(o.navn) }
function frysMdr(o) { return /brød|bolle|kage|muffins|snegle/i.test(o.navn) ? 3 : /suppe|gryde|kødsovs|bolognese|chili|karry|curry|gullasch|dal\b/i.test(o.navn) ? 3 : 2 }
function frysKort() {
  return `<details class="card frysk"><summary><span style="font-size:26px">❄️</span> <b>Lav mad til fryseren – og spar tid i hverdagen</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Tryk for at læse rådene</span></summary>
  <div class="frysind">
  <h4>💡 Idéen</h4><p>Lav dobbelt eller tredobbelt portion, når du alligevel laver mad. Spis én portion, og frys resten ned. Så har du færdige aftensmåltider på travle dage – du skal bare tage dem op og varme dem.</p>
  <h4>🗓️ Sådan gør du en »storkogedag«</h4><ol><li>Vælg 2–3 retter, der kan fryses (fx en gryderet, en kødsovs og en suppe).</li><li>Køb ind til det hele på én gang – store pakker er tit billigere.</li><li>Brug 2–3 timer en weekenddag. Mens den ene ret simrer, laver du den næste.</li><li>Fordel maden i portionsbokse (1, 2 eller 4 personer), så du kun tager op, hvad du skal bruge.</li></ol>
  <h4>🥶 Sådan fryser du rigtigt</h4><ul><li><b>Køl maden hurtigt ned</b>, før den kommer i fryseren – fx ved at fordele den i flade bokse og stille dem køligt. Lad den ikke stå fremme i mange timer.</li><li>Fyld boksene, men lad 1–2 cm være fri – maden udvider sig, når den fryser.</li><li><b>Skriv navn og dato</b> på låget med en tusch eller et stykke tape.</li><li>Flade poser fryser og tør hurtigere op end store klumper og fylder mindre.</li><li>De fleste retter holder sig bedst i fryseren i <b>2–3 måneder</b>. De kan godt spises senere, men smagen bliver dårligere.</li></ul>
  <h4>🔥 Sådan tør du op og varmer</h4><ul><li>Det bedste er at tage maden op <b>i køleskabet aftenen før</b>. Så er den tøet op til aftensmaden.</li><li>Har du glemt det, kan du varme den direkte fra frost i en gryde ved lav varme med låg på, eller i mikrobølgeovnen på optøning.</li><li>Varm maden, til den er <b>rygende varm hele vejen igennem</b> – også i midten. Rør undervejs.</li><li>Frys ikke mad, der er tøet op, ned igen.</li></ul>
  <h4>👍 Godt at fryse</h4><p>Gryderetter, supper, kødsovs, chili, karry, frikadeller, kødboller, lasagne, farsbrød, boller, brød, kager og muffins.</p>
  <h4>👎 Ikke så godt at fryse</h4><p>Salater, rå grøntsager som agurk og salat, kogte kartofler (bliver vandede – kartoffelmos går fint), cremede sovse med meget mælk (kan skille), stegte æg og pasta, der er kogt helt mør. Kog hellere pasta og ris frisk den dag, du spiser.</p>
  <button class="b" style="width:100%;margin-top:10px" onclick="gaaTil('opskrifter');opGruppe('fryser')">❄️ Se retter, der er gode at fryse</button>
  </div></details>`;
}
(function () {
  if (typeof OPGRUPPER === 'object') OPGRUPPER.splice(OPGRUPPER.findIndex(function (g) { return g[0] === 'julemad' }), 0, ['fryser', '❄️', 'Gode at fryse ned', kanFryses]);
  var gm = enkelMadplan;
  enkelMadplan = function () {
    var h = gm(), k = frysKort(), i = h.lastIndexOf('</div>');
    return i > 0 ? h.slice(0, i) + k + h.slice(i) : h + k;
  };
  SIDER.madplan = enkelMadplan;
  var vo = visOpskrift;
  visOpskrift = function (oid, p) {
    vo(oid, p);
    var o = D.opskrifter.find(function (x) { return x.id === oid }), h = document.querySelector('#dlgin h2');
    if (o && h && kanFryses(o) && !document.querySelector('#dlgin .frysm')) h.insertAdjacentHTML('afterend', '<p class="frysm" style="margin:2px 0 8px;font-weight:700;color:#0369a1">❄️ Kan fryses i ca. ' + frysMdr(o) + ' måneder – lav gerne dobbelt portion</p>');
  };
  var st = document.createElement('style');
  st.textContent = '.frysk{border:2px solid #7dd3fc;background:#f0f9ff;margin-top:14px}.frysk summary{cursor:pointer;list-style:none;font-size:18px}.frysk summary::-webkit-details-marker{display:none}.frysind h4{margin:14px 0 4px;font-size:17px}.frysind p,.frysind li{font-size:16px;line-height:1.45}.frysind ol,.frysind ul{padding-left:20px;margin:4px 0}';
  document.head.appendChild(st);
  if (typeof side !== 'undefined' && side === 'madplan') vis();
})();

(function(){var st=document.createElement('style');st.textContent='.oppl{display:inline-flex;align-items:center;gap:8px}.oppin{width:72px;min-height:48px;font-size:22px;font-weight:800;text-align:center;border:2px solid var(--line,#ddd);border-radius:12px}';document.head.appendChild(st)})();

// ===== Airfryer og mikroovn (ejeren 4.12.2026: »hvordan man kan bruge airfryer og mikroovn mere«) =====
var AF_RE = /kartoffelbåde|pommes|ovnkartofler|kartofler i ovn|bagekartofler|søde kartofler|kylling|kyllingelår|kyllingevinger|nuggets|laks|torsk|sej|fisk|pølser|frikadelle|bøffer|krebinet|spyd|halloumi|tofu|kikærter|grøntsager|rodfrugter|blomkål|broccoli|rosenkål|squash|falafel|forårsruller|samosa|empanada|pizzasnegle|toast|quesadilla|bacon|schnitzel|kotelet|mørbrad|nachos/i;
var AF_IKKE = /gryde|suppe|lasagne|gratin|lagkage|kage|moussaka|pastitsio|tærte|grød|smoothie|salat|risotto|is\b|mousse|flæskesteg|ribbensteg|andesteg|gåsesteg|helstegt|kalkunbryst med|hel kylling|pot roast/i;
function airfryerTekst(o) {
  if (!AF_RE.test(o.navn) || AF_IKKE.test(o.navn)) return '';
  var t = (o.trin || []).join(' '), m = t.match(/(\d{3}) grader[^.]*?(\d{1,3})(?:–(\d{1,3}))? min/);
  if (!m) return '';
  var g = Math.max(160, Math.min(200, parseInt(m[1]) - 20)), min = Math.max(6, Math.round((parseInt(m[3] || m[2])) * 0.75));
  return '🍟 Kan laves i airfryer: ' + g + ' grader i ca. ' + min + ' min – vend eller ryst kurven halvvejs';
}
TEKNIKKER.push(
  { re: /bag (?:\S+ )?ved \d|i ovnen|tænd ovnen|bag dem|bag i \d/i, t: 'Brug airfryeren i stedet for ovnen', svg: '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><rect x="60" y="8" width="100" height="112" rx="22" fill="#374151"/><rect x="72" y="62" width="76" height="46" rx="10" fill="#1f2937"/><rect x="94" y="82" width="32" height="8" rx="4" fill="#9ca3af"/><circle cx="110" cy="34" r="14" fill="#111827" stroke="#9ca3af" stroke-width="3"/><text x="96" y="39" font-size="11" font-weight="700" fill="#fbbf24">180°</text></svg>',
    d: ['Airfryeren er en lille, kraftig varmluftsovn. Den bliver hurtigt varm og bruger mindre strøm end den store ovn, når der er tale om små portioner.', 'Brug <b>20 grader mindre</b> end der står i opskriften, og regn med ca. <b>en fjerdedel kortere tid</b>.', 'Fyld ikke kurven helt – der skal kunne komme luft rundt om maden. Lav hellere to omgange.', 'Ryst kurven eller vend maden halvvejs, så det bliver sprødt over det hele.', 'En smule olie (1 tsk) giver sprødere kartofler og grøntsager.'],
    f: 'Maden er færdig, når den er gylden og sprød udenpå. Kød, kylling og fisk skal være stegt helt igennem – se boksen om kød eller fisk. Gryderetter, supper og store kager egner sig ikke til airfryer.' },
  { re: /kog (?:\S+ )?(kartofl|broccoli|ærter|bønner|grøntsager|gulerødder)|damp|varm (?:op|igennem)|smelt|grød|havregryn og mælk|tø op|optø/i, t: 'Brug mikroovnen og spar tid', svg: '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><rect x="24" y="16" width="172" height="100" rx="12" fill="#4b5563"/><rect x="36" y="28" width="116" height="76" rx="8" fill="#fef3c7"/><ellipse cx="94" cy="86" rx="38" ry="8" fill="#d1d5db"/><path d="M76 82q18-26 36 0z" fill="#16a34a"/><rect x="160" y="34" width="26" height="10" rx="3" fill="#111827"/><circle cx="173" cy="62" r="7" fill="#9ca3af"/><circle cx="173" cy="84" r="7" fill="#9ca3af"/></svg>',
    d: ['<b>Grøntsager:</b> Kom dem i en skål med 2 spsk vand og låg eller en tallerken over. Broccoli, ærter og bønner: 3–4 min på fuld styrke. Gulerødder i skiver: 5–6 min.', '<b>Kartofler:</b> Prik bagekartofler med en gaffel, og kør dem 8–10 min (2 stk), vend halvvejs. Små kartofler i en skål med lidt vand og låg: 7–9 min.', '<b>Havregrød:</b> 1 dl havregryn og 2 dl mælk i en stor skål: 2–3 min. Rør halvvejs, så den ikke koger over.', '<b>Smør og chokolade:</b> Smelt i korte omgange á 20–30 sek, og rør imellem.', '<b>Rester og frostmad:</b> Brug »optøning« først, og varm derefter på fuld styrke. Rør undervejs, og læg låg på, så maden ikke tørrer ud.', 'Brug kun skåle, der må komme i mikroovn – aldrig metal eller sølvpapir.'],
    f: 'Mad fra mikroovnen bliver varm ujævnt. Rør, og lad den stå 1 minut, før du spiser. Den skal være <b>rygende varm hele vejen igennem</b> – også i midten.' }
);
function afmKort() {
  return `<details class="card frysk afmk"><summary><span style="font-size:26px">🍟</span> <b>Airfryer og mikroovn – hurtigere og billigere</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Tryk for at se tider og gode råd</span></summary>
  <div class="frysind">
  <h4>🍟 Airfryer – tommelfingerregel</h4><p>Brug 20 grader mindre og ca. en fjerdedel kortere tid end i ovnen. Ryst kurven halvvejs, og fyld den ikke helt.</p>
  <table class="aft"><tr><th>Mad</th><th>Grader</th><th>Tid</th></tr>
  <tr><td>Pommes frites (frost)</td><td>200</td><td>15–18 min</td></tr><tr><td>Kartoffelbåde (rå)</td><td>190</td><td>20–25 min</td></tr><tr><td>Kyllingelår</td><td>190</td><td>22–25 min</td></tr><tr><td>Kyllingebryst</td><td>180</td><td>15–18 min</td></tr><tr><td>Laks</td><td>180</td><td>8–10 min</td></tr><tr><td>Frikadeller (færdige, opvarmning)</td><td>180</td><td>6–8 min</td></tr><tr><td>Pølser</td><td>180</td><td>8–10 min</td></tr><tr><td>Grøntsager i stykker</td><td>190</td><td>10–14 min</td></tr><tr><td>Rundstykker fra frost</td><td>170</td><td>5–7 min</td></tr></table>
  <h4>⚡ Mikroovn – tider ved fuld styrke</h4>
  <table class="aft"><tr><th>Mad</th><th>Tid</th></tr>
  <tr><td>Broccoli, ærter, bønner (med 2 spsk vand og låg)</td><td>3–4 min</td></tr><tr><td>2 bagekartofler (prikket)</td><td>8–10 min</td></tr><tr><td>Havregrød, 1 portion</td><td>2–3 min</td></tr><tr><td>Rester, 1 portion</td><td>2–3 min, rør halvvejs</td></tr><tr><td>Frossen portion gryderet</td><td>optøning 5 min + 3–4 min</td></tr><tr><td>Smelte smør eller chokolade</td><td>20–30 sek ad gangen</td></tr></table>
  <h4>💡 Spar tid i hverdagen</h4><ul><li>Tag en portion fra fryseren, og varm den i mikroovnen, mens du koger ris eller laver en salat.</li><li>Lav tilbehøret i airfryeren (kartoffelbåde eller grøntsager), mens kødet steger på panden.</li><li>Den store ovn er bedst til store fade, gratiner og kager – airfryer og mikroovn er bedst til små portioner.</li></ul>
  <p class="muted" style="font-size:15px">Tiderne er vejledende – maskiner er forskellige. Tjek altid, at kød, kylling og fisk er gennemstegt, og at opvarmet mad er rygende varm i midten.</p>
  <button class="b" style="width:100%;margin-top:10px" onclick="gaaTil('opskrifter');opGruppe('airfryer')">🍟 Se retter, der kan laves i airfryer</button>
  </div></details>`;
}
(function () {
  if (typeof OPGRUPPER === 'object') OPGRUPPER.splice(OPGRUPPER.findIndex(function (g) { return g[0] === 'fryser' }), 0, ['airfryer', '🍟', 'Kan laves i airfryer', function (o) { return !!airfryerTekst(o) }]);
  var gm = enkelMadplan;
  enkelMadplan = function () { var h = gm(), i = h.indexOf('<details class="card frysk">'); return i >= 0 ? h.slice(0, i) + afmKort() + h.slice(i) : h + afmKort() };
  SIDER.madplan = enkelMadplan;
  var vo = visOpskrift;
  visOpskrift = function (oid, p) {
    vo(oid, p);
    var o = D.opskrifter.find(function (x) { return x.id === oid }), h = document.querySelector('#dlgin h2'), t = o && airfryerTekst(o);
    if (t && h && !document.querySelector('#dlgin .afm')) h.insertAdjacentHTML('afterend', '<p class="afm" style="margin:2px 0 8px;font-weight:700;color:#b45309">' + t + '</p>');
  };
  var st = document.createElement('style');
  st.textContent = '.afmk{border-color:#fdba74;background:#fff7ed}.aft{width:100%;border-collapse:collapse;font-size:15px;margin:6px 0}.aft th,.aft td{text-align:left;padding:6px 4px;border-bottom:1px solid #fed7aa}.aft th{font-size:15px;color:#9a3412}';
  document.head.appendChild(st);
  if (typeof side !== 'undefined' && side === 'madplan') vis();
})();

// ===== Grill – kul og gas (ejeren 4.12.2026: »lave mad på grillen, kul eller gasgrill«) =====
var GRILL_RE = /spyd|grill|bøf|steak|asado|chimichurri|pølse|burger|kyllingelår|kyllingevinger|kyllingebryst|spareribs|koteletter|kotelet|nakke|mørbrad|lammekoteletter|laks|makrel|rejer|halloumi|majs|kofta|köfte|kebab|souvlaki|yakitori|satay|bulgogi|galbi|jerk|piri piri|tandoori|frikadelle/i;
var GRILL_IKKE = /gryde|suppe|gratin|lasagne|tærte|kage|grød|smoothie|mos\b|frikassé|stuvning|biksemad|pande\b|wok/i;
function kanGrilles(o) { return GRILL_RE.test(o.navn) && !GRILL_IKKE.test(o.navn) }
TEKNIKKER.push({ re: /grill|spyd|steg eller grill/i, t: 'Sådan griller du – kul eller gas', svg: '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><ellipse cx="110" cy="66" rx="80" ry="22" fill="#111827"/><g stroke="#9ca3af" stroke-width="3"><path d="M40 62h140M44 70h132M52 54h116"/></g><rect x="70" y="52" width="34" height="12" rx="5" fill="#7c2d12"/><rect x="116" y="56" width="40" height="10" rx="5" fill="#b45309"/><path d="M60 88l-14 36M160 88l14 36M110 88v36" stroke="#374151" stroke-width="6"/><path d="M80 34c6-10-4-14 2-24M130 34c6-10-4-14 2-24" stroke="#f97316" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
  d: ['<b>Kulgrill:</b> Tænd kullene (brug en grillstarter – aldrig sprit eller benzin). De er klar efter 20–30 min, når de er <b>grå og hvide udenpå</b> og ikke længere har flammer.', 'Lav to zoner: skub de fleste kul til den ene side. Den varme side er til at give stegeskorpe, den kølige side er til at stege færdigt uden at brænde.', '<b>Gasgrill:</b> Tænd alle brændere på høj, og luk låget i 10–15 min, så risten er varm. Skru derefter ned til den varme, opskriften skal bruge.', 'Børst risten ren, og smør den let med olie, så maden ikke sætter sig fast.', 'Vend maden med en grilltang – stik ikke i kødet med en gaffel, så løber saften ud.', 'Brug forskellige fade og tænger til råt og færdigt kød.'],
  f: 'Pølser, kylling og hakket kød skal være <b>stegt helt igennem</b>: ingen lyserød farve i midten og klar saft (kylling og hakket kød 75 grader). Bøffer kan spises rosa. Fisk er færdig, når den er mat og deler sig i flager. Bliver maden sort udenpå før den er færdig indeni, så flyt den til den kølige side og læg låg på.' });
function grillKort() {
  return `<details class="card frysk grk"><summary><span style="font-size:26px">🔥</span> <b>Mad på grillen – kul eller gas</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Tryk for at se tider og gode råd</span></summary>
  <div class="frysind">
  <h4>🔥 Kul eller gas?</h4><p><b>Kul</b> giver mest grillsmag, men tager 20–30 min at blive klar. <b>Gas</b> er klar på 10–15 min, og varmen er nem at styre – godt til hverdag.</p>
  <h4>🌡️ Sådan kender du varmen</h4><p>Hold hånden ca. 10 cm over risten: Kan du kun holde den der 2–3 sekunder, er det <b>høj varme</b>. 5–6 sekunder er <b>middel varme</b>. 8–10 sekunder er <b>lav varme</b>.</p>
  <table class="aft"><tr><th>Mad</th><th>Varme</th><th>Tid i alt</th></tr>
  <tr><td>Pølser</td><td>middel</td><td>8–10 min</td></tr><tr><td>Burgerbøffer</td><td>høj</td><td>8–10 min</td></tr><tr><td>Bøf, 2 cm (rosa)</td><td>høj</td><td>6–8 min</td></tr><tr><td>Kyllingebryst</td><td>middel</td><td>12–16 min</td></tr><tr><td>Kyllingelår med ben</td><td>middel, låg på</td><td>30–35 min</td></tr><tr><td>Spyd med kød</td><td>middel</td><td>10–12 min</td></tr><tr><td>Laks</td><td>middel</td><td>8–10 min</td></tr><tr><td>Rejer på spyd</td><td>høj</td><td>3–4 min</td></tr><tr><td>Majskolber</td><td>middel</td><td>12–15 min</td></tr><tr><td>Halloumi</td><td>høj</td><td>4–5 min</td></tr><tr><td>Grøntsager i skiver</td><td>middel</td><td>6–10 min</td></tr></table>
  <h4>✅ Gode råd</h4><ul><li>Tag kødet ud af køleskabet 20–30 min før, så det griller jævnt.</li><li>Kom ikke sød marinade (honning, barbecuesovs) på før de sidste 5 minutter – sukker brænder let.</li><li>Lad bøffer og koteletter hvile 5 min, før du skærer dem.</li><li>Brug et stegetermometer til kylling og hakket kød: 75 grader i midten.</li><li>Grill aldrig indendørs eller i en garage – røgen er farlig.</li></ul>
  <p class="muted" style="font-size:15px">Tiderne er vejledende – grill og vejr er forskellige.</p>
  <button class="b" style="width:100%;margin-top:10px" onclick="gaaTil('opskrifter');opGruppe('grill')">🔥 Se retter, der kan laves på grillen</button>
  </div></details>`;
}
(function () {
  if (typeof OPGRUPPER === 'object') OPGRUPPER.splice(OPGRUPPER.findIndex(function (g) { return g[0] === 'airfryer' }), 0, ['grill', '🔥', 'Mad på grillen', kanGrilles]);
  var gm = enkelMadplan;
  enkelMadplan = function () { var h = gm(), i = h.indexOf('<details class="card frysk afmk">'); return i >= 0 ? h.slice(0, i) + grillKort() + h.slice(i) : h + grillKort() };
  SIDER.madplan = enkelMadplan;
  var vo = visOpskrift;
  visOpskrift = function (oid, p) {
    vo(oid, p);
    var o = D.opskrifter.find(function (x) { return x.id === oid }), h = document.querySelector('#dlgin h2');
    if (o && h && kanGrilles(o) && !document.querySelector('#dlgin .grm')) h.insertAdjacentHTML('afterend', '<p class="grm" style="margin:2px 0 8px;font-weight:700;color:#b91c1c">🔥 Kan laves på grillen (kul eller gas) – se »Sådan griller du« i trinene</p>');
    if (o && kanGrilles(o)) { var ol = document.querySelector('#dlgin ol.trin'); if (ol && !ol.querySelector('.teknik[data-g]')) { var t = TEKNIKKER[TEKNIKKER.length - 1]; if (t.t.indexOf('griller') > 0 && !/griller du/.test(ol.textContent)) ol.insertAdjacentHTML('beforeend', '<li style="list-style:none">' + teknikHtml(t).replace('<details', '<details data-g="1"') + '</li>') } }
  };
  var st = document.createElement('style');
  st.textContent = '.grk{border-color:#fca5a5;background:#fef2f2}';
  document.head.appendChild(st);
  if (typeof side !== 'undefined' && side === 'madplan') vis();
})();

// ===== Syltning og agurkesalat (ejeren 4.12.2026: »der mangler agurkesalat og hvordan man sylter«) =====
TEKNIKKER.push({ re: /skoldede glas|rent glas|rene glas|lagen over|lage over/i, t: 'Sådan sylter du – rene glas og holdbarhed', svg: '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><rect x="70" y="26" width="80" height="94" rx="12" fill="#e0f2fe" stroke="#7dd3fc" stroke-width="3"/><rect x="66" y="14" width="88" height="16" rx="4" fill="#ef4444"/><g fill="#b91c1c" opacity=".85"><circle cx="92" cy="70" r="12"/><circle cx="122" cy="80" r="13"/><circle cx="100" cy="100" r="12"/><circle cx="128" cy="104" r="10"/></g><path d="M74 50h72" stroke="#fde68a" stroke-width="3"/></svg>',
  d: ['<b>Rene glas:</b> Vask glas og låg grundigt i varmt sæbevand. Skold dem med kogende vand – eller varm glassene i ovnen ved 120 grader i 15 min. Lad dem dryppe af på et rent viskestykke. Rør ikke indersiden med fingrene.', '<b>Lagen:</b> En almindelig sød lage er 2 dele eddike (5 %), 1 del vand og sukker efter smag. Kog den op, så sukkeret opløses.', 'Fyld grøntsagerne i glassene, og hæld den <b>kogende</b> lage over, så alt er dækket. Lad 1 cm være fri i toppen.', 'Skru låget på med det samme, mens det er varmt. Når glasset køler af, suger låget sig fast.', 'Skriv navn og dato på glasset.'],
  f: 'Glasset er lukket rigtigt, når låget er buet en smule indad og ikke »klikker«, når du trykker på det. Uåbnede glas holder typisk 3–6 måneder køligt og mørkt. Efter åbning skal de stå i køleskabet. <b>Smid indholdet ud, hvis det lugter forkert, er grumset, mugner eller bobler.</b> Hurtigt syltede ting (uden kogende lage) skal altid stå i køleskabet og holder 2–4 uger.' });
(function () {
  if (typeof OPGRUPPER === 'object') OPGRUPPER.splice(OPGRUPPER.findIndex(function (g) { return g[0] === 'grill' }), 0, ['sylt', '🫙', 'Syltning og agurkesalat', function (o) { return o.kat === 'Syltning' || /agurkesalat|syltet|syltede|asier|pickle|relish/i.test(o.navn) }]);
})();

// ===== Andre måder at lave mad på (ejeren 4.12.2026: »er der andre måder at lave mad på, så skriv om det«) =====
TEKNIKKER.push({ re: /simr|under låg i \d+ (?:time|timer|min)|grydesteg|gryde(?:ret)?/i, t: 'Lav den i slowcooker eller trykkoger', svg: '<svg viewBox="0 0 220 130" class="tksvg" aria-hidden="true"><rect x="30" y="40" width="70" height="70" rx="20" fill="#9ca3af"/><ellipse cx="65" cy="40" rx="38" ry="8" fill="#6b7280"/><rect x="40" y="96" width="50" height="8" rx="4" fill="#374151"/><text x="30" y="126" font-size="11" font-weight="700" fill="#374151">slowcooker</text><rect x="124" y="40" width="70" height="70" rx="14" fill="#d1d5db"/><rect x="120" y="30" width="78" height="16" rx="8" fill="#374151"/><rect x="150" y="60" width="18" height="12" rx="3" fill="#111827"/><text x="130" y="126" font-size="11" font-weight="700" fill="#374151">trykkoger</text></svg>',
  d: ['<b>Slowcooker:</b> Brun gerne kød og løg på panden først – det giver mere smag. Kom det hele i slowcookeren med lidt mindre væske end i opskriften (låget holder på dampen). Kog 6–8 timer på LOW eller 3–4 timer på HIGH. Perfekt til at starte om morgenen, så maden er klar, når I kommer hjem.', '<b>Trykkoger (fx Instant Pot):</b> Brun kødet i gryden på »sauté«. Kom væske i – mindst 2,5 dl, ellers kan den ikke komme op på tryk. Gryderetter med oksekød: 30–40 min under tryk. Kylling: 10–15 min. Lad trykket falde af sig selv i 10 min, før du åbner.', 'Åbn aldrig en trykkoger, før trykket er helt væk – følg vejledningen til din gryde.'],
  f: 'Gryderetten er færdig, når kødet er så mørt, at det falder fra hinanden med en gaffel. Er sovsen for tynd, så kog den ind uden låg til sidst.' });
function andreKort() {
  var afs = [
    ['🍲 Slowcooker', 'Gryderetter, supper, chili, pulled pork og grydesteg.', ['Kom ingredienserne i om morgenen – maden er klar om aftenen.', 'Brug lidt mindre væske end i en almindelig gryde.', '6–8 timer på LOW eller 3–4 timer på HIGH.', 'Løft ikke låget undervejs – hver gang mister den varme.']],
    ['⏱️ Trykkoger (fx Instant Pot)', 'Gryderetter, ris, bønner, kartofler, supper og bouillon – på en brøkdel af tiden.', ['Oksegryde på ca. 35 min i stedet for 2 timer.', 'Tørrede bønner uden udblødning på 30–40 min.', 'Der skal altid være mindst 2,5 dl væske i.', 'Åbn først, når trykket er helt væk.']],
    ['💧 Damp (dampindsats, bambuskurv eller dampovn)', 'Fisk, grøntsager, dumplings og kartofler – mad bevarer smag, farve og vitaminer.', ['Kom 2–3 cm vand i gryden, og sæt dampindsatsen over, så maden ikke rører vandet.', 'Læg låg på, og damp ved middel varme.', 'Broccoli 4–5 min, fisk 8–10 min, kartofler 20–25 min.']],
    ['🌡️ Sous vide (vandbad med fast temperatur)', 'Bøffer, kylling, laks og svinemørbrad, der bliver præcis lige stegt hele vejen igennem.', ['Kom kødet i en lufttæt pose, og læg den i vandbad med en sous vide-stav.', 'Fx oksebøf 54 grader i 1–2 timer, kyllingebryst 64 grader i 1½ time, laks 50 grader i 30 min.', 'Brun kødet på en meget varm pande 1 min på hver side bagefter.', 'Følg tider og temperaturer i vejledningen til din sous vide – især for kylling.']],
    ['🍳 Støbejernsgryde i ovnen', 'Grydesteg, coq au vin, gullasch og brød, der skal have lang, jævn varme.', ['Brun kødet i gryden på komfuret, kom væske i, og sæt den med låg i ovnen ved 150–160 grader.', '2–3 timer giver meget mørt kød.', 'Brug grydelapper – håndtagene bliver meget varme.']],
    ['🥢 Wok', 'Hurtige retter med kød, grøntsager og nudler.', ['Skær alt ud, før du tænder – det går stærkt.', 'Meget høj varme og lidt olie. Steg i små portioner.', 'Kød først, så grøntsager, så sovs til sidst.']],
    ['📄 I bagepapir (en papillote)', 'Fisk og kylling med grøntsager – saftigt og næsten ingen opvask.', ['Læg fisk og tynde grøntsager på bagepapir med citron og krydderurter.', 'Fold papiret til en lukket pakke.', 'Bag ved 200 grader i 15–20 min.']],
    ['🔥 Bål og Trangia (udendørs)', 'Snobrød, pølser, bålgryde, pandekager og fisk i sølvpapir på tur.', ['Lav mad over gløder – ikke over høje flammer.', 'Hold altid vand eller en spand sand klar, og sluk bålet helt bagefter.', 'Følg reglerne for bål, hvor du er – i tørre perioder kan det være forbudt.']],
    ['💨 Røgning', 'Laks, makrel, kylling og pølser med røgsmag.', ['Brug en rygeovn eller grill med låg og røgflis (fx bøg eller ellertræ).', 'Varmrøgning: 70–90 grader, fisk 20–40 min.', 'Gør det udendørs, og hold børn væk fra røgen.']],
    ['🍞 Langtidsbagt i ovn ved lav varme', 'Pulled pork, ribben og oksebryst, der bliver helt mørt.', ['80–120 grader i mange timer – fx svinenakke 10–12 timer ved 100 grader.', 'Pak kødet ind i folie eller brug et fad med låg, så det ikke tørrer ud.', 'Brug et stegetermometer: pulled pork er klar ved ca. 90 grader i midten.']]
  ];
  return `<details class="card frysk andk"><summary><span style="font-size:26px">🍽️</span> <b>Andre måder at lave mad på</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Slowcooker, trykkoger, damp, sous vide, wok, bål og mere</span></summary><div class="frysind">${afs.map(function (a) { return '<h4>' + a[0] + '</h4><p><b>Godt til:</b> ' + a[1] + '</p><ul>' + a[2].map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ul>' }).join('')}<p class="muted" style="font-size:15px">Tider og temperaturer er vejledende. Følg altid vejledningen til dit eget køkkengrej, og sørg for, at kød, kylling og fisk er stegt helt igennem.</p></div></details>`;
}
(function () {
  var gm = enkelMadplan;
  enkelMadplan = function () { var h = gm(), i = h.indexOf('<details class="card frysk">'); return i >= 0 ? h.slice(0, i) + andreKort() + h.slice(i) : h + andreKort() };
  SIDER.madplan = enkelMadplan;
  var st = document.createElement('style'); st.textContent = '.andk{border-color:#c4b5fd;background:#f5f3ff}'; document.head.appendChild(st);
  if (typeof side !== 'undefined' && side === 'madplan') vis();
})();

// ===== Stavekontrol overalt, hvor man kan skrive (ejeren 4.12.2026) =====
// Bruger telefonens egen danske stavekontrol: røde streger under forkerte ord og forslag til rettelser.
(function () {
  function saet(el) {
    if (!el || el.dataset.stav) return;
    var t = (el.getAttribute('type') || 'text').toLowerCase();
    if (el.tagName === 'INPUT' && !/^(text|search|)$/.test(t)) return;
    if (el.getAttribute('inputmode') === 'numeric' || el.getAttribute('inputmode') === 'decimal' || el.getAttribute('spellcheck') === 'false') return;
    if (/kode|pin|password|email/i.test((el.id || '') + ' ' + (el.name || '') + ' ' + (el.autocomplete || ''))) return;
    el.dataset.stav = '1';
    el.setAttribute('spellcheck', 'true'); el.setAttribute('lang', 'da');
    el.setAttribute('autocorrect', 'on'); if (!el.getAttribute('autocapitalize')) el.setAttribute('autocapitalize', 'sentences');
  }
  function alle(rod) { (rod || document).querySelectorAll('input, textarea, [contenteditable="true"]').forEach(saet) }
  alle();
  new MutationObserver(function (ml) { ml.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (/^(INPUT|TEXTAREA)$/.test(n.tagName)) saet(n); else alle(n) } }) }) }).observe(document.documentElement, { childList: true, subtree: true });
})();

// ===== Knive og slibning (ejeren 4.12.2026: »råd om hvilke knive der er bedst til hvad, og hvordan man sliber dem skarpe«) =====
function kniv(farve, blad) { return '<svg viewBox="0 0 220 44" class="knsvg" aria-hidden="true"><rect x="8" y="16" width="56" height="14" rx="6" fill="' + farve + '"/><circle cx="22" cy="23" r="2" fill="#e5e7eb"/><circle cx="48" cy="23" r="2" fill="#e5e7eb"/><path d="' + blad + '" fill="#d1d5db" stroke="#6b7280" stroke-width="1.5"/></svg>' }
function knivKort() {
  // Fotos (ejeren 4.12.2026: »find japanske knive foto – en ens knivserie i stedet for tegningerne – og en saks«)
  var kn = [
    ['gyuto', 'Gyuto – japansk kokkekniv (21–24 cm)', 'Din vigtigste kniv. Hakker løg og krydderurter, skærer kød, fisk, grøntsager og frugt. Har du kun råd til én god kniv, så vælg denne.'],
    ['santoku', 'Santoku – alt-mulig-kniv (16–18 cm)', 'Kortere og bredere end gyutoen. God til grøntsager, kød og fisk i tynde skiver – og rigtig god til små hænder.'],
    ['nakiri', 'Nakiri – grøntsagskniv (16–18 cm)', 'Lige æg og firkantet spids. Skærer kål, gulerødder, løg og agurk i helt tynde, lige skiver. Skal ikke bruges til ben eller frossen mad.'],
    ['yanagiba', 'Yanagiba – til fisk og tynde skiver (24–30 cm)', 'Lang og smal. Skærer laks, sushi og steg i pæne, tynde skiver i ét langt træk. Slebet på én side – kræver lidt øvelse.'],
    ['saks', 'Køkkensaks', 'Til krydderurter, bacon, pizza, kyllingevinger og emballage. Vælg en, der kan skilles ad, så den er nem at vaske.']
  ];
  return `<details class="card frysk knk"><summary><span style="font-size:26px">🔪</span> <b>Knive – hvilken til hvad, og hvordan du sliber dem</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Tryk for at læse</span></summary><div class="frysind">
  <h4>🇯🇵 Japanske knive – én serie</h4>
  <img class="knfoto" src="fotos/knive/serie.jpg" alt="Fire japanske knive i æsker: gyuto, yanagiba, santoku og nakiri" loading="lazy">
  ${kn.map(function (k) { return '<div class="knr"><img class="knfoto" src="fotos/knive/' + k[0] + '.jpg" alt="' + k[1] + '" loading="lazy"><p><b>' + k[1] + '</b><br>' + k[2] + '</p></div>' }).join('')}
  <h4>🔪 Andre gode knive</h4><ul><li><b>Urtekniv / skrælekniv (8–10 cm)</b> – til små opgaver i hånden: skrælle, rense og tage kernehuset ud af æbler.</li><li><b>Brødkniv med takker</b> – til brød, boller, kager og tomater. Takkerne kan ikke slibes på almindelig vis.</li><li><b>Filetkniv</b> – tynd og bøjelig til at tage fileter af fisk.</li><li><b>Udbeningskniv</b> – til at skære kød fra ben og skære kylling ud.</li></ul>
  <p class="muted" style="font-size:15px">Fotos af knivene: Benlisquare, CC BY-SA 4.0, Wikimedia Commons. Foto af saksen: Evan-Amos, fri brug (public domain), Wikimedia Commons.</p>
  <p><b>Godt at starte med:</b> en kokkekniv, en urtekniv og en brødkniv. Så kan du lave næsten alt.</p>
  <h4>🪨 Sådan holder du kniven skarp</h4>
  <p><b>1. Strygestål – før du bruger kniven</b></p><ul><li>Et strygestål sliber ikke, men retter æggen ud, så kniven skærer godt igen.</li><li>Hold stålet lodret med spidsen ned på et viskestykke.</li><li>Træk kniven ned langs stålet i en vinkel på ca. 15–20 grader (cirka som en tændstikæske under ryggen af kniven), fra hælen til spidsen.</li><li>Skift side hver gang: 5–6 strøg på hver side er nok.</li></ul>
  <p><b>2. Slibesten (vandsten) – når kniven er blevet sløv</b></p><ul><li>Læg stenen i vand i 10 min, til der ikke kommer flere bobler. Læg den på et fugtigt viskestykke, så den ikke glider.</li><li>Start med den grove side (fx 1000). Hold kniven i 15–20 grader, og træk hele æggen hen over stenen med let tryk.</li><li>Slib den ene side, til du kan mærke en lille »grat« (en ru kant) på den anden side hele vejen. Så slib den anden side.</li><li>Skift til den fine side (fx 3000–6000), og tag lettere strøg på skift for at gøre æggen glat.</li><li>Skyl og tør kniven bagefter.</li></ul>
  <p><b>3. Knivsliber med hjul</b> – nem og hurtig, men slider mere på kniven. Træk kniven igennem nogle gange uden at trykke hårdt.</p>
  <p><b>4. Professionel slibning</b> – 1–2 gange om året hos en isenkræmmer eller knivsliber er en god idé til de gode knive.</p>
  <h4>✅ Er kniven skarp?</h4><ul><li>Den skærer let gennem skrællen på en tomat uden at mase.</li><li>Den skærer et stykke papir i en ren linje uden at rive.</li></ul>
  <h4>🧼 Sådan passer du på dine knive</h4><ul><li>Vask dem i hånden, og tør dem med det samme – ikke i opvaskemaskinen.</li><li>Brug et skærebræt af træ eller plast – aldrig glas, sten eller porcelæn.</li><li>Opbevar dem på en magnetliste, i en knivblok eller med beskytter – ikke løst i en skuffe.</li></ul>
  <h4>⚠️ Sikkerhed</h4><ul><li>En skarp kniv er sikrere end en sløv – den glider ikke af.</li><li>Brug »klogrebet«: bøj fingerspidserne ind, så knoerne styrer kniven, og fingrene er væk fra æggen.</li><li>Prøv aldrig at gribe en kniv, der falder – træd et skridt tilbage.</li><li>Læg en knivs æg væk fra dig, og skær væk fra kroppen.</li></ul>
  </div></details>`;
}
(function () {
  var gm = enkelMadplan;
  enkelMadplan = function () { var h = gm(), i = h.indexOf('<details class="card frysk andk">'); return i >= 0 ? h.slice(0, i) + knivKort() + h.slice(i) : h + knivKort() };
  SIDER.madplan = enkelMadplan;
  var st = document.createElement('style'); st.textContent = '.knk{border-color:#94a3b8;background:#f8fafc}.knr{display:flex;flex-direction:column;gap:2px;margin:8px 0;padding:8px;background:#fff;border-radius:12px}.knr p{margin:0;font-size:16px}.knsvg{width:100%;max-width:260px;height:auto}.knfoto{display:block;width:100%;max-width:420px;border-radius:12px;margin:0 auto 6px}.knr .knfoto{aspect-ratio:16/7;object-fit:cover}'; document.head.appendChild(st);
  if (typeof side !== 'undefined' && side === 'madplan') vis();
})();

// Ejeren 4.12.2026: »man kan ikke komme tilbage, når man er inde i Hvad kan jeg lave« – en ret åbnet fra listen går tilbage til listen
(function () {
  var vo = visOpskrift;
  visOpskrift = function (oid, p) {
    if (document.getElementById('hartekst') && document.getElementById('dlg').open) window._tilbageTil = 'har';
    else if (!document.getElementById('dlg').open) window._tilbageTil = null;
    vo(oid, p);
    var b = document.querySelector('#dlgin .dlgtilbage');
    if (b && window._tilbageTil === 'har') b.textContent = '‹ Tilbage til listen';
  };
  document.getElementById('dlg') && document.getElementById('dlg').addEventListener('close', function () { window._tilbageTil = null });
})();

// ===== Køkkenskolen (ejeren 4.12.2026: »ryd op i Madplan« – rådene samlet ét sted) =====
function visKoekkenskole() {
  dlgin.innerHTML = '<h2>💡 Køkkenskolen</h2><p class="muted" style="margin-top:-4px">Gode råd i køkkenet. Tryk på et emne for at læse.</p>' +
    [grillKort(), afmKort(), andreKort(), knivKort(), frysKort()].join('');
  if (!dlg.open) dlg.showModal();
}
(function () {
  var gm = enkelMadplan;
  enkelMadplan = function () {
    var h = gm();
    // fjern de store råd-bokse fra Madplan – de ligger nu i Køkkenskolen
    h = h.replace(/<details class="card frysk[\s\S]*?<\/div><\/details>/g, '');
    var knap = '<button class="card ksknap" onclick="visKoekkenskole()"><span style="font-size:30px">💡</span><span><b>Køkkenskolen</b><br><span class="muted">Fryser, grill, airfryer, knive og andre gode råd</span></span><span style="font-size:24px">›</span></button>';
    var i = h.lastIndexOf('</div>');
    return i > 0 ? h.slice(0, i) + knap + h.slice(i) : h + knap;
  };
  SIDER.madplan = enkelMadplan;
  var gf = SIDER.forside;
  SIDER.forside = function () {
    var h = gf.apply(this, arguments);
    return h + '<button class="card ksknap" style="margin-top:12px" onclick="visKoekkenskole()"><span style="font-size:30px">💡</span><span><b>Køkkenskolen</b><br><span class="muted">Gode råd: fryser, grill, airfryer, knive og meget mere</span></span><span style="font-size:24px">›</span></button>';
  };
  var st = document.createElement('style');
  st.textContent = '.ksknap{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:2px solid #fde68a;background:#fffbeb;font:inherit;cursor:pointer;padding:14px 16px;border-radius:20px}.ksknap b{font-size:18px}#dlgin .frysk{margin-top:10px}';
  document.head.appendChild(st);
  if (typeof side !== 'undefined' && (side === 'madplan' || side === 'forside')) vis();
})();

// ===== Nemmere grupper (ejeren 4.12.2026) – delt op i afsnit, dine favoritter først, lande foldet sammen =====
(function () {
  var AFSNIT = [
    ['⭐ Dine retter', ['fav', 'mine'], true],
    ['🌍 Lande', ['dansk', 'italien', 'kina', 'indien', 'thailand', 'japan', 'korea', 'vietnam', 'graekenland', 'mellemoesten', 'marokko', 'frankrig', 'spanien', 'usa', 'mex', 'tyskland', 'norden', 'polen', 'england', 'ungarn', 'latin', 'tyrkiet', 'portugal', 'indonesien', 'afrika', 'osteuropa'], true],
    ['🍽️ Slags mad', ['kylling', 'kod', 'fisk', 'pasta', 'supper', 'ovn', 'salat', 'vegetar', 'wok', 'forret', 'morgen', 'born', 'smoothie'], true],
    ['💰 Billigt, hurtigt og sundt', ['billig', 'hurtig', 'let', 'udensukker'], true],
    ['🍰 Kager og desserter', ['kager', 'dessert'], true],
    ['🎄 Jul og særlige lejligheder', ['julemad', 'julebag'], false],
    ['🔥 Måder at lave mad på', ['grill', 'airfryer', 'fryser', 'sylt'], false]
  ];
  var gammel = opGrupperHtml;
  opGrupperHtml = function () {
    var h = gammel(), knap = {}, re = /<button class="opgk[\s\S]*?<\/button>/g, m;
    while ((m = re.exec(h))) { var k = (m[0].match(/opGruppe\('([^']+)'\)/) || [])[1]; if (k) knap[k] = m[0] }
    var brugt = {}, ud = '<div class="flottet">🍽️ Vælg en gruppe</div>';
    AFSNIT.forEach(function (a) {
      var kn = a[1].filter(function (k) { return knap[k] }); if (!kn.length) return;
      kn.forEach(function (k) { brugt[k] = 1 });
      ud += '<details class="opafs" ' + (a[2] ? 'open' : '') + '><summary>' + a[0] + ' <span class="muted">(' + kn.length + ')</span></summary><div class="opgr">' + kn.map(function (k) { return knap[k] }).join('') + '</div></details>';
    });
    var rest = Object.keys(knap).filter(function (k) { return !brugt[k] });
    if (rest.length) ud += '<details class="opafs"><summary>📚 Andet <span class="muted">(' + rest.length + ')</span></summary><div class="opgr">' + rest.map(function (k) { return knap[k] }).join('') + '</div></details>';
    return ud;
  };
  var st = document.createElement('style');
  st.textContent = '.opafs{margin:10px 0}.opafs>summary{cursor:pointer;list-style:none;font-weight:800;font-size:19px;padding:12px 14px;border-radius:16px;background:var(--card,#fff);box-shadow:0 1px 4px #0001;display:flex;justify-content:space-between;align-items:center}.opafs>summary::-webkit-details-marker{display:none}.opafs>summary::after{content:"›";font-size:24px;transition:transform .2s}.opafs[open]>summary::after{transform:rotate(90deg)}.opafs>.opgr{margin-top:10px}.opafs .opglande{display:none}';
  document.head.appendChild(st);
})();

// ===== »Hvad skal vi have i dag?« (ejeren 4.12.2026) – 3 forslag ud fra pris og tid, med ét tryk på madplanen =====
var IDAG = { maade: 'alle', nr: 0 };
function idagForslag() {
  var LG = typeof FOTO_LIGNENDE === 'object' ? FOTO_LIGNENDE : {};
  var l = D.opskrifter.filter(function (o) { return o.foto && !LG[o.id] && !/^v-/.test(o.id) && (o.tid || 30) <= (IDAG.maade === 'hurtig' ? 25 : 50) && !/Kage & dessert|Bagning|Julebag|Smoothies|Syltning|Sovser/.test(o.kat || '') });
  if (IDAG.maade === 'billig') l = l.filter(function (o) { var p = caPris(o, 2); return p > 0 && p <= 35 });
  if (IDAG.maade === 'let') l = l.filter(function (o) { return (o.tags || []).indexOf('let') >= 0 || o.kat === 'Slankemad' || /salat|suppe|fisk|laks|torsk/i.test(o.navn) });
  var dag = new Date(); var froe = dag.getFullYear() * 400 + dag.getMonth() * 32 + dag.getDate() + IDAG.nr * 7919;
  var ud = [], n = l.length; if (!n) return ud;
  for (var i = 0; ud.length < 3 && i < 50; i++) { var o = l[(froe * 2654435761 + i * 40503) % n | 0]; o = l[Math.abs(((froe + 1) * (i + 3) * 9301 + 49297) % n)]; if (ud.indexOf(o) < 0) ud.push(o) }
  return ud;
}
function idagIDag(oid) { var s = snap(); setPlan(iso(new Date()), 'opskrift', oid); vis(); toast('Sat på madplanen i dag 📅', fortrydTil(s)) }
function visIdag(maade) {
  if (maade) { IDAG.maade = maade; IDAG.nr = 0 }
  var f = idagForslag();
  dlgin.innerHTML = '<h2>🍽️ Hvad skal vi have i dag?</h2><div class="chips" style="margin:6px 0 10px">' +
    [['alle', '🎲 Overrask mig'], ['billig', '💰 Billigt'], ['hurtig', '⏱️ Hurtigt'], ['let', '🥗 Let']].map(function (c) { return '<button class="chip ' + (IDAG.maade === c[0] ? 'on' : '') + '" onclick="visIdag(\'' + c[0] + '\')">' + c[1] + '</button>' }).join('') + '</div>' +
    (f.length ? f.map(function (o) { var p = caPris(o, 2); return '<div class="idagk"><button class="idagf" style="background-image:url(\'' + esc(o.foto) + '\')" onclick="visOpskrift(\'' + o.id + '\')"></button><div class="idagt"><b>' + esc(o.navn) + '</b><span class="muted">' + (o.tid ? '⏱️ ' + o.tid + ' min' : '') + (p ? ' · 💰 ' + p + ' kr for 2' : '') + '</span><div class="idagb"><button class="l" onclick="visOpskrift(\'' + o.id + '\')">Se opskrift</button><button class="b" onclick="idagIDag(\'' + o.id + '\')">📅 Spis i dag</button></div></div></div>' }).join('') : '<p>Ingen retter passer – prøv en anden knap.</p>') +
    '<button class="l" style="width:100%;margin-top:10px;min-height:52px" onclick="IDAG.nr++;visIdag()">🔄 Vis 3 andre forslag</button>';
  if (!dlg.open) dlg.showModal();
}
(function () {
  var gf = SIDER.forside;
  SIDER.forside = function () {
    var h = gf.apply(this, arguments), knap = '<button class="idagknap" onclick="visIdag()"><span style="font-size:30px">🍽️</span><span><b>Hvad skal vi have i dag?</b><br><span>Få 3 forslag – billige og nemme</span></span><span style="font-size:26px">›</span></button>';
    var i = h.indexOf('<div class="tiles');
    return i >= 0 ? h.slice(0, i) + knap + h.slice(i) : knap + h;
  };
  var st = document.createElement('style');
  st.textContent = '.idagknap{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:0;font:inherit;cursor:pointer;padding:16px 18px;border-radius:22px;margin:12px 0;color:#fff;background:linear-gradient(135deg,#f97316,#e11d48);box-shadow:0 4px 14px #e11d4840}.idagknap b{font-size:20px}.idagknap span span{opacity:.95}' +
    '.idagk{display:flex;gap:12px;align-items:stretch;margin:10px 0;background:var(--card,#fff);border-radius:18px;padding:8px;box-shadow:0 1px 6px #0001}.idagf{flex:none;width:110px;border:0;border-radius:14px;background-size:cover;background-position:center;cursor:pointer}.idagt{display:flex;flex-direction:column;gap:4px;flex:1}.idagt b{font-size:17px;line-height:1.2}.idagb{display:flex;gap:6px;margin-top:4px}.idagb button{flex:1;min-height:44px;font-size:15px}';
  document.head.appendChild(st);
  if (typeof side !== 'undefined' && side === 'forside') vis();
})();

(function () { var vo = visOpskrift; visOpskrift = function (oid, p) { var fra = !!document.querySelector('#dlgin .idagk') && document.getElementById('dlg').open; if (fra) window._tilbageTil = 'idag'; vo(oid, p); var b = document.querySelector('#dlgin .dlgtilbage'); if (b && window._tilbageTil === 'idag') b.textContent = '‹ Tilbage til forslagene' } })();

// ===== Fotos i stedet for tegninger (ejeren 4.12.2026: »skift tegningerne ud med fotobilleder, der passer – og lav flere billeder«) =====
var TK_EGNE = {
  'fotos/teknik/kartofler.jpg': ['benjgibbs', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Boiled,_floury_potatoes_(5299865427).jpg'],
  'fotos/teknik/aeg.jpg': ['Wikisearcher', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Boiled_eggs,_increasing_in_boiling_time_from_left_to_right.jpg'],
  'fotos/teknik/ris.jpg': ['Calgary Reviews', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Cooked_white_rice.jpg'],
  'fotos/teknik/airfryer.jpg': ['Djsgmnd', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Airfryer.jpg'],
  'fotos/teknik/mikroovn.jpg': ['NeoMeesje', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Microwave_Kitchen.jpg'],
  'fotos/teknik/grill.jpg': ['AlphaLemur', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Charcoal_BBQ.jpg'],
  'fotos/teknik/slowcooker.jpg': ['Your Best Digs', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:6_quart_Crock_Pot_slow_cooker.jpg'],
  'fotos/teknik/sylt.jpg': ['Noah Sussman', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Jars_of_pickles.jpg'],
  'fotos/teknik/dej.jpg': ['Ruth Hartnup', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Craisin_bread_dough.jpg'],
  'fotos/teknik/slibning.jpg': ['Didriks', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Whetstone_Knife_Sharpening,_2015-(01).jpg'],
  'fotos/teknik/fryser.jpg': ['Shixart1985', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Bags_of_frozen_fruit_in_the_freezer.jpg']
};
var TK_FOTO = {
  'Sådan koger du kartofler': ['fotos/teknik/kartofler.jpg', 'Kogte kartofler – møre og lidt melede i kanten'],
  'Sådan laver du kartoffelmos': ['fotos/retter/v4/f-kartoffelmos.jpg', 'Færdig kartoffelmos – blød og uden klumper'],
  'Sådan koger du ris': ['fotos/teknik/ris.jpg', 'Færdigkogte ris – løse og møre'],
  'Sådan koger du pasta og nudler': ['fotos/retter/spaghetti.jpg', 'Kogt pasta med sovs'],
  'Sådan steger du frikadeller og bøffer': ['fotos/retter/v9/std-frikadeller.jpg', 'Færdigstegte frikadeller – brune udenpå'],
  'Sådan ser du, at kylling og kalkun er færdige': ['fotos/retter/v7/k-grillet-kyllingebryst.jpg', 'Færdigstegt kyllingebryst'],
  'Sådan ser du, at fisken er færdig': ['fotos/retter/v4/s-torsk.jpg', 'Færdig fisk – mat og hvid'],
  'Sådan bruner du kød': ['fotos/retter/v4/d-gullasch.jpg', 'Brunet kød, der har simret i gryden'],
  'Sådan laver du en jævn sovs uden klumper': ['fotos/retter/v4/so-brun.jpg', 'Jævn, blank brun sovs'],
  'Hvad betyder »simre«?': ['fotos/retter/v7/k-lammegryde.jpg', 'Gryderet, der har simret, til kødet er mørt'],
  'Sådan koger du æg': ['fotos/teknik/aeg.jpg', 'Fra venstre: blødkogt, smilende og hårdkogt æg'],
  'Sådan steger du løg': ['fotos/retter/v3/std-hakkeboef.jpg', 'Bløde, brune løg på hakkebøf'],
  'Sådan koger eller damper du grøntsager': ['fotos/retter/v4/w-broccolibeef.jpg', 'Broccoli med klar, grøn farve'],
  'Gode råd om ovnen': ['fotos/retter/v4/f-ovnkartofler.jpg', 'Ovnkartofler – gyldne og sprøde'],
  'Sådan hæver dejen': ['fotos/teknik/dej.jpg', 'Dej, der har hævet til dobbelt størrelse'],
  'Sådan blender du suppe sikkert': ['fotos/retter/v4/s-gulerodssuppe.jpg', 'Blendet suppe – helt glat'],
  'Brug airfryeren i stedet for ovnen': ['fotos/teknik/airfryer.jpg', 'Airfryer med kurven trukket ud'],
  'Brug mikroovnen og spar tid': ['fotos/teknik/mikroovn.jpg', 'Mikroovn i køkkenet'],
  'Sådan griller du – kul eller gas': ['fotos/teknik/grill.jpg', 'Kulgrill med gløder og pølser'],
  'Sådan sylter du – rene glas og holdbarhed': ['fotos/teknik/sylt.jpg', 'Syltede agurker i rene glas'],
  'Lav den i slowcooker eller trykkoger': ['fotos/teknik/slowcooker.jpg', 'Slowcooker på køkkenbordet']
};
function tkKredit(src) {
  var k = TK_EGNE[src] || (typeof FOTO_KILDE !== 'undefined' && FOTO_KILDE[src]);
  return k ? 'Foto: ' + k[0] + ' · ' + k[1] + ' · <a href="' + k[2] + '" target="_blank" rel="noopener">kilde</a>' : 'Foto: Wikimedia Commons';
}
function tkFotoHtml(src, tekst) {
  return '<figure class="tkfig"><img class="tkfoto" src="' + src + '" alt="' + tekst + '" loading="lazy"><figcaption>' + tekst + '<span>' + tkKredit(src) + '</span></figcaption></figure>';
}
(function () {
  var gl = teknikHtml;
  teknikHtml = function (t) {
    var f = TK_FOTO[t.t];
    if (!f) return gl(t);
    return gl(t).replace(t.svg || '§§', tkFotoHtml(f[0], f[1])).replace(/<p class="muted"[^>]*>Tegningen viser[^<]*<\/p>/, '');
  };
  function indsaet(navn, fotos, foer) {
    var g = window[navn]; if (typeof g !== 'function') return;
    window[navn] = function () {
      var h = g.apply(this, arguments), fh = '<div class="ksfotos">' + fotos.map(function (f) { return tkFotoHtml(f[0], f[1]) }).join('') + '</div>';
      var i = foer ? h.indexOf(foer) : -1;
      if (i >= 0) return h.slice(0, i) + fh + h.slice(i);
      return h.replace('<div class="frysind">', '<div class="frysind">' + fh);
    };
  }
  indsaet('grillKort', [['fotos/teknik/grill.jpg', 'Kulgrill: gløderne er klar, når de er dækket af hvid aske'], ['fotos/retter/v7/k-grillet-kyllingebryst.jpg', 'Grillet kyllingebryst med grillstriber']]);
  indsaet('afmKort', [['fotos/teknik/airfryer.jpg', 'Airfryer – en lille, hurtig varmluftsovn'], ['fotos/teknik/mikroovn.jpg', 'Mikroovn – god til grønt, grød og opvarmning']]);
  indsaet('andreKort', [['fotos/teknik/slowcooker.jpg', 'Slowcooker – maden passer sig selv hele dagen'], ['fotos/teknik/sylt.jpg', 'Syltning – grøntsager i lage i rene glas']]);
  indsaet('frysKort', [['fotos/teknik/fryser.jpg', 'Frys flat i poser og bokse – så tør det hurtigt op'], ['fotos/retter/v7/k-lammegryde.jpg', 'Gryderetter er perfekte at lave dobbelt af og fryse']]);
  indsaet('knivKort', [['fotos/teknik/slibning.jpg', 'Slibning på vandsten – hold kniven i en lav, fast vinkel']], '<p><b>2. Slibesten');
  var st = document.createElement('style');
  st.textContent = '.tkfig{margin:0 0 8px;text-align:center}.tkfoto{display:block;width:100%;max-width:420px;max-height:260px;object-fit:cover;margin:0 auto;border-radius:12px;background:#f3f4f6}.tkfig figcaption{font-size:15px;color:#374151;margin-top:4px}.tkfig figcaption span{display:block;font-size:16px;color:#6b7280}.tkfig figcaption a{color:inherit}.ksfotos{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin:6px 0 12px}.ksfotos .tkfoto{max-height:200px}';
  document.head.appendChild(st);
})();

// ===== Under hvert land: Forretter · Aftensmad · Desserter · Kager og bagning (ejeren 4.12.2026) =====
var LANDE_K = ['dansk', 'italien', 'kina', 'indien', 'thailand', 'japan', 'korea', 'vietnam', 'graekenland', 'mellemoesten', 'marokko', 'frankrig', 'spanien', 'usa', 'mex', 'tyskland', 'norden', 'polen', 'england', 'ungarn', 'latin', 'tyrkiet', 'portugal', 'indonesien', 'afrika', 'osteuropa'];
var MADTYPER = [['', '🍽️ Alt'], ['forret', '🥗 Forretter'], ['aften', '🍲 Aftensmad'], ['dessert', '🍮 Desserter'], ['kage', '🧁 Kager og bagning']];
var TYP_IKKE = /kålpandekage|kikærtepandekage|okonomiyaki|pajeon|pandekager med (?:kylling|okse|and|hoisin|svin|hakket|skinke)|pekingand|fiskekage|kødkage|kartoffelkage|frikadelle|pitabrød med|pita med|naan med (?:kylling|okse)|med ris$|risengrød/i;
var TYP_KAGE = /(?:^|\s)\S*kager?$|^(?:focaccia|naan|chapati|roti|paratha|croissant|brioche|baguette|ciabatta|scones|muffins|\S*muffins|cookies|biscotti|cantucci|churros|simit|pão de queijo|pastel de nata|pastéis|lefse|kanelbullar|kanelboller|kanelsnegle|panettone|stollen|\S*strudel|baklava|lángos|kürtőskalács|pączki|makowiec|msemen|chebakia|ghriba|koeksisters|mandazi|puff-puff|chin chin|hotteok|melonpan|dorayaki|måneskager|bao-boller|martabak|klepon|brigadeiros?|alfajores|rugbrød|franskbrød|boller|grove boller|rundstykker|teboller|wienerbrød|kringle|brownies|blondies|vafler|bagels?|pretzels?|kringler|kanelstang|knækbrød|tortillas|pitabrød|fladbrød|sandkage|marmorkage)/i;
var TYP_DESS = /^(?:\S*dessert|\S*is med|vaniljeis|chokoladeis|jordbæris|\S*sorbet|\S*mousse|panna cotta|tiramisu|\S*tiramisu|\S*budding|\S*pudding|crème brûlée|crema catalana|\S*trifli|trifle|\S*fromage|cheesecake|\S*cheesecake|flan|baklava|mochi|halva|gulab|kheer|crêpes|\S*pandekager|clafoutis|arroz con leche|koldskål|rødgrød|pavlova|\S*crumble|klæbris med mango|riskrem|risalamande|semifreddo|affogato|zabaglione|granita|kaiserschmarrn|tres leches|künefe|sütlaç|lokum|bubur|halo-halo|malva|chè|bingsu|æbleskiver|bagte (?:æbler|pærer|ferskner|bananer|blommer|ananas)|frugtsalat|sticky toffee|eton mess|syllabub|palacsinta|kissel|sernik|loukoumades|galaktoboureko|rizogalo|basbousa|mahalabia|om ali|leche flan|dulce de leche|banoffee|pastel de tres|sweet potato pie|key lime|cobbler)/i;
var TYP_FOR = /forret|^(?:bruschetta|crostini|carpaccio|tapas|meze|mezze|antipasti|hummus|hjemmelavet hummus|tzatziki|baba ganoush|forårsruller|friske forårsruller|\S* dumplings|dumplings|kinesiske dumplings|gyoza|empanadas?|samosa|grøntsags-samosa|pakora|\S*pakora|onion bhaji|løg-bhaji|edamame|tarteletter|rejecocktail|stjerneskud|ceviche|gazpacho|guacamole|blinis?|kroketter|croquetas|pintxos|dim sum|wonton|sommerruller|dolma|dolmades|börek|pâté|terrine|nachos|caprese|arancini|vitello tonnato|tostones|coxinhas?|lumpia|kimbap|mandu|gambas|hvidløgsrejer|patatas bravas|pan con tomate|melon med|saganaki|taramasalata|muhammara|labneh|fattoush|kibbeh|briouats|zaalouk|pierogi med|pelmeni|vareniki|piroger|cicchetti|fried green|devilled|deviled|scotch eggs|prawn cocktail|chicken wings|kyllingevinger|kartoffelpuffer|obatzda|smørrebrød|sild|rullepølse|tom yum|tom kha|miso|wontonsuppe|edamame|takoyaki|yakitori|chawanmushi|goi cuon|chả giò|cha gio|banh xeo|satay|lemper|bakwan|perkedel|accra|akara|suya|samosas|kachori|aloo tikki|paneer tikka|chaat|dahi vada|papdi|mini-tacos|taquitos|quesadillas|elote|esquites|ceviche|queso fundido|jalapeño poppers|pão de queijo|empanadillas|sopa de ajo|caldo verde|pastéis de bacalhau|amêijoas|sardiner|rejer pil pil|lángos med|körözött|hortobágyi|pierogi|żurek|barszcz|placki)/i;
function madTyp(o) {
  var k = o.kat || '', n = o.navn || '', t = o.tags || [];
  if (/Smoothies|Sovser|Syltning/.test(k)) return '';
  if (t.indexOf('forret') >= 0 || k === 'Forretter') return 'forret';
  if (t.indexOf('dessert') >= 0 || k === 'Kage & dessert') return 'dessert';
  if (t.indexOf('bag') >= 0 || k === 'Bagning & kager' || k === 'Julebag') return 'kage';
  if (TYP_IKKE.test(n)) return 'aften';
  if (TYP_DESS.test(n)) return 'dessert';
  if (TYP_KAGE.test(n)) return 'kage';
  if (TYP_FOR.test(n)) return 'forret';
  return 'aften';
}
// søde sager og forretter fra de fælles grupper, der hører til et bestemt land
var LAND_SOED = {
  dansk: /drømmekage|rugbrød|wienerbrød|kringle|æblekage|koldskål|rødgrød|risalamande|citronfromage|lagkage|kanelsnegl|teboller|rundstykker|franskbrød|fastelavn|hindbærsnitte|othello|brunsviger|flødebolle|æbleskiver|klejner|pebernødder|jødekager|vaniljekranse|romkugler|finskbrød|kammerjunker|tarteletter|stjerneskud|rejecocktail|smørrebrød|sild/i,
  italien: /tiramisu|panna cotta|biscotti|cantucci|semifreddo|affogato|zabaglione|focaccia|ciabatta|bruschetta|crostini|caprese|carpaccio|arancini|panettone|cannoli|granita|vitello/i,
  frankrig: /crème brûlée|crêpe|clafoutis|madeleine|croissant|tarte tatin|mousse|profiterole|vandbakkelse|baguette|brioche|marengs|financier|gougères|pâté|terrine|soufflé|éclair|macaron/i,
  usa: /brownie|blondie|cheesecake|ostekage|cookies|småkager med chokolade|muffin|amerikanske pandekager|donut|\bpie\b|bananbrød|gulerodskage|hotdogbrød|kyllingevinger|chicken wings|nachos|key lime|cobbler/i,
  england: /scones|crumble|trifli|trifle|sticky toffee|shortbread|eton mess|banoffee|scotch egg|prawn cocktail|syllabub/i,
  tyskland: /strudel|stollen|kaiserschmarrn|bienenstich|schwarzwald|pretzel|marmorkage|sandkage|kartoffelpuffer|obatzda|lebkuchen|honningkager|kanelstjerner/i,
  norden: /kanelbull|semla|kladdkaka|klistret chokoladekage|prinsesstårta|riskrem|lefse|vafler|knækbrød|havrekager|havregrynskugler|kardemommebolle|skillingsbolle/i,
  spanien: /churros|crema catalana|\bflan\b|turrón|tapas|tortilla española|pan con tomate|gazpacho|patatas bravas|gambas|croquetas|pintxos/i,
  portugal: /pastel de nata|pastéis|bolo de|arroz doce|caldo verde/i,
  graekenland: /baklava|loukoumades|galaktoboureko|tzatziki|dolma|spanakopita|saganaki|taramasalata|rizogalo/i,
  tyrkiet: /baklava|künefe|lokum|sütlaç|simit|börek/i,
  mellemoesten: /hummus|baba ganoush|halva|ma'amoul|basbousa|mahalabia|muhammara|labneh|fattoush/i,
  indien: /gulab|kheer|naan|chapati|samosa|pakora|bhaji|kulfi|ladoo|chaat/i,
  thailand: /klæbris med mango|mango sticky|tom yum|tom kha/i,
  japan: /mochi|matcha|dorayaki|gyoza|edamame|takoyaki|yakitori/i,
  kina: /dumpling|forårsrul|wonton|dim sum|\bbao\b|måneskage/i,
  mex: /churros|nachos|guacamole|tres leches|quesadilla|elote/i,
  latin: /brigadeiro|alfajor|tres leches|empanada|pão de queijo|ceviche|dulce de leche|tostones/i,
  osteuropa: /blini|pirog|syrniki|medovik|pelmeni|vareniki|kissel/i,
  polen: /pierogi|sernik|makowiec|pączki/i,
  ungarn: /lángos|dobos|kürtőskalács|palacsinta|rétes/i,
  indonesien: /lumpia|klepon|martabak|pisang goreng|halo-halo|leche flan/i,
  afrika: /malva|koeksister|puff-puff|mandazi|chin chin|akara/i,
  korea: /hotteok|bingsu|mandu|kimbap|tteok/i,
  vietnam: /\bchè\b|sommerrul|friske forårsruller|bánh/i,
  marokko: /chebakia|msemen|ghriba|briouat|zaalouk/i
};
(function () {
  OPGRUPPER.forEach(function (g) {
    var re = LAND_SOED[g[0]]; if (!re) return;
    var f = g[3];
    g[3] = function (o) { if (f(o)) return true; var t = madTyp(o); return t !== 'aften' && t !== '' && re.test(o.navn) };
  });
  // søde sager hører ikke til under »billig«, »hurtig« og »vegetar«-aftensmad
  ['billig', 'hurtig', 'vegetar'].forEach(function (k) {
    var g = OPGRUPPER.find(function (x) { return x[0] === k }); if (!g) return; var f = g[3];
    g[3] = function (o) { if (!f(o)) return false; var t = madTyp(o); return t !== 'dessert' && t !== 'kage' };
  });
  opgBeregn._k = '';
  var gg = opGruppe;
  opGruppe = function (k) { opVis.under = ''; gg(k) };
  window.opUnder = function (t) { opVis.under = t; opVis.n = 30; vis(); var e = document.querySelector('.mtyper'); if (e) e.scrollIntoView({ block: 'start' }) };
  var TYP_N = {};
  function antal(k) {
    var nk = k + ':' + D.opskrifter.length; if (TYP_N[nk]) return TYP_N[nk];
    var g = OPGRUPPER.find(function (x) { return x[0] === k }), c = { '': 0, forret: 0, aften: 0, dessert: 0, kage: 0 };
    D.opskrifter.forEach(function (o) { if (g[3](o)) { c['']++; var t = madTyp(o); if (t) c[t]++ } });
    return TYP_N[nk] = c;
  }
  function landK() { var k = opVis.kat || ''; if (k.indexOf('#g:') !== 0) return ''; k = k.slice(3); return LANDE_K.indexOf(k) >= 0 ? k : '' }
  var os = opStart;
  opStart = function () {
    var h = os(), k = landK(); if (!h || !k || opVis.q.trim()) return h;
    var c = antal(k), u = opVis.under || '';
    return h + '<div class="mtyper">' + MADTYPER.filter(function (m) { return !m[0] || c[m[0]] > 0 }).map(function (m) {
      return '<button class="mtyp' + (m[0] === u ? ' on' : '') + '" onclick="opUnder(\'' + m[0] + '\')">' + m[1] + ' <span>' + c[m[0]] + '</span></button>';
    }).join('') + '</div>';
  };
  var ol = opListe;
  opListe = function () {
    var l = ol(), u = opVis.under || '';
    if (u && landK()) l = l.filter(function (o) { return madTyp(o) === u });
    return l;
  };
  var st = document.createElement('style');
  st.textContent = '.mtyper{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 12px;margin:-4px 0 6px;scroll-margin-top:70px}.mtyp{flex:0 0 auto;border:2px solid #fed7aa;background:#fff7ed;color:#7c2d12;border-radius:999px;padding:9px 14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer}.mtyp span{font-weight:600;opacity:.7;font-size:15px}.mtyp.on{background:#ea580c;border-color:#ea580c;color:#fff}';
  document.head.appendChild(st);
})();

// ===== Hele ord i stedet for forkortelser (ejeren 4.12.2026: »hvad betyder alle de forkortelser – gør det bedre i alle opskrifter«) =====
var ENHED_ORD = { g: ['gram', 'gram'], kg: ['kilo', 'kilo'], dl: ['deciliter', 'deciliter'], ml: ['milliliter', 'milliliter'], cl: ['centiliter', 'centiliter'], l: ['liter', 'liter'], spsk: ['spiseskefuld', 'spiseskefulde'], tsk: ['teskefuld', 'teskefulde'], knsp: ['knivspids', 'knivspidser'], stk: ['styk', 'styk'], min: ['minut', 'minutter'], sek: ['sekund', 'sekunder'], pk: ['pakke', 'pakker'], ds: ['dåse', 'dåser'] };
function heleOrd(tekst) {
  return tekst.replace(/(\d+(?:[.,]\d+)?(?:\s*[½¼¾])?|[½¼¾])(\s*[–-]\s*\d+(?:[.,]\d+)?)?\s*(kg|g|dl|ml|cl|l|spsk|tsk|knsp|stk|min|sek|pk|ds)\.?(?![A-Za-zæøåÆØÅ])/g, function (m, n, til, e) {
    var tal = parseFloat(String(til || n).replace(/[–-]\s*/, '').replace(',', '.')), en = (tal === 1 && !til) || /^[½¼¾]$/.test(n) ? 0 : 1;
    return n + (til || '') + ' ' + ENHED_ORD[e][en];
  }).replace(/\bca\.\s/g, 'cirka ').replace(/\bevt\.\s/g, 'eventuelt ').replace(/\bfx\s/g, 'for eksempel ');
}
function heleOrdI(rod) {
  if (!rod) return;
  var w = document.createTreeWalker(rod, NodeFilter.SHOW_TEXT), n, liste = [];
  while ((n = w.nextNode())) if (/\d|ca\.|evt\.|\bfx\b/.test(n.nodeValue) && !(n.parentNode && n.parentNode.classList && n.parentNode.classList.contains('ikm'))) liste.push(n);
  liste.forEach(function (t) { var v = heleOrd(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v });
}
(function () {
  var vo = visOpskrift;
  visOpskrift = function (oid, p) { vo(oid, p); heleOrdI(document.getElementById('dlgin')) };
})();
// pæne mængder: 312,5 g → 310 gram, 2,5 æg → 2½, 0,5 stk lime → ½
function paenMaengde(t) {
  var m = String(t).trim().match(/^(\d+(?:[.,]\d+)?)\s*([A-Za-zæøå]*)\.?$/); if (!m) return heleOrd(t);
  var v = parseFloat(m[1].replace(',', '.')), e = m[2] || '', s;
  function halv(x) { var r = Math.round(x * 2) / 2; if (r === 0) r = 0.5; var h = Math.floor(r), d = r - h; return (h ? h : '') + (d ? '½' : '') || '0' }
  if (e === 'g' || e === 'ml') {
    if (v >= 1000) { s = String(Math.round(v / 100) / 10).replace('.', ','); e = e === 'g' ? 'kg' : 'l' }
    else s = String(v < 10 ? Math.max(1, Math.round(v)) : v < 100 ? Math.round(v / 5) * 5 : Math.round(v / 10) * 10);
  } else if (e === 'kg' || e === 'l') s = String(Math.round(v * 10) / 10).replace('.', ',');
  else s = halv(v);
  if (e === 'stk') e = '';
  if (!e) return s;
  var ord = ENHED_ORD[e]; if (!ord) return s + ' ' + e;
  var en = s === '1' || s === '½' || (s.indexOf(',') < 0 && /^1$/.test(s));
  return s + ' ' + ord[en ? 0 : 1];
}
(function () {
  var vo = visOpskrift;
  visOpskrift = function (oid, p) { vo(oid, p); document.querySelectorAll('#dlgin .ikm').forEach(function (x) { if (!x.dataset.p) { x.textContent = paenMaengde(x.dataset.o || x.textContent); x.dataset.p = 1 } }) };
})();
// nye landedesserter m.m. (id n24-lv-…) har et billede af en lignende ret
(function () { if (typeof FOTO_LIGNENDE === 'object' && typeof STD_OPSKRIFTER === 'object') STD_OPSKRIFTER.forEach(function (o) { if (/^n24-lv-/.test(o.id)) FOTO_LIGNENDE[o.id] = 1 }) })();

// ===== Forsiden: de to lange knapper bliver til knapper med billede som de andre (ejeren 4.12.2026) =====
(function () {
  var gf = SIDER.forside;
  SIDER.forside = function () {
    var h = gf.apply(this, arguments);
    h = h.replace(/<button class="idagknap"[\s\S]*?<\/button>/, '').replace(/<button class="card ksknap"[\s\S]*?<\/span><\/span><span[^>]*>›<\/span><\/button>/, '');
    var t = '<button class="tile t-idag" onclick="visIdag()" style="background-image:url(\'' + (typeof knapFoto === 'function' && KNAPFOTOS.idag ? knapFoto('idag') : 'fotos/retter/v9/std-frikadeller.jpg') + '\')"><span class="tn">Hvad skal vi have i dag?</span><span class="ti">Få 3 nemme forslag</span></button>' +
      '<button class="tile t-koekskole" onclick="visKoekkenskole()" style="background-image:url(\'' + (typeof knapFoto === 'function' && KNAPFOTOS.koekskole ? knapFoto('koekskole') : 'fotos/knive/serie.jpg') + '\')"><span class="tn">Køkkenskolen</span><span class="ti">Gode råd og knive</span></button>';
    var i = h.indexOf('<div class="tiles');
    if (i < 0) return h;

    // indsæt lige før .tiles lukker
    var slut = (function () { var d = 0, re = /<div\b|<\/div>/g, m; re.lastIndex = i; while ((m = re.exec(h))) { if (m[0] === '</div>') { d--; if (d === 0) return m.index } else d++ } return -1 })();
    return slut > 0 ? h.slice(0, slut) + t + h.slice(slut) : h;
  };
  var st = document.createElement('style');
  st.textContent = '.t-idag .tn,.t-koekskole .tn{font-size:20px;line-height:1.15}';
  document.head.appendChild(st);
})();

// ===== »Lav indkøbsliste« – gem, hent og slet samlet ét sted (ejeren 4.12.2026) =====
function ikHentDlg() {
  var g = D.gemteLister || [];
  dlgin.innerHTML = '<h2>📂 Hent en gemt liste</h2>' + (g.length ? '<p class="muted">Tryk »Hent« for at lægge varerne på din indkøbsliste. Tryk 🗑️ for at slette den gemte liste.</p><ul class="ikl">' + g.map(function (x) {
    return '<li class="ikr" style="display:flex;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line,#eee)"><span style="flex:1"><b style="font-size:18px">' + esc(x.navn) + '</b><br><span class="muted">' + x.varer.length + (x.varer.length === 1 ? ' vare' : ' varer') + ' · gemt ' + new Date(x.dato).toLocaleDateString('da-DK', { day: 'numeric', month: 'long' }) + '</span></span><button class="b" style="min-height:48px" onclick="dlg.close();ikBrugListe(\'' + x.id + '\')">Hent</button><button class="l" style="min-height:48px" aria-label="Slet listen" onclick="ikSletGemt(\'' + x.id + '\')">🗑️</button></li>';
  }).join('') + '</ul>' : '<p>Du har ikke gemt nogen lister endnu.</p><p class="muted">Skriv dine varer, og tryk »💾 Gem listen«. Så kan du hente den frem igen her.</p>') + '<div class="opbar"><button class="l" onclick="dlg.close()">Luk</button></div>';
  if (!dlg.open) dlg.showModal();
}
function ikSletGemt(gid) {
  var g = (D.gemteLister || []).find(function (x) { return x.id === gid }); if (!g) return;
  if (!confirm('Vil du slette den gemte liste »' + g.navn + '«?')) return;
  var s = snap(); D.gemteLister = D.gemteLister.filter(function (x) { return x.id !== gid }); save(); vis(); ikHentDlg(); toast('Den gemte liste er slettet', fortrydTil(s));
}
(function () {
  var gl = enkeltIndkob;
  enkeltIndkob = function () {
    var h = gl(), gemte = (D.gemteLister || []).length;
    h = h.replace('<b>📝 Din indkøbsliste</b>', '<b>📝 Lav indkøbsliste</b>').replace('Skriv flere varer i feltet ovenfor.', 'Skriv flere varer i feltet nedenfor.').replace('Skriv en vare i feltet ovenfor', 'Skriv en vare i feltet nedenfor');
    h = h.replace(/<\/div>(<button class="l" style="width:100%;margin-top:10px;min-height:48px" onclick="var e=document.querySelector\('\.ikgemt'\)[\s\S]*?<\/button>)?<\/div>/, function (m) { return m }); // uændret, men knappen erstattes nedenfor
    h = h.replace(/<button class="l" style="width:100%;margin-top:10px;min-height:48px" onclick="var e=document\.querySelector\('\.ikgemt'\)[^"]*">[\s\S]*?<\/button>/, '');
    h = h.replace('<button class="ikbb fort"', '<button class="ikbb hent" onclick="ikHentDlg()"><span>📂</span><b>Hent liste</b><small>' + (gemte ? gemte + ' gemt' + (gemte === 1 ? '' : 'e') : 'ingen endnu') + '</small></button><button class="ikbb fort"');
    // flyt kortet helt op, så det er det første man ser
    var a = h.indexOf('<div class="card ikbar">');
    if (a > 0) {
      var d = 0, re = /<div\b|<\/div>/g, m, slut = -1; re.lastIndex = a;
      while ((m = re.exec(h))) { if (m[0] === '</div>') { d--; if (d === 0) { slut = m.index + 6; break } } else d++ }
      if (slut > 0) { var kort = h.slice(a, slut); h = h.slice(0, a) + h.slice(slut); var t = h.indexOf('<div'); h = t >= 0 ? h.slice(0, t) + kort + h.slice(t) : kort + h }
    }
    return h;
  };
  SIDER.indkob = enkeltIndkob;
  var st = document.createElement('style');
  st.textContent = '.ikbk{grid-template-columns:repeat(2,minmax(0,1fr))!important}.ikbb{min-height:88px}.ikbb.hent{background:#7c3aed}';
  document.head.appendChild(st);
})();

// ===== Hurtigere (ejeren 4.12.2026: »den går ikke hurtigt«) =====
// 1) madTyp huskes pr. opskrift  2) hver gruppe husker sine opskrifter  3) antal og billeder gemmes, så de ikke regnes ud hver gang
(function () {
  var mt0 = madTyp, MT = new WeakMap();
  madTyp = function (o) { var v = MT.get(o); if (v === undefined) { v = mt0(o); MT.set(o, v) } return v };
  function gKey() { return D.opskrifter.length + '|' + ((D.indstil && D.indstil.fav) || []).length }
  OPGRUPPER.forEach(function (g) {
    if (g[0] === 'fav' || g[0] === 'mine') return;
    var f = g[3], s = null, sk = '';
    g[3] = function (o) {
      var k = gKey();
      if (sk !== k || !s) { s = new Set(); var l = D.opskrifter; for (var i = 0; i < l.length; i++) if (f(l[i])) s.add(l[i]); sk = k }
      return s.has(o);
    };
    g[3].saet = function () { var k = gKey(); if (sk !== k || !s) g[3](D.opskrifter[0] || {}); return s };
  });
  function fuldKey() { var l = D.opskrifter; return (typeof APP_VERSION !== 'undefined' ? APP_VERSION : '') + ':' + gKey() + ':' + ((l[l.length - 1] || {}).id || '') }
  var beregn0 = opgBeregn, klar = '';
  opgBeregn = function () {
    var k = fuldKey(); if (klar === k) return;
    try { var c = JSON.parse(localStorage.getItem('bom_opg') || 'null'); if (c && c.k === k) { OPG_ANTAL = c.a; OPG_FOTO = c.f; klar = k; return } } catch (e) {}
    opgBeregn._k = ''; beregn0(); klar = k;
    try { localStorage.setItem('bom_opg', JSON.stringify({ k: k, a: OPG_ANTAL, f: OPG_FOTO })) } catch (e) {}
  };
  // regn det hele ud i små bidder lige efter start, så Opskrifter åbner hurtigt
  function forvarm() {
    var k = fuldKey(); try { var c = JSON.parse(localStorage.getItem('bom_opg') || 'null'); if (c && c.k === k) return } catch (e) {}
    var i = 0;
    (function trin() {
      if (i < OPGRUPPER.length) { var g = OPGRUPPER[i++]; if (g[3].saet) g[3].saet(); setTimeout(trin, 0) }
      else setTimeout(function () { opgBeregn() }, 0);
    })();
  }
  setTimeout(forvarm, 1200);
})();

// ===== Lande: store billedknapper i stedet for små knapper (ejeren 4.12.2026: »lav det bedre«) =====
(function () {
  var NAT_LAND = { Danmarks: 'dansk', Italiens: 'italien', Indiens: 'indien', Thailands: 'thailand', Japans: 'japan', Koreas: 'korea', Vietnams: 'vietnam', Grækenlands: 'graekenland', Libanons: 'mellemoesten', Marokkos: 'marokko', Frankrigs: 'frankrig', Spaniens: 'spanien', "USA's": 'usa', Tysklands: 'tyskland', Sveriges: 'norden', Norges: 'norden', Polens: 'polen', Englands: 'england', Ungarns: 'ungarn', Brasiliens: 'latin', Perus: 'latin', Argentinas: 'latin', 'Tyrkiets (kebab)': 'tyrkiet', 'Portugals (bacalhau)': 'portugal', Indonesiens: 'indonesien', Filippinernes: 'indonesien', 'Nigerias og Ghanas': 'afrika', Egyptens: 'afrika', Sydafrikas: 'afrika', Etiopiens: 'afrika', Ukraines: 'osteuropa', Ruslands: 'osteuropa', 'Mexicos (mole)': 'mex', 'Kinas (pekingand)': 'kina' };
  function landK() { var k = opVis.kat || ''; if (k.indexOf('#g:') !== 0) return ''; k = k.slice(3); return LANDE_K.indexOf(k) >= 0 ? k : '' }
  // nationalret: kun det lands egen ret øverst og med mærke
  var ok = opKort;
  opKort = function () {
    var k = landK(), h = ok(); if (!k) return h;
    return h.replace(/<span class="natm"[^>]*>🏅 Nationalret<\/span>(?=[\s\S]*?)/g, function (m, off) {
      var i = h.lastIndexOf("visOpskrift('", off), id = i >= 0 ? h.slice(i + 13, h.indexOf("'", i + 13)) : '', n = NATIONALRET[id];
      return n && NAT_LAND[n[0]] === k ? m : '';
    });
  };
  var ol = opListe;
  opListe = function () {
    var l = ol(), k = landK(); if (!k || opVis.q.trim()) return l;
    var egne = l.filter(function (o) { var n = NATIONALRET[o.id]; return n && NAT_LAND[n[0]] === k });
    return egne.concat(l.filter(function (o) { return egne.indexOf(o) < 0 }));
  };
  var TYPER = [['forret', 'Forretter', '🥗'], ['aften', 'Aftensmad', '🍲'], ['dessert', 'Desserter', '🍮'], ['kage', 'Kager og bagning', '🧁']];
  var FOTO = {};
  function typFoto(k, t) {
    var nk = k + t + D.opskrifter.length; if (nk in FOTO) return FOTO[nk];
    var g = OPGRUPPER.find(function (x) { return x[0] === k }), s = g[3].saet ? g[3].saet() : null, a = null, b = null;
    (s ? Array.from(s) : D.opskrifter.filter(g[3])).some(function (o) { if (!o.foto || madTyp(o) !== t) return false; if (!(typeof FOTO_LIGNENDE === 'object' && FOTO_LIGNENDE[o.id])) { a = o.foto; return true } b = b || o.foto; return false });
    return FOTO[nk] = a || b || '';
  }
  var os = opStart;
  opStart = function () {
    var h = os(), k = landK(); if (!h || !k || opVis.q.trim()) return h;
    h = h.replace(/<div class="mtyper">[\s\S]*$/, '');
    var g = OPGRUPPER.find(function (x) { return x[0] === k }), u = opVis.under || '', c = { forret: 0, aften: 0, dessert: 0, kage: 0 };
    (g[3].saet ? Array.from(g[3].saet()) : D.opskrifter.filter(g[3])).forEach(function (o) { var t = madTyp(o); if (t) c[t]++ });
    if (u) {
      var tt = TYPER.find(function (x) { return x[0] === u });
      h = h.replace('<div class="opgtt">', '<div class="opgtt"><span class="opgsub">' + tt[2] + ' ' + tt[1] + ' fra</span>').replace(/<div class="opgtu">[^<]*<\/div>/, '<div class="opgtu">' + c[u] + ' retter</div>');
      return h + '<button class="opgtyptilbage" onclick="opUnder(\'\')">‹ Alle slags mad fra ' + esc(g[2]) + '</button>';
    }
    return h + '<div class="opgtyper">' + TYPER.map(function (t) {
      var f = typFoto(k, t[0]), n = c[t[0]];
      return '<button class="opgk opgtyp' + (n ? '' : ' tom') + (f ? '' : ' ingen') + '" ' + (n ? 'onclick="opUnder(\'' + t[0] + '\')"' : 'disabled') + (f ? ' style="background-image:linear-gradient(180deg,rgba(0,0,0,.05) 30%,rgba(0,0,0,.78)),url(\'' + esc(f) + '\')"' : '') + '><span class="opgi">' + t[2] + '</span><span class="opgn">' + t[1] + '</span><span class="opga">' + (n ? n + ' retter' : 'Kommer snart') + '</span></button>';
    }).join('') + '</div><div class="flottet" style="margin-top:6px">🍽️ Alle retter fra ' + esc(g[2]) + '</div>';
  };
  window.opUnder = function (t) { opVis.under = t; opVis.n = 30; vis(); setTimeout(function () { scrollTo(0, 0) }, 0) };
  var st = document.createElement('style');
  st.textContent = '.opgtyper{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 0 14px}.opgtyp{aspect-ratio:4/3}.opgtyp.tom{opacity:.45;cursor:default}' +
    '.opgsub{display:block;font-size:17px;font-weight:700;opacity:.95}.opgtyptilbage{display:block;width:100%;min-height:56px;margin:0 0 14px;border:2px solid #fed7aa;background:#fff7ed;color:#7c2d12;border-radius:18px;font:inherit;font-weight:800;font-size:17px;cursor:pointer}';
  document.head.appendChild(st);
})();
// retter fra et andet lands egen kategori hører ikke til her (fx »bønnepasta« under Italien)
(function () {
  var EGEN = { dansk: ['Danske klassikere'], italien: ['Italien'], kina: ['Kinesisk'], indien: ['Indien'], thailand: ['Thailand'], japan: ['Japan'], korea: ['Korea'], vietnam: ['Vietnam'], graekenland: ['Grækenland'], mellemoesten: ['Mellemøsten'], marokko: ['Marokko'], frankrig: ['Frankrig'], spanien: ['Spanien'], usa: ['USA'], mex: ['Mexicansk & street food'], tyskland: ['Tyskland'], norden: ['Sverige', 'Norge'], polen: ['Polen'], england: ['England'], ungarn: ['Ungarn'], latin: ['Brasilien', 'Peru', 'Caribien', 'Argentina'], tyrkiet: ['Tyrkiet'], portugal: ['Portugal'], indonesien: ['Indonesien'], afrika: ['Afrika'], osteuropa: ['Østeuropa'] };
  var ALLE = {}; Object.keys(EGEN).forEach(function (k) { EGEN[k].forEach(function (x) { ALLE[x] = 1 }) });
  OPGRUPPER.forEach(function (g) {
    var egen = EGEN[g[0]]; if (!egen) return;
    var f = g[3], fs = f.saet, s = null, sk = null;
    g[3] = function (o) { return f(o) && !(ALLE[o.kat] && egen.indexOf(o.kat) < 0) };
    g[3].saet = function () { var r = fs ? fs() : null; if (r && r === sk) return s; sk = r; s = new Set(); (r ? Array.from(r) : D.opskrifter.filter(f)).forEach(function (o) { if (!(ALLE[o.kat] && egen.indexOf(o.kat) < 0)) s.add(o) }); return s };
  });
})();

// ===== Køkkenskolen: stegetermometer, æg i vandglas og flere gode råd (ejeren 4.12.2026) =====
TK_EGNE['fotos/termometer/analog-ovn.jpg'] = ['Rainer Zenz', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Bratenthermometer-1.jpg'];
TK_EGNE['fotos/termometer/analog-rund.jpg'] = ['Bev Sykes', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Meat_thermometer.jpg'];
TK_EGNE['fotos/termometer/digital-stik.jpg'] = ['USDA', 'fri brug (public domain)', 'https://commons.wikimedia.org/wiki/File:Pork_thermometer.jpg'];
TK_EGNE['fotos/termometer/ledning.jpg'] = ['Chrizz', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Stektermometer.JPG'];
TK_EGNE['fotos/termometer/traadloes.jpg'] = ['Pannet', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%D0%9A%D1%83%D0%BB%D0%B8%D0%BD%D0%B0%D1%80%D0%BD%D1%8B%D0%B9_%D1%82%D0%B5%D1%80%D0%BC%D0%BE%D0%BC%D0%B5%D1%82%D1%80.jpg'];
function termometerKort() {
  var typer = [
    ['digital-stik', 'Digitalt stiktermometer', 'Det nemmeste og mest præcise. Stik det ind i det tykkeste sted, og læs temperaturen efter få sekunder. Godt til alt: kød, kylling, fisk og brød.'],
    ['ledning', 'Termometer med ledning', 'Spidsen sidder i kødet i ovnen, og displayet står udenfor. Det bipper, når kødet når den temperatur, du har valgt – så skal du ikke åbne ovnen.'],
    ['traadloes', 'Trådløst termometer', 'Som termometeret med ledning, men du kan have displayet med dig rundt i huset eller ved grillen.'],
    ['analog-ovn', 'Analogt stegetermometer med viser', 'Bliver siddende i kødet under hele stegningen. Billigt og kræver ingen batterier, men er lidt langsommere og mindre præcist.'],
    ['analog-rund', 'Lille rundt analogt termometer', 'Skalaen viser ofte, hvor varmt forskellige slags kød skal være. Tjek, at der står °C – nogle viser kun °F.']
  ];
  var temp = [['🐔 Kylling og kalkun', '75 °C'], ['🍔 Hakket kød (frikadeller, burger, kødsovs)', '75 °C'], ['🐷 Svinekød (flæskesteg, mørbrad, koteletter)', '65 °C'], ['🐮 Oksesteg – rød', '55 °C'], ['🐮 Oksesteg – rosa', '58–60 °C'], ['🐮 Oksesteg – gennemstegt', '70 °C'], ['🐑 Lam – rosa', '60 °C'], ['🐟 Fisk', '50–55 °C'], ['🍲 Rester, der varmes op igen', '75 °C']];
  return '<details class="card frysk"><summary><span style="font-size:26px">🌡️</span> <b>Stegetermometer – hvilket, og hvor varmt skal maden være?</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Tryk for at læse</span></summary><div class="frysind">' +
    '<p>Med et stegetermometer gætter du ikke længere. Du ser præcis, hvornår maden er færdig – så bliver kødet hverken råt eller tørt.</p>' +
    '<h4>🌡️ Forskellige slags</h4>' + typer.map(function (t) { return tkFotoHtml('fotos/termometer/' + t[0] + '.jpg', t[1]) + '<p style="margin-top:0">' + t[2] + '</p>' }).join('') +
    '<h4>✅ Sådan bruger du det</h4><ul><li>Stik spidsen ind i det <b>tykkeste sted</b> midt i kødet.</li><li>Rør ikke ben eller fedt med spidsen – så viser det forkert.</li><li>Tag kødet ud 2–3 grader <b>før</b> det er færdigt. Det stiger lidt, mens det hviler.</li><li>Lad stegen hvile 10–15 min under staniol, før du skærer i den.</li><li>Vask spidsen, når du har stukket i råt kød – især kylling.</li><li>Tjek termometeret i kogende vand en gang imellem. Det skal vise ca. 100 °C.</li></ul>' +
    '<h4>🔥 Hvor varmt skal det være i midten?</h4><table class="tptab">' + temp.map(function (r) { return '<tr><td>' + r[0] + '</td><td><b>' + r[1] + '</b></td></tr>' }).join('') + '</table>' +
    '<p class="muted" style="font-size:15px">Temperaturerne er gode tommelfingerregler. Er du i tvivl, så følg Fødevarestyrelsens råd på foedevarestyrelsen.dk.</p>' +
    '</div></details>';
}
function aegKort() {
  var glas = function (x, y, rot, tekst, farve) {
    return '<g transform="translate(' + x + ',0)"><path d="M10 30h90l-8 150q-1 10-10 10H28q-9 0-10-10z" fill="#e0f2fe" stroke="#94a3b8" stroke-width="3"/><path d="M14 60h82l-6 120q-1 8-8 8H28q-7 0-8-8z" fill="#7dd3fc" opacity=".55"/>' +
      '<ellipse cx="55" cy="' + y + '" rx="17" ry="23" fill="#fef3c7" stroke="#d6a85b" stroke-width="2.5" transform="rotate(' + rot + ' 55 ' + y + ')"/>' +
      '<text x="55" y="212" text-anchor="middle" font-size="15" font-weight="700" fill="' + farve + '">' + tekst + '</text></g>';
  };
  var svg = '<svg viewBox="0 0 470 225" class="aegsvg" role="img" aria-label="Fire glas med vand: ægget ligger ned, skråner, står op eller flyder">' +
    glas(0, 165, 90, 'Frisk', '#15803d') + glas(118, 160, 45, 'Ca. 1 uge', '#65a30d') + glas(236, 152, 0, 'Ca. 2–3 uger', '#b45309') + glas(354, 58, 0, 'Gammelt', '#b91c1c') + '</svg>';
  return '<details class="card frysk"><summary><span style="font-size:26px">🥚</span> <b>Er ægget friskt? Prøv vandglas-testen</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Tryk for at læse</span></summary><div class="frysind">' +
    tkFotoHtml('fotos/teknik/aeg.jpg', 'Kogte æg – fra blødkogt til hårdkogt') +
    '<h4>🥛 Sådan gør du</h4><ol><li>Fyld et højt glas eller en skål med <b>koldt vand</b>.</li><li>Læg ægget forsigtigt ned i vandet med en ske.</li><li>Se, hvad ægget gør:</li></ol>' + svg +
    '<ul><li><b>Lægger sig fladt på bunden</b> – helt frisk. Perfekt til spejlæg og pocherede æg.</li><li><b>Skråner op i den ene ende</b> – ca. en uge gammelt. Fint til alt.</li><li><b>Står op på spidsen</b> – ældre. Kan sagtens spises – brug det til hårdkogte æg, bagning eller omelet.</li><li><b>Flyder op til overfladen</b> – gammelt. Smid det ud, eller slå det ud i en kop og lugt til det først.</li></ul>' +
    '<h4>🤔 Hvorfor virker det?</h4><p>Inde i ægget er der en lille luftlomme i den brede ende. Jo ældre ægget bliver, jo mere vand fordamper gennem skallen, og jo større bliver luftlommen. Så får ægget mere opdrift og rejser sig i vandet.</p>' +
    '<h4>💡 Gode råd om æg</h4><ul><li>Opbevar æg i køleskabet med spidsen nedad.</li><li>Gamle æg er nemmere at pille, når de er kogt – nye æg er bedst til spejlæg.</li><li>Ægget lugter af svovl, når du slår det ud? Så skal det smides ud.</li><li>Kig altid på datoen på bakken.</li></ul>' +
    '<p class="muted" style="font-size:15px">Der findes ingen gode frie fotos af selve vandglas-testen, så den er vist som en tegning.</p>' +
    '</div></details>';
}
function raadKort() {
  var r = [
    ['🧂', 'Salt pastavandet godt', '1 spsk salt pr. 2–3 liter vand. Pastaen kan ikke saltes bagefter.'],
    ['🥩', 'Dup kødet tørt før stegning', 'Vådt kød koger i stedet for at blive brunt. Brug køkkenrulle.'],
    ['🍳', 'Varm panden først', 'Kødet skal sige »tsss«, når det rammer panden. Ellers hænger det fast.'],
    ['⏳', 'Lad kødet hvile', '5 min for bøffer og 10–15 min for steg. Så løber saften ikke ud, når du skærer.'],
    ['🧅', 'Løg uden tårer', 'Brug en skarp kniv, og læg løget i køleskabet en halv time før.'],
    ['🍋', 'Mere saft af citronen', 'Rul den hårdt på bordet, før du skærer den over.'],
    ['🌿', 'Friske krydderurter holder længere', 'Stil dem i et glas vand i køleskabet, og kom en pose over.'],
    ['🫚', 'Frys ingefær og chili', 'Så kan du rive dem direkte fra fryseren, når du skal bruge dem.'],
    ['🔪', 'Skærebrættet glider ikke', 'Læg et fugtigt viskestykke eller et stykke køkkenrulle under.'],
    ['👅', 'Smag til til sidst', 'Salt, syre (citron/eddike) og lidt sødme gør mest, når maden er færdig.'],
    ['📖', 'Læs opskriften først', 'Find alle ting frem og skær det hele ud, før du tænder for komfuret.'],
    ['🧊', 'Køl maden hurtigt ned', 'Rester skal i køleskabet inden for 2 timer. Fordel dem i flade bokse.'],
    ['🥔', 'Kartofler i koldt vand', 'Kom kartofler i koldt vand og kog op – så bliver de jævnt møre.'],
    ['🧈', 'Smør og olie sammen', 'Lidt olie i panden gør, at smørret ikke brænder så hurtigt på.']
  ];
  return '<details class="card frysk"><summary><span style="font-size:26px">⭐</span> <b>Flere gode køkkenråd</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Små tricks, der gør maden bedre</span></summary><div class="frysind">' +
    r.map(function (x) { return '<div class="kraad"><span>' + x[0] + '</span><p><b>' + x[1] + '</b><br>' + x[2] + '</p></div>' }).join('') + '</div></details>';
}
(function () {
  visKoekkenskole = function () {
    dlgin.innerHTML = '<h2>💡 Køkkenskolen</h2><p class="muted" style="margin-top:-4px">Gode råd i køkkenet. Tryk på et emne for at læse.</p>' +
      [termometerKort(), aegKort(), raadKort(), grillKort(), afmKort(), andreKort(), knivKort(), frysKort()].join('');
    if (!dlg.open) dlg.showModal();
  };
  var st = document.createElement('style');
  st.textContent = '.tptab{width:100%;border-collapse:collapse;font-size:16px}.tptab td{padding:7px 4px;border-bottom:1px solid #e5e7eb}.tptab td:last-child{text-align:right;white-space:nowrap}.aegsvg{display:block;width:100%;max-width:470px;margin:6px auto 10px}.kraad{display:flex;gap:10px;align-items:flex-start;margin:8px 0;padding:8px 10px;background:#fff;border-radius:12px}.kraad span{font-size:26px;line-height:1.1}.kraad p{margin:0;font-size:16px}';
  document.head.appendChild(st);
})();

// ===== Søg i Køkkenskolen, flere kokkeråd og slibe-»video« i fotos (ejeren 4.12.2026) =====
TK_EGNE['fotos/slibning/udstyr.jpg'] = ['Didriks', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Whetstone_and_knife_Sharpening_tools.jpeg'];
TK_EGNE['fotos/slibning/vinkel.jpg'] = ['xofc', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Coticule-Vielsalm-Opinel.jpg'];
TK_EGNE['fotos/slibning/sten.jpg'] = ['Roger Griffith', 'fri brug (public domain)', 'https://commons.wikimedia.org/wiki/File:Hone_Stone.JPG'];
var KOKKERAAD = [
  ['🧂', 'Salt pastavandet godt', '1 spsk salt pr. 2–3 liter vand. Pastaen kan ikke saltes bagefter.'],
  ['🥩', 'Dup kødet tørt før stegning', 'Vådt kød koger i stedet for at blive brunt. Brug køkkenrulle.'],
  ['🍳', 'Varm panden først', 'Kødet skal sige »tsss«, når det rammer panden. Ellers hænger det fast.'],
  ['⏳', 'Lad kødet hvile', '5 min for bøffer og 10–15 min for steg. Så løber saften ikke ud, når du skærer.'],
  ['🥩', 'Fyld ikke panden for meget', 'Steg kødet i flere hold. Er der for meget på panden, falder varmen, og kødet koger.'],
  ['🥩', 'Tag kødet ud af køleskabet i god tid', '20–30 min før stegning. Så steger det mere jævnt.'],
  ['🔪', 'Skær kødet på tværs af fibrene', 'Så bliver hvert stykke mørt at tygge – vigtigt ved steg, flanksteak og kylling.'],
  ['🧅', 'Løg uden tårer', 'Brug en skarp kniv, og læg løget i køleskabet en halv time før.'],
  ['🧅', 'Steg løg langsomt', 'Bløde, søde løg kræver 10–15 min ved middel varme. Høj varme gør dem bitre.'],
  ['🧄', 'Hvidløg brænder let', 'Kom det i panden til sidst, og steg det kun ½–1 minut.'],
  ['🍋', 'Mere saft af citronen', 'Rul den hårdt på bordet, før du skærer den over.'],
  ['🍋', 'Syre redder kedelig mad', 'Smager maden fladt, så prøv et skvæt citron eller eddike, før du kommer mere salt i.'],
  ['👅', 'Smag til til sidst', 'Salt, syre og lidt sødme gør mest, når maden er færdig.'],
  ['🌿', 'Friske krydderurter holder længere', 'Stil dem i et glas vand i køleskabet, og kom en pose over.'],
  ['🌿', 'Bløde urter til sidst', 'Persille, basilikum og koriander kommes i lige før servering. Rosmarin og timian må gerne koge med.'],
  ['🌶️', 'Rist krydderierne', 'Rist tørre krydderier et minut på en tør pande. Så dufter og smager de meget mere.'],
  ['🫚', 'Frys ingefær og chili', 'Så kan du rive dem direkte fra fryseren, når du skal bruge dem.'],
  ['🔪', 'Skærebrættet glider ikke', 'Læg et fugtigt viskestykke eller et stykke køkkenrulle under.'],
  ['🔪', 'En skarp kniv er sikrest', 'En sløv kniv glider af og skærer i fingrene. Stryg kniven på strygestål ofte.'],
  ['📖', 'Læs opskriften først', 'Find alle ting frem og skær det hele ud, før du tænder for komfuret.'],
  ['🧽', 'Ryd op undervejs', 'Vask op, mens maden simrer. Så er køkkenet næsten rent, når I skal spise.'],
  ['🧊', 'Køl maden hurtigt ned', 'Rester skal i køleskabet inden for 2 timer. Fordel dem i flade bokse.'],
  ['🥔', 'Kartofler i koldt vand', 'Kom kartofler i koldt vand og kog op – så bliver de jævnt møre.'],
  ['🥔', 'Sprøde ovnkartofler', 'Kog dem 5 min, ryst dem i gryden, og bag dem i varm olie ved 220 °C.'],
  ['🍝', 'Gem lidt pastavand', 'En kop af kogevandet gør sovsen cremet og får den til at hænge ved pastaen.'],
  ['🍚', 'Løft ikke låget på risene', 'Damp skal blive i gryden. Lad dem hvile 5–10 min med låg, når de er færdige.'],
  ['🧈', 'Smør og olie sammen', 'Lidt olie i panden gør, at smørret ikke brænder så hurtigt på.'],
  ['🥣', 'Sovs uden klumper', 'Rør mel ud i koldt vand først, og pisk det i den varme sovs, mens den koger.'],
  ['🍲', 'Gryderetter smager bedre dagen efter', 'Smagen sætter sig natten over. Lav gerne dobbelt portion.'],
  ['🥦', 'Grønt med farve', 'Kog grøntsager kort, og skyl dem i koldt vand. Så bliver de sprøde og flot grønne.'],
  ['🐟', 'Fisk hænger ikke fast', 'Panden skal være varm, og fisken tør. Vend den først, når den slipper af sig selv.'],
  ['🍗', 'Saftig kylling', 'Brug et stegetermometer, og tag kyllingen af ved 75 °C i midten. Så bliver den ikke tør.'],
  ['🥚', 'Pæne pocherede æg', 'Brug friske æg, et skvæt eddike i vandet, og lad vandet kun simre.'],
  ['🍞', 'Gammelt brød bliver godt igen', 'Dryp det med lidt vand, og varm det 5 min i ovnen ved 200 °C.'],
  ['🧀', 'Riv osten selv', 'Revet ost i pose indeholder ofte mel og smelter dårligere.'],
  ['🍅', 'Tomater i stuetemperatur', 'Tomater smager mest, når de ikke står i køleskabet.'],
  ['🍰', 'Vej, når du bager', 'Brug en vægt i stedet for dl-mål. Så lykkes kagen hver gang.'],
  ['🥧', 'Kold dej, sprød bund', 'Mørdej skal være kold. Læg den i køleskabet 30 min, før du ruller den ud.'],
  ['🔥', 'Ovnen skal være varm', 'Tænd ovnen i god tid. Bag og steg først, når den har nået temperaturen.'],
  ['🧯', 'Brand i panden', 'Hæld ALDRIG vand på brændende fedt. Læg et låg på, og sluk for varmen.']
];
function raadKort() {
  return '<details class="card frysk kraadk"><summary><span style="font-size:26px">⭐</span> <b>Gode kokkeråd (' + KOKKERAAD.length + ')</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Små tricks, der gør maden bedre</span></summary><div class="frysind">' +
    KOKKERAAD.map(function (x) { return '<div class="kraad"><span>' + x[0] + '</span><p><b>' + x[1] + '</b><br>' + x[2] + '</p></div>' }).join('') + '</div></details>';
}
var SLIB_TRIN = [
  ['fotos/slibning/udstyr.jpg', '1. Find udstyret frem', 'Slibesten, en skarp kniv, et viskestykke og en flaske vand.'],
  ['fotos/slibning/sten.jpg', '2. Læg stenen i vand', 'Lad den ligge i 10 min, til der ikke kommer flere bobler. Læg den på et fugtigt viskestykke.'],
  ['fotos/slibning/vinkel.jpg', '3. Find vinklen', 'Læg kniven på stenen i ca. 15 grader – det er cirka to mønter under ryggen af kniven.'],
  ['fotos/teknik/slibning.jpg', '4. Træk kniven hen over stenen', 'Skub æggen frem over stenen fra hæl til spids 10 gange. Hold samme vinkel hele tiden.'],
  ['fotos/slibning/vinkel.jpg', '5. Vend kniven', 'Slib den anden side lige så mange gange. Mærk efter en lille »grat« langs æggen.'],
  ['fotos/slibning/udstyr.jpg', '6. Den fine side', 'Gentag på den fine side af stenen (fx 3000–6000) med lette strøg. Så bliver æggen glat.'],
  ['fotos/knive/gyuto.jpg', '7. Skyl og test', 'Skyl og tør kniven. Den skal skære let gennem et stykke papir eller skrællen på en tomat.']
];
var _slib = { i: 0, t: null, kor: true };
function slibVis(i) {
  var b = document.getElementById('slibvideo'); if (!b) { clearInterval(_slib.t); return }
  _slib.i = (i + SLIB_TRIN.length) % SLIB_TRIN.length; var s = SLIB_TRIN[_slib.i];
  var img = b.querySelector('img'); img.classList.remove('kb'); void img.offsetWidth; img.src = s[0]; img.classList.add('kb');
  b.querySelector('.sltit').textContent = s[1]; b.querySelector('.sltxt').textContent = s[2];
  b.querySelector('.slprik').innerHTML = SLIB_TRIN.map(function (x, j) { return '<i class="' + (j === _slib.i ? 'on' : '') + '"></i>' }).join('');
  b.querySelector('.slkredit').innerHTML = tkKredit(s[0]);
}
function slibAfspil(start) {
  clearInterval(_slib.t); _slib.kor = start !== false;
  var k = document.getElementById('slibplay'); if (k) k.textContent = _slib.kor ? '⏸️ Pause' : '▶️ Afspil';
  if (_slib.kor) _slib.t = setInterval(function () { slibVis(_slib.i + 1) }, 4500);
}
function slibVideoHtml() {
  return '<h4>🎬 Se kniven blive slebet – trin for trin</h4><div id="slibvideo" class="slvid"><div class="slbill"><img alt="" loading="lazy"></div><div class="slprik"></div><b class="sltit"></b><p class="sltxt"></p>' +
    '<div class="row" style="gap:8px"><button class="l" onclick="slibAfspil(false);slibVis(_slib.i-1)">‹ Forrige</button><button class="l" id="slibplay" onclick="slibAfspil(!_slib.kor)">⏸️ Pause</button><button class="l" onclick="slibAfspil(false);slibVis(_slib.i+1)">Næste ›</button></div><p class="slkredit muted" style="font-size:13px;margin:6px 0 0"></p></div>';
}
(function () {
  var gk = knivKort;
  knivKort = function () { var h = gk.apply(this, arguments), i = h.indexOf('<h4>🪨'); return i >= 0 ? h.slice(0, i) + slibVideoHtml() + h.slice(i) : h };
  function koekSoeg(q) {
    q = (q || '').trim().toLocaleLowerCase('da-DK');
    var kort = document.querySelectorAll('#dlgin details.card'), n = 0;
    kort.forEach(function (d) {
      var dele = d.querySelectorAll('.kraad'), traf = false;
      if (dele.length) dele.forEach(function (r) { var ok = !q || r.textContent.toLocaleLowerCase('da-DK').indexOf(q) >= 0; r.style.display = ok ? '' : 'none'; if (ok && q) { traf = true; n++ } });
      var hel = !q || d.textContent.toLocaleLowerCase('da-DK').indexOf(q) >= 0;
      if (!dele.length && hel && q) n++;
      d.style.display = hel ? '' : 'none'; d.open = !!q && (traf || hel);
    });
    var st = document.getElementById('koeksoegsvar'); if (st) st.textContent = q ? (n ? 'Fundet ' + n + ' sted' + (n === 1 ? '' : 'er') + '.' : 'Intet fundet. Prøv et andet ord, fx »kniv«, »æg« eller »kylling«.') : '';
  }
  window.koekSoeg = koekSoeg;
  visKoekkenskole = function () {
    dlgin.innerHTML = '<h2>💡 Køkkenskolen</h2><p class="muted" style="margin-top:-4px">Gode råd i køkkenet. Søg, eller tryk på et emne.</p>' +
      '<input type="search" class="koeksoeg" placeholder="🔍 Søg fx »æg«, »kniv«, »kylling«" oninput="koekSoeg(this.value)" spellcheck="true"><p id="koeksoegsvar" class="muted" style="margin:4px 0 0"></p>' +
      [raadKort(), termometerKort(), aegKort(), knivKort(), grillKort(), afmKort(), andreKort(), frysKort()].join('');
    if (!dlg.open) dlg.showModal();
    slibVis(0); slibAfspil(true);
  };
  var _d = document.getElementById('dlg'); if (_d) _d.addEventListener('close', function () { clearInterval(_slib.t) });
  var st = document.createElement('style');
  st.textContent = '.koeksoeg{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:12px 14px;border-radius:14px;border:2px solid #fde68a;margin-top:6px}.slvid{background:#0f172a;color:#fff;border-radius:16px;padding:10px;margin:8px 0 14px}.slbill{overflow:hidden;border-radius:12px;aspect-ratio:4/3;background:#000}.slbill img{width:100%;height:100%;object-fit:cover;display:block}.slbill img.kb{animation:slkb 4.5s ease-in-out both}@keyframes slkb{0%{transform:scale(1.02) translate(0,0);opacity:.2}12%{opacity:1}100%{transform:scale(1.15) translate(-3%,-2%)}}.slprik{display:flex;gap:5px;justify-content:center;margin:8px 0}.slprik i{width:8px;height:8px;border-radius:50%;background:#475569}.slprik i.on{background:#fbbf24}.slvid .sltit{font-size:18px}.slvid .sltxt{margin:4px 0 8px;color:#e2e8f0}.slvid .l{flex:1;min-height:46px}.slvid .slkredit,.slvid .slkredit a{color:#94a3b8}';
  document.head.appendChild(st);
})();

TK_EGNE['fotos/termometer/kylling-digital.jpg'] = ['USDA', 'fri brug (public domain)', 'https://commons.wikimedia.org/wiki/File:Proper_Food_Safety_Behaviors-Appliences_and_Thermometers_(20120106-OC-AMW-0080).jpg'];
TK_EGNE['fotos/termometer/kylling-analog.jpg'] = ['USDA', 'fri brug (public domain)', 'https://commons.wikimedia.org/wiki/File:Proper_Food_Safety_Behaviors-Appliences_and_Thermometers_(20120106-OC-AMW-0072).jpg'];
TK_EGNE['fotos/termometer/grill-digital.jpg'] = ['USDA', 'fri brug (public domain)', 'https://commons.wikimedia.org/wiki/File:Proper_Food_Safety_Behaviors-Appliences_and_Thermometers_(20120105-OC-AMW-0125).jpg'];
TK_EGNE['fotos/termometer/infraroed.jpg'] = ['KalWadin', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Industrial_infrared_thermometer_with_additional_temperature_probe.jpg'];
TK_EGNE['fotos/termometer/grill-ledning.jpg'] = ['Corvair Owner', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Smoked_lamb_shanks_on_the_Big_Green_Egg.jpg'];
(function () {
  var gt = termometerKort;
  termometerKort = function () {
    var ekstra = [
      ['kylling-digital', 'Digitalt lommetermometer i kyllingebryst', 'Stik det ind fra siden, så spidsen sidder midt i det tykkeste sted.'],
      ['kylling-analog', 'Analogt lommetermometer', 'Billigt og lille. Vent 10–15 sekunder, til viseren står stille.'],
      ['grill-digital', 'Termometer ved grillen', 'Mål hvert stykke kød – de bliver ikke færdige på samme tid.'],
      ['grill-ledning', 'Ledning i kødet i grillen', 'Låget kan blive lukket, mens du holder øje med temperaturen.'],
      ['infraroed', 'Infrarødt termometer (pistol)', 'Måler kun overfladen – fx panden, pizzastenen eller olien. Det kan IKKE måle, om kødet er færdigt indeni.']
    ];
    var h = gt(), html = ekstra.map(function (t) { return tkFotoHtml('fotos/termometer/' + t[0] + '.jpg', t[1]) + '<p style="margin-top:0">' + t[2] + '</p>' }).join('');
    var i = h.indexOf('<h4>✅'); return i >= 0 ? h.slice(0, i) + html + h.slice(i) : h;
  };
})();

// ===== Forsiden passer til skærmen – ingen rulning op og ned (ejeren 4.12.2026) =====
(function () {
  function tilpas() {
    var m = document.getElementById('main'), t = m && m.querySelector(':scope > .tiles'), h = m && m.querySelector(':scope > .fhero'), nav = document.getElementById('nav');
    var paa = !!(t && h);
    document.documentElement.classList.toggle('forside-fast', paa);
    if (!paa) return;
    var H = window.innerHeight, nt = nav ? nav.getBoundingClientRect().top : H, navTop = nt > H / 2 ? nt : H;
    h.style.height = Math.max(90, Math.min(210, Math.round(H * 0.17))) + 'px'; h.style.minHeight = '0';
    var tiles = [].slice.call(t.children).filter(function (x) { return x.offsetParent !== null });
    var raekker = Math.ceil(tiles.length / 2) || 1, gap = parseFloat(getComputedStyle(t).rowGap) || 12;
    var top = t.getBoundingClientRect().top + (window.scrollY || 0) - (window.scrollY || 0);
    // Version 205: plads til knapper under felterne (fx »Til andre app-brugere« for ejeren), så de ikke gemmer sig
    var efter = 0, el = t.nextElementSibling; while (el) { if (el.offsetParent !== null) { var cs = getComputedStyle(el); efter += el.offsetHeight + (parseFloat(cs.marginTop) || 0) + (parseFloat(cs.marginBottom) || 0) } el = el.nextElementSibling }
    var plads = navTop - t.getBoundingClientRect().top - 10 - efter;
    var hoejde = Math.max(84, Math.floor((plads - gap * (raekker - 1)) / raekker));
    tiles.forEach(function (x) { x.style.height = hoejde + 'px'; x.style.minHeight = '0' });
    // Kan det hele stadig ikke være der, må man gerne rulle
    var sidst = t; el = t.nextElementSibling; while (el) { if (el.offsetParent !== null) sidst = el; el = el.nextElementSibling }
    var over = sidst.getBoundingClientRect().bottom - navTop + 2;
    if (over > 0) { var h2 = Math.max(84, hoejde - Math.ceil(over / raekker)); tiles.forEach(function (x) { x.style.height = h2 + 'px' }) }
    if (sidst.getBoundingClientRect().bottom > navTop + 2) { document.documentElement.classList.remove('forside-fast'); tiles.forEach(function (x) { x.style.height = ''; x.style.minHeight = '' }) }
    window.scrollTo(0, 0);
  }
  var st = document.createElement('style');
  st.textContent = 'html.forside-fast,html.forside-fast body{overflow:hidden;overscroll-behavior:none}html.forside-fast #main .tile .tn{font-size:clamp(17px,4.6vw,22px)}#main>.tiles .tile{padding:10px 12px}#main>.tiles .tile .tn{line-height:1.12;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}#main>.tiles .tile .ti{display:block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.25}';
  document.head.appendChild(st);
  var m = document.getElementById('main');
  if (m) new MutationObserver(function () { requestAnimationFrame(tilpas) }).observe(m, { childList: true });
  window.addEventListener('resize', tilpas); window.addEventListener('orientationchange', function () { setTimeout(tilpas, 300) });
  setTimeout(tilpas, 0);
})();

// ===== Alt om æg – med fotos (ejeren 4.12.2026) =====
TK_EGNE['fotos/aeg/vandglas-frisk.jpg'] = ['LuciodeMoraes', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Egg_in_a_glass_of_water.jpg'];
TK_EGNE['fotos/aeg/vandglas-test.jpg'] = ['Castpoggio (bearbejdet)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%22Study_of_body_floatation_as_a_function_of_salinity%22.jpg'];
TK_EGNE['fotos/aeg/vandglas-to.jpg'] = ['Castpoggio', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%22Study_of_body_floatation_as_a_function_of_salinity%22.jpg'];
TK_EGNE['fotos/aeg/bloedkogt-kop.jpg'] = ['cyclonebill', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Kaffe_og_bl%C3%B8dkogt_%C3%A6g_(4954047467).jpg'];
TK_EGNE['fotos/aeg/bloedkogt-aaben.jpg'] = ['Maria Eklind', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Egg_(Explored_2015-11-02)_-_Flickr_-_Maria_Eklind.jpg'];
(function () {
  var F = function (s, t) { return tkFotoHtml(s, t) };
  aegKort = function () {
    var tider = [['4 min', 'Meget blødt', 'Hviden lige stivnet, blommen helt flydende – til at dyppe brød i.'], ['5–6 min', 'Blødkogt', 'Fast hvide, blød og cremet blomme. Klassisk i æggebægeret.'], ['7 min', 'Smilende', 'Blommen er fast i kanten og blød i midten – perfekt på rugbrød.'], ['8–9 min', 'Næsten hårdkogt', 'Blommen er fast, men stadig gylden og saftig.'], ['10–11 min', 'Hårdkogt', 'Helt fast blomme – til æggemad, salat og madpakke.']];
    var svg = '<svg viewBox="0 0 470 225" class="aegsvg" role="img" aria-label="Fire glas med vand: ægget ligger ned, skråner, står op eller flyder">' + [[0, 165, 90, 'Frisk', '#15803d'], [118, 160, 45, 'Ca. 1 uge', '#65a30d'], [236, 152, 0, 'Ca. 2–3 uger', '#b45309'], [354, 58, 0, 'Gammelt', '#b91c1c']].map(function (g) {
      return '<g transform="translate(' + g[0] + ',0)"><path d="M10 30h90l-8 150q-1 10-10 10H28q-9 0-10-10z" fill="#e0f2fe" stroke="#94a3b8" stroke-width="3"/><path d="M14 60h82l-6 120q-1 8-8 8H28q-7 0-8-8z" fill="#7dd3fc" opacity=".55"/><ellipse cx="55" cy="' + g[1] + '" rx="17" ry="23" fill="#fef3c7" stroke="#d6a85b" stroke-width="2.5" transform="rotate(' + g[2] + ' 55 ' + g[1] + ')"/><text x="55" y="212" text-anchor="middle" font-size="15" font-weight="700" fill="' + g[4] + '">' + g[3] + '</text></g>';
    }).join('') + '</svg>';
    return '<details class="card frysk"><summary><span style="font-size:26px">🥚</span> <b>Alt om æg – friskhed, kogetider og gode idéer</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Med fotos – tryk for at læse</span></summary><div class="frysind">' +
      '<h4>🥛 Er ægget friskt? Vandglas-testen</h4><ol><li>Fyld et højt glas med <b>koldt vand</b>.</li><li>Læg ægget forsigtigt ned med en ske.</li><li>Se, hvad det gør:</li></ol>' +
      F('fotos/aeg/vandglas-frisk.jpg', 'Friskt æg: det lægger sig ned på bunden af glasset') +
      F('fotos/aeg/vandglas-test.jpg', 'Sådan ser de fire trin ud: frisk, ca. 1 uge, 2–3 uger og gammelt (fotomontage lavet ud fra et rigtigt foto af et æg i vand)') +
      '<ul><li><b>Ligger fladt på bunden</b> – helt frisk. Bedst til spejlæg og pocherede æg.</li><li><b>Skråner op</b> – ca. en uge. Fint til alt.</li><li><b>Står op på spidsen</b> – ældre, men god. Brug det til hårdkogte æg, bagning og omelet.</li><li><b>Flyder op</b> – gammelt. Slå det ud i en kop og lugt til det. Lugter det af svovl, så smid det ud.</li></ul>' +
      '<p><b>Hvorfor?</b> Ægget har en lille luftlomme i den brede ende. Den bliver større, jo ældre ægget er – så får det mere opdrift.</p>' +
      '<h4>⏱️ Sådan koger du æg – trin for trin</h4><ol><li>Tag æggene ud af køleskabet 10 min før (så revner de ikke så let).</li><li>Kog vand i en gryde – så meget, at æggene dækkes.</li><li>Læg æggene forsigtigt ned i det <b>kogende</b> vand med en ske.</li><li>Skru lidt ned, så vandet småkoger, og tag tid fra nu.</li><li>Hæld vandet fra, og skyl æggene i <b>koldt vand</b> i 1–2 min. Så stopper kogningen, og de er lettere at pille.</li></ol>' +
      '<div class="aegtid">' + tider.map(function (r) { return '<div class="aegrk"><span class="aegmin">⏱️ ' + r[0] + '</span><div><b>' + r[1] + '</b><br>' + r[2] + '</div></div>' }).join('') + '</div>' +
      F('fotos/teknik/aeg.jpg', 'Fra venstre: blødkogt, smilende og hårdkogt æg') +
      F('fotos/aeg/bloedkogt-aaben.jpg', 'Blødkogt æg – fast hvide og flydende blomme') +
      F('fotos/aeg/bloedkogt-kop.jpg', 'Et blødkogt æg i æggebæger til morgenkaffen') +
      '<p class="muted" style="font-size:15px">Tiderne gælder for mellemstore æg, der kommer direkte fra køleskabet. Store æg: læg 1 min til. Små æg: træk 1 min fra.</p>' +
      '<h4>🍳 Andre måder at lave æg på</h4>' +
      F('fotos/retter/spejlaeg.jpg', 'Spejlæg') + '<p style="margin-top:0"><b>Spejlæg:</b> Smør på panden ved middel varme. Slå ægget ud, og steg 3–4 min, til hviden er stivnet. Læg låg på, hvis toppen skal være fast.</p>' +
      F('fotos/retter/v4/f-roraeg.jpg', 'Røræg') + '<p style="margin-top:0"><b>Røræg:</b> Pisk 2 æg med 1 spsk mælk og lidt salt. Rør dem langsomt ved lav varme, og tag panden af, mens de stadig er lidt bløde.</p>' +
      F('fotos/retter/omelet.jpg', 'Omelet') + '<p style="margin-top:0"><b>Omelet:</b> Pisk 3 æg, hæld dem på en varm pande med smør, og træk kanten ind mod midten. Kom fyld på den ene halvdel, og fold den.</p>' +
      F('fotos/retter/v3/std-aeggekage.jpg', 'Æggekage') + '<p style="margin-top:0"><b>Æggekage:</b> 4 æg, 1 dl mælk, 1 spsk mel. Steg ved lav varme med låg i ca. 10 min. Server med bacon, purløg og rugbrød.</p>' +
      F('fotos/retter/shakshuka.jpg', 'Shakshuka – æg i tomatsovs') + '<p style="margin-top:0"><b>Shakshuka:</b> Lav en tyk tomatsovs med løg og peber. Lav små huller, slå æggene ned i dem, og lad dem simre under låg i 6–8 min.</p>' +
      F('fotos/retter/v4/d-aeggesalat.jpg', 'Æggesalat') + '<p style="margin-top:0"><b>Pocheret æg:</b> Lad vand simre med et skvæt eddike. Rør en hvirvel, og hæld ægget ned i midten. 3 minutter – så er blommen flydende.</p>' +
      '<h4>💡 Gode råd om æg</h4><ul><li>Opbevar æg i køleskabet med spidsen nedad.</li><li>Gamle æg er nemmest at pille, når de er kogt. Nye æg er bedst til spejlæg og pocherede æg.</li><li>Revner ægget, når det koges? Kom en knivspids salt i vandet – så løber hviden ikke så meget ud.</li><li><b>Lette at pille:</b> Salt i vandet gør ikke skallen lettere at pille – det hjælper kun, hvis ægget revner. Det, der virker: brug æg, der er 1–2 uger gamle, læg dem i vandet, når det <b>allerede koger</b>, og køl dem i <b>iskoldt vand</b> bagefter. Slå skallen let i den brede ende, og pil under rindende vand.</li><li>Kogte æg kan holde 1 uge i køleskabet med skallen på.</li><li>Æggehvider kan fryses og bruges til marengs bagefter.</li><li>Kig altid på datoen på bakken.</li></ul>' +
      '</div></details>';
  };
})();

// ===== Indstillinger: Gem eller Fortryd (ejeren 4.12.2026) =====
(function () {
  var foer = null;
  function nu() { try { return JSON.stringify(D) } catch (e) { return '' } }
  function opfrisk() { try { brugIndstil() } catch (e) {} try { brugFoto() } catch (e) {} try { brugAppIkon() } catch (e) {} try { vis() } catch (e) {} }
  var vi = visIndstillinger;
  visIndstillinger = function () {
    if (foer === null) foer = nu();
    vi.apply(this, arguments);
    var bar = document.createElement('div'); bar.className = 'indstbar';
    var aendret = foer !== nu();
    bar.innerHTML = '<span>' + (aendret ? '✏️ Du har ændringer, der ikke er gemt' : 'Ingen ændringer endnu') + '</span><div><button class="l" onclick="indstFortryd()" ' + (aendret ? '' : 'disabled') + '>↩️ Fortryd</button><button class="b" onclick="indstGem()">💾 Gem</button></div>';
    dlgin.appendChild(bar);
  };
  window.indstGem = function () { foer = null; try { save() } catch (e) {} dlg.close(); toast('Indstillingerne er gemt 💾') };
  window.indstFortryd = function () {
    if (foer === null) return;
    D = JSON.parse(foer); try { flet() } catch (e) {} try { save() } catch (e) {}
    opfrisk(); var gl = foer; foer = null; visIndstillinger(); toast('Alt er sat tilbage, som det var ↩️');
  };
  dlg.addEventListener('close', function () {
    setTimeout(function () {
      if (dlg.open || foer === null) return;
      if (foer === nu()) { foer = null; return }
      if (confirm('Vil du gemme dine ændringer i Indstillinger?\n\nOK = Gem\nAnnuller = Fortryd og sæt alt tilbage')) { foer = null; save(); toast('Indstillingerne er gemt 💾') }
      else { D = JSON.parse(foer); foer = null; try { flet() } catch (e) {} save(); opfrisk(); toast('Alt er sat tilbage, som det var ↩️') }
    }, 50);
  });
  var st = document.createElement('style');
  st.textContent = '.indstbar{position:sticky;bottom:-1px;margin:14px -16px -16px;padding:10px 14px calc(10px + env(safe-area-inset-bottom));background:var(--card,#fff);border-top:2px solid #fde68a;box-shadow:0 -6px 16px rgba(0,0,0,.08);display:flex;flex-direction:column;gap:8px;z-index:5}.indstbar span{font-size:15px;font-weight:700;text-align:center}.indstbar div{display:flex;gap:8px}.indstbar button{flex:1;min-height:52px;font-size:18px}.indstbar button:disabled{opacity:.45}';
  document.head.appendChild(st);
})();

// ===== Baggrundsfarve også i bunden (ejeren 4.12.2026) =====
(function () {
  var bi0 = brugIndstil;
  function lys(hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) > 150 }
  brugIndstil = function () {
    bi0.apply(this, arguments);
    var nav = document.getElementById('nav'); if (!nav) return;
    var bi = typeof BGFARVER === 'object' && BGFARVER ? BGFARVER[Number((D.indstil || {}).bgfarve) - 1] : null;
    var mork = matchMedia('(prefers-color-scheme: dark)').matches;
    if (bi && !mork) { nav.style.setProperty('background', bi[2], 'important'); nav.style.setProperty('border-color', bi[2], 'important'); nav.style.color = lys(bi[2]) ? '#1f2937' : '#fff'; nav.classList.toggle('navmork', !lys(bi[2])) }
    else { nav.style.removeProperty('background'); nav.style.removeProperty('border-color'); nav.style.color = ''; nav.classList.remove('navmork') }
  };
  var st = document.createElement('style'); st.textContent = '#nav.navmork button:not(.on),#nav.navmork button:not(.on) *{color:#fff!important}#nav.navmork button:not(.on){background:rgba(255,255,255,.15)!important}'; document.head.appendChild(st);
  try { brugIndstil() } catch (e) {}
})();

// ===== Skriv til Søren – beskeder i appen (ejeren 4.12.2026) =====
// Kræver at supabase-beskeder.sql er kørt én gang i Supabase. Ellers bruges den gamle måde (SMS/mail).
var SKABELONER = ['Appen virker ikke, når jeg …', 'Jeg kan ikke finde …', 'Jeg har en idé til appen: …', 'Der er en fejl i en opskrift: …', 'Tak for appen! 😊'];
function billedTilData(f) {
  return new Promise(function (ok) {
    var img = new Image(); img.onload = function () {
      var mx = 900, sk = Math.min(1, mx / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * sk); c.height = Math.round(img.height * sk); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src); ok(c.toDataURL('image/jpeg', 0.7));
    }; img.onerror = function () { ok(null) }; img.src = URL.createObjectURL(f);
  });
}
function beskedHtml(b, mig) {
  var egen = mig ? !b.fra_ejer : b.fra_ejer;
  return '<div class="bsk ' + (egen ? 'egen' : '') + '"><div>' + esc(b.tekst || '').replace(/\n/g, '<br>') + '</div>' +
    (b.billeder || []).map(function (s) { return /^data:image\/jpeg;base64,/.test(s) ? '<img src="' + s + '" alt="" onclick="window.open(this.src)">' : '' }).join('') +
    '<span>' + (b.fra_ejer ? esc(EJER) : (mig ? 'Dig' : esc(b.navn || 'Bruger'))) + ' · ' + new Date(b.dato).toLocaleString('da-DK', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</span></div>';
}
(function () {
  var gammelSend = sendHjaelp;
  visHjaelp = function () {
    hjaelpFiler = [];
    dlgin.innerHTML = '<h2>💬 Skriv til ' + esc(EJER) + '</h2><p class="muted" style="margin-top:-4px">Kun ' + esc(EJER) + ' kan se det, du skriver her. Andre brugere kan ikke.</p>' +
      '<div id="bsktraad" class="bsktraad"><p class="muted">Henter beskeder …</p></div>' +
      '<p style="margin:10px 0 4px"><b>Hurtige tekster</b> – tryk for at bruge</p><div class="chips" style="flex-wrap:wrap">' + SKABELONER.map(function (t, i) { return '<button class="chip" onclick="var x=document.getElementById(\'hjtekst\');x.value=SKABELONER[' + i + '];x.focus()">' + esc(t.replace(' …', '').replace(': …', '')) + '</button>' }).join('') + '</div>' +
      '<textarea id="hjtekst" placeholder="Skriv din besked …" spellcheck="true" lang="da" autocapitalize="sentences" style="min-height:100px;margin-top:8px"></textarea>' +
      '<label class="l" style="display:block;text-align:center;margin:10px 0 0;cursor:pointer;color:inherit;background:var(--felt);border-radius:14px;padding:12px;font-weight:700">🖼️ Vælg billeder (højst 3)<input type="file" accept="image/*" multiple hidden onchange="hjaelpFiler=[...this.files].slice(0,3);document.getElementById(\'hjfil\').innerHTML=hjaelpFiler.map(f=>\'✔ \'+esc(f.name)).join(\'<br>\')"></label><div id="hjfil" class="muted" style="margin-top:6px"></div>' +
      '<div class="row" style="margin-top:12px"><button class="b" style="flex:1;min-height:52px" onclick="sendHjaelp()">📤 Send</button><button class="l" onclick="dlg.close()">Luk</button></div>';
    if (!dlg.open) dlg.showModal();
    hentMineBeskeder();
  };
  window.hentMineBeskeder = async function () {
    var el = document.getElementById('bsktraad'); if (!el) return;
    var g = LOGIN_TIL && loginGemt(); if (!g || !g.kode) { el.innerHTML = ''; return }
    try {
      var l = await rpc('mine_beskeder', { k: g.kode }) || [];
      el.innerHTML = l.length ? l.map(function (b) { return beskedHtml(b, true) }).join('') : '<p class="muted">Ingen beskeder endnu. Skriv den første herunder.</p>';
      el.scrollTop = el.scrollHeight;
      var svar = l.filter(function (b) { return b.fra_ejer }).length; localStorage.setItem(KEY + '-svarset', svar);
    } catch (e) { el.innerHTML = '' }
  };
  sendHjaelp = async function () {
    var tekst = document.getElementById('hjtekst').value.trim();
    if (!tekst && !hjaelpFiler.length) { alert('Skriv en besked først'); return }
    if (tekst) { var fejl = tjekTekst(tekst); if (fejl) { alert('Ikke sendt: ' + fejl); return } }
    var g = LOGIN_TIL && loginGemt();
    if (g && g.kode && navigator.onLine !== false) {
      try {
        var bill = (await Promise.all(hjaelpFiler.filter(function (f) { return /^image\//.test(f.type) }).slice(0, 3).map(billedTilData))).filter(Boolean);
        var ok = await rpc('besked_send', { k: g.kode, tekst: (tekst ? tekst + '\n\n' : '') + '(app-version ' + APP_VERSION + ')', billeder: bill });
        if (ok === true) { hjaelpFiler = []; document.getElementById('hjtekst').value = ''; document.getElementById('hjfil').innerHTML = ''; toast('Sendt til ' + EJER + ' ✔'); hentMineBeskeder(); return }
      } catch (e) {}
    }
    gammelSend();
  };
  // Svar fra Søren vises på forsiden
  async function tjekSvar() {
    var g = LOGIN_TIL && loginGemt(); if (!g || !g.kode || erEjer() || navigator.onLine === false) return;
    try { var l = await rpc('mine_beskeder', { k: g.kode }) || []; var n = l.filter(function (b) { return b.fra_ejer }).length, set = Number(localStorage.getItem(KEY + '-svarset') || 0);
      if (n > set) toast('📩 Du har fået svar fra ' + EJER + ' – se under ⚙️ Indstillinger'); } catch (e) {}
  }
  setTimeout(tjekSvar, 4000);

  // ----- Ejerens indbakke -----
  window.visIndbakke = async function (aaben) {
    dlgin.innerHTML = '<h2>📥 Beskeder fra brugerne</h2><p class="muted" style="margin-top:-4px">Kun du kan se dette.</p><div id="indb"><p class="muted">Henter …</p></div><div class="row" style="margin-top:12px"><button class="l" style="flex:1" onclick="visIndstillinger()">‹ Tilbage</button></div>';
    if (!dlg.open) dlg.showModal();
    var el = document.getElementById('indb'), l;
    try { l = await rpc('ejer_beskeder', { k: ejerKode() }) } catch (e) { l = undefined }
    if (!Array.isArray(l)) { el.innerHTML = '<div style="background:#fff7ed;border-radius:14px;padding:12px"><b>Beskeder er ikke slået til endnu.</b><p>Det skal gøres én gang i Supabase:</p><ol><li>Tryk på knappen herunder – så kopieres opsætningen, og Supabase åbner.</li><li>Sæt ind (hold fingeren → Indsæt) og tryk <b>Run</b>.</li></ol><button class="b" style="width:100%" onclick="kopierBeskedSql()">📋 Kopiér og åbn Supabase</button></div>'; return }
    var tr = {}; l.forEach(function (b) { (tr[b.kode] = tr[b.kode] || []).push(b) });
    var koder = Object.keys(tr).sort(function (a, b) { return new Date(tr[b][tr[b].length - 1].dato) - new Date(tr[a][tr[a].length - 1].dato) });
    if (!koder.length) { el.innerHTML = '<p class="muted">Ingen har skrevet endnu.</p>'; return }
    el.innerHTML = koder.map(function (k) {
      var t = tr[k], nye = t.filter(function (b) { return !b.fra_ejer && !b.laest }).length, navn = (t.find(function (b) { return b.navn }) || {}).navn || 'Ukendt';
      return '<details class="card indbk" ' + (aaben === k ? 'open' : '') + ' ontoggle="if(this.open)rpc(\'ejer_laest\',{k:ejerKode(),til:\'' + k + '\'}).catch(function(){})"><summary><b>👤 ' + esc(navn) + '</b> ' + (nye ? '<span class="nyb">' + nye + ' ny' + (nye > 1 ? 'e' : '') + '</span>' : '') + '<br><span class="muted" style="font-size:14px">' + esc((t[t.length - 1].tekst || '📷 billede').slice(0, 60)) + '</span></summary>' +
        '<div class="bsktraad">' + t.map(function (b) { return beskedHtml(b, false) }).join('') + '</div>' +
        '<textarea id="sv_' + k + '" placeholder="Skriv et svar til ' + esc(navn) + ' …" spellcheck="true" lang="da" style="min-height:70px;margin-top:8px"></textarea><button class="b" style="width:100%;margin-top:6px" onclick="ejerSvar(\'' + k + '\')">📤 Send svar</button></details>';
    }).join('');
  };
  window.ejerSvar = async function (k) {
    var t = document.getElementById('sv_' + k).value.trim(); if (!t) return;
    try { if ((await rpc('ejer_svar', { k: ejerKode(), til: k, tekst: t })) === true) { toast('Svar sendt ✔'); visIndbakke(k) } else alert('Svaret blev ikke sendt.') } catch (e) { alert('Svaret blev ikke sendt. Er du på nettet?') }
  };
  window.kopierBeskedSql = async function () {
    try { var sql = await (await fetch('supabase-beskeder.sql', { cache: 'no-store' })).text(); await navigator.clipboard.writeText(sql); toast('Opsætningen er kopieret 📋') } catch (e) { alert('Kunne ikke kopiere. Filen hedder supabase-beskeder.sql på GitHub.') }
    window.open(LOGIN.url.replace('https://', 'https://supabase.com/dashboard/project/').replace('.supabase.co', '') + '/sql/new', '_blank');
  };
  // Knap i Indstillinger – kun for ejeren
  var vi2 = visIndstillinger;
  visIndstillinger = function () {
    vi2.apply(this, arguments);
    if (!erEjer()) return;
    var k = document.createElement('button'); k.className = 'b'; k.style.cssText = 'width:100%;margin:8px 0;min-height:56px;font-size:18px'; k.textContent = '📥 Beskeder fra brugerne'; k.onclick = function () { visIndbakke() };
    var h2 = dlgin.querySelector('h2'); if (h2) h2.after(k);
    rpc('ejer_beskeder', { k: ejerKode() }).then(function (l) { if (!Array.isArray(l)) return; var n = l.filter(function (b) { return !b.fra_ejer && !b.laest }).length; if (n) k.textContent = '📥 Beskeder fra brugerne (' + n + ' nye)' }).catch(function () {});
  };
  var st = document.createElement('style');
  st.textContent = '.bsktraad{max-height:45vh;overflow:auto;display:flex;flex-direction:column;gap:8px;padding:4px 0}.bsk{max-width:85%;align-self:flex-start;background:var(--felt,#f3f4f6);border-radius:16px 16px 16px 4px;padding:8px 12px;font-size:16px}.bsk.egen{align-self:flex-end;background:#dcfce7;border-radius:16px 16px 4px 16px}.bsk img{display:block;max-width:100%;border-radius:10px;margin-top:6px}.bsk span{display:block;font-size:12px;color:#6b7280;margin-top:4px}.indbk summary{cursor:pointer;list-style:none}.nyb{background:#e11d48;color:#fff;border-radius:10px;padding:1px 8px;font-size:13px;margin-left:6px}';
  document.head.appendChild(st);
})();
(function(){var st=document.createElement('style');st.textContent='.aegtid{display:flex;flex-direction:column;gap:8px;margin:8px 0}.aegrk{display:flex;gap:10px;align-items:flex-start;background:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 1px 4px rgba(0,0,0,.06)}.aegmin{flex:none;min-width:88px;font-weight:800;color:#b45309;white-space:nowrap}.aegrk div{font-size:16px;line-height:1.35;white-space:normal}';document.head.appendChild(st)})();

// ===== Siden må ikke kunne skubbes til siden (ejeren 4.12.2026) =====
(function () {
  var st = document.createElement('style');
  st.textContent = 'html,body{overflow-x:hidden!important;max-width:100%;overscroll-behavior-x:none;touch-action:manipulation}#main,dialog,#dlgin{overflow-x:hidden;max-width:100%}input,select,textarea{font-size:16px!important}img,video,table,svg{max-width:100%}';
  document.head.appendChild(st);
  // Stop vandret skub af hele siden (vandrette lister med knapper kan stadig rulles)
  var sx = 0, sy = 0;
  document.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY } }, { passive: true });
  document.addEventListener('touchmove', function (e) {
    if (e.touches.length > 1) { e.preventDefault(); return }
    var dx = Math.abs(e.touches[0].clientX - sx), dy = Math.abs(e.touches[0].clientY - sy);
    if (dx <= dy) return;
    for (var el = e.target; el && el !== document.body; el = el.parentElement) { if (el.scrollWidth > el.clientWidth + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowX)) return; if (el.type === 'range') return }
    e.preventDefault();
  }, { passive: false });
  document.addEventListener('gesturestart', function (e) { e.preventDefault() });
  window.addEventListener('scroll', function () { if (window.scrollX) window.scrollTo(0, window.scrollY) });
})();

// ===== Sådan steger du en bøf – rød, rosa eller gennemstegt (ejeren 4.12.2026) =====
TK_EGNE['fotos/boef/rosa-roed.jpg'] = ['CoralBrowne', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Perfectly_Done.JPG'];
TK_EGNE['fotos/boef/rosa.jpg'] = ['MCB', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Tri-tip-MCB.jpg'];
TK_EGNE['fotos/boef/gennemstegt.jpg'] = ['LuvsMG481', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Well_done_piece_of_steak.jpg'];
function snit(c) {
  return '<svg class="bsnit" viewBox="0 0 90 56" aria-hidden="true"><rect x="2" y="4" width="86" height="48" rx="14" fill="#5b3a22"/><rect x="6" y="8" width="78" height="40" rx="11" fill="#8b5e3c"/><rect x="11" y="13" width="68" height="30" rx="9" fill="' + c + '" opacity=".75"/><rect x="18" y="19" width="54" height="18" rx="7" fill="' + c + '"/></svg>';
}
function boefKort() {
  var g = [
    ['#7f1d1d', 'Rå (blue)', '45–50 °C', 'Helt rød og kold i midten. Kun brunet udenpå.', '½–1 min'],
    ['#b91c1c', 'Rød (rare)', '50–52 °C', 'Rød og saftig i midten, varm hele vejen.', '1½–2 min'],
    ['#e11d48', 'Rosa-rød (medium rare)', '54–57 °C', 'Rosa-rød i midten. Den mest populære – mør og saftig.', '2½–3 min'],
    ['#f472b6', 'Rosa (medium)', '58–62 °C', 'Rosa i midten, lysere ud mod kanten.', '3½–4 min'],
    ['#d6a38a', 'Næsten gennemstegt (medium well)', '63–67 °C', 'Kun en svag rosa stribe i midten.', '4½–5 min'],
    ['#8b5e3c', 'Gennemstegt (well done)', '70 °C +', 'Brun hele vejen igennem. Mindre saftig.', '6–7 min']
  ];
  return '<details class="card frysk"><summary><span style="font-size:26px">🥩</span> <b>Sådan steger du en bøf – rød, rosa eller gennemstegt</b><span class="muted" style="display:block;font-size:16px;font-weight:400">Med fotos, tider og temperaturer</span></summary><div class="frysind">' +
    '<h4>🔥 Sådan gør du</h4><ol><li>Tag bøffen ud af køleskabet <b>30 min før</b>, så den steger jævnt.</li><li>Dup den <b>tør</b> med køkkenrulle.</li><li>Varm panden godt op (høj varme) med lidt olie, til den næsten ryger.</li><li>Krydr med salt og peber lige før, og læg bøffen på panden. Lad den ligge stille – flyt den ikke.</li><li>Vend den <b>én gang</b>. Kom evt. smør, hvidløg og timian på til sidst, og øs smørret over.</li><li>Lad bøffen <b>hvile 5 min</b> på et bræt, før du skærer. Så bliver saften i kødet.</li></ol>' +
    '<h4>🌡️ Hvor stegt skal den være?</h4><p class="muted" style="margin-top:0">Tiderne er pr. side for en bøf på ca. 2,5 cm på en meget varm pande. Det sikreste er et stegetermometer i midten. Tag bøffen af 2–3 grader før – den stiger, mens den hviler.</p>' +
    '<div class="aegtid">' + g.map(function (r) { return '<div class="aegrk">' + snit(r[0]) + '<div><b>' + r[1] + '</b> · ' + r[2] + '<br>' + r[3] + '<br><span class="muted">⏱️ ' + r[4] + ' pr. side</span></div></div>' }).join('') + '</div>' +
    tkFotoHtml('fotos/boef/rosa-roed.jpg', 'Rosa-rød (medium rare) – rød og saftig i midten') +
    tkFotoHtml('fotos/boef/rosa.jpg', 'Rosa (medium) – rosa i midten, brun ud mod kanten') +
    tkFotoHtml('fotos/boef/gennemstegt.jpg', 'Gennemstegt (well done) – brun hele vejen igennem') +
    '<h4>👆 Uden termometer: tryk-testen</h4><p>Tryk på bøffen med en finger. Sammenlign med din håndflade under tommelfingeren:</p><ul><li><b>Blød som en slap hånd</b> – rød.</li><li><b>Som når tommel og langfinger rører hinanden</b> – rosa.</li><li><b>Fast som når tommel og lillefinger rører hinanden</b> – gennemstegt.</li></ul>' +
    '<h4>💡 Gode råd</h4><ul><li>Tykke bøffer (over 3 cm): brun dem på panden, og steg dem færdige i ovnen ved 150 °C.</li><li>Brug en tung pande af støbejern eller stål – den holder varmen bedst.</li><li>Skær bøffen <b>på tværs af kødets fibre</b>, så bliver den mør.</li><li><b>Hakkebøffer og hakket kød</b> skal altid være gennemstegte (75 °C) – de må ikke være røde.</li></ul>' +
    '</div></details>';
}
(function () {
  var vk = visKoekkenskole;
  visKoekkenskole = function () {
    vk.apply(this, arguments);
    var t = document.querySelector('#dlgin details.frysk'); var kort = document.createElement('div'); kort.innerHTML = boefKort();
    var alle = document.querySelectorAll('#dlgin details.frysk'); var efter = alle[1] || t;
    if (efter) efter.after(kort.firstChild);
  };
  var st = document.createElement('style'); st.textContent = '.bsnit{flex:none;width:72px;height:45px}'; document.head.appendChild(st);
})();

// ===== Køkkenskolen: små knapper i grupper – Mad og Udstyr (ejeren 4.12.2026) =====
(function () {
  var EMNER = [
    ['mad', '🥚', 'Æg', function () { return aegKort() }],
    ['mad', '🥩', 'Bøf', function () { return boefKort() }],
    ['mad', '⭐', 'Kokkeråd', function () { return raadKort() }],
    ['mad', '❄️', 'Fryser', function () { return frysKort() }],
    ['mad', '🔥', 'Grill', function () { return grillKort() }],
    ['udstyr', '🔪', 'Knive', function () { return knivKort() }],
    ['udstyr', '🌡️', 'Termometer', function () { return termometerKort() }],
    ['udstyr', '🍟', 'Airfryer og mikroovn', function () { return afmKort() }],
    ['udstyr', '🍲', 'Slowcooker og mere', function () { return andreKort() }]
  ];
  var GRP = [['mad', '🍽️ Mad'], ['udstyr', '🧰 Udstyr']];
  var tekst = {};
  function txt(i) { if (!tekst[i]) { var d = document.createElement('div'); d.innerHTML = EMNER[i][3](); tekst[i] = (EMNER[i][2] + ' ' + d.textContent).toLocaleLowerCase('da-DK') } return tekst[i] }
  window.ksVis = function (i) {
    dlgin.innerHTML = '<button class="l ksback" onclick="visKoekkenskole()">‹ Køkkenskolen</button>' + EMNER[i][3]();
    var d = dlgin.querySelector('details'); if (d) { d.open = true; var s = d.querySelector('summary'); if (s) s.style.pointerEvents = 'none' }
    if (typeof slibVis === 'function' && document.getElementById('slibvideo')) { slibVis(0); slibAfspil(true) }
    dlg.scrollTop = 0;
  };
  window.ksSoeg = function (q) {
    q = (q || '').trim().toLocaleLowerCase('da-DK'); var n = 0;
    document.querySelectorAll('#dlgin .ksbtn').forEach(function (b) { if (isNaN(+b.dataset.i)) return; var ok = !q || txt(+b.dataset.i).indexOf(q) >= 0; b.style.display = ok ? '' : 'none'; if (ok && q) n++ });
    document.querySelectorAll('#dlgin .ksgrp').forEach(function (g) { g.style.display = [].some.call(g.querySelectorAll('.ksbtn'), function (b) { return b.style.display !== 'none' }) ? '' : 'none' });
    var s = document.getElementById('koeksoegsvar'); if (s) s.textContent = q ? (n ? 'Fundet i ' + n + ' emne' + (n > 1 ? 'r' : '') + ' – tryk for at læse.' : 'Intet fundet. Prøv fx »æg«, »kniv« eller »kylling«.') : '';
  };
  visKoekkenskole = function () {
    if (typeof _slib === 'object') clearInterval(_slib.t);
    dlgin.innerHTML = '<h2>💡 Køkkenskolen</h2><p class="muted" style="margin-top:-4px">Tryk på et emne for at læse.</p>' +
      '<input type="search" class="koeksoeg" placeholder="🔍 Søg fx »æg«, »kniv«, »kylling«" oninput="ksSoeg(this.value)" spellcheck="true"><p id="koeksoegsvar" class="muted" style="margin:4px 0 0"></p>' +
      GRP.map(function (g) {
        return '<div class="ksgrp"><h3>' + g[1] + '</h3><div class="ksgrid">' + EMNER.map(function (e, i) { return e[0] === g[0] ? '<button class="ksbtn" data-i="' + i + '" onclick="ksVis(' + i + ')"><span>' + e[1] + '</span>' + e[2] + '</button>' : '' }).join('') + '</div></div>';
      }).join('');
    if (!dlg.open) dlg.showModal();
    dlg.scrollTop = 0;
  };
  var st = document.createElement('style');
  st.textContent = '.ksgrp h3{margin:16px 0 8px}.ksgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ksbtn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:84px;padding:8px 4px;border-radius:16px;border:2px solid #fde68a;background:#fffbeb;font:inherit;font-size:14px;font-weight:700;line-height:1.15;text-align:center;cursor:pointer;color:inherit}.ksbtn span{font-size:28px}.ksback{margin:0 0 10px;min-height:44px}';
  document.head.appendChild(st);
})();

// ===== Køkkenskolen: mange gode råd under hvert emne + rengøring (ejeren 4.12.2026) =====
(function () {
  function liste(titel, l) { return '<h4>' + titel + '</h4><ul class="ksraad">' + l.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ul>' }
  function kort(ikon, titel, under, html) { return '<details class="card frysk" open><summary><span style="font-size:26px">' + ikon + '</span> <b>' + titel + '</b><span class="muted" style="display:block;font-size:16px;font-weight:400">' + under + '</span></summary><div class="frysind">' + html + '</div></details>' }
  var EKSTRA = {
    'Æg': ['Stik et lille hul i den brede ende med en nål – så revner ægget sjældnere.', 'Æggehvide piskes bedst i en helt ren og fedtfri skål. Bare en dråbe blomme ødelægger det.', 'Har du tabt skal i skålen? Fisk det op med en halv æggeskal – det virker bedre end en ske.', 'Rester af æggehvide kan fryses i en isterningbakke.', 'Røræg bliver cremede, hvis du tager panden af varmen, mens de stadig ser lidt våde ud.', 'Grøn ring om blommen betyder, at ægget har kogt for længe – det er ufarligt, men ikke så pænt.'],
    'Bøf': ['Salt bøffen lige før, den kommer på panden – eller mindst 40 min før. Ikke 10 min før, så trækker saften ud.', 'Brug en olie, der tåler høj varme, fx rapsolie. Smør brænder hurtigt.', 'Steg ikke for mange bøffer ad gangen – så falder varmen, og kødet koger i stedet for at stege.', 'Brug en tang og ikke en gaffel – huller lader saften løbe ud.', 'Skær fedtkanten i små snit, så bøffen ikke krummer sammen.', 'Gem stegeskyen: hæld lidt vand eller fløde på panden, og rør – så har du en hurtig sovs.'],
    'Fryser': ['Skriv altid navn og dato på poser og bokse.', 'Frys brød i skiver – så kan du tage én ad gangen og riste den direkte fra frost.', 'Frys bananer uden skræl i stykker. De er perfekte til smoothies.', 'Frys krydderurter hakket i olie i en isterningbakke.', 'Fyld fryseren – en fuld fryser bruger mindre strøm end en tom.', 'Tø aldrig kød op på køkkenbordet. Brug køleskabet eller mikroovnens optø-program.', 'Mad, der er tøet op, må ikke fryses igen, medmindre det er blevet kogt først.'],
    'Grill': ['Smør risten med olie på et stykke køkkenrulle, før maden kommer på – så hænger den ikke fast.', 'Lav en varm og en kold zone. Brun på den varme, og lad maden blive færdig på den kolde.', 'Pølser og kylling skal steges ved lavere varme, så de bliver gennemstegte uden at brænde.', 'Børst risten ren, mens den stadig er varm.', 'Brug aldrig tændvæske på en grill, der allerede er tændt.', 'Hold rå kød og færdig mad adskilt – brug et rent fad til det færdige.'],
    'Knive': ['Skær aldrig på en tallerken eller et glasbræt – det gør kniven sløv på få sekunder.', 'Læg aldrig en kniv i vand i vasken. Nogen kan skære sig, når de stikker hånden ned.', 'Brug den stumpe side af kniven til at skrabe maden over i gryden – så bliver æggen ikke sløv.', 'Gnid hænderne mod en ståltingest under rindende vand, så forsvinder hvidløgs- og løglugt.'],
    'Termometer': ['Sæt termometeret i, før du tror, maden er færdig – så når du at tage den af i tide.', 'Mål altid i det tykkeste sted, ikke tæt på ben.', 'Et ovntermometer viser, om ovnen virkelig er så varm, som knappen siger – mange ovne tager fejl med 10–20 grader.'],
    'Airfryer og mikroovn': ['Fyld ikke airfryerens kurv for meget – luften skal kunne komme rundt.', 'Ryst kurven halvvejs, så det bliver sprødt over det hele.', 'Brug aldrig metal, sølvpapir eller tallerkener med guldkant i mikroovnen.', 'Lav et hul i midten af maden i mikroovnen (fx ris på en tallerken), så varmer den jævnt.', 'Læg et glas vand ved siden af pizza eller brød i mikroovnen – så bliver det ikke sejt.'],
    'Slowcooker og mere': ['Løft ikke låget på slowcookeren – hver gang tager det 15–20 min at blive varm igen.', 'Brun kødet på en pande først – så får retten meget mere smag.', 'Kom friske krydderurter og fløde i til sidst.']
  };
  var KYL = kort('🍗', 'Kylling', 'Saftig kylling – og sikker', liste('🔥 Sådan bliver den god', ['Kyllingebryst bliver saftigt, når du banker det lige tykt med bunden af en gryde.', 'Steg ved middel varme – ikke højeste. Så bliver den gennemstegt uden at blive tør.', 'Kylling skal være 75 °C i midten. Saften skal være klar, ikke rosa.', 'Lad kyllingen hvile 5 min, før du skærer.', 'Marinér i yoghurt eller kærnemælk et par timer – så bliver den mør.', 'Kyllingelår er billigere og mere saftige end bryst.']) + liste('🧼 Hygiejne', ['Skyl aldrig rå kylling i vasken – bakterierne sprøjter ud over det hele.', 'Brug et særskilt skærebræt til rå kylling, og vask det i varmt vand bagefter.', 'Vask hænder med sæbe, efter du har rørt rå kylling.']));
  var FISK = kort('🐟', 'Fisk', 'Sådan lykkes fisken', liste('🐟 Gode råd', ['Frisk fisk lugter af hav – ikke af fisk. Øjnene skal være klare.', 'Dup fisken tør, og læg den med skindsiden ned på en varm pande.', 'Vend først fisken, når den slipper panden af sig selv.', 'Fisken er færdig, når den lige er blevet mat og falder fra hinanden i flager.', 'Laks er bedst, når den stadig er lidt glasagtig i midten.', 'Citron og dild passer til næsten al fisk.', 'Frossen fisk kan steges direkte fra frost – læg låg på panden.']));
  var RIS = kort('🍚', 'Ris og pasta', 'Undgå klistret og kogt for længe', liste('🍝 Pasta', ['Brug masser af vand – 1 liter pr. 100 g pasta.', 'Kom aldrig olie i pastavandet – så hænger sovsen ikke fast bagefter.', 'Gem en kop pastavand, og rør det i sovsen.', 'Skyl ikke pastaen – stivelsen hjælper sovsen med at sidde fast.']) + liste('🍚 Ris', ['Skyl risene, til vandet er klart.', '1 del ris og 1½ del vand. Låg på, og lad være med at kigge.', 'Rester af ris skal hurtigt i køleskabet og spises inden for 1–2 dage.', 'Stegte ris bliver bedst af ris fra i går.']));
  var GROENT = kort('🥦', 'Grøntsager og frugt', 'Opbevaring og tilberedning', liste('🥬 Opbevaring', ['Tomater, bananer, kartofler og løg skal IKKE i køleskabet.', 'Hold kartofler og løg hver for sig – så spirer de ikke så hurtigt.', 'Bananer får andre frugter til at modne hurtigere. Læg dem for sig selv.', 'Salat holder sig frisk længere med et stykke køkkenrulle i posen.', 'Slap selleri og gulerødder bliver sprøde igen i koldt vand.']) + liste('🔪 Tilberedning', ['Skær grøntsagerne lige store, så bliver de færdige samtidig.', 'Ovnbag grøntsager ved 200–220 °C – så bliver de sprøde og søde.', 'Avocado bliver ikke brun med citronsaft og plastfolie tæt på.']));
  var REN = kort('🧽', 'Rengøring – ovn og køkken', 'Nemme måder, så det skinner', liste('✨ Ovnen – nem og billig (natten over)', ['Tag risten og pladerne ud.', 'Rør <b>½ dl natron</b> (bagepulver duer ikke – brug natron) med lidt vand til en tyk grød.', 'Smør grøden på de beskidte steder inde i ovnen. Undgå varmelegemerne og blæseren.', 'Luk lågen, og lad det virke <b>natten over</b>.', 'Tør det af med en fugtig klud og en plastskraber.', 'Spray med <b>eddike</b> på de steder, hvor der stadig er hvidt – det bruser og løsner resten.', 'Tør efter med en ren, våd klud. Så skinner ovnen.']) +
      liste('🪟 Ovnglasset', ['Smør natron-grød på glasset, og lad det virke 20 min.', 'Skrab med en glasskraber, og tør efter med eddikevand – så bliver det klart.']) +
      liste('🍳 Ovnriste og bageplader', ['Læg dem i badekarret eller en stor balje med varmt vand og 2–3 opvasketabletter.', 'Lad det stå natten over – så kan snavset tørres af.', 'Brug bagepapir på pladerne næste gang, så slipper du for at skrubbe.']) +
      liste('🔥 Pyrolyse', ['Har ovnen et pyrolyse-program, brænder den snavset til aske. Tør bare asken af bagefter.', 'Tag riste og plader ud først, og luft godt ud.']) +
      liste('📡 Mikroovn – 5 minutter', ['Kom vand og en halv citron (eller lidt eddike) i en skål.', 'Kør mikroovnen 3–5 min, til ruden dugger.', 'Vent 5 min med lågen lukket – så tørres alt af med en klud.']) +
      liste('🍲 Pander og gryder', ['Fastbrændt gryde: kog vand med 2 spsk natron i 10 min. Så slipper det.', 'Slip-let pander: brug aldrig ståluld eller metalredskaber.', 'Støbejern: skyl i varmt vand uden at lade det stå i blød. Tør helt, og gnid med en dråbe olie.', 'Misfarvet stål: gnid med lidt natron eller eddike.']) +
      liste('🧊 Køleskab og fryser', ['Vask køleskabet med vand og lidt natron – så forsvinder lugt også.', 'En åben skål natron i køleskabet tager dårlig lugt.', 'Afrim fryseren, når isen er over ½ cm tyk – så bruger den mindre strøm.']) +
      liste('💧 Elkedel, kaffemaskine og opvaskemaskine', ['Kalk i elkedlen: kog vand med 2 spsk citronsyre eller eddike, og skyl godt bagefter.', 'Rens opvaskemaskinens filter én gang om måneden – så bliver opvasken renere.', 'Kør opvaskemaskinen tom med en kop eddike i øverste kurv for at fjerne kalk og lugt.']) +
      liste('🪵 Skærebræt og vask', ['Træbræt: skrub med groft salt og en halv citron, og lad det tørre.', 'Vasken skinner med natron og en klud – skyl efter med eddike.', 'Afløbet lugter: hæld ½ dl natron og 1 dl eddike i, vent 15 min, og skyl med kogende vand.']) +
      '<div style="background:#fef2f2;border:2px solid #fca5a5;border-radius:12px;padding:10px;margin-top:8px"><b>⚠️ Vigtigt:</b> Bland aldrig eddike eller syre med klorin (fx Klorin, Rodalon med klor) – det giver en farlig gas. Brug handsker, og luft ud.</div>');
  var NYE = [['mad', '🍗', 'Kylling', KYL], ['mad', '🐟', 'Fisk', FISK], ['mad', '🍚', 'Ris og pasta', RIS], ['mad', '🥦', 'Grøntsager', GROENT], ['ren', '🧽', 'Rengøring', REN]];
  var vk = visKoekkenskole, kv = ksVis;
  visKoekkenskole = function () {
    vk.apply(this, arguments);
    var grids = dlgin.querySelectorAll('.ksgrid'), mad = grids[0];
    var renGrp = document.createElement('div'); renGrp.className = 'ksgrp'; renGrp.innerHTML = '<h3>🧽 Rengøring</h3><div class="ksgrid"></div>'; dlgin.appendChild(renGrp);
    NYE.forEach(function (e, i) {
      var b = document.createElement('button'); b.className = 'ksbtn'; b.dataset.i = 'n' + i; b.innerHTML = '<span>' + e[1] + '</span>' + e[2];
      b.onclick = function () { dlgin.innerHTML = '<button class="l ksback" onclick="visKoekkenskole()">‹ Køkkenskolen</button>' + e[3]; dlg.scrollTop = 0 };
      (e[0] === 'mad' ? mad : renGrp.querySelector('.ksgrid')).appendChild(b);
    });
  };
  var gSoeg = ksSoeg;
  ksSoeg = function (q) {
    var ql = (q || '').trim().toLocaleLowerCase('da-DK');
    document.querySelectorAll('#dlgin .ksbtn').forEach(function (b) { if (String(b.dataset.i).charAt(0) === 'n') { var e = NYE[+b.dataset.i.slice(1)], d = document.createElement('div'); d.innerHTML = e[3]; b.dataset.t = (e[2] + ' ' + d.textContent).toLocaleLowerCase('da-DK') } });
    gSoeg(q);
    var n = 0; document.querySelectorAll('#dlgin .ksbtn').forEach(function (b) { if (b.dataset.t) { var ok = !ql || b.dataset.t.indexOf(ql) >= 0; b.style.display = ok ? '' : 'none' } if (b.style.display !== 'none' && ql) n++ });
    document.querySelectorAll('#dlgin .ksgrp').forEach(function (g) { g.style.display = [].some.call(g.querySelectorAll('.ksbtn'), function (b) { return b.style.display !== 'none' }) ? '' : 'none' });
    var s = document.getElementById('koeksoegsvar'); if (s && ql) s.textContent = n ? 'Fundet i ' + n + ' emne' + (n > 1 ? 'r' : '') + ' – tryk for at læse.' : 'Intet fundet. Prøv fx »æg«, »ovn« eller »kylling«.';
  };
  var NAVNE = ['Æg', 'Bøf', 'Kokkeråd', 'Fryser', 'Grill', 'Knive', 'Termometer', 'Airfryer og mikroovn', 'Slowcooker og mere'];
  ksVis = function (i) {
    kv(i); var r = EKSTRA[NAVNE[i]]; if (!r) return;
    var d = dlgin.querySelector('.frysind'); if (d) d.insertAdjacentHTML('beforeend', liste('💡 Flere gode råd – ting man ikke tænker på', r));
  };
  var st = document.createElement('style'); st.textContent = '.ksraad li{margin:6px 0;line-height:1.4}'; document.head.appendChild(st);
})();

// ===== Køkkenskolen: fotos på knapperne og øverst i hvert emne (ejeren 4.12.2026) =====
(function () {
  var F = { 'Æg': 'fotos/aeg/bloedkogt-aaben.jpg', 'Bøf': 'fotos/boef/rosa-roed.jpg', 'Kokkeråd': 'fotos/galleri/opskrifter-21.jpg', 'Fryser': 'fotos/teknik/fryser.jpg', 'Grill': 'fotos/teknik/grill.jpg', 'Kylling': 'fotos/retter/v7/k-grillet-kyllingebryst.jpg', 'Fisk': 'fotos/retter/v4/s-torsk.jpg', 'Ris og pasta': 'fotos/retter/spaghetti.jpg', 'Grøntsager': 'fotos/galleri/opskrifter-17.jpg', 'Knive': 'fotos/knive/serie.jpg', 'Termometer': 'fotos/termometer/kylling-digital.jpg', 'Airfryer og mikroovn': 'fotos/teknik/airfryer.jpg', 'Slowcooker og mere': 'fotos/teknik/slowcooker.jpg', 'Rengøring': 'fotos/teknik/mikroovn.jpg' };
  function navn(b) { return b.textContent.replace(/^\S+\s*/, '').trim() }
  function pynt() {
    document.querySelectorAll('#dlgin .ksbtn').forEach(function (b) {
      var n = (b.lastChild && b.lastChild.nodeType === 3 ? b.lastChild.textContent : navn(b)).trim(), f = F[n]; if (!f || b.classList.contains('ksfoto')) return;
      b.classList.add('ksfoto'); b.style.backgroundImage = 'linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.72)),url(\'' + f + '\')';
      b.addEventListener('click', function () { setTimeout(function () { top(f, n) }, 0) });
    });
  }
  function top(f, n) {
    if (dlgin.querySelector('.kstop')) return;
    var back = dlgin.querySelector('.ksback'); if (!back) return;
    back.insertAdjacentHTML('afterend', '<div class="kstop" style="background-image:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.65)),url(\'' + f + '\')"><b>' + n + '</b></div>');
  }
  var vk = visKoekkenskole; visKoekkenskole = function () { vk.apply(this, arguments); pynt() };
  var st = document.createElement('style');
  st.textContent = '.ksbtn.ksfoto{position:relative;justify-content:flex-end;min-height:104px;border:0;background-size:cover;background-position:center;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.8);font-size:14px;padding:8px 6px;box-shadow:0 2px 8px rgba(0,0,0,.15)}.ksbtn.ksfoto span{position:absolute;top:6px;left:6px;font-size:18px;background:rgba(255,255,255,.9);border-radius:10px;padding:2px 5px;text-shadow:none}.kstop{height:170px;border-radius:18px;background-size:cover;background-position:center;display:flex;align-items:flex-end;padding:12px 14px;margin:0 0 10px;color:#fff;font-size:24px;text-shadow:0 1px 4px rgba(0,0,0,.8)}';
  document.head.appendChild(st);
})();

// ===== Køkkenskolen: endnu flere husråd under hvert emne (ejeren 4.12.2026) =====
(function () {
  var HR = {
    'Æg': ['Æg i rumtemperatur blandes bedre i kagedej – tag dem ud 30 min før.', 'Kog æg i en elkedel? Nej – brug altid en gryde, ellers kan elkedlen gå i stykker.', 'Hårdkogte æg er nemmere at skære pænt med en våd kniv.', 'Pisk æggehvider med en knivspids salt eller et par dråber citron, så bliver skummet stivere.', 'Brug et glas til at skære æg ud – sæt et glas over et kogt æg og ryst, så falder skallen af.', 'Spejlæg med sprød kant: steg ved høj varme i olie. Blødt og pænt: lav varme med smør og låg.', 'Æg, der er revnet i bakken, skal bruges hurtigt og altid varmes godt igennem.'],
    'Bøf': ['Køb kød med fine hvide fedtstriber (marmorering) – det bliver mere saftigt.', 'Tynde bøffer under 1,5 cm: steg dem meget kort ved høj varme, ellers bliver de seje.', 'Gnid bøffen med lidt olie i stedet for at hælde olie på panden – så sprøjter det mindre.', 'Pebr først efter stegning, hvis du steger meget varmt – peber kan brænde og blive bittert.', 'Kom en klat kryddersmør på bøffen, mens den hviler.', 'Rester af bøf: skær i tynde skiver, og brug dem i sandwich eller salat dagen efter.', 'Åbn vinduet eller tænd emhætten før du starter – bøffer ryger.'],
    'Kokkeråd': ['Læg et fugtigt viskestykke under skålen, når du pisker – så glider den ikke.', 'Brug en isterning til at fjerne fedt fra suppe – fedtet sætter sig på isen.', 'For salt mad: kom kartoffel, ris eller mere væske i – eller lidt syre og sødme.', 'For stærk mad: kom yoghurt, fløde, kokosmælk eller lidt sukker i.', 'Ingefær skrælles nemmest med en teske.', 'Citronskal rives bedst, før du presser citronen.', 'Hvidløg pilles let: tryk fedet fladt med siden af en kniv.', 'Løg bliver søde og milde i salat, hvis de ligger 10 min i koldt vand.', 'Mål honning eller sirup med en ske, du først har dyppet i olie – så glider det af.', 'Ryd fryseren og skabet en gang om måneden, og lav mad af det, der skal bruges.'],
    'Fryser': ['Pres luften ud af poserne – så får maden ikke frostskader.', 'Frys suppe og sovs i portioner i muffinforme, og læg klumperne i en pose bagefter.', 'Revet ost kan fryses og bruges direkte på pizza og gratin.', 'Frys rester af vin og bouillon i isterninger til sovs.', 'Frossent grønt er lige så sundt som frisk – og ofte billigere.', 'Frys kød fladt, så tør det hurtigere op.', 'Hold fryseren på -18 °C.', 'Kager og boller kan fryses og tø op på 15 minutter.'],
    'Grill': ['Tag kødet ud af køleskabet 30 min før grillen.', 'Lad låget være på – så bliver maden jævnt stegt, og det bruger mindre kul.', 'Læg citronskiver under fisken – så hænger den ikke fast og får god smag.', 'Spyd af træ: læg dem i vand 30 min før, så brænder de ikke.', 'Pensl med sød marinade (BBQ, honning) først til sidst – sukker brænder hurtigt.', 'Grøntsager som majs, peberfrugt og squash er perfekte på grillen.', 'Hav altid en spand vand eller sand i nærheden.'],
    'Kylling': ['Kyllingeskind bliver sprødt, hvis kyllingen tørrer uden låg i køleskabet natten over.', 'Hel kylling: steg den med brystet nedad den første halve time – så bliver brystet saftigt.', 'Optø frossen kylling i køleskabet – det tager ca. 1 døgn.', 'Rester af kylling kan holde 2–3 dage i køleskabet.', 'Brug kyllingeskroget til suppe: kog det med løg, gulerod og laurbær.', 'Kyllingebryst skåret i tynde skiver bliver færdigt på 4–5 minutter.'],
    'Fisk': ['Fiskelugt i hænderne: gnid dem med citron eller en ståltingest under vand.', 'Fiskelugt i køkkenet: kog vand med citron eller eddike et par minutter.', 'Pil fiskeben ud med en pincet – mærk med fingeren langs filetten.', 'Frisk fisk skal spises samme dag eller dagen efter.', 'Fisk i ovnen: 200 °C i 10–15 min er nok til de fleste fileter.', 'Rejer i lage: skyl dem i koldt vand, så smager de friskere.'],
    'Ris og pasta': ['Pasta skal koges i vand, der smager som havvand.', 'Rør pastaen de første 2 minutter, så klistrer den ikke sammen.', 'Lasagne bliver nemmere at skære, når den hviler 15 min efter ovnen.', 'Kogte ris kan fryses i portioner og varmes i mikroovnen.', 'Brune ris skal koge længere – ca. 25–30 min.', 'Gem kartoffel- og pastavand til brød og sovs – det giver fylde.', 'En laurbærblad i risvandet giver mild smag.'],
    'Grøntsager': ['Skyl bær lige før du spiser dem – ikke før du gemmer dem.', 'Krydderurter i potte holder længere i vindueskarmen end i køleskabet.', 'Løg og hvidløg skal stå mørkt og tørt, ikke i plastpose.', 'Kartofler, der er blevet grønne, skal skrælles godt – det grønne er giftigt.', 'Svampe skal ikke skylles meget – børst dem rene, så bliver de ikke vandede.', 'Citroner giver mere saft, hvis de er varmet 10 sek. i mikroovnen.', 'Spinat og salat falder meget sammen – køb rigeligt.', 'Brug gammelt grønt i suppe eller smoothie, før det bliver dårligt.'],
    'Knive': ['En kniv er sløv, hvis den glider af en tomatskræl.', 'Brug en magnetliste – så slides æggen ikke af skuffen.', 'Skær løg med rodenden på – så falder det ikke fra hinanden, og du græder mindre.', 'Brød skæres bedst med en takket kniv og lette savebevægelser.', 'Gem aldrig knive løst i en skuffe uden beskyttelse.'],
    'Termometer': ['Tjek dit termometer i isvand – det skal vise 0 °C.', 'Brug et køleskabstermometer: køleskabet skal være 5 °C eller koldere.', 'Fryseren skal være -18 °C – hæng et termometer derind.', 'Et fritureolie-termometer gør det sikkert at stege i olie (ca. 170–180 °C).'],
    'Airfryer og mikroovn': ['Kom en teskefuld vand i bunden af airfryeren ved fede ting – så ryger den mindre.', 'Bagepapir i airfryeren skal holdes nede af maden, ellers flyver det op i varmelegemet.', 'Varm rester i airfryer i stedet for mikroovn, hvis de skal være sprøde (fx pizza, pommes frites).', 'Læg låg eller et stykke køkkenrulle over maden i mikroovnen – så sprøjter den ikke.', 'Varm aldrig æg med skal i mikroovnen – de kan eksplodere.'],
    'Slowcooker og mere': ['Fyld slowcookeren halvt til to tredjedele – ikke helt op.', 'Billige, seje kødstykker bliver møre i slowcookeren (fx bov og tykkam).', 'Kom mindre væske i end i en gryde – der fordamper næsten ingenting.', 'Trykkoger: udluft altid som der står i vejledningen, før du åbner låget.'],
    'Rengøring': ['Rengør komfuret, mens det er lunt (ikke varmt) – så går det let af.', 'Kogeplade af glas: brug en skraber og lidt opvaskemiddel, aldrig skuresvamp.', 'Emhættens filter kan vaskes i opvaskemaskinen (metalfiltre) – gør det hver 1–2 måned.', 'Fedtede skabslåger: varmt vand med lidt opvaskemiddel og natron.', 'Kalk på vandhanen: læg en klud med eddike om den i en time.', 'Sur karklud? Vask den på 60 °C, eller skift den hver uge.', 'Køkkensvampen: skift den ofte – den er fuld af bakterier.', 'Skraldespanden lugter: drys natron i bunden, før du kommer en ny pose i.', 'Gør ovnen ren ofte med en fugtig klud efter brug – så sætter snavset sig aldrig fast.', 'Stålvask og stålkøleskab skinner med en dråbe olie på en tør klud til sidst.']
  };
  function ekstra(n) {
    var r = HR[n]; if (!r || dlgin.querySelector('.ksmere')) return;
    var d = dlgin.querySelector('.frysind') || dlgin;
    d.insertAdjacentHTML('beforeend', '<h4 class="ksmere">🏠 Endnu flere husråd</h4><ul class="ksraad">' + r.map(function (x) { return '<li>' + x + '</li>' }).join('') + '</ul>');
  }
  var vk = visKoekkenskole;
  visKoekkenskole = function () {
    vk.apply(this, arguments);
    document.querySelectorAll('#dlgin .ksbtn').forEach(function (b) {
      var n = (b.lastChild && b.lastChild.nodeType === 3 ? b.lastChild.textContent : '').trim();
      b.addEventListener('click', function () { setTimeout(function () { ekstra(n) }, 10) });
    });
  };
})();

// ===== Mørk baggrund: tekst direkte på baggrunden bliver lys, og Tilbage-bjælken fylder mindre (ejeren 4.12.2026) =====
(function () {
  function lys(hex) { var n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) > 150 }
  function gennemsigtig(c) { return !c || c === 'transparent' || /rgba\(.*,\s*0\)$/.test(c) }
  function tjek() {
    var bi = typeof BGFARVER === 'object' && BGFARVER ? BGFARVER[Number((D.indstil || {}).bgfarve) - 1] : null;
    var mork = !!(bi && !lys(bi[2]) && !matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('bgmork', mork);
    var m = document.getElementById('main'); if (!m) return;
    m.querySelectorAll('.paabg').forEach(function (e) { e.classList.remove('paabg') });
    if (!mork) return;
    m.querySelectorAll('h1,h2,h3,h4,p').forEach(function (e) {
      if (!e.textContent.trim() || e.closest('button,a,.tilbagebar')) return;
      for (var a = e; a && a !== m; a = a.parentElement) {
        var cs = getComputedStyle(a);
        if (!gennemsigtig(cs.backgroundColor) || cs.backgroundImage !== 'none') return;
      }
      e.classList.add('paabg');
    });
  }
  var bi0 = brugIndstil; brugIndstil = function () { bi0.apply(this, arguments); setTimeout(tjek, 0) };
  var m = document.getElementById('main');
  if (m) new MutationObserver(function () { clearTimeout(tjek._t); tjek._t = setTimeout(tjek, 50) }).observe(m, { childList: true, subtree: true });
  var st = document.createElement('style');
  st.textContent = '.paabg,.paabg>span,.paabg>b{color:#fff!important}.bgmork p.paabg.muted{color:#e5e7eb!important}' +
    '.tilbagebar{background:transparent!important;box-shadow:none!important;pointer-events:none;padding-bottom:0!important;margin-bottom:4px!important}.tilbagebar .tilbagek{pointer-events:auto;box-shadow:0 4px 14px rgba(0,0,0,.25)!important}';
  document.head.appendChild(st);
  setTimeout(tjek, 300);
})();

// ===== Tastaturet må ikke springe op af sig selv, når et vindue åbner (ejeren 4.12.2026) =====
(function () {
  function bloed() { var a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.closest('dialog')) a.blur() }
  document.querySelectorAll('dialog').forEach(function (d) {
    var sm = d.showModal; if (!sm) return;
    d.showModal = function () { var r = sm.apply(this, arguments); bloed(); setTimeout(bloed, 0); return r };
  });
  // når indholdet i et åbent vindue skiftes (fx ‹ Køkkenskolen), skal feltet heller ikke få fokus
  var din = document.getElementById('dlgin'); if (din) new MutationObserver(function () { setTimeout(bloed, 0) }).observe(din, { childList: true });
})();
// Tilbage-knappen får sin egen plads øverst og ligger ikke oven på siden (ejeren 4.12.2026)
(function () { var st = document.createElement('style'); st.textContent = '.tilbagebar{position:relative!important;top:auto!important;padding-bottom:8px!important;margin-bottom:6px!important}'; document.head.appendChild(st) })();

// ===== Sprog: oversæt hele appen til alle sprog (ejeren 4.12.2026) =====
(function () {
  var SPROG = [['da','Dansk'],['en','English'],['de','Deutsch'],['sv','Svenska'],['no','Norsk'],['fi','Suomi'],['is','Íslenska'],['fo','Føroyskt'],['kl','Kalaallisut'],['nl','Nederlands'],['fr','Français'],['es','Español'],['pt','Português'],['it','Italiano'],['pl','Polski'],['uk','Українська'],['ru','Русский'],['tr','Türkçe'],['ar','العربية'],['fa','فارسی'],['ur','اردو'],['ku','Kurdî'],['ckb','کوردی'],['so','Soomaali'],['ti','ትግርኛ'],['am','አማርኛ'],['sw','Kiswahili'],['ps','پښتو'],['hi','हिन्दी'],['bn','বাংলা'],['pa','ਪੰਜਾਬੀ'],['ta','தமிழ்'],['te','తెలుగు'],['ne','नेपाली'],['si','සිංහල'],['zh-CN','中文 (简体)'],['zh-TW','中文 (繁體)'],['ja','日本語'],['ko','한국어'],['vi','Tiếng Việt'],['th','ไทย'],['tl','Filipino'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu'],['ro','Română'],['hu','Magyar'],['cs','Čeština'],['sk','Slovenčina'],['sl','Slovenščina'],['hr','Hrvatski'],['bs','Bosanski'],['sr','Српски'],['bg','Български'],['mk','Македонски'],['sq','Shqip'],['el','Ελληνικά'],['lt','Lietuvių'],['lv','Latviešu'],['et','Eesti'],['be','Беларуская'],['ka','ქართული'],['hy','Հայերեն'],['az','Azərbaycan'],['kk','Қазақ'],['uz','Oʻzbek'],['ky','Кыргызча'],['tg','Тоҷикӣ'],['mn','Монгол'],['iw','עברית'],['yi','ייִדיש'],['ga','Gaeilge'],['cy','Cymraeg'],['gd','Gàidhlig'],['eu','Euskara'],['ca','Català'],['gl','Galego'],['mt','Malti'],['lb','Lëtzebuergesch'],['fy','Frysk'],['af','Afrikaans'],['zu','isiZulu'],['xh','isiXhosa'],['yo','Yorùbá'],['ig','Igbo'],['ha','Hausa'],['mg','Malagasy'],['ht','Kreyòl ayisyen'],['eo','Esperanto'],['la','Latina'],['mr','मराठी'],['gu','ગુજરાતી'],['kn','ಕನ್ನಡ'],['ml','മലയാളം'],['or','ଓଡ଼ିଆ'],['as','অসমীয়া'],['km','ខ្មែរ'],['lo','ລາວ'],['my','မြန်မာ'],['jw','Basa Jawa'],['su','Basa Sunda'],['ceb','Cebuano'],['haw','ʻŌlelo Hawaiʻi'],['mi','Māori'],['sm','Samoa'],['qu','Runasimi'],['gn','Avañeʼẽ'],['bm','Bamanankan'],['dv','ދިވެހި'],['ee','Eʋegbe'],['kri','Krio'],['ln','Lingála'],['lg','Luganda'],['om','Afaan Oromoo'],['st','Sesotho'],['sn','chiShona'],['sd','سنڌي'],['tt','Татар'],['tk','Türkmen'],['ak','Twi'],['ug','ئۇيغۇرچە'],['rw','Kinyarwanda'],['ny','Chichewa'],['co','Corsu'],['hmn','Hmoob'],['ilo','Ilokano'],['gom','कोंकणी'],['mai','मैथिली'],['mni-Mtei','ꯃꯤꯇꯩꯂꯣꯟ'],['lus','Mizo'],['sa','संस्कृतम्'],['nso','Sepedi'],['ts','Xitsonga'],['bho','भोजपुरी'],['doi','डोगरी'],['ay','Aymar'],['ber','Tamaziɣt'],['pt-PT','Português (Portugal)'],['fr-CA','Français (Canada)'],['dz','རྫོང་ཁ'],['bo','བོད་ཡིག'],['fil','Filipino'],['nr','isiNdebele'],['ss','siSwati'],['tn','Setswana'],['ve','Tshivenḓa'],['to','Lea faka-Tonga'],['fj','Na Vosa Vakaviti'],['ty','Reo Tahiti']];
  var SPROG_DA = {"bm": "bambara mali", "dv": "dhivehi maldiverne", "ee": "ewe ghana togo", "kri": "krio sierra leone", "ln": "lingala congo", "lg": "luganda uganda", "om": "oromo etiopien", "st": "sesotho lesotho", "sn": "shona zimbabwe", "sd": "sindhi pakistan", "tt": "tatarisk", "tk": "turkmensk turkmenistan", "ak": "twi akan ghana", "ug": "uighur kina", "rw": "rwandisk rwanda", "ny": "chichewa malawi", "co": "korsikansk", "hmn": "hmong", "ilo": "ilocano filippinerne", "gom": "konkani indien", "mai": "maithili", "mni-Mtei": "meitei manipuri", "lus": "mizo", "sa": "sanskrit", "nso": "sepedi sydafrika", "ts": "tsonga", "bho": "bhojpuri", "doi": "dogri", "ay": "aymara bolivia", "ber": "berber amazigh marokko", "pt-PT": "portugisisk portugal", "fr-CA": "fransk canada", "dz": "dzongkha bhutan", "bo": "tibetansk tibet", "fil": "filippinsk", "nr": "ndebele", "ss": "swazi eswatini", "tn": "tswana botswana", "ve": "venda", "to": "tongansk tonga", "fj": "fijiansk fiji", "ty": "tahitisk", "da": "dansk", "en": "engelsk english", "de": "tysk german", "sv": "svensk swedish", "no": "norsk norwegian", "fi": "finsk finnish", "is": "islandsk", "fo": "færøsk", "kl": "grønlandsk", "nl": "hollandsk nederlandsk dutch", "fr": "fransk french", "es": "spansk spanish", "pt": "portugisisk portuguese", "it": "italiensk italian", "pl": "polsk polish", "uk": "ukrainsk ukrainian", "ru": "russisk russian", "tr": "tyrkisk turkish", "ar": "arabisk arabic", "fa": "persisk farsi", "ur": "urdu", "ku": "kurdisk kurmanji", "ckb": "kurdisk sorani", "so": "somalisk somali", "ti": "tigrinya eritreisk", "am": "amharisk etiopisk", "sw": "swahili", "ps": "pashto afghansk", "hi": "hindi indisk", "bn": "bengali", "pa": "punjabi", "ta": "tamil", "te": "telugu", "ne": "nepalesisk", "si": "singalesisk", "zh-CN": "kinesisk chinese", "zh-TW": "kinesisk traditionel taiwan", "ja": "japansk japanese", "ko": "koreansk korean", "vi": "vietnamesisk", "th": "thai thailandsk", "tl": "filippinsk tagalog", "id": "indonesisk", "ms": "malaysisk", "ro": "rumænsk romanian", "hu": "ungarsk hungarian", "cs": "tjekkisk czech", "sk": "slovakisk", "sl": "slovensk", "hr": "kroatisk croatian", "bs": "bosnisk", "sr": "serbisk serbian", "bg": "bulgarsk", "mk": "makedonsk", "sq": "albansk albanian", "el": "græsk greek", "lt": "litauisk", "lv": "lettisk", "et": "estisk", "be": "hviderussisk", "ka": "georgisk", "hy": "armensk", "az": "aserbajdsjansk", "kk": "kasakhisk", "uz": "usbekisk", "ky": "kirgisisk", "tg": "tadsjikisk", "mn": "mongolsk", "iw": "hebraisk hebrew israel", "yi": "jiddisch", "ga": "irsk", "cy": "walisisk", "gd": "skotsk gælisk", "eu": "baskisk", "ca": "catalansk", "gl": "galicisk", "mt": "maltesisk", "lb": "luxembourgsk", "fy": "frisisk", "af": "afrikaans", "zu": "zulu", "xh": "xhosa", "yo": "yoruba", "ig": "igbo", "ha": "hausa", "mg": "malagassisk", "ht": "haitiansk", "eo": "esperanto", "la": "latin", "mr": "marathi", "gu": "gujarati", "kn": "kannada", "ml": "malayalam", "or": "odia", "as": "assamesisk", "km": "khmer cambodjansk", "lo": "laotisk", "my": "burmesisk", "jw": "javanesisk", "su": "sundanesisk", "ceb": "cebuano", "haw": "hawaiiansk", "mi": "maori", "sm": "samoansk", "qu": "quechua", "gn": "guarani"};
  window.SPROG_ALLE = SPROG.map(function (x) { return [x[0], x[1], SPROG_DA[x[0]] || ''] });
  function aktivt() { try { return localStorage.getItem('mad4-sprog') || 'da' } catch (e) { return 'da' } }
  function saetCookie(k) {
    var v = k === 'da' ? '' : '/da/' + k, udl = k === 'da' ? ';expires=Thu, 01 Jan 1970 00:00:00 GMT' : '';
    document.cookie = 'googtrans=' + v + ';path=/' + udl;
    try { document.cookie = 'googtrans=' + v + ';path=/;domain=' + location.hostname + udl } catch (e) {}
  }
  var st = document.createElement('style');
  st.textContent = '.goog-te-banner-frame,#goog-gt-tt,.goog-te-balloon-frame,.skiptranslate>iframe,#google_translate_element,.goog-te-spinner-pos,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf,.VIpgJd-yAWNEb-L7lbkb{display:none!important}body{top:0!important;position:static!important}.goog-text-highlight{background:none!important;box-shadow:none!important}.sprogvalg{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:12px;border-radius:14px;border:2px solid #d1d5db;background:#fff;min-height:52px}';
  document.head.appendChild(st);
  function hentOversaetter() {
    if (window._gtHentet) return; window._gtHentet = 1;
    var d = document.createElement('div'); d.id = 'google_translate_element'; d.setAttribute('translate', 'no'); document.body.appendChild(d);
    window._gtInit = function () { try { new google.translate.TranslateElement({ pageLanguage: 'da', autoDisplay: false }, 'google_translate_element') } catch (e) {} };
    var s = document.createElement('script'); s.src = 'https://translate.google.com/translate_a/element.js?cb=_gtInit'; s.async = true;
    s.onerror = function () { toast('Oversættelse kræver internet – prøv igen senere 🌐') };
    document.body.appendChild(s);
  }
  window.vaelgSprog = function (k) {
    try { localStorage.setItem('mad4-sprog', k) } catch (e) {}
    saetCookie(k);
    toast(k === 'da' ? 'Appen er på dansk igen 🇩🇰' : 'Skifter sprog … 🌍');
    setTimeout(function () { location.reload() }, 400);
  };
  // Ved start: oversæt, hvis et andet sprog er valgt
  if (aktivt() !== 'da') { saetCookie(aktivt()); if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hentOversaetter); else hentOversaetter() }
  window.sprogFilter = function (inp) {
    var q = inp.value.trim().toLowerCase(), sel = inp.parentNode.querySelector('.sprogvalg'), first = null;
    [].forEach.call(sel.options, function (o) { var x = SPROG_ALLE.find(function (y) { return y[0] === o.value }) || []; var vis = !q || (x[1] + ' ' + x[2] + ' ' + x[0]).toLowerCase().indexOf(q) >= 0; o.hidden = !vis; o.disabled = !vis; if (vis && !first) first = o });
    if (q && first) { sel.size = Math.min(8, [].filter.call(sel.options, function (o) { return !o.hidden }).length + 1) } else sel.removeAttribute('size');
  };
  var vi3 = visIndstillinger;
  visIndstillinger = function () {
    vi3.apply(this, arguments);
    var a = aktivt(), d = document.createElement('div'); d.setAttribute('translate', 'no'); d.className = 'notranslate';
    d.innerHTML = '<h3>🌍 Sprog</h3><input class="sprogsoeg" type="search" placeholder="🔍 Søg sprog, fx græsk" oninput="sprogFilter(this)" style="width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:10px 12px;border-radius:14px;border:2px solid #d1d5db;margin-bottom:6px"><select class="sprogvalg" onchange="vaelgSprog(this.value)">' + SPROG.map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === a ? ' selected' : '') + '>' + x[1] + '</option>' }).join('') + '</select><p class="muted" style="margin:6px 0 0">Hele appen bliver oversat – også opskrifterne. Det sker med Google Oversæt og kræver internet. Vælg Dansk for at komme tilbage.</p>';
    var os = dlgin.querySelector('#opdstatus'); if (os) os.after(d); else dlgin.appendChild(d);
  };
})();

// ===== Vælg sprog første gang appen åbnes (ejeren 4.12.2026) =====
(function () {
  var harValgt = false; try { harValgt = !!localStorage.getItem('mad4-sprog') } catch (e) {}
  if (harValgt) return;
  var SPR = [['da','🇩🇰 Dansk'],['en','🇬🇧 English'],['de','🇩🇪 Deutsch'],['sv','🇸🇪 Svenska'],['no','🇳🇴 Norsk'],['pl','🇵🇱 Polski'],['uk','🇺🇦 Українська'],['ar','🇸🇦 العربية'],['tr','🇹🇷 Türkçe'],['es','🇪🇸 Español'],['fr','🇫🇷 Français'],['it','🇮🇹 Italiano'],['ro','🇷🇴 Română'],['lt','🇱🇹 Lietuvių'],['so','🇸🇴 Soomaali'],['fa','🇮🇷 فارسی'],['ur','🇵🇰 اردو'],['vi','🇻🇳 Tiếng Việt'],['th','🇹🇭 ไทย'],['zh-CN','🇨🇳 中文'],['el','🇬🇷 Ελληνικά'],['ru','🇷🇺 Русский'],['pt','🇵🇹 Português'],['nl','🇳🇱 Nederlands']];
  function vis() {
    var o = document.createElement('dialog'); o.id = 'sprogstart'; o.addEventListener('cancel', function (e) { e.preventDefault() }); o.className = 'notranslate'; o.setAttribute('translate', 'no');
    o.innerHTML = '<div class="spbox"><div style="font-size:44px">🌍</div><h2 style="margin:4px 0">Vælg sprog</h2><p class="muted" style="margin:0 0 10px">Choose language · Sprache wählen</p><input class="spsoeg" type="search" placeholder="🔍 Søg / Search – fx græsk, Greek"><div class="spgrid">' +
      SPR.map(function (x) { return '<button data-k="' + x[0] + '">' + x[1] + '</button>' }).join('') +
      '</div><div class="spres"></div><button class="spflere" data-k="flere">🌐 Flere sprog / More languages …</button><p class="muted" style="font-size:14px;margin:10px 0 0">Du kan altid skifte under ⚙️ Indstillinger → 🌍 Sprog.</p></div>';
    var inp = o.querySelector('.spsoeg'), grid = o.querySelector('.spgrid'), res = o.querySelector('.spres');
    inp.oninput = function () {
      var q = inp.value.trim().toLowerCase();
      if (!q) { res.innerHTML = ''; grid.style.display = ''; return }
      var l = (window.SPROG_ALLE || []).filter(function (x) { return (x[1] + ' ' + x[2] + ' ' + x[0]).toLowerCase().indexOf(q) >= 0 });
      grid.style.display = 'none';
      res.innerHTML = l.length ? '<div class="spgrid">' + l.map(function (x) { return '<button data-k="' + x[0] + '">' + x[1] + '</button>' }).join('') + '</div>' : '<p class="muted">Intet fundet · Nothing found</p>';
    };
    o.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return; var k = b.dataset.k;
      if (k === 'flere') { o.remove(); try { localStorage.setItem('mad4-sprog', 'da') } catch (x) {} if (typeof visIndstillinger === 'function') { visIndstillinger(); setTimeout(function () { var s = document.querySelector('.sprogvalg'); if (s) { s.scrollIntoView({ block: 'center' }); s.focus() } }, 300) } return }
      if (k === 'da') { try { localStorage.setItem('mad4-sprog', 'da') } catch (x) {} o.remove(); return }
      if (typeof vaelgSprog === 'function') vaelgSprog(k);
    };
    document.body.appendChild(o); o.showModal();
    // Andre vinduer (login, regler) må ikke lægge sig over sprogvalget
    var mo = new MutationObserver(function (l) { if (!o.isConnected) { mo.disconnect(); return } if (l.some(function (m) { return m.target !== o && m.target.open })) { try { o.close(); o.showModal() } catch (x) {} } });
    mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['open'] });
  }
  var st = document.createElement('style');
  st.textContent = '#sprogstart{border:0;margin:0;max-width:none;max-height:none;width:100vw;height:100dvh;position:fixed;inset:0;z-index:2147483000;box-sizing:border-box;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px)}#sprogstart:not([open]){display:none}#sprogstart::backdrop{background:transparent}#sprogstart .spbox{background:#fff;color:#111;border-radius:22px;padding:18px;width:100%;max-width:440px;max-height:92vh;overflow:auto;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.3)}#sprogstart .spgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px}#sprogstart button{font:inherit;font-size:17px;min-height:50px;border-radius:14px;border:2px solid #e5e7eb;background:#f9fafb;color:#111;cursor:pointer;padding:6px}#sprogstart button:active{transform:scale(.97)}#sprogstart .spsoeg{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:12px;border-radius:14px;border:2px solid #d1d5db;margin-bottom:10px}#sprogstart .spflere{width:100%;margin-top:8px;background:#eef2ff;border-color:#c7d2fe}';
  document.head.appendChild(st);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vis); else vis();
})();

// ===== Ejeren kan se, HVILKE STEDER folk bruger i appen – aldrig hvad de skriver eller deres tal (ejeren 4.12.2026) =====
// Sendes kun, hvis brugeren selv har sagt ja til brugsstatistik (juraStatistikOK).
(function () {
  var K = 'madapp-v1-steder', SK = 'madapp-v1-steder-sendt';
  function ok() { try { return typeof juraStatistikOK === 'function' && juraStatistikOK() && loginGemt() && loginGemt().kode && !erEjer() } catch (e) { return false } }
  function dag() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0') }
  function hent(k) { try { return JSON.parse(localStorage.getItem(k) || '{}') } catch (e) { return {} } }
  var sidst = '', start = 0;
  function laeg(noegle, n) {
    var b = hent(K), d = dag(); b[d] = b[d] || {}; b[d][noegle] = (b[d][noegle] || 0) + n;
    Object.keys(b).sort().slice(0, -14).forEach(function (x) { delete b[x] });
    try { localStorage.setItem(K, JSON.stringify(b)) } catch (e) {}
  }
  // Version 218: tid pr. sted (sekunder, højst 30 min ad gangen, så en glemt app ikke tæller)
  function lukTid() {
    if (sidst && start && ok()) { var sek = Math.min(1800, Math.round((Date.now() - start) / 1000)); if (sek >= 2) laeg('t:' + sidst, sek) }
    start = 0;
  }
  window.stedTael = function (sted) {
    if (!sted || !ok()) return;
    if (sted === sidst) { if (!start) start = Date.now(); return }
    lukTid(); sidst = sted; start = Date.now();
    laeg(sted, 1);
  };
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') lukTid(); else if (sidst) start = Date.now() });
  window.addEventListener('pagehide', lukTid);
  // Version 223: tæl, hvor mange gange appen åbnes om dagen (ved start, og når man kommer tilbage efter 30 min)
  var skjultFra = 0;
  setTimeout(function () { if (ok()) laeg('aabning', 1) }, 3000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') skjultFra = Date.now(); else if (skjultFra && Date.now() - skjultFra > 30 * 60000 && ok()) laeg('aabning', 1) });
  setInterval(function () { if (document.visibilityState === 'visible' && sidst && start) { lukTid(); start = Date.now() } }, 55000);
  async function send() {
    if (!ok() || navigator.onLine === false) return;
    var b = hent(K), s = hent(SK);
    for (var d of Object.keys(b)) {
      var sig = JSON.stringify(b[d]); if (s[d] === sig) continue;
      try { var r = await rpc('brug_steder_meld', { k: loginGemt().kode, dag: d, steder: b[d] }); if (r !== true) return; s[d] = sig } catch (e) { return }
    }
    Object.keys(s).forEach(function (x) { if (!b[x]) delete s[x] });
    try { localStorage.setItem(SK, JSON.stringify(s)) } catch (e) {}
  }
  setInterval(send, 60000); setTimeout(send, 8000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') send() });
  // Tæl, når man skifter side
  var gammelVis = vis;
  vis = function () { var r = gammelVis.apply(this, arguments); try { stedTael(side) } catch (e) {} return r };
  var vi4 = visIndstillinger;
  visIndstillinger = function () {
    vi4.apply(this, arguments);
    stedTael('indstillinger');
    if (!erEjer()) return;
    var k = document.createElement('button'); k.className = 'b'; k.style.cssText = 'width:100%;margin:0 0 8px;min-height:56px;font-size:18px'; k.textContent = '📍 Hvor bruger folk appen?'; k.onclick = function () { visSteder() };
    var b = [].slice.call(dlgin.querySelectorAll('button')).find(function (x) { return /Beskeder fra brugerne/.test(x.textContent) });
    if (b) b.after(k); else { var h2 = dlgin.querySelector('h2'); if (h2) h2.after(k) }
  };
  function navn(s) {
    var N = { forside: '🏠 Forsiden', indstillinger: '⚙️ Indstillinger', koekskole: '👩‍🍳 Køkkenskolen', idag: '📆 I dag' };
    try { if (typeof STYR_NAVN !== 'undefined' && STYR_NAVN[s]) return STYR_NAVN[s] } catch (e) {}
    if (N[s]) return N[s];
    try { var n = knapNavn(s); if (n && n !== s) return n } catch (e) {}
    return s;
  }
  function e(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) }
  window.stedNavn = navn;
  window.visSteder = async function () {
    dlgin.innerHTML = '<h2>📍 Hvor bruger folk appen?</h2><p class="muted" style="margin-top:-4px">Kun du kan se dette. Du ser kun, hvilke steder i appen de åbner – aldrig hvad de skriver, deres tal eller billeder. Kun folk, der har sagt ja til brugsstatistik, er med. Sidste 30 dage.</p><div id="stedliste"><p class="muted">Henter …</p></div><div class="row" style="margin-top:12px"><button class="l" style="flex:1" onclick="visIndstillinger()">‹ Tilbage</button></div>';
    if (!dlg.open) dlg.showModal();
    var el = document.getElementById('stedliste'), l;
    try { l = await rpc('ejer_brug_steder', { k: ejerKode() }) } catch (x) { l = 'fejl' }
    if (!Array.isArray(l)) { el.innerHTML = '<div style="background:#fff7ed;border-radius:14px;padding:12px"><b>Det er ikke slået til endnu.</b><p>Det skal gøres én gang i Supabase:</p><ol><li>Tryk på knappen herunder – så kopieres opsætningen, og Supabase åbner.</li><li>Sæt ind (hold fingeren → Indsæt) og tryk <b>Run</b>.</li></ol><button class="b" style="width:100%" onclick="kopierStederSql()">📋 Kopiér og åbn Supabase</button></div>'; return }
    if (!l.length) { el.innerHTML = '<p>Ingen tal endnu. De kommer, når folk bruger appen og har sagt ja til brugsstatistik.</p>'; return }
    el.innerHTML = l.map(function (p) {
      var st = Object.keys(p.steder || {}).map(function (k) { return [k, +p.steder[k] || 0] }).sort(function (a, b) { return b[1] - a[1] }), mx = st.length ? Math.max(1, st[0][1]) : 1;
      return '<details style="background:var(--felt,#f3f4f6);border-radius:14px;padding:10px 12px;margin:8px 0"><summary style="font-weight:800;font-size:17px;cursor:pointer">' + e(p.navn || p.kode) + ' <span class="muted" style="font-weight:400;font-size:15px">· sidst ' + e(new Date(p.sidst).toLocaleDateString('da-DK', { day: 'numeric', month: 'short' })) + ' · ' + (+p.dage || 0) + ' dage</span></summary>' +
        st.map(function (x) { return '<div style="margin:6px 0"><div style="display:flex;justify-content:space-between;font-size:16px"><span>' + e(navn(x[0])) + '</span><b>' + x[1] + ' gange</b></div><div style="height:10px;background:#fff;border-radius:5px;overflow:hidden"><div style="height:100%;width:' + Math.max(3, Math.round(x[1] / mx * 100)) + '%;background:var(--acc,#2f7d4f);border-radius:5px"></div></div></div>' }).join('') + '</details>';
    }).join('');
  };
  window.kopierStederSql = async function () {
    try { var sql = await (await fetch('supabase-brug-steder.sql', { cache: 'no-store' })).text(); await navigator.clipboard.writeText(sql); toast('Opsætningen er kopieret 📋') } catch (x) { alert('Kunne ikke kopiere. Filen hedder supabase-brug-steder.sql på GitHub.') }
    window.open(LOGIN.url.replace('https://', 'https://supabase.com/dashboard/project/').replace('.supabase.co', '') + '/sql/new', '_blank');
  };
})();

// ===== Højre-til-venstre, stavekontrol og brugerens egne tekster (ejeren 4.12.2026) =====
(function () {
  var RTL = ['ar', 'fa', 'ur', 'iw', 'he', 'ps', 'sd', 'ug', 'yi', 'ckb', 'dv'];
  function appSprog() { try { return localStorage.getItem('mad4-sprog') || 'da' } catch (e) { return 'da' } }
  function skrivSprog() { try { return localStorage.getItem('mad4-skriv') || '' } catch (e) { return '' } }
  // Sprogkoder til stavekontrol (browserens egen) – Google-koder ændres til almindelige
  function lang(k) { return ({ iw: 'he', jw: 'jv', 'zh-CN': 'zh-Hans', 'zh-TW': 'zh-Hant', 'mni-Mtei': 'mni' })[k] || k }
  var a = appSprog();
  if (RTL.indexOf(a) >= 0) {
    document.documentElement.setAttribute('dir', 'rtl');
    var st0 = document.createElement('style');
    st0.textContent = 'input[type=number],input[inputmode=decimal],.belob,b{unicode-bidi:plaintext}#nav{direction:rtl}';
    document.head.appendChild(st0);
  }
  // Stavekontrol i felter, hvor man selv skriver. Ingen automatisk rettelse – brugeren vælger selv forslag.
  function stave(el) {
    if (!el || el.dataset.stave) return;
    var t = (el.getAttribute('type') || 'text').toLowerCase();
    if (el.tagName === 'INPUT' && ['text', 'search', ''].indexOf(t) < 0) return;
    if (el.getAttribute('inputmode') === 'decimal' || el.getAttribute('inputmode') === 'numeric') return;
    if (el.closest('#sprogstart') || el.classList.contains('sprogsoeg')) return;
    el.dataset.stave = 1;
    el.setAttribute('spellcheck', 'true');
    el.setAttribute('autocorrect', 'off');
    el.setAttribute('lang', lang(skrivSprog() || appSprog()));
    el.classList.add('notranslate'); el.setAttribute('translate', 'no');
  }
  function alleFelter(r) { (r || document).querySelectorAll('input,textarea').forEach(stave) }
  new MutationObserver(function (l) { l.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) { if (n.matches && n.matches('input,textarea')) stave(n); else if (n.querySelectorAll) alleFelter(n) } }) }) }).observe(document.documentElement, { childList: true, subtree: true });
  alleFelter();
  window.vaelgSkrivSprog = function (k) {
    try { if (k) localStorage.setItem('mad4-skriv', k); else localStorage.removeItem('mad4-skriv') } catch (e) {}
    document.querySelectorAll('input[data-stave],textarea[data-stave]').forEach(function (el) { el.setAttribute('lang', lang(k || appSprog())) });
    toast('Stavekontrol: ' + (k ? (((window.SPROG_ALLE || []).find(function (x) { return x[0] === k }) || [k, k])[1]) : 'samme sprog som appen') + ' ✍️');
  };
  // Brugerens egne tekster (budgetposter, egne opskrifter) bliver ikke oversat
  var std = null;
  function stdIds() { if (!std) { std = {}; try { (STD_OPSKRIFTER || []).forEach(function (o) { std[o.id] = 1 }) } catch (e) {} } return std }
  function egne() {
    try {
      document.querySelectorAll('#main .list .n').forEach(function (e) { if (side === 'budget') { e.classList.add('notranslate'); e.setAttribute('translate', 'no') } });
      if (side === 'opskrifter') { var s = stdIds(); document.querySelectorAll('#main .rkort[onclick^="visOpskrift"]').forEach(function (c) { var m = /visOpskrift\('([^']+)'/.exec(c.getAttribute('onclick')); if (m && !s[m[1]]) { var h = c.querySelector('h3'); if (h) { h.classList.add('notranslate'); h.setAttribute('translate', 'no') } } }) }
    } catch (e) {}
  }
  var v5 = vis; vis = function () { var r = v5.apply(this, arguments); egne(); return r }; egne();
  if (typeof visOpskrift === 'function') { var vo = visOpskrift; visOpskrift = function (id) { var r = vo.apply(this, arguments); try { if (!stdIds()[id]) { var h = dlgin.querySelector('h2'); if (h) { h.classList.add('notranslate'); h.setAttribute('translate', 'no') } } } catch (e) {} return r } }
  // Valg af skrivesprog under Indstillinger → Sprog
  var vi6 = visIndstillinger;
  visIndstillinger = function () {
    vi6.apply(this, arguments);
    var sel = dlgin.querySelector('.sprogvalg'); if (!sel) return;
    var k = skrivSprog(), d = document.createElement('div'); d.className = 'notranslate'; d.setAttribute('translate', 'no');
    d.innerHTML = '<p style="margin:12px 0 4px"><b>✍️ Stavekontrol – sprog jeg skriver på</b></p><select class="sprogvalg" style="margin-top:0" onchange="vaelgSkrivSprog(this.value)"><option value="">Samme som appen</option>' + (window.SPROG_ALLE || []).map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === k ? ' selected' : '') + '>' + x[1] + '</option>' }).join('') + '</select><p class="muted" style="margin:6px 0 0">Mulige stavefejl får en rød streg, når du skriver. Tryk på ordet for at se forslag – du vælger selv, om det skal rettes.</p>';
    var p = sel.parentNode.querySelector('p.muted'); (p || sel).after(d);
  };
})();

// ===== Indbygget oversættelse af faste tekster: engelsk og græsk (ejeren 4.12.2026) =====
// Dansk er hovedsproget. Faste knapper og menuer på engelsk og græsk ligger i appen og virker uden net.
// Resten (fx opskrifter) oversættes af Google, når der er net. Andre sprog: kun Google.
(function () {
  var ALLE = {"en": {"‹ Tilbage": "‹ Back", "Tilbage": "Back", "Hjem": "Home", "Budget": "Budget", "Opskrifter": "Recipes", "Madplan": "Meal plan", "Indkøb": "Shopping", "Indstillinger": "Settings", "Køkkenskolen": "Kitchen school", "Budget og Mad": "Budget & Food", "Velkommen til Budget og Mad": "Welcome to Budget & Food", "⚙️ Indstillinger": "⚙️ Settings", "📖 Opskrifter": "📖 Recipes", "📅 Madplan": "📅 Meal plan", "🛒 Indkøb": "🛒 Shopping", "💰 Budget": "💰 Budget", "💡 Køkkenskolen": "💡 Kitchen school", "🔪 Køkkenskolen": "🔪 Kitchen school", "📅 Spis i dag": "📅 Eat today", "Hvad skal du spise i dag?": "What will you eat today?", "Hvad skal vi have i dag?": "What shall we have today?", "🍽️ Hvad skal vi have i dag?": "🍽️ What shall we have today?", "Skift billede": "Change picture", "Skift billede ›": "Change picture ›", "Skift billedet øverst": "Change the top picture", "🖼️ Billedet øverst": "🖼️ Top picture", "📷 Brug mit eget billede": "📷 Use my own picture", "Gem": "Save", "💾 Gem": "💾 Save", "☆ Gem": "☆ Save", "Fortryd": "Undo", "↩️ Fortryd": "↩️ Undo", "Luk": "Close", "Annullér": "Cancel", "Ja": "Yes", "Nej": "No", "Tilføj": "Add", "Færdig": "Done", "🗑️ Slet": "🗑️ Delete", "✏️ Ret": "✏️ Edit", "📤 Del": "📤 Share", "📤 Send": "📤 Send", "📤 Send svar": "📤 Send reply", "Vis flere": "Show more", "Navn": "Name", "Portioner": "Servings", "personer": "people", "Tid (min)": "Time (min)", "Ny opskrift": "New recipe", "Se opskrift": "See recipe", "Du skal bruge": "You will need", "Sådan gør du": "How to do it", "Sådan gør du (ét trin pr. linje)": "How to do it (one step per line)", "Ingredienser (én pr. linje, fx »200 g mel«)": "Ingredients (one per line, e.g. »200 g flour«)", "+ Skriv min egen opskrift": "+ Write my own recipe", "Søg efter opskrift…": "Search for a recipe…", "Søg i opskrifter eller ingredienser": "Search recipes or ingredients", "🔎 Søg ret eller vare": "🔎 Search dish or item", "🎲 Overrask mig": "🎲 Surprise me", "✨ Dagens ret": "✨ Dish of the day", "Vælg en ret": "Choose a dish", "Få 3 nemme forslag": "Get 3 easy suggestions", "🔄 Vis 3 andre forslag": "🔄 Show 3 other suggestions", "✨ Foreslå mad til de tomme dage": "✨ Suggest food for the empty days", "🛒 Læg ugens varer på indkøbslisten": "🛒 Put this week's items on the shopping list", "Denne uge": "This week", "Hvilken dag?": "Which day?", "📝 Lav indkøbsliste": "📝 Make shopping list", "📅 Hent varer fra madplanen": "📅 Get items from the meal plan", "▼ Vælg varer fra en liste": "▼ Choose items from a list", "Hvilken vare? Fx mælk": "Which item? E.g. milk", "Hvor meget? Fx 2 eller 500 g": "How much? E.g. 2 or 500 g", "Til hvilken ret? (kan udelades)": "For which dish? (optional)", "+ Skriv hvor meget og til hvilken ret": "+ Write how much and for which dish", "Listen er tom": "The list is empty", "Listen er tom. Skriv en vare ovenfor.": "The list is empty. Write an item above.", "Skriv en vare i feltet nedenfor, og tryk »Tilføj«. Så kommer den på listen.": "Write an item in the field below and tap »Add«. Then it goes on the list.", "Gem listen": "Save list", "Hent liste": "Load list", "Slet listen": "Delete list", "🛒 Mangler": "🛒 Missing", "Fjern fluebenet ved det, du har.": "Untick what you already have.", "🧺 Hvad kan jeg lave af det, jeg har?": "🧺 What can I make with what I have?", "Skriv din løn ind": "Enter your salary", "💰 Skriv dit madbudget i Budget": "💰 Enter your food budget in Budget", "🔄 Søg efter opdatering": "🔄 Check for update", "🔠 Tekststørrelse": "🔠 Text size", "Lille": "Small", "Normal": "Normal", "Stor": "Large", "Meget stor": "Very large", "Ekstra stor": "Extra large", "✍️ Skrifttype": "✍️ Font", "Rund": "Round", "Klassisk": "Classic", "Enkel": "Simple", "Let at læse": "Easy to read", "🔲 Billeder på knapperne": "🔲 Pictures on the buttons", "Tryk på en knap for at vælge mellem 70 fotos – eller dit eget foto.": "Tap a button to choose from 70 photos – or your own photo.", "🎨 Baggrundsfarve": "🎨 Background colour", "🎨 Farver": "🎨 Colours", "📱 App-ikon": "📱 App icon", "Standard": "Default", "Standard (pizza)": "Default (pizza)", "🔊 Oplæsning": "🔊 Read aloud", "▶️ Prøv stemmen": "▶️ Try the voice", "Stemme": "Voice", "Hastighed": "Speed", "Telefonens danske stemme": "The phone's Danish voice", "🔒 Kode på appen": "🔒 Code on the app", "Ingen kode": "No code", "Kode på hele appen": "Code on the whole app", "Kode kun på Budget": "Code only on Budget", "Din kode": "Your code", "Åbn appen": "Open the app", "Skriv din kode for at åbne appen.": "Enter your code to open the app.", "Har du ingen kode? Spørg den, der sendte dig linket.": "No code? Ask the person who sent you the link.", "Dine data er gemt på telefonen": "Your data is saved on the phone", "Du har ikke gemt en kopi endnu": "You have not saved a copy yet", "💾 Gem kopi": "💾 Save copy", "📂 Hent kopi": "📂 Load copy", "🕒 Tidligere": "🕒 Earlier", "Alt gemmes kun på din egen telefon.": "Everything is saved only on your own phone.", "✏️ Du har ændringer, der ikke er gemt": "✏️ You have unsaved changes", "📜 Regler og privatliv": "📜 Rules and privacy", "📜 Regler for brug": "📜 Terms of use", "📜 Læs alle regler": "📜 Read all rules", "✅ Jeg accepterer": "✅ I accept", "🔒 Privatliv": "🔒 Privacy", "Du har ikke accepteret reglerne endnu.": "You have not accepted the rules yet.", "Du kan altid læse reglerne igen under ⚙️ Indstillinger.": "You can always read the rules again under ⚙️ Settings.", "📊 Må Søren se, hvor meget du bruger appen?": "📊 May Søren see how much you use the app?", "Kun hvor meget – aldrig hvad du skriver.": "Only how much – never what you write.", "(Frivilligt. Under 15 år: spørg en forælder.)": "(Optional. Under 15: ask a parent.)", "💬 Skriv til Søren": "💬 Write to Søren", "✍️ Skriv til Søren (du kan sætte billeder på)": "✍️ Write to Søren (you can add pictures)", "💬 Brug for hjælp til appen?": "💬 Need help with the app?", "Skriv din besked …": "Write your message …", "Skriv dit svar…": "Write your reply…", "🖼️ Vælg billeder (højst 3)": "🖼️ Choose pictures (max 3)", "Hurtige tekster": "Quick texts", "📩 Beskeder fra Søren": "📩 Messages from Søren", "Kun Søren kan se det, du skriver her. Andre brugere kan ikke.": "Only Søren can see what you write here. Other users cannot.", "🛠️ Noget virker ikke – send en fejlrapport": "🛠️ Something is not working – send an error report", "❓ Hjælp til indstillinger": "❓ Help with settings", "Tak for appen! 😊": "Thanks for the app! 😊", "Jeg har en idé til appen:": "I have an idea for the app:", "Appen virker ikke, når jeg": "The app does not work when I", "Jeg kan ikke finde": "I cannot find", "Der er en fejl i en opskrift:": "There is an error in a recipe:", "Tryk på et emne for at læse.": "Tap a topic to read.", "🔍 Søg fx »æg«, »kniv«, »kylling«": "🔍 Search e.g. »egg«, »knife«, »chicken«", "Kokkeråd": "Chef's tips", "Gode råd og knive": "Good tips and knives", "Knive": "Knives", "Termometer": "Thermometer", "Rengøring": "Cleaning", "🧽 Rengøring": "🧽 Cleaning", "🧰 Udstyr": "🧰 Equipment", "🍽️ Mad": "🍽️ Food", "Fryser": "Freezer", "Grill": "Grill", "Kartofler": "Potatoes", "Æg": "Eggs", "Kylling": "Chicken", "Fisk": "Fish", "Grøntsager": "Vegetables", "Desserter": "Desserts", "Forretter": "Starters", "Supper": "Soups", "Salater": "Salads", "Pasta": "Pasta", "Vegetar": "Vegetarian", "Billig mad": "Cheap food", "Hurtig mad": "Quick food", "💰 Billigt": "💰 Cheap", "⏱️ Hurtigt": "⏱️ Quick", "🥗 Let": "🥗 Light", "💰 Billigt, hurtigt og sundt": "💰 Cheap, quick and healthy", "Børnenes favoritter": "Children's favourites", "Julemad": "Christmas food", "Julebag og julekager": "Christmas baking and cookies", "Kager og bagværk": "Cakes and baking", "🍰 Kager og desserter": "🍰 Cakes and desserts", "Morgenmad og æg": "Breakfast and eggs", "Fisk og skaldyr": "Fish and seafood", "Kød og fars": "Meat and mince", "Ris og pasta": "Rice and pasta", "Ovnretter og gratiner": "Oven dishes and gratins", "Mad på grillen": "Food on the grill", "Slankemad": "Diet food", "Slik": "Sweets", "Uden sukker": "Without sugar", "Smoothies og sovser": "Smoothies and sauces", "Syltning og agurkesalat": "Pickling and cucumber salad", "Mexicansk og wraps": "Mexican and wraps", "Wok og asiatisk": "Wok and Asian", "Kinesisk mad": "Chinese food", "Airfryer og mikroovn": "Air fryer and microwave", "Slowcooker og mere": "Slow cooker and more", "Gode at fryse ned": "Good for freezing", "Kan laves i airfryer": "Can be made in an air fryer", "🌍 Lande": "🌍 Countries", "🍽️ Slags mad": "🍽️ Types of food", "🎄 Jul og særlige lejligheder": "🎄 Christmas and special occasions", "🔥 Måder at lave mad på": "🔥 Ways of cooking", "Danmark": "Denmark", "Grækenland": "Greece", "Italien": "Italy", "Frankrig": "France", "Spanien": "Spain", "Tyskland": "Germany", "England": "England", "Polen": "Poland", "Ungarn": "Hungary", "Portugal": "Portugal", "Tyrkiet": "Turkey", "Marokko": "Morocco", "Indien": "India", "Thailand": "Thailand", "Vietnam": "Vietnam", "Japan": "Japan", "Korea": "Korea", "USA": "USA", "Afrika": "Africa", "Mellemøsten": "Middle East", "Norden (Sverige og Norge)": "The Nordics (Sweden and Norway)", "Rusland og Østeuropa": "Russia and Eastern Europe", "Sydamerika og Caribien": "South America and the Caribbean", "Indonesien og Filippinerne": "Indonesia and the Philippines", "❄️ Kan fryses i cirka 2 måneder – lav gerne dobbelt portion": "❄️ Can be frozen for about 2 months – feel free to make a double portion", "🔥 Kan laves på grillen (kul eller gas) – se »Sådan griller du« i trinene": "🔥 Can be made on the grill (charcoal or gas) – see »How to grill« in the steps", "Opskrifter rettes kun her. Find den, du vil rette.": "Recipes are edited only here. Find the one you want to edit.", "📝 Ret opskrifter": "📝 Edit recipes", "Installér": "Install", "🏃 Motion er ikke åben for dig endnu.": "🏃 Exercise is not open for you yet.", "🗓️ Kalender er ikke åben for dig endnu.": "🗓️ Calendar is not open for you yet.", "Appen er gratis og uden reklamer.": "The app is free and without ads.", "Det, du skriver, bliver på din egen telefon. Ingen andre kan se det.": "What you write stays on your own phone. No one else can see it.", "🔒 Koden bruges kun til at åbne appen. Dine tal bliver kun gemt på din egen telefon.": "🔒 The code is only used to open the app. Your numbers are saved only on your own phone.", "Tekststørrelse gør alt i appen større eller mindre.": "Text size makes everything in the app bigger or smaller.", "Vælg, om appen eller kun Budget skal have en kode. Koden gemmes kun på denne telefon.": "Choose whether the app or only Budget should have a code. The code is saved only on this phone.", "Billedet på forsiden skifter du med »🖼️ Skift billede« på forsiden.": "You change the front page picture with »🖼️ Change picture« on the front page.", "Billedet til forsiden og knapperne vælger du med »🖼️ Skift billede« på forsiden.": "You choose the pictures for the front page and buttons with »🖼️ Change picture« on the front page.", "Råd om penge og mad er gode råd – tjek selv, hvis du er i tvivl.": "Advice on money and food is good advice – check yourself if you are unsure.", "Appen kommer, som den er. Husk »Gem kopi« en gang imellem.": "The app comes as it is. Remember »Save copy« now and then.", "– tryk for at bruge": "– tap to use", "🧑‍🏫 Jeg er hjælper – send et svar": "🧑‍🏫 I am a helper – send a reply", "🔍 Søg sprog, fx græsk": "🔍 Search language, e.g. Greek", "Sort": "Black", "Hvid": "White", "Grå": "Grey", "Blå": "Blue", "Grøn": "Green", "Rød": "Red", "Gul": "Yellow", "Orange": "Orange", "Lilla": "Purple", "Brun": "Brown", "Pink": "Pink", "Lyserød": "Light pink", "Turkis": "Turquoise", "Mint": "Mint", "Beige": "Beige", "Guld": "Gold", "Sand": "Sand", "Lavendel": "Lavender", "Koral": "Coral", "Vinrød": "Wine red", "Marineblå": "Navy blue", "Himmelblå": "Sky blue", "Mørkeblå": "Dark blue", "Mørkegrøn": "Dark green", "Mørkerød": "Dark red", "Mørkegrå": "Dark grey", "Mørkebrun": "Dark brown", "Mørkelilla": "Dark purple", "Lysegrå": "Light grey", "Mellemgrå": "Medium grey", "Lys blå": "Light blue", "Lys grøn": "Light green", "Lys gul": "Light yellow", "Lys rød": "Light red", "Lys orange": "Light orange", "Lys lilla": "Light purple", "Lys brun": "Light brown", "Lys turkis": "Light turquoise", "Lys mint": "Light mint", "Elfenben": "Ivory", "Råhvid": "Off-white", "Antracit": "Anthracite", "Petrol": "Petrol", "Oliven": "Olive", "Støvet blå": "Dusty blue", "Støvet rosa": "Dusty pink", "Skov": "Forest", "Hav": "Sea", "Nat": "Night", "Stjerneskud": "Shooting star"}, "el": {"‹ Tilbage": "‹ Πίσω", "Tilbage": "Πίσω", "Hjem": "Αρχική", "Budget": "Προϋπολογισμός", "Opskrifter": "Συνταγές", "Madplan": "Πρόγραμμα γευμάτων", "Indkøb": "Ψώνια", "Indstillinger": "Ρυθμίσεις", "Køkkenskolen": "Σχολή μαγειρικής", "Budget og Mad": "Προϋπολογισμός & Φαγητό", "Velkommen til Budget og Mad": "Καλώς ήρθατε στο Προϋπολογισμός & Φαγητό", "⚙️ Indstillinger": "⚙️ Ρυθμίσεις", "📖 Opskrifter": "📖 Συνταγές", "📅 Madplan": "📅 Πρόγραμμα γευμάτων", "🛒 Indkøb": "🛒 Ψώνια", "💰 Budget": "💰 Προϋπολογισμός", "💡 Køkkenskolen": "💡 Σχολή μαγειρικής", "🔪 Køkkenskolen": "🔪 Σχολή μαγειρικής", "📅 Spis i dag": "📅 Φαγητό σήμερα", "Hvad skal du spise i dag?": "Τι θα φας σήμερα;", "Hvad skal vi have i dag?": "Τι θα φάμε σήμερα;", "🍽️ Hvad skal vi have i dag?": "🍽️ Τι θα φάμε σήμερα;", "Skift billede": "Αλλαγή εικόνας", "Skift billede ›": "Αλλαγή εικόνας ›", "Skift billedet øverst": "Αλλαγή της επάνω εικόνας", "🖼️ Billedet øverst": "🖼️ Επάνω εικόνα", "📷 Brug mit eget billede": "📷 Χρήση δικής μου εικόνας", "Gem": "Αποθήκευση", "💾 Gem": "💾 Αποθήκευση", "☆ Gem": "☆ Αποθήκευση", "Fortryd": "Αναίρεση", "↩️ Fortryd": "↩️ Αναίρεση", "Luk": "Κλείσιμο", "Annullér": "Ακύρωση", "Ja": "Ναι", "Nej": "Όχι", "Tilføj": "Προσθήκη", "Færdig": "Έτοιμο", "🗑️ Slet": "🗑️ Διαγραφή", "✏️ Ret": "✏️ Επεξεργασία", "📤 Del": "📤 Κοινοποίηση", "📤 Send": "📤 Αποστολή", "📤 Send svar": "📤 Αποστολή απάντησης", "Vis flere": "Εμφάνιση περισσότερων", "Navn": "Όνομα", "Portioner": "Μερίδες", "personer": "άτομα", "Tid (min)": "Χρόνος (λεπτά)", "Ny opskrift": "Νέα συνταγή", "Se opskrift": "Δες τη συνταγή", "Du skal bruge": "Θα χρειαστείς", "Sådan gør du": "Πώς γίνεται", "Sådan gør du (ét trin pr. linje)": "Πώς γίνεται (ένα βήμα ανά γραμμή)", "Ingredienser (én pr. linje, fx »200 g mel«)": "Υλικά (ένα ανά γραμμή, π.χ. »200 g αλεύρι«)", "+ Skriv min egen opskrift": "+ Γράψε τη δική μου συνταγή", "Søg efter opskrift…": "Αναζήτηση συνταγής…", "Søg i opskrifter eller ingredienser": "Αναζήτηση σε συνταγές ή υλικά", "🔎 Søg ret eller vare": "🔎 Αναζήτηση φαγητού ή προϊόντος", "🎲 Overrask mig": "🎲 Κάνε με έκπληξη", "✨ Dagens ret": "✨ Πιάτο της ημέρας", "Vælg en ret": "Διάλεξε φαγητό", "Få 3 nemme forslag": "3 εύκολες προτάσεις", "🔄 Vis 3 andre forslag": "🔄 3 άλλες προτάσεις", "✨ Foreslå mad til de tomme dage": "✨ Πρότεινε φαγητό για τις κενές μέρες", "🛒 Læg ugens varer på indkøbslisten": "🛒 Βάλε τα προϊόντα της εβδομάδας στη λίστα", "Denne uge": "Αυτή η εβδομάδα", "Hvilken dag?": "Ποια μέρα;", "📝 Lav indkøbsliste": "📝 Φτιάξε λίστα αγορών", "📅 Hent varer fra madplanen": "📅 Προϊόντα από το πρόγραμμα γευμάτων", "▼ Vælg varer fra en liste": "▼ Επιλογή από λίστα", "Hvilken vare? Fx mælk": "Ποιο προϊόν; π.χ. γάλα", "Hvor meget? Fx 2 eller 500 g": "Πόσο; π.χ. 2 ή 500 g", "Til hvilken ret? (kan udelades)": "Για ποιο φαγητό; (προαιρετικό)", "+ Skriv hvor meget og til hvilken ret": "+ Γράψε πόσο και για ποιο φαγητό", "Listen er tom": "Η λίστα είναι άδεια", "Listen er tom. Skriv en vare ovenfor.": "Η λίστα είναι άδεια. Γράψε ένα προϊόν παραπάνω.", "Skriv en vare i feltet nedenfor, og tryk »Tilføj«. Så kommer den på listen.": "Γράψε ένα προϊόν στο πεδίο παρακάτω και πάτα »Προσθήκη«. Τότε μπαίνει στη λίστα.", "Gem listen": "Αποθήκευση λίστας", "Hent liste": "Φόρτωση λίστας", "Slet listen": "Διαγραφή λίστας", "🛒 Mangler": "🛒 Λείπουν", "Fjern fluebenet ved det, du har.": "Ξετσέκαρε ό,τι ήδη έχεις.", "🧺 Hvad kan jeg lave af det, jeg har?": "🧺 Τι μπορώ να φτιάξω με ό,τι έχω;", "Skriv din løn ind": "Γράψε τον μισθό σου", "💰 Skriv dit madbudget i Budget": "💰 Γράψε τον προϋπολογισμό φαγητού στο Προϋπολογισμός", "🔄 Søg efter opdatering": "🔄 Έλεγχος για ενημέρωση", "🔠 Tekststørrelse": "🔠 Μέγεθος κειμένου", "Lille": "Μικρό", "Normal": "Κανονικό", "Stor": "Μεγάλο", "Meget stor": "Πολύ μεγάλο", "Ekstra stor": "Πάρα πολύ μεγάλο", "✍️ Skrifttype": "✍️ Γραμματοσειρά", "Rund": "Στρογγυλή", "Klassisk": "Κλασική", "Enkel": "Απλή", "Let at læse": "Ευανάγνωστη", "🔲 Billeder på knapperne": "🔲 Εικόνες στα κουμπιά", "Tryk på en knap for at vælge mellem 70 fotos – eller dit eget foto.": "Πάτα ένα κουμπί για να διαλέξεις από 70 φωτογραφίες – ή τη δική σου.", "🎨 Baggrundsfarve": "🎨 Χρώμα φόντου", "🎨 Farver": "🎨 Χρώματα", "📱 App-ikon": "📱 Εικονίδιο εφαρμογής", "Standard": "Προεπιλογή", "Standard (pizza)": "Προεπιλογή (πίτσα)", "🔊 Oplæsning": "🔊 Ανάγνωση", "▶️ Prøv stemmen": "▶️ Δοκίμασε τη φωνή", "Stemme": "Φωνή", "Hastighed": "Ταχύτητα", "Telefonens danske stemme": "Η δανική φωνή του τηλεφώνου", "🔒 Kode på appen": "🔒 Κωδικός στην εφαρμογή", "Ingen kode": "Χωρίς κωδικό", "Kode på hele appen": "Κωδικός σε όλη την εφαρμογή", "Kode kun på Budget": "Κωδικός μόνο στον Προϋπολογισμό", "Din kode": "Ο κωδικός σου", "Åbn appen": "Άνοιγμα εφαρμογής", "Skriv din kode for at åbne appen.": "Γράψε τον κωδικό σου για να ανοίξει η εφαρμογή.", "Har du ingen kode? Spørg den, der sendte dig linket.": "Δεν έχεις κωδικό; Ρώτα αυτόν που σου έστειλε τον σύνδεσμο.", "Dine data er gemt på telefonen": "Τα δεδομένα σου αποθηκεύονται στο τηλέφωνο", "Du har ikke gemt en kopi endnu": "Δεν έχεις αποθηκεύσει αντίγραφο ακόμα", "💾 Gem kopi": "💾 Αποθήκευση αντιγράφου", "📂 Hent kopi": "📂 Φόρτωση αντιγράφου", "🕒 Tidligere": "🕒 Προηγούμενα", "Alt gemmes kun på din egen telefon.": "Όλα αποθηκεύονται μόνο στο δικό σου τηλέφωνο.", "✏️ Du har ændringer, der ikke er gemt": "✏️ Έχεις αλλαγές που δεν αποθηκεύτηκαν", "📜 Regler og privatliv": "📜 Κανόνες και απόρρητο", "📜 Regler for brug": "📜 Όροι χρήσης", "📜 Læs alle regler": "📜 Διάβασε όλους τους κανόνες", "✅ Jeg accepterer": "✅ Αποδέχομαι", "🔒 Privatliv": "🔒 Απόρρητο", "Du har ikke accepteret reglerne endnu.": "Δεν έχεις αποδεχτεί ακόμα τους κανόνες.", "Du kan altid læse reglerne igen under ⚙️ Indstillinger.": "Μπορείς πάντα να ξαναδιαβάσεις τους κανόνες στις ⚙️ Ρυθμίσεις.", "📊 Må Søren se, hvor meget du bruger appen?": "📊 Μπορεί ο Søren να βλέπει πόσο χρησιμοποιείς την εφαρμογή;", "Kun hvor meget – aldrig hvad du skriver.": "Μόνο πόσο – ποτέ τι γράφεις.", "(Frivilligt. Under 15 år: spørg en forælder.)": "(Προαιρετικό. Κάτω των 15: ρώτα έναν γονιό.)", "💬 Skriv til Søren": "💬 Γράψε στον Søren", "✍️ Skriv til Søren (du kan sætte billeder på)": "✍️ Γράψε στον Søren (μπορείς να βάλεις εικόνες)", "💬 Brug for hjælp til appen?": "💬 Χρειάζεσαι βοήθεια με την εφαρμογή;", "Skriv din besked …": "Γράψε το μήνυμά σου …", "Skriv dit svar…": "Γράψε την απάντησή σου…", "🖼️ Vælg billeder (højst 3)": "🖼️ Διάλεξε εικόνες (έως 3)", "Hurtige tekster": "Γρήγορα κείμενα", "📩 Beskeder fra Søren": "📩 Μηνύματα από τον Søren", "Kun Søren kan se det, du skriver her. Andre brugere kan ikke.": "Μόνο ο Søren βλέπει ό,τι γράφεις εδώ. Οι άλλοι χρήστες όχι.", "🛠️ Noget virker ikke – send en fejlrapport": "🛠️ Κάτι δεν λειτουργεί – στείλε αναφορά σφάλματος", "❓ Hjælp til indstillinger": "❓ Βοήθεια για τις ρυθμίσεις", "Tak for appen! 😊": "Ευχαριστώ για την εφαρμογή! 😊", "Jeg har en idé til appen:": "Έχω μια ιδέα για την εφαρμογή:", "Appen virker ikke, når jeg": "Η εφαρμογή δεν λειτουργεί όταν", "Jeg kan ikke finde": "Δεν μπορώ να βρω", "Der er en fejl i en opskrift:": "Υπάρχει λάθος σε μια συνταγή:", "Tryk på et emne for at læse.": "Πάτα ένα θέμα για να διαβάσεις.", "🔍 Søg fx »æg«, »kniv«, »kylling«": "🔍 Αναζήτηση π.χ. »αυγό«, »μαχαίρι«, »κοτόπουλο«", "Kokkeråd": "Συμβουλές σεφ", "Gode råd og knive": "Χρήσιμες συμβουλές και μαχαίρια", "Knive": "Μαχαίρια", "Termometer": "Θερμόμετρο", "Rengøring": "Καθαριότητα", "🧽 Rengøring": "🧽 Καθαριότητα", "🧰 Udstyr": "🧰 Εξοπλισμός", "🍽️ Mad": "🍽️ Φαγητό", "Fryser": "Καταψύκτης", "Grill": "Ψησταριά", "Kartofler": "Πατάτες", "Æg": "Αυγά", "Kylling": "Κοτόπουλο", "Fisk": "Ψάρι", "Grøntsager": "Λαχανικά", "Desserter": "Επιδόρπια", "Forretter": "Ορεκτικά", "Supper": "Σούπες", "Salater": "Σαλάτες", "Pasta": "Ζυμαρικά", "Vegetar": "Χορτοφαγικό", "Billig mad": "Φθηνό φαγητό", "Hurtig mad": "Γρήγορο φαγητό", "💰 Billigt": "💰 Φθηνό", "⏱️ Hurtigt": "⏱️ Γρήγορο", "🥗 Let": "🥗 Ελαφρύ", "💰 Billigt, hurtigt og sundt": "💰 Φθηνό, γρήγορο και υγιεινό", "Børnenes favoritter": "Τα αγαπημένα των παιδιών", "Julemad": "Χριστουγεννιάτικο φαγητό", "Julebag og julekager": "Χριστουγεννιάτικα γλυκά και μπισκότα", "Kager og bagværk": "Κέικ και αρτοσκευάσματα", "🍰 Kager og desserter": "🍰 Κέικ και επιδόρπια", "Morgenmad og æg": "Πρωινό και αυγά", "Fisk og skaldyr": "Ψάρι και θαλασσινά", "Kød og fars": "Κρέας και κιμάς", "Ris og pasta": "Ρύζι και ζυμαρικά", "Ovnretter og gratiner": "Φαγητά φούρνου και ογκρατέν", "Mad på grillen": "Φαγητό στη ψησταριά", "Slankemad": "Δίαιτα", "Slik": "Γλυκίσματα", "Uden sukker": "Χωρίς ζάχαρη", "Smoothies og sovser": "Smoothies και σάλτσες", "Syltning og agurkesalat": "Τουρσιά και σαλάτα αγγουριού", "Mexicansk og wraps": "Μεξικάνικο και wraps", "Wok og asiatisk": "Wok και ασιατικό", "Kinesisk mad": "Κινέζικο φαγητό", "Airfryer og mikroovn": "Air fryer και φούρνος μικροκυμάτων", "Slowcooker og mere": "Slow cooker και άλλα", "Gode at fryse ned": "Καλά για κατάψυξη", "Kan laves i airfryer": "Γίνεται σε air fryer", "🌍 Lande": "🌍 Χώρες", "🍽️ Slags mad": "🍽️ Είδη φαγητού", "🎄 Jul og særlige lejligheder": "🎄 Χριστούγεννα και ειδικές περιστάσεις", "🔥 Måder at lave mad på": "🔥 Τρόποι μαγειρέματος", "Danmark": "Δανία", "Grækenland": "Ελλάδα", "Italien": "Ιταλία", "Frankrig": "Γαλλία", "Spanien": "Ισπανία", "Tyskland": "Γερμανία", "England": "Αγγλία", "Polen": "Πολωνία", "Ungarn": "Ουγγαρία", "Portugal": "Πορτογαλία", "Tyrkiet": "Τουρκία", "Marokko": "Μαρόκο", "Indien": "Ινδία", "Thailand": "Ταϊλάνδη", "Vietnam": "Βιετνάμ", "Japan": "Ιαπωνία", "Korea": "Κορέα", "USA": "ΗΠΑ", "Afrika": "Αφρική", "Mellemøsten": "Μέση Ανατολή", "Norden (Sverige og Norge)": "Σκανδιναβία (Σουηδία και Νορβηγία)", "Rusland og Østeuropa": "Ρωσία και Ανατολική Ευρώπη", "Sydamerika og Caribien": "Νότια Αμερική και Καραϊβική", "Indonesien og Filippinerne": "Ινδονησία και Φιλιππίνες", "❄️ Kan fryses i cirka 2 måneder – lav gerne dobbelt portion": "❄️ Καταψύχεται για περίπου 2 μήνες – φτιάξε διπλή μερίδα", "🔥 Kan laves på grillen (kul eller gas) – se »Sådan griller du« i trinene": "🔥 Γίνεται στη ψησταριά (κάρβουνο ή γκάζι) – δες »Πώς ψήνεις« στα βήματα", "Opskrifter rettes kun her. Find den, du vil rette.": "Οι συνταγές διορθώνονται μόνο εδώ. Βρες αυτή που θέλεις.", "📝 Ret opskrifter": "📝 Επεξεργασία συνταγών", "Installér": "Εγκατάσταση", "🏃 Motion er ikke åben for dig endnu.": "🏃 Η Άσκηση δεν είναι ακόμα ανοιχτή για σένα.", "🗓️ Kalender er ikke åben for dig endnu.": "🗓️ Το Ημερολόγιο δεν είναι ακόμα ανοιχτό για σένα.", "Appen er gratis og uden reklamer.": "Η εφαρμογή είναι δωρεάν και χωρίς διαφημίσεις.", "Det, du skriver, bliver på din egen telefon. Ingen andre kan se det.": "Ό,τι γράφεις μένει στο δικό σου τηλέφωνο. Κανείς άλλος δεν μπορεί να το δει.", "🔒 Koden bruges kun til at åbne appen. Dine tal bliver kun gemt på din egen telefon.": "🔒 Ο κωδικός χρησιμοποιείται μόνο για να ανοίξει η εφαρμογή. Οι αριθμοί σου αποθηκεύονται μόνο στο τηλέφωνό σου.", "Tekststørrelse gør alt i appen større eller mindre.": "Το μέγεθος κειμένου κάνει τα πάντα μεγαλύτερα ή μικρότερα.", "Vælg, om appen eller kun Budget skal have en kode. Koden gemmes kun på denne telefon.": "Διάλεξε αν η εφαρμογή ή μόνο ο Προϋπολογισμός θα έχει κωδικό. Ο κωδικός αποθηκεύεται μόνο σε αυτό το τηλέφωνο.", "Billedet på forsiden skifter du med »🖼️ Skift billede« på forsiden.": "Αλλάζεις την εικόνα της αρχικής με »🖼️ Αλλαγή εικόνας« στην αρχική.", "Billedet til forsiden og knapperne vælger du med »🖼️ Skift billede« på forsiden.": "Διαλέγεις τις εικόνες της αρχικής και των κουμπιών με »🖼️ Αλλαγή εικόνας« στην αρχική.", "Råd om penge og mad er gode råd – tjek selv, hvis du er i tvivl.": "Οι συμβουλές για χρήματα και φαγητό είναι συμβουλές – έλεγξε μόνος σου αν έχεις αμφιβολία.", "Appen kommer, som den er. Husk »Gem kopi« en gang imellem.": "Η εφαρμογή παρέχεται ως έχει. Θυμήσου το »Αποθήκευση αντιγράφου« που και που.", "– tryk for at bruge": "– πάτα για χρήση", "🧑‍🏫 Jeg er hjælper – send et svar": "🧑‍🏫 Είμαι βοηθός – στείλε απάντηση", "🔍 Søg sprog, fx græsk": "🔍 Αναζήτηση γλώσσας, π.χ. ελληνικά", "Sort": "Μαύρο", "Hvid": "Λευκό", "Grå": "Γκρι", "Blå": "Μπλε", "Grøn": "Πράσινο", "Rød": "Κόκκινο", "Gul": "Κίτρινο", "Orange": "Πορτοκαλί", "Lilla": "Μωβ", "Brun": "Καφέ", "Pink": "Ροζ", "Lyserød": "Ανοιχτό ροζ", "Turkis": "Τιρκουάζ", "Mint": "Μέντα", "Beige": "Μπεζ", "Guld": "Χρυσό", "Sand": "Άμμος", "Lavendel": "Λεβάντα", "Koral": "Κοραλλί", "Vinrød": "Μπορντό", "Marineblå": "Μπλε ναυτικό", "Himmelblå": "Γαλάζιο", "Mørkeblå": "Σκούρο μπλε", "Mørkegrøn": "Σκούρο πράσινο", "Mørkerød": "Σκούρο κόκκινο", "Mørkegrå": "Σκούρο γκρι", "Mørkebrun": "Σκούρο καφέ", "Mørkelilla": "Σκούρο μωβ", "Lysegrå": "Ανοιχτό γκρι", "Mellemgrå": "Μεσαίο γκρι", "Lys blå": "Ανοιχτό μπλε", "Lys grøn": "Ανοιχτό πράσινο", "Lys gul": "Ανοιχτό κίτρινο", "Lys rød": "Ανοιχτό κόκκινο", "Lys orange": "Ανοιχτό πορτοκαλί", "Lys lilla": "Ανοιχτό μωβ", "Lys brun": "Ανοιχτό καφέ", "Lys turkis": "Ανοιχτό τιρκουάζ", "Lys mint": "Ανοιχτή μέντα", "Elfenben": "Ελεφαντόδοντο", "Råhvid": "Υπόλευκο", "Antracit": "Ανθρακί", "Petrol": "Πετρόλ", "Oliven": "Λαδί", "Støvet blå": "Σκονισμένο μπλε", "Støvet rosa": "Σκονισμένο ροζ", "Skov": "Δάσος", "Hav": "Θάλασσα", "Nat": "Νύχτα", "Stjerneskud": "Διάττοντας αστέρας"}};
  var k; try { k = localStorage.getItem('mad4-sprog') || 'da' } catch (e) { k = 'da' }
  var T = ALLE[k]; if (!T) return;
  var MOENSTER = {
    en: [[/^(\d+) retter$/, '$1 dishes'], [/^(\d+) opskrifter$/, '$1 recipes'], [/^[Vv]ersion (\d+)$/, 'Version $1'], [/^⏱️ (\d+) min$/, '⏱️ $1 min'], [/^(\d+) ting på listen$/, '$1 items on the list'], [/^I dag: (.*)$/, 'Today: $1'], [/^Tilbage: (.*)$/, 'Left: $1']],
    el: [[/^(\d+) retter$/, '$1 πιάτα'], [/^(\d+) opskrifter$/, '$1 συνταγές'], [/^[Vv]ersion (\d+)$/, 'Έκδοση $1'], [/^⏱️ (\d+) min$/, '⏱️ $1 λεπτά'], [/^(\d+) ting på listen$/, '$1 προϊόντα στη λίστα'], [/^I dag: (.*)$/, 'Σήμερα: $1'], [/^Tilbage: (.*)$/, 'Απομένουν: $1']]
  }[k] || [];
  function ovs(t) {
    var s = t.replace(/\s+/g, ' ').trim(); if (!s) return null;
    if (T[s]) return T[s];
    for (var i = 0; i < MOENSTER.length; i++) if (MOENSTER[i][0].test(s)) return s.replace(MOENSTER[i][0], MOENSTER[i][1]);
    return null;
  }
  function skip(el) { return !el || (el.closest && el.closest('.notranslate:not(.uiovs),script,style,textarea,#sprogstart')) }
  function tekst(n) {
    var p = n.parentNode; if (!p || skip(p)) return;
    var ny = ovs(n.nodeValue); if (ny == null) return;
    var f = n.nodeValue.match(/^\s*/)[0], b = n.nodeValue.match(/\s*$/)[0];
    var sp = document.createElement('span'); sp.className = 'notranslate uiovs'; sp.setAttribute('translate', 'no'); sp.textContent = ny;
    if (f) p.insertBefore(document.createTextNode(f), n);
    p.replaceChild(sp, n);
    if (b) sp.after(document.createTextNode(b));
  }
  function attr(el) {
    if (skip(el)) return;
    ['placeholder', 'title', 'aria-label'].forEach(function (a) { var v = el.getAttribute && el.getAttribute(a); if (v) { var ny = ovs(v); if (ny != null) el.setAttribute(a, ny) } });
    if (el.tagName === 'OPTION') { var ny = ovs(el.textContent); if (ny != null) { el.textContent = ny; el.classList.add('notranslate') } }
  }
  function gaa(r) {
    if (r.nodeType === 3) { if (!(r.parentNode && r.parentNode.classList && r.parentNode.classList.contains('uiovs'))) tekst(r); return }
    if (r.nodeType !== 1 || skip(r)) return;
    attr(r);
    var w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), l = [], n;
    while ((n = w.nextNode())) { if (n.nodeType === 1) attr(n); else if (!(n.parentNode.classList && n.parentNode.classList.contains('uiovs'))) l.push(n) }
    l.forEach(tekst);
  }
  function start() {
    gaa(document.body);
    new MutationObserver(function (ml) { ml.forEach(function (m) { if (m.type === 'characterData') gaa(m.target); else m.addedNodes.forEach(gaa) }) })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    document.title = T['Budget og Mad'] || document.title;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

// ===== Venlig påmindelse om brugsstatistik (ejeren 4.12.2026) =====
// Kun for brugere, der ikke har sagt ja. Højst 3 gange i alt, med mindst 14 dage imellem, og først dagen efter man begyndte.
// Det er stadig frivilligt: »Nej tak« er lige så stor som »Ja«, og appen virker lige godt uanset svaret.
(function () {
  var PK = 'madapp-v1-statpaamind', DAG = 864e5;
  function hent() { try { return JSON.parse(localStorage.getItem(PK) || 'null') || {} } catch (e) { return {} } }
  function gem(x) { try { localStorage.setItem(PK, JSON.stringify(x)) } catch (e) {} }
  function maa() {
    try {
      if (typeof juraStatistikOK !== 'function' || juraStatistikOK()) return false;
      if (typeof erEjer === 'function' && erEjer()) return false;
      var g = typeof loginGemt === 'function' && loginGemt(); if (!g || !g.kode) return false;
      if (typeof LAAST !== 'undefined' && LAAST) return false;
      if (document.getElementById('jurabox') || document.getElementById('sprogstart') || document.getElementById('statpaamind')) return false;
      if (typeof dlg !== 'undefined' && dlg.open) return false;
      var p = hent(), nu = Date.now();
      if (!p.foerst) { p.foerst = nu; gem(p); return false }
      if ((p.gange || 0) >= 3) return false;
      if (nu - p.foerst < DAG) return false;
      if (p.sidst && nu - p.sidst < 14 * DAG) return false;
      return true;
    } catch (e) { return false }
  }
  function vis() {
    if (!maa()) return;
    var p = hent(); p.sidst = Date.now(); p.gange = (p.gange || 0) + 1; gem(p);
    var ejer = (typeof EJER !== 'undefined' && EJER) || 'ejeren';
    var d = document.createElement('div'); d.id = 'statpaamind';
    d.style.cssText = 'position:fixed;left:12px;right:12px;bottom:calc(90px + env(safe-area-inset-bottom));z-index:9000;background:var(--card,#fff);color:var(--txt,#111);border-radius:20px;padding:16px;box-shadow:0 12px 34px rgba(0,0,0,.25);font-size:17px;max-width:560px;margin:0 auto';
    d.innerHTML = '<b style="font-size:19px">💛 Vil du hjælpe ' + ejer + ' med at gøre appen bedre?</b>' +
      '<p style="margin:8px 0">Så sender appen kun, <b>hvilke dele</b> du bruger, og <b>hvor længe</b>. Aldrig hvad du skriver, dine tal eller dine billeder.</p>' +
      '<p class="muted" style="margin:0 0 10px;font-size:15px">Det er frivilligt. Appen virker lige godt, uanset hvad du vælger, og du kan altid ændre det under ⚙️ Indstillinger.</p>' +
      '<div style="display:flex;gap:8px"><button class="b" style="flex:1;font-size:18px;padding:12px">Ja, gerne</button><button class="l" style="flex:1;font-size:18px;padding:12px">Nej tak</button></div>';
    var k = d.querySelectorAll('button');
    k[0].onclick = function () { try { juraSaetStatistik(true, true) } catch (e) {} d.remove(); if (typeof toast === 'function') toast('Tak! 💛') };
    k[1].onclick = function () { d.remove() };
    document.body.appendChild(d);
  }
  setTimeout(vis, 20000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') setTimeout(vis, 8000) });
})();
