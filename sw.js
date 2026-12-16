// Budget og Mad – gemmer appen på telefonen, så den virker uden internet.
// Sikre opdateringer: en ny version bliver først brugt, når brugeren selv trykker »Opdater«.
// Har den nye version fejl, bliver den ikke taget i brug, og appen kører videre på den gamle.
const VERSION = 280;
const CACHE = 'bom-v' + VERSION;
const META = 'bom-meta';
// Version 10: kun selve appen hentes ved en opdatering (lille og hurtig). Billeder hentes, når de vises, og gemmes i FOTOCACHE.
const FOTOCACHE = 'bom-foto';
const FILER = ['./', './index.html', './rejse-app.html', './stegeur.html', './koeleskab.html', './qr-kode.js', './opskrifter.js', './motion.js', './spil.js', './budget2.js', './jura.js', './kode-vagt.js', './styring.js', './manifest.json', './version.json', './ikoner/ikon-180.png', './ikoner/ikon-192.png', './ikoner/ikon-512.png', './kalender-sjov.js', './kobling.js', './budget-ny.js', './kodelaas.js', './budget.html', './lager.js', './kalender-stil.js', './kalender-smart.js', './kontakter-plus.js', './sikkerhed.js', './offline.js', './backup.js', './stille.js', './egne-fotos.js', './fotoregel.js', './tilbage-bund.js', './pc-forside.js', './forside-apps.js', './kage-tegninger.js', './indkob-liste.js', './flag.js', './bank-tegninger.js', './bank-hjaelp.js', './bank-vejledning.html', './fotos/budget.jpg', './fotos/opskrifter.jpg', './fotos/madplan.jpg', './fotos/indkob.jpg', './fotos/top/lavendel.jpg'];

async function hentAktiv() {
  const m = await caches.open(META);
  const r = await m.match('aktiv');
  return r ? r.text() : CACHE;
}
async function saetAktiv(navn) {
  const m = await caches.open(META);
  await m.put('aktiv', new Response(navn));
}

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    try {
      // Version 275: hver fil hentes med »?v=VERSION«, så hverken telefonen eller GitHubs mellemlager kan give en gammel kopi.
      // (Før kunne en gammel kopi få SHA-256-tjekket til at fejle lige efter en udgivelse – og så blev opdateringen væk.)
      await Promise.all(FILER.map(async u => {
        const r = await fetch(u + (u.includes('?') ? '&' : '?') + 'v=' + VERSION, { cache: 'no-store' });
        if (!r.ok) throw new Error('Kunne ikke hente ' + u + ' (' + r.status + ')');
        await c.put(u, r);
      }));
      // Tjek at den nye version er hel, før den må bruges
      const side = await (await c.match('./index.html')).text();
      if (!side.includes('BOM-APP-OK') || !side.includes('</html>')) throw new Error('index.html er ikke hel');
      JSON.parse(await (await c.match('./manifest.json')).text());
      const ops = await (await c.match('./opskrifter.js')).text();
      if (!ops.includes('STD_OPSKRIFTER') || !ops.trim().endsWith(';')) throw new Error('opskrifter.js er ikke hel');
      new Function(ops); // stopper, hvis der er stavefejl i koden
      new Function(await (await c.match('./budget2.js')).text()); // version 57: også budget2.js
      const scripts = [...side.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x => x[1]);
      scripts.forEach(s => new Function(s));
      const v = await (await fetch('./version.json?t=' + Date.now(), { cache: 'no-store' })).json(); // altid den nyeste (GitHub kan gemme den gamle i op til 10 min)
      if (!(v.version >= VERSION)) throw new Error('version.json passer ikke');
      // Sikkerhedstjek af opdateringen (SHA-256): hver fil skal passe med listen i version.json, ellers bruges den IKKE.
      if (!v.tjek || typeof v.tjek !== 'object') throw new Error('Opdateringen mangler sin tjek-liste (SHA-256).');
      for (const [sti, sum] of Object.entries(v.tjek)) {
        const r = await c.match('./' + sti); if (!r) throw new Error('Filen ' + sti + ' mangler i opdateringen.');
        const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer()))].map(x => x.toString(16).padStart(2, '0')).join('');
        if (h !== sum) throw new Error('Filen ' + sti + ' passer ikke med tjek-listen.');
      }
    } catch (fejl) {
      await caches.delete(CACHE);
      // Sig det til appen – men først hvis fejlen har varet over 20 min (GitHub kan være lidt om at sende alle nye filer ud)
      try {
        const m = await caches.open(META), k = 'tjekfejl-' + VERSION, f = await m.match(k); let foerst = f ? +(await f.text()) : 0;
        if (!foerst) { foerst = Date.now(); await m.put(k, new Response(String(foerst))) }
        if (Date.now() - foerst > 20 * 60000) (await self.clients.matchAll({includeUncontrolled: true})).forEach(cl => cl.postMessage({type: 'opdatering-spaerret', grund: String(fejl && fejl.message || fejl)}));
      } catch (x) {}
      throw fejl; // installationen stoppes – den gamle version bliver
    }
    // Version 275: den nye version tages i brug med det samme, når den er hentet og tjekket (SHA-256) ovenfor.
    // Siden skifter selv over (index.html: brugNyVersion) – men aldrig midt i, at man skriver.
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const navne = (await caches.keys()).filter(n => /^bom-v\d+$/.test(n)).sort((a, b) => +b.slice(5) - +a.slice(5));
    // Behold den nye og den forrige version (til at gå tilbage), slet ældre
    const forrige = navne.find(n => n !== CACHE);
    for (const n of navne) if (n !== CACHE && n !== forrige) await caches.delete(n);
    await saetAktiv(CACHE);
    await self.clients.claim();
    sparkGamleSider(); // venter ikke på den – ellers ville appen stå stille i 3 sekunder, mens den skifter
  })());
});
// Version 275: sig til de åbne sider, at den nye version er klar. Sider fra før version 275 kender ikke beskeden
// og svarer ikke – de bliver genindlæst her, hvis de er fremme på skærmen (det var dem, der sad fast på den gamle version).
async function sparkGamleSider() {
  try {
    const vinduer = await self.clients.matchAll({ type: 'window' });
    KVIT.clear();
    vinduer.forEach(cl => cl.postMessage({ type: 'ny-version', version: VERSION }));
    await new Promise(r => setTimeout(r, 3000));
    for (const cl of vinduer) if (!KVIT.has(cl.id) && cl.visibilityState === 'visible') { try { await cl.navigate(cl.url) } catch (x) {} }
  } catch (x) {}
}
const KVIT = new Set();

self.addEventListener('message', e => {
  if (e.data && e.data.type === 'ny-version-ok' && e.source) { KVIT.add(e.source.id); return }
  if (e.data === 'OPDATER') self.skipWaiting();
  if (e.data === 'TILBAGE') e.waitUntil((async () => {
    const forrige = (await caches.keys()).filter(n => /^bom-v\d+$/.test(n) && n !== CACHE).sort((a, b) => +b.slice(5) - +a.slice(5))[0];
    if (forrige) await saetAktiv(forrige);
  })());
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (u.pathname.endsWith('/version.json') || u.pathname.endsWith('/sw.js')) return; // altid frisk
    e.respondWith((async () => {
      const c = await caches.open(await hentAktiv());
      const h = await c.match(e.request, { ignoreSearch: true });
      if (h) return h;
      // Uden net: brug det, der er gemt – og fald aldrig bare om (version 242)
      const g = await caches.match(e.request, { ignoreSearch: true });
      if (g) return g;
      try {
        const r = await fetch(e.request);
        if (r.ok && /\/(fotos|vejledning|ikoner)\//.test(u.pathname)) { const k = r.clone(); e.waitUntil(caches.open(FOTOCACHE).then(f => f.put(e.request, k)).catch(() => {})); }
        return r;
      } catch (fejl) {
        if (e.request.mode === 'navigate') { const i = await c.match('./index.html'); if (i) return i; }
        if (/\.(jpe?g|png|webp|gif)$/i.test(u.pathname)) return new Response(Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII='), x => x.charCodeAt(0)), { headers: { 'Content-Type': 'image/png' } });
        throw fejl;
      }
    })());
  } else if (u.hostname === 'cdn.jsdelivr.net' || u.hostname.endsWith('tessdata.projectnaptha.com') || u.hostname === 'storage.googleapis.com' || u.hostname === 'tfhub.dev' || u.hostname === 'www.kaggle.com') {
    e.respondWith(caches.match(e.request).then(h => h || fetch(e.request).then(r => {
      const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); return r;
    })));
  }
});
