// 5. かっとべ！ムササビカップ：カクカクの 立体の 空を とぶ レース。
'use strict';
DEFS[5]=()=>{
const F='Race';
/* --- 小さな 立体の しくみ（三角形を おくから ぬる） --- */
const SUN=(()=>{const v=[-.45,.8,-.4],d=hyp(...v);return v.map(q=>q/d)})();
const shade=(c,k)=>`rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`;
// 形：[頂点3つ…, 色, 手前に 出す量]
const tri=(m,a,b,c,col,z=0,flat=0)=>m.push({p:[a,b,c],c:hex(col),z,flat});
const quad=(m,a,b,c,d,col,z=0,flat=0)=>{tri(m,a,b,c,col,z,flat);tri(m,a,c,d,col,z,flat)};
const ball=(m,x,y,z,rx,ry,rz,nu,nv,col,cb)=>{const P=(i,j)=>{const a=i/nu*TAU,b=(j/nv-.5)*Math.PI;return[x+Math.cos(a)*Math.cos(b)*rx,y+Math.sin(a)*Math.cos(b)*ry,z+Math.sin(b)*rz]};for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=P(i,j),b=P(i+1,j),c=P(i+1,j+1),d=P(i,j+1),k=cb?cb((a[0]+c[0])/2,(a[1]+c[1])/2,(a[2]+c[2])/2):col;if(j>0)tri(m,a,b,c,k);if(j<nv-1||j===0)tri(m,a,c,d,k)}};
const disc=(m,x,y,z,r,ry,n,col,bias,tilt=0)=>{for(let i=1;i<n-1;i++){const f=k=>{const a=k/n*TAU;return[x+Math.cos(a)*r,y+Math.sin(a)*ry,z+tilt*Math.cos(a)*r]};tri(m,f(0),f(i),f(i+1),col,bias,1)}};
/* ムササビの ビュン。t で しっぽや マフラーが ゆれる */
function musa(t,o={}){const m=[],fl=Math.sin(t*(o.fast?26:9))*(o.fast?.7:1.5)+(o.up||0),FU='#c98d58',FD='#a0683f',BE='#ffedcf',MM='#f6c08c';
  for(const s of[-1,1]){const hd=[s*15,1+fl,7.5],ft=[s*9.5,-.5-fl*.35,-9],sh=[s*3,1.6,7],hp=[s*3,1,-6.5],md=[s*13.6,-.8+fl*.45,-1.5];
    tri(m,sh,hd,md,MM);tri(m,sh,md,hp,FU);tri(m,hp,md,ft,MM);ball(m,hd[0],hd[1],hd[2],1.7,1.4,1.7,5,3,BE);ball(m,ft[0],ft[1],ft[2],1.6,1.3,2,5,3,FD)}
  ball(m,0,.8,0,4.1,3.3,9,7,5,FU,(x,y)=>y<-.6?BE:Math.abs(x)<1.6?FD:FU);
  let p=[0,1.2,-8.6];for(let i=0;i<5;i++){const n=[Math.sin(t*6-i*.8)*(i+1)*.55,1.2+i*.55+Math.sin(t*7-i)*.7,-8.6-(i+1)*3.6],w=[2.6,3.6,4,3.4,1.2][i],w0=i?[2.6,3.6,4,3.4,1.2][i-1]:1.8;quad(m,[p[0]-w0,p[1],p[2]],[p[0]+w0,p[1],p[2]],[n[0]+w,n[1],n[2]],[n[0]-w,n[1],n[2]],i%2?FD:FU);quad(m,[p[0],p[1]-w0*.6,p[2]],[p[0],p[1]+w0*.6,p[2]],[n[0],n[1]+w*.6,n[2]],[n[0],n[1]-w*.6,n[2]],i%2?FU:FD);p=n}
  // 頭
  ball(m,0,3.6,11,5,4.6,4.6,8,6,FU,(x,y,z)=>z>12.4&&y<4?BE:y>6.4?FD:FU);for(const s of[-1,1]){tri(m,[s*2,7,10.4],[s*5.2,6,10.4],[s*4.7,10.6,9.6],FD);tri(m,[s*2.6,7,10.9],[s*4.7,6.4,10.9],[s*4.5,9.6,10.3],'#ff9d8a',.3)}
  // ゴーグル（おでこ）
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2,b=(i+1)/8*Math.PI*2,f=(q,y)=>[Math.sin(q)*5.15,y+Math.cos(q)*.5,11+Math.cos(q)*4.75];quad(m,f(a,5.5),f(b,5.5),f(b,6.9),f(a,6.9),'#2b2f45',.35)}for(const s of[-1,1]){disc(m,s*2.1,6.6,15.2,2,1.8,7,'#ffb01f',1.2);disc(m,s*2.1,6.6,15.5,1.35,1.2,6,'#8ff0ff',1.6)}
  // 顔
  const sh=o.smile||((t*.4)%1)>.96;for(const s of[-1,1]){if(sh){for(let k=0;k<3;k++){const f=q=>[s*2.35+Math.cos(q)*1.35,3+Math.sin(q)*1.2,15.55],a=k/3*Math.PI,b=(k+1)/3*Math.PI;const A=f(a),B=f(b);quad(m,A,B,[B[0],B[1]-.55,B[2]],[A[0],A[1]-.55,A[2]],'#2a1a14',1.6)}}else{disc(m,s*2.35,3.3,15.4,1.35,1.6,7,'#2a1a14',1.5);disc(m,s*2.35-.4,3.9,15.6,.48,.5,5,'#ffffff',2)}disc(m,s*3.9,1.7,14.6,1,.7,6,'#ff9d8a',1.4)}
  disc(m,0,2,16.1,.85,.6,5,'#2a1a14',2);if(o.smile){disc(m,0,.55,15.5,1.3,.95,6,'#b8303a',1.8);quad(m,[-.75,1.35,15.7],[.75,1.35,15.7],[.6,.75,15.7],[-.6,.75,15.7],'#ffffff',2.1)}
  // マフラー
  for(let i=0;i<6;i++){const a=i/6*TAU,b=(i+1)/6*TAU,f=(q,z)=>[Math.cos(q)*3.9,2+Math.sin(q)*3.6,z];quad(m,f(a,7),f(b,7),f(b,8.9),f(a,8.9),'#ff3d3d',.3)}for(const s of[-1,1]){let q=[s*1,5,7];for(let i=0;i<4;i++){const n=[s*(1.2+i*.9)+Math.sin(t*11-i)*.9,5.8+i*.7+Math.sin(t*13-i*1.1+s)*1.1,7-(i+1)*3.4];quad(m,[q[0]-1,q[1],q[2]],[q[0]+1,q[1]+.3,q[2]],[n[0]+1,n[1]+.3,n[2]],[n[0]-1,n[1],n[2]],i%2?'#ff6a4a':'#ff3d3d',.5);q=n}}
  return m}
function tsubame(t,A='#26409a',B='#1b2d73',C='#e2543c'){const m=[],f=Math.sin(t*8)*3;for(const s of[-1,1]){tri(m,[s*2,1,5],[s*13,2+f*.6,1],[s*3,1,-4],A);tri(m,[s*13,2+f*.6,1],[s*22,1+f,-9],[s*9,1.4+f*.3,-3],B);tri(m,[s*1,0,-7],[s*3,.5,-7],[s*6,.5,-19],B)}
  ball(m,0,1,0,3,2.8,8,7,5,A,(x,y)=>y<0?'#fff4e6':A);ball(m,0,2.6,8,3.4,3.2,3.4,7,5,A,(x,y,z)=>z>8.6&&y<2.6?C:A);tri(m,[-1,2.4,11],[1,2.4,11],[0,1.9,14.5],'#ffb01f',.5);tri(m,[0,3.2,11],[-1,2.4,11],[0,1.9,14.5],'#ffcf5a',.5);for(const s of[-1,1]){disc(m,s*1.6,3.6,11,.9,1,6,'#ffffff',1);disc(m,s*1.5,3.6,11.2,.45,.6,5,'#101838',1.3)}return m}
function kame(t){const m=[];ball(m,0,1,0,8,6.4,9,8,5,'#2f9e63',(x,y,z)=>y<-1.4?'#f2dfa6':(Math.floor(z/3.4)+Math.floor(x/3.4))%2?'#2f9e63':'#46bd78');ball(m,0,1.6,11,3.6,3.4,3.8,7,5,'#a6d96a');for(const s of[-1,1]){ball(m,s*8,-1.6,5+Math.sin(t*7+s)*1.4,3,1.4,2.4,5,3,'#a6d96a');ball(m,s*7,-1.6,-6,2.6,1.4,2.4,5,3,'#a6d96a');disc(m,s*1.6,2.8,14.4,1,1.2,6,'#ffffff',1);disc(m,s*1.6,2.7,14.7,.5,.6,5,'#101838',1.4)}
  for(let i=0;i<7;i++){const a=i/7*TAU,b=(i+1)/7*TAU,f=(q,z,r)=>[Math.cos(q)*r,8.6+Math.sin(q)*r,z];quad(m,f(a,-9,2.6),f(b,-9,2.6),f(b,6,2.6),f(a,6,2.6),i%2?'#ff5b3d':'#e8482c');tri(m,f(a,6,2.6),f(b,6,2.6),[0,8.6,11],'#ffffff');const L=9+Math.sin(t*40+i)*3;tri(m,f(a,-9,2),f(b,-9,2),[0,8.6,-9-L],i%2?'#ffd23f':'#ff9a2e',0,1)}return m}
/* --- 場めんの 色 --- */
const Z=[
 {n:'みどりの 谷',ty:0,sky:['#1f8fe8','#9be4ff'],fog:'#a9e4f4',lo:'#5ec24a',hi:'#8f9b86',top:'#d7ecd0',wat:'#2fb6e8',far:'#6fb7d6',tree:'#1f8a4d'},
 {n:'赤い岩の 谷',ty:1,sky:['#ff7a4a','#ffe08a'],fog:'#ffd49a',lo:'#e88a45',hi:'#c4512f',top:'#f3b46b',wat:'#e8a65a',far:'#dc8a62',tree:'#3f8f5c'},
 {n:'雲の 海',ty:2,sky:['#4a3fb0','#ff9fc0'],fog:'#ffc3d0',lo:'#ffe9f2',hi:'#ffd0e0',top:'#ffffff',wat:'#ffdcea',far:'#b98ad0',tree:'#4f9e78'},
 {n:'星ふる 森',ty:0,night:1,sky:['#0a1140','#2f7f9f'],fog:'#2b6d8c',lo:'#1f7f6c',hi:'#2a4a78',top:'#8fd8e0',wat:'#49e0d0',far:'#1b3a6c',tree:'#146a5c'},
 {n:'こおりの 国',ty:0,sky:['#3f8fd0','#eafaff'],fog:'#dff4fb',lo:'#f1fbff',hi:'#8fc4e2',top:'#ffffff',wat:'#58c8f0',far:'#a6d3ea',tree:'#3f8fa8'},
 {n:'火の 山',ty:1,night:1,sky:['#2a0a22','#e8502a'],fog:'#a83a2c',lo:'#5a2c34',hi:'#3a1d2c',top:'#7a3a3c',wat:'#ffb02a',far:'#4a1626',tree:'#5a2c34'}];
/* --- カップの 3コース。zo:けしきの じゅん, k:まがり方, up:ライバルの 強さ, ob:じゃまの 数 --- */
const CO=[{n:'はじめの かぜ',zo:[0,1,2],len:5600,k:1,up:0,ob:3,mv:0},{n:'よぞらの ぼうけん',zo:[2,3,1],len:6000,k:1.12,up:10,ob:4,mv:.6},{n:'火の山 大けっせん',zo:[4,3,5],len:6600,k:1.22,up:14,ob:5,mv:1}];
const ZC=Z.map(z=>Object.fromEntries(Object.entries(z).filter(e=>!['n','ty','night'].includes(e[0])).map(([k,v])=>[k,Array.isArray(v)?v.map(hex):hex(v)])));
const mix3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
let L1=1900,L2=3700,LEN=5600,ZO=[0,1,2],KX=1;const ty=i=>Z[i].ty;
const zone=z=>{const a=smooth((z-L1+130)/260),b=smooth((z-L2+130)/260);return b>0?[ZO[1],ZO[2],b]:[ZO[0],ZO[1],a]};
const zc=(z,k,i)=>{const[a,b,t]=zone(z),q=i===undefined?[ZC[a][k],ZC[b][k]]:[ZC[a][k][i],ZC[b][k][i]];return mix3(q[0],q[1],t)};
const cx=z=>(Math.sin(z*.0031)*95+Math.sin(z*.0075+1)*34)*KX, cy=z=>Math.sin(z*.0042)*20+Math.sin(z*.0011+2)*16;
const hs=(a,b)=>{const v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v)};
const height=(u,z,i,j)=>{const[a,b,t]=zone(z),n=hs(i,j),au=Math.abs(u);const f=q=>{const k=ty(q);return k===0?-52+smooth((au-46)/120)*(118+n*30)+(au>30?n*13:0):k===1?-56+smooth((au-62)/60)*(150+n*44)+(au>40?n*10:0):-66+Math.sin(u*.05+z*.013)*9+n*13};return lerp(f(a),f(b),t)+cy(z)*.55};
const COL=[-330,-235,-170,-125,-92,-66,-42,-15,15,42,66,92,125,170,235,330],RZ=27;

const def={id:'musasabi',bg:'#1f8fe8',quit:{bg:'rgba(20,30,70,.4)',fg:'#fff'},
 thumb(g,w,h,t){const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1f8fe8');q.addColorStop(1,'#a6ecff');g.fillStyle=q;g.fillRect(0,0,w,h);const P=(x,y,c)=>{g.fillStyle=c;g.beginPath();x.forEach((v,i)=>g[i?'lineTo':'moveTo'](v,y[i]));g.fill()};
  P([-10,60,130],[h,h*.42,h],'#6fb7d6');P([60,60,130],[h,h*.42,h],'#5a9fc4');P([210,300,400],[h,h*.3,h],'#6fb7d6');P([300,300,400],[h,h*.3,h],'#5a9fc4');P([-20,70,190,400,400],[h,h*.75,h*.86,h*.66,h+9],'#5ec24a');P([-20,400,400],[h,h*.9,h+9],'#3fa53f');
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2.4;for(let i=0;i<9;i++){const x=390-((t*520+i*97)%520),y=h*(.12+(i*.37)%.76);g.beginPath();g.moveTo(x,y);g.lineTo(x+46,y-3);g.stroke()}
  g.save();mesh(g,musa(t,{}),{x:0,y:0,z:0},[2.3+Math.sin(t*1.3)*.12,.12,Math.sin(t*1.6)*.35],{x:0,y:3,z:-64,f:250,sx:312,sy:h*.5});g.restore();
  g.save();g.translate(112,h*.42);g.transform(1,0,-.2,1,0,0);logo(g,'かっとべ！',0,-12,19,'#fff','#1b3a8a');logo(g,'ムササビカップ',12,18,27,'#ffd21f','#1b3a8a');g.restore();text(g,'ゆびで とぶ 空の レース',108,h*.42+47,13,F,'#12306e');playedMark(g,'musasabi',46,26,'#ff3d3d','#fff',F)}
};
const logo=(g,s,x,y,sz,c,l)=>{g.font=`${sz}px ${F}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle=l;g.lineWidth=sz*.26+2;g.strokeText(s,x,y+sz*.05);g.fillStyle=c;g.fillText(s,x,y)};
// 立体を かく。c：カメラ {x,y,z,f,sx,sy,roll,pitch}
function proj(c,X,Y,Z0){let x=X-c.x,y=Y-c.y,z=Z0-c.z;if(c.pt){const a=y*c.pc-z*c.ps;z=y*c.ps+z*c.pc;y=a}if(z<2)return null;if(c.rl){const a=x*c.rc-y*c.rs;y=x*c.rs+y*c.rc;x=a}return[c.sx+c.f*x/z,c.sy-c.f*y/z,z]}
function mesh(g,m,o,r,c,sc=1,fogc,fk=0){const[a,b,d]=r,ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cd=Math.cos(d),sd=Math.sin(d);
  const R=p=>{let x=p[0],y=p[1],z=p[2],q=x*cd-y*sd;y=x*sd+y*cd;x=q;q=y*cb-z*sb;z=y*sb+z*cb;y=q;q=x*ca+z*sa;z=-x*sa+z*ca;x=q;return[x*sc,y*sc,z*sc]};
  const L=[];for(const t of m){const P=t.p.map(R),n=[(P[1][1]-P[0][1])*(P[2][2]-P[0][2])-(P[1][2]-P[0][2])*(P[2][1]-P[0][1]),(P[1][2]-P[0][2])*(P[2][0]-P[0][0])-(P[1][0]-P[0][0])*(P[2][2]-P[0][2]),(P[1][0]-P[0][0])*(P[2][1]-P[0][1])-(P[1][1]-P[0][1])*(P[2][0]-P[0][0])];const S=P.map(p=>proj(c,p[0]+o.x,p[1]+o.y,p[2]+o.z));if(!S[0]||!S[1]||!S[2])continue;
    let k=1.02;const mz=(P[0][2]+P[1][2]+P[2][2])/3+o.z-c.z;if(!t.flat){const l=hyp(...n)||1;let q=(n[0]*SUN[0]+n[1]*SUN[1]+n[2]*SUN[2])/l;const vx=(P[0][0]+o.x-c.x),vy=(P[0][1]+o.y-c.y),vz=(P[0][2]+o.z-c.z);if(n[0]*vx+n[1]*vy+n[2]*vz>0)q=-q;k=.86+q*.3}
    // 顔などの 平らな 部分は 正面から 見える 時だけ
    if(t.flat&&t.z>=1){const f=R([0,0,1]);if(f[2]>-.12*sc)continue}
    L.push([mz-t.z*sc,S,k,t.c])}
  L.sort((p,q)=>q[0]-p[0]);g.lineWidth=.8;g.lineJoin='round';for(const[,S,k,cl]of L){let col=[cl[0]*k,cl[1]*k,cl[2]*k];if(fk)col=mix3(col,fogc,fk);g.fillStyle=g.strokeStyle=shade(col,1);g.beginPath();g.moveTo(S[0][0],S[0][1]);g.lineTo(S[1][0],S[1][1]);g.lineTo(S[2][0],S[2][1]);g.closePath();g.fill();g.stroke()}}
def.create=H0=>{
  let H=H0,t=0,mode='title',mt=0,rank=1,rings=0,time=0,shake=0,msg='',msgT=9,cnt=-1,fin=0;
  const p={z:0,ox:0,oy:0,tx:0,ty:0,vx:0,vy:0,v:0,bo:0,roll:0,spin:0,hit:0};const cam={x:0,y:12,z:-70,f:330,sx:195,sy:300,rl:0};let grab=null;
  const riv=[];const RV=[{n:'キリ',z:26,ox:-34,oy:6,v:0,b:172,ph:0,off:0,m:tsubame,c:'#26409a'},{n:'ドン',z:12,ox:36,oy:-4,v:0,b:163,ph:2,off:-34,m:kame,c:'#46bd78'},{n:'カゲ',z:34,ox:6,oy:20,v:0,b:170,ph:4,off:-16,m:t=>tsubame(t,'#6a3fa8','#3b2270','#ffd21f'),c:'#8a5fd0'}];
  let ci=0,rk=[],props=[],ez=0;const sv=shell.load();if(sv){ci=Math.min(2,sv.st);rk=sv.r||[]}
  const build=()=>{const c=CO[ci];LEN=c.len;L1=LEN*.34;L2=LEN*.66;ZO=c.zo;KX=c.k;props=[];const R=rng(77+ci*31);const ring=(z,ox,oy)=>props.push({k:'ring',z,ox,oy,got:0});
  let s=330,ang=.4+ci;const am=1+ci*.07;while(s<LEN-260){ang+=1.1+R()*1.2;const n=1+(R()*3|0);for(let i=0;i<n;i++){ring(s,Math.cos(ang+i*.32)*38*am,8+Math.sin(ang+i*.32)*24*am);s+=74}s+=96+R()*60}
  for(let z=120;z<LEN+900;z+=17){const zi=ZO[z<L1?0:z<L2?1:2],zn=ty(zi),sd=R()<.5?-1:1;if(zn===0){for(const q of[sd,-sd])if(R()<.75)props.push({k:'tree',z:z+R()*10,ox:q*(72+R()*110),s:9+R()*12,zi})}else if(zn===1){if(R()<.3&&!Z[zi].night)props.push({k:'cactus',z,ox:sd*(66+R()*30),s:6+R()*6})}else if(R()<.42)props.push({k:'cloud',z,ox:sd*(66+R()*150),oy:-34+R()*80,s:13+R()*20,sd:R()*99|0})}
  // じゃまな 物（少なめ・見やすく）。輪の 列の あいだに おく
  const rz=props.filter(q=>q.k==='ring').map(q=>q.z).sort((a,b)=>a-b),gap=z=>{let best=z,bd=1e9;for(let i=1;i<rz.length;i++)if(rz[i]-rz[i-1]>90){const m=(rz[i]+rz[i-1])/2;if(Math.abs(m-z)<bd){bd=Math.abs(m-z);best=m}}return best};
  const B=[260,L1,L2,LEN-160];for(let q=0;q<3;q++){const k=ty(ZO[q]),n=c.ob;for(let i=0;i<n;i++){const z=gap(lerp(B[q],B[q+1],(i+.75)/(n+.5))),sd=(i+q)%2?1:-1,ox=sd*(ci?14+R()*24:30);
    if(k===1)props.push({k:'pillar',z,ox,oy:0,r:11,hit:0,x0:ox},{k:'arch',z:z-150+R()*40,zi:ZO[q]});else props.push({k:k?'isle':'balloon',z,ox,oy:-8+R()*24,r:k?16:13,hit:0,x0:ox,mv:c.mv*(i%2)})}}
  props.push({k:'goal',z:LEN});
  props.sort((a,b)=>b.z-a.z);};
  /* 曲：はやい サーフロック */
  const RT=[40,40,45,47],LE=[76,0,76,79,0,81,79,76, 74,0,76,0,71,0,74,0, 76,0,81,83,0,84,83,81, 79,81,79,76,74,71,74,76];
  const mus=au.loop(.0915,(n,T)=>{const s=n%16,b=(n/16|0)%4,r=RT[b],play=mode==='race'||mode==='finish'||mode==='end';
   if(s===0||s===10||(play&&s===6))au.tone({f:150,to:48,sl:.09,d:.05,r:.12,pl:1,v:.5,t:T});if(s===4||s===12||(play&&s===15&&b===3)){au.noise({t:T,d:.13,f:1900,v:.3,q:.6});au.tone({type:'triangle',f:210,to:130,d:.04,r:.06,v:.16,t:T})}if(s%2===0)au.noise({t:T,d:.03,f:9500,v:s%4?.05:.03,ft:'highpass'});
   if(s%2===0)au.tone({type:'square',f:mtof(r-(s===14?2:0)),d:.07,r:.04,v:.10,lp:900,t:T});if(s===0||s===3||s===6||s===8||s===11||s===14)for(const k of[12,19,24])au.tone({type:'sawtooth',f:mtof(r+k),d:.05,r:.06,v:.028,lp:2300,t:T,pan:k===19?.4:-.3});
   const m=LE[(n>>1)%32];if(play&&n%2===0&&m)au.tone({type:'sawtooth',f:mtof(m)*.985,to:mtof(m),sl:.04,d:.13,r:.1,v:.065,lp:2800,vib:7,vr:8,t:T,rev:.35})});
  let wind=null;const say=(q)=>{msg=q;msgT=0};const go=m=>{mode=m;mt=0};
  const BS={font:F,fg:'#12306e',bg:'#fff',ac:'#ffd21f',acfg:'#12306e',r:10,line:'#12306e',lw:4},cupB=endButtons(BS);
  const line=n=>{ci=n;build();riv.splice(0,9,...RV.slice(0,ci===2?3:2).map(q=>({...q})));rank=1;rings=0;time=0;shake=0;msgT=9;cnt=-1;Object.assign(p,{z:0,ox:0,oy:0,tx:0,ty:0,vx:0,vy:0,v:0,bo:0,roll:0,spin:0,hit:0});go('ready')};
  const okay=()=>ci===2?rank===1:rank<=2,cup=()=>ci===2&&rank===1;
  const nextB=buttons(BS,[{s:'つぎの コース',f:()=>{ez=0;line(ci+1)},main:1},{s:'もういちど',f:()=>line(ci)},{s:'えらぶ',f:shell.menu}]),reB=retryButtons(BS,()=>{ez++;line(ci)});
  const endB={draw(g,y,a){(cup()?cupB:okay()?nextB:reB).draw(g,y,a)},hit(x,y){return(cup()?cupB:okay()?nextB:reB).hit(x,y)}};
  const stars=()=>{const n=rk.filter(q=>q===1).length;return Math.max(1,n)};build();riv.push(...RV.slice(0,2).map(q=>({...q})));
  const PX=()=>cx(p.z)+p.ox,PY=()=>cy(p.z)+p.oy+10;
  return{
   resize(h){H=h},stop(){mus.stop();wind&&wind.stop()},
   dbg:{p,riv,get props(){return props},get ci(){return ci},get LEN(){return LEN},okay,get rk(){return rk},get mode(){return mode},get mt(){return mt},get rank(){return rank},get rings(){return rings},get time(){return time}},
   down(x,y){if(mode==='title'){if(mt>.5){line(ci);wind=au.bed({f:700,v:.03,ft:'bandpass'})}return}if(mode==='end'){if(mt>.9)endB.hit(x,y);return}grab=[x,y,p.tx,p.ty]},
   move(x,y){if(grab){p.tx=clamp(grab[2]+(x-grab[0])*.62,-62,62);p.ty=clamp(grab[3]-(y-grab[1])*.55,-30,46);if(Math.abs(p.tx)===62)grab[0]=x,grab[2]=p.tx;if(p.ty===-30||p.ty===46)grab[1]=y,grab[3]=p.ty}},up(){grab=null},
   update(dt){t+=dt;mt+=dt;msgT+=dt;mus.update();shake*=Math.exp(-dt*7);
    if(mode==='ready'){const c=Math.floor(mt/.62);if(c!==cnt&&c<=3){cnt=c;au.tone({type:'square',f:c<3?440:880,d:c<3?.09:.3,r:.08,v:.14})}if(mt>1.86){go('race');p.bo=.8;p.v=90;riv.forEach(r=>r.v=215);au.noise({d:.6,f:500,to:3000,v:.3,q:.6})}}
    if(mode==='race'||mode==='finish'){
     const slow=mode==='finish'?lerp(1,.32,clamp(mt*1.6)):1,d2=dt*slow;p.bo=Math.max(0,p.bo-d2);p.hit=Math.max(0,p.hit-d2);
     const tv=(p.hit>0?70:142)+(p.bo>0?82:0)+clamp(-p.vy*.5,0,30);p.v=lerp(p.v,tv,1-Math.exp(-d2*(p.bo>0?5:2.4)));const z0=p.z;p.z+=p.v*d2;if(mode==='race')time+=dt;
     const k=1-Math.exp(-d2*7.5),nx=lerp(p.ox,p.tx,k),ny=lerp(p.oy,p.ty,k);p.vx=lerp(p.vx,(nx-p.ox)/Math.max(.001,d2),.3);p.vy=lerp(p.vy,(ny-p.oy)/Math.max(.001,d2),.3);p.ox=nx;p.oy=ny;p.roll=lerp(p.roll,clamp(-p.vx*.0095,-1.15,1.15),1-Math.exp(-d2*9));p.spin=Math.max(0,p.spin-d2*2);
     for(const q of props){if(q.mv)q.ox=q.x0+Math.sin(t*1.5*q.mv+q.z)*22;if(q.z<z0-1||q.z>p.z)continue;
      if(q.k==='ring'&&!q.got){if(hyp(q.ox-p.ox,q.oy-p.oy)<23){q.got=1;rings++;p.bo=Math.min(1.9,p.bo+1.05);if(rings%4===0)p.spin=1;au.tone({type:'triangle',f:mtof(76+[0,4,7,12][rings%4]),d:.03,r:.4,pl:1,v:.2,rev:.4});au.tone({type:'triangle',f:mtof(83+[0,4,7,12][rings%4]),t:au.now+.06,d:.03,r:.4,pl:1,v:.16,rev:.4});au.noise({d:.45,f:700,to:4200,v:.2,q:.8})}}
      if(q.r&&!q.hit){const dy=q.k==='pillar'?0:q.oy-p.oy;if(hyp(q.ox-p.ox,dy)<q.r+7){q.hit=1;p.hit=.55;p.bo=0;p.v*=.5;shake=13;say('ゴツン！');au.noise({d:.25,f:260,v:.6,q:.5});au.tone({f:120,to:50,d:.12,r:.2,v:.4})}}
      if(q.k==='arch'&&mode==='race'&&!q.got){q.got=1;au.noise({d:.35,f:2400,to:500,v:.16,q:1})}
     }
     for(const r of riv){const df=r.z-p.z,ps=props.filter(q=>q.k==='ring'&&q.z<p.z).length,ok=ps?rings/ps:.5,u=clamp(p.z/LEN);const want=lerp(165,45,u)-(ok-.42)*230*u+r.off*(.4+.6*u)+(CO[ci].up-ez*12)*u+Math.sin(t*.7+r.ph*2)*26;let v=clamp(p.v*.55+80+(want-df)*.9,95,262);if(mode==='finish')v=Math.max(v,150);r.v=lerp(r.v,v,1-Math.exp(-d2*1.6));r.z+=r.v*d2;const a=t*.8+r.ph*2;r.tx=Math.sin(a)*40;r.ty=8+Math.cos(a*.8)*22;if(Math.abs(df)<34){r.tx+=Math.sign(r.ox-p.ox||1)*26}const ox=r.ox;r.ox=lerp(r.ox,clamp(r.tx,-60,60),d2*1.5);r.oy=lerp(r.oy,r.ty,d2*1.5);r.roll=lerp(r.roll||0,clamp(-(r.ox-ox)/Math.max(.001,d2)*.012,-.9,.9),.1)}
     if(mode==='race'){rank=1+riv.filter(r=>r.z>p.z).length;if(z0<L1&&p.z>=L1)say(Z[ZO[1]].n);if(z0<L2&&p.z>=L2)say(Z[ZO[2]].n);if(p.z>=LEN){go('finish');grab=null;p.tx=0;p.ty=10;if(okay()){rk[ci]=rank;if(cup())shell.finish(stars());else shell.save({st:ci+1,r:rk})}(rank===1?[0,4,7,12,16,19,24]:[0,4,7,12]).forEach((k,i)=>au.tone({type:'square',f:mtof(72+k),t:au.now+i*.08,d:.09,r:.2,v:.12,rev:.4}))}}
     if(mode==='finish'&&mt>2.6)go('end');
     wind&&wind.set(.02+p.v*.0004,500+p.v*7);
    }
    if(mode==='end'){p.z+=60*dt;p.tx=Math.sin(t*.7)*12;p.ty=12;p.ox=lerp(p.ox,p.tx,dt);p.oy=lerp(p.oy,p.ty,dt);p.roll=Math.sin(t*.9)*.25;p.bo=0;p.spin=0}
    if(mode==='title'){p.z=(t*70)%1200;p.ox=Math.sin(t*.8)*12;p.oy=10+Math.sin(t*1.1)*6;p.roll=-Math.cos(t*.8)*.4}
    if(mode==='ready'){if(mt<.05){p.z=0;p.ox=0;p.oy=0;p.tx=0;p.ty=0;p.roll=0}p.oy=Math.sin(t*3)*1.5}
   },
   draw(g){
    // カメラ
    const orb=mode==='title'?1:mode==='finish'?smooth(mt/1.6):mode==='end'?1:mode==='ready'?1-smooth(mt/1.3):0;const a=orb*(mode==='title'||mode==='ready'?2.72:Math.PI*.93),D=lerp(48+p.v*.045,mode==='title'?62:58,orb);
    const bx=cx(p.z)+p.ox*lerp(.72,1,orb),by=cy(p.z)+p.oy*lerp(.75,1,orb)+10;
    // うしろ向きの カメラは 世界を 左右・前後 まわして つくる：前を 見る カメラだけに する ため、キャラを まわす
    cam.x=bx;cam.y=by+lerp(12,2,orb);cam.z=p.z-D;cam.f=lerp(330-(p.v-140)*.55,330,orb);cam.sx=195;cam.sy=H*lerp(.47,mode==='end'?.36:.42,orb);const rl=p.roll*.16*(1-orb);cam.rl=rl;cam.rc=Math.cos(rl);cam.rs=Math.sin(rl);
    g.save();if(shake>.4)g.translate(rnd(-shake,shake)*.6,rnd(-shake,shake)*.6);
    // 空
    const hz=cam.sy,q=g.createLinearGradient(0,0,0,hz+30);const s0=zc(p.z,'sky',0),s1=zc(p.z,'sky',1),fg=zc(p.z+300,'fog');q.addColorStop(0,shade(s0,1));q.addColorStop(1,shade(s1,1));g.fillStyle=q;g.fillRect(-20,-20,430,hz+60);g.fillStyle=shade(fg,1);g.fillRect(-20,hz,430,H);
    if(Z[zone(p.z)[0]].night&&zone(p.z)[2]<.5||Z[zone(p.z)[1]].night&&zone(p.z)[2]>=.5)for(let i=0;i<44;i++){g.fillStyle=`rgba(255,255,255,${.35+.5*Math.abs(Math.sin(t*1.4+i))})`;circ(g,(i*97)%390,(i*61)%(hz*.8),i%6?1.1:2);g.fill()}
    const pan=-cx(p.z+260)*.55-cam.x*-.35;circ(g,300+pan*.15,hz*.36,34);g.fillStyle='rgba(255,255,240,.9)';g.fill();circ(g,300+pan*.15,hz*.36,52);g.fillStyle='rgba(255,255,240,.22)';g.fill();
    const far=zc(p.z,'far'),f2=mix3(far,fg,.45);for(const[c,k,sd]of[[f2,.5,3],[far,1,9]]){for(let i=-1;i<9;i++){const x=((i*78+pan*k+sd*17)%700+700)%700-150,h=(26+hs(i+20,sd)*62)*(H/740),w=52+hs(sd,i+4)*42;g.fillStyle=shade(c,1);g.beginPath();g.moveTo(x-w,hz+8);g.lineTo(x,hz-h);g.lineTo(x+w,hz+8);g.fill();g.fillStyle=shade(c,.9);g.beginPath();g.moveTo(x,hz-h);g.lineTo(x+w,hz+8);g.lineTo(x+w*.2,hz+8);g.fill()}}
    // 地形
    const N=24,j0=Math.ceil((cam.z+8)/RZ),rows=[];for(let j=j0;j<=j0+N;j++){const z=j*RZ,c=cx(z);rows.push(COL.map((u,i)=>{const X=c+u,Y=height(u,z,i,j);const s=proj(cam,X,Y,z);return{X,Y,z,s}}))}
    let pi=props.findIndex(o=>o.z<cam.z+N*RZ);if(pi<0)pi=props.length;const ents=[...riv.map(r=>({k:'riv',z:r.z,r})),{k:'me',z:p.z}].sort((a,b)=>b.z-a.z);let ei=0;
    const flush=z=>{for(;;){const o=pi<props.length?props[pi]:null,e=ents[ei];if(!o&&!e)break;const oz=o?o.z:-1e9,ez=e?e.z:-1e9;if(Math.max(oz,ez)<z)break;if(oz>=ez){pi++;if(o.z>cam.z+6)this.prop(g,o)}else{ei++;if(e.z>cam.z+6&&e.z<cam.z+N*RZ+90)this.ent(g,e,a)}}};
    g.lineWidth=1;g.lineJoin='round';
    for(let j=N-1;j>=0;j--){const A=rows[j],B=rows[j+1],zm=(j0+j)*RZ,fk=Math.pow(clamp((zm-cam.z)/(N*RZ)),1.5);flush(zm+RZ);
     const lo=zc(zm,'lo'),hi=zc(zm,'hi'),top=zc(zm,'top'),wat=zc(zm,'wat'),cl=zone(zm);const cloud=lerp(ty(cl[0])===2?1:0,ty(cl[1])===2?1:0,cl[2]);
     for(let i=0;i<COL.length-1;i++){const a0=A[i],b0=A[i+1],c0=B[i+1],d0=B[i];if(!a0.s||!b0.s||!c0.s||!d0.s)continue;if(Math.max(a0.s[0],b0.s[0],c0.s[0],d0.s[0])<-10||Math.min(a0.s[0],b0.s[0],c0.s[0],d0.s[0])>400||Math.min(a0.s[1],b0.s[1],c0.s[1],d0.s[1])>H+10)continue;
      const T=(P,Q,S,sd)=>{const ux=Q.X-P.X,uy=Q.Y-P.Y,uz=Q.z-P.z,vx=S.X-P.X,vy=S.Y-P.Y,vz=S.z-P.z;let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=hyp(nx,ny,nz)||1;if(ny<0){nx=-nx;ny=-ny;nz=-nz}ny/=l;const lt=(nx/l*SUN[0]+ny*SUN[1]+nz/l*SUN[2]);const my=(P.Y+Q.Y+S.Y)/3-cy(zm)*.55;let c;const wt=i===7&&cloud<.5;if(wt){c=wat;const gl=hs(i+(t*3|0),j0+j+sd);g.fillStyle=g.strokeStyle=shade(mix3(gl>.8?mix3(c,[255,255,255],.45):c,fg,fk),1)}else{const st=clamp((ny-.55)*3);c=mix3(hi,lo,cloud>.5?1:st);if(my>44&&cloud<.5)c=mix3(c,top,clamp((my-44)/50));const k=.72+clamp(lt)*.42+hs(i+sd*31,j0+j)*.09;g.fillStyle=g.strokeStyle=shade(mix3([c[0]*k,c[1]*k,c[2]*k],fg,fk),1)}
        g.beginPath();g.moveTo(P.s[0],P.s[1]);g.lineTo(Q.s[0],Q.s[1]);g.lineTo(S.s[0],S.s[1]);g.closePath();g.fill();g.stroke()};
      if((i+j0+j)%2){T(a0,b0,c0,0);T(a0,c0,d0,1)}else{T(a0,b0,d0,0);T(b0,c0,d0,1)}}
    }
    flush(-1e9);
    // 風の すじ
    if((mode==='race'||mode==='finish')&&p.v>150){const k=clamp((p.v-150)/80);g.strokeStyle=`rgba(255,255,255,${.75*k})`;g.lineCap='round';for(let i=0;i<20;i++){const an=hs(i,(t*9+i*.37)|0)*TAU,u=((t*9+i*.37)%1),r0=130+u*170,r1=r0+34+u*70;g.lineWidth=1.2+u*2.6;g.beginPath();g.moveTo(195+Math.cos(an)*r0,hz+Math.sin(an)*r0*1.35);g.lineTo(195+Math.cos(an)*r1,hz+Math.sin(an)*r1*1.35);g.stroke()}}
    g.restore();
    this.hud(g);
   },
   fogK(z){return Math.pow(clamp((z-cam.z)/(24*RZ)),1.5)},
   ent(g,e,a){if(e.k==='me'){const sp=smooth(1-p.spin)*TAU*(p.spin>0?1:0),hr=p.hit>0?Math.sin(t*40)*.5:0;const ro=p.roll+(p.spin>0?sp:0)+hr;mesh(g,musa(t,{smile:mode==='finish'||mode==='end'||mode==='title'&&Math.sin(t*.8)>.5,fast:p.bo>0,up:clamp(p.vy*.05,-3,4)}),{x:PX(),y:PY(),z:p.z},[a,(a>1?1:-1)*(clamp(p.vy*.006,-.5,.5)-.10),ro],cam);return}
     if(mode==='title')return;const r=e.r;mesh(g,r.m(t),{x:cx(r.z)+r.ox,y:cy(r.z)+r.oy+10,z:r.z},[mode==='ready'?a:0,-.08,r.roll||0],cam,1,zc(r.z,'fog'),this.fogK(r.z)*.8);const s=proj(cam,cx(r.z)+r.ox,cy(r.z)+r.oy+30,r.z);if(s&&s[2]<420&&s[2]>50&&mode==='race'){const k=clamp(130/s[2],.45,1);logo(g,r.n,s[0],s[1],17*k+4,'#fff','#12306e')}},
   prop(g,o){const X=cx(o.z)+(o.ox||0),z=o.z,fk=this.fogK(z);if(fk>=1)return;const fg=zc(p.z+300,'fog'),col=(h,k=1)=>shade(mix3(hex(h).map(v=>v*k),fg,fk),1);
     const T=(P,c)=>{const S=P.map(q=>proj(cam,...q));if(S.some(s=>!s))return;g.fillStyle=c;g.beginPath();S.forEach((s,i)=>g[i?'lineTo':'moveTo'](s[0],s[1]));g.closePath();g.fill()};
     if(o.k==='tree'){let i=COL.findIndex(c=>c>o.ox);if(i<1)return;const j=Math.round(z/RZ),k=(o.ox-COL[i-1])/(COL[i]-COL[i-1]);const y=lerp(height(COL[i-1],j*RZ,i-1,j),height(COL[i],j*RZ,i,j),k)-3,s=o.s;T([[X-s*.12,y,z],[X+s*.12,y,z],[X+s*.1,y+s*.6,z],[X-s*.1,y+s*.6,z]],col('#7a4a2c'));for(const[q,w]of[[.4,.62],[.95,.48]]){const c1=['#3fae5c','','','#1f9a86','#e9f8ff'][o.zi]||'#3fae5c',c2=['#1f7f49','','','#125c66','#8fc4dc'][o.zi]||'#1f7f49';T([[X-s*w,y+s*q,z],[X+s*w*.2,y+s*(q-.12),z],[X,y+s*(q+1.15),z]],col(c1));T([[X+s*w*.2,y+s*(q-.12),z],[X+s*w,y+s*q,z],[X,y+s*(q+1.15),z]],col(c2))}}
     else if(o.k==='cactus'){const y=height(o.ox,z,3,Math.round(z/RZ))-4,s=o.s;const B=(x0,y0,w,h)=>{T([[x0-w,y0,z],[x0,y0,z],[x0,y0+h,z],[x0-w*.8,y0+h*.94,z]],col('#5fb56c'));T([[x0,y0,z],[x0+w,y0,z],[x0+w*.8,y0+h*.94,z],[x0,y0+h,z]],col('#3a8a50'))};B(X,y,s*.3,s*2.6);B(X-s*.8,y+s*1.1,s*.2,s*.9);T([[X-s*.8,y+s*1.1,z],[X,y+s*1.1,z],[X,y+s*1.4,z],[X-s*.8,y+s*1.4,z]],col('#5fb56c'))}
     else if(o.k==='cloud'){const y=cy(z)+o.oy,s=o.s;for(const[dx,dy,r]of[[-.9,0,.7],[0,.25,1],[.95,0,.75]]){const P=[],Q=[];for(let i=0;i<7;i++){const a=i/7*TAU+o.sd;P.push([X+dx*s+Math.cos(a)*r*s,y+dy*s+Math.sin(a)*r*s*.62,z])}T(P,col('#ffffff'));for(let i=0;i<=3;i++){const a=Math.PI+i/3*Math.PI;Q.push([X+dx*s+Math.cos(a)*r*s*.86,y+dy*s+Math.sin(a)*r*s*.55,z])}T(Q,col('#ffc9dc'))}}
     else if(o.k==='ring'){if(o.got)return;const y=cy(z)+o.oy+10,r=22,s0=proj(cam,X,y,z);if(!s0)return;const n=10,w=Math.max(1.6,cam.f/s0[2]*3.6);g.lineCap='round';for(let i=0;i<n;i++){const a=i/n*TAU+t*1.4,b=(i+1)/n*TAU+t*1.4,A=proj(cam,X+Math.cos(a)*r,y+Math.sin(a)*r,z),B=proj(cam,X+Math.cos(b)*r,y+Math.sin(b)*r,z);if(!A||!B)continue;g.strokeStyle=col(i%2?'#ffd21f':'#fff3a0');g.lineWidth=w;g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}circ(g,s0[0],s0[1],cam.f/s0[2]*r*.9);g.fillStyle='rgba(255,255,255,.16)';g.fill()}
     else if(o.k==='balloon'){const y=cy(z)+o.oy+10,r=15,C=['#ff5b6e','#ffffff'];for(let i=0;i<6;i++){const a=-1+i/3,b=-1+(i+1)/3;const f=(u,v)=>[X+u*r*Math.cos(v),y+6+r*1.1*Math.sin(v),z];T([f(a,-.9),f(b,-.9),f(b,-.3),f(b,.3),f(b,.9),[X,y+6+r*1.1,z],f(a,.9),f(a,.3),f(a,-.3)],col(C[i%2],1-i*.045))}T([[X-4,y-13,z],[X+4,y-13,z],[X+3,y-19,z],[X-3,y-19,z]],col('#a2643a'));g.strokeStyle=col('#7a4a2c');g.lineWidth=1.4;for(const s of[-1,1]){const A=proj(cam,X+s*8,y-6,z),B=proj(cam,X+s*3.6,y-13,z);if(A&&B){g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(B[0],B[1]);g.stroke()}}}
     else if(o.k==='pillar'){const y=cy(z)*.55-70,w=12;for(let k=0;k<5;k++){const y0=y+k*32,a=w*(1.25-Math.abs(k-2)*.02+hs(k,z)*.3),b=w*(1.2+hs(k+1,z)*.3);T([[X-a,y0,z],[X,y0-2,z],[X,y0+30,z],[X-b,y0+32,z]],col('#ee8a50',1-k%2*.08));T([[X,y0-2,z],[X+a,y0,z],[X+b,y0+32,z],[X,y0+30,z]],col('#b04a2a',1-k%2*.08))}}
     else if(o.k==='arch'){const c=cx(z),y=cy(z)*.55-60,n=9,ri=74,ro=112;for(let i=0;i<n;i++){const a=i/n*Math.PI,b=(i+1)/n*Math.PI,f=(q,r,k)=>[c+Math.cos(q)*r*(1+hs(i,k)*.05),y+Math.sin(q)*r*1.52,z];T([f(a,ri,1),f(b,ri,1),f(b,ro,2),f(a,ro,2)],col(o.zi===5?(i%2?'#5c2f38':'#74404a'):i%2?'#d9663a':'#e88148',.84+.2*Math.sin((a+b)/2)*(a<1.6?.7:1.1)));const h=(q)=>[c+Math.cos(q)*ri,y+Math.sin(q)*ri*1.52,z+22];T([f(a,ri,1),f(b,ri,1),h(b),h(a)],col(o.zi===5?'#ff7a2a':'#9c3f28'))}}
     else if(o.k==='isle'){const y=cy(z)+o.oy+10,r=17;T([[X-r,y,z],[X-r*.3,y-r*.9,z],[X,y-r*1.7,z],[X,y-2,z]],col('#b98a6a'));T([[X,y-2,z],[X,y-r*1.7,z],[X+r*.5,y-r*.8,z],[X+r,y,z]],col('#8a5f52'));T([[X-r*1.1,y-1,z],[X+r*1.1,y-1,z],[X+r*.8,y+5,z],[X-r*.7,y+5,z]],col('#7fd06a'));for(const[d,s]of[[-6,9],[6,12]]){T([[X+d-s*.45,y+5,z],[X+d,y+4,z],[X+d,y+5+s*1.5,z]],col('#3fae5c'));T([[X+d,y+4,z],[X+d+s*.45,y+5,z],[X+d,y+5+s*1.5,z]],col('#1f7f49'))}}
     else if(o.k==='goal'){const c=cx(z),y=cy(z)+34,r=70;for(let i=0;i<16;i++){const a=i/16*TAU,b=(i+1)/16*TAU,f=(q,k)=>[c+Math.cos(q)*k,y+Math.sin(q)*k,z];T([f(a,r),f(b,r),f(b,r+13),f(a,r+13)],col(i%2?'#ffffff':'#ff3d3d'))}for(let i=0;i<8;i++){const x=c-48+i*12;T([[x,y+r+14,z],[x+12,y+r+14,z],[x+12,y+r+32,z],[x,y+r+32,z]],col(i%2?'#ffd21f':'#1b3a8a'))}const s=proj(cam,c,y+r+48,z);if(s)logo(g,'ゴール',s[0],s[1],clamp(cam.f/s[2]*24,6,60),'#ffd21f','#1b3a8a')}},
   // トロフィーと 星、紙ふぶき
   cupArt(g){for(let i=0;i<34;i++){const x=(i*83+Math.sin(t+i)*20)%390,y=((i*131)+t*(80+i%5*26))%(H+30)-15;g.save();g.translate(x,y);g.rotate(t*3+i);g.fillStyle=['#ffd21f','#ff3d3d','#fff','#46bd78','#8ff0ff'][i%5];g.fillRect(-5,-3,10,6);g.restore()}
     const s=eBack(mt*2);g.save();g.translate(195,H*.485);g.scale(s,s);g.lineJoin='round';for(const q of[-1,1]){g.beginPath();g.moveTo(q*22,-30);g.quadraticCurveTo(q*50,-30,q*20,2);g.lineWidth=12;g.strokeStyle='#1b3a8a';g.stroke();g.lineWidth=5;g.strokeStyle='#ffd21f';g.stroke()}g.beginPath();g.moveTo(-28,-40);g.lineTo(28,-40);g.quadraticCurveTo(26,6,6,14);g.lineTo(6,26);g.lineTo(20,34);g.lineTo(-20,34);g.lineTo(-6,26);g.lineTo(-6,14);g.quadraticCurveTo(-26,6,-28,-40);g.closePath();g.lineWidth=8;g.strokeStyle='#1b3a8a';g.stroke();g.fillStyle='#ffd21f';g.fill();g.beginPath();g.moveTo(-18,-34);g.lineTo(-8,-34);g.quadraticCurveTo(-8,-6,-4,4);g.quadraticCurveTo(-18,-4,-18,-34);g.fillStyle='#fff3a0';g.fill();g.restore();
     const n=stars();for(let i=0;i<3;i++){const e=eBack((mt-.5-i*.2)*3);if(e<=0)continue;const x=195+(i-1)*50,y=H*.235;g.save();g.translate(x,y);g.scale(e,e);g.beginPath();for(let k=0;k<10;k++){const a=k*TAU/10-TAU/4,q=k%2?10:21;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.lineWidth=7;g.strokeStyle='#1b3a8a';g.stroke();g.fillStyle=i<n?'#ffd21f':'#8f9bc4';g.fill();g.restore()}},
   hud(g){const sk=(x,y,f)=>{g.save();g.translate(x,y);g.transform(1,0,-.18,1,0,0);f();g.restore()};
    if(mode==='title'){const a=eBack(mt*1.6);sk(195,H*.16,()=>{g.scale(a,a);logo(g,'かっとべ！',-46,-34,42,'#fff','#1b3a8a');logo(g,'ムササビカップ',0,24,45,'#ffd21f','#1b3a8a')});sk(195,H-76,()=>{const p2=1+Math.sin(t*6)*.03;g.scale(p2,p2);rr(g,-120,-26,240,52,10);g.fillStyle='#ff3d3d';g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();text(g,'さわって スタート',0,1,21,F,'#fff')});return}
    if(mode==='ready'){sk(195,H*.115,()=>{logo(g,`コース ${ci+1}`,0,0,20,'#ffd21f','#1b3a8a');logo(g,CO[ci].n,0,32,30,'#fff','#1b3a8a')});sk(195,H*.28,()=>{const s=eBack((mt%.62)*5);g.scale(s,s);logo(g,['3','2','1'][Math.min(2,cnt<0?0:cnt)],0,0,96,'#ffd21f','#1b3a8a')});sk(195,H-120,()=>{logo(g,'ゆびを すべらせて とぶ',0,0,24,'#fff','#1b3a8a');logo(g,ci===2?'1位で ゆうしょう！':'2位までに 入ろう！',0,36,22,'#ffd21f','#1b3a8a')});return}
    if(mode==='race'){if(p.z<LEN-230)sk(116,30,()=>{logo(g,time.toFixed(1)+'秒',0,0,22,'#fff','#1b3a8a');logo(g,'輪 '+rings,-5,30,19,'#ffd21f','#1b3a8a')});sk(334,40,()=>{logo(g,rank+'位',0,0,40,['#ffd21f','#e8f1ff','#ffb27a','#c3cde6'][rank-1],'#1b3a8a')});
     const y=H-26,w=300;rr(g,45,y-4,w,8,4);g.fillStyle='rgba(18,48,110,.4)';g.fill();const X=z=>45+w*clamp(z/LEN);for(const[z,c,r]of[...riv.map(q=>[q.z,q.c,8]),[p.z,'#ff3d3d',11]]){circ(g,X(z),y,r);g.fillStyle=c;g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.stroke()}
     if(mt<1)sk(195,H*.24,()=>{const s=eBack(mt*4);g.scale(s,s);g.globalAlpha=clamp((1-mt)*3);logo(g,'かっとべ！',0,0,60,'#ffd21f','#ff3d3d');g.globalAlpha=1});
     if(msgT<1.3)sk(195,H*.22,()=>{const s=eBack(msgT*5);g.scale(s,s);g.globalAlpha=clamp((1.3-msgT)*3);logo(g,msg,0,0,40,'#fff','#1b3a8a');g.globalAlpha=1})}
    if(mode==='finish'||mode==='end'){const u=mode==='end'?1:clamp(mt-.25);if(u>0)sk(195,H*.13,()=>{const s=mode==='end'?1:eBack(mt*2.4-.6);g.scale(Math.max(.01,s),Math.max(.01,s));logo(g,mode==='end'&&cup()?'ゆうしょう！':rank+'位',0,0,mode==='end'&&cup()?62:88,['#ffd21f','#e8f1ff','#ffb27a','#c3cde6'][rank-1],'#1b3a8a')})
     if(mode==='end'){const a=clamp(mt*2);g.globalAlpha=a;sk(195,H*.60,()=>{logo(g,cup()?'ムササビカップ せいは！':okay()?(rank===1?'ビュンが いちばん！':'つぎの コースへ！'):ci===2&&rank===2?'あと ちょっと！':'金の輪を たくさん くぐろう',0,0,cup()?27:okay()?29:23,'#fff','#1b3a8a');logo(g,`${time.toFixed(1)}秒　輪 ${rings}こ`,0,42,22,'#ffd21f','#1b3a8a')});if(cup())this.cupArt(g);g.globalAlpha=1;endB.draw(g,H-142,a)}}
   }
  }};
return def;
};
