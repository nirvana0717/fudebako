// たたかいの 中身（広い 戦場。味方は 手前から 出て 敵へ 向かう）。絵も 音も 出さない（ev に できごとを 入れて、view.js が 絵にする）。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
// 戦場：x は FX0〜FX1（まん中 3.5）、y は 0（奥の 出口）から FL（ベッド）まで
const FL=36,FX0=-2.7,FX1=9.7,NP=7,colX=i=>-1.9+i*1.8,NS=9,colS=i=>-2.3+i*1.45,RGM=1.2; // NP＝出口の 数、RGM＝とどく きょりの ばいりつ、colX＝出口、colS＝全体こうげきの 列
const AGG=7.5,CROWD={u:9,b:6,s:5,c:5,h:5}; // てきが 味方に 気づく 近さ、1人に あつまる てきの さい高の 数（あふれた てきは ベッドへ 行く）
const GI={nami:[8,16],hou:[7,10],beta:[6,11],warp:[9,14]},TOUG=.4,NBON=45; // しかけの はじまりと 間かく、とうが ある 間の ダメージ、王さまの 時に ふえる びょう
const PWM=.8; // 発電機の さい大の おまけ
const JT=.6; // 隊長が 箱から とび出して、着地するまで
const SORT=10; // まとめて 出げき：何びょうごとか
const PKC=[36,1.15]; // でんちが たまるまで：さいしょの 量・1回ごとの ばいりつ
const BIGC=P=>.008+.09*P*P,BIGM=1; // 大チャンス（3つとも もらえる）：1回の えらぶ 時に 起きる わりあい（P＝ピンチ 0〜1）、1回の 戦いで 起きる 数
const BACK=n=>Math.min(26,12+n*3),DEP0=7,AUTO=12; // 隊長：たおれてから もどるまで、さいしょに 出られるまで、おさなくても 出て いくまでの びょう
// 2.2：役ごとの 立つ 場所。前線（fl）から どれだけ 後ろに いるか。弓 → まほう → 回復 → 大砲 の じゅんに 遠い。とどく きょりは、のびた 分だけ のばす（てきに とどく 深さは 前と 同じ）
const GAPR=h=>h.ro==='s'?h.d.tp==='mahou'?5.6:4.2:h.ro==='h'?6.8:h.ro==='c'?8.4:h.ro==='b'?1.9:0,GAP0={s:2.6,c:3.8,h:2.2};
const HRG=h=>h.ro==='u'||h.ro==='b'?h.d.rg:h.d.rg*RGM+(h.row?GAPR(h)-GAP0[h.ro]:0);
const autoRow=k=>TOY[k].ro==='u'||TOY[k].ro==='b'?0:1; // おまかせの ならび（0 前、1 後ろ）
const RSP={u:2.8,b:2.6,s:2.3,c:2.1,h:2.3}; // 隊長の 歩く 早さ
const ADVD={u:.9,b:.9,s:1.8,c:3,h:3},GAPB={s:4,c:7,h:2.2}; // こわす 物の 前で 止まる 所。たての 子から どれだけ 後ろに いるか
const PMAP={};for(const[a,b]of PAIRS){(PMAP[a]=PMAP[a]||[]).push(b);(PMAP[b]=PMAP[b]||[]).push(a)}
// 立つ 場所：しゅるいごとに 横へ ひろがる
const slotX=(j,n,i)=>{const m=Math.ceil(n/Math.ceil(n/9)),c=j%m;return FX0+1+((c+.5+((j/m|0)%2?.5:0)+i*.31)%m)/m*(FX1-FX0-2)};
class Sim{
  // team=隊長（0〜2人）、o.form=[{ty 兵隊, n くみ数, row 前0／後ろ1, mem もとの すがた, load [1段目, 2段目] もって いく 進化先, sg さいしょの 段}…]、army=兵隊 みんなの 強さ、o.fresh=当てた ばかりの レア
  constructor(st,team,o={}){this.st=st;this.team=team.map(m=>Object.assign({},m,{ba:1,bh:1,bn:0,fn:0}));this.r=mkRng(o.seed||Math.random()*1e9|0);this.lr=mkRng((o.wseed||1)*977+17);for(let i=0;i<9;i++)this.lr();
    this.ty=false;this.waves=st.W;this.army=o.army||1;
    this.E=[];this.T=[];this.H=[];this.P=[];this.F=[];this.ev=[];this.q=[];this.t=0;this.pw=0;this.spd=1;this.bkc=0;this.auto=o.auto?1:0;this.bgx=o.bgx===undefined?1:o.bgx;this.bat=0;this.need=PKC[0];this.pn=0;this.sI=this.sT=SORT;this.sN=0;this.gp=o.gp===undefined?GP:o.gp;this.offer=null;this.life=this.maxLife=10;this.wave=0;this.next=o.first===undefined?1:o.first;this.kills=0;this.coins=0;this.combo=0;this.comboT=0;this.best=0;this.over=null;this.id=1;this.gd=0;this.log={};this.heals={};this.falls=0;this.revs=0;this.taken={};this.kc={};this.bc={};this.hc={};this.hs=0;this.hl=[];this.Z=[];this.gt={};this.tn=0;this.tp=-1;this.stopT=0;this.pw=0;this.kw=0;this.sd=0;
    this.B={atk:1,hp:1,df:1,hl:1,bat:1,back:1,sup:1};this.got={};this.G=[];
    this.pairOn=this.team.length>1&&PAIRS.some(p=>this.team.some(m=>m.k===p[0])&&this.team.some(m=>m.k===p[1]));
    this.team.forEach((m,i)=>this.addG(m,i));
    // しゅるいごとの 部隊
    this.fresh=(o.fresh||[]).slice();this.shown={};this.K=(o.form||[]).map(q=>{const u={ty:q.ty,n:q.n,row:q.row===undefined?autoRow(q.ty):q.row,base:q.mem,load:q.load||[],sg:0,ba:1,bh:1,up:0,q:[],tot:0,kl:0};this.wear(u,q.sg&&u.load[0]?u.load[0]:q.mem);if(u.sg)this.shown[u.k]=1;return u});this.KM={};for(const u of this.K)this.KM[u.ty]=u;this.syn=SYN[synN(this.K.map(u=>u.ty))];this.calc();
    let i=0;const N=this.K.reduce((a,u)=>a+u.n*u.d.hd,0);for(const u of this.K){const n=u.n*u.d.hd;u.tot=n;for(let j=0;j<n;j++)u.q.push({t:o.now?0:.2+u.row*1.1+j*.12,x:slotX(j,n,i)});i++}
    if(o.now)this.sols(0);
    this.ph=0;this.mv=0;this.fort=this.mkFort('mon',GATE,st.mon);this.left=TIME;this.by=FL;this.fl=22;
    // 見はり：さいしょから 門の 前に いる
    if(o.first===undefined)for(const s of st.look)for(let j=0;j<s.n;j++)this.spawn(s.k,-1.6+(j+.5)/s.n*10.2,{y:GATE+8+this.r()*9}).d=2}
  // すがたを かえる：u.k・u.d・u.mem は いまの すがた
  wear(u,m){u.mem=m;u.k=m.k;u.d=TOY[m.k];u.sg=u.d.sg;u.tq=(m.c||0)>=CTEC[u.d.r]&&!!u.d.tc;u.mx=u.d.r>0&&(m.c||0)>=CMAX0[u.d.r]}
  // 進化：その 兵隊が 全員 まとめて かわって、HPも ぜんぶ もどる
  evolve(u,k){const m=u.load.find(q=>q&&q.k===k),from=u.k;this.wear(u,m);const d=u.d;this.calc();let n=0;for(const h of this.H)if(h.u===u&&!h.out){h.k=u.k;h.d=h.def=d;h.ro=d.ro;h.r=.34*d.sz;h.sp=d.sp*(.92+this.r()*.16);h.hp=h.max=u.v.hp;h.cd=.35+this.r()*.4;h.tt=0;h.run=0;n++}this.em('evolve',{u,k,from,n})}
  mkFort(k,y,m){const f=FOES[k],hp=this.st.h*m;const e={id:this.id++,k,f,zk:0,d:9,hp,max:hp,sp:0,slow:0,slowT:0,stun:0,burn:0,burnT:0,kb:0,sh:0,dg:0,x:3.5,y,dx:0,dy:1,age:0,hit:0,r:f.r,ac:9,hc:0,ct:0,sc:0,un:0,dead:false,tg:null,tt:0,am:1,fix:1};return e}
  adv(ro){return(this.fort?this.fort.y+this.fort.r:0)+ADVD[ro]}
  get dead2(){return!this.fort||this.fort.dead}
  em(k,o){if(this.ev.length<400){o=o||{};o.k=k;this.ev.push(o)}}
  // 隊長：v ひっさつの ゲージ、dep 出げきの ゲージ（1で 出られる）、on 戦場に いる
  addG(m,i){const d=formOf(m.k,m.rk);this.G.push({k:m.k,mem:m,i,v:.35,dep:0,dt:DEP0,rt:0,on:0,kind:d.sk,sup:d.sup})}
  stat(t){return t.h?t.u.v.atk:t.def.dmg*t.mul*this.B.atk*t.mem.ba}
  mhp(t){return Math.round(hpOf(t.mem)*this.B.hp*t.mem.bh)}
  dfs(t){return dfOf(t.mem)*this.B.df*Math.pow(t.mem.bh,.5)}
  hls(t){return hlOf(t.mem)*this.B.hl*Math.pow(t.mem.ba,.5)}
  rng(t){return t.def.rg*RGM*(t.k==='king'&&t.tq?1.35:1)}
  put(m,s,x,y){const rk=m.rk||TOY[m.k].r;const t={id:this.id++,s,m:1,k:m.k,mem:m,def:formOf(m.k,rk),up:m.bn,rk,mul:powOf(m),cd:.2,hc:1,ang:-Math.PI/2,a:9,sa:0,n:0,pr:0,hit:0,dn:0,hn:0,sleep:0,x,y,x0:x,wk:0,r:TOY[m.k].ro==='u'?.72:.62,kl:0,bk:0,hv:0,wn:this.r()*6};t.hp=t.max=this.mhp(t);t.sp=RSP[t.def.ro]*(.95+this.r()*.1);this.T.push(t);return t}
  // ---- 兵隊：しゅるいごとに 数が きまって いて、たおれても しばらくすると 下から また 出て くる
  // 今の 強さ（きょうか・レベル・戦いの 中の 強化・隊長の 号令）
  calc(){const A={atk:1,hp:1,far:1,near:1,hl:1,bk:1,rg:0};for(const t of this.T){if(t.out)continue;const a=AURAS[t.k],m=this.pairOn?PAIRUP:1;for(const i in A)if(a[i]!==undefined){if(i==='rg')A.rg+=a.rg*m;else A[i]*=i==='bk'?Math.pow(a.bk,m):1+(a[i]-1)*m}}this.A=A;
    for(const u of this.K){const d=u.d,p=powOf(u.mem)*this.army*this.syn,near=d.ro==='u'||d.ro==='b';u.v={hp:d.hp*p*this.B.hp*u.bh*A.hp,atk:d.dmg*p*this.B.atk*u.ba*A.atk*(near?A.near:A.far),df:d.df*p*this.B.df,hl:(d.hl||0)*p*this.B.hl*A.hl*Math.sqrt(u.ba)};for(const h of this.H)if(h.u===u&&!h.out){h.hp*=u.v.hp/h.max;h.max=u.v.hp}}}
  num(){return this.K.reduce((a,u)=>a+u.tot,0)}
  recruit(u,x){const d=u.d,h={id:this.id++,h:1,k:u.k,ro:d.ro,row:u.row,def:d,d,u,x,y:FL-.6,hp:u.v.hp,max:u.v.hp,cd:this.r()*.5,tt:0,tg:null,a:9,ang:-Math.PI/2,wk:0,wn:this.r()*6,hit:0,r:.34*d.sz,x0:x,sp:d.sp*(.92+this.r()*.16),run:0,bf:0,hn:0,kl:0};this.H.push(h);this.em('muster',{h});return h}
  get sInt(){return SORT*this.B.back*this.A.bk}
  waitN(){return this.K.reduce((a,u)=>a+u.q.reduce((b,q)=>b+(q.t>1e6?1:0),0),0)} // 次の 出げきで 出る 人数
  sortie(){this.sN++;let n=0;for(const u of this.K){let j=0;for(const q of u.q)if(q.t>1e6){q.t=.02+u.row*.45+(j++)*.045+this.r()*.12;n++}}if(n)this.em('sortie',{n})}
  sols(dt){if(dt){const I=this.sInt;if(this.sT>I)this.sT=I;if((this.sT-=dt)<=0){this.sortie();this.sT+=I;this.sI=I}}for(const u of this.K){let w=0;for(const q of u.q){if((q.t-=dt)<=0)this.recruit(u,q.x);else u.q[w++]=q}u.q.length=w}
    const L=this.live(),Y=[];for(const h of this.H)if(!h.out&&!h.row&&h.y<FL-3)Y.push(h.y);for(const t of this.T)if(!t.out&&(t.def.ro==='u'||t.def.ro==='b'))Y.push(t.y);Y.sort((a,b)=>a-b);const fy=this.fy=Y.length?Y[Y.length*.35|0]:22;
    // 後ろの 子が 目あてに する 前線：いちばん 前の かたまりの まん中。あとから かけつける 子には つられない。ゆっくり うごく
    {let ft=22;if(Y.length){const f0=Y[Y.length*.12|0];let n=0;while(n<Y.length&&Y[n]<f0+5)n++;ft=Y[n*.5|0]}const d=ft-this.fl;this.fl+=Math.max(-6*dt,Math.min(4*dt,d))}const fl=this.fl;
    for(const h of this.H){if(h.out)continue;h.a+=dt;const D=h.d,V=h.u.v,near=h.ro==='u'||h.ro==='b';h.cd-=dt*(h.bf>0?h.bfv:1)*(h.stk>0?.7:1);if(h.stk>0)h.stk-=dt;if(h.wy>0){const v=Math.min(h.wy,dt*11);h.wy-=v;h.y=Math.min(FL-1.2,h.y+v)}if(h.bf>0)h.bf-=dt;if(h.hit>0)h.hit-=dt;h.wk=0;if(this.A.rg&&h.hp<h.max)h.hp=Math.min(h.max,h.hp+h.max*this.A.rg*dt);
      const gp=GAPR(h),lim=near?h.row?Math.min(FL-2,Math.max(this.adv('u'),fy+1.9)):this.adv(h.ro):Math.min(FL-1.4-(8.4-gp)*.3,Math.max(this.adv('u'),fl+gp*(h.row?1:.45)+(h.id%3-1)*.42));
      if((h.tt-=dt)<=0||h.tg&&(h.tg.dead||h.tg.gone||h.tg.hid)){h.tt=.35;let b=null,bv=1e9;for(const e of L){if(h.row&&near&&e.y<fy-.2)continue;const bh=this.behind(e);if(bh&&near)continue;let v=(bh?6:0)+Math.abs(e.x-h.x0)*1.5+Math.abs(e.x-h.x)*.4+Math.abs(e.y-h.y)-Math.max(0,e.y-(FL-7))*1.2;if(h.k==='kuru'||h.k==='yuusha'||h.ro==='c')v-=e.f.boss||e.f.big?5:0;if(D.gd&&!bh&&D.gs.has(e.k))v-=near?2:4;if(e.k==='tou')v-=3;if(v<bv){bv=v;b=e}}const B=this.fort;if(B&&!B.dead&&D.dmg&&!(h.row&&near)){const v=Math.abs(h.y-B.y)+(h.k==='roke'||h.k==='taiho'?1:3.5);if(v<bv||h.y-B.y<2.6&&bv>3)b=B}h.tg=b}
      const e=h.tg,rg=HRG(h);let gx=h.x0,gy=h.row||!near?lim:Math.max(lim,fy),mv,sp=h.sp*(h.y-fy>6?1.75:1)*(h.u.g&&h.k==='kiba'?1.25:1);if(h.spin>0)h.spin-=dt;
      if(e&&D.dmg){const l=e.fix?h.y-e.y-e.r:Math.hypot(e.x-h.x,e.y-h.y)-e.r*.7;if(l>rg*.95){gx=e.fix?3.5+(h.x0-3.5)*(this.ph?.5:.6):near?e.x:e.x*.22+h.x0*.78;gy=near?e.y:Math.max(lim,e.y);mv=true;if(h.k==='kiba'){h.run+=dt;sp*=Math.min(1.35,.8+h.run*.5)}if(!near&&h.y<=lim+.1&&Math.abs(gx-h.x)<.3)mv=false}else{h.ang=e.fix?-Math.PI/2:Math.atan2(e.y-h.y,e.x-h.x);if(h.cd<=0){h.cd=D.cd;h.a=0;(h.u.g&&SATG[h.k]||SAT[h.k])(this,h,e,V.atk,h.u)}h.run=0}}
      else mv=Math.abs(gy-h.y)>.4||Math.abs(gx-h.x)>.6;
      if(!near){if(h.y>lim+1.2){gy=lim;mv=true}else if(h.y<lim-(h.rt?.15:1)){h.rt=1;gy=lim;gx=h.x0;mv=true}else h.rt=0}
      if(D.hl&&h.cd<=0){h.cd=D.cd;const G=h.u.g,tq=h.u.tq,R=D.rg*(G?1.6:1),bv=D.bf?D.bf+(tq&&(h.k==='dora'||h.k==='shiki')?.15:0)+(G?.25:0):G?1.25:0;let n=0;
        const[cx,cy]=this.hpt(h);for(const q of[...this.T,...this.H]){if(q.out)continue;const c=Math.hypot(q.x-cx,q.y-cy)<R;if(!c&&Math.hypot(q.x-h.x,q.y-h.y)>=R)continue;if(bv&&q.h&&q!==h&&q.d.dmg&&q.tg){if(!(q.bf>0&&q.bfv>bv)){q.bf=1.4;q.bfv=bv}n++}if(c&&q.hp<q.max){q.hp=Math.min(q.max,q.hp+V.hl);n++}}
        if(h.k==='tenshi'&&(h.bn=(h.bn||0)+1)%3===0)for(let i=0;i<(tq?2:1)+(G?1:0);i++)if(this.raise(h))n++;
        if(G&&h.k==='dora'&&(h.bn=(h.bn||0)+1)%3===0&&L.length){for(const q of this.near(cx,cy,R))this.push(q,1.3,h);pulseG(this,cx,cy,R)}
        if(n){h.a=0;h.u.hv=(h.u.hv||0)+n;this.hc[h.k]=(this.hc[h.k]||0)+n;if(h.k==='shiki'&&L.length&&(h.bn=(h.bn||0)+1)%3===0)for(const q of this.near(cx,cy,R*(tq?1:.8)))this.push(q,.8,h);this.em(D.bf&&(h.k==='dora'||h.k==='shiki')?'beat':'toot',{h,r:R,g:G,x:cx,y:cy})}}
      if(mv){const dx=gx-h.x,dy=gy-h.y,l=Math.hypot(dx,dy)||1,s=Math.min(l,sp*(h.stk>0?.42:1)*dt);h.x+=dx/l*s;h.y=Math.max(this.adv('u')-.7,h.y+dy/l*s);h.wk=1;h.wn+=dt*13*sp/2.6;h.ang=h.rt&&e&&!near?e.fix?-Math.PI/2:Math.atan2(e.y-h.y,e.x-h.x):Math.atan2(dy,dx)}}}
  // 回復：後ろに いた まま、いちばん きずついた 子の まわりへ とどける
  hpt(h){let b=null,bv=.97;for(const q of this.H){if(q.out||q===h||q.hp>=q.max*bv||Math.abs(q.y-h.y)>11||Math.abs(q.x-h.x)>6)continue;bv=q.hp/q.max;b=q}return b?[b.x,b.y]:[h.x,Math.min(h.y,Math.max(h.y-9,this.fl+.4))]}
  // 天使：たおれて まって いる 兵隊を、その場で 起こす
  raise(h){let b=null;for(const u of this.K)for(const q of u.q)if(q.t>1e6&&(!b||u.q.length>b.u.q.length))b={u,q};if(!b)return false;b.u.q.splice(b.u.q.indexOf(b.q),1);const n=this.recruit(b.u,b.q.x);n.x=Math.max(FX0,Math.min(FX1,h.x+(this.r()-.5)*2));n.y=Math.max(this.adv('u'),h.y-.8);n.x0=b.q.x;this.em('raise',{h:n});return true}
  hitSol(h,v,e){if(h.out)return;v=Math.max(v*.25,v-h.u.v.df);if(e&&h.d.gd&&h.d.gs.has(e.k))v*=GOODG;if(this.gd>0)v*=GDM;h.hp-=v;h.hit=.15;if(h.ro==='u'){this.bc[h.k]=(this.bc[h.k]||0)+1}if(h.hp<=0){h.out=1;this.sd++;h.u.q.push({t:1e9,x:h.x0});this.em('poof',{h})}}
  // ---- でんちが たまったら 戦いが 止まり、3つから 1つ えらぶ
  inc(){return 2.7*this.B.bat*(1+this.pw*PWM)}
  // 発電機：タップで いきおいが つく（さい大 PWM ばい 早い）。指を はなすと 2びょうくらいで とまる。いきおいは ほんとうの 時間で へる（×2、×3でも タップの 回数は 同じ）
  crank(){this.pw=Math.min(1,this.pw+.24);this.ct=(this.ct||0)+1}
  // 大わざの じどう：ちょうど いい 時に 出す
  autoG(dt){if((this.at0=(this.at0||0)-dt)>0)return;this.at0=.4;const n=this.live().length;for(const g of this.G){const c=this.can(g);if(c==='go'){if(n>3||this.t>9){this.fire(g);return}continue}if(c!=='ok'){g.aw=0;continue}g.aw=(g.aw||0)+.4;const k=g.kind,late=g.aw>9&&n>3;if(k==='gd'&&!(this.E.some(e=>e.chg>0)||n>=25||late))continue;if(k==='hl'&&this.H.filter(t=>t.hp<t.max*.6).length<5&&!late)continue;if(k==='rv'&&this.H.length>this.num()*.6&&!late)continue;if((k==='atk'||k==='one')&&n<12&&!late)continue;g.aw=0;this.fire(g);return}}
  nums(t){return{atk:this.stat(t),hp:this.mhp(t),df:this.dfs(t),hl:this.hls(t)}}
  mnum(m){return this.nums({k:m.k,def:formOf(m.k,m.rk),mem:m,mul:powOf(m)})}
  snap(k){const s=f=>this.K.reduce((a,u)=>a+u.v[f]*u.tot,0),u=k&&this.KM[k],m=this.team;return{atk:s('atk'),hp:s('hp'),df:this.K.reduce((a,u)=>a+u.v.df,0)/(this.K.length||1),hl:s('hl'),oa:u&&u.v.atk,oh:u&&u.v.hp,ol:u&&u.v.hl,on:u&&u.tot,tot:this.num(),bat:60*this.inc()/this.need,bk:this.sInt,la:m.reduce((a,q)=>a+this.mnum(q).atk,0),lh:m.reduce((a,q)=>a+this.mnum(q).hp,0)}}
  // 1つの えらび方：中身と、今 → 後の 数
  opt(id,k,to){const O=PICK[id],B0=Object.assign({},this.B),u=k&&this.KM[k],u0=u&&[u.ba,u.bh,u.tot],w0=u&&u.mem,L0=this.team.map(m=>[m.ba,m.bh]),a=this.snap(k),H=this.H;this.H=[];if(id==='evo')this.wear(u,u.load.find(q=>q&&q.k===to));else O.f(this,u);const ic=u&&u.k;this.calc();const b=this.snap(k);this.B=B0;if(u){[u.ba,u.bh,u.tot]=u0;this.wear(u,w0)}this.team.forEach((m,i)=>[m.ba,m.bh]=L0[i]);this.calc();this.H=H;return{id,k,to,ic:id==='evo'?to:ic,fr:u&&u.k,a,b,rows:O.rows(this,u).map(([n,f,w])=>[n,a[f],b[f],w||''])}}
  // どれくらい ピンチか（0〜1）：たおれて いる 兵隊の わりあい、おもちゃばこの HP、いちばん 前から おしもどされた 分
  pinch(){const n=this.num()||1,d=this.K.reduce((a,u)=>a+u.q.length,0)/n,b=1-this.life/this.maxLife,r=((this.fs||FL)-(this.bs===undefined?FL:this.bs)-2.5)/8,c=v=>Math.max(0,Math.min(1,v));return c(Math.max(c((d-.42)/.33),c(b*1.6),c(r)))}
  // いま かわれる 進化先：1段目 → 2段目の じゅん。当てた ばかりの レアは さいしょの 3択で、まだ 1回も 出て いない 2段目は 戦いの 後半で、1段目を とばして 出る
  evos(){const o=[],late=this.ph||this.pn>=3;for(const u of this.K){const[a,b]=u.load;if(u.sg===0&&a)o.push({u,k:a.k});if(b&&u.sg===1)o.push({u,k:b.k});if(b&&u.sg===0&&(!this.pn&&this.fresh.includes(b.k)||late&&!this.shown[b.k]&&(!a||this.shown[a.k])))o.push({u,k:b.k,jp:1})}return o}
  mkOffer(){const P=this.pp=this.pinch(),R=[],E=this.evos(),new1=e=>!this.shown[e.k],F=E.filter(e=>!this.pn&&this.fresh.includes(e.k)).slice(0,3);
    // 1まいは かならず 進化。まだ 出て いない 進化先が ある 間は 2まい
    const left=this.K.reduce((a,u)=>a+u.load.filter(q=>q&&!this.shown[q.k]&&!(u.sg===2)).length,0),N=Math.max(F.length,Math.min(E.length,left>0&&!(P>.55&&left<3)?2:1));
    const pickE=()=>{let L=E.filter(e=>!R.some(q=>q.to===e.k||q.k===e.u.ty));if(L.some(new1))L=L.filter(new1);if(!L.length)return null;const w=e=>e.jp?.6:e.u.sg?1.2:1;let x=this.r()*L.reduce((a,e)=>a+w(e),0),j=0;while(j<L.length-1&&(x-=w(L[j]))>0)j++;return L[j]};
    for(const e of F)R.push(Object.assign(this.opt('evo',e.u.ty,e.k),{jp:e.jp,nw:1}));while(R.length<N){const e=pickE();if(!e)break;R.push(Object.assign(this.opt('evo',e.u.ty,e.k),{jp:e.jp}))}
    // のこりは 強化の 札。ピンチの 時は 守りや なおすが 出やすい
    const L=Object.keys(PICK).filter(i=>PICK[i].w&&(!PICK[i].ok||PICK[i].ok(this))),w=i=>PICK[i].w*(PICK[i].sos?1+2.4*P:1),o=[];
    while(R.length+o.length<3&&L.length){let x=this.r()*L.reduce((a,i)=>a+w(i),0),j=0;while(j<L.length-1&&(x-=w(L[j]))>0)j++;o.push(L.splice(j,1)[0])}
    if(P>.55&&o.length&&!o.some(i=>PICK[i].sos)){const M=L.filter(i=>PICK[i].sos);if(M.length)o[0]=M[this.r()*M.length|0]}
    const A=this.K.filter(u=>u.up<3),M=A.length?A:this.K,pk=L=>L[this.r()*L.length|0].ty;for(const i of o)R.push(this.opt(i,i==='one'?pk(M):i==='add'?pk(this.K):null));
    // 金の カード：さいしょの 1回には 出ない。進化の 札とは 入れかわらない
    const Z=this.K.filter(u=>!u.g),j=R.findIndex(q=>q.id!=='evo');if(this.pn>0&&j>=0&&Z.length&&(this.got.gold||0)<GMAX&&this.r()<this.gp)R[j]=this.opt('gold',pk(Z));
    if(P>.3)for(const q of R)if(PICK[q.id].sos)q.sos=1;for(const q of R)if(q.to)this.shown[q.to]=1;for(let i=2;i>0;i--){const j=this.r()*(i+1)|0;if(R[i]&&R[j])[R[i],R[j]]=[R[j],R[i]]}return R}
  choose(i){const q=this.offer&&this.offer[i];if(!q)return false;this.offer=null;this.pn++;this.got[q.id]=(this.got[q.id]||0)+1;const u=q.k&&this.KM[q.k],n0=u&&u.tot;if(q.id==='evo')this.evolve(u,q.to);else PICK[q.id].f(this,u);if(q.id==='one')u.up++;if(q.id==='gold')u.g=1;this.calc();if(q.id==='add')for(let j=n0;j<u.tot;j++)u.q.push({t:.1+(j-n0)*.15,x:slotX(j,u.tot,j)});
    for(const t of this.T){const h=this.mhp(t),up=h-t.max;t.max=h;t.hp=Math.min(h,t.hp+Math.max(0,up));t.up=t.mem.bn}this.em('picked',{q});return true}
  // 大チャンス：3まいとも もらえる。同じ 兵隊の 進化が 2まい ある 時は、先の すがただけに して、もう 1まいを べつの 強化に かえる（3つとも きく ように）
  bigUp(){const R=this.offer;this.bigN=(this.bigN||0)+1;R.big=1;for(let i=0;i<R.length;i++)if(R[i].id==='evo'&&R.some((q,j)=>j!==i&&q.id==='evo'&&q.k===R[i].k&&TOY[q.to].sg>TOY[R[i].to].sg))R[i]=this.opt(R.some(q=>q.id==='one')?'all':'one',R[i].k)}
  // 3つとも：進化を 先に、つぎに 強化。えらんだ 回数は 1回と 数える
  takeAll(){const R=this.offer;if(!R||!R.big)return false;const L=[...R].sort((a,b)=>(b.id==='evo')-(a.id==='evo')),n=this.pn;for(const q of L){q.all=1;if(q.id!=='evo'&&q.k)q.ic=this.KM[q.k].k;this.offer=[q];this.choose(0)}this.pn=n+1;this.em('picked3',{L});return true}
  wake(t){if(t.sleep>0){t.sleep=0;this.em('wake',{t});return true}return false}
  // 今 だれと 戦って いるか：門・お城・大しょう、または てきの 兵隊
  foe1(){if(this.mv>0)return null;const b=this.E.find(e=>e.f.boss&&!e.dead);if(b)return{k:b.k,u:b.hp/b.max};let f=0,n=0;const C={};for(const h of this.H){const e=h.tg;if(!e||e.dead)continue;if(e.fix)f++;else{n++;C[e.k]=(C[e.k]||0)+(e.f.big?3:1)}}if(!f&&!n)return null;const F=this.fort;if(f>=n*.8&&F&&!F.dead)return{k:F.k,fix:1,u:Math.max(0,F.hp)/F.max};const k=Object.keys(C).sort((a,b)=>C[b]-C[a])[0];return{k,n:this.E.reduce((a,e)=>a+(e.dead?0:1),0)}}
  // ---- なかまの HP
  wound(t,v,ty,o={},e){if(t.hp<=0||t.out)return;if(t.h)return this.hitSol(t,v*this.st.a*(e?e.am*(e.zk?this.st.z.a:1):1),e);v*=this.st.a*(e?e.am*(e.zk?this.st.z.a:1):1);t.bk++;this.bc[t.k]=(this.bc[t.k]||0)+1;if(this.ty&&ty!==undefined)v*=beats(t.def.ty,ty)?TGUARD:beats(ty,t.def.ty)?TWEAK:1;v=Math.max(v*.25,v-this.dfs(t));if(this.gd>0)v*=GDM;v=Math.max(1,v);t.hp-=v;t.hit=.18;t.dn+=v;this.taken[t.k]=(this.taken[t.k]||0)+v;this.em('ouch',{t,big:o.big});
    if(e&&!e.dead){if(t.k==='koma'){this.dmg(e,this.stat(t)*.7,t);this.em('spark',{x:e.x,y:e.y})}if(this.gd>0&&this.gk)this.push(e,.7,t)}if(t.hp<=0)this.fall(t)}
  fall(t){t.hp=0;t.out=1;this.falls++;const g=this.G[t.s];g.on=0;g.dep=0;g.rt=0;g.dt=BACK(t.mem.fn++);this.F.push({k:t.k,s:t.s,x:t.x,y:t.y,t:0});this.calc();this.em('fall',{t,back:g.dt})}
  heal(t,v,by){const h=Math.min(v,t.max-t.hp);if(h<=0)return 0;t.hp+=h;t.hn+=h;if(by){this.heals[by.k]=(this.heals[by.k]||0)+h;this.hc[by.k]=(this.hc[by.k]||0)+1}return h}
  // 隊長の 出げき：てきの 集まって いる 所へ とびおりて、まわりを はじきとばす
  deploy(g){if(g.on||g.jp>0||g.dep<1||this.over)return false;const[x,y]=this.dpos();g.jp=JT;g.jx=Math.max(FX0+.8,Math.min(FX1-.8,x+(this.G.length>1?g.i?1:-1:0)));g.jy=y;this.em('jump',{g});return true}
  dpos(){const L=this.live().sort((a,b)=>b.y-a.y).slice(0,12),n=L.length;let x=3.5,y=(this.fy||22)+.4;if(n){x=L.reduce((a,e)=>a+e.x,0)/n;y=Math.max(this.adv('u'),Math.min(FL-2,L[0].y+.6))}return[Math.max(FX0+.8,Math.min(FX1-.8,x)),y]}
  landG(g){const x=g.jx,y=g.jy,t=this.put(g.mem,g.i,x,y);t.lp=1;g.jp=0;g.on=1;g.dep=0;for(const e of this.near(x,y,2.6)){this.dmg(e,this.stat(t)*3,t);this.push(e,1.7,t);this.stunIt(e,.8)}this.calc();for(const h of this.H)if(!h.out)h.hp=Math.min(h.max,h.hp+h.max*.25);this.em('land',{t})}
  // ---- てき
  spawn(k,x,o={}){const f=FOES[k],Z=this.st.z,zk=Z&&ZAKO[k]?1:0,hp=f.hp*this.st.h*(zk?Z.h:1)*(f.boss?this.st.bh||1:this.st.G?Math.pow(this.st.G,Math.max(0,this.wave-1)):1+(this.st.g||.06)*this.wave)*(o.m||1);const e={id:this.id++,k,f,zk,d:0,hp,max:hp,sp:f.sp*2.05*(.94+this.r()*.12),slow:0,slowT:0,stun:0,burn:0,burnT:0,kb:0,sh:f.sh||0,dg:this.r()*3,x:x===undefined?this.door():x,y:o.y===undefined?f.boss?this.fort.y+1.9:this.ph?CASTLE-.6+this.r()*1.6:GATE-1.1+this.r()*.5:o.y,dx:0,dy:1,age:this.r()*6,hit:0,r:f.r,ac:.5,hc:0,ct:0,sc:0,un:0,dead:false,tg:null,tt:0,am:this.st.G&&!f.boss?Math.pow(this.st.G,.6*Math.max(0,this.wave-1)):1};if(!f.boss)e.x+=(this.r()*2-1)*(zk?.9:.5);this.E.push(e);return e}
  // 左右 2つの 列で 出て くる（まん中の 門・お城を こうげきする 兵隊と かさならない ように）
  door(){const l=this.r()<.5?-1:1;return this.ph?3.5+l*(4.3+this.r()*1.4):3.5+l*(2.9+this.r()*2.7)}
  // 門が ある 間、かべの むこうに いる てき（へいを とびこえて くる）
  behind(e){return!this.ph&&!e.fix&&e.y<GATE+.9}
  near(x,y,r){const o=[],B=this.fort;if(B&&!B.dead&&y-B.y<r+B.r&&Math.abs(x-B.x)<r+B.f.wd)o.push(B);for(const e of this.E){if(e.dead||e.hid)continue;const dx=e.x-x,dy=e.y-y,q=r+e.r*.6;if(dx*dx+dy*dy<=q*q)o.push(e)}return o}
  pal(x,y,r){return[...this.T,...this.H].filter(t=>!t.out&&(t.x-x)**2+(t.y-y)**2<=r*r)}
  // t の 手が とどく てき
  reach(t,m=1){return this.near(t.x,t.y,this.rng(t)*m)}
  // こうげきする 相手：歩いて いく 先に きめた 子（t.tg）が とどく 所に いれば その子、いなければ いちばん 近い 子
  aimAt(t){const L=this.reach(t);if(!L.length)return null;if(t.tg&&L.includes(t.tg))return t.tg;let b=null,bd=1e9;for(const e of L){const d=(e.fix?0:(e.x-t.x)**2)+(e.y-t.y)**2-(this.ty&&beats(t.def.ty,e.f.ty)?1.5:0);if(d<bd){bd=d;b=e}}return b}
  hurt(e,v,t,m){if(e.zk)return;const k=this.hs?2:m>1?1:m<1||!t?3:0;if(!e.dn)e.dn=[0,0,0,0];e.dn[k]+=v;if(!e.dq){e.dq=1;this.hl.push(e)}}
  dmg(e,v,t,o={}){if(e.ref)e=e.ref;if(e.dead||e.hid&&t)return;
    if(e.sh>0&&t&&!o.pierce){if(this.t-(e.shT||-1)<.05)return;e.shT=this.t;if(--e.sh<=0)this.em('pop',{x:e.x,y:e.y,r:.6});else this.em('spark',{x:e.x,y:e.y});return}
    const m=t&&t.h&&t.d.gd&&t.d.gs.has(e.k)?GOODX:1;v*=m;if(t&&t.k==='kaiju'&&t.rk>2){o={pierce:1};if(e.f.boss)v*=1.4}const ar=(e.f.ar||0)*this.st.a*.5*(t&&t.k==='kishi'&&t.u.tq?0:1);if(ar&&!o.pierce)v=Math.max(v*.35,v-ar);if(this.stopT>0)v*=1.2;if(e.fix){e.lh=this.t;if(this.tn>0){v*=TOUG;if(this.t-(this.tgT||0)>.5){this.tgT=this.t;this.em('katai',{x:e.x,y:e.y})}}}
    this.hurt(e,v,t,m);v=Math.min(v,e.hp+.01);if(e.k==='shiro'&&!e.bo&&e.hp-v<e.max*.55){e.bo=1;this.wave++;if(!this.st.nushi){this.spawn(this.st.boss,3.5);this.em('wave',{n:this.wave,boss:{k:this.st.boss}})}}e.hp-=v;e.hit=.12;if(t)this.log[t.k]=(this.log[t.k]||0)+v;if(t)e.lt=t;if(e.hp<=0)this.kill(e,t||e.lt)}
  // 箱を はこぶ：時計も でんちも ひっさつも とまる。兵隊は 次の 場所まで 走る
  march(dt){const u0=1-this.mv/MT;if(!this.cl){this.cl=1;for(const g of this.G)g.jp=0;this.Z.length=0;this.Zn=null;this.tn=0;this.E.length=0;this.P.length=0;this.F.length=0;this.q.length=0;this.offer=null}this.t+=dt;this.mv=Math.max(0,this.mv-dt);const left=Math.max(.12,this.mv-.25);
    const go=(q,gy,gx)=>{q.a+=dt;if(q.hit>0)q.hit-=dt;q.tg=null;const dy=gy-q.y,dx=gx-q.x;q.wk=0;if(u0<.14)return;const l=Math.hypot(dx,dy);if(l<.12)return;const v=Math.max(1.5,l/left),k=Math.min(1,v*dt/l);q.x+=dx*k;q.y+=dy*k;q.wk=1;q.wn+=dt*(q.h?13:9)*Math.min(2.2,v/2.6);q.ang=q.fa=Math.atan2(dy,dx)};
    for(const h of this.H)if(!h.out){h.hp=Math.min(h.max,h.hp+h.max*.5*dt/MT);go(h,FL-DY-(h.ro==='c'?3:h.ro==='h'?4.2:h.row?5.8:9.4)-((h.id*7)%10)*.13,h.x0)}for(const t of this.T)if(!t.out){t.sleep=0;t.hp=Math.min(t.max,t.hp+t.max*.4*dt/MT);go(t,FL-DY-8,t.x0*.6+1.4)}
    if(this.mv<=0)this.arrive()}
  // ついた：場所を ひとつ 先へ ずらして、お城の 前から はじめる
  arrive(){for(const q of[...this.H,...this.T])q.y+=DY;this.H=this.H.filter(h=>!h.out);this.T=this.T.filter(t=>!t.out);this.em('arrive',{});this.ph=1;this.cl=0;this.fort=this.mkFort('shiro',CASTLE,this.st.shiro);this.left+=TBON;this.fy=this.fl=26;this.by=FL;this.fs=this.bs=undefined;this.next=1.4;
    for(const s of this.st.guard)for(let i=0;i<s.n;i++)this.q.push({t:this.t+.4+s.del+i*s.iv,sp:1,f:()=>this.spawn(s.k)});let n=0;for(const u of this.K){let j=0;for(const q of u.q)if(q.t>1e6||q.t<.5){q.t=.15+u.row*.45+(j++)*.045;n++}}this.sT=this.sI=this.sInt;this.em('sortie',{n})}
  // 門が こわれた → お城が 落ちた → 勝ち
  breakFort(e,t){e.dead=true;this.em('fort',{e});if(t)this.kc[t.k]=(this.kc[t.k]||0)+1;
    // 門を やぶった：てきは にげる。みんなで 箱を はこぶ（march）
    if(e.k==='mon'){this.coins+=60;this.mv=MT;this.gd=0;for(const q of this.E)if(!q.dead){q.dead=true;this.em('die',{e:q,c:0,x:q.x,y:q.y,run:1})}this.em('march',{})}
    else{if(this.st.nushi)return this.nushiIn();for(const q of this.E)if(!q.dead)this.kill(q,t);this.over='win';this.em('over',{win:true})}}
  // お城が くずれた 後：国の 王さまが 出て くる。たおせば 勝ち
  nushiIn(){this.ph=2;this.left+=NBON;this.tn=0;for(const q of this.E)if(!q.dead){q.dead=true;this.em('die',{e:q,c:0,x:q.x,y:q.y,run:1})}this.q.length=0;this.Z.length=0;this.em('nushi0',{k:this.st.nushi});this.later(2.2,S=>{S.wave++;const e=S.nu=S.spawn(S.st.nushi,3.5);e.sc=2;S.em('wave',{n:S.wave,boss:{k:e.k},nu:1})})}
  // ---- しかけ
  mkTou(){this.tn=2;for(const s of[-1,1]){const e=this.spawn('tou',3.5+s*3.5,{y:this.fort.y+(this.ph?4.2:3)});e.x=3.5+s*3.5;e.am=1;e.hp=e.max=e.f.hp*this.st.h*(this.ph?1.5:1)}}
  gims(dt){const L=this.st.gm&&this.st.gm[this.ph];if(this.ph<2&&L){if(L.includes('tou')&&this.tp!==this.ph){this.tp=this.ph;this.mkTou()}
      for(const g of L){if(!GI[g])continue;const k=g+this.ph;if(this.gt[k]===undefined)this.gt[k]=GI[g][0];if((this.gt[k]-=dt)<=0){this.gt[k]+=GI[g][1];this.gim(g,1)}}
      if(L.includes('naosu')&&!this.fort.dead&&this.fort.hp<this.fort.max){const f=this.fort,q=this.t-(f.lh===undefined?-9:f.lh)>2.5;f.hp=Math.min(f.max,f.hp+f.max*(q?.008:.0006)*dt);if((this.nt=(this.nt||0)+dt)>(q?.5:1.6)){this.nt=0;this.em('naosu',{q})}}}
    let w=0;for(const z of this.Z){z.t-=dt;if(z.wv){z.y+=z.v*dt;this.namiHit(z);if(z.y>FL-1)continue}else if(z.w>0){if((z.w-=dt)<=0&&this.gimGo(z)===false)continue}else if(z.t<=0)continue;else if(z.k==='beta')for(const h of this.H)if(!h.out&&Math.hypot(h.x-z.x,h.y-z.y)<z.r)h.stk=.2;this.Z[w++]=z}this.Z.length=w;for(const z of this.Zn||[])this.Z.push(z);this.Zn=null}
  // はじまり：光って 知らせる（w びょう あとに 本当に 来る）。n 2＝王さまの 大わざ
  gim(g,n){const H=this.H.filter(h=>!h.out),r=()=>this.r(),any=()=>H.length?H[r()*H.length|0]:{x:3.5,y:FL-8},Z=(this.Zn=this.Zn||[]),o=[];
    if(g==='nami'){const L=[.1,3.5,6.9].sort(()=>r()-.5);for(let i=0;i<n;i++)o.push({k:g,x:L[i],r:1.8,w:2.2,t:9})}
    else if(g==='hou')for(let i=0;i<2+n*2;i++){const h=any();o.push({k:g,x:h.x+(r()-.5)*1.6,y:Math.max(this.fort.y+3,h.y+(r()-.5)*1.6),r:1.55,w:1.8+i*.16,t:9})}
    else if(g==='beta')for(let i=0;i<1+n;i++){const h=any();o.push({k:g,x:h.x+(r()-.5),y:Math.max(this.fort.y+3.4,h.y+(r()-.5)*2),r:1.9,w:1.1,t:10.5})}
    else if(g==='warp')for(let i=0;i<2;i++)o.push({k:g,x:i?6.9-r()*1.6:.1+r()*1.6,y:Math.min(FL-9,(this.fy||20)+2.5+r()*3.5),r:1.2,w:2.3,t:3.2});
    Z.push(...o);this.em('gim',{g,o})}
  gimGo(z){if(z.k==='nami'){z.wv=1;z.y=this.fort.y+1.5;z.v=17;z.seen=new Set();this.em('nami',{z});return}
    if(z.k==='hou'){for(const q of this.pal(z.x,z.y,z.r))this.wound(q,34,0,{big:1});this.em('gdon',{x:z.x,y:z.y,r:z.r});return false}
    if(z.k==='beta'){this.em('beta',{z});return}
    if(z.k==='warp'){const n=6+Math.min(6,this.wave);for(let i=0;i<n;i++)this.later(i*.07,S=>{if(S.mv>0||S.over)return;S.spawn(S.st.zk,z.x+(S.r()-.5)*1.4,{y:z.y+(S.r()-.5)})});this.em('ana',{z})}}
  namiHit(z){for(const h of[...this.H,...this.T]){if(h.out||Math.abs(h.x-z.x)>z.r||h.y<z.y-1.6||h.y>z.y+.6||z.seen.has(h.id))continue;z.seen.add(h.id);if(this.gd>0)continue;const m=h.h?h.ro==='u'?.5:1:.4;h.wy=Math.max(h.wy||0,5.2*m);if(h.h)this.hitSol(h,h.max*.1+h.u.v.df,null);else{h.hp=Math.max(1,h.hp-h.max*.06);h.hit=.15}}}
  kill(e,t){if(e.fix)return this.breakFort(e,t);if(e.k==='tou'){this.tn--;this.em('touko',{x:e.x,y:e.y,n:this.tn})}if(e===this.nu){e.dead=true;this.kills++;this.em('die',{e,c:0,x:e.x,y:e.y});this.nu=null;for(const q of this.E)if(!q.dead)this.kill(q,t);this.over='win';this.em('over',{win:true});return}if(e.f.revive&&!e.rv){e.rv=1;e.hp=e.max*(e.f.boss?.4:.5);e.stun=Math.max(e.stun,e.f.boss?1.6:.9);this.em('revive',{x:e.x,y:e.y,e});return}
    e.dead=true;this.kills++;if(!e.sm)this.kw+=e.f.boss?160:e.f.w;this.combo++;this.comboT=1.1;if(this.combo>this.best)this.best=this.combo;{const v=e.f.b*(e.zk?this.st.z.b:1)*this.B.bat*.55;this.bat+=v;this.bkc+=v}if(t){this.kc[t.k]=(this.kc[t.k]||0)+1;if(!t.h&&(++t.kl===25||t.kl%50===0))this.em('mil',{t,n:t.kl})}const c=e.f.coin||(e.f.boss?60:this.r()<(e.zk?.03:.1)?1+(this.r()*3|0):0);this.coins+=c;this.em('die',{e,c,x:e.x,y:e.y});if(e.f.split)for(let i=0;i<e.f.split;i++)this.spawn(e.f.spl||'nezu',e.x+(i-1.5)*.25,{y:e.y}).sm=1}
  // おしもどす：なかまから はなれる 向きへ（by が ない 時は 奥へ）
  push(e,v,by){if(e.fix||e.f.firm||e.hid)return;if(e.f.boss)v*=.08;else if(e.f.big)v*=.3;let dx=0,dy=-1;if(by){dx=e.x-by.x;dy=Math.min(-.2,e.y-by.y);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l}if(v>e.kb){e.kx=dx;e.ky=dy}e.kb=Math.min(3.4,Math.max(e.kb,v))}
  slowIt(e,v,T){if(e.fix||e.f.firm||e.hid)return;if(e.f.boss)v*=.5;if(v>=e.slow||e.slowT<=0){e.slow=v;e.slowT=T}else if(v>e.slow-.05)e.slowT=Math.max(e.slowT,T)}
  stunIt(e,T){if(e.fix||e.f.firm||e.hid)return;if(e.f.boss)T*=.25;e.stun=Math.max(e.stun,T)}
  burnIt(e,v,T=2.2){if(e.fix)return;e.burn=e.burnT>0?Math.max(e.burn,v):v;e.burnT=T}
  boom(x,y,r,d,t,o={}){const L=this.near(x,y,r);for(const e of L){this.dmg(e,d,t,o);if(o.push)this.push(e,o.push);if(o.stun)this.stunIt(e,o.stun);if(o.burn)this.burnIt(e,o.burn)}this.em('boom',{x,y,r,c:o.c||'puff',n:L.length});return L.length}
  proj(o){o.t=0;o.hs=this.hs;o.z=o.z===undefined?.6:o.z;this.P.push(o);return o}
  static home(S,p,dt){let e=p.tg;if(e&&(e.dead||e.gone)){let n=null,nd=1e9;for(const q of S.near(p.x,p.y,p.re||0)){const d=(q.x-p.x)**2+(q.y-p.y)**2;if(d<nd){nd=d;n=q}}p.tg=e=n}if(e){p.tx=e.x;p.ty=e.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),v=p.sp*dt;
    if(p.turn&&p.t<1.6){const w=Math.atan2(dy,dx);let da=w-p.ang;da=Math.atan2(Math.sin(da),Math.cos(da));p.ang+=Math.max(-p.turn*dt,Math.min(p.turn*dt,da));if(l>v+.15){p.x+=Math.cos(p.ang)*v;p.y+=Math.sin(p.ang)*v;p.turn+=dt*9;return true}}else p.ang=Math.atan2(dy,dx);
    if(l<=v+.12){p.x=p.tx;p.y=p.ty;p.land(S,p,e);return false}p.x+=dx/l*v;p.y+=dy/l*v;const T0=p.l0||(p.l0=l||1);if(p.arc)p.z=.5+Math.sin(Math.PI*Math.min(1,1-l/T0))*p.arc;return p.t<5}
  shot(k,t,e,o){return this.proj({k,own:t,x:t.x,y:t.y,tg:e,tx:e.x,ty:e.y,sp:o.sp||9,ang:o.ang===undefined?Math.atan2(e.y-t.y,e.x-t.x):o.ang,turn:o.turn||0,arc:o.arc||0,re:o.re||0,z:o.z,land:o.land,upd:Sim.home})}
  static drop(S,p,dt){p.z-=p.vz*dt;if(p.z<=0){p.z=0;p.land(S,p);return false}return true}
  rain(k,x,y,t,land,o={}){return this.proj({k,own:t,x,y,z:o.z||6,vz:o.vz||11,ang:this.r()*6,land,upd:Sim.drop})}
  static line(S,p,dt){const v=p.sp*dt;p.x+=Math.cos(p.ang)*v;p.y+=Math.sin(p.ang)*v;p.go+=v;for(const e of S.near(p.x,p.y,p.wid)){if(p.seen.has(e.id))continue;p.seen.add(e.id);S.dmg(e,p.dmg,p.own,{pierce:p.prc});if(p.push)S.push(e,p.push);S.em('spark',{x:e.x,y:e.y})}if(p.back&&p.go>=p.len){p.back=false;p.ang+=Math.PI;p.go=0;p.seen.clear()}return p.go<p.len&&p.y>-1.5&&p.y<FL+1&&p.x>FX0-1&&p.x<FX1+1}
  // まっすぐ 進む もの（へいたい・きかんしゃ・パンチ）：x,y から ang の 向きへ
  run(k,t,x,y,d,o={}){return this.proj({k,own:t,x,y,z:o.z||.3,ang:o.ang===undefined?-Math.PI/2:o.ang,sp:o.sp||7,len:o.len||12,go:0,wid:o.wid||.45,dmg:d,push:o.push||0,prc:o.prc,big:o.big,n:o.n||0,back:o.back,seen:new Set(),upd:Sim.line})}
  later(d,f){this.q.push({t:this.t+d,f,hs:this.hs})}
  live(){return this.E.filter(e=>!e.dead&&!e.hid)}
  each(n,gap,f){for(let i=0;i<n;i++)this.later(gap*i,S=>{const L=S.live(),B=S.fort;if(L.length&&!(B&&!B.dead&&i%5===4))f(S,L[i%L.length],i);else if(B&&!B.dead)f(S,Object.assign({},{x:B.x+(S.r()-.5)*B.f.wd*1.6,y:B.y+B.r*.6,dx:0,dy:0,f:B.f,fix:1,ref:B}),i)})}
  // ---- ひっさつ：種類ごとに 1本の ゲージ
  can(g){if(this.mv>0)return'mv';if(!g.on)return g.dep>=1&&!(g.jp>0)?'go':'wait';if(g.v<1)return'';const L=this.T.filter(t=>t.k===g.k&&!t.out);if(!L.length)return'gone';if(L.every(t=>t.sleep>0))return'sleep';if(g.kind==='rv'&&!this.K.some(u=>u.q.length))return'none';if(g.kind==='hl'&&![...this.T,...this.H].some(t=>t.hp<t.max*.95))return'full';if((g.kind==='atk'||g.kind==='one')&&!this.live().length&&this.dead2)return'foe';if(g.kind==='gd'&&this.gd>1)return'on';return'ok'}
  fire(g){const c=this.can(g);if(c==='go')return this.deploy(g);if(c!=='ok')return false;const t=this.T.filter(q=>q.k===g.k&&!q.out&&!(q.sleep>0)).sort((a,b)=>a.y-b.y)[0];g.v=0;t.sa=1.2;t.a=0;g.used=(g.used||0)+1;this.em('super',{t,g});this.hs=1;SUP[t.k](this,t,this.stat(t));this.hs=0;return true}
  step(dt){
    if(this.over||this.offer)return;if(this.mv>0)return this.march(dt);this.t+=dt;if(this.st.gm)this.gims(dt);
    if((this.left-=dt)<=0){this.left=0;this.over='lose';this.why='asa';this.em('over',{win:false});return}
    this.next-=dt;if(this.next<=0&&!this.dead2){const g=this.waves[Math.min(this.wave,this.waves.length-1)];this.wave++;this.next=this.st.gap;
      g.forEach(s=>{for(let i=0;i<s.n;i++)this.q.push({t:this.t+s.del+i*s.iv,sp:1,f:()=>this.spawn(s.k)})});this.em('wave',{n:this.wave})}
    {const y=this.fy||FL;if(y<this.by)this.by=y;this.fs=this.fs===undefined?y:this.fs+(y-this.fs)*Math.min(1,dt/3);if(!(this.bs<this.fs))this.bs=this.fs}
    if(this.q.length){let w=0;const Q=this.q,due=[];let room=120-this.E.length;for(const a of Q){if(a.t<=this.t&&(!a.sp||room-->0))due.push(a);else Q[w++]=a}Q.length=w;for(const a of due){this.hs=a.hs||0;a.f(this)}this.hs=0}
    if(this.pw>0)this.pw=Math.max(0,this.pw-dt/(this.spd||1)*.55);if(this.auto)this.autoG(dt);this.bat+=dt*this.inc()*(this.E.length?1:.3);if(this.bat>=this.need&&this.wave>0&&this.K.length){this.bat-=this.need;this.need*=PKC[1];this.offer=this.mkOffer();if(this.pn>0&&(this.bigN||0)<BIGM&&this.r()<BIGC(this.pp)*this.bgx)this.bigUp();this.em('offer',{});return}if(this.comboT>0&&(this.comboT-=dt)<=0)this.combo=0;if(this.gd>0&&(this.gd-=dt)<=0)this.gk=0;if(this.stopT>0)this.stopT-=dt;
    for(const f of this.F)f.t+=dt;while(this.F.length>4)this.F.shift();
    for(const g of this.G)if(!g.on){if(g.jp>0){if((g.jp-=dt)<=0)this.landG(g)}else if(g.dep<1){if(this.wave>0||this.t>2)g.dep=Math.min(1,g.dep+dt/g.dt)}else if((g.rt+=dt)>AUTO&&this.E.length)this.deploy(g)}
    for(const g of this.G)if(g.on)g.v=Math.min(1,g.v+dt/g.sup*(this.E.length?1:.25)*this.B.sup)
    this.foes(dt);if(this.over)return;this.toys(dt);this.sols(dt);if(this.mv>0)return;this.spread(dt);
    {let w=0;const P=this.P,n=P.length;for(let i=0;i<n;i++){const p=P[i];p.t+=dt;this.hs=p.hs;if(p.upd(this,p,dt))P[w++]=p}this.hs=0;for(let i=n;i<P.length;i++)P[w++]=P[i];P.length=w}
    {let w=0;const E=this.E;for(const e of E)if(!e.dead)E[w++]=e;E.length=w}{let w=0;const T=this.T;for(const t of T)if(!t.out)T[w++]=t;T.length=w}{let w=0;const T=this.H;for(const t of T)if(!t.out)T[w++]=t;T.length=w}
    if(this.fort.hit>0)this.fort.hit-=dt}
  // ---- 味方：いちばん 近い 敵へ 歩いて いって 戦う
  toys(dt){const mk=this.T.filter(t=>t.k==='taiko'&&t.rk>2&&!t.out&&!(t.sleep>0)),L=this.live();let fy=99;for(const t of this.T)if(!t.out&&t.def.ro==='u')fy=Math.min(fy,t.y);if(fy>90)for(const t of this.T)if(!t.out&&t.def.ro==='b')fy=Math.min(fy,t.y);
    const Z=this.E.filter(e=>e.chg>0&&!e.dead);
    for(const t of this.T){if(t.out)continue;t.a+=dt;if(t.sa>0)t.sa-=dt;if(t.hit>0)t.hit-=dt;if(t.hf>0)t.hf=Math.max(0,t.hf-dt*.6);t.wk=0;if(t.sleep>0){t.sleep-=dt;continue}
      const ro=t.def.ro;t.pr=this.pairOn&&this.T.length>1?1:0;t.bf=mk.some(m=>m!==t&&Math.hypot(m.x-t.x,m.y-t.y)<2.6)?1:0;
      if((t.tt=(t.tt||0)-dt)<=0||t.tg&&(t.tg.dead||t.tg.gone)){t.tt=.25;let b=null,bv=1e9;for(const e of L){const bh=this.behind(e);if(bh&&(ro==='u'||ro==='b'))continue;let v=(bh?6:0)+Math.hypot(e.x-t.x,e.y-t.y)+Math.abs(e.x-t.x0)*(ro==='u'||ro==='b'?1.1:.9)-Math.max(0,e.y-(FL-6))*.6;if(ro==='c'&&(e.f.boss||e.f.big))v-=5;if(e===t.tg)v-=.5;if(v<bv){bv=v;b=e}}const B=this.fort;if(B&&!B.dead&&ro!=='h'&&Math.abs(t.y-B.y)+3<bv)b=B;t.tg=b}
      const q=dt*(t.bf?1.3:1);t.cd-=q;const e=t.tg,far=e?e.fix?t.y-e.y-e.r:Math.hypot(e.x-t.x,e.y-t.y)-e.r*.5:99;
      let gx=t.x,gy=t.y,v=t.sp,mv=false;const z=ro!=='u'&&Z.find(e=>e.chg<2.3&&this.inUlt(e,t,.5));
      if(z){const a=z.uk==='fire'?[t.x>=z.x?1:-1,0]:z.uk==='back'?[t.x>3.5?-1:1,.4]:[t.x-z.x||.3,t.y-z.y],l=Math.hypot(a[0],a[1])||1;gx=t.x+a[0]/l*3;gy=t.y+a[1]/l*3;v*=1.5;mv=true}
      else if(ro==='h'){const F=this.T.filter(q=>q!==t&&!q.out&&(q.def.ro==='u'||q.def.ro==='b'));let g=null,gs=1e9;for(const q of F){const s=Math.min(1,q.hp/q.max+.15)*9+Math.hypot(q.x-t.x,q.y-t.y)*.35+q.y*.12;if(s<gs){gs=s;g=q}}if(g&&(e||g.y<(this.fy||24)+2-1)){gx=g.x*.5+t.x0*.5;gy=Math.max(g.y+1.7,this.fl+GAPB.h);if(Math.hypot(gx-t.x,gy-t.y)>.7)mv=true}else{gx=t.x0;gy=this.fl+GAPB.h;mv=Math.abs(gy-t.y)>.3||Math.abs(gx-t.x)>.5}}
      else if(ro==='s'||ro==='c'){const lim=Math.min(FL-1.6,Math.max(this.adv(ro),this.fl+Math.min(GAPB[ro],this.rng(t)*.68)));if(t.y<lim-.4){gx=t.x0;gy=lim;mv=true}else if(e){if(far>this.rng(t)*.92&&t.y>lim+.3){gx=e.x*.4+t.x0*.6;gy=Math.max(lim,e.y);mv=true}}else{gx=t.x0;gy=(this.fy||24)+(ro==='u'?0:ro==='b'?.4:2.4);mv=Math.abs(gy-t.y)>.3||Math.abs(gx-t.x)>.6}}
      else if(e){if(far>this.rng(t)*.9){gx=e.fix?t.x:e.x;gy=e.y;mv=true}}
      else{gx=t.x0;gy=(this.fy||24)+(ro==='u'?0:ro==='b'?.4:2.4);mv=Math.abs(gy-t.y)>.3||Math.abs(gx-t.x)>.6}
      if(mv&&!(t.bm>0)&&(z||!(t.a<.22))){const dx=gx-t.x,dy=gy-t.y,l=Math.hypot(dx,dy)||1,s=Math.min(l,v*(t.bf?1.2:1)*dt);const ay=t.y;t.x+=dx/l*s;t.y+=dy/l*s;if(t.y<this.adv(ro))t.y=Math.min(ay,this.adv(ro));t.wk=1;t.wn+=dt*9*v/1.3;t.fa=Math.atan2(dy,dx)}
      ATK[t.k](this,t,q);
      if(t.def.hl&&(t.hc-=q)<=0)this.nurse(t)}}
  // おたがいに かさならない ように、少しずつ はなす。うける子は 敵を せきとめる
  spread(dt){const A=[];for(const t of this.T)if(!t.out)A.push(t);for(const t of this.H)if(!t.out)A.push(t);for(const e of this.E)if(!e.dead&&!e.ug)A.push(e);const k=Math.min(1,dt*9);
    A.sort((a,b)=>a.y-b.y);for(let i=0;i<A.length;i++){const a=A[i];for(let j=i+1;j<A.length;j++){const b=A[j],dy=b.y-a.y;if(dy>1.4)break;const ea=!!a.f,eb=!!b.f;if(ea!==eb&&((ea?a:b).f.fly||(ea?a:b).f.boss&&false))continue;const dx=b.x-a.x,R=(a.r+b.r)*(ea&&eb?.85:ea===eb?a.h&&b.h&&a.d.rg>2.3&&b.d.rg>2.3?1.45:1:.9),d2=dx*dx+dy*dy;if(d2>=R*R||Math.abs(dx)>R)continue;const d=Math.sqrt(d2)||.01,p=(R-d)*k*.5;let ux=dx/d,uy=dy/d;if(d<.05){ux=(a.id%2?1:-1);uy=.1}const wa=a.f?a.f.boss?.05:a.r>.44?.3:1:a.def.ro==='u'?.5:1,wb=b.f?b.f.boss?.05:b.r>.44?.3:1:b.def.ro==='u'?.5:1,s=2/(wa+wb);a.x-=ux*p*wa*s;a.y-=uy*p*wa*s;b.x+=ux*p*wb*s;b.y+=uy*p*wb*s}}
    for(const a of A){a.x=Math.max(FX0,Math.min(FX1,a.x));if(!a.f)a.y=Math.max(this.adv('u')-.7,Math.min(FL-.3,a.y))}}
  nurse(t){const all=t.k==='orugoru'||t.k==='hajime'||t.k==='planet',R=t.def.far?9:2.6,L=this.T.filter(q=>!q.out&&q.hp<q.max-.5&&Math.hypot(q.x-t.x,q.y-t.y)<R),HL=this.H.filter(q=>!q.out&&q.hp<q.max-.5&&Math.hypot(q.x-t.x,q.y-t.y)<R+.6);if(HL.length){const v=this.hls(t)*.45;for(const q of HL)q.hp=Math.min(q.max,q.hp+v);this.hc[t.k]=(this.hc[t.k]||0)+HL.length;if(!L.length){t.hc=t.def.hc;this.em('dance',{t})}}if(!L.length){if(!HL.length)t.hc=.25;return}t.hc=t.def.hc;const v=this.hls(t),go=(q,m=1)=>{this.heal(q,v*m/(1+.7*(q.hf||0)),t);q.hf=(q.hf||0)+(all?.6:1);this.em('cure',{t,to:q})};if(all)L.forEach(q=>go(q,t.k!=='planet'&&t.def.far&&Math.hypot(q.x-t.x,q.y-t.y)>2.6?.5:1));else L.sort((a,b)=>a.hp/a.max-b.hp/b.max).slice(0,t.k==='shabon'&&t.tq?2:1).forEach(q=>go(q))}
  // ---- ぬしの 大わざ。赤く 光る 所に いる 子が 当たる（「もどれ」で にげられる）
  inUlt(e,t,m=0){const k=e.uk;return k==='fire'?Math.abs(t.x-e.x)<1.25+m&&t.y>e.y-.5:k==='back'?e.ul.some(q=>Math.hypot(q[0]-t.x,q[1]-t.y)<1.25+m):Math.hypot(t.x-e.x,t.y-e.y)<(k==='sleep'?4:3.5)+m}
  ult(e){this.em('slam',{e,u:e.uk});for(const t of[...this.T,...this.H].filter(t=>!t.out&&this.inUlt(e,t))){this.wound(t,e.f.slam*(e.uk==='sleep'?.45:e.uk==='all'?1.1:1.5),e.f.ty,{big:1});if(e.uk==='sleep'&&!t.h&&t.hp>0&&this.gd<=0){t.sleep=4.5;t.beam=null;t.bm=0;this.em('sleep',{t,x:e.x,y:e.y})}}}
  // ---- てき：味方が いる 間は いちばん 近い 味方を ねらう。だれも いなく なったら ベッドへ
  foes(dt){const T0=this.T.filter(t=>!t.out),T=T0.concat(this.H.filter(t=>!t.out)); if((this.tk=(this.tk||0)-dt)<=0){this.tk=.5;for(const t of T)t.tn=0;for(const e of this.E)if(e.tg&&!e.tg.out)e.tg.tn++}for(const e of this.E){if(e.dead)continue;e.age+=dt;e.d+=dt;if(e.hit>0)e.hit-=dt;e.bite=Math.max(0,(e.bite||0)-dt);if(e.burnT>0){e.burnT-=dt;this.dmg(e,e.burn*dt,null,{pierce:1});if(e.dead)continue}
      const f=e.f;let rag=1;if(f.rage&&e.hp<e.max*.55){rag=f.boss?1.25:1.6;if(!e.rg){e.rg=1;this.em('rage',{x:e.x,y:e.y,e})}}if(e.ch>0)e.ch-=dt;
      if(e.kb>0){const v=Math.min(e.kb,dt*7);e.kb-=v;e.x+=(e.kx||0)*v;e.y=Math.max(-.5,e.y+(e.ky||-1)*v)}else if(e.stun>0||this.stopT>0){if(e.stun>0)e.stun-=dt}else{
        const bh=this.behind(e);let s=e.sp*rag*(e.ch>0?1.35:1)*(bh?1.9:1);if(e.slowT>0){e.slowT-=dt;s*=1-e.slow;if(e.slowT<=0)e.slow=0}
        if((e.tt-=dt)<=0||e.tg&&e.tg.out){e.tt=.3;let b=null,bv=1e9;for(const t of T){const d=Math.hypot(t.x-e.x,t.y-e.y);if(d>AGG||t!==e.tg&&d>1.3&&(t.tn||0)>=CROWD[t.def.ro]*(t.h?1:1.4))continue;let v=d*(t.def.ro==='u'?t.h?.85:.62:1)+(t.tn||0)*(d<2?.12:.3)+(t.h?.3:0);if(f.fly||f.fast)v=d+(t.def.ro==='u'?2:0)+(t.h?1.5:0);if(f.far)v=d*.4+(t.def.ro==='u'?2:0)+(t.sleep>0?4:0);if(t===e.tg)v-=.8;if(v<bv){bv=v;b=t}}if(b!==e.tg){if(e.tg&&e.tg.tn)e.tg.tn--;if(b)b.tn=(b.tn||0)+1}e.tg=b}
        const t=e.tg&&!e.tg.out?e.tg:null;e.ac-=dt*rag*(e.ch>0?1.3:1);let gx=e.x+Math.sin(e.age*.9+e.id)*.4,gy=FL+1,stop=false,l=0;
        if(t){l=Math.hypot(t.x-e.x,t.y-e.y);gx=t.x;gy=t.y;const rr=f.far?f.far:e.r+t.r+.1;if(l<=rr&&!bh)stop=true;else if(bh){gx=e.x;gy=GATE+3}}
        if(f.slam){e.sc+=dt;if(e.sc>(e.un?11:6)&&!e.chg&&t&&(l<3.4||GI[f.ult[e.un%f.ult.length]])){e.uk=f.ult[e.un++%f.ult.length];if(GI[e.uk]){this.gim(e.uk,2);this.em('charge',{e,u:e.uk});e.sc=2;e.chg=0;e.ac=.6;continue}e.ul=[];if(e.uk==='back')e.ul=T.slice().sort((a,b)=>b.y-a.y).slice(0,3).map(t=>[t.x,t.y]);e.chg=3;this.em('charge',{e,u:e.uk})}if(e.chg>0){stop=true;e.chg-=dt;if(e.chg<=0){e.chg=0;e.sc=0;this.ult(e)}}}
        if(t&&stop&&e.ac<=0&&f.at&&!(e.chg>0)){e.ac=f.ac;e.bite=.3;if(f.far){this.em('spit',{e});this.proj({k:'yami',x:e.x,y:e.y,tx:t.x,ty:t.y,tg:t,sp:3.8,arc:.9,foe:e,upd:Sim.yami})}else if(f.boss){const X=e.x+(t.x-e.x)*.6,Y=e.y+(t.y-e.y)*.6;for(const q of this.pal(X,Y,1.25))this.wound(q,f.at,f.ty,{big:1},e);this.em('stomp',{x:X,y:Y})}else this.wound(t,f.at,f.ty,{},e)}
        if(f.spawn&&e.age-(e.lsp||0)>10&&e.y>1.5){e.lsp=e.age;const n=f.spawn==='gumi'?3:f.spawn==='awa'?6:this.st.z&&ZAKO[f.spawn]?10:2;for(let i=0;i<n;i++)this.spawn(f.spawn,Math.max(FX0,Math.min(FX1,e.x+(i-(n-1)/2)*.7)),{y:Math.max(-.3,e.y-1)}).sm=1;this.em('call2',{x:e.x,y:e.y})}
        if(f.heal&&(e.hc+=dt)>1){e.hc=0;let h=0;for(const q of this.near(e.x,e.y,1.8))if(q!==e&&q.hp<q.max&&!q.f.boss){q.hp=Math.min(q.max,q.hp+q.max*(f.heal<1?f.heal:.07));h=1}if(h)this.em('heal',{x:e.x,y:e.y})}
        if(f.cheer&&(e.ct-=dt)<=0){e.ct=.8;for(const q of this.near(e.x,e.y,2))if(q!==e&&!q.f.cheer)q.ch=1;this.em('cheer',{x:e.x,y:e.y})}
        if(f.warp&&(e.wt=(e.wt||0)+dt)>3.2&&!stop&&e.y>.4&&e.y<FL-4){e.wt=0;const x=e.x,y=e.y;e.y+=1.8;this.em('warp',{x,y,X:e.x,Y:e.y})}
        if(!stop){const dx=gx-e.x,dy=gy-e.y,q=Math.hypot(dx,dy)||1;e.x+=dx/q*s*dt;e.y+=dy/q*s*dt;e.dx=dx/q;e.dy=dy/q}else if(t){e.dx=(t.x-e.x)/(l||1);e.dy=(t.y-e.y)/(l||1)}}
      if(f.dig){e.dg+=dt;if(e.dg>5)e.dg=0;const u=e.dg>3.4&&!(e.tg&&Math.hypot(e.tg.x-e.x,e.tg.y-e.y)<1.2)&&e.y<FL-3;if(u!==!!e.ug){e.ug=u;this.em('dig',{x:e.x,y:e.y})}}e.hid=!!e.ug;
      if(e.y>=FL-.1){e.dead=e.gone=true;if(!f.coin){this.life-=f.dm||1;this.em('leak',{e,x:e.x,y:e.y,v:f.dm||1})}if(this.life<=0){this.life=0;this.over='lose';this.why='hako';this.em('over',{win:false});return}}}}
  static yami(S,p,dt){const t=p.tg;if(!t.out){p.tx=t.x;p.ty=t.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),v=p.sp*dt;p.ang=Math.atan2(dy,dx);if(l<=v+.1){if(!t.out){S.wound(t,p.foe.f.at,p.foe.f.ty,{},p.foe);if(t.hp>0&&p.foe.f.sleep&&S.gd<=0&&!t.h&&!(t.sleep>0)&&!(S.t-(t.sl0||-9)<8)){t.sleep=4;t.sl0=S.t;t.beam=null;t.bm=0;S.em('sleep',{t,x:p.x,y:p.y})}}S.em('splat',{x:p.tx,y:p.ty});return false}p.x+=dx/l*v;p.y+=dy/l*v;const T0=p.l0||(p.l0=l);p.z=.45+Math.sin(Math.PI*Math.min(1,1-l/T0))*p.arc;return p.t<6}
  get prog(){if(this.over==='win')return 1;const f=this.fort,u=1-Math.max(0,f.hp)/f.max;if(this.st.nushi&&this.ph){const n=this.nu;return this.ph<2?.5+.3*u:Math.min(.99,.8+.2*(n?1-Math.max(0,n.hp)/n.max:0))}return Math.min(.99,this.ph?.5+.5*u:.5*u)}
  get stars(){return this.life>=this.maxLife?3:this.life>=this.maxLife*.5?2:1}
}
const aim=(t,e)=>{t.ang=e.fix?-Math.PI/2:Math.atan2(e.y-t.y,e.x-t.x)};
// まい回の こうげき。cd が 0 に なったら うつ
const every=f=>(S,t)=>{if(t.cd>0)return;const e=S.aimAt(t);if(!e){t.cd=.08;return}t.cd=t.def.cd;t.a=0;aim(t,e);S.em('atk',{t});f(S,t,e,S.stat(t))};
const plane=(S,t,e,d,a)=>S.shot('plane',t,e,{sp:6.5,turn:5,ang:a,re:3,z:.9,land:(S,p,e)=>{if(e)S.dmg(e,d,t);S.em('spark',{x:p.x,y:p.y})}});
const block=(S,t,e,d)=>S.shot('block',t,e,{sp:11,arc:.8,re:1.6,land:(S,p,e)=>{if(e)S.dmg(e,d,t);for(const q of S.near(p.x,p.y,.75))if(q!==e&&q.zk){S.dmg(q,d*.7,t);S.push(q,.4,t)}S.em('spark',{x:p.x,y:p.y})}});
const splash=(k,S,t,e,d,r,o={})=>S.shot(k,t,e,{sp:o.sp||8.5,arc:o.arc||.9,re:1.6,land:(S,p,e)=>{if(e)S.dmg(e,d,t);for(const q of S.near(p.x,p.y,r))if(q!==e){S.dmg(q,d*.6,t);if(o.push)S.push(q,o.push,t)}if(e&&o.push)S.push(e,o.push,t);S.em('boom',{x:p.x,y:p.y,r,c:o.c||'dust'})}});
const punch=(S,t,d,o={})=>S.run(o.k||'fist',t,o.x===undefined?t.x:o.x,o.y===undefined?t.y:o.y,d,{ang:o.ang===undefined?t.ang:o.ang,z:.7,sp:o.sp||8.5,len:o.len||S.rng(t)+.5,wid:o.wid||.45,prc:1,push:o.push,big:o.big});
const march=(S,t,x,y,ang,n,d)=>{for(let i=0;i<n;i++)S.later(i*.28,S=>S.run('heitai',t,x+((i%3)-1)*.25,y,d,{ang,sp:2.1,len:6.5,push:.15,wid:.4,n:i,z:.13}))};
const some=(S,t,n,e)=>{const L=S.reach(t),o=[e];for(let i=1;i<n;i++)o.push(L.length?L[S.r()*L.length|0]:e);return o};
const chain=(S,t,e,n,d,r=2.1)=>{const pts=[[t.x,t.y,1]],seen=new Set();while(e&&n-->0){seen.add(e.id);pts.push([e.x,e.y,.35]);const x=e.x,y=e.y;S.dmg(e,d,t);let b=null,bd=r*r;for(const q of S.E){if(q.dead||q.hid||seen.has(q.id)||q.y<0)continue;const l=(q.x-x)**2+(q.y-y)**2;if(l<bd){bd=l;b=q}}e=b}S.em('chain',{pts,t})};
const meteor=(S,t,e,d,r=.7)=>S.rain('hosi',e.x+e.dx*.2,e.y+e.dy*.2,t,(S,p)=>S.boom(p.x,p.y,r,d,t,{c:'star'}),{z:7,vz:15});
// ほのおが ang の 向きへ 走る
const flameRun=(S,t,x0,y0,ang,n,d,gap=.05)=>{const id=S.id++,c=Math.cos(ang)*.42,s=Math.sin(ang)*.42;for(let i=0;i<n;i++)S.later(i*gap,S=>{const x=x0+c*i,y=y0+s*i;if(y<-.6)return;for(const e of S.near(x,y,.55)){if(e.fr===id)continue;e.fr=id;S.dmg(e,d,t);S.burnIt(e,d*.25)}S.em('flame',{x,y})})};
const spout=(S,t,e,d,n=3)=>{const c=Math.cos(t.ang)*.8,s=Math.sin(t.ang)*.8,x0=e.x,y0=e.y;for(let i=0;i<n;i++)S.later(i*.12,S=>{const x=x0+c*i,y=y0+s*i;if(y<-.4)return;S.boom(x,y,.8,d,t,{c:'mizu',push:.6});for(const e of S.near(x,y,.8))S.slowIt(e,.45,1.6)})};
const cone=(S,t,m=.55)=>S.reach(t).filter(q=>{let b=Math.atan2(q.y-t.y,q.x-t.x)-t.ang;b=Math.abs(Math.atan2(Math.sin(b),Math.cos(b)));return b<m||Math.hypot(q.x-t.x,q.y-t.y)<.95});
const ATK={
 tsumiki:every((S,t,e,d)=>{const n=++t.n,R=t.rk;
  if(R<2){block(S,t,e,d);if(S.pw>1)S.later(.09,S=>block(S,t,some(S,t,2,e)[1],d*.7));return}
  if(R===2){some(S,t,2+(S.pw>2),e).forEach((q,i)=>S.later(i*.09,S=>block(S,t,q,d*(i?.6:1))));if(n%5===0){punch(S,t,d*2,{push:.6});S.em('jet',{t})}return}
  some(S,t,(R>3?3:2)+(S.pw>2),e).forEach((q,i)=>S.later(i*.08,S=>splash('tama',S,t,q,d*(i?.5:.9),R>3?.8:.7)));if(R>3&&n%5===0){punch(S,t,d*2.4,{push:.8,wid:.55,big:1});S.em('jet',{t})}if(n%9===0)march(S,t,t.x,t.y,t.ang,R>3?3:2,d*1.4)}),
 ahiru:every((S,t,e,d)=>{const n=++t.n,w=t.rk>2&&S.r()<.1;for(const q of cone(S,t,.6)){S.dmg(q,d,t);S.slowIt(q,.3+.04*S.pw,1);if(w)S.push(q,.6,t)}S.em('water',{t});if(t.rk===2&&n%7===0)splash('mizu',S,t,e,d*3,.8,{c:'mizu',push:.4});if(t.rk>2&&n%8===0)spout(S,t,e,d*2.6)}),
 taiko:every((S,t,e,d)=>{const z=t.rk>1&&S.r()<.3;for(const q of S.reach(t)){S.dmg(q,d,t);if(z)S.stunIt(q,.45)}S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'drum'});if(t.rk>2)chain(S,t,e,5+S.pw,d*.5)}),
 orugoru(S,t){if(t.cd>0)return;t.cd=t.def.cd;const L=S.reach(t);if(!L.length)return;t.a=0;const n=++t.n,fin=t.rk>2&&n%5===0;for(const e of L){S.dmg(e,S.stat(t)*(fin?5:1),t);S.slowIt(e,.28+.03*S.pw+(t.rk>1?.06:0),.7)}S.em('dance',{t});if(fin)S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'gold'});if(t.rk>1&&n%4===0)for(let i=0;i<2;i++){const e=L[S.r()*L.length|0];S.shot('hane',t,e,{sp:6.5,turn:6,ang:-1.57+(i?1:-1),re:2,z:.9,land:(S,p,e)=>{if(e)S.dmg(e,S.stat(t)*3,t);S.em('spark',{x:p.x,y:p.y,c:1})}})}},
 kaiju(S,t,dt){const e=S.aimAt(t);t.fl=!!e;if(!e)return;let a=Math.atan2(e.y-t.y,e.x-t.x)-t.ang;a=Math.atan2(Math.sin(a),Math.cos(a));t.ang+=Math.max(-7*dt,Math.min(7*dt,a));t.a=0;if(t.cd>0)return;t.cd=t.def.cd;const d=S.stat(t),n=++t.n;for(const q of cone(S,t,t.rk>2?.75:.55)){S.dmg(q,d,t);S.burnIt(q,d*1.2*(t.rk>1?2:1))}S.em('fire',{t});if(t.rk===2&&n%14===0)punch(S,t,d*7,{k:'hpunch',push:.4,len:3.4});if(t.rk>2&&n%18===0)flameRun(S,t,t.x+Math.cos(t.ang)*.8,t.y+Math.sin(t.ang)*.8,t.ang,9,d*5)},
 hajime:every((S,t,e,d)=>{for(const q of S.reach(t)){S.dmg(q,d,t);S.slowIt(q,.3,1)}S.em('love',{x:t.x,y:t.y,r:S.rng(t)});if(t.rk>2){const L=S.live();for(let i=0;i<2&&L.length;i++)S.later(i*.15,S=>{const L=S.live();if(L.length)meteor(S,t,L[S.r()*L.length|0],d*.8)})}}),
 bikkuri:every((S,t,e,d)=>{S.later(.12,S=>{for(const q of S.near(e.x,e.y,.95)){S.dmg(q,d,t);S.push(q,.6,t);if(t.tq)S.stunIt(q,.6)}S.em('punch',{x:e.x,y:e.y,t})});t.hx=e.x;t.hy=e.y}),
 koma:every((S,t,e,d)=>{const C=t.tq?[0,((++t.n)%2?1:-1)*.45]:[0];C.forEach(a=>S.run('top',t,t.x,t.y,d,{z:0,ang:t.ang+a,sp:3.4,len:S.rng(t),wid:.42,push:.2,back:true}))}),
 robo(S,t,dt){if(t.bm>0){t.bm-=dt;t.tk=(t.tk||0)-dt;const L=S.rng(t);if(t.tk<=0){t.tk=.14;const c=Math.cos(t.ang),s=Math.sin(t.ang),w=t.tq?.75:.35;for(const e of S.reach(t)){const dx=e.x-t.x,dy=e.y-t.y,u=dx*c+dy*s;if(u>-.2&&Math.abs(dx*s-dy*c)<w+e.r*.5)S.dmg(e,S.stat(t),t,{pierce:1})}}t.beam=t.bm>0?{a:t.ang,l:L,w:.2+.03*S.pw+(t.tq?.3:0)}:null;return}if(t.cd>0)return;const e=S.aimAt(t);if(!e){t.cd=.1;return}t.cd=t.def.cd;t.a=0;aim(t,e);t.bm=1.1;t.tk=0;S.em('atk',{t})},
 king:every((S,t,e,d)=>S.later(.28,S=>{if(t.out)return;for(const q of S.reach(t)){S.dmg(q,d,t);S.stunIt(q,.45)}S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'gold',big:1})})),
 kendama:every((S,t,e,d)=>{const C=t.tq?[0,((++t.n)%2?1:-1)*.4]:[0];C.forEach(a=>S.run('ball',t,t.x,t.y,d,{ang:t.ang+a,z:.6,sp:9,len:S.rng(t),wid:.5,back:true}))}),
 hikouki:every((S,t,e,d)=>{const L=S.reach(t).sort((a,b)=>b.y-a.y),n=3+(S.pw>1)+(S.pw>3)+(t.tq?2:0);for(let i=0;i<n;i++)plane(S,t,L[i%Math.min(L.length,4)],d,t.ang+(i-(n-1)/2)*.9)}),
 roketto:every((S,t,e,d)=>{for(let i=0;i<(t.tq?2:1);i++)S.later(i*.16,S=>S.shot('rocket',t,e,{sp:6,arc:1.5,re:2,land:(S,p)=>S.boom(p.x,p.y,2+.1*S.pw,d*(i?.6:1),t,{c:'hanabi',push:.6})}))}),
 kikansha:every((S,t,e,d)=>{const a=t.ang;for(let i=0;i<(t.tq?6:4);i++)S.later(i*.12,S=>S.run('train',t,t.x+Math.cos(a)*.4,t.y+Math.sin(a)*.4,i?d*(t.tq?.3:.22):d,{ang:a,sp:9,len:14,push:i?0:.8,wid:.75,n:i}))}),
 dragon:every((S,t,e,d)=>{const c=Math.cos(t.ang),s=Math.sin(t.ang);for(const b of t.tq?[-.16,.16]:[0])flameRun(S,t,t.x+c*.6,t.y+s*.6,t.ang+b,30,d*(t.tq?.75:1),.03);S.em('breath',{t,x:t.x+c*1.6,y:t.y+s*1.6})}),
 planet:every((S,t,e,d)=>{const n=3+(S.pw>1)+(S.pw>3)+(t.tq?2:0);for(let i=0;i<n;i++)S.later(i*.12,S=>{const L=S.live();if(L.length)meteor(S,t,i?L[S.r()*L.length|0]:e.dead?L[0]:e,d)})}),
 shabon:every((S,t,e,d)=>S.shot('bubble',t,e,{sp:5,z:.7,re:1.2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.65+.06*S.pw+(t.tq?.3:0))){S.stunIt(q,1);q.bub=1;S.later(1,S=>{if(!q.dead)S.dmg(q,d,t)})}S.em('bubble',{x:p.x,y:p.y,r:.7});S.later(1,S=>S.em('pop',{x:p.x,y:p.y,r:.7}))}})),
 usagi:every((S,t,e,d)=>S.shot('magic',t,e,{sp:8,arc:.3,re:2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.6)){if(!q.f.boss&&q.f.w<8&&!q.f.coin&&S.r()<.05+.01*S.pw+(t.tq?.07:0)){q.rv=1;S.coins++;S.em('candy',{x:q.x,y:q.y});S.dmg(q,q.hp*9,t,{pierce:1})}else S.dmg(q,d,t)}S.em('boom',{x:p.x,y:p.y,r:.6,c:'star',n:1})}}))
};
// ---- 兵隊の こうげき（u.tq＝きょうかで おぼえた わざ）
const pulseG=(S,x,y,r)=>S.em('kin',{x,y,r});
// 金の カード：しゅるいごとの 大当たり（n 名前、d せつめい、ba こうげき、bh HP の ばいりつ）。わざは SAT と sols の u.g で 出す
const KINC={
 ken:{n:'大回てん切り',d:'くるっと 回って、まわりの てきを ぜんぶ 切る！',ba:1.25,bh:1.5},
 tate:{n:'金の 大だて',d:'光る たてで、まわりの てきを まとめて はねとばす！',ba:1.5,bh:1.7},
 yumi:{n:'矢の 雨',d:'1回で 5ひきに うつ！',ba:1.2,bh:1.5},
 rappa:{n:'金の ラッパ',d:'とても 遠くまで なおして、こうげきも 早くなる！',ba:1.7,bh:1.5},
 mahou:{n:'星ふらし',d:'星の 玉を 3つ まとめて 飛ばす！',ba:1.15,bh:1.5}
};
const GP=.12,GMAX=2; // 金の カードが 出る わりあい（1回の えらぶ 時に）、1回の 戦いで えらべる 数
const multi=(S,h,e,d,n,f)=>[e,...S.near(e.x,e.y,2.6).filter(q=>q!==e).slice(0,n-1)].forEach((q,i)=>S.later(i*.05,S=>q.dead||f(S,q,d*(i?.65:1))));
const ringG=(S,h,d,r,m)=>{for(const q of S.near(h.x,h.y,r)){S.dmg(q,d,h);if(m)S.push(q,m,h)}pulseG(S,h.x,h.y,r*.9)};
const wave=(S,h,d,g,u)=>{for(const a of u.tq||g?[0,-.32,.32]:[0])S.run('zan',h,h.x+Math.cos(h.ang)*.5,h.y+Math.sin(h.ang)*.5,d*(a?.4:.7),{ang:h.ang+a,sp:12,len:g?7:4.6,wid:.7,big:g,z:.6})};
const bolt=(S,h,e,d,n)=>{const L=S.live().filter(q=>Math.hypot(q.x-h.x,q.y-h.y)<HRG(h)+1);for(let i=0;i<n;i++)S.later(.12+i*.1,S=>{const q=i||e.dead?L[S.r()*L.length|0]:e;if(!q||q.dead&&!q.fix)return;S.dmg(q,d,h);S.em('kaminari',{x:q.x,y:q.fix?q.y+q.r:q.y})})};
// 金の カードの 時の わざ。進化した すがたごとに かわる
const SATG={
 kaizoku(S,h,e,d,u){h.spin=.32;ringG(S,h,d*1.3,1.6);S.later(.12,S=>ringG(S,h,d*.8,1.6))},
 awahei(S,h,e,d,u){multi(S,h,e,d*.75,3,(S,q,v)=>SAT.awahei(S,h,q,v,u))},
 nabe(S,h,e,d,u){ringG(S,h,d*1.1,1.9,1.6);if(u.tq)for(const q of S.near(h.x,h.y,1.9))S.stunIt(q,.4)},
 uchu(S,h,e,d,u){const a0=h.ang;for(const b of[0,-.22,.22]){h.ang=a0+b;SAT.uchu(S,h,b?{x:0,y:0}:e,d*(b?.6:1),u)}h.ang=a0},
 ken(S,h,e,d){h.spin=.32;ringG(S,h,d,1.55)},
 kishi(S,h,e,d){h.spin=.32;ringG(S,h,d*1.1,1.7,.5)},
 kiba(S,h,e,d,u){h.run=0;for(const q of S.near(e.x,e.y,u.tq?1.5:1.15)){S.dmg(q,d*1.7,h);S.push(q,1.2,h)}pulseG(S,e.x,e.y,1.2)},
 kuru(S,h,e,d,u){for(const q of S.near(e.x,e.y,1.6)){S.dmg(q,d*(q.f.boss||q.f.big?1.4:1),h);S.stunIt(q,u.tq?.7:.35)}pulseG(S,e.x,e.y,1.5)},
 yuusha(S,h,e,d,u){h.spin=.32;ringG(S,h,d,1.5);wave(S,h,d,1,u)},
 tate(S,h,e,d){ringG(S,h,d,1.7,1.3)},
 oodate(S,h,e,d){ringG(S,h,d,1.9,1.7)},
 toride(S,h,e,d,u){ringG(S,h,d,1.8,1.4);for(let i=0;i<3;i++)S.later(i*.12,S=>SAT.toride(S,h,e,d*.8,u))},
 buriki(S,h,e,d,u){SAT.buriki(S,h,e,d,u);if((h.gn=(h.gn||0)+1)%2)S.run('hpunch',h,h.x+Math.cos(h.ang)*.8,h.y+Math.sin(h.ang)*.8,d*.8,{ang:h.ang,sp:13,len:8,wid:.7,push:.7})},
 yumi(S,h,e,d){multi(S,h,e,d,5,(S,q,v)=>SAT.yumi(S,h,q,v))},
 teppo(S,h,e,d){multi(S,h,e,d,5,(S,q,v)=>{S.dmg(q,v,h);S.em('gun',{x:h.x,y:h.y,X:q.x,Y:q.y,g:1})})},
 ninja(S,h,e,d){for(let i=-2;i<3;i++)S.run('shuri',h,h.x,h.y,d*.75,{ang:h.ang+i*.17,sp:12,len:HRG(h)+1,wid:.42,z:.6})},
 taiho(S,h,e,d,u){for(let i=0;i<3;i++)S.later(i*.2,S=>{S.em('hou',{h,g:1});S.shot('tama',h,{x:e.x+(i?(S.r()-.5)*2.6:0),y:e.y+(i&&!e.fix?(S.r()-.5)*2:0)},{sp:8,arc:1.3+i*.25,land:(S,p)=>{S.boom(p.x,p.y,h.d.ar*(u.tq?1.3:1),d*.6,h,{c:i?'dokan':'dokan'});pulseG(S,p.x,p.y,h.d.ar)}})})},
 roke(S,h,e,d,u){for(let i=0;i<3;i++)S.later(i*.18,S=>{const L=S.live(),q=!i||e.fix||!L.length?e:L[S.r()*L.length|0];S.shot('rocket',h,q,{sp:7.5,arc:2+i*.3,re:2,land:(S,p)=>S.boom(p.x,p.y,h.d.ar,d*(u.tq?.7:.6),h,{c:'hanabi',push:.6})})})},
 mahou(S,h,e,d,u){multi(S,h,e,d*.8,3,(S,q,v)=>SAT.mahou(S,h,q,v,u))},
 yuki(S,h,e,d,u){for(let i=0;i<3;i++)S.later(i*.12,S=>S.shot('yukid',h,{x:e.x+(i?(i*2-3)*1.3:0),y:e.y},{sp:7.5,arc:1.2+i*.2,land:(S,p)=>{const r=h.d.ar*(u.tq?1.35:1);for(const q of S.near(p.x,p.y,r)){S.dmg(q,d*.65,h);S.slowIt(q,.6,2.4);S.stunIt(q,.6)}S.em('yukib',{x:p.x,y:p.y,r:r*1.2})}}))},
 daimahou(S,h,e,d,u){SAT.daimahou(S,h,e,d,u);bolt(S,h,e,d*.55,3)}
};
const SAT={
 kaizoku(S,h,e,d,u){for(let i=0;i<(u.tq?3:2);i++)S.later(i*.09,S=>{if(e.dead&&!e.fix)return;S.em('hitk',{h,e,n:i});S.dmg(e,d*(i>1?.6:.75),h);if(e.dead&&!e.fix&&S.r()<.08){S.coins++;S.em('candy',{x:e.x,y:e.y})}})},
 awahei(S,h,e,d,u){S.shot('bubble',h,e,{sp:6.5,z:.8,arc:.7,re:1.6,land:(S,p)=>{for(const q of S.near(p.x,p.y,h.d.ar)){S.dmg(q,d,h);if(!q.fix){S.stunIt(q,u.tq?1.5:.85);if(!q.f.boss)q.bub=u.tq?1.5:.85}}S.em('bubble',{x:p.x,y:p.y,r:h.d.ar})}})},
 nabe(S,h,e,d,u){S.em('hitk',{h,e});for(const q of S.near(e.x,e.y,.8)){S.dmg(q,d,h);S.push(q,.7,h);if(u.tq)S.stunIt(q,.4)}},
 uchu(S,h,e,d,u){const a=h.ang,c=Math.cos(a),s=Math.sin(a),L=HRG(h)+1.5,w=u.tq?.75:.42;for(const q of[...S.live(),...(S.fort&&!S.fort.dead?[S.fort]:[])]){const dx=q.x-h.x,dy=q.y-h.y,l=dx*c+dy*s;if(q.fix?q===e:l>-.2&&l<L&&Math.abs(dx*s-dy*c)<w+q.r*.5)S.dmg(q,d,h)}S.em('laser',{h,x:h.x,y:h.y,a,l:e.fix?Math.hypot(e.x-h.x,h.y-e.y-e.r):L,w})},
 ken(S,h,e,d){S.em('hitk',{h,e});S.dmg(e,d,h)},
 kishi(S,h,e,d){S.em('hitk',{h,e});S.dmg(e,d,h);const q=S.near(e.x,e.y,.9).find(q=>q!==e);if(q)S.dmg(q,d*.6,h)},
 kiba(S,h,e,d,u){if(h.run>.55){h.run=0;for(const q of S.near(e.x,e.y,u.tq?1.3:.8)){S.dmg(q,d*(u.tq?3:2.5),h);S.push(q,u.tq?1.5:.8,h)}S.em('hitk',{h,e,c:1})}else{S.em('hitk',{h,e});S.dmg(e,d,h)}},
 kuru(S,h,e,d,u){S.em('hitk',{h,e});S.dmg(e,d*(e.f.boss||e.f.big?1.5:1),h);if(u.tq)S.stunIt(e,.6);for(const q of S.near(e.x,e.y,.7))if(q!==e)S.dmg(q,d*.35,h);S.em('spark',{x:e.x,y:e.y})},
 yuusha(S,h,e,d,u){S.em('hitk',{h,e});S.dmg(e,d,h);if((h.yn=(h.yn||0)+1)%2)wave(S,h,d,0,u)},
 tate(S,h,e,d){S.em('hitk',{h,e});S.dmg(e,d,h);S.push(e,.28,h)},
 oodate(S,h,e,d,u){S.em('hitk',{h,e});for(const q of S.near(e.x,e.y,.95)){S.dmg(q,d,h);S.push(q,u.tq?1.1:.6,h)}},
 toride(S,h,e,d,u){const l=e.fix?0:Math.hypot(e.x-h.x,e.y-h.y);if(l<1.4&&!e.fix){S.em('hitk',{h,e});S.dmg(e,d*.7,h);S.push(e,.5,h)}for(let i=0;i<(u.tq?2:1);i++)S.later(i*.14,S=>S.shot('tama',h,e,{sp:9,arc:.6,re:1.6,land:(S,p)=>S.boom(p.x,p.y,.75,d*(i?.6:1),h,{c:'fire'})}))},
 buriki(S,h,e,d,u){const x=h.x+Math.cos(h.ang)*.7,y=h.y+Math.sin(h.ang)*.7;for(const q of S.near(x,y,h.d.ar)){S.dmg(q,d,h);S.push(q,.3,h);if(u.tq)S.stunIt(q,.35)}S.em('hitk',{h,e,x,y,r:h.d.ar})},
 yumi(S,h,e,d){S.shot('ya',h,e,{sp:13,arc:.7,re:1.4,land:(S,p,e)=>{if(e)S.dmg(e,d,h);S.em('spark',{x:p.x,y:p.y})}})},
 teppo(S,h,e,d,u){S.dmg(e,d,h);S.em('gun',{x:h.x,y:h.y,X:e.x,Y:e.y});if(u.tq){const q=S.near(e.x,e.y,1.6).find(q=>q!==e);if(q){S.dmg(q,d*.6,h);S.em('gun',{x:h.x,y:h.y,X:q.x,Y:q.y})}}},
 ninja(S,h,e,d,u){for(const a of u.tq?[-.09,.09]:[0])S.run('shuri',h,h.x,h.y,d*(u.tq?.7:1),{ang:h.ang+a,sp:12,len:HRG(h)+.6,wid:.36,z:.6})},
 taiho(S,h,e,d,u){S.em('hou',{h});S.shot('tama',h,e,{sp:8,arc:1.3,re:1.6,land:(S,p)=>S.boom(p.x,p.y,h.d.ar*(u.tq?1.35:1),d,h,{c:'dokan'})})},
 roke(S,h,e,d,u){for(let i=0;i<(u.tq?2:1);i++)S.later(i*.35,S=>S.shot('rocket',h,e,{sp:6.5,arc:2,re:2,land:(S,p)=>S.boom(p.x,p.y,h.d.ar,d*(i?.5:1),h,{c:'hanabi',push:.6})}))},
 mahou(S,h,e,d){S.shot('hoshid',h,e,{sp:7.5,arc:.8,re:1.6,land:(S,p)=>S.boom(p.x,p.y,h.d.ar,d,h,{c:'star'})})},
 yuki(S,h,e,d,u){S.shot('yukid',h,e,{sp:7.5,arc:1.2,re:1.6,land:(S,p)=>{const r=h.d.ar*(u.tq?1.35:1);for(const q of S.near(p.x,p.y,r)){S.dmg(q,d,h);S.slowIt(q,(h.d.sl||.45)+(u.tq?.17:0),2.2)}S.em('yukib',{x:p.x,y:p.y,r})}})},
 daimahou(S,h,e,d,u){S.rain('hosi',e.x,e.fix?e.y+e.r*.6:e.y,h,(S,p)=>S.boom(p.x,p.y,h.d.ar,d,h,{c:'star'}),{z:6,vz:14});bolt(S,h,e,d*.4,u.tq?3:1)}
};
// 戦いの 中で えらぶ 強化
const PICK={
 all:{n:'兵隊 みんなを 強く',w:3,f(S){S.B.atk*=1.2;S.B.hp*=1.16},rows:()=>[['みんなの こうげき','atk'],['みんなの HP','hp']]},
 one:{n:'大きく 強く',w:3.6,f(S,u){u.ba*=1.65;u.bh*=1.45},rows:(S,u)=>u.d.hl?[['なおす力','ol'],['HP','oh']]:u.d.dmg?[['こうげき','oa'],['HP','oh']]:[['HP','oh']]},
 add:{n:'1くみ ふやす',w:3,f(S,u){u.tot+=u.d.hd},rows:()=>[['人数','on','人']]},
 gd:{n:'兵隊 みんなを かたく',w:1.6,sos:1,f(S){S.B.hp*=1.3;S.B.df*=1.4},rows:()=>[['みんなの HP','hp'],['防御力','df']]},
 back:{n:'出げきを 早く',w:1.7,sos:1,ok:S=>(S.got.back||0)<2,f(S){S.B.back*=.72},rows:()=>[['出げきまで','bk','びょう']]},
 bat:{n:'でんちを 早く',w:1.6,ok:S=>(S.got.bat||0)<2&&S.pn<6,f(S){S.B.bat*=1.35},rows:()=>[['1分で えらべる 回数','bat','回']]},
 lead:{n:'隊長を 強く',w:2,ok:S=>S.team.length>0&&(S.got.lead||0)<3,f(S){for(const m of S.team){m.ba*=1.6;m.bh*=1.45}S.B.sup*=1.15},rows:()=>[['隊長の こうげき','la'],['隊長の HP','lh']]},
 evo:{n:'進化',w:0,rows:(S,u)=>u.d.hl?[['なおす力','ol'],['HP','oh']]:[['こうげき','oa'],['HP','oh']]},
 gold:{n:'金の カード',w:0,f(S,u){const g=KINC[u.ty];u.ba*=g.ba;u.bh*=g.bh},rows:(S,u)=>u.d.hl?[['なおす力','ol'],['HP','oh']]:u.d.dmg?[['こうげき','oa'],['HP','oh']]:[['HP','oh']]},
 hl:{n:'もっと なおす',w:1.2,sos:1,ok:S=>S.K.some(u=>u.d.hl)&&(S.got.hl||0)<2,f(S){S.B.hl*=1.6;S.B.hp*=1.06},rows:()=>[['なおす力','hl'],['みんなの HP','hp']]}
};
const guard=(S,T=GDT)=>{S.gd=T;S.em('guard',{})};
const cureAll=(S,t,v)=>{for(const q of S.H)if(!q.out)q.hp=Math.min(q.max,q.hp+q.max*v);for(const q of S.T){if(q.out)continue;q.sleep=0;S.heal(q,q.max*v,t);S.em('cure',{t,to:q,all:1})}S.em('healall',{})};
const comeBack=S=>{for(const u of S.K)u.q.forEach((q,i)=>q.t=Math.min(q.t,.2+i*.08))};
const front=S=>S.live().sort((a,b)=>b.y-a.y)[0]||S.fort;
const UPW=-Math.PI/2;
const SUP={
 tsumiki(S,t,d){const R=t.rk;
  if(R===2){for(let w=0;w<3;w++)for(let c=0;c<NS;c++)S.later(.1+w*.5+c*.07,S=>{punch(S,t,d*3,{x:colS(c),y:Math.min(FL-.4,t.y+3),ang:UPW,push:.9,wid:.55,len:32,sp:19,big:1});S.em('jet',{t})});return}
  if(R>3){S.em('oukan',{t});S.later(.5,S=>S.each(40,.045,(S,e)=>S.rain('block',e.x+(S.r()-.5)*.5,e.y+(S.r()-.5)*.5,t,(S,p)=>S.boom(p.x,p.y,.7,d*.9,t,{c:'dust'}))));S.later(2.7,S=>{for(const e of S.live()){S.dmg(e,d*8,t,{pierce:1});S.stunIt(e,1.4);S.push(e,1.1)}S.em('oshiro',{t})});return}
  const n=Math.min(70,Math.max(22,S.live().length));S.each(n,.03,(S,e)=>S.rain(R>2?'tama':'block',e.x+(S.r()-.5)*.3,e.y+(S.r()-.5)*.3,t,(S,p)=>S.boom(p.x,p.y,R>2?.6:.45,d*1.1,t,{c:'dust'})));if(R>2)for(let c=0;c<NS;c++)march(S,t,colS(c),t.y+1,UPW,4,d*1.6)},
 ahiru(S,t,d){for(let w=0;w<(t.rk>2?2:1);w++)S.later(w*1.2,S=>{S.em('wash',{w:t.rk>2});S.later(.45,S=>{for(const e of S.live()){S.dmg(e,d*(t.rk>1?8:7),t);S.push(e,2.6);S.slowIt(e,.5,3)}})})},
 taiko(S,t,d){guard(S,GDT+(t.rk>1)+(t.rk>2));if(t.rk>1)for(const e of S.live())S.stunIt(e,.9);if(t.rk>2)S.each(Math.min(24,Math.max(8,S.live().length)),.08,(S,e)=>{S.dmg(e,d*2.2,t);S.em('kaminari',{x:e.x,y:e.y})})},
 robo(S){guard(S)},
 koma(S){guard(S);S.gk=1},
 orugoru(S,t){cureAll(S,t,.4+.1*t.rk);if(t.rk>1)for(const e of S.live())S.slowIt(e,.5,4);if(t.rk>2){S.stopT=3;S.em('stop',{})}},
 kaiju(S,t,d){if(t.rk>2){S.em('tobu',{t});for(let c=0;c<NS;c++)S.later(c*.12,S=>flameRun(S,t,colS(c),t.y,UPW,48,d*12,.024))}S.each(Math.max(6,Math.min(14,S.live().length)),.14,(S,e)=>S.boom(e.x,e.y,1,d*7,t,{c:'fire',burn:d*3}))},
 hajime(S,t,d){S.em('love',{x:t.x,y:t.y,r:7,big:1});comeBack(S);for(const q of S.T){if(q.out)continue;q.sleep=0;S.heal(q,q.max*(t.rk>2?.4:.25),t);S.em('cure',{t,to:q,all:1})}if(t.rk>2){S.each(Math.max(14,Math.min(28,S.live().length)),.07,(S,e)=>meteor(S,t,e,d*1.6,.9))}},
 shabon(S,t){cureAll(S,t,.4);for(const e of S.live()){S.stunIt(e,1.6);e.bub=1.6}},
 usagi(S){comeBack(S)},
 planet(S,t,d){S.em('night',{});S.each(Math.min(60,Math.max(26,S.live().length*2)),.05,(S,e)=>meteor(S,t,e,d*1.1,.8))},
 kikansha(S,t,d){for(let w=0;w<3;w++)for(let c=0;c<NS;c++)S.later(w*.8+c*.1,S=>{for(let i=0;i<3;i++)S.later(i*.12,S=>S.run('train',t,colS(c),FL-.4,i?d*.2:d*.95,{sp:18,len:38,push:i?0:.9,wid:.55,n:i}))})},
 dragon(S,t,d){S.em('fly',{t});for(let w=0;w<2;w++)for(let c=0;c<NS;c++)S.later(.5+w*.9+c*.06,S=>flameRun(S,t,colS(c),t.y+1,UPW,70,d*1.15,.015))},
 bikkuri(S,t,d){const e=front(S);S.later(.3,S=>{for(const q of S.near(e.x,e.y,1.7)){S.dmg(q,d*8,t);S.push(q,2.4,t);S.stunIt(q,.8)}S.em('punch',{x:e.x,y:e.y,t,big:1})})},
 kendama(S,t,d){const e=front(S),n=4;let cx=e.x,cy=e.y;for(let i=0;i<n;i++)S.proj({k:'ball',own:t,x:cx,y:cy,z:.5,big:1,tk:0,ph:i*Math.PI*2/n,upd(S,p,dt){if(!i){const q=front(S);if(q){cx+=(q.x-cx)*dt*2;cy+=(q.y-cy)*dt*2}}const R=Math.min(1,p.t*2)*1.6*Math.min(1,(4-p.t)*2),a=p.ph+p.t*7;p.x=cx+Math.cos(a)*R;p.y=cy+Math.sin(a)*R;p.tk-=dt;if(p.tk<=0){p.tk=.12;for(const e of S.near(p.x,p.y,.7)){S.dmg(e,d*.36,t);S.em('spark',{x:e.x,y:e.y})}}return p.t<4}})},
 hikouki(S,t,d){const n=Math.min(60,Math.max(24,S.live().length*2.5|0));S.each(n,.035,(S,e,i)=>plane(S,t,e,d*1.1,i*.7))},
 roketto(S,t,d){const n=Math.min(26,Math.max(12,S.live().length));S.each(n,.09,(S,e,i)=>S.shot('rocket',t,e,{sp:8.5,arc:2.6,re:3,land:(S,p)=>S.boom(p.x,p.y,.95,d*.9,t,{c:i%2?'fire':'star'})}))},
 king(S,t,d){for(let i=0;i<3;i++)S.later(.4+i*.7,S=>{for(const e of S.live()){S.dmg(e,d*1.1,t);S.stunIt(e,.7);S.push(e,.4)}t.a=0;S.em('pulse',{x:t.x,y:t.y,r:9,c:'gold',big:2})})}
};
if(typeof module!=='undefined')module.exports={Sim,FL,PICK,KINC,GP,SORT,autoRow};
