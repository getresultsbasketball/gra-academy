
/* ==== ÚDAJE (zdroj slovakbasket.sk). Po zápase doplň skóre do GAMES. ==== */
const US='BA Čaňa U16 (GRA)';
// Odložené (SBA bez termínu, 17.12.2026): 135037 BAM Poprad vonku, 135038 BA Čaňa doma – vrátiť, keď SBA určí nový dátum
const GAMES=[ // m: id zápasu na slovakbasket.sk, h: doma, us/o: body GRA / súpera, null = nehrané
 {d:'2026-09-27',m:134965,t:'11:00',op:'BKM Bardejov',h:false,us:81,o:35,v:'Športová hala Mier, Bardejov'},
 {d:'2026-10-10',m:134968,t:'13:00',op:'YOUNG ANGELS Košice B',h:false,us:94,o:56,v:'SOŠ priemyselných technológií, Košice-Šaca'},
 {d:'2026-10-11',m:134971,t:'12:15',op:'YOUNG ANGELS Košice A',h:false,us:68,o:81,v:'SOŠ priemyselných technológií, Košice-Šaca'},
 {d:'2026-10-24',m:134977,t:'12:30',op:'BKM Lučenec Academy',h:true,us:128,o:39,v:'SOŠ informačných technológií, Ostrovského 2333/1, 040 01 Košice'},
 {d:'2026-11-14',m:134991,t:'14:00',op:'MBK Ružomberok',h:false,us:65,o:68,v:'Športová hala Koniareň, Ružomberok'},
 {d:'2026-11-15',m:134988,t:'13:00',op:'BAM Poprad',h:true,us:71,o:55,v:'SOŠ informačných technológií, Ostrovského 2333/1, 040 01 Košice'},
 {d:'2026-11-20',m:134993,t:'18:30',op:'BA Čaňa',h:false,us:101,o:48,v:'ZŠ Pionierska, Čaňa'},
 {d:'2026-12-11',m:135026,t:'15:45',op:'BKM Lučenec Academy',h:false,us:75,o:64,v:'Športová hala ARENA, Lučenec'},
 {d:'2026-12-12',m:135006,t:'17:00',op:'BKM Bardejov',h:true,us:121,o:24,v:'SOŠ informačných technológií, Ostrovského 2333/1, 040 01 Košice'},
 {d:'2027-01-05',t:'16:30',op:'Tygři Praha',h:false,us:null,v:'Sportovní hala Jeneč, Lidická 210, 252 61 Jeneč',fr:1}, // fr: prípravný zápas
 {d:'2027-01-07',t:'17:30',op:'HB Aritma',h:false,us:null,v:'Hala SK Aritma Praha, Nad Lávkou 672/5a, 160 00 Praha 6 – Vokovice',fr:1},
 {d:'2027-01-16',m:135017,t:'14:00',op:'YOUNG ANGELS Košice B',h:true,us:null,v:'SOŠ informačných technológií, Ostrovského 2333/1, 040 01 Košice'},
 {d:'2027-01-30',m:135032,t:'',op:'MBK Ružomberok',h:true,us:null,v:'Upresníme'},
 {d:'2027-02-14',m:135012,t:'12:00',op:'YOUNG ANGELS Košice A',h:true,us:null,v:'SOŠ informačných technológií, Ostrovského 2333/1, 040 01 Košice'}
];
const TABLE=[ // tím, Z, V, P, skóre, body
 ['MBK Ružomberok',10,10,0,'876:415',20],[US,9,7,2,'804:470',16],['YOUNG ANGELS Košice A',9,7,2,'634:512',16],
 ['YOUNG ANGELS Košice B',10,6,4,'573:566',16],['BAM Poprad',9,3,6,'529:525',12],['BKM Bardejov',9,3,6,'390:642',12],
 ['BA Čaňa',9,1,8,'379:670',10],['BKM Lučenec Academy',9,0,9,'396:781',9]];
const PLAYERS=[ // č., meno, minúty, body, doskoky, asistencie, zisky, 2B, 3B, TH, dosk. útok, dosk. obrana, bloky, straty, fauly, získané fauly, index (HP)
 [3,'Emma Hiščáková',222,138,16,33,36,'43/100','10/42','22/28',5,11,1,47,17,15,9.11],[15,'Rebeka Jurčová',195,138,105,17,50,'47/101','2/9','38/58',44,61,7,14,22,37,27.75],
 [13,'Vanesa Šimčová',212,92,87,10,30,'35/84','4/20','10/24',30,57,21,28,21,19,14.78],[1,'Vira Bokhonko',186,98,22,18,35,'30/67','10/35','8/18',10,12,2,31,34,13,8.0],
 [33,'Sára Saloková',156,95,20,24,32,'38/88','4/21','7/10',11,9,4,32,16,12,9.13],[16,'Naďa Staníková',189,60,23,16,24,'22/56','2/9','10/16',8,15,2,41,16,14,4.11],
 [6,'Anna Pavelová',133,62,41,7,27,'12/24','11/31','5/6',11,30,0,11,15,7,11.63],[43,'Stella Mária Grohoľová',153,51,21,7,20,'22/41','0/4','7/12',11,10,0,17,25,14,6.0],
 [2,'Eva Müllerová',66,16,16,1,8,'5/14','2/8','0/0',5,11,2,3,2,1,8.33],[67,'Nela Čulková',95,26,17,4,15,'9/27','0/7','8/22',4,13,0,25,16,11,-0.25],
 [8,'Lara Sophia Dušová',75,17,9,3,5,'8/26','0/2','1/7',5,4,1,4,6,4,0.63],[27,'Hana Hatalová',64,11,10,5,8,'5/25','0/0','1/2',7,3,0,15,6,2,-0.33],
 [11,'Ema Čechová',47,0,3,2,3,'0/5','0/1','0/2',1,2,0,7,5,1,-1.75],[4,'Sofiia Bokhonko',7,0,3,0,0,'0/3','0/0','0/2',2,1,0,3,1,2,-5.0]];

// NOVÉ HRÁČKY bez štatistík za GRA (ešte nehrali za nás). id = odkaz hracka.html#id, no = číslo dresu ('' = doplníme)
// prev: štatistiky z predchádzajúceho klubu v tejto sezóne (súčty zo slovakbasket.sk): súťaž, Z, body, doskoky, asist., zisky, 2B, 3B, TH
const NEWP=[
 {id:'timockova',no:9,name:'Ella Timočková',from:'BAM Poprad',sba:'https://slovakbasket.sk/sk/players/detail/465585/timockova-ella',
  prev:[['Kadetky U17','Cadets U17',9,133,35,23,34,'51/111','2/22','25/42'],['Staršie žiačky U15','Girls U15',6,85,17,7,9,'24/55','6/20','19/30']]}
];

// NOVINKY: najnovšia hore. Novú novinku pridaj ako prvý riadok.
// NEWS: en:{tag,t,p} = anglická verzia (nepovinná)
const NEWS=[
 {d:'2026-12-23',tag:'Klub',t:'Vitaj, Ella Timočková',p:'K tímu sa pridala Ella Timočková, ktorá prichádza z BAM Poprad.',
  en:{tag:'Club',t:'Welcome, Ella Timočková',p:'Ella Timočková has joined the team from BAM Poprad.'}},
 {d:'2026-12-12',tag:'Výsledok',t:'Výhra nad Bardejovom 121:24',p:'Siedma výhra v sezóne, doma na Ostrovského proti BKM Bardejov.',
  en:{tag:'Result',t:'Win over Bardejov 121:24',p:'Our seventh win of the season, at home against BKM Bardejov.'}},
 {d:'2026-12-11',tag:'Výsledok',t:'Výhra v Lučenci 75:64',p:'Šiesta výhra v sezóne, na palubovke BKM Lučenec Academy.',
  en:{tag:'Result',t:'Win in Lučenec 75:64',p:'Our sixth win of the season, away at BKM Lučenec Academy.'}},
 {d:'2026-11-23',tag:'Klub',t:'Spustili sme Instagram',p:'Pred zápasom gameday, po zápase výsledok. Nájdete nás ako @getresults.academy.',
  en:{tag:'Club',t:'We launched Instagram',p:'Gameday before each match, the result after it. Find us at @getresults.academy.'}}
];

// REALIZAČNÝ TÍM: id (pre odkaz clen.html#id), meno, funkcia SK, funkcia EN, bio SK, bio EN (prázdne = pripravujeme)
const STAFF=[ // id, meno, funkcia SK, funkcia EN, bio SK, bio EN. Fotka: assets/staff/<id>.jpg (ak chýba, ukážu sa iniciály)
 ['vilkovsky','Lukáš Vilkovský','Hlavný tréner','Head coach','',''],
 ['michiels','Joerik Michiels','Mentor a skills tréner','Mentor and skills coach','',''],
 ['pavela','Ľudovít Pavela','Manažér družstva a asistent trénera','Team manager and assistant coach','',''],
 ['senova','Natália Seňová','Kondičná trénerka','Strength and conditioning coach','',''],
 ['misko','Rastislav Miško','Atletický tréner','Athletics coach','',''],
 ['trebunak','Mojmír Trebuňák','Mentálny kouč','Mental coach','',''],
 ['karasek','MUDr. Michal Karásek, PhD., MBA','Športové prehliadky, športová medicína','Sports medical check-ups, sports medicine','',''],
 ['zidovova','Beáta Židovová','Zdravotníčka','Team medic','','']
];
const PHOTOS=[]; // id členov, ktorí už majú fotku v assets/staff/

// HRÁČKY: pozícia (skratky ako píše Lukas: PG, SG, SF, PF, C; viac pozícií cez lomku, napr. 'PF/C'), výška (cm). Prázdne = doplníme.
const BIO={
 1:{pos:'SG',h:171,w:''},
 2:{pos:'SF/PF',h:177,w:''},
 3:{pos:'PG',h:167.5,w:''},
 4:{pos:'SG',h:168.5,w:''},
 6:{pos:'SG/SF',h:177,w:''},
 8:{pos:'SF',h:169.5,w:''},
 11:{pos:'PG',h:163.5,w:''},
 13:{pos:'C',h:179.5,w:''},
 15:{pos:'PF',h:180.5,w:''},
 16:{pos:'SG/SF',h:171,w:''},
 27:{pos:'SG/SF',h:168,w:''},
 33:{pos:'PG/SG',h:171,w:''},
 43:{pos:'SG/SF',h:172,w:''},
 67:{pos:'PF/C',h:171.5,w:''},
 timockova:{pos:'PG',h:168}
};
