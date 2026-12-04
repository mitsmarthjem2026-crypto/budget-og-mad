// Budget og Mad 4 · version 11: det nye Budget (budget.html) vises inde i appen.
// Budget-tallene gemmes i appens egne data (D.budget.raaderum) – kun på denne enhed, aldrig på nettet.
// Delene hænger sammen: »Færdig« i Indkøb lægger beløbet under Mad i Budget,
// og Madplan/Indkøb viser, hvad der er tilbage til mad ud fra Mad-budgettet.
(function () {
  function sum(l) { return l.reduce(function (a, x) { return a + (+x.belob || 0) }, 0) }
  function gaet(t) {
    t = ' ' + String(t || '').toLowerCase() + ' ';
    if (/husleje|leje|el |strøm|vand|varme|forsikring|ejendom|fælles/.test(t)) return 'bolig';
    if (/netflix|spotify|viaplay|hbo|disney|tv2|youtube|icloud|mobil|telefon|internet|fitness|abonnement/.test(t)) return 'abon';
    if (/dsb|rejsekort|benzin|diesel|bil|parkering|bus|tog|færge/.test(t)) return 'transport';
    if (/læge|tandlæge|apotek|medicin|frisør/.test(t)) return 'sundhed';
    return 'andet';
  }
  // Første gang: flyt de tal, der allerede står i det gamle Budget, over i det nye (intet gættes til, intet slettes)
  function fraGammel() {
    var b = D.budget, fra = iso(new Date()).slice(0, 7) + '-01';
    var r = {
      tx: (b.ind || []).filter(function (x) { return x && x.belob > 0 && x.dato }).map(function (x) { return { id: id(), amt: +x.belob, cat: 'lon', note: x.tekst || 'Indtægt', date: x.dato } }),
      bud: { mad: +b.maaned > 0 ? +b.maaned : 0, bolig: 0, transport: 0, fritid: 0, abon: 0, toj: 0, sundhed: 0, andet: 0 },
      inc: [], skip: [], ud: [], migr: 1,
      fix: (b.faste || []).filter(function (x) { return x && x.belob > 0 }).map(function (x) { return { id: id(), n: x.tekst || 'Fast udgift', a: +x.belob, cat: gaet(x.tekst), day: x.dag || 1, from: fra } }),
      goals: (b.maal || []).filter(function (g) { return g && g.maal > 0 }).map(function (g) { return { id: id(), n: g.navn || 'Sparemål', t: +g.maal, s: Math.max(0, sum(g.ind || [])), d: '' } })
    };
    // De faste udgifter tæller med i budgettet for deres kategori (dine egne tal)
    r.fix.forEach(function (x) { r.bud[x.cat] = (r.bud[x.cat] || 0) + x.a });
    return r;
  }
  function ra() { return D.budget && D.budget.raaderum && Array.isArray(D.budget.raaderum.tx) ? D.budget.raaderum : null }
  window.RAADERUM = {
    hent: function () { if (!ra()) D.budget.raaderum = fraGammel(); return JSON.parse(JSON.stringify(D.budget.raaderum)) },
    gem: function (s) { D.budget.raaderum = JSON.parse(JSON.stringify(s)); save() },
    udgifter: function () { return JSON.parse(JSON.stringify(D.budget.udgifter || [])) }
  };
  // Mad brugt i en måned: Mad-poster i Budget + køb fra Indkøb, som Budget ikke har hentet endnu
  function madBrugt(md) {
    var s = ra(), ud = s.ud || [], l = [];
    s.tx.forEach(function (t) { if (t.cat === 'mad' && t.amt < 0 && String(t.date).slice(0, 7) === md) l.push({ dato: t.date, belob: -t.amt }) });
    (D.budget.udgifter || []).forEach(function (u) { if (u && u.id && ud.indexOf(u.id) < 0 && u.belob > 0 && String(u.dato).slice(0, 7) === md) l.push(u) });
    return l;
  }
  var gammelInfo = madPeriodeInfo;
  madPeriodeInfo = function () {
    var s = ra();
    if (!s) return gammelInfo();
    var mad = +(s.bud && s.bud.mad) || 0; if (!(mad > 0)) return null;
    var idag = new Date(); idag.setHours(0, 0, 0, 0); var i = iso(idag), md = i.slice(0, 7);
    var dIM = new Date(idag.getFullYear(), idag.getMonth() + 1, 0).getDate(), l = madBrugt(md);
    return { p: { type: 'maaned', belob: mad }, aktiv: true, igen: dIM - idag.getDate() + 1, total: mad,
      brugtFoer: sum(l.filter(function (x) { return x.dato < i })), brugtIdag: sum(l.filter(function (x) { return x.dato === i })), tekst: kr(mad) + ' om måneden' };
  };
  // Teksten på Budget-knappen på forsiden
  window.raKnapTekst = function () {
    var s = ra(); if (!s) return null;
    var B = 0; for (var k in (s.bud || {})) B += +s.bud[k] || 0;
    if (!(B > 0)) return 'Sæt dit budget';
    var md = iso(new Date()).slice(0, 7), brugt = 0;
    s.tx.forEach(function (t) { if (t.amt < 0 && String(t.date).slice(0, 7) === md) brugt -= t.amt });
    madBrugt(md).forEach(function (u) { if (!u.id) return; brugt += +u.belob || 0 }); // kun køb fra Indkøb, der ikke er hentet endnu
    return 'Tilbage: ' + kr(B - brugt);
  };
  // Selve siden: det nye Budget i en ramme under fanerne
  function hoejde() {
    var f = document.getElementById('rdframe'); if (!f) return;
    var top = f.getBoundingClientRect().top + window.scrollY, bund = window.innerHeight;
    var n = document.getElementById('nav'); // på telefonen ligger appens egen menu nederst
    if (n) { var r = n.getBoundingClientRect(); if (r.height && r.top > window.innerHeight / 2) bund = r.top }
    f.style.height = Math.max(420, bund - top) + 'px';
  }
  SIDER.budget = function () { setTimeout(hoejde, 0); return '<iframe id="rdframe" src="budget.html" title="Budget"></iframe>' };
  SIDER.budget._fold = true;
  addEventListener('resize', hoejde);
  var st = document.createElement('style');
  st.textContent = '#rdframe{display:block;width:100%;max-width:640px;margin:0 auto;border:0;border-radius:22px;background:#1a0f1f;box-shadow:0 10px 28px rgba(0,0,0,.18)}';
  document.head.appendChild(st);
  if (side === 'budget') vis();
})();
