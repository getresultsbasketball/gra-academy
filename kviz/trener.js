/* Tabuľa trénera: riadi celú hru, počíta body. Mobily len zobrazujú stav, ktorý odtiaľto dostanú. */
const app = document.getElementById('app'), kto = document.getElementById('kto');
const ukaz = (...x) => app.replaceChildren(...x);
const citaj = (sklad, k) => { try { return JSON.parse(sklad.getItem(k)); } catch { return null; } };
const PAUZA = 3000, REZERVA = 1200; // príprava pred otázkou; čas navyše na príchod posledných odpovedí

/* otázky sa odomknú heslom trénera, v čitateľnej podobe na webe nie sú */
let banka = typeof OTAZKY === 'undefined' ? null : OTAZKY;
async function odomkni(heslo) {
  const z = t => Uint8Array.from(atob(t), c => c.charCodeAt(0));
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(heslo), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: z(BANKA.s), iterations: 600000 }, k, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  banka = JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: z(BANKA.iv) }, key, z(BANKA.d))));
}
const zaklad = () => banka.map(o => ({ ...o, a: o.a && [...o.a], on: true }));
let sada = [];
let limit = citaj(localStorage, 'kviz-limit') || 20;
let g = null, sp = null, online = 0, n = 0;
const ulozSadu = () => { localStorage.setItem('kviz-otazky', JSON.stringify(sada)); localStorage.setItem('kviz-limit', limit); };

/* ---------- úvod a úprava otázok ---------- */
const cista = o => o.otv ? { q: o.q.trim(), otv: true, on: o.on } : ({ q: o.q.trim(), a: o.a.map(x => x.trim()).filter((x, i) => x || i === 0), on: o.on });
const platna = o => { const c = cista(o); return c.q && (c.otv || c.a[0] && c.a.length >= 2); };

function uvod() {
  document.body.classList.remove('cierna');
  kto.textContent = '';
  const hotove = sada.filter(o => o.on && platna(o)).length;
  ukaz(h('div', { class: 'uvod' },
    h('h1', { lang: 'en' }, 'GRA Quiz'),
    h('div', { class: 'riadok' },
      h('label', {}, 'Čas na odpoveď ', h('select', { onchange: e => { limit = +e.target.value; ulozSadu(); } },
        [10, 15, 20, 30, 45].map(x => h('option', { value: x, selected: x === limit }, x + ' s'))))),
    h('div', { class: 'riadok' },
      h('button', { class: 'btn', disabled: !hotove, onclick: novaHra }, 'Otvoriť hru'),
      h('button', { class: 'btn', onclick: uprava }, 'Upraviť otázky'),
      h('span', {}, 'Otázok v hre: ' + hotove))));
}

function uprava() {
  const riadok = (o, i) => h('fieldset', { class: 'uot' + (o.on ? '' : ' vyp') },
    h('div', { class: 'uh' },
      h('label', {}, h('input', { type: 'checkbox', checked: o.on, onchange: e => { o.on = e.target.checked; ulozSadu(); uprava(); } }), ' Otázka ' + (i + 1)),
      h('button', { type: 'button', class: 'lnk', disabled: i === 0, onclick: () => { sada.splice(i - 1, 0, sada.splice(i, 1)[0]); ulozSadu(); uprava(); } }, 'Posunúť vyššie'),
      h('button', { type: 'button', class: 'lnk', onclick: () => { sada.splice(i, 1); ulozSadu(); uprava(); } }, 'Odstrániť')),
    h('input', { value: o.q, maxlength: 140, placeholder: 'Znenie otázky', 'aria-label': 'Znenie otázky', oninput: e => { o.q = e.target.value; ulozSadu(); } }),
    o.otv ? h('p', { class: 'cela' }, 'Otvorená otázka bez bodov, hráčky dopíšu vlastnú odpoveď.') : [0, 1, 2, 3].map(j => h('input', { class: j ? '' : 'spr', value: o.a[j] || '', maxlength: 70, placeholder: j ? 'Nesprávna odpoveď' + (j > 1 ? ' (nemusí byť)' : '') : 'Správna odpoveď',
      'aria-label': j ? 'Nesprávna odpoveď ' + j : 'Správna odpoveď', oninput: e => { while (o.a.length <= j) o.a.push(''); o.a[j] = e.target.value; ulozSadu(); } })));
  const y = scrollY;
  const pridaj = o => { sada.push({ ...o, on: true }); ulozSadu(); uprava(); scrollTo(0, document.body.scrollHeight); app.querySelectorAll('.uot').item(sada.length - 1).children[1].focus(); };
  ukaz(h('div', { class: 'uprava' },
    h('h1', {}, 'Otázky'),
    h('p', {}, 'Správna odpoveď je vždy prvá, v hre sa poradie zamieša. Zmeny sa ukladajú v tomto prehliadači.'),
    sada.map(riadok),
    h('div', { class: 'riadok lista' },
      h('button', { class: 'btn', onclick: uvod }, 'Hotovo'),
      h('button', { class: 'btn', onclick: () => pridaj({ q: '', a: ['', ''] }) }, 'Pridať otázku'),
      h('button', { class: 'btn', onclick: () => pridaj({ q: '', otv: true }) }, 'Pridať otvorenú'),
      h('button', { class: 'lnk', onclick: () => { if (confirm('Vrátiť pôvodné otázky? Tvoje úpravy sa stratia.')) { sada = zaklad(); ulozSadu(); uprava(); } } }, 'Vrátiť pôvodné'))));
  scrollTo(0, y);
}

/* ---------- hra ---------- */
function zamiesaj(o) {
  if (o.otv) return { q: o.q.trim(), otv: true };
  const { q, a } = cista(o), por = a.map((_, i) => i);
  for (let i = por.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [por[i], por[j]] = [por[j], por[i]]; }
  return { q, a: por.map(i => a[i]), ok: por.indexOf(0) };
}
const nahodne = max => crypto.getRandomValues(new Uint32Array(1))[0] % max;

function novaHra() {
  const stare = g && g.kod;
  const hracky = g ? Object.fromEntries(Object.entries(g.p).map(([id, p]) => [id, { m: p.m, s: 0 }])) : {};
  g = { h: String(nahodne(1e9)), kod: stare || Array.from({ length: 8 }, () => ZNAKY[nahodne(ZNAKY.length)]).join(''), f: 'lobby', i: -1, ot: sada.filter(o => o.on && platna(o)).map(zamiesaj), limit, p: hracky, von: g ? g.von : [], od: 0, vznik: Date.now() };
  spusti();
}

async function spusti() {
  if (!sp) sp = await spojenie(g.kod, 'tabula', prisloOdHracky, x => { online = x; stavSpojenia(); if (x) vysli(); });
  zmena();
}

/* zmena stavu: ulož, vyšli mobilom, prekresli */
function zmena() { uloz(); vysli(); kresli(); }
const uloz = () => sessionStorage.setItem('kviz-hra', JSON.stringify(g));

function poradie() {
  const l = Object.entries(g.p).map(([id, p]) => ({ id, ...p })).sort((a, b) => b.s - a.s || a.m.localeCompare(b.m, 'sk'));
  l.forEach((p, i) => { p.r = i && l[i - 1].s === p.s ? l[i - 1].r : i + 1; });
  return l;
}

function vysli() {
  if (!sp || !g) return;
  n = Math.max(n + 1, Date.now()); // rastie aj po obnovení stránky
  const po = g.f !== 'otazka', o = g.ot[g.i], p = {};
  for (const x of poradie()) {
    p[x.id] = { m: x.m, s: x.s, r: x.r, o: !!x.odp };
    if (po && x.odp && !o.otv) Object.assign(p[x.id], { d: x.odp.c === o.ok, g: x.odp.b });
  }
  const s = { t: 'stav', n, h: g.h, f: g.f, i: g.i, p, von: g.von };
  if (g.f === 'otazka') Object.assign(s, { q: o.q, a: o.a, ub: Date.now() - g.od });
  if (o && o.otv && (g.f === 'otazka' || g.f === 'odpoved')) Object.assign(s, { q: o.q, otv: true });
  else if (g.f === 'odpoved') Object.assign(s, { a: o.a, ok: o.ok });
  sp.posli(s);
}

function prisloOdHracky(s) {
  if (!g || typeof s.id !== 'string' || g.von.includes(s.id)) return;
  if (s.t === 'join' && !g.p[s.id]) {
    if (Object.keys(g.p).length >= 60) return;
    const zaklad = String(s.m || '').trim().slice(0, LIMIT_MENA) || 'Hráčka';
    let m = zaklad, k = 2;
    while (Object.values(g.p).some(p => p.m.toLowerCase() === m.toLowerCase())) m = zaklad + ' ' + k++;
    g.p[s.id] = { m, s: 0 };
    uloz(); vysli();
    if (g.f === 'lobby') kresli(); else pocitadlo();
  }
  // otvorená odpoveď: berieme ju aj po odkrytí tabule, aby nikto neprišiel o rozpísaný text
  if (s.t === 'odp' && s.i === g.i && g.ot[g.i] && g.ot[g.i].otv && (g.f === 'otazka' || g.f === 'odpoved')) {
    const p = g.p[s.id], txt = String(s.txt || '').replace(/\s+/g, ' ').trim().slice(0, LIMIT_TEXTU);
    if (!p || p.odp || !txt) return;
    p.odp = { txt, b: 0 };
    uloz(); vysli();
    if (g.f === 'odpoved') kresli(); else { pocitadlo(); if (Object.values(g.p).every(x => x.odp)) vyhodnot(); }
    return;
  }
  if (s.t === 'odp' && g.f === 'otazka' && s.i === g.i) {
    const p = g.p[s.id], o = g.ot[g.i];
    if (!p || p.odp || o.otv || !Number.isInteger(s.c) || !o.a[s.c]) return;
    const lim = g.limit * 1000, ms = Math.min(lim, Math.max(0, Number(s.ms) || 0));
    // správna odpoveď 500 až 1000 bodov podľa rýchlosti; čas sa meria v mobile, pomalý internet nevadí
    p.odp = { c: s.c, b: s.c === o.ok ? Math.round(1000 - 500 * ms / lim) : 0 };
    uloz(); vysli(); pocitadlo();
    if (Object.values(g.p).every(x => x.odp)) vyhodnot();
  }
}

function otazka(i) {
  Object.values(g.p).forEach(p => { delete p.odp; });
  g.i = i; g.f = 'priprav'; g.od = Date.now(); zmena();
}
function vyhodnot() {
  if (g.f !== 'otazka') return;
  Object.values(g.p).forEach(p => { if (p.odp) p.s += p.odp.b; });
  g.f = 'odpoved'; zmena();
}
function dalej() {
  if (!g) return;
  const posl = g.i === g.ot.length - 1;
  if (g.f === 'lobby') { if (Object.keys(g.p).length) otazka(0); }
  else if (g.f === 'otazka') vyhodnot();
  else if (g.f === 'odpoved' && g.ot[g.i].otv && !posl) otazka(g.i + 1); // bez bodov sa poradie nemení
  else if (g.f === 'odpoved') { g.f = posl ? 'koniec' : 'poradie'; zmena(); }
  else if (g.f === 'poradie') otazka(g.i + 1);
}
function ukonci() {
  if (g.f !== 'koniec' && !confirm('Ukončiť hru? Body sa stratia.')) return;
  sessionStorage.removeItem('kviz-hra'); if (sp) sp.zavri(); sp = null; g = null; uvod();
}

setInterval(() => {
  if (!g) return;
  const t = Date.now() - g.od;
  if (g.f === 'priprav' && t >= PAUZA) { g.f = 'otazka'; g.od = Date.now(); zmena(); }
  else if (g.f === 'otazka' && !g.ot[g.i].otv) { cas(); if (t >= g.limit * 1000 + REZERVA) vyhodnot(); }
}, 100);
setInterval(vysli, 1500); // pravidelne, aby sa chytil aj mobil, ktorý na chvíľu vypadol

/* ---------- vykreslenie ---------- */
const stavSpojenia = () => { kto.textContent = !g ? '' : !online ? 'Hľadám spojenie' : (g.f === 'lobby' ? 'Pripojené: ' + Object.keys(g.p).length : g.f === 'koniec' ? '' : `Otázka ${g.i + 1} z ${g.ot.length} | Kód ${kodText()}`); };
const kodText = () => g.kod.slice(0, 4) + ' ' + g.kod.slice(4);
function cas() {
  const t = document.getElementById('cas'); if (!t) return;
  const z = Math.max(0, g.limit - (Date.now() - g.od) / 1000);
  t.textContent = Math.ceil(z);
  document.getElementById('pas').style.transform = `scaleX(${z / g.limit})`;
}
function pocitadlo() {
  const e = document.getElementById('poc'); if (!e) return;
  const v = Object.values(g.p); e.textContent = `Odpovedalo ${v.filter(p => p.odp).length} z ${v.length}`;
}
const dalsi = text => h('button', { class: 'btn', id: 'dalej', onclick: dalej }, text);
const pata = (...x) => h('footer', {}, h('button', { class: 'lnk', onclick: ukonci }, 'Ukončiť hru'), h('span', { class: 'vyp' }), ...x);

function kresli() {
  stavSpojenia();
  const o = g.ot[g.i], posl = g.i === g.ot.length - 1, otv = o && o.otv;
  document.body.classList.toggle('cierna', ['lobby', 'priprav', 'odpoved', 'koniec'].includes(g.f));
  if (g.f === 'lobby') {
    const adresa = new URL('./', location.href), l = Object.entries(g.p);
    const qr = qrcode(0, 'M'); qr.addData(adresa.href + '#' + g.kod); qr.make();
    const q = h('div', { class: 'qr', role: 'img', 'aria-label': 'QR kód na pripojenie' }); q.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
    ukaz(h('div', { class: 'lobby' }, q,
      h('div', {}, h('p', { class: 'adr' }, adresa.host + adresa.pathname.replace(/\/$/, '')), h('p', { class: 'kod' }, kodText()))),
      h('div', { class: 'mena' }, l.map(([id, p]) => h('button', { title: 'Odobrať z hry', onclick: () => { g.von.push(id); delete g.p[id]; zmena(); } }, p.m))),
      pata(h('button', { class: 'btn', id: 'dalej', disabled: !l.length, onclick: dalej }, 'Začať')));
  } else if (g.f === 'priprav') {
    ukaz(h('div', { class: 'stred' }, h('h1', {}, nb(o.q))));
  } else if (otv && (g.f === 'otazka' || g.f === 'odpoved')) {
    const po = g.f === 'odpoved', l = Object.values(g.p).filter(p => p.odp && !p.odp.skry);
    ukaz(h('div', { class: 'ot' }, h('h1', {}, nb(o.q)),
      po ? h('div', { class: 'texty' + (l.length > 9 ? ' vela' : '') }, l.map(p => h('button', { title: 'Skryť odpoveď', onclick: () => { p.odp.skry = true; zmena(); } }, h('b', {}, p.m), h('span', {}, nb(p.odp.txt)))))
        : [h('div', { class: 'pas' }), h('p', { class: 'vyzva' }, 'Napíš to do mobilu.')]),
      pata(!po && h('span', { id: 'poc' }), dalsi(po ? (posl ? 'Výsledky' : 'Ďalšia otázka') : 'Ukázať odpovede')));
    if (!po) pocitadlo();
  } else if (g.f === 'otazka' || g.f === 'odpoved') {
    const po = g.f === 'odpoved', v = Object.values(g.p), poc = o.a.map((_, c) => v.filter(p => p.odp && p.odp.c === c).length);
    ukaz(h('div', { class: 'ot' },
      h('div', { class: 'oth' }, h('h1', {}, nb(o.q)), !po && h('p', { id: 'cas', class: 'cas' })),
      h('div', { class: 'pas', id: po ? null : 'pas' }), // zlatá čiara pod otázkou je zároveň časomiera
      h('div', { class: 'odp' }, o.a.map((t, c) => h('div', { class: po ? (c === o.ok ? 'ok' : 'nie') : '' }, h('b', {}, PIS[c]), h('span', {}, nb(t)), po && h('em', {}, poc[c]))))),
      pata(!po && h('span', { id: 'poc' }), dalsi(po ? (posl ? 'Výsledky' : 'Poradie') : 'Ukončiť otázku')));
    if (!po) { cas(); pocitadlo(); }
  } else {
    const l = poradie(), riadky = x => h('ol', { class: 'por' }, x.map(p => h('li', {}, h('b', {}, p.r), h('span', {}, p.m), h('em', {}, p.s))));
    if (g.f === 'koniec') {
      const prve = l.filter(p => p.r === 1);
      ukaz(h('div', { class: 'vitaz' },
        h('div', {}, h('p', { class: 'vyzva' }, prve.length > 1 ? 'Vyhrali' : 'Vyhrala'), h('h1', {}, prve.slice(0, 3).map(p => p.m).join(', ')), h('p', { class: 'vyzva' }, body(l[0].s))),
        riadky(l.filter(p => p.r > 1).slice(0, 14))),
        pata(h('button', { class: 'btn', onclick: novaHra }, 'Hrať znova')));
    } else ukaz(h('h1', {}, 'Poradie'), h('div', { class: 'pas' }), riadky(l.slice(0, 5)), pata(dalsi('Ďalšia otázka')));
  }
}

addEventListener('keydown', e => {
  if (!g || g.f === 'koniec' || e.repeat || !['Enter', ' ', 'ArrowRight'].includes(e.key) || e.target.closest('button,input,select')) return;
  e.preventDefault(); dalej();
});

function start() {
  sada = citaj(localStorage, 'kviz-otazky') || zaklad();
  const rozohrana = citaj(sessionStorage, 'kviz-hra');
  if (rozohrana && Date.now() - rozohrana.vznik < 3 * 3600e3) { g = rozohrana; spusti(); } else uvod();
}
function zamok() {
  const pole = h('input', { id: 'heslo', type: 'password', autocomplete: 'current-password', 'aria-label': 'Heslo trénera', placeholder: 'Heslo trénera' }), err = h('p', { class: 'err', role: 'alert' });
  ukaz(h('form', { class: 'uvod', onsubmit: async e => {
    e.preventDefault(); err.textContent = '';
    const x = pole.value.trim().toUpperCase();
    try { await odomkni(x); } catch { err.textContent = 'Heslo nesedí.'; pole.select(); return; }
    localStorage.setItem('kviz-heslo', x); start();
  } }, h('h1', { lang: 'en' }, 'GRA Quiz'), h('div', { class: 'riadok' }, pole, h('button', { class: 'btn' }, 'Odomknúť')), err));
  pole.focus();
}
if (banka) start();
else if (localStorage.getItem('kviz-heslo')) odomkni(localStorage.getItem('kviz-heslo')).then(start, zamok);
else zamok();
