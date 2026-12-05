// Budget og Mad – Kontakter plus (version 235–236, 5. dec. 2026)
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

  // ---------- 🔒 Mine private noter (krypteret) – version 236: også person-kort ----------
  // Indhold: {noter:[{id,titel,tekst}], personer:[{id,navn,str:{…},oensker,huske:[{t,ok}],dage:[{navn,dato}]}]}
  // Til kalenderen gemmes kun »navn + dato« ukrypteret ('madapp-v1-boks-dage'), så den kan vise »🔒 Mærkedag – navn«
  // uden at noterne er låst op. Selve detaljerne (fx »første date«) står kun i det krypterede.
  let boks = null, noeg = null, salt = null, laasTimer = null, fejl = 0, fane = 'noter', aabenPers = null, fortrydBoks = null;
  const DAGEKEY = BOKS + '-dage';
  const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a))), ub64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  async function afled(pin, s) { const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({name: 'PBKDF2', salt: s, iterations: 310000, hash: 'SHA-256'}, km, {name: 'AES-GCM', length: 256}, false, ['encrypt', 'decrypt']) }
  async function laasGem() {
    const iv = crypto.getRandomValues(new Uint8Array(12)); const ct = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, noeg, new TextEncoder().encode(JSON.stringify(boks)));
    localStorage.setItem(BOKS, JSON.stringify({v: 2, salt: b64(salt), iv: b64(iv), data: b64(ct)}));
    localStorage.setItem(DAGEKEY, JSON.stringify(boks.personer.flatMap(p => (p.dage || []).filter(d => /^\d{4}-\d\d-\d\d$/.test(d.dato || '')).map(d => ({navn: p.navn || 'Person', dato: d.dato})))));
  }
  function laas() { boks = null; noeg = null; aabenPers = null; clearTimeout(laasTimer); if (dlg.open && dlgin.querySelector('#boksvis')) dlg.close() }
  const aktiv = () => { clearTimeout(laasTimer); laasTimer = setTimeout(() => { laas(); toast('🔒 Dine private noter er låst igen') }, 120000) };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') laas() });
  const ny = () => ({noter: [{id: id(), titel: 'Koder', tekst: ''}], personer: []});
  window.boksAaben = function () {
    const har = !!localStorage.getItem(BOKS);
    if (!(window.crypto && crypto.subtle)) { alert('Din browser kan ikke låse noter. Åbn appen fra nettet (https).'); return }
    dlgin.innerHTML = `<h2>🔒 Mine private noter</h2>
     ${har ? `<p class="muted" style="margin-top:-6px">Skriv din PIN for at åbne.</p><input id="bpin" type="password" autocomplete="off" style="width:100%;font-size:22px;text-align:center" placeholder="Din PIN" onkeydown="if(event.key==='Enter')boksLaasOp()"><p id="bfejl" style="color:var(--warn);font-weight:700;min-height:20px;margin:6px 0"></p><button class="b" style="width:100%;font-size:18px" onclick="boksLaasOp()">Åbn</button>`
      : `<p style="margin-top:-6px">Her kan du skrive ting, som kun du må se – noter, koder og kort om personer (fx tøjstørrelser og gaveidéer). Det bliver <b>låst med en PIN</b> og gemt <b>krypteret</b> på denne enhed. Det sendes aldrig nogen steder hen og kommer ikke med i »Gem kopi«.</p>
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
    salt = crypto.getRandomValues(new Uint8Array(16)); noeg = await afled(a, salt); boks = ny(); await laasGem(); aktiv(); boksVis();
  };
  window.boksLaasOp = async function () {
    const f = document.getElementById('bfejl'), pin = document.getElementById('bpin').value; if (!pin) return;
    if (fejl >= 5) { f.textContent = 'For mange forkerte forsøg. Vent et minut.'; return }
    f.textContent = 'Åbner…';
    try { const o = JSON.parse(localStorage.getItem(BOKS)); salt = ub64(o.salt); const k = await afled(pin, salt); const pt = await crypto.subtle.decrypt({name: 'AES-GCM', iv: ub64(o.iv)}, k, ub64(o.data)); noeg = k; let d = JSON.parse(new TextDecoder().decode(pt)); if (Array.isArray(d)) d = {noter: d, personer: []}; d.noter = d.noter || []; d.personer = d.personer || []; boks = d; fejl = 0; aktiv(); boksVis() }
    catch (x) { fejl++; f.textContent = 'Forkert PIN.'; if (fejl >= 5) setTimeout(() => fejl = 0, 60000) }
  };
  const STR = [['bluse', 'Bluse / top'], ['bukser', 'Bukser'], ['kjole', 'Kjole'], ['bh', 'BH'], ['sko', 'Sko'], ['ring', 'Ring'], ['hue', 'Hue / handsker'], ['andet', 'Andet']];
  function boksVis() {
    if (!boks) return;
    const faner = `<div class="chips" style="margin:6px 0 10px"><button class="chip ${fane === 'noter' ? 'on' : ''}" onclick="boksFane('noter')">📝 Noter (${boks.noter.length})</button><button class="chip ${fane === 'pers' ? 'on' : ''}" onclick="boksFane('pers')">👤 Personer (${boks.personer.length})</button></div>`;
    let ind = '';
    if (fane === 'noter') ind = `${boks.noter.map((n, i) => `<div style="background:var(--felt);border-radius:14px;padding:10px;margin:8px 0"><div class="row"><input value="${e(n.titel)}" placeholder="Overskrift, fx Koder" style="flex:1;font-weight:800" oninput="boksSaet('noter',${i},'titel',this.value)"><button class="x" title="Slet" onclick="boksSlet('noter',${i})">🗑️</button></div><textarea rows="4" style="width:100%;margin-top:6px" placeholder="Skriv her…" oninput="boksSaet('noter',${i},'tekst',this.value)">${e(n.tekst)}</textarea></div>`).join('')}<button class="l" style="width:100%" onclick="boksNy('noter')">➕ Tilføj note</button>`;
    else if (aabenPers == null) ind = `${boks.personer.length ? boks.personer.map((p, i) => `<div onclick="boksPers(${i})" style="cursor:pointer;background:var(--felt);border-radius:14px;padding:12px;margin:8px 0;display:flex;align-items:center;gap:10px"><span style="font-size:28px">👤</span><span style="flex:1"><b style="font-size:17px">${e(p.navn || 'Uden navn')}</b><br><span class="muted" style="font-size:13px">${[(p.dage || []).length ? (p.dage.length + ' mærkedage') : '', (p.huske || []).filter(h => !h.ok).length ? (p.huske.filter(h => !h.ok).length + ' at huske') : ''].filter(Boolean).join(' · ') || 'Tryk for at åbne'}</span></span><span>›</span></div>`).join('') : '<p class="muted">Ingen personer endnu. Tilføj den første.</p>'}<button class="l" style="width:100%" onclick="boksNyPers()">➕ Tilføj person</button>`;
    else {
      const p = boks.personer[aabenPers], i = aabenPers;
      ind = `<button class="l" onclick="boksPers(null)">‹ Alle personer</button>
       <div style="background:var(--felt);border-radius:14px;padding:12px;margin:8px 0"><label>Navn</label><input value="${e(p.navn)}" style="width:100%;font-size:18px;font-weight:800" oninput="boksPSaet(${i},'navn',this.value)">
        <h3 style="margin:12px 0 4px">👗 Tøjstørrelser</h3><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${STR.map(([k, t]) => `<label style="font-size:14px">${t}<input value="${e((p.str || {})[k] || '')}" style="width:100%" oninput="boksStr(${i},'${k}',this.value)"></label>`).join('')}</div>
        <h3 style="margin:12px 0 4px">🎁 Ønsker og gaveidéer</h3><textarea rows="3" style="width:100%" oninput="boksPSaet(${i},'oensker',this.value)">${e(p.oensker || '')}</textarea>
        <h3 style="margin:12px 0 4px">📌 Ting at huske</h3>${(p.huske || []).map((h, j) => `<div class="row" style="margin:4px 0;flex-wrap:nowrap"><input type="checkbox" ${h.ok ? 'checked' : ''} style="width:22px;height:22px;flex:none" onchange="boksHuske(${i},${j},'ok',this.checked)"><input value="${e(h.t)}" style="flex:1;${h.ok ? 'text-decoration:line-through;opacity:.6' : ''}" oninput="boksHuske(${i},${j},'t',this.value)"><button class="x" onclick="boksHuskeSlet(${i},${j})">✕</button></div>`).join('')}<button class="l" style="width:100%;margin-top:4px" onclick="boksHuskeNy(${i})">➕ Tilføj</button>
        <h3 style="margin:12px 0 4px">📅 Mærkedage</h3><p class="muted" style="font-size:13px;margin:0 0 4px">Vises i kalenderen som »🔒 Mærkedag – ${e(p.navn || 'navn')}«. Hvad dagen er, ses kun her.</p>${(p.dage || []).map((d, j) => `<div class="row" style="margin:4px 0"><input value="${e(d.navn)}" placeholder="Fx Fødselsdag, Første date" style="flex:1;min-width:120px" oninput="boksDag(${i},${j},'navn',this.value)"><input type="date" value="${e(d.dato || '')}" onchange="boksDag(${i},${j},'dato',this.value)"><button class="x" onclick="boksDagSlet(${i},${j})">✕</button></div>`).join('')}<button class="l" style="width:100%;margin-top:4px" onclick="boksDagNy(${i})">➕ Tilføj mærkedag</button></div>
       <div class="row"><button class="l" style="flex:1" onclick="boksSlet('personer',${i})">🗑️ Slet ${e(p.navn || 'person')}</button></div>`;
    }
    dlgin.innerHTML = `<div id="boksvis"><h2>🔓 Mine private noter</h2><p class="muted" style="margin-top:-6px;font-size:13px">Gemmes af sig selv, krypteret. Låses efter 2 minutter uden brug, og når appen lukkes.</p>${faner}${ind}
     <div class="row" style="margin-top:12px"><button class="b" style="flex:1" onclick="boksLuk()">🔒 Gem og lås</button></div></div>`;
  }
  let gemT = null;
  const senere = () => { aktiv(); clearTimeout(gemT); gemT = setTimeout(() => boks && laasGem(), 500) };
  const straks = async () => { aktiv(); await laasGem(); boksVis() };
  window.boksFane = f => { fane = f; aabenPers = null; aktiv(); boksVis() };
  window.boksPers = i => { aabenPers = i; aktiv(); boksVis() };
  window.boksSaet = (l, i, f, v) => { if (!boks) return; boks[l][i][f] = v; senere() };
  window.boksPSaet = (i, f, v) => { if (!boks) return; boks.personer[i][f] = v; senere() };
  window.boksStr = (i, k, v) => { if (!boks) return; const p = boks.personer[i]; p.str = p.str || {}; p.str[k] = v; senere() };
  window.boksHuske = (i, j, f, v) => { if (!boks) return; boks.personer[i].huske[j][f] = v; if (f === 'ok') straks(); else senere() };
  window.boksHuskeNy = i => { const p = boks.personer[i]; (p.huske = p.huske || []).push({t: '', ok: false}); straks().then(() => { const l = dlgin.querySelectorAll('input[oninput^="boksHuske"]'); if (l.length) l[l.length - 1].focus() }) };
  window.boksHuskeSlet = (i, j) => { boks.personer[i].huske.splice(j, 1); straks() };
  window.boksDag = (i, j, f, v) => { if (!boks) return; boks.personer[i].dage[j][f] = v; f === 'dato' ? straks() : senere() };
  window.boksDagNy = i => { const p = boks.personer[i]; (p.dage = p.dage || []).push({navn: '', dato: ''}); straks() };
  window.boksDagSlet = (i, j) => { boks.personer[i].dage.splice(j, 1); straks() };
  window.boksNy = l => { boks[l].push({id: id(), titel: '', tekst: ''}); straks() };
  window.boksNyPers = () => { boks.personer.push({id: id(), navn: '', str: {}, oensker: '', huske: [], dage: []}); aabenPers = boks.personer.length - 1; straks().then(() => { const i = dlgin.querySelector('input'); if (i) i.focus() }) };
  window.boksSlet = async (l, i) => {
    const navn = l === 'personer' ? (boks.personer[i].navn || 'personen') : (boks.noter[i].titel || 'noten');
    if (!confirm('Slet ' + navn + '?')) return;
    fortrydBoks = JSON.stringify(boks); boks[l].splice(i, 1); aabenPers = null; await straks();
    toast(navn + ' er slettet', () => { if (!boks || !fortrydBoks) { toast('Kan ikke fortryde – noterne er låst'); return } boks = JSON.parse(fortrydBoks); fortrydBoks = null; laasGem().then(boksVis) });
  };
  window.boksLuk = async () => { if (boks) await laasGem(); laas(); toast('🔒 Gemt og låst') };

  // Mærkedage fra de låste kort i kalenderen – kun »🔒 Mærkedag – navn«
  const boksDage = () => { try { return JSON.parse(localStorage.getItem(DAGEKEY) || '[]') } catch (x) { return [] } };
  const orgDT2 = dagensTing;
  dagensTing = function (ds) { const t = orgDT2(ds); boksDage().forEach(d => { if (d.dato && d.dato.slice(5) === ds.slice(5) && d.dato.slice(0, 4) <= ds.slice(0, 4)) t.push({t: 'a', kmd: 1, x: {id: 'boks-' + d.navn + d.dato, titel: '🔒 Mærkedag – ' + d.navn, boks: 1}}) }); return t };
  const orgLi2 = kTingLi;
  kTingLi = function (z, ds) { if (z && z.x && z.x.boks) return `<li class="kting" style="cursor:pointer" onclick="boksAaben()"><span class="ktid" style="font-size:24px">🔒</span><span class="n"><b>${e(z.x.titel.replace(/^🔒 /, ''))}</b><br><span class="muted">Tryk og lås op for at se, hvad dagen er</span></span></li>`; return orgLi2.apply(this, arguments) };
  // påmindelse 3 dage før (når appen åbnes), kun hvis påmindelser er slået til i kalenderen
  function boksPaamind() {
    if (localStorage.getItem('madapp-v1-paamind') !== '1') return;
    const nu = new Date(); nu.setHours(12, 0, 0, 0); let vist = {}; try { vist = JSON.parse(localStorage.getItem('madapp-v1-boks-vist') || '{}') } catch (x) {}
    const beskeder = [];
    boksDage().forEach(d => { for (let i = 0; i <= 3; i++) { const x = new Date(nu); x.setDate(x.getDate() + i); const ds = x.toISOString().slice(0, 10); if (d.dato && d.dato.slice(5) === ds.slice(5)) { const k = ds + d.navn; if (!vist[k]) { vist[k] = 1; beskeder.push(`🔒 Mærkedag – ${d.navn} ${i === 0 ? 'i dag' : i === 1 ? 'i morgen' : 'om ' + i + ' dage'}`) } } } });
    if (!beskeder.length) return; localStorage.setItem('madapp-v1-boks-vist', JSON.stringify(vist)); toast(beskeder.join(' · '));
  }
  setTimeout(boksPaamind, 4000);
})();
