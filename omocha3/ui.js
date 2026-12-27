// 画面と 進みかた（5れつ お試し版）
'use strict';
const VER='お試し 0.1',LAST=STAGES.length;
const I={
 kake:'<svg class="i" viewBox="0 0 24 24"><path d="M12 1.500 20 9l-8 13.500L4 9z" fill="#ff5fa8"/><path d="M12 1.500 15.500 9 12 22.500 8.500 9z" fill="#ffb3d8"/><path d="M4 9h16l-4.500 0L12 1.500 8.500 9z" fill="#ffe3f1"/></svg>',
 heart:'<svg class="i" viewBox="0 0 24 24"><path d="M12 21C3 14.500 1.500 10.500 1.500 7.500a5.200 5.200 0 0 1 10.500-1.500 5.200 5.200 0 0 1 10.500 1.500c0 3-1.500 7-10.500 13.500z" fill="#ff5a86"/><ellipse cx="7" cy="7" rx="2.200" ry="1.600" fill="#ffc2d4"/></svg>',
 nI:'<svg viewBox="0 0 28 28"><path d="M9 8.500V7a5 5 0 0 1 10 0v1.500" fill="none" stroke="currentColor" stroke-width="3"/><path d="M5 9h18l1.500 13.500a2.500 2.500 0 0 1-2.500 2.500H6a2.500 2.500 0 0 1-2.500-2.500z" fill="currentColor"/><path d="M14 12.200l1.600 3.100 3.400.5-2.500 2.400.6 3.400-3.100-1.600-3.100 1.600.6-3.400-2.500-2.400 3.400-.5z" fill="#8a5228"/></svg>',
 tic:'<svg viewBox="0 0 64 48"><path d="M4 8h56v10a6 6 0 0 0 0 12v10H4V30a6 6 0 0 0 0-12z" fill="#ffb52e" stroke="#a86a06" stroke-width="3" stroke-linejoin="round"/><path d="M46 11v26" stroke="#a86a06" stroke-width="2.500" stroke-dasharray="3 4"/><text x="25" y="31" text-anchor="middle" font-family="Pop" font-size="19" fill="#fff" stroke="#a83a10" stroke-width="4" paint-order="stroke">10</text></svg>',
 key:'<svg viewBox="0 0 28 28"><path d="M14 3 3 12v13h22V12z" fill="currentColor"/><path d="M14 22.500c-5-3.600-5.800-5.700-5.800-7.300a2.900 2.900 0 0 1 5.800-.8 2.900 2.900 0 0 1 5.800.8c0 1.600-.8 3.700-5.800 7.300z" fill="#ff7a9c"/></svg>',
 coin:'<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="13" r="10" fill="#b8741a"/><circle cx="12" cy="11.6" r="10" fill="#ffcf3a"/><circle cx="12" cy="11.6" r="6.6" fill="#ffe98a"/><path d="M12 6.200l1.700 3.500 3.900.5-2.900 2.700.8 3.800-3.500-1.900-3.500 1.900.8-3.800-2.900-2.700 3.900-.5z" fill="#d18f1c"/></svg>',
 neji:'<svg class="i" viewBox="0 0 24 24"><g fill="#9fb4c8"><circle cx="12" cy="12" r="7.4"/><g id="t"><rect x="10" y="1.6" width="4" height="20.8" rx="1.4"/><rect x="10" y="1.6" width="4" height="20.8" rx="1.4" transform="rotate(60 12 12)"/><rect x="10" y="1.6" width="4" height="20.8" rx="1.4" transform="rotate(120 12 12)"/></g></g><circle cx="12" cy="12" r="3.4" fill="#4b6078"/></svg>',
 bat:'<svg class="i" viewBox="0 0 24 24"><rect x="8.6" y="1.4" width="6.8" height="4" rx="1.2" fill="#e8edf2"/><rect x="5.4" y="4" width="13.2" height="18.6" rx="3" fill="#35b05c"/><rect x="5.4" y="4" width="13.2" height="5" rx="2.4" fill="#ffc928"/><path d="M13 9.6 8.6 15.4h3L11 20l4.6-6h-3z" fill="#fff"/></svg>',
 star:'<svg class="i" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.800 9.200l7.1-.9z" fill="#ffc21f" stroke="#a86a06" stroke-width="1.6" stroke-linejoin="round"/></svg>',
 star0:'<svg class="i" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.800 9.200l7.1-.9z" fill="#cdb890" stroke="#b39c70" stroke-width="1.6" stroke-linejoin="round"/></svg>',
 moon:'<svg class="i" viewBox="0 0 24 24"><path d="M15.500 2.500A10 10 0 1 0 21.500 16 8.600 8.600 0 0 1 15.500 2.500z" fill="#ffe06a"/></svg>',
 pause:'<svg viewBox="0 0 24 24"><rect x="5" y="4" width="5" height="16" rx="1.6" fill="currentColor"/><rect x="14" y="4" width="5" height="16" rx="1.6" fill="currentColor"/></svg>',
 l:'<svg viewBox="0 0 24 24"><path d="M16 4 7 12l9 8" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 r:'<svg viewBox="0 0 24 24"><path d="m8 4 9 8-9 8" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="20"><path d="M5 5l14 14M19 5 5 19" stroke="currentColor" stroke-width="4.500" stroke-linecap="round"/></svg>',
 up:'<svg class="i" viewBox="0 0 24 24"><path d="M12 3 21 13h-5v8H8v-8H3z" fill="#fff"/></svg>',
 snd:'<svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 5.500a9 9 0 0 1 0 13" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/></svg>',
 mut:'<svg viewBox="0 0 24 24"><path d="M3 9h4l6-5v16l-6-5H3z" fill="currentColor"/><path d="m16 9 6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>',
 lock:'<svg viewBox="0 0 24 24" width="24" height="24"><rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor"/><path d="M7.500 10V7a4.500 4.500 0 0 1 9 0v3" fill="none" stroke="currentColor" stroke-width="2.600"/></svg>',
 nS:'<svg viewBox="0 0 28 28"><path d="M4 25V9l10-6 10 6v16h-7v-8h-6v8z" fill="currentColor"/></svg>',
 nT:'<svg viewBox="0 0 28 28"><circle cx="7.500" cy="7" r="4" fill="currentColor"/><circle cx="20.500" cy="7" r="4" fill="currentColor"/><circle cx="14" cy="14.500" r="10" fill="currentColor"/><circle cx="10.500" cy="13" r="1.500" fill="#8a5228"/><circle cx="17.500" cy="13" r="1.500" fill="#8a5228"/><path d="M11 18q3 2.500 6 0" stroke="#8a5228" stroke-width="1.800" fill="none"/></svg>',
 nG:'<svg viewBox="0 0 28 28"><path d="M3 14a11 11 0 0 1 22 0z" fill="currentColor"/><path d="M3.300 16h21.400a11 11 0 0 1-21.400 0z" fill="currentColor" opacity=".55"/></svg>',
 nB:'<svg viewBox="0 0 28 28"><path d="M4 5q5-2.500 9 1v18q-4-3-9-1zM24 5q-5-2.500-9 1v18q4-3 9-1z" fill="currentColor"/></svg>'
};

const ui=()=>$('#ui');
const btn=(sel,f,root=document)=>{const b=typeof sel==='string'?root.querySelector(sel):sel;if(!b)return;b.addEventListener('pointerdown',e=>{e.stopPropagation();au.init()});b.addEventListener('click',e=>{e.stopPropagation();if(b.disabled)return;f(e,b)})};
// タイプの しるし：形でも わかる（四角・雲・星）
const TY=(t,c='')=>`<svg class="ty ${c}" viewBox="0 0 24 24" aria-label="${TYPE[t].n}"><g fill="${TYPE[t].c}" stroke="${TYPE[t].d}" stroke-width="2.200" stroke-linejoin="round">${['<rect x="3.500" y="3.500" width="17" height="17" rx="3.500"/>','<path d="M7 19.500a4.800 4.800 0 0 1-.6-9.500 6 6 0 0 1 11.400 0 4.800 4.800 0 0 1-.8 9.500z"/>','<path d="M12 2l3 6.400 7 .9-5.100 4.800 1.300 6.900L12 17.600 5.800 21l1.300-6.900L2 9.300l7-.9z"/>'][t]}</g></svg>`;
const RI={u:'<svg viewBox="0 0 24 24"><path d="M12 2l8.500 3v6.500c0 5.500-4 9-8.500 10.500-4.500-1.500-8.500-5-8.500-10.500V5z" fill="currentColor"/></svg>',s:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M12 1v7M12 16v7M1 12h7M16 12h7" stroke="currentColor" stroke-width="3"/></svg>',h:'<svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="currentColor"/></svg>'};
const RL=k=>`<span class="rl r${TOY[k].ro}">${RI[TOY[k].ro]}${ROLE[TOY[k].ro].n}</span>`;
const SI={atk:'<path d="M12 1l2.600 6.200L21 5l-2.600 6L23 14l-6.200 1.300L17 22l-5-4.400L7 22l.2-6.700L1 14l4.600-3L3 5l6.400 2.200z"/>',one:'<path d="M5 9a4 4 0 0 1 4-5h5a6 6 0 0 1 6 6v3a6 6 0 0 1-4 5.600V22H8v-4a6 6 0 0 1-3-5z"/>',gd:'<path d="M12 2l8.500 3v6.500c0 5.500-4 9-8.500 10.500-4.500-1.500-8.500-5-8.500-10.500V5z"/>',hl:'<path d="M12 21C3 14.500 1.500 10.500 1.500 7.500a5.200 5.200 0 0 1 10.500-1.500 5.200 5.200 0 0 1 10.500 1.500c0 3-1.500 7-10.500 13.500z"/>',rv:'<path d="M12 2l8 9h-5v5H9v-5H4z"/><rect x="5" y="18" width="14" height="4" rx="2"/>'};
const SKI=k=>`<svg class="ski" viewBox="0 0 24 24" fill="currentColor">${SI[k]}</svg>`;
const AR='<svg class="arw" viewBox="0 0 24 24"><path d="M3 9h9V4l9 8-9 8v-5H3z" fill="currentColor"/></svg>';
const starRow=(n,of=3)=>Array.from({length:of},(_,i)=>i<n?I.star:I.star0).join('');
const cleared=i=>!!S.st[i],openSt=()=>{let i=0;while(i<LAST-1&&cleared(i))i++;return i};
const num=v=>v<99.95?String(Math.round(v*10)/10):String(Math.round(v)),r0=v=>String(Math.round(v));
const teamNow=()=>eco.team(S),rkOf=k=>TOY[k].r;
const say=(k,t)=>pick(CH[k].say[t]||CH[k].say.tap),lineOf=(k,t)=>CH[k].say[t]||CH[k].say.tap;
let mode='',cur=0,sim=null,speed=1,paused=false,hold=null,tut=null;
const HOMEP=[LX-.12,LX+NL+.12,-1,9.75];
const RC2=['#6f9fbd','#3f8cff','#f0a01e','#ff5fa8'];
// この ステージに とくいな 子か
const good=(k,i=cur)=>STAGES[i].ty.some(t=>beats(TOY[k].ty,t));
const demo=()=>{const st=STAGES[cur];V.build(st);sim=new Sim(st,teamNow(),{first:1e9,seed:cur+3,mains:eco.mains(S)});sim.bat=1e6;S.party.forEach((k,i)=>{const r=TOY[k].ro==='u'?0:TOY[k].ro==='s'?1:2;let p=-1;for(const R of[r,1,2,0])for(const c of[1,3,0,4,2])if(p<0&&!sim.at(R*NL+c))p=R*NL+c;sim.place(i,p)});sim.ev.length=0};
const topBar=(l='')=>`<div class="top">${l}<div class="chip r">${I.neji}<span id="nj">${S.neji}</span></div><button class="sq" id="snd" aria-label="音">${S.mute?I.mut:I.snd}</button></div>`;
const nav=k=>`<nav class="n2">${[['home','ステージ',I.nS],['toys','なかま',I.nT]].map(([id,n,i])=>`<button data-n="${id}" class="${id===k?'on':''} ${id==='toys'&&id!==k&&canAny()?'dot':''}">${i}${n}</button>`).join('')}</nav>`;
const canAny=()=>{const L=[...eco.lineup(S),...S.party].filter(k=>canGrow(k)).join();return L&&S.bell.g!==L};
const canGrow=k=>S.toys[k].lv<eco.cap(S.toys[k])&&S.neji>=lvCost(S.toys[k].lv);
const wire=()=>{$$('nav button').forEach(b=>btn(b,()=>{SE.tap();if(b.dataset.n!==mode)go(b.dataset.n)}));btn('#snd',()=>{S.mute=S.mute?0:1;au.mute(!!S.mute);save();$('#snd').innerHTML=S.mute?I.mut:I.snd;SE.tap()})};
const toast=s=>{$$('.toast').forEach(e=>e.remove());const d=el(`<div class="toast">${s}</div>`);ui().append(d);setTimeout(()=>d.remove(),2100)};
const go=(m,o)=>{if(Th.on&&m!=='room')Th.close();mode=m;hold=null;paused=false;UI2[m](o);if(m!=='battle')wire()};
const SHH=350,homeBox=()=>[0,50,V.W,V.H-50-SHH-V.NB-6];
// 1回 タップ＝つれて いく・外す、2回 タップ＝その子の 画面
let tp1=null;const pickTap=(k,re)=>{const now=performance.now();if(tp1&&now-tp1.t<350&&tp1.k===k){const q=tp1;tp1=null;clearTimeout(q.w);S.pick=q.pick;S.party=q.party;save();$$('.toast').forEach(e=>e.remove());SE.ok();UI2.rmk=k;UI2.rt=0;go('room');return}
 if(tp1)clearTimeout(tp1.w);const q=tp1={k,t:now,pick:S.pick,party:[...S.party]},M=TOY[k].main,on=S.party.includes(k),no=s=>{q.w=setTimeout(()=>{if(mode==='toys'){SE.no();toast(s)}},360)};
 if(k==='tsumiki')return no('ツミキは いつも いっしょだよ');if(M){if(k===S.pick)return no('ほかの メインを タップで こうたい');S.pick=k}else if(on){if(S.party.length<2)return no('サブは 1人は つれて いこう');S.party=S.party.filter(i=>i!==k)}else{if(S.party.length>=PARTY)return no(`サブは ${PARTY}人まで。<br>先に 青い チェックの 子を 外してね`);S.party=[...S.party,k]}
 save();M||!on?SE.up():SE.pop();re()};
const chart=()=>`<div class="jan"><span>${TY(0)}<b>かちかち</b></span><i>${AR}</i><span>${TY(1)}<b>ふわふわ</b></span><i>${AR}</i><span>${TY(2)}<b>ぴかぴか</b></span><i>${AR}</i><span>${TY(0)}</span></div>`;
const UI2={
 title(){cur=openSt();demo();V.fit([0,170,V.W,V.H-300],HOMEP,.9);ui().innerHTML=`<div class="logo" style="top:max(36px,6%)">よふかし！<b>${[...'おもちゃ隊'].map(c=>`<i>${c}</i>`).join('')}</b><span class="sub">5れつの 戦い　お試し</span></div><div style="position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:calc(34px + var(--np));pointer-events:none" id="tp"><button class="b pe" style="font-size:25px;padding:14px 44px;min-height:64px">${Object.keys(S.st).length?'つづきから':'はじめる'}</button></div><div style="position:absolute;right:12px;bottom:10px;color:#cfd6f5;font-size:12px;pointer-events:none">${VER}</div>`;
  btn('#tp button',()=>{SE.ok();if(!cleared(0)&&!S.flag.t1)start(0);else go('home')})},
 home(){playSong('home');if(cur>openSt())cur=openSt();demo();V.fit(homeBox(),HOMEP,.8);this.homeUI()},
 homeUI(){const op=openSt(),st=STAGES[cur],fs=[...st.t,...(st.boss?[st.boss]:[])],L=eco.lineup(S),gd=[...new Set(st.ty.map(t=>(t+2)%3))];
  const one=(k,m)=>`<div class="pm ${good(k)?'gd':''}" style="--rc:${RC2[TOY[k].r]}"><img src="${icons[k]}" alt="${TOY[k].n}">${TY(TOY[k].ty)}${good(k)?'<em>とくい</em>':''}</div>`;
  ui().innerHTML=topBar(`<b class="pop" style="color:#fff;font-size:17px">お試し 5ステージ</b>`)+`<div class="sheet hm" style="height:${SHH+V.NB}px"><div class="nodes">${STAGES.map((q,i)=>`<button class="node ${i===cur?'on':''} ${i<=op?'':'lock'} ${q.boss?'boss':''}" data-i="${i}">${i<=op?`${i+1}<span class="s">${starRow(S.st[i]||0)}</span>`:I.lock}</button>`).join('')}</div>
   <div class="foes"><b class="pop">${st.n}</b>${fs.map(k=>`<span class="fo"><img src="${icons['f_'+k]}" alt="${FOES[k].n}">${TY(FOES[k].ty)}</span>`).join('')}</div>
   <p class="ai">${st.ty.map(t=>TY(t)+TYPE[t].n).join('と ')}が 多い<i>${AR}</i>${st.ty.length>2?'いろいろ つれて いこう':gd.map(t=>TY(t)+`<b>${TYPE[t].n}</b>`).join('と ')+'が とくい！'}</p>
   <div class="pt7" id="ch">${[...L,...S.party].map(one).join('')}${Array.from({length:PARTY-S.party.length},()=>'<div class="pm nil"></div>').join('')}</div><button class="b w chg" id="cg">つれて いく 子を かえる</button>
   <div style="padding:8px 14px 0"><button class="b" id="go" style="width:100%;font-size:24px;min-height:60px">しゅつげき！</button></div></div>`+nav('home');
  $$('.node').forEach(b=>btn(b,()=>{const i=+b.dataset.i;if(i>op){SE.no();return}SE.tap();cur=i;demo();V.fit(homeBox(),HOMEP,.8);this.homeUI();wire()}));btn('#cg',()=>{SE.tap();go('toys')});btn('#ch',()=>{SE.tap();go('toys')});btn('#go',()=>{SE.ok();start(cur)})},
 toys(){this.df=null;playSong('home');S.bell.g=[...eco.lineup(S),...S.party].filter(k=>canGrow(k)).join();save();this.toysUI()},
 toysUI(){const ms=TOYS.filter(d=>d.main),sb=TOYS.filter(d=>!d.main);const ch=Math.max(74,Math.min(134,Math.floor((V.H-V.NB-50-26-60-178)/3)));
  const cell=k=>{const q=S.toys[k],on=k==='tsumiki'||k===S.pick||S.party.includes(k);return`<button class="cell ${on?'in':''} ${canGrow(k)?'gr':''}" data-k="${k}" style="--rc:${RC2[TOY[k].r]}"><img src="${icons[k]}" alt="${TOY[k].n}">${TY(TOY[k].ty,'c')}${RL(k)}<span class="lv">Lv ${q.lv}</span></button>`};
  ui().innerHTML=`<div class="full"></div>`+topBar(`<b class="pop" style="color:#fff;font-size:17px">なかま</b>`)+`<div class="tm big" style="--ch:${ch}px"><p class="how"><b>1回 タップ</b>つれて いく<b>2回 タップ</b>大きな ページ</p><h4>メイン<small>ツミキと、もう 1人</small></h4><div class="grid g4" id="mn">${ms.map(d=>cell(d.k)).join('')}</div><h4>サブ<small>${S.party.length}／${PARTY}人</small></h4><div class="grid g4" id="al">${sb.map(d=>cell(d.k)).join('')}</div></div>
   <div class="ex" style="bottom:calc(var(--nb) + 10px)"><h5>タイプの あいしょう</h5>${chart()}<p>矢じるしの 先に 強い。<br>こうげき 1.5ばい、受ける ダメージも へる</p><div class="rls">${['u','s','h'].map(r=>`<span class="rl r${r}">${RI[r]}${ROLE[r].n}</span><b>${['前','まん中','後ろ'][['u','s','h'].indexOf(r)]}</b>`).join('')}</div></div>`+nav('toys');
  const re=()=>{this.toysUI();wire()};$$('.tm .cell[data-k]').forEach(b=>btn(b,()=>pickTap(b.dataset.k,re)))},
 stat(k){const t=S.toys[k],q=eco.stats(S,k),D=TOY[k],df=this.df&&this.df.k===k?this.df.a:null,cp=eco.cap(t),nx=t.lv<cp?eco.stats(S,k,{lv:t.lv+1}):null;
  const row=(i,n,c)=>`<div class="big3 ${df&&r0(df[i])!==r0(q[i])?'up':''}" style="--c:${c}"><span>${n}</span><b>${r0(q[i])}</b>${df&&r0(df[i])!==r0(q[i])?`<u>▲＋${r0(q[i])-r0(df[i])}</u>`:nx?`<em>つぎ ＋${Math.max(0,r0(nx[i])-r0(q[i]))}</em>`:'<em>さい高</em>'}</div>`;
  return`<div class="st3">${row('hp','HP','#2fae55')}${row('atk','こうげき','#e5432f')}${row('df','防御力','#3f8cff')}${D.hl?row('hl','なおす力','#e0407f'):''}</div><p class="lk2">${TY(D.ty)}<b>${TYPE[D.ty].n}</b>　強い：${TY((D.ty+1)%3)}${TYPE[(D.ty+1)%3].n}　弱い：${TY((D.ty+2)%3)}${TYPE[(D.ty+2)%3].n}</p>`},
 room(){playSong('talk');this.df=null;this.rmk=this.rmk||'tsumiki';this.rt=this.rt||0;Th.room(this.rmk);this.roomUI();setTimeout(()=>mode==='room'&&this.talk1('tap'),350)},
 talk1(t,s){const k=this.rmk;$$('.say').forEach(e=>e.remove());ui().append(el(`<div class="say" style="top:142px">${s||say(k,t)}</div>`));Th.poke();SE.voice(CH[k].v);clearTimeout(this.st);this.st=setTimeout(()=>$$('.say').forEach(e=>e.remove()),4200)},
 roomUI(){const k=this.rmk,t=S.toys[k],D=TOY[k],C=CH[k],cp=eco.cap(t),mx=t.lv>=cp,c=lvCost(t.lv),on=k==='tsumiki'||k===S.pick||S.party.includes(k);
  const grow=()=>`${this.stat(k)}<div class="acts"><button class="b ${on?'x':'u'}" id="eq">${k==='tsumiki'?'主役':on?(D.main?'えらび中':'はずす'):'つれて いく'}</button><button class="b ${mx||S.neji<c?'x':'g'}" id="lv" style="grid-column:span 2">${mx?'お試しの さい高 レベル！':`Lv ${t.lv+1}に する　${I.neji}${c}`}</button></div>`;
  const waza=()=>`<p class="wz">${RL(k)} ${ROLE[D.ro].t}</p><p class="wz">${D.d}</p><p class="wz sp"><b>ひっさつ</b>${D.sn}</p><p class="wz"><span class="skt" style="--c:${SK[D.sk].c}">${SKI(D.sk)}${SK[D.sk].n}</span> ${D.sd}</p>`;
  const prof=()=>`<dl class="pf"><dt>せいかく</dt><dd>${C.p}</dd><dt>すき</dt><dd>${C.l}</dd><dt>にがて</dt><dd>${C.x}</dd></dl>`;
  const say0=$('.say');ui().innerHTML=topBar(`<button class="b y bk2" id="bk">${I.l}もどる</button>`)+`<div class="rn"><button class="ar" id="rp" aria-label="前の なかま">${I.l}</button><div><small>${D.f}</small><h2>${D.n}</h2><div class="lvp"><span class="tag" style="--rc:${RC2[D.r]}">${RAR[D.r].n}</span><b>Lv ${t.lv}</b><i>さい高 ${cp}</i></div></div><button class="ar" id="rq" aria-label="つぎの なかま">${I.r}</button></div>
  <div class="sheet room" style="bottom:var(--nb)"><div class="tabs t4" style="grid-template-columns:repeat(3,1fr)">${['そだてる','わざ','プロフィール'].map((n,i)=>`<button class="${this.rt===i?'on':''}" data-t="${i}">${n}</button>`).join('')}</div>${[grow,waza,prof][this.rt]()}</div>`+nav('toys');if(say0)ui().append(say0);
  const re=()=>{this.roomUI();wire()},mv=d=>{SE.tap();this.df=null;this.rmk=TOYS[(D.i+d+TOYS.length)%TOYS.length].k;Th.room(this.rmk);re();this.talk1('tap')};btn('#rp',()=>mv(-1));btn('#rq',()=>mv(1));btn('#bk',()=>{SE.tap();go('toys')});$$('.t4 button').forEach(b=>btn(b,()=>{this.rt=+b.dataset.t;this.df=null;SE.tap();re()}));
  btn('#eq',()=>{if(k==='tsumiki'){SE.tap();toast('ツミキは いつも いっしょだよ');return}if(D.main){if(on){SE.tap();toast('もう つれて いく ことに なっているよ');return}S.pick=k;SE.up();this.talk1('put')}else if(on){if(S.party.length<2){SE.no();toast('サブは 1人は つれて いこう');return}S.party=S.party.filter(q=>q!==k);SE.pop()}else if(S.party.length<PARTY){S.party.push(k);SE.up();this.talk1('put')}else{SE.no();toast(`サブは ${PARTY}人まで。<br>先に だれかを 外してね`);return}save();re()});
  btn('#lv',()=>{const a=eco.stats(S,k);if(eco.lvUp(S,k)){this.df={k,a};SE.up();save();Th.poke();re()}else{SE.no();if(!mx)toast('ネジが たりないよ。<br>ステージで もらえるよ')}})},
 battle(){}
};
// ---------- たたかい
// ステージごとに 新しい ことを 1つだけ 教える（はじめての 時）
const INTRO={1:{h:'タイプの あいしょう',a:0,b:1,t:'この ステージは <b>ふわふわ</b>が 多い。<b>かちかち</b>の 子が よく きくよ！',u:'数字に「！」が つくと、よく きいた しるし。'},2:{h:'かたい あくむには',a:2,b:0,t:'<b>かちかち</b>の あくむには、<b>ぴかぴか</b>の 子が 強い！',u:'小さな 青い 数字は、あまり きいて いない しるし。'},3:{h:'光の あくむには',a:1,b:2,t:'<b>ぴかぴか</b>の あくむには、<b>ふわふわ</b>の 子が 強い！',u:'後ろの 子も ねらわれるよ。なおす子の 出番！'},4:{h:'大王が 来る！',boss:1,t:'大王は 力を ためて、<b>全体 こうげき</b>を して くる。',u:'赤い 線が いっぱいに なる 前に、ひっさつ「みんなの 守り」を 使おう。'}};
const intro=(i,f)=>{const q=INTRO[i];if(!q||S.flag['i'+i]){f();return}paused=true;const d=el(`<div class="dim"><div class="card2"><h2 style="font-size:24px">${q.h}</h2>${q.boss?`<div class="vs"><img src="${icons.f_boss1}" alt="" style="width:120px"></div>`:`<div class="vs"><span>${TY(q.a)}<b>${TYPE[q.a].n}</b></span><i>${AR}</i><span>${TY(q.b)}<b>${TYPE[q.b].n}</b></span></div>`}<p>${q.t}</p><p style="font-size:14px;margin:8px 0 14px;color:#7c5a34">${q.u}</p><button class="b" id="ik" style="width:100%;min-height:56px;font-size:21px">わかった！</button></div></div>`);ui().append(d);btn('#ik',()=>{SE.ok();S.flag['i'+i]=1;save();d.remove();paused=false;f()})};
const start=i=>{cur=i;mode='battle';if(Th.on)Th.close();const st=eco.stage(S,i);V.build(st);sim=new Sim(st,teamNow(),{wseed:1,mains:eco.mains(S)});for(const g of sim.G)g.v=.25;speed=S.flag.sp||1;paused=false;hold=null;ptr=null;got=0;sim.ev.length=0;tut=null;
  ui().innerHTML=`<div class="top"><div id="life">${I.moon}${'<i></i>'.repeat(10)}</div><div class="chip" id="wv" style="padding:0 11px">なみ 0</div><button class="sq" id="sp" style="margin-left:auto" aria-label="はやさ">×${speed}</button><button class="sq" id="ps" aria-label="とめる">${I.pause}</button></div><div id="eff"></div>
  <div class="tray t5"><div class="row"><div id="bat">${I.bat}<span></span></div><span id="hint"></span><span id="nx"></span><button class="b" id="nxt">つぎの なみ</button></div><div id="slot"></div></div>`;
  nxK='-';lastHud='';V.fit(btBox(),HOMEP,1);cards();btn('#nxt',()=>{const v=sim.callWave();if(!v)SE.no()});btn('#sp',()=>{speed=speed===1?2:speed===2?3:1;S.flag.sp=speed;$('#sp').textContent='×'+speed;$('#sp').classList.toggle('on',speed>1);SE.tap()});$('#sp').classList.toggle('on',speed>1);btn('#ps',()=>pauseBox());
  playSong(st.boss?'boss':'w0');intro(i,()=>{if(i===0&&!S.flag.t1){const u=S.party.findIndex(k=>TOY[k].ro==='u'),s=S.party.findIndex(k=>TOY[k].ro==='s');if(u>=0&&s>=0)tut={s:0,w:0,u,sh:s}}else if(i===1&&!S.flag.t2){const h=S.party.findIndex(k=>TOY[k].ro==='h');if(h>=0)tut={s:20,w:0,h}}})};
const TRH=176,btBox=()=>[2,48,V.W-4,V.H-48-TRH-V.P-2];
let got=0;
const SKN={atk:'全体',one:'一発',gd:'守り',hl:'回ふく',rv:'ふっかつ'};
const cards=()=>{const s=$('#slot');if(!s)return;const M=sim.G.filter(g=>g.m),B=g=>`<button class="skb" data-g="${sim.G.indexOf(g)}" style="--c:${SK[g.kind].c}" aria-label="${TOY[g.k].sn}"><i></i>${SKI(g.kind)}<span>${SKN[g.kind]}</span></button>`;
  const main=g=>`<div class="col7 mc">${B(g)}<button class="card mn" data-m="${g.k}" style="--rc:#ffb52e"><img src="${icons[g.k]}" alt="${TOY[g.k].n}">${TY(TOY[g.k].ty)}<b>${g===M[0]?'主役':'メイン'}</b><u></u></button></div>`;
  const sub=i=>{const m=sim.team[i];if(!m)return'<div class="col7"><div class="skb nil"></div><div class="card nil"></div></div>';const g=sim.G.find(g=>g.i===i);return`<div class="col7">${B(g)}<button class="card" data-i="${i}" style="--rc:${RC2[TOY[m.k].r]}"><img src="${icons[m.k]}" alt="${TOY[m.k].n}">${TY(TOY[m.k].ty)}<span class="rr r${TOY[m.k].ro}">${RI[TOY[m.k].ro]}</span><span class="n"></span><b></b><u></u></button></div>`};
  s.innerHTML=`<div class="c7">${M.map(main).join('')}${Array.from({length:PARTY},(_,i)=>sub(i)).join('')}</div><div id="kaesu">ここで はなすと かえせるよ</div>`;
  $$('.skb[data-g]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();au.init();if(sim.over||paused||tut&&tut.s<5)return;const g=sim.G[+b.dataset.g],c=sim.can(g);if(c==='ok'){sim.fire(g);S.flag.sk=1;tipOff();return}SE.no();hint({'':'まだ たまって いないよ',gone:`${TOY[g.k].n}が いないと 使えないよ`,none:'たおれた 子が いないよ',full:'みんな 元気だよ',foe:'てきが まだ いないよ',on:'もう 守って いるよ'}[c])}));
  $$('.card[data-m]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const t=sim.T.find(t=>t.m&&t.k===b.dataset.m);if(!t){SE.no();hint('もう少しで もどって くるよ');return}SE.tap();hold={k:'toy',t,w:0};UIB.stat(t)}));
  $$('.card[data-i]').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();au.init();const i=+b.dataset.i;if(sim.over||paused)return;if(tut){if(tut.s===0?i!==tut.u:tut.s===2?i!==tut.sh:tut.s===1||tut.s===3)return}
   if(sim.team[i].lock>0){SE.no();hint(`休み中。あと ${Math.ceil(sim.team[i].lock)}びょう`);return}if(hold&&hold.k==='pad'){if(sim.bat>=sim.cost(i))put(i,hold.pad);else poor(b);return}if(sim.bat<sim.cost(i)){poor(b);return}if(sim.T.length>=sim.pads.length){SE.no();hint('マスが いっぱいだよ');return}if(hold&&hold.k==='slot'&&hold.i===i){hold=null;SE.tap();mark();return}SE.tap();hold={k:'slot',i,pad:-1,n:0,w:0,best:bestPad(i),drag:{id:e.pointerId,x:e.clientX,y:e.clientY,on:false}};mark()}));mark()};
const poor=b=>{SE.no();hint('でんちが たりない');b&&b.animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],160)};
const rowOf=k=>TOY[k].ro==='u'?0:TOY[k].ro==='s'?1:2;
// おすすめの マス：やくわりの だんで、まだ だれも いない 列・てきが 多い 列
const bestPad=i=>{const k=sim.team[i].k,R=rowOf(k),D=[0,0,0,0,0];for(const e of sim.E)D[e.p]+=e.hp/e.max*(.3+e.y*.1);let b=-1,bv=-1e9;for(let p=0;p<sim.pads.length;p++){if(sim.at(p))continue;const r=p/NL|0,c=p%NL,L=sim.T.filter(t=>t.c===c);let v=-Math.abs(r-R)*4+Math.min(3,D[c])-Math.abs(c-2)*.2-2*L.filter(t=>t.def.ro===TOY[k].ro).length-(L.length?.8:0);if(k==='shabon'||k==='orugoru')v+=sim.T.filter(t=>Math.hypot(t.x-sim.pads[p][0],t.y-sim.pads[p][1])<1.6).length*.7;if(v>bv){bv=v;b=p}}return b};
const mark=()=>{$$('.card[data-i]').forEach(b=>b.classList.toggle('sel',!!hold&&hold.k==='slot'&&hold.i===+b.dataset.i))};
let hintT=0;const hint=s=>{const h=$('#hint');if(h){h.textContent=s;hintT=1.8;h.classList.add('on')}};
const put=(i,p)=>{const t=sim.place(i,p);if(t){const again=!tut&&hold&&hold.k==='slot'&&sim.bat>=sim.cost(i)&&sim.T.length<sim.pads.length;hold=again?{k:'slot',i,pad:-1,n:(hold.n||0)+1,w:0,best:bestPad(i)}:null;mark();if(tut){if(tut.s===1){tut.s=2;tut.w=0;tipOff()}else if(tut.s===3){tut.s=5;tut.w=0;S.flag.t1=1;save();tipOff()}else if(tut.s===21){tut=null;S.flag.t2=1;save();tipOff()}}return t}if(sim.bat<sim.cost(i))poor($(`.card[data-i="${i}"]`));else SE.no()};
const pauseBox=()=>{if(paused||sim.over)return;paused=true;SE.tap();const d=el(`<div class="dim"><div class="card2"><h2>ひとやすみ</h2><p style="margin:4px 0 12px">${cur+1}　${sim.st.n}</p>${chart()}<div class="col" style="margin-top:14px"><button class="b g" id="p1">つづける</button><button class="b y" id="p2">はじめから</button><button class="b w" id="p3">やめて もどる</button></div><p style="font-size:13px;margin-top:12px">なかまを 長おしすると、ステータスが 見られるよ</p></div></div>`);ui().append(d);btn('#p1',()=>{paused=false;d.remove();SE.tap()});btn('#p2',()=>{SE.tap();start(cur)});btn('#p3',()=>{SE.tap();go('home')})};
// 指
const near=(L,x,y,f,R)=>{let b=-1,bd=R*R;L.forEach((q,i)=>{const p=f(q,i);if(!p)return;const d=(p[0]-x)**2+(p[1]-y)**2;if(d<bd){bd=d;b=i}});return b};
const padAt=(x,y,R,all)=>near(V.pads,x,y,([X,Y],i)=>!all&&sim.at(i)?null:V.px(X,.2,Y),R||V.unit*.7);
const toyAt=(x,y)=>near(sim.T,x,y,t=>V.px(t.x,.35,t.y),V.unit*.62);
let ptr=null;
const moveTo=(t,p)=>{if(sim.move(t,p)){hold=null;S.flag.mv=1;return true}SE.no();hold=null;return false};
const down=(x,y,id)=>{if(mode==='room'){UI2.talk1('tap');return}if(mode!=='battle'||paused||sim.over)return;if(tut&&(tut.s===0||tut.s===2))return;
  const ti=toyAt(x,y);const t=ti>=0?sim.T[ti]:null;
  if(hold&&hold.k==='slot'){const p=padAt(x,y);if(p>=0&&!(tut&&tut.s<5&&p!==hold.best)){hold.pad=p;hold.w=0;ptr=id;return}hold=null;mark();if(!t)return}
  if(hold&&hold.k==='toy')hold=null;
  if(t){if(tut&&tut.s<5)return;ptr={toy:t,id,x,y};const q=ptr;setTimeout(()=>{if(ptr===q&&!q.on&&!tut&&mode==='battle'&&!paused&&!sim.over&&sim.T.includes(t)){q.lg=1;S.flag.lp=1;SE.tap();hold={k:'toy',t,w:-1};UIB.stat(t)}},420);return}
  const p=padAt(x,y,V.unit*.6);if(p>=0&&sim.team.length&&!(tut&&tut.s<5)){hold={k:'pad',pad:p};SE.tap();hint('だれを おく？');return}hold=null};
const move=(x,y,id)=>{if(ptr&&ptr.toy&&ptr.id===id){if(!ptr.on&&!ptr.lg&&Math.hypot(x-ptr.x,y-ptr.y)>14&&!(ptr.toy.mv>0)){ptr.on=1;hold={k:'toy',t:ptr.toy,dr:1,pad:-1};const q=$('#kaesu');if(q&&!ptr.toy.m){q.classList.add('on');q.innerHTML=`ここで はなすと かえせるよ　${I.bat}＋${sim.back(ptr.toy)}`}}if(ptr.on&&hold&&hold.k==='toy'){const Y=y-46;hold.gx=x;hold.gy=Y;hold.out=!ptr.toy.m&&y>V.H-TRH+10-V.P;hold.pad=hold.out?-1:padAt(x,Y,V.unit*1.1,1);const q=$('#kaesu');q&&q.classList.toggle('hot',hold.out)}return}
  if(!hold||hold.k!=='slot')return;const d=hold.drag;if(d&&d.id===id){if(!d.on&&(y<d.y-18))d.on=true;if(d.on){const Y=y-46;hold.gx=x;hold.gy=Y;hold.pad=padAt(x,Y,V.unit*1.1)}}else if(ptr===id)hold.pad=padAt(x,y,V.unit*1.1)};
const up=(x,y,id,cancel)=>{if(ptr&&ptr.toy&&ptr.id===id){const q=ptr;ptr=null;const kb=$('#kaesu');kb&&kb.classList.remove('on','hot');if(!sim||!sim.T.includes(q.toy)||cancel){hold=null;return}if(q.lg)return;if(q.on){if(hold&&hold.out){hold=null;sim.remove(q.toy);return}if(hold&&hold.pad>=0&&hold.pad!==q.toy.pad)moveTo(q.toy,hold.pad);else hold=null;return}tapToy(q.toy);return}
  if(!hold||hold.k!=='slot'){ptr=null;return}const d=hold.drag;if(d&&d.id===id){hold.drag=null;if(d.on){if(hold.pad>=0&&!cancel&&!(tut&&tut.s<5&&hold.pad!==hold.best))put(hold.i,hold.pad);else{hold=null;mark()}}return}if(ptr===id){ptr=null;if(hold.pad>=0&&!cancel)put(hold.i,hold.pad)}};

// なかまを タップ：でんちが あれば パワーアップ。なければ ステータス
const tapToy=t=>{if(tut&&tut.s<5)return;const a0=sim.stat(t),h0=t.max,d0=sim.dfs(t);if(sim.upgrade(t)){hold=null;S.flag.up=1;UIB.stat(t,a0,h0,d0);if(tut&&tut.s===6){tut=null;tipOff()}return}hold={k:'toy',t,w:0};SE.tap();UIB.stat(t)};
const newF={};
const UIB={
 stat(t,a0,h0,d0){if(mode!=='battle')return;$$('.bst').forEach(e=>e.remove());const a=sim.stat(t),ar=(l,x,y,s)=>`<span class="${x!==undefined?'up':''}">${l} ${x!==undefined?`${r0(x)}<i>${AR}</i>`:''}<b>${s||r0(y)}</b></span>`;
  const b=el(`<div class="bst" style="--rc:${RC2[t.rk]};${V.px(t.x,.5,t.y)[1]>V.H*.45?'top:84px':`bottom:${TRH+10+V.P}px`}"><img src="${icons[t.k]}" alt=""><div><p>${TY(t.def.ty)}<b>${t.def.n}</b><span>Lv ${t.mem.lv}</span><s>${[0,1,2,3].map(i=>`<i class="${i<t.up?'o':''}"></i>`).join('')}</s>${a0?'<em>パワーアップ！</em>':RL(t.k)}</p><p>${ar('HP',h0,t.max,h0===undefined?`${r0(t.hp)}／${r0(t.max)}`:'')}${ar('こうげき',a0,a)}${ar('防御',d0,sim.dfs(t))}</p></div></div>`);
  ui().append(b);clearTimeout(this.bt);this.bt=setTimeout(()=>b.remove(),a0?2100:3400)},
 foe(k){$$('.cut.foe').forEach(c=>c.remove());const b=el(`<div class="cut foe"><img src="${icons['f_'+k]}" alt=""><span><b>${TY(FOES[k].ty)} ${FOES[k].n}</b>${FOES[k].d}</span></div>`);ui().append(b);setTimeout(()=>b.remove(),4200)},
 bark(t,w){if(mode!=='battle')return;const n=performance.now();if(w==='up'&&Math.random()<.5||n-(this.lb||0)<(w==='put'?2500:900))return;this.lb=n;const s=say(t.k,w);if(s.length>17)return;V.tk.length=0;V.tk.push({o:t,s,t:0,l:1.5});SE.voice(CH[t.k].v)},
 fall(t){if(mode!=='battle')return;const b=el(`<div class="ban s fl">${t.def.n}が たおれた！<small>${t.m?`${HOME_T}びょうで もどって くるよ`:`${LOCK_T}びょう たつと また おけるよ`}</small></div>`);$$('.ban.s').forEach(e=>e.remove());ui().append(b);setTimeout(()=>b.remove(),1900)},
 rev(t){if(mode!=='battle')return;const b=el(`<div class="ban s rv">${t.def.n}が もどって きた！</div>`);$$('.ban.s').forEach(e=>e.remove());ui().append(b);setTimeout(()=>b.remove(),1500)},
 charge(){if(mode!=='battle')return;const g=sim.G.find(g=>g.kind==='gd'&&g.v>=1);const b=el(`<div class="ban s fl">大王が 力を ためて いる！<small>${g?'「みんなの 守り」の 出番！':'全体 こうげきが 来るよ！'}</small></div>`);ui().append(b);setTimeout(()=>b.remove(),2400)},
 leak(){const l=$('#life');if(l){l.classList.remove('hit');void l.offsetWidth;l.classList.add('hit')}},
 wave(e){if(mode!=='battle')return;const b=el(`<div class="ban ${e.boss?"":"s"}">${e.boss?`<small>気をつけて！</small>${FOES[e.boss.k].n}`:e.last?'<small>もうすこし！</small>さいごの なみ':`なみ ${e.n}`}</div>`);ui().append(b);setTimeout(()=>b.remove(),1750)},
 cut(t,g){if(mode!=='battle')return;$$('.cut').forEach(c=>c.remove());const b=el(`<div class="cut" style="--rc:${SK[t.def.sk].c}"><img src="${icons[t.k]}" alt=""><span><small>${SK[t.def.sk].n}</small>${t.def.sn}！</span></div>`);ui().append(b);setTimeout(()=>b.remove(),1380);SE.voice(CH[t.k].v)},
 coin(v){got+=v},coinPos(){return[60,24]}};
// ---------- はじめての 時の 手引き
const tipAt=(s,x,y,upw)=>{let t=$('.tip');if(!t||t.dataset.s!==s){t&&t.remove();t=el(`<div class="tip ${upw?'up':''}" data-s="${s}">${s}</div>`);ui().append(t)}const w=t.offsetWidth/2,X=clamp(x,w+8,V.W-w-8);t.style.left=X+'px';t.style.top=y+'px';t.style.setProperty('--ax',(50+(x-X)/(w*2)*100)+'%');let f=$('.fing');if(!f){f=el('<div class="fing"></div>');ui().append(f)}return f};
const tipOff=()=>{$$('.tip,.fing').forEach(e=>e.remove())};
const TP=[1,NL+1]; // おく れんしゅうの マス：2列目の 前と、その 後ろ
const tutorial=dt=>{const fing=(x,y)=>{const f=$('.fing');if(f){f.style.left=x+'px';f.style.top=y+'px'}},cd=i=>{const c=$(`.card[data-i="${i}"]`);return c&&c.getBoundingClientRect()},card=(i,s)=>{const r=cd(i);tipAt(s,r.left+r.width/2,r.top-62);fing(r.left+r.width/2,r.top+30)},pad=(p,s)=>{const b=V.pads[p],q=V.px(b[0],.2,b[1]);tipAt(s,q[0],q[1]-40);fing(q[0],q[1])};
  if(!tut){ // ひっさつが はじめて たまった 時
    if(!S.flag.sk&&sim.wave>0&&!sim.over){const i=sim.G.findIndex(g=>sim.can(g)==='ok'),b=i>=0&&$(`.skb[data-g="${i}"]`);if(b){const r=b.getBoundingClientRect();tipAt('ひっさつが たまったよ。タップ！',r.left+r.width/2,r.top-10);fing(r.left+r.width/2,r.top+20)}else if($('.tip'))tipOff()}return false}
  tut.w+=dt;
  if(tut.s===0){card(tut.u,'「うける子」を タップ！');if(hold&&hold.k==='slot'){tut.s=1;hold.best=TP[0];tipOff()}return true}
  if(tut.s===1){if(!hold){tut.s=0;tipOff();return true}hold.best=TP[0];pad(TP[0],'いちばん 前の だんに おこう');return true}
  if(tut.s===2){if(sim.bat<sim.cost(tut.sh)){tipOff();return false}card(tut.sh,'つぎは「うつ子」！');if(hold&&hold.k==='slot'){tut.s=3;hold.best=TP[1];tipOff()}return true}
  if(tut.s===3){if(!hold){tut.s=2;tipOff();return true}hold.best=TP[1];pad(TP[1],'うける子の 後ろに おこう');return true}
  if(tut.s===5){if(tut.w<6){const p=V.px(3.5,.2,6.2);tipAt('あくむは 5つの 列から 来るよ。<br>でんちが たまったら ふやそう！',p[0],p[1]-60);const f=$('.fing');f&&f.remove()}else tipOff();if(tut.w>14){tut.s=6;tut.w=0}return false}
  if(tut.s===6){if(S.flag.up||tut.w>50){tut=null;tipOff();return false}const t=sim.T.find(t=>t.up<1&&sim.bat>=sim.upCost(t));if(t&&!hold){const p=V.px(t.x,.6,t.y);tipAt('みどりの やじるしの 子を タップすると、強く なるよ',p[0],p[1]-46);fing(p[0],p[1])}else tipOff();return false}
  if(tut.s===20){if(tut.w>16){tut=null;tipOff();return false}if(hold&&hold.k==='slot'&&hold.i===tut.h){tut.s=21;tipOff();return false}if(sim.bat>=sim.cost(tut.h)&&!hold)card(tut.h,'「なおす子」は、となりの 子の HPを なおすよ');else tipOff();return false}
  if(tut.s===21){if(!hold){tut.s=20;tipOff();return false}pad(hold.best,'けがを しやすい 子の となりに おこう');return false}
  return false};
const loseTip=()=>{const n=r=>sim.T.concat(sim.F.map(f=>({def:TOY[f.k]}))).filter(t=>t.def.ro===r).length,gd=S.party.filter(k=>good(k)).length;return gd<2&&sim.st.ty.length<3?`この ステージに とくいな ${sim.st.ty.map(t=>TYPE[(t+2)%3].n).join('や ')}の 子を ふやして みよう。`:n('u')<3?'前の だんに「うける子」を もっと ならべて みよう。':n('h')<1?'「なおす子」を 後ろに おいて みよう。':S.neji>=lvCost(5)?'「なかま」で ネジを 使って、レベルを 上げて みよう。':'でんちが たまったら、みどりの やじるしの 子を 強くしよう。'};
const result=()=>{const win=sim.over==='win',n=win?sim.stars:0,i=cur,g=eco.reward(S,i,win,n,got+0,sim.wave/sim.waves.length);S.kills+=sim.kills;save();const top=(o,f)=>Object.entries(o).sort((a,b)=>b[1]-a[1])[0],A=top(sim.log),T=top(sim.taken),H=top(sim.heals);const mv=(q,l)=>q?`<div><img src="${icons[q[0]]}" alt=""><span><small>${l}</small>${TOY[q[0]].n}<b>${r0(q[1])}</b></span></div>`:'';
  setTimeout(()=>{if(mode!=='battle')return;const last=i>=LAST-1;const d=el(`<div class="dim"><div class="card2"><h2 style="color:${win?'#d9571c':'#5b4a9c'}">${win?'ぐっすり！':'おきちゃった…'}</h2>${win?`<div class="stars">${[0,1,2].map(j=>`<span class="${j<n?'p':''}" style="animation-delay:${.25+j*.28}s">${j<n?I.star:I.star0}</span>`).join('')}</div>`:`<p style="margin:8px 0">${loseTip()}</p>${eco.aid(S,i)?`<p class="pop" style="color:#e0407f;font-size:16px;margin:2px 0 8px">${I.heart} 次は 少し 楽になる！</p>`:''}`}
    <div class="mvp">${mv(A,'こうげき')}${mv(T,'うけた')}${mv(H,'なおした')}</div><p style="font-size:14px">たおした ${sim.kills}ひき　たおれた ${sim.falls}回</p><div class="gain"><span>${I.neji} ＋${g.neji}</span></div>${win&&last?'<p class="pop" style="color:#d9571c;font-size:16px;margin:0 0 10px">お試しは ここまで。遊んで くれて ありがとう！</p>':''}
    <div class="col">${win&&!last?`<button class="b" id="r1" style="font-size:22px">つぎの ステージへ</button>`:''}<div class="two"><button class="b ${win?'w':'g'}" id="r2">もう一度</button><button class="b ${win?'w':'y'}" id="r3">育てる</button></div></div></div></div>`);ui().innerHTML='';ui().append(d);for(let j=0;j<n;j++)setTimeout(()=>SE.star(j),250+j*280);playSong('home');
   btn('#r1',()=>{SE.ok();cur=i+1;go('home')});btn('#r2',()=>{SE.ok();start(i)});btn('#r3',()=>{SE.tap();go('toys')});btn(d.appendChild(el('<button class="b w" style="position:absolute;left:14px;top:12px;min-height:44px">もどる</button>')),()=>{SE.tap();go('home')})},win?1100:900);win?SE.win():SE.lose()};
let nxK='',lastHud='',effK='';
const hud=dt=>{$$('#life i').forEach((e,i)=>e.classList.toggle('o',i>=sim.life));const b=$('#bat span');if(!b)return;b.textContent=sim.bat|0;$('#wv').textContent=`なみ ${Math.min(sim.wave,sim.waves.length)}／${sim.waves.length}`;{const w=sim.waves[sim.wave],q=w&&sim.next>0?[...new Set(w.map(g=>g.k))].filter(k=>k!=='kin').slice(0,4).join():'';if(q!==nxK){nxK=q;$('#nx').innerHTML=q?q.split(',').map(k=>`<span class="fo"><img src="${icons['f_'+k]}" alt="">${TY(FOES[k].ty)}</span>`).join(''):''}}
  const n=$('#nxt'),can=sim.wave<sim.waves.length&&sim.next>0,s=can?(sim.wave?`つぎの なみ <span style="font-size:12px">${I.bat}＋${Math.round(sim.next*2.2)}</span>`:'スタート！'):'さいごの なみ';if(s!==lastHud){lastHud=s;n.innerHTML=s}n.classList.toggle('x',!can);n.classList.toggle('hot',can&&(!sim.E.length||sim.wave===0)&&sim.T.length>2);
  $$('.card[data-i]').forEach(c=>{const i=+c.dataset.i,k=sim.cost(i),n=sim.count(i),lk=Math.max(0,Math.ceil(sim.team[i].lock||0)),q=k+':'+n+':'+lk;if(c.q!==q){c.q=q;c.querySelector('b').innerHTML=I.bat+k;c.querySelector('.n').textContent=n?'×'+n:'';c.querySelector('u').textContent=lk||'';c.classList.toggle('lk',lk>0)}c.classList.toggle('no',sim.bat<k&&!lk)});
  $$('.card[data-m]').forEach(c=>{const f=sim.F.find(f=>f.m&&f.k===c.dataset.m),v=f?Math.ceil(f.back):0;if(c.q!==v){c.q=v;c.querySelector('u').textContent=v||'';c.classList.toggle('lk',v>0)}});
  $$('.skb[data-g]').forEach(b=>{const g=sim.G[+b.dataset.g],p=Math.floor(g.v*50),c=g.v>=1?sim.can(g):'',q=p+c;if(b.q!==q){b.q=q;b.firstChild.style.height=p*2+'%';b.classList.toggle('ok',c==='ok');b.classList.toggle('wt',c!==''&&c!=='ok')}});
  const e=sim.gd>0?`<span class="gde">${SKI('gd')}みんなの 守り <b>${Math.ceil(sim.gd)}</b></span>`:'';if(e!==effK){effK=e;$('#eff').innerHTML=e}
  if(hintT>0&&(hintT-=dt)<=0){$('#hint').textContent='';$('#hint').classList.remove('on')}};
let last=0,slowF=16,slowC=0;
function frame(now){requestAnimationFrame(frame);if(window.__stop)return;let dt=last?Math.min(.05,(now-last)/1000):.016;if(last&&now-last<200){slowF=slowF*.96+(now-last)*.04;if(slowF>25&&V.q>.55&&++slowC>80){V.q*=.8;slowC=0;slowF=16;V.size()}}last=now;if(songL)songL.update();tick_(dt)}
function tick_(dt){
  if(Th.on){Th.update(dt);return}if(!sim)return;
  if(mode==='battle'){const stop=paused||tutorial(dt);let k=stop?0:speed*(hold&&(hold.k==='slot'&&!hold.n||hold.dr||hold.k==='pad')?.35:1);if(V.slowmo>0){V.slowmo-=dt;k*=.3}if(hold&&!hold.dr&&hold.k!=='pad'&&!(tut&&tut.s<5)){hold.w=(hold.w||0)+dt;if(hold.k==='toy'?hold.w>2.2:hold.n&&hold.w>4&&!(hold.drag&&hold.drag.on)){hold=null;mark()}}
    let r=dt*k;while(r>1e-5){const h=Math.min(1/30,r);sim.step(h);r-=h}
    if(sim.over&&!sim.done){sim.done=1;result();hold=null;tipOff()}hud(dt);
    for(const e of sim.E)if(!S.seen['f_'+e.k]&&!newF[e.k]&&e.d>1&&!e.f.boss&&!$('.cut')){newF[e.k]=1;S.seen['f_'+e.k]=1;UIB.foe(e.k)}
    const o={canUp:!tut||tut.s>5,sel:null,aura:hold&&(hold.k==='slot'||hold.dr)};if(hold){const free=()=>V.pads.map((_,i)=>i).filter(i=>!sim.at(i)),rg=(x,y,k,bad)=>[x,y,TOY[k],bad];if(hold.k==='slot'){o.pads=tut&&(tut.s===1||tut.s===3)?[hold.best]:free();const k=sim.team[hold.i].k,p=hold.pad>=0?hold.pad:hold.drag&&hold.drag.on?-1:hold.best;if(!(tut&&tut.s<5))o.row=rowOf(k);if(p>=0&&V.pads[p]){const[x,y]=V.pads[p];o.range=rg(x,y,k);o.ghost={k,x,y}}else if(hold.gx!==undefined){const[x,z]=V.ground(hold.gx,hold.gy);o.ghost={k,x,y:z}}}
      else if(hold.k==='toy'){const t=hold.t;if(!sim.T.includes(t)){hold=null}else if(hold.dr&&hold.gx!==undefined){o.pads=free();o.row=rowOf(t.k);if(hold.pad>=0){const[x,y]=V.pads[hold.pad];o.range=rg(x,y,t.k);if(hold.pad!==t.pad)o.ghost={k:t.k,x,y}}else{const[x,z]=V.ground(hold.gx,hold.gy);o.ghost={k:t.k,x,y:z}}}else{o.range=rg(t.x,t.y,t.k);o.sel=t}}else if(hold.k==='pad')o.pads=[hold.pad]}
    V.draw(sim,k?Math.min(.05,dt*Math.max(1,Math.min(1.6,k))):sim.over?dt:dt*.0001,o)}
  else if(mode==='toys'){}else{sim.step(dt);V.draw(sim,dt)}}
function boot(){load();au.muted=!!S.mute;const cv=$('#cv');mkGlove();V.init(cv);Th.init();V.icons();$('#wait').style.opacity=0;setTimeout(()=>$('#wait').remove(),500);go('title');
  cv.addEventListener('pointerdown',e=>{e.preventDefault();au.init();down(e.clientX,e.clientY,e.pointerId)});window.addEventListener('pointermove',e=>move(e.clientX,e.clientY,e.pointerId));window.addEventListener('pointerup',e=>up(e.clientX,e.clientY,e.pointerId));window.addEventListener('pointercancel',e=>up(e.clientX,e.clientY,e.pointerId,true));
  for(const n of['gesturestart','contextmenu','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});document.addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});document.addEventListener('touchend',()=>au.init());
  document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){if(mode==='battle')pauseBox();save();au.ctx&&au.ctx.suspend&&au.ctx.suspend()}else au.ctx&&au.ctx.resume&&au.ctx.resume()});
  let rz;window.addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{V.size();relayout()},80)});requestAnimationFrame(frame)}

const relayout=()=>{if(mode==='battle')V.fit(btBox(),HOMEP,1);else if(mode==='home')V.fit(homeBox(),HOMEP,.8);else if(mode==='title')V.fit([0,170,V.W,V.H-300],HOMEP,.9);else if(mode==='toys'){UI2.toysUI();wire()}};
