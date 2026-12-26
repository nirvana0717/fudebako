// 17. ひかれ！ガラスのりゅう：ステンドグラスの 空で、なぞって ねらい、はなして 光を はく。
'use strict';
DEFS[17]=()=>{
const F='Antq',LD='#0d0b1a',WT='#fffaf0',GO='#f7c948';
const RB=['#3f7cf0','#27b6d8','#2fc48a','#a8d64a','#f7c948','#f78f45','#ee5a72','#b45ae0'];
const hs=(a,b=0)=>{const v=Math.sin(a*91.7+b*47.3+2.1)*43758.5453;return v-Math.floor(v)};
const CM=new Map(),mixc=(c,k)=>{const key=c+k;let v=CM.get(key);if(v)return v;const n=parseInt(c.slice(1),16),q=i=>{const a=n>>i&255;return Math.round(k>0?a+(255-a)*k:a*(1+k))};v=`rgb(${q(16)},${q(8)},${q(0)})`;CM.set(key,v);return v};
// ガラス 1まい（点の ならび）。なまりの ふちつき
const pn=(g,p,c,lw=3,k=1)=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const q of p){x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0]);y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}const l=g.createLinearGradient(x0,y0,x1,y1);l.addColorStop(0,mixc(c,.5*k));l.addColorStop(.45,c);l.addColorStop(1,mixc(c,-.32));poly(g,p);g.fillStyle=l;g.fill();if(lw){g.lineWidth=lw;g.strokeStyle=LD;g.lineJoin='round';g.stroke()}};
const disc=(g,x,y,r,c,lw=3)=>{const l=g.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);l.addColorStop(0,mixc(c,.7));l.addColorStop(.5,c);l.addColorStop(1,mixc(c,-.35));circ(g,x,y,r);g.fillStyle=l;g.fill();if(lw){g.lineWidth=lw;g.strokeStyle=LD;g.stroke()}};
/* ---------- ガラスの かべ（たてに つながる） ---------- */
const TH=1008,PALS=[['#1a2f86','#2348b4','#2b2a90','#40309c','#17589e','#1e3b9e','#5a38a8'],['#8a2f96','#c0407e','#4634a6','#e2647c','#f0905e','#6a40bc','#3a4ec0'],['#ffd56e','#ffa884','#ffcaa8','#8fd9f2','#ffe9a6','#fb8fa4','#bfeaff']];
const cells=(()=>{let C=null;return()=>{if(C)return C;const n=21,cw=48,ch=TH/n,P=(i,j)=>{const m=((j%n)+n)%n;return[(i+.5+(hs(i+3,m)-.5)*.86)*cw,(j+.5+(hs(i+40,m+9)-.5)*.86)*ch]};C=[];for(let j=-1;j<=n;j++)for(let i=-1;i<9;i++){const c=P(i,j);let q=[[c[0]-90,c[1]-90],[c[0]+90,c[1]-90],[c[0]+90,c[1]+90],[c[0]-90,c[1]+90]];for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){if(!a&&!b)continue;const o=P(i+a,j+b),mx=(o[0]+c[0])/2,my=(o[1]+c[1])/2,nx=o[0]-c[0],ny=o[1]-c[1],r=[];for(let k=0;k<q.length;k++){const u=q[k],v=q[(k+1)%q.length],du=(u[0]-mx)*nx+(u[1]-my)*ny,dv=(v[0]-mx)*nx+(v[1]-my)*ny;if(du<=0)r.push(u);if(du*dv<0){const s=du/(du-dv);r.push([lerp(u[0],v[0],s),lerp(u[1],v[1],s)])}}q=r}C.push({c,q,i,j:((j%n)+n)%n})}return C}})();
const star4=(x,y,r)=>Array.from({length:8},(_,i)=>{const a=i*Math.PI/4-Math.PI/2,q=i%2?r*.34:r;return[x+Math.cos(a)*q,y+Math.sin(a)*q]});
const STS=[[70,90,24],[300,230,18],[140,410,20],[330,560,26],[60,690,17],[230,820,22],[350,930,16]];
let A=null;
const tile=k=>sprite(390,TH,g=>{const P=PALS[k];for(const{c,q,i,j}of cells()){if(q.length<3)continue;const w=Math.sin(c[0]*.013+Math.sin(j/21*TAU)*1.6)+Math.sin(j/21*TAU*2+i*.7),b=P[((w+2)/4*P.length+hs(i,j)*2.2|0)%P.length];poly(g,q);g.fillStyle=b;g.fill();g.save();g.clip();const l=g.createRadialGradient(c[0]-7,c[1]-9,2,c[0],c[1],40);l.addColorStop(0,`rgba(255,255,255,${k===2?.5:.3})`);l.addColorStop(.6,'rgba(255,255,255,.04)');l.addColorStop(1,`rgba(8,5,30,${k===2?.16:.36})`);g.fillStyle=l;g.fillRect(c[0]-90,c[1]-90,180,180);g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=1.3;const a=hs(i,j+50)*3;g.beginPath();for(let s=-3;s<4;s++){const o=s*13+hs(s,i)*6;g.moveTo(c[0]-Math.cos(a)*60-Math.sin(a)*o,c[1]-Math.sin(a)*60+Math.cos(a)*o);g.lineTo(c[0]+Math.cos(a)*60-Math.sin(a)*o,c[1]+Math.sin(a)*60+Math.cos(a)*o)}g.stroke();g.restore()}
  if(k<2)for(const[x,y,r]of STS)pn(g,star4(x,y,r),k?'#ffd98a':'#f4d35e',0)},1.35);
const lead=()=>sprite(390,TH,g=>{g.lineJoin='round';for(const[c,w,o]of[[LD,4,0],['rgba(150,150,190,.35)',.9,-.9]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(const{q}of cells())q.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+o,p[1]+o)),g.closePath();g.stroke()}},1.35);
const leadS=()=>sprite(390,TH,g=>{for(const[x,y,r]of STS){poly(g,star4(x,y,r));g.strokeStyle=LD;g.lineWidth=3.4;g.lineJoin='round';g.stroke()}},1.35);
const edge=()=>sprite(15,TH,g=>{g.fillStyle=LD;g.fillRect(0,0,15,TH);for(let i=0;i<42;i++){const y=i*24;if(i%3===2)disc(g,7.5,y+12,5.2,GO,0);else{rr(g,2.5,y+2,10,20,2);g.fillStyle=i%3?'#d8374f':'#2f68dc';g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(4,y+4,2.4,15)}}},1.5);
// バラまど
const rose=(r,P)=>sprite(r*2+8,r*2+8,g=>{g.translate(r+4,r+4);disc(g,0,0,r,'#241c52',5);const ring=(n,r0,r1,o,f,sh)=>{for(let i=0;i<n;i++){const a=(i+o)/n*TAU,d=TAU/n*.44,c=f(i);if(sh==='p'){const p=[];for(let k=0;k<=10;k++){const u=k/10,w=Math.sin(u*Math.PI*.86+.25)*d;p.push([Math.cos(a+w)*lerp(r0,r1,u),Math.sin(a+w)*lerp(r0,r1,u)])}for(let k=10;k>=0;k--){const u=k/10,w=-Math.sin(u*Math.PI*.86+.25)*d;p.push([Math.cos(a+w)*lerp(r0,r1,u),Math.sin(a+w)*lerp(r0,r1,u)])}pn(g,p,c,3)}else disc(g,Math.cos(a)*r0,Math.sin(a)*r0,r1,c,3)}};
  ring(24,r*.92,r*.058,.5,i=>P[i%2?3:1],'d');ring(12,r*.5,r*.86,0,i=>P[i%3],'p');ring(12,r*.77,r*.07,.5,i=>P[4],'d');ring(12,r*.24,r*.5,.5,i=>P[(i%2)+2],'p');ring(8,r*.14,r*.24,0,i=>P[4],'p');disc(g,0,0,r*.13,P[0],3)},1.6);
const glowS=c=>sprite(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,c);q.addColorStop(.4,c.slice(0,7)+'55');q.addColorStop(1,c.slice(0,7)+'00');g.fillStyle=q;g.fillRect(0,0,128,128)},1);
const art=()=>A||(A={tile:[0,1,2].map(tile),lead:lead(),leadS:leadS(),edge:edge(),gl:RB.map(c=>glowS(c+'dd')),glw:glowS('#fff3cfee'),dark:glowS('#120a2ecc'),rose:rose(150,['#ee5a72','#3f7cf0','#27b6d8','#b45ae0','#f7c948']),sun:rose(150,['#ff7a5c','#ffb04a','#ff94ae','#ffd96b','#fff1b0'])});
/* ---------- りゅう ---------- */
const NS=19,SP=15.5;
function wing(g,s,fl){ // s: 左右、fl: はばたき -1〜1
  g.save();g.scale(s,1);const o=.34+fl*.3,T=[[0,0]];const tip=[[96,-30],[108,6],[92,34],[64,52],[30,48]].map(([x,y])=>[x*(1-Math.max(0,-fl)*.32),y*Math.cos(o*.6)+x*fl*-.24]);const C=['#ee5a72','#f78f45','#f7c948','#a8d64a','#2fc48a'];const base=[[6,-14],[8,-6],[8,2],[7,10],[5,18]];
  for(let i=4;i>=0;i--){const a=tip[i],p=i?tip[i-1]:[74*(1-Math.max(0,-fl)*.3),-46+fl*-20],m=[(a[0]+p[0])/2*.86,(a[1]+p[1])/2*.86];pn(g,[base[i],p,m,a,i<4?base[i+1]:[3,22]],C[i],2.8)}
  pn(g,[[2,-16],[40*(1-Math.max(0,-fl)*.2),-40+fl*-10],[80*(1-Math.max(0,-fl)*.3),-52+fl*-20],[44,-30+fl*-8],[8,-6]],'#3f7cf0',2.8);g.restore()}
function dragon(g,P,o){const t=o.t,n=P.length;
  const at=i=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];return Math.atan2(a.y-b.y,a.x-b.x)+Math.PI/2};
  // しっぽの 先
  {const p=P[n-1];g.save();g.translate(p.x,p.y);g.rotate(at(n-1));pn(g,[[0,-8],[13,14],[0,34],[-13,14]],'#ee5a72',2.6);pn(g,[[0,-2],[5,14],[0,24],[-5,14]],GO,1.8);g.restore()}
  for(let i=n-2;i>=1;i--){const p=P[i],u=i/n,w=lerp(17,5,u)*(i<3?.86+i*.06:1),c=RB[Math.min(7,(u*8.4+(o.hue||0))%8|0)];g.save();g.translate(p.x,p.y);g.rotate(at(i));
    if(i===3)for(const s of[-1,1]){g.save();g.translate(s*7,-4);wing(g,s,o.fl);g.restore()}
    if(i%2&&i<n-3)for(const s of[-1,1])pn(g,[[s*w*.7,-5],[s*(w+11),4],[s*w*.75,10]],mixH(c),2);
    pn(g,[[0,-12],[w,-4],[w*.8,9],[0,14],[-w*.8,9],[-w,-4]],c,2.6);if(w>7)pn(g,[[0,-7],[w*.38,1],[0,9],[-w*.38,1]],GO,1.6);g.restore()}
  // 頭
  const h=P[0];g.save();g.translate(h.x,h.y);g.rotate((o.rot||0));g.scale(1.2,1.2);const op=o.open||0;for(const s of[-1,1]){g.beginPath();g.moveTo(s*10,-25);g.bezierCurveTo(s*24,-36,s*30,-22+Math.sin(t*4)*3,s*42,-32+Math.sin(t*4+s)*4);g.lineWidth=5;g.strokeStyle=LD;g.lineCap='round';g.stroke();g.lineWidth=2.4;g.strokeStyle=GO;g.stroke()}
  for(const s of[-1,1]){pn(g,[[s*13,8],[s*31,16],[s*24,26],[s*37,36],[s*15,30],[s*6,18]],'#ee5a72',2.6);pn(g,[[s*9,2],[s*18,20],[s*32,42],[s*25,16],[s*17,-2]],GO,2.6)}
  if(op>.05){pn(g,[[-11,-20],[11,-20],[8,-31-op*7],[-8,-31-op*7]],'#fff1b0',2.4)}
  pn(g,[[-7,-37-op*5],[7,-37-op*5],[15,-29-op*4],[18,-13],[0,-7],[-18,-13],[-15,-29-op*4]],'#27b6d8',2.8);
  pn(g,[[-15,-14],[0,-9],[0,18],[-15,15],[-22,0]],'#3f7cf0',2.8);pn(g,[[15,-14],[0,-9],[0,18],[15,15],[22,0]],'#3f7cf0',2.8);pn(g,[[0,3],[5.4,11],[0,20],[-5.4,11]],'#ee5a72',2.2);
  for(const s of[-1,1]){if(o.eye==='sm'){g.beginPath();g.arc(s*13,-2,5.4,Math.PI*1.05,Math.PI*1.95);g.lineWidth=3;g.strokeStyle=LD;g.stroke()}else{circ(g,s*13,-3,7.2);g.fillStyle=WT;g.fill();g.lineWidth=2.4;g.strokeStyle=LD;g.stroke();circ(g,s*13+(o.lx||0)*2.4,-5+(o.ly||0)*1.5,3.7);g.fillStyle=LD;g.fill();circ(g,s*13+(o.lx||0)*2.4+1.2,-6.4,1.2);g.fillStyle='#fff';g.fill()}circ(g,s*6,-30-op*4,2.1);g.fillStyle=LD;g.fill()}
  g.restore()}
const mixH=c=>RB[(RB.indexOf(c)+2)%8];
/* ---------- てき（くらい ガラス） ---------- */
const DK=['#4a2470','#6a2a78','#321a58','#8c2f6c'];
const rim=(g,p)=>{poly(g,p);g.lineWidth=7;g.strokeStyle='rgba(255,226,170,.85)';g.lineJoin='round';g.stroke()};
const FO={
 moth(g,e,t){const f=.62+Math.sin(t*13+e.p)*.38;const W=s=>[[s*4,-6],[s*30*f,-24],[s*34*f,-4],[s*20*f,4],[s*26*f,20],[s*8*f,18],[s*4,6]];for(const s of[-1,1]){rim(g,W(s));pn(g,[[s*4,-6],[s*30*f,-24],[s*34*f,-4],[s*20*f,4],[s*4,2]],DK[0],2.6);pn(g,[[s*4,2],[s*20*f,4],[s*26*f,20],[s*8*f,18],[s*4,8]],DK[3],2.6);disc(g,s*21*f,-9,4.4*Math.max(.5,f),'#ff5a7a',1.6)}pn(g,[[0,-13],[6,-3],[4,14],[0,20],[-4,14],[-6,-3]],DK[2],2.4);for(const s of[-1,1]){circ(g,s*3,-6,2);g.fillStyle='#ffd35a';g.fill()}},
 bat(g,e,t){const f=Math.sin(t*10+e.p)*9;for(const s of[-1,1]){const p=[[s*5,-6],[s*24,-20-f],[s*46,-4-f],[s*36,-1-f*.6],[s*32,12-f*.4],[s*21,4],[s*13,15],[s*4,8]];rim(g,p);pn(g,[p[0],p[1],p[5],p[6],p[7]],DK[1],2.6);pn(g,[p[1],p[2],p[3],p[4],p[5]],DK[0],2.6)}rim(g,[[-10,-20],[0,-12],[10,-20],[12,2],[0,16],[-12,2]]);pn(g,[[-10,-20],[0,-12],[10,-20],[12,2],[0,16],[-12,2]],DK[2],2.6);for(const s of[-1,1]){pn(g,[[s*2,-3],[s*9,-8],[s*8,1]],'#ff4a5e',1.4)}},
 lamp(g,e,t){const n=6;g.save();g.rotate(t*.8+e.p);for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,p=[[Math.cos(a)*13,Math.sin(a)*13],[Math.cos(a)*31,Math.sin(a)*31],[Math.cos((a+b)/2)*37,Math.sin((a+b)/2)*37],[Math.cos(b)*31,Math.sin(b)*31],[Math.cos(b)*13,Math.sin(b)*13]];if(i<e.hp*2){rim(g,p);pn(g,p,DK[i%2?0:3],2.6)}}g.restore();disc(g,0,0,13,'#ff4a6a',2.6);circ(g,0,0,4.4);g.fillStyle=LD;g.fill()},
 shot(g,e,t){g.save();g.rotate(t*5+e.p);rim(g,[[0,-13],[7,0],[0,13],[-7,0]]);pn(g,[[0,-13],[7,0],[0,13],[-7,0]],'#c03a7a',2);g.restore()}
};
/* ボス：よるの フクロウ。ガラスの まい数だけ ねらえる */
const OWL=(()=>{const L=[];const add=(p,c,x)=>{let sx=0,sy=0;for(const q of p){sx+=q[0];sy+=q[1]}L.push(Object.assign({p,c,x:sx/p.length,y:sy/p.length},x))};
 for(const s of[-1,1]){[[[60,-64],[122,-92],[172,-60],[108,-30]],[[108,-30],[172,-60],[186,-8],[112,6]],[[112,6],[186,-8],[178,46],[106,40]],[[106,40],[178,46],[146,92],[92,72]],[[60,-64],[108,-30],[112,6],[62,0]],[[62,0],[112,6],[106,40],[92,72],[58,60]]].forEach((p,i)=>add(p.map(q=>[q[0]*s,q[1]]),RB[(i*2+(s>0?0:3))%8],{w:s}));
  add([[8,-92],[34,-104],[66,-138],[62,-64],[8,-60]].map(q=>[q[0]*s,q[1]]),RB[s>0?7:6],{});add([[0,8],[62,0],[58,60],[0,70]].map(q=>[q[0]*s,q[1]]),RB[s>0?1:3],{});add([[0,70],[58,60],[40,112],[0,128]].map(q=>[q[0]*s,q[1]]),RB[s>0?2:0],{})}
 return L})();
// 光の われる かけら
const def={id:'garasu',bg:'#17124a',quit:{bg:'rgba(13,11,26,.8)',fg:GO},
 thumb(g,w,h,t){const a=art();g.drawImage(a.tile[1],0,60+((t*14)%200),390,TH*.8,0,-40,w*1.15,w*1.15*TH*.8/390);g.globalCompositeOperation='lighter';g.drawImage(a.glw,w*.5-110,h*.5-90,220,200);g.globalCompositeOperation='source-over';g.save();g.beginPath();g.rect(0,0,w,h);g.clip();const k=w*1.15/390,s=(TH/a.lead.height);g.drawImage(a.lead,0,(60+((t*14)%200))/s,390/s,TH*.8/s,0,-40,w*1.15,w*1.15*TH*.8/390);g.restore();
  const P=[];for(let i=0;i<13;i++)P.push({x:w*.5+Math.sin(t*1.7-i*.42)*w*.2*(.35+i*.05),y:h*.36+i*13});const sc=Math.min(.8,h/215);g.save();g.translate(w*.5,h*.4);g.scale(sc,sc);g.translate(-w*.5,-h*.4);dragon(g,P,{t,fl:Math.sin(t*6),open:.3+.3*Math.sin(t*3)});g.restore();
  otext(g,'ひかれ！',w/2,22,18,F,WT,LD,5);otext(g,'ガラスの りゅう',w/2,h-20,Math.min(24,w/7.6),F,'#ffe08a',LD,6)}
};
def.create=H0=>{
  let H=H0,t=0,mode='title',mt=0,gt=0,scr=0,wi=0,shk=0,slow=1,fin=[195,H0*.5],touch=false,pal=0,palT=0,fl=0,open=0,best=0,score=0,msg='',msgT=9,sub='',hurt=0,boss=null,flash=0,dawn=0,big=0,hintT=0,idle=0,vol=0,st=0,hp=5,lost=0,ez=0,over=0;const s0=shell.load();if(s0){st=clamp(s0.st|0,0,2);score=s0.s|0;best=s0.b|0;lost=s0.l|0}const HM=()=>5+Math.min(3,ez),AP=()=>1/(1+ez*.14);
  const a=art(),P=[],E=[],L=[],BM=[],SH=[],RG=[];for(let i=0;i<NS;i++)P.push({x:195,y:H*.62+i*SP});
  const go=m=>{mode=m;mt=0};
  const say=(s,s2='')=>{msg=s;sub=s2;msgT=0};
  /* 曲：オルガンと すず */
  const CH=[[50,57,62,65],[46,58,62,65],[53,57,60,69],[48,55,64,67],[55,58,62,70],[50,57,65,69],[45,57,61,64],[45,55,61,64]],CD=[[53,57,60,65],[48,55,64,67],[50,57,62,69],[46,58,65,70]];
  const bell=(f,T,v=.1,p=0)=>{au.tone({f,t:T,d:.01,r:.9,pl:1,v,rev:.5,pan:p});au.tone({f:f*2.76,t:T,d:.01,r:.25,pl:1,v:v*.3,rev:.4,pan:p})};
  const mus=au.loop(()=>boss&&!boss.dead?.125:.142,(k,T)=>{const day=dawn>.3,C=day?CD:CH,c=C[(k>>4)%C.length],s=k%16,pl=mode==='play';if(s===0)c.forEach((m,i)=>{for(const q of[1,2.003,3])au.tone({type:'sine',f:mtof(m)*q,t:T,d:1.9,a:.25,r:.7,v:.045/q,rev:.4,pan:(i-1.5)*.3})});
    if(pl||day||s%4===0)bell(mtof(c[[0,1,2,3,2,1,3,2,0,2,1,3,2,3,1,2][s]]+12+(s>7&&k%32>15?12:0)),T,.065,Math.sin(k)*.5);
    if(pl){if(s%8===0)au.tone({f:88,to:42,sl:.12,d:.05,r:.22,pl:1,v:.4,t:T});if(s%8===4)au.noise({t:T,d:.12,f:2600,v:.12,q:.7,rev:.3});if(s%2)au.noise({t:T,d:.03,f:8000,v:.04,ft:'highpass'});if([0,3,6,8,11,14].includes(s))au.tone({type:'triangle',f:mtof(c[0]-12),t:T,d:.1,r:.1,v:.2})}});
  const tink=(n=5,v=.06,p=0)=>{for(let i=0;i<n;i++)au.tone({f:rnd(1800,6800),t:au.now+Math.random()*.14,d:.01,r:rnd(.12,.5),pl:1,v:v*rnd(.4,1),rev:.4,pan:p});au.noise({d:.09,f:6000,v:v*2.4,ft:'highpass',pan:p})};
  const shard=(x,y,n,cs,sp=230,s=9)=>{for(let i=0;i<n;i++){const q=rnd(TAU),v=rnd(sp*.25,sp);SH.push({x,y,vx:Math.cos(q)*v,vy:Math.sin(q)*v-60,r:rnd(TAU),vr:rnd(-10,10),s:rnd(s*.5,s*1.4),c:pick(cs),l:rnd(.6,1.35),k:rnd(.4,1)})}if(SH.length>260)SH.splice(0,SH.length-260)};
  const ring=(x,y,c,r=60)=>{RG.push({x,y,c,r,t:0});if(RG.length>16)RG.shift()};
  const spawn=(k,x,y,f,o={})=>E.push(Object.assign({k,x,y,f,t:0,p:Math.random()*9,hp:k==='lamp'?3:1,lk:0,r:k==='lamp'?34:k==='shot'?15:28,x0:x,y0:y},o));
  // てきの ならび
  const WS=[[
   [0.6,()=>{for(let i=0;i<6;i++)spawn('moth',-30-i*46,H*.3,e=>{e.x=e.x0+e.t*118;e.y=e.y0+Math.sin(e.x*.017)*70})}],
   [5,()=>{for(let i=0;i<7;i++)spawn('moth',195+(i-3)*50,-40-Math.abs(i-3)*34,e=>{e.y=Math.min(H*.36-Math.abs(e.x0-195)*.35,e.y0+e.t*150);e.x=e.x0+Math.sin(e.t*1.6)*26;if(e.t>7)e.y-=(e.t-7)*(e.t-7)*200})}],
   [10,()=>{for(const s of[-1,1])for(let i=0;i<5;i++)spawn('bat',195+s*(230+i*44),H*.18+i*30,e=>{e.x=195+(e.x0-195)-s*e.t*96;e.y=e.y0+Math.sin(e.t*2+i)*34+e.t*9})}],
   [15.5,()=>{for(const s of[-1,1])spawn('lamp',195+s*86,-50,e=>{e.y=Math.min(H*.24,e.y0+e.t*170);e.x=e.x0+Math.sin(e.t*1.2)*30;if(e.t>9)e.y-=(e.t-9)*(e.t-9)*200},{fire:2.4});for(let i=0;i<8;i++)spawn('moth',195,-60,e=>{const q=e.t*1.3+i/8*TAU,R0=Math.min(112,e.t*70);e.x=195+Math.cos(q)*R0*1.1;e.y=lerp(-60,H*.36,eOut(e.t/1.4))+Math.sin(q)*R0*.8;if(e.t>9)e.y-=(e.t-9)*(e.t-9)*220})}]],[
   [0.6,()=>{for(let i=0;i<10;i++)spawn(i%5?'moth':'lamp',195,-60,e=>{const q=e.t*1.15+i/10*TAU,r=Math.min(128,e.t*70);e.x=195+Math.cos(q)*r*1.08;e.y=lerp(-60,H*.31,eOut(e.t/1.4))+Math.sin(q)*r*.9;if(e.t>8)e.y-=(e.t-8)*(e.t-8)*220},{fire:i%5?0:2.2})}],
   [8,()=>{say('ながれガラスだ！','よけるか うちおとせ');for(let i=0;i<9;i++)spawn('shot',50+(i*137)%290,-30-i*120,null,{v:[0,215*AP()],big:1})}],
   [14,()=>{for(let r=0;r<3;r++)for(let i=0;i<5;i++)spawn(r===1?'moth':'bat',(r%2?-40:430)+(r%2?-1:1)*i*62,H*(.13+r*.13),e=>{e.x=e.x0+(r%2?1:-1)*Math.min(e.t*170,430-Math.abs(0))+Math.sin(e.t*2+i)*8;if(e.t>6)e.x+=(r%2?1:-1)*(e.t-6)*200;e.y=e.y0+Math.sin(e.t*3+i)*14},{fire:r===0?2.6+i*.5:0})}],
   [21,()=>{for(let i=0;i<4;i++)spawn('lamp',72+i*82,-50-i%2*50,e=>{e.y=Math.min(H*(.2+i%2*.13),e.y0+e.t*170);e.x=e.x0+Math.sin(e.t*1.3+i)*22;if(e.t>8)e.y-=(e.t-8)*(e.t-8)*200},{fire:1.8+i*.5});for(let i=0;i<8;i++)spawn('moth',40+i*44,-90-i%3*30,e=>{e.y=Math.min(H*.45-i%2*30,e.y0+e.t*160);if(e.t>8)e.y-=(e.t-8)*(e.t-8)*200})}],
   [28,()=>{for(let k=0;k<2;k++)for(let i=0;i<7;i++)spawn(i%3?'bat':'moth',k?430:-40,H*.12,e=>{const q=Math.max(0,e.t-i*.28-k*1.1);e.x=k?430-q*92:-40+q*92;e.y=H*.14+Math.abs(Math.sin(q*1.5))*H*.24;if(q>5.6)e.dead=1},{fire:i%3===1?3.2+i*.3:0})}]],[
   [.8,()=>{for(let i=0;i<6;i++)spawn(i%2?'lamp':'bat',60+i*54,-50-i%2*60,e=>{e.y=Math.min(H*(.17+i%3*.09),e.y0+e.t*180);e.x=e.x0+Math.sin(e.t*1.5+i)*26;if(e.t>8)e.y-=(e.t-8)*(e.t-8)*200},{fire:2+i*.45})}],
   [8,()=>{say('ながれガラスだ！','よけるか うちおとせ');for(let i=0;i<12;i++)spawn('shot',50+(i*137)%290,-30-i*96,null,{v:[0,235*AP()],big:1})}],
   [14.5,()=>{say('よるの フクロウ','羽の ガラスを ぜんぶ わろう');boss={x:195,y:-200,t:0,pn:OWL.map(p=>({hp:2,lk:0,fl:0})),dead:0,core:0,fire:3};au.tone({type:'triangle',f:330,to:250,sl:.5,d:.5,r:.3,v:.25,vib:12,rev:.7});au.tone({type:'triangle',f:330,to:220,sl:.8,d:.9,r:.5,v:.25,t:au.now+.75,vib:12,rev:.7})}]]];
  const NM=[['だい1の まど','よるの ガラス'],['だい2の まど','夕やけの ガラス'],['だい3の まど','フクロウの よる']];
  const begin=k=>{st=k;hp=HM();gt=0;wi=0;for(const q of[E,L,BM])q.length=0;boss=null;pal=k===1?1:0;hurt=0;idle=0;go('play');say(...NM[k]);if(k)shell.save({st:k,s:score,b:best,l:lost})};
  const targets=()=>{const T=[];for(const e of E)if(e.lk<e.hp&&e.y>30&&e.x>12&&e.x<378)T.push({o:e,x:e.x,y:e.y,r:e.r+15});if(boss&&!boss.dead&&boss.t>1.4){if(boss.core){if(boss.lk<14)T.push({o:boss,x:boss.x,y:boss.y+26,r:74,core:1})}else OWL.forEach((q,i)=>{const z=boss.pn[i];if(z.lk<z.hp)T.push({o:z,x:boss.x+q.x*.94,y:boss.y+q.y*.94,r:36,pi:i})})}return T};
  const MAXL=14;
  let lkT=0;
  const lock=(q)=>{if(L.length>=MAXL)return;L.push(q);q.o.lk=(q.o.lk||0)+1;lkT=.055;bell(mtof([62,65,69,72,74,77,81,84,86,89,93,96,98,101][L.length-1]),0,.13,(q.x-195)/250);if(L.length===MAXL)say('まんかい！')};
  const pos=q=>q.core?[boss.x,boss.y+26]:q.pi!==undefined?[boss.x+OWL[q.pi].x*.94,boss.y+OWL[q.pi].y*.94]:[q.o.x,q.o.y];
  const fire=()=>{const n=L.length;if(!n)return;open=1;best=Math.max(best,n);if(n>=8){slow=.3;big=1;shk=8;say(n>=MAXL?'まんかいの ブレス！':'ひかりの ブレス！')}vol++;L.forEach((q,i)=>{const s=(i%2?1:-1);BM.push({q,t:-i*.028,T:.34+Math.random()*.1,sx:s*rnd(70,190),sy:rnd(-20,110),c:i%8,tr:[]})});L.length=0;au.noise({d:.5,f:500,to:5000,v:.25,q:.5,rev:.4});au.tone({type:'sawtooth',f:220,to:880,sl:.3,d:.3,r:.3,v:.07,lp:2400,rev:.5});idle=0};
  const kill=(e,c)=>{e.dead=1;score+=e.k==='shot'?1:e.k==='lamp'?6:2;shard(e.x,e.y,e.k==='shot'?5:e.k==='lamp'?20:12,[RB[c],RB[(c+1)%8],WT,GO],e.k==='lamp'?320:240);ring(e.x,e.y,RB[c],e.k==='lamp'?90:62);tink(e.k==='shot'?3:6,.05,(e.x-195)/220);shk=Math.min(8,shk+1.6)};
  const strike=(q,c)=>{const[x,y]=pos(q);if(q.core){if(boss.dead)return;boss.hp--;boss.hit=1;shard(x+rnd(-40,40),y+rnd(-40,40),7,[RB[c],WT],300);ring(x,y,RB[c],110);tink(4,.05);shk=Math.min(12,shk+3);if(boss.hp<=0)killBoss();return}
    if(q.pi!==undefined){const z=q.o;z.lk=Math.max(0,z.lk-1);if(z.hp<=0||boss.dead)return;z.hp--;z.fl=1;boss.hit=1;shard(x,y,z.hp?5:15,[OWL[q.pi].c,WT],260,z.hp?7:12);if(!z.hp){ring(x,y,OWL[q.pi].c,80);score+=5;tink(8,.06,(x-195)/220);shk=Math.min(10,shk+3)}else tink(3,.04);if(boss.pn.every(z=>z.hp<=0)&&!boss.core){boss.core=1;boss.hp=14;boss.lk=0;boss.ct=0;say('いまだ！','まんなかを なぞりつづけろ')}return}
    const e=q.o;if(e.dead)return;e.hp--;e.lk=Math.max(0,e.lk-1);if(e.hp<=0)kill(e,c);else{shard(x,y,6,[RB[c],WT],220);tink(3,.04)}};
  const killBoss=()=>{boss.dead=.001;slow=.12;flash=1;shk=20;L.length=0;for(let i=0;i<9;i++)shard(boss.x+rnd(-150,150),boss.y+rnd(-100,110),20,[...RB,WT],620,16);tink(24,.07);au.tone({f:90,to:28,sl:.9,d:.5,r:1.6,pl:1,v:.8,rev:.6});au.noise({d:1.8,f:5000,to:500,v:.4,q:.4,rev:.7});for(const e of E)if(!e.dead)kill(e,0);go('dawn');[65,69,72,77,81,84,89].forEach((m,i)=>bell(mtof(m),au.now+.5+i*.13,.16,(i-3)*.2))};
  const BST={font:F,fg:WT,bg:'#2f58c8',ac:'#d8374f',acfg:WT,r:8,line:LD,lw:3.4},endB=endButtons(BST),rb=retryButtons(BST,()=>{ez++;begin(st)});const stars=()=>lost<=3?3:lost<=9?2:1;
  const ouch=()=>{hp--;lost++;hurt=1.7;shk=12;for(const q of L)q.o.lk=Math.max(0,(q.o.lk||0)-1);L.length=0;au.noise({d:.25,f:700,v:.35});tink(8,.06);shard(P[0].x,P[0].y,12,RB,260);if(hp<=0){go('lose');touch=false;shk=18;flash=.4;for(const q of P)shard(q.x,q.y,5,RB,420,13);tink(20,.07);[65,62,58,53].forEach((m,i)=>bell(mtof(m),au.now+.2+i*.22,.16))}};
  return{
   resize(h){H=h},stop(){mus.stop()},
   dbg:{E,L,P,get mode(){return mode},get boss(){return boss},get gt(){return gt},get mt(){return mt},get best(){return best},get st(){return st},get hp(){return hp},get lost(){return lost},get score(){return score},targets,get fin(){return fin}},
   down(x,y){if(mode==='title'){if(mt>.5){begin(st);touch=true;fin=[x,y];bell(880,0,.2)}return}if(mode==='end'){if(mt>1)endB.hit(x,y);return}if(mode==='lose'){if(mt>1)rb.hit(x,y);return}touch=true;fin=[x,y]},
   move(x,y){fin=[x,y]},up(){if(touch&&mode==='play')fire();touch=false},
   update(dt0){t+=dt0;mt+=dt0;msgT+=dt0;mus.update();slow=lerp(slow,1,1-Math.exp(-dt0*(mode==='dawn'?.9:5)));const dt=dt0*slow;shk*=Math.exp(-dt0*7);fl=Math.sin(t*(mode==='play'?7:4.5));open=Math.max(0,open-dt*2.4);hurt=Math.max(0,hurt-dt*1.6);flash=Math.max(0,flash-dt0*.9);big=Math.max(0,big-dt0*1.5);lkT-=dt0;palT=lerp(palT,pal,1-Math.exp(-dt*1.1));
    scr+=dt*(mode==='title'?26:mode==='play'?(boss?120:88):mode==='dawn'?60:34);
    // りゅうの うごき
    const h0x=P[0].x;let hx,hy;if(mode==='title'){const q=t*.8;hx=195+Math.cos(q)*96;hy=H*.45+Math.sin(q*2)*66}else if(mode==='play'){hx=touch?clamp(fin[0],40,350):195+Math.sin(t*1.2)*30;hy=touch?lerp(H*.66,H*.78,clamp(fin[1]/H)):H*.72+Math.sin(t*2)*8}else if(mode==='lose'){hx=h0x;hy=H*.7+mt*60}else{const q=mt*1.25;hx=195+Math.sin(q)*118;hy=H*.33+Math.sin(q*2+.6)*74}
    const h=P[0],k=1-Math.exp(-dt*(mode==='play'?6.5:3));const px=h.x;h.x=lerp(h.x,hx,k);h.y=lerp(h.y,hy,k);const free=mode!=='play';
    for(let i=1;i<NS;i++){const p=P[i],q=P[i-1];if(!free){p.y+=dt*150;p.x+=Math.sin(t*4.4-i*.5)*dt*34}const d=hyp(p.x-q.x,p.y-q.y)||1;p.x=q.x+(p.x-q.x)/d*SP;p.y=q.y+(p.y-q.y)/d*SP}
    def._r=free?Math.atan2(P[0].y-P[2].y,P[0].x-P[2].x)+Math.PI/2:clamp((h.x-px)/Math.max(dt,.001)*.0012,-.5,.5);
    if(mode==='clear'&&mt>2.5){ez=0;begin(st+1)}
    if(mode==='play'){const W=WS[st];if(wi>=W.length&&!boss&&!E.length&&!BM.length&&gt>W[W.length-1][0]+2){go('clear');say('ピカピカに なった！');L.length=0;big=1;[72,77,81,84].forEach((m,i)=>bell(mtof(m),au.now+i*.1,.15))}gt+=dt;while(wi<W.length&&(gt>=W[wi][0]||(wi>0&&!E.some(e=>e.k!=='shot')&&gt>W[wi-1][0]+1.2))){gt=Math.max(gt,W[wi][0]);W[wi][1]();wi++}
      // ねらう
      if(touch){hintT+=dt;if(lkT<=0){const rx=fin[0],ry=fin[1]-46;let bq=null,bd=1e9;for(const q of targets()){const d=hyp(q.x-rx,q.y-ry);if(d<q.r+16&&d<bd){bd=d;bq=q}}if(bq)lock(bq)}if(L.length>=MAXL){idle+=dt;if(idle>1.1){fire()}}else idle=0}
      for(let i=L.length;i--;)if(L[i].o.dead)L.splice(i,1);
      for(const e of E){if(e.dead)continue;if(e.v){e.x+=e.v[0]*dt;e.y+=e.v[1]*dt;e.t+=dt;if(e.y>H+30||e.t>14)e.dead=1;if(hyp(e.x-h.x,e.y-h.y)<(e.big?29:25)&&hurt<=0){e.dead=1;shard(e.x,e.y,8,['#c03a7a',WT]);ouch();if(mode!=='play')break}}else{e.t+=dt;e.f(e);if(e.fire&&e.t>e.fire){e.fire+=3.4+ez*.4;const d=hyp(h.x-e.x,h.y-e.y)||1;spawn('shot',e.x,e.y,null,{v:[(h.x-e.x)/d*132*AP(),(h.y-e.y)/d*132*AP()]});au.tone({type:'square',f:520,to:180,sl:.15,d:.1,r:.1,v:.03})}if(e.t>1&&(e.y<-140||e.x<-330||e.x>720)||e.t>13)e.dead=1}}
      if(boss&&!boss.dead&&mode==='play'){boss.t+=dt;boss.hit=Math.max(0,(boss.hit||0)-dt*5);boss.x=195+Math.sin(boss.t*.8)*14;boss.y=lerp(-200,H*.27,eOut(boss.t/1.8))+Math.sin(boss.t*1.7)*9;for(const z of boss.pn)z.fl=Math.max(0,z.fl-dt*4);if(boss.core){boss.ct+=dt;if(boss.ct>14){boss.hp=Math.min(boss.hp,3)}}
        boss.fire-=dt;if(boss.fire<0&&boss.t>2){boss.fire=boss.core?2.6:3.1;const n=boss.core?3:5;for(let i=0;i<n;i++){const an=Math.PI/2+(i-(n-1)/2)*.3;spawn('shot',boss.x+(i-(n-1)/2)*30,boss.y+70,null,{v:[Math.cos(an)*125*AP(),Math.sin(an)*125*AP()]})}au.tone({type:'triangle',f:300,to:210,sl:.3,d:.3,r:.2,v:.16,rev:.5})}}
    }
    if(mode==='dawn'){dawn=smooth((mt-.35)/2);if(mt>3.2){go('end');shell.finish(stars())}}
    for(let i=E.length;i--;)if(E[i].dead)E.splice(i,1);
    for(let i=BM.length;i--;){const b=BM[i];b.t+=dt*(b.t<0?1:1);if(b.t<0)continue;const[x,y]=pos(b.q),u=clamp(b.t/b.T),e2=u*u*(2-u),s0=[h.x,h.y-30],c1=[h.x+b.sx*1.5,h.y-30+b.sy],c2=[x+b.sx*.55,y+130],m=1-e2;b.x=m*m*m*s0[0]+3*m*m*e2*c1[0]+3*m*e2*e2*c2[0]+e2*e2*e2*x;b.y=m*m*m*s0[1]+3*m*m*e2*c1[1]+3*m*e2*e2*c2[1]+e2*e2*e2*y;b.tr.unshift([b.x,b.y]);if(b.tr.length>11)b.tr.pop();if(u>=1){BM.splice(i,1);strike(b.q,b.c)}}
    for(let i=SH.length;i--;){const s=SH[i];s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=320*dt;s.r+=s.vr*dt;s.l-=dt;if(s.l<=0)SH.splice(i,1)}
    for(let i=RG.length;i--;)if((RG[i].t+=dt)>.5)RG.splice(i,1);
   },
   draw(g,H){const h=P[0];g.save();if(shk>.3)g.translate(rnd(-1,1)*shk,rnd(-1,1)*shk);
    const tl=(im,al=1)=>{g.globalAlpha=al;let y=(scr%TH);for(let yy=y-TH;yy<H+10;yy+=TH-.6)if(yy>-TH-10)g.drawImage(im,-2,yy,394,TH);g.globalAlpha=1};
    if(dawn<1){tl(a.tile[0]);if(palT>.01)tl(a.tile[1],Math.min(1,palT))}
    if(dawn>0){g.save();const r=dawn*1000;circ(g,195,H*.3,r);g.clip();tl(a.tile[2]);g.restore();if(dawn<1){circ(g,195,H*.3,r);g.lineWidth=26*(1-dawn);g.strokeStyle='rgba(255,250,220,.9)';g.stroke()}}
    // 光（りゅうの まわりが 明るくなる）
    g.globalCompositeOperation='lighter';if(dawn<.8){g.globalAlpha=.42+big*.4;const r=190+big*240;g.drawImage(a.glw,h.x-r,h.y-r,r*2,r*2);for(const b of BM)if(b.t>0){g.globalAlpha=.5;g.drawImage(a.gl[b.c],b.x-60,b.y-60,120,120)}for(const r of RG){g.globalAlpha=(1-r.t/.5)*.7;const q=r.r*1.9;g.drawImage(a.gl[Math.max(0,RB.indexOf(r.c))],r.x-q,r.y-q,q*2,q*2)}}g.globalAlpha=1;g.globalCompositeOperation='source-over';
    if(mode==='title'||mode==='end'||mode==='dawn'){const k=mode==='title'?1:dawn,cy=mode==='title'?H*.45:H*.33,im=mode==='title'?a.rose:a.sun,s=(mode==='title'?1:1.02)*k;g.save();g.translate(195,cy);g.scale(s,s);if(mode!=='title'){g.save();g.rotate(-t*.1);for(let i=0;i<16;i++){g.rotate(TAU/16);pn(g,[[-22,-150],[0,-262-(i%2)*46],[22,-150]],i%2?'#ffb04a':'#ff7a5c',3.4)}g.restore()}g.rotate(t*.12);g.drawImage(im,-154,-154,308,308);g.restore()}
    tl(a.lead);if(dawn<.5)tl(a.leadS);
    if(mode==='title'||mode==='end'||mode==='dawn'){const k=mode==='title'?1:dawn,cy=mode==='title'?H*.45:H*.33,im=mode==='title'?a.rose:a.sun;g.save();g.translate(195,cy);g.scale(k,k);if(mode!=='title'){g.save();g.rotate(-t*.1);for(let i=0;i<16;i++){g.rotate(TAU/16);pn(g,[[-22,-150],[0,-262-(i%2)*46],[22,-150]],i%2?'#ffb04a':'#ff7a5c',3.4)}g.restore()}g.rotate(t*.12);g.drawImage(im,-154,-154,308,308);g.restore()}
    // ボス
    if(boss&&!boss.dead){const b=boss,sk=b.hit*4;g.save();g.translate(b.x+rnd(-sk,sk),b.y+rnd(-sk,sk));g.scale(.94,.94);g.globalAlpha=.9;g.drawImage(a.dark,-280,-250,560,500);g.globalAlpha=1;
      const fw=Math.sin(b.t*2.2)*.07;
      OWL.forEach((q,i)=>{const z=b.pn[i];g.save();if(q.w){g.translate(q.w*58,0);g.rotate(q.w*fw);g.translate(-q.w*58,0)}if(z.hp>0){rim(g,q.p);pn(g,q.p,z.hp>1?DK[i%4]:mixD(q.c),3.6);if(z.fl>0){poly(g,q.p);g.fillStyle=`rgba(255,255,255,${z.fl*.8})`;g.fill()}if(z.hp===1){g.strokeStyle='rgba(255,250,230,.8)';g.lineWidth=1.6;g.beginPath();for(let k=0;k<4;k++){const v=q.p[k%q.p.length];g.moveTo(q.x,q.y);g.lineTo(lerp(q.x,v[0],.45)+hs(i,k)*8-4,lerp(q.y,v[1],.45)+hs(k,i)*8-4);g.lineTo(lerp(q.x,v[0],.86),lerp(q.y,v[1],.86))}g.stroke()}}else{poly(g,q.p);g.strokeStyle=LD;g.lineWidth=4;g.stroke();g.globalCompositeOperation='lighter';g.globalAlpha=.22;g.fillStyle=q.c;g.fill();g.globalAlpha=1;g.globalCompositeOperation='source-over'}g.restore()});
      // まんなかの たま
      if(b.core){g.save();g.translate(0,28);const s=.42+Math.sin(t*9)*.02+b.hit*.05;g.globalCompositeOperation='lighter';g.drawImage(a.glw,-110,-110,220,220);g.globalCompositeOperation='source-over';g.rotate(t);g.scale(s,s);g.drawImage(a.rose,-154,-154,308,308);g.restore()}
      for(const s of[-1,1]){disc(g,s*31,-46,29,'#2a1746',4);const n=8;for(let i=0;i<n;i++){const u=i/n*TAU+t*.3*s,v=(i+1)/n*TAU+t*.3*s;pn(g,[[s*31+Math.cos(u)*15,-46+Math.sin(u)*15],[s*31+Math.cos(u)*27,-46+Math.sin(u)*27],[s*31+Math.cos(v)*27,-46+Math.sin(v)*27],[s*31+Math.cos(v)*15,-46+Math.sin(v)*15]],i%2?'#b3304e':'#5c2a86',2)}disc(g,s*31,-46,15,b.hit>.4?'#ffffff':'#ffb82e',3);circ(g,s*31+clamp((h.x-b.x)*.03,-4,4),-43,6.4);g.fillStyle=LD;g.fill();pn(g,[[s*4,-62],[s*58,-88],[s*62,-76],[s*8,-50]],DK[2],3)}
      pn(g,[[0,-44],[11,-28],[0,-6],[-11,-28]],GO,3);g.restore()}
    // てき
    for(const e of E){g.save();g.translate(e.x,e.y);{const s=e.k==='lamp'?1.12:e.k==='shot'?1.1:1.25;g.scale(s,s)}FO[e.k](g,e,t);g.restore()}
    // ねらいの しるし
    for(const q of L){const[x,y]=pos(q),i=L.indexOf(q);g.save();g.translate(x,y);g.rotate(t*3+i);g.strokeStyle=WT;g.lineWidth=5;g.beginPath();for(let k=0;k<4;k++){const u=k*Math.PI/2;g.moveTo(Math.cos(u)*22,Math.sin(u)*22);g.arc(0,0,22,u,u+.9)}g.stroke();g.strokeStyle=RB[i%8];g.lineWidth=2.6;g.stroke();g.restore()}
    // ブレス
    g.lineCap='round';for(const b of BM){if(b.t<0||b.tr.length<2)continue;for(const[w,c]of[[13,RB[b.c]],[5,WT]]){g.strokeStyle=c;for(let i=1;i<b.tr.length;i++){g.globalAlpha=(1-i/b.tr.length)*(w>9?.75:1);g.lineWidth=w*(1-i/b.tr.length)+1;g.beginPath();g.moveTo(...b.tr[i-1]);g.lineTo(...b.tr[i]);g.stroke()}}g.globalAlpha=1}
    // りゅう
    if(mode!=='lose'&&!(hurt>0&&mode==='play'&&Math.sin(t*40)>.3)){dragon(g,P,{t,fl,open:Math.max(open,L.length/MAXL*.55),rot:def._r,eye:mode==='end'||mode==='dawn'||mode==='clear'?'sm':0,lx:mode==='play'?clamp((fin[0]-h.x)*.01,-1,1):0})}
    // 花びらの わ（ねらった 数）
    if(L.length)for(let i=0;i<MAXL;i++){const u=i/MAXL*TAU-Math.PI/2,on=i<L.length;if(!on)continue;g.save();g.translate(h.x+Math.cos(u)*56,h.y-2+Math.sin(u)*56);g.rotate(u+Math.PI/2);pn(g,[[0,-13],[6.5,-2],[0,10],[-6.5,-2]],RB[i%8],2.2);g.restore()}
    for(const r of RG){const u=r.t/.5;circ(g,r.x,r.y,r.r*eOut(u));g.globalAlpha=1-u;g.strokeStyle=WT;g.lineWidth=5*(1-u)+1;g.stroke();g.globalAlpha=1}
    for(const s of SH){g.save();g.translate(s.x,s.y);g.rotate(s.r);g.scale(1,Math.abs(Math.cos(s.r*2))*.7+.3);g.globalAlpha=clamp(s.l*2.5);const q=s.s;poly(g,[[-q,-q*.5*s.k],[q*.7,-q*s.k],[q*.5,q*.8]]);g.fillStyle=s.c;g.fill();g.lineWidth=1.3;g.strokeStyle=LD;g.stroke();g.fillStyle='rgba(255,255,255,.55)';poly(g,[[-q*.6,-q*.35*s.k],[q*.3,-q*.7*s.k],[0,0]]);g.fill();g.restore()}
    // レチクル
    if(touch&&mode==='play'){const x=fin[0],y=fin[1]-46;g.save();g.translate(x,y);g.rotate(-t*1.5);for(const[c,w]of[[LD,6.5],[L.length>=MAXL?GO:WT,3]]){g.strokeStyle=c;g.lineWidth=w;circ(g,0,0,25);g.stroke();for(let i=0;i<4;i++){g.rotate(Math.PI/2);g.beginPath();g.moveTo(19,0);g.lineTo(34,0);g.stroke()}}g.restore()}
    {const y=scr%TH;for(let yy=y-TH;yy<H+10;yy+=TH-.6){g.drawImage(a.edge,-3,yy,15,TH);g.drawImage(a.edge,378,yy,15,TH)}}
    g.restore();
    if(flash>0){g.fillStyle=`rgba(255,250,230,${eIn(flash)})`;g.fillRect(0,0,390,H)}
    /* 文字 */
    const plate=(w,hh,c='#2b2580')=>{pn(g,[[-w/2,0],[-w/2+16,-hh/2],[w/2-16,-hh/2],[w/2,0],[w/2-16,hh/2],[-w/2+16,hh/2]],c,4);poly(g,[[-w/2+10,0],[-w/2+20,-hh/2+6],[w/2-20,-hh/2+6],[w/2-10,0],[w/2-20,hh/2-6],[-w/2+20,hh/2-6]]);g.strokeStyle='rgba(247,201,72,.8)';g.lineWidth=1.5;g.stroke()};
    if(mode==='title'){const u=eBack(mt*1.6);g.save();g.translate(195,H*.135);g.scale(u,u);otext(g,'ひかれ！',0,-38,36,F,WT,LD,9);otext(g,'ガラスの りゅう',0,16,50,F,'#ffe08a',LD,11);g.restore();g.save();g.translate(195,H-140);plate(350,104);text(g,'なぞって てきを ねらう',0,-20,19,F,WT);text(g,'はなすと 光の ブレス！',0,16,19,F,'#ffe08a');g.restore();if((t*1.5%1)<.7)otext(g,st?`だい${st+1}の まどから`:'さわって スタート',195,H-46,21,F,WT,LD,7)}
    if(mode==='play'||mode==='clear'){for(let i=0;i<HM();i++){const x=366-i*25,on=i<hp;pn(g,[[x,17],[x+10,29],[x,43],[x-10,29]],on?RB[(i*3+6)%8]:'#241f4a',2.4)}otext(g,`${st+1} / 3`,72,30,17,F,WT,LD,6,'left');if(boss&&!boss.dead){const n=boss.pn.reduce((a,z)=>a+z.hp,0)/(OWL.length*2),w=180,q=boss.core?boss.hp/14:n;rr(g,105,52,w,13,6);g.fillStyle='#241f4a';g.fill();g.lineWidth=3;g.strokeStyle=LD;g.stroke();if(q>.02){rr(g,107,54,Math.max(9,(w-4)*q),9,4.5);g.fillStyle=boss.core?GO:'#ee5a72';g.fill()}}}
    if(mode==='lose'&&mt>.5){const k=eBack((mt-.5)*2);g.save();g.translate(195,H*.42);g.scale(k,k);rr(g,-160,-106,320,226,10);g.fillStyle='#2b2580';g.fill();g.lineWidth=5;g.strokeStyle=LD;g.stroke();rr(g,-152,-98,304,210,6);g.strokeStyle='rgba(247,201,72,.85)';g.lineWidth=1.6;g.stroke();text(g,'パリーン…',0,-62,33,F,'#ffe08a');text(g,'光が きえて しまった',0,-22,17,F,WT);g.restore();if(k>.98||mt>1){rb.draw(g,H*.42+2)}}
    if(mode==='play'){if(gt<5&&vol<1){const s=touch&&L.length>2?'はなせ！':touch?'てきを なぞれ':'おして なぞろう';otext(g,s,195,H-28,25,F,L.length>2?GO:WT,LD,8)}}
    if(msgT<1.7&&msg&&mode!=='title'&&mode!=='end'&&mode!=='lose'){const k=eBack(msgT*4.5),al=clamp((1.7-msgT)*4);g.save();g.globalAlpha=al;g.translate(195,boss?H*.52:H*.5);g.scale(k,k);if(sub){plate(330,88);text(g,msg,0,-14,29,F,'#ffe08a');text(g,sub,0,20,16,F,WT)}else otext(g,msg,0,0,Math.min(42,330/[...msg].length),F,'#ffe08a',LD,10);g.restore()}
    if(mode==='end'){const k=eBack((mt-.2)*1.8),y=H-292;g.save();g.translate(0,(1-k)*330);rr(g,22,y,346,276,10);g.fillStyle='#2b2580';g.fill();g.lineWidth=5;g.strokeStyle=LD;g.stroke();rr(g,30,y+8,330,260,6);g.strokeStyle='rgba(247,201,72,.85)';g.lineWidth=1.6;g.stroke();text(g,'朝が きた！',195,y+38,30,F,'#ffe08a');text(g,`光の かけら ${score}`,112,y+78,17,F,WT);text(g,`いちどに ${best}まい`,282,y+78,17,F,WT);const s=stars();for(let i=0;i<3;i++)pn(g,star4(147+i*48,y+114,21),i<s?GO:'#4a45a0',2.6);endB.draw(g,y+144);g.restore()}
   }};
};
const mixD=c=>mixc(c,-.18).startsWith('rgb')?hexD(c):c;
const HD=new Map(),hexD=c=>{let v=HD.get(c);if(!v){const n=parseInt(c.slice(1),16);v='#'+[16,8,0].map(i=>Math.round((n>>i&255)*.62).toString(16).padStart(2,'0')).join('');HD.set(c,v)}return v};
return def;
};
