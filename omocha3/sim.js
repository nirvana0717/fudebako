// たたかいの 中身（5つの 列・手前 3だん）。絵も 音も 出さない（ev に できごとを 入れて、view.js が 絵にする）。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
// 列：奥から 手前へ。となりの 列へ うつる 所も ある。まがり角の ならび → 0.1マスごとの 点
function mkPath(c){
  const pts=[],R=.42,P=c.map(([x,y])=>[x+.5,y+.5]);const raw=[];
  for(let i=0;i<P.length;i++){const p=P[i];if(i===0||i===P.length-1){raw.push(p);continue}
    const a=P[i-1],b=P[i+1],la=Math.hypot(p[0]-a[0],p[1]-a[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]);const u=[(p[0]-a[0])/la,(p[1]-a[1])/la],v=[(b[0]-p[0])/lb,(b[1]-p[1])/lb];
    for(let k=0;k<=6;k++){const t=k/6,q=1-t,A=[p[0]-u[0]*R,p[1]-u[1]*R],B=[p[0]+v[0]*R,p[1]+v[1]*R];raw.push([q*q*A[0]+2*q*t*p[0]+t*t*B[0],q*q*A[1]+2*q*t*p[1]+t*t*B[1]])}}
  let L=0,seg=[0];for(let i=1;i<raw.length;i++){L+=Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]);seg.push(L)}
  const N=Math.ceil(L/.1);let j=1;for(let i=0;i<=N;i++){const d=L*i/N;while(j<seg.length-1&&seg[j]<d)j++;const t=(d-seg[j-1])/((seg[j]-seg[j-1])||1);pts.push([raw[j-1][0]+(raw[j][0]-raw[j-1][0])*t,raw[j-1][1]+(raw[j][1]-raw[j-1][1])*t])}
  return{pts,len:L,at(d,out){const f=Math.max(0,Math.min(N,d/L*N)),i=Math.min(N-1,f|0),t=f-i,a=pts[i],b=pts[i+1];out=out||{};out.x=a[0]+(b[0]-a[0])*t;out.y=a[1]+(b[1]-a[1])*t;let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;out.dx=dx/l;out.dy=dy/l;return out},
    near(x,y){let bi=0,bd=1e9;for(let i=0;i<=N;i++){const e=(pts[i][0]-x)**2+(pts[i][1]-y)**2;if(e<bd){bd=e;bi=i}}return{d:bi/N*L,dist:Math.sqrt(bd)}}}}
const padsOf=m=>{const o=[];m.D.forEach((r,y)=>r.forEach((c,x)=>o.push([LX+x+.5,RY+y+.5,c==='*'?1:0,c==='x'?1:0])));return o};
// おわらない 夜：なみを その場で 足していく。5なみごとに ぬし
const endWave=(S,i)=>{const r=S.r,al=['moya','chibi','hayate','kabuto','fuwa','pon','okori','iyashi','yurari','gaba','nemuri','iwa','awawa','kani','mogu','ouen','nagare','donyo'].slice(0,Math.min(18,3+(i*.7|0)));const g=[],n=Math.min(4,2+(i>4)+(i>11)),bud=Math.min(50,10+i*1.9);let del=0;for(let j=0;j<n;j++){const k=al[r()*al.length|0],f=FOES[k],c=Math.max(1,Math.round(bud/n/f.w)),iv=Math.min(f.iv,7/c);g.push({k,n:c,iv,del,ln:c<7&&r()<.3?[r()*5|0]:null});del+=1.2+c*iv*.3}if(i%5===4)g.push({k:'boss'+(1+((i/5|0)%9)),n:1,iv:1,del:2,ln:[2]});if(i%4===2)g.push({k:'kin',n:1+(i>>3),iv:1.4,del:3.5,ln:null});return g};
class Sim{
  // team=つれて いく サブ、mains=さいしょから いる メイン
  constructor(st,team,o={}){this.endless=!!o.endless;this.st=st;this.team=team;this.r=mkRng(o.seed||Math.random()*1e9|0);this.lr=mkRng((o.wseed||1)*977+st.i*131+17);for(let i=0;i<9;i++)this.lr();
    this.paths=st.map.p.map(p=>p&&mkPath(p));this.pads=padsOf(st.map);this.ty=this.endless||st.i>=TY_AT;this.waves=o.waves||(this.endless?[]:st.W);this.lanes=[];
    this.E=[];this.T=[];this.P=[];this.F=[];this.ev=[];this.q=[];this.t=0;this.bat=o.bat||st.bat||170;this.life=this.maxLife=10;this.wave=0;this.next=o.first===undefined?6:o.first;this.kills=0;this.coins=0;this.combo=0;this.comboT=0;this.best=0;this.over=null;this.id=1;this.gd=0;this.log={};this.heals={};this.falls=0;this.revs=0;this.taken={};this.hs=0;this.hl=[];this.stopT=0;this.links=[];this.lk0={};
    this.team.forEach(m=>m.lock=0);this.G=[];
    for(const m of o.mains||[]){this.addG(m,1);this.home(m,o.at)}this.team.forEach((m,i)=>this.addG(m,0,i));if(this.endless)while(this.waves.length<3)this.waves.push(endWave(this,this.waves.length))}
  em(k,o){if(this.ev.length<400){o=o||{};o.k=k;this.ev.push(o)}}
  // なみの 列わりを きめる：書いて ない 時は 5つの 列を まぜて じゅんばんに
  lane(w){return this.lanes[w]||(this.lanes[w]=this.waves[w].map(g=>{const op=[0,1,2,3,4].filter(v=>this.paths[v]),L=(g.ln?g.ln.filter(v=>this.paths[v]):op.map(v=>[this.lr(),v]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]));if(!L.length)L.push(op[0]);return Array.from({length:g.n},(_,i)=>L[i%L.length])}))}
  addG(m,main,i){const d=formOf(m.k,m.rk);this.G.push({k:m.k,m:main,i,v:.25,kind:d.sk,sup:d.sup})}
  stat(t){return t.def.dmg*t.mul*UPM[t.up]*(t.au||1)*(t.hi?HIX:1)*(t.pr?PAIRX:1)}
  mhp(t){return Math.round(hpOf(t.mem)*UPH[t.up])}
  dfs(t){return dfOf(t.mem)*UPD[t.up]}
  hls(t){return hlOf(t.mem)*UPM[t.up]**.6}
  rng(t){return t.def.rg+(t.hi?.6:0)}
  upCost(t){return t.up>=MAXUP?0:Math.round(t.def.cost*UPC[t.up+1]/5)*5}
  cost(s){const m=this.team[s];return Math.round(TOY[m.k].cost*(m.fav?.8:1)*(1+COPY*this.count(s))/5)*5}
  count(s){let n=0;for(const t of this.T)if(t.s===s)n++;return n}
  at(p){return this.T.find(t=>t.pad===p)}
  ok(p){return!!this.pads[p]&&!this.pads[p][3]}
  free(){let n=0;for(let p=0;p<this.pads.length;p++)if(this.ok(p)&&!this.at(p))n++;return n}
  // メインは さいしょから いる。やくわりに 合う だんへ
  home(m,at){const D=formOf(m.k,m.rk),row=D.ro==='u'?0:D.ro==='s'?1:2,want=[2,1,3,0,4];let b=at&&at[m.k]!==undefined?at[m.k]:-1;if(b<0||this.at(b)||!this.ok(b))b=-1;if(b<0)for(const r of[row,1,2,0]){for(const c of want)if(b<0&&this.ok(r*NL+c)&&!this.at(r*NL+c))b=r*NL+c;if(b>=0)break}return this.put(m,-1,b)}
  // サブは 同じ 子でも 何人でも。おく たびに でんちが 少し ふえる
  place(s,p){const m=this.team[s];if(!m||m.lock>0)return null;const c=this.cost(s);if(this.bat<c||!this.ok(p)||this.at(p))return null;this.bat-=c;const i=this.F.findIndex(f=>f.s===s);if(i>=0)this.F.splice(i,1);const t=this.put(m,s,p);t.paid=c;return t}
  put(m,s,p,up=0){const rk=m.rk||TOY[m.k].r;const t={id:this.id++,s,m:s<0?1:0,k:m.k,mem:m,def:formOf(m.k,rk),up,rk,mul:powOf(m),cd:.25,hc:1,ang:-Math.PI/2,a:9,sa:0,mv:0,n:0,au:0,pr:0,paid:0,hit:0,dn:0,hn:0,sleep:0};t.hp=t.max=this.mhp(t);this.sit(t,p);this.T.push(t);this.link();this.em('place',{t});return t}
  sit(t,p){const[x,y,hi]=this.pads[p];t.pad=p;t.x=x;t.y=y;t.hi=hi;t.c=p%NL;t.row=p/NL|0;t.beam=null;t.bm=0}
  // 動かす：だれか いたら 入れかわる
  move(t,p){if(!this.ok(p)||t.pad===p||t.mv>0||t.sleep>0)return false;const o=this.at(p),a=t.pad;if(o&&(o.mv>0||o.sleep>0))return false;const go=(t,p)=>{t.fx=t.x;t.fy=t.y;this.sit(t,p);t.mv=t.mv0=.6;this.em('move',{t})};go(t,p);if(o)go(o,a);this.link();return true}
  // メインの となりの サブと、なかよしコンビ
  link(){this.links=[];const M=this.T.filter(t=>t.m);for(const t of this.T){t.au=0;t.pr=0;if(!t.m)for(const m of M)if(Math.hypot(m.x-t.x,m.y-t.y)<AURA)t.au=Math.max(t.au,AURAX+AURAU*m.up)}
    for(const[a,b,n]of PAIRS){const L=this.T.filter(t=>t.k===a),R=this.T.filter(t=>t.k===b);for(const A of L){let B=null,bd=AURA;for(const q of R){const d=Math.hypot(A.x-q.x,A.y-q.y);if(d<bd&&!q.pr||d<bd&&!B){bd=d;B=q}}if(!B)continue;A.pr=B.pr=1;this.links.push([A,B,n]);const id=a+b;if(!this.lk0[id]){this.lk0[id]=1;this.em('pair',{a:A,b:B,n})}}}}
  upgrade(t){const c=this.upCost(t);if(!c||this.bat<c)return false;this.bat-=c;t.up++;const o=t.max;t.max=this.mhp(t);t.hp+=t.max-o;t.paid+=c;if(t.m)this.link();this.em('up',{t});return true}
  // サブを かえす：使った でんちが 半分まで もどる
  back(t){return Math.round(t.paid*.5*(t.hp/t.max)/5)*5}
  remove(t){if(t.m||t.mv>0)return false;const v=this.back(t);this.bat+=v;this.T=this.T.filter(q=>q!==t);this.P=this.P.filter(p=>p.own!==t);this.link();this.em('back',{t,v});return true}
  wake(t){if(t.sleep>0){t.sleep=0;this.em('wake',{t});return true}return false}
  callWave(){if(this.wave>=this.waves.length||this.next<=0)return 0;const b=Math.round(this.next*2.2);this.bat+=b;this.next=0;this.em('call',{v:b});return b}
  // ---- なかまの HP
  // あくむから 受ける：タイプの 相性 → 防御力 → みんなの 守り。e＝なぐって きた てき
  wound(t,v,ty,o={},e){if(t.hp<=0||!this.T.includes(t))return;v*=this.endless?this.ea:this.st.a;if(this.ty&&ty!==undefined)v*=beats(t.def.ty,ty)?TGUARD:beats(ty,t.def.ty)?TWEAK:1;v=Math.max(v*.25,v-this.dfs(t));if(this.gd>0)v*=GDM;v=Math.max(1,v);t.hp-=v;t.hit=.18;t.dn+=v;this.taken[t.k]=(this.taken[t.k]||0)+v;this.em('ouch',{t,big:o.big});
    if(e&&!e.dead){if(t.k==='koma'){this.dmg(e,this.stat(t)*.7,t);this.em('spark',{x:e.x,y:e.y})}if(this.gd>0&&this.gk){this.push(e,.7)}}if(t.hp<=0)this.fall(t)}
  fall(t){t.hp=0;this.falls++;this.T=this.T.filter(q=>q!==t);const f={k:t.k,s:t.s,m:t.m,up:t.up,pad:t.pad,mem:t.mem,paid:t.paid,x:t.x,y:t.y,t:0};this.F.push(f);if(t.m)f.back=HOME_T;else{this.team[t.s].lock=LOCK_T;const L=this.F.filter(q=>!q.m);if(L.length>6)this.F.splice(this.F.indexOf(L[0]),1)}this.link();this.em('fall',{t})}
  // なおす 子が 何人も 同じ 子を なおすと、少しずつ 効きが へる
  heal(t,v,by){const h=Math.min(v,t.max-t.hp);if(h<=0)return 0;t.hp+=h;t.hn+=h;if(by)this.heals[by.k]=(this.heals[by.k]||0)+h;return h}
  // ふっかつ：元の マスへ。だれか いたら 同じ 列の あき、なければ いちばん 近い あき
  revive(f,hp=.6){let p=f.pad;if(this.at(p)){const X=this.pads[p],L=this.pads.map(([x,y],i)=>[Math.abs(x-X[0])*1.5+Math.abs(y-X[1]),i]).filter(([,i])=>this.ok(i)&&!this.at(i)).sort((a,b)=>a[0]-b[0]);if(!L.length)return null;p=L[0][1]}this.F.splice(this.F.indexOf(f),1);const t=this.put(f.mem,f.s,p,f.up);t.paid=f.paid;t.hp=t.max*hp;this.revs++;this.em('rev',{t});return t}
  // ---- てき。e.p＝どの 道から 来たか、e.c＝いま いる 列
  zone(e){const y=Math.floor(e.y);return y>=0&&y<RY&&e.c>=0&&e.c<NL?this.st.map.F[y][e.c]:'#'}
  spawn(k,path,o={}){const f=FOES[k];if(!this.paths[path])path=this.paths.findIndex(p=>p);const hp=f.hp*(this.endless?this.eh*(f.boss?.8:1):this.st.h*(f.boss?1:1+.06*this.wave))*(o.m||1);const e={id:this.id++,k,f,p:path,d:o.d===undefined?-.2-this.r()*.3:o.d,off:f.boss?0:(this.r()*2-1)*.24,hp,max:hp,sp:f.sp*(.94+this.r()*.12),slow:0,slowT:0,stun:0,burn:0,burnT:0,kb:0,sh:f.sh||0,dg:this.r()*3,x:0,y:0,dx:0,dy:1,age:this.r()*6,hit:0,r:f.r,ac:.5,hc:0,ct:0,sc:0,un:0,dead:false,gapp:this.r()*.22};this.pos(e);this.E.push(e);return e}
  pos(e){this.paths[e.p].at(e.d,e);e.c=Math.max(0,Math.min(NL-1,Math.round(e.x-LX-.5)));e.x-=e.dy*-e.off;e.y+=e.dx*e.off}
  near(x,y,r,air=true){const o=[];for(const e of this.E){if(e.dead||e.hid||!air&&e.f.fly)continue;const dx=e.x-x,dy=e.y-y,q=r+e.r*.6;if(dx*dx+dy*dy<=q*q)o.push(e)}return o}
  // t の 手が とどく てき。いちばん 手前まで 来た 子から
  reach(t,o2={}){const o=[],rg=this.rng(t)+(o2.rg||0),ln=t.def.ln+(o2.ln||0);for(const e of this.E){if(e.dead||e.hid||e.y<-.1)continue;if(t.def.ar){const dx=e.x-t.x,dy=e.y-t.y,q=rg+e.r*.6;if(dx*dx+dy*dy<=q*q)o.push(e);continue}if(Math.abs(e.c-t.c)>ln+(e.f.boss?1:0))continue;const u=t.y-e.y;if(u>-.9&&u<rg+e.r*.5)o.push(e)}return o}
  aimAt(t){let b=null,bv=-9;for(const e of this.reach(t)){const v=e.y+(this.ty&&beats(t.def.ty,e.f.ty)?.35:0)+(e.f.heal||e.f.cheer?.5:0);if(v>bv){bv=v;b=e}}return b}
  // 数字：0 ふつう・1 よく 効いた・2 ひっさつ・3 効きにくい・4 もえている（3と 同じ 小さい 字）
  hurt(e,v,t,m){const k=this.hs?2:m>1?1:m<1||!t?3:0;if(!e.dn)e.dn=[0,0,0,0];e.dn[k]+=v;if(!e.dq){e.dq=1;this.hl.push(e)}}
  dmg(e,v,t,o={}){if(e.dead||e.hid&&t)return;
    if(e.sh>0&&t&&!o.pierce){if(this.t-(e.shT||-1)<.05)return;e.shT=this.t;if(--e.sh<=0)this.em('pop',{x:e.x,y:e.y,r:.6});else this.em('spark',{x:e.x,y:e.y});return}
    const m=t&&this.ty?tyMul(t.def.ty,e.f.ty):1;v*=m;if(t&&t.k==='kaiju'&&t.rk>2){o={pierce:1};if(e.f.boss)v*=1.4}const ar=(e.f.ar||0)*(this.endless?this.ea:this.st.a)*.5;if(ar&&!o.pierce)v=Math.max(v*.35,v-ar);if(this.stopT>0)v*=1.2;
    this.hurt(e,v,t,m);v=Math.min(v,e.hp+.01);e.hp-=v;e.hit=.12;if(t)this.log[t.k]=(this.log[t.k]||0)+v;if(e.hp<=0)this.kill(e)}
  kill(e){if(e.f.revive&&!e.rv){e.rv=1;e.hp=e.max*(e.f.boss?.4:.5);e.stun=Math.max(e.stun,e.f.boss?1.6:.9);this.em('revive',{x:e.x,y:e.y,e});return}
    e.dead=true;this.kills++;this.combo++;this.comboT=1.1;if(this.combo>this.best)this.best=this.combo;this.bat+=e.f.b;const c=e.f.coin||(e.f.boss?60:this.r()<.1?1+(this.r()*3|0):0);this.coins+=c;this.em('die',{e,c,x:e.x,y:e.y});if(e.f.split)for(let i=0;i<e.f.split;i++)this.spawn('chibi',e.p,{d:Math.max(0,e.d-.3+i*.16)})}
  push(e,v){if(e.f.firm||e.hid)return;if(this.st.world===3)v*=1.5;if(e.f.boss)v*=.08;else if(e.k==='iwa'||e.k==='donyo')v*=.3;e.kb=Math.min(3.4,Math.max(e.kb,v))}
  slowIt(e,v,T){if(e.f.firm||e.hid)return;if(e.f.boss)v*=.5;if(v>=e.slow||e.slowT<=0){e.slow=v;e.slowT=T}else if(v>e.slow-.05)e.slowT=Math.max(e.slowT,T)}
  stunIt(e,T){if(e.f.firm||e.hid)return;if(e.f.boss)T*=.25;e.stun=Math.max(e.stun,T)}
  burnIt(e,v,T=2.2){e.burn=e.burnT>0?Math.max(e.burn,v):v;e.burnT=T}
  boom(x,y,r,d,t,o={}){const L=this.near(x,y,r);for(const e of L){this.dmg(e,d,t,o);if(o.push)this.push(e,o.push);if(o.stun)this.stunIt(e,o.stun);if(o.burn)this.burnIt(e,o.burn)}this.em('boom',{x,y,r,c:o.c||'puff',n:L.length});return L.length}
  proj(o){o.t=0;o.hs=this.hs;o.z=o.z===undefined?.6:o.z;this.P.push(o);return o}
  static home(S,p,dt){let e=p.tg;if(e&&(e.dead||e.gone)){let n=null;for(const q of S.near(p.x,p.y,p.re||0))if(!n||q.d>n.d)n=q;p.tg=e=n}if(e){p.tx=e.x;p.ty=e.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),v=p.sp*dt;
    if(p.turn&&p.t<1.6){const w=Math.atan2(dy,dx);let da=w-p.ang;da=Math.atan2(Math.sin(da),Math.cos(da));p.ang+=Math.max(-p.turn*dt,Math.min(p.turn*dt,da));if(l>v+.15){p.x+=Math.cos(p.ang)*v;p.y+=Math.sin(p.ang)*v;p.turn+=dt*9;return true}}else p.ang=Math.atan2(dy,dx);
    if(l<=v+.12){p.x=p.tx;p.y=p.ty;p.land(S,p,e);return false}p.x+=dx/l*v;p.y+=dy/l*v;const T0=p.l0||(p.l0=l||1);if(p.arc)p.z=.5+Math.sin(Math.PI*Math.min(1,1-l/T0))*p.arc;return p.t<5}
  shot(k,t,e,o){return this.proj({k,own:t,x:t.x,y:t.y,tg:e,tx:e.x,ty:e.y,sp:o.sp||9,ang:o.ang===undefined?Math.atan2(e.y-t.y,e.x-t.x):o.ang,turn:o.turn||0,arc:o.arc||0,re:o.re||0,z:o.z,land:o.land,upd:Sim.home})}
  static drop(S,p,dt){p.z-=p.vz*dt;if(p.z<=0){p.z=0;p.land(S,p);return false}return true}
  rain(k,x,y,t,land,o={}){return this.proj({k,own:t,x,y,z:o.z||6,vz:o.vz||11,ang:this.r()*6,land,upd:Sim.drop})}
  static line(S,p,dt){const v=p.sp*dt;p.x+=Math.cos(p.ang)*v;p.y+=Math.sin(p.ang)*v;p.go+=v;for(const e of S.near(p.x,p.y,p.wid)){if(p.seen.has(e.id))continue;p.seen.add(e.id);S.dmg(e,p.dmg,p.own,{pierce:p.prc});if(p.push)S.push(e,p.push);S.em('spark',{x:e.x,y:e.y})}if(p.back&&p.go>=p.len){p.back=false;p.ang+=Math.PI;p.go=0;p.seen.clear()}return p.go<p.len&&p.y>-1.2}
  // 列 c を 手前から 奥へ まっすぐ 進む もの（へいたい・きかんしゃ・パンチ）
  run(k,t,c,y,d,o={}){return this.proj({k,own:t,x:LX+c+.5+(o.off||0),y,z:o.z||.3,ang:-Math.PI/2,sp:o.sp||7,len:o.len||12,go:0,wid:o.wid||.45,dmg:d,push:o.push||0,prc:o.prc,big:o.big,n:o.n||0,seen:o.seen||new Set(),upd:Sim.line})}
  later(d,f){this.q.push({t:this.t+d,f,hs:this.hs})}
  live(){return this.E.filter(e=>!e.dead&&!e.hid&&e.y>-.4)}
  // ひとりずつ じゅんばんに 当てる（全体 こうげき用）
  each(n,gap,f){for(let i=0;i<n;i++)this.later(gap*i,S=>{const L=S.live();if(L.length)f(S,L[i%L.length],i)})}
  // ---- ひっさつ：種類ごとに 1本の ゲージ。同じ 子が 何人 いても 1回ずつ
  can(g){if(g.v<1)return'';const L=this.T.filter(t=>t.k===g.k&&!(t.mv>0));if(!L.length)return'gone';if(L.every(t=>t.sleep>0))return'sleep';if(g.kind==='rv'&&!this.F.length)return'none';if(g.kind==='hl'&&!this.T.some(t=>t.hp<t.max*.95))return'full';if((g.kind==='atk'||g.kind==='one')&&!this.live().length)return'foe';if(g.kind==='gd'&&this.gd>1)return'on';return'ok'}
  fire(g){if(this.can(g)!=='ok')return false;const t=this.T.filter(q=>q.k===g.k&&!(q.mv>0)&&!(q.sleep>0)).sort((a,b)=>b.up-a.up)[0];g.v=0;t.sa=1.2;t.a=0;g.used=(g.used||0)+1;this.em('super',{t,g});this.hs=1;SUP[t.k](this,t,this.stat(t));this.hs=0;return true}
  step(dt){
    if(this.over)return;this.t+=dt;
    if(this.endless){this.eh=EH0*Math.pow(EHG,this.wave);this.ea=EA0*Math.pow(EAG,this.wave);if(this.wave>=this.waves.length-2)this.waves.push(endWave(this,this.waves.length))}
    if(this.wave<this.waves.length){const idle=this.wave>0&&!this.E.length&&!this.q.some(q=>q.sp);if(idle&&this.next>2)this.next=2;this.next-=dt;if(this.next<=0){const wi=this.wave,g=this.waves[wi],LN=this.lane(wi);this.wave++;this.next=this.wave<this.waves.length?this.st.gap||15:0;
      g.forEach((s,j)=>{for(let i=0;i<s.n;i++)this.q.push({t:this.t+s.del+i*s.iv,sp:1,f:()=>this.spawn(s.k,LN[j][i])})});
      if(this.wave>1){this.bat+=14+Math.min(12,this.wave)*4;if(this.life<this.maxLife&&this.T.some(t=>t.k==='hajime'&&t.rk>2)){this.life++;this.em('moon',{})}}this.em('wave',{n:this.wave,last:this.wave===this.waves.length,boss:g.find(s=>FOES[s.k].boss)})}}
    if(this.q.length){let w=0;const Q=this.q,due=[];for(const a of Q){if(a.t<=this.t)due.push(a);else Q[w++]=a}Q.length=w;for(const a of due){this.hs=a.hs||0;a.f(this)}this.hs=0}
    this.bat+=dt*INC;if(this.comboT>0&&(this.comboT-=dt)<=0)this.combo=0;if(this.gd>0&&(this.gd-=dt)<=0)this.gk=0;if(this.stopT>0)this.stopT-=dt;
    for(const m of this.team)if(m.lock>0)m.lock-=dt;
    for(const f of[...this.F]){f.t+=dt;if(f.back>0&&(f.back-=dt)<=0){f.up=0;f.paid=0;if(!this.revive(f,1))f.back=1;else this.revs--}}
    for(const g of this.G){const n=this.T.filter(t=>t.k===g.k).length;if(n)g.v=Math.min(1,g.v+dt/g.sup*(this.E.length?1:.25)*(1+.15*(n-1)))}
    this.foes(dt);if(this.over)return;
    const mk=this.T.filter(t=>t.k==='taiko'&&t.rk>2&&!(t.sleep>0)&&!(t.mv>0));
    for(const t of[...this.T]){if(t.hp<=0)continue;t.a+=dt;if(t.sa>0)t.sa-=dt;if(t.hit>0)t.hit-=dt;if(t.hf>0)t.hf=Math.max(0,t.hf-dt*.6);if(t.sleep>0){t.sleep-=dt;continue}if(t.mv>0){t.mv-=dt;continue}t.bf=mk.some(m=>m!==t&&Math.hypot(m.x-t.x,m.y-t.y)<AURA)?1:0;const q=dt*(t.bf?1.3:1);t.cd-=q;ATK[t.k](this,t,q);if(t.def.hl&&(t.hc-=q)<=0)this.nurse(t)}
    {let w=0;const P=this.P,n=P.length;for(let i=0;i<n;i++){const p=P[i];p.t+=dt;this.hs=p.hs;if(p.upd(this,p,dt))P[w++]=p}this.hs=0;for(let i=n;i<P.length;i++)P[w++]=P[i];P.length=w}
    {let w=0;const E=this.E;for(const e of E)if(!e.dead)E[w++]=e;E.length=w}
    if(this.wave>=this.waves.length&&!this.E.length&&!this.q.some(q=>q.sp)){this.over='win';this.em('over',{win:true})}}
  // なおす子：メロディ・ミミは となり みんな（育つと どこでも）、ステラは みんな、ほかは いちばん けがを した 子
  nurse(t){const all=t.k==='orugoru'||t.k==='hajime'||t.k==='planet',L=this.T.filter(q=>q.hp<q.max-.5&&(t.def.far||Math.hypot(q.x-t.x,q.y-t.y)<1.6));if(!L.length){t.hc=.25;return}t.hc=t.def.hc;const v=this.hls(t),go=(q,m=1)=>{this.heal(q,v*m/(1+.7*(q.hf||0)),t);q.hf=(q.hf||0)+(all?.6:1);this.em('cure',{t,to:q})};if(all)L.forEach(q=>go(q,t.k!=='planet'&&t.def.far&&Math.hypot(q.x-t.x,q.y-t.y)>1.6?.5:1));else L.sort((a,b)=>a.hp/a.max-b.hp/b.max).slice(0,t.k==='shabon'&&t.rk>2?2:1).forEach(q=>go(q))}
  // 前を ふさいで いる 子。空を とぶ 子は 止まらない
  wall(e){let b=null;if(e.f.fly||e.y<RY-1.6)return null;const w=e.f.boss?1:0,g=e.f.boss?1.05:.62+e.gapp;for(const t of this.T){if(Math.abs(t.c-e.c)>w||t.mv>0)continue;const u=t.y-e.y;if(u>-.35&&u<g&&(!b||t.y<b.y))b=t}return b}
  // ぬしの 大わざ：kind ごとに ねらいが ちがう
  aims(e){const k=e.uk,L=this.T.filter(t=>!(t.mv>0));return k==='fire'?L.filter(t=>e.ul.includes(t.c)):k==='back'?L.filter(t=>t.row===2):L}
  ult(e){this.em('slam',{e,u:e.uk});const L=this.aims(e);if(e.uk==='sleep'){L.sort(()=>this.r()-.5).slice(0,Math.ceil(L.length*.6)).forEach(t=>{this.wound(t,e.f.slam*.45,e.f.ty,{big:1});if(t.hp>0&&this.gd<=0){t.sleep=5;t.beam=null;t.bm=0;this.em('sleep',{t,x:e.x,y:e.y})}})}else for(const t of L)this.wound(t,e.f.slam*(e.uk==='all'?1:e.uk==='fire'?1.55:1.3),e.f.ty,{big:1})}
  foes(dt){const wrg=1.6;for(const e of this.E){if(e.dead)continue;e.age+=dt;if(e.hit>0)e.hit-=dt;e.bite=Math.max(0,(e.bite||0)-dt);if(e.burnT>0){e.burnT-=dt;this.dmg(e,e.burn*dt,null,{pierce:1});if(e.dead)continue}
      const stp=this.stopT>0;let rag=1;
      if(e.f.rage&&e.hp<e.max*.55){rag=e.f.boss?1.25:1.6;if(!e.rg){e.rg=1;this.em('rage',{x:e.x,y:e.y,e})}}if(e.ch>0)e.ch-=dt;
      if(e.kb>0){const v=Math.min(e.kb,dt*7);e.kb-=v;e.d=Math.max(0,e.d-v)}else if(e.stun>0||stp){if(e.stun>0)e.stun-=dt}else{
        let s=e.sp*rag;{const z=e.z;if(z==='>')s*=1.8;else if(z==='~'&&!e.f.fly)s*=.5;if(e.ch>0)s*=1.35}if(e.slowT>0){e.slowT-=dt;s*=1-e.slow;if(e.slowT<=0)e.slow=0}
        e.w=this.wall(e);e.ac-=dt*rag*(e.ch>0?1.3:1);let stop=!!e.w;
        // 遠くから なげて ねむらせる
        if(e.f.far&&e.y>.6&&!e.hid){const L=this.T.filter(t=>!(t.mv>0)&&Math.abs(t.c-e.c)<=1&&t.y>e.y);let near=9;for(const t of L)if(t.c===e.c)near=Math.min(near,t.y-e.y);if(near<e.f.far)stop=true;if(e.ac<=0&&L.length&&L.some(t=>t.y-e.y<e.f.far+2)){const t=L.sort((a,b)=>(a.sleep>0)-(b.sleep>0)||(b.row-a.row)||Math.abs(a.c-e.c)-Math.abs(b.c-e.c))[0];e.ac=e.f.ac;e.bite=.3;this.em('spit',{e});this.proj({k:'yami',x:e.x,y:e.y,tx:t.x,ty:t.y,tg:t,sp:3.6,arc:.9,foe:e,upd:Sim.yami})}}
        else if(e.w&&e.ac<=0&&e.f.at){e.ac=e.f.ac;e.bite=.3;if(e.f.boss){for(const t of[...this.T])if(Math.abs(t.c-e.c)<=1&&t.y-e.y<wrg)this.wound(t,e.f.at,e.f.ty,{big:1},e);this.em('stomp',{x:e.x,y:e.y+.8})}else this.wound(e.w,e.f.at,e.f.ty,{},e)}
        if(e.f.slam){e.sc+=dt;if(e.sc>11&&!e.chg&&e.y>1){e.uk=e.f.ult[e.un++%e.f.ult.length];e.ul=[];if(e.uk==='fire'){const D=[0,0,0,0,0];for(const t of this.T)D[t.c]+=1+this.r()*.5;e.ul=D.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(q=>q[1])}e.chg=3;this.em('charge',{e,u:e.uk})}if(e.chg>0){stop=true;e.chg-=dt;if(e.chg<=0){e.chg=0;e.sc=0;this.ult(e)}}}
        if(e.f.spawn&&e.age-(e.lsp||0)>10&&e.y>.5){e.lsp=e.age;const n=e.f.spawn==='chibi'?5:e.f.spawn==='moya'||e.f.spawn==='hayate'?3:2;for(let i=0;i<n;i++){const c=n>4?i:(this.r()*5|0);this.spawn(e.f.spawn,c,{d:Math.max(0,e.y-1.4-i*.05)})}this.em('call2',{x:e.x,y:e.y})}
        if(e.f.heal&&(e.hc+=dt)>1){e.hc=0;let h=0;for(const q of this.near(e.x,e.y,1.5))if(q!==e&&q.hp<q.max&&!q.f.boss){q.hp=Math.min(q.max,q.hp+q.max*.07);h=1}if(h)this.em('heal',{x:e.x,y:e.y})}
        if(e.f.cheer&&(e.ct-=dt)<=0){e.ct=.8;for(const q of this.near(e.x,e.y,e.f.boss?2.2:1.6))if(q!==e&&!q.f.cheer)q.ch=1;this.em('cheer',{x:e.x,y:e.y})}
        if(e.f.warp&&(e.wt=(e.wt||0)+dt)>3.2&&e.y>.4&&e.y<RY-2.4){e.wt=0;const x=e.x,y=e.y;e.d+=1.7;this.pos(e);this.em('warp',{x,y,X:e.x,Y:e.y})}
        if(!stop)e.d+=s*dt}
      if(e.f.dig){e.dg+=dt;if(e.dg>5)e.dg=0;const u=e.dg>3.4&&e.y>.6&&e.y<RY-.9;if(u!==!!e.ug){e.ug=u;this.em('dig',{x:e.x,y:e.y})}}
      this.pos(e);e.z=this.zone(e);e.hid=!!e.ug||e.z==='='&&!e.f.boss;if(e.d>=this.paths[e.p].len-.45){e.dead=e.gone=true;if(!e.f.coin){this.life-=e.f.dm||1;this.em('leak',{e,x:e.x,y:e.y,v:e.f.dm||1})}if(this.life<=0){this.life=0;this.over='lose';this.em('over',{win:false});return}}}}
  static yami(S,p,dt){const t=p.tg;if(t.hp>0){p.tx=t.x;p.ty=t.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),v=p.sp*dt;p.ang=Math.atan2(dy,dx);if(l<=v+.1){if(t.hp>0&&S.T.includes(t)){S.wound(t,p.foe.f.at,p.foe.f.ty);if(t.hp>0&&p.foe.f.sleep&&S.gd<=0&&!(t.sleep>0)&&!(S.t-(t.sl0||-9)<7)){t.sleep=4.5;t.sl0=S.t;t.beam=null;t.bm=0;S.em('sleep',{t,x:p.x,y:p.y})}}S.em('splat',{x:p.tx,y:p.ty});return false}p.x+=dx/l*v;p.y+=dy/l*v;const T0=p.l0||(p.l0=l);p.z=.45+Math.sin(Math.PI*Math.min(1,1-l/T0))*p.arc;return p.t<6}
  get stars(){return this.life>=this.maxLife?3:this.life>=this.maxLife*.5?2:1}
}
const EH0=1.5,EHG=1.125,EA0=.9,EAG=1.1; // おわらない 夜：なみごとに 強く なる
const aim=(t,e)=>{t.ang=Math.atan2(e.y-t.y,e.x-t.x)};
// まい回の こうげき。cd が 0 に なったら うつ
const every=f=>(S,t)=>{if(t.cd>0)return;const e=S.aimAt(t);if(!e){t.cd=.08;return}t.cd=t.def.cd;t.a=0;aim(t,e);S.em('atk',{t});f(S,t,e,S.stat(t))};
const plane=(S,t,e,d,a)=>S.shot('plane',t,e,{sp:6.5,turn:5,ang:a,re:3,z:.9,land:(S,p,e)=>{if(e)S.dmg(e,d,t);S.em('spark',{x:p.x,y:p.y})}});
const block=(S,t,e,d)=>S.shot('block',t,e,{sp:9,arc:.6,re:1,land:(S,p,e)=>{if(e)S.dmg(e,d,t);S.em('spark',{x:p.x,y:p.y})}});
const splash=(k,S,t,e,d,r,o={})=>S.shot(k,t,e,{sp:o.sp||8.5,arc:o.arc||.9,re:1.4,land:(S,p,e)=>{if(e)S.dmg(e,d,t);for(const q of S.near(p.x,p.y,r))if(q!==e){S.dmg(q,d*.6,t);if(o.push)S.push(q,o.push)}if(e&&o.push)S.push(e,o.push);S.em('boom',{x:p.x,y:p.y,r,c:o.c||'dust'})}});
const punch=(S,t,d,o={})=>S.run(o.k||'fist',t,o.c===undefined?t.c:o.c,o.y===undefined?t.y-.3:o.y,d,{z:.7,sp:o.sp||8.5,len:o.len||S.rng(t),wid:o.wid||.45,prc:1,push:o.push,big:o.big});
const march=(S,t,c,n,d,y)=>{for(let i=0;i<n;i++)S.later(i*.28,S=>S.run('heitai',t,c,y,d,{sp:2.1,len:6.5,push:.15,wid:.4,off:((i%3)-1)*.2,n:i,z:.13}))};
const some=(S,t,n,e)=>{const L=S.reach(t),o=[e];for(let i=1;i<n;i++)o.push(L.length?L[S.r()*L.length|0]:e);return o};
const chain=(S,t,e,n,d,r=2.1)=>{const pts=[[t.x,t.y,1]],seen=new Set();while(e&&n-->0){seen.add(e.id);pts.push([e.x,e.y,.35]);const x=e.x,y=e.y;S.dmg(e,d,t);let b=null,bd=r*r;for(const q of S.E){if(q.dead||q.hid||seen.has(q.id)||q.y<0)continue;const l=(q.x-x)**2+(q.y-y)**2;if(l<bd){bd=l;b=q}}e=b}S.em('chain',{pts,t})};
const meteor=(S,t,e,d,r=.7)=>S.rain('hosi',e.x+e.dx*.3,e.y+(e.w?0:.25),t,(S,p)=>S.boom(p.x,p.y,r,d,t,{c:'star'}),{z:7,vz:15});
// ほのおが 列を 奥へ 走る
const flameRun=(S,t,c,y0,n,d,gap=.05)=>{const id=S.id++;for(let i=0;i<n;i++)S.later(i*gap,S=>{const x=LX+c+.5,y=y0-i*.42;if(y<-.6)return;for(const e of S.near(x,y,.5)){if(e.fr===id)continue;e.fr=id;S.dmg(e,d,t);S.burnIt(e,d*.25)}S.em('flame',{x,y})})};
const spout=(S,t,c,y0,d,n=3)=>{for(let i=0;i<n;i++)S.later(i*.12,S=>{const y=y0-i*.8;if(y<-.4)return;S.boom(LX+c+.5,y,.8,d,t,{c:'mizu',push:.6});for(const e of S.near(LX+c+.5,y,.8))S.slowIt(e,.45,1.6)})};
const ATK={
 tsumiki:every((S,t,e,d)=>{const n=++t.n,R=t.rk;
  if(R<2){block(S,t,e,d);if(t.up>2)S.later(.09,S=>block(S,t,some(S,t,2,e)[1],d));return}
  if(R===2){some(S,t,2+(t.up>2),e).forEach((q,i)=>S.later(i*.09,S=>block(S,t,q,d*(i?.6:1))));if(n%5===0){punch(S,t,d*2,{push:.6});S.em('jet',{t})}return}
  some(S,t,(R>3?3:2)+(t.up>2),e).forEach((q,i)=>S.later(i*.08,S=>splash('tama',S,t,q,d*(i?.5:.9),R>3?.8:.7)));if(R>3&&n%5===0){punch(S,t,d*2.4,{push:.8,wid:.55,big:1});S.em('jet',{t})}if(n%9===0)march(S,t,t.c,R>3?3:2,d*1.4,t.y-.6)}),
 ahiru:every((S,t,e,d)=>{const n=++t.n,w=t.rk>2&&S.r()<.1;for(const q of S.reach(t)){S.dmg(q,d,t);S.slowIt(q,.3+.04*t.up,1);if(w)S.push(q,.6)}S.em('water',{t});if(t.rk===2&&n%7===0)splash('mizu',S,t,e,d*3,.8,{c:'mizu',push:.4});if(t.rk>2&&n%8===0)spout(S,t,e.c,e.y+.3,d*2.6)}),
 taiko:every((S,t,e,d)=>{const z=t.rk>1&&S.r()<.3;for(const q of S.reach(t)){S.dmg(q,d,t);if(z)S.stunIt(q,.45)}S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'drum'});if(t.rk>2)chain(S,t,e,5+t.up,d*.5)}),
 orugoru(S,t){if(t.cd>0)return;t.cd=t.def.cd;const L=S.reach(t);if(!L.length)return;t.a=0;const n=++t.n,fin=t.rk>2&&n%5===0;for(const e of L){S.dmg(e,S.stat(t)*(fin?5:1),t);S.slowIt(e,.28+.03*t.up+(t.rk>1?.06:0),.7)}S.em('dance',{t});if(fin)S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'gold'});if(t.rk>1&&n%4===0)for(let i=0;i<2;i++){const e=L[S.r()*L.length|0];S.shot('hane',t,e,{sp:6.5,turn:6,ang:-1.57+(i?1:-1),re:2,z:.9,land:(S,p,e)=>{if(e)S.dmg(e,S.stat(t)*3,t);S.em('spark',{x:p.x,y:p.y,c:1})}})}},
 kaiju(S,t,dt){const e=S.aimAt(t);t.fl=!!e;if(!e)return;let a=Math.atan2(e.y-t.y,e.x-t.x)-t.ang;a=Math.atan2(Math.sin(a),Math.cos(a));t.ang+=Math.max(-7*dt,Math.min(7*dt,a));t.a=0;if(t.cd>0)return;t.cd=t.def.cd;const d=S.stat(t),n=++t.n,w=t.rk>2?.75:.55;for(const q of S.reach(t)){let b=Math.atan2(q.y-t.y,q.x-t.x)-t.ang;b=Math.abs(Math.atan2(Math.sin(b),Math.cos(b)));if(b>w&&Math.hypot(q.x-t.x,q.y-t.y)>.9)continue;S.dmg(q,d,t);S.burnIt(q,d*1.2*(t.rk>1?2:1))}S.em('fire',{t});if(t.rk===2&&n%14===0)punch(S,t,d*7,{k:'hpunch',push:.4,len:3.4});if(t.rk>2&&n%18===0)flameRun(S,t,t.c,t.y-.8,9,d*5)},
 hajime:every((S,t,e,d)=>{for(const q of S.reach(t)){S.dmg(q,d,t);S.slowIt(q,.3,1)}S.em('love',{x:t.x,y:t.y,r:S.rng(t)});if(t.rk>2){const L=S.live();for(let i=0;i<2&&L.length;i++)S.later(i*.15,S=>{const L=S.live();if(L.length)meteor(S,t,L[S.r()*L.length|0],d*.8)})}}),
 bikkuri:every((S,t,e,d)=>{S.later(.12,S=>{for(const q of S.near(e.x,e.y,.45)){S.dmg(q,d,t);S.push(q,.45);if(t.rk>2)S.stunIt(q,.6)}S.em('punch',{x:e.x,y:e.y,t})});t.hx=e.x;t.hy=e.y}),
 koma:every((S,t,e,d)=>{const C=t.rk>2?[t.c,t.c+((++t.n)%2?1:-1)]:[t.c];C.forEach(c=>{if(c>=0&&c<NL)S.proj({k:'top',own:t,x:LX+c+.5,y:t.y-.2,z:0,ang:-Math.PI/2,sp:3.4,len:S.rng(t),go:0,wid:.42,dmg:d,push:.2,back:true,seen:new Set(),upd:Sim.line})})}),
 robo(S,t,dt){if(t.bm>0){t.bm-=dt;t.tk=(t.tk||0)-dt;if(t.tk<=0){t.tk=.14;for(const e of S.reach(t,{ln:t.rk>2?1:0}))S.dmg(e,S.stat(t),t,{pierce:1})}t.beam=t.bm>0?{a:-Math.PI/2,l:S.rng(t),w:.2+.03*t.up+(t.rk>2?.5:0)}:null;return}if(t.cd>0)return;const e=S.aimAt(t);if(!e){t.cd=.1;return}t.cd=t.def.cd;t.a=0;t.ang=-Math.PI/2;t.bm=1.1;t.tk=0;S.em('atk',{t})},
 king:every((S,t,e,d)=>S.later(.28,S=>{if(t.hp<=0)return;for(const q of S.reach(t)){S.dmg(q,d,t);S.stunIt(q,.45)}S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'gold',big:1})})),
 kendama:every((S,t,e,d)=>{t.ang=-Math.PI/2;const C=t.rk>2?[t.c,t.c+(e.c>t.c?1:e.c<t.c?-1:(++t.n)%2?1:-1)]:[t.c];C.forEach(c=>{if(c>=0&&c<NL)S.proj({k:'ball',own:t,x:LX+c+.5,y:t.y,ang:t.ang,sp:9,len:S.rng(t),go:0,wid:.34,dmg:d,back:true,seen:new Set(),upd:Sim.line})})}),
 hikouki:every((S,t,e,d)=>{const L=S.reach(t).sort((a,b)=>b.y-a.y),n=3+(t.up>1)+(t.up>3)+(t.rk>2?2:0);for(let i=0;i<n;i++)plane(S,t,L[i%Math.min(L.length,4)],d,t.ang+(i-(n-1)/2)*.9)}),
 roketto:every((S,t,e,d)=>{for(let i=0;i<(t.rk>2?2:1);i++)S.later(i*.16,S=>S.shot('rocket',t,e,{sp:6,arc:1.5,re:2,land:(S,p)=>S.boom(p.x,p.y,.85+.06*t.up,d*(i?.6:1),t,{c:'fire'})}))}),
 kikansha:every((S,t,e,d)=>{t.ang=-Math.PI/2;for(let i=0;i<(t.rk>2?6:4);i++)S.later(i*.12,S=>S.run('train',t,t.c,t.y-.4,i?d*(t.rk>2?.3:.22):d,{sp:7,push:i?0:.8,wid:.5,n:i}))}),
 dragon:every((S,t,e,d)=>{flameRun(S,t,t.c,t.y-.6,18,d);S.em('breath',{t,x:LX+t.c+.5,y:t.y-1.6})}),
 planet:every((S,t,e,d)=>{const n=3+(t.up>1)+(t.up>3);for(let i=0;i<n;i++)S.later(i*.12,S=>{const L=S.live();if(L.length)meteor(S,t,i?L[S.r()*L.length|0]:e.dead?L[0]:e,d)})}),
 shabon:every((S,t,e,d)=>S.shot('bubble',t,e,{sp:5,z:.7,re:1.2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.6+.06*t.up+(t.rk>2?.3:0))){S.stunIt(q,1);q.bub=1;S.later(1,S=>{if(!q.dead)S.dmg(q,d,t)})}S.em('bubble',{x:p.x,y:p.y,r:.7});S.later(1,S=>S.em('pop',{x:p.x,y:p.y,r:.7}))}})),
 usagi:every((S,t,e,d)=>S.shot('magic',t,e,{sp:8,arc:.3,re:2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.6)){if(!q.f.boss&&q.f.w<8&&!q.f.coin&&S.r()<.05+.01*t.up+(t.rk>2?.07:0)){q.rv=1;S.coins++;S.em('candy',{x:q.x,y:q.y});S.dmg(q,q.hp*9,t,{pierce:1})}else S.dmg(q,d,t)}S.em('boom',{x:p.x,y:p.y,r:.6,c:'star',n:1})}}))
};
const guard=(S,T=GDT)=>{S.gd=T;S.em('guard',{})};
const cureAll=(S,t,v)=>{for(const q of[...S.T]){q.sleep=0;S.heal(q,q.max*v,t);S.em('cure',{t,to:q,all:1})}S.em('healall',{})};
const comeBack=S=>{const L=S.F.slice().sort((a,b)=>a.t-b.t).slice(0,REV_N);L.forEach((f,i)=>S.later(.25+i*.3,S=>{if(S.F.includes(f))S.revive(f)}))};
const front=S=>S.live().sort((a,b)=>b.y-a.y)[0];
const SUP={
 tsumiki(S,t,d){const R=t.rk;
  if(R===2){for(let w=0;w<3;w++)for(let c=0;c<NL;c++)S.later(.1+w*.5+c*.07,S=>{punch(S,t,d*3,{c,y:RY+RN-.4,push:.9,wid:.5,len:10,sp:11,big:1});S.em('jet',{t})});return}
  if(R>3){S.em('oukan',{t});S.later(.5,S=>S.each(40,.045,(S,e)=>S.rain('block',e.x+(S.r()-.5)*.5,e.y+(S.r()-.5)*.5,t,(S,p)=>S.boom(p.x,p.y,.7,d*.9,t,{c:'dust'}))));S.later(2.7,S=>{for(const e of S.live()){S.dmg(e,d*8,t,{pierce:1});S.stunIt(e,1.4);S.push(e,1.1)}S.em('oshiro',{t})});return}
  const n=Math.min(60,Math.max(22,S.live().length*2));S.each(n,.035,(S,e)=>S.rain(R>2?'tama':'block',e.x+(S.r()-.5)*.3,e.y+(S.r()-.5)*.3,t,(S,p)=>S.boom(p.x,p.y,R>2?.6:.45,d*1.1,t,{c:'dust'})));if(R>2)for(let c=0;c<NL;c++)march(S,t,c,4,d*1.6,RY-.2)},
 ahiru(S,t,d){for(let w=0;w<(t.rk>2?2:1);w++)S.later(w*1.2,S=>{S.em('wash',{w:t.rk>2});S.later(.35,S=>{for(const e of S.live()){S.dmg(e,d*(t.rk>1?8:7),t);S.push(e,2);S.slowIt(e,.5,3)}})})},
 taiko(S,t,d){guard(S,GDT+(t.rk>1)+(t.rk>2));if(t.rk>1)for(const e of S.live())S.stunIt(e,.9);if(t.rk>2)S.each(Math.min(24,Math.max(8,S.live().length)),.08,(S,e)=>{S.dmg(e,d*2.2,t);S.em('kaminari',{x:e.x,y:e.y})})},
 robo(S){guard(S)},
 koma(S){guard(S);S.gk=1},
 orugoru(S,t){cureAll(S,t,.4+.1*t.rk);if(t.rk>1)for(const e of S.live())S.slowIt(e,.5,4);if(t.rk>2){S.stopT=3;S.em('stop',{})}},
 kaiju(S,t,d){if(t.rk>2){S.em('tobu',{t});for(let c=0;c<NL;c++)S.later(c*.12,S=>flameRun(S,t,c,RY+1,17,d*12,.05))}S.each(Math.max(6,Math.min(14,S.live().length)),.14,(S,e)=>S.boom(e.x,e.y,1,d*7,t,{c:'fire',burn:d*3}))},
 hajime(S,t,d){S.em('love',{x:t.x,y:t.y,r:7,big:1});comeBack(S);for(const q of[...S.T]){q.sleep=0;S.heal(q,q.max*(t.rk>2?.4:.25),t);S.em('cure',{t,to:q,all:1})}if(t.rk>2){S.life=Math.min(S.maxLife,S.life+1);S.each(Math.max(14,Math.min(28,S.live().length)),.07,(S,e)=>meteor(S,t,e,d*1.6,.9))}},
 shabon(S,t){cureAll(S,t,.4);for(const e of S.live()){S.stunIt(e,1.6);e.bub=1.6}},
 usagi(S){comeBack(S)},
 planet(S,t,d){S.em('night',{});S.each(Math.min(60,Math.max(26,S.live().length*2)),.05,(S,e)=>meteor(S,t,e,d*1.1,.8))},
 kikansha(S,t,d){for(let w=0;w<3;w++)for(let c=0;c<NL;c++)S.later(w*.8+c*.1,S=>{for(let i=0;i<3;i++)S.later(i*.12,S=>S.run('train',t,c,RY+RN-.4,i?d*.2:d*.95,{sp:8.5,push:i?0:.9,wid:.5,n:i}))})},
 dragon(S,t,d){S.em('fly',{t});for(let w=0;w<2;w++)for(let c=0;c<NL;c++)S.later(.5+w*.9+c*.06,S=>flameRun(S,t,c,RY+1,17,d*1.15,.03))},
 bikkuri(S,t,d){const e=front(S);S.later(.3,S=>{for(const q of S.near(e.x,e.y,1.5)){S.dmg(q,d*8,t);S.push(q,2.4);S.stunIt(q,.8)}S.em('punch',{x:e.x,y:e.y,t,big:1})})},
 kendama(S,t,d){const e=front(S),n=4;let cx=e.x,cy=e.y;for(let i=0;i<n;i++)S.proj({k:'ball',own:t,x:cx,y:cy,z:.5,big:1,tk:0,ph:i*Math.PI*2/n,upd(S,p,dt){if(!i){const q=front(S);if(q){cx+=(q.x-cx)*dt*2;cy+=(q.y-cy)*dt*2}}const R=Math.min(1,p.t*2)*1.5*Math.min(1,(4-p.t)*2),a=p.ph+p.t*7;p.x=cx+Math.cos(a)*R;p.y=cy+Math.sin(a)*R;p.tk-=dt;if(p.tk<=0){p.tk=.12;for(const e of S.near(p.x,p.y,.7)){S.dmg(e,d*.36,t);S.em('spark',{x:e.x,y:e.y})}}return p.t<4}})},
 hikouki(S,t,d){const n=Math.min(60,Math.max(24,S.live().length*2.5|0));S.each(n,.035,(S,e,i)=>plane(S,t,e,d*1.1,i*.7))},
 roketto(S,t,d){const n=Math.min(26,Math.max(12,S.live().length));S.each(n,.09,(S,e,i)=>S.shot('rocket',t,e,{sp:7.5,arc:2.6,re:3,land:(S,p)=>S.boom(p.x,p.y,.9,d*.9,t,{c:i%2?'fire':'star'})}))},
 king(S,t,d){for(let i=0;i<3;i++)S.later(.4+i*.7,S=>{for(const e of S.live()){S.dmg(e,d*1.1,t);S.stunIt(e,.7);S.push(e,.4)}t.a=0;S.em('pulse',{x:3.5,y:4,r:7,c:'gold',big:2})})}
};
if(typeof module!=='undefined')module.exports={Sim,mkPath,padsOf,endWave};
