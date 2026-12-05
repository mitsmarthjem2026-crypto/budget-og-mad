// Budget og Mad – Kontakter plus (version 235, 5. dec. 2026)
// • Bryllupsdag og andre mærkedage pr. person – vises i kalenderen hvert år med antal år.
// • Import af egne kontakter: vCard (.vcf, fx fra iPhone) og CSV fra Google Kontakter – med vejledning.
// • »Mig«-kort øverst i Kontakter (egne mailadresser m.m.) – gemmes for sig ('madapp-v1-mig'), kun på denne enhed.
// • 🔒 Mine private noter: låst med egen PIN, krypteret på enheden (AES-GCM, nøgle fra PBKDF2 med 310.000 runder).
//   Kun den krypterede tekst gemmes ('madapp-v1-boks'). Sendes aldrig nogen steder hen. Glemt PIN = noterne kan ikke åbnes.
// Kontakter er andre menneskers oplysninger: appen henter aldrig noget om dem fra internettet.
(function () {
  if (typeof KO !== 'function' || typeof kontaktSide !== 'function' || typeof dagensTing !== 'function') return;
  const e = s => (typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])));
  const MIGKEY = 'madapp-v1-mig', BOKS = 'madapp-v1-boks';
  const MDR = ['januar', 'februar', 'marts', 'april', 'maj', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'december'];
  const datoTekst = d => { if (!d) return ''; const [y, m, dd] = d.split('-'); return +dd + '. ' + MDR[+m - 1] + (y && y !== '0000' ? ' ' + y : '') };

  // ---------- Bryllupsdag og mærkedage i formularen ----------
  const datoFelt = (pre, v) => { const p = (v || '').split('-'); return `<div class="row"><select id="${pre}_dd"><option value="">Dag</option>${Array.from({length: 31}, (_, i) => `<option ${+p[2] === i + 1 ? 'selected' : ''}>${i + 1}</option>`).join('')}</select><select id="${pre}_mm" style="flex:1"><option value="">Måned</option>${MDR.map((m, i) => `<option value="${i + 1}" ${+p[1] === i + 1 ? 'selected' : ''}>${m}</option>`).join('')}</select><input id="${pre}_yy" inputmode="numeric" maxlength="4" placeholder="År" style="width:80px" value="${p[0] && p[0] !== '0000' ? p[0] : ''}"></div>` };
  const lesDato = pre => { const g = i => (document.getElementById(i) || {}).value || ''; const d = g(pre + '_dd'), m = g(pre + '_mm'), y = g(pre + '_yy').trim(); return d && m ? (/^\d{4}$/.test(y) ? y : '0000') + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0') : '' };
  const mdRaekke = (x, i) => `<div class="kmdr" style="background:var(--felt);border-radius:12px;padding:8px;margin:6px 0"><input class="kmdnavn" value="${e(x ? x.navn : '')}" placeholder="Fx Navnedag, Dødsdag, Forlovelse" style="width:100%;margin-bottom:6px">${datoFelt('kmd' + i, x ? x.dato : '')}</div>`;
  const orgRet = retKontakt;
  retKontakt = function (kid) {
    orgRet.apply(this, arguments);
    const k = kid ? KO().find(x => x.id === kid) : null, md = (k && k.maerkedage) || [];
    const noter = [...dlgin.querySelectorAll('label')].find(l => /Noter om personen/.test(l.textContent)); if (!noter) return;
    noter.insertAdjacentHTML('beforebegin', `<label>💍 Bryllupsdag (året kan stå tomt)</label>${datoFelt('ko_bryl', k && k.bryllup)}
      <label>📅 Andre mærkedage</label><div id="ko_md">${md.map(mdRaekke).join('')}</div>
      <button type="button" class="l" style="width:100%;margin-top:6px" onclick="kMdTilfoj()">➕ Tilføj en mærkedag</button>`);
  };
  window.kMdTilfoj = () => { const b = document.getElementById('ko_md'); b.insertAdjacentHTML('beforeend', mdRaekke(null, b.children.length + '_' + Date.now() % 1000)); b.lastElementChild.querySelector('input').focus() };
  const orgGem = gemKontakt;
  gemKontakt = function (kid) {
    const navn = ((document.getElementById('ko_navn') || {}).value || '').trim(), bryl = lesDato('ko_bryl');
    const md = [...document.querySelectorAll('#ko_md .kmdr')].map(r => { const pre = r.querySelector('select').id.replace(/_dd$/, ''); return {navn: r.querySelector('.kmdnavn').value.trim(), dato: lesDato(pre)} }).filter(x => x.navn && x.dato);
    const foer = KO().length; orgGem.apply(this, arguments);
    const k = kid ? KO().find(x => x.id === kid) : (KO().length > foer ? KO()[KO().length - 1] : null);
    if (k && k.navn === navn) { k.bryllup = bryl; k.maerkedage = md; try { save() } catch (x) {} if (dlg.open && typeof visKontakt === 'function') visKontakt(k.id) }
  };
  const orgVis = visKontakt;
  visKontakt = function (kid) {
    orgVis.apply(this, arguments);
    const k = KO().find(x => x.id === kid); if (!k || !(k.bryllup || (k.maerkedage || []).length)) return;
    const ul = dlgin.querySelector('ul.list'); const li = [...(k.bryllup ? [['💍', 'Bryllupsdag', k.bryllup]] : []), ...(k.maerkedage || []).map(x => ['📅', x.navn, x.dato])].map(([i, n, d]) => `<li><span class="ktid">${i}</span><span class="n"><span class="muted">${e(n)}</span><br>${e(datoTekst(d))}</span></li>`).join('');
    if (ul) ul.insertAdjacentHTML('beforeend', li);
  };

  // ---------- I kalenderen hvert år ----------
  const orgDT = dagensTing;
  dagensTing = function (ds) {
    const t = orgDT(ds), md = ds.slice(5), aar = +ds.slice(0, 4);
    KO().forEach(k => {
      const add = (navn, dato, emo) => { if (!dato || dato.slice(5) !== md) return; const y = +dato.slice(0, 4), n = y > 1000 && y <= aar ? aar - y : null; t.push({t: 'a', kmd: 1, x: {id: 'kmd-' + k.id + navn, titel: `${emo} ${k.navn}: ${navn}${n ? ' (' + n + ' år)' : ''}`, kontakt: k.id}}) };
      add('Bryllupsdag', k.bryllup, '💍'); (k.maerkedage || []).forEach(x => add(x.navn, x.dato, '📅'));
    });
    return t;
  };
  if (typeof kTingLi === 'function') {
    const orgLi = kTingLi;
    kTingLi = function (z, ds) { if (z && z.kmd) return `<li class="kting" style="cursor:pointer" onclick="window._kfane='kon';vis();visKontakt('${z.x.kontakt}')"><span class="ktid" style="font-size:24px">${e(z.x.titel.split(' ')[0])}</span><span class="n"><b>${e(z.x.titel.slice(z.x.titel.indexOf(' ') + 1))}</b>${ds ? `<br><span class="muted">${e(datoTekst(ds))}</span>` : ''}</span></li>`; return orgLi.apply(this, arguments) };
  }

  // ---------- Import: vCard og Google CSV ----------
  function vcf(tekst) {
    const linjer = tekst.replace(/\r\n[ \t]/g, '').replace(/\n[ \t]/g, '').split(/\r?\n/), ud = []; let k = null; const lab = {};
    const ren = v => v.replace(/\\n/gi, '\n').replace(/\\,/g, ',').replace(/\\;/g, ';').trim();
    const dato = v => { v = v.replace(/T.*$/, '').trim(); let m; if ((m = v.match(/^(\d{4})-?(\d{2})-?(\d{2})$/))) return (m[1] === '1604' ? '0000' : m[1]) + '-' + m[2] + '-' + m[3]; if ((m = v.match(/^--(\d{2})-?(\d{2})$/))) return '0000-' + m[1] + '-' + m[2]; return '' };
    linjer.forEach(l => {
      const i = l.indexOf(':'); if (i < 0) return; let nk = l.slice(0, i), v = l.slice(i + 1); const grp = (nk.match(/^(item\d+)\./i) || [])[1]; nk = nk.replace(/^item\d+\./i, ''); const [navn, ...par] = nk.split(';'), N = navn.toUpperCase(), P = par.join(';').toUpperCase();
      if (N === 'BEGIN') { k = {navn: '', tlfer: [], adresser: [], mail: '', mails: [], fodsel: '', bryllup: '', maerkedage: [], noter: '', _d: {}}; return }
      if (!k) return;
      if (N === 'END') { Object.entries(k._d).forEach(([g, d]) => { const lb = (lab[g] || '').replace(/_\$!<|>!\$_/g, ''); if (/anniversary|bryllup/i.test(lb)) k.bryllup = k.bryllup || d; else k.maerkedage.push({navn: lb || 'Mærkedag', dato: d}) }); delete k._d; k.mail = k.mails[0] || ''; if (k.navn) ud.push(k); k = null; return }
      if (N === 'FN') k.navn = ren(v);
      else if (N === 'N' && !k.navn) k.navn = ren(v.split(';').slice(0, 2).reverse().join(' '));
      else if (N === 'TEL') k.tlfer.push({type: /CELL|MOBIL/.test(P) ? 'Mobil' : /WORK/.test(P) ? 'Arbejde' : /HOME/.test(P) ? 'Hjem' : 'Mobil', nr: ren(v)});
      else if (N === 'EMAIL') k.mails.push(ren(v));
      else if (N === 'ADR') { const a = v.split(';').map(ren); const t = [a[2], [a[5], a[3]].filter(Boolean).join(' '), a[6]].filter(Boolean).join(', '); if (t) k.adresser.push({type: /WORK/.test(P) ? 'Arbejde' : 'Hjem', tekst: t}) }
      else if (N === 'BDAY') k.fodsel = dato(v);
      else if (N === 'ANNIVERSARY' || N === 'X-ANNIVERSARY') k.bryllup = dato(v);
      else if (N === 'X-ABDATE' && grp) k._d[grp] = dato(v);
      else if (N === 'X-ABLABEL' && grp) lab[grp] = ren(v);
      else if (N === 'NOTE') k.noter = ren(v);
    });
    return ud;
  }
  function csvRaekker(t) { const r = [], f = []; let c = '', q = false; for (let i = 0; i < t.length; i++) { const ch = t[i]; if (q) { if (ch === '"' && t[i + 1] === '"') { c += '"'; i++ } else if (ch === '"') q = false; else c += ch } else if (ch === '"') q = true; else if (ch === ',') { f.push(c); c = '' } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; f.push(c); r.push(f.splice(0)); c = '' } else c += ch } if (c || f.length) { f.push(c); r.push(f) } return r.filter(x => x.some(v => v.trim())) }
  function googleCsv(t) {
    const r = csvRaekker(t.replace(/^﻿/, '')); if (r.length < 2) return []; const h = r[0].map(x => x.trim().toLowerCase()), g = (row, n) => { const i = h.indexOf(n); return i >= 0 ? (row[i] || '').trim() : '' };
    const dato = v => { let m; if ((m = v.match(/^(\d{4})-(\d{2})-(\d{2})/))) return m[1] + '-' + m[2] + '-' + m[3]; if ((m = v.match(/^--(\d{2})-(\d{2})/))) return '0000-' + m[1] + '-' + m[2]; if ((m = v.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})$/))) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0'); return '' };
    return r.slice(1).map(row => {
      const navn = g(row, 'name') || [g(row, 'first name') || g(row, 'given name'), g(row, 'middle name') || g(row, 'additional name'), g(row, 'last name') || g(row, 'family name')].filter(Boolean).join(' ');
      const k = {navn, tlfer: [], adresser: [], mails: [], fodsel: dato(g(row, 'birthday')), bryllup: '', maerkedage: [], noter: g(row, 'notes')};
      for (let i = 1; i <= 6; i++) {
        const tv = g(row, `phone ${i} - value`); if (tv) tv.split(' ::: ').forEach(nr => k.tlfer.push({type: /work/i.test(g(row, `phone ${i} - label`) || g(row, `phone ${i} - type`)) ? 'Arbejde' : /home/i.test(g(row, `phone ${i} - label`) || g(row, `phone ${i} - type`)) ? 'Hjem' : 'Mobil', nr}));
        const mv = g(row, `e-mail ${i} - value`); if (mv) mv.split(' ::: ').forEach(m => k.mails.push(m));
        const av = g(row, `address ${i} - formatted`); if (av) k.adresser.push({type: /work/i.test(g(row, `address ${i} - label`) || g(row, `address ${i} - type`)) ? 'Arbejde' : 'Hjem', tekst: av.replace(/\s*\n\s*/g, ', ')});
        const ev = dato(g(row, `event ${i} - value`)), el = g(row, `event ${i} - label`) || g(row, `event ${i} - type`); if (ev) { if (/anniversary|bryllup/i.test(el)) k.bryllup = ev; else k.maerkedage.push({navn: el || 'Mærkedag', dato: ev}) }
      }
      k.mail = k.mails[0] || ''; return k;
    }).filter(k => k.navn);
  }
  let importListe = [];
  window.kImporter = function () {
    dlgin.innerHTML = `<h2>📥 Hent dine kontakter ind</h2>
     <p class="muted" style="margin-top:-6px">Vælg en fil med kontakter. Den bliver kun læst her på din enhed – intet sendes nogen steder hen. Du ser listen, før noget gemmes.</p>
     <label class="b" style="display:block;text-align:center;cursor:pointer;font-size:18px;padding:14px">📂 Vælg fil (.vcf eller .csv)<input type="file" accept=".vcf,.vcard,.csv,text/vcard,text/csv" hidden onchange="kImportFil(this)"></label>
     ${kGuide()}
     <button class="l" style="width:100%;margin-top:10px" onclick="dlg.close()">Luk</button>`;
    if (typeof kDlg === 'function') kDlg(); else dlg.showModal();
  };
  window.kImportFil = function (inp) {
    const f = inp.files && inp.files[0]; if (!f) return; const r = new FileReader();
    r.onload = () => {
      const t = String(r.result || ''); let l = /BEGIN:VCARD/i.test(t) ? vcf(t) : googleCsv(t);
      if (!l.length) { alert('Der var ingen kontakter i filen. Vælg en .vcf-fil (vCard) eller en CSV-fil fra Google Kontakter.'); return }
      importListe = l.map(k => { const f = KO().find(x => x.navn.trim().toLowerCase() === k.navn.trim().toLowerCase()); return {...k, findes: !!f, valgt: true} });
      kImportVis();
    };
    r.readAsText(f);
  };
  function kImportVis() {
    const n = importListe.filter(x => x.valgt).length;
    dlgin.innerHTML = `<h2>📥 ${importListe.length} kontakter fundet</h2><p class="muted" style="margin-top:-6px">Fjern fluebenet ved dem, du ikke vil have med. Findes personen allerede, bliver kun det, der mangler, tilføjet – intet bliver overskrevet.</p>
     <div class="row"><button class="l" onclick="kImpAlle(1)">Vælg alle</button><button class="l" onclick="kImpAlle(0)">Vælg ingen</button></div>
     <div style="max-height:50vh;overflow:auto;margin-top:8px">${importListe.map((k, i) => `<label class="row" style="margin:6px 0;gap:8px;flex-wrap:nowrap;font-weight:400;cursor:pointer"><input type="checkbox" ${k.valgt ? 'checked' : ''} onchange="kImpSaet(${i},this.checked)" style="width:22px;height:22px;flex:none"><span style="flex:1;min-width:0"><b>${e(k.navn)}</b>${k.findes ? ' <span class="muted">(findes – udfyldes)</span>' : ''}<br><span class="muted" style="font-size:13px">${[k.tlfer[0] && k.tlfer[0].nr, k.mail, k.fodsel && '🎂 ' + datoTekst(k.fodsel), k.bryllup && '💍 ' + datoTekst(k.bryllup)].filter(Boolean).map(e).join(' · ')}</span></span></label>`).join('')}</div>
     <div class="row" style="margin-top:10px"><button class="b" style="flex:1" onclick="kImpGem()" ${n ? '' : 'disabled'}>✓ Gem ${n} kontakter</button><button class="l" onclick="kImporter()">Tilbage</button></div>`;
  }
  window.kImpSaet = (i, v) => { importListe[i].valgt = v; kImportVis() };
  window.kImpAlle = v => { importListe.forEach(x => x.valgt = !!v); kImportVis() };
  window.kImpGem = function () {
    const s = snap(); let ny = 0, opd = 0;
    importListe.filter(x => x.valgt).forEach(k => {
      const f = KO().find(x => x.navn.trim().toLowerCase() === k.navn.trim().toLowerCase());
      if (f) { if (!(f.tlfer || []).length && k.tlfer.length) f.tlfer = k.tlfer; if (!(f.adresser || []).length && k.adresser.length) f.adresser = k.adresser; if (!f.mail && k.mail) f.mail = k.mail; if (!f.fodsel && k.fodsel) f.fodsel = k.fodsel; if (!f.bryllup && k.bryllup) f.bryllup = k.bryllup; if (k.maerkedage.length) f.maerkedage = [...(f.maerkedage || []), ...k.maerkedage.filter(m => !(f.maerkedage || []).some(x => x.navn === m.navn && x.dato === m.dato))]; if (!f.noter && k.noter) f.noter = k.noter; opd++ }
      else { KO().push({id: id(), navn: k.navn, tlfer: k.tlfer, adresser: k.adresser, mail: k.mail, fodsel: k.fodsel, bryllup: k.bryllup, maerkedage: k.maerkedage, noter: k.noter, foto: ''}); ny++ }
    });
    try { save() } catch (x) { D = JSON.parse(s); alert('Der er ikke plads nok på enheden.'); return }
    dlg.close(); window._kfane = 'kon'; vis(); toast(`${ny} nye kontakter${opd ? ', ' + opd + ' udfyldt' : ''} 👥`, fortrydTil(s));
  };
  // Vejledning med små tegninger
  const tegn = (linjer, hl) => `<svg viewBox="0 0 120 150" style="width:84px;flex:none" aria-hidden="true"><rect x="3" y="3" width="114" height="144" rx="14" fill="#fff" stroke="#111" stroke-width="2.5"/><rect x="44" y="9" width="32" height="5" rx="2.5" fill="#111" opacity=".5"/>${linjer.map((t, i) => `<rect x="12" y="${24 + i * 22}" width="96" height="17" rx="5" fill="${i === hl ? '#fde047' : '#f1f5f9'}" ${i === hl ? 'stroke="#e11d48" stroke-width="2.5"' : ''}/><text x="18" y="${36 + i * 22}" font-size="8.5" font-weight="${i === hl ? 800 : 400}" fill="#111" font-family="system-ui,sans-serif">${t}</text>`).join('')}</svg>`;
  const trin = l => `<ol style="list-style:none;padding:0;margin:6px 0">${l.map(([t, s], i) => `<li style="display:flex;gap:10px;align-items:center;background:var(--felt);border-radius:12px;padding:8px;margin:6px 0"><b style="flex:none;width:26px;height:26px;border-radius:50%;background:#e11d48;color:#fff;display:grid;place-items:center">${i + 1}</b><span style="flex:1;font-size:15px">${t}</span>${s}</li>`).join('')}</ol>`;
  function kGuide() {
    return `<details style="margin-top:10px" open><summary style="cursor:pointer;font-weight:800">📱 Fra iPhone</summary>${trin([
      ['Åbn appen <b>Kontakter</b>. Tryk <b>‹ Lister</b> øverst til venstre.', tegn(['‹ Lister', 'Anna', 'Bo', 'Carla'], 0)],
      ['Hold fingeren på <b>Alle kontakter</b> (eller »Alle iCloud«), og tryk <b>Eksportér</b>.', tegn(['Lister', 'Alle kontakter', 'Eksportér'], 2)],
      ['Vælg <b>Arkiver i Filer</b>. Så får du en .vcf-fil.', tegn(['Del', 'AirDrop', 'Arkiver i Filer'], 2)],
      ['Kom tilbage hertil, tryk <b>📂 Vælg fil</b>, og find filen i <b>Filer</b>.', tegn(['Filer', 'Kontakter.vcf', 'billede.jpg'], 1)]])}
     <p class="muted" style="font-size:13px;margin:0">Kun én person? Åbn kontakten → <b>Del kontakt</b> → <b>Arkiver i Filer</b>. Menuerne kan hedde lidt anderledes på ældre iPhones.</p></details>
     <details style="margin-top:8px"><summary style="cursor:pointer;font-weight:800">💻 Fra Google Kontakter</summary>${trin([
      ['Gå til <b>contacts.google.com</b>, og log ind.', tegn(['Kontakter', 'Anna', 'Bo'], 0)],
      ['Tryk <b>Eksportér</b> (ikonet med pil ud, øverst eller i menuen til venstre).', tegn(['Kontakter', 'Eksportér', 'Importér'], 1)],
      ['Vælg <b>Google CSV</b> (eller vCard), og tryk <b>Eksportér</b>.', tegn(['Google CSV', 'Outlook CSV', 'vCard'], 0)],
      ['Filen ligger i <b>Overførsler</b>. Tryk <b>📂 Vælg fil</b> her og vælg den.', tegn(['Overførsler', 'contacts.csv'], 1)]])}
     <p class="muted" style="font-size:13px;margin:0">Google ændrer tit knapperne – kig efter »Eksportér« eller »Export«.</p></details>`;
  }

  // ---------- »Mig«-kort ----------
  const mig = () => { try { return JSON.parse(localStorage.getItem(MIGKEY) || 'null') || {navn: 'Mig', mails: [], tlf: '', adresse: '', noter: ''} } catch (x) { return {navn: 'Mig', mails: [], tlf: '', adresse: '', noter: ''} } };
  const gemMig = m => localStorage.setItem(MIGKEY, JSON.stringify(m));
  function migKort() {
    const m = mig();
    return `<div class="card" style="border:2px solid var(--acc)"><div class="row" style="align-items:center"><span style="font-size:34px">🙋</span><span style="flex:1"><b style="font-size:18px">${e(m.navn || 'Mig')}</b><br><span class="muted" style="font-size:13px">Kun på denne enhed</span></span><button class="l" onclick="migRet()">✏️ Ret</button></div>
     ${(m.mails || []).length ? `<ul class="list" style="margin-top:6px">${m.mails.map(x => `<li><span class="ktid">✉️</span><span class="n" style="word-break:break-all">${e(x)}</span><button class="x" title="Kopiér" onclick="navigator.clipboard&&navigator.clipboard.writeText('${e(x).replace(/'/g, '&#39;')}').then(()=>toast('Kopieret 📋'))">📋</button></li>`).join('')}</ul>` : '<p class="muted" style="margin:6px 0 0">Tryk ✏️ Ret for at skrive dine mailadresser – eller hent dem fra et vCard.</p>'}
     ${m.tlf ? `<p style="margin:6px 0 0">📞 ${e(m.tlf)}</p>` : ''}${m.adresse ? `<p style="margin:4px 0 0">🏠 ${e(m.adresse)}</p>` : ''}${m.noter ? `<p class="muted" style="margin:4px 0 0;white-space:pre-wrap">${e(m.noter)}</p>` : ''}
     <div class="row" style="margin-top:10px"><button class="b" style="flex:1" onclick="boksAaben()">🔒 Mine private noter</button></div></div>`;
  }
  window.migRet = function () {
    const m = mig();
    dlgin.innerHTML = `<h2>🙋 Mig</h2><p class="muted" style="margin-top:-6px">Gemmes kun på denne enhed – ikke i appens filer og ikke på nettet.</p>
     <label>Navn</label><input id="mg_navn" style="width:100%" value="${e(m.navn || '')}">
     <label>Mine mailadresser (én pr. linje)</label><textarea id="mg_mails" rows="5" style="width:100%">${e((m.mails || []).join('\n'))}</textarea>
     <label>Telefon</label><input id="mg_tlf" type="tel" style="width:100%" value="${e(m.tlf || '')}">
     <label>Adresse</label><input id="mg_adr" style="width:100%" value="${e(m.adresse || '')}">
     <label>Andet</label><textarea id="mg_noter" rows="3" style="width:100%">${e(m.noter || '')}</textarea>
     <label class="l" style="display:block;text-align:center;cursor:pointer;margin-top:10px">📂 Hent fra mit vCard (.vcf)<input type="file" accept=".vcf,.vcard,text/vcard" hidden onchange="migVcf(this)"></label>
     <div class="row" style="margin-top:12px"><button class="b" style="flex:1" onclick="migGem()">✓ Gem</button><button class="l" onclick="dlg.close()">Annullér</button></div>`;
    if (typeof kDlg === 'function') kDlg(); else dlg.showModal();
  };
  window.migGem = function () { const v = i => document.getElementById(i).value.trim(); gemMig({navn: v('mg_navn') || 'Mig', mails: v('mg_mails').split(/\s*[\n,;]\s*/).filter(x => x), tlf: v('mg_tlf'), adresse: v('mg_adr'), noter: v('mg_noter')}); dlg.close(); window._kfane = 'kon'; vis(); toast('Gemt 🙋') };
  window.migVcf = function (inp) { const f = inp.files && inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { const k = vcf(String(r.result || ''))[0]; if (!k) { alert('Ingen kontakt i filen.'); return } const sl = (id, v) => { const el = document.getElementById(id); if (el && v && !el.value.trim()) el.value = v }; sl('mg_navn', k.navn); const ml = document.getElementById('mg_mails'); const alle = [...new Set([...ml.value.split(/\s*\n\s*/).filter(Boolean), ...k.mails])]; ml.value = alle.join('\n'); sl('mg_tlf', k.tlfer[0] && k.tlfer[0].nr); sl('mg_adr', k.adresser[0] && k.adresser[0].tekst); toast('Hentet fra vCard – tryk Gem') }; r.readAsText(f) };
  const orgKS = kontaktSide;
  kontaktSide = function () { return migKort() + orgKS.apply(this, arguments).replace(/(<button class="b" onclick="retKontakt\(\)">➕ Ny kontakt<\/button><\/div><\/div>)/, '$1<div class="card"><button class="l" style="width:100%" onclick="kImporter()">📥 Hent dine kontakter ind (iPhone eller Google)</button></div>') };

  // ---------- 🔒 Mine private noter (krypteret) ----------
  let noter = null, noeg = null, salt = null, laasTimer = null, fejl = 0;
  const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a))), ub64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function afled(pin, s) { const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({name: 'PBKDF2', salt: s, iterations: 310000, hash: 'SHA-256'}, km, {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']) }
  async function laasGem() { const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, noeg, new TextEncoder().encode(JSON.stringify(noter))); localStorage.setItem(BOKS, JSON.stringify({v: 1, salt: b64(salt), iv: b64(iv), data: b64(ct)})) }
  function laas() { noter = null; noeg = null; clearTimeout(laasTimer); if (dlg.open && dlgin.querySelector('#boksvis')) { dlg.close() } }
  const aktiv = () => { clearTimeout(laasTimer); laasTimer = setTimeout(() => { laas(); toast('🔒 Dine private noter er låst igen') }, 120000) };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') laas() });
  window.boksAaben = function () {
    const har = !!localStorage.getItem(BOKS);
    if (!(window.crypto && crypto.subtle)) { alert('Din browser kan ikke låse noter. Åbn appen fra nettet (https).'); return }
    dlgin.innerHTML = `<h2>🔒 Mine private noter</h2>
     ${har ? `<p class="muted" style="margin-top:-6px">Skriv din PIN for at åbne.</p><input id="bpin" type="password" autocomplete="off" style="width:100%;font-size:22px;text-align:center" placeholder="Din PIN" onkeydown="if(event.key==='Enter')boksLaasOp()"><p id="bfejl" style="color:var(--warn);font-weight:700;min-height:20px;margin:6px 0"></p><button class="b" style="width:100%;font-size:18px" onclick="boksLaasOp()">Åbn</button>`
      : `<p style="margin-top:-6px">Her kan du skrive ting, som kun du må se. Noterne bliver <b>låst med en PIN</b> og gemt <b>krypteret</b> på denne enhed. De sendes aldrig nogen steder hen og kommer ikke med i »Gem kopi«.</p>
       <div style="background:#fff7ed;border-radius:12px;padding:10px 12px;font-size:15px;margin:8px 0">⚠️ <b>Glemmer du PIN'en, kan noterne ikke hentes igen</b> – heller ikke af os. Rigtige adgangskoder er stadig bedst gemt i Google Adgangskodeadministrator eller iPhones Adgangskoder. Skriv kun det nødvendige om andre mennesker.</div>
       <label>Vælg en PIN (mindst 6 tegn – ikke din app-kode)</label><input id="bpin1" type="password" autocomplete="new-password" style="width:100%;font-size:20px">
       <label>Skriv den igen</label><input id="bpin2" type="password" autocomplete="new-password" style="width:100%;font-size:20px"><p id="bfejl" style="color:var(--warn);font-weight:700;min-height:20px;margin:6px 0"></p>
       <button class="b" style="width:100%;font-size:18px" onclick="boksOpret()">🔒 Opret mine private noter</button>`}
     <button class="l" style="width:100%;margin-top:8px" onclick="dlg.close()">Luk</button>`;
    if (typeof kDlg === 'function') kDlg(); else dlg.showModal();
    setTimeout(() => { const i = document.getElementById(har ? 'bpin' : 'bpin1'); if (i) i.focus() }, 60);
  };
  window.boksOpret = async function () {
    const a = document.getElementById('bpin1').value, b = document.getElementById('bpin2').value, f = document.getElementById('bfejl');
    if (a.length < 6) { f.textContent = 'PIN skal være mindst 6 tegn.'; return } if (a !== b) { f.textContent = 'De to PIN-koder er ikke ens.'; return }
    salt = crypto.getRandomValues(new Uint8Array(16)); noeg = await afled(a, salt); noter = [{id: id(), titel: 'Koder', tekst: ''}]; await laasGem(); aktiv(); boksVis();
  };
  window.boksLaasOp = async function () {
    const f = document.getElementById('bfejl'), pin = document.getElementById('bpin').value; if (!pin) return;
    if (fejl >= 5) { f.textContent = 'For mange forkerte forsøg. Vent et minut.'; return }
    f.textContent = 'Åbner…';
    try { const o = JSON.parse(localStorage.getItem(BOKS)); salt = ub64(o.salt); const k = await afled(pin, salt); const pt = await crypto.subtle.decrypt({name: 'AES-GCM', iv: ub64(o.iv)}, k, ub64(o.data)); noeg = k; noter = JSON.parse(new TextDecoder().decode(pt)); fejl = 0; aktiv(); boksVis() }
    catch (x) { fejl++; f.textContent = 'Forkert PIN.'; if (fejl >= 5) setTimeout(() => fejl = 0, 60000) }
  };
  function boksVis() {
    if (!noter) return;
    dlgin.innerHTML = `<div id="boksvis"><h2>🔓 Mine private noter</h2><p class="muted" style="margin-top:-6px;font-size:13px">Låses af sig selv efter 2 minutter uden brug, og når appen lukkes.</p>
     ${noter.map((n, i) => `<div style="background:var(--felt);border-radius:14px;padding:10px;margin:8px 0"><div class="row"><input value="${e(n.titel)}" placeholder="Overskrift, fx Koder" style="flex:1;font-weight:800" oninput="boksSaet(${i},'titel',this.value)"><button class="x" title="Slet" onclick="boksSlet(${i})">🗑️</button></div><textarea rows="4" style="width:100%;margin-top:6px" placeholder="Skriv her…" oninput="boksSaet(${i},'tekst',this.value)">${e(n.tekst)}</textarea></div>`).join('')}
     <button class="l" style="width:100%" onclick="boksNy()">➕ Ny note</button>
     <div class="row" style="margin-top:10px"><button class="b" style="flex:1" onclick="boksLuk()">🔒 Gem og lås</button></div></div>`;
  }
  let gemT = null;
  window.boksSaet = (i, f, v) => { if (!noter) return; noter[i][f] = v; aktiv(); clearTimeout(gemT); gemT = setTimeout(() => noter && laasGem(), 600) };
  window.boksNy = async () => { noter.push({id: id(), titel: '', tekst: ''}); await laasGem(); aktiv(); boksVis() };
  window.boksSlet = async i => { if (!confirm('Slet noten »' + (noter[i].titel || 'uden navn') + '«?')) return; noter.splice(i, 1); await laasGem(); aktiv(); boksVis() };
  window.boksLuk = async () => { if (noter) await laasGem(); laas(); toast('🔒 Gemt og låst') };
})();
