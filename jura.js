// Budget og Mad – regler (vilkår) og privatlivspolitik (version 49)
// Teksten vises én gang ved første start (efter koden) med »Jeg accepterer«,
// og kan altid læses under ⚙️ Indstillinger. Kilder står i kilder.txt.
// Ændres reglerne, så sæt JURA_VERSION én op – så bliver alle spurgt igen.
var JURA_VERSION = 2, JURA_DATO = '4. december 2026';
// Ejerens kontakt. Loven kræver navn og kontakt på den dataansvarlige.
// Udfyld fx 'Søren Jensen, mail: soeren@eksempel.dk'. Tom = kun knappen i appen.
var JURA_KONTAKT = '';
var JURA_KEY = 'madapp-v1-vilkaar';

function juraHvem() {
  return 'Søren (ejeren af appen)' + (JURA_KONTAKT ? ', ' + JURA_KONTAKT : '') +
    '. Du kan altid skrive til Søren under ⚙️ Indstillinger → »Brug for hjælp til appen?«.';
}

function juraVilkaar() {
  return `<h2>📜 Regler for brug</h2>
<p class="muted" style="font-size:15px">Gælder fra ${JURA_DATO} (regler nr. ${JURA_VERSION})</p>
<div style="background:#fff1f2;border:2px solid #fda4af;border-radius:14px;padding:10px 12px;margin:8px 0"><b>⚠️ De vigtigste regler</b><ul style="margin:6px 0 0">
<li>Appen er <b>kun til dig</b>. Du må ikke give appen, linket eller din kode videre til andre.</li>
<li>Du må ikke kopiere appen, lave din egen udgave af den eller sælge den.</li>
<li>Bryder du reglerne, bliver din adgang <b>lukket med det samme</b> – uden varsel.</li>
<li>Søren kan kræve <b>erstatning og betaling</b> efter ophavsretsloven, og kopiering kan blive <b>meldt til politiet</b>. Det er retten, der kan give bøde.</li></ul></div>
<h3>1. Hvad er appen?</h3>
<p>Budget og Mad er en gratis hjælper til budget, opskrifter, madplan og indkøb. Den er lavet af en privatperson, Søren. Der er ingen reklamer, og intet bliver solgt.</p>
<h3>2. Dine ting er dine</h3>
<p>Alt, hvad du skriver i appen, bliver gemt på din egen telefon eller computer. Søren kan ikke se det. Derfor er det også dig, der passer på det: Brug »Gem kopi« en gang imellem. Sletter du appen, browserens data eller mister telefonen, kan dine ting være væk.</p>
<h3>3. Gode råd – ikke en garanti</h3>
<p>Tal, priser, budget og råd i appen er en hjælp, ikke rådgivning fra en bank, læge eller ekspert. Tal fra fotos af bon kan være forkerte. Tjek altid selv, før du bruger penge eller tager en beslutning.</p>
<h3>4. Mad og allergi</h3>
<p>Læs selv varedeklarationen, hvis du har allergi. Tjek holdbarhed, og steg kød og kylling godt igennem. Opskrifterne er forslag.</p>
<h3>5. Andre mennesker i appen</h3>
<p>Kontakter, fødselsdage og billeder af andre må du gemme til dit eget private brug. Vil du dele billeder eller oplysninger om andre, så spørg dem først. Det er dit ansvar, hvad du deler.</p>
<h3>6. Din kode</h3>
<p>Din kode er personlig. Giv den ikke videre. Søren kan slukke en kode, fx hvis den bliver misbrugt eller delt. En kode kan have en slutdato og kan give adgang til kun nogle dele af appen. Søren kan sende beskeder til alle, der bruger appen. Prøv ikke at bryde ind i appen eller serveren.</p>
<h3>7. Appen kan ændre sig</h3>
<p>Appen er gratis og kommer, som den er. Den kan få fejl, blive ændret eller holde op med at virke. Der er ingen garanti for, at den altid virker.</p>
<h3>8. Ansvar</h3>
<p>Appen er en hjemmeside, der kører i telefonens browser – også når du har lagt den på hjemmeskærmen. Den kan ikke ændre telefonens system eller dine andre apps.</p>
<p>Så langt som dansk lov tillader det, er Søren ikke ansvarlig for tab eller skader, der kommer af at bruge appen – fx mistede data, forkerte tal eller priser, penge, beslutninger, skader ved madlavning, problemer med telefon eller computer, eller fejl hos andre tjenester og links.</p>
<p>Det gælder ikke, hvis Søren har gjort skade med vilje eller har været groft uforsigtig, eller hvor loven siger, at ansvar ikke kan fraskrives (fx ved visse personskader).</p>
<h3>9. Andre tjenester</h3>
<p>Nogle knapper åbner andre sider, fx eTilbudsavis, Google Maps og LMS, eller deler via din telefons SMS, mail osv. Der gælder deres egne regler.</p>
<h3>10. Nye regler</h3>
<p>Kommer der nye regler, viser appen dem, og du bliver spurgt igen.</p>
<p>Appen er gratis nu. Kommer den senere til at koste penge, får du besked først, og der kommer nye regler. Du betaler aldrig noget uden selv at have sagt ja til det.</p>
<h3>11. Alder</h3>
<p>Er du under 18, så vis gerne reglerne til en forælder.</p>
<h3>12. Appen tilhører Søren</h3>
<p>Appen, teksterne, opskrifterne og appens udseende må ikke kopieres, efterlignes, sælges eller lægges ud et andet sted uden Sørens lov. Du må heller ikke tage skærmbilleder, fotos eller film af appen og sende dem til andre. Undtagelser: Du må sende skærmbilleder til Søren, når du skal have hjælp, og du må bruge appens egne »Del«-knapper. Fotos er fra Unsplash og bruges efter deres regler. Dine egne ting i appen er dine.</p>
<p><b>Hvis reglerne bliver brudt:</b> Giver du din kode videre, sender billeder af appen til andre, kopierer eller sælger appen eller prøver at bryde ind, kan Søren slukke din kode med det samme og uden varsel. Søren kan også kræve at få dækket et tab, han kan vise, og ved kopiering af appen kræve betaling og erstatning efter ophavsretsloven.</p>
<p><b>Appen må ikke gives videre:</b> Du må ikke sende linket til appen, din kode eller en kopi af appens filer til andre. Vil en anden have appen, skal de selv spørge Søren og få deres egen kode.</p>
<p><b>Ulovlig kopiering:</b> Appen er beskyttet af ophavsretsloven. Kopierer eller deler man den uden lov, kan Søren kræve et rimeligt vederlag og erstatning for sit tab (ophavsretslovens § 83), og han kan melde det til politiet. Bøde eller anden straf bliver i så fald afgjort af retten (ophavsretslovens § 76).</p>
<h3>13. Lov</h3>
<p>Dansk lov gælder. Har du et problem, så skriv til Søren først – så finder vi som regel en løsning.</p>`;
}

function juraPrivat() {
  return `<h2>🔒 Privatliv – hvad sker der med dine data?</h2>
<p class="muted" style="font-size:15px">Gælder fra ${JURA_DATO}</p>
<h3>Kort fortalt</h3>
<ul><li>Det, du skriver i appen, bliver på din egen telefon. Søren kan ikke se det.</li>
<li>Kun din kode bliver tjekket på en server.</li>
<li>Ingen reklamer og ingen sporing. Brugsstatistik kun, hvis du selv siger ja.</li></ul>
<h3>Hvem står for appen?</h3>
<p>${juraHvem()}</p>
<h3>Det, der bliver på din telefon</h3>
<p>Budget, opskrifter, madplan, indkøb, billeder, indstillinger og fejl-log bliver gemt i browserens lager på din telefon. Søren har ikke adgang. Det bliver kun sendt videre, hvis du selv trykker »Del«, »Gem kopi«, »Skriv til Søren« eller »Send fejlrapport« – og du ser altid først, hvad der sendes.</p>
<p>Appen bruger ikke cookies til sporing eller reklamer. Den gemmer kun det på telefonen, som skal til for, at appen virker.</p>
<h3>Det, der bliver sendt ud</h3>
<ul>
<li><b>Din kode (Supabase):</b> Når du logger ind, sendes koden til Supabase (server i EU, Irland), som svarer ja eller nej. På serveren står kun koderne, det navn Søren har givet koden, og om den er tændt. Formålet er, at kun folk med en kode kan bruge appen. Koden gemmes, til Søren sletter den. Som alle servere ser Supabase din IP-adresse, og deres netværk (Cloudflare) sætter en kort teknisk cookie for at stoppe angreb.</li>
<li><b>Selve appen (GitHub Pages):</b> Appen hentes fra GitHub. GitHub ser din IP-adresse, som alle hjemmesider gør.</li>
<li><b>Foto af bon og opskrift:</b> Når du bruger det første gang, henter appen gratis hjælpeprogrammer fra nettet (bl.a. jsDelivr). Selve billederne bliver behandlet på din telefon og bliver ikke sendt ud.</li>
<li><b>Links:</b> Trykker du på »Kort«, tilbud eller lignende, åbnes en anden side (fx Google Maps eller eTilbudsavis), og den får det, du søger på.</li>
</ul>
<h3>Brugsstatistik – kun hvis du siger ja</h3>
<p>Siger du ja, sender appen tal om, <i>hvor meget</i> du bruger den – aldrig <i>hvad</i> du skriver. Det er: hvilke dage du har brugt appen, hvor mange gange du åbner den, hvor mange minutter, og hvilke dele du bruger, og hvor mange gange du åbner dem (fx Budget eller Opskrifter). Tallene hører til din kode, så Søren kan se dem ud for det navn, koden har.</p>
<ul><li><b>Formål:</b> at gøre appen bedre og se, hvad der bliver brugt.</li>
<li><b>Grundlag:</b> dit samtykke (GDPR art. 6, stk. 1, litra a, og cookiereglerne). Siger du nej, virker appen præcis lige så godt.</li>
<li><b>Hvor:</b> Supabase, server i EU (Irland).</li>
<li><b>Hvor længe:</b> til du siger nej igen, din kode bliver slettet, eller du beder Søren slette det.</li>
<li><b>Fortryd:</b> Du kan altid slå det fra under ⚙️ Indstillinger → Regler og privatliv. Så sendes der ikke mere.</li>
<li>Er du under 15 år, skal en forælder sige ja for dig.</li></ul>
<h3>Andre mennesker i appen</h3>
<p>Kontakter og billeder af andre ligger kun på din telefon. Persondataloven (GDPR) gælder ikke for rent private ting, du gemmer for dig selv. Deler du dem med andre, er det dit ansvar at have lov.</p>
<h3>Dine rettigheder</h3>
<p>Du kan spørge Søren, hvad der står om dig på serveren (din kode og dens navn), få det rettet eller slettet. Dine egne data på telefonen sletter du selv: slet appen fra hjemmeskærmen og ryd browserens data for siden.</p>
<p>Er du utilfreds, kan du klage til Datatilsynet (datatilsynet.dk).</p>`;
}

// Lille, venlig boks første gang (efter koden)
function juraAccepteret() {
  try { var a = JSON.parse(localStorage.getItem(JURA_KEY) || 'null'); return a && a.v >= JURA_VERSION ? a : null } catch (e) { return null }
}
function juraVisFoersteGang() {
  if (juraAccepteret() || document.getElementById('jurabox')) return;
  // Først når koden er skrevet (login-vinduet er lukket)
  var li = document.getElementById('logind');
  if (li && li.open) { setTimeout(juraVisFoersteGang, 600); return }
  var b = document.createElement('div'); b.id = 'jurabox';
  b.style.cssText = 'position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:16px';
  b.innerHTML = `<div style="background:var(--card);color:var(--txt);border-radius:26px;padding:22px;max-width:460px;width:100%;max-height:90vh;overflow:auto;box-shadow:var(--skygge)">
  <div style="font-size:40px;text-align:center">👋</div>
  <h2 style="text-align:center;margin:6px 0 12px">Velkommen til Budget og Mad</h2>
  <ul style="padding-left:20px;line-height:1.5;margin:0 0 12px">
   <li>Appen er gratis og uden reklamer.</li>
   <li>Det, du skriver, bliver på din egen telefon. Ingen andre kan se det.</li>
   <li>Råd om penge og mad er gode råd – tjek selv, hvis du er i tvivl.</li>
   <li>Appen kommer, som den er. Husk »Gem kopi« en gang imellem.</li>
  </ul>
  <label style="display:flex;gap:10px;align-items:flex-start;background:var(--felt);border-radius:14px;padding:12px;margin-bottom:10px;font-size:15px;cursor:pointer"><input type="checkbox" id="jurastat" style="width:22px;height:22px;flex:none;margin:0"><span>Søren må gerne se, <b>hvor meget</b> jeg bruger appen – ikke hvad jeg skriver. <span class="muted">(Frivilligt. Under 15 år: spørg en forælder.)</span></span></label>
  <button class="l" style="width:100%;margin-bottom:10px" onclick="juraVis('alt')">📜 Læs alle regler</button>
  <button class="b" style="width:100%;font-size:19px;padding:14px" onclick="juraAccepter()">✅ Jeg accepterer</button>
  <p class="muted" style="font-size:15px;text-align:center;margin:10px 0 0">Du kan altid læse reglerne igen under ⚙️ Indstillinger.</p></div>`;
  document.body.appendChild(b);
}
function juraAccepter() {
  try { localStorage.setItem(JURA_KEY, JSON.stringify({ v: JURA_VERSION, dato: new Date().toISOString() })) } catch (e) {}
  var cb = document.getElementById('jurastat'); if (cb) juraSaetStatistik(cb.checked, true);
  var b = document.getElementById('jurabox'); if (b) b.remove();
  if (typeof toast === 'function') toast('Tak – god fornøjelse 🎉');
}
// Viser hele teksten. hvad = 'regler' | 'privat' | 'alt'
function juraVis(hvad) {
  var t = hvad === 'regler' ? juraVilkaar() : hvad === 'privat' ? juraPrivat() : juraVilkaar() + '<hr style="margin:20px 0;border:0;border-top:1px solid var(--line)">' + juraPrivat();
  var o = document.createElement('div'); o.id = 'juratekst';
  o.style.cssText = 'position:fixed;inset:0;z-index:9500;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:12px';
  o.innerHTML = '<div style="background:var(--card);color:var(--txt);border-radius:22px;padding:18px;max-width:640px;width:100%;max-height:92vh;overflow:auto;line-height:1.5">' + t +
    '<button class="b" style="width:100%;margin-top:14px" onclick="this.closest(\'#juratekst\').remove()">Luk</button></div>';
  // Åbent vindue (fx Indstillinger) ligger øverst – læg teksten inde i det
  var d = document.querySelector('dialog[open]');
  (d || document.body).appendChild(o);
}
// Afsnit under ⚙️ Indstillinger
function juraIndstil() {
  var a = juraAccepteret();
  return `<h3>📜 Regler og privatliv</h3>
  <div class="row"><button class="l" style="flex:1" onclick="juraVis('regler')">📜 Regler for brug</button><button class="l" style="flex:1" onclick="juraVis('privat')">🔒 Privatliv</button></div>
  <p class="muted" style="font-size:15px">${a ? 'Du accepterede reglerne den ' + new Date(a.dato).toLocaleDateString('da-DK') + '.' : 'Du har ikke accepteret reglerne endnu.'}</p>
  <p style="margin:10px 0 4px"><b>📊 Må Søren se, hvor meget du bruger appen?</b><br><span class="muted" style="font-size:15px">Kun hvor meget – aldrig hvad du skriver.</span></p>
  <div class="chips"><button class="chip ${juraStatistikOK() ? 'on' : ''}" onclick="juraSaetStatistik(true)">Ja</button><button class="chip ${juraStatistikOK() ? '' : 'on'}" onclick="juraSaetStatistik(false)">Nej</button></div>`;
}
// Brugsstatistik: KUN når brugeren selv har sagt ja (samtykke). Koden, der sender tal, SKAL spørge juraStatistikOK() først.
var JURA_STAT_KEY = 'madapp-v1-statistik';
function juraStatistikOK() { try { var s = JSON.parse(localStorage.getItem(JURA_STAT_KEY) || 'null'); return !!(s && s.ja) } catch (e) { return false } }
function juraSaetStatistik(ja, stille) {
  try { localStorage.setItem(JURA_STAT_KEY, JSON.stringify({ ja: !!ja, dato: new Date().toISOString() })) } catch (e) {}
  if (!stille) { if (typeof toast === 'function') toast(ja ? 'Tak – brugsstatistik er slået til' : 'Brugsstatistik er slået fra'); if (typeof visIndstillinger === 'function') visIndstillinger() }
}
