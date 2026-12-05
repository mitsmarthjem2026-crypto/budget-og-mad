// 🏳️ Flag tegnet i koden (5. dec. 2026) – Søren: »Der mangler flag i alle lande-opskrifterne – lav flotte flag i farve, som foto-billeder.«
// Windows viser ikke flag-emojis (🇩🇰), så alle flag er tegnet her som SVG. Ingen billeder fra nettet.
// »Foto«-look: let bølgende stof (lys/skygge), svag glans, afrundede hjørner og blød skygge.
// Brug: flagSVG('dk', 22) → lille flag til tekst · flagURI('dk') → stort flag som baggrundsbillede.
// Lande-fliserne: 1) Sørens eget flisebillede (LAND_EGNE) 2) et ÆGTE foto af en ret, landet er kendt for (LAND_KENDT) 3) det store flag.
(function () {
  var n = 0;
  function stjerne(cx, cy, r, rot, fill) {
    var p = [], i, a;
    for (i = 0; i < 10; i++) { a = (rot || 0) * Math.PI / 180 - Math.PI / 2 + i * Math.PI / 5; var rr = i % 2 ? r * 0.382 : r; p.push((cx + rr * Math.cos(a)).toFixed(3) + ',' + (cy + rr * Math.sin(a)).toFixed(3)) }
    return '<polygon points="' + p.join(' ') + '" fill="' + fill + '"/>';
  }
  function striber(w, h, farver, lodret) {
    var s = '', k = farver.length;
    farver.forEach(function (f, i) { s += lodret ? '<rect x="' + (w / k * i) + '" y="0" width="' + (w / k + 0.01) + '" height="' + h + '" fill="' + f + '"/>' : '<rect x="0" y="' + (h / k * i) + '" width="' + w + '" height="' + (h / k + 0.01) + '" fill="' + f + '"/>' });
    return s;
  }
  // [bredde, højde, tegning]
  var F = {
    dk: [37, 28, function () { return '<rect width="37" height="28" fill="#C8102E"/><rect x="12" width="4" height="28" fill="#fff"/><rect y="12" width="37" height="4" fill="#fff"/>' }],
    no: [22, 16, function () { return '<rect width="22" height="16" fill="#BA0C2F"/><rect x="6" width="4" height="16" fill="#fff"/><rect y="6" width="22" height="4" fill="#fff"/><rect x="7" width="2" height="16" fill="#00205B"/><rect y="7" width="22" height="2" fill="#00205B"/>' }],
    se: [16, 10, function () { return '<rect width="16" height="10" fill="#006AA7"/><rect x="5" width="2" height="10" fill="#FECC02"/><rect y="4" width="16" height="2" fill="#FECC02"/>' }],
    it: [3, 2, function () { return striber(3, 2, ['#009246', '#fff', '#CE2B37'], 1) }],
    fr: [3, 2, function () { return striber(3, 2, ['#0055A4', '#fff', '#EF4135'], 1) }],
    de: [5, 3, function () { return striber(5, 3, ['#000', '#DD0000', '#FFCE00']) }],
    pl: [8, 5, function () { return striber(8, 5, ['#fff', '#DC143C']) }],
    hu: [2, 1, function () { return striber(2, 1, ['#CD2A3E', '#fff', '#436F4D']) }],
    id: [3, 2, function () { return striber(3, 2, ['#CE1126', '#fff']) }],
    es: [3, 2, function () { return '<rect width="3" height="2" fill="#AA151B"/><rect y=".5" width="3" height="1" fill="#F1BF00"/>' }],
    pt: [3, 2, function () { return '<rect width="3" height="2" fill="#FF0000"/><rect width="1.2" height="2" fill="#006600"/><circle cx="1.2" cy="1" r=".42" fill="none" stroke="#FFE000" stroke-width=".09"/><path d="M1.02 .78h.36v.3a.18 .18 0 0 1-.36 0z" fill="#fff" stroke="#E00" stroke-width=".07"/>' }],
    gr: [27, 18, function () { var s = striber(27, 18, ['#0D5EAF', '#fff', '#0D5EAF', '#fff', '#0D5EAF', '#fff', '#0D5EAF', '#fff', '#0D5EAF']); return s + '<rect width="10" height="10" fill="#0D5EAF"/><rect x="4" width="2" height="10" fill="#fff"/><rect y="4" width="10" height="2" fill="#fff"/>' }],
    us: [19, 10, function () {
      var s = '', i, j, h = 10 / 13;
      for (i = 0; i < 13; i++) s += '<rect y="' + (i * h).toFixed(3) + '" width="19" height="' + (h + .01).toFixed(3) + '" fill="' + (i % 2 ? '#fff' : '#B22234') + '"/>';
      s += '<rect width="7.6" height="' + (7 * h).toFixed(3) + '" fill="#3C3B6E"/>';
      for (i = 0; i < 9; i++) for (j = 0; j < (i % 2 ? 5 : 6); j++) s += '<circle cx="' + (0.633 + j * 1.267 + (i % 2 ? 0.633 : 0)).toFixed(3) + '" cy="' + (0.538 + i * 0.538).toFixed(3) + '" r=".2" fill="#fff"/>';
      return s;
    }],
    eng: [5, 3, function () { return '<rect width="5" height="3" fill="#fff"/><rect x="2.2" width=".6" height="3" fill="#CE1124"/><rect y="1.2" width="5" height=".6" fill="#CE1124"/>' }],
    jp: [3, 2, function () { return '<rect width="3" height="2" fill="#fff"/><circle cx="1.5" cy="1" r=".6" fill="#BC002D"/>' }],
    kr: [3, 2, function () {
      var bar = function (x, y, rot, typer) { // typer: 1 = hel streg, 0 = delt streg (fra midten og ud)
        var s = '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ')">';
        typer.forEach(function (t, i) { var yy = -0.125 + i * 0.125; s += t ? '<rect x="-.25" y="' + (yy - .04) + '" width=".5" height=".08" fill="#000"/>' : '<rect x="-.25" y="' + (yy - .04) + '" width=".22" height=".08" fill="#000"/><rect x=".03" y="' + (yy - .04) + '" width=".22" height=".08" fill="#000"/>' });
        return s + '</g>';
      };
      return '<rect width="3" height="2" fill="#fff"/><g transform="rotate(33.69 1.5 1)"><circle cx="1.5" cy="1" r=".5" fill="#0047A0"/><path d="M1 1a.5 .5 0 0 1 1 0z" fill="#CD2E3A"/><circle cx="1.25" cy="1" r=".25" fill="#CD2E3A"/><circle cx="1.75" cy="1" r=".25" fill="#0047A0"/></g>' +
        bar(.55, .42, -56.31, [1, 1, 1]) + bar(2.45, 1.58, -56.31, [0, 0, 0]) + bar(2.45, .42, 56.31, [0, 1, 0]) + bar(.55, 1.58, 56.31, [1, 0, 1]);
    }],
    vn: [3, 2, function () { return '<rect width="3" height="2" fill="#DA251D"/>' + stjerne(1.5, 1.03, .6, 0, '#FFFF00') }],
    cn: [3, 2, function () { return '<rect width="3" height="2" fill="#EE1C25"/>' + stjerne(.5, .5, .3, 0, '#FFDE00') + stjerne(1, .2, .1, 23, '#FFDE00') + stjerne(1.2, .4, .1, 45, '#FFDE00') + stjerne(1.2, .7, .1, 0, '#FFDE00') + stjerne(1, .9, .1, 20, '#FFDE00') }],
    in: [3, 2, function () {
      var s = striber(3, 2, ['#FF9933', '#fff', '#138808']) + '<circle cx="1.5" cy="1" r=".27" fill="none" stroke="#000080" stroke-width=".04"/><circle cx="1.5" cy="1" r=".05" fill="#000080"/>';
      for (var i = 0; i < 24; i++) { var a = i * Math.PI / 12; s += '<line x1="1.5" y1="1" x2="' + (1.5 + .27 * Math.cos(a)).toFixed(3) + '" y2="' + (1 + .27 * Math.sin(a)).toFixed(3) + '" stroke="#000080" stroke-width=".012"/>' }
      return s;
    }],
    th: [9, 6, function () { return '<rect width="9" height="6" fill="#A51931"/><rect y="1" width="9" height="4" fill="#F4F5F8"/><rect y="2" width="9" height="2" fill="#2D2A4A"/>' }],
    ma: [3, 2, function () {
      var p = [], i, a; for (i = 0; i < 5; i++) { a = -Math.PI / 2 + i * 4 * Math.PI / 5; p.push((1.5 + .34 * Math.cos(a)).toFixed(3) + ',' + (1.04 + .34 * Math.sin(a)).toFixed(3)) }
      return '<rect width="3" height="2" fill="#C1272D"/><polygon points="' + p.join(' ') + '" fill="none" stroke="#006233" stroke-width=".06" stroke-linejoin="round"/>';
    }],
    tr: [3, 2, function () { return '<rect width="3" height="2" fill="#E30A17"/><circle cx="1.05" cy="1" r=".5" fill="#fff"/><circle cx="1.175" cy="1" r=".4" fill="#E30A17"/>' + stjerne(1.62, 1, .25, -90, '#fff') }],
    mx: [7, 4, function () { return striber(7, 4, ['#006847', '#fff', '#CE1126'], 1) + '<path d="M2.95 2.35q.55 .45 1.1 0" fill="none" stroke="#3A7D3A" stroke-width=".12" stroke-linecap="round"/><ellipse cx="3.5" cy="1.85" rx=".32" ry=".42" fill="#8B5A2B"/><circle cx="3.62" cy="1.45" r=".14" fill="#6B3E1A"/><path d="M3.2 2.2q.3 .12 .6 0" stroke="#C9A227" stroke-width=".07" fill="none"/>' }],
    ph: [2, 1, function () { var s = '<rect width="2" height=".5" fill="#0038A8"/><rect y=".5" width="2" height=".5" fill="#CE1126"/><polygon points="0,0 .866,.5 0,1" fill="#fff"/><circle cx=".29" cy=".5" r=".09" fill="#FCD116"/>'; for (var i = 0; i < 8; i++) { var a = i * Math.PI / 4; s += '<line x1="' + (.29 + .1 * Math.cos(a)).toFixed(3) + '" y1="' + (.5 + .1 * Math.sin(a)).toFixed(3) + '" x2="' + (.29 + .17 * Math.cos(a)).toFixed(3) + '" y2="' + (.5 + .17 * Math.sin(a)).toFixed(3) + '" stroke="#FCD116" stroke-width=".025"/>' } return s + stjerne(.07, .1, .045, 0, '#FCD116') + stjerne(.07, .9, .045, 0, '#FCD116') + stjerne(.75, .5, .045, 0, '#FCD116') }]
  };
  // Sprogvælgerens flag (5-12-2026)
  F.gb = [60, 30, function () { return '<rect width="60" height="30" fill="#012169"/><path d="M0 0L60 30M60 0L0 30" stroke="#fff" stroke-width="6"/><path d="M0 0L60 30M60 0L0 30" stroke="#C8102E" stroke-width="2"/><path d="M30 0V30M0 15H60" stroke="#fff" stroke-width="10"/><path d="M30 0V30M0 15H60" stroke="#C8102E" stroke-width="6"/>' }];
  F.ua = [3, 2, function () { return striber(3, 2, ['#0057B7', '#FFD700']) }];
  F.ru = [3, 2, function () { return striber(3, 2, ['#fff', '#0039A6', '#D52B1E']) }];
  F.nl = [3, 2, function () { return striber(3, 2, ['#AE1C28', '#fff', '#21468B']) }];
  F.ro = [3, 2, function () { return striber(3, 2, ['#002B7F', '#FCD116', '#CE1126'], 1) }];
  F.lt = [5, 3, function () { return striber(5, 3, ['#FDB913', '#006A44', '#C1272D']) }];
  F.so = [3, 2, function () { return '<rect width="3" height="2" fill="#4189DD"/>' + stjerne(1.5, 1.04, .42, 0, '#fff') }];
  F.ir = [7, 4, function () { return striber(7, 4, ['#239F40', '#fff', '#DA0000']) + '<path d="M3.5 1.55c-.35 .1-.4 .55-.18 .78M3.5 1.55c.35 .1 .4 .55 .18 .78M3.5 1.5v.95" fill="none" stroke="#DA0000" stroke-width=".09" stroke-linecap="round"/>' }];
  F.pk = [3, 2, function () { return '<rect width="3" height="2" fill="#01411C"/><rect width=".75" height="2" fill="#fff"/><circle cx="1.95" cy="1" r=".55" fill="#fff"/><circle cx="2.08" cy=".9" r=".48" fill="#01411C"/>' + stjerne(2.22, .74, .17, 20, '#fff') }];
  F.sa = [3, 2, function () { return '<rect width="3" height="2" fill="#006C35"/><path d="M.75 .75q.15-.2 .3 0t.3 0 .3 0 .3 0 .3 0 .3 0 .3 0M.85 .95q.2-.12 .4 0t.4 0 .4 0 .4 0" fill="none" stroke="#fff" stroke-width=".07" stroke-linecap="round"/><path d="M.8 1.35H2.2" stroke="#fff" stroke-width=".07"/><path d="M2.2 1.35l.12-.06v.12z M.8 1.27v.16" fill="#fff" stroke="#fff" stroke-width=".05"/>' }];
  // »🇬🇧 English« → tegnet flag + tekst (knapper) · flagFjern: kun tekst (rullelister kan ikke vise billeder)
  var RI = /([\uD83C][\uDDE6-\uDDFF]){2}/g;
  var kode = function (e) { var a = e.codePointAt(0) - 0x1F1E6, b = e.codePointAt(2) - 0x1F1E6; return (String.fromCharCode(97 + a) + String.fromCharCode(97 + b)) };
  window.flagTekst = function (t) { return String(t).replace(RI, function (e) { var k = kode(e); return F[k] ? flagSVG(k, 18) : '' }).replace(/^\s+/, '') };
  window.flagFjern = function (t) { return String(t).replace(RI, '').replace(/^\s+/, '') };
  // Selve flaget med stof-look (bølger + glans + runde hjørner)
  function svg(kode, stor) {
    var f = F[kode]; if (!f) return '';
    var w = f[0], h = f[1], i = 'fl' + (++n) + kode, rx = (h * 0.09).toFixed(3);
    var bolge = '<linearGradient id="' + i + 'w" x1="0" y1="0" x2="1" y2=".15">' +
      [[0, '#000', .16], [.16, '#fff', .2], [.34, '#000', .1], [.52, '#fff', .18], [.72, '#000', .12], [.88, '#fff', .14], [1, '#000', .14]].map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '" stop-opacity="' + s[2] + '"/>' }).join('') + '</linearGradient>';
    var glans = '<linearGradient id="' + i + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '"' + (stor ? ' preserveAspectRatio="xMidYMid slice"' : '') + '><defs>' + bolge + glans + '<clipPath id="' + i + 'c"><rect width="' + w + '" height="' + h + '" rx="' + (stor ? 0 : rx) + '"/></clipPath></defs><g clip-path="url(#' + i + 'c)">' + f[2]() +
      '<rect width="' + w + '" height="' + h + '" fill="url(#' + i + 'w)"/><rect width="' + w + '" height="' + h + '" fill="url(#' + i + 'g)"/></g></svg>';
  }
  window.flagSVG = function (kode, hoejde) {
    var l = Array.isArray(kode) ? kode : [kode];
    return l.map(function (k) { return '<span class="flag" style="height:' + (hoejde || 20) + 'px">' + svg(k) + '</span>' }).join('');
  };
  // Stort flag som baggrund (to flag side om side ved fx Norden)
  window.flagURI = function (kode) {
    var l = Array.isArray(kode) ? kode : [kode], s;
    if (l.length === 1) s = svg(l[0], 1).replace('<svg ', '<svg width="600" height="450" ');
    else s = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450"><defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf2"/><stop offset="1" stop-color="#b9c2cc"/></linearGradient></defs><rect width="600" height="450" fill="url(#bg)"/>' + l.map(function (k, j) { var f = F[k], bw = 255, bh = Math.round(bw * f[1] / f[0]); return '<g transform="translate(0 6)" opacity=".22"><rect x="' + (25 + j * 295) + '" y="' + Math.round((450 - bh) / 2) + '" width="' + bw + '" height="' + bh + '" rx="12" fill="#000"/></g>' + svg(k).replace('<svg ', '<svg x="' + (25 + j * 295) + '" y="' + Math.round((450 - bh) / 2) + '" width="' + bw + '" height="' + bh + '" ') }).join('') + '</svg>';
    return 'data:image/svg+xml,' + encodeURIComponent(s);
  };
  var st = document.createElement('style');
  st.textContent = '.flag{display:inline-block;vertical-align:-0.2em;line-height:0;filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))}.flag+.flag{margin-left:3px}.flag svg{height:100%;width:auto;display:block}' +
    '.opgi .flag{height:26px!important}.opgi:has(.flag){width:auto;height:38px;min-width:46px;padding:0 6px;border-radius:12px}.opgtt .flag{height:30px!important;margin-right:6px}' +
    '.chip[onclick*="#dansk"]::before{content:"";display:inline-block;width:20px;height:15px;margin-right:6px;vertical-align:-2px;border-radius:2px;box-shadow:0 1px 2px rgba(0,0,0,.3);background:url("' + 'data:image/svg+xml,' + encodeURIComponent(svg('dk').replace('<svg ', '<svg width="37" height="28" ')) + '") center/cover}';
  document.head.appendChild(st);

  // ---------- Lande: flag + »kendt for« ----------
  var LAND = { dansk: 'dk', italien: 'it', indien: 'in', thailand: 'th', japan: 'jp', korea: 'kr', vietnam: 'vn', graekenland: 'gr', marokko: 'ma', frankrig: 'fr', spanien: 'es', usa: 'us', tyskland: 'de', norden: ['se', 'no'], polen: 'pl', england: 'eng', ungarn: 'hu', tyrkiet: 'tr', portugal: 'pt', kina: 'cn', mex: 'mx', indonesien: ['id', 'ph'] };
  // Retter, landet er kendt for – i den rækkefølge, de foretrækkes. [ord, kræver at retten hører til landets gruppe?]
  // Sikre ord skal stå som et ord for sig (ikke fx »laksecroissant«). Løse ord skal stå FØRST i navnet og retten skal høre til landets gruppe.
  var K = function (s, svag) { return s.split('|').map(function (x) { return [new RegExp('(?:^|[\\s(-])(?:' + x + ')', 'i'), false] }).concat((svag || '').split('|').filter(Boolean).map(function (x) { return [new RegExp('^(?:' + x + ')', 'i'), true] })) };
  window.LAND_KENDT = {
    dansk: K('flæskesteg|frikadelle|smørrebrød|stegt flæsk|æbleskive'),
    tyskland: K('wienerschnitzel|bratwurst|schnitzel|brezel|sauerkraut|surkål|schwarzwälder', 'kartoffelsalat|kringle'),
    italien: K('pizza|lasagne|risotto|tiramisu', 'pasta|spaghetti'),
    frankrig: K('coq au vin|bourguignon|ratatouille|quiche|crêpe|croissant'),
    spanien: K('paella|tapas|tortilla española|spansk kartoffeltortilla|kartoffeltortilla|churros|gazpacho', 'tortilla'),
    graekenland: K('moussaka|gyros|souvlaki|tzatziki|græsk salat'),
    indien: K('butter chicken|tikka masala|\\bdal\\b|dhal|naan', 'curry|karry'),
    thailand: K('pad thai|grøn karry|tom yum'),
    japan: K('sushi|ramen|teriyaki|tempura'),
    korea: K('bibimbap|bulgogi|kimchi|japchae'),
    vietnam: K('\\bpho\\b|banh mi', 'forårsrul'),
    marokko: K('tagine', 'couscous'),
    usa: K('burger|pancakes|spareribs|mac and cheese|brownie'),
    polen: K('pierogi|bigos'),
    england: K('fish and chips|shepherd|scones'),
    ungarn: K('gullasch|goulash'),
    tyrkiet: K('kebab|köfte|baklava|kyllingekebab|lahmacun'),
    portugal: K('pastéis de nata|pastel de nata|bacalhau'),
    norden: K('köttbullar|kanelsnegl|kanelbulle', 'laks'),
    kina: K('forårsrul|kung pao|peking'),
    mex: K('taco|burrito|guacamole'),
    indonesien: K('nasi goreng|rendang|adobo|lumpia', 'satay')
  };
  // Sørens egne flisebilleder (lavet af Søren med ChatGPT, 5-12-2026) – de vinder altid. Flere kommer.
  window.LAND_EGNE = { dansk: 'land-danmark', tyskland: 'land-tyskland', italien: 'land-italien', frankrig: 'land-frankrig', graekenland: 'land-graekenland', spanien: 'land-spanien', usa: 'land-usa', polen: 'land-polen', england: 'land-england', ungarn: 'land-ungarn', tyrkiet: 'land-tyrkiet', portugal: 'land-portugal' };
  var aegte = function (o) { return typeof harEgteFoto === 'function' ? harEgteFoto(o) : !!(o && typeof o.foto === 'string' && /^fotos\//.test(o.foto) && !o.gruppefoto) };
  window.LAND_UDEN_FOTO = [];
  function landBilleder() {
    if (typeof OPGRUPPER !== 'object' || typeof OPG_FOTO !== 'object') return;
    var nk = (D.opskrifter || []).length + ':' + ((D.opskrifter || [])[(D.opskrifter || []).length - 1] || {}).id;
    if (landBilleder._k === nk && landBilleder._r) { Object.keys(landBilleder._r).forEach(function (k) { OPG_FOTO[k] = landBilleder._r[k] }); return }
    var brugt = {}, mangler = [], res = {};
    Object.keys(OPG_FOTO).forEach(function (k) { if (!LAND[k] && OPG_FOTO[k]) brugt[OPG_FOTO[k]] = 1 });
    var medFoto = (D.opskrifter || []).filter(aegte);
    OPGRUPPER.forEach(function (g) {
      var k = g[0]; if (!LAND[k]) return;
      if (window.LAND_EGNE[k]) { OPG_FOTO[k] = res[k] = 'fotos/lande/' + window.LAND_EGNE[k] + '.webp'; return }
      var valgt = null, regler = window.LAND_KENDT[k] || [];
      for (var i = 0; i < regler.length && !valgt; i++) {
        var r = regler[i];
        valgt = medFoto.find(function (o) { return r[0].test(o.navn) && !brugt[o.foto] && (!r[1] || g[3](o)) });
      }
      if (valgt) { OPG_FOTO[k] = res[k] = valgt.foto; brugt[valgt.foto] = 1 }
      else { OPG_FOTO[k] = res[k] = flagURI(LAND[k]); mangler.push(g[2]) }
    });
    window.LAND_UDEN_FOTO = mangler; landBilleder._k = nk; landBilleder._r = res;
  }
  function start() {
    if (typeof OPGRUPPER === 'object') OPGRUPPER.forEach(function (g) { if (LAND[g[0]]) g[1] = flagSVG(LAND[g[0]], 18) });
    if (typeof opgBeregn === 'function') { var foer = opgBeregn; opgBeregn = function () { foer.apply(this, arguments); try { landBilleder() } catch (e) {} } }
    try { if (typeof side === 'string' && side === 'opskrifter' && typeof vis === 'function') vis() } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
