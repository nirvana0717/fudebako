// たたかいの 中身（5つの 列・手前 3だん）。絵も 音も 出さない（ev に できごとを 入れて、view.js が 絵にする）。node でも 動く
'use strict';
if(typeof module!=='undefined')Object.assign(globalThis,require('./data.js'));
const mkRng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
// 列：奥から 手前への まっすぐな 線（形は 前の 版の 道と 同じ 使い方）
function mkPath(c){const x=c[0][0]+.5,y0=c[0][1]+.5,len=c[1][1]-c[0][1];const pts=[];for(let i=0;i<=len*10;i++)pts.push([x,y0+i/10]);return{pts,len,at(d,o){o=o||{};o.x=x;o.y=y0+d;o.dx=0;o.dy=1;return o}}}
const padsOf=m=>{const o=[];m.m.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='o')o.push([x+.5,y+.5,0])}));return o};
class Sim{
  constructor(st,team,o={}){this.st=st;this.team=team;this.r=mkRng(o.seed||Math.random()*1e9|0);const lr=mkRng((o.wseed||1)*977+st.i*131+17);for(let i=0;i<9;i++)lr();
    this.paths=st.map.p.map(mkPath);this.pads=padsOf(st.map);this.waves=o.waves||st.W;
    // 列を きめる：書いて ない 時は 5つの 列を まぜて じゅんばんに
    this.lanes=this.waves.map(W=>W.map(g=>{const L=g.ln||[0,1,2,3,4].map(v=>[lr(),v]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);return Array.from({length:g.n},(_,i)=>L[i%L.length])}));
    this.E=[];this.T=[];this.P=[];this.F=[];this.ev=[];this.q=[];this.t=0;this.bat=o.bat||st.bat||170;this.life=this.maxLife=10;this.wave=0;this.next=o.first===undefined?6:o.first;this.kills=0;this.coins=0;this.combo=0;this.comboT=0;this.best=0;this.over=null;this.id=1;this.gd=0;this.log={};this.heals={};this.falls=0;this.revs=0;this.taken={};this.hs=0;this.hl=[];this.stopT=0;
    this.team.forEach(m=>m.lock=0);this.G=[];
    for(const m of o.mains||[]){this.addG(m,1);this.home(m,o.at)}this.team.forEach((m,i)=>this.addG(m,0,i))}
  em(k,o){if(this.ev.length<400){o=o||{};o.k=k;this.ev.push(o)}}
  addG(m,main,i){this.G.push({k:m.k,m:main,i,v:.25,kind:TOY[m.k].sk,sup:TOY[m.k].sup})}
  stat(t){return t.def.dmg*t.mul*UPM[t.up]*(t.au||1)}
  mhp(t){return Math.round(hpOf(t.mem)*UPH[t.up])}
  dfs(t){return dfOf(t.mem)*UPD[t.up]}
  hls(t){return hlOf(t.mem)*UPM[t.up]**.6}
  rng(t){return t.def.rg}
  upCost(t){return t.up>=MAXUP?0:Math.round(t.def.cost*UPC[t.up+1]/5)*5}
  cost(s){const m=this.team[s];return Math.round(TOY[m.k].cost*(1+COPY*this.count(s))/5)*5}
  count(s){let n=0;for(const t of this.T)if(t.s===s)n++;return n}
  at(p){return this.T.find(t=>t.pad===p)}
  // メインは さいしょから いる。やくわりに 合う だんへ
  home(m,at){const D=TOY[m.k],row=D.ro==='u'?0:D.ro==='s'?1:2,want=[2,1,3,0,4];let b=at&&at[m.k]!==undefined?at[m.k]:-1;if(b<0||this.at(b))b=-1;if(b<0)for(const r of[row,1,2,0]){for(const c of want)if(b<0&&!this.at(r*NL+c))b=r*NL+c;if(b>=0)break}return this.put(m,-1,b)}
  place(s,p){const m=this.team[s];if(!m||m.lock>0)return null;const c=this.cost(s);if(this.bat<c||!this.pads[p]||this.at(p))return null;this.bat-=c;const i=this.F.findIndex(f=>f.s===s);if(i>=0)this.F.splice(i,1);const t=this.put(m,s,p);t.paid=c;return t}
  put(m,s,p,up=0){const t={id:this.id++,s,m:s<0?1:0,k:m.k,mem:m,def:TOY[m.k],up,rk:m.rk||TOY[m.k].r,mul:powOf(m),cd:.25,hc:1,ang:-Math.PI/2,a:9,sa:0,mv:0,n:0,au:0,paid:0,hit:0,dn:0,hn:0};t.hp=t.max=this.mhp(t);this.sit(t,p);this.T.push(t);this.link();this.em('place',{t});return t}
  sit(t,p){const[x,y]=this.pads[p];t.pad=p;t.x=x;t.y=y;t.c=p%NL;t.row=p/NL|0;t.beam=null;t.bm=0}
  move(t,p){if(!this.pads[p]||t.pad===p||t.mv>0)return false;const o=this.at(p),a=t.pad;if(o&&o.mv>0)return false;const go=(t,p)=>{t.fx=t.x;t.fy=t.y;this.sit(t,p);t.mv=t.mv0=.6;this.em('move',{t})};go(t,p);if(o)go(o,a);this.link();return true}
  link(){const M=this.T.filter(t=>t.m);for(const t of this.T){t.au=0;if(!t.m)for(const m of M)if(Math.hypot(m.x-t.x,m.y-t.y)<AURA)t.au=Math.max(t.au,AURAX+AURAU*m.up)}}
  upgrade(t){const c=this.upCost(t);if(!c||this.bat<c)return false;this.bat-=c;t.up++;const o=t.max;t.max=this.mhp(t);t.hp+=t.max-o;t.paid+=c;if(t.m)this.link();this.em('up',{t});return true}
  back(t){return Math.round(t.paid*.5*(t.hp/t.max)/5)*5}
  remove(t){if(t.m||t.mv>0)return false;const v=this.back(t);this.bat+=v;this.T=this.T.filter(q=>q!==t);this.P=this.P.filter(p=>p.own!==t);this.link();this.em('back',{t,v});return true}
  callWave(){if(this.wave>=this.waves.length||this.next<=0)return 0;const b=Math.round(this.next*2.2);this.bat+=b;this.next=0;this.em('call',{v:b});return b}
  // ---- なかまの HP
  // あくむから 受ける：タイプの 相性 → 防御力 → みんなの 守り
  wound(t,v,ty,o={}){if(t.hp<=0||!this.T.includes(t))return;v*=this.st.a;if(ty!==undefined)v*=beats(t.def.ty,ty)?TGUARD:beats(ty,t.def.ty)?TWEAK:1;v=Math.max(v*.25,v-this.dfs(t));if(this.gd>0)v*=GDM;v=Math.max(1,v);t.hp-=v;t.hit=.18;t.dn+=v;this.taken[t.k]=(this.taken[t.k]||0)+v;this.em('ouch',{t,big:o.big});if(t.hp<=0)this.fall(t)}
  fall(t){t.hp=0;this.falls++;this.T=this.T.filter(q=>q!==t);const f={k:t.k,s:t.s,m:t.m,up:t.up,pad:t.pad,mem:t.mem,paid:t.paid,x:t.x,y:t.y,t:0};this.F.push(f);if(t.m)f.back=HOME_T;else{this.team[t.s].lock=LOCK_T;const L=this.F.filter(q=>!q.m);if(L.length>6)this.F.splice(this.F.indexOf(L[0]),1)}this.link();this.em('fall',{t})}
  // なおす 子が 何人も 同じ 子を なおすと、少しずつ 効きが へる
  heal(t,v,by){const h=Math.min(v,t.max-t.hp);if(h<=0)return 0;t.hp+=h;t.hn+=h;if(by)this.heals[by.k]=(this.heals[by.k]||0)+h;return h}
  // ふっかつ：元の マスへ。だれか いたら 同じ 列の あき、なければ いちばん 近い あき
  revive(f,hp=.6){let p=f.pad;if(this.at(p)){const X=this.pads[p],L=this.pads.map(([x,y],i)=>[Math.abs(x-X[0])*1.5+Math.abs(y-X[1]),i]).filter(([,i])=>!this.at(i)).sort((a,b)=>a[0]-b[0]);if(!L.length)return null;p=L[0][1]}this.F.splice(this.F.indexOf(f),1);const t=this.put(f.mem,f.s,p,f.up);t.paid=f.paid;t.hp=t.max*hp;this.revs++;this.em('rev',{t});return t}
  // ---- てき
  spawn(k,path,o={}){const f=FOES[k],hp=f.hp*this.st.h*(f.boss?1:1+.06*this.wave)*(o.m||1);const e={id:this.id++,k,f,p:path,d:o.d===undefined?-.2-this.r()*.3:o.d,off:f.boss?0:(this.r()*2-1)*.24,hp,max:hp,sp:f.sp*(.94+this.r()*.12),slow:0,slowT:0,stun:0,kb:0,x:0,y:0,dx:0,dy:1,age:this.r()*6,hit:0,r:f.r,ac:.5,c:0,sc:0,dead:false,gapp:this.r()*.22};this.pos(e);this.E.push(e);return e}
  pos(e){this.paths[e.p].at(e.d,e);e.x+=e.off}
  near(x,y,r,air=true){const o=[];for(const e of this.E){if(e.dead||!air&&e.f.fly)continue;const dx=e.x-x,dy=e.y-y,q=r+e.r*.6;if(dx*dx+dy*dy<=q*q)o.push(e)}return o}
  // t の 手が とどく てき。いちばん 手前まで 来た 子から
  reach(t){const o=[];for(const e of this.E){if(e.dead||e.y<-.1)continue;if(t.def.ar){const dx=e.x-t.x,dy=e.y-t.y,q=t.def.rg+e.r*.6;if(dx*dx+dy*dy<=q*q)o.push(e);continue}if(Math.abs(e.p-t.c)>t.def.ln+(e.f.boss?1:0))continue;const u=t.y-e.y;if(u>-.9&&u<t.def.rg+e.r*.5)o.push(e)}return o}
  aimAt(t){let b=null;for(const e of this.reach(t))if(!b||e.y+(t.def.ty!==undefined&&beats(t.def.ty,e.f.ty)?.35:0)>b.y+(beats(t.def.ty,b.f.ty)?.35:0))b=e;return b}
  // 数字：0 ふつう・1 よく 効いた・2 ひっさつ・3 効きにくい
  hurt(e,v,t,m){const k=this.hs?2:m>1?1:m<1?3:0;if(!e.dn)e.dn=[0,0,0,0];e.dn[k]+=v;if(!e.dq){e.dq=1;this.hl.push(e)}}
  dmg(e,v,t,o={}){if(e.dead)return;const m=t?tyMul(t.def.ty,e.f.ty):1;v*=m;const ar=e.f.ar||0;if(ar&&!o.pierce)v=Math.max(v*.35,v-ar);this.hurt(e,v,t,m);v=Math.min(v,e.hp+.01);e.hp-=v;e.hit=.12;if(t)this.log[t.k]=(this.log[t.k]||0)+v;if(e.hp<=0)this.kill(e)}
  kill(e){e.dead=true;this.kills++;this.combo++;this.comboT=1.1;if(this.combo>this.best)this.best=this.combo;this.bat+=e.f.b;const c=e.f.coin||(e.f.boss?40:0);this.coins+=c;this.em('die',{e,c,x:e.x,y:e.y});if(e.f.split)for(let i=0;i<e.f.split;i++)this.spawn('chibi',e.p,{d:Math.max(0,e.d-.3+i*.16)})}
  push(e,v){if(e.f.boss)v*=.08;else if(e.k==='iwa')v*=.3;e.kb=Math.min(3.4,Math.max(e.kb,v))}
  slowIt(e,v,T){if(e.f.boss)v*=.5;if(v>=e.slow||e.slowT<=0){e.slow=v;e.slowT=T}else if(v>e.slow-.05)e.slowT=Math.max(e.slowT,T)}
  stunIt(e,T){if(e.f.boss)T*=.25;e.stun=Math.max(e.stun,T)}
  boom(x,y,r,d,t,o={}){const L=this.near(x,y,r);for(const e of L){this.dmg(e,d,t,o);if(o.push)this.push(e,o.push);if(o.stun)this.stunIt(e,o.stun)}this.em('boom',{x,y,r,c:o.c||'puff',n:L.length});return L.length}
  proj(o){o.t=0;o.hs=this.hs;o.z=o.z===undefined?.6:o.z;this.P.push(o);return o}
  static home(S,p,dt){let e=p.tg;if(e&&(e.dead||e.gone)){let n=null;for(const q of S.near(p.x,p.y,p.re||0))if(!n||q.d>n.d)n=q;p.tg=e=n}if(e){p.tx=e.x;p.ty=e.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),v=p.sp*dt;
    if(p.turn&&p.t<1.6){const w=Math.atan2(dy,dx);let da=w-p.ang;da=Math.atan2(Math.sin(da),Math.cos(da));p.ang+=Math.max(-p.turn*dt,Math.min(p.turn*dt,da));if(l>v+.15){p.x+=Math.cos(p.ang)*v;p.y+=Math.sin(p.ang)*v;p.turn+=dt*9;return true}}else p.ang=Math.atan2(dy,dx);
    if(l<=v+.12){p.x=p.tx;p.y=p.ty;p.land(S,p,e);return false}p.x+=dx/l*v;p.y+=dy/l*v;const T0=p.l0||(p.l0=l||1);if(p.arc)p.z=.5+Math.sin(Math.PI*Math.min(1,1-l/T0))*p.arc;return p.t<5}
  shot(k,t,e,o){return this.proj({k,own:t,x:t.x,y:t.y,tg:e,tx:e.x,ty:e.y,sp:o.sp||9,ang:o.ang===undefined?Math.atan2(e.y-t.y,e.x-t.x):o.ang,turn:o.turn||0,arc:o.arc||0,re:o.re||0,z:o.z,land:o.land,upd:Sim.home})}
  static drop(S,p,dt){p.z-=p.vz*dt;if(p.z<=0){p.z=0;p.land(S,p);return false}return true}
  rain(k,x,y,t,land,o={}){return this.proj({k,own:t,x,y,z:o.z||6,vz:o.vz||11,ang:this.r()*6,land,upd:Sim.drop})}
  static line(S,p,dt){const v=p.sp*dt;p.x+=Math.cos(p.ang)*v;p.y+=Math.sin(p.ang)*v;p.go+=v;for(const e of S.near(p.x,p.y,p.wid)){if(p.seen.has(e.id))continue;p.seen.add(e.id);S.dmg(e,p.dmg,p.own);S.em('spark',{x:e.x,y:e.y})}if(p.back&&p.go>=p.len){p.back=false;p.ang+=Math.PI;p.go=0;p.seen.clear()}return p.go<p.len}
  later(d,f){this.q.push({t:this.t+d,f,hs:this.hs})}
  live(){return this.E.filter(e=>!e.dead&&e.y>-.4)}
  // ひとりずつ じゅんばんに 当てる（全体 こうげき用）
  each(n,gap,f){for(let i=0;i<n;i++)this.later(gap*i,S=>{const L=S.live();if(L.length)f(S,L[i%L.length],i)})}
  // ---- ひっさつ：種類ごとに 1本の ゲージ。同じ 子が 何人 いても 1回ずつ
  can(g){if(g.v<1)return'';if(!this.T.some(t=>t.k===g.k&&!(t.mv>0)))return'gone';if(g.kind==='rv'&&!this.F.length)return'none';if(g.kind==='hl'&&!this.T.some(t=>t.hp<t.max*.95))return'full';if((g.kind==='atk'||g.kind==='one')&&!this.live().length)return'foe';if(g.kind==='gd'&&this.gd>1)return'on';return'ok'}
  fire(g){if(this.can(g)!=='ok')return false;const t=this.T.filter(q=>q.k===g.k&&!(q.mv>0)).sort((a,b)=>b.up-a.up)[0];g.v=0;t.sa=1.2;t.a=0;g.used=(g.used||0)+1;this.em('super',{t,g});this.hs=1;SUP[t.k](this,t,this.stat(t));this.hs=0;return true}
  step(dt){
    if(this.over)return;this.t+=dt;
    if(this.wave<this.waves.length){const idle=this.wave>0&&!this.E.length&&!this.q.some(q=>q.sp);if(idle&&this.next>2)this.next=2;this.next-=dt;if(this.next<=0){const wi=this.wave++,g=this.waves[wi];this.next=this.wave<this.waves.length?this.st.gap||15:0;
      g.forEach((s,j)=>{for(let i=0;i<s.n;i++)this.q.push({t:this.t+s.del+i*s.iv,sp:1,f:()=>this.spawn(s.k,this.lanes[wi][j][i])})});
      if(this.wave>1)this.bat+=14+this.wave*4;this.em('wave',{n:this.wave,last:this.wave===this.waves.length,boss:g.find(s=>FOES[s.k].boss)})}}
    if(this.q.length){let w=0;const Q=this.q,due=[];for(const a of Q){if(a.t<=this.t)due.push(a);else Q[w++]=a}Q.length=w;for(const a of due){this.hs=a.hs||0;a.f(this)}this.hs=0}
    this.bat+=dt*INC;if(this.comboT>0&&(this.comboT-=dt)<=0)this.combo=0;if(this.gd>0)this.gd-=dt;
    for(const m of this.team)if(m.lock>0)m.lock-=dt;
    for(const f of[...this.F]){f.t+=dt;if(f.back>0&&(f.back-=dt)<=0){f.up=0;f.paid=0;if(!this.revive(f,1))f.back=1;else this.revs--}}
    for(const g of this.G){const n=this.T.filter(t=>t.k===g.k).length;if(n)g.v=Math.min(1,g.v+dt/g.sup*(this.E.length?1:.25)*(1+.15*(n-1)))}
    this.foes(dt);if(this.over)return;
    for(const t of[...this.T]){if(t.hp<=0)continue;t.a+=dt;if(t.sa>0)t.sa-=dt;if(t.hit>0)t.hit-=dt;if(t.hf>0)t.hf=Math.max(0,t.hf-dt*.6);if(t.mv>0){t.mv-=dt;continue}t.cd-=dt;ATK[t.k](this,t,dt);if(t.def.hl&&(t.hc-=dt)<=0)this.nurse(t)}
    {let w=0;const P=this.P,n=P.length;for(let i=0;i<n;i++){const p=P[i];p.t+=dt;this.hs=p.hs;if(p.upd(this,p,dt))P[w++]=p}this.hs=0;for(let i=n;i<P.length;i++)P[w++]=P[i];P.length=w}
    {let w=0;const E=this.E;for(const e of E)if(!e.dead)E[w++]=e;E.length=w}
    if(this.wave>=this.waves.length&&!this.E.length&&!this.q.some(q=>q.sp)){this.over='win';this.em('over',{win:true})}}
  // なおす子：メロディは となり みんな、ほかは いちばん けがを した 子
  nurse(t){const L=this.T.filter(q=>q.hp<q.max-.5&&(t.def.far||Math.hypot(q.x-t.x,q.y-t.y)<1.6));if(!L.length){t.hc=.25;return}t.hc=t.def.hc;const v=this.hls(t),go=q=>{this.heal(q,v/(1+.7*(q.hf||0)),t);q.hf=(q.hf||0)+1;this.em('cure',{t,to:q})};if(t.k==='orugoru')L.forEach(go);else go(L.sort((a,b)=>a.hp/a.max-b.hp/b.max)[0])}
  // 前を ふさいで いる 子。空を とぶ 子は 止まらない
  wall(e){let b=null;if(e.f.fly)return null;const w=e.f.boss?1:0,g=e.f.boss?1.05:.62+e.gapp;for(const t of this.T){if(Math.abs(t.c-e.p)>w||t.mv>0)continue;const u=t.y-e.y;if(u>-.35&&u<g&&(!b||t.y<b.y))b=t}return b}
  foes(dt){for(const e of this.E){if(e.dead)continue;e.age+=dt;if(e.hit>0)e.hit-=dt;e.bite=Math.max(0,(e.bite||0)-dt);
      if(e.kb>0){const v=Math.min(e.kb,dt*7);e.kb-=v;e.d=Math.max(0,e.d-v)}else if(e.stun>0)e.stun-=dt;else{
        let s=e.sp;if(e.slowT>0){e.slowT-=dt;s*=1-e.slow;if(e.slowT<=0)e.slow=0}
        e.w=this.wall(e);e.ac-=dt;let stop=!!e.w;
        // 遠くから なげる
        if(e.f.far&&e.y>.6){const L=this.T.filter(t=>!(t.mv>0)&&Math.abs(t.c-e.p)<=1&&t.y>e.y);let near=9;for(const t of L)if(t.c===e.p)near=Math.min(near,t.y-e.y);if(near<e.f.far)stop=true;if(e.ac<=0&&L.length&&L.some(t=>t.y-e.y<e.f.far+2)){const t=L.sort((a,b)=>(b.row-a.row)||Math.abs(a.c-e.p)-Math.abs(b.c-e.p))[0];e.ac=e.f.ac;e.bite=.3;this.em('spit',{e});this.proj({k:'yami',x:e.x,y:e.y,tx:t.x,ty:t.y,tg:t,sp:3.6,arc:.9,foe:e,upd:Sim.yami})}}
        else if(e.w&&e.ac<=0&&e.f.at){e.ac=e.f.ac;e.bite=.3;if(e.f.boss){for(const t of[...this.T])if(Math.abs(t.c-e.p)<=1&&t.y-e.y<1.6)this.wound(t,e.f.at,e.f.ty,{big:1});this.em('stomp',{x:e.x,y:e.y+.8})}else this.wound(e.w,e.f.at,e.f.ty)}
        if(e.f.slam){e.sc+=dt;if(e.sc>12&&!e.chg&&e.y>1){e.chg=3;this.em('charge',{e})}if(e.chg>0){stop=true;e.chg-=dt;if(e.chg<=0){e.chg=0;e.sc=0;this.em('slam',{e});for(const t of[...this.T])this.wound(t,e.f.slam,e.f.ty,{big:1})}}}
        if(e.f.spawn&&e.age-(e.lsp||0)>9&&e.y>.5){e.lsp=e.age;for(let i=0;i<5;i++)this.spawn(e.f.spawn,i,{d:Math.max(0,e.d-.4-i*.05)});this.em('call2',{x:e.x,y:e.y})}
        if(!stop)e.d+=s*dt}
      this.pos(e);if(e.d>=this.paths[e.p].len-.45){e.dead=e.gone=true;if(!e.f.coin){this.life-=e.f.dm||1;this.em('leak',{e,x:e.x,y:e.y,v:e.f.dm||1})}if(this.life<=0){this.life=0;this.over='lose';this.em('over',{win:false});return}}}}
  static yami(S,p,dt){const t=p.tg;if(t.hp>0){p.tx=t.x;p.ty=t.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),v=p.sp*dt;p.ang=Math.atan2(dy,dx);if(l<=v+.1){if(t.hp>0)S.wound(t,p.foe.f.at,p.foe.f.ty);S.em('splat',{x:p.tx,y:p.ty});return false}p.x+=dx/l*v;p.y+=dy/l*v;const T0=p.l0||(p.l0=l);p.z=.45+Math.sin(Math.PI*Math.min(1,1-l/T0))*p.arc;return p.t<6}
  get stars(){return this.life>=this.maxLife?3:this.life>=this.maxLife*.5?2:1}
}
const aim=(t,e)=>{t.ang=Math.atan2(e.y-t.y,e.x-t.x)};
// まい回の こうげき。cd が 0 に なったら うつ
const every=f=>(S,t)=>{if(t.cd>0)return;const e=S.aimAt(t);if(!e){t.cd=.08;return}t.cd=t.def.cd;t.a=0;aim(t,e);S.em('atk',{t});f(S,t,e,S.stat(t))};
const plane=(S,t,e,d,a)=>S.shot('plane',t,e,{sp:6.5,turn:5,ang:a,re:3,z:.9,land:(S,p,e)=>{if(e)S.dmg(e,d,t);S.em('spark',{x:p.x,y:p.y})}});
const block=(S,t,e,d)=>S.shot('block',t,e,{sp:9,arc:.6,re:1,land:(S,p,e)=>{if(e)S.dmg(e,d,t);S.em('spark',{x:p.x,y:p.y})}});
const ATK={
 tsumiki:every((S,t,e,d)=>{block(S,t,e,d);if(t.up>2){const L=S.reach(t);S.later(.09,S=>block(S,t,L[S.r()*L.length|0],d))}}),
 ahiru:every((S,t,e,d)=>{for(const q of S.reach(t)){S.dmg(q,d,t);S.slowIt(q,.3+.04*t.up,1)}S.em('water',{t})}),
 taiko:every((S,t,e,d)=>{for(const q of S.reach(t))S.dmg(q,d,t);S.em('pulse',{x:t.x,y:t.y,r:t.def.rg,c:'drum'})}),
 orugoru(S,t){if(t.cd>0)return;t.cd=t.def.cd;const L=S.reach(t);if(!L.length)return;t.a=0;for(const e of L){S.dmg(e,S.stat(t),t);S.slowIt(e,.28+.03*t.up,.7)}S.em('dance',{t})},
 bikkuri:every((S,t,e,d)=>{S.later(.12,S=>{for(const q of S.near(e.x,e.y,.45)){S.dmg(q,d,t);S.push(q,.45)}S.em('punch',{x:e.x,y:e.y,t})});t.hx=e.x;t.hy=e.y}),
 robo(S,t,dt){if(t.bm>0){t.bm-=dt;t.tk=(t.tk||0)-dt;if(t.tk<=0){t.tk=.14;for(const e of S.reach(t))S.dmg(e,S.stat(t),t,{pierce:1})}t.beam=t.bm>0?{a:-Math.PI/2,l:t.def.rg,w:.2+.03*t.up}:null;return}if(t.cd>0)return;const e=S.aimAt(t);if(!e){t.cd=.1;return}t.cd=t.def.cd;t.a=0;t.ang=-Math.PI/2;t.bm=1.1;t.tk=0;S.em('atk',{t})},
 king:every((S,t,e,d)=>S.later(.28,S=>{if(t.hp<=0)return;for(const q of S.reach(t)){S.dmg(q,d,t);S.stunIt(q,.45)}S.em('pulse',{x:t.x,y:t.y,r:t.def.rg,c:'gold',big:1})})),
 kendama:every((S,t,e,d)=>{t.ang=-Math.PI/2;S.proj({k:'ball',own:t,x:t.x,y:t.y,ang:t.ang,sp:9,len:t.def.rg,go:0,wid:.34,dmg:d,back:true,seen:new Set(),upd:Sim.line})}),
 hikouki:every((S,t,e,d)=>{const L=S.reach(t).sort((a,b)=>b.y-a.y),n=3+(t.up>1)+(t.up>3);for(let i=0;i<n;i++)plane(S,t,L[i%Math.min(L.length,4)],d,t.ang+(i-(n-1)/2)*.9)}),
 roketto:every((S,t,e,d)=>S.shot('rocket',t,e,{sp:6,arc:1.5,re:2,land:(S,p)=>S.boom(p.x,p.y,.85+.06*t.up,d,t,{c:'fire'})})),
 shabon:every((S,t,e,d)=>S.shot('bubble',t,e,{sp:5,z:.7,re:1.2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.6+.06*t.up)){S.stunIt(q,1);q.bub=1;S.later(1,S=>{if(!q.dead)S.dmg(q,d,t)})}S.em('bubble',{x:p.x,y:p.y,r:.7});S.later(1,S=>S.em('pop',{x:p.x,y:p.y,r:.7}))}})),
 usagi:every((S,t,e,d)=>S.shot('magic',t,e,{sp:8,arc:.3,re:2,land:(S,p)=>S.boom(p.x,p.y,.6,d,t,{c:'star'})}))
};
const guard=S=>{S.gd=GDT;S.em('guard',{})};
const SUP={
 tsumiki(S,t,d){const n=Math.max(22,S.live().length*2);S.each(Math.min(n,60),.035,(S,e)=>S.rain('block',e.x+(S.r()-.5)*.3,e.y+(S.r()-.5)*.3,t,(S,p)=>S.boom(p.x,p.y,.45,d*1.1,t,{c:'dust'})))},
 ahiru(S,t,d){S.em('wash',{});S.later(.35,S=>{for(const e of S.live()){S.dmg(e,d*7,t);S.push(e,2);S.slowIt(e,.5,3)}})},
 taiko(S){guard(S)},
 robo(S){guard(S)},
 orugoru(S,t){for(const q of[...S.T]){S.heal(q,q.max*.5,t);S.em('cure',{t,to:q,all:1})}S.em('healall',{})},
 shabon(S,t){for(const q of[...S.T]){S.heal(q,q.max*.4,t);S.em('cure',{t,to:q,all:1})}S.em('healall',{});for(const e of S.live()){S.stunIt(e,1.6);e.bub=1.6}},
 usagi(S){const L=S.F.slice().sort((a,b)=>a.t-b.t).slice(0,REV_N);L.forEach((f,i)=>S.later(.25+i*.3,S=>{if(S.F.includes(f))S.revive(f)}))},
 bikkuri(S,t,d){const e=S.live().sort((a,b)=>b.y-a.y)[0];S.later(.3,S=>{for(const q of S.near(e.x,e.y,1.5)){S.dmg(q,d*8,t);S.push(q,2.4);S.stunIt(q,.8)}S.em('punch',{x:e.x,y:e.y,t,big:1})})},
 kendama(S,t,d){const e=S.live().sort((a,b)=>b.y-a.y)[0],n=4;let cx=e.x,cy=e.y;for(let i=0;i<n;i++)S.proj({k:'ball',own:t,x:cx,y:cy,z:.5,big:1,tk:0,ph:i*Math.PI*2/n,upd(S,p,dt){if(!i){const q=S.live().sort((a,b)=>b.y-a.y)[0];if(q){cx+=(q.x-cx)*dt*2;cy+=(q.y-cy)*dt*2}}const R=Math.min(1,p.t*2)*1.5*Math.min(1,(4-p.t)*2),a=p.ph+p.t*7;p.x=cx+Math.cos(a)*R;p.y=cy+Math.sin(a)*R;p.tk-=dt;if(p.tk<=0){p.tk=.12;for(const e of S.near(p.x,p.y,.7)){S.dmg(e,d*.36,t);S.em('spark',{x:e.x,y:e.y})}}return p.t<4}})},
 hikouki(S,t,d){const n=Math.min(60,Math.max(24,S.live().length*2.5|0));S.each(n,.035,(S,e,i)=>plane(S,t,e,d*1.1,i*.7))},
 roketto(S,t,d){const n=Math.min(26,Math.max(12,S.live().length));S.each(n,.09,(S,e,i)=>S.shot('rocket',t,e,{sp:7.5,arc:2.6,re:3,land:(S,p)=>S.boom(p.x,p.y,.9,d*.9,t,{c:i%2?'fire':'star'})}))},
 king(S,t,d){for(let i=0;i<3;i++)S.later(.4+i*.7,S=>{for(const e of S.live()){S.dmg(e,d*1.1,t);S.stunIt(e,.7);S.push(e,.4)}t.a=0;S.em('pulse',{x:3.5,y:4,r:7,c:'gold',big:2})})}
};
if(typeof module!=='undefined')module.exports={Sim,mkPath,padsOf};
