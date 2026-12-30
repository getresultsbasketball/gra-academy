/* Spojenie medzi tabuľou trénera a mobilmi.
   Stránka nemá vlastný server. Správy idú cez dva verejné MQTT servery naraz, takže výpadok jedného nevadí.
   Sú to verejné servery bez záruky, preto sú správy zašifrované kľúčom odvodeným z kódu
   a servery nič neukladajú. Návrhy sú uložené len v prehliadači trénera a v mobile hráčky. */
if (location.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(location.hostname))
  location.replace(location.href.replace(/^http:/, 'https:'));

const SERVERY = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];

/* rola: 'tabula' alebo 'hracka'. onSprava(objekt), onStav(počet pripojených serverov) */
async function spojenie(kod, rola, onSprava, onStav) {
  const enc = new TextEncoder(), dec = new TextDecoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(kod), 'PBKDF2', false, ['deriveBits']);
  const bits = new Uint8Array(await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('gra-standardy-1'), iterations: 60000 }, base, 384));
  const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
  const tema = 'gra-standardy/' + [...bits.slice(32)].map(b => b.toString(16).padStart(2, '0')).join('');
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
const LIMIT_MENA = 20, LIMIT_TEXTU = 120, LIMIT_NAVRHOV = 10;
/* bez 0, O, 1, I a L, aby sa kód dal ľahko prepísať */
const ZNAKY = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const cistyKod = t => String(t).toUpperCase().replace(/[^0-9A-Z]/g, '');
const platnyKod = k => k.length === 8 && [...k].every(z => ZNAKY.includes(z));
/* bez odrážok na začiatku; znaky = + - @ by tabuľkový program bral ako vzorec */
const cistyText = (t, max) => String(t || '').replace(/\s+/g, ' ').replace(/^[\s\-–—•*+=@]+/, '').trim().slice(0, max);
const citaj = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const zapis = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
