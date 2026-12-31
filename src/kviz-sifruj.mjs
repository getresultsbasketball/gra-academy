// Zašifruje otázky do kviz/banka.js. Repozitár aj web sú verejné, čitateľné otázky sem nepatria.
// Použitie: KVIZ_HESLO=... node src/kviz-sifruj.mjs /cesta/k/otazky.js
import fs from 'node:fs';
const heslo = process.env.KVIZ_HESLO;
if (!heslo || heslo.length < 12) throw new Error('KVIZ_HESLO chýba alebo je krátke');
const otazky = new Function(fs.readFileSync(process.argv[2], 'utf8') + '\nreturn OTAZKY')();
const b64 = b => Buffer.from(b).toString('base64'), enc = new TextEncoder();
const s = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
const k = await crypto.subtle.importKey('raw', enc.encode(heslo), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: s, iterations: 600000 }, k, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const d = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(otazky)));
fs.writeFileSync(new URL('../kviz/banka.js', import.meta.url), `/* Otázky zašifrované heslom trénera. Vytvára src/kviz-sifruj.mjs. */\nconst BANKA = ${JSON.stringify({ s: b64(s), iv: b64(iv), d: b64(d) })};\n`);
// nové číslo verzie, aby prehliadač nedržal staré otázky
const t = new URL('../kviz/trener.html', import.meta.url);
fs.writeFileSync(t, fs.readFileSync(t, 'utf8').replace(/banka\.js\?v=\d+/, 'banka.js?v=' + Date.now()));
console.log('otázok:', otazky.length);
