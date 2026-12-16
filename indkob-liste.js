// Version 279: Pæn indkøbsliste – delt op efter, hvor varerne står i butikken, med firkant ved hver vare,
// en kort forklaring på svære varer, »Kopiér«, »Send« og PDF i A4 (til print) eller mobilformat.
// PDF'en laves i selve appen (ingen internet, ingen biblioteker). Den bruger kun Helvetica, som alle PDF-læsere har.
(function () {
  var GRUPPER = ['Køl', 'Frugt og grønt', 'Kød og fisk', 'Frost', 'I stedet for sukker', 'Bagehylden', 'Kolonial', 'Andet'];
  // Første regel der passer, vinder – derfor står de særlige (sødemiddel, frost) først.
  var REGLER = [
    ['I stedet for sukker', /sødemiddel|erythritol|sukrin|easis|stevia|uden tilsat sukker|sukkerfri/],
    ['Frost', /^frosne?\b|\bfrosne?\b|frossen|\bis\b|isterninger/],
    ['Frugt og grønt', /appelsin|citron|hindbær|jordbær|blåbær|brombær|æble|banan|pære|løg|kartof|gulerod|tomat|agurk|salat|peberfrugt|spinat|broccoli|blomkål|kål\b|champignon|svamp|porre|hvidløg|ingefær|persille|dild|frugt|grønt|avocado|squash|aubergine|lime\b|vindrue|melon|rødbede|selleri|ærter|majs\b|basilikum|timian|purløg|klementin|mandarin|blomster|tyttebær|kiwi|mango|ananas|kirsebær|tranebær/],
    ['Kød og fisk', /kød|kylling|okse|svin|hakket|laks|torsk|fisk|rejer|medister|bøf|filet|flæsk|bacon|pølse|skinke|oksebryst|and\b|kalkun/],
    ['Køl', /mælk|fløde|smør|(^|\s)æg(\s|$)|æggeblomm|æggehvid|\bost\b|ost\b|yoghurt|skyr|creme fraiche|cremefraiche|kvark|rygeost|leverpostej|pålæg|kagecreme|budding/],
    ['Bagehylden', /mel\b|mel |sukker|bagepulver|natron|kakao|vanilj|havregryn|havre|maizena|majsstivelse|husblas|marcipan|chokolade|nødder|mandler|rosin|gær|farve|bagepapir|kageplast|kagefolie|olie|salt|peber|krydd|honning|sirup|flormelis|kokos|syltetøj|marmelade|pynt/],
    ['Kolonial', /ris\b|pasta|nudler|bønner|linser|dåse|konserv|ketchup|sennep|eddike|bouillon|fond|sovs|sauce|kaffe|\bte\b|juice|müsli|knækbrød|brød/]
  ];
  // Korte forklaringer, så man kan se, hvad en vare er, og hvor den står.
  var FORKLAR = [
    [/flødeost/, 'hvid smøreost uden smag, f.eks. Philadelphia'],
    [/kærnemælk/, 'syrnet mælk til bagning, står ved mælken'],
    [/maizena|majsstivelse/, 'majsstivelse, hvidt pulver der gør cremer tykke'],
    [/husblas/, 'tynde, gennemsigtige blade, der gør mousse fast'],
    [/mandelmel/, 'fint malede mandler uden skind, lyst pulver'],
    [/kartoffelmel/, 'fint, hvidt mel af kartofler'],
    [/flormelis/, 'meget fint, hvidt sukker til glasur og pynt'],
    [/sødemiddel|erythritol|sukrin|easis/, 'bruges i stedet for sukker, f.eks. Sukrin eller Easis'],
    [/sukkerfri chokolade/, 'chokolade uden tilsat sukker'],
    [/kageplast|kagefolie/, 'plastikstrimmel inde i formen, så kagen får glatte sider'],
    [/pastafarve/, 'tyk farve i lille bøtte eller tube'],
    [/konditorfarve|frugtfarve/, 'flydende madfarve på flaske'],
    [/kakao/, 'ren, usødet kakao til bagning'],
    [/natron/, 'hævemiddel, står ved bagepulveret'],
    [/vaniljepulver/, 'malet vanilje i lille glas, står ved bagevarerne'],
    [/vaniljestang/, 'lang sort bælg med vaniljekorn, står ved krydderierne'],
    [/frysetørrede/, 'tørre, sprøde frugtstykker til pynt'],
    [/økologisk/, 'økologisk, fordi skallen skal bruges'],
    [/pasteuriserede? (æggeblomm|æggehvid)|(æggeblomm|æggehvid).*karton/, 'færdige æg i karton, står ved æggene']
  ];
  function lille(s) { return String(s || '').toLowerCase(); }
  function gruppeFor(navn) {
    var n = lille(navn);
    for (var i = 0; i < REGLER.length; i++) if (REGLER[i][1].test(n)) return REGLER[i][0];
    return 'Andet';
  }
  function forklaringFor(navn) {
    var n = lille(navn);
    for (var i = 0; i < FORKLAR.length; i++) if (FORKLAR[i][0].test(n)) return FORKLAR[i][1];
    return '';
  }
  function linje(x) {
    return (x.maengde != null ? String(x.maengde).replace('.', ',') + ' ' : '') + (x.enhed ? x.enhed + ' ' : '') + x.navn;
  }
  function lavGrupper() {
    var ikke = (typeof D !== 'undefined' && D && D.indkob ? D.indkob : []).filter(function (x) { return !x.kobt; });
    var g = {};
    ikke.forEach(function (x) {
      var k = gruppeFor(x.navn);
      (g[k] = g[k] || []).push({ tekst: linje(x), forklaring: forklaringFor(x.navn) });
    });
    return GRUPPER.filter(function (k) { return g[k]; }).map(function (k) { return { navn: k, varer: g[k] }; });
  }
  function tekstListe(g) {
    var t = 'INDKØBSLISTE\n';
    g.forEach(function (gr) {
      t += '\n' + gr.navn.toUpperCase() + '\n';
      gr.varer.forEach(function (v) { t += '☐ ' + v.tekst + (v.forklaring ? ' (' + v.forklaring + ')' : '') + '\n'; });
    });
    return t.trim();
  }

  // ---------- Lille PDF-skriver ----------
  function pdfTekst(s) {
    s = String(s).replace(/[\u{1F000}-\u{1FFFF}☀-➿️☐-☒]/gu, '');
    var map = { '–': 0x96, '—': 0x97, '’': 0x92, '‘': 0x91, '“': 0x93, '”': 0x94, '…': 0x85, '€': 0x80, '•': 0x95 };
    var ut = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i), b = c < 256 ? c : (map[s[i]] || 63);
      if (b === 40 || b === 41 || b === 92) ut += '\\' + String.fromCharCode(b);
      else ut += String.fromCharCode(b);
    }
    return ut;
  }
  function bryd(tekst, str, maxB) { // grov ordbrydning (Helvetica er i snit ca. 0,5 × skriftstørrelse bred)
    var maxTegn = Math.max(8, Math.floor(maxB / (str * 0.5))), ord = String(tekst).split(' '), ud = [], l = '';
    ord.forEach(function (o) {
      if ((l + ' ' + o).trim().length > maxTegn) { if (l) ud.push(l); l = o; } else l = (l + ' ' + o).trim();
    });
    if (l) ud.push(l);
    return ud;
  }
  function lavPdf(g, titel, mobil) {
    var W = mobil ? 312 : 595.28, M = mobil ? 24 : 51;
    var tstr = mobil ? 15 : 13, fstr = mobil ? 10.5 : 9, gstr = mobil ? 15 : 13.5, boks = mobil ? 16 : 13;
    var bredde = W - 2 * M - boks - 10;
    var HOJDE_A4 = 841.89;
    // Vi tegner ned fra en toppunkt og regner højden ud bagefter
    var laves = []; // {type,...} med lokal y fra top
    var top = 0;
    laves.push({ t: 'titel', y: top + 24, s: titel });
    top += 40;
    g.forEach(function (gr) {
      top += mobil ? 10 : 8;
      laves.push({ t: 'gr', y: top + gstr, s: gr.navn });
      top += gstr + 10;
      gr.varer.forEach(function (v) {
        var l1 = bryd(v.tekst, tstr, bredde), l2 = v.forklaring ? bryd(v.forklaring, fstr, bredde) : [];
        var h = l1.length * (tstr + 3) + l2.length * (fstr + 2) + (mobil ? 9 : 7);
        laves.push({ t: 'vare', y: top, h: h, l1: l1, l2: l2 });
        top += h;
      });
    });
    var total = top + M;
    // 2) fordel på sider
    var s = [], pr = [], off = 0, SH = mobil ? total + M : HOJDE_A4;
    var maxY = SH - 2 * M;
    laves.forEach(function (e) {
      var bund = e.t === 'vare' ? e.y + e.h : e.y + 6;
      if (!mobil && bund - off > maxY) { off = e.t === 'gr' ? e.y - gstr - 8 : e.y; pr.push(s); s = []; }
      s.push({ e: e, off: off });
    });
    pr.push(s);
    // 3) skriv indhold
    function side(poster) {
      var c = '';
      poster.forEach(function (p) {
        var e = p.e, top0 = M + (e.y - p.off);
        if (e.t === 'titel') c += 'BT /F2 ' + (mobil ? 20 : 22) + ' Tf ' + M + ' ' + (SH - top0).toFixed(1) + ' Td (' + pdfTekst(e.s) + ') Tj ET\n';
        else if (e.t === 'gr') {
          c += '0.92 g 0 ' + (SH - top0 - 4).toFixed(1) + ' ' + W + ' ' + (gstr + 7) + ' re f 0 g\n';
          c += 'BT /F2 ' + gstr + ' Tf ' + M + ' ' + (SH - top0).toFixed(1) + ' Td (' + pdfTekst(e.s) + ') Tj ET\n';
        } else {
          var yy = SH - top0 - tstr * 0.9;
          c += '1 w ' + M + ' ' + (yy - 3).toFixed(1) + ' ' + boks + ' ' + boks + ' re S\n';
          var x = M + boks + 10, yl = yy;
          e.l1.forEach(function (t) { c += 'BT /F1 ' + tstr + ' Tf ' + x + ' ' + yl.toFixed(1) + ' Td (' + pdfTekst(t) + ') Tj ET\n'; yl -= tstr + 3; });
          c += '0.4 g\n';
          e.l2.forEach(function (t) { c += 'BT /F1 ' + fstr + ' Tf ' + x + ' ' + (yl + 1).toFixed(1) + ' Td (' + pdfTekst(t) + ') Tj ET\n'; yl -= fstr + 2; });
          c += '0 g\n';
        }
      });
      return c;
    }
    var obj = [], offs = [];
    function add(s) { obj.push(s); return obj.length; }
    add('<< /Type /Catalog /Pages 2 0 R >>');
    add(''); // pages – udfyldes senere
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    var kids = [];
    pr.forEach(function (poster) {
      var ind = side(poster);
      var cid = obj.length + 2;
      var pid = add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W.toFixed(2) + ' ' + SH.toFixed(2) + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + cid + ' 0 R >>');
      add('<< /Length ' + ind.length + ' >>\nstream\n' + ind + 'endstream');
      kids.push(pid + ' 0 R');
    });
    obj[1] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
    var ud = '%PDF-1.4\n';
    obj.forEach(function (o, i) { offs.push(ud.length); ud += (i + 1) + ' 0 obj\n' + o + '\nendobj\n'; });
    var xr = ud.length;
    ud += 'xref\n0 ' + (obj.length + 1) + '\n0000000000 65535 f \n';
    offs.forEach(function (o) { ud += String(o).padStart(10, '0') + ' 00000 n \n'; });
    ud += 'trailer\n<< /Size ' + (obj.length + 1) + ' /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF';
    var bytes = new Uint8Array(ud.length);
    for (var i = 0; i < ud.length; i++) bytes[i] = ud.charCodeAt(i) & 255;
    return bytes;
  }

  async function gemPdf(mobil) {
    var g = lavGrupper();
    if (!g.length) { toast('Listen er tom'); return; }
    var navn = mobil ? 'Indkøbsliste (mobil).pdf' : 'Indkøbsliste A4.pdf';
    var bytes = lavPdf(g, 'Indkøbsliste', mobil);
    var blob = new Blob([bytes], { type: 'application/pdf' });
    try {
      var f = new File([blob], navn, { type: 'application/pdf' });
      if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Indkøbsliste' }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = navn; a.target = '_blank'; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
    toast('PDF er lavet – åbn den, og send eller print den');
  }
  async function kopierTekst() {
    var t = tekstListe(lavGrupper());
    try { await navigator.clipboard.writeText(t); toast('Listen er kopieret – sæt den ind i en besked'); }
    catch (e) { prompt('Kopiér listen:', t); }
  }
  function sendTekst() { delTekst('Indkøbsliste', tekstListe(lavGrupper())); }

  window.paenListe = function () {
    var g = lavGrupper();
    if (!g.length) { toast('Listen er tom'); return; }
    var h = '<h2>📄 Pæn indkøbsliste</h2><p class="muted" style="margin-top:-6px">Delt op efter, hvor varerne står i butikken. Kun varer, du ikke har købt endnu.</p>';
    g.forEach(function (gr) {
      h += '<h3>' + esc(gr.navn) + '</h3><ul class="ingl">' + gr.varer.map(function (v) {
        return '<li style="display:flex;gap:10px;align-items:flex-start"><span style="font-size:22px;line-height:1">☐</span><span>' + esc(v.tekst) + (v.forklaring ? '<br><span class="muted" style="font-size:15px">' + esc(v.forklaring) + '</span>' : '') + '</span></li>';
      }).join('') + '</ul>';
    });
    h += '<div class="row" style="margin-top:14px"><button class="b" style="flex:1" onclick="paenKopi()">📋 Kopiér</button><button class="b" style="flex:1" onclick="paenSend()">📤 Send</button></div>' +
      '<div class="row" style="margin-top:8px"><button class="b" style="flex:1" onclick="paenPdf(false)">📄 PDF A4</button><button class="b" style="flex:1" onclick="paenPdf(true)">📱 PDF mobil</button></div>' +
      '<div class="row" style="margin-top:8px"><button class="l" style="flex:1" onclick="dlg.close()">Luk</button></div>';
    dlgin.innerHTML = h; dlg.showModal();
  };
  window.paenKopi = kopierTekst; window.paenSend = sendTekst; window.paenPdf = gemPdf;
  window._paenTest = { lavGrupper: lavGrupper, tekstListe: tekstListe, lavPdf: lavPdf, gruppeFor: gruppeFor };
})();
