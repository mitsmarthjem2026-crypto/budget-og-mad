// Mit Køkken · 🖼️ Fotoregel (version 245, 5. dec. 2026) – Sørens regel: »det er bedre med ingen billeder«.
// En ret må kun vise et foto, hvis billedet er af PRÆCIS den ret. Lånte og delte billeder fjernes:
//  • billeder, som flere forskellige retter deler (fx risengrod.jpg på 15 retter) – billedet bliver kun på den ret, det viser
//  • gruppebilleder (fotos/grupper/…) og retter, der er mærket »lignende ret«
// I stedet vises en neutral boks med 🍽️ og rettens navn. Brugerens EGNE billeder (taget i appen) røres aldrig.
// Kun billeder, Søren selv har valgt (VALGTE_FOTOS), kan sættes ind igen – med fotografens navn og licens i FOTO_KILDE.
(function () {
  if (typeof STD_OPSKRIFTER !== 'object') return;
  const erFil = f => typeof f === 'string' && /^fotos\//.test(f);
  const antal = {}; STD_OPSKRIFTER.forEach(o => { if (erFil(o.foto)) antal[o.foto] = (antal[o.foto] || 0) + 1 });
  const LG = typeof FOTO_LIGNENDE === 'object' ? FOTO_LIGNENDE : {};
  // Et delt billede får lov at blive på ÉN ret: den, billedet faktisk er af (filnavnet passer til retten). Alle andre har lånt det.
  const norm = x => String(x || '').toLowerCase().replace(/æ|ae/g, 'a').replace(/ø|oe/g, 'o').replace(/å|aa/g, 'a').replace(/[^a-z0-9]+/g, ' ').replace(/\b(i|med|og|en|et|pa|paa|til)\b/g, ' ').replace(/ /g, '');
  const PRE = /^(std|k|b|f|s|w|d|bg|p|so|sm|u|n24|s55)-/;
  const base = f => f.split('/').pop().replace(/\.[a-z]+$/i, '').replace(PRE, '');
  const EJER_AF = {};
  Object.keys(antal).forEach(f => {
    if (/^fotos\/grupper\//.test(f)) return;
    const b = norm(base(f)); if (b.length < 4) return;
    const kand = STD_OPSKRIFTER.filter(o => o.foto === f && !LG[o.id] && !o.gruppefoto);
    const ved = kand.find(o => norm(String(o.id).replace(PRE, '')) === b) || kand.filter(o => norm(o.navn) === b)[0] || kand.filter(o => norm(o.navn).indexOf(b) === 0).sort((x, y) => x.navn.length - y.navn.length)[0];
    const haand = kand.filter(o => !/^(v|n24)-/.test(o.id)); // håndskrevne retter (ikke automatisk lavede varianter)
    if (ved) EJER_AF[f] = ved.id; else if (kand.length === 1 && antal[f] === 1) EJER_AF[f] = kand[0].id; else if (haand.length === 1) EJER_AF[f] = haand[0].id;
  });
  const laant = o => o && erFil(o.foto) && (/^fotos\/grupper\//.test(o.foto) || /^n24-lv-/.test(o.id) || EJER_AF[o.foto] !== o.id);
  // Søren vælger selv: { "Retnavn": { fil, side, licens, forfatter } } (fra »Opskrift-fotos – vælg selv«)
  const VALGTE = typeof VALGTE_FOTOS === 'object' ? VALGTE_FOTOS : {};
  // Sørens egne fotos (egne-fotos.js): { "Retnavn": "fotos/egne/….webp" } – de vinder altid
  const EGNE = typeof EGNE_FOTOS === 'object' ? EGNE_FOTOS : {};
  const vask = o => {
    if (!o) return;
    if (EGNE[o.navn]) { o.foto = EGNE[o.navn]; delete o.gruppefoto; if (typeof FOTO_KILDE === 'object') FOTO_KILDE[o.foto] = ['Søren', 'eget billede', '']; return }
    const v = VALGTE[o.navn];
    if (v && v.fil) { o.foto = v.fil; delete o.gruppefoto; if (typeof FOTO_KILDE === 'object') FOTO_KILDE[v.fil] = [v.forfatter || 'Wikimedia Commons', v.licens || 'fri licens', v.side || '']; return }
    if (laant(o)) { o.foto = ''; delete o.gruppefoto }
  };
  STD_OPSKRIFTER.forEach(vask);
  window.fotoVask = vask;
  // Når appen er startet: ryd også lånte billeder på opskrifter, brugeren har gemt (rettede kopier), og hver gang data hentes ind igen
  document.addEventListener('DOMContentLoaded', () => {
    const rens = () => { try { (D.opskrifter || []).forEach(vask) } catch (x) {} };
    rens();
    if (typeof flet === 'function') { const fletFoer = flet; flet = function () { fletFoer.apply(this, arguments); rens() } }
    if (typeof vis === 'function') try { vis() } catch (x) {}
  });
  window.fotoRegelTal = () => ({ medFoto: STD_OPSKRIFTER.filter(o => erFil(o.foto)).length, udenFoto: STD_OPSKRIFTER.filter(o => !o.foto).length });
})();
