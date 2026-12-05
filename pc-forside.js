// 🖥️ Forsiden på en bred PC-skærm (5. dec. 2026) – Søren: forsiden »ser fumt ud« på 27" skærm.
// KUN skærme fra 900 px og op – mobilen er uændret. Selve højden på fliserne regnes ud i kobling.js (»Forsiden passer til skærmen«).
(function () {
  var st = document.createElement('style');
  st.textContent = '@media (min-width:900px){' +
    // Centreret, højst 1400 px bred
    '#main:has(> .tiles){max-width:1400px;margin-left:auto;margin-right:auto}' +
    '#main > .tiles{gap:16px}' +
    // Mørk bund på hver flise, så den hvide tekst kan læses på lyse billeder
    '#main > .tiles .tile::before{background:linear-gradient(to top,rgba(0,0,0,.72),rgba(0,0,0,.35) 35%,transparent 65%)}' +
    '#main > .tiles .tile{padding:16px 20px}' +
    'html #main > .tiles .tile .tn{font-size:28px!important;line-height:1.15;text-shadow:0 2px 8px rgba(0,0,0,.6)}' +
    'html #main > .tiles .tile .ti{font-size:17px!important;text-shadow:0 1px 5px rgba(0,0,0,.7);opacity:1}' +
    '.fhero .fh1{font-size:34px;text-shadow:0 2px 8px rgba(0,0,0,.5)}' +
    // ⚙️ Indstillinger som en rigtig knap – samme størrelse som Hjem
    '#nav button[data-p="indstil"]:not(.on){background:var(--card,#fff)!important;border:2px solid var(--line,#e5e7eb)!important;border-radius:18px;box-shadow:0 4px 14px rgba(0,0,0,.10);font-weight:700;color:var(--txt)!important;min-width:110px}' +
    '#nav button[data-p="indstil"]:not(.on):hover{transform:translateY(-1px);box-shadow:0 6px 18px rgba(0,0,0,.14)}' +
    '}';
  document.head.appendChild(st);
})();
