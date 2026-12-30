/* Mobil hráčky: pripojenie kódom, odpovedanie, vlastný výsledok. */
const app = document.getElementById('app'), kto = document.getElementById('kto');
const ulozene = JSON.parse(sessionStorage.getItem('kviz') || 'null');
let ja = ulozene || { id: crypto.randomUUID().slice(0, 8), kod: '', meno: '' };
let sp = null, hra = null, online = 0, posledna = 0, hraId = null;
let otazka = -1, zaciatok = 0, volba = null, prijata = false, kreslene = '', opak = null, cakanie = null;

const uloz = () => sessionStorage.setItem('kviz', JSON.stringify(ja));
const ukaz = (...x) => app.replaceChildren(...x);

function vstup(chyba) {
  farba();
  clearInterval(opak); clearTimeout(cakanie);
  if (sp) sp.zavri();
  sp = null; hra = null; hraId = null; kreslene = ''; posledna = 0; otazka = -1; volba = null; kto.textContent = '';
  const zLinku = KOD.test(upravKod(location.hash)) && upravKod(location.hash);
  const kod = h('input', { id: 'kod', autocapitalize: 'characters', autocomplete: 'off', spellcheck: 'false', maxlength: 9, value: zLinku || ja.kod });
  const meno = h('input', { id: 'meno', autocomplete: 'off', maxlength: LIMIT_MENA, value: ja.meno });
  const err = h('p', { class: 'err', role: 'alert' }, chyba || '');
  ukaz(h('form', { class: 'vstup', onsubmit: e => {
    e.preventDefault();
    const k = upravKod(kod.value), m = meno.value.trim().replace(/\s+/g, ' ');
    if (!KOD.test(k)) { err.textContent = 'Kód má 8 znakov, pozri na tabuľu.'; kod.focus(); return; }
    if (!m) { err.textContent = 'Napíš prezývku.'; meno.focus(); return; }
    if (k !== ja.kod) ja.id = crypto.randomUUID().slice(0, 8);
    ja.kod = k; ja.meno = m; ja.hra = true; uloz(); pripoj();
  } },
    h('h1', {}, 'Kvíz'),
    h('label', { for: 'kod' }, 'Kód hry'), kod,
    h('label', { for: 'meno' }, 'Prezývka'), meno,
    err, h('button', { class: 'btn' }, 'Pripojiť sa')));
  (kod.value ? meno : kod).focus();
}

const farba = c => { document.body.className = 'mob ' + (c || ''); };
const sprava = (nadpis, text, cls) => { farba(cls); ukaz(h('div', { class: 'stred' }, h('h1', {}, nadpis), text && h('p', {}, text))); };

async function pripoj() {
  sprava('Pripájam ťa');
  sp = await spojenie(ja.kod, 'hracka', prisloOdTabule, n => { online = n; stavSpojenia(); if (n) posliStav(); });
  // opakuje sa, kým tabuľa nepotvrdí, takže stratená správa nevadí
  opak = setInterval(posliStav, 1200);
  cakanie = setTimeout(() => { if (!hra) vstup(online ? 'Hra s týmto kódom nebeží. Skontroluj kód na tabuli.' : 'Nepodarilo sa pripojiť. Skontroluj internet a skús to znova.'); }, 12000);
  if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {});
}

function posliStav() {
  if (!sp) return;
  if (!hra || !hra.p[ja.id]) sp.posli({ t: 'join', id: ja.id, m: ja.meno });
  else if (volba !== null && !prijata && hra.otv && hra.i === otazka) sp.posli({ t: 'odp', id: ja.id, i: otazka, txt: volba.txt });
  else if (volba !== null && !prijata && hra.f === 'otazka' && hra.i === otazka) sp.posli({ t: 'odp', id: ja.id, i: otazka, c: volba.c, ms: volba.ms });
}

function stavSpojenia() {
  const p = hra && hra.p[ja.id];
  kto.textContent = !online && hra ? 'Obnovujem spojenie' : p ? `${p.m} | ${p.s}` : '';
}

function prisloOdTabule(s) {
  if (s.t !== 'stav' || !sp) return;
  if (s.n <= posledna) return; // staršia správa alebo kópia z druhého servera
  if (s.von.includes(ja.id)) { ja.id = crypto.randomUUID().slice(0, 8); ja.hra = false; uloz(); return vstup('Tréner ťa z hry odobral. Skús inú prezývku.'); }
  posledna = s.n; hra = s; clearTimeout(cakanie);
  if (hraId !== s.h) { hraId = s.h; otazka = -1; volba = null; prijata = false; kreslene = ''; }
  if ((s.f === 'otazka' || s.otv) && s.i !== otazka) { otazka = s.i; zaciatok = performance.now() - (s.ub || 0); volba = null; prijata = false; }
  const p = s.p[ja.id];
  if (p && p.o && (s.f === 'otazka' || s.otv)) prijata = true;
  stavSpojenia();
  if (!p) { posliStav(); if (!kreslene) sprava('Pripájam ťa'); return; }
  const kluc = [s.otv ? 'otv' : s.f, s.i, volba && volba.c, prijata, s.f === 'lobby' && p.m].join('|');
  if (kluc !== kreslene) { kreslene = kluc; kresli(s, p); }
}

function kresli(s, p) {
  if (s.f === 'lobby') return sprava('Si v hre, ' + p.m, 'Pozeraj na tabuľu.');
  if (s.f === 'priprav') return sprava('Otázka ' + (s.i + 1), null, 'cierna');
  if (s.otv) {
    if (volba !== null || prijata) return sprava('Odoslané', 'Odpovede uvidíš na tabuli.');
    farba();
    const txt = h('textarea', { rows: 4, maxlength: LIMIT_TEXTU, 'aria-label': 'Tvoja odpoveď', placeholder: 'Píš sem' });
    return ukaz(h('form', { class: 'otm', onsubmit: e => {
      e.preventDefault();
      const t = txt.value.trim(); if (!t) { txt.focus(); return; }
      volba = { c: 'txt', txt: t }; posliStav(); kreslene = ''; sprava('Odoslané', 'Odpovede uvidíš na tabuli.');
    } }, h('h2', {}, nb(s.q)), txt, h('p', {}, 'Uvidíme to na tabuli aj s tvojím menom.'), h('button', { class: 'btn' }, 'Odoslať')));
  }
  if (s.f === 'otazka') {
    if (volba !== null || prijata) return sprava('Odoslané', 'Čakáme na ostatné.');
    farba();
    return ukaz(h('div', { class: 'otm' }, h('h2', {}, nb(s.q)),
      h('div', { class: 'odpm' }, s.a.map((t, c) => h('button', { type: 'button', onclick: () => {
        if (volba !== null) return;
        volba = { c, ms: Math.round(performance.now() - zaciatok) };
        posliStav(); kreslene = ''; sprava('Odoslané', 'Čakáme na ostatné.');
      } }, h('b', {}, PIS[c]), h('span', {}, nb(t)))))));
  }
  if (s.f === 'odpoved') {
    const text = h('p', {}, 'Správne je ', h('b', {}, nb(s.a[s.ok])));
    farba(p.d ? 'zlata' : 'cierna');
    return ukaz(h('div', { class: 'stred' },
      h('h1', {}, p.d ? 'Kôš!' : p.o ? 'Vedľa' : 'Nestihla si'),
      p.d ? h('p', { class: 'velke' }, '+' + p.g) : text,
      h('p', {}, `${p.r}. miesto, ${body(p.s)}`)));
  }
  if (s.f === 'poradie') return sprava(p.r + '. miesto', body(p.s));
  if (s.f === 'koniec') return sprava(p.r === 1 ? 'Vyhrala si!' : p.r + '. miesto', body(p.s), p.r === 1 ? 'zlata' : 'cierna');
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden || !sp) return;
  sp.obnov();
  if (navigator.wakeLock) navigator.wakeLock.request('screen').catch(() => {});
});

const kodLinku = upravKod(location.hash);
if (ja.hra && ja.meno && (!kodLinku || kodLinku === ja.kod)) pripoj(); else vstup();
