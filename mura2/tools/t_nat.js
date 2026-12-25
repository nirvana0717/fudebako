// しぜんに 遊ぶ 計測：歩く・拾う・戦う・集めるを ぜんぶ 本物の 時間で。 L1=dome|minato P=A(まっすぐ)|B(じっくり) SEED=n node t_nat.js 出力.json
const {start}=require('./lib');const {LIB}=require('./childlib');const fs=require('fs');
(async()=>{const T=await start({file:process.env.F}),{E,run,$,log,rest,use,btn,recipe,assert,on,tap,g}=T;const first=process.env.L1||'dome',PR=process.env.P||'A',out=process.argv[2]||'/tmp/nat.json';
 let frames=0;const st0=g.step;const step=async(n=1)=>{frames+=n;await st0(n)};g.step=step;
 let sd=+process.env.SEED||1;E(`{let s=${sd*7919+17};Math.random=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}`);
 E(LIB);E(`globalThis.LGX={got:{},use:{},rd:0,faint:0,eat:0,gt:{},wait:0,cv:0};globalThis.TAGX='ほか';globalThis.SRCX='ほか';
  {const g0=give;give=function(id,n,q){const r=g0(id,n,q);const o=LGX.got[id]=LGX.got[id]||{};o[SRCX]=(o[SRCX]||0)+(n||1);return r};
   const t0=take;take=function(id,n){const o=LGX.use[id]=LGX.use[id]||{};o[TAGX]=(o[TAGX]||0)+(n||1);return t0(id,n)};
   const pd=pickDrop;pickDrop=function(d){const s=SRCX;SRCX=d.mb?'てき':'地面';pd(d);SRCX=s};
   const f0=faint;faint=function(){if(!faint.on)LGX.faint++;return f0()};
   const s0=say;say=function(L,cb){for(const l of L){LGX.rd+=String(l[1]).length;LGX.cv++}return s0(L,cb)};}
  globalThis.edible=()=>Object.keys(S.inv).filter(k=>S.inv[k]>0&&IT[k][2]==='f'&&!RAW.includes(k)&&!['cleandrink','parfait','soda'].includes(k)&&(IT[k][3]||{}).hp>0).sort((a,b)=>IT[a][3].hp-IT[b][3].hp);
  globalThis.rawN=()=>RAW.reduce((a,k)=>a+cnt(k),0);
  globalThis.NBT={bl:{},z:1,ft:0};
  globalThis.JV=(x,y)=>{const l=Math.hypot(x,y)||1;joy={id:1,sx:0,sy:0,dx:x/l*40,dy:y/l*40,mv:99,t:0}};
  // 1コマ：食べる・戦う・拾う・歩く。ついたら 1
  globalThis.BOT=(hunt)=>{if(talking()||busy()||ON('tut')||ON('zkpop')||faint.on||qFlow()){joy=null;return 0}
   if(S.hp<S.hpMax*.42){const L=edible();if(L.length&&T-(eatItem.t||-9)>3.2){const nd=S.hpMax-S.hp,f=L.find(k=>IT[k][3].hp>=nd*.7)||L[L.length-1];TAGX='食べた';eatItem(f,1);LGX.eat++;TAGX='ほか'}}
   if(S.mz<30&&S.tank>0)drinkOke();
   if(burstOk())startBurst();
   // てき
   let tg=null,bd=1e9;for(const m of MOBS){if(m.sl||m.hp<=0||MDEF[m.k].boss&&!hunt)continue;const D=MDEF[m.k],d=Math.hypot(m.x-P.x,m.y-P.y);if(D.boss?d<400:D.aggr&&(d<75||m.angry&&d<130))if(d<bd){bd=d;tg=m}}
   if(tg&&S.w){NBT.ft+=.033;const B=!!MDEF[tg.k].boss,lo=B?54:38,hi=B?76:58;if(P.stunT>0)return 0;const a=Math.atan2(P.y-tg.y,P.x-tg.x);let vx=0,vy=0;if(bd<lo){vx+=Math.cos(a);vy+=Math.sin(a)}else if(bd>hi){vx-=Math.cos(a);vy-=Math.sin(a)}vx-=Math.sin(a)*.8*NBT.z;vy+=Math.cos(a)*.8*NBT.z;
     if(NBT.lx!=null&&Math.hypot(P.x-NBT.lx,P.y-NBT.ly)<.5&&++NBT.stk>6){NBT.z=-NBT.z;NBT.stk=0}else if(Math.hypot(P.x-(NBT.lx||0),P.y-(NBT.ly||0))>=.5)NBT.stk=0;NBT.lx=P.x;NBT.ly=P.y;JV(vx,vy);NBT.p=null;return 0}
   // 近くの 落とし物
   if(NBT.loot&&(NBT.lk=(NBT.lk||0)+1)%10===0&&!NBT.pick){let b=null,bb=NBT.loot*16;for(const d of S.drops){const k=Math.round(d.x)+','+Math.round(d.y);if(NBT.bl[CUR+k])continue;const e=Math.hypot(d.x-P.x,d.y-P.y);if(e<bb){bb=e;b=d}}if(b){const r=PTH(b.x/16,(b.y-2)/16);if(r&&r[1]<1&&r[0]<NBT.loot*1.8){NBT.pick=b;NBT.pw=WP;NBT.pi=0;NBT.pt=0}else NBT.bl[CUR+Math.round(b.x)+','+Math.round(b.y)]=1}}
   if(NBT.pick){NBT.pt+=.033;if(!S.drops.includes(NBT.pick)||NBT.pt>9){if(NBT.pt>9)NBT.bl[CUR+Math.round(NBT.pick.x)+','+Math.round(NBT.pick.y)]=1;NBT.pick=null;NBT.p=null}else{if(NBT.pi<NBT.pw.length){const p=NBT.pw[NBT.pi],tx=p[0]*16+8,ty=p[1]*16+11;if(Math.hypot(tx-P.x,ty-P.y)<5)NBT.pi++;else JV(tx-P.x,ty-P.y)}else JV(NBT.pick.x-P.x,NBT.pick.y-P.y);return 0}}
   // 目的地
   if(!NBT.g)return 1;if(!NBT.p){const r=PTH(NBT.g[0],NBT.g[1]);NBT.p=WP;NBT.i=0;NBT.bd=r?r[1]:99;NBT.s=0}
   if(NBT.i>=NBT.p.length){joy=null;return 1}const p=NBT.p[NBT.i],tx=p[0]*16+8,ty=p[1]*16+11,d=Math.hypot(tx-P.x,ty-P.y);if(d<5){NBT.i++;NBT.s=0;return 0}if(++NBT.s>70){NBT.p=null;NBT.s=0;unstick(P)}JV(tx-P.x,ty-P.y);return 0};`);
 const sec=()=>frames*.033;const Q=()=>E('S.q');
 E('CFG.tsp=2;setSlot(3);startGame(true)');await step(3);E('URA.skip&&URA.skip()');await rest(8000);
 const src=s=>E(`SRCX='${s}'`),tag=s=>E(`TAGX='${s}'`);
 const wd=()=>{if(sec()>60*60*9)T.fail('時間が かかりすぎ')};
 let M0;const okay=async()=>{await rest(20000)};
 // いまの マップの (x,y)へ 歩く
 const step2=async(x,y,max=5000)=>{await okay();const m=E('CUR');E(`NBT.g=[${x},${y}];NBT.p=null;NBT.pick=null`);const r=await run(max,()=>E('CUR')!==m||E('BOT(0)')===1);E('joy=null');wd();return r&&E('CUR')===m};
 const goMap=async(m)=>{for(let k=0;k<30;k++){await okay();if(E('CUR')===m)return;const r=E(`ROUTE('${m}')`);if(!r)T.fail('道が ない '+E('CUR')+'→'+m);const e=E(`(()=>{const e=MAPS[CUR].exits.find(e=>e.to==='${r[1]}');return[Math.max(.5,Math.min(MW-.5,e.x+e.w/2)),Math.max(.5,Math.min(MH-.5,e.y+e.h/2)),e.x+e.w/2,e.y+e.h/2]})()`);const c=E('CUR');await step2(e[0],e[1]);if(E('CUR')===c){for(let q=0;q<40&&E('CUR')===c;q++){E(`JV(${e[2]}*16-P.x,${e[3]}*16-P.y)`);await run(4,()=>E('CUR')!==c)}E('joy=null')}}T.fail('つかない '+m)};
 const go=async(m,x,y)=>{for(let k=0;k<20;k++){await goMap(m);if(k>3)E("NBT.loot=0");const r=await step2(x,y);E("NBT.loot=5");if(r)return}};
 const close=async()=>{await step(12);if(on('zkpop'))await run(400,()=>!on('zkpop'));await step(12);if(on('pan')){const b=T.d.querySelector('#pbody [data-a="close"],#pbody [data-a="ok"]')||$('pquit');tap(b);await step(5);if(on('pan'))E('closePanel()')}};
 const SRC0={junk:['machi','dump','metro','minato','odori'],pipe:['machi','dump','metro','minato'],nuno:['machi','metro','minato','dome'],code:['machi','dome','dump'],glass:['machi','minato','dome'],koke:['dump'],tube:['dump'],gear:['metro','reitou'],jelly:['machi'],orange:['dome'],icecream:['reitou']};
 const HSRC={sheet:[['otodoke','dump'],['tate','metro'],['snake','dome'],['inu','reitou'],['loader','odori']],coin:[['slime','dump']],propera:[['batdrone','metro']],soukou:[['tate','metro']],warmsheet:[['inu','reitou']],drill:[['skate','reitou']],heattile:[['welder','tower']],jetnozzle:[['firedrone','tower']]};
 const can=m=>E(`!!(CUR==='${m}'||ROUTE('${m}'))`);
 // 山を しらべる（いまの マップ）
 const pile=async()=>{const L=E("(()=>{const r=[];const st=S.m[CUR]||{};for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(MAP[y][x]==='B'&&!(st.bpick||{})[x+','+y])r.push([x,y,Math.hypot(x*16-P.x,y*16-P.y)]);return r.sort((a,b)=>a[2]-b[2])})()");for(const[x,y]of L){if(E('NBT.bl["B"+CUR+"'+x+','+y+'"]'))continue;const r=E(`PTH(${x+.5},${y+.5})`);if(r[1]>1.6){E('NBT.bl["B"+CUR+"'+x+','+y+'"]=1');continue}await step2(x+.5,y+.5);src('山');const n0=E('Object.keys((S.m[CUR]||{}).bpick||{}).length');const h=E(`(()=>{for(const k of['u','d','l','r']){P.dir=k;P.ax=null;const h=findTarget();if(h&&h.c==='B')return 1}return 0})()`);if(h){const c=$('cv');T.ev(c,'pointerdown',30,740);T.ev(g.w,'pointerup',30,740);T.ev(c,'pointerup',30,740);await step(4);await okay()}src('ほか');if(E('Object.keys((S.m[CUR]||{}).bpick||{}).length')>n0)return true;E('NBT.bl["B"+CUR+"'+x+','+y+'"]=1')}return false};
 const craft=async(o,t='作る')=>{const ok=E(`(()=>{const r=RECIPES.find(r=>r.out==='${o}');return r.lv<=dexLv()&&r.in.every(i=>cntA(i)>=r.in.filter(j=>j===i).length)})()`);if(!ok)return false;tag(t);src('作る');E(`quickCraft(RECIPES.find(r=>r.out==='${o}'),1)`);tag('ほか');src('ほか');await step(90);await okay();return true};
 const hunt1=async(k,m)=>{ // 1たい たおす
  await goMap(m);const n0=E(`kills('${k}')`);const t1=frames;while(E(`kills('${k}')`)===n0&&frames-t1<4500){await okay();if(E('CUR')!==m){await goMap(m);continue}await tend();if(E('CUR')!==m)continue;const p=E(`(()=>{let b=null,bd=1e9;for(const m of MOBS)if(m.k==='${k}'){const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;b=m}}return b?[b.x/16,(b.y-2)/16]:null})()`);if(!p){const z=E(`(()=>{const L=MAPS[CUR].zones.filter(z=>z.mobs&&z.mobs['${k}']);const z=L[Math.floor(Math.random()*L.length)];return z?[z.x+z.w/2,z.y+z.h/2]:null})()`);if(!z)return false;const f0=frames;await step2(z[0],z[1],600);if(frames-f0<60)await run(60,()=>{E('BOT(0)');return false});continue}
   E(`NBT.g=[${p[0]},${p[1]}];NBT.p=null`);await run(40,()=>{const r=E('BOT(0)');return r===1||E(`kills('${k}')`)>n0||E('CUR')!=='${m}'.replace('${m}',m)})}E('joy=null');await run(20,()=>{E('BOT(0)');return false});return E(`kills('${k}')`)>n0};
 // 体の ようす：食べ物が なくて 弱っていたら 家で 休む
 let inHome=0;const tend=async()=>{if(inHome)return;if(E("S.hp<S.hpMax*.38&&!edible().length&&S.q>4"))await home();else if(E("S.mz<22&&!(S.tank>0)")&&E('S.q>2'))await water()};
 const water=async()=>{const m=E('CUR');inHome++;await go('machi',E('SPRING.x+1'),E('SPRING.y+2.6'));E("P.dir='u'");await use("h=>h.c==='Q'",'ふん水');await okay();inHome--};
 const home=async()=>{inHome++;LGV.home++;await goMap('machi');if(E('S.flags.core_dump')&&E('S.flags.fmD!==S.day')){await go('machi',E('FMP.x+.5'),E('FMP.y+1.7'));src('フード');E("{S.flags.fmD=S.day;const L=fmPool();for(let i=0;i<fmN();i++)give(L[Math.floor(Math.random()*L.length)],1,1)}");src('ほか');await step(90)}
  if(E("!!cnt('tank')&&S.tank<1||S.mz<60"))await water();
  if(E('!!S.built.ie')){await go('machi',E('HOUSE.x+1.5'),E('HOUSE.y+3.7'));await use("h=>h.k==='lot'",'電車');await run(300,()=>E('CUR')==='ie');await okay()}else await goMap('shelter');
  if(E('rawN()')){tag('あたため');src('あたため');E("for(const[a,b]of COOK){while(cntA(a)>0){takeA(a);giveC(b,Math.random()<(GOODC[Math.min(dexLv(),4)]||0)?2:1);S.cooked=(S.cooked||0)+1}}");tag('ほか');src('ほか');await step(150)}
  if(E("isNight()||S.time>17*60||S.hp<S.hpMax*.4&&!edible().length")&&E('S.built.ie')){LGV.sleep++;E('sleep(1)');const d=E('S.day');await run(900,()=>E('S.day')>d&&T.free());await okay()}
  while(E('S.hp<S.hpMax*.6&&edible().length')){tag('食べた');E('eatItem(edible()[0],1);LGX.eat++');tag('ほか');await step(40);await okay()}
  await spend();inHome--};
 const spots=async(m)=>{if(PR!=='B')return;await goMap(m);for(const[x,y]of E(`SRCH['${m}'].L`)){const r=E(`PTH(${x+.5},${y+.5})`);if(r[1]>1.6)continue;await step2(x+.5,y+.5);if(E('CUR')!==m)return;src('しらべる');E(`srchDo(${x},${y})`);await step(30);await okay();src('ほか')}};
 // たのまれごとの 材料を 集めて わたす（章の おわりに）
 const favors=async(max=4)=>{if(PR!=='B')return;let done=0;await home();for(let g=0;g<12&&done<max;g++){const L=E("SUBQ.filter(q=>S.sq&&S.sq[q.id]===1&&q.take).map(q=>[q.id,q.take])").filter(([id,t])=>Object.keys(t).every(k=>['junk','pipe','nuno','code','glass','koke','tube','gear','sheet','cable','tekkotsu','ita','ha','orange','propera','soukou'].includes(k))&&!favors.no[id]);if(!L.length)break;const[id,t]=L[0];const f0=frames;favors.on=1;let no=0;for(const k in t)if(await need1(k,t[k])==='no'){no=1;break}favors.on=0;if(no){favors.no[id]=1;(LGV.noget=LGV.noget||[]).push(id);LGV.fav=(LGV.fav||0)+(frames-f0)*.033;continue}LGV.fav=(LGV.fav||0)+(frames-f0)*.033;await home();done++;if(E(`S.sq['${id}']`)!==2)favors.no[id]=1}};favors.no={};
 const LGV={home:0,sleep:0,wait:0,gather:{},short:[]};
 // ざいりょう あつめ
 const need1=async(k,n,dep=0)=>{const f0=frames;let dry=0;while(E(`cntA('${k}')`)<n){wd();await okay();await tend();
   if(k==='cable'){if(await need1('code',2*(n-E("cntA('cable')")),dep+1)==='no')return 'no';await craft('cable');continue}
   if(['ha','ita'].includes(k)||k==='gear'&&!(SRC0.gear.some(can)&&0)){await need1('junk',2,dep+1);await craft('BREAK');continue}
   if(k==='tekkotsu'&&E("cnt('cutter')")){if(await chop())continue;const b=await buy(k);if(b)continue;await waitDay('tekkotsu');continue}
   // いまの マップ → 近い マップ
   const ms=(SRC0[k]||[]).filter(can).sort((a,b)=>E(`ROUTE('${a}').length`)-E(`ROUTE('${b}').length`));let done=0;
   for(const m of ms){const d=E(`(()=>{const L=(S.m['${m}']&&S.m['${m}'].drops||[]).filter(d=>d.id==='${k}'&&!NBT.bl['${m}'+Math.round(d.x)+','+Math.round(d.y)]);if('${m}'!==CUR)return L.length?[L[0].x/16,(L[0].y-2)/16]:null;L.sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));return L[0]?[L[0].x/16,(L[0].y-2)/16,Math.round(L[0].x)+','+Math.round(L[0].y)]:null})()`);if(!d)continue;if(E('CUR')!==m){await goMap(m);done=1;break}const c0=E(`cntA('${k}')`);await step2(d[0],d[1]);if(E(`cntA('${k}')`)===c0&&d[2])E(`NBT.bl['${m}${d[2]}']=1`);done=1;break}
   if(done)continue;
   if(['nuno','code','jelly','junk'].includes(k)){let p=0;for(const m of['machi','dump'].filter(can)){if(!E(`(()=>{const st=S.m['${m}']||{};const M=MAPS['${m}'].M;let n=0;for(let y=0;y<M.length;y++)for(let x=0;x<M[0].length;x++)if(M[y][x]==='B'&&!(st.bpick||{})[x+','+y]&&!NBT.bl['B${m}'+x+','+y])n++;return n})()`))continue;await goMap(m);if(await pile()){p=1;break}}if(p)continue}
   if(HSRC[k]){const o=HSRC[k].filter(([a,m])=>can(m)).sort((a,b)=>E(`MDEF['${a[0]}'].hp`)-E(`MDEF['${b[0]}'].hp`));if(o.length){await hunt1(o[Math.min(o.length-1,Math.floor(Math.random()*o.length))][0],o[o.length>1?0:0][1]);continue}}
   if(await buy(k))continue;
   dry++;if(dry>3&&favors.on)return 'no';if(dry===1)LGV.short.push([Q(),k,n-E(`cntA('${k}')`),Math.round(sec())]);await waitDay(k)}
  if(!dep)LGV.gather[k]=(LGV.gather[k]||0)+(frames-f0)*.033};
 // 何も ない 時：ほかの ことを しながら 45びょう 待つ
 const waitDay=async(k)=>{const f0=frames;const m=(SRC0[k]||[]).filter(can)[0]||['machi','dump','metro'].filter(can)[0]||E('CUR');await goMap(m);await run(900,()=>{E('BOT(0)');if(!E('NBT.g')||E('BOT(0)')===1){const z=E("(()=>{const Z=MAPS[CUR].zones;const z=Z[Math.floor(Math.random()*Z.length)];return[z.x+z.w/2,z.y+z.h/2]})()");E(`NBT.g=[${z[0]},${z[1]}];NBT.p=null`)}return false});E('joy=null');LGV.wait+=(frames-f0)*.033;E('NBT.bl={}')};
 const buy=async(k)=>{if(!E('S.flags.saru'))return false;const p=E(`(()=>{const s=SHOP.find(s=>s[0]==='${k}');return s&&s[2]<=shopRank()?s[1]:0})()`);if(!p||E("cntA('coin')")<p)return false;await go('machi',E('SHOPP.x+1'),E('SHOPP.y+2.6'));tag('買い物');src('買う');E(`takeA('coin',${p});giveC('${k}',1)`);tag('ほか');src('ほか');await step(60);return true};
 const chop=async(ms)=>{for(const m of (ms||['machi','metro','odori']).filter(can)){const L=()=>E(`(()=>{const st=S.m['${m}']||{},M=MAPS['${m}'].M,r=[];for(let y=0;y<M.length;y++)for(let x=0;x<M[0].length;x++)if(M[y][x]==='T'&&treeCut('${m}',x,y)&&!((st.chop||{})[x+','+y]))if(!NBT.bl['T${m}'+x+','+y])r.push([x,y]);return r})()`);let l=L();if(!l.length)continue;await goMap(m);l=L().sort((a,b)=>0);const P0=E('[P.x/16,P.y/16]');l.sort((a,b)=>Math.hypot(a[0]-P0[0],a[1]-P0[1])-Math.hypot(b[0]-P0[0],b[1]-P0[1]));for(const[x,y]of l){const r=E(`PTH(${x+.5},${y+.5})`);if(r[1]>1.6){E(`NBT.bl['T${m}${x},${y}']=1`);continue}await step2(x+.5,y+.5);src('柱');const n0=E('S.flags.chopN||0');for(let i=0;i<8&&E('S.flags.chopN||0')===n0;i++){const h=E(`(()=>{const x0=P.x,y0=P.y;for(let q=0;q<9;q++){const x=x0+[0,1,-1,0,0,1,1,-1,-1][q]*6,y=y0+[0,0,0,1,-1,1,-1,1,-1][q]*6;if(!freeAt(P,x,y))continue;P.x=x;P.y=y;for(const k of['u','d','l','r']){P.dir=k;P.ax=null;const h=findTarget();if(h&&h.c==='T')return 1}}P.x=x0;P.y=y0;return 0})()`);if(!h){log.push('  柱に さわれない '+m+x+','+y+' '+E('[CUR,P.x/16,P.y/16,talking()]'));break}const c=$('cv');T.ev(c,'pointerdown',30,740);T.ev(g.w,'pointerup',30,740);T.ev(c,'pointerup',30,740);await step(14);await okay()}src('ほか');if(E('S.flags.chopN||0')>n0)return true;E(`NBT.bl['T${m}${x},${y}']=1`)}}return false};
 const need=async o=>{for(const k in o)if(o[k])await need1(k,o[k])};
 // つよく する・作る・たのまれごと（家に もどった とき）
 let sub=0;const inQ=E('Object.keys(QREQ)');const spend=async()=>{if(E('S.q')<16)return;
  // そうび（ボスの 部品いがい）
  for(const o of E("RECIPES.filter(r=>recOpen(r)&&GEAR(r.out)&&!gearDone(r.out)&&!r.in.some(i=>/^p_/.test(i))).map(r=>r.out)"))if(E(`S.q>(QREQ['${o}']||0)`))if(await craft(o,'そうび')){const t=E(`IT['${o}'][2]`);const sl={w:'w',a:'arm',x:'acc',k:'ft'}[t];E(`(()=>{const f=id=>{const o=id&&IT[id]?IT[id][3]||{}:{};return(o.atk||0)*10+(o.def||0)*10+(o.spd||0)*5};if(f('${o}')>f(S.${sl})&&cnt('${o}'))S.${sl}='${o}'})()`)}
  E("(()=>{for(const[t,s]of[['w','w'],['a','arm'],['k','ft']]){const f=id=>{const o=id&&IT[id]?IT[id][3]||{}:{};return(o.atk||0)*10+(o.def||0)*10+(o.spd||0)};for(const id in S.inv)if(S.inv[id]>0&&IT[id][2]===t&&f(id)>f(S[s])&&!(s==='ft'&&['spike','heatboots'].includes(S.ft)))S[s]=id}})()");
  // ロボ
  if(E('!!S.robo'))for(let i=0;i<8;i++){const r=E("(()=>{const L=RSL.map(([s])=>S.robo[s]).filter(id=>rLv(id)<RLMAX&&needOkO(rUpNeed(id,rLv(id)))).sort((a,b)=>rLv(a)-rLv(b));if(!L[0])return 0;TAGX='ロボ';const n=rUpNeed(L[0],rLv(L[0]));for(const k in n)takeA(k,n[k]);S.robo.own[L[0]]++;S.dex++;S.flags.roUp=1;TAGX='ほか';return 1})()");if(!r)break;LGV.rup=(LGV.rup||0)+1;await step(60)}
  // どうぐ
  for(let i=0;i<4;i++){if(!E("(()=>{const id=UPG.filter(id=>toolT(id)>=0&&toolT(id)<3&&cntA(upM(toolT(id)))>=2)[0];if(!id)return 0;TAGX='どうぐ';takeA(upM(toolT(id)),2);S.tools[id]++;TAGX='ほか';return 1})()"))break;LGV.tup=(LGV.tup||0)+1;await step(60)}
  if(PR!=='B')return;
  if(E("code=cntA('code'),code>=10&&cntA('cable')<4"))for(let i=0;i<2;i++)await craft('cable');
  for(let i=0;i<6;i++){if(!E("cntA('junk')>=14&&['ha','ita','gear'].some(k=>cntA(k)<5)"))break;await craft('BREAK')}
  if(E('!!S.flags.saru'))for(let i=0;i<12;i++){const r=E("(()=>{const c=cntA('coin'),R=shopRank();const buy=(id,n)=>{const s=SHOP.find(s=>s[0]===id);if(!s||s[2]>R||c<s[1]*n+12)return 0;TAGX='買い物';SRCX='買う';takeA('coin',s[1]*n);giveC(id,n);TAGX='ほか';SRCX='ほか';return id};for(const id of UPG){const t=toolT(id);if(t>=0&&t<3){const m=UPM[t],n=2-cntA(m);if(n>0){const r=buy(m,n);if(r){TAGX='どうぐ';takeA(m,2);S.tools[id]++;TAGX='ほか';LGX.tup=(LGX.tup||0)+1;return r}}}}if(S.robo&&cntA('rarechip')<3&&RSL.some(([s])=>rLv(S.robo[s])>=3&&rLv(S.robo[s])<RLMAX))return buy('rarechip',1);return 0})()");if(!r)break;await step(60)}
  // ガンの 部品・ロボの 部品
  for(const id of E("Object.keys(GMOD).filter(k=>GMOD[k].need&&!gmOwn(k)&&coreN()>=(GMOD[k].c||0)&&needOkO(GMOD[k].need))"))if(E(`needOkO(GMOD['${id}'].need)`)){E(`TAGX='ガン';for(const i in GMOD['${id}'].need)takeA(i,GMOD['${id}'].need[i]);S.gmo=S.gmo||{};S.gmo['${id}']=1;gm()[GMOD['${id}'].s]='${id}';P.amW=null;S.dex+=2;TAGX='ほか'`);LGV.gm=(LGV.gm||0)+1;await step(60)}
  if(E('!!S.robo'))for(const id of E("Object.keys(RPART).filter(k=>RPART[k].need&&!rLv(k)&&roOpen(k)&&needOkO(RPART[k].need))"))if(E(`needOkO(RPART['${id}'].need)`)){E(`TAGX='ロボ';for(const i in RPART['${id}'].need)takeA(i,RPART['${id}'].need[i]);S.robo.own['${id}']=1;TAGX='ほか'`);LGV.rp=(LGV.rp||0)+1;await step(60)}
  // 家具 1つずつ
  if(E('!!S.built.ie'))for(const o of E("RECIPES.filter(r=>recOpen(r)&&/^f_/.test(r.out)&&!cntA(r.out)&&!(S.made&&S.made[r.out])&&!r.in.some(i=>/^p_/.test(i))).map(r=>r.out)"))await craft(o,'家具');
  // たのまれごと：うける・わたせる 物を わたす
  for(let i=0;i<20;i++){const r=E("(()=>{const gs=[...new Set(SUBQ.map(q=>q.g))];for(const g of gs){const a=sqActive(g);if(a&&sqReady(a)&&!/^d_|dream/i.test(a.id)){TAGX='たのまれごと';SRCX='たのまれごと';const r=sqTalk(g);TAGX='ほか';return r?a.id:0}if(!a&&sqAvail(g)&&!sqAvail(g).id.startsWith('d')){sqTalk(g);return 'new'}}return 0})()");if(!r)break;await step(20);await okay();await step(60);src('ほか');if(r!=='new')LGV.sub=(LGV.sub||0)+1}src('ほか')};
 // レベル上げ
 const train=async(n,m)=>{const f0=frames;let d=0;while(E('S.str')<n){await tend();const L=E(`[...new Set(MAPS['${m}'].zones.flatMap(z=>Object.keys(z.mobs||{})))].filter(k=>MDEF[k].aggr)`);const k=L[(d++)%L.length];await hunt1(k,m)}LGV.train=(LGV.train||0)+(frames-f0)*.033;log.push('  Lv上げ '+Math.round((frames-f0)*.033)+'びょう → str'+E('S.str'))};
 const boss=async(k)=>{const m=E(`MDEF['${k}'].map`);let tr=0;for(;;){const tgt=E(`BREC['${m}']`)+tr;const hm=['dump','metro','dome','minato','reitou','odori','tower'].includes(m)?m:'dump';await train(tgt,hm);await home();await goMap(m);E('initMobs&&0');if(process.env.TB===k&&process.env.TRB){E(`globalThis.TR=[];{const u0=update;update=function(dt){u0(dt);const m=MOBS.find(m=>m.k==='${k}');if(m&&(TR.n=(TR.n||0)+1)%60===0)TR.push([Math.round(T),m.st,Math.round(m.hp),Math.round(m.x/16),Math.round(m.y/16),Math.round(P.x/16),Math.round(P.y/16),Math.round(S.hp)].join(' '))}}`)}const at=E(`(()=>{const m=MOBS.find(m=>m.k==='${k}');return m?[m.x/16,m.y/16]:null})()`);if(!at){await okay();T.fail('ぬしが いない '+k)}const n0=E('LGX.faint'),t0=frames;E(`NBT.g=[${at[0]},${at[1]}];NBT.p=null;NBT.loot=0`);const ok=await run(20000,()=>{E(`(()=>{const m=MOBS.find(m=>m.k==='${k}');if(!m){BOT(0);return}const d=Math.hypot(m.x-P.x,m.y-P.y);if(m.hp!==NBT.mh){NBT.mh=m.hp;NBT.mt=T}if(!m.sl&&d<200&&T-NBT.mt>9&&!(NBT.go>T)){NBT.go=T+3.5;NBT.g=[m.x/16,m.y/16];NBT.p=null}const f=!m.sl&&!bossLocked(m)&&d<200&&!(NBT.go>T);if(!f&&NBT.g&&NBT.p===null)NBT.g=[m.x/16,m.y/16];BOT(f?1:0)})()`);return E(`!!S.boss['${m}']||CUR!=='${m}'`)||E('LGX.faint')>n0});if(E(`CUR!=='${m}'`)&&E('LGX.faint')===n0&&!E(`!!S.boss['${m}']`)){E('NBT.loot=5;joy=null');LGV.out=(LGV.out||0)+1;if(LGV.out>40)T.fail('ボスから 何度も 出る');continue}E('NBT.loot=5;joy=null');if(process.env.TB===k&&process.env.TRB)fs.writeFileSync('/tmp/tr.txt',E('TR.join("\\n")'));log.push('⚔ '+k+' str'+E('S.str')+' '+Math.round((frames-t0)*.033)+'びょう '+(E(`!!S.boss['${m}']`)?'かち':'まけ'));if(E(`!!S.boss['${m}']`)){LGV.boss=LGV.boss||{};LGV.boss[m]=[tr,Math.round((frames-t0)*.033)];break}if(!ok){const j=E("JSON.stringify([P.x/16,P.y/16,MOBS.filter(m=>MDEF[m.k].boss).map(m=>[m.k,m.x/16,m.y/16,m.hp,m.st,m.sl]),NBT.g,NBT.i,NBT.p&&NBT.p.length,T-NBT.mt,NBT.go-T,S.hp,joy,Object.keys(S.chop)])");T.fail('ボス 時間切れ '+j)};tr++;await okay()}
   await okay();for(let i=0;i<12;i++){const d=E("(()=>{const L=S.drops.filter(d=>/^p_|coin/.test(d.id)&&!NBT.bl[CUR+Math.round(d.x)+','+Math.round(d.y)]).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y));return L[0]?[L[0].x/16,(L[0].y-2)/16,Math.hypot(L[0].x-P.x,L[0].y-P.y)]:null})()");if(!d||d[2]>200)break;await step2(d[0],d[1])}};
 const bench=async(out,o)=>{await need(o||{});await okay();await goMap(E("!!S.built.ie")?'machi':'shelter');if(E('S.built.ie')){await go('machi',E('HOUSE.x+1.5'),E('HOUSE.y+3.7'))}for(const i of E(`[...new Set(RECIPES.find(r=>r.out==='${out}').in)]`)){const n=E(`RECIPES.find(r=>r.out==='${out}').in.filter(j=>j==='${i}').length`);if(!/^p_/.test(i)&&E(`cntA('${i}')`)<n)await need1(i,n)}
   // 器用さ
   while(E(`RECIPES.find(r=>r.out==='${out}').lv>dexLv()`)){LGV.dex=(LGV.dex||0)+1;await need1('junk',2+(E(`RECIPES.find(r=>r.out==='${out}').in.filter(j=>j==='junk').length`)));await craft('BREAK')}
   tag('メイン');src('作る');E('openBench()');await step(25);if(on('tut'))await run(900,()=>!on('tut'));await step(20);if(E('wbt')!=='make')await btn('#pbody [data-a="Wt_make"]');await step(20);await recipe(out);await close();tag('ほか');src('ほか')};
 const rin=o=>{const r=E(`RECIPES.find(r=>r.out==='${o}').in`);const c={};for(const i of r)if(!/^p_|pipespear/.test(i))c[i]=(c[i]||0)+1;return c};
 const mk=async(o)=>bench(o,rin(o));
 const wear=async(t,id)=>{const cur=()=>E(`eqCur('${t}')==='${id}'`);await run(4000,()=>cur()&&!on('tut')||T.free());if(!cur()){tap(T.d.querySelector(`#eqb [data-s="${t}"]`));await step(3);const b=T.d.querySelector(`#qbar [data-e="${id}"]`);if(b)tap(b);else E(`S[{w:'w',a:'arm',x:'acc',k:'ft'}['${t}']]='${id}'`);await step(3)}};
 const ev=async(m,p,name)=>{const[x,y]=E(`[${p}.x+.5,${p}.y+1.6]`);await go(m,x,y);await use("h=>h.k==='ev'",name)};
 const core=async()=>{await go('machi',E('PIL.x+1'),E('PIL.y+2.8'));await use("h=>h.k==='pil'",'コアの 柱')};
 const house=async()=>{await go('machi',E('HOUSE.x+1.5'),E('HOUSE.y+3.7'))};
 const sw=async m=>{const n=E(`SWS['${m}'].length`);for(let i=0;i<n;i++){const[x,y]=E(`SWS['${m}'][${i}]`);await go(m,x+.5,y+1.5);await use(`h=>h.k==='ev'&&h.n===SWN['${m}']`,'スイッチ'+i);await okay()}};
 const drops=async(k,n)=>{while(E(`cntA('${k}')`)<n){const d=E(`nearestDrop('${k}')`);if(!d)break;await step2(d[0],d[1])}};
 E('NBT.loot=5');
 const A={
  'ねむっている ロボット':async()=>{await drops('denchi',2);await ev('shelter','PICOP','ピコ')},
  '開かない ドア':async()=>{if(E("cnt('nipper')")){await step2(8,10.6);await run(600,()=>{E('JV(0,1)');return E('S.flags.door')});E('joy=null');return}for(let i=0;i<6&&E("!cntA('nipper')&&(cntA('junk')<2||cntA('code')<1)");i++){for(const k of['junk','code'])await drops(k,E(`cntA('${k}')`)+1)}for(let i=0;i<3&&!E("cntA('ha')");i++){E('openBench()');await step(25);if(on('tut'))await run(900,()=>!on('tut'));tag('メイン');src('作る');await recipe('BREAK');await close()}if(!E("cntA('ha')&&cntA('code')"))LGV.short.push([Q(),'ha/code',1]);await bench('nipper');await okay();await step2(8,10.6);const ok=await run(600,()=>{E('JV(0,1)');return E('S.flags.door')});E('joy=null')},
  '100年後の ひろば':async()=>{await water();await core();await okay();await house();await use("h=>h.k==='lot'",'電車')},
  '電車を 家に しよう':async()=>{await need(E('BUILD.ie.need'));await house();tag('メイン');await use("h=>h.k==='lot'",'電車');await step(20);await btn('#pbody [data-a="b"]');await okay();tag('ほか')},
  '電車の 家の 夜':async()=>{await house();await use("h=>h.k==='lot'",'電車');await run(300,()=>E('CUR')==='ie');await okay();const d=E('S.day');E('sleep(1)');await run(900,()=>E('S.day')>d&&T.free())},
  '空の 荷物':async()=>{await mk('magnet');const f=E("(()=>{return fishPts().map(f=>[f.lx,f.ly])})()");await goMap('machi');const p=E("fishPts().map(f=>[f.lx,f.ly])")[0];await go('machi',p[0]+.5,p[1]+.9);E('S.flags.ftut0=S.flags.ftut1=S.flags.ftut2=1;fishing("L")');await step(200);src('キャッチ');E("fishing.fish='fonigiri';fishing.hits=1;endFish(true)");src('ほか')},
  '100年前の ごちそう':async()=>{await home();if(!E('S.flags.slept1&&0')){await goMap('machi');await house();await use("h=>h.k==='lot'",'電車');await run(300,()=>E('CUR')==='ie');await okay();if(!E("cnt('gohan')")){src('キャッチ');E("give('fonigiri',1,1)");src('ほか')}E("if(cntA('fonigiri')){takeA('fonigiri');giveC('gohan',1);S.cooked=(S.cooked||0)+1}S.hp=Math.min(S.hp,S.hpMax-8);tag0=TAGX;TAGX='食べた';eatItem('gohan',1);TAGX='ほか'")}},
  'まもる ための ぶき':async()=>{await mk('pipespear');await wear('w','pipespear')},
  'ゴミ山の 声':async()=>{await ev('dump','RORO','声');await okay();await mk('shovel');await ev('dump','RORO','ロロ')},
  'でんげんを 切ろう':async()=>{for(let i=0;i<12&&E("S.q")===qi;i++){await hunt1(i%5<3?'pyon':'otodoke','dump');await okay()}},
  'ビリビリ ガン':async()=>{await mk('shocker');await wear('w','shocker')},
  'ぼうご スーツ':async()=>{await mk('suit1');await wear('a','suit1')},
  'がれきの かべ':async()=>{await mk('hammer');await goMap('dump');const n0=E('S.flags.rockN||0');for(let i=0;i<20&&E('S.flags.rockN||0')===n0;i++){const q=E("QUESTS[S.q].go()");await go('dump',q[0],q[1]);await use("h=>h.c==='O'",'がれき');await step(40);await okay()}},
  'ゴミバクーン':async()=>boss('baku'),'電気の コア':async()=>{await core();await okay()},
  '目を さました お店':async()=>{await go('machi',E('SHOPP.x+1'),E('SHOPP.y+2.6'));await use("h=>h.k==='shop'",'お店');await run(4000,()=>on('pan'));await close()},
  'フード マシン':async()=>{await go('machi',E('FMP.x+.5'),E('FMP.y+1.7'));src('フード');await use("h=>h.k==='fm'",'フード マシン');await step(20);const b=T.d.querySelector('#pbody [data-a="free"]');if(b&&!b.disabled)await btn('#pbody [data-a="free"]');else E('S.flags.fmN=(S.flags.fmN||0)+1');src('ほか');await close()},
  'じぶんの ロボ':async()=>{await need({junk:4,pipe:2,gear:1});if(E("cntA('junk')")<4)await need({junk:4});await house();tag('メイン');E('openBench()');await step(25);if(on('tut'))await run(900,()=>!on('tut'));await btn('#pbody [data-a="mk"]');await step(10);await close();tag('ほか')},
  'ロボを かいぞうしよう':async()=>{if(E("Object.values(S.robo.own).some(l=>l>=2)")){E('S.flags.roUp=1');return}await need({ha:1,junk:3,coin:3});if(E("cntA('junk')")<3)await need({junk:3});await house();tag('メイン');E('openBench()');await step(25);await btn('#pbody [data-a="Rup"]');await step(10);await close();tag('ほか')},
  'ガンの 部品':async()=>{if(E("gmOwn('b1')")){E('S.flags.gmUse=1');return}await need({ita:1,pipe:3});await house();tag('メイン');E('openBench()');await step(25);await btn('#pbody [data-a="Gb1"]');await step(5);await btn('#pbody [data-a="gmk"]');await step(5);await close();tag('ほか')},
  'レーザー ガン':async()=>{await mk('laserblade');await wear('w','laserblade')},
  'くらやみの かいだん':async()=>{await mk('headlight');await goMap('metro')},
  'シャッターの むこう':async()=>{await go('metro',29,12.6);await use("h=>h.k==='ev'",'シャッター');await okay();for(let i=0;i<3;i++){const[x,y]=E(`FUSEP[${i}]`);await go('metro',x+.5,y+1.2);await use("h=>h.k==='ev'&&h.n==='ヒューズ'",'ヒューズ');await okay()}await go('metro',29,12.6);await use("h=>h.k==='ev'",'シャッター');await okay();await ev('metro','MIOP','ミオ')},
  'さびた 柱':async()=>{if(!E("cnt('cutter')"))await mk('cutter');for(let k=0;k<9&&Q()===qi;k++){if(!await chop(['metro']))E('NBT.bl={}');await okay()}},
  'ゴーストメトロ':async()=>{await goMap('metro');await cutGate();await boss('metrobot')},'電車の コア':async()=>{await core();await okay();await favors(3);await spots('metro')},
  'ジェット シューズ':async()=>{await mk('jetshoes');await wear('k','jetshoes')},
  '西か 東か':async()=>goMap(first),
  '水と みどりの そうび':async()=>{await mk('spike');await mk('barrier')},
  'ぽかぽか スーツ':async()=>{await mk('suit2');await wear('a','suit2')},
  'こおった なみだ':async()=>{await ev('reitou','GADP','ガド');await okay();await gohan(3);tag('メイン');await ev('reitou','GADP','ガド');await okay();tag('ほか')},
  'タワーの でんげん':async()=>sw('reitou'),'コオリオン':async()=>boss('lion'),'電波の コア':async()=>{await core();await okay();await favors(4);await spots('reitou')},
  'ライオン キャノン':async()=>{await mk('lionsword');await wear('w','lionsword')},
  '北の 門の むこう':async()=>goMap('odori'),'とまった 信号':async()=>sw('odori'),
  '大通りの うでだめし':async()=>{for(let i=0;i<9&&Q()===qi;i++){await hunt1('loader','odori');await okay()}},
  'ブルドガン':async()=>boss('bull'),'車の コア':async()=>{await core();await okay();await favors(4)},
  'ホバー ボート':async()=>mk('boat'),
  'さいごの 前の ごはん':async()=>{for(let i=0;i<14&&Q()===qi;i++){await home();await okay();if(Q()!==qi)break;if(can('odori')&&E('S.boss.odori'))await hunt1(i%2?'otodoke':'loader','odori');else await hunt1('otodoke','dump')}},
  '川の むこう':async()=>{await goMap('tower');await run(3000,()=>E('S.flags.picoGone'))},
  'ガラスの カプセル':async()=>{const c=async()=>{await go('tower',E('OJIP.x+1.5'),E('OJIP.y+1.6'));await use("h=>h.k==='ev'",'カプセル');await okay()};await c();await sw('tower');await c()},
  'マザー':async()=>{await spots('tower');await boss('mother')},'さいごの コア':core,
  '花を 育てる 人':async()=>{await ev('dome','HANAP','ハナ');await okay();if(!E("cnt('tank')"))await mk('tank');await water();await ev('dome','HANAP','ハナ')},
  'どくの そなえ':async()=>mk('cleandrink'),'ガブリーナ':async()=>boss('gabu'),'みどりの コア':async()=>{await core();await okay();await favors(4)},
  'キャッチ めいじん':async()=>{await ev('minato','KAIP','カイ');await okay();E('S.flags.fc=(S.flags.fc||0)+2');src('キャッチ');E("give('framen',2,1)");src('ほか');await step(500);await ev('minato','KAIP','カイ')},
  'ネジ マシンガン':async()=>{await mk('nejigun')},'クレーンガー':async()=>boss('crane'),'水の コア':async()=>{await core();await okay();await favors(4)}};
 const cutGate=async()=>{for(let k=0;k<20;k++){const at=E("(()=>{const m=MOBS.find(m=>m.k==='metrobot');return m?PTH(m.x/16,m.y/16)[1]:9})()");if(at<1.6)return;const t=E("(()=>{const r=[];for(let y=18;y<21;y++)for(let x=20;x<28;x++)if(MAP[y][x]==='T'&&!(S.chop||{})[x+','+y]&&PTH(x+.5,y+.5)[1]<1.6)r.push([x,y]);return r[0]})()");if(!t)return;await step2(t[0]+.5,t[1]+.5);src('柱');const n0=E('S.flags.chopN||0');for(let i=0;i<8&&E('S.flags.chopN||0')===n0;i++){try{await use("h=>h.c==='T'",'柱')}catch(e){break}await step(14);await okay()}src('ほか');await goMap('metro')}};
 const gohan=async n=>{for(let i=0;i<20&&E("cntA('gohan')")<n;i++){const r=E("COOK.filter(c=>c[1]==='gohan').reduce((a,c)=>a+cntA(c[0]),0)");if(E("cntA('gohan')")+r>=n||i%3===2){await home();continue}const f=E("[S.flags.fishNO]");await goMap('machi');const p=E("fishPts().map(f=>[f.lx,f.ly])")[0];await go('machi',p[0]+.5,p[1]+.9);await step(360);src('キャッチ');E("give(['fonigiri','fonigiri','fcurry','framen'][Math.floor(Math.random()*4)],1,1);S.flags.fc=(S.flags.fc||0)+1");src('ほか')}};
 const snap=[];let q0=-1,qi=0,rep=0;const end=E('QUESTS.length')-1;
 process.on('SIGTERM',()=>{console.log(log.slice(-25).join('\n'));console.log(E('JSON.stringify([S.q,CUR,P.x/16,P.y/16,S.hp,MOBS.length,talking(),TIPQ.map(x=>x.id),NBT.g,NBT.i,NBT.p&&NBT.p.length])'));process.exit()});
 const sv=()=>{const L=E("JSON.stringify({got:LGX.got,use:LGX.use,left:(()=>{const o={};for(const k of new Set([...Object.keys(S.inv),...Object.keys(S.box||{})]))o[k]=cntA(k);return o})(),rd:LGX.rd,cv:LGX.cv,faint:LGX.faint,eat:LGX.eat,day:S.day,str:S.str,robo:S.robo?S.robo.own:0,sub:Object.values(S.sq||{}).filter(x=>x===2).length,ft:NBT.ft})");fs.writeFileSync(out,JSON.stringify({snap,LGV,sec:Math.round(sec()),...JSON.parse(L)},null,0))};
 while(E('S.q')<end){await okay();qi=Q();if(qi>=end)break;const t=T.Q();if(qi===q0){if(++rep>2)T.fail('すすまない：'+t)}else rep=0;q0=qi;
  snap.push([qi,t,Math.round(sec()),E('S.day'),E('S.str'),Math.round(LGV.wait),E("JSON.stringify(S.inv)")]);sv();if(process.env.LIVE)fs.appendFileSync(process.env.LIVE,qi+' '+t+' '+Math.round(sec())+'s day'+E('S.day')+' str'+E('S.str')+' たおれ'+E('LGX.faint')+' 待ち'+Math.round(LGV.wait)+'\n');
  if(!A[t])T.fail('やり方が ない '+t);if(t==='さいごの コア'){snap.push(['end','クリア',Math.round(sec()),E('S.day'),E('S.str'),0,E("JSON.stringify(S.inv)")]);sv();break}
  await A[t]();await run(400,()=>E('S.q')>qi)}
 console.log(log.filter(l=>/⚔|Lv上げ/.test(l)).join('\n'));console.log('クリア',Math.round(sec()),JSON.stringify(LGV));console.log(g.errs.slice(0,4));process.exit()})().catch(e=>{console.log(e);process.exit(1)});
