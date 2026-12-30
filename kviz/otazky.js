/* Základná sada otázok. Prvá odpoveď je vždy správna, hra poradie sama zamieša.
   Odpovede 2 až 4. Otvorená otázka bez bodov nemá odpovede: { q: '...', otv: true }. Tréner si môže otázky upraviť aj priamo v hre (uložia sa v jeho prehliadači).
   Pravidlá: FIBA Official Basketball Rules 2026. Údaje o tíme: src/data.js. */
const OTAZKY = [
  { q: 'O koľko percent chceme byť každý deň lepšie?', a: ['1 %', '5 %', '10 %', '50 %'] },
  { q: 'Koľko sekúnd má tím na streľbu po získaní lopty na svojej polovici?', a: ['24', '14', '30', '20'] },
  { q: 'Čo je pick and roll?', a: ['Clona na hráčku s loptou a nábeh clonárky na kôš', 'Prihrávka o zem do rohu', 'Dvojnásobné bránenie hráčky s loptou', 'Rýchly protiútok po doskoku'] },
  { q: 'Kto nosí dres s číslom 13?', a: ['Vanesa Šimčová', 'Rebeka Jurčová', 'Nela Čulková', 'Eva Müllerová'] },
  { q: 'Strela trafí obruč a útočiaci tím loptu doskočí. Koľko sekúnd má na ďalšiu strelu?', a: ['14', '24', '8', '10'] },
  { q: 'Čo znamená odstaviť súperku pri doskoku?', a: ['Postaviť sa medzi ňu a kôš', 'Potiahnuť ju za dres', 'Vyskočiť skôr ako ona', 'Utekať do protiútoku'] },
  { q: 'Koľko bodov sme dali Lučencu v domácom zápase v októbri?', a: ['128', '94', '101', '75'] },
  { q: 'Do koľkých sekúnd musí tím dostať loptu na útočnú polovicu?', a: ['8', '5', '10', '14'] },
  { q: 'Čo môžeš urobiť z trojitej hrozby?', a: ['Strieľať, prihrať aj driblovať', 'Iba driblovať', 'Iba prihrať', 'Iba strieľať'] },
  { q: 'Z ktorého klubu k nám prišla Ella Timočková?', a: ['BAM Poprad', 'MBK Ružomberok', 'BKM Bardejov', 'BKM Lučenec'] },
  { q: 'Pri ktorom osobnom faule hráčka v zápase končí?', a: ['Pri piatom', 'Pri štvrtom', 'Pri šiestom', 'Pri treťom'] },
  { q: 'Obrankyňa ti tesne zatvára prihrávku. Aký nábeh ju potrestá?', a: ['Nábeh za jej chrbát na kôš', 'Nábeh k postrannej čiare', 'Nábeh späť na svoju polovicu', 'Žiadny, treba stáť'] },
  { q: 'Do ktorého mesta ideme v januári na prípravné zápasy?', a: ['Praha', 'Brno', 'Viedeň', 'Budapešť'] },
  { q: 'Ako ďaleko od koša je trojkový oblúk?', a: ['6,75 m', '6,25 m', '7,24 m', '5,80 m'] },
  { q: 'Ak je po štvrtej štvrtine remíza, hrá sa predĺženie. Koľko trvá?', a: ['5 minút', '3 minúty', '10 minút', '7 minút'] }
];
