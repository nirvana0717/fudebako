// たたかいの 中身（広い 戦場。味方は 手前から 出て 敵へ 向かう）。絵も 音も 出さない（ev に できごとを 入れて、view.js が 絵にする）。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
// 戦場：x は FX0〜FX1（まん中 3.5）、y は 0（奥の 出口）から FL（ベッド）まで
const FL=36,FX0=-2.7,FX1=9.7,NP=7,colX=i=>-1.9+i*1.8,NS=9,colS=i=>-2.3+i*1.45,RGM=1.2; // NP＝出口の 数、RGM＝とどく きょりの ばいりつ、colX＝出口、colS＝全体こうげきの 列
const SMAX=24,SGAP=1.05; // 兵隊：いちどに 出る 数、出る 間かく
const PKC=[40,1.19]; // でんちが たまるまで：さいしょの 量・1回ごとの ばいりつ
const BACK=n=>Math.min(26,12+n*3); // たおれた 子が もどるまでの びょう（たおれる たびに 長く）
const RSP={u:2.8,b:2.6,s:2.3,c:2.1,h:2.3},LINE={u:21.5,b:22.2,s:24,c:26,h:25}; // 歩く 早さ、敵が いない 時に 立つ 所
const ADV={u:18.5,b:19,s:20.5,c:22,h:21.5},GAPB={s:2.6,c:4.6,h:1.8}; // これより 奥へは 行かない。たての 子から どれだけ 後ろに いるか
const PMAP={};for(const[a,b]of PAIRS){(PMAP[a]=PMAP[a]||[]).push(b);(PMAP[b]=PMAP[b]||[]).push(a)}
class Sim{
  // team=つれて いく 5人（1人ずつ 戦場に いる）、army=兵隊の きほんの 強さ
  constructor(st,team,o={}){this.st=st;this.team=team.map(m=>Object.assign({},m,{ba:1,bh:1,bn:0,fn:0}));this.r=mkRng(o.seed||Math.random()*1e9|0);this.lr=mkRng((o.wseed||1)*977+17);for(let i=0;i<9;i++)this.lr();
    this.ty=false;this.waves=st.W;
    this.E=[];this.T=[];this.H=[];this.P=[];this.F=[];this.ev=[];this.q=[];this.t=0;this.bat=0;this.need=PKC[0];this.pn=0;this.offer=null;this.life=this.maxLife=10;this.wave=0;this.next=o.first===undefined?4:o.first;this.kills=0;this.coins=0;this.combo=0;this.comboT=0;this.best=0;this.over=null;this.id=1;this.gd=0;this.log={};this.heals={};this.falls=0;this.revs=0;this.taken={};this.kc={};this.bc={};this.hc={};this.hs=0;this.hl=[];this.stopT=0;this.pw=0;this.kw=0;this.tw=this.waves.flat().reduce((a,g)=>a+g.n*(FOES[g.k].boss?160:FOES[g.k].w),0);this.sn=0;this.st0=.6;this.sk=0;
    this.B={atk:1,hp:1,df:1,hl:1,bat:1,num:0,sa:1,sh:1,sup:1};this.got={};
    const T=this.team,av=T.reduce((a,m)=>a+powOf(m),0)/(T.length||1);this.sm=Math.pow(av,.85)*(o.army||1)*(1+T.reduce((a,m)=>a+RARMY(m.k,m.c),0));
    this.kinds=o.kinds||T.map(m=>TOY[m.k].ro);this.ax=o.max||SMAX;this.ag=o.gap||SGAP;if(o.base)this.sm=Math.max(this.sm,o.base*(o.army||1));this.G=[];
    const C={};T.forEach((m,i)=>{this.addG(m,i);const ro=TOY[m.k].ro,n=T.filter(q=>TOY[q.k].ro===ro).length,j=C[ro]=(C[ro]||0)+1;this.put(m,i,3.5+(j-(n+1)/2)*2.6+(n>1?{s:.5,c:-.5}[ro]||0:{b:-2.7,s:2.5,c:-1.9,h:.9}[ro]||0),FL-1.2-({u:4,b:3,s:1.6,c:.4,h:.8}[ro]))})}
  em(k,o){if(this.ev.length<400){o=o||{};o.k=k;this.ev.push(o)}}
  addG(m,i){const d=formOf(m.k,m.rk);this.G.push({k:m.k,mem:m,i,v:.35,kind:d.sk,sup:d.sup})}
  stat(t){return t.def.dmg*t.mul*this.B.atk*t.mem.ba*(t.pr?PAIRX:1)}
  mhp(t){return Math.round(hpOf(t.mem)*this.B.hp*t.mem.bh)}
  dfs(t){return dfOf(t.mem)*this.B.df*Math.pow(t.mem.bh,.5)}
  hls(t){return hlOf(t.mem)*this.B.hl*Math.pow(t.mem.ba,.5)}
  rng(t){return t.def.rg*RGM*(t.k==='king'&&t.tq?1.35:1)}
  put(m,s,x,y){const rk=m.rk||TOY[m.k].r;const t={id:this.id++,s,m:0,k:m.k,mem:m,def:formOf(m.k,rk),up:m.bn,rk,tq:!TOY[m.k].main&&(m.c||0)>=CTEC[TOY[m.k].r],mx:!TOY[m.k].main&&(m.c||0)>=CMAX[TOY[m.k].r],mul:powOf(m),cd:.2,hc:1,ang:-Math.PI/2,a:9,sa:0,n:0,pr:0,hit:0,dn:0,hn:0,sleep:0,x,y,x0:x,wk:0,r:TOY[m.k].ro==='u'?.72:.62,kl:0,bk:0,hv:0,wn:this.r()*6};t.hp=t.max=this.mhp(t);t.sp=RSP[t.def.ro]*(.95+this.r()*.1);this.T.push(t);this.em('place',{t});return t}
  // ---- 兵隊：下から 自動で 出てくる。ひとりずつは 弱い
  smax(){return this.ax+this.B.num*7}
  sgap(){return this.ag/Math.pow(1.3,this.B.num)}
  sval(ro){const d=SOL[ro];return{hp:d.hp*this.sm*this.B.sh,atk:d.dmg*this.sm*this.B.sa,df:d.df*this.sm,hl:(d.hl||0)*this.sm*this.B.sh}}
  recruit(ro,x,y){const d=SOL[ro],v=this.sval(ro),h={id:this.id++,h:1,k:'sol',ro,def:{ro,ty:0},d,x,y,hp:v.hp,max:v.hp,cd:this.r()*.5,tt:0,tg:null,a:9,ang:-Math.PI/2,wk:0,wn:this.r()*6,hit:0,r:.36,x0:x,sp:d.sp*(.92+this.r()*.16)};this.H.push(h);this.sk++;this.em('muster',{h});return h}
  sols(dt){if(!this.kinds.length)return;if((this.st0-=dt)<=0){this.st0+=this.sgap()*(this.H.length<this.smax()*.55?.6:1);if(this.H.length<this.smax()){const ro=this.kinds[this.sn%this.kinds.length];this.sn++;this.recruit(ro,FX0+.6+((this.sn*3.7)%(FX1-FX0-1.2)),FL-.6)}}
    const L=this.live();let fy=99;for(const t of this.T)if(!t.out&&(t.def.ro==='u'||t.def.ro==='b'))fy=Math.min(fy,t.y);
    for(const h of this.H){if(h.out)continue;h.a+=dt;h.cd-=dt;if(h.hit>0)h.hit-=dt;h.wk=0;
      if((h.tt-=dt)<=0||h.tg&&(h.tg.dead||h.tg.gone||h.tg.hid)){h.tt=.35;let b=null,bv=1e9;for(const e of L){if(e.y<ADV.u-1.9)continue;const v=Math.abs(e.x-h.x0)*1.5+Math.abs(e.x-h.x)*.4+Math.abs(e.y-h.y);if(v<bv){bv=v;b=e}}h.tg=b}
      const e=h.tg,D=h.d,rg=D.rg*(h.ro==='u'||h.ro==='b'?1:RGM);let gx=h.x0,gy=LINE[h.ro]+1.4,mv;
      if(e){const l=Math.hypot(e.x-h.x,e.y-h.y)-e.r*.7;if(h.ro==='h'){gx=h.x0;gy=Math.max(ADV.h,(fy>90?e.y+3:fy)+1.6);mv=Math.abs(gy-h.y)>.4||Math.abs(gx-h.x)>.6}else if(l>rg*.95){gx=e.x;gy=e.y;mv=true}else{h.ang=Math.atan2(e.y-h.y,e.x-h.x);if(h.cd<=0){h.cd=D.cd;h.a=0;const d=D.dmg*this.sm*this.B.sa;if(h.ro==='s'){this.dmg(e,d,h);this.em('gun',{x:h.x,y:h.y,X:e.x,Y:e.y,s:1})}else if(h.ro==='c')this.shot('tama',h,e,{sp:8,arc:1.3,re:1.6,land:(S,p)=>S.boom(p.x,p.y,D.ar,d,h,{c:'dust'})});else{this.dmg(e,d,h);if(h.ro==='u')this.push(e,.25,h)}}}}
      else mv=Math.abs(gy-h.y)>.4||Math.abs(gx-h.x)>.6;
      if(h.ro==='h'&&h.cd<=0){h.cd=D.cd;const v=this.sval('h').hl;let n=0;for(const q of this.T)if(!q.out&&q.hp<q.max&&Math.hypot(q.x-h.x,q.y-h.y)<2.8){this.heal(q,v);n=1}for(const q of this.H)if(!q.out&&q.hp<q.max&&Math.hypot(q.x-h.x,q.y-h.y)<2.8){q.hp=Math.min(q.max,q.hp+v);n=1}if(n){h.a=0;this.em('toot',{h})}}
      if(mv){const dx=gx-h.x,dy=gy-h.y,l=Math.hypot(dx,dy)||1,s=Math.min(l,h.sp*dt);h.x+=dx/l*s;h.y=Math.max(ADV[h.ro]-.6,h.y+dy/l*s);h.wk=1;h.wn+=dt*13;h.ang=Math.atan2(dy,dx)}}}
  hitSol(h,v,e){if(h.out)return;v=Math.max(v*.25,v-h.d.df*this.sm*.6);if(this.gd>0)v*=GDM;h.hp-=v;h.hit=.15;if(h.hp<=0){h.out=1;this.sd=(this.sd||0)+1;this.em('poof',{h})}}
  // ---- でんちが たまったら 戦いが 止まり、3つから 1つ えらぶ
  inc(){return 2.5*this.B.bat}
  nums(t){return{atk:this.stat(t),hp:this.mhp(t),df:this.dfs(t),hl:this.hls(t)}}
  mnum(m){return this.nums({k:m.k,def:formOf(m.k,m.rk),mem:m,mul:powOf(m)})}
  snap(k){const Z=this.team.map(m=>this.mnum(m)),s=f=>Z.reduce((a,z)=>a+z[f],0),q=k&&this.mnum(this.team.find(m=>m.k===k)),sv=this.kinds.map(r=>this.sval(r));return{atk:s('atk'),hp:s('hp'),df:s('df'),hl:s('hl'),oa:q&&q.atk,oh:q&&q.hp,od:q&&q.df,ol:q&&q.hl,bat:60*this.inc()/this.need,num:this.smax(),gap:10/this.sgap(),sa:sv.reduce((a,v)=>a+v.atk,0)/(sv.filter(v=>v.atk).length||1),sh:sv.reduce((a,v)=>a+v.hp,0)/(sv.length||1),sup:this.G.reduce((a,g)=>a+g.sup,0)/(this.G.length||1)/this.B.sup}}
  // 1つの えらび方：中身と、今 → 後の 数
  opt(id,k){const O=PICK[id],B0=Object.assign({},this.B),m=k&&this.team.find(q=>q.k===k),m0=m&&[m.ba,m.bh],a=this.snap(k);O.f(this,m);const b=this.snap(k);this.B=B0;if(m)[m.ba,m.bh]=m0;return{id,k,a,b,rows:O.rows(this,m).map(([n,f,u])=>[n,a[f],b[f],u||''])}}
  mkOffer(){const L=Object.keys(PICK).filter(i=>!PICK[i].ok||PICK[i].ok(this)),o=[];const w=i=>PICK[i].w;while(o.length<3&&L.length){let x=this.r()*L.reduce((a,i)=>a+w(i),0),j=0;while(j<L.length-1&&(x-=w(L[j]))>0)j++;o.push(L.splice(j,1)[0])}
    if(!o.some(i=>i==='all'||i==='one'||i==='sol'))o[2]=['all','one','sol'][this.r()*3|0];const A=this.team.filter(m=>m.bn<3),M=(A.length?A:this.team);return o.map(i=>this.opt(i,i==='one'?M[this.r()*M.length|0].k:null))}
  choose(i){const q=this.offer&&this.offer[i];if(!q)return false;this.offer=null;this.pn++;this.got[q.id]=(this.got[q.id]||0)+1;const m=q.k&&this.team.find(z=>z.k===q.k),O=new Map(this.T.map(t=>[t,this.nums(t)]));PICK[q.id].f(this,m);if(m)m.bn++;if(q.id==='all')this.pw=Math.min(4,this.pw+1);
    for(const t of this.T){const a=O.get(t),b=this.nums(t),up=b.hp-t.max;t.max=b.hp;t.hp=Math.min(t.max,t.hp+up+(up>0?t.max*.12:0));t.up=t.mem.bn;if(b.atk>a.atk+.5||up>.5)this.em('up',{t,da:b.atk-a.atk,dh:up,all:!q.k})}
    if(q.id==='sol')for(const h of this.H){const v=this.sval(h.ro).hp;h.hp+=v-h.max;h.max=v}this.em('picked',{q});return true}
  wake(t){if(t.sleep>0){t.sleep=0;this.em('wake',{t});return true}return false}
  // ---- なかまの HP
  wound(t,v,ty,o={},e){if(t.hp<=0||t.out)return;if(t.h)return this.hitSol(t,v*this.st.a*(e?e.am*(e.zk?this.st.z.a:1):1),e);v*=this.st.a*(e?e.am*(e.zk?this.st.z.a:1):1);t.bk++;this.bc[t.k]=(this.bc[t.k]||0)+1;if(this.ty&&ty!==undefined)v*=beats(t.def.ty,ty)?TGUARD:beats(ty,t.def.ty)?TWEAK:1;v=Math.max(v*.25,v-this.dfs(t));if(this.gd>0)v*=GDM;v=Math.max(1,v);t.hp-=v;t.hit=.18;t.dn+=v;this.taken[t.k]=(this.taken[t.k]||0)+v;this.em('ouch',{t,big:o.big});
    if(e&&!e.dead){if(t.k==='koma'){this.dmg(e,this.stat(t)*.7,t);this.em('spark',{x:e.x,y:e.y})}if(this.gd>0&&this.gk)this.push(e,.7,t)}if(t.hp<=0)this.fall(t)}
  fall(t){t.hp=0;t.out=1;this.falls++;const f={k:t.k,s:t.s,m:t.m,mem:t.mem,x:t.x,y:t.y,t:0};f.back=f.back0=BACK(t.mem.fn++);this.F.push(f);this.em('fall',{t})}
  heal(t,v,by){const h=Math.min(v,t.max-t.hp);if(h<=0)return 0;t.hp+=h;t.hn+=h;if(by){this.heals[by.k]=(this.heals[by.k]||0)+h;this.hc[by.k]=(this.hc[by.k]||0)+1}return h}
  revive(f,hp=.6,home){const i=this.F.indexOf(f);if(i<0)return null;this.F.splice(i,1);const t=this.put(f.mem,f.s,home?3.5:f.x,home?FL-.8:f.y);t.hp=t.max*hp;if(!home)this.revs++;this.em('rev',{t});return t}
  // ---- てき
  spawn(k,x,o={}){const f=FOES[k],Z=this.st.z,zk=Z&&ZAKO[k]?1:0,hp=f.hp*this.st.h*(zk?Z.h:1)*(f.boss?this.st.bh||1:this.st.G?Math.pow(this.st.G,Math.max(0,this.wave-1)):1+(this.st.g||.06)*this.wave)*(o.m||1);const e={id:this.id++,k,f,zk,d:0,hp,max:hp,sp:f.sp*2.05*(.94+this.r()*.12),slow:0,slowT:0,stun:0,burn:0,burnT:0,kb:0,sh:f.sh||0,dg:this.r()*3,x:x===undefined?colX(this.r()*NP|0):x,y:o.y===undefined?-.5-this.r()*.3:o.y,dx:0,dy:1,age:this.r()*6,hit:0,r:f.r,ac:.5,hc:0,ct:0,sc:0,un:0,dead:false,tg:null,tt:0,am:this.st.G&&!f.boss?Math.pow(this.st.G,.6*Math.max(0,this.wave-1)):1};if(!f.boss)e.x+=(this.r()*2-1)*(zk?.9:.5);this.E.push(e);return e}
  near(x,y,r){const o=[];for(const e of this.E){if(e.dead||e.hid)continue;const dx=e.x-x,dy=e.y-y,q=r+e.r*.6;if(dx*dx+dy*dy<=q*q)o.push(e)}return o}
  pal(x,y,r){return[...this.T,...this.H].filter(t=>!t.out&&(t.x-x)**2+(t.y-y)**2<=r*r)}
  // t の 手が とどく てき
  reach(t,m=1){return this.near(t.x,t.y,this.rng(t)*m).filter(e=>e.y>-.3)}
  // こうげきする 相手：歩いて いく 先に きめた 子（t.tg）が とどく 所に いれば その子、いなければ いちばん 近い 子
  aimAt(t){const L=this.reach(t);if(!L.length)return null;if(t.tg&&L.includes(t.tg))return t.tg;let b=null,bd=1e9;for(const e of L){const d=(e.x-t.x)**2+(e.y-t.y)**2-(this.ty&&beats(t.def.ty,e.f.ty)?1.5:0);if(d<bd){bd=d;b=e}}return b}
  hurt(e,v,t,m){if(e.zk)return;const k=this.hs?2:m>1?1:m<1||!t?3:0;if(!e.dn)e.dn=[0,0,0,0];e.dn[k]+=v;if(!e.dq){e.dq=1;this.hl.push(e)}}
  dmg(e,v,t,o={}){if(e.dead||e.hid&&t)return;
    if(e.sh>0&&t&&!o.pierce){if(this.t-(e.shT||-1)<.05)return;e.shT=this.t;if(--e.sh<=0)this.em('pop',{x:e.x,y:e.y,r:.6});else this.em('spark',{x:e.x,y:e.y});return}
    const m=t&&this.ty?tyMul(t.def.ty,e.f.ty):1;v*=m;if(t&&t.k==='kaiju'&&t.rk>2){o={pierce:1};if(e.f.boss)v*=1.4}const ar=(e.f.ar||0)*this.st.a*.5;if(ar&&!o.pierce)v=Math.max(v*.35,v-ar);if(this.stopT>0)v*=1.2;
    this.hurt(e,v,t,m);v=Math.min(v,e.hp+.01);e.hp-=v;e.hit=.12;if(t)this.log[t.k]=(this.log[t.k]||0)+v;if(t)e.lt=t;if(e.hp<=0)this.kill(e,t||e.lt)}
  kill(e,t){if(e.f.revive&&!e.rv){e.rv=1;e.hp=e.max*(e.f.boss?.4:.5);e.stun=Math.max(e.stun,e.f.boss?1.6:.9);this.em('revive',{x:e.x,y:e.y,e});return}
    e.dead=true;this.kills++;if(!e.sm)this.kw+=e.f.boss?160:e.f.w;this.combo++;this.comboT=1.1;if(this.combo>this.best)this.best=this.combo;this.bat+=e.f.b*(e.zk?this.st.z.b:1)*this.B.bat*.55;if(t){this.kc[t.k]=(this.kc[t.k]||0)+1;if(!t.h&&(++t.kl===25||t.kl%50===0))this.em('mil',{t,n:t.kl})}const c=e.f.coin||(e.f.boss?60:this.r()<(e.zk?.03:.1)?1+(this.r()*3|0):0);this.coins+=c;this.em('die',{e,c,x:e.x,y:e.y});if(e.f.split)for(let i=0;i<e.f.split;i++)this.spawn('chibi',e.x+(i-1.5)*.25,{y:e.y}).sm=1}
  // おしもどす：なかまから はなれる 向きへ（by が ない 時は 奥へ）
  push(e,v,by){if(e.f.firm||e.hid)return;if(e.f.boss)v*=.08;else if(e.k==='iwa'||e.k==='donyo')v*=.3;let dx=0,dy=-1;if(by){dx=e.x-by.x;dy=Math.min(-.2,e.y-by.y);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l}if(v>e.kb){e.kx=dx;e.ky=dy}e.kb=Math.min(3.4,Math.max(e.kb,v))}
  slowIt(e,v,T){if(e.f.firm||e.hid)return;if(e.f.boss)v*=.5;if(v>=e.slow||e.slowT<=0){e.slow=v;e.slowT=T}else if(v>e.slow-.05)e.slowT=Math.max(e.slowT,T)}
  stunIt(e,T){if(e.f.firm||e.hid)return;if(e.f.boss)T*=.25;e.stun=Math.max(e.stun,T)}
  burnIt(e,v,T=2.2){e.burn=e.burnT>0?Math.max(e.burn,v):v;e.burnT=T}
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
  live(){return this.E.filter(e=>!e.dead&&!e.hid&&e.y>-.4)}
  each(n,gap,f){for(let i=0;i<n;i++)this.later(gap*i,S=>{const L=S.live();if(L.length)f(S,L[i%L.length],i)})}
  // ---- ひっさつ：種類ごとに 1本の ゲージ
  can(g){if(g.v<1)return'';const L=this.T.filter(t=>t.k===g.k&&!t.out);if(!L.length)return'gone';if(L.every(t=>t.sleep>0))return'sleep';if(g.kind==='rv'&&!this.F.length)return'none';if(g.kind==='hl'&&!this.T.some(t=>t.hp<t.max*.95))return'full';if((g.kind==='atk'||g.kind==='one')&&!this.live().length)return'foe';if(g.kind==='gd'&&this.gd>1)return'on';return'ok'}
  fire(g){if(this.can(g)!=='ok')return false;const t=this.T.filter(q=>q.k===g.k&&!q.out&&!(q.sleep>0)).sort((a,b)=>a.y-b.y)[0];g.v=0;t.sa=1.2;t.a=0;g.used=(g.used||0)+1;this.em('super',{t,g});this.hs=1;SUP[t.k](this,t,this.stat(t));this.hs=0;return true}
  step(dt){
    if(this.over||this.offer)return;this.t+=dt;
    if(this.wave<this.waves.length){const idle=this.wave>0&&!this.E.length&&!this.q.some(q=>q.sp);if(idle&&this.next>2.5)this.next=2.5;this.next-=dt;if(this.next<=0){const g=this.waves[this.wave];this.wave++;this.next=this.wave<this.waves.length?this.st.gap||15:0;
      g.forEach(s=>{const base=this.lr()*NP|0;for(let i=0;i<s.n;i++){const L=s.ln,c=L?L[i%L.length]:(base+i*3)%NP;this.q.push({t:this.t+s.del+i*s.iv,sp:1,f:()=>this.spawn(s.k,colX(c))})}});
      this.em('wave',{n:this.wave,last:this.wave===this.waves.length,boss:g.find(s=>FOES[s.k].boss)})}}
    if(this.q.length){let w=0;const Q=this.q,due=[];let room=150-this.E.length;for(const a of Q){if(a.t<=this.t&&(!a.sp||room-->0))due.push(a);else Q[w++]=a}Q.length=w;for(const a of due){this.hs=a.hs||0;a.f(this)}this.hs=0}
    this.bat+=dt*this.inc()*(this.E.length?1:.3);if(this.bat>=this.need&&this.wave>0&&this.T.length){this.bat-=this.need;this.need*=PKC[1];this.offer=this.mkOffer();this.em('offer',{});return}if(this.comboT>0&&(this.comboT-=dt)<=0)this.combo=0;if(this.gd>0&&(this.gd-=dt)<=0)this.gk=0;if(this.stopT>0)this.stopT-=dt;
    for(const f of[...this.F]){f.t+=dt;if(f.back>0&&(f.back-=dt)<=0)this.revive(f,1,1)}
    for(const g of this.G)if(this.T.some(t=>t.k===g.k))g.v=Math.min(1,g.v+dt/g.sup*(this.E.length?1:.25)*this.B.sup)
    this.foes(dt);if(this.over)return;this.toys(dt);this.sols(dt);this.spread(dt);
    {let w=0;const P=this.P,n=P.length;for(let i=0;i<n;i++){const p=P[i];p.t+=dt;this.hs=p.hs;if(p.upd(this,p,dt))P[w++]=p}this.hs=0;for(let i=n;i<P.length;i++)P[w++]=P[i];P.length=w}
    {let w=0;const E=this.E;for(const e of E)if(!e.dead)E[w++]=e;E.length=w}{let w=0;const T=this.T;for(const t of T)if(!t.out)T[w++]=t;T.length=w}{let w=0;const T=this.H;for(const t of T)if(!t.out)T[w++]=t;T.length=w}
    if(this.wave>=this.waves.length&&!this.E.length&&!this.q.some(q=>q.sp)){this.over='win';this.em('over',{win:true})}}
  // ---- 味方：いちばん 近い 敵へ 歩いて いって 戦う
  toys(dt){const mk=this.T.filter(t=>t.k==='taiko'&&t.rk>2&&!t.out&&!(t.sleep>0)),L=this.live();let fy=99;for(const t of this.T)if(!t.out&&t.def.ro==='u')fy=Math.min(fy,t.y);if(fy>90)for(const t of this.T)if(!t.out&&t.def.ro==='b')fy=Math.min(fy,t.y);
    const Z=this.E.filter(e=>e.chg>0&&!e.dead);
    for(const t of this.T){if(t.out)continue;t.a+=dt;if(t.sa>0)t.sa-=dt;if(t.hit>0)t.hit-=dt;if(t.hf>0)t.hf=Math.max(0,t.hf-dt*.6);t.wk=0;if(t.sleep>0){t.sleep-=dt;continue}
      const ro=t.def.ro;t.pr=(PMAP[t.k]||[]).some(k=>this.T.some(q=>q.k===k&&!q.out&&Math.hypot(q.x-t.x,q.y-t.y)<3.4))?1:0;t.bf=mk.some(m=>m!==t&&Math.hypot(m.x-t.x,m.y-t.y)<2.6)?1:0;
      if((t.tt=(t.tt||0)-dt)<=0||t.tg&&(t.tg.dead||t.tg.gone)){t.tt=.25;let b=null,bv=1e9;for(const e of L){if(e.y<ADV.u-1.9)continue;let v=Math.hypot(e.x-t.x,e.y-t.y)+Math.abs(e.x-t.x0)*(ro==='u'||ro==='b'?1.1:.9)-Math.max(0,e.y-(FL-6))*.6;if(ro==='c'&&(e.f.boss||e.k==='iwa'))v-=5;if(e===t.tg)v-=.5;if(v<bv){bv=v;b=e}}t.tg=b}
      const q=dt*(t.bf?1.3:1);t.cd-=q;const e=t.tg,far=e?Math.hypot(e.x-t.x,e.y-t.y)-e.r*.5:99;
      let gx=t.x,gy=t.y,v=t.sp,mv=false;const z=ro!=='u'&&Z.find(e=>e.chg<2.3&&this.inUlt(e,t,.5));
      if(z){const a=z.uk==='fire'?[t.x>=z.x?1:-1,0]:z.uk==='back'?[t.x>3.5?-1:1,.4]:[t.x-z.x||.3,t.y-z.y],l=Math.hypot(a[0],a[1])||1;gx=t.x+a[0]/l*3;gy=t.y+a[1]/l*3;v*=1.5;mv=true}
      else if(ro==='h'){const F=this.T.filter(q=>q!==t&&!q.out&&q.def.ro!=='h');let g=null,gs=1e9;for(const q of F){const s=Math.min(1,q.hp/q.max+.15)*9+Math.hypot(q.x-t.x,q.y-t.y)*.35+q.y*.12;if(s<gs){gs=s;g=q}}if(g&&(e||g.y<LINE.h-1)){gx=g.x*.5+t.x0*.5;gy=Math.max(g.y+1.7,fy>90?0:fy+GAPB.h);if(Math.hypot(gx-t.x,gy-t.y)>.7)mv=true}else{gx=t.x0;gy=LINE.h;mv=Math.abs(gy-t.y)>.3||Math.abs(gx-t.x)>.5}}
      else if(ro==='s'||ro==='c'){const lim=fy>90?ADV[ro]:Math.max(ADV[ro],fy+GAPB[ro]);if(t.y<lim-.4){gx=t.x0;gy=lim;mv=true}else if(e){if(far>this.rng(t)*.92&&t.y>lim+.3){gx=e.x*.4+t.x0*.6;gy=Math.max(lim,e.y);mv=true}}else{gx=t.x0;gy=LINE[ro];mv=Math.abs(gy-t.y)>.3||Math.abs(gx-t.x)>.6}}
      else if(e){if(far>this.rng(t)*.9){gx=e.x;gy=e.y;mv=true}}
      else{gx=t.x0;gy=LINE[ro];mv=Math.abs(gy-t.y)>.3||Math.abs(gx-t.x)>.6}
      if(mv&&!(t.bm>0)&&(z||!(t.a<.22))){const dx=gx-t.x,dy=gy-t.y,l=Math.hypot(dx,dy)||1,s=Math.min(l,v*(t.bf?1.2:1)*dt);const ay=t.y;t.x+=dx/l*s;t.y+=dy/l*s;if(t.y<ADV[ro])t.y=Math.min(ay,ADV[ro]);t.wk=1;t.wn+=dt*9*v/1.3;t.fa=Math.atan2(dy,dx)}
      ATK[t.k](this,t,q);
      if(t.def.hl&&(t.hc-=q)<=0)this.nurse(t)}}
  // おたがいに かさならない ように、少しずつ はなす。うける子は 敵を せきとめる
  spread(dt){const A=[];for(const t of this.T)if(!t.out)A.push(t);for(const t of this.H)if(!t.out)A.push(t);for(const e of this.E)if(!e.dead&&!e.ug)A.push(e);const k=Math.min(1,dt*9);
    A.sort((a,b)=>a.y-b.y);for(let i=0;i<A.length;i++){const a=A[i];for(let j=i+1;j<A.length;j++){const b=A[j],dy=b.y-a.y;if(dy>1.4)break;const ea=!!a.f,eb=!!b.f;if(ea!==eb&&((ea?a:b).f.fly||(ea?a:b).f.boss&&false))continue;const dx=b.x-a.x,R=(a.r+b.r)*(ea&&eb?.85:ea===eb?1:.9),d2=dx*dx+dy*dy;if(d2>=R*R||Math.abs(dx)>R)continue;const d=Math.sqrt(d2)||.01,p=(R-d)*k*.5;let ux=dx/d,uy=dy/d;if(d<.05){ux=(a.id%2?1:-1);uy=.1}const wa=a.f?a.f.boss?.05:a.r>.44?.3:1:a.def.ro==='u'?.5:1,wb=b.f?b.f.boss?.05:b.r>.44?.3:1:b.def.ro==='u'?.5:1,s=2/(wa+wb);a.x-=ux*p*wa*s;a.y-=uy*p*wa*s;b.x+=ux*p*wb*s;b.y+=uy*p*wb*s}}
    for(const a of A){a.x=Math.max(FX0,Math.min(FX1,a.x));if(!a.f)a.y=Math.max(ADV[a.def.ro]-.7,Math.min(FL-.3,a.y))}}
  nurse(t){const all=t.k==='orugoru'||t.k==='hajime'||t.k==='planet',R=t.def.far?9:2.6,L=this.T.filter(q=>!q.out&&q.hp<q.max-.5&&Math.hypot(q.x-t.x,q.y-t.y)<R);if(!L.length){t.hc=.25;return}t.hc=t.def.hc;const v=this.hls(t),go=(q,m=1)=>{this.heal(q,v*m/(1+.7*(q.hf||0)),t);q.hf=(q.hf||0)+(all?.6:1);this.em('cure',{t,to:q})};if(all)L.forEach(q=>go(q,t.k!=='planet'&&t.def.far&&Math.hypot(q.x-t.x,q.y-t.y)>2.6?.5:1));else L.sort((a,b)=>a.hp/a.max-b.hp/b.max).slice(0,t.k==='shabon'&&t.tq?2:1).forEach(q=>go(q))}
  // ---- ぬしの 大わざ。赤く 光る 所に いる 子が 当たる（「もどれ」で にげられる）
  inUlt(e,t,m=0){const k=e.uk;return k==='fire'?Math.abs(t.x-e.x)<1.25+m&&t.y>e.y-.5:k==='back'?e.ul.some(q=>Math.hypot(q[0]-t.x,q[1]-t.y)<1.25+m):Math.hypot(t.x-e.x,t.y-e.y)<(k==='sleep'?4:3.5)+m}
  ult(e){this.em('slam',{e,u:e.uk});for(const t of[...this.T,...this.H].filter(t=>!t.out&&this.inUlt(e,t))){this.wound(t,e.f.slam*(e.uk==='sleep'?.45:e.uk==='all'?1.1:1.5),e.f.ty,{big:1});if(e.uk==='sleep'&&!t.h&&t.hp>0&&this.gd<=0){t.sleep=4.5;t.beam=null;t.bm=0;this.em('sleep',{t,x:e.x,y:e.y})}}}
  // ---- てき：味方が いる 間は いちばん 近い 味方を ねらう。だれも いなく なったら ベッドへ
  foes(dt){const T0=this.T.filter(t=>!t.out),T=T0.concat(this.H.filter(t=>!t.out)),bare=this.team.length>0&&!T0.length;if((this.tk=(this.tk||0)-dt)<=0){this.tk=.5;for(const t of T)t.tn=0;for(const e of this.E)if(e.tg&&!e.tg.out)e.tg.tn++}for(const e of this.E){if(e.dead)continue;e.age+=dt;e.d+=dt;if(e.hit>0)e.hit-=dt;e.bite=Math.max(0,(e.bite||0)-dt);if(e.burnT>0){e.burnT-=dt;this.dmg(e,e.burn*dt,null,{pierce:1});if(e.dead)continue}
      const f=e.f;let rag=1;if(f.rage&&e.hp<e.max*.55){rag=f.boss?1.25:1.6;if(!e.rg){e.rg=1;this.em('rage',{x:e.x,y:e.y,e})}}if(e.ch>0)e.ch-=dt;
      if(e.kb>0){const v=Math.min(e.kb,dt*7);e.kb-=v;e.x+=(e.kx||0)*v;e.y=Math.max(-.5,e.y+(e.ky||-1)*v)}else if(e.stun>0||this.stopT>0){if(e.stun>0)e.stun-=dt}else{
        let s=e.sp*rag*(e.ch>0?1.35:1);if(e.slowT>0){e.slowT-=dt;s*=1-e.slow;if(e.slowT<=0)e.slow=0}
        if((e.tt-=dt)<=0||e.tg&&e.tg.out){e.tt=.3;let b=null,bv=1e9;for(const t of T){const d=Math.hypot(t.x-e.x,t.y-e.y);if(bare&&d>1.6)continue;let v=d*(t.def.ro==='u'?t.h?.85:.62:1)+(t.tn||0)*(d<2?.12:.3)+(t.h?.3:0);if(f.fly||e.k==='hayate')v=d+(t.def.ro==='u'?2:0)+(t.h?1.5:0);if(f.far)v=d*.4+(t.def.ro==='u'?2:0)+(t.sleep>0?4:0);if(t===e.tg)v-=.8;if(v<bv){bv=v;b=t}}if(b!==e.tg){if(e.tg&&e.tg.tn)e.tg.tn--;if(b)b.tn=(b.tn||0)+1}e.tg=b}
        const t=e.tg&&!e.tg.out?e.tg:null;e.ac-=dt*rag*(e.ch>0?1.3:1);let gx=e.x+Math.sin(e.age*.9+e.id)*.4,gy=FL+1,stop=false,l=0;
        if(t){l=Math.hypot(t.x-e.x,t.y-e.y);gx=t.x;gy=t.y;const rr=f.far?f.far:e.r+t.r+.1;if(l<=rr)stop=true}
        if(f.slam){e.sc+=dt;if(e.sc>(e.un?11:6)&&!e.chg&&t&&l<3.4){e.uk=f.ult[e.un++%f.ult.length];e.ul=[];if(e.uk==='back')e.ul=T.slice().sort((a,b)=>b.y-a.y).slice(0,3).map(t=>[t.x,t.y]);e.chg=3;this.em('charge',{e,u:e.uk})}if(e.chg>0){stop=true;e.chg-=dt;if(e.chg<=0){e.chg=0;e.sc=0;this.ult(e)}}}
        if(t&&stop&&e.ac<=0&&f.at&&!(e.chg>0)){e.ac=f.ac;e.bite=.3;if(f.far){this.em('spit',{e});this.proj({k:'yami',x:e.x,y:e.y,tx:t.x,ty:t.y,tg:t,sp:3.8,arc:.9,foe:e,upd:Sim.yami})}else if(f.boss){const X=e.x+(t.x-e.x)*.6,Y=e.y+(t.y-e.y)*.6;for(const q of this.pal(X,Y,1.25))this.wound(q,f.at,f.ty,{big:1},e);this.em('stomp',{x:X,y:Y})}else this.wound(t,f.at,f.ty,{},e)}
        if(f.spawn&&e.age-(e.lsp||0)>10&&e.y>1.5){e.lsp=e.age;const n=this.st.z&&ZAKO[f.spawn]?10:f.spawn==='chibi'?5:f.spawn==='moya'||f.spawn==='hayate'?3:2;for(let i=0;i<n;i++)this.spawn(f.spawn,Math.max(FX0,Math.min(FX1,e.x+(i-(n-1)/2)*.7)),{y:Math.max(-.3,e.y-1)}).sm=1;this.em('call2',{x:e.x,y:e.y})}
        if(f.heal&&(e.hc+=dt)>1){e.hc=0;let h=0;for(const q of this.near(e.x,e.y,1.8))if(q!==e&&q.hp<q.max&&!q.f.boss){q.hp=Math.min(q.max,q.hp+q.max*.07);h=1}if(h)this.em('heal',{x:e.x,y:e.y})}
        if(f.cheer&&(e.ct-=dt)<=0){e.ct=.8;for(const q of this.near(e.x,e.y,2))if(q!==e&&!q.f.cheer)q.ch=1;this.em('cheer',{x:e.x,y:e.y})}
        if(f.warp&&(e.wt=(e.wt||0)+dt)>3.2&&!stop&&e.y>.4&&e.y<FL-4){e.wt=0;const x=e.x,y=e.y;e.y+=1.8;this.em('warp',{x,y,X:e.x,Y:e.y})}
        if(!stop){const dx=gx-e.x,dy=gy-e.y,q=Math.hypot(dx,dy)||1;e.x+=dx/q*s*dt;e.y+=dy/q*s*dt;e.dx=dx/q;e.dy=dy/q}else if(t){e.dx=(t.x-e.x)/(l||1);e.dy=(t.y-e.y)/(l||1)}}
      if(f.dig){e.dg+=dt;if(e.dg>5)e.dg=0;const u=e.dg>3.4&&!(e.tg&&Math.hypot(e.tg.x-e.x,e.tg.y-e.y)<1.2)&&e.y<FL-3;if(u!==!!e.ug){e.ug=u;this.em('dig',{x:e.x,y:e.y})}}e.hid=!!e.ug;
      if(!bare){e.y=Math.min(e.y,FL-.5);if(!e.tg)e.tt=0}
      if(e.y>=FL-.1){e.dead=e.gone=true;if(!f.coin){this.life-=f.dm||1;this.em('leak',{e,x:e.x,y:e.y,v:f.dm||1})}if(this.life<=0){this.life=0;this.over='lose';this.em('over',{win:false});return}}}}
  static yami(S,p,dt){const t=p.tg;if(!t.out){p.tx=t.x;p.ty=t.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),v=p.sp*dt;p.ang=Math.atan2(dy,dx);if(l<=v+.1){if(!t.out){S.wound(t,p.foe.f.at,p.foe.f.ty,{},p.foe);if(t.hp>0&&p.foe.f.sleep&&S.gd<=0&&!t.h&&!(t.sleep>0)&&!(S.t-(t.sl0||-9)<8)){t.sleep=4;t.sl0=S.t;t.beam=null;t.bm=0;S.em('sleep',{t,x:p.x,y:p.y})}}S.em('splat',{x:p.tx,y:p.ty});return false}p.x+=dx/l*v;p.y+=dy/l*v;const T0=p.l0||(p.l0=l);p.z=.45+Math.sin(Math.PI*Math.min(1,1-l/T0))*p.arc;return p.t<6}
  get prog(){return this.over==='win'?1:Math.min(.99,this.kw/(this.tw||1))}
  get stars(){return this.life>=this.maxLife?3:this.life>=this.maxLife*.5?2:1}
}
const aim=(t,e)=>{t.ang=Math.atan2(e.y-t.y,e.x-t.x)};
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
 roketto:every((S,t,e,d)=>{for(let i=0;i<(t.tq?2:1);i++)S.later(i*.16,S=>S.shot('rocket',t,e,{sp:6,arc:1.5,re:2,land:(S,p)=>S.boom(p.x,p.y,2+.1*S.pw,d*(i?.6:1),t,{c:'fire',push:.6})}))}),
 kikansha:every((S,t,e,d)=>{const a=t.ang;for(let i=0;i<(t.tq?6:4);i++)S.later(i*.12,S=>S.run('train',t,t.x+Math.cos(a)*.4,t.y+Math.sin(a)*.4,i?d*(t.tq?.3:.22):d,{ang:a,sp:9,len:14,push:i?0:.8,wid:.75,n:i}))}),
 dragon:every((S,t,e,d)=>{const c=Math.cos(t.ang),s=Math.sin(t.ang);for(const b of t.tq?[-.16,.16]:[0])flameRun(S,t,t.x+c*.6,t.y+s*.6,t.ang+b,30,d*(t.tq?.75:1),.03);S.em('breath',{t,x:t.x+c*1.6,y:t.y+s*1.6})}),
 planet:every((S,t,e,d)=>{const n=3+(S.pw>1)+(S.pw>3)+(t.tq?2:0);for(let i=0;i<n;i++)S.later(i*.12,S=>{const L=S.live();if(L.length)meteor(S,t,i?L[S.r()*L.length|0]:e.dead?L[0]:e,d)})}),
 shabon:every((S,t,e,d)=>S.shot('bubble',t,e,{sp:5,z:.7,re:1.2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.65+.06*S.pw+(t.tq?.3:0))){S.stunIt(q,1);q.bub=1;S.later(1,S=>{if(!q.dead)S.dmg(q,d,t)})}S.em('bubble',{x:p.x,y:p.y,r:.7});S.later(1,S=>S.em('pop',{x:p.x,y:p.y,r:.7}))}})),
 usagi:every((S,t,e,d)=>S.shot('magic',t,e,{sp:8,arc:.3,re:2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.6)){if(!q.f.boss&&q.f.w<8&&!q.f.coin&&S.r()<.05+.01*S.pw+(t.tq?.07:0)){q.rv=1;S.coins++;S.em('candy',{x:q.x,y:q.y});S.dmg(q,q.hp*9,t,{pierce:1})}else S.dmg(q,d,t)}S.em('boom',{x:p.x,y:p.y,r:.6,c:'star',n:1})}}))
};
// 戦いの 中で えらぶ 強化
const PICK={
 all:{n:'みんなを 強く',w:3,f(S){S.B.atk*=1.24;S.B.hp*=1.18},rows:()=>[['5人の こうげき','atk'],['5人の HP','hp']]},
 one:{n:'大きく 強く',w:3.4,f(S,m){m.ba*=1.75;m.bh*=1.5},rows:(S,m)=>[['こうげき','oa'],['HP','oh'],...(formOf(m.k,m.rk).hl?[['なおす力','ol']]:[])]},
 sol:{n:'兵隊を 強く',w:2.2,f(S){S.B.sa*=1.42;S.B.sh*=1.35},rows:()=>[['兵隊の こうげき','sa'],['兵隊の HP','sh']]},
 num:{n:'兵隊を ふやす',w:2,ok:S=>S.B.num<3,f(S){S.B.num++},rows:()=>[['10びょうに 出る 数','gap','人'],['いちどに','num','人']]},
 bat:{n:'でんちを 早く',w:1.8,ok:S=>(S.got.bat||0)<2&&S.pn<6,f(S){S.B.bat*=1.35},rows:()=>[['1分で えらべる 回数','bat','回']]},
 gd:{n:'みんなを かたく',w:1.6,f(S){S.B.hp*=1.32;S.B.df*=1.3},rows:()=>[['5人の HP','hp'],['5人の 防御力','df']]},
 sup:{n:'ひっさつを 早く',w:1.5,ok:S=>(S.got.sup||0)<2,f(S){S.B.sup*=1.45},rows:()=>[['たまるまで','sup','びょう']]},
 hl:{n:'もっと なおす',w:1.2,ok:S=>S.kinds.includes('h')&&(S.got.hl||0)<2,f(S){S.B.hl*=1.6;S.B.hp*=1.08},rows:()=>[['なおす力','hl'],['5人の HP','hp']]}
};
const guard=(S,T=GDT)=>{S.gd=T;S.em('guard',{})};
const cureAll=(S,t,v)=>{for(const q of S.T){if(q.out)continue;q.sleep=0;S.heal(q,q.max*v,t);S.em('cure',{t,to:q,all:1})}S.em('healall',{})};
const comeBack=S=>{const L=S.F.slice().sort((a,b)=>a.t-b.t).slice(0,REV_N);L.forEach((f,i)=>S.later(.25+i*.3,S=>S.revive(f)))};
const front=S=>S.live().sort((a,b)=>b.y-a.y)[0];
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
if(typeof module!=='undefined')module.exports={Sim,FL,PICK,SMAX};
