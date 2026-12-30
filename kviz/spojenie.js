/* Spojenie medzi tabuľou trénera a mobilmi.
   Hra nemá vlastný server. Správy idú cez dva verejné MQTT servery naraz, takže výpadok jedného nevadí.
   Sú to verejné servery bez záruky, preto sú správy zašifrované kľúčom odvodeným z kódu hry
   (8 náhodných znakov, pre každú hru nový) a posiela sa len prezývka a odpovede. */
if (location.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(location.hostname))
  location.replace(location.href.replace(/^http:/, 'https:'));

const SERVERY = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];

/* rola: 'tabula' alebo 'hracka'. onSprava(objekt), onStav(počet pripojených serverov) */
async function spojenie(kod, rola, onSprava, onStav) {
  const enc = new TextEncoder(), dec = new TextDecoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(kod), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('gra-kviz-1'), iterations: 300000 }, base, 384));
  const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const tema = 'gra-kviz/' + [...bits.slice(32)].map(b => b.toString(16).padStart(2, '0')).join('');
  const von = `${tema}/${rola}`, dnu = `${tema}/${rola === 'tabula' ? 'hracka' : 'tabula'}`;

  const klienti = SERVERY.map(url => {
    const c = mqtt.connect(url, { reconnectPeriod: 1500, connectTimeout: 8000, keepalive: 20, queueQoSZero: false });
    const stav = () => onStav(klienti.filter(k => k.connected).length);
    c.on('connect', () => { c.subscribe(dnu); stav(); });
    c.on('close', stav);
    c.on('error', () => {});
    c.on('message', async (_, data) => {
      let o;
      try {
        const b = new Uint8Array(data);
        o = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12))));
      } catch { return; } // cudzia alebo poškodená správa
      onSprava(o);
    });
    return c;
  });

  return {
    async posli(o) {
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const ct = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(o))));
      const b = new Uint8Array(12 + ct.length); b.set(iv); b.set(ct, 12);
      klienti.forEach(c => { if (c.connected) c.publish(von, b); });
    },
    obnov() { klienti.forEach(c => { if (!c.connected) c.reconnect(); }); },
    zavri() { klienti.forEach(c => c.end(true)); }
  };
}

/* malý pomocník na skladanie HTML; text ide vždy cez textContent, takže prezývka nemôže vložiť kód */
function h(tag, attrs, ...deti) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v == null) continue;
    if (k.startsWith('on')) e[k] = v; else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...deti.flat().filter(d => d != null && d !== false));
  return e;
}
/* kód hry: bez znakov, ktoré sa pletú (0 O, 1 I L) */
const ZNAKY = '23456789ABCDEFGHJKMNPQRSTUVWXYZ', KOD = new RegExp(`^[${ZNAKY}]{8}$`);
const upravKod = t => t.toUpperCase().replace(/[^A-Z0-9]/g, '');
const PIS = ['A', 'B', 'C', 'D'];
const LIMIT_MENA = 14, LIMIT_TEXTU = 80;
/* jednopísmenové slovo neostane samo na konci riadku */
const nb = t => t.replace(/(^|\s)([aikosuvz]) /gi, '$1$2\u00a0');
/* 1 bod, 2 až 4 body, 5 a viac bodov */
const body = n => n + (n === 1 ? ' bod' : n > 1 && n < 5 ? ' body' : ' bodov');
