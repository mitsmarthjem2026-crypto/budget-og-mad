// ‹ Tilbage nederst (5. dec. 2026) – Sørens ønske: »Der mangler en tilbage-knap forneden alle steder i begge apps.«
// Ét sted for det hele: Når en side eller et vindue bliver tegnet, kommer der en stor »‹ Tilbage« nederst.
// Den gør PRÆCIS det samme som knappen øverst (den trykker på den). Ikke på forsiden.
(function () {
  var TXT = '‹ Tilbage';
  function lav(cls, klik) {
    var w = document.createElement('div'); w.className = 'bundtilbage ' + cls;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'tilbagek bundk'; b.textContent = TXT;
    b.onclick = function (e) { e.preventDefault(); e.stopPropagation(); klik() };
    w.appendChild(b); return w;
  }
  // ---------- Sider ----------
  function side_() { try { return typeof side === 'string' ? side : 'forside' } catch (x) { return 'forside' } }
  function sideTilbage() {
    var top = document.querySelector('#main .tilbagebar .tilbagek');
    if (top) top.click(); else if (typeof gaaTil === 'function') gaaTil('forside');
  }
  function saetSide() {
    var m = document.getElementById('main'); if (!m) return;
    var har = m.querySelector(':scope > .bundside');
    if (side_() === 'forside') { if (har) har.remove(); return }
    if (har && m.lastElementChild === har) return;
    if (har) har.remove();
    m.appendChild(lav('bundside', sideTilbage));
  }
  // ---------- Vinduer (dialoger) ----------
  function dlgTilbage() {
    var top = document.querySelector('#dlgin .dlgtilbage');
    if (top) top.click(); else { var d = document.getElementById('dlg'); if (d && d.open) d.close() }
  }
  function saetDlg() {
    var d = document.getElementById('dlg'), ind = document.getElementById('dlgin'); if (!d || !ind) return;
    var har = ind.querySelector(':scope > .bunddlg');
    if (!d.open) return;
    if (har && ind.lastElementChild === har) return;
    if (har) har.remove();
    ind.appendChild(lav('bunddlg', dlgTilbage));
  }
  function start() {
    var m = document.getElementById('main'), d = document.getElementById('dlg'), ind = document.getElementById('dlgin');
    if (m) new MutationObserver(saetSide).observe(m, { childList: true });
    if (ind) new MutationObserver(saetDlg).observe(ind, { childList: true });
    if (d) new MutationObserver(saetDlg).observe(d, { attributes: true, attributeFilter: ['open'] });
    saetSide(); saetDlg();
  }
  var st = document.createElement('style');
  st.textContent = '.bundtilbage{margin:18px auto calc(8px + env(safe-area-inset-bottom,0px));clear:both;max-width:640px}' +
    '.bundtilbage .bundk{display:flex!important;width:100%;min-height:52px;justify-content:center;margin:0!important;font-size:18px}' +
    '#dlgin .bundtilbage{position:static}';
  document.head.appendChild(st);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
