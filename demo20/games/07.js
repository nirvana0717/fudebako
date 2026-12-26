// 7. げきれつ！ヨネばあちゃん：アメコミの コマの中で、はらう・たたく・まわす・ひっぱる。
'use strict';
DEFS[7]=()=>{
const F='Comic',K='#17120f',Y='#ffd60a',R='#ea2a2a',C='#18a5e4',PK='#ff7fa8',GR='#1f9d55',SK='#ffcfa3',W='#fffdf4';
/* ---------- コミックの 部品 ---------- */
const dotc={};
const dots=(g,col,sp,r)=>{const k=col+sp+r;if(!dotc[k])dotc[k]=sprite(sp,sp,c=>{c.fillStyle=col;circ(c,sp/4,sp/4,r);c.fill();circ(c,sp*.75,sp*.75,r);c.fill()},1);return g.createPattern(dotc[k],'repeat')};
const fillDots=(g,col,sp=10,r=2.4)=>{g.fillStyle=dots(g,col,sp,r);g.fill()};
const ink=(g,fill,lw=5)=>{if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=K;g.lineJoin='round';g.lineCap='round';g.stroke()}};
const burst=(g,x,y,r1,r2,n,seed=1,rot=0)=>{const q=rng(seed*331+7);g.beginPath();for(let i=0;i<n*2;i++){const a=rot+i/(n*2)*TAU,r=(i%2?r1:r2)*(.86+q()*.28);g[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath()};
const focus=(g,w,h,cx,cy,col,n,seed,inn=.45)=>{const q=rng(seed*97+3),L=hyp(w,h);g.fillStyle=col;for(let i=0;i<n;i++){const a=(i+q())/n*TAU,b=.008+q()*.028,r=Math.min(w,h)*(inn+q()*.22);g.beginPath();g.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.lineTo(cx+Math.cos(a-b)*L,cy+Math.sin(a-b)*L);g.lineTo(cx+Math.cos(a+b)*L,cy+Math.sin(a+b)*L);g.fill()}};
const speed=(g,w,h,col,n,seed,ang=0)=>{const q=rng(seed*53+1);g.save();g.translate(w/2,h/2);g.rotate(ang);g.fillStyle=col;for(let i=0;i<n;i++){const y=(q()-.5)*h*1.5,x=(q()-.7)*w*1.6,l=w*(.3+q()*.9),t=1+q()*5;g.beginPath();g.moveTo(x,y);g.lineTo(x+l,y-t);g.lineTo(x+l,y+t);g.fill()}g.restore()};
// 効果音の 字
const sfx=(g,s,x,y,sz,col,rot=0,k=1,ln=K)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(rot);g.transform(k,0,-.12*k,k,0,0);const cs=[...s],um=cs.reduce((a,c)=>a+(/[っッー！]/.test(c)?.72:.9),0);sz=Math.min(sz,(sz>58?418:355)/(um+.3));let w=um*sz,px=-w/2;const P=cs.map((c,i)=>{const cw=sz*(/[っッー！]/.test(c)?.72:.9),z=sz*(1+.16*Math.sin(i*2.1+1)),o=[c,px+cw/2,Math.sin(i*1.7)*sz*.09,z];px+=cw;return o});g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(const[lw,cc,st]of[[.42,W,1],[.24,ln,1],[0,col,0]])for(const[c,xx,yy,z]of P){g.font=`${z}px ${F}`;if(st){g.lineWidth=sz*lw;g.strokeStyle=cc;g.strokeText(c,xx,yy)}else{g.fillStyle=cc;g.fillText(c,xx,yy)}}g.restore()};
const cap=(g,s,x,y,sz,col=Y,al='left')=>{const L=s.split('\n');g.font=`${sz}px ${F}`;const w=Math.max(...L.map(l=>g.measureText(l).width))+sz*1.1,h=L.length*sz*1.35+sz*.55,xx=al==='right'?x-w:al==='center'?x-w/2:x;g.beginPath();g.rect(xx,y,w,h);ink(g,col,4);L.forEach((l,i)=>text(g,l,xx+w/2,y+sz*.98+i*sz*1.35,sz,F,K))};
const say=(g,s,x,y,sz,tx,ty,k=1,jag=0,col=W)=>{if(k<=0)return;const L=s.split('\n');g.font=`${sz}px ${F}`;const w=Math.max(...L.map(l=>g.measureText(l).width))*.5+sz*(jag?1.5:1),h=L.length*sz*.72+sz*(jag?1.1:.75);g.save();g.translate(x,y);g.scale(k,k);const a=Math.atan2(ty-y,tx-x),q=hyp(tx-x,ty-y);
  const tail=()=>{g.beginPath();g.moveTo(Math.cos(a-.35)*w*.8,Math.sin(a-.35)*h*.8);g.lineTo(Math.cos(a)*q,Math.sin(a)*q);g.lineTo(Math.cos(a+.35)*w*.8,Math.sin(a+.35)*h*.8)};tail();ink(g,col,5);if(jag){g.beginPath();for(let i=0;i<32;i++){const b=i/32*TAU,r=i%2?1:1.2;g[i?'lineTo':'moveTo'](Math.cos(b)*w*r,Math.sin(b)*h*r)}g.closePath()}else ell(g,0,0,w,h);ink(g,col,5);tail();g.fillStyle=col;g.save();g.scale(.97,.97);g.fill();g.restore();L.forEach((l,i)=>text(g,l,0,(i-(L.length-1)/2)*sz*1.32+1,sz,F,K));g.restore()};
const limb=(g,P,w,col,lw=4.5)=>{g.lineJoin='round';g.lineCap='round';const p=()=>{g.beginPath();g.moveTo(...P[0]);if(P.length===3){const m=P[1];g.quadraticCurveTo(m[0],m[1],P[2][0],P[2][1])}else P.slice(1).forEach(q=>g.lineTo(...q))};p();g.lineWidth=w+lw*2;g.strokeStyle=K;g.stroke();p();g.lineWidth=w;g.strokeStyle=col;g.stroke()};
const manju=(g,x,y,s,bite)=>{g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.moveTo(-26,10);g.bezierCurveTo(-30,-24,30,-24,26,10);g.quadraticCurveTo(0,18,-26,10);ink(g,'#f3dcb8',4);g.beginPath();g.moveTo(-20,-3);g.bezierCurveTo(-16,-20,16,-20,20,-3);g.quadraticCurveTo(0,2,-20,-3);g.fillStyle='#b8703a';g.fill();g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(-10,-11);g.lineTo(-2,-14);g.stroke();g.restore()};
/* ---------- ヨネばあちゃん ---------- */
// p: x,y,s,f(むき), lean, hd(頭), aF[2],aB[2], lF[2],lB[2], cape(むき), cl(長さ), face, bt(ふとんたたき 角度), t
const D2=(a,l)=>[Math.sin(a)*l,Math.cos(a)*l];
function head(g,x,y,rot,face,s=1,t=0){
  g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  // おだんご と かんざし
  g.save();g.translate(-24,-42);g.rotate(.5);limb(g,[[-26,-2],[28,-2]],4,R,3.5);circ(g,28,-2,6);ink(g,Y,3.5);circ(g,0,0,20);ink(g,'#c9ccd8',5);g.lineWidth=2.5;g.beginPath();g.arc(0,2,11,.4,4.2);g.stroke();g.restore();
  // うしろ髪
  g.beginPath();g.moveTo(34,-28);g.bezierCurveTo(16,-62,-46,-56,-50,-6);g.bezierCurveTo(-52,18,-40,26,-30,26);g.lineTo(0,0);g.closePath();ink(g,'#c9ccd8',5);
  // 顔
  g.beginPath();g.moveTo(-26,-8);g.bezierCurveTo(-26,-40,38,-44,42,-10);g.bezierCurveTo(44,4,46,14,38,26);g.bezierCurveTo(30,42,-4,44,-18,30);g.bezierCurveTo(-28,20,-26,4,-26,-8);ink(g,SK,5);
  ell(g,-27,4,8,11);ink(g,SK,4);
  // 前髪
  g.beginPath();g.moveTo(-34,-14);g.bezierCurveTo(-24,-50,34,-56,42,-14);g.bezierCurveTo(30,-32,4,-34,-8,-26);g.bezierCurveTo(-20,-20,-26,-12,-34,-14);ink(g,'#e3e5ee',5);g.lineWidth=2.5;g.beginPath();g.moveTo(-22,-26);g.quadraticCurveTo(0,-44,28,-36);g.stroke();
  // しわ・ほお
  g.fillStyle='#ff9d7d';ell(g,-4,19,8,5);g.fill();g.lineWidth=2.4;for(const q of[[-18,12,-12,16],[-19,17,-13,20]]){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.stroke()}
  // めがね
  const an=face==='yell'||face==='grr';for(const[ex,r]of[[2,14.5],[31,12.5]]){circ(g,ex,2,r);ink(g,face==='sm'?'#e9f7ff':W,5);if(an){g.save();circ(g,ex,2,r-2);g.clip();g.fillStyle=C;g.globalAlpha=.35;g.fillRect(ex-r,2,r*2,r);g.globalAlpha=1;g.fillStyle='#fff';poly(g,[[ex-9,12],[ex+1,-12],[ex+8,-12],[ex-2,12]]);g.fill();g.restore();circ(g,ex,2,r);ink(g,0,5)}else if(face==='sm'||face==='gum'){g.lineWidth=4;g.beginPath();g.arc(ex,5,6,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{g.fillStyle=K;circ(g,ex+(face==='sad'?0:3),3,face==='sad'?2.6:4);g.fill()}}
  g.lineWidth=5;g.beginPath();g.moveTo(16,0);g.lineTo(19,0);g.moveTo(-12,-1);g.lineTo(-26,-3);g.stroke();
  // まゆ
  g.lineWidth=7;g.beginPath();if(an){g.moveTo(-9,-19);g.lineTo(13,-11);g.moveTo(24,-10);g.lineTo(41,-19)}else if(face==='sad'){g.moveTo(-8,-13);g.lineTo(10,-20);g.moveTo(24,-20);g.lineTo(40,-13)}else{g.moveTo(-8,-15);g.quadraticCurveTo(2,-23,11,-17);g.moveTo(24,-17);g.quadraticCurveTo(32,-23,40,-15)}g.stroke();
  ell(g,24,12,7.5,6);ink(g,'#ffb98a',4);
  // 口
  if(face==='yell'){g.beginPath();g.moveTo(4,22);g.quadraticCurveTo(22,16,36,21);g.quadraticCurveTo(34,46,18,44);g.quadraticCurveTo(6,42,4,22);ink(g,'#8c1220',4.5);g.fillStyle='#fff';poly(g,[[8,23],[33,22],[31,28],[10,29]]);g.fill();g.fillStyle=PK;ell(g,19,39,8,4);g.fill()}
  else if(face==='grr'){rr(g,6,22,28,12,4);ink(g,'#fff',4.5);g.lineWidth=2.5;for(const q of[13,20,27]){g.beginPath();g.moveTo(q,22);g.lineTo(q,34);g.stroke()}}
  else if(face==='gum'){g.beginPath();g.moveTo(8,26);for(let i=0;i<=6;i++)g.lineTo(8+i*4,26+(i%2?3.5:-2)*(1+.4*Math.sin(t*9)));ink(g,0,4.5)}
  else if(face==='o'||face==='sad'){ell(g,21,28,5,face==='o'?7:4);ink(g,'#8c1220',4)}
  else{g.beginPath();g.moveTo(6,22);g.quadraticCurveTo(20,36,34,21);ink(g,0,4.5)}
  g.restore()}
function teeth(g,x,y,s,open,rot=0){g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);for(const q of[-1,1]){g.save();g.scale(1,q);g.rotate(-open*.5);g.beginPath();g.moveTo(-26,-3);g.lineTo(26,-3);g.bezierCurveTo(34,-26,-34,-26,-26,-3);ink(g,PK,4.5);for(let i=0;i<5;i++){rr(g,-24+i*9.8,-10,9,11,3);ink(g,'#fff',3)}g.restore()}g.restore()}
function yone(g,p){
  const t=p.t||0,lean=p.lean||0;g.save();g.translate(p.x,p.y);g.scale(p.s*(p.f||1),p.s);if(p.rot)g.rotate(p.rot);
  const hip=[0,p.hip||-66],sh=[hip[0]+Math.sin(lean)*60,hip[1]-Math.cos(lean)*60];
  // ふろしき マント
  const ca=p.cape===undefined?-2.2:p.cape,cl=p.cl||120,ux=Math.sin(ca),uy=-Math.cos(ca),nx=-uy,ny=ux,wv=k=>Math.sin(t*14-k*4)*k*13;const cp=[];for(let i=0;i<=8;i++){const k=i/8;cp.push([sh[0]+ux*cl*k+nx*((10+k*48)+wv(k)),sh[1]+4+uy*cl*k+ny*((10+k*48)+wv(k))])}for(let i=8;i>=0;i--){const k=i/8;cp.push([sh[0]+ux*cl*k*(1+.05*Math.sin(t*9))-nx*((10+k*48)-wv(k)),sh[1]+4+uy*cl*k-ny*((10+k*48)-wv(k))])}
  poly(g,cp);ink(g,GR,5.5);g.save();poly(g,cp);g.clip();g.strokeStyle='#eafbe9';g.lineWidth=4;for(let i=1;i<=4;i++)for(const q of[-1,1]){const k=i*.23,cx=sh[0]+ux*cl*k+nx*q*k*32+nx*wv(k),cy=sh[1]+4+uy*cl*k+ny*q*k*32+ny*wv(k);g.beginPath();for(let a=0;a<9;a+=.5){const r=1+a*1.25;g[a?'lineTo':'moveTo'](cx+Math.cos(a*q)*r,cy+Math.sin(a*q)*r)}g.stroke()}g.restore();
  const arm=(A,w,back)=>{const s0=[sh[0]+(back?-4:4),sh[1]+8],e=[s0[0]+D2(A[0],34)[0],s0[1]+D2(A[0],34)[1]],h=[e[0]+D2(A[1],36)[0],e[1]+D2(A[1],36)[1]];limb(g,[e,h],13,SK);limb(g,[s0,e],23,back?'#dcdce6':'#fff');circ(g,h[0],h[1],11);ink(g,SK,4.5);return h};
  const leg=(A,back)=>{const s0=[hip[0]+(back?-7:7),hip[1]+2],k=[s0[0]+D2(A[0],30)[0],s0[1]+D2(A[0],30)[1]],f=[k[0]+D2(A[1],30)[0],k[1]+D2(A[1],30)[1]];limb(g,[s0,k,f].length===3?[s0,k]:0,25,'#7a4fb0');limb(g,[k,f],15,back?'#6a429c':'#7a4fb0');const a=A[1]*.6;g.save();g.translate(f[0],f[1]);g.rotate(-a);rr(g,-12,-7,30,11,5);ink(g,'#fff',4);rr(g,-15,3,36,6,2);ink(g,'#a4683a',4);g.fillStyle=K;g.fillRect(-8,8,6,9);g.fillRect(8,8,6,9);g.restore()};
  const beater=(h,a)=>{g.save();g.translate(h[0],h[1]);g.rotate(a);limb(g,[[0,16],[0,-52]],6,'#c98a3d',3.5);g.lineWidth=11;g.strokeStyle=K;const lp=()=>{g.beginPath();ell(g,0,-88,25,34);g.moveTo(0,-54);g.bezierCurveTo(26,-74,-26,-100,0,-122);g.bezierCurveTo(26,-100,-26,-74,0,-54)};lp();g.stroke();lp();g.lineWidth=5;g.strokeStyle='#e6a650';g.stroke();g.restore()};
  let hb;if(p.btB!==undefined){hb=arm(p.aB,13,1);beater(hb,p.btB)}else arm(p.aB,13,1);
  leg(p.lB,1);
  // 体（かっぽうぎ）
  g.beginPath();const bx=hip[0],by=hip[1]+18,px=Math.cos(lean),py=Math.sin(lean);g.moveTo(sh[0]-20*px,sh[1]-4-20*py);g.quadraticCurveTo(bx-38,by-34,bx-30,by);g.quadraticCurveTo(bx,by+12,bx+32,by-2);g.quadraticCurveTo(bx+36,by-34,sh[0]+22*px,sh[1]-2+20*py);g.closePath();ink(g,'#fff',5.5);g.save();g.clip();g.fillStyle=dots(g,'#9cc9ea',9,2.2);g.fillRect(bx-60,by-90,42,120);g.restore();
  leg(p.lF,0);
  g.beginPath();g.moveTo(bx-31,by-6);g.quadraticCurveTo(bx,by+10,bx+33,by-8);g.quadraticCurveTo(bx+30,by-26,bx+30,by-26);g.quadraticCurveTo(bx,by-14,bx-32,by-24);g.closePath();ink(g,'#fff',4.5);rr(g,bx-3,by-34,24,20,4);ink(g,PK,4);
  head(g,sh[0]+Math.sin(lean+.3)*34,sh[1]-Math.cos(lean+.3)*34-4,(p.hd||0)+lean*.35,p.face||'grr',1,t);
  // むすび目
  g.save();g.translate(sh[0]+4,sh[1]+4);for(const q of[-1,1]){g.save();g.rotate(q*.7+.2);ell(g,q*12,6,13,7);ink(g,GR,4);g.restore()}circ(g,0,3,7);ink(g,GR,4);g.restore();
  const hf=arm(p.aF,13,0);if(p.bt!==undefined)beater(hf,p.bt);
  g.restore();return[p.x+hf[0]*p.s*(p.f||1),p.y+hf[1]*p.s]}
/* ---------- クロマメ団 ---------- */
function bean(g,p){const t=p.t||0;g.save();g.translate(p.x,p.y);g.scale(p.s*(p.f||1),p.s);g.rotate(p.rot||0);const A=p.a||[.6,2.4,-.6,-2.4],L=p.l||[.15,-.15],hip=[0,-44];
  L.forEach((a,i)=>{const s0=[i?-8:8,-46],k=[s0[0]+D2(a,24)[0],s0[1]+D2(a,24)[1]],a2=a-(p.run?.8*Math.max(0,-Math.sin(a)):0),f=[k[0]+D2(a2,22)[0],k[1]+D2(a2,22)[1]];limb(g,[s0,k,f].slice(0,2),13,'#2c2738');limb(g,[k,f],11,'#2c2738');g.save();g.translate(...f);g.rotate(-a2*.6);ell(g,5,0,13,6);ink(g,'#6b4c35',4);g.restore()});
  const hands=[0,1].map(i=>{const s0=[i?-15:15,-88],e=[s0[0]+D2(A[i*2],24)[0],s0[1]+D2(A[i*2],24)[1]],h=[e[0]+D2(A[i*2+1],24)[0],e[1]+D2(A[i*2+1],24)[1]];return[s0,e,h]});
  limb(g,hands[1].slice(0,2),13,'#2c2738');limb(g,hands[1].slice(1),11,'#2c2738');circ(g,...hands[1][2],9.5);ink(g,'#fff',4);
  g.beginPath();g.moveTo(-20,-96);g.quadraticCurveTo(-28,-60,-20,-38);g.lineTo(20,-38);g.quadraticCurveTo(28,-60,20,-96);g.closePath();ink(g,'#3a3350',5);poly(g,[[-9,-98],[12,-98],[4,-62]]);ink(g,'#fff',3.5);poly(g,[[1,-94],[7,-90],[6,-70],[2,-64],[-1,-70],[-1,-90]]);ink(g,p.tie||R,3);
  // 豆あたま
  g.save();g.translate(2,-128);g.rotate((p.hd||0)-.12);g.beginPath();g.moveTo(-34,4);g.bezierCurveTo(-40,-36,30,-46,38,-10);g.bezierCurveTo(42,8,26,14,20,26);g.bezierCurveTo(8,40,-30,34,-34,4);ink(g,'#1d1823',5.5);g.strokeStyle='#8d84b8';g.lineWidth=6;g.lineCap='round';g.beginPath();g.arc(-6,-4,25,3.5,4.5);g.stroke();
  const o=p.face;for(const ex of[2,22]){if(o==='x'){g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.moveTo(ex-6,-10);g.lineTo(ex+6,2);g.moveTo(ex+6,-10);g.lineTo(ex-6,2);g.stroke()}else{ell(g,ex,-4,8,o==='wow'?11:8.5);g.fillStyle='#fff';g.fill();g.fillStyle=K;circ(g,ex+2.5,-3,o==='wow'?2.4:3.6);g.fill();if(o!=='wow'){g.strokeStyle='#1d1823';g.lineWidth=7;g.beginPath();g.moveTo(ex-10,ex<9?-15:-10);g.lineTo(ex+10,ex<9?-9:-16);g.stroke()}}}
  g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();if(o==='wow'||o==='x'){ell(g,12,17,6,7);g.fillStyle='#ff5a5a';g.fill()}else{g.moveTo(3,15);g.quadraticCurveTo(14,22,23,11)}g.stroke();
  if(p.boss){g.beginPath();g.moveTo(-34,-22);g.quadraticCurveTo(0,-44,40,-28);g.lineTo(36,-36);g.quadraticCurveTo(26,-74,-4,-70);g.quadraticCurveTo(-30,-64,-30,-34);g.closePath();ink(g,R,5);g.beginPath();g.moveTo(-26,-38);g.quadraticCurveTo(4,-54,34,-42);g.lineWidth=8;g.strokeStyle=Y;g.stroke();g.strokeStyle='#fff';g.lineWidth=7;for(const q of[-1,1]){g.beginPath();g.moveTo(12+q*2,9);g.quadraticCurveTo(12+q*16,4,12+q*24,-(2+Math.sin(t*8)*2));g.stroke()}}
  g.restore();
  limb(g,hands[0].slice(0,2),13,'#3a3350');limb(g,hands[0].slice(1),11,'#3a3350');circ(g,...hands[0][2],9.5);ink(g,'#fff',4);
  if(p.man){manju(g,hands[0][2][0]+4,hands[0][2][1]-18,.8)}
  g.restore()}
const bomb=(g,x,y,s,rot,t)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.strokeStyle='#d9b27a';g.lineWidth=6;g.beginPath();g.moveTo(8,-26);g.quadraticCurveTo(14,-46,28,-40);g.stroke();burst(g,30,-40,5,13+Math.sin(t*40)*4,7,1);ink(g,Y,3);rr(g,-2,-34,18,12,3);ink(g,'#555',4);circ(g,0,0,26);ink(g,'#2b2b38',5);g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(-3,-3,16,3.4,4.4);g.stroke();text(g,'豆',2,4,22,F,'#fff');g.restore()};
const boom=(g,x,y,r,k,seed)=>{if(k<=0||k>=1)return;const q=eOut(k*1.6),a=k>.6?1-(k-.6)*2.5:1;g.save();g.globalAlpha=a;burst(g,x,y,r*q*.72,r*q*1.15,13,seed,k);ink(g,R,7);burst(g,x,y,r*q*.5,r*q*.85,11,seed+1,-k);ink(g,Y,4);burst(g,x,y,r*q*.26,r*q*.5,9,seed+2);ink(g,W,0);g.restore()};
/* ---------- コマ ---------- */
const PW=455,PH=630,PG=1000,GAP=30,PGH=GAP*5+PH*3+330;
const SL=[[0,0,0,-14],[14,0,0,14],[0,14,0,0],[-14,0,14,0],[0,-14,0,12],[12,0,-12,0],[0,0,0,0]]; // わくの ななめ
const RECT=i=>i<6?[GAP+(i%2)*(PW+GAP),GAP+(i/2|0)*(PH+GAP),PW,PH]:[GAP,GAP+3*(PH+GAP),PG-GAP*2,330];
const RUN=(t,s)=>({lean:.55,aF:[Math.sin(t*s)*1.1+.2,Math.sin(t*s)*1.1+1.3],aB:[-Math.sin(t*s)*1.1,-Math.sin(t*s)*1.1+1.2],lF:[Math.sin(t*s+Math.PI)*1,Math.sin(t*s+Math.PI)*1-.7],lB:[Math.sin(t*s)*1,Math.sin(t*s)*1-.7]});

// 3つの 話。k=コマの なかみ（0はじまり 1ダッシュ 2れんだ 3うちかえす 4たつまき 5入れ歯 6おわり 7アジト 8タマ 9ロボ 10みんなで）
const EP=[{n:'とられた まんじゅう',k:[0,1,2,3,4,5,6]},{n:'さらわれた タマ',k:[0,3,1,4,2,5,8]},{n:'クロマメ団の アジト',k:[7,2,3,4,9,5,10]}];
const STORY={0:1,6:1,7:1,8:1,10:1};
/* ねこの タマ */
function cat(g,x,y,s,t=0,f=''){g.save();g.translate(x,y);g.scale(s,s);
  g.lineCap='round';for(const[c,w]of[[K,17],['#fff',8]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(26,-10);g.quadraticCurveTo(62,-14,50,-46+Math.sin(t*4)*6);g.stroke()}
  g.beginPath();g.moveTo(-28,0);g.quadraticCurveTo(-34,-46,0,-48);g.quadraticCurveTo(34,-46,30,0);g.closePath();ink(g,'#fff',5);
  g.save();g.translate(0,-58);poly(g,[[-34,-8],[-31,-44],[-8,-28]]);ink(g,'#ffb13d',5);poly(g,[[34,-8],[31,-44],[8,-28]]);ink(g,'#3a3350',5);ell(g,0,0,37,30);ink(g,'#fff',5);g.save();ell(g,0,0,34,27);g.clip();g.fillStyle='#ffb13d';ell(g,-26,-20,22,18);g.fill();g.fillStyle='#3a3350';ell(g,27,-20,18,17);g.fill();g.restore();
  g.fillStyle=K;g.strokeStyle=K;g.lineWidth=4.5;for(const q of[-14,14]){if(f==='wow'){circ(g,q,-2,8);g.fillStyle='#fff';g.fill();g.lineWidth=3.5;g.stroke();circ(g,q,-2,3);g.fillStyle=K;g.fill()}else{g.beginPath();g.arc(q,2,7,Math.PI*1.1,Math.PI*1.9);g.stroke()}}g.fillStyle=PK;ell(g,0,7,4,3);g.fill();g.lineWidth=3;for(const q of[-1,1]){g.beginPath();g.moveTo(q*22,8);g.lineTo(q*44,5);g.moveTo(q*22,13);g.lineTo(q*42,17);g.stroke()}if(f==='wow'){ell(g,0,17,6,7);g.fillStyle=R;g.fill()}g.restore();
  circ(g,0,-28,7);ink(g,Y,3);g.restore()}

const def={id:'yone',bg:'#2b2140',quit:{bg:K,fg:Y},
 thumb(g,w,h,t){g.fillStyle=Y;g.fillRect(0,0,w,h);focus(g,w,h,w*.5,h*.62,'#ff9a00',26,3,.2);g.beginPath();g.rect(0,0,w,h);fillDots(g,'rgba(234,42,42,.28)',9,1.7);const s=h/300*1.16,k=Math.sin(t*4);yone(g,{x:w*.42,y:h*1.12+k*2,s,t:t*.5,lean:.12,aF:[1.5+k*.05,2.0],aB:[-2.2-k*.06,-2.9],lF:[.7,-.1],lB:[-.6,-.7],face:'yell',btB:-.1-k*.08,cape:-1.9,cl:150});sfx(g,'ばあちゃん',w*.5,h*.86,w*.165,W,-.05,1,R);g.save();g.translate(8,8);rr(g,0,0,w*.5,22,3);ink(g,R,3);text(g,'げきれつ！',w*.25,12,15,F,'#fff');g.restore()},
 create(H){
  const d={mode:'title',t:0,mt:0,i:0,ph:'in',pt:0,score:[],n:0,done:0,s:0,ep:0,life:3,mis:0};
  const s0=shell.load();if(s0){d.ep=clamp(s0.st|0,0,2);d.mis=s0.m|0}
  let ez=0;const kd=s=>EP[d.ep].k[s];const loot=(g,x,y,s)=>d.ep===1?cat(g,x,y+26*s,s*.8,d.t,'wow'):manju(g,x,y,s);
  const fin=[];let cam={x:PG/2,y:PGH/2,s:.2},shake=0,flash=0,hitS=[],drag=null,lastA=null,res=null,music=null,over=false,tm=0;
  const eb=endButtons({font:F,fg:K,bg:'#fff',ac:R,acfg:'#fff',shape(g,x,y,w,h,m){g.save();g.translate(4,4);poly(g,[[x+6,y],[x+w,y+2],[x+w-6,y+h],[x,y+h-2]]);g.fillStyle=K;g.fill();g.restore();poly(g,[[x+6,y],[x+w,y+2],[x+w-6,y+h],[x,y+h-2]]);ink(g,m?R:'#fff',3.5)}}),BS7={font:F,fg:K,bg:'#fff',ac:R,acfg:'#fff',shape(g,x,y,w,h,m){g.save();g.translate(4,4);poly(g,[[x+6,y],[x+w,y+2],[x+w-6,y+h],[x,y+h-2]]);g.fillStyle=K;g.fill();g.restore();poly(g,[[x+6,y],[x+w,y+2],[x+w-6,y+h],[x,y+h-2]]);ink(g,m?R:'#fff',3.5)}},nb=buttons(BS7,[{s:'つぎの 話へ',f:()=>{ez=0;d.ep++;start()}},{s:'えらぶ',f:shell.menu}]),rb=retryButtons(BS7,()=>{ez++;start()});
  const stars=()=>d.mis<2?3:d.mis<6?2:1;
  /* --- 音 --- */
  const whack=(k=1)=>{au.noise({f:1500*k,to:300,d:.13,v:.4,q:.7});au.tone({type:'square',f:240*k,to:60,d:.1,v:.2,lp:1500});au.noise({ft:'highpass',f:5000,d:.05,v:.15})};
  const boomS=()=>{au.noise({f:900,to:60,ft:'lowpass',d:.8,v:.6,rev:.4});au.tone({f:110,to:25,d:.6,v:.55})};
  const swish=(k=1)=>au.noise({f:600*k,to:4200*k,d:.24,v:.28,q:1.4,a:.05});
  const stab=(m,t,v=.09)=>{for(const q of m)au.tone({type:'sawtooth',f:mtof(q),t,d:.09,v,lp:3200,lpt:900,r:.05})};
  // ドラムと ベースの ファンク
  const BL=[40,0,40,52,0,50,43,45, 40,0,0,52,50,0,47,45, 45,0,45,57,0,55,48,50, 47,0,47,0,50,51,52,0];
  const song=(n,t)=>{const s=n%16,b=BL[(n>>0)%32];if(b){au.tone({type:'sawtooth',f:mtof(b-12),t,d:.09,v:.24,lp:900,lpt:200,q:6,r:.04});au.tone({type:'square',f:mtof(b-12),t,d:.08,v:.06,lp:500})}
   if([0,6,10].includes(s))au.tone({f:135,to:42,t,d:.12,v:.42});if(s===4||s===12){au.noise({f:1900,t,d:.13,v:.26,q:.6});au.tone({f:220,to:150,t,d:.05,v:.12})}au.noise({ft:'highpass',f:8500,t,d:s%4===2?.09:.025,v:.07});
   const bar=(n>>4)%4;if(bar===1&&[2,3,6].includes(s))stab([64,68,71,74],t);if(bar===3&&[0,3,6,10,12].includes(s))stab([s>8?66:69,s>8?71:73,s>8?75:76],t);if(bar===2&&s===14)stab([69,73,76,79],t);
   if(n%8===5)au.noise({ft:'bandpass',f:900,to:2400,q:5,t,d:.09,v:.12})};
  const start=()=>{d.mode='play';d.mt=0;d.life=3;d.score=[];fin.length=0;go(0);music&&music.stop();music=au.loop(.0905,song);whack(.8);shake=.6};
  const LV=()=>{const e=d.ep,z=ez*.35;return{lim:[0,[5,3.4,3][e]+z,[6,5.4,5.2][e]+z,0,[7,6.4,6][e]+z,[11,10,9][e]+z],n:[14,17,20][e]-Math.min(4,ez*2),turn:[4.5,5.5,6.5][e],T:[[1.15,.95,.85],[1,.8,1.1,.72],[.95,.72,1.05,.66,.62]][e],ng:[1,1,1][e]+(ez>1?1:0),fi:[1.25,1.05,.9,.8,.7].map(q=>q+ez*.06),hm:[3,2,1.5][e]}};
  let L=LV();const LIM={get 1(){return L.lim[1]},get 2(){return L.lim[2]},get 4(){return L.lim[4]},get 5(){return L.lim[5]}};
  const go=(s)=>{d.s=s;d.i=kd(s);L=LV();d.fs=[];d.side=0;d.yx=0;d.bad=0;d.ph='in';d.pt=0;hitS=[];drag=null;lastA=null;swish(.7);d.n=0;d.bat=0;d.balls=[];d.spin=0;d.sv=0;d.ang=0;d.shot=null;d.tries=0;d.miss=0;tm=0};
  // 1コマ おわり：星 1〜3
  const fail=()=>{if(d.ph!=='act')return;d.ph='miss';d.mp=d.pt;d.pt=0;d.life--;d.mis++;shake=1.1;flash=.3;drag=null;au.tone({type:'sawtooth',f:240,to:70,d:.45,v:.2,lp:900});au.noise({f:500,to:90,d:.3,v:.3})};
  const clear=st=>{if(d.ph!=='act')return;d.ph='hit';d.pt=0;res=st;d.score.push(st);d.sc=st;flash=.8;shake=1.2;boomS();stab([64,68,71,76],au.now+.08,.12)};
  const addHit=(s,x,y,sz,c,rot)=>{hitS.push({s,x,y,sz,c,rot,t:0});if(hitS.length>6)hitS.shift()};
  /* --- コマの 絵：q=すすみぐあい（0〜） a=わざの 時間 */
  const pan=[
   (g,t,ph,pt)=>{ // おやつの 時間
     const T=ph==='in'?0:ph==='act'?pt:9,ang=T>2.7;
     g.fillStyle=ang?R:'#ffe9a8';g.fillRect(0,0,PW,PH);if(!ang){g.fillStyle='#fff7dc';g.fillRect(60,60,150,190);g.strokeStyle=K;g.lineWidth=6;g.strokeRect(60,60,150,190);g.lineWidth=4;for(let i=1;i<3;i++){g.beginPath();g.moveTo(60+i*50,60);g.lineTo(60+i*50,250);g.moveTo(60,60+i*63);g.lineTo(210,60+i*63);g.stroke()}g.beginPath();g.rect(0,0,PW,PH);fillDots(g,'rgba(255,150,40,.35)',13,2.6)}else{focus(g,PW,PH,250,300,Y,46,Math.floor(t*12)%5,.4)}
     const sx=ang?rnd(-3,3):0;yone(g,{x:300+sx,y:660,s:1.85,f:-1,t:t*.15,lean:.05,aF:ang?[1.5,2.6]:[.8,1.7],aB:ang?[-.6,2.5]:[.3,1.5],lF:[1.2,1.2],lB:[1,1],face:T<1.5?'sm':T<2.7?'o':'yell',cape:2.9,cl:95,hd:ang?-.06:.03*Math.sin(t*3)});
     // ちゃぶ台
     g.beginPath();g.moveTo(-10,520);g.lineTo(PW+10,520);g.lineTo(PW+10,PH+10);g.lineTo(-10,PH+10);g.closePath();ink(g,'#b8683a',7);g.fillStyle='#d58a55';g.fillRect(0,527,PW,14);
     rr(g,300,470,64,56,10);ink(g,C,6);g.fillStyle='#fff';g.fillRect(304,488,56,9);g.strokeStyle='#fff';g.lineWidth=5;for(const q of[318,342]){g.beginPath();g.moveTo(q,455);g.bezierCurveTo(q-14,438,q+14,425,q+Math.sin(t*3)*6,404);g.stroke()}
     ell(g,150,524,82,14);ink(g,'#fff',6);
     const gr=T<1.35?0:T<1.62?eOut((T-1.35)/.27):1,out=T>1.75?eIn((T-1.75)/.35):0;if(T<1.75){if(d.ep===1)cat(g,150,522,1.35,t);else manju(g,150,498,1.9)}
     if(gr>0&&out<1){const hx=lerp(-120,122,gr)-out*330;limb(g,[[hx-330,470],[hx,488]],46,'#3a3350',6);rr(g,hx-34,462,26,54,6);ink(g,'#fff',6);circ(g,hx+18,490,34);ink(g,'#fff',6);for(let i=0;i<3;i++){limb(g,[[hx+26,470+i*18],[hx+56,474+i*16]],13,'#fff',5)}if(out>0)loot(g,hx+40,470,1.9)}
     if(T<1.3)cap(g,d.ep===1?'次の日。タマと お昼ね':'午後3時。おやつの 時間',26,24,27);if(T>1.4&&T<2.7)sfx(g,'サッ！',130,360,84,C,-.16,eElas((T-1.4)*1.6));if(T>1.95&&T<2.7)say(g,'……ん？',150,190,32,255,270,eBack((T-1.95)*5));
     if(ang)say(g,d.ep===1?'わしの\nタマーーー！！':'わしの\nまんじゅうー！！',PW*.5,118,44,270,300,eElas((T-2.7)*1.4),1)},
   (g,t,ph,pt)=>{ // ダッシュ
     const k=ph==='hit'?pt:0,h=ph==='hit';g.fillStyle=h?C:'#bfe9ff';g.fillRect(0,0,PW,PH);if(h){speed(g,PW,PH,'#fff',60,Math.floor(t*20)%7,-.06);speed(g,PW,PH,Y,14,Math.floor(t*20)%5+9,-.06)}else{g.beginPath();g.rect(0,0,PW,PH);fillDots(g,'rgba(24,165,228,.3)',13,2.6);for(let i=0;i<3;i++){const x=((i*210-t*20)%630+630)%630-120;g.beginPath();g.moveTo(x,430);g.lineTo(x,300+i*18);g.lineTo(x+70,258+i*18);g.lineTo(x+140,300+i*18);g.lineTo(x+140,430);ink(g,['#fff3d0','#ffd9d0','#e6ffe0'][i],5);poly(g,[[x-12,304+i*18],[x+70,250+i*18],[x+152,304+i*18]]);ink(g,'#5c7fa8',5)}}
     g.beginPath();g.rect(-9,430,PW+18,PH);ink(g,h?'#0f7fb8':'#d9c7a0',6);for(let i=0;i<5;i++){const x=(((i*130-t*(h?2600:240))%650)+650)%650-60;poly(g,[[x,520],[x+70,520],[x+58,530],[x-10,530]]);g.fillStyle=h?'#fff':'#b89f70';g.fill()}
     const bx=h?PW*.76+k*60:PW*.74+Math.sin(t*2)*14;bean(g,{x:bx,y:470,s:1.05,t,run:1,rot:.1,l:[Math.sin(t*16),-Math.sin(t*16)],a:[1.9,2.8,-.9,.6],man:d.ep!==1,face:h?'wow':'',f:1});if(d.ep===1)cat(g,bx+34,342,.62,t,'wow');
     if(!h){const p=drag?clamp((drag.x-drag.x0)/110):0;yone(g,Object.assign({x:120-p*26+rnd(-1,1)*(1+p*3),y:600,s:1.42,t},{lean:.75+p*.12,aF:[1.1,.5],aB:[-1.6,-1.2],lF:[1.1,-.5],lB:[-.9,-1.3],hip:-56,face:'grr',cape:-1.7,cl:110}));for(let i=0;i<3;i++){g.beginPath();const q=(t*2+i*.33)%1;circ(g,60-q*60,596-q*16,8+q*16);ink(g,W,4)}say(g,d.ep===1?'タマを かえせ！':'まてぇーい！',150,120,42,190,300,eBack(pt*4),1)}
     else{const x=lerp(120,262,eOut(k*3));for(let i=4;i>0;i--){g.save();g.globalAlpha=.16;yone(g,Object.assign({x:x-i*62,y:590,s:1.42,t,face:'yell',cape:-1.6,cl:180},RUN(t,30)));g.restore()}yone(g,Object.assign({x,y:590+Math.sin(t*40)*4,s:1.5,t:t*2,face:'yell',cape:-1.62,cl:190},RUN(t,30)));sfx(g,'ビュゥゥン！！',PW/2,150,82,Y,-.1,eElas(k*1.6))}},
   (g,t,ph,pt)=>{ // れんだ
     const h=ph==='hit',k=h?pt:0,n=d.i===2?d.n:L.n,sw=d.i===2?d.bat:0;g.fillStyle=h?Y:'#ff8fb3';g.fillRect(0,0,PW,PH);focus(g,PW,PH,270,330,h?R:'#fff',h?50:34,Math.floor(t*14)%6,h?.2:.42);g.beginPath();g.rect(0,0,PW,PH);fillDots(g,h?'rgba(255,120,0,.4)':'rgba(234,42,42,.25)',13,2.6);
     const B=[[330,600,1.25],[395,520,1.05],[300,480,.9]];B.forEach(([x,y,s],i)=>{if(h){const q=eOut(k*1.3),a=-.5-i*.55;bean(g,{x:x+Math.cos(a)*q*420,y:y-60+Math.sin(a)*q*560,s,rot:q*7*(i%2?1:-1),t,face:'x',f:-1,a:[2,2.6,-2,-2.6],l:[.6,-.6]})}else{const j=Math.max(0,sw)*(1+i*.3);bean(g,{x:x+j*26*(i%2?1:.6)+Math.sin(t*5+i)*3,y,s,f:-1,t,rot:j*.22,hd:j*.5,face:n>2?(n>9?'x':'wow'):'',a:n>2?[2.2,2.7,-2.2,-2.7]:[1.2,2.2,-.6,.4]})}});
     const ps=sw>.5?1:sw>0?.4:-.2,al=n%2;yone(g,{x:135+(h?0:sw*22),y:612,s:1.5,t,lean:.18+ps*.25,aF:al?[1.5*ps+.4,1.6*ps+.6]:[2.6-ps*1.5,2.9-ps*1.6],aB:[-.8,.6],lF:[.75,.1],lB:[-.6,-.6],face:'yell',bt:al?1.1+ps*.9:-.6+ps*1.9,cape:-1.9,cl:120+Math.sin(t*20)*8});
     if(sw>.2){burst(g,275+(n*37%60),330+(n*71%130),26,60+sw*20,9,n);ink(g,W,6);burst(g,275+(n*37%60),330+(n*71%130),14,34,8,n+3);ink(g,Y,4)}
     if(h){sfx(g,'ドッカーン！',PW/2,170,88,W,-.08,eElas(k*1.6),R)}else say(g,['ふとんたたきの\nサビに しちゃる！','まとめて\nおしおきじゃ！','そこを\nどかんかい！'][d.ep],165,96,31,150,270,eBack(pt*4),1)},
   (g,t,ph,pt)=>{ // うちかえす
     const h=ph==='hit',k=h?pt:0;g.fillStyle=h?'#ff7a1a':'#8fe08f';g.fillRect(0,0,PW,PH);if(h)focus(g,PW,PH,320,200,Y,44,Math.floor(t*14)%6,.3);else{g.fillStyle='#bff0ff';g.fillRect(0,0,PW,380);for(let i=0;i<3;i++){const x=(i*190+t*9)%560-80;g.beginPath();g.arc(x,90+i*36,26,0,TAU);g.arc(x+32,80+i*36,32,0,TAU);g.arc(x+66,92+i*36,24,0,TAU);g.fillStyle='#fff';g.fill()}g.beginPath();g.rect(0,380,PW,300);fillDots(g,'rgba(31,157,85,.5)',13,2.8);g.beginPath();g.moveTo(-5,380);g.lineTo(PW+5,380);ink(g,0,6)}
     // なげる やつ
     const th=d.i===3&&d.balls.length&&d.balls[d.balls.length-1].t<.25;if(!h||k<.25)bean(g,{x:372,y:392,s:1,f:-1,t,a:th?[1.4,1.2,-.6,.2]:[2.9,3.1,-.7,.4],hd:th?.2:-.1,face:h?'wow':''});
     const sw=d.bat>0?d.bat:0,q=1-sw,ps=sw>0?eOut(q*2.2):0;yone(g,{x:150,y:612,s:1.5,t,lean:lerp(-.12,.3,ps),aF:[lerp(-1.2,1.9,ps),lerp(-2.3,2,ps)],aB:[lerp(-1.5,1.4,ps),lerp(-2.5,1.6,ps)],lF:[.55+ps*.2,.05],lB:[-.45,-.5],face:d.miss>0?'sad':sw>0?'yell':'grr',bt:lerp(-.55,1.9,ps),cape:-1.95,cl:110});
     if(d.miss>0){g.save();g.globalAlpha=Math.min(1,d.miss);for(let i=0;i<8;i++){circ(g,150+Math.cos(i*2)*50,380+Math.sin(i*3)*50-(1-d.miss)*40,15+i%3*6);ink(g,'#5d5666',4)}g.restore()}
     const zx=250,zy=430;if(!h&&ph==='act'){circ(g,zx,zy,34);g.lineWidth=5;g.setLineDash([12,9]);g.strokeStyle=R;g.stroke();g.setLineDash([])}
     for(const b of d.i===3?d.balls:[]){if(b.hit){const u=b.ht;const x=lerp(zx,372,Math.min(1,u*2.6)),y=lerp(zy,280,Math.min(1,u*2.6))-Math.sin(Math.min(1,u*2.6)*Math.PI)*60;if(u<.38)bomb(g,x,y,.9,u*30,t);else boom(g,372,270,130,(u-.38)*1.8,b.id+2)}else if(!b.gone){const u=b.t/b.T,x=lerp(350,zx,u),y=lerp(250,zy,u)-Math.sin(u*Math.PI)*110;bomb(g,x,y,.75+u*.35,u*9,t);circ(g,zx,zy,34+Math.max(0,(1-u))*150);g.lineWidth=7;g.strokeStyle=Math.abs(1-u)<.13?R:'#fff';g.stroke();g.lineWidth=2;g.strokeStyle=K;g.stroke()}}
     if(h){boom(g,345,190,205,clamp(k*.9,.02,.55),7);sfx(g,'カッキーン！！',PW/2,470,74,W,-.1,eElas(k*1.6),R)}else if(pt<1.6&&ph==='act')say(g,['これでも くらえ！','豆ばくだん ふやせ！','通すな！ なげろ！'][d.ep],215,60,31,330,200,eBack(pt*4))},
   (g,t,ph,pt)=>{ // 大たつまき
     const h=ph==='hit',k=h?pt:0,p=h?1:clamp(d.i===4?d.spin/(TAU*L.turn):0),v=h?30:d.sv||0;g.fillStyle=h?'#6b3fd4':'#c9b2ff';g.fillRect(0,0,PW,PH);g.beginPath();g.rect(0,0,PW,PH);fillDots(g,'rgba(90,40,190,.35)',13,2.8);d.ang=(d.ang||0)+0;const cx=PW/2,by=600;
     g.beginPath();ell(g,cx,by,190,24);g.fillStyle='rgba(20,10,60,.35)';g.fill();
     // うずまき
     const lay=9;for(const front of[0,1]){for(let i=0;i<lay;i++){const u=i/(lay-1),r=(40+u*u*150+Math.sin(t*5+i)*8)*(.25+p*.95),y=by-20-u*430*(.35+p*.65),a0=d.ang*2.2+i*.8;if(front&&y+r*.26>by-290-p*30&&y<by-128-p*30)continue;g.lineWidth=(10+u*13)*(.3+p*.7);g.lineCap='round';for(const[c,w]of[[K,8],[['#eafbe9',GR,'#bfeccb'][i%3],0]]){g.save();g.lineWidth+=w;g.strokeStyle=c;g.beginPath();const s=front?.12:Math.PI+.12;g.ellipse(cx+Math.sin(t*3+i*.6)*10*p,y,Math.max(1,r),Math.max(1,r*.26),0,s+Math.sin(a0)*.3,s+2.6+Math.sin(a0)*.3);g.stroke();g.restore()}}
      if(!front){// 中の ばあちゃん
        yone(g,{x:cx,y:by-6-p*30,s:1.25,f:Math.cos(d.ang)>=0?1:-1,t:t*(1+p*3),lean:.05,aF:[1.6,1.7],aB:[-1.6,-1.7],lF:[.25,.1],lB:[-.25,-.1],face:'yell',bt:1.6,cape:-1.5+Math.sin(d.ang)*.4,cl:90+p*50})}
      else for(let i=0;i<5;i++){const st=[[40,560],[420,560],[70,470],[395,455],[225,500]][i],q=clamp(p*1.6-i*.13),a=d.ang*1.4+i*1.26,u=.3+i*.14,r=(60+u*150)*(.5+p*.6),tx=cx+Math.cos(a)*r,ty=by-40-u*430*p+Math.sin(a)*r*.26;if(q<=0)bean(g,{x:st[0]+rnd(-1,1)*v*.2,y:st[1]+40,s:.72,f:st[0]<cx?1:-1,t,face:v>4?'wow':'',a:[1.2,2.4,-1.2,-2.4]});else{const e=h?eIn(k*1.5):0;bean(g,{x:lerp(lerp(st[0],tx,smooth(q)),cx+(i-2)*170,e),y:lerp(lerp(st[1],ty,smooth(q)),-200-i*30,e)+40,s:.72,rot:a*1.5,t,face:'x',a:[2,2.4,-2,-2.4],l:[.7,-.7]})}}}
     if(h)sfx(g,'ゴゴゴォーッ！！',PW/2,150,72,Y,-.07,eElas(k*1.6));else if(p<.12)say(g,['まとめて\nせんたくじゃ！','すすぎも\nいっぱつじゃ！','だっすい\nかいし！'][d.ep],PW*.5,92,36,PW*.52,330,eBack(pt*4),1)},
   (g,t,ph,pt)=>{ // 入れ歯ミサイル
     const h=ph==='hit',k=h?pt:0;const q=g.createLinearGradient(0,0,0,PH);q.addColorStop(0,h?'#ff3d3d':'#ff9a4d');q.addColorStop(1,'#ffe27a');g.fillStyle=q;g.fillRect(0,0,PW,PH);g.beginPath();g.rect(0,0,PW,PH);fillDots(g,'rgba(234,42,42,.28)',13,2.8);if(h)focus(g,PW,PH,heli(t)[0],heli(t)[1],W,46,Math.floor(t*14)%6,.32);
     g.fillStyle='#7a3b2e';poly(g,[[-10,PH+10],[-10,540],[60,540],[60,510],[130,510],[130,560],[250,560],[250,530],[330,530],[330,570],[PW+10,570],[PW+10,PH+10]]);ink(g,'#a34a35',6);
     const[hx,hy]=heli(t);g.save();g.translate(hx+(h?rnd(-6,6):0),hy+(h?eIn(k*.8)*260:0));g.rotate(h?k*.9:Math.sin(t*2)*.05);limb(g,[[60,-6],[140,-26]],14,'#4b4468',5);circ(g,144,-28,17);ink(g,Y,5);ell(g,0,0,78,50);ink(g,'#5b5380',6);g.beginPath();g.arc(-22,-4,40,1.6,5.1);g.closePath();ink(g,'#bfeaff',5);g.save();g.translate(-16,66);bean(g,{x:0,y:0,s:.72,f:-1,t,boss:1,face:h?'wow':'',a:[1.9,2.9,-.8,.5],man:!h&&d.ep!==1});if(!h&&d.ep===1)cat(g,-34,8,.5,t,'wow');g.restore();limb(g,[[-50,62],[50,62]],7,'#4b4468',4);limb(g,[[0,-50],[0,-66]],8,'#4b4468',4);g.beginPath();ell(g,0,-70,130*Math.abs(Math.cos(t*30))+20,7);ink(g,'#ddd',4);text(g,'豆',38,4,30,F,'#fff');g.restore();
     const A=aim(),pw=d.i===5&&drag?A.p:0,rel=d.shot||h,S0=[150,452];yone(g,{x:118,y:566,s:1.12,t,lean:-.1-pw*.12,aF:[2.0,2.2],aB:rel?[-.4,.6]:[1.2-pw*1.5,1.9-pw*.8],lF:[.6,.05],lB:[-.6,-.6],face:rel?'gum':'yell',cape:-2,cl:95});
     // ゴムと 入れ歯
     const f1=[196,418],f2=[206,470];if(!rel){const tx=lerp(210,S0[0],.4)-Math.cos(A.a)*pw*78,ty=444-Math.sin(A.a)*pw*78;g.lineCap='round';for(const[c,w]of[[K,13],[R,6]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...f1);g.lineTo(tx,ty);g.lineTo(...f2);g.stroke()}teeth(g,tx+8,ty,.92,.3+pw*.5+Math.sin(t*20)*.1*pw,A.a);if(pw>.15){for(let i=1;i<9;i++){const r=40+i*34;g.fillStyle=W;circ(g,tx+Math.cos(A.a)*r,ty+Math.sin(A.a)*r,7.5-i*.55);ink(g,W,2.5)}}}
     if(d.shot&&!h){const s=d.shot;for(let i=1;i<5;i++){circ(g,s.x-s.vx*.016*i*1.6,s.y-s.vy*.016*i*1.6,18-i*3);ink(g,W,4)}teeth(g,s.x,s.y,1.15,Math.abs(Math.sin(t*26))*1.1,Math.atan2(s.vy,s.vx))}
     if(h){teeth(g,hx-26,hy-6+eIn(k*.8)*260,1.7,Math.abs(Math.sin(t*22))*.7,.2);const m=clamp(k*1.1);loot(g,lerp(hx-30,150,m),lerp(hy+30,400,m)-Math.sin(m*Math.PI)*110,1.2);sfx(g,'ガブーッ！！',PW/2,470,86,Y,-.1,eElas(k*1.6))}
     else if(pt<2.2&&ph==='act')say(g,['にげられると\n思うな よ！','タマー！ いま\n助けるぞ！','これで\nさいごじゃ！'][d.ep],150,226,28,135,335,eBack(pt*4),1)},
   (g,t,ph,pt)=>{ // オチ（よこ長）
     const w=PG-GAP*2,h=330,T=ph==='in'?0:ph==='act'?pt:9,q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ff8a4d');q.addColorStop(1,'#ffe38a');g.fillStyle=q;g.fillRect(0,0,w,h);circ(g,690,210,110);g.fillStyle='#fff3b8';g.fill();g.beginPath();g.rect(0,0,w,h);fillDots(g,'rgba(234,42,42,.22)',13,2.6);
     poly(g,[[-10,h+10],[-10,250],[w+10,250],[w+10,h+10]]);ink(g,'#5c7fa8',6);for(let i=0;i<14;i++){g.beginPath();g.arc(i*74,250,37,0,Math.PI);ink(g,'#7ba0c8',5)}
     const x=430+T*34,y=70+Math.sin(T*3)*14;if(T>.4){bean(g,{x:x+110,y:y+60,s:.62,boss:1,run:1,t,rot:.2,l:[Math.sin(t*22),-Math.sin(t*22)],a:[2.6,2.9,-2.6,-2.9],face:'wow'});teeth(g,x+42,y+10,.8,Math.abs(Math.sin(t*22)),.1)}
     yone(g,{x:330,y:330,s:1.32,t:t*.15,lean:.02,aF:[1.0,2.1],aB:[.5,1.7],lF:[1.45,.2],lB:[1.2,.1],hip:-40,face:T<1.7?'sm':T<3?'o':'gum',cape:-2.6,cl:80});if(T<9.5)manju(g,438,196+(T>1.2&&T<1.7?-8:0),1.1);
     if(T<1.6)say(g,'いただきまーす！',150,70,34,270,130,eBack(T*4));else if(T<3)say(g,'…………あ。',160,80,36,270,130,eBack((T-1.6)*5));else{say(g,'歯が なひ…\nふがふが',150,86,38,270,140,eBack((T-3)*4));}
     if(T>3.4)cap(g,'つづく',470,h-62,30,W)},
   (g,t,ph,pt)=>{ // アジトの 前
     const T=ph==='in'?0:ph==='act'?pt:9,hot=T>2.4,fl=Math.sin(t*3.1)>.93;const q=g.createLinearGradient(0,0,0,PH);q.addColorStop(0,fl?'#e6dcff':'#2a1f52');q.addColorStop(1,'#7a4fb0');g.fillStyle=q;g.fillRect(0,0,PW,PH);if(hot)focus(g,PW,PH,230,470,'#c9b2ff',44,Math.floor(t*12)%5,.35);g.beginPath();g.rect(0,0,PW,PH);fillDots(g,'rgba(255,255,255,.1)',13,2.8);circ(g,370,90,44);ink(g,Y,5);
     // 豆の 形の とりで
     g.save();g.translate(228,330);g.beginPath();g.moveTo(-170,90);g.bezierCurveTo(-200,-120,-90,-190,20,-180);g.bezierCurveTo(170,-170,200,-40,160,90);g.closePath();ink(g,'#1d1823',7);g.strokeStyle='#8d84b8';g.lineWidth=9;g.lineCap='round';g.beginPath();g.arc(-10,-20,130,3.5,4.4);g.stroke();for(const e of[-52,52]){ell(g,e,-58,30,24);ink(g,hot?R:Y,6);ell(g,e,-54,8,14);g.fillStyle=K;g.fill()}rr(g,-52,4,104,90,10);ink(g,'#4b4468',6);for(let i=0;i<5;i++)poly(g,[[-52+i*21,4],[-31+i*21,4],[-41+i*21,24]]),ink(g,W,3);text(g,'豆',0,64,40,F,Y);g.restore();
     poly(g,[[-10,PH+10],[-10,430],[PW+10,418],[PW+10,PH+10]]);ink(g,'#4a3a78',6);poly(g,[[180,424],[276,422],[360,PH+10],[90,PH+10]]);g.fillStyle='#6b57a0';g.fill();
     for(const[x,y,s]of[[60,452,.62],[398,448,.62]])bean(g,{x,y,s,f:x<200?1:-1,t,a:[1.2,2.4,-.6,.4],face:hot?'wow':''});
     yone(g,{x:228,y:640,s:1.5,t:t*.5,lean:.04,aF:hot?[1.6,2.1]:[.4,1.2],aB:[-.8,.6],lF:[.4,.05],lB:[-.35,-.2],face:hot?'yell':'grr',btB:hot?-.4:-1.1,cape:-1.9+Math.sin(t*4)*.05,cl:140});
     if(T<2.4)cap(g,'ついに 見つけた！ 団の アジト',22,24,25);else say(g,'たのもーーう！！',PW*.5,86,44,250,270,eElas((T-2.4)*1.4),1)},
   (g,t,ph,pt)=>{ // タマ おかえり（よこ長）
     const w=PG-GAP*2,h=330,T=ph==='in'?0:ph==='act'?pt:9,q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#bfe9ff');q.addColorStop(1,'#fff3d0');g.fillStyle=q;g.fillRect(0,0,w,h);g.beginPath();g.rect(0,0,w,h);fillDots(g,'rgba(24,165,228,.18)',13,2.6);
     poly(g,[[-10,h+10],[-10,250],[w+10,250],[w+10,h+10]]);ink(g,'#d58a55',6);for(let i=0;i<7;i++){g.fillStyle='#b8683a';g.fillRect(i*150,252,5,90)}
     yone(g,{x:330,y:330,s:1.32,t:t*.15,lean:.02,aF:[1.0,2.1],aB:[.5,1.7],lF:[1.45,.2],lB:[1.2,.1],hip:-40,face:T<2?'sm':'o',cape:-2.6,cl:80});cat(g,590,300,1.35,t,T>2?'':'wow');if(T<9.5&&T>1.8)manju(g,590,222,.95);
     if(T<1.8)say(g,'タマ、おかえり！',150,70,34,270,130,eBack(T*4));else say(g,'……それは\nわしの おやつ',462,86,34,385,170,eBack((T-1.8)*4));if(T>1.8)say(g,'もぐ もぐ',770,90,34,650,190,eBack((T-2.2)*4));if(T>3.4)cap(g,'つづく',790,h-62,30,W)},
   (g,t,ph,pt)=>{ // まめロボ：あいてる 方へ
     const h=ph==='hit',k=h?pt:0;g.fillStyle=h?Y:'#58c7d8';g.fillRect(0,0,PW,PH);focus(g,PW,PH,228,230,h?R:'#d9f6ff',h?52:36,Math.floor(t*12)%6,h?.2:.4);g.beginPath();g.rect(0,0,PW,PH);fillDots(g,'rgba(20,60,120,.22)',13,2.8);
     g.beginPath();g.rect(-9,500,PW+18,PH);ink(g,'#5b5380',6);for(let i=0;i<5;i++){g.fillStyle='#463f66';g.fillRect(i*100+20,512,60,10)}
     const cur=d.i===9&&d.fs&&d.fs.length?d.fs[d.fs.length-1]:null,u=cur?cur.t/cur.T:0;
     g.save();g.translate(228+(h?rnd(-8,8):Math.sin(t*2)*5),250);g.rotate(h?.2+k*.3:Math.sin(t*2)*.02);
     rr(g,-118,-60,236,220,46);ink(g,'#4b4468',8);rr(g,-70,-10,140,104,20);ink(g,'#2c2738',6);text(g,'豆',0,46,86,F,h?'#fff':Y);for(const e of[-88,88]){circ(g,e,110,12);ink(g,R,4)}ell(g,0,-62,92,26);ink(g,'#8d84b8',6);
     bean(g,{x:0,y:-26,s:.95,t,boss:1,f:-1,face:h?'wow':'',a:[2.2,2.9,-2.2,-2.9],l:[.05,-.05]});ell(g,0,-52,94,17);ink(g,'#6a6096',5);g.restore();
     // うで：0=左 1=右
     for(const s of[0,1]){const on=cur&&cur.s===s&&!cur.gone,q=on?(u<.72?-eOut(u/.72)*.35:lerp(-.35,1,eIn((u-.72)/.28))):cur&&cur.s===s&&cur.gone?1-eOut(cur.gt*2.2):0;const bx=s?380:76,y0=235,y=h?y0-60:lerp(y0,515,clamp(q))+Math.min(0,q)*160;for(const[c,w2]of[[K,34],['#6a6096',22]]){g.strokeStyle=c;g.lineWidth=w2;g.lineCap='round';g.beginPath();g.moveTo(s?336:120,240);g.quadraticCurveTo(s?430:26,(240+y)/2-20,bx,y);g.stroke()}rr(g,bx-56,y-46,112,88,26);ink(g,h?'#8d84b8':on&&u>.3?R:'#8d84b8',7);for(let i=0;i<3;i++){g.strokeStyle=K;g.lineWidth=4;g.beginPath();g.moveTo(bx-26+i*26,y+6);g.lineTo(bx-26+i*26,y+38);g.stroke()}
       if(on&&u<.95){g.globalAlpha=.3+.4*u;ell(g,bx+(s?-14:14),575,40+50*u,10+12*u);g.fillStyle=K;g.fill();g.globalAlpha=1;sfx(g,'！',bx+(s?-14:14),430,70+Math.sin(t*30)*6,Y,0,1,R)}}
     const x=lerp(112,344,d.i===9?d.yx:.0),o=d.miss>0;if(h){const e=eOut(k*2.2);yone(g,{x:lerp(112,215,e),y:lerp(612,430,e),s:1.35,t,lean:.35,aF:[1.9,2],aB:[1.4,1.6],lF:[1,-.3],lB:[-.9,-1.1],face:'yell',bt:1.9,cape:-1.8,cl:150})}else yone(g,{x,y:618,s:o?1.15:1.3,t,lean:.02,f:d.side?-1:1,aF:o?[2.4,2.8]:[1.1,1.6],aB:o?[-2.4,-2.8]:[-.8,-.2],lF:[.4,.05],lB:[-.4,-.2],face:o?'sad':'grr',btB:-.7,cape:-1.9,cl:100});
     if(h){boom(g,228,240,215,clamp(k*.9,.02,.55),4);sfx(g,'バッゴォーン！！',PW/2,520,68,W,-.08,eElas(k*1.6),R)}else if(pt<1.1&&ph==='act')say(g,'まめロボ しゅつげき！',PW/2,66,30,250,190,eBack(pt*4))},
   (g,t,ph,pt)=>{ // みんなで おやつ（よこ長）
     const w=PG-GAP*2,h=330,T=ph==='in'?0:ph==='act'?pt:9,q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ff8a4d');q.addColorStop(1,'#ffe38a');g.fillStyle=q;g.fillRect(0,0,w,h);circ(g,470,190,120);g.fillStyle='#fff3b8';g.fill();g.beginPath();g.rect(0,0,w,h);fillDots(g,'rgba(234,42,42,.22)',13,2.6);poly(g,[[-10,h+10],[-10,250],[w+10,250],[w+10,h+10]]);ink(g,'#5c7fa8',6);for(let i=0;i<14;i++){g.beginPath();g.arc(i*74,250,37,0,Math.PI);ink(g,'#7ba0c8',5)}
     yone(g,{x:250,y:330,s:1.32,t:t*.15,lean:.02,aF:[1.0,2.1],aB:[.5,1.7],lF:[1.45,.2],lB:[1.2,.1],hip:-40,face:'sm',cape:-2.6,cl:80});cat(g,400,318,.95,t);const ea=T>2.2;[[520,1.0],[655,1.25],[790,1.0],[890,.9]].forEach(([x,s],i)=>{bean(g,{x,y:322+(ea?-Math.abs(Math.sin(t*6+i))*6:0),s:s*.92,f:-1,t,boss:i===1,hd:ea?.06:.16,face:'',a:ea?[1.3,2.9,-.3,.2]:[.3,.5,-.3,-.1],man:ea})});
     if(T<2.2)say(g,'はらが へったら\nそう 言わんか！',150,84,33,215,140,eBack(T*4));else{say(g,'みんなで たべると\nうまいのう',480,72,31,330,150,eBack((T-2.2)*4));say(g,'おかわり！',780,62,34,670,130,eBack((T-2.8)*4))}if(T>3.6)cap(g,'おわり',800,h-62,30,W)}];
  const heli=t=>[318+Math.sin(t*(1.1+d.ep*.35))*(46+d.ep*12),170+Math.sin(t*(1.7+d.ep*.3))*(44+d.ep*12)];
  const aim=()=>{if(!drag)return{a:-1,p:0};const dx=drag.x0-drag.x,dy=drag.y0-drag.y,l=hyp(dx,dy);return{a:l<4?-1:Math.atan2(dy,dx),p:clamp(l/105)}};
  const drawPanel=(g,i,t,ph,pt)=>{const[x,y,w,h]=RECT(i),s=SL[i];g.save();g.translate(x,y);const P=[[0,s[0]],[w,s[1]],[w,h+s[2]],[0,h+s[3]]];poly(g,P);g.save();g.clip();pan[kd(i)](g,t,ph,pt);
    if(i===d.s&&d.mode==='play')for(const q of hitS)sfx(g,q.s,q.x,q.y,q.sz,q.c,q.rot,eElas(q.t*2.4)*(q.t>.45?Math.max(0,1-(q.t-.45)*6):1));g.restore();poly(g,P);ink(g,0,9);g.restore()};
  const snap=i=>{const[x,y,w,h]=RECT(i);const o=d.i,ki=kd(i),pt=[9,.5,.42,.4,.55,.55,9,9,9,.5,9][ki];fin[i]=sprite(w+30,h+30,c=>{c.translate(15-x,15-y);d.i=-1;d.bat=0;d.miss=0;d.ang=2;drawPanel(c,i,1.37,STORY[ki]?'act':'hit',pt);d.i=o},.75)};
  const PR=['','右へ はらえ！','れんだ しろ！','かさなったら タップ！','ぐるぐる まわせ！','ひっぱって はなせ！','','','','あいてる 方へ にげろ！',''];
  const icon=(g,i,x,y,t)=>{const hand=(hx,hy,p)=>{g.save();g.translate(hx,hy);g.scale(p?.9:1,p?.9:1);g.rotate(-.35);rr(g,-9,-4,18,44,9);ink(g,W,4);rr(g,-17,24,42,34,13);ink(g,W,4);g.fillStyle=W;g.fillRect(-7,18,14,20);if(p){g.strokeStyle=Y;g.lineWidth=4;for(let a=-2.6;a<0;a+=.65){g.beginPath();g.moveTo(Math.cos(a)*16,Math.sin(a)*16);g.lineTo(Math.cos(a)*26,Math.sin(a)*26);g.stroke()}}g.restore()};
    if(i===1){const k=(t*1.3)%1;g.strokeStyle=Y;g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(x-46,y);g.lineTo(x-46+76*eOut(k),y);g.stroke();hand(x-46+76*eOut(k),y,1)}
    if(i===2)hand(x,y,Math.sin(t*22)>0);if(i===3){const k=(t*1.1)%1;circ(g,x,y,14);g.lineWidth=4;g.strokeStyle=R;g.stroke();circ(g,x,y,14+(1-Math.min(1,k*1.4))*26);g.strokeStyle='#fff';g.lineWidth=5;g.stroke();hand(x,y+6,k>.68&&k<.9)}
    if(i===4){const a=t*7;g.strokeStyle=Y;g.lineWidth=8;g.beginPath();g.arc(x,y,28,a-4,a);g.stroke();hand(x+Math.cos(a)*28,y+Math.sin(a)*28,1)}
    if(i===9){const s=Math.sin(t*4)>0?1:-1;for(const q of[-1,1]){rr(g,x+q*27-22,y-24,44,46,8);g.lineWidth=4;g.strokeStyle=q===s?Y:'#776f92';g.stroke()}hand(x+s*27,y,1)}
    if(i===5){const k=(t*.8)%1,u=k<.7?eOut(k/.7):0;g.strokeStyle=Y;g.lineWidth=7;g.setLineDash([9,8]);g.beginPath();g.moveTo(x+38,y-24);g.lineTo(x+38-u*72,y-24+u*48);g.stroke();g.setLineDash([]);hand(x+38-u*72,y-24+u*48,k<.7)}};
  const api={dbg:d,resize(h){H=h},
   update(dt){d.t+=dt;d.mt+=dt;music&&music.update();shake*=Math.exp(-7*dt);flash=Math.max(0,flash-dt*3.5);for(const q of hitS)q.t+=dt;if(d.mode!=='play')return;
    d.pt+=dt;const i=d.i;if(d.bat>0)d.bat=Math.max(0,d.bat-dt*(i===2?8:3.2));if(d.miss>0)d.miss-=dt;
    if(d.ph==='in'){if(d.pt>.42){d.ph='act';d.pt=0;if(i===0)au.tone({type:'triangle',f:880,d:.3,v:.08,rev:.4})}return}
    if(d.ph==='hit'){if(i===4)d.ang+=dt*22;if(d.pt>1.35){snap(d.s);go(d.s+1)}return}
    if(d.ph==='miss'){if(d.pt>1.25){if(d.life>0)go(d.s);else{d.mode='over';d.mt=0;music.stop();[64,60,57,52].forEach((q,k)=>au.tone({type:'square',f:mtof(q),t:au.now+k*.16,d:.14,r:.1,v:.1,lp:1500}))}}return}
    tm=d.pt;
    if(i===0){const p=d.pt;for(const[q,f]of[[1.4,()=>swish(1.3)],[2.7,()=>{shake=1;flash=.6;boomS();stab([64,67,70,76],au.now,.14)}]])if(p>=q&&p-dt<q)f();if(p>4.4){snap(d.s);go(d.s+1)}}
    if(i===7){const p=d.pt;if(p>=2.4&&p-dt<2.4){shake=1;flash=.6;boomS();stab([64,67,70,76],au.now,.14)}if(p>4.4){snap(d.s);go(d.s+1)}}
    if(i===1&&d.pt>LIM[1])fail();
    if(i===2&&d.pt>LIM[2])fail();
    if(i===3){const b=d.balls;for(const q of b){if(q.hit){q.ht+=dt;if(q.ht>=.38&&q.ht-dt<.38){boomS();shake=.7}}else if(!q.gone){q.t+=dt;if(q.t>q.T*1.13){q.gone=1;d.miss=1;boomS();shake=.9;flash=.4;addHit('ボンッ！',200,360,80,'#fff',.1)}}}
      const lst=b[b.length-1];if(b.filter(q=>q.gone).length>L.ng){if(lst.gone&&(lst.gt=(lst.gt||0)+dt)>.5)fail()}else if(b.length<L.T.length){if(!lst&&d.pt>.7||lst&&((lst.hit&&lst.ht>.75)||(lst.gone&&(lst.gt=(lst.gt||0)+dt)>.8)))(b.push({id:b.length,t:0,T:L.T[b.length]}),swish(.8))}else if((lst.hit&&lst.ht>.42)||(lst.gone&&(lst.gt=(lst.gt||0)+dt)>.8)){clear(3-b.filter(q=>q.gone).length)}}
    if(i===4){d.sv*=Math.exp(-2.2*dt);d.ang+=Math.max(1,d.sv)*dt*1.1;d.spin+=d.sv*dt*.0;if(Math.floor(d.spin/TAU)!==d.wh){d.wh=Math.floor(d.spin/TAU);if(d.wh>0){swish(.6+d.wh*.18);shake=.2+d.wh*.08}}if(d.spin>TAU*L.turn)clear(d.pt<3.6?3:d.pt<5?2:1);else if(d.pt>LIM[4])fail()}
    if(i===9){d.yx+=(d.side-d.yx)*Math.min(1,dt*16);const f=d.fs,c=f[f.length-1];if(!c&&d.pt>1||c&&c.gone&&c.gt>.55){if(f.length<5&&d.bad<2)f.push({t:0,T:L.fi[f.length],s:Math.random()<.8?d.side:1-d.side}),swish(.6);else if(d.bad<2)clear(3-d.bad)}if(c){if(!c.gone){c.t+=dt;if(c.t>=c.T){c.gone=1;c.gt=0;boomS();shake=.8;if(Math.abs(d.yx-c.s)<.5){d.bad++;c.x=1;d.miss=.8;flash=.35;addHit('ペシャッ！',c.s?330:125,430,66,'#fff',.1);if(d.bad>=2)fail()}else addHit('スカッ',c.s?330:125,440,52,C,.1)}}else c.gt+=dt}}
    if(i===5){const s=d.shot;if(s){s.t+=dt;const[hx,hy]=heli(d.t),dx=hx-s.x,dy=hy-s.y,l=hyp(dx,dy),sp=560;s.home=Math.min(1,s.home+dt*(d.tries>1?L.hm:.9));if(l<230||d.tries>1){s.vx+=(dx/l*sp-s.vx)*Math.min(1,dt*7*s.home);s.vy+=(dy/l*sp-s.vy)*Math.min(1,dt*7*s.home)}s.x+=s.vx*dt;s.y+=s.vy*dt;if(Math.floor(s.t*12)!==Math.floor((s.t-dt)*12))au.tone({type:'square',f:1900,to:900,d:.02,v:.1});if(l<64)clear(4-d.tries);else if(s.x>560||s.y<-90||s.x<-90||s.y>720){if(d.tries>=3){d.shot=null;fail()}else{d.shot=null;addHit('スカッ',300,330,64,'#fff',.1)}}}
      else if(d.pt>LIM[5]&&!s)fail()}
    if(i===6||i===8||i===10){const p=d.pt;if(p>=1.6&&p-dt<1.6){music.stop();au.tone({type:'triangle',f:300,to:180,d:.5,v:.16})}if(i===6&&p>=3&&p-dt<3){au.tone({type:'sawtooth',f:200,to:90,d:.7,v:.12,lp:700,vib:12});au.tone({f:523,t:au.now+.9,d:.12,v:.14});au.tone({f:392,t:au.now+1.05,d:.3,v:.14})}if(p>5.2){snap(6);d.mode='end';d.mt=0;if(d.ep===2)shell.finish(stars());else shell.save({st:d.ep+1,m:d.mis});stab([64,68,71,76,80],au.now+.5,.1);boomS()}}
   },
   draw(g){
    if(d.mode==='title'){ // 表紙
     g.fillStyle=Y;g.fillRect(0,0,390,H);focus(g,390,H,195,H*.55,'#ff9500',40,2,.35);g.beginPath();g.rect(0,H*.35,390,H);fillDots(g,'rgba(234,42,42,.3)',12,2.6);const k=Math.sin(d.t*3.4);
     bean(g,{x:62,y:H*.72,s:.8,rot:-.5,t:d.t,face:'x',a:[2.2,2.8,-2.2,-2.8],l:[.6,-.6]});bean(g,{x:338,y:H*.69,s:.75,rot:.6,f:-1,t:d.t,face:'x',a:[2.2,2.8,-2.2,-2.8],l:[.6,-.6]});
     yone(g,{x:180,y:H*.79+k*2,s:H>680?1.72:1.4,t:d.t*.5,lean:.1,aF:[1.5+k*.05,2.0],aB:[-2.2-k*.05,-2.9],lF:[.75,-.05],lB:[-.65,-.65],face:'yell',btB:-.1-k*.07,cape:-1.95+k*.03,cl:135});
     g.fillStyle=R;poly(g,[[0,0],[390,0],[390,H*.205],[0,H*.235]]);ink(g,R,5);sfx(g,'げきれつ！',218,H*.05+4,34,Y,-.03);sfx(g,'ヨネばあちゃん',195,H*.145,50,W,-.03);
     g.save();g.translate(340,H*.275);g.rotate(.12);burst(g,0,0,32,42,14,2);ink(g,W,3.5);lines(g,'全部で\n3話',0,-9,15,18,F,K);g.restore();
     rr(g,22,H-126,346,104,4);ink(g,W,4);lines(g,d.ep?`第${d.ep+1}話  ${EP[d.ep].n}\nコマの中で 指を はらう、たたく、まわす。`:'とられた まんじゅうは とりかえす！\nコマの中で 指を はらう、たたく、まわす。',195,H-104,15.5,25,F,K);text(g,'さわって 読みはじめる',195,H-44,17,F,Math.sin(d.t*6)>-.3?R:'#ffb3b3');return}
    const end=d.mode==='end';const ek=end?smooth(d.mt*1.6):0;
    const[x,y,w,h]=RECT(Math.min(6,d.s)),s1=Math.min(370/w,(H-190)/h),c1={x:x+w/2,y:y+h/2,s:s1,cy:Math.max(56+h*s1/2,(H-130)/2+10)};if(d.s===6){c1.s=374/640;c1.x=x+308+(d.i===6?0:smooth((d.pt-1.7)/.9)*324);c1.cy=H*.54}
    const s2=Math.min(366/PG,(H-236)/PGH),c2={x:PG/2,y:PGH/2,s:s2,cy:50+PGH*s2/2};
    const tg=end?c2:c1,kk=1-Math.exp(-(end?6:13)*Math.min(.5,d.t-(cam.t||0)));cam.t=d.t;cam.x=lerp(cam.x,tg.x,kk);cam.y=lerp(cam.y,tg.y,kk);cam.s=lerp(cam.s,tg.s,kk);cam.cy=cam.cy===undefined?H/2:lerp(cam.cy,tg.cy,kk);
    g.fillStyle='#2b2140';g.fillRect(0,0,390,H);g.beginPath();g.rect(0,0,390,H);fillDots(g,'rgba(255,255,255,.06)',14,3);
    g.save();g.translate(195+rnd(-1,1)*shake*9,cam.cy+rnd(-1,1)*shake*9);if(end)g.rotate(-.025*ek);g.scale(cam.s,cam.s);g.translate(-cam.x,-cam.y);g.fillStyle=W;g.fillRect(0,0,PG,PGH);
    for(let i=0;i<7;i++){if(fin[i]){const r=RECT(i);g.drawImage(fin[i],r[0]-15,r[1]-15,fin[i].lw,fin[i].lh)}else if(i===d.s)drawPanel(g,i,d.t,d.ph==='miss'?'act':d.ph,d.ph==='miss'?d.mp:d.pt);else{const r=RECT(i);g.beginPath();g.rect(...r);g.fillStyle='#ece6d6';g.fill();g.lineWidth=7;g.strokeStyle='#cfc6b2';g.stroke();text(g,'？',r[0]+r[2]/2,r[1]+r[3]/2,150,F,'#d8cfba')}}g.restore();
    if(flash>0){g.fillStyle=`rgba(255,255,255,${flash})`;g.fillRect(0,0,390,H)}
    if(!end&&d.ph==='act'&&PR[d.i]){const i=d.i,yb=Math.min(H-118,cam.cy+h*cam.s/2+16),k=eBack(d.pt*5);g.save();g.translate((1-k)*390,0);poly(g,[[-6,yb+8],[396,yb],[396,H+5],[-6,H+5]]);ink(g,K,4);icon(g,i,64,yb+(H-yb)/2-8,d.t);const mx=254,my=yb+(H-yb)/2;text(g,PR[i],mx,my-12,i===3||i===5||i===9?21.5:26,F,Y);
      let p=0;if(i===2)p=d.n/L.n;if(i===4)p=d.spin/(TAU*L.turn);const dot=i===3||i===9;if(i===1||i===5||dot){if(dot){const nn=i===3?L.T.length:5;for(let q=0;q<nn;q++){const b=(i===3?d.balls:d.fs)[q];circ(g,mx-(nn-1)*15+q*30,my+22,10);ink(g,b&&(i===3?b.hit:b.gone&&!b.x)?Y:b&&b.gone?'#665':'#3a3350',3);g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}}else p=1-d.pt/LIM[i]}
      if(i===2||i===4){const u=1-d.pt/LIM[i];g.fillStyle='#3a3350';g.fillRect(mx-108,my+36,216,7);g.fillStyle=u<.3?R:C;g.fillRect(mx-108,my+36,216*clamp(u),7)}
      if(!dot){rr(g,mx-108,my+12,216,18,3);g.fillStyle='#3a3350';g.fill();if(p>0){rr(g,mx-108,my+12,Math.max(6,216*clamp(p)),18,3);g.fillStyle=i===1||i===5?C:R;g.fill()}rr(g,mx-108,my+12,216,18,3);g.lineWidth=3;g.strokeStyle='#fff';g.stroke()}g.restore()}
    if(d.mode==='play'||d.mode==='over'){ // のこりの まんじゅうと 話の 番号
      sfx(g,`第${d.ep+1}話`,82,27,20,Y,0);for(let i=0;i<3;i++){const on=i<d.life,bl=d.ph==='miss'&&i===d.life;g.save();g.globalAlpha=on?1:bl?Math.max(.18,1-d.pt*1.2):.18;manju(g,300+i*33,27-(bl?Math.sin(Math.min(1,d.pt)*Math.PI)*14:0),.52);g.restore()}}
    if(d.mode==='play'&&d.s===0&&d.ph!=='miss'){const a=Math.min(1,d.mt*3)*clamp((2.2-d.mt)*3);if(a>0){g.save();g.globalAlpha=a;sfx(g,EP[d.ep].n,195,H-70,30,Y,-.03,1,R);g.restore()}}
    if(d.ph==='miss'&&d.mode==='play')sfx(g,'しまった！',195,H-72,46,C,-.05,eElas(d.pt*1.8),K);
    if(d.mode==='over'){const a=eOut(d.mt*2);g.fillStyle=`rgba(20,12,40,${.72*a})`;g.fillRect(0,0,390,H);g.save();g.globalAlpha=a;yone(g,{x:200,y:H*.55,s:1.35,t:d.t*.3,lean:.25,aF:[.4,.5],aB:[-.3,-.2],lF:[.3,.05],lB:[-.3,-.2],face:'sad',cape:-3,cl:80});sfx(g,'こしが…！',195,H*.17,56,W,-.05,eElas(d.mt*1.3),K);text(g,`第${d.ep+1}話の はじめから`,195,H-176,17,F,Y);rb.draw(g,H-150,a);g.restore()}
    if(!end&&d.ph==='hit'){const k=eElas(d.pt*1.6-.35);const s=['','まあまあ','すごい！','げきれつ！！'][res];sfx(g,s,195,H-72,res===3?54:44,res===3?Y:W,-.05,k,res===3?R:K)}
    if(end){const a=clamp(d.mt*2-.8),st=d.score.reduce((q,v)=>q+v,0);if(a>0){g.save();g.globalAlpha=a;const yy=H-172;const last=d.ep===2,ns=stars(),nm=last?['','げんきな ばあちゃん！','つよい ばあちゃん！','でんせつの ばあちゃん！'][ns]:`第${d.ep+1}話 クリア！`;sfx(g,nm,195,yy+4,29,Y,-.03,1,R);if(last)for(let i=0;i<3;i++){burst(g,195+(i-1)*40,yy+33,8,17,5,1,-Math.PI/2);ink(g,i<ns?Y:'#4a3f66',2.5)}else for(let i=0;i<15;i++){burst(g,195-126+i*18,yy+34,3.4,8,5,1,-Math.PI/2);ink(g,i<st?Y:'#4a3f66',1.6)}g.restore();(last?eb:nb).draw(g,H-122,a)}}
   },
   down(x,y){if(d.mode==='title'){start();return}if(d.mode==='end'){if(d.mt>.8)(d.ep===2?eb:nb).hit(x,y);return}if(d.mode==='over'){if(d.mt>.7)rb.hit(x,y);return}
    if(d.i===0&&d.ph==='act'&&d.pt>.8&&d.pt<2.6){d.pt=2.68;return}
    if(d.i===7&&d.ph==='act'&&d.pt>.8&&d.pt<2.3){d.pt=2.38;return}
    if(d.ph!=='act')return;drag={x0:x,y0:y,x,y,t:d.t};lastA=null;const i=d.i;
    if(i===2){d.n++;d.bat=1;whack(rnd(.8,1.3));shake=Math.max(shake,.35);addHit(pick(['バシッ','ベシッ','ドスッ','パァン','ボカッ']),rnd(200,400),rnd(190,470),rnd(46,70),pick([Y,W,C]),rnd(-.4,.4));if(d.n>=L.n)clear(d.pt<L.lim[2]*.5?3:d.pt<L.lim[2]*.75?2:1)}
    if(i===9){const q=x>195?1:0;if(q!==d.side){d.side=q;swish(1.5)}}
    if(i===3&&d.bat<.35){d.bat=1;swish(1.2);const b=d.balls.find(q=>!q.hit&&!q.gone);if(b){const e=Math.abs(b.t/b.T-1)*b.T;if(e<.17){b.hit=1;b.ht=0;whack(1.5);au.tone({type:'square',f:1500,to:2300,d:.12,v:.13});shake=.6;flash=.35;addHit(e<.07?'カキーン！':'カン！',230,240,e<.07?80:60,Y,-.15)}}}},
   move(x,y){if(!drag||d.ph!=='act'||d.mode!=='play')return;drag.x=x;drag.y=y;const i=d.i;
    if(i===1&&x-drag.x0>85&&Math.abs(y-drag.y0)<130){const v=(x-drag.x0)/Math.max(.02,d.t-drag.t);swish(1);clear(v>420?3:v>200?2:1)}
    if(i===4){drag.cx=drag.cx===undefined?x:drag.cx;drag.cy=drag.cy===undefined?y:drag.cy;const pq=drag.pts||(drag.pts=[]);pq.push([x,y]);if(pq.length>26)pq.shift();let mx=0,my=0;for(const q of pq){mx+=q[0];my+=q[1]}mx/=pq.length;my/=pq.length;const a=Math.atan2(y-my,x-mx);if(lastA!==null&&hyp(x-mx,y-my)>14){const q=Math.abs(angd(lastA,a));if(q<1.6){d.spin+=q;d.sv=Math.min(26,d.sv+q*2.6)}}lastA=a}},
   up(){if(d.i===5&&d.ph==='act'&&drag&&!d.shot){const A=aim();if(A.p>.3&&d.pt>.2){d.tries++;const v=480+A.p*260;d.shot={x:190,y:440,vx:Math.cos(A.a)*v,vy:Math.sin(A.a)*v,t:0,home:0};swish(1.4);au.tone({type:'square',f:180,to:700,d:.12,v:.15});shake=.4}}drag=null;lastA=null},
   stop(){music&&music.stop()}};
  return api}
};
return def;
};
