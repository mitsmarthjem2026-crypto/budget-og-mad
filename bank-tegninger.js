// Budget og Mad – tegninger til vejledningen »CSV-fil fra banken« (version 231). Egne skitser – ingen logoer eller skærmbilleder fra bankerne.
// Trin og menunavne fra bankernes egne hjælpesider, læst 5-12-2026 (se kilder.txt). Bruges af bank-hjaelp.js (i Budget) og bank-vejledning.html (A4-print).

const bEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BANK_STOR = {
  'Nykredit': {
    kilde: 'nykredit.dk – »Hvordan henter jeg selv kontoudskrifter via netbanken?«',
    pc: [
      ['menu', 'Log på netbanken på PC. Klik »Konti og kort« og derefter »Konti«.'],
      ['konto', 'Klik på den konto, du vil have posteringerne fra.'],
      ['gem', 'Til højre: klik »Gem posteringer som fil«.'],
      ['periode', 'Vælg kontoen øverst og den periode, du vil have med (fx sidste måned).'],
      ['csv', 'Ved »Eksportformat«: vælg »CSV«.'],
      ['felter', 'Vælg oplysninger under »Eksportfelter« (dato, tekst og beløb), skriv et filnavn, og tryk »Næste«.'],
      ['download', 'Filen hentes af sig selv. Den ligger nu i »Overførsler« på PC’en.']
    ],
    knap: 'Næste', format: 'Eksportformat'
  },
  'Coop Bank': {
    kilde: 'coopbank.dk – »Kontooplysninger – FAQ«',
    pc: [
      ['menu', 'Log på netbanken på PC. Vælg »Konti og kort« i menuen til venstre, og derefter »Konti«.'],
      ['konto', 'Klik på den konto, du vil have posteringerne fra.'],
      ['gem', 'Vælg »Gem posteringer som fil«.'],
      ['periode', 'Vælg den periode, du vil have med (fx sidste måned). Coop Banks vejledning nævner ikke perioden – se efter »Periode«, »Fra« og »Til«.'],
      ['csv', 'Vælg filtype. Vælg CSV, hvis du kan (ikke PDF). Coop Banks vejledning nævner ikke, hvad filtyperne hedder.'],
      ['felter', 'Vælg hvilke oplysninger, der skal med (dato, tekst og beløb), og gem filen.'],
      ['download', 'Filen ligger nu i »Overførsler« på PC’en.']
    ],
    knap: 'Gem', format: 'Filtype'
  }
};
function bankPil(x1, y1, x2, y2, n) {
  const a = Math.atan2(y2 - y1, x2 - x1), L = 16, b = .45, hx = x2 - Math.cos(a) * 4, hy = y2 - Math.sin(a) * 4;
  const p1 = [hx - L * Math.cos(a - b), hy - L * Math.sin(a - b)], p2 = [hx - L * Math.cos(a + b), hy - L * Math.sin(a + b)];
  const sx = x2 - Math.cos(a) * 14, sy = y2 - Math.sin(a) * 14;
  return `<line x1="${x1}" y1="${y1}" x2="${sx}" y2="${sy}" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/><polygon points="${hx},${hy} ${p1} ${p2}" fill="#e11d48"/><circle cx="${x1}" cy="${y1}" r="17" fill="#e11d48" stroke="#fff" stroke-width="3"/><text x="${x1}" y="${y1 + 7}" text-anchor="middle" font-size="20" font-weight="800" fill="#fff">${n}</text>`;
}
function bankStorSkitse(scene, n, bank) {
  const C = 'var(--card)', F = 'var(--felt)', L = 'var(--line)', T = 'var(--txt)', M = 'var(--muted)', HL = '#fde047';
  const b = BANK_STOR[bank] || {}, ring = (x, y, w, h) => `<rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="8" fill="none" stroke="#e11d48" stroke-width="3.5"/>`;
  const txt = (x, y, t, o = '') => `<text x="${x}" y="${y}" font-size="11" fill="${T}" ${o}>${t}</text>`;
  if (scene.startsWith('ms')) { // MadSmart på telefonen
    let ind = '';
    if (scene === 'ms1') ind = `${[0, 1, 2, 3].map(i => `<rect x="${118 + (i % 2) * 44}" y="${50 + Math.floor(i / 2) * 50}" width="40" height="44" rx="9" fill="${i === 0 ? '#16a34a' : F}"/>`).join('')}<text x="122" y="88" font-size="9" font-weight="800" fill="#fff">Budget</text>${ring(118, 50, 40, 44)}${bankPil(40, 150, 112, 76, n)}`;
    if (scene === 'ms2') ind = `${txt(118, 52, '🏦 Hent fil fra banken', 'font-size="9" font-weight="700"')}<rect x="118" y="60" width="86" height="8" rx="3" fill="${F}"/><rect x="118" y="72" width="70" height="8" rx="3" fill="${F}"/><rect x="118" y="96" width="86" height="26" rx="8" fill="#16a34a"/><text x="161" y="113" text-anchor="middle" font-size="8.5" font-weight="800" fill="#fff">📂 Vælg filen</text>${ring(118, 96, 86, 26)}${bankPil(40, 160, 112, 112, n)}`;
    if (scene === 'ms3') ind = `${txt(118, 52, 'Overførsler', 'font-size="10" font-weight="800"')}${['posteringer.csv', 'billede.jpg', 'faktura.pdf'].map((f, i) => `<rect x="118" y="${62 + i * 28}" width="86" height="22" rx="6" fill="${i === 0 ? HL : F}"/><text x="124" y="${77 + i * 28}" font-size="8.5" font-weight="${i === 0 ? 800 : 400}" fill="#222">📄 ${f}</text>`).join('')}${ring(118, 62, 86, 22)}${bankPil(40, 150, 112, 74, n)}`;
    if (scene === 'ms4') ind = `${[1, 1, 0].map((v, i) => `<rect x="120" y="${52 + i * 18}" width="11" height="11" rx="2" fill="${v ? '#16a34a' : C}" stroke="${M}"/><rect x="136" y="${55 + i * 18}" width="44" height="5" rx="2" fill="${M}" opacity=".5"/>`).join('')}<rect x="118" y="112" width="86" height="26" rx="8" fill="#16a34a"/><text x="161" y="129" text-anchor="middle" font-size="8" font-weight="800" fill="#fff">✓ Læg ind i budget</text>${ring(118, 112, 86, 26)}${bankPil(40, 175, 112, 128, n)}`;
    return `<svg class="bstor" viewBox="0 0 320 210" role="img" aria-label="Tegning af trin ${n}" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif"><rect x="108" y="6" width="106" height="198" rx="18" fill="${C}" stroke="${T}" stroke-width="3"/><rect x="146" y="13" width="30" height="6" rx="3" fill="${T}" opacity=".5"/><text x="118" y="36" font-size="10" font-weight="800" fill="${T}">MadSmart</text>${ind}</svg>`;
  }
  // netbanken på PC: browservindue med menu til venstre
  const menu = ['Overblik', 'Konti og kort', 'Betalinger', 'Indstillinger'];
  const aaben = scene === 'menu';
  let venstre = menu.map((m, i) => `<text x="16" y="${58 + i * 22 + (aaben && i > 1 ? 18 : 0)}" font-size="10.5" font-weight="${i === 1 ? 800 : 400}" fill="${T}">${m}</text>`).join('');
  if (aaben) venstre += `<rect x="20" y="86" width="64" height="18" rx="5" fill="${HL}"/><text x="28" y="99" font-size="10.5" font-weight="800" fill="#222">Konti</text>${ring(20, 86, 64, 18)}`;
  let ind = '';
  const konti = [['Lønkonto', '12.345,00'], ['Opsparing', '30.000,00'], ['Budgetkonto', '4.210,00']];
  if (scene === 'menu') ind = `${txt(110, 56, 'Velkommen', 'font-size="13" font-weight="800"')}<rect x="110" y="66" width="190" height="10" rx="4" fill="${F}"/><rect x="110" y="82" width="150" height="10" rx="4" fill="${F}"/>${bankPil(200, 160, 90, 96, n)}`;
  if (scene === 'konto') ind = `${txt(110, 54, 'Konti', 'font-size="13" font-weight="800"')}${konti.map(([k, s], i) => `<rect x="110" y="${62 + i * 28}" width="196" height="22" rx="6" fill="${i === 0 ? HL : F}"/><text x="118" y="${77 + i * 28}" font-size="10.5" font-weight="${i === 0 ? 800 : 400}" fill="#222">${k}</text><text x="298" y="${77 + i * 28}" text-anchor="end" font-size="10" fill="#222">${s}</text>`).join('')}${ring(110, 62, 196, 22)}${bankPil(170, 175, 200, 90, n)}`;
  if (scene === 'gem') ind = `${txt(110, 54, 'Lønkonto', 'font-size="13" font-weight="800"')}${[0, 1, 2, 3].map(i => `<rect x="110" y="${62 + i * 18}" width="110" height="12" rx="4" fill="${F}"/>`).join('')}<rect x="228" y="62" width="82" height="24" rx="6" fill="${F}"/><text x="234" y="77" font-size="8" fill="${T}">Gem som PDF</text><rect x="228" y="92" width="82" height="30" rx="6" fill="${HL}"/><text x="233" y="105" font-size="8.5" font-weight="800" fill="#222">Gem posteringer</text><text x="233" y="116" font-size="8.5" font-weight="800" fill="#222">som fil</text>${ring(228, 92, 82, 30)}${bankPil(160, 178, 236, 128, n)}`;
  if (scene === 'periode') ind = `${txt(110, 52, 'Gem posteringer som fil', 'font-size="12" font-weight="800"')}${txt(110, 70, 'Konto')}<rect x="150" y="60" width="150" height="16" rx="4" fill="${F}" stroke="${L}"/><text x="156" y="72" font-size="9.5" fill="${T}">Lønkonto ▾</text>${txt(110, 98, 'Periode')}<rect x="150" y="86" width="70" height="18" rx="4" fill="${HL}"/><text x="155" y="99" font-size="9.5" font-weight="700" fill="#222">01-11-2026</text><rect x="228" y="86" width="72" height="18" rx="4" fill="${HL}"/><text x="233" y="99" font-size="9.5" font-weight="700" fill="#222">30-11-2026</text>${ring(150, 86, 150, 18)}${bankPil(130, 180, 200, 112, n)}`;
  if (scene === 'csv') ind = `${txt(110, 52, b.format || 'Filtype', 'font-size="12" font-weight="800"')}${['PDF', 'CSV', 'Andet'].map((f, i) => `<rect x="110" y="${62 + i * 26}" width="120" height="20" rx="5" fill="${i === 1 ? HL : F}"/><circle cx="122" cy="${72 + i * 26}" r="5" fill="${i === 1 ? '#16a34a' : C}" stroke="${M}"/><text x="134" y="${76 + i * 26}" font-size="10.5" font-weight="${i === 1 ? 800 : 400}" fill="#222">${f}</text>`).join('')}${ring(110, 88, 120, 20)}${bankPil(290, 170, 236, 102, n)}`;
  if (scene === 'felter') ind = `${txt(110, 52, 'Oplysninger i filen', 'font-size="11" font-weight="800"')}${['Dato', 'Tekst', 'Beløb'].map((f, i) => `<rect x="110" y="${60 + i * 16}" width="10" height="10" rx="2" fill="#16a34a"/><text x="126" y="${69 + i * 16}" font-size="9.5" fill="${T}">${f}</text>`).join('')}${txt(110, 122, 'Filnavn')}<rect x="152" y="112" width="100" height="15" rx="4" fill="${F}" stroke="${L}"/><text x="157" y="123" font-size="9" fill="${T}">posteringer</text><rect x="250" y="140" width="56" height="24" rx="7" fill="#16a34a"/><text x="278" y="156" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${bEsc(b.knap || 'Gem')}</text>${ring(250, 140, 56, 24)}${bankPil(150, 185, 242, 154, n)}`;
  if (scene === 'download') ind = `${txt(110, 56, 'Filen er gemt ✓', 'font-size="13" font-weight="800" fill="#16a34a"')}<rect x="10" y="168" width="300" height="30" rx="6" fill="${F}" stroke="${L}"/><rect x="18" y="173" width="140" height="20" rx="5" fill="${HL}"/><text x="26" y="187" font-size="10.5" font-weight="800" fill="#222">📄 posteringer.csv</text>${ring(18, 173, 140, 20)}<text x="166" y="187" font-size="9" fill="${M}">Overførsler</text>${bankPil(230, 90, 120, 168, n)}`;
  return `<svg class="bstor" viewBox="0 0 320 210" role="img" aria-label="Tegning af trin ${n}" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif"><rect x="2" y="2" width="316" height="206" rx="10" fill="${C}" stroke="${T}" stroke-width="2.5"/><path d="M2 22h316" stroke="${L}"/><circle cx="13" cy="12" r="3.5" fill="#f87171"/><circle cx="24" cy="12" r="3.5" fill="#fbbf24"/><circle cx="35" cy="12" r="3.5" fill="#34d399"/><rect x="50" y="6" width="180" height="12" rx="6" fill="${F}"/><text x="58" y="15" font-size="8" fill="${M}">Din netbank</text><rect x="2" y="23" width="96" height="185" fill="${F}"/><text x="16" y="40" font-size="9" fill="${M}">Menu</text>${venstre}${ind}</svg>`;
}

// MadSmart (version 230): Budget → Poster → »Indlæs poster fra banken«
function msSkitse(sc,n){
 const F='#f1f5f9',HL='#fde047',ring=(x,y,w,h)=>`<rect x="${x-3}" y="${y-3}" width="${w+6}" height="${h+6}" rx="8" fill="none" stroke="#e11d48" stroke-width="3.5"/>`,mork='#1e1b2e';
 let ind='';
 if(sc==='v1')ind=`<text x="118" y="38" font-size="10" font-weight="800" fill="#111">MadSmart</text>${[0,1,2,3].map(i=>`<rect x="${118+(i%2)*44}" y="${50+Math.floor(i/2)*50}" width="40" height="44" rx="9" fill="${i===0?'#16a34a':F}"/>`).join('')}<text x="122" y="88" font-size="9" font-weight="800" fill="#fff">Budget</text>${ring(118,50,40,44)}${bankPil(40,150,112,76,n)}`;
 if(sc==='v2')ind=`<rect x="110" y="24" width="102" height="178" rx="14" fill="${mork}"/><text x="118" y="44" font-size="10" font-weight="800" fill="#fff">Overblik</text><circle cx="161" cy="95" r="30" fill="none" stroke="#3f3a55" stroke-width="7"/><rect x="110" y="172" width="102" height="30" fill="#2a2640"/>${['Overblik','Poster','Budget','Mål'].map((t,i)=>`<text x="${120+i*25}" y="192" font-size="6.5" font-weight="${i===1?800:400}" fill="${i===1?'#111':'#ccc'}">${t}</text>`).join('')}<rect x="141" y="181" width="24" height="15" rx="4" fill="${HL}" opacity=".95"/><text x="144" y="192" font-size="6.5" font-weight="800" fill="#111">Poster</text>${ring(141,181,24,15)}${bankPil(40,130,134,186,n)}`;
 if(sc==='v3')ind=`<rect x="110" y="24" width="102" height="178" rx="14" fill="${mork}"/><text x="118" y="44" font-size="10" font-weight="800" fill="#fff">Poster</text><rect x="117" y="54" width="88" height="26" rx="8" fill="${HL}"/><text x="161" y="65" text-anchor="middle" font-size="7" font-weight="800" fill="#111">Indlæs poster</text><text x="161" y="75" text-anchor="middle" font-size="7" font-weight="800" fill="#111">fra banken</text>${ring(117,54,88,26)}<rect x="117" y="88" width="88" height="12" rx="6" fill="#2a2640"/><text x="122" y="97" font-size="6.5" fill="#aaa">Søg fx Netto…</text>${[0,1,2].map(i=>`<rect x="117" y="${108+i*18}" width="88" height="12" rx="4" fill="#2a2640"/>`).join('')}${bankPil(40,150,110,70,n)}`;
 if(sc==='v4')ind=`<text x="118" y="44" font-size="10" font-weight="800" fill="#111">Overførsler</text>${['posteringer.csv','billede.jpg','faktura.pdf'].map((f,i)=>`<rect x="118" y="${56+i*28}" width="86" height="22" rx="6" fill="${i===0?HL:F}"/><text x="124" y="${71+i*28}" font-size="8.5" font-weight="${i===0?800:400}" fill="#111">📄 ${f}</text>`).join('')}${ring(118,56,86,22)}${bankPil(40,150,112,68,n)}`;
 if(sc==='v5')ind=`<rect x="110" y="24" width="102" height="178" rx="14" fill="${mork}"/><text x="117" y="42" font-size="8.5" font-weight="800" fill="#fff">Indlæs fra banken</text>${[1,1,0,1].map((v,i)=>`<rect x="117" y="${52+i*20}" width="10" height="10" rx="2" fill="${v?'#16a34a':'#fff'}"/><rect x="132" y="${54+i*20}" width="40" height="5" rx="2" fill="#aaa"/><text x="205" y="${60+i*20}" text-anchor="end" font-size="6.5" font-weight="700" fill="#fff">${['−89','−245','−30','+18.400'][i]}</text>`).join('')}<rect x="117" y="140" width="88" height="22" rx="8" fill="#f472b6"/><text x="161" y="155" text-anchor="middle" font-size="8" font-weight="800" fill="#111">Indlæs 3 poster</text>${ring(117,140,88,22)}${bankPil(40,180,110,152,n)}`;
 return `<svg viewBox="0 0 320 210" xmlns="http://www.w3.org/2000/svg" style="font-family:system-ui,sans-serif"><rect x="108" y="6" width="106" height="198" rx="18" fill="#fff" stroke="#111" stroke-width="3"/><rect x="146" y="13" width="30" height="6" rx="3" fill="#111" opacity=".5"/>${ind}</svg>`;
}
const MS=[['v1','Åbn MadSmart på telefonen eller PC’en, og tryk på »💰 Budget«.'],['v2','Tryk på »Poster« i bunden.'],['v3','Tryk »Indlæs poster fra banken« øverst.'],['v4','Find filen i »Overførsler« (på iPhone: »Filer«), og vælg den.'],['v5','Se listen igennem. Fjern fluebenet ved det, du ikke vil have med, ret kategorien hvis den er forkert, og tryk »Indlæs … poster«.']];
// Andre banker: trin fra bankens egen hjælpeside (læst 25-11-2026). null = ingen vejledning fundet → typiske trin.
const BANK_TEKST = [
  ['Danske Bank', [['📱 I mobilbanken', ['Vælg kontoen', 'Tryk på de 3 prikker øverst til højre', 'Tryk »Eksporter kontobevægelser«', 'Vælg filtype CSV og periode', 'Tryk »Eksporter«']], ['💻 I netbanken', ['Gå til »Kontooversigt«, og vælg kontoen', 'Vælg perioden', 'Klik »Gem som fil« under listen', 'Vælg CSV, og klik »Gem«']]]],
  ['Nordea', [['💻 I netbanken (på PC)', ['Gå til »Oversigt« → »Transaktionskonti«', 'Klik på kontoen', 'Vælg datoerne', 'Klik på knappen »CSV (Excel)«']]], 'Nordeas vejledning nævner ikke, at det kan gøres i mobilbanken.'],
  ['Jyske Bank', [['📱💻 I mobil- eller netbanken', ['Vælg kontoen', 'Tryk på de 3 prikker øverst', 'Tryk »Print og eksporter«', 'Vælg periode og filtype (vælg CSV)', 'Tryk »OK«']]]],
  ['Sydbank', [['💻 I netbanken', ['Gå ind på kontoen', 'Klik på de 3 blå prikker, og vælg »Eksporter til fil«', 'Vælg perioden', 'Klik »Eksporter til CSV-fil«']]], 'Filen kommer i Overførsler.'],
  ['Lunar', [['📱 I appen', ['Vælg kontoen', 'Tryk »Mere« → »Detaljer«', 'Tryk »Eksporter kontoudtog«', 'Vælg start- og slutdato, og vælg CSV', 'Tryk »Hent kontoudtog«, og gem filen']]], 'Reserverede beløb kommer ikke med.'],
  ['Arbejdernes Landsbank', null], ['Spar Nord', null], ['Lån & Spar', null], ['Anden bank', null]
];
const BANK_TYPISK = [['📱💻 I net- eller mobilbanken (typisk)', ['Vælg kontoen', 'Kig efter de 3 prikker, »Mere« eller »Handlinger«', 'Vælg »Eksporter«, »Download« eller »Gem som fil«', 'Vælg perioden', 'Vælg filtype CSV (ikke PDF)', 'Gem filen på telefonen eller PC’en']]];
const BANK_ALLE = ['Nykredit', 'Coop Bank', ...BANK_TEKST.map(b => b[0])];
// Hele vejledningen for én bank som HTML (bruges både i appen og på A4)
function bankVejledningHTML(bank, a4) {
  let n = 0; const fig = (svg, t) => { n++; return `<figure class="bvfig">${svg(n)}<figcaption><b>${n}</b>${t}</figcaption></figure>` };
  const b = BANK_STOR[bank], tb = BANK_TEKST.find(x => x[0] === bank), navn = bank === 'Anden bank' ? 'din bank' : bEsc(bank);
  let del1;
  if (b) del1 = `<div class="bvboks"><b>📱 Bank-appen på telefonen:</b> ${navn}s egen vejledning beskriver kun, hvordan man gemmer posteringer som fil i <b>netbanken på PC</b>. Vi har ikke kunnet bekræfte, at det kan gøres i appen. Brug derfor netbanken på PC – eller prøv netbanken i telefonens browser.</div>
    <h2>Del 1 · I ${navn} netbank på PC</h2>${b.pc.map(([sc, t]) => fig(k => bankStorSkitse(sc, k, bank), t)).join('')}
    <p class="bvlille">Menunavnene er fra bankens egen hjælpeside (${bEsc(b.kilde)}, læst 5. december 2026). Banker ændrer tit deres sider, så navnene kan hedde lidt anderledes. Kig ellers efter »Eksportér«, »Download«, »Gem som fil« eller »Hent posteringer«. Tegningerne er skitser – ikke bankens rigtige skærm.</p>`;
  else {
    const dele = tb && tb[1];
    del1 = `<h2>Del 1 · Hent filen i ${navn}</h2>${dele ? '' : `<div class="bvboks">⚠️ Vi har ikke fundet en vejledning fra ${navn} til private. Her er de trin, man typisk skal igennem – <b>menuerne kan hedde noget andet</b>. Kig efter »Eksportér«, »Download«, »Gem som fil« eller »Hent posteringer«, eller spørg banken efter »kontobevægelser som CSV-fil«.</div>`}
    ${(dele || BANK_TYPISK).map(([h, trin]) => `<h3>${h}</h3><ol class="bvliste">${trin.map(t => { n++; return `<li value="${n}">${t}</li>` }).join('')}</ol>`).join('')}
    ${tb && tb[2] ? `<p class="bvlille">${tb[2]}</p>` : ''}${dele ? '<p class="bvlille">Trinene er fra bankens egen hjælpeside. Navnene kan være lidt anderledes hos dig.</p>' : ''}`;
  }
  return `${a4 ? `<h1>Hent posteringer fra ${navn} som CSV-fil – og læg dem ind i MadSmart</h1><p class="bvintro">Følg de røde pile og numrene.</p>` : ''}${del1}
   <h2 class="${a4 ? 'ny' : ''}">Del 2 · Læg filen ind i MadSmart</h2>
   <div class="bvboks groen">Har du hentet filen på PC’en, men bruger MadSmart på telefonen? Send filen til dig selv (fx på mail), og gem den på telefonen først. Filen bliver kun læst i appen – den sendes ikke videre.</div>
   ${MS.map(([sc, t]) => fig(k => msSkitse(sc, k), t)).join('')}`;
}
