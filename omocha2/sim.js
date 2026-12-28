// たたかいの 中身。絵も 音も 出さない（ev に できごとを 入れて、view.js が 絵にする）。node でも 動く。
'use strict';
if(typeof module!=='undefined')Object.assign(globalThis,require('./data.js'));
const mkRng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
// 道：まがり角の ならび → 0.1マスごとの 点
// まるい 道（free）は、点を なめらかに つなぐ。3つ目の 数字は 高さ（橋）
const curve=c=>{const o=[],P=c.map(q=>[q[0],q[1],q[2]||0]),n=P.length;for(let i=0;i<n-1;i++){const b=P[i],e=P[i+1],a=P[i-1]||b.map((v,k)=>2*v-e[k]),d=P[i+2]||e.map((v,k)=>2*v-b[k]),K=Math.max(4,Math.ceil(Math.hypot(e[0]-b[0],e[1]-b[1])/.12)),t=(u,v)=>Math.max(.05,Math.sqrt(Math.hypot(u[0]-v[0],u[1]-v[1]))),A=t(a,b),B=t(b,e),C=t(e,d);
    const m1=k=>B*((b[k]-a[k])/A-(e[k]-a[k])/(A+B)+(e[k]-b[k])/B),m2=k=>B*((e[k]-b[k])/B-(d[k]-b[k])/(B+C)+(d[k]-e[k])/C);
    for(let j=0;j<K;j++){const s=j/K,s2=s*s,s3=s2*s;o.push([0,1].map(k=>(2*s3-3*s2+1)*b[k]+(s3-2*s2+s)*m1(k)+(-2*s3+3*s2)*e[k]+(s3-s2)*m2(k)).concat(b[2]+(e[2]-b[2])*(s2*(3-2*s))))}}
  o.push(P[n-1]);return o};
function mkPath(c,free){
  const pts=[],R=.42,P=free===true?[]:c.map(([x,y])=>[x+.5,y+.5]);const raw=free===true?curve(c):[];
  for(let i=0;i<P.length;i++){const p=P[i];if(i===0||i===P.length-1){raw.push(p);continue}
    const a=P[i-1],b=P[i+1],la=Math.hypot(p[0]-a[0],p[1]-a[1]),lb=Math.hypot(b[0]-p[0],b[1]-p[1]);const u=[(p[0]-a[0])/la,(p[1]-a[1])/la],v=[(b[0]-p[0])/lb,(b[1]-p[1])/lb];
    for(let k=0;k<=6;k++){const t=k/6,q=1-t,A=[p[0]-u[0]*R,p[1]-u[1]*R],B=[p[0]+v[0]*R,p[1]+v[1]*R];raw.push([q*q*A[0]+2*q*t*p[0]+t*t*B[0],q*q*A[1]+2*q*t*p[1]+t*t*B[1]])}}
  let L=0,seg=[0];for(let i=1;i<raw.length;i++){L+=Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]);seg.push(L)}
  const N=Math.ceil(L/.1);let j=1;for(let i=0;i<=N;i++){const d=L*i/N;while(j<seg.length-1&&seg[j]<d)j++;const t=(d-seg[j-1])/((seg[j]-seg[j-1])||1);pts.push([raw[j-1][0]+(raw[j][0]-raw[j-1][0])*t,raw[j-1][1]+(raw[j][1]-raw[j-1][1])*t,(raw[j-1][2]||0)+((raw[j][2]||0)-(raw[j-1][2]||0))*t])}
  return{pts,len:L,at(d,out){const f=Math.max(0,Math.min(N,d/L*N)),i=Math.min(N-1,f|0),t=f-i,a=pts[i],b=pts[i+1];out=out||{};out.x=a[0]+(b[0]-a[0])*t;out.y=a[1]+(b[1]-a[1])*t;out.el=a[2]+(b[2]-a[2])*t;let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;out.dx=dx/l;out.dy=dy/l;return out},
    near(x,y){let bi=0,bd=1e9;for(let i=0;i<=N;i++){const e=(pts[i][0]-x)**2+(pts[i][1]-y)**2;if(e<bd){bd=e;bi=i}}return{d:bi/N*L,dist:Math.sqrt(bd)}}}}
const pathsOf=m=>m.p.map(c=>mkPath(c,!!m.o)),dimOf=m=>[m.w||7,m.h||10]; // o＝まるい 道の マップの 台の ならび
const padsOf=m=>{if(m.o)return m.o.map(([x,y,h])=>[x,y,h||0]);const o=[];m.m.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='o'||c==='*')o.push([x+.5,y+.5,c==='*'?1:0])}));return o};
// なみを 作る：ステージの たねから いつも 同じ ならび
function mkWaves(st,seed){
  const r=mkRng(seed*7919+st.i*131+17),W=[],np=st.map.p.length,T=st.t;for(let i=0;i<9;i++)r();
  for(let i=0;i<st.w;i++){
    const last=i===st.w-1;let bud=st.q*(1+.36*i)*(last?1.35:1);const g=[];const avail=T.slice(0,Math.max(1,Math.min(T.length,1+Math.ceil(i*T.length/(st.w-1.5)))));
    const main=i<T.length&&i>0&&avail.length>1?avail[Math.min(i,avail.length-1)]:avail[r()*avail.length|0];const ks=[main];while(ks.length<Math.min(avail.length,last?3:1+(i>1)+(r()<.4)))ks.push(avail[r()*avail.length|0]);
    let del=0;ks.forEach((k,j)=>{const f=FOES[k],share=bud*(j===0?.55:.45/(ks.length-1||1))/(ks.length===1?.55:1);const n=Math.max(k==='iwa'?1:2,Math.round(share/f.w));g.push({k,n,iv:f.iv*(np>1?.75:1),del,path:np>1?i<2?i%np:(j+i)%3===2?-1:(j+i)%np:0});del+=Math.min(5,1.2+n*f.iv*.45)});
    if(st.boss&&last)g.push({k:st.boss,n:1,iv:1,del:2.5,path:0});
    if(i===(st.i%3)+2&&!(st.boss&&last))g.push({k:'kin',n:1+(st.i>6),iv:1.2,del:3.5,path:0});
    W.push(g)}
  return W}
// おわらない 夜：なみを その場で 足していく。5なみごとに ぬし
function endWave(S,i){const r=S.r,al=['moya','chibi','hayate','kabuto','fuwa','pon','okori','iyashi','yurari','gaba','nemuri','iwa'].slice(0,Math.min(12,3+(i>>1)));let bud=9+i*2.6+Math.max(0,i-15)*1.2;const g=[];let del=0;const n=Math.min(4,2+(i>5)+(i>12));for(let j=0;j<n;j++){const k=j===0?'chibi':al[r()*al.length|0],f=FOES[k];const c=Math.max(1,Math.round(bud/n/f.w));g.push({k,n:c,iv:f.iv*.8,del,path:S.paths.length>1?(j%3===2?-1:j%S.paths.length):0});del+=1.5+c*f.iv*.3}if(i%5===4)g.push({k:'boss'+(1+((i/5|0)%5)),n:1,iv:1,del:3,path:0});if(i%4===2)g.push({k:'kin',n:1+(i>>3),iv:1.1,del:3.5,path:0});return g}
const HELD=80; // 足止めの 合計（秒）が これを こえた てきは、少しずつ なれる
class Sim{
  // team=[{k,lv,star}]
  constructor(st,team,o={}){this.endless=!!o.endless;
    this.st=st;this.team=team;this.r=mkRng(o.seed||Math.random()*1e9|0);this.hard=o.hard||1;this.paths=pathsOf(st.map);[this.W,this.H]=dimOf(st.map);this.sp=st.map.sp||1;this.pads=padsOf(st.map);this.waves=o.waves||(this.endless?[]:mkWaves(st,o.wseed||1));
    this.E=[];this.T=[];this.P=[];this.ev=[];this.q=[];this.t=0;this.bat=o.bat||st.bat||140+st.i*6;this.life=this.maxLife=10;this.wave=0;this.from=0;this.next=o.first===undefined?6:o.first;this.kills=0;this.coins=0;this.combo=0;this.comboT=0;this.best=0;this.over=null;this.id=1;this.stopT=0;this.boost=0;this.log={};this.lost={};this.links=[];this.lk0={};this.hs=0;this.hl=[];for(const m of o.mains||[])this.home(m);if(this.endless&&o.from>1)this.skip(o.from-1)}
  // おわらない 夜を とちゅうの なみから：それまでに もらえた はずの でんちで、なかまを おいて 強くして おく
  skip(n){const R={r:mkRng(7),paths:this.paths};let b=0;for(let i=0;i<n;i++){for(const g of endWave(R,i))b+=g.n*FOES[g.k].b;b+=58+(i?16+i*4:0)}this.from=this.wave=n;this.waves=Array.from({length:n},()=>[]);this.next=25;this.bat+=b;this.fill();this.bat=Math.min(this.bat,400);this.ev.length=0}
  // おまかせで おく：メインを 強くしながら、サブを 安い じゅんに いい 台へ
  fill(){for(let g=0;g<200;g++){const T=this.T,up=T.filter(t=>t.up<MAXUP&&this.bat>=this.upCost(t)).sort((a,b)=>b.m-a.m||this.upCost(a)-this.upCost(b))[0],s=T.length<this.pads.length?this.team.map((_,i)=>i).filter(i=>this.bat>=this.cost(i)).sort((a,b)=>this.cost(a)/TOY[this.team[a].k].cost-this.cost(b)/TOY[this.team[b].k].cost)[0]:undefined;
    if(s!==undefined&&T.filter(t=>!t.m).length<=T.reduce((a,t)=>a+t.up,0))this.place(s,this.bestPad(s));else if(up)this.upgrade(up);else if(s!==undefined)this.place(s,this.bestPad(s));else break}}
  bestPad(i){const rg=Math.min(4,this.team[i]?TOY[this.team[i].k].rg:2);let b=-1,bv=-1;this.pads.forEach(([x,y],p)=>{if(this.T.some(t=>t.pad===p))return;let v=0;for(const q of this.paths)for(let k=0;k<q.pts.length;k+=3)if(Math.hypot(q.pts[k][0]-x,q.pts[k][1]-y)<rg)v++;if(this.pads[p][2])v*=1.3;if(this.T.some(t=>t.m&&Math.hypot(t.x-x,t.y-y)<AURA))v*=1.35;if(v>bv){bv=v;b=p}});return b}
  em(k,o){if(this.ev.length<400){o=o||{};o.k=k;this.ev.push(o)}}
  stat(t){return t.def.dmg*t.mul*UPM[t.up]*(t.hi?1.4:1)*(t.pr?1.2:1)*(t.au||1)}
  // 道の しかけ：> 早い 流れ、~ あわ、= トンネル
  zone(e){if(this.st.map.o)return'#';const r=this.st.map.m[e.d<0?-1:Math.floor(e.cy)];return r?r[Math.floor(e.cx)]:'#'}
  upCost(t){return t.up>=MAXUP?0:Math.round(t.def.cost*UPC[t.up+1]/5)*5}
  cost(s){const m=this.team[s];return Math.round(TOY[m.k].cost*(m.fav?.8:1)*(1+COPY*this.count(s))/5)*5}
  count(s){let n=0;for(const t of this.T)if(t.s===s)n++;return n}
  // メインは さいしょから いる。道が よく 見える 台を えらぶ
  home(m){let b=-1,bv=-1;const def=formOf(m.k,m.rk);this.pads.forEach(([x,y,hi],i)=>{if(hi||this.T.some(t=>t.pad===i||Math.hypot(t.x-x,t.y-y)<2.3))return;let v=0;for(const q of this.paths)for(let k=0;k<q.pts.length;k+=3)if(Math.hypot(q.pts[k][0]-x,q.pts[k][1]-y)<Math.min(def.rg,2.6))v+=1-.35*Math.abs(k/q.pts.length-.5);if(v>bv){bv=v;b=i}});if(b<0)b=this.pads.findIndex((_,i)=>!this.T.some(t=>t.pad===i));this.put(m,-1,b)}
  // サブは 同じ 子でも 何人でも。おく たびに でんちが 少し ふえる
  place(s,p){const m=this.team[s];if(!m)return null;const c=this.cost(s);if(this.bat<c||this.T.some(t=>t.pad===p)||!this.pads[p])return null;this.bat-=c;const t=this.put(m,s,p);t.paid=c;return t}
  put(m,s,p){const rk=m.rk||TOY[m.k].r,def=formOf(m.k,rk);const t={id:this.id++,s,m:s<0?1:0,k:m.k,def,up:0,rk,b:m.b||1,fav:m.fav,mul:powOf(m),cd:.25,ang:Math.PI/2,sup:.15,sleep:0,a:9,sa:0,st:0,mv:0,dealt:0,n:0,au:0};
    this.sit(t,p);this.T.push(t);this.link();if(s>=0)this.em('place',{t});return t}
  sit(t,p){const[x,y,hi]=this.pads[p];t.pad=p;t.x=x;t.y=y;t.hi=hi;t.near=this.paths.map(q=>q.near(x,y));t.beam=null;t.bm=0}
  // 動かす：とんで いく 間は たたかえない。だれか いたら 入れかわる
  move(t,p){if(!this.pads[p]||t.pad===p||t.mv>0||t.sleep>0)return false;const o=this.T.find(q=>q.pad===p),a=t.pad;if(o&&(o.mv>0||o.sleep>0))return false;const go=(t,p)=>{t.fx=t.x;t.fy=t.y;this.sit(t,p);t.mv=t.mv0=.9;this.em('move',{t})};go(t,p);if(o)go(o,a);this.link();return true}
  // なかよしコンビ
  link(){this.links=[];const M=this.T.filter(t=>t.m);for(const t of this.T){t.pr=0;t.au=0;if(!t.m)for(const m of M)if(Math.hypot(m.x-t.x,m.y-t.y)<AURA)t.au=Math.max(t.au,AURAX+AURAU*m.up)}for(const[a,b,n]of PAIRS){const L=this.T.filter(t=>t.k===a),R=this.T.filter(t=>t.k===b);for(const A of L){let B=null,bd=2.3;for(const q of R){const d=Math.hypot(A.x-q.x,A.y-q.y);if(d<bd&&!q.pr||d<bd&&!B){bd=d;B=q}}if(!B)continue;A.pr=B.pr=1;this.links.push([A,B,n]);const id=a+b;if(!this.lk0[id]){this.lk0[id]=1;this.em('pair',{a:A,b:B,n})}}}}
  upgrade(t){const c=this.upCost(t);if(!c||this.bat<c)return false;this.bat-=c;t.up++;if(t.m)this.link();this.em('up',{t});return true}
  // サブを かえす：使った でんちが 半分 もどる
  back(t){let v=0;for(let i=1;i<=t.up;i++)v+=t.def.cost*UPC[i];return Math.round((t.paid+v)*.5/5)*5}
  remove(t){if(t.m||t.mv>0)return false;const v=this.back(t);this.bat+=v;this.T=this.T.filter(q=>q!==t);this.P=this.P.filter(p=>p.own!==t);this.link();this.em('back',{t,v});return true}
  wake(t){if(t.sleep>0){t.sleep=0;this.em('wake',{t});return true}return false}
  rng(t){return t.def.rg+(t.up*UPR)+(t.hi?.7:0)+rgPlus(t.k,t.rk)}
  callWave(){if(this.wave>=this.waves.length||this.next<=0)return 0;const b=Math.round(this.next*2.2);this.bat+=b;this.next=0;this.em('call',{v:b});return b}
  // ---- てき
  spawn(k,path,o={}){const f=FOES[k];const m=(this.endless?1.1*Math.pow(1.135,this.wave):this.st.h)*this.hard*(o.m||1),hp=f.hp*m*(this.endless?f.boss?.7:1:f.boss?1:1+.05*this.wave);const big=f.boss?0:.3;const e={id:this.id++,k,f,p:path,d:o.d===undefined?-.2-this.r()*.3:o.d,off:(this.r()*2-1)*(k==='iwa'?.1:big),hp,max:hp,sp:f.sp*this.sp*(.93+this.r()*.14),slow:0,slowT:0,stun:0,burn:0,burnT:0,kb:0,sh:f.sh||0,dg:this.r()*3,x:0,y:0,dx:0,dy:1,age:this.r()*6,hit:0,r:f.r,c:0,dead:false};this.pos(e);this.E.push(e);return e}
  pos(e){const o=this.paths[e.p].at(e.d,e);e.cx=o.x;e.cy=o.y;e.x=o.x-o.dy*e.off;e.y=o.y+o.dx*e.off}
  near(x,y,r,air=true){const o=[];for(const e of this.E){if(e.dead||e.hid||(!air&&e.f.fly))continue;const dx=e.x-x,dy=e.y-y,q=r+e.r*.6;if(dx*dx+dy*dy<=q*q)o.push(e)}return o}
  first(x,y,r,air=true){let b=null,bv=-1e9;for(const e of this.E){if(e.dead||e.hid||e.d<0||(!air&&e.f.fly))continue;const dx=e.x-x,dy=e.y-y,q=r+e.r*.5;if(dx*dx+dy*dy<=q*q){const v=e.d-this.paths[e.p].len;if(v>bv){bv=v;b=e}}}return b}
  // 画面に 出す ダメージの 数字を ためる（戦いの けっかには さわらない）。0 ふつう・1 大きい・2 ひっさつ・3 もえている
  hurt(e,v,t){if(v>1e8)return;const k=!t?3:this.hs?2:v>=this.stat(t)*1.9?1:0;if(!e.dn)e.dn=[0,0,0,0];e.dn[k]+=v;if(!e.dq){e.dq=1;this.hl.push(e)}}
  dmg(e,v,t,o={}){if(e.dead||e.hid&&t)return;if(e.sh>0&&t&&!o.pierce){if(this.t-(e.shT||-1)<.05)return;e.shT=this.t;if(--e.sh<=0)this.em('pop',{x:e.x,y:e.y,r:.6});else this.em('spark',{x:e.x,y:e.y});return}if(t&&t.k==='kaiju'&&t.rk>2){o={pierce:1};if(e.f.boss)v*=1.5}const ar=e.f.ar||0;if(ar&&!o.pierce)v=Math.max(v*.3,v-ar*(1+.35*this.st.i/5));if(this.stopT>0)v*=1.25;if(e.ice>0)v*=1.35;this.hurt(e,v,t);v=Math.min(v,e.hp+.01);e.hp-=v;e.hit=.12;if(t){t.dealt+=v;this.log[t.k]=(this.log[t.k]||0)+v}
    if(e.hp<=0)this.kill(e,t,o)}
  kill(e,t){if(e.f.revive&&!e.rv){e.rv=1;e.hp=e.max*(e.f.boss?.45:.5);e.stun=Math.max(e.stun,e.f.boss?1.6:.9);this.em('revive',{x:e.x,y:e.y,e});return}e.dead=true;this.kills++;this.combo++;this.comboT=1.1;if(this.combo>this.best)this.best=this.combo;this.bat+=e.f.b;if(t)t.sup=Math.min(1,t.sup+(e.f.boss?.3:.012));let c=0;if(e.f.coin)c=e.f.coin;else if(e.f.boss)c=60;else if(this.r()<.06)c=1+(this.r()*3|0);this.coins+=c;this.em('die',{e,c,x:e.x,y:e.y});
    if(e.f.split)for(let i=0;i<e.f.split;i++)this.spawn('chibi',e.p,{d:Math.max(0,e.d-.25+i*.14),m:1})}
  // 足止めや おしもどしを ずっと くりかえすと、てきも なれて きかなくなる（組と レベルに よっては、戦いが 終わらなかった）
  tame(e){return e.held>HELD?Math.max(0,1-(e.held-HELD)/30):1}
  push(e,v){if(e.f.firm||e.hid)return;v*=this.tame(e);if(v<.05)return;if(this.st.world===3)v*=1.5;if(e.f.boss)v*=.08;else if(e.k==='iwa')v*=.35;e.kb=Math.min(3.4,Math.max(e.kb,v))}
  slowIt(e,v,T){if(e.f.firm||e.hid)return;if(e.f.boss)v*=.5;if(v>=e.slow||e.slowT<=0){e.slow=v;e.slowT=Math.max(T,.1)}else if(v>e.slow-.05)e.slowT=Math.max(e.slowT,T)}
  stunIt(e,T){if(e.f.firm||e.hid)return;T*=this.tame(e);if(T<.05)return;if(e.f.boss)T*=.25;e.stun=Math.max(e.stun,T)}
  boom(x,y,r,d,t,o={}){const L=this.near(x,y,r);for(const e of L){this.dmg(e,d,t,o);if(o.push)this.push(e,o.push);if(o.stun)this.stunIt(e,o.stun);if(o.burn){e.burn=Math.max(e.burn,o.burn);e.burnT=2}}this.em('boom',{x,y,r,c:o.c||'puff',n:L.length});return L.length}
  proj(o){o.t=0;o.hs=this.hs;o.z=o.z===undefined?.6:o.z;this.P.push(o);return o}
  // 道を ぎゃくそうする もの（車・こま・きかんしゃ）
  roller(k,t,path,d,o){return this.proj({k,own:t,path,d,z:0,sp:o.sp,left:o.len,dmg:o.dmg,wid:o.wid||.5,push:o.push||0,tick:o.tick||0,life:o.life||99,seen:new Set(),tk:0,off:o.off||0,n:o.n||0,upd:Sim.roll})}
  static roll(S,p,dt){p.d-=p.sp*dt;p.left-=p.sp*dt;const o=S.paths[p.path].at(Math.max(0,p.d),p);p.x=o.x-o.dy*p.off;p.y=o.y+o.dx*p.off;p.ang=Math.atan2(-p.dy,-p.dx);p.tk-=dt;const go=p.tick?p.tk<=0:true;
    if(go){if(p.tick)p.tk=p.tick;for(const e of S.near(p.x,p.y,p.wid,false)){if(!p.tick){if(p.seen.has(e.id))continue;p.seen.add(e.id)}S.dmg(e,p.dmg,p.own);if(p.push)S.push(e,p.push);if(p.tick)S.slowIt(e,.5,.3);S.em('spark',{x:e.x,y:e.y})}}
    return p.d>.05&&p.left>0&&p.t<p.life}
  static home(S,p,dt){ // てきを おいかける 玉
    let e=p.tg;if(e&&(e.dead||e.gone||e.hid)){const n=S.first(p.x,p.y,p.re||0);p.tg=e=n;}
    if(e){p.tx=e.x;p.ty=e.y}const dx=p.tx-p.x,dy=p.ty-p.y,l=Math.hypot(dx,dy),v=p.sp*dt;
    if(p.turn&&p.t<1.6){const w=Math.atan2(dy,dx);let da=w-p.ang;da=Math.atan2(Math.sin(da),Math.cos(da));p.ang+=Math.max(-p.turn*dt,Math.min(p.turn*dt,da));if(l>v+.15){p.x+=Math.cos(p.ang)*v;p.y+=Math.sin(p.ang)*v;p.turn+=dt*9;return true}}
    else p.ang=Math.atan2(dy,dx);
    if(l<=v+.12){p.x=p.tx;p.y=p.ty;p.land(S,p,e);return false}p.x+=dx/l*v;p.y+=dy/l*v;const T0=p.l0||(p.l0=l||1);if(p.arc)p.z=.5+Math.sin(Math.PI*Math.min(1,1-l/T0))*p.arc;return p.t<5}
  shot(k,t,e,o){return this.proj({k,own:t,x:t.x,y:t.y,tg:e,tx:e.x,ty:e.y,sp:o.sp||9,ang:o.ang===undefined?Math.atan2(e.y-t.y,e.x-t.x):o.ang,turn:o.turn||0,arc:o.arc||0,re:o.re||0,z:o.z,land:o.land,upd:Sim.home})}
  static paint(S,p,dt){p.tk-=dt;if(p.tk<=0){p.tk=.3;for(const e of S.near(p.x,p.y,p.wid,false)){S.dmg(e,p.dmg,p.own);S.slowIt(e,.42,.45)}}return p.t<p.life}
  paintAt(t,path,d,dmg,o={}){const q=this.paths[path].at(Math.max(.2,Math.min(this.paths[path].len-.4,d)));return this.proj({k:'paint',own:t,x:q.x,y:q.y,z:0,wid:o.wid||.62,dmg,tk:0,life:o.life||4.2,c:this.r()*6|0,upd:Sim.paint})}
  freeze(e,T){if(e.f.firm||e.hid)return;this.stunIt(e,T);e.ice=Math.max(e.ice||0,e.f.boss?T*.5:T)}
  static drop(S,p,dt){p.z-=p.vz*dt;if(p.z<=0){p.z=0;p.land(S,p);return false}return true}
  rain(k,x,y,t,land,o={}){return this.proj({k,own:t,x,y,z:o.z||6,vz:o.vz||11,ang:this.r()*6,land,upd:Sim.drop})}
  static line(S,p,dt){const v=p.sp*dt;p.x+=Math.cos(p.ang)*v;p.y+=Math.sin(p.ang)*v;p.go+=v;for(const e of S.near(p.x,p.y,p.wid)){if(p.seen.has(e.id))continue;p.seen.add(e.id);S.dmg(e,p.dmg,p.own,{pierce:p.prc});S.em('spark',{x:e.x,y:e.y});if(p.push)S.push(e,p.push)}
    if(p.back&&p.go>=p.len){p.back=false;p.ang+=Math.PI;p.go=0;p.seen.clear();p.home=true}return p.go<p.len}
  // あとで やること
  later(d,f){this.q.push({t:this.t+d,f,hs:this.hs})}
  someFoes(n){const L=this.E.filter(e=>!e.dead&&!e.hid&&e.d>.2);const o=[];for(let i=0;i<n;i++)o.push(L.length?L[this.r()*L.length|0]:null);return o}
  // ---- ひっさつ
  // ひっさつを つかう いみが あるか：てきが 道に いる 時（ミミは 命が へっている 時も）
  ready(t){return t.sup>=1&&(t.k==='hajime'&&this.life<this.maxLife||this.E.some(e=>!e.dead&&e.d>0))}
  fire(t){if(t.sup<1||t.sleep>0||t.mv>0)return false;t.sup=0;t.sa=1.2;t.a=0;this.em('super',{t});this.hs=1;SUP[t.k](this,t,this.stat(t));this.hs=0;return true}
  step(dt){
    if(this.over)return;this.t+=dt;
    // なみ
    if(this.endless&&this.wave>=this.waves.length-2)this.waves.push(endWave(this,this.waves.length));
    if(this.wave<this.waves.length){const idle=this.wave>this.from&&!this.E.length&&!this.q.some(q=>q.sp);if(idle&&this.next>2.2)this.next=2.2;this.next-=dt;if(this.next<=0){const g=this.waves[this.wave++];this.next=this.wave<this.waves.length?17+this.wave*.9:0;let n=0;
      for(const s of g)for(let i=0;i<s.n;i++){n++;this.q.push({t:this.t+s.del+i*s.iv,sp:1,f:()=>this.spawn(s.k,s.path<0?i%this.paths.length:s.path)})}
      if(this.wave>1)this.bat+=12+this.wave*4;if(this.T.some(t=>t.k==='hajime'&&t.rk>2)&&this.life<this.maxLife){this.life++;this.em('cure',{})}this.em('wave',{n:this.wave,last:this.wave===this.waves.length,boss:g.find(s=>FOES[s.k].boss)})}}
    if(this.q.length){let w=0;const Q=this.q,due=[];for(const a of Q){if(a.t<=this.t)due.push(a);else Q[w++]=a}Q.length=w;for(const a of due){this.hs=a.hs||0;a.f(this)}this.hs=0}
    this.bat+=dt*3.2;if(this.comboT>0&&(this.comboT-=dt)<=0)this.combo=0;if(this.stopT>0)this.stopT-=dt;if(this.boost>0)this.boost-=dt;
    // てきの うごき
    for(const e of this.E){if(e.dead)continue;e.age+=dt;if(e.hit>0)e.hit-=dt;if(e.ice>0)e.ice-=dt;if(e.burnT>0){e.burnT-=dt;this.dmg(e,e.burn*dt,null,{pierce:1});if(e.dead)continue}
      if(e.pull>0){const v=Math.min(e.pull,dt*6);e.pull-=v;e.d+=e.ps*v}
      if(e.kb>0||e.stun>0){e.held=(e.held||0)+(e.kb>0?Math.min(e.kb,dt*7)/e.sp:dt);if(e.held>HELD&&!e.tm){e.tm=1;this.em('rage',{x:e.x,y:e.y,e})}}
      if(e.kb>0){const v=Math.min(e.kb,dt*7);e.kb-=v;e.d=Math.max(0,e.d-v)}else if(this.stopT>0||e.stun>0){if(e.stun>0)e.stun-=dt}else{let s=e.sp;if(e.f.rage&&e.hp<e.max*.55){s*=e.f.boss?1.35:1.9;if(!e.rg){e.rg=1;this.em('rage',{x:e.x,y:e.y,e})}}{const z=e.z;if(z==='>')s*=1.9;else if(z==='~'&&!e.f.fly)s*=.5;if(e.ch>0){e.ch-=dt;s*=1.35}}if(e.slowT>0){e.slowT-=dt;s*=1-e.slow;if(e.slowT<=0)e.slow=0}e.d+=s*dt;
        e.c+=dt;if(e.f.heal&&e.c>1){e.c=0;let h=0;for(const q of this.near(e.x,e.y,1.4))if(q!==e&&q.hp<q.max){q.hp=Math.min(q.max,q.hp+q.max*.07);h=1}if(h)this.em('heal',{x:e.x,y:e.y})}
        if(e.f.sleep&&e.c>(e.f.boss?7:6)&&e.d>1){e.c=0;let b=null,bd=3.2;for(const t of this.T){const q=Math.hypot(t.x-e.x,t.y-e.y);if(!(t.sleep>0)&&q<bd){bd=q;b=t}}if(b){b.sleep=7;this.em('sleep',{t:b,x:e.x,y:e.y})}}
        if(e.f.warp&&e.c>(e.f.boss?6:3.4)&&e.d>.6&&!e.f.sleep||e.f.warp&&e.f.sleep&&e.age-(e.wp||0)>5){e.wp=e.age;if(!e.f.sleep)e.c=0;const x=e.x,y=e.y,L=this.paths[e.p].len;if(e.d<L-2.2){e.d=Math.min(L-2.2,e.d+(e.f.boss?1.5:1.7));this.pos(e);this.em('warp',{x,y,X:e.x,Y:e.y})}}
        if(e.f.spawn&&e.age-(e.lsp||0)>6){e.lsp=e.age;for(let i=0;i<5;i++)this.spawn(e.f.spawn,e.p,{d:e.d+.3+i*.16});this.em('call2',{x:e.x,y:e.y})}}
      if(e.f.dig){e.dg+=dt;if(e.dg>5.2)e.dg=0;const u=e.dg>3.6&&e.d>.8;if(u!==!!e.ug){e.ug=u;this.em('dig',{x:e.x,y:e.y})}}
      if(e.f.cheer&&(e.ct=(e.ct||0)-dt)<=0){e.ct=.8;for(const q of this.near(e.x,e.y,1.6))if(q!==e&&!q.f.cheer)q.ch=1;this.em('cheer',{x:e.x,y:e.y})}
      this.pos(e);e.z=this.zone(e);e.hid=!!e.ug||e.z==='=';if(e.d>=this.paths[e.p].len-.35){e.dead=e.gone=true;if(!e.f.coin){this.life-=e.f.dm||1;const q=e.f.fly?'fly':'gnd';this.lost[q]=(this.lost[q]||0)+(e.f.dm||1);this.em('leak',{e,x:e.x,y:e.y,v:e.f.dm||1})}if(this.life<=0){this.life=0;this.over='lose';this.em('over',{win:false});return}}}
    // おもちゃ
    const mk=this.T.filter(t=>t.k==='taiko'&&t.rk>2&&!(t.sleep>0)&&!(t.mv>0));
    for(const t of this.T){t.a+=dt;if(t.sa>0)t.sa-=dt;if(t.sleep>0){t.sleep-=dt;continue}if(t.mv>0){t.mv-=dt;continue}
      let sp=1;t.bf=0;if(this.boost>0){sp*=2;t.bf=1}else for(const m of mk)if(m!==t&&Math.hypot(m.x-t.x,m.y-t.y)<=this.rng(m)){sp*=1.3;t.bf=1;break}
      t.cd-=dt*sp;t.sup=Math.min(1,t.sup+dt/t.def.sup*(this.E.length?1:.25)*(t.pr?1.25:1));ATK[t.k](this,t,dt*sp)}
    // とんでいる もの
    {let w=0;const P=this.P;const n=P.length;for(let i=0;i<n;i++){const p=P[i];p.t+=dt;this.hs=p.hs;if(p.upd(this,p,dt))P[w++]=p}this.hs=0;for(let i=n;i<P.length;i++)P[w++]=P[i];P.length=w}
    {let w=0;const E=this.E;for(const e of E)if(!e.dead)E[w++]=e;E.length=w}
    if(this.wave>=this.waves.length&&!this.E.length&&!this.q.some(q=>q.sp)){this.over='win';this.em('over',{win:true})}
  }
  get stars(){return this.life>=this.maxLife?3:this.life>=this.maxLife*.5?2:1}
}
const aim=(t,e)=>{t.ang=Math.atan2(e.y-t.y,e.x-t.x)};
const D=(S,t)=>S.stat(t);
// まい回の こうげき。cd が 0 に なったら うつ
const every=(f)=>(S,t,dt)=>{if(t.cd>0)return;const e=S.first(t.x,t.y,S.rng(t),!t.def.ground);if(!e){t.cd=.08;return}t.cd=t.def.cd;t.a=0;aim(t,e);S.em('atk',{t});f(S,t,e,D(S,t))};
const inCone=(S,t,len,w)=>S.near(t.x,t.y,len).filter(e=>{let a=Math.atan2(e.y-t.y,e.x-t.x)-t.ang;a=Math.abs(Math.atan2(Math.sin(a),Math.cos(a)));return a<w||Math.hypot(e.x-t.x,e.y-t.y)<.5});
const beam=(S,t,a,len,w,d,o)=>{const c=Math.cos(a),s=Math.sin(a);for(const e of S.E){if(e.dead||e.hid)continue;const dx=e.x-t.x,dy=e.y-t.y,u=dx*c+dy*s,v=Math.abs(-dx*s+dy*c);if(u>-.1&&u<len+e.r*.5&&v<w+e.r*.6)S.dmg(e,d,t,o)}};
const chain=(S,t,e,n,d,r=2.1)=>{const pts=[[t.x,t.y,1]],seen=new Set();while(e&&n-->0){seen.add(e.id);pts.push([e.x,e.y,.35]);const x=e.x,y=e.y;S.dmg(e,d,t);let b=null,bd=r*r;for(const q of S.E){if(q.dead||q.hid||seen.has(q.id)||q.d<0)continue;const l=(q.x-x)**2+(q.y-y)**2;if(l<bd){bd=l;b=q}}e=b}S.em('chain',{pts,t})};
const meteor=(S,t,e,d,r=.85)=>{const x=e?e.x+e.dx*.35:1+S.r()*(S.W-2),y=e?e.y+e.dy*.35:1+S.r()*(S.H-2);S.rain('hosi',x,y,t,(S,p)=>S.boom(p.x,p.y,r,d,t,{c:'star'}),{z:7,vz:15})};
const plane=(S,t,e,d,a)=>S.shot('plane',t,e,{sp:6.5,turn:5,ang:a,re:3,z:.9,land:(S,p,e)=>{if(e)S.dmg(e,d,t);S.em('spark',{x:p.x,y:p.y})}});
const flameRun=(S,t,path,d0,dir,n,d,gap=.05)=>{for(let i=0;i<n;i++)S.later(i*gap,S=>{const q=d0+dir*i*.42;if(q<0||q>S.paths[path].len)return;const o=S.paths[path].at(q);for(const e of S.near(o.x,o.y,.55)){if(e.fr===t.id&&S.t-e.frT<.5)continue;e.fr=t.id;e.frT=S.t;S.dmg(e,d,t);e.burn=Math.max(e.burn,d*.35);e.burnT=2}S.em('flame',{x:o.x,y:o.y})})};
const nearPath=t=>{let b=0;t.near.forEach((n,i)=>{if(n.dist<t.near[b].dist)b=i});return b};
// ---- お話の なかまの わざ（すがたごと）
const splash=(k,S,t,e,d,r,o={})=>S.shot(k,t,e,{sp:o.sp||8.5,arc:o.arc||.9,re:1.4,land:(S,p,e)=>{if(e)S.dmg(e,d,t);for(const q of S.near(p.x,p.y,r))if(q!==e){S.dmg(q,d*.7,t);if(o.push)S.push(q,o.push)}if(e&&o.push)S.push(e,o.push);S.em('boom',{x:p.x,y:p.y,r,c:o.c||'dust'})}});
const punch=(S,t,d,o={})=>S.proj({k:o.k||'fist',own:t,x:t.x,y:t.y,z:.7,ang:o.ang===undefined?t.ang:o.ang,sp:o.sp||8.5,len:o.len||S.rng(t)+1,go:0,wid:o.wid||.45,dmg:d,prc:1,push:o.push||0,big:o.big,seen:new Set(),upd:Sim.line});
const march=(S,t,path,n,d,at)=>{const L=S.paths[path].len;for(let i=0;i<n;i++)S.later(i*.28,S=>S.roller('heitai',t,path,Math.min(L-.4,at),{sp:2.1,len:7,dmg:d,push:.15,wid:.42,off:((i%3)-1)*.2,n:i}))};
const some=(S,t,n,e)=>{const L=S.near(t.x,t.y,S.rng(t)),o=[e];for(let i=1;i<n;i++)o.push(L.length?L[S.r()*L.length|0]:e);return o};
const spout=(S,t,path,d0,d,n=3)=>{for(let i=0;i<n;i++)S.later(i*.12,S=>{const q=d0-i*.8;if(q<.1)return;const o=S.paths[path].at(q);S.boom(o.x,o.y,.8,d,t,{c:'mizu',push:.7});for(const e of S.near(o.x,o.y,.8))S.slowIt(e,.45,1.6)})};
const ATK={
 tsumiki:every((S,t,e,d)=>{const n=++t.n,R=t.rk;
  if(R<2){const go=e=>S.shot('block',t,e,{sp:9,arc:.6,re:1,land:(S,p,e)=>{if(e)S.dmg(e,d,t);S.em('spark',{x:p.x,y:p.y})}});go(e);if(t.up>2)S.later(.09,S=>go(some(S,t,2,e)[1]));return}
  if(R===2){some(S,t,2+(t.up>2),e).forEach((q,i)=>S.later(i*.09,S=>S.shot('block',t,q,{sp:9,arc:.6,re:1,land:(S,p,e)=>{if(e)S.dmg(e,d,t);S.em('spark',{x:p.x,y:p.y})}})));if(n%4===0){t.pn=0;punch(S,t,d*2.6,{push:.8});S.em('jet',{t})}return}
  some(S,t,(R>3?3:2)+(t.up>2),e).forEach((q,i)=>S.later(i*.08,S=>splash('tama',S,t,q,d,R>3?.95:.85)));if(R>3&&n%4===0){punch(S,t,d*3,{push:1,wid:.62,len:S.rng(t)+1.6,big:1});S.em('jet',{t})}if(n%8===0)march(S,t,e.p,R>3?3:2,d*1.8,t.near[e.p].d+1.4)}),
 ahiru:every((S,t,e,d)=>{const n=++t.n,w=t.rk>2&&S.r()<.24;for(const q of inCone(S,t,S.rng(t)+.2,.42)){S.dmg(q,d,t);S.slowIt(q,.32+.04*t.up,1);if(w)S.push(q,.8)}S.em('water',{t});if(t.rk===2&&n%6===0)splash('mizu',S,t,e,d*4,.9,{c:'mizu',push:.4});if(t.rk>2&&n%6===0)spout(S,t,e.p,e.d+.5,d*4)}),
 taiko:every((S,t,e,d)=>{const z=t.rk>1&&S.r()<.35;for(const q of S.near(t.x,t.y,S.rng(t))){S.dmg(q,d,t);if(z)S.stunIt(q,.45)}S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'drum'});if(t.rk>2)chain(S,t,e,5+t.up,d*.5)}),
 bikkuri:every((S,t,e,d)=>{S.later(.12,S=>{for(const q of S.near(e.x,e.y,.62)){S.dmg(q,d,t);S.push(q,.55);if(t.rk>2)S.stunIt(q,.7)}S.em('punch',{x:e.x,y:e.y,t})});t.hx=e.x;t.hy=e.y}),
 kuruma:every((S,t,e,d)=>{const n=t.near[e.p];S.roller('car',t,e.p,Math.min(S.paths[e.p].len-.5,n.d+1.6),{sp:6,len:6+t.up,dmg:d,push:.12})}),
 kendama:every((S,t,e,d)=>{for(const q of t.rk>2?[-.2,.2]:[0])S.proj({k:'ball',own:t,x:t.x,y:t.y,ang:t.ang+q,sp:9,len:S.rng(t)+.3,go:0,wid:.34,dmg:d,back:true,seen:new Set(),upd:Sim.line})}),
 hikouki:every((S,t,e,d)=>{const L=S.near(t.x,t.y,S.rng(t));const n=3+(t.up>1)+(t.up>3)+(t.rk>2?3:0);for(let i=0;i<n;i++)plane(S,t,L.length?L[S.r()*L.length|0]:e,d,t.ang+(i-(n-1)/2)*.9)}),
 koma:every((S,t,e,d)=>{const n=t.near[e.p];for(let i=0;i<(t.rk>2?2:1);i++)S.roller('top',t,e.p,n.d+.9+i*1.1,{sp:.55,len:9,life:3.6,tick:.24,wid:.55,dmg:d,off:(S.r()-.5)*.3})}),
 shabon:every((S,t,e,d)=>S.shot('bubble',t,e,{sp:5,z:.7,re:1.2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.7+.07*t.up+(t.rk>2?.45:0))){S.stunIt(q,1.25);q.bub=1.25;S.later(1.2,S=>{if(!q.dead)S.dmg(q,d,t)})}S.em('bubble',{x:p.x,y:p.y,r:.75});S.later(1.2,S=>S.em('pop',{x:p.x,y:p.y,r:.75}))}})),
 mokkin:every((S,t,e,d)=>S.shot('note',t,e,{sp:7,arc:.4,re:1.5,land:(S,p,e)=>{if(e)S.dmg(e,d,t);for(const q of S.near(p.x,p.y,.6))if(q!==e)S.dmg(q,d*.6,t);S.em('spark',{x:p.x,y:p.y,c:1})}})),
 roketto:every((S,t,e,d)=>{for(let i=0;i<(t.rk>2?2:1);i++)S.later(i*.16,S=>S.shot('rocket',t,e,{sp:6,arc:1.5,re:2,land:(S,p)=>S.boom(p.x,p.y,1.05+.07*t.up,d,t,{c:'fire'})}))}),
 biidama:every((S,t,e,d)=>S.proj({k:'marble',own:t,x:t.x,y:t.y,z:.3,ang:t.ang,sp:13,len:9,go:0,wid:.3,dmg:d,prc:1,push:.2,seen:new Set(),upd:Sim.line})),
 robo(S,t,dt){if(t.bm>0){t.bm-=dt;t.tk=(t.tk||0)-dt;t.ang+=t.bs*dt;if(t.tk<=0){t.tk=.14;beam(S,t,t.ang,S.rng(t),.24+.03*t.up+(t.rk>2?.16:0),S.stat(t),{})}t.beam=t.bm>0?{a:t.ang,l:S.rng(t),w:.24+.03*t.up+(t.rk>2?.16:0)}:null;return}if(t.sb>0)return;if(t.cd>0)return;const e=S.first(t.x,t.y,S.rng(t));if(!e){t.cd=.1;return}t.cd=t.def.cd;t.a=0;aim(t,e);t.bs=(S.r()<.5?-1:1)*.75;t.ang-=t.bs*.45;t.bm=1.1;t.tk=0;S.em('atk',{t})},
 kikansha:every((S,t,e,d)=>{const L=S.paths[e.p].len;for(let i=0;i<(t.rk>2?6:4);i++)S.later(i*.11,S=>S.roller('train',t,e.p,Math.min(L-.3,t.near[e.p].d+2),{sp:7.5,len:99,dmg:i?d*(t.rk>2?.5:.35):d,push:i?0:.7,wid:.6,n:i}))}),
 orugoru(S,t,dt){if(t.cd>0)return;t.cd=t.def.cd;const L=S.near(t.x,t.y,S.rng(t));if(!L.length)return;t.a=0;const n=++t.n,fin=t.rk>2&&n%5===0;for(const e of L){S.dmg(e,S.stat(t)*(fin?6:1),t);S.slowIt(e,.24+.03*t.up+(t.rk>1?.08:0),.6)}S.em('dance',{t});if(fin)S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'gold'});if(t.rk>1&&n%3===0)for(let i=0;i<3;i++){const e=L[S.r()*L.length|0];S.shot('hane',t,e,{sp:6.5,turn:6,ang:i*2.1+n,re:2,z:.9,land:(S,p,e)=>{if(e)S.dmg(e,S.stat(t)*3,t);S.em('spark',{x:p.x,y:p.y,c:1})}})}},
 kaiju(S,t,dt){const e=S.first(t.x,t.y,S.rng(t)-.1);t.fl=!!e;if(!e)return;let a=Math.atan2(e.y-t.y,e.x-t.x)-t.ang;a=Math.atan2(Math.sin(a),Math.cos(a));t.ang+=Math.max(-6*dt,Math.min(6*dt,a));t.a=0;if(t.cd>0)return;t.cd=t.def.cd;const d=S.stat(t),n=++t.n;for(const q of inCone(S,t,S.rng(t),t.rk>2?.55:.36)){S.dmg(q,d,t);q.burn=Math.max(q.burn,d*1.4*(t.rk>1?2:1));q.burnT=2.2}S.em('fire',{t});if(t.rk===2&&n%14===0)punch(S,t,d*9,{k:'hpunch',push:.5});if(t.rk>2&&n%16===0)flameRun(S,t,e.p,e.d+.4,-1,6,d*5)},
 prism:every((S,t,e,d)=>chain(S,t,e,7+t.up,d)),
 planet(S,t,dt){if(t.cd>0)return;const L=S.someFoes(3+(t.up>1)+(t.up>3));if(!L[0]){t.cd=.2;return}t.cd=t.def.cd;t.a=0;S.em('atk',{t});L.forEach((e,i)=>S.later(i*.12,S=>meteor(S,t,e&&!e.dead?e:S.someFoes(1)[0],S.stat(t))))},
 dragon:every((S,t,e,d)=>{const dd=e.d;flameRun(S,t,e.p,dd,-1,11+t.up,d);flameRun(S,t,e.p,dd,1,5,d);S.em('breath',{t,x:e.x,y:e.y})}),
 king:every((S,t,e,d)=>S.later(.28,S=>{for(const q of S.near(t.x,t.y,S.rng(t))){S.dmg(q,d,t);S.stunIt(q,.45)}S.em('pulse',{x:t.x,y:t.y,r:S.rng(t),c:'gold',big:1})}))
,
 yoyo(S,t,dt){const n=1+(t.up>0),L=S.near(t.x,t.y,S.rng(t)+.3);t.on=L.length>0;if(!t.on){t.sp1=Math.max(0,(t.sp1||0)-dt*2);return}t.sp1=Math.min(1,(t.sp1||0)+dt*4);t.ph=(t.ph||0)+dt*7;t.a=0;if(t.cd>0)return;t.cd=t.def.cd;for(let i=0;i<n;i++){const a=t.ph+i*Math.PI,R=S.rng(t)*.8*t.sp1,x=t.x+Math.cos(a)*R,y=t.y+Math.sin(a)*R;for(const e of S.near(x,y,.52)){S.dmg(e,S.stat(t),t);S.em('spark',{x:e.x,y:e.y})}}},
 dice:every((S,t,e,d)=>{const n=1+(S.r()*6|0);t.n=n;S.shot('dice',t,e,{sp:7,arc:1.1,re:1.5,land:(S,p)=>{S.boom(p.x,p.y,n===6?1.5:.55+n*.06,d*(n===6?9:n),t,{c:n===6?'fire':'dust',push:n>3?.4:0});S.em('num',{x:p.x,y:p.y,n})}}).n=n}),
 crayon:every((S,t,e,d)=>{for(let i=0;i<2+t.up;i++)S.later(i*.12,S=>S.paintAt(t,e.p,e.d-.2+i*.75,d*.62))}),
 matryo:every((S,t,e,d)=>{const go=(x,y,e,lv,dm)=>{const p=S.shot('doll',{x,y},e,{sp:7,arc:.8,re:2,land:(S,p)=>{S.boom(p.x,p.y,.45+lv*.16,dm,t,{c:'dust'});if(lv>0)for(let i=0;i<2;i++){const q=S.near(p.x,p.y,2.2),n=q.length?q[S.r()*q.length|0]:null;const f=n||{x:p.x+(S.r()-.5)*2,y:p.y+(S.r()-.5)*2,dead:false};go(p.x,p.y,f,lv-1,dm*.62)}}});p.own=t;p.s=[.7,.95,1.25][lv]};go(t.x,t.y,e,2,d)}),
 jishaku:every((S,t,e,d)=>{const L=S.near(t.x,t.y,S.rng(t));for(const q of L){const n=t.near[q.p].d-.3,g=n-q.d;q.ps=Math.sign(g)||1;q.pull=Math.min(Math.abs(g),q.f.boss?.15:g>0?.5:2);S.dmg(q,d,t);S.stunIt(q,.35)}S.em('magnet',{t,r:S.rng(t)})}),
 heli(S,t,dt){if(t.hx===undefined){t.hx=t.x;t.hy=t.y}let e=t.tg;if(!e||e.dead||e.hid||(t.rt=(t.rt||0)-dt)<0){t.rt=2;let b=null,bv=-1;for(const q of S.E){if(q.dead||q.hid||q.d<.3)continue;const v=S.near(q.x,q.y,1).length+q.d*.05+(q.f.boss?6:0);if(v>bv){bv=v;b=q}}t.tg=e=b}const tx=e?e.x:t.x,ty=e?e.y+.5:t.y,dx=tx-t.hx,dy=ty-t.hy,l=Math.hypot(dx,dy),v=Math.min(l,dt*3.4);if(l>.02){t.hx+=dx/l*v;t.hy+=dy/l*v}if(!e){return}t.ha=Math.atan2(e.y-t.hy,e.x-t.hx);if(t.cd>0||l>1.6)return;t.cd=t.def.cd;t.a=0;for(const q of S.near(e.x,e.y,.5+.1*t.up))S.dmg(q,S.stat(t)*(q===e?1:.6),t);S.em('gun',{x:t.hx,y:t.hy,X:e.x,Y:e.y})},
 usagi:every((S,t,e,d)=>S.shot('magic',t,e,{sp:8,arc:.3,re:2,land:(S,p)=>{for(const q of S.near(p.x,p.y,.8)){if(!q.f.boss&&q.k!=='iwa'&&!q.f.coin&&S.r()<.14+.02*t.up+(t.rk>2?.16:0)){q.rv=1;S.em('candy',{x:q.x,y:q.y});S.coins++;S.dmg(q,1e9,t,{pierce:1})}else S.dmg(q,d,t)}S.em('boom',{x:p.x,y:p.y,r:.7,c:'star',n:1})}})),
 hammer:every((S,t,e,d)=>S.later(.24,S=>{const x=e.x,y=e.y;S.dmg(e,d,t,{pierce:1});for(const q of S.near(x,y,.75))if(q!==e)S.dmg(q,d*.4,t);if(!e.dead)S.stunIt(e,.8);S.em('hammer',{t,x,y})})),
 snow:every((S,t,e,d)=>{for(const q of S.near(e.x,e.y,1.25+.12*t.up)){S.dmg(q,d,t);S.freeze(q,1.15)}S.em('snow',{x:e.x,y:e.y,r:1.4,t})}),
 gattai:every((S,t,e,d)=>S.proj({k:'fist',own:t,x:t.x,y:t.y,z:.7,ang:t.ang,sp:9,len:10,go:0,wid:.62,dmg:d,prc:1,push:.8,seen:new Set(),upd:Sim.line})),
 hajime:every((S,t,e,d)=>{for(const q of S.near(t.x,t.y,S.rng(t))){S.dmg(q,d,t);S.slowIt(q,.35,1)}for(const m of S.T)if(m!==t&&Math.hypot(m.x-t.x,m.y-t.y)<S.rng(t)){m.sup=Math.min(1,m.sup+.02);m.sleep=0}S.em('love',{x:t.x,y:t.y,r:S.rng(t)});if(t.rk>2)for(let i=0;i<2;i++)S.later(i*.15,S=>meteor(S,t,S.someFoes(1)[0]||e,d*.9,.9))}),
};
const SUP={
 yoyo(S,t,d){for(let i=0;i<5;i++)S.proj({k:'yoyo',own:t,x:t.x,y:t.y,z:.5,tk:0,ph:i*Math.PI*2/5,upd(S,p,dt){const R=.6+2.6*Math.abs(Math.sin(p.t*1.5)),a=p.ph+p.t*6;p.x=t.x+Math.cos(a)*R;p.y=t.y+Math.sin(a)*R;p.tk-=dt;if(p.tk<=0){p.tk=.1;for(const e of S.near(p.x,p.y,.7)){S.dmg(e,d*1.6,t);S.em('spark',{x:e.x,y:e.y})}}return p.t<4.4}})},
 dice(S,t,d){for(let i=0;i<12;i++)S.later(.1+i*.13,S=>{const e=S.someFoes(1)[0];const x=e?e.x:S.W/2,y=e?e.y:S.H/2;const p=S.rain('dice',x,y,t,(S,p)=>{S.boom(p.x,p.y,1.35,d*7,t,{c:'fire'});S.em('num',{x:p.x,y:p.y,n:6})});p.n=6})},
 crayon(S,t,d){S.paths.forEach((P,j)=>{for(let i=0;i<P.len/.8;i++)S.later(i*.035,S=>S.paintAt(t,j,.4+i*.8,d*.95,{life:6,wid:.7}))})},
 matryo(S,t,d){for(let i=0;i<34;i++)S.later(i*.07,S=>{const e=S.someFoes(1)[0];const x=e?e.x+(S.r()-.5):S.r()*S.W,y=e?e.y+(S.r()-.5):S.r()*(S.H-1);S.rain('doll',x,y,t,(S,p)=>S.boom(p.x,p.y,.9,d*1.5,t,{c:'dust'})).s=.8+S.r()*.7})},
 jishaku(S,t,d){S.em('magnet',{t,r:Math.max(9,S.H),all:1});for(const e of S.E){if(e.dead)continue;const g=t.near[e.p].d-.2-e.d;e.ps=Math.sign(g)||1;e.pull=Math.min(Math.abs(g),e.f.boss?.3:g>0?2:9);S.stunIt(e,2.6)}S.later(1.5,S=>{for(const e of S.near(t.x,t.y,3))S.dmg(e,d*9,t);S.em('boom',{x:t.x,y:t.y,r:3,c:'star',n:9})})},
 heli(S,t,d){for(let i=0;i<5;i++)S.proj({k:'heli',own:t,x:t.x,y:t.y,z:1.3,ang:0,tk:0,rt:0,upd(S,p,dt){if(!p.tg||p.tg.dead||(p.rt-=dt)<0){p.rt=.9;p.tg=S.someFoes(1)[0]}const e=p.tg,X=e?e.x+Math.cos(i*1.3)*.8:S.W/2+Math.cos(p.t+i)*2.5,Y=e?e.y+Math.sin(i*1.3)*.8:S.H/2+Math.sin(p.t+i)*3;p.x+=(X-p.x)*Math.min(1,dt*4);p.y+=(Y-p.y)*Math.min(1,dt*4);if(e)p.ang=Math.atan2(e.y-p.y,e.x-p.x);p.tk-=dt;if(e&&p.tk<=0){p.tk=.11;for(const q of S.near(e.x,e.y,.6))S.dmg(q,d*.9,t);S.em('gun',{x:p.x,y:p.y,X:e.x,Y:e.y})}return p.t<5}})},
 usagi(S,t,d){for(let i=0;i<14;i++)S.later(i*.15,S=>{const L=S.E.filter(e=>!e.dead&&!e.hid&&!e.f.boss&&!e.f.coin&&e.d>0).sort((a,b)=>b.d-a.d),e=L[0];if(e){e.rv=1;S.em('candy',{x:e.x,y:e.y});S.coins+=2;S.dmg(e,1e9,t,{pierce:1})}else{const b=S.someFoes(1)[0];if(b)S.dmg(b,d*5,t)}})},
 hammer(S,t,d){for(let i=0;i<5;i++)S.later(.35+i*.42,S=>{let b=null;for(const e of S.E)if(!e.dead&&!e.hid&&e.d>.2&&(!b||e.hp>b.hp))b=e;const x=b?b.x:S.W/2,y=b?b.y:S.H/2;for(const e of S.near(x,y,1.7)){S.dmg(e,d*(e===b?2.6:1.1),t,{pierce:1});S.stunIt(e,.8)}S.em('hammer',{t,x,y,big:1})})},
 snow(S,t,d){S.em('blizzard',{});for(let i=0;i<8;i++)S.later(i*.55,S=>{for(const e of S.E)if(!e.dead){S.dmg(e,d*1.5,t);S.freeze(e,.75)}})},
 gattai(S,t,d){S.em('sword',{t});S.later(.75,S=>{for(const e of S.E)if(!e.dead){S.dmg(e,d*5.5,t,{pierce:1});S.push(e,1)}})},
 hajime(S,t,d){S.em('love',{x:t.x,y:t.y,r:9,big:1});S.life=Math.min(S.maxLife,S.life+2);S.boost=Math.max(S.boost,6);for(const m of S.T){m.sleep=0;if(m!==t)m.sup=Math.min(1,m.sup+.5)}for(const e of S.E)if(!e.dead){S.dmg(e,d*7,t);S.stunIt(e,1.5)}if(t.rk>2)for(let i=0;i<24;i++)S.later(.3+i*.08,S=>meteor(S,t,S.someFoes(1)[0],d*1.6,1.1))},
 tsumiki(S,t,d){const R=t.rk,tg=()=>S.first(t.x,t.y,4)||S.someFoes(1)[0],xy=(w=1.7)=>{const e=tg();return[(e?e.x:t.x)+(S.r()-.5)*w,(e?e.y:t.y)+(S.r()-.5)*w]};
  if(R===2){for(let i=0;i<14;i++)S.later(.1+i*.11,S=>{const e=S.someFoes(1)[0]||tg();if(!e)return;t.ang=Math.atan2(e.y-t.y,e.x-t.x);t.a=0;punch(S,t,d*4.5,{push:.9,wid:.6,len:9,sp:11,big:1});S.em('jet',{t})});return}
  if(R>3){S.em('oukan',{t});for(let i=0;i<44;i++)S.later(.5+i*.045,S=>{const e=S.someFoes(1)[0];S.rain('block',e?e.x+(S.r()-.5):S.r()*S.W,e?e.y+(S.r()-.5):S.r()*(S.H-1),t,(S,p)=>S.boom(p.x,p.y,1,d*1.9,t,{c:'dust'}))});S.later(2.7,S=>{for(const e of S.E)if(!e.dead){S.dmg(e,d*12,t,{pierce:1});S.stunIt(e,1.6);S.push(e,1.2)}S.em('oshiro',{t})});S.paths.forEach((p,j)=>march(S,t,j,8,d*3,p.len-.4));return}
  for(let i=0;i<(R>2?34:26);i++)S.later(.15+i*.05,S=>{const[x,y]=xy(R>2?2.2:1.7);S.rain(R>2?'tama':'block',x,y,t,(S,p)=>S.boom(p.x,p.y,R>2?.95:.7,d*1.7,t,{c:'dust'}))});if(R>2)S.paths.forEach((p,j)=>march(S,t,j,6,d*2.5,p.len-.4))},
 ahiru(S,t,d){for(let w=0;w<(t.rk>2?2:1);w++)S.later(w*1.2,S=>{S.em('wash',{w:t.rk>2});S.later(.35,S=>{for(const e of S.E){if(e.dead)continue;S.dmg(e,d*(t.rk>1?7:6),t);S.push(e,2.8);S.slowIt(e,.5,3)}})})},
 taiko(S,t,d){for(let i=0;i<7;i++)S.later(i*.26,S=>{const r=S.rng(t)+1.1+(t.rk>1?.5:0);for(const q of S.near(t.x,t.y,r)){S.dmg(q,d*1.7,t);S.stunIt(q,.3)}t.a=0;S.em('pulse',{x:t.x,y:t.y,r,c:'drum',big:1});if(t.rk>2){const e=S.someFoes(1)[0];if(e){chain(S,t,e,10,d*1.2,3);S.em('kaminari',{x:e.x,y:e.y})}}})},
 bikkuri(S,t,d){S.later(.3,S=>{const r=3;for(const q of S.near(t.x,t.y,r)){S.dmg(q,d*5,t);S.push(q,3.2);S.stunIt(q,.6)}S.em('punch',{x:t.x,y:t.y,t,big:1})})},
 kuruma(S,t,d){S.paths.forEach((p,j)=>{for(let i=0;i<9;i++)S.later(i*.16+j*.08,S=>S.roller('car',t,j,p.len-.4,{sp:8.5,len:99,dmg:d*1.5,push:.25,off:((i%3)-1)*.26,n:i}))})},
 kendama(S,t,d){const n=4;for(let i=0;i<n;i++)S.proj({k:'ball',own:t,x:t.x,y:t.y,z:.5,big:1,tk:0,ph:i*Math.PI*2/n,upd(S,p,dt){const R=Math.min(1,p.t*2)*2.6*Math.min(1,(4.4-p.t)*2),a=p.ph+p.t*7;p.x=t.x+Math.cos(a)*R;p.y=t.y+Math.sin(a)*R;p.tk-=dt;if(p.tk<=0){p.tk=.1;for(const e of S.near(p.x,p.y,.75)){S.dmg(e,d*.75,t);S.em('spark',{x:e.x,y:e.y})}}return p.t<4.4}})},
 hikouki(S,t,d){for(let i=0;i<60;i++)S.later(i*.04,S=>{const e=S.someFoes(1)[0];if(e)plane(S,t,e,d*1.5,i*.7)})},
 koma(S,t,d){for(let i=0;i<6;i++)S.later(i*.15,S=>{const j=i%S.paths.length;S.roller('top',t,j,Math.min(S.paths[j].len-.6,t.near[j].d+2.8-i*.9),{sp:.35,len:9,life:6,tick:.16,wid:.8,dmg:d*1.1,n:1})})},
 shabon(S,t,d){for(const e of S.E){if(e.dead)continue;S.stunIt(e,3.6);e.bub=3.6}S.em('bubble',{x:S.W/2,y:S.H/2,r:6,all:1});S.later(3.5,S=>{for(const e of S.E)if(!e.dead)S.dmg(e,d*4,t);S.em('pop',{x:S.W/2,y:S.H/2,r:6,all:1})})},
 mokkin(S,t,d){S.boost=8;S.em('boost',{});for(let i=0;i<16;i++)S.later(i*.4,S=>{const e=S.someFoes(1)[0];if(e)chain(S,t,e,3,d*1.5)})},
 roketto(S,t,d){for(let i=0;i<16;i++)S.later(i*.11,S=>{const e=S.someFoes(1)[0];if(e)S.shot('rocket',t,e,{sp:7.5,arc:2.6,re:3,land:(S,p)=>S.boom(p.x,p.y,1.3,d*1.5,t,{c:i%2?'fire':'star'})})})},
 biidama(S,t,d){const j=nearPath(t);S.paths.forEach((p,i)=>S.roller('bigmarble',t,i,p.len-.4,{sp:4.6,len:99,dmg:d*5,push:.9,wid:.85}))},
 robo(S,t,d){t.sb=3.2;t.bm=0;t.beam=null;const a0=t.ang;let k=0;S.proj({k:'none',x:t.x,y:t.y,upd(S,p,dt){t.ang=a0+p.t*4.6;t.beam={a:t.ang,l:7.5,w:.42,big:1};k-=dt;if(k<=0){k=.09;beam(S,t,t.ang,7.5,.46,d*1.5,{pierce:1})}t.sb=3.2-p.t;if(p.t>=3.2){t.beam=null;t.sb=0;return false}return true}})},
 kikansha(S,t,d){S.paths.forEach((p,j)=>{for(let w=0;w<3;w++)for(let i=0;i<5;i++)S.later(w*.9+i*.1+j*.3,S=>S.roller('train',t,j,p.len-.4,{sp:8.5,len:99,dmg:i?d*.5:d*1.8,push:i?0:1.2,wid:.7,n:i}))})},
 orugoru(S,t,d){S.stopT=5;S.em('stop',{});for(let i=0;i<10;i++)S.later(i*.5,S=>{for(const e of S.E)if(!e.dead)S.dmg(e,d*2.2,t);S.em('dance',{t,all:1})})},
 kaiju(S,t,d){if(t.rk>2)S.em('tobu',{t});for(let i=0;i<(t.rk>2?8:t.rk>1?6:5);i++)S.later(.2+i*.28,S=>{const e=S.someFoes(1)[0];const x=e?e.x:S.W/2,y=e?e.y:S.H/2;S.boom(x,y,1.9,d*9,t,{c:'fire',burn:d*3})});if(t.rk>2)S.paths.forEach((p,j)=>flameRun(S,t,j,p.len,-1,Math.ceil(p.len/.42),d*8,.03))},
 prism(S,t,d){for(let i=0;i<9;i++)S.later(i*.22,S=>{const e=S.someFoes(1)[0];if(e)chain(S,t,e,16,d*1.35,3.4)})},
 planet(S,t,d){for(let i=0;i<54;i++)S.later(.3+i*.06,S=>meteor(S,t,S.someFoes(1)[0],d*1.25,1.1));S.em('night',{})},
 dragon(S,t,d){S.em('fly',{t});S.paths.forEach((p,j)=>{for(let w=0;w<3;w++)S.later(.5+w*.8,S=>flameRun(S,t,j,p.len,-1,Math.ceil(p.len/.42),d*2,.028))})},
 king(S,t,d){for(let i=0;i<4;i++)S.later(.5+i*.75,S=>{for(const e of S.E)if(!e.dead){S.dmg(e,d*3.2,t);S.stunIt(e,.7);S.push(e,.5)}t.a=0;S.em('pulse',{x:t.x,y:t.y,r:9,c:'gold',big:2})})}
};
if(typeof module!=='undefined')module.exports={Sim,mkPath,pathsOf,dimOf,padsOf,mkWaves};
