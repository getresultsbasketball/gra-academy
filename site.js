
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
 {id:'timockova',no:'',name:'Ella Timočková',from:'BAM Poprad',sba:'https://slovakbasket.sk/sk/players/detail/465585/timockova-ella',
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

// HRÁČKY: pozícia, výška (cm), váha (kg). Prázdne = doplníme. Pozície: 'R' rozohrávačka, 'K' krídlo, 'P' pivotka (napr. 'R/K')
const BIO={
 1:{pos:'',h:'',w:''},
 2:{pos:'',h:'',w:''},
 3:{pos:'',h:'',w:''},
 4:{pos:'',h:'',w:''},
 6:{pos:'',h:'',w:''},
 8:{pos:'',h:'',w:''},
 11:{pos:'',h:'',w:''},
 13:{pos:'',h:'',w:''},
 15:{pos:'',h:'',w:''},
 16:{pos:'',h:'',w:''},
 27:{pos:'',h:'',w:''},
 33:{pos:'',h:'',w:''},
 43:{pos:'',h:'',w:''},
 67:{pos:'',h:'',w:''},
 timockova:{pos:'',h:''}
};

/* ==== vykreslenie (každá stránka si vezme len to, čo na nej je) ==== */
const $=id=>document.getElementById(id);
const EN=document.documentElement.lang==='en',BASE=EN?'../':'';
const L=EN?{days:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],daysF:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],end:'Final',next:'Next',tbc:'time TBC',home:'Home',away:'Away',homeT:'Home',awayT:'Away',nextm:'Next game | Girls U17, regular season',full:'Full schedule',nextg:'Next game',aft:'afternoon',fr:'Friendly',nextfr:'Next game | Friendly',pos:'Position',ht:'Height',wt:'Weight',tbd:'Position and height coming soon.',soon:'Bio coming soon.',staffBack:'Back to coaching staff',season:'Season 2026/27 totals',roster:'Back to roster',bioNone:'Player not found.',bioNote:'Season totals from slovakbasket.sk. More about the player coming soon.',newF:'Joined GRA from',prevS:'Season 2026/27 at',prevN:'Totals from slovakbasket.sk, for her previous club. Her GRA stats will appear after her first game for us.',sbaP:'Profile on slovakbasket.sk',gp:'Games',st:'Overview',pv:'Preview',live:'LIVE',liveT:'Live on slovakbasket.sk',close:'Close',W:'W',P:'L',
  tab:['#','Team','GP','W','L','Score','Pts'],pl:['#','Player','Min','Pts','Reb','Ast','Stl','2PT','3PT','FG','FT']}
 :{days:['Ne','Po','Ut','St','Št','Pi','So'],daysF:['Nedeľa','Pondelok','Utorok','Streda','Štvrtok','Piatok','Sobota'],end:'Koniec',next:'Ďalší',tbc:'čas upresníme',home:'Doma',away:'Vonku',homeT:'Domáci',awayT:'Hostia',nextm:'Najbližší zápas | Kadetky U17, základná časť',full:'Celý program',nextg:'Ďalší zápas',aft:'poobede',fr:'Prípravný',nextfr:'Najbližší zápas | Prípravný zápas',pos:'Pozícia',ht:'Výška',wt:'Váha',tbd:'Pozíciu a výšku doplníme.',soon:'Bio pripravujeme.',staffBack:'Späť na realizačný tím',season:'Sezóna 2026/27 spolu',roster:'Späť na súpisku',bioNone:'Hráčku sme nenašli.',bioNote:'Súčty za sezónu zo slovakbasket.sk. Viac o hráčke pripravujeme.',newF:'Do GRA prišla z',prevS:'Sezóna 2026/27 v',prevN:'Súčty zo slovakbasket.sk za jej predchádzajúci klub. Štatistiky za GRA pribudnú po jej prvom zápase za nás.',sbaP:'Profil na slovakbasket.sk',gp:'Zápasy',st:'Prehľad',pv:'Pred zápasom',live:'LIVE',liveT:'Naživo na slovakbasket.sk',close:'Zavrieť',W:'V',P:'P',
  tab:['#','Tím','Z','V','P','Skóre','Body'],pl:['#','Hráčka','Min','Body','Doskoky','Asistencie','Zisky','Za 2 b.','Za 3 b.','Streľba spolu','Trestné hody']};
const DAYS=L.days;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dt=s=>{const x=new Date(s+'T12:00:00');return DAYS[x.getDay()]+' '+x.getDate()+(EN?' '+MON[x.getMonth()]:'. '+(x.getMonth()+1)+'.')};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pl=GAMES.filter(g=>g.us!==null),w=pl.filter(g=>g.us>g.o).length,rec=w+'-'+(pl.length-w),nx=GAMES.find(g=>g.us===null);
const LOGOS=[['BKM Bardejov','bbj'],['YOUNG ANGELS','yke'],['BAM Poprad','app'],['BA Čaňa','can'],['BKM Lučenec','luc'],['MBK Ružomberok','mrk'],['HB ','hba']];
const lg=(n,c)=>{const m=LOGOS.find(([k])=>n.startsWith(k));return m?`<img class="tl${c?' '+c:''}" src="${BASE}assets/teams/${m[1]}.png" alt="" width="40" height="40" loading="lazy">`:`<span class="tl tli${c?' '+c:''}" aria-hidden="true">${esc(n.split(' ').map(w=>w[0]).join('').slice(0,2))}</span>`};
const vs=g=>esc(g.op);
const mu=g=>g.m?`https://slovakbasket.sk/sk/stats/matches/11649/kadetky-u17/match/${g.m}/${g.us!==null?'overview':'preview'}`:'';
const isLive=g=>{if(!g.t||g.us!==null||!g.m)return false;const s=new Date(g.d+'T'+g.t+':00'),n=new Date();return n>=s&&n-s<150*60000};
const wl=g=>g.us>g.o?`<span class="w">${L.W}</span>`:`<span class="l">${L.P}</span>`;

// lišta zápasov: posun o jeden zápas každých 10 sekúnd
const rail=$('rail');
if(rail){
  rail.innerHTML=GAMES.map(g=>{const p=g.us!==null;
    const u=mu(g),tg=u?'a':'div';
    const lv=isLive(g),lu=lv?u.replace(/preview$/,'overview'):u;
    return `<${tg} class="ev${g===nx?' nx':''}${lv?' live':''}"${u?` href="${lu}" target="_blank" rel="noopener" title="${lv?L.liveT:(g.us!==null?L.st:L.pv)}"`:''}${g===nx?' id="ev-nx"':''}><div class="dt"><span>${dt(g.d)}</span><em>${lv?`<b class="lvb">${L.live}</b>`:(p?L.end:(g===nx?L.next:esc(g.t||(g.aft?L.aft:'—'))))}</em></div><div class="op">${lg(g.op)}<span>${vs(g)}</span></div><div class="rs">${p?wl(g)+' '+g.us+' – '+g.o:(lv?(g.live||L.liveT):(g.t?g.t:(g.aft?L.aft:L.tbc)))}</div><div class="lk">${g.fr?L.fr+' | ':''}${g.h?L.home:L.away}${u&&g.us!==null?' | '+L.st:''}</div></${tg}>`}).join('');
  const n=$('ev-nx');if(n)rail.scrollLeft=Math.max(0,n.offsetLeft-rail.offsetLeft-190*2);
  const step=()=>{const W=rail.querySelector('.ev').offsetWidth;
    if(rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2)rail.scrollTo({left:0});else rail.scrollBy({left:W});};
  $('prev').onclick=()=>rail.scrollBy({left:-rail.querySelector('.ev').offsetWidth});
  $('next').onclick=step;
  let paused=false;rail.parentElement.addEventListener('mouseenter',()=>paused=true);rail.parentElement.addEventListener('mouseleave',()=>paused=false);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!paused)step()},10000);
}

if($('next-m')&&nx){const me=`<div class="tm">${lg(US,'big')}<b>${esc(US)}</b><small>${nx.h?L.homeT:L.awayT}</small></div>`,
  op=`<div class="tm">${lg(nx.op,'big')}<b>${esc(nx.op)}</b><small>${nx.h?L.awayT:L.homeT}</small></div>`;
  $('next-m').innerHTML=`<span class="meta">${nx.fr?L.nextfr:L.nextm}</span><div class="vsrow">${nx.h?me+'<div class="mid">VS</div>'+op:op+'<div class="mid">VS</div>'+me}</div><div class="vsrow one"><div class="mid nxd">${(()=>{const x=new Date(nx.d+'T12:00:00');return L.daysF[x.getDay()]+`<small>${EN?x.getDate()+' '+MON[x.getMonth()]+' '+x.getFullYear():x.getDate()+'. '+(x.getMonth()+1)+'. '+x.getFullYear()}</small><b class="nxt">${esc(nx.t||(nx.aft?L.aft:L.tbc))}</b>`})()}</div></div><div class="info"><span>${esc(nx.v)}</span><a href="program.html">${L.full}</a></div>`;}

if($('arch-rec'))$('arch-rec').textContent=rec;

if($('sched'))$('sched').innerHTML=GAMES.map(g=>{const p=g.us!==null;
  return `<tr${g===nx?' class="nx"':''}><td>${dt(g.d)} ${g.d.slice(0,4)}</td><td>${esc(g.t||(g.aft?L.aft:'—'))}</td><td><span class="tmc">${lg(g.op)}${vs(g)}<small class="ha">${g.fr?L.fr+' | ':''}${g.h?L.home:L.away}</small></span></td><td class="hide">${esc(g.v)}</td><td class="n res">${p?wl(g)+` ${g.us} – ${g.o}`:(g===nx?L.nextg:'')}${p&&g.m?`<a class="bx" href="${mu(g)}" target="_blank" rel="noopener">${L.st}</a>`:''}</td></tr>`}).join('');

const POS=EN?{R:'Guard',K:'Forward',P:'Center'}:{R:'Rozohrávačka',K:'Krídlo',P:'Pivotka'};
const bio=n=>{const b=(typeof BIO!=='undefined'&&BIO[n])||{},e='<span class="tbd">–</span>';
  return{pos:b.pos?b.pos.split('/').map(x=>POS[x]||x).join(' / '):e,h:b.h?b.h+' cm':e,w:b.w?b.w+' kg':e,has:!!(b.pos||b.h)}};

if($('ros1')){const ros=[...PLAYERS].sort((a,b)=>a[0]-b[0]);
  $('ros1').innerHTML=ros.map(p=>{const b=bio(p[0]);return `<tr><td class="no">#${p[0]}</td><td><a class="pn" href="hracka.html#${p[0]}">${esc(p[1])}</a></td><td>${b.pos}</td><td class="n">${b.h}</td></tr>`}).join('');
  const nw=(typeof NEWP!=='undefined'?NEWP:[]).filter(x=>!PLAYERS.some(p=>p[1]===x.name));
  $('ros1').innerHTML+=nw.map(x=>{const b=bio(x.id);return `<tr><td class="no">${x.no?'#'+x.no:'<span class="tbd">–</span>'}</td><td><a class="pn" href="hracka.html#${x.id}">${esc(x.name)}</a></td><td>${b.pos}</td><td class="n">${b.h}</td></tr>`}).join('');}

// tabuľka hráčok: zoradenie kliknutím na hlavičku stĺpca
const spl=x=>x.split('/').map(Number);
const shot=v=>`${v[0]}/${v[1]} <b class="pc">${v[1]?Math.round(v[0]/v[1]*100)+' %':'–'}</b>`;
const PCOLS=[[p=>p[0]],[p=>p[1]],[p=>p[2]],[p=>p[3]],[p=>p[4]],[p=>p[5]],[p=>p[6]],[p=>p[13]],[p=>p[12]],[p=>p[14]],[p=>p[16],2],[p=>spl(p[7]),1],[p=>spl(p[7]),3],[p=>spl(p[8]),1],[p=>spl(p[8]),3],[p=>{const a=spl(p[7]),b=spl(p[8]);return[a[0]+b[0],a[1]+b[1]]},1],[p=>{const a=spl(p[7]),b=spl(p[8]);return[a[0]+b[0],a[1]+b[1]]},3],[p=>spl(p[9]),1],[p=>spl(p[9]),3],[p=>p[10]],[p=>p[11]],[p=>p[15]]];
const PLAB=EN?['#','Player','Min','Pts','Reb','Ast','Stl','TO','Blk','PF','Index','2PT','2PT %','3PT','3PT %','FG','FG %','FT','FT %','OReb','DReb','FD']
 :['#','Hráčka','Min','Body','Dosk.','Asist.','Zisky','Straty','Bloky','Fauly','Index','Za 2 b.','2 b. %','Za 3 b.','3 b. %','Streľba','Streľba %','Trest. hody','TH %','Ú. dosk.','O. dosk.','Získ. fauly'];
const PTIT=EN?['Number','Name','Minutes','Points','Total rebounds','Assists','Steals','Turnovers','Blocks','Personal fouls','Index: SBA efficiency per game','2-point shots made/attempted','2-point %','3-point shots made/attempted','3-point %','All field goals made/attempted','Field goal %','Free throws made/attempted','Free throw %','Offensive rebounds','Defensive rebounds','Fouls drawn']
 :['Číslo','Meno','Odohraté minúty','Body','Doskoky spolu','Asistencie','Získané lopty','Stratené lopty','Blokované strely','Fauly','Index: herná produktivita na zápas podľa SBA','Streľba za 2 body: premenené/pokusy','Úspešnosť za 2 body','Streľba za 3 body: premenené/pokusy','Úspešnosť za 3 body','Streľba spolu: premenené/pokusy','Úspešnosť streľby spolu','Trestné hody: premenené/pokusy','Úspešnosť trestných hodov','Doskoky v útoku','Doskoky v obrane','Získané fauly'];
let sCol=3,sDir=-1;
function plTable(){
  const key=p=>{const v=PCOLS[sCol][0](p),t=PCOLS[sCol][1];return t===1?v[0]-v[1]/1e4:t===3?(v[1]?v[0]/v[1]+v[1]/1e6:-1):v};
  const rows=[...PLAYERS].sort((a,b)=>{const x=key(a),y=key(b);return (typeof x==='string'?x.localeCompare(y,'sk'):x-y)*sDir||b[3]-a[3]});
  const fmt=(v,t)=>t===1?`${v[0]}/${v[1]}`:t===3?(v[1]?Math.round(v[0]/v[1]*100)+' %':'–'):t===2?(EN?v.toFixed(2):v.toFixed(2).replace('.',',')):v;
  return '<thead><tr>'+PLAB.map((h,i)=>`<th class="srt${i>1?' n':''}" data-c="${i}" title="${PTIT[i]}" aria-sort="${i===sCol?(sDir<0?'descending':'ascending'):'none'}"><button type="button">${h}<i>${i===sCol?(sDir<0?'▼':'▲'):''}</i></button></th>`).join('')+'</tr></thead><tbody>'+
   rows.map(p=>'<tr>'+PCOLS.map(([f,t],i)=>i===1?`<td><a class="pn" href="hracka.html#${p[0]}">${esc(p[1])}</a></td>`:`<td class="${i>1?'n':''}${i===sCol?' on':''}">${fmt(f(p),t)}</td>`).join('')+'</tr>').join('')+'</tbody>';
}

// profil člena realizačného tímu: clen.html#id
function renderStaff(){const el=$('clen');if(!el)return;const m=STAFF.find(x=>x[0]===location.hash.slice(1));const h=document.querySelector('.page-h h1');
  if(!m){el.innerHTML=`<p><a class="btn" href="realizacny-tim.html">${L.staffBack}</a></p>`;return;}
  if(h)h.textContent=m[1];document.title=m[1]+' | Get Results Academy';const bio=EN?m[5]:m[4];
  el.innerHTML=`<p class="meta" style="margin:0 0 14px">${esc(EN?m[3]:m[2])}</p><p class="lead">${bio?esc(bio):L.soon}</p><p style="margin-top:22px"><a class="btn" href="realizacny-tim.html">${L.staffBack}</a></p>`;}
const ini=n=>n.replace(/^(MUDr\.|Mgr\.|Ing\.|PhDr\.|Bc\.)\s*/,'').split(',')[0].split(' ').map(w=>w[0]).join('').slice(0,2);
const sph=m=>(typeof PHOTOS!=='undefined'&&PHOTOS.includes(m[0]))?`<img src="${BASE}assets/staff/${m[0]}.jpg" alt="">`:`<span aria-hidden="true">${esc(ini(m[1]))}</span>`;
if($('staff')){$('staff').innerHTML=STAFF.map(m=>`<li><button type="button" data-id="${m[0]}"><span class="ph">${sph(m)}</span><b>${esc(m[1])}</b><small>${esc(EN?m[3]:m[2])}</small></button></li>`).join('');
  const dl=document.createElement('dialog');dl.className='sbio';document.body.appendChild(dl);
  const open=id=>{const m=STAFF.find(x=>x[0]===id);if(!m)return;const bio=EN?m[5]:m[4];
    dl.innerHTML=`<button type="button" class="x" aria-label="${L.close}">×</button><div class="ph">${sph(m)}</div><h3>${esc(m[1])}</h3><p class="meta">${esc(EN?m[3]:m[2])}</p><p>${bio?esc(bio):L.soon}</p>`;
    dl.querySelector('.x').onclick=()=>dl.close();dl.showModal();history.replaceState(null,'','#'+id);};
  dl.addEventListener('click',e=>{if(e.target===dl)dl.close()});dl.addEventListener('close',()=>history.replaceState(null,'',location.pathname));
  $('staff').addEventListener('click',e=>{const bt=e.target.closest('button[data-id]');if(bt)open(bt.dataset.id)});
  if(location.hash)open(location.hash.slice(1));}
if($('clen')){renderStaff();addEventListener('hashchange',()=>{renderStaff();scrollTo(0,0)});}

const st=$('stats');
if(st)st.addEventListener('click',e=>{const th=e.target.closest('th.srt');if(!th)return;const c=+th.dataset.c;
  if(c===sCol)sDir=-sDir;else{sCol=c;sDir=c<2?1:-1;}st.innerHTML=plTable();});
function show(v){
  document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.v===v)));
  st.innerHTML=v==='tab'
   ?'<thead><tr>'+L.tab.map((h,i)=>`<th${i>1?' class="n"':''}>${h}</th>`).join('')+'</tr></thead><tbody>'+TABLE.map((r,i)=>`<tr${r[0]===US?' class="us"':''}><td>${i+1}</td><td>${esc(r[0])}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td><td class="n">${r[4]}</td><td class="n">${r[5]}</td></tr>`).join('')+'</tbody>'
   :plTable();
}
// novinky so stránkovaním (#strana-2, #strana-3 ...)
const newsEl=$('news');
function renderNews(){
  const per=+newsEl.dataset.per||10,pages=Math.max(1,Math.ceil(NEWS.length/per));
  let pg=+((location.hash.match(/^#strana-(\d+)$/)||[])[1]||1);if(newsEl.dataset.nopager)pg=1;pg=Math.min(Math.max(pg,1),pages);
  const fdate=s=>{const x=new Date(s+'T12:00:00');return EN?x.getDate()+' '+MON[x.getMonth()]+' '+x.getFullYear():x.getDate()+'. '+(x.getMonth()+1)+'. '+x.getFullYear()};
  newsEl.innerHTML=NEWS.slice((pg-1)*per,pg*per).map(n=>(EN&&n.en)?{...n,...n.en}:n).map(n=>`<li><span class="meta">${fdate(n.d)} | ${esc(n.tag)}</span><h3>${esc(n.t)}</h3><p>${esc(n.p)}</p></li>`).join('');
  const pr=$('pager');if(!pr)return;
  pr.innerHTML=pages<2?'':Array.from({length:pages},(_,i)=>`<a href="#strana-${i+1}"${i+1===pg?' aria-current="page"':''}>${i+1}</a>`).join('');
}
if(newsEl){renderNews();addEventListener('hashchange',()=>{renderNews();scrollTo(0,0)});}

// profil hráčky: hracka.html#číslo
function renderBio(){const el=$('bio');if(!el)return;const n=+location.hash.slice(1),p=PLAYERS.find(x=>x[0]===n);
  const h=document.querySelector('.page-h h1');
  const np=!p&&typeof NEWP!=='undefined'&&NEWP.find(x=>x.id===location.hash.slice(1));
  if(np){if(h)h.innerHTML=(np.no?`<span class="bno">#${np.no}</span>`:'')+esc(np.name);document.title=np.name+' | Get Results Academy';
    const bb=bio(np.id),t=(v,k)=>`<div><b>${v}</b><span>${k}</span></div>`,pct=s=>{const[m,a]=s.split('/').map(Number);return a?Math.round(m/a*100)+' %':'–'};
    el.innerHTML=`<p class="lead">${L.newF} ${esc(np.from)}.</p><div class="tiles bio">${t(bb.pos,L.pos)}${t(bb.h,L.ht)}</div>${bb.has?'':`<p class="note" style="margin:-6px 0 26px">${L.tbd}</p>`}
    <div class="mh keep"><h2>${L.prevS} ${esc(np.from)}</h2></div>`+np.prev.map(r=>`<h3 class="meta" style="margin:18px 0 10px">${esc(EN?r[1]:r[0])}</h3>
    <div class="tiles">${t(r[2],L.gp)}${t(r[3],L.pl[3])}${t(r[4],L.pl[4])}${t(r[5],L.pl[5])}${t(r[6],L.pl[6])}</div>
    <div class="tiles">${t(pct(r[7]),L.pl[7]+' | '+r[7])}${t(pct(r[8]),L.pl[8]+' | '+r[8])}${t(pct(r[9]),L.pl[10]+' | '+r[9])}</div>`).join('')+
    `<p class="note">${L.prevN} <a class="pn" href="${np.sba}" target="_blank" rel="noopener">${L.sbaP}</a></p><p><a class="btn" href="supiska.html">${L.roster}</a></p>`;return;}
  if(!p){el.innerHTML=`<p>${L.bioNone} <a class="pn" href="supiska.html">${L.roster}</a></p>`;return;}
  if(h)h.innerHTML=`<span class="bno">#${p[0]}</span>${esc(p[1])}`;document.title=p[1]+' | Get Results Academy';
  const sp=x=>x.split('/').map(Number),pct=([m,a])=>a?Math.round(m/a*100)+' %':'–';
  const two=sp(p[7]),three=sp(p[8]),fg=[two[0]+three[0],two[1]+three[1]],ft=sp(p[9]);
  const t=(v,k)=>`<div><b>${v}</b><span>${k}</span></div>`;
  const bb=bio(p[0]);
  el.innerHTML=`<div class="tiles bio">${t(bb.pos,L.pos)}${t(bb.h,L.ht)}</div>${bb.has?'':`<p class="note" style="margin:-6px 0 26px">${L.tbd}</p>`}
  <div class="mh keep"><h2>${L.season}</h2></div>
  <div class="tiles">${t(p[3],L.pl[3])}${t(p[4],L.pl[4])}${t(p[5],L.pl[5])}${t(p[6],L.pl[6])}${t(p[2],L.pl[2])}</div>
  <div class="tiles">${t(pct(two),L.pl[7]+' | '+p[7])}${t(pct(three),L.pl[8]+' | '+p[8])}${t(pct(fg),L.pl[9]+' | '+fg.join('/'))}${t(pct(ft),L.pl[10]+' | '+p[9])}</div>
  <p class="note">${L.bioNote}</p>
  <p><a class="btn" href="supiska.html">${L.roster}</a></p>`;}
if($('bio')){renderBio();addEventListener('hashchange',()=>{renderBio();scrollTo(0,0)});}

if(st){document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>show(b.dataset.v)));show('tab');}
