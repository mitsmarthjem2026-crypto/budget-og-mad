// Budget og Mad · 🎂 Kagetegninger (version 276, 15. dec. 2026)
// Tegninger til de fire julelagkager: én tegning af den færdige kage og én tegning til hvert trin i »Sådan gør du«.
// Alt er tegnet her i appen (ingen lånte fotos). Tager man selv et billede af kagen, vinder det over tegningen.
var KAGE_TEGN = (function () {
  var F = { rv: '#9f1239', rvm: '#7f1d1d', frost: '#fffaf0', hvid: '#ffffff', lys: '#f3cf8a', lysk: '#e0b266', mork: '#5b3a29', morkk: '#46291c',
    mousse: '#f7a8c4', hind: '#c81e4a', hindm: '#9d174d', nougat: '#c08a55', marc: '#f1dcae', choko: '#3b2416', app: '#fb923c', appm: '#ea7a1c',
    tyt: '#b91c1c', staal: '#cbd5e1', staalm: '#94a3b8', trae: '#b7814a', skaal: '#e2e8f0', skaalk: '#cbd5e1', gul: '#fde68a', vand: '#bae6fd', gron: '#65a30d', nod: '#a16207' };
  function svg(bg, ind) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 150" role="img"><rect width="240" height="150" rx="16" fill="' + bg + '"/>' + ind + '</svg>' }
  function bord(c) { return '<rect x="0" y="118" width="240" height="32" fill="' + (c || '#e7d3b5') + '"/><rect x="0" y="118" width="240" height="3" fill="#00000012"/>' }
  // skål set lidt fra oven: (midte x, kant y, bredde, indholdets farve)
  function skaal(x, y, w, ind, dyb) {
    var r = w / 2, d = dyb || r * 0.78;
    return '<path d="M' + (x - r) + ' ' + y + 'a' + r + ' ' + d + ' 0 0 0 ' + w + ' 0z" fill="' + F.skaal + '"/><path d="M' + (x - r) + ' ' + y + 'a' + r + ' ' + d + ' 0 0 0 ' + (w * 0.3) + ' ' + (d * 0.92) + 'q-' + (w * 0.2) + ' -' + (d * 0.5) + ' -' + (w * 0.3) + ' -' + (d * 0.92) + 'z" fill="#ffffff66"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="9" fill="' + F.skaalk + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (r - 5) + '" ry="6.5" fill="' + ind + '"/>';
  }
  function fad(x, y, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + w / 2 + '" ry="7" fill="#ffffff"/><ellipse cx="' + x + '" cy="' + (y + 1) + '" rx="' + (w / 2 - 6) + '" ry="4" fill="#e5e7eb"/>' }
  // lagkage set fra siden. lag = [[farve, højde], …] nedefra og op. Giver {s: tegning, top: y for toppen}
  function kage(x, bund, w, lag) {
    var y = bund, s = '';
    lag.forEach(function (l, i) { y -= l[1]; s += '<rect x="' + (x - w / 2 - (l[2] || 0)) + '" y="' + y + '" width="' + (w + 2 * (l[2] || 0)) + '" height="' + (l[1] + 0.6) + '" rx="' + Math.min(4, l[1] / 2) + '" fill="' + l[0] + '"/>' });
    return { s: s + '<rect x="' + (x - w / 2) + '" y="' + y + '" width="7" height="' + (bund - y) + '" rx="3" fill="#ffffff2e"/>', top: y };
  }
  function prik(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"/>' }
  function hindbaer(x, y, r) { r = r || 5; return prik(x, y, r, F.hind) + prik(x - r * 0.35, y - r * 0.3, r * 0.32, '#e8527a') + prik(x + r * 0.3, y + r * 0.1, r * 0.28, F.hindm) }
  function raekke(n, x0, x1, f) { var s = ''; for (var i = 0; i < n; i++) s += f(x0 + (x1 - x0) * (n === 1 ? 0.5 : i / (n - 1)), i); return s }
  function piskeris(x, y, vink) { return '<g transform="rotate(' + (vink || 20) + ' ' + x + ' ' + y + ')"><rect x="' + (x - 3) + '" y="' + (y - 62) + '" width="6" height="30" rx="3" fill="' + F.trae + '"/><g fill="none" stroke="' + F.staalm + '" stroke-width="2"><ellipse cx="' + x + '" cy="' + (y - 16) + '" rx="10" ry="18"/><ellipse cx="' + x + '" cy="' + (y - 16) + '" rx="4.5" ry="18"/></g></g>' }
  function dejskraber(x, y, vink) { return '<g transform="rotate(' + (vink || -25) + ' ' + x + ' ' + y + ')"><rect x="' + (x - 2.5) + '" y="' + (y - 64) + '" width="5" height="44" rx="2.5" fill="' + F.trae + '"/><rect x="' + (x - 9) + '" y="' + (y - 24) + '" width="18" height="26" rx="6" fill="#f87171"/></g>' }
  function paletkniv(x, y, vink) { return '<g transform="rotate(' + (vink || 0) + ' ' + x + ' ' + y + ')"><rect x="' + x + '" y="' + (y - 3) + '" width="52" height="6" rx="3" fill="' + F.staal + '"/><rect x="' + (x + 50) + '" y="' + (y - 4) + '" width="26" height="8" rx="4" fill="' + F.choko + '"/></g>' }
  function kniv(x, y, vink) { return '<g transform="rotate(' + (vink || 0) + ' ' + x + ' ' + y + ')"><path d="M' + x + ' ' + y + 'h60l-8 9h-52z" fill="' + F.staal + '"/><rect x="' + (x + 60) + '" y="' + (y - 1) + '" width="28" height="9" rx="4" fill="' + F.choko + '"/></g>' }
  function pil(x1, y1, x2, y2, c) { var a = Math.atan2(y2 - y1, x2 - x1), p = function (d, o) { return (x2 - Math.cos(a + o) * d).toFixed(1) + ' ' + (y2 - Math.sin(a + o) * d).toFixed(1) }; return '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + p(9, 0.5) + 'L' + x2 + ' ' + y2 + 'L' + p(9, -0.5) + '" fill="none" stroke="' + (c || '#475569') + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' }
  function ur(x, y, r, del) { var a = -Math.PI / 2 + 2 * Math.PI * del; return prik(x, y, r, '#ffffff') + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="#475569" stroke-width="3"/><path d="M' + x + ' ' + y + 'V' + (y - r * 0.7) + 'M' + x + ' ' + y + 'L' + (x + Math.cos(a) * r * 0.55).toFixed(1) + ' ' + (y + Math.sin(a) * r * 0.55).toFixed(1) + '" stroke="#475569" stroke-width="3" stroke-linecap="round"/>' }
  function drys(x0, x1, y0, y1, c, n) { var s = ''; for (var i = 0; i < (n || 14); i++) s += prik(x0 + (x1 - x0) * ((i * 37) % 100) / 100, y0 + (y1 - y0) * ((i * 61) % 100) / 100, 1.6, c); return s }
  function klat(x, y, w, c) { var h = w * 0.2; return '<path d="M' + (x - w / 2) + ' ' + y + 'q' + w * 0.02 + ' -' + h + ' ' + w * 0.2 + ' -' + h * 0.9 + 'q' + w * 0.08 + ' -' + h * 0.6 + ' ' + w * 0.2 + ' -' + h * 0.1 + 'q' + w * 0.08 + ' -' + h * 0.7 + ' ' + w * 0.2 + ' 0q' + w * 0.09 + ' -' + h * 0.6 + ' ' + w * 0.2 + ' ' + h * 0.1 + 'q' + w * 0.15 + ' -' + h * 0.1 + ' ' + w * 0.2 + ' ' + h * 0.9 + 'z" fill="' + c + '"/>' }
  function form(x, y, w, ind) { return '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="26" rx="4" fill="' + F.staalm + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + w / 2 + '" ry="8" fill="' + F.staal + '"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (w / 2 - 4) + '" ry="5.5" fill="' + ind + '"/>' }
  function sigte(x, y, c) { return '<path d="M' + (x - 26) + ' ' + y + 'a26 20 0 0 0 52 0z" fill="none" stroke="' + F.staalm + '" stroke-width="2.5"/><path d="M' + (x - 22) + ' ' + (y + 6) + 'h44M' + (x - 16) + ' ' + (y + 12) + 'h32M' + (x - 14) + ' ' + y + 'v16M' + x + ' ' + y + 'v20M' + (x + 14) + ' ' + y + 'v16" stroke="' + F.staalm + '" stroke-width="1"/><ellipse cx="' + x + '" cy="' + y + '" rx="26" ry="5" fill="' + c + '" stroke="' + F.staalm + '" stroke-width="2.5"/><rect x="' + (x + 26) + '" y="' + (y - 3) + '" width="40" height="6" rx="3" fill="' + F.trae + '"/>' }
  function gryde(x, y, w, ind) { return '<rect x="' + (x - w / 2 - 14) + '" y="' + (y + 6) + '" width="' + (w + 28) + '" height="7" rx="3.5" fill="#334155"/><rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="38" rx="6" fill="#64748b"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + w / 2 + '" ry="8" fill="#475569"/><ellipse cx="' + x + '" cy="' + y + '" rx="' + (w / 2 - 4) + '" ry="5.5" fill="' + ind + '"/>' }
  function damp(x, y) { return '<path d="M' + x + ' ' + y + 'q-6 -8 0 -16q6 -8 0 -16M' + (x + 14) + ' ' + y + 'q-6 -8 0 -16q6 -8 0 -16" fill="none" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>' }
  function rivejern(x, y) { return '<rect x="' + x + '" y="' + y + '" width="34" height="60" rx="5" fill="' + F.staal + '"/>' + raekke(4, y + 12, y + 48, function (yy, i) { return raekke(3, x + 8, x + 26, function (xx) { return '<ellipse cx="' + xx + '" cy="' + yy + '" rx="2.6" ry="1.6" fill="' + F.staalm + '"/>' }) }) + '<rect x="' + (x + 9) + '" y="' + (y - 16) + '" width="16" height="18" rx="6" fill="none" stroke="' + F.choko + '" stroke-width="5"/>' }
  function appelsin(x, y, r) { return prik(x, y, r, F.app) + prik(x - r * 0.35, y - r * 0.35, r * 0.22, '#fdba74') + '<path d="M' + x + ' ' + (y - r) + 'q5 -6 10 -3" stroke="' + F.gron + '" stroke-width="3" fill="none" stroke-linecap="round"/>' }
  function baad(x, y, v) { return '<g transform="rotate(' + (v || 0) + ' ' + x + ' ' + y + ')"><path d="M' + (x - 9) + ' ' + y + 'a9 7 0 0 0 18 0z" fill="' + F.app + '"/><path d="M' + (x - 6) + ' ' + (y + 1) + 'a6 4 0 0 0 12 0z" fill="#fdba74"/></g>' }

  // ---------- de enkelte kager (bruges både til den færdige kage og i trinene) ----------
  var LAG = {
    rv: function (n) { var l = [[F.rv, 20]]; if (n > 1) l.push([F.frost, 6], [F.rv, 20]); return l },
    hb: function (n) { var l = [[F.lys, 11]]; for (var i = 1; i < n; i++) l.push([F.hind, 3], [F.mousse, 8], [F.lys, 11]); return l },
    ap: function (n) { var l = [[F.lys, 11]]; for (var i = 1; i < n; i++) l.push([F.tyt, 3], [F.hvid, 8, 2], [F.lys, 11]); return l },
    ch: function (n) { var l = [[F.mork, 11]]; for (var i = 1; i < n; i++) l.push([F.nougat, 9, 2], [F.mork, 11]); return l }
  };
  function faerdig(type, x, bund, w) {
    var k, s = fad(x, bund, w + 34), t;
    if (type === 'rv') { // helt dækket af frosting, pyntet med røde bær og nødder
      k = kage(x, bund - 2, w, [[F.frost, 50]]); t = k.top;
      s += k.s + '<ellipse cx="' + x + '" cy="' + t + '" rx="' + w / 2 + '" ry="7" fill="#fff4dc"/>' + raekke(7, x - w / 2 + 12, x + w / 2 - 12, function (xx, i) { return prik(xx, t - 2 - (i % 2) * 3, 4.2, i % 3 === 1 ? F.rvm : F.tyt) }) + drys(x - w / 2 + 10, x + w / 2 - 10, t - 3, t + 3, F.nod, 12);
      s += '<path d="M' + (x + 4) + ' ' + (t + 6) + 'l' + (w / 2 - 6) + ' 3v' + (bund - t - 12) + 'l-' + (w / 2 - 6) + ' 3z" fill="' + F.rv + '"/><rect x="' + (x + 4) + '" y="' + ((t + bund) / 2 - 1) + '" width="' + (w / 2 - 6) + '" height="6" fill="' + F.frost + '"/>';
    } else if (type === 'hb') { // marmoreret marcipanbånd, lyserød top og krans af hindbær
      k = kage(x, bund - 2, w, [[F.marc, 44]]); t = k.top;
      s += k.s + '<path d="M' + (x - w / 2) + ' ' + (t + 30) + 'q' + w * 0.25 + ' -22 ' + w * 0.5 + ' -12t' + w * 0.5 + ' -14v12q-' + w * 0.25 + ' -6 -' + w * 0.5 + ' 6t-' + w * 0.5 + ' 18z" fill="#f58aa0" opacity=".85"/><path d="M' + (x - w / 2) + ' ' + (t + 16) + 'q' + w * 0.3 + ' -12 ' + w * 0.55 + ' -4t' + w * 0.45 + ' -8v7q-' + w * 0.2 + ' 2 -' + w * 0.45 + ' 6t-' + w * 0.55 + ' 8z" fill="#fbbf6b" opacity=".85"/>';
      s += '<ellipse cx="' + x + '" cy="' + t + '" rx="' + w / 2 + '" ry="8" fill="' + F.mousse + '"/>' + raekke(11, x - w / 2 + 7, x + w / 2 - 7, function (xx, i) { var d = Math.abs(i - 5) / 5; return hindbaer(xx, t + 4 - d * 4, 5) }) + raekke(8, x - w / 2 + 20, x + w / 2 - 20, function (xx, i) { var d = Math.abs(i - 3.5) / 3.5; return hindbaer(xx, t - 6 + d * 3, 3.6) });
    } else if (type === 'ap') { // flødeskum på toppen, klementinbåde og tyttebær, lagene kan ses i siden
      k = kage(x, bund - 2, w, LAG.ap(3)); t = k.top;
      s += k.s + klat(x, t + 2, w + 6, F.hvid) + raekke(5, x - w / 2 + 16, x + w / 2 - 16, function (xx, i) { return baad(xx, t - 22 - (i % 2) * 4, (i - 2) * 18) }) + raekke(4, x - w / 2 + 28, x + w / 2 - 28, function (xx, i) { return prik(xx, t - 14, 3.4, F.tyt) });
    } else { // chokolade: nougatcreme i lagene, flødeskum, revet marcipan og hakket chokolade øverst
      k = kage(x, bund - 2, w, LAG.ch(3)); t = k.top;
      s += k.s + klat(x, t + 2, w + 6, F.hvid) + drys(x - w / 2 + 12, x + w / 2 - 12, t - 22, t - 12, F.marc, 18) + raekke(7, x - w / 2 + 14, x + w / 2 - 14, function (xx, i) { return '<rect x="' + (xx - 3) + '" y="' + (t - 22 - (i % 3) * 3) + '" width="7" height="5" rx="1" fill="' + F.choko + '" transform="rotate(' + (i * 31) + ' ' + xx + ' ' + (t - 20) + ')"/>' });
    }
    return s;
  }
  var BG = { rv: '#fde7ea', hb: '#fdeef3', ap: '#fff1dc', ch: '#f3e6d8' };
  function forside(type) { return svg(BG[type], bord(type === 'ch' ? '#d9bfa0' : '#e7d3b5') + faerdig(type, 120, 122, 118)) }

  // ---------- trin ----------
  var T = {
    ovn: function () { return svg('#fff3e0', bord() + '<rect x="22" y="22" width="92" height="98" rx="8" fill="#475569"/><rect x="30" y="46" width="76" height="62" rx="5" fill="#1e293b"/><rect x="34" y="50" width="68" height="54" rx="3" fill="#f59e0b" opacity=".45"/><rect x="34" y="78" width="68" height="3" fill="#94a3b8"/>' + raekke(3, 42, 66, function (x) { return prik(x, 34, 4, '#e2e8f0') }) + prik(96, 34, 5, '#ef4444') + form(160, 92, 52, '#fef3c7') + form(200, 100, 52, '#fef3c7') + '<rect x="140" y="40" width="36" height="24" rx="5" fill="' + F.gul + '"/><rect x="146" y="46" width="24" height="12" rx="2" fill="#f59e0b"/>') },
    sigt: function (c) { return svg('#eef6ff', bord() + skaal(110, 86, 96, c || '#d6b08a') + drys(92, 128, 52, 80, c || '#8b5e3c', 16) + sigte(110, 36, c || '#c9a27a')) },
    pisk: function (c, bg) { return svg(bg || '#fff7e6', bord() + skaal(118, 78, 108, c) + '<path d="M92 77q12 -7 26 0t26 0" fill="none" stroke="#00000018" stroke-width="3" stroke-linecap="round"/>' + piskeris(132, 78, 22) + '<path d="M176 40a26 26 0 0 1 8 30" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' + pil(186, 62, 182, 74, '#64748b')) },
    vend: function (c1, c2, bg) { return svg(bg || '#fdf2f8', bord() + skaal(118, 78, 108, c1) + '<path d="M84 78q18 -8 34 0q-16 8 -34 0z" fill="' + c2 + '"/><path d="M124 80q14 -6 28 -2q-12 6 -28 2z" fill="' + c2 + '" opacity=".8"/>' + dejskraber(138, 80, -28) + '<path d="M70 48q-14 18 2 34" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>' + pil(68, 76, 74, 84, '#64748b')) },
    forme: function () { return svg('#fde7ea', bord() + form(70, 92, 84, F.rv) + form(170, 92, 84, F.rv) + skaal(120, 40, 62, F.rv, 26) + '<path d="M112 52q-22 14 -34 34h10q8 -18 30 -30z" fill="' + F.rv + '"/>') },
    bag: function () { return svg('#fff3e0', bord() + '<rect x="40" y="18" width="160" height="104" rx="10" fill="#475569"/><rect x="52" y="46" width="136" height="66" rx="6" fill="#1e293b"/><rect x="57" y="51" width="126" height="56" rx="3" fill="#f59e0b" opacity=".5"/><rect x="57" y="92" width="126" height="3" fill="#94a3b8"/>' + '<rect x="70" y="76" width="44" height="16" rx="3" fill="' + F.rv + '"/><rect x="128" y="76" width="44" height="16" rx="3" fill="' + F.rv + '"/>' + raekke(3, 60, 88, function (x) { return prik(x, 32, 4.5, '#e2e8f0') }) + ur(176, 32, 10, 0.53)) },
    rist: function () { return svg('#eef6ff', bord() + '<g stroke="' + F.staalm + '" stroke-width="2.5" stroke-linecap="round"><path d="M24 104h192M36 104v10M204 104v10"/>' + raekke(12, 34, 206, function (x) { return '<path d="M' + x + ' 100v6"/>' }) + '</g>' + kage(76, 102, 76, [[F.rv, 22]]).s + kage(166, 102, 76, [[F.rv, 22]]).s + '<ellipse cx="76" cy="80" rx="38" ry="6" fill="' + F.rvm + '"/><ellipse cx="166" cy="80" rx="38" ry="6" fill="' + F.rvm + '"/>' + damp(66, 68) + damp(158, 68)) },
    flad: function () { return svg('#fde7ea', bord() + fad(120, 112, 150) + kage(120, 110, 116, [[F.rv, 26]]).s + '<path d="M62 84q58 -22 116 0z" fill="' + F.rvm + '" transform="translate(0 -10)"/>' + kniv(64, 80, 0) + pil(40, 70, 56, 82, '#64748b')) },
    saml: function (type, n, ring) {
      var k = kage(120, 110, 112, LAG[type](n)), top = type === 'rv' ? F.frost : type === 'hb' ? F.mousse : type === 'ap' ? F.hvid : F.nougat;
      var s = bord() + fad(120, 112, 152) + k.s + '<rect x="' + (120 - 58) + '" y="' + (k.top - 7) + '" width="116" height="8" rx="4" fill="' + top + '"/>';
      if (type === 'hb' || type === 'ap') s += '<rect x="64" y="' + (k.top - 1) + '" width="112" height="3" fill="' + (type === 'hb' ? F.hind : F.tyt) + '"/>';
      if (type === 'ap') s += raekke(5, 78, 162, function (x, i) { return baad(x, k.top - 9, i * 40) });
      if (type === 'ch') s += drys(70, 170, k.top - 9, k.top - 5, F.marc, 12) + drys(74, 166, k.top - 9, k.top - 5, F.choko, 8);
      if (ring) s += '<rect x="58" y="44" width="124" height="68" rx="6" fill="none" stroke="' + F.staalm + '" stroke-width="4"/><rect x="176" y="70" width="12" height="16" rx="3" fill="' + F.staalm + '"/>';
      var by = k.top - 34, bc = type === 'ch' ? F.mork : type === 'rv' ? F.rv : F.lys;
      s += '<rect x="64" y="' + by + '" width="112" height="12" rx="4" fill="' + bc + '" opacity=".95"/>' + pil(196, by + 4, 196, k.top - 10, '#64748b');
      return svg(BG[type], s);
    },
    glat: function (type) { var k = kage(120, 110, 112, type === 'rv' ? [[F.frost, 52]] : LAG.hb(3)), s = bord() + fad(120, 112, 152) + k.s; s += '<ellipse cx="120" cy="' + k.top + '" rx="56" ry="7" fill="' + (type === 'rv' ? '#fff4dc' : F.mousse) + '"/>'; if (type !== 'rv') s += '<rect x="58" y="' + (k.top - 4) + '" width="124" height="' + (114 - k.top) + '" rx="6" fill="none" stroke="' + F.staalm + '" stroke-width="4"/>'; return svg(BG[type], s + paletkniv(108, k.top - 5, -6) + pil(96, k.top - 22, 136, k.top - 22, '#64748b')) },
    faerdig: function (type) { return forside(type) },
    koel: function (type, del) { return svg('#e0f2fe', '<rect x="46" y="10" width="124" height="134" rx="10" fill="#f8fafc"/><rect x="52" y="16" width="112" height="122" rx="6" fill="#dbeafe"/><rect x="52" y="60" width="112" height="3" fill="#93c5fd"/><rect x="52" y="112" width="112" height="3" fill="#93c5fd"/><rect x="170" y="10" width="14" height="134" rx="5" fill="#e2e8f0"/><g transform="translate(108 110) scale(.62) translate(-120 -122)">' + faerdig(type === 'hbring' ? 'hbmousse' : type, 120, 122, 118) + '</g>' + ur(208, 40, 20, del || 0.08) + '<path d="M70 30l8 8M78 30l-8 8M74 28v12M68 34h12" stroke="#60a5fa" stroke-width="2" stroke-linecap="round"/>') },
    puree: function () { return svg('#fdeef3', bord() + skaal(112, 88, 92, F.hind) + '<path d="M104 58v24M114 60v22M122 58v24" stroke="' + F.hind + '" stroke-width="3" stroke-linecap="round"/>' + sigte(112, 38, F.hindm) + raekke(5, 96, 128, function (x, i) { return hindbaer(x, 34 - (i % 2) * 4, 4) }) + '<g transform="rotate(30 150 30)"><rect x="147" y="-6" width="6" height="34" rx="3" fill="' + F.trae + '"/><ellipse cx="150" cy="34" rx="8" ry="11" fill="' + F.trae + '"/></g>') },
    husblas: function () { return svg('#e0f2fe', bord() + skaal(120, 78, 112, F.vand) + raekke(5, 86, 150, function (x, i) { return '<rect x="' + (x - 6) + '" y="56" width="12" height="38" rx="2" fill="#fef9c3" opacity=".85" stroke="#eab308" stroke-width="1" transform="rotate(' + ((i - 2) * 9) + ' ' + x + ' 76)"/>' }) + ur(204, 34, 18, 0.083)) },
    smelt: function (c, vandbad) { var s = bord('#d6d3d1') + '<rect x="50" y="112" width="140" height="10" rx="5" fill="#1f2937"/><ellipse cx="120" cy="114" rx="40" ry="4" fill="#f97316"/>'; if (vandbad) s += gryde(120, 76, 96, F.vand) + skaal(120, 68, 84, c, 20); else s += gryde(120, 72, 96, c); return svg('#fff3e0', s + damp(108, 52) + '<g transform="rotate(24 160 50)"><rect x="157" y="6" width="6" height="52" rx="3" fill="' + F.trae + '"/></g>') },
    farv: function () { return svg('#fff7e6', bord() + '<ellipse cx="60" cy="100" rx="34" ry="22" fill="#f58aa0"/><ellipse cx="120" cy="100" rx="34" ry="22" fill="#fbbf6b"/><ellipse cx="180" cy="100" rx="34" ry="22" fill="' + F.marc + '"/>' + raekke(3, 50, 170, function (x) { return '<ellipse cx="' + x + '" cy="92" rx="10" ry="5" fill="#ffffff55"/>' }) + '<rect x="50" y="22" width="14" height="30" rx="4" fill="#e11d48"/><rect x="53" y="14" width="8" height="10" rx="2" fill="#475569"/><path d="M57 54q-4 7 0 10q4 -3 0 -10z" fill="#e11d48"/><rect x="112" y="22" width="14" height="30" rx="4" fill="#f59e0b"/><rect x="115" y="14" width="8" height="10" rx="2" fill="#475569"/><path d="M119 54q-4 7 0 10q4 -3 0 -10z" fill="#f59e0b"/>') },
    rul: function () { return svg('#fff7e6', bord() + '<rect x="14" y="88" width="212" height="34" rx="8" fill="' + F.marc + '"/><path d="M14 112q40 -26 80 -12t70 -10t62 6v16q-30 -10 -62 0t-70 6t-80 6z" fill="#f58aa0" opacity=".85"/><path d="M14 98q50 -12 90 -4t122 -6v8q-70 4 -122 8t-90 2z" fill="#fbbf6b" opacity=".85"/><rect x="60" y="56" width="120" height="26" rx="13" fill="' + F.trae + '"/><rect x="34" y="64" width="30" height="10" rx="5" fill="#8b5a2b"/><rect x="176" y="64" width="30" height="10" rx="5" fill="#8b5a2b"/>' + pil(96, 42, 150, 42, '#64748b') + drys(20, 220, 124, 134, '#ffffff', 16)) },
    baand: function () { var k = kage(112, 110, 112, [[F.marc, 44]]), t = k.top; return svg(BG.hb, bord() + fad(112, 112, 150) + kage(112, 110, 112, LAG.hb(3)).s + '<path d="M56 ' + t + 'h74v46h-74z" fill="' + F.marc + '"/><path d="M56 ' + (t + 30) + 'q30 -20 74 -14v12q-40 -4 -74 14z" fill="#f58aa0" opacity=".85"/><path d="M56 ' + (t + 14) + 'q36 -10 74 -4v7q-40 0 -74 8z" fill="#fbbf6b" opacity=".85"/><ellipse cx="112" cy="' + t + '" rx="56" ry="7" fill="' + F.mousse + '"/><path d="M130 ' + t + 'q30 6 62 -8v46q-30 12 -62 8z" fill="' + F.marc + '"/><path d="M130 ' + (t + 22) + 'q30 2 62 -14v10q-30 16 -62 16z" fill="#f58aa0" opacity=".85"/>' + pil(206, t + 20, 186, t + 30, '#64748b')) },
    riv: function (hvad) { var s = bord(); if (hvad === 'appelsin') s += rivejern(128, 42) + appelsin(96, 70, 26) + drys(120, 170, 106, 116, F.appm, 14) + skaal(196, 96, 50, '#fed7aa', 18); else s += rivejern(60, 40) + '<rect x="30" y="52" width="34" height="22" rx="6" fill="' + F.marc + '" transform="rotate(-20 47 63)"/>' + drys(52, 104, 104, 116, F.marc, 16) + '<rect x="140" y="92" width="74" height="24" rx="4" fill="' + F.choko + '"/><path d="M158 92v24M176 92v24M194 92v24" stroke="#00000040" stroke-width="2"/>' + raekke(5, 136, 196, function (x, i) { return '<rect x="' + x + '" y="' + (120 + (i % 2) * 5) + '" width="8" height="6" rx="1" fill="' + F.choko + '"/>' }) + kniv(126, 70, -8); return svg(hvad === 'appelsin' ? BG.ap : BG.ch, s) },
    klementin: function () { return svg(BG.ap, bord() + appelsin(54, 92, 24) + '<path d="M96 116q-10 -20 6 -30q14 6 10 30z" fill="' + F.appm + '"/><path d="M100 114q-6 -14 4 -22q8 6 6 22z" fill="#fff7ed"/>' + raekke(6, 132, 216, function (x, i) { return baad(x, 100 - (i % 2) * 20, (i % 2) * 180 + i * 8) })) }
  };
  // særtilfælde: hindbærkagen i ringen uden bånd (bruges i køleskabet)
  var faerdigFoer = faerdig;
  faerdig = function (type, x, bund, w) {
    if (type !== 'hbmousse') return faerdigFoer(type, x, bund, w);
    var k = kage(x, bund - 2, w, LAG.hb(3));
    return fad(x, bund, w + 34) + k.s + '<ellipse cx="' + x + '" cy="' + k.top + '" rx="' + w / 2 + '" ry="8" fill="' + F.mousse + '"/><rect x="' + (x - w / 2 - 3) + '" y="' + (k.top - 5) + '" width="' + (w + 6) + '" height="' + (bund - k.top + 4) + '" rx="6" fill="none" stroke="' + F.staalm + '" stroke-width="5"/>';
  };

  // ---------- hvilken tegning hører til hvilket trin (samme rækkefølge som opskriftens trin) ----------
  var TRIN = {
    'jul-red-velvet-lagkage': [function () { return T.ovn() }, function () { return T.sigt('#9a6b4b') }, function () { return T.pisk(F.rv, '#fde7ea') }, function () { return T.vend(F.rv, '#d9b08c', '#fde7ea') }, function () { return T.bag() }, function () { return T.rist() },
      function () { return T.pisk(F.frost, '#fff7e6') }, function () { return T.saml('rv', 1) }, function () { return T.glat('rv') }, function () { return T.koel('rv', 0.083) }],
    'jul-hindbaer-marcipanlagkage': [function () { return T.puree() }, function () { return T.husblas() }, function () { return T.smelt(F.hind) }, function () { return T.vend(F.hvid, F.hind) }, function () { return T.saml('hb', 2, 1) }, function () { return T.glat('hb') },
      function () { return T.koel('hbring', 0.33) }, function () { return T.farv() }, function () { return T.rul() }, function () { return T.baand() }, function () { return T.faerdig('hb') }],
    'jul-lagkage-appelsin-tyttebaer': [function () { return T.riv('appelsin') }, function () { return T.pisk(F.hvid, '#fff1dc') }, function () { return T.klementin() }, function () { return T.saml('ap', 2) }, function () { return T.faerdig('ap') }, function () { return T.koel('ap', 0.083) }],
    'jul-chokoladelagkage-nougat': [function () { return T.smelt(F.nougat, 1) }, function () { return T.vend(F.hvid, F.nougat, '#f3e6d8') }, function () { return T.riv('marcipan') }, function () { return T.saml('ch', 2) }, function () { return T.faerdig('ch') }, function () { return T.koel('ch', 0.083) }]
  };
  var TYPE = { 'jul-red-velvet-lagkage': 'rv', 'jul-hindbaer-marcipanlagkage': 'hb', 'jul-lagkage-appelsin-tyttebaer': 'ap', 'jul-chokoladelagkage-nougat': 'ch' };
  // Version 278: frie fotos (Wikimedia Commons) på de trin, hvor der findes et, der viser teknikken. De andre trin beholder tegningen.
  // FOTOS: nøgle → [fil, fotograf, licens, kilde]. TRINFOTO: opskrift → { trin-nummer (fra 0): nøgle }
  var FOTOS = {"sigt": ["fotos/trin/sigt.jpg", "Landon Heredia", "Public domain", "https://commons.wikimedia.org/wiki/File:Chef_sifting_flour.jpg"], "rist": ["fotos/trin/rist.jpg", "Phil Gradwell", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Fresh_cakes_cooling.jpg"], "floedeskum": ["fotos/trin/floedeskum.jpg", "Shixart1985", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Childs_hand_reaching_into_a_bowl_of_whipped_cream_in_a_kitchen_during_a_family_cooking_time.jpg"], "marcipan-rul": ["fotos/trin/marcipan-rul.jpg", "James Petts", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Rolling_out_the_marzipan_(11029638025).jpg"], "klementiner": ["fotos/trin/klementiner.jpg", "cyclonebill", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Flickr_-_cyclonebill_-_Clementiner.jpg"], "vandbad": ["fotos/trin/vandbad.jpg", "Wikimedia Commons", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Bain-marie.JPG"], "hindbaer": ["fotos/trin/hindbaer.jpg", "Pixel 2013", "CC0", "https://commons.wikimedia.org/wiki/File:Raspberries-1426859_960_720.jpg"]};
  var TRINFOTO = {
    'jul-red-velvet-lagkage': { 1: 'sigt', 5: 'rist' },
    'jul-hindbaer-marcipanlagkage': { 3: 'floedeskum', 8: 'marcipan-rul', 10: 'hindbaer' },
    'jul-lagkage-appelsin-tyttebaer': { 1: 'floedeskum', 2: 'klementiner' },
    'jul-chokoladelagkage-nougat': { 0: 'vandbad', 1: 'floedeskum' }
  };
  function trinHtml(oid, i) {
    var k = (TRINFOTO[oid] || {})[i], f = k && FOTOS[k];
    if (!f) return TRIN[oid][i]();
    return '<img src="' + f[0] + '" alt="" loading="lazy"><div class="kagekilde">Foto: ' + f[1] + ' · ' + f[2] + ' · <a href="' + f[3] + '" target="_blank" rel="noopener">kilde</a></div>';
  }
  return { TRIN: TRIN, TYPE: TYPE, forside: forside, trinHtml: trinHtml };
})();

// Vis tegningerne under hvert trin, når en af kagerne åbnes
(function () {
  if (typeof visOpskrift !== 'function' || typeof document === 'undefined') return;
  var vo = visOpskrift;
  visOpskrift = function (oid, p) {
    var r = vo.apply(this, arguments);
    try {
      var trin = KAGE_TEGN.TRIN[oid]; if (!trin) return r;
      var lis = document.querySelectorAll('#dlgin ol.trin > li');
      if (lis.length !== trin.length) return r; // opskriften er rettet af brugeren – så passer tegningerne ikke længere
      lis.forEach(function (li, i) { if (!li.querySelector('.kagetegn')) li.insertAdjacentHTML('beforeend', '<div class="kagetegn">' + KAGE_TEGN.trinHtml(oid, i) + '</div>') });
    } catch (e) {}
    return r;
  };
  var st = document.createElement('style');
  st.textContent = '.kagetegn{margin:10px 0 2px}.kagetegn svg,.kagetegn img{display:block;width:100%;max-width:340px;height:auto;border-radius:16px}.kagekilde{font-size:11px;opacity:.65;margin-top:3px}.kagekilde a{color:inherit}';
  document.head.appendChild(st);
})();
