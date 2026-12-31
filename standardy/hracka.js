/* Mobil hráčky: prázdne riadky, do ktorých píše svoje návrhy. Rozpísaný text sa priebežne ukladá v mobile. */
const app = document.getElementById('app'), kto = document.getElementById('kto');
const ukaz = (...x) => app.replaceChildren(...x);
const noveId = () => crypto.randomUUID().slice(0, 8);
const novaJa = () => ({ id: noveId(), kod: '', meno: '', x: [], r: 0, hotovo: false, bola: false });
/* x: návrhy {i, t}; r: číslo odoslania; hotovo: odoslané; bola: tabuľa sa už raz ozvala */
let ja = citaj('standardy-ja') || novaJa();
let sp = null, stav = null, online = 0, posledna = 0, kreslene = '', opak = null, cakanie = null;
const uloz = () => zapis('standardy-ja', ja);

function vstup(chyba) {
  clearInterval(opak); clearTimeout(cakanie);
  if (sp) sp.zavri();
  sp = null; stav = null; posledna = 0; kreslene = ''; kto.textContent = '';
  const zLinku = cistyKod(location.hash);
  const kod = h('input', { id: 'kod', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: 9, value: platnyKod(zLinku) ? zLinku : ja.kod });
  const meno = h('input', { id: 'meno', autocomplete: 'off', maxlength: LIMIT_MENA, value: ja.meno });
  const err = h('p', { class: 'err', role: 'alert' }, chyba || '');
  ukaz(h('form', { class: 'vstup', onsubmit: e => {
    e.preventDefault();
    const k = cistyKod(kod.value), m = cistyText(meno.value, LIMIT_MENA);
    if (!platnyKod(k)) { err.textContent = 'Kód má 8 znakov. Skontroluj ho na tabuli.'; kod.focus(); return; }
    if (!m) { err.textContent = 'Napíš krstné meno.'; meno.focus(); return; }
    if (k !== ja.kod) ja = novaJa();
    ja.kod = k; ja.meno = m; uloz(); pripoj();
  } },
    h('h1', {}, 'Team standards'),
    h('label', { for: 'kod' }, 'Kód z tabule'), kod,
    h('label', { for: 'meno' }, 'Krstné meno'), meno,
    err, h('button', { class: 'btn' }, 'Pokračovať')));
  (kod.value ? meno : kod).focus();
}

const sprava = (nadpis, text) => ukaz(h('div', { class: 'stred' }, h('h1', {}, nadpis), text && h('p', {}, text)));

async function pripoj() {
  if (ja.bola) kresli(); else sprava('Pripájam sa');
  sp = await spojenie(ja.kod, 'hracka', prisloOdTabule, n => { online = n; pis(); if (n) posli(); });
  opak = setInterval(posli, 1500); // opakuje sa, kým tabuľa prijatie nepotvrdí
  if (!ja.bola) cakanie = setTimeout(() => vstup(online ? 'Tabuľa s týmto kódom sa nehlási. Skontroluj kód.' : 'Nepodarilo sa pripojiť. Skontroluj internet a skús to znova.'), 12000);
}

const prijate = () => ja.hotovo && stav && (stav.p[ja.id] || 0) >= ja.r;
function posli() {
  if (!sp || !stav || (stav.p[ja.id] != null && (!ja.hotovo || prijate()))) return;
  sp.posli({ t: 'navrh', id: ja.id, m: ja.meno, r: ja.hotovo ? ja.r : 0, x: ja.hotovo ? ja.x.filter(o => o.t) : [] });
}

function prisloOdTabule(s) {
  if (s.t !== 'stav' || !sp || s.n <= posledna) return; // staršia správa alebo kópia z druhého servera
  posledna = s.n; stav = s; clearTimeout(cakanie);
  if (!ja.bola) { ja.bola = true; uloz(); }
  posli(); kresli(); pis();
}

function kresli() {
  const f = stav ? stav.f : 'zber';
  const kluc = f === 'hotovo' ? f + JSON.stringify(stav.std) : f === 'vyber' ? f : ja.hotovo ? 'poslane' : 'pisanie';
  if (kluc === kreslene) return;
  kreslene = kluc;
  if (f === 'hotovo') return ukaz(h('div', { class: 'pis' }, h('h1', {}, 'Naše štandardy'), h('ol', { class: 'zoz' }, stav.std.map(t => h('li', {}, t)))));
  if (f === 'vyber') return sprava('Vyberáme spolu', 'Sleduj tabuľu. Z návrhov skladáme spoločné štandardy.');
  if (ja.hotovo) { ukaz(h('div', { class: 'pis' }, h('h1', { id: 'st' }), h('ul', { class: 'zoz' }, ja.x.filter(o => o.t).map(o => h('li', {}, o.t))),
    h('button', { class: 'btn svetly', onclick: () => { ja.hotovo = false; uloz(); kresli(); } }, 'Upraviť alebo doplniť'))); return pis(); }
  formular();
}

/* text, ktorý sa mení bez prekreslenia stránky, aby sa pri písaní nestratil kurzor */
function pis() {
  kto.textContent = ja.meno;
  const e = document.getElementById('st');
  if (e) e.textContent = prijate() ? 'Odoslané' : 'Čaká na odoslanie';
}

function formular() {
  while (ja.x.length < 3) ja.x.push({ i: noveId(), t: '' });
  const err = h('p', { class: 'err', role: 'alert' });
  const polia = h('div', { class: 'polia' });
  const pole = (o, i) => h('textarea', { rows: 2, maxlength: LIMIT_TEXTU, 'aria-label': 'Návrh ' + (i + 1), oninput: e => { o.t = e.target.value; uloz(); } }, o.t);
  const dalsi = h('button', { type: 'button', class: 'lnk', onclick: () => {
    ja.x.push({ i: noveId(), t: '' }); uloz();
    const p = pole(ja.x.at(-1), ja.x.length - 1); polia.append(p); p.focus();
    dalsi.hidden = ja.x.length >= LIMIT_NAVRHOV;
  } }, 'Pridať riadok');
  dalsi.hidden = ja.x.length >= LIMIT_NAVRHOV;
  polia.append(...ja.x.map(pole));
  ukaz(h('form', { class: 'pis', onsubmit: e => {
    e.preventDefault();
    const x = ja.x.map(o => ({ i: o.i, t: cistyText(o.t, LIMIT_TEXTU) })).filter(o => o.t);
    if (!x.length) { err.textContent = 'Napíš aspoň jeden návrh.'; polia.firstChild.focus(); return; }
    ja.x = x; ja.r = Math.max(ja.r + 1, Date.now()); ja.hotovo = true; uloz(); posli(); kresli(); scrollTo(0, 0);
  } },
    h('h1', {}, 'Čo vieme kontrolovať?'),
    h('p', {}, 'Napíš, čo má platiť pre každú z nás. Do každého riadka jednu vec.'),
    polia, dalsi, err, h('button', { class: 'btn' }, 'Odoslať')));
}

document.addEventListener('visibilitychange', () => { if (!document.hidden && sp) sp.obnov(); });
const kodLinku = cistyKod(location.hash);
if (ja.kod && ja.meno && (!platnyKod(kodLinku) || kodLinku === ja.kod)) pripoj(); else vstup();
