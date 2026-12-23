#!/usr/bin/env python3
"""Zostaví web GRA z častí v tomto priečinku.
   Výstup: ../*.html, ../site.css, ../site.js  a náhľad pre artifact do PREVIEW.
   Použitie: python3 build.py"""
import json, os, shutil, sys, time
VER = time.strftime('%Y%m%d%H%M')

SRC = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(SRC)
PREVIEW = sys.argv[1] if len(sys.argv) > 1 else None

css = open(f'{SRC}/site.css', encoding='utf-8').read()
data = open(f'{SRC}/data.js', encoding='utf-8').read()
secs = json.load(open(f'{SRC}/sections.json', encoding='utf-8'))

IGU = 'https://www.instagram.com/getresults.academy/'
YTU = 'https://www.youtube.com/@gr.basketball'
IG = '<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>'
YT = '<svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>'
WM = ('<svg class="wm" viewBox="0 0 1480 112" role="img" aria-label="GET RESULTS ACADEMY"><g font-family="Graduate, Rockwell, serif" font-size="96" stroke-linejoin="miter" stroke-miterlimit="2.5">'
      '<text x="20" y="94" textLength="1440" lengthAdjust="spacingAndGlyphs" fill="#C69F52" stroke="#C69F52" stroke-width="17">GET RESULTS ACADEMY</text>'
      '<text x="20" y="94" textLength="1440" lengthAdjust="spacingAndGlyphs" fill="#0A0A0A" stroke="#0A0A0A" stroke-width="8">GET RESULTS ACADEMY</text></g></svg>')
SOC = f'<div class="soc"><a href="{IGU}" aria-label="Instagram">{IG}</a><a href="{YTU}" aria-label="YouTube">{YT}</a></div>'

# súbor stránky, názov v menu, titulok
PAGES = [
    ('novinky.html', 'Novinky'),
    ('program.html', 'Program'),
    ('supiska.html', 'Súpiska'),
    ('realizacny-tim.html', 'Realizačný tím'),
    ('statistiky.html', 'Štatistiky'),
    ('ako-trenujeme.html', 'Ako trénujeme'),
    ('fotogaleria.html', 'Fotogaléria'),
    ('o-nas.html', 'O nás'),
    ('partneri.html', 'Partneri'),
    ('kontakt.html', 'Kontakt'),
]

EXTRA_CSS = '''\n.tl.tli{display:inline-grid;place-items:center;color:#000;font:700 11px/1 var(--f-head);letter-spacing:.02em}\n.tl.tli.big{display:grid;font-size:24px}\n.tiles b .tbd{font:inherit;color:#BBB;letter-spacing:0}\n.tbd{color:#AAA}\n.ros{max-width:760px!important}\n.tiles.bio b{font-size:28px}\n.btn:hover,.btn:focus-visible{background:#fff!important;color:#000!important;box-shadow:inset 0 0 0 2px #000;text-decoration:none}\n.btn:active{background:#000!important;color:#fff!important}\n#stats th.srt:nth-child(-n+2),#stats tbody td:nth-child(-n+2){position:sticky;z-index:1}\n#stats th.srt:nth-child(1),#stats tbody td:nth-child(1){left:0;min-width:44px;max-width:44px;box-sizing:border-box}\n#stats th.srt:nth-child(2),#stats tbody td:nth-child(2){left:44px;white-space:nowrap;box-shadow:1px 0 0 var(--rule)}\n#stats tbody td:nth-child(-n+2){background:#fff}\n#stats th.srt:nth-child(-n+2){background:#000}\nth.srt{padding:0}\nth.srt button{all:unset;cursor:pointer;display:block;padding:10px;white-space:nowrap;width:100%;box-sizing:border-box}\nth.srt.n button{text-align:right}\nth.srt button:hover,th.srt button:focus-visible{text-decoration:underline}\nth.srt i{font-style:normal;font-size:9px;margin-left:4px}\nth.srt[aria-sort=descending] button,th.srt[aria-sort=ascending] button{color:#3DBE6A}\n#stats td.on{background:#F4F4F4;font-weight:700}\na.pn{color:inherit;text-decoration:underline;text-decoration-color:#BBB;text-underline-offset:3px}\na.pn:hover{text-decoration-color:#000}\n.bno{display:inline-block;min-width:1.4em;margin-right:14px;padding-right:14px;border-right:2px solid #000}\n.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));border:1px solid var(--rule);margin-bottom:16px}\n.tiles>div{padding:16px 18px;border-left:1px solid var(--rule);display:grid;gap:4px}\n.tiles>div:first-child{border-left:0}\n.tiles b{font:700 34px/1 var(--f-head)}\n.tiles span{font:600 11px/1.3 var(--f-body);text-transform:uppercase;letter-spacing:.06em;color:#555}\n@media (max-width:560px){.tiles{grid-template-columns:1fr 1fr}.tiles>div{border-left:0;border-top:1px solid var(--rule)}}\na.ev{color:inherit;text-decoration:none;display:block}\na.ev:hover{background:#1A1A1A;text-decoration:none}\na.ev:hover .op span{text-decoration:underline}\n.res .bx{display:block;font:600 11px/1.4 var(--f-body);text-transform:uppercase;letter-spacing:.05em;color:#555;text-decoration:underline}\n.ros{max-width:560px}\n.ct2{grid-template-columns:repeat(2,1fr);margin-bottom:28px;padding-bottom:28px;border-bottom:1px solid var(--rule)}\n.ct2 a{font-weight:700}\n@media (max-width:760px){.ct,.ct2{grid-template-columns:1fr}}\nh1,h2,h3{letter-spacing:.01em}\n.intro .lead{font-size:clamp(26px,3.4vw,36px)!important;line-height:1.1!important}\n.kwa b,.cols3 h3{font-size:20px!important}\n.mh h2{font-size:28px}\n.vsrow .tm b{font-size:20px}\n.vsrow .mid{font-size:40px}\n.news3 h3{font-size:22px}\n@media (max-width:560px){.vsrow .tm b{font-size:17px}.vsrow .mid{font-size:30px}}\n.hd .soc .lang a{background:none;border:0;width:auto;height:auto;display:inline-block}\n.tmc .ha{font-weight:400;color:#777;font-size:12px;text-transform:uppercase;letter-spacing:.05em;margin-left:2px}\n.lang{display:flex;gap:2px;font:700 12px/1 var(--f-body);letter-spacing:.06em}\n.lang a{padding:8px 7px;color:#999}\n.lang a[aria-current]{color:#fff}\n.hd .tools{display:flex;align-items:center;gap:10px}\n.tl{width:22px;height:22px;object-fit:contain;flex:none;background:#fff;border-radius:4px;padding:2px;box-sizing:content-box}\n.ev .op{display:flex;align-items:center;gap:7px;min-width:0}\n.ev .op span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.tl.big{width:56px;height:56px;padding:6px;margin:0 auto 10px;display:block}\n.tmc{display:inline-flex;align-items:center;gap:10px}\n.tmc .tl{padding:0;width:26px;height:26px}\n@media (max-width:560px){.tl.big{width:40px;height:40px;padding:4px}}\n.mod>.wrap>.mh.keep{display:flex!important}\n.lead{font-size:18px;line-height:1.45;margin:0 0 8px;max-width:760px}\n.intro{padding-block:36px 32px;border-bottom:1px solid var(--rule)}\n.intro .lead{font:700 clamp(22px,3vw,30px)/1.2 var(--f-head);text-transform:uppercase;margin:0 0 22px;max-width:820px}\n.intro .kwa{margin-bottom:0}\n.kwa{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--rule);margin-bottom:22px}\n.kwa a{display:grid;gap:6px;padding:18px;border-left:1px solid var(--rule);color:inherit}\n.kwa a:first-child{border-left:0}\n.kwa a:hover{background:#F5F5F5;text-decoration:none}\n.kwa b{font:700 17px/1.2 var(--f-head);text-transform:uppercase}\n.kwa small{color:#555}\n.cols3{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:22px}\n.cols3>*{min-width:0}\n.cols3 h3{font-size:17px;margin-bottom:8px}\n.cols3 p{margin:0 0 10px}\n.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid var(--rule);margin-top:22px}\n.steps>div{padding:20px;border-left:1px solid var(--rule)}\n.steps>div:first-child{border-left:0}\n.steps b{font:700 32px/1 var(--f-head)}\n.steps h3{font-size:17px;margin:10px 0 6px}\n.steps p{margin:0}\n.faq{margin:0}\n.faq dt{font-weight:700;padding-top:14px;border-top:1px solid var(--rule)}\n.faq dd{margin:6px 0 14px}\n.faq a{text-decoration:underline}\n@media (max-width:760px){.kwa,.cols3,.steps{grid-template-columns:1fr}.kwa a,.steps>div{border-left:0;border-top:1px solid var(--rule)}.kwa a:first-child,.steps>div:first-child{border-top:0}}\n.pc{display:inline-block;min-width:44px;margin-left:6px}\n.pager{display:flex;gap:6px;flex-wrap:wrap;margin-top:24px}\n.pager a{min-width:38px;height:38px;display:grid;place-items:center;border:1px solid var(--rule);font-weight:700}\n.pager a:hover{border-color:var(--black);text-decoration:none}\n.pager a[aria-current]{background:var(--black);color:var(--white);border-color:var(--black)}\n#novinky .news3{grid-template-columns:1fr}\n.mid.nxd{text-transform:uppercase}\n.mid.nxd small{font-size:14px;color:#fff;margin-top:10px;letter-spacing:.04em}\n.mid.nxd .nxt{display:block;font:700 30px/1 var(--f-head);margin-top:8px}\n.staff{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:28px 20px}\n.staff button{all:unset;cursor:pointer;display:grid;gap:4px;width:100%}\n.staff .ph,.sbio .ph{aspect-ratio:1;background:#F2F2F2;display:grid;place-items:center;overflow:hidden;margin-bottom:10px}\n.staff .ph img,.sbio .ph img{width:100%;height:100%;object-fit:cover}\n.staff .ph span,.sbio .ph span{font:700 44px/1 var(--f-head);color:#BDBDBD}\n.staff b{font:700 19px/1.15 var(--f-head);text-transform:uppercase}\n.staff small{color:#777;font-size:14px;line-height:1.35}\n.staff button:hover b,.staff button:focus-visible b{text-decoration:underline}\n.sbio{border:0;padding:28px;max-width:420px;width:calc(100% - 32px);box-sizing:border-box}\n.sbio::backdrop{background:rgba(0,0,0,.6)}\n.sbio .ph{width:120px}\n.sbio .ph span{font-size:36px}\n.sbio h3{font:700 24px/1.1 var(--f-head);text-transform:uppercase;margin:0 0 4px}\n.sbio .meta{margin:0 0 14px;color:#777}\n.sbio .x{all:unset;cursor:pointer;position:absolute;top:10px;right:16px;font-size:28px;line-height:1}\n.ev.live .lvb{background:#E0262B;color:#fff;padding:2px 6px;font-weight:700;letter-spacing:.06em}\n@media (max-width:560px){.staff{grid-template-columns:1fr 1fr;gap:22px 14px}.staff b{font-size:16px}}
body{overflow-x:clip}
.vsrow:not(.one){grid-template-columns:minmax(0,1fr) auto minmax(0,1fr)}
.vsrow.one{grid-template-columns:1fr}
@media (max-width:560px){.sb .lbl{padding:0 10px;font-size:10px}.sb .arw{width:28px}}
.vsrow>*{min-width:0}
.vsrow .tm b{overflow-wrap:anywhere}
.next-m{min-width:0}
.next-m .meta{line-height:1.5}
@media (max-width:560px){.next-m{padding:18px}.vsrow .tm b{font-size:15px}.vsrow .mid{font-size:26px}}
/* Hlavička: logo a nápis na stred, menu pod ním */
.hd .wrap{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px 16px;padding-block:14px 0}
.hd .brand{grid-column:2;display:flex;align-items:center;gap:16px;text-decoration:none}
.hd .brand:hover{text-decoration:none}

.wm{height:34px;width:450px;max-width:100%;display:block}
.hd .soc{grid-column:3;justify-self:end}
.mnav{grid-column:1/-1;justify-content:center;border-top:1px solid #222;margin-top:6px}
.mnav a{padding:14px 12px}
.mnav a[aria-current="page"]{box-shadow:inset 0 -3px 0 #fff}
@media (max-width:760px){.hd .wrap{grid-template-columns:auto 1fr}.hd .brand{grid-column:1}.hd .soc{grid-column:2}.wm{height:22px;width:291px}.mnav{justify-content:flex-start}}
@media (max-width:420px){.wm{height:18px;width:238px}}
/* Lišta: výhry zelenou, prehry červenou */
.ev .rs .w{color:#3DBE6A}
.ev .rs .l{color:#F0605A}
.res .w{color:#1E8E3E}
.res .l{color:#D32F2F}
/* Podstránka */
.page-h{border-bottom:1px solid var(--rule)}
.page-h .wrap{padding-block:30px 22px}
.page-h h1{font-size:clamp(30px,4.4vw,44px)}
.mod>.wrap>.mh:first-child{display:none}
.mod{border-bottom:0}
.lead{font-size:18px;max-width:60ch;margin:0 0 12px}
.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.cards a{display:block;border:1px solid var(--black);padding:16px 18px;font:700 16px/1.2 var(--f-head);text-transform:uppercase}
.cards a:hover{background:var(--black);color:var(--white);text-decoration:none}
@media (max-width:760px){.cards{grid-template-columns:1fr 1fr}}
'''

RENDER = r'''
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
'''

FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
         '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Graduate&family=Barlow+Condensed:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap">')


T = {
 'sk': dict(rail='Program zápasov', railh='Program<br>zápasov', prev='Predchádzajúci zápas', nextb='Ďalší zápas', home='Get Results Academy, úvod', menu='Hlavné menu',
            cana='Basketbalová akadémia Čaňa', desc='Get Results Academy, basketbalová akadémia z Košíc. Kadetky U17.'),
 'en': dict(rail='Game schedule', railh='Game<br>schedule', prev='Previous game', nextb='Next game', home='Get Results Academy, home', menu='Main menu',
            cana='Basketball Academy Čaňa', desc='Get Results Academy, a girls basketball academy in Košice, Slovakia. Girls U17.'),
}
PAGES_EN = dict([('novinky.html','News'),('program.html','Schedule'),('supiska.html','Roster'),('realizacny-tim.html','Coaching staff'),
  ('statistiky.html','Stats'),('ako-trenujeme.html','How we train'),('fotogaleria.html','Gallery'),('o-nas.html','About us'),('partneri.html','Partners'),('kontakt.html','Contact')])


def langsw(cur, lang):
    sk = cur if lang == 'sk' else '../' + cur
    en = 'en/' + cur if lang == 'sk' else cur
    return (f'<span class="lang"><a href="{sk}" hreflang="sk"{" aria-current=\"true\"" if lang == "sk" else ""}>SK</a>'
            f'<a href="{en}" hreflang="en"{" aria-current=\"true\"" if lang == "en" else ""}>EN</a></span>')


def header(cur, lang):
    t = T[lang]
    names = dict(PAGES) if lang == 'sk' else PAGES_EN
    nav = '\n'.join(f'      <a href="{f}"{" aria-current=\"page\"" if f == cur else ""}>{names[f]}</a>' for f, _ in PAGES)
    soc = SOC.replace('<div class="soc">', '<div class="soc">' + langsw(cur, lang), 1)
    return f"""<div class="sb" aria-label="{t['rail']}">
  <div class="wrap">
    <div class="lbl">{t['railh']}</div>
    <button class="arw" type="button" id="prev" aria-label="{t['prev']}">‹</button>
    <div class="rail" id="rail"></div>
    <button class="arw" type="button" id="next" aria-label="{t['nextb']}">›</button>
  </div>
</div>

<header class="hd">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="{t['home']}">{WM}</a>
    {soc}
    <nav class="mnav" aria-label="{t['menu']}">
{nav}
      <a href="https://shop.grbasketball.eu">Shop</a>
    </nav>
  </div>
</header>
"""


def footer(lang, pre):
    return f"""
<div class="partners"><div class="wrap"><img src="{pre}assets/ba-cana.png" alt="{T[lang]['cana']}"></div></div>
<footer>
  <div class="wrap">
    <div class="lg"><img src="{pre}assets/gr-heart-white.png" alt="GR"><span>© 2026 Get Results Academy | Košice</span></div>
    {SOC}
  </div>
</footer>
"""


secs_en = json.load(open(f'{SRC}/sections_en.json', encoding='utf-8'))


def section(sid, src=None):
    return f'<section class="mod" id="{sid}">{(src or secs)[sid]}\n  </section>'


def page_h(title):
    return f'<div class="page-h"><div class="wrap"><h1>{title}</h1></div></div>'


BODIES = {
    'index.html': ('Get Results Academy | Košice', '''
<section class="intro"><div class="wrap">
<p class="lead">Dievčenský basketbalový tím z Košíc. Hráme súťaž kadetiek U17 a každý deň chceme byť o 1&nbsp;% lepšie.</p>
<div class="kwa">
<a href="o-nas.html"><span class="meta">Kto sme</span><b>Jeden tím, kadetky U17</b><small>V súťaži SBA ako BA Čaňa U16</small></a>
<a href="kontakt.html"><span class="meta">Kde</span><b>SOŠ Ostrovského, Košice</b><small>Tréningy aj domáce zápasy</small></a>
<a href="ako-trenujeme.html"><span class="meta">Ako</span><b>Rozvoj hráčky aj tímu</b><small>Tréning, kondícia, rozbor zápasov</small></a>
</div>
</div></section>
<section class="home"><div class="wrap"><div class="next-m" id="next-m"></div></div></section>
<section class="mod"><div class="wrap">
<div class="mh" style="display:flex"><h2>Novinky</h2><a href="novinky.html">Všetky novinky</a></div>
<ul class="list news3" id="news" data-per="2" data-nopager="1"></ul>
</div></section>'''),
    'ako-trenujeme.html': ('Ako trénujeme', '''<section class="mod"><div class="wrap">
<p class="lead">Náš cieľ je jednoduchý: byť každý deň o 1&nbsp;% lepšie. Rozvíjame každú hráčku zvlášť a zároveň celý tím.</p>
<div class="cols3">
<div><h3>Tréning</h3><p>Basketbalové zručnosti, herné situácie a tímová hra. Vedie ho hlavný tréner Lukáš Vilkovský.</p></div>
<div><h3>Kondícia</h3><p>Kondičná príprava pod vedením Natálie Seňovej, aby hráčky zvládli zápas aj celú sezónu.</p></div>
<div><h3>Rozbor zápasov</h3><p>Zápasy nahrávame a s hráčkami ich rozoberáme na videu. Vidia, čo fungovalo a čo zlepšiť.</p></div>
</div>
</div></section>
<section class="mod"><div class="wrap">
<div class="mh keep"><h2>Kde trénujeme</h2></div>
<p style="margin:0 0 6px"><b>SOŠ informačných technológií, Ostrovského 2333/1, 040 01 Košice</b></p>
<p style="margin:0 0 14px">Tu trénujeme a hráme aj domáce zápasy.</p>
<a class="btn" href="https://www.google.com/maps/search/?api=1&amp;query=Ostrovsk%C3%A9ho+2333%2F1%2C+040+01+Ko%C5%A1ice">Otvoriť mapu</a>
</div></section>'''),
    'clen.html': ('Realizačný tím', '<section class="mod"><div class="wrap" id="clen"></div></section>'),
    'hracka.html': ('Hráčka', '<section class="mod"><div class="wrap" id="bio"></div></section>'),
    'partneri.html': ('Partneri', '''<section class="mod"><div class="wrap">
<p class="lead">Partnerov pripravujeme. Ak chcete podporiť dievčenský basketbal v Košiciach, ozvite sa nám.</p>
<div class="cols3">
<div><h3>Koho podporíte</h3><p>Tím mladých hráčok, ktoré hrajú celoslovenskú súťaž SBA v kategórii kadetky U17.</p></div>
<div><h3>Kde vás uvidia</h3><p>Domáce zápasy v Košiciach, náš web a Instagram, ktorý sledujú hráčky, rodičia a fanúšikovia.</p></div>
<div><h3>Ako začať</h3><p>Napíšte nám a dohodneme formu spolupráce, ktorá sedí vám aj nám.</p><p><a class="btn" href="mailto:getresultsbasketball@gmail.com">Napísať nám</a></p></div>
</div>
</div></section>'''),
}
for f, n in PAGES:
    sid = f[:-5]
    if f not in BODIES:
        BODIES[f] = (n, section(sid))


BODIES_EN = {
    'index.html': ('Get Results Academy | Košice', """
<section class="intro"><div class="wrap">
<p class="lead">A girls basketball team from Košice, Slovakia. We play in the girls U17 league and want to get 1&nbsp;% better every day.</p>
<div class="kwa">
<a href="o-nas.html"><span class="meta">Who we are</span><b>One team, girls U17</b><small>Listed in the SBA league as BA Čaňa U16</small></a>
<a href="kontakt.html"><span class="meta">Where</span><b>SOŠ Ostrovského, Košice</b><small>Practices and home games</small></a>
<a href="ako-trenujeme.html"><span class="meta">How</span><b>Player and team development</b><small>Practice, conditioning, game analysis</small></a>
</div>
</div></section>
<section class="home"><div class="wrap"><div class="next-m" id="next-m"></div></div></section>
<section class="mod"><div class="wrap">
<div class="mh" style="display:flex"><h2>News</h2><a href="novinky.html">All news</a></div>
<ul class="list news3" id="news" data-per="2" data-nopager="1"></ul>
</div></section>"""),
    'ako-trenujeme.html': ('How we train', """<section class="mod"><div class="wrap">
<p class="lead">Our goal is simple: get 1&nbsp;% better every day. We develop each player individually and the team as a whole.</p>
<div class="cols3">
<div><h3>Practice</h3><p>Basketball skills, game situations and team play, led by head coach Lukáš Vilkovský.</p></div>
<div><h3>Conditioning</h3><p>Strength and conditioning with Natália Seňová, so players are ready for every game and the whole season.</p></div>
<div><h3>Game analysis</h3><p>We film our games and review them on video with the players, so they see what worked and what to improve.</p></div>
</div>
</div></section>
<section class="mod"><div class="wrap">
<div class="mh keep"><h2>Where we train</h2></div>
<p style="margin:0 0 6px"><b>SOŠ informačných technológií, Ostrovského 2333/1, 040 01 Košice</b></p>
<p style="margin:0 0 14px">We practice and play our home games here.</p>
<a class="btn" href="https://www.google.com/maps/search/?api=1&amp;query=Ostrovsk%C3%A9ho+2333%2F1%2C+040+01+Ko%C5%A1ice">Open map</a>
</div></section>"""),
    'clen.html': ('Coaching staff', '<section class="mod"><div class="wrap" id="clen"></div></section>'),
    'hracka.html': ('Player', '<section class="mod"><div class="wrap" id="bio"></div></section>'),
    'partneri.html': ('Partners', """<section class="mod"><div class="wrap">
<p class="lead">Partners coming soon. If you would like to support girls basketball in Košice, get in touch.</p>
<div class="cols3">
<div><h3>Who you support</h3><p>A team of young players competing in the national SBA league, girls U17.</p></div>
<div><h3>Where you are seen</h3><p>Home games in Košice, our website and our Instagram, followed by players, parents and fans.</p></div>
<div><h3>How to start</h3><p>Write to us and we will agree on a partnership that suits both sides.</p><p><a class="btn" href="mailto:getresultsbasketball@gmail.com">Write to us</a></p></div>
</div>
</div></section>"""),
}
for f, n in PAGES:
    if f not in BODIES_EN:
        BODIES_EN[f] = (PAGES_EN[f], section(f[:-5], secs_en))

HEAD = '''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
{alt}
<link rel="icon" href="{pre}assets/favicon.png">
{fonts}
<link rel="stylesheet" href="{pre}site.css?v={ver}">
</head>
<body>
'''

open(f'{OUT}/site.css', 'w', encoding='utf-8').write(css + EXTRA_CSS)
open(f'{OUT}/site.js', 'w', encoding='utf-8').write(data + RENDER)
os.makedirs(f'{OUT}/en', exist_ok=True)
for lang, bodies, out, pre in (('sk', BODIES, OUT, ''), ('en', BODIES_EN, f'{OUT}/en', '../')):
    for f, (title, body) in bodies.items():
        t = title if f == 'index.html' else f'{title} | Get Results Academy'
        ph = '' if f == 'index.html' else page_h(title)
        alt = f'<link rel="alternate" hreflang="{"en" if lang == "sk" else "sk"}" href="{"en/" + f if lang == "sk" else "../" + f}">'
        html = (HEAD.format(ver=VER, title=t, fonts=FONTS, lang=lang, desc=T[lang]['desc'], pre=pre, alt=alt) + header(f, lang) + '\n<main>\n' + ph + '\n' + body
                + '\n</main>\n' + footer(lang, pre) + f'<script src="{pre}site.js?v={VER}"></script>\n</body>\n</html>\n')
        open(f'{out}/{f}', 'w', encoding='utf-8').write(html)

if PREVIEW:
    os.makedirs(PREVIEW, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith(('.html', '.css', '.js')):
            shutil.copy(f'{OUT}/{f}', f'{PREVIEW}/{f}')
    shutil.copytree(f'{OUT}/assets', f'{PREVIEW}/assets', dirs_exist_ok=True)
    shutil.copytree(f'{OUT}/en', f'{PREVIEW}/en', dirs_exist_ok=True)
    # titulná stránka pre artifact bez vlastnej kostry
    i = open(f'{OUT}/index.html', encoding='utf-8').read()
    body = i[i.index('<body>') + 7:i.index('</body>')]
    open(f'{PREVIEW}/academy.html', 'w', encoding='utf-8').write('<title>Get Results Academy</title>\n' + FONTS + '\n<link rel="stylesheet" href="site.css?v=' + VER + '">\n' + body)
print('ok')
