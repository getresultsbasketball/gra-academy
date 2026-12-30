/* Tabuľa trénera: zber návrhov z mobilov, ich spojenie do spoločných štandardov a list na tlač.
   Všetko je uložené v tomto prehliadači, takže sa dá pokračovať aj na druhý deň. */
const app = document.getElementById('app'), kto = document.getElementById('kto');
const ukaz = (...x) => app.replaceChildren(...x);
const LIMIT_STANDARDOV = 15, PODPISY = 18;
/* f: zber, vyber, hotovo; p: hráčky {m, r, x}; std: štandardy {t, z: id návrhov}; von: id vymazaných návrhov */
let g = citaj('standardy') || novy();
let sp = null, online = 0, n = 0, vybrane = new Set();

function novy() {
  const b = crypto.getRandomValues(new Uint32Array(8));
  return { kod: [...b].map(x => ZNAKY[x % ZNAKY.length]).join(''), f: 'zber', p: {}, std: [], von: [] };
}
async function spusti() {
  sp = await spojenie(g.kod, 'tabula', prisloOdHracky, x => { online = x; hlavicka(); if (x) vysli(); });
  zmena();
}
const uloz = () => zapis('standardy', g);
function zmena() { uloz(); vysli(); kresli(); }
function faza(f) { g.std = g.std.filter(s => f !== 'hotovo' || s.t.trim()); vybrane.clear(); g.f = f; zmena(); scrollTo(0, 0); }

function vysli() {
  if (!sp) return;
  n = Math.max(n + 1, Date.now()); // rastie aj po obnovení stránky
  const s = { t: 'stav', n, f: g.f, p: Object.fromEntries(Object.entries(g.p).map(([id, p]) => [id, p.r])) };
  if (g.f === 'hotovo') s.std = g.std.map(x => x.t);
  sp.posli(s);
}
setInterval(vysli, 2000); // pravidelne, aby sa chytil aj mobil, ktorý na chvíľu vypadol

function prisloOdHracky(s) {
  if (s.t !== 'navrh' || g.f !== 'zber' || typeof s.id !== 'string' || !/^[\w-]{1,12}$/.test(s.id) || !Array.isArray(s.x) || !Number.isFinite(s.r)) return;
  const p = g.p[s.id];
  if (p ? s.r <= p.r : Object.keys(g.p).length >= 40) return;
  g.p[s.id] = { m: cistyText(s.m, LIMIT_MENA) || 'Hráčka', r: s.r,
    x: s.x.slice(0, LIMIT_NAVRHOV).map(o => ({ i: s.id + '.' + String(o && o.i).slice(0, 12), t: cistyText(o && o.t, LIMIT_TEXTU) })).filter(o => o.t) };
  zmena();
}

const navrhy = () => Object.values(g.p).flatMap(p => p.x.map(o => ({ ...o, m: p.m }))).filter(o => !g.von.includes(o.i));

/* tlačidlo, ktoré sa pred nevratným krokom ešte raz opýta */
function dvakrat(text, otazka, fn) {
  let raz = false;
  return h('button', { class: 'lnk', onclick: e => { if (raz) return fn(); raz = true; e.target.textContent = otazka; setTimeout(() => { raz = false; e.target.textContent = text; }, 4000); } }, text);
}
const zacatOdznova = () => dvakrat('Začať odznova', 'Vymazať všetky návrhy?', () => { if (sp) sp.zavri(); sp = null; g = novy(); vybrane.clear(); spusti(); });
const pata = (...x) => h('footer', {}, zacatOdznova(), h('span', { class: 'vyp' }), ...x);

/* ---------- vykreslenie ---------- */
const kodText = () => g.kod.slice(0, 4) + ' ' + g.kod.slice(4);
function hlavicka() { kto.textContent = g.f !== 'zber' ? '' : online ? 'Kód ' + kodText() : 'Hľadám spojenie'; }
function kresli() { hlavicka(); ({ zber, vyber, hotovo })[g.f](); }

function zber() {
  const adresa = new URL('./', location.href), l = Object.values(g.p), poslali = l.filter(p => p.x.length);
  const qr = qrcode(0, 'M'); qr.addData(adresa.href + '#' + g.kod); qr.make();
  const q = h('div', { class: 'qr', role: 'img', 'aria-label': 'QR kód na pripojenie' }); q.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  ukaz(h('h1', {}, 'Team standards'), h('p', { class: 'pod' }, 'Čo vieme kontrolovať?'),
    h('div', { class: 'lobby' }, q,
      h('div', {}, h('p', {}, 'Naskenuj QR alebo otvor'), h('p', { class: 'adr' }, adresa.host + adresa.pathname.replace(/\/$/, '')), h('p', {}, 'a zadaj kód'), h('p', { class: 'kod' }, kodText()))),
    h('h2', {}, l.length ? `Odoslali: ${poslali.length} z ${l.length}` : 'Čakáme na prvú hráčku'),
    h('div', { class: 'mena' }, l.map(p => h('span', { class: p.x.length ? 'ma' : '' }, p.m))),
    pata(h('span', {}, poslali.length ? 'Návrhov: ' + navrhy().length : ''),
      h('button', { class: 'btn svetly', onclick: () => faza('hotovo') }, 'List na tlač'),
      h('button', { class: 'btn', id: 'dalej', disabled: !poslali.length, onclick: () => faza('vyber') }, 'Ukázať návrhy')));
}

function vyber() {
  const pouzite = new Set(g.std.flatMap(s => s.z)), vsetky = navrhy(), volne = vsetky.filter(o => !pouzite.has(o.i));
  const plno = g.std.length >= LIMIT_STANDARDOV;
  const spoj = h('button', { class: 'btn', id: 'spoj', onclick: () => {
    const v = volne.filter(o => vybrane.has(o.i)); if (!v.length) return;
    g.std.push({ t: v[0].t, z: v.map(o => o.i) }); vybrane.clear(); zmena(); app.querySelector('.std li:last-child textarea').focus();
  } });
  const zmaz = h('button', { class: 'lnk', onclick: () => { g.von.push(...vybrane); vybrane.clear(); zmena(); } }, 'Vyradiť');
  const stavTlacidiel = () => { spoj.disabled = !vybrane.size || plno; zmaz.disabled = !vybrane.size; spoj.textContent = vybrane.size > 1 ? `Spojiť do štandardu (${vybrane.size})` : 'Pridať ako štandard'; };
  const posun = i => { g.std.splice(i - 1, 0, g.std.splice(i, 1)[0]); zmena(); };
  ukaz(h('div', { class: 'dva' },
    h('section', {}, h('h2', {}, 'Návrhy: ' + volne.length),
      h('p', { class: 'pozn' }, volne.length ? 'Ťukni na všetky, ktoré hovoria to isté.' : vsetky.length ? 'Všetky návrhy sú zaradené.' : 'Zatiaľ tu nie sú žiadne návrhy.'),
      h('div', { class: 'navrhy' }, volne.map(o => h('button', { 'aria-pressed': 'false', onclick: e => {
        const je = vybrane.has(o.i); je ? vybrane.delete(o.i) : vybrane.add(o.i); e.currentTarget.setAttribute('aria-pressed', String(!je)); stavTlacidiel();
      } }, o.t))),
      h('div', { class: 'lista' }, spoj, zmaz)),
    h('section', {}, h('h2', {}, 'Naše štandardy: ' + g.std.length),
      h('p', { class: 'pozn' }, 'Znenie môžete spolu prepísať.'),
      h('ol', { class: 'std' }, g.std.map((s, i) => h('li', {},
        h('textarea', { rows: 2, maxlength: LIMIT_TEXTU, 'aria-label': 'Štandard ' + (i + 1), oninput: e => { s.t = e.target.value; uloz(); } }, s.t),
        h('div', {}, h('span', {}, s.z.length ? 'Návrhov: ' + s.z.length : ''),
          h('button', { class: 'lnk', disabled: !i, onclick: () => posun(i) }, 'Vyššie'),
          h('button', { class: 'lnk', onclick: () => { g.std.splice(i, 1); zmena(); } }, 'Zrušiť'))))),
      h('button', { class: 'lnk', disabled: plno, onclick: () => { g.std.push({ t: '', z: [] }); zmena(); app.querySelector('.std li:last-child textarea').focus(); } }, 'Pridať prázdny riadok'))),
    pata(h('button', { class: 'btn svetly', onclick: () => faza('zber') }, 'Späť na zber'),
      h('button', { class: 'btn', id: 'dalej', disabled: !g.std.length, onclick: () => faza('hotovo') }, 'Hotovo, ukázať list')));
  stavTlacidiel();
}

function hotovo() {
  const std = g.std.length ? g.std.map(s => h('li', {}, h('span', {}, s.t))) : Array.from({ length: 10 }, () => h('li', { class: 'prazdny' }));
  const obr = (src, alt) => h('img', { src: '../assets/' + src, alt });
  const list = h('div', { class: 'list' },
    h('div', { class: 'lh' }, h('div', {}, h('h1', {}, 'Team standards'), h('p', {}, 'Veci, ktoré vieme kontrolovať')), obr('gra.png', 'GRA')),
    h('ol', {}, std),
    h('div', { class: 'pod' }, h('h2', {}, 'Podpisy'), h('div', {}, Array.from({ length: PODPISY }, () => h('i')))),
    h('div', { class: 'lp' }, obr('gr-heart-white.png', 'GR Love'), obr('ba-cana-white.png', 'BA Čaňa')));
  ukaz(h('div', { class: 'obal' }, list),
    pata(h('button', { class: 'btn svetly', onclick: () => faza(navrhy().length || g.std.length ? 'vyber' : 'zber') }, 'Späť'),
      navrhy().length > 0 && h('button', { class: 'btn svetly', id: 'csv', onclick: stiahni }, 'Stiahnuť tabuľku'),
      h('button', { class: 'btn', id: 'tlac', onclick: () => print() }, 'Vytlačiť list')));
  zmesti(list);
  if (document.fonts) document.fonts.ready.then(() => zmesti(list));
}
/* zmenší písmo štandardov, aby sa všetko zmestilo na jednu stranu A4 */
function zmesti(list) {
  for (let f = 3.3; f >= 1.4; f -= 0.1) { list.style.setProperty('--f', f + 'cqw'); if (list.scrollHeight <= list.clientHeight + 1) break; }
}

function tabulka() {
  const b = t => '"' + String(t).replace(/"/g, '""') + '"';
  const kde = id => { const i = g.std.findIndex(s => s.z.includes(id)); return i < 0 ? '' : `${i + 1}. ${g.std[i].t}`; };
  const r = [['Hráčka', 'Návrh', 'Spoločný štandard'], ...navrhy().map(o => [o.m, o.t, kde(o.i)]), ...g.std.flatMap((s, i) => s.z.length ? [] : [['', '', `${i + 1}. ${s.t}`]])];
  return '\ufeff' + r.map(x => x.map(b).join(';')).join('\r\n');
}
function stiahni() {
  const a = h('a', { href: URL.createObjectURL(new Blob([tabulka()], { type: 'text/csv;charset=utf-8' })), download: 'team-standards.csv' });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

document.addEventListener('visibilitychange', () => { if (!document.hidden && sp) sp.obnov(); });
kresli(); spusti();
