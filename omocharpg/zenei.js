// 前の 組の 見せ方：てきの 手前で 横に ならんで 待ち、2〜3人ずつ とび出して、その子の 動きで たたいて もどる。
// 強さは 前と 同じ：待って いる 間の ふりを ためて（a.stk）、1回の とび出しで まとめて 当てる
'use strict';
let KOTAI=1;
const ZT={a:.18,h:.34,r:.42},ZG=2.15;let ZA=.93,ZB=.97,ZAB=1.05; // ための 秒・当たって 止まる 秒・もどる 秒・てきとの 間
Object.assign(Tatakai.prototype,{
 // 待つ 所：横 1れつ（まん中が すこし 手前の 弓なり）。ボスは まわりを かこむ
 zenInit(){const N=this.al.filter(a=>a.d.ro==='n'),b=this.boss&&this.en[0];let F=N.filter(a=>a.k!=='kuma');if(F.length<7){F.splice(F.length>>1,0,...N.filter(a=>a.k==='kuma'))}
  if(b){const R=b.r+1.5;for(const a of N){a.hx=b.x+Math.sin(a.th)*R*1.12;a.hz=b.z+Math.cos(a.th*.92)*R}}
  else{const m=F.length,s=Math.min(1.12,this.W*1.78/Math.max(1,m-1));F.forEach((a,i)=>{const u=i-(m-1)/2,k=m>1?Math.abs(u)/((m-1)/2):0;a.hx=u*s;a.hz=1.05-.4*k*k*Math.min(1,m/6)+(m>7&&i%2?.24:0)});const k=N.find(a=>a.k==='kuma'&&!F.includes(a));if(k)k.hz=1.9;for(const a of this.al)if(a.d.ro!=='n'){a.hz=Math.min(3.8,a.hz+.25);a.z=a.hz}}
  for(const a of N){a.x=a.hx;a.z=a.hz;a.stk=0;a.wt=-Math.random()}this.skT=0},
 // 1人の 1コマ
 zen(a,dt,f){const d=a.d;if(a.stk===undefined)a.stk=0;if(a.cd<-.05)a.cd=-.05;a.cd-=dt*f*((this.boss?ZAB:ZA)-1);if(a.cd<=0){if(a.stk<9)a.stk++;a.cd+=d.iv*(.9+Math.random()*.2)}
  const s=a.sk;if(s){s.t+=dt*Math.min(1.25,Math.max(.8,f));if(!s.h&&s.e.dead){const n=this.near(a,this.en)[0];if(n)s.e=n;else s.h=2}
   const e=s.e;if(!s.h){const dx=a.hx-e.x,dz=a.hz-e.z,l=Math.hypot(dx,dz)||1,R=e.r+(e.d.boss?.42:.4);s.px=e.x+dx/l*R;s.pz=e.z+dz/l*R;a.ry=Math.atan2(-dx,-dz)}
   const t=s.t,A=ZT.a,D=s.D;if(s.h===2&&t<A+D+ZT.h){s.x1=a.x;s.z1=a.z;s.px=a.x;s.pz=a.z;s.t=A+D+ZT.h}
   if(t<A){const u=t/A;s.p=0;s.u=u;const l=Math.hypot(a.hx-e.x,a.hz-e.z)||1;a.x=s.x0+(a.hx-e.x)/l*.18*u;a.z=s.z0+(a.hz-e.z)/l*.18*u}
   else if(t<A+D){const u=(t-A)/D,q=u*u*(1.6-.6*u);s.p=1;s.u=u;a.x=s.x0+(s.px-s.x0)*q;a.z=s.z0+(s.pz-s.z0)*q}
   else if(t<A+D+ZT.h){s.p=2;s.u=(t-A-D)/ZT.h;a.x=s.px;a.z=s.pz;if(!s.h){s.h=1;const n=Math.max(1,a.stk);a.stk=0;this.zenHit(a,e,n);if(this.over)return}}
   else{const u=Math.min(1,(t-A-D-ZT.h)/ZT.r),q=u*u*(3-2*u);s.p=3;s.u=u;a.x=s.px+(a.hx-s.px)*q;a.z=s.pz+(a.hz-s.pz)*q;if(u>=1){a.sk=null;a.wt=this.t}}return}
  if(a.hold>0){a.hold-=dt;return}
  const dx=a.hx-a.x,dz=a.hz-a.z,q=Math.hypot(dx,dz);if(q>.12){const v=Math.min(q,8*dt);a.x+=dx/q*v;a.z+=dz/q*v;if(q>.4)a.mv=1}const e=this.near(a,this.en)[0];if(e)a.ry=Math.atan2(e.x-a.x,e.z-a.z)},
 // つぎに とび出す 子を えらぶ。人数が 少ない 時は 待たせない
 zenGo(dt){if((this.skT-=dt)>0||this.guard>0||this.runT>0)return;const N=this.al.filter(a=>a.d.ro==='n'),n=N.length,on=N.filter(a=>a.sk).length,M=n<=3?n:this.boss?Math.max(4,Math.ceil(n*.5)):n<=6?2:n<=12?3:4;if(on>=M)return;
  let b=null,w=1e9;for(const a of N){if(a.sk||a.st>0||a.at>0||a.hold>0||!(a.stk>0)||Math.hypot(a.hx-a.x,a.hz-a.z)>1.4)continue;const v=(this.ms&&this.ms.a===a?-99:0)+(a.ch?-50:0)+a.wt-a.stk*.35;if(v<w){w=v;b=a}}if(!b)return;
  const[e,q]=this.near(b,this.en);if(!e||q>5.4)return;const l=Math.hypot(e.x-b.x,e.z-b.z);b.sk={e,t:0,h:0,x0:b.x,z0:b.z,D:clamp(l/8.5,.2,.42),p:0,u:0,px:e.x,pz:e.z};this.ev.push({k:'tobi',a:b,e});this.skT=n<=3?0:this.boss?.14:.24},
 // ためた 回数ぶんの 計算を 前と 同じ 式で して、同じ てきの 数字は 1つに まとめる
 zenHit(a,e,n){const i0=this.ev.length;for(let i=0;i<n&&!this.over;i++){const T=e.dead?this.near(a,this.en)[0]:e;if(!T)break;if(a.ch){a.ch=0;this.ev.push({k:'line',a,e:T,w:a.d.w});this.hit(a,T,a.d.w.m);if(a.d.hx)HENS.fire(this,a,T)}else this.waza(a,T)}
  const L=this.ev.splice(i0),m=new Map(),o=[{k:'zan',a,e,n}];for(const v of L){const key=v.a===a&&(v.k==='hit'?v.e.id:/^(area|stun|line|crit|pull|dice)$/.test(v.k)?v.k:'');if(key===''||key===false){o.push(v);continue}const p=m.get(key);if(!p){m.set(key,v);o.push(v)}else if(v.k==='hit'){p.n+=v.n;p.cr=p.cr||v.cr;p.wk=p.wk||v.wk;if(!v.sub)p.sub=0}else if(v.k==='dice')p.n=Math.max(p.n,v.n)}this.ev.push(...o)}
});
// ---------- 見た目：その子らしい とび出し方
const ZSTY={kuma:'fumi',ken:'kiri',tate:'tai',dora:'fumi',nabe:'furi',kaizoku:'niren',jishaku:'furi',kiba:'totu',buriki:'pan',kaiju:'kami',koma:'mawa',kuru:'kami',dice:'koro',kikansha:'totu',dragon:'kami',hajime:'furi'};
// もどり値 [高さ, 前へ たおす, よこへ ひねる, たてに 回る, 大きさ, 前後の のび]
function zePose(a){const s=a.sk,k=ZSTY[a.k]||'kiri',p=s.p,u=s.u,e=u*u*(3-2*u);if(p===0)return[-.05*e,k==='totu'?.1:.28*e,k==='kiri'||k==='niren'?.7*e:0,0,1+.12*e,1-.16*e];
 if(p===3)return[.5*Math.sin(u*PI),-.22*(1-u),0,k==='mawa'?(1-u)*TAU:0,1.3-.3*u,1];
 const j=Math.sin(Math.min(1,u)*PI),h=Math.sin(u*PI/2);
 if(p===1)return k==='fumi'?[1.5*Math.sin(u*PI*.62),-.35*u,0,0,1.12+.2*u,1.08]:k==='furi'?[.95*j,.75*h,0,0,1.12+.2*u,1.06]:k==='mawa'?[.12,-.18,0,u*TAU*1.5,1.12+.22*u,1]:k==='koro'?[.55*j,-u*TAU,0,0,1.12+.2*u,1]:k==='tai'?[.1,-.5*u,0,0,1.12+.25*u,.94]:k==='totu'?[.08,-.3,.06*Math.sin(u*30),0,1.12+.22*u,1]:k==='kami'?[.35*j,.35*h,0,0,1.12+.34*u,1.12]:k==='pan'?[.05,-.1,.9*u,0,1.12+.2*u,1]:[.3*j,-.12,1.1,0,1.12+.2*u,1];
 // 当たる しゅんかん：ぐっと 止まる
 const v=Math.min(1,u*2.6);return k==='fumi'?[.95*(1-v),-.1,0,0,1.38,1-.3*Math.sin(v*PI)]:k==='furi'?[.1*(1-v),lerp(.75,-.95,v),0,0,1.34,1]:k==='mawa'?[.12,-.1,0,u*TAU*1.6,1.36,1]:k==='koro'?[.18*(1-v),0,0,0,1.36,1-.22*Math.sin(v*PI)]:k==='tai'?[.05,lerp(-.5,-.2,v),0,0,1.4,1-.12*Math.sin(v*PI)]:k==='totu'?[.05,-.3,0,0,1.38,1]:k==='kami'?[.12,lerp(.35,-.75,v),0,0,1.46,1]:k==='pan'?[.05,-.2,lerp(.9,-1.1,v),0,1.36,1]:k==='niren'?[.12,-.2,u<.5?lerp(1.1,-1.2,Math.min(1,u*4)):lerp(-1.2,1.1,Math.min(1,(u-.5)*4)),0,1.34,1]:[.1,-.2,lerp(1.1,-1.3,v),0,1.34,1]}
const ZCRY={kiri:['えいっ！','たあー！'],niren:['ズバババッ！','それそれ！'],fumi:['どーん！','ぴょーん！'],furi:['そーれ！','ゴーン！'],mawa:['ぐるぐる〜！'],koro:['コロコロ〜！'],tai:['どんっ！','おすぞー！'],totu:['いっけー！','つっこめー！'],kami:['ガブッ！','ガオー！'],pan:['パーンチ！']},ZAOI=['つぎ ぼく！','いけいけー！','がんばれー！','ナイス！','もう いっかい！'];
function zeEv(v){const a=v.a,e=v.e,P=BS.pools,k=ZSTY[a.k]||'kiri',q=a.g.position;if(v.k==='tobi'){if(!v.no)P.moku.add({x:q.x,y:.12,z:q.z+.25,s:.55,L:.28,vz:1.2,vy:.3});return}
 const by=e.d.boss?1.25:.95,bs=e.d.boss?1.55:1.05,x=e.x+(a.x-e.x)*(e.d.boss?.4:.08),z=e.z+(a.z-e.z)*(e.d.boss?.4:.08);
 B.fx.push({k:k==='niren'?'niren':k==='kiri'?'kiri':k==='mawa'?'mawa':k==='kami'?'kami':'pow',x,y:by,z:z+.2,t:0,T:k==='niren'?.44:.36,r:rnd(-.35,.35)+(a.x<e.x?-.25:.25),s:bs*(v.n>2?1.15:1),b:1});
 if(k==='fumi')P.wa.add({x:e.x,y:.1,z:e.z,L:.32,s:1.1,gr:1.6,rx:PI/2,ry:0});if(k==='totu'||k==='tai')P.wa.add({x,y:by,z:z+.3,L:.24,s:.9,gr:1.4,rx:0,face:1});
 e.nkb=.16;e.nbx=e.x-a.x;e.nbz=e.z-a.z;const n=B.al.length;if(!B.boss&&n<7)B.stop=Math.max(B.stop,.03);if(Math.random()<(n>9?.13:.3))say(a,pick(ZCRY[k]));else if(n>4&&Math.random()<.12){const w=B.al.filter(b=>b.d.ro==='n'&&!b.sk&&b!==a);if(w.length)say(pick(w),pick(ZAOI))}
 for(const b of B.al)if(b!==a&&b.d.ro==='n'&&!b.sk&&Math.abs(b.x-a.hx)<1.3)b.yo=.3}
// 攻げきの しるし：ざっくり 太い 形。どの 子が 当てたか 分かる 大きさで
function zeFx(f,a,b){const u=f.t/f.T,S=f.s*(W3.W/402)*30/(S0Z()),k=f.k;g.save();g.translate(a,b);g.rotate(f.r);g.lineJoin='round';
 const mika=(r,w,c,o,m)=>{const q=Math.min(1,u*3.2),h=-2.5+m*(q*2.1),al=u>.45?1-(u-.45)/.55:1;g.globalAlpha=al;g.beginPath();g.arc(0,0,r,h-1.5*q,h);g.arc(-w*.35,w*.1,r-w*(1-.4*u),h,h-1.5*q,true);g.closePath();g.fillStyle=c;g.fill();g.lineWidth=3;g.strokeStyle=o;g.stroke()};
 if(k==='kiri')mika(S*1.5,S*.62,'#ffffff','#4a94ff',1);
 else if(k==='niren'){if(u<.6)mika(S*1.45,S*.55,'#fff6c8','#ff8a2a',1);if(u>.35){g.scale(-1,1);mika(S*1.45,S*.55,'#fff6c8','#ff8a2a',1)}}
 else if(k==='mawa'){g.globalAlpha=1-u*u;for(let i=0;i<3;i++){g.beginPath();g.ellipse(0,0,S*(1+.5*u),S*(.5+.2*u),0,i*TAU/3+u*7,i*TAU/3+u*7+1.4);g.lineWidth=S*.24*(1-u*.6);g.lineCap='round';g.strokeStyle='#fff';g.stroke()}}
 else if(k==='kami'){const q=Math.min(1,u*4),d=S*1.05*(1-q)+S*.12;g.globalAlpha=u>.5?1-(u-.5)*2:1;for(const m of[-1,1]){g.save();g.scale(1,m);g.beginPath();g.moveTo(-S,-d-S*.55);for(let i=0;i<4;i++){g.lineTo(-S+S*.5*(i+.5),-d+S*.08);g.lineTo(-S+S*.5*(i+1),-d-S*.42)}g.lineTo(S,-d-S*.72);g.lineTo(-S,-d-S*.72);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=2.5;g.strokeStyle='#ee4a40';g.stroke();g.restore()}}
 else{const q=eB(Math.min(1,u*4.5)),R=Math.max(.01,S*1.15*q);g.globalAlpha=u>.5?1-(u-.5)*2:1;for(const[m,c]of[[1,'#ff8a2a'],[.78,'#ffe45a'],[.42,'#ffffff']]){g.beginPath();for(let i=0;i<16;i++){const r=(i%2?.56:1)*R*m,t=i/16*TAU;g[i?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r)}g.closePath();g.fillStyle=c;g.fill()}}
 g.restore()}
const S0Z=()=>(B.cw||7)/6.6;
