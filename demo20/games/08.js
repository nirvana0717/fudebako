// 8. チクチクの おさいほう：ししゅうの 世界。糸で ぐるっと かこんで 虫を ぬいとめる。
'use strict';
DEFS[8]=()=>{
const F='Kiwi',INK='#5a3b2e',RED='#d8323c';
// 3まいの ししゅう。w=[ガ, はさみ, ハチ(かこまない), すばやい虫] の 波、さいごに 大王
const ST=[{n:'野原',cl:'#f3e6cd',ln:'rgba(96,140,190,.5)',w:[[5,0,0,0],[6,1,0,0]],b:'ボロボロ',S:'boss',hp:2,tip:'かこんで ぬいとめろ！'},
 {n:'海',cl:'#cfe5ea',ln:'rgba(60,110,170,.5)',w:[[5,0,1,0],[6,1,0,0],[6,1,1,0]],b:'チョキガニ',S:'crab',hp:3,tip:'ハチさんは かこまないで！'},
 {n:'星空',cl:'#34437a',ln:'rgba(220,230,255,.5)',w:[[5,0,1,2],[5,1,0,3],[6,1,1,4]],b:'ボロボロ大王',S:'boss',hp:4,tip:'すばやい虫に ちゅうい！'}];
/* ---------- 糸で ぬる ---------- */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const tint=(h,k)=>{const c=hx(h),t=k>0?255:0,a=Math.abs(k);return`rgb(${c.map(v=>v+(t-v)*a|0)})`};
const ep=(x,y,a,b,rot=0,n=30)=>Array.from({length:n},(_,i)=>{const q=i/n*TAU,u=Math.cos(q)*a,v=Math.sin(q)*b;return[x+u*Math.cos(rot)-v*Math.sin(rot),y+u*Math.sin(rot)+v*Math.cos(rot)]});
const th=(g,x1,y1,x2,y2,w,col)=>{g.lineCap='round';g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke()};
// 形を へいこうな 糸で うめる（サテンステッチ）
function satin(g,P,ang,col,o={}){
  const gap=o.gap||2.1,len=o.len||24,R=rng(o.seed||P.length*31+P[0][0]*7+P[0][1]|0),c=Math.cos(-ang),s=Math.sin(-ang),Q=P.map(p=>[p[0]*c-p[1]*s,p[0]*s+p[1]*c]);let y0=1e9,y1=-1e9;for(const q of Q){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1])}
  const back=(x,y)=>[x*c+y*s,-x*s+y*c];
  if(!o.flat){g.save();g.translate(.8,2);poly(g,P);g.fillStyle='rgba(70,40,20,.28)';g.fill();g.restore()}poly(g,P);g.fillStyle=tint(col,-.22);g.fill();
  let row=0;for(let y=y0+gap*.5;y<y1;y+=gap,row++){const X=[];for(let i=0;i<Q.length;i++){const a=Q[i],b=Q[(i+1)%Q.length];if((a[1]<=y)!==(b[1]<=y))X.push(a[0]+(y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}X.sort((a,b)=>a-b);
    for(let i=0;i+1<X.length;i+=2){let x=X[i]-R()*1.2;const e=X[i+1]+R()*1.2,sh=(o.sh||0)*((y-y0)/(y1-y0)-.5);let first=1;while(x<e){const l=first?len*(.35+.65*((row*.37)%1)):len,xe=Math.min(e,x+l);first=0;const a=back(x,y),b=back(Math.max(x+.5,xe-1.3),y),k=(R()-.5)*.24-sh;th(g,a[0],a[1],b[0],b[1],gap*1.12,tint(col,clamp(k,-.6,.6)));if(xe-x>5)th(g,lerp(a[0],b[0],.25),lerp(a[1],b[1],.25)-.4,lerp(a[0],b[0],.7),lerp(a[1],b[1],.7)-.4,gap*.3,'rgba(255,255,255,.34)');x=xe}}}
}
// なみぬい・ふちどり
function runst(g,P,col,w=2.6,dash=8,gap=4.5,close=0){const S=close?[...P,P[0]]:P;let on=1,left=dash;for(let i=0;i<S.length-1;i++){let[x,y]=S[i];const[ex,ey]=S[i+1];let l=hyp(ex-x,ey-y);if(!l)continue;const ux=(ex-x)/l,uy=(ey-y)/l;while(l>0){const s=Math.min(l,left);if(on){th(g,x+.5,y+1.2,x+ux*s+.5,y+uy*s+1.2,w,'rgba(70,40,20,.22)');th(g,x,y,x+ux*s,y+uy*s,w,col)}x+=ux*s;y+=uy*s;l-=s;left-=s;if(left<=.01){on=!on;left=on?dash:gap}}}}
const rope=(g,P,col,w=3)=>{for(let i=0;i<P.length-1;i++){th(g,P[i][0],P[i][1]+1.2,P[i+1][0],P[i+1][1]+1.2,w,'rgba(70,40,20,.25)')}for(let i=0;i<P.length-1;i++){th(g,P[i][0],P[i][1],P[i+1][0],P[i+1][1],w,tint(col,i%2?.12:-.1))}};
const bez=(...p)=>Array.from({length:17},(_,i)=>{const t=i/16,u=1-t;return[u*u*u*p[0]+3*u*u*t*p[2]+3*u*t*t*p[4]+t*t*t*p[6],u*u*u*p[1]+3*u*u*t*p[3]+3*u*t*t*p[5]+t*t*t*p[7]]});
// 字を 糸で ぬう
const tc={};
function stext(s,sz,col,o={}){const k=s+sz+col;if(tc[k])return tc[k];const m=mkCanvas(8,8).getContext('2d');m.font=`${sz}px ${F}`;const w=Math.ceil(m.measureText(s).width)+16,h=Math.ceil(sz*1.4),q=2,c=mkCanvas(w*q,h*q),g=c.getContext('2d');g.scale(q,q);g.lineJoin='round';text(g,s,w/2,h/2,sz,F,'#000');g.lineWidth=sz*.055;g.strokeStyle='#000';g.strokeText(s,w/2,h/2);const D=g.getImageData(0,0,w*q,h*q).data;g.clearRect(0,0,w,h);const R=rng(5),runs=[];for(let x=1;x<w*q;x+=3){let st=-1;for(let y=0;y<h*q;y++){const on=D[(y*w*q+x)*4+3]>120;if(on&&st<0)st=y;if(!on&&st>=0){if(y-st>1)runs.push([x/q,st/q,y/q]);st=-1}}}
  for(const r of runs)th(g,r[0]+.6,r[1]+2.2,r[0]+1.4,r[2]+2.4,3.4,'rgba(70,40,20,.3)');for(const r of runs)th(g,r[0]-.4,r[1]-.4,r[0]+.4,r[2]+.4,3.1,tint(o.edge||'#fffaf0',0));for(const r of runs)th(g,r[0]-.4,r[1]+.6,r[0]+.4,r[2]-.6,1.75,tint(col,(R()-.5)*.3));for(const r of runs)if(r[2]-r[1]>5)th(g,r[0]-.2,lerp(r[1],r[2],.2),r[0],lerp(r[1],r[2],.55),.5,'rgba(255,255,255,.5)');c.lw=w;c.lh=h;return tc[k]=c}
const put=(g,c,x,y,k=1,a=1,rot=0)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.globalAlpha*=a;g.drawImage(c,-c.lw/2,-c.lh/2,c.lw,c.lh);g.restore()};
/* ---------- 主人公と 虫 ---------- */
let SP=null;
const petals=(g,x,y,n,r,a,b,col,cc)=>{for(let i=0;i<n;i++){const q=i/n*TAU-Math.PI/2;satin(g,ep(x+Math.cos(q)*r,y+Math.sin(q)*r,a,b,q,18),q,col,{gap:1.9,len:30})}satin(g,ep(x,y,r*.55,r*.55,0,16),.5,cc,{gap:1.8})};
function build(){if(SP)return SP;const S={};
  const hog=(leg,sl)=>sprite(96,72,g=>{g.translate(44,38);
    for(const[x,s]of[[-14,1],[12,-1]])satin(g,ep(x+leg*4*s,21,7,5,0,14),0,'#c98e62',{gap:1.8});
    const B=[];for(let i=0;i<40;i++){const a=lerp(-3.5,.35,i/39)-.12,r=i%2?31:24;B.push([Math.cos(a)*r-6,Math.sin(a)*r*.86+4])}B.push([6,18],[-22,19]);satin(g,B,-1,'#8a4f35',{gap:2,len:15,sh:.5});
    const R=rng(4);for(let k=0;k<3;k++)for(let i=0;i<13-k*2;i++){const a=lerp(-3.3,.05,(i+.5)/(13-k*2)),r=27-k*8;const x=Math.cos(a)*r-6,y=Math.sin(a)*r*.86+4;th(g,x-Math.cos(a)*7,y-Math.sin(a)*6,x+Math.cos(a+.25)*4,y+Math.sin(a+.25)*4,2.2,tint(['#5d3222','#b26e48','#6f3d29'][k],(R()-.5)*.3))}
    satin(g,[[3,-12],[12,-14],[22,-6],[33,4],[34,9],[26,14],[10,18],[-2,12],[-4,0]],.35,'#f3d2a6',{gap:1.9,len:20});satin(g,ep(2,-14,7,7,0,16),.8,'#e0a273',{gap:1.8});
    circ(g,34,5,4.4);g.fillStyle='#2b1b18';g.fill();circ(g,33,3.6,1.3);g.fillStyle='#fff';g.fill();
    if(sl){g.lineWidth=2.4;g.strokeStyle='#2b1b18';g.lineCap='round';g.beginPath();g.arc(18,-1,4.4,.2,2.9);g.stroke()}else{circ(g,18,-2,4.2);g.fillStyle='#2b1b18';g.fill();circ(g,16.8,-3.6,1.5);g.fillStyle='#fff';g.fill()}
    satin(g,ep(13,7,4.4,3,0,12),0,'#f08a7e',{gap:1.6,flat:1})},3);
  S.hog=[hog(1),hog(-1)];S.hogs=hog(0,1);
  S.needle=sprite(70,16,g=>{const q=g.createLinearGradient(0,4,0,12);q.addColorStop(0,'#fff');q.addColorStop(.5,'#aeb7c4');q.addColorStop(1,'#707a8a');poly(g,[[2,8],[8,5],[50,6],[68,8.3],[50,10.4],[8,11.4]]);g.fillStyle='rgba(70,40,20,.25)';g.save();g.translate(1,2.5);g.fill();g.restore();poly(g,[[2,8],[8,5],[50,6],[68,8.3],[50,10.4],[8,11.4]]);g.fillStyle=q;g.fill();ell(g,11,8.2,4.5,1.2);g.fillStyle='#4a3b34';g.fill()},3);
  const wing=(c1,c2,c3,k)=>sprite(44*k,52*k,g=>{g.scale(k,k);const o={gap:2.1/Math.sqrt(k),len:20};satin(g,[[2,24],[14,6],[34,2],[41,12],[36,25],[18,30]],-.5,c1,o);satin(g,[[2,28],[18,28],[33,34],[30,46],[16,49],[5,40]],.6,c2,o);satin(g,ep(27,14,6.5,6.5,0,16),.4,c3,{gap:1.8,flat:1});satin(g,ep(20,39,4.5,4.5,0,14),.4,c3,{gap:1.8,flat:1});runst(g,[[14,6],[34,2],[41,12],[36,25]],tint(c1,-.45),2,5,2.4)},k>1?2:3);
  const body=(c,c2,k)=>sprite(24*k,48*k,g=>{g.scale(k,k);for(const s of[-1,1]){g.strokeStyle=INK;g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(12+s*2,9);g.quadraticCurveTo(12+s*4,1,12+s*9,2);g.stroke()}satin(g,ep(12,28,6,16,0,20),0,c,{gap:2});for(let i=0;i<3;i++)th(g,7,24+i*6,17,24+i*6,2.4,c2);satin(g,ep(12,12,7,6.5,0,16),0,c,{gap:1.9});for(const s of[-1,1]){circ(g,12+s*3.6,10,3);g.fillStyle='#fff';g.fill();circ(g,12+s*3.2,9.4,1.5);g.fillStyle='#2b1b18';g.fill()}},k>1?2:3);
  S.moth={w:wing('#8f86a8','#6f6788','#e9dfc4',1),b:body('#5b4f6e','#d8cbb0',1)};S.boss={w:wing('#5e4a78','#43345c','#f0b429',2.3),b:body('#3a2c4e','#f0b429',2.1)};
  const FC=[['#f29a2e','#f7c948','#fff3cf'],['#3fa9dc','#7fd0ee','#fff'],['#ee6b8f','#f9a8bd','#fff']];S.fly=FC.map(c=>({w:wing(c[0],c[1],c[2],1),b:body('#5a3b2e','#f7c948',1)}));S.bigfly={w:wing('#f29a2e','#ee5a4f','#fff3cf',2.3),b:body('#5a3b2e','#f7c948',2.1)};
  S.sci=[0,1].map(o=>sprite(64,64,g=>{g.translate(32,34);satin(g,ep(0,12,9,13,0,18),0,'#c0452e',{gap:2});for(let i=0;i<3;i++)th(g,-7,8+i*6,7,8+i*6,2,'#7c2415');satin(g,ep(0,-4,8,6,0,16),0,'#a63a26',{gap:1.9});for(const s of[-1,1]){g.save();g.translate(s*3,-7);g.rotate(s*(o?.62:.12));const q=g.createLinearGradient(-4,0,4,0);q.addColorStop(0,'#f5f8fc');q.addColorStop(1,'#8f9aa8');poly(g,[[-3,2],[-4.5*s*-1,-12],[0,-25],[3,-10],[3,2]]);g.fillStyle='rgba(70,40,20,.25)';g.save();g.translate(1,2);g.fill();g.restore();poly(g,[[-3,2],[4.5*s,-12],[0,-25],[-3*s,-10],[3,2]]);g.fillStyle=q;g.fill();g.restore();circ(g,s*4,-5,2.8);g.fillStyle='#fff';g.fill();circ(g,s*3.6,-5.8,1.4);g.fillStyle='#2b1b18';g.fill();for(let i=0;i<3;i++)th(g,s*8,5+i*6,s*15,3+i*7,2,'#7c2415')}},3));
  S.fast={w:wing('#e0563f','#b83a3a','#ffd9a0',1),b:body('#5b2430','#ffd9a0',1)};
  // ハチさん（なかま）と、はさみの カニ
  S.bee={w:sprite(44,52,g=>{satin(g,ep(20,18,17,9,-.45,20),-.4,'#e6f4fb',{gap:1.9});satin(g,ep(15,34,11,6,.4,16),.4,'#cfe7f3',{gap:1.9})},3),b:sprite(24,48,g=>{for(const s of[-1,1]){g.strokeStyle=INK;g.lineWidth=2;g.lineCap='round';g.beginPath();g.moveTo(12+s*2,9);g.quadraticCurveTo(12+s*4,2,12+s*8,3);g.stroke()}satin(g,ep(12,29,9,14,0,22),0,'#f7c531',{gap:2});for(let i=0;i<3;i++)th(g,5,23+i*7,19,23+i*7,3.6,'#4a3324');satin(g,ep(12,13,8,7,0,16),0,'#f7c531',{gap:1.9});for(const s of[-1,1]){circ(g,12+s*3.8,11,2.4);g.fillStyle='#2b1b18';g.fill();circ(g,12+s*3.3,10.3,.8);g.fillStyle='#fff';g.fill();satin(g,ep(12+s*6,15,2,1.4,0,8),0,'#f08a7e',{gap:1.4,flat:1})}},3)};
  S.crab={w:sprite(112,120,g=>{const o={gap:3,len:20};rope(g,bez(6,70,26,78,44,66,50,50),'#c0452e',9);for(let i=0;i<3;i++)rope(g,bez(4,80+i*9,24,84+i*10,36,92+i*8,44,104+i*4),'#a63a26',5);satin(g,[[42,56],[34,30],[44,8],[60,2],[56,18],[60,30],[72,16],[88,8],[96,22],[88,44],[70,58],[54,62]],.5,'#e2553a',o);satin(g,ep(62,46,9,7,.3,14),.2,'#ffd9a0',{gap:2.6,flat:1})},2),b:sprite(110,96,g=>{for(const s of[-1,1]){rope(g,[[55+s*16,30],[55+s*19,14]],'#c0452e',6)}satin(g,ep(55,56,46,32,0,34),0,'#e2553a',{gap:3,len:22,sh:.4});for(const[x,y]of[[34,68],[55,76],[76,68]])satin(g,ep(x,y,6,5,0,12),.4,'#ffd9a0',{gap:2.2,flat:1});for(const s of[-1,1]){circ(g,55+s*19,13,9);g.fillStyle='#fff';g.fill();circ(g,55+s*17,14,4.6);g.fillStyle='#2b1b18';g.fill();rope(g,[[55+s*26,2],[55+s*12,6]],'#5b2430',4)}g.lineWidth=4;g.strokeStyle='#5b2430';g.lineCap='round';g.beginPath();g.arc(55,60,11,Math.PI*1.15,Math.PI*1.85);g.stroke()},2)};
  return SP=S}
const insect=(g,S,x,y,rot,k,fl,a=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);g.globalAlpha*=a;for(const s of[-1,1]){g.save();g.scale(s*(.35+.65*fl),1);g.drawImage(S.w,1,-S.w.lh*.52,S.w.lw,S.w.lh);g.restore()}g.drawImage(S.b,-S.b.lw/2,-S.b.lh*.48,S.b.lw,S.b.lh);g.restore()};
/* ---------- 絵の 下書き：[名前, 色ぬり, 輪かく] 中心(0,0)、よこ±165 たて±1（ryで のびる） ---------- */
const MOT=ry=>{const L=[],hill=(x0,x1,y,h)=>{const P=[];for(let i=0;i<=20;i++){const x=lerp(x0,x1,i/20);P.push([x,y-Math.sin(i/20*Math.PI)*h])}return P};
  const lim=P=>P.map(([x,y])=>{const l=hyp(x/163,y/(ry-20));return l>1?[x/l,y/l]:[x,y]});
  const add=(out,f)=>L.push({out:out.map(lim),f});const b=ry*.36;
  const bt=(a,z)=>Array.from({length:30},(_,i)=>[lerp(a,z,i/29),ry*1.6]);const h1=lim([...hill(-170,60,b,46),...bt(110,-300)]),h2=lim([...hill(-40,175,b+14,58),...bt(300,-60)]);const arcP=(r)=>Array.from({length:21},(_,i)=>{const a=Math.PI+i/20*Math.PI;return[-28+Math.cos(a)*r,b-34+Math.sin(a)*r*1.02]});
  add([ep(98,-ry*.62,28,28)],g=>{for(let i=0;i<12;i++){const a=i/12*TAU;rope(g,[[98+Math.cos(a)*35,-ry*.62+Math.sin(a)*35],[98+Math.cos(a)*(i%2?44:50),-ry*.62+Math.sin(a)*(i%2?44:50)]],'#f2a324',4)}satin(g,ep(98,-ry*.62,28,28),.7,'#f7c33a',{len:16,sh:.3})});
  add([h1],g=>satin(g,h1,-.35,'#8fbf5a',{len:17,gap:2.4,sh:.4}));
  add([arcP(118),arcP(80)],g=>{['#e2504a','#f29a3a','#f7cf4a','#6cba6a','#4fa3d8'].forEach((c,i)=>{const o=arcP(118-i*8),q=arcP(111-i*8).reverse();for(let k=0;k<20;k++)satin(g,[o[k],o[k+1],q[19-k],q[20-k]],Math.PI*(k+.5)/20+Math.PI/2,c,{gap:2.2,flat:1,len:40})})});
  add([h2],g=>satin(g,h2,.4,'#5fa552',{len:17,gap:2.4,sh:.4}));
  const cl=(x,y,s)=>[[x-26*s,y],[x-14*s,y-11*s],[x,y-17*s],[x+15*s,y-11*s],[x+30*s,y],[x+22*s,y+8*s],[x-20*s,y+8*s]];
  add([ep(-86,-ry*.6,38,15),ep(-76,-ry*.6-12,20,14)],g=>{satin(g,ep(-76,-ry*.6-12,20,14),0,'#ffffff',{len:15});satin(g,ep(-86,-ry*.6,38,15),0,'#eef4fb',{len:17})});
  const hs=[[52,b-24],[118,b-24],[118,b+26],[52,b+26]],rf=[[42,b-22],[85,b-62],[128,b-22]];
  add([hs,rf],g=>{satin(g,hs,0,'#fbf0d8',{len:19});satin(g,rf,Math.PI/2,'#d8564a',{len:14,sh:.3});satin(g,[[78,b],[94,b],[94,b+26],[78,b+26]],Math.PI/2,'#8a5a3a',{flat:1});for(const x of[60,102])satin(g,[[x,b-10],[x+10,b-10],[x+10,b+2],[x,b+2]],0,'#6db7dd',{flat:1});rope(g,[[108,b-46],[108,b-64]],'#8a5a3a',7)});
  add([ep(-108,b-38,32,36),[[-113,b-4],[-103,b-4],[-101,b+22],[-115,b+22]]],g=>{satin(g,[[-113,b-10],[-103,b-10],[-101,b+24],[-115,b+24]],Math.PI/2,'#9a6a42',{len:12});satin(g,ep(-108,b-38,32,36),.9,'#3f8f52',{len:13,sh:.4});for(const[x,y]of[[-120,-52],[-98,-46],[-106,-26],[-126,-30],[-90,-22]])satin(g,ep(x,b+y,5,5,0,12),.4,'#e2504a',{gap:1.7,flat:1})});
  const fl=(x,y,n,c,cc,s)=>add([ep(x,y,16*s,16*s,0,16)],g=>{rope(g,bez(x,y+10,x+3,y+20,x-3,y+30,x,y+42),'#3f7f42',3.4);satin(g,ep(x+9,y+30,9,4,-.5,14),-.5,'#5fa552',{gap:1.8,flat:1});petals(g,x,y,n,10*s,8*s,5.4*s,c,cc)});
  fl(-66,ry*.56,6,'#ee6b8f','#f7cf4a',1.15);fl(-22,ry*.66,8,'#ffffff','#f2a324',1.05);fl(28,ry*.6,5,'#4fa3d8','#fff3cf',1.15);fl(72,ry*.55,6,'#a06bc4','#f7cf4a',1.1);
  add([[[-4,-ry*.28],[14,-ry*.34],[34,-ry*.3],[22,-ry*.24],[4,-ry*.23]]],g=>{const y=-ry*.28;satin(g,[[-6,y],[12,y-9],[30,y-6],[46,y-14],[42,y+2],[20,y+11],[4,y+8]],.1,'#4fa3d8',{len:13});satin(g,[[14,y-4],[24,y-26],[33,y-4]],1.1,'#2f7fb8',{len:12,flat:1});circ(g,2,y-1,1.8);g.fillStyle='#2b1b18';g.fill();poly(g,[[-6,y-2],[-14,y+2],[-5,y+4]]);g.fillStyle='#f2a324';g.fill()});
  return L};
// 2まい目 海、3まい目 星空
const MOT2=ry=>{const L=[],lim=P=>P.map(([x,y])=>{const l=hyp(x/163,y/(ry-20));return l>1?[x/l,y/l]:[x,y]}),add=(out,f)=>L.push({out:out.map(lim),f}),bt=(a,z)=>Array.from({length:30},(_,i)=>[lerp(a,z,i/29),ry*1.6]);
  const bot=[[172,ry+12],[-172,ry+12]],wav=(y,h,k)=>[...Array.from({length:41},(_,i)=>[-172+i*8.6,y-Math.abs(Math.sin(i*.31+k))*h]),...bot],w1=wav(-ry*.2,13,0),w2=wav(ry*.02,13,1),sd=[...Array.from({length:21},(_,i)=>[-172+i*17.2,ry*.66-Math.sin(i/20*Math.PI)*16]),...bot];
  add([ep(-92,-ry*.62,24,24)],g=>{satin(g,ep(-92,-ry*.62,26,26),.7,'#f2734a',{len:16,sh:.3});for(let i=0;i<10;i++){const a=i/10*TAU;rope(g,[[-92+Math.cos(a)*33,-ry*.62+Math.sin(a)*33],[-92+Math.cos(a)*42,-ry*.62+Math.sin(a)*42]],'#f2a324',4)}});
  add([w1.slice(0,41)],g=>satin(g,w1,.06,'#5bb4dc',{len:19,gap:2.4,sh:.4}));
  const bx=62,by=-ry*.27,hu=[[bx-46,by],[bx+48,by],[bx+30,by+26],[bx-32,by+26]],s1=[[bx+2,by-8],[bx+2,by-88],[bx+48,by-14]],s2=[[bx-6,by-8],[bx-6,by-70],[bx-38,by-12]];
  add([hu,s1,s2],g=>{rope(g,[[bx-2,by],[bx-2,by-96]],'#8a5a34',5);satin(g,s1,.9,'#ffffff',{len:16});satin(g,s2,-.9,'#ee6b8f',{len:14});satin(g,hu,0,'#d8564a',{len:19});satin(g,[[bx-2,by-96],[bx+18,by-90],[bx-2,by-84]],0,'#f7cf4a',{flat:1})});
  add([w2.slice(0,41)],g=>satin(g,w2,-.05,'#3a8fc4',{len:19,gap:2.4,sh:.4}));
  const wy=ry*.16,wh=[...ep(-62,wy,62,33,0,26)];
  add([wh],g=>{satin(g,[[-8,wy-6],[22,wy-34],[38,wy-26],[30,wy-12],[42,wy-2],[24,wy+6]],.4,'#2f5f9c',{len:14});satin(g,wh,.05,'#3d73b4',{len:20,sh:.4});satin(g,[...ep(-70,wy+18,46,13,.05,20)],0,'#e8f2fa',{len:14,flat:1});circ(g,-96,wy-2,4.5);g.fillStyle='#17233f';g.fill();circ(g,-97.5,wy-3.6,1.5);g.fillStyle='#fff';g.fill();for(const s of[-1,1])rope(g,bez(-74,wy-34,-74,wy-54,-74+s*14,wy-64,-74+s*24,wy-50),'#eaf7ff',4.5)});
  add([sd.slice(0,21)],g=>satin(g,sd,.05,'#ecd092',{len:17,gap:2.4,sh:.3}));
  const fi=(x,y,s,c,c2,f)=>add([ep(x,y,20*s,12*s,0,16)],g=>{satin(g,[[x-f*14*s,y],[x-f*30*s,y-12*s],[x-f*27*s,y],[x-f*30*s,y+12*s]],.4,c2,{gap:1.9});satin(g,ep(x,y,20*s,12*s,0,20),Math.PI/2,c,{gap:2});for(const q of[-3,5])th(g,x-f*q*s,y-9*s,x-f*q*s,y+9*s,3.4,c2);circ(g,x+f*12*s,y-2*s,2.4);g.fillStyle='#2b1b18';g.fill()});
  fi(76,ry*.13,1.15,'#f7a33a','#fff3cf',-1);fi(112,ry*.32,.9,'#ee6b8f','#ffd6e2',-1);fi(8,ry*.4,.95,'#f7cf4a','#d9731c',1);
  const oy=ry*.47;add([ep(-92,oy-8,24,22)],g=>{for(let i=0;i<5;i++){const x=-110+i*9;rope(g,bez(x,oy+4,x-5,oy+18,x+7,oy+24,x-2+(i-2)*4,oy+38),'#c9483a',6.5)}satin(g,ep(-92,oy-10,25,22,0,24),.3,'#e2604a',{len:15,sh:.3});for(const s of[-1,1]){circ(g,-92+s*8,oy-9,3);g.fillStyle='#2b1b18';g.fill()}rope(g,ep(-92,oy-1,5,4,0,12),'#8a2a20',2.4)});
  const se=(x,h,c)=>add([[[x-6,ry*.72],[x-9,ry*.72-h*.5],[x,ry*.72-h],[x+9,ry*.72-h*.5],[x+6,ry*.72]]],g=>{for(const q of[-9,0,9])rope(g,bez(x+q,ry*.74,x+q-10,ry*.74-h*.35,x+q+12,ry*.74-h*.65,x+q*1.4,ry*.74-h*(1-Math.abs(q)*.03)),c,5.5)});
  se(100,74,'#3f8f62');se(-30,52,'#5fa552');
  const sr=Array.from({length:10},(_,i)=>{const a=i*TAU/10-TAU/4,q=i%2?8:18;return[36+Math.cos(a)*q,ry*.74+Math.sin(a)*q]});add([sr],g=>{satin(g,sr,.5,'#f2734a',{gap:1.9});satin(g,ep(36,ry*.74,4,4,0,10),0,'#ffd9a0',{gap:1.8,flat:1})});
  return L};
const MOT3=ry=>{const L=[],lim=P=>P.map(([x,y])=>{const l=hyp(x/163,y/(ry-20));return l>1?[x/l,y/l]:[x,y]}),add=(out,f)=>L.push({out:out.map(lim),f}),bt=(a,z)=>Array.from({length:30},(_,i)=>[lerp(a,z,i/29),ry*1.6]);
  const hill=(x0,x1,y,h)=>Array.from({length:21},(_,i)=>[lerp(x0,x1,i/20),y-Math.sin(i/20*Math.PI)*h]),h1=[...hill(-172,74,ry*.3,50),[74,ry+12],[-172,ry+12]],h2=[...hill(-150,172,ry*.44,58),[172,ry+12],[-150,ry+12]];
  const mo=[...Array.from({length:18},(_,i)=>{const a=-1.2+i/17*(TAU-1.9)+.95;return[-86+Math.cos(a)*36,-ry*.58+Math.sin(a)*36]}),...Array.from({length:14},(_,i)=>{const a=-1.2+(1-i/13)*(TAU-2.3)+1.15;return[-72+Math.cos(a)*27,-ry*.58-2+Math.sin(a)*27]})];
  add([mo],g=>satin(g,mo,.7,'#ffe08a',{len:14,sh:.2}));
  const st=(x,y,s,c)=>{const P=Array.from({length:10},(_,i)=>{const a=i*TAU/10-TAU/4,q=(i%2?.45:1)*s;return[x+Math.cos(a)*q,y+Math.sin(a)*q]});add([P],g=>satin(g,P,.6,c,{gap:1.9}))};
  st(28,-ry*.72,17,'#fff3b0');st(104,-ry*.5,21,'#ffd34a');st(-10,-ry*.42,12,'#bfe3ff');
  const sh=[[20,-ry*.22],[96,-ry*.36],[92,-ry*.3],[24,-ry*.17]];add([sh],g=>{['#8fd3ff','#ffb3c9','#fff3b0'].forEach((c,i)=>rope(g,bez(8+i*3,-ry*.14+i*6,30,-ry*.2+i*5,60,-ry*.27+i*4,86,-ry*.31+i*3),c,4.4));const P=Array.from({length:10},(_,i)=>{const a=i*TAU/10-1,q=i%2?7:15;return[98+Math.cos(a)*q,-ry*.33+Math.sin(a)*q]});satin(g,P,.3,'#ffffff',{gap:1.9})});
  add([h1],g=>satin(g,h1,-.3,'#dfe9ff',{len:17,gap:2.4,sh:.4}));add([h2],g=>satin(g,h2,.35,'#f6f9ff',{len:17,gap:2.4,sh:.3}));
  const ho=(x,y,s,c,rf)=>add([[[x-26*s,y-30*s],[x+26*s,y-30*s],[x+26*s,y],[x-26*s,y]],[[x-34*s,y-28*s],[x,y-62*s],[x+34*s,y-28*s]]],g=>{satin(g,[[x-26*s,y-32*s],[x+26*s,y-32*s],[x+26*s,y+4],[x-26*s,y+4]],0,c,{len:17});satin(g,[[x-34*s,y-28*s],[x,y-62*s],[x+34*s,y-28*s]],Math.PI/2,rf,{len:13});rope(g,[[x-30*s,y-33*s],[x,y-62*s],[x+30*s,y-33*s]],'#ffffff',5);for(const q of[-1,1])satin(g,[[x+q*13*s-6*s,y-22*s],[x+q*13*s+6*s,y-22*s],[x+q*13*s+6*s,y-9*s],[x+q*13*s-6*s,y-9*s]],0,'#ffd34a',{flat:1})});
  ho(-104,ry*.3,.95,'#c96b5a','#7a3d5a');ho(72,ry*.38,1.15,'#d99a5b','#3f6fa8');
  const tr=(x,y,s)=>add([[[x-24*s,y],[x,y-62*s],[x+24*s,y]]],g=>{satin(g,[[x-4,y-2],[x+4,y-2],[x+4,y+12*s],[x-4,y+12*s]],0,'#8a5a34',{flat:1});for(let i=0;i<3;i++)satin(g,[[x-(24-i*6)*s,y-i*18*s],[x,y-(32+i*17)*s],[x+(24-i*6)*s,y-i*18*s]],.9-i*.2,['#2f7a5a','#37906a','#45a87a'][i],{gap:2.1});for(const[a,b]of[[-10,-8],[8,-14],[-4,-30],[6,-42]])satin(g,ep(x+a*s,y+b*s,3.2,3.2,0,10),0,'#f7cf4a',{gap:1.6,flat:1})});
  tr(-40,ry*.42,1.05);tr(128,ry*.42,.7);
  const sy=ry*.66;add([ep(8,sy,24,22),ep(8,sy-32,17,16)],g=>{satin(g,ep(8,sy,25,23,0,24),0,'#eef3ff',{sh:.3});satin(g,ep(8,sy-32,17,16,0,20),0,'#ffffff',{sh:.2});satin(g,[[-9,sy-22],[25,sy-22],[27,sy-14],[-8,sy-13]],0,'#e2504a',{flat:1});satin(g,[[-2,sy-46],[18,sy-46],[16,sy-62],[0,sy-62]],0,'#4a5a9a');rope(g,[[-9,sy-46],[25,sy-46]],'#4a5a9a',5);for(const s of[-1,1]){circ(g,8+s*6,sy-35,2.2);g.fillStyle='#2b1b18';g.fill();rope(g,[[8+s*24,sy-6],[8+s*42,sy-18]],'#8a5a34',4)}satin(g,[[7,sy-32],[24,sy-28],[8,sy-27]],0,'#f29a3a',{gap:1.7,flat:1})});
  st(-70,ry*.68,13,'#ffb3c9');
  return L};
const inside=(P,x,y)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
const cross=(a,b,c,d)=>{const r=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(!r)return null;const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/r,u=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/r;return t>0&&t<1&&u>0&&u<1?[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]:null};

const def={id:'chiku',bg:'#7a4a3a',quit:{bg:'rgba(90,40,30,.6)',fg:'#fff3df'},
 thumb(g,w,h,t){const S=build();if(!def.th||def.thw!==w||def.thh!==h){def.thw=w;def.thh=h;def.th=sprite(w,h,g=>{cloth(g,w,h,'#f3e6cd');satin(g,[[-5,h*.74],[w*.3,h*.68],[w*.7,h*.75],[w+5,h*.7],[w+5,h+5],[-5,h+5]],-.2,'#8fbf5a',{len:18,gap:2.6,sh:.3});petals(g,w*.16,h*.62,6,10,8,5.4,'#ee6b8f','#f7cf4a');petals(g,w*.88,h*.56,8,9,7.5,4.6,'#ffffff','#f2a324');const c=stext('チクチクの',Math.min(25,w*.13),'#3f7f8f'),e=stext('おさいほう',Math.min(33,w*.178),RED);g.drawImage(c,w/2-c.lw/2,h*.03,c.lw,c.lh);g.drawImage(e,w/2-e.lw/2,h*.03+c.lh*.74,e.lw,e.lh)})}
  g.drawImage(def.th,0,0,w,h);const a=t*1.6,cx=w*.5,cy=h*.69,R1=w*.27,R2=h*.13,P=[];for(let i=0;i<30;i++)P.push([cx+Math.cos(a-i*.17)*R1,cy+Math.sin(a-i*.17)*R2]);thread(g,P);const x=cx+Math.cos(a)*R1,y=cy+Math.sin(a)*R2,vx=-Math.sin(a);hogAt(g,S,x,y,vx>0?0:Math.PI,t,.95);insect(g,S.moth,cx,cy-4+Math.sin(t*3)*3,.2,.8,Math.abs(Math.sin(t*12)))},
 create(H){
  const S=build();let cx=195,cy,rx=180,ry,bgS,mot,motS;
  const d={mode:'title',t:0,mt:0,wave:0,caught:0,time:0,best:0,rev:0};
  const s0=shell.load();let st=s0?clamp(s0.st|0,0,2):0,life=5,lost=s0?s0.c|0:0,ez=0,nx=0;let join=1,hero,trail=[],bugs=[],loops=[],pops=[],bits=[],down=null,fade=0,music=null,cut=0,wt=0,shake=0,tut=1,cutN=0;
  const layout=()=>{ry=Math.min((H-150)/2,340);cy=66+ry+6;if(H>760)cy=Math.max(cy,(H-20)/2+20);
   for(const c of[...(motS||[]),bgS])if(c)c.width=c.height=1;mot=[MOT,MOT2,MOT3][st](ry-16);motS=mot.map(m=>sprite(360,ry*2+40,g=>{g.translate(180,ry+20);m.f(g)},2));
   bgS=sprite(390,H,g=>{g.fillStyle='#8a5442';g.fillRect(0,0,390,H);const R=rng(3);for(let i=0;i<60;i++){g.strokeStyle=`rgba(50,20,10,${.05+R()*.1})`;g.lineWidth=1+R()*3;const y=R()*H;g.beginPath();g.moveTo(0,y);g.bezierCurveTo(130,y+R()*16-8,260,y+R()*16-8,390,y);g.stroke()}
    for(const[x,y,c]of[[30,H-34,'#3fa9dc'],[360,H-40,'#f2a324'],[352,86,'#5fa552']]){g.save();g.translate(x,y);g.fillStyle='rgba(30,10,5,.35)';ell(g,3,5,24,24);g.fill();circ(g,0,0,23);g.fillStyle='#d9a66b';g.fill();for(let r=20;r>7;r-=1.9){circ(g,0,0,r);g.lineWidth=2;g.strokeStyle=tint(c,(R()-.5)*.3);g.stroke()}circ(g,0,0,6.5);g.fillStyle='#8a5a34';g.fill();g.restore()}
    g.save();g.fillStyle='rgba(30,10,5,.4)';ell(g,cx+3,cy+9,rx+8,ry+8);g.fill();ell(g,cx,cy,rx,ry);g.clip();cloth(g,390,H,ST[st].cl);g.save();g.translate(cx,cy);for(const m of mot)for(const o of m.out)runst(g,o,ST[st].ln,1.6,5,5,1);g.restore();const q=g.createRadialGradient(cx,cy,ry*.5,cx,cy,ry*1.02);q.addColorStop(0,'rgba(120,70,30,0)');q.addColorStop(1,'rgba(120,70,30,.28)');g.fillStyle=q;g.fillRect(0,0,390,H);g.restore();
    for(const[r,w,c]of[[0,17,'#a9713c'],[0,14,'#d9a05f'],[-2.5,4,'#efc48a'],[5,2,'#b67a42']]){ell(g,cx,cy,rx+1+r*.6,ry+1+r*.6);g.lineWidth=w;g.strokeStyle=c;g.stroke()}rr(g,cx-17,cy-ry-17,34,19,4);g.fillStyle='#c99a4a';g.fill();g.lineWidth=2;g.strokeStyle='#7a5520';g.stroke();rr(g,cx-26,cy-ry-12,52,7,3);g.fillStyle='#f0d08a';g.fill();g.stroke()},2)};
  layout();hero={x:cx,y:cy+ry*.45,a:0,v:0,w:0};
  let reveal=mot.map(()=>0),revN=0;
  const BS={font:F,fg:INK,bg:'#fff8ea',ac:RED,acfg:'#fff',shape(g,x,y,w,h,m){rr(g,x,y+3,w,h,12);g.fillStyle='rgba(40,15,5,.35)';g.fill();rr(g,x,y,w,h,12);g.fillStyle=m?RED:'#f6e8cf';g.fill();g.setLineDash([7,5]);rr(g,x+5,y+5,w-10,h-10,8);g.lineWidth=2;g.strokeStyle=m?'#ffd9cf':'#c98e62';g.stroke();g.setLineDash([])}},eb=endButtons(BS),nb=buttons(BS,[{s:'つぎの ししゅう',f:()=>begin(st+1)},{s:'えらぶ',f:shell.menu}]),rb=retryButtons(BS,()=>{ez++;begin(st)});
  const stars=()=>lost<=4?3:lost<=10?2:1;
  const begin=n=>{if(n!==st){st=n;ez=0;layout()}reveal=mot.map(()=>0);revN=0;bugs=[];loops=[];trail=[];pops=[];down=null;hero.x=cx;hero.y=cy+ry*.45;d.best=0;d.caught=0;start()};
  // 糸が へる
  const hurt=()=>{life--;lost++;d.life=life;if(life<=0){d.mode='lose';d.mt=0;down=null;music&&music.stop();[67,63,60,55].forEach((m,i)=>box(m,au.now+.2+i*.22,.16))}};
  /* --- 音：手回しオルゴールと アコーディオンの ワルツ --- */
  const box=(m,t,v=.13)=>{au.tone({f:mtof(m),t,d:.02,r:.9,pl:1,v,rev:.35});au.tone({f:mtof(m)*3.01,t,d:.01,r:.25,pl:1,v:v*.25})};
  const CH=[[43,59,62],[43,59,62],[48,60,64],[43,59,62],[45,60,64],[50,60,66],[43,59,62],[50,57,66]],ML=[79,0,78,79,83,0, 81,0,79,74,0,0, 76,0,79,84,0,83, 81,79,0,74,0,0, 76,0,81,79,78,76, 78,0,81,84,0,81, 83,0,79,81,78,0, 79,0,0,0,74,0];
  const song=(n,t)=>{const b=(n/6|0)%8,s=n%6,c=CH[b],f=d.mode==='play'&&d.boss;if(s===0){au.tone({type:'triangle',f:mtof(c[0]-(f?0:0)),t,d:.1,v:.24,r:.25});}if(s===2||s===4)for(const m of c.slice(1))au.tone({type:'sawtooth',f:mtof(m),t,d:.09,v:.035,lp:1500,a:.015,r:.08,det:6});const m=ML[n%48];if(m)box(m,t);if(n>=48&&m&&s%2===0)for(const q of[-9,9])au.tone({type:'sawtooth',f:mtof(m-12),t,d:.24,v:.028,lp:1900,a:.04,r:.1,det:q,vib:3});if(f&&s%2===0)au.noise({ft:'highpass',f:6000,t,d:.04,v:.05})};
  const zip=(k=1)=>{au.noise({f:900*k,to:5200*k,d:.2,v:.2,q:3,a:.03});au.tone({type:'triangle',f:320*k,to:1300*k,d:.17,v:.1})};
  const ping=n=>{for(let i=0;i<Math.min(8,n+2);i++)box([79,83,86,88,91,95,98,103][i],au.now+.02+i*.065,.15)};
  const bug=(k,o={})=>{const a=rnd(TAU);bugs.push(Object.assign({k,x:cx+Math.cos(a)*(rx+40),y:cy+Math.sin(a)*(ry+40),a:a+Math.PI,s:0,t:rnd(9),max:ST[st].hp,tx:cx+rnd(-100,100),ty:cy+rnd(-ry*.6,ry*.6),hp:k==='boss'?ST[st].hp:1,in:1},o))};
  const wave=n=>{const Z=ST[st],W=Z.w;d.wave=n;wt=0;d.boss=n>=W.length;if(!d.boss){['moth','sci','bee','fast'].forEach((k,j)=>{for(let i=0;i<W[n][j]-(j===2&&ez>1||j===1&&ez>2&&n<W.length-1?1:0);i++)bug(k)})}else{if(st>1&&ez<2)bug('bee');bug('boss',{x:cx,y:cy-ry-120,ty:cy-ry*.3,tx:cx});au.tone({type:'sawtooth',f:90,to:55,d:1.2,v:.25,lp:500,vib:6})}pops.push({s:d.boss?Z.b+'！':n?(st===0?'はさみに ちゅうい！':'まだまだ 来た！'):Z.tip,x:cx,y:cy-ry*.35,t:0,sz:d.boss?33:n?27:Math.min(27,300/Z.tip.length),c:d.boss?RED:'#3f7f8f',d:1.9})};
  const start=()=>{d.mode='play';d.mt=0;life=5+Math.min(3,ez);d.life=life;d.st=st;d.time=0;music&&music.stop();music=au.loop(.178,song);wave(0);ping(3)};
  const revealN=n=>{for(let i=0;i<n&&revN<mot.length;i++){reveal[revN]=.001+(-i*.18);revN++}};
  function capture(P){let x=0,y=0,A=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],c=a[0]*b[1]-b[0]*a[1];A+=c;x+=(a[0]+b[0])*c;y+=(a[1]+b[1])*c}if(Math.abs(A)<700)return false;x/=3*A;y/=3*A;const got=bugs.filter(b=>!b.dead&&!b.hurt&&inside(P,x+(b.x-x)*.86,y+(b.y-y)*.86));if(!got.length)return false;
   const L={P:P.map(p=>[...p]),x,y,t:0,got,boss:null};let oops=0;for(const b of got){if(b.k==='bee'){oops=1;b.hurt=1.2;b.hp=1;b.a+=Math.PI}else if(b.k==='boss'){b.hp--;b.hurt=1.1;L.boss=b;L.x=b.x;L.y=b.y}else{b.dead=1;b.t0=0;b.ox=b.x;b.oy=b.y}}loops.push(L);zip(1);shake=.25;tut=0;if(oops){pops.push({s:'ハチさん ごめん！',x:clamp(x,120,270),y:clamp(y-40,cy-ry+60,H-90),t:0,sz:24,c:'#c98a10',d:1.3});au.tone({type:'sawtooth',f:300,to:180,d:.35,v:.12,vib:30,vr:24,lp:1600});hurt()}return true}
  const api={dbg:d,get bugs(){return bugs},hero,get geo(){return[cx,cy,rx,ry]},
   resize(h){H=h;layout();reveal=mot.map((_,i)=>reveal[i]||0)},
   update(dt){d.t+=dt;d.mt+=dt;music&&music.update();shake*=Math.exp(-8*dt);for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<p.d);for(const b of bits){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=120*dt}bits=bits.filter(b=>b.t<b.d);
    for(let i=0;i<reveal.length;i++)if(reveal[i]!==0&&reveal[i]<1)reveal[i]=Math.min(1,reveal[i]+dt*1.1)||.001;
    if(d.mode!=='play'&&d.mode!=='fin'&&d.mode!=='lose')return;
    if(d.mode==='play')d.time+=dt;
    // チクチクは 指の 少し上へ とんでいく
    const ox=hero.x,oy=hero.y;if(down&&d.mode==='play'){let gx=down.x,gy=down.y-44;const l=hyp((gx-cx)/(rx-2),(gy-cy)/(ry-2));if(l>1){gx=cx+(gx-cx)/l;gy=cy+(gy-cy)/l}const k=1-Math.exp(-(join?38:20)*dt);hero.x=lerp(hero.x,gx,k);hero.y=lerp(hero.y,gy,k);if(join&&hyp(hero.x-gx,hero.y-gy)<12)join=0}
    const mv=hyp(hero.x-ox,hero.y-oy);hero.v=lerp(hero.v,mv/dt,.3);if(mv>.6)hero.a+=angd(hero.a,Math.atan2(hero.y-oy,hero.x-ox))*(1-Math.exp(-16*dt));hero.w+=mv;
    if(down&&!join){const q=trail[trail.length-1];if(!q||hyp(hero.x-q[0],hero.y-q[1])>5){const p=[hero.x,hero.y];
      if(q)for(let i=trail.length-8;i>=0;i--){const c=cross(q,p,trail[i],trail[i+1]);if(c){const P=[c,...trail.slice(i+1)];if(capture(P))trail=trail.slice(0,i+1).concat([c]);break}}
      trail.push(p);let L=0;for(let i=trail.length-1;i>0;i--){L+=hyp(trail[i][0]-trail[i-1][0],trail[i][1]-trail[i-1][1]);if(L>1150){trail=trail.slice(i);break}}}
      fade=0}
    else if(trail.length){fade+=dt;if(fade>.25)trail.splice(0,Math.ceil(trail.length*dt*7)+1)}
    if(cut>0)cut-=dt;
    // 虫
    for(const b of bugs){b.t+=dt;if(b.dead)continue;b.s=Math.min(1,b.s+dt*1.6);if(b.hurt){b.hurt-=dt;if(b.hurt<=0)b.hurt=0;if(b.hp>0)continue}
     const boss=b.k==='boss',sp=b.out?150:boss?(st===1?32:44)+(b.max-b.hp)*(st===1?12:20):b.k==='sci'?52:b.k==='fast'?92:b.k==='bee'?40:37+d.wave*7,dx=b.tx-b.x,dy=b.ty-b.y,l=hyp(dx,dy);if(!b.out&&(l<14||b.t>(b.nt||0))){b.nt=b.t+rnd(1.2,2.8);const a=rnd(TAU),r=Math.sqrt(Math.random())*.74;b.tx=cx+Math.cos(a)*rx*r;b.ty=cy+Math.sin(a)*ry*r}
     b.a+=angd(b.a,Math.atan2(dy,dx))*(1-Math.exp(-(boss?2.2:3.4)*dt));b.x+=(Math.cos(b.a)*sp+(b.k==='sci'?0:Math.sin(b.t*5)*14))*dt;b.y+=(Math.sin(b.a)*sp+(b.k==='sci'?0:Math.cos(b.t*4.3)*14))*dt;const q=hyp((b.x-cx)/(rx-22),(b.y-cy)/(ry-22));if(q<1)b.in=0;if(b.out){if(q>1.35)b.done=1}else if(q>1&&!b.in){b.x=cx+(b.x-cx)/q;b.y=cy+(b.y-cy)/q}
     b.near=0;if((b.k==='sci'||boss)&&trail.length>8&&cut<=0)for(let i=0;i<trail.length-6;i++)if(hyp(trail[i][0]-b.x,trail[i][1]-b.y)<(boss?(st===1&&b.t>2?28:0):17)){b.near=1;b.cg=(b.cg||0)+dt;if(b.cg<(boss?.28:.2)+ez*.08)break;b.cg=0;for(let k=0;k<trail.length;k+=3)bits.push({x:trail[k][0],y:trail[k][1],vx:rnd(-50,50),vy:rnd(-70,10),t:0,d:rnd(.5,.9),r:rnd(TAU)});trail=[];cut=1.4;b.snap=.35;cutN++;pops.push({s:'チョキン！',x:clamp(b.x,90,300),y:b.y-34,t:0,sz:27,c:RED,d:.9});au.noise({ft:'highpass',f:4200,d:.05,v:.3});au.noise({ft:'highpass',f:5200,t:au.now+.09,d:.06,v:.35});if(d.mode==='play')hurt();break}
     if(!b.near)b.cg=0;if(b.snap>0)b.snap-=dt;
     if(boss&&b.hp>0&&d.mode==='play'&&bugs.filter(q=>!q.dead).length<4&&b.t>(b.sp||2.5)){b.sp=b.t+3.2;bugs.push({k:st===2&&Math.random()<.4?'fast':'moth',x:b.x,y:b.y,a:rnd(TAU),s:.2,t:0,tx:cx,ty:cy,hp:1,in:0})}}
    // 糸が しまる
    for(const L of loops){const o=L.t;L.t+=dt;for(const b of L.got)if(!b.done&&b.dead){const k=eIn(L.t/.34);b.x=lerp(b.ox,L.x,k*.9);b.y=lerp(b.oy,L.y,k*.9);b.s=1-k*.45}
     if(o<.34&&L.t>=.34){const n=L.got.filter(b=>b.dead).length;for(const b of L.got)if(b.dead)b.done=1;d.caught+=n;if(n){if(n>=3&&life<5){life++;d.life=life;pops.push({s:'糸が ふえた！',x:300,y:78,t:0,sz:20,c:RED,d:1.2})}d.best=Math.max(d.best,n);revealN(Math.min(3,Math.ceil(n*.6)));ping(n);pops.push({s:n>1?n+'ひき いっぺん！':'ぬいとめた！',x:clamp(L.x,105,285),y:Math.max(cy-ry+50,L.y-44),t:0,sz:n>1?Math.min(36,22+n*2.4):21,c:n>3?RED:n>1?'#d9731c':'#3f7f8f',d:1.1});L.fly=L.got.filter(b=>b.dead).map(()=>({c:Math.random()*3|0,a:rnd(TAU),r:rnd(40,90)}))}
      if(L.boss){const h=L.boss.hp;shake=.8;ping(4);if(h>0)pops.push({s:'あと '+h+'回！',x:cx,y:cy-ry*.55,t:0,sz:34,c:RED,d:1.1});else{L.boss.dead=1;L.boss.done=1;d.caught++;for(const b of bugs)if(!b.dead){b.dead=1;b.done=1}d.all=(d.all||0)+d.caught;d.mode='fin';d.mt=0;trail=[];down=null;d.bx=L.x;d.by=L.y;music.stop();revealN(20);ping(8);shake=1.3}}
      for(let i=0;i<14;i++){const a=rnd(TAU),v=rnd(50,170);bits.push({x:L.x,y:L.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,t:0,d:rnd(.4,.8),r:rnd(TAU),c:pick(['#f7cf4a','#ee6b8f','#4fa3d8','#5fa552'])})}}}
    loops=loops.filter(L=>L.t<2.1);bugs=bugs.filter(b=>!b.done);
    if(d.mode==='play'){if(!d.boss&&!bugs.some(b=>b.k!=='bee'))for(const b of bugs)if(!b.out){b.out=1;const q=hyp(b.x-cx,b.y-cy)||1;b.tx=cx+(b.x-cx)/q*900;b.ty=cy+(b.y-cy)/q*900}if(!d.boss&&!bugs.length&&(wt+=dt)>.8){wave(d.wave+1)}}
    else if(d.mode==='fin'){hero.x=lerp(hero.x,cx+4,1-Math.exp(-2.5*dt));hero.y=lerp(hero.y,cy+ry*.37,1-Math.exp(-2.5*dt));if(d.mt>4.2){d.mode='end';d.mt=0;if(st===2)shell.finish(stars());else shell.save({st:st+1,c:lost});[67,71,74,79,83,86,91].forEach((m,i)=>box(m,au.now+i*.13,.16))}}
   },
   draw(g){
    const rib=k=>tag(g,cx-136*k,cy-ry*.62-33,272*k,66);
    g.save();if(shake>.02)g.translate(rnd(-5,5)*shake,rnd(-5,5)*shake);g.drawImage(bgS,0,0,390,H);
    g.save();ell(g,cx,cy,rx-6,ry-6);g.clip();for(let i=0;i<mot.length;i++){const k=reveal[i];if(k<=0)continue;const c=motS[i];if(k>=1)g.drawImage(c,cx-180,cy-ry-20,c.lw,c.lh);else{g.save();g.beginPath();const xx=cx-180+360*smooth(k);g.moveTo(cx-190,0);g.lineTo(xx+20,0);g.lineTo(xx-20,H);g.lineTo(cx-190,H);g.clip();g.drawImage(c,cx-180,cy-ry-20,c.lw,c.lh);g.restore()}}g.restore();
    if(d.mode==='title'){const a=stext('チクチクの',35,'#3f7f8f'),b=stext('おさいほう',55,RED);put(g,a,cx-34,cy-ry*.6);put(g,b,cx,cy-ry*.6+50);const q=d.t*1.5,P=[];for(let i=0;i<44;i++){const z=q-i*.12;P.push([cx+Math.cos(z)*88,cy+20+Math.sin(z)*56])}thread(g,P);insect(g,S.moth,cx-14+Math.sin(d.t*2)*6,cy+14,.4,1.15,Math.abs(Math.sin(d.t*13)));insect(g,S.moth,cx+30,cy+30+Math.sin(d.t*2.6)*5,-.5,.95,Math.abs(Math.sin(d.t*12+1)));hogAt(g,S,cx+Math.cos(q)*88,cy+20+Math.sin(q)*56,q+Math.PI/2,d.t,1.15);
     const y=cy+ry*.6;tag(g,cx-150,y-32,300,104);lines(g,st?`${st+1}まい目  ${ST[st].n}の ししゅう\n指で ぐるっと 糸の輪を かくと、\nまとめて ぬいとめられるよ`:'虫くいの ししゅうを なおそう。\n指で ぐるっと 糸の輪を かくと、\nまとめて ぬいとめられるよ',cx,y-11,15,23,F,INK);text(g,'さわって はじめる',cx,y+57,14.5,F,`rgba(216,50,60,${.55+.45*Math.sin(d.t*5)})`);g.restore();return}
    if(d.mode!=='end'){
     if(st===2){g.globalAlpha=.16;ell(g,cx,cy,rx-6,ry-6);g.fillStyle='#fff';if(d.mode!=='fin')g.fill();g.globalAlpha=1}
     thread(g,trail,fade>.25?clamp(1-(fade-.25)*2):1);
     for(const b of bugs)if(!b.done&&b.k!=='boss'){if(b.k!=='sci')insect(g,S[b.k],b.x+(b.k==='bee'&&b.hurt>0?rnd(-3,3):0),b.y,b.a+Math.PI/2,.98*b.s,Math.abs(Math.sin(b.t*15)));else{const c=S.sci[b.snap>0?(Math.sin(d.t*50)>0?1:0):Math.sin(b.t*5)>0?1:0];put(g,c,b.x,b.y,.98*b.s,1,b.a+Math.PI/2)}}
     for(const b of bugs)if(b.k==='boss'&&!b.done){const k=(1-(b.max-b.hp)*.1)*b.s,j=b.hurt>0?rnd(-3,3):0;insect(g,S[ST[st].S],b.x+j,b.y+Math.sin(b.t*3)*4,Math.sin(b.t*1.2)*.16,k,b.hurt>0?.35:Math.abs(Math.sin(b.t*7)));for(let i=0;i<b.max-b.hp;i++)rope(g,ep(b.x+j,b.y-12+i*30+Math.sin(b.t*3)*4,40*k,9,.12-i*.3,22).slice(0,13),RED,4)}
     for(const L of loops){const k=eIn(L.t/.34);if(L.t<.34){thread(g,[...L.P,L.P[0]].map(p=>[lerp(p[0],L.x,k*(L.boss?.6:.93)),lerp(p[1],L.y,k*(L.boss?.6:.93))]),1,1)}else if(L.fly){const u=L.t-.34;for(const f of L.fly){const r=eOut(u*1.2)*f.r;insect(g,S.fly[f.c],L.x+Math.cos(f.a)*r,L.y+Math.sin(f.a)*r*.7-u*u*70,Math.sin(u*6+f.a)*.4,.8*clamp(u*6),Math.abs(Math.sin(u*16+f.a)),clamp((1.75-u)*2.5))}}}
     if(d.mode==='fin')insect(g,S.bigfly,lerp(d.bx,cx,smooth(d.mt/1.6)),lerp(d.by,cy-ry*.12,smooth(d.mt/1.6))+Math.sin(d.mt*3)*8,Math.sin(d.mt*1.6)*.1,eBack(d.mt*2.4)*.95,Math.abs(Math.sin(d.mt*5)));
     hogAt(g,S,hero.x,hero.y,hero.a,hero.w*.07+d.t*.4,.92);
    }else{insect(g,S.bigfly,cx,cy-ry*.12+Math.sin(d.t*2)*6,Math.sin(d.t*1.3)*.08,.95,Math.abs(Math.sin(d.t*3)));put(g,S.hogs,cx+4,cy+ry*.37+Math.sin(d.t*2),1)}
    for(const b of bits){g.globalAlpha=clamp((b.d-b.t)*4);th(g,b.x-Math.cos(b.r)*5,b.y-Math.sin(b.r)*5,b.x+Math.cos(b.r)*5,b.y+Math.sin(b.r)*5,2.6,b.c||RED);g.globalAlpha=1}
    for(const p of pops){const k=eElas(p.t*1.6);put(g,stext(p.s,p.sz|0,p.c),p.x,p.y-p.t*14,k,clamp((p.d-p.t)*4))}
    if(d.mode==='play'){const n=bugs.filter(b=>!b.dead&&b.k!=='bee').length;tag(g,137,10,116,40);const bo=bugs.find(b=>b.k==='boss');text(g,d.boss?`あと ${bo?bo.hp:0}回 かこめ`:`のこり ${n}ひき`,195,31,d.boss?14.5:17,F,INK);this.spools(g);
     if(tut&&d.mt>1.6&&d.wave===0){const q=d.t*3,x=cx+Math.cos(q)*52,y=cy+ry*.42+Math.sin(q)*34;g.globalAlpha=.85;runst(g,ep(cx,cy+ry*.42,52,34),'#3f7f8f',3,8,6,1);circ(g,x,y,13);g.fillStyle='rgba(255,255,255,.9)';g.fill();g.lineWidth=2.5;g.strokeStyle='#3f7f8f';g.stroke();put(g,stext('ぐるっと ひとふで！',21,'#3f7f8f'),cx,cy+ry*.42+62);g.globalAlpha=1}}
    if(d.mode==='fin'&&d.mt>1.8)rib(eOut((d.mt-1.8)*4)),put(g,stext('できあがり！',46,RED),cx,cy-ry*.62,eElas((d.mt-1.8)*1.3));
    g.restore();
    if(d.mode==='end'){const k=eOut(d.mt*2);rib(1);put(g,stext('できあがり！',46,RED),cx,cy-ry*.62);const y=H-236+(1-k)*260;tag(g,24,y,342,226);text(g,st===2?'よみがえった、ばあばの ししゅう':`${ST[st].n}の ししゅうが なおった！`,195,y+27,17.5,F,INK);const m=Math.floor(d.time/60),s=Math.floor(d.time%60);if(st===2){const ns=stars();for(let i=0;i<3;i++){const e=eBack((d.mt-.3-i*.18)*3);if(e>0){g.save();g.translate(195+(i-1)*46,y+62);g.scale(e,e);poly(g,Array.from({length:10},(_,q)=>{const a=q*TAU/10-TAU/4,l=q%2?9:19;return[Math.cos(a)*l,Math.sin(a)*l]}));g.fillStyle=i<ns?'#f2a324':'#e3d6bd';g.fill();g.setLineDash([4,3]);g.lineWidth=2;g.strokeStyle=i<ns?'#a8651a':'#b8a888';g.stroke();g.restore()}}}else{text(g,`いちどに ${d.best}ひき   ${m?m+'分 ':''}${s}びょう`,195,y+56,19,F,RED);text(g,`つぎは ${ST[st+1].n}の ししゅう`,195,y+82,14.5,F,'#8a5a3a')}(st===2?eb:nb).draw(g,y+100,1)}
    if(d.mode==='lose'){const a=eOut(d.mt*2),y=H*.5-110;g.fillStyle=`rgba(60,25,15,${.5*a})`;g.fillRect(0,0,390,H);g.save();g.globalAlpha=a;put(g,stext('糸が 切れた…',44,'#3f7f8f'),195,y,eElas(d.mt*1.2));hogAt(g,S,185,y+72,0,0,1.2);tag(g,24,y+118,342,170);text(g,'はさみに 糸を さわらせないように',195,y+146,15.5,F,INK);rb.draw(g,y+164,1);g.restore()}
   },
   // のこりの 糸まき
   spools(g){const n=Math.max(5,life);for(let i=0;i<n;i++){const x=374-i*(n>5?16:21),y=30,on=i<life;g.save();g.globalAlpha=on?1:.3;g.translate(x,y);g.fillStyle='#8a5a34';rr(g,-8,-13,16,6,2);g.fill();rr(g,-8,7,16,6,2);g.fill();g.fillStyle=on?'#e8404a':'#b9a58c';rr(g,-6,-8,12,16,2);g.fill();g.strokeStyle=on?'#a81f2b':'#8f7d66';g.lineWidth=1.4;for(let k=-1;k<2;k++){g.beginPath();g.moveTo(-6,k*4.6+1);g.lineTo(6,k*4.6-1);g.stroke()}g.restore()}},
   down(x,y){if(d.mode==='title'){if(d.mt>.3)start();return}if(d.mode==='end'){if(d.mt>.6)(st===2?eb:nb).hit(x,y);return}if(d.mode==='lose'){if(d.mt>.8)rb.hit(x,y);return}if(d.mode==='play'){down={x,y};if(fade>.05){trail=[];join=1}fade=0}},
   move(x,y){if(down){down.x=x;down.y=y}},up(){down=null},stop(){music&&music.stop()}};
  return api}
};
function cloth(g,w,h,c){g.fillStyle=c;g.fillRect(0,0,w,h);const R=rng(11);for(let x=0;x<w;x+=2.6){g.fillStyle=`rgba(120,85,45,${.04+R()*.1})`;g.fillRect(x,0,1.1,h)}for(let y=0;y<h;y+=2.6){g.fillStyle=`rgba(${R()<.5?'255,255,255':'120,85,45'},${.05+R()*.12})`;g.fillRect(0,y,w,1.1)}for(let i=0;i<w*h/900;i++){g.fillStyle=`rgba(120,80,40,${.05+R()*.1})`;g.fillRect(R()*w,R()*h,3+R()*9,1.3)}}
function thread(g,P,a=1,tight=0){if(P.length<2)return;g.save();g.globalAlpha*=a;g.lineCap='round';g.lineJoin='round';const p=()=>{g.beginPath();g.moveTo(P[0][0],P[0][1]);for(let i=1;i<P.length-1;i++)g.quadraticCurveTo(P[i][0],P[i][1],(P[i][0]+P[i+1][0])/2,(P[i][1]+P[i+1][1])/2);g.lineTo(P[P.length-1][0],P[P.length-1][1])};g.save();g.translate(1,3);p();g.lineWidth=5;g.strokeStyle='rgba(70,30,20,.28)';g.stroke();g.restore();p();g.lineWidth=tight?6:5.2;g.strokeStyle='#a81f2b';g.stroke();p();g.lineWidth=tight?4.4:3.6;g.strokeStyle='#e8404a';g.stroke();p();g.setLineDash([2.5,4.5]);g.lineWidth=2;g.strokeStyle='#ff9a94';g.stroke();g.restore()}
function hogAt(g,S,x,y,a,w,k){const c=Math.cos(a)>=0?1:-1,tl=clamp(Math.sin(a),-.75,.75)*c;g.save();g.translate(x,y);g.scale(c*k,k);g.rotate(tl*.8);g.translate(0,-Math.abs(Math.sin(w*2))*4);g.drawImage(S.needle,4,-4,70,16);g.drawImage(S.hog[Math.sin(w*4)>0?0:1],-44,-38,96,72);g.restore()}
function tag(g,x,y,w,h){rr(g,x+1,y+4,w,h,9);g.fillStyle='rgba(60,25,10,.3)';g.fill();rr(g,x,y,w,h,9);g.fillStyle='#fff8e8';g.fill();g.save();g.setLineDash([7,5]);rr(g,x+5,y+5,w-10,h-10,6);g.lineWidth=2;g.strokeStyle='#d98a7a';g.stroke();g.restore()}
return def;
};
