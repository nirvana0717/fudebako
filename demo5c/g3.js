// 3. とつげき！カタツムリきし：中世の 絵本の 中で、カタツムリに のって いっきうち。
'use strict';
{
const F='Deco',K='#3b2313',PA='#efdfb6',LA='#2c4c9e',LA2='#4a72c4',VE='#c93f28',GN='#5f8038',GN2='#86a34a',GO='#d8a21d',GO2='#f7dc78',CR='#fbf3dc',PK='#e0a08e',BR='#a86a35';
const ink=(g,path,fill,lw=2.4)=>{path();if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=K;g.lineJoin='round';g.lineCap='round';g.stroke()}};
const stroke=(g,pts,lw=2,c=K)=>{g.beginPath();pts.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0],p[1]));g.lineWidth=lw;g.strokeStyle=c;g.lineCap='round';g.lineJoin='round';g.stroke()};
// ペンの 細い かげ線
const hatch=(g,path,ang=.8,sp=5,c='rgba(59,35,19,.28)',R=90)=>{g.save();path();g.clip();g.rotate(ang);g.beginPath();for(let i=-R;i<R;i+=sp){g.moveTo(-R,i);g.lineTo(R,i)}g.lineWidth=1;g.strokeStyle=c;g.stroke();g.restore()};
const gold=(g,x0,x1,t)=>{const k=((t*.35)%1.6)-.3,q=g.createLinearGradient(x0,0,x1,(x1-x0)*.4);q.addColorStop(0,GO);q.addColorStop(clamp(k-.12),GO);q.addColorStop(clamp(k),'#fff3b8');q.addColorStop(clamp(k+.12),GO);q.addColorStop(1,'#c98e16');return q};
let S=null;const spr=()=>S||(S={
 paper:sprite(390,880,g=>{const R=rng(4);g.fillStyle=PA;g.fillRect(0,0,390,880);for(let i=0;i<60;i++){const r=20+R()*90;const x=R()*390,y=R()*880,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,R()<.5?'rgba(150,100,40,.09)':'rgba(255,250,225,.2)');q.addColorStop(1,'rgba(150,100,40,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}for(let i=0;i<900;i++){g.fillStyle=`rgba(110,70,30,${R()*.13})`;g.fillRect(R()*390,R()*880,1+R()*2,1)}
   g.strokeStyle='rgba(130,80,40,.22)';g.lineWidth=1;for(let y=70;y<880;y+=22){g.beginPath();g.moveTo(8,y);g.lineTo(382,y);g.stroke()}},1.5),
 sky:sprite(48,48,g=>{g.fillStyle=LA;g.fillRect(0,0,48,48);g.strokeStyle='#d8a21d';g.lineWidth=1.3;g.beginPath();g.moveTo(0,24);g.lineTo(24,0);g.lineTo(48,24);g.lineTo(24,48);g.closePath();g.stroke();for(const[x,y]of[[24,24],[0,0],[48,0],[0,48],[48,48]]){for(let i=0;i<4;i++){const a=i*Math.PI/2;circ(g,x+Math.cos(a)*4,y+Math.sin(a)*4,2.6);g.fillStyle='#7da0e0';g.fill()}circ(g,x,y,1.8);g.fillStyle=GO2;g.fill()}},2),
 crowd:[0,1,2,3,4,5].map(i=>sprite(150,140,g=>{const R=rng(i*17+3);for(let r=0;r<2;r++)for(let k=0;k<3;k++){const x=28+k*46+r*12-6,y=48+r*28;face(g,x,y,(k*2+i+r*3)%6,R)}const c=[VE,LA,GN][i%3],b=()=>{g.beginPath();g.rect(4,92,142,42)};ink(g,b,CR,2.4);g.save();b();g.clip();for(let k=0;k<8;k++){if(k%2)continue;g.fillStyle=c;g.fillRect(4+k*18,92,18,42)}g.restore();ink(g,()=>{g.beginPath();g.rect(0,86,150,9)},GO,2)},1.6)),
 tree:[0,1].map(i=>sprite(120,190,g=>{ink(g,()=>{g.beginPath();g.moveTo(52,184);g.quadraticCurveTo(58,140,52,100);g.lineTo(68,100);g.quadraticCurveTo(64,140,72,184);g.closePath()},BR);const R=rng(i+6);for(let k=0;k<11;k++){const a=k/11*TAU,x=60+Math.cos(a)*(k%2?34:22),y=62+Math.sin(a)*(k%2?42:26);ink(g,()=>circ(g,x,y,19),i?GN2:GN,2)}ink(g,()=>circ(g,60,62,24),i?GN2:GN,0);for(let k=0;k<9;k++){circ(g,30+R()*60,28+R()*70,4.6);g.fillStyle=VE;g.fill();g.lineWidth=1.4;g.strokeStyle=K;g.stroke()}},1.6))});
// 見物人
const face=(g,x,y,k,R)=>{const c=[CR,'#c9a06a','#f2cfae',PK,'#b9b0a0','#f2cfae'][k];g.save();g.translate(x,y);if(k<2)for(const s of[-1,1])ink(g,()=>{g.beginPath();if(k===0)g.ellipse(s*7,-24,5,15,s*.2,0,TAU);else{g.moveTo(s*4,-12);g.lineTo(s*17,-19);g.lineTo(s*14,-2);g.closePath()}},c,1.8);
  ink(g,()=>{g.beginPath();g.moveTo(-18,34);g.quadraticCurveTo(-18,12,0,12);g.quadraticCurveTo(18,12,18,34);g.closePath()},[LA,VE,GN,LA2,VE,GO][k],1.8);ink(g,()=>circ(g,0,0,14.5),c,1.8);if(k===2||k===5)ink(g,()=>{g.beginPath();g.arc(0,-2,15,Math.PI,0);g.quadraticCurveTo(12,-11,0,-9);g.quadraticCurveTo(-12,-11,-15,-2)},k===2?BR:VE,1.8);if(k===3)ink(g,()=>poly(g,[[-15,-6],[0,-34],[15,-6]]),LA,1.8);for(const s of[-1,1]){circ(g,s*5,0,1.9);g.fillStyle=K;g.fill()}ink(g,()=>ell(g,0,7,3.4,2.4+R()*2),VE,1.4);g.restore()};
const vine=(g,x0,y0,x1,y1,n,t,c=GN)=>{const L=hyp(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L,P=[];for(let i=0;i<=n*6;i++){const k=i/(n*6),w=Math.sin(k*n*Math.PI)*7;P.push([x0+ux*L*k-uy*w,y0+uy*L*k+ux*w])}stroke(g,P,3.4,K);stroke(g,P,1.8,c);for(let i=0;i<n;i++){const k=(i+.5)/n,s=i%2?-1:1,x=x0+ux*L*k-uy*s*10,y=y0+uy*L*k+ux*s*10,a=Math.atan2(ux*s,-uy*s);g.save();g.translate(x,y);g.rotate(a+Math.sin(t*2+i)*.1);if(i%3===1){for(let q=0;q<5;q++){g.save();g.rotate(q/5*TAU);ink(g,()=>ell(g,4.6,0,4.2,2.8),i%2?VE:LA2,1.2);g.restore()}ink(g,()=>circ(g,0,0,2.7),GO2,1.2)}else ink(g,()=>{g.beginPath();g.moveTo(-5,0);g.bezierCurveTo(-2,-9,8,-8,11,0);g.bezierCurveTo(8,8,-2,9,-5,0)},i%2?GN2:c,1.4);g.restore()}};
const spiral=(g,x,y,r,turn,c=K,lw=2.4,dir=1)=>{g.beginPath();for(let a=0;a<=turn*TAU;a+=.25){const q=r*(1-a/(turn*TAU)*.94);g[a?'lineTo':'moveTo'](x+Math.cos(a*dir)*q,y+Math.sin(a*dir)*q)}g.lineWidth=lw;g.strokeStyle=c;g.stroke()};
/* 横むきの 主人公（題名・おわり） */
function side(g,t,o={}){const run=o.run||0,b=Math.sin(t*(run?16:4))*2;g.save();g.translate(0,b*.5);
  if(run)for(let i=0;i<4;i++){const k=(t*3+i*.25)%1;ink(g,()=>circ(g,-74-k*60,-8-i*5-k*8,(1-k)*15+3),CR,1.8)}
  // からだ
  const bd=()=>{g.beginPath();g.moveTo(-88,2);g.quadraticCurveTo(-50,-18,-10,-16);g.quadraticCurveTo(40,-18,62,-48);g.quadraticCurveTo(78,-72,98,-56);g.quadraticCurveTo(112,-36,96,-14);g.quadraticCurveTo(84,3,54,3);for(let i=0;i<9;i++){const x=46-i*15;g.quadraticCurveTo(x+7,8+Math.sin(t*14+i)*2,x,3)}g.closePath()};ink(g,bd,'#e9cf9a');hatch(g,()=>{g.beginPath();g.rect(-90,-12,180,16)},.6,5);
  for(const[s,x]of[[0,82],[1,96]]){const ex=x+14-run*16+Math.sin(t*5+s)*3,ey=-98-s*4+run*8;stroke(g,[[x,-56],[(x+ex)/2+3,-78],[ex,ey]],8,K);stroke(g,[[x,-56],[(x+ex)/2+3,-78],[ex,ey]],4.4,'#e9cf9a');ink(g,()=>circ(g,ex,ey,10.5),CR);circ(g,ex+4,ey+1,4.4);g.fillStyle=K;g.fill();stroke(g,[[ex-9,ey-9],[ex+9,ey-5]],2.6)}
  g.lineWidth=2.6;g.strokeStyle=K;g.beginPath();if(o.eat){ink(g,()=>{g.beginPath();g.arc(100,-34,9,0,TAU)},VE,2)}else{g.arc(94,-40,11,.1,1.5);g.stroke()}
  // から
  const sh=()=>{g.beginPath();g.arc(-28,-50,47,0,TAU)};ink(g,sh,VE,3);g.save();sh();g.clip();g.strokeStyle=GO2;g.lineWidth=7;for(let i=0;i<9;i++){const a=i/9*TAU+.2;g.beginPath();g.moveTo(-28,-50);g.quadraticCurveTo(-28+Math.cos(a)*30-Math.sin(a)*14,-50+Math.sin(a)*30+Math.cos(a)*14,-28+Math.cos(a)*50,-50+Math.sin(a)*50);g.stroke()}g.restore();ink(g,sh,0,3);spiral(g,-28,-50,46,3.1);
  // くら
  ink(g,()=>{g.beginPath();g.moveTo(-54,-90);g.quadraticCurveTo(-28,-104,2,-88);g.lineTo(6,-60);g.quadraticCurveTo(-24,-70,-58,-62);g.closePath()},LA);g.fillStyle=GO2;for(let i=0;i<5;i++){circ(g,-48+i*12,-73-(i===2?3:0),2.6);g.fill()}
  // うさぎ
  g.save();g.translate(-24,-96+b);g.rotate(run*.2);
  for(const s of[0,1]){g.save();g.translate(-2+s*8,-56);g.rotate(-.35-run*.75+s*.16+Math.sin(t*9+s)*.07);ink(g,()=>{g.beginPath();g.moveTo(-6,4);g.bezierCurveTo(-13,-30,-5,-50,1,-50);g.bezierCurveTo(9,-48,11,-24,6,4);g.closePath()},CR);ink(g,()=>{g.beginPath();g.moveTo(-2,-2);g.bezierCurveTo(-5,-24,-1,-38,1,-40);g.bezierCurveTo(5,-34,5,-16,3,-2)},PK,0);g.restore()}
  ink(g,()=>{g.beginPath();g.moveTo(-18,6);g.quadraticCurveTo(-22,-30,-8,-34);g.lineTo(12,-34);g.quadraticCurveTo(22,-22,20,6);g.closePath()},LA2);ink(g,()=>{g.beginPath();g.moveTo(3,-20);g.lineTo(10,-10);g.lineTo(3,2);g.lineTo(-4,-10);g.closePath()},GO2,1.8);
  ink(g,()=>{g.beginPath();g.moveTo(8,2);g.quadraticCurveTo(26,0,28,14);g.lineTo(38,20);g.quadraticCurveTo(40,28,26,26);g.quadraticCurveTo(10,24,4,12);g.closePath()},CR);
  ink(g,()=>{g.beginPath();g.moveTo(-14,-46);g.bezierCurveTo(-16,-68,20,-70,26,-50);g.bezierCurveTo(32,-38,20,-28,4,-29);g.bezierCurveTo(-8,-29,-14,-36,-14,-46)},CR);
  ink(g,()=>{g.beginPath();g.moveTo(-17,-44);g.bezierCurveTo(-20,-74,20,-76,25,-54);g.lineTo(-2,-52);g.lineTo(-4,-38);g.closePath()},'#b9c0c9');stroke(g,[[-13,-52],[22,-57]],1.6);ink(g,()=>{g.beginPath();g.moveTo(-8,-68);g.bezierCurveTo(-20,-92,-44,-84,-46,-66+Math.sin(t*9)*4);g.bezierCurveTo(-34,-74,-24,-66,-12,-60);g.closePath()},VE,2);
  circ(g,13,-46,3.8);g.fillStyle=K;g.fill();circ(g,14.4,-47.4,1.3);g.fillStyle='#fff';g.fill();stroke(g,[[7,-54],[18,-50]],2.4);ell(g,8,-38,4.4,2.8);g.fillStyle=PK;g.fill();ink(g,()=>poly(g,[[24,-46],[29,-44],[25,-41]]),VE,1.4);stroke(g,[[24,-40],[20,-35],[14,-36]],2);
  // やり
  g.save();g.translate(12,-14);g.rotate(o.up?-1.1:-.07+Math.sin(t*5)*.02);ink(g,()=>{g.beginPath();g.moveTo(-54,-3.4);g.lineTo(150,-2);g.lineTo(150,3);g.lineTo(-54,4.4);g.closePath()},CR,2.2);for(let i=0;i<7;i++){poly(g,[[24+i*18,-2.4],[33+i*18,-2.4],[28+i*18,3.4],[19+i*18,3.4]]);g.fillStyle=VE;g.fill()}ink(g,()=>poly(g,[[150,-7],[176,0],[150,8]]),'#cfd6dc',2.2);ink(g,()=>{g.beginPath();g.moveTo(8,-13);g.quadraticCurveTo(20,0,8,13);g.lineTo(-6,4);g.lineTo(-6,-4);g.closePath()},GO,2.2);g.restore();
  ink(g,()=>{g.beginPath();g.moveTo(-6,-30);g.quadraticCurveTo(4,-34,8,-26);g.lineTo(17,-13);g.quadraticCurveTo(14,-6,7,-8);g.quadraticCurveTo(-6,-16,-6,-30)},'#b9c0c9');
  if(o.shield!==0){g.save();g.translate(-8,-10);ink(g,()=>{g.beginPath();g.moveTo(-14,-14);g.lineTo(12,-14);g.quadraticCurveTo(14,8,-1,20);g.quadraticCurveTo(-16,8,-14,-14)},GO);ink(g,()=>{g.beginPath();g.moveTo(-1,-6);g.quadraticCurveTo(8,-4,0,14);g.quadraticCurveTo(-9,-2,-1,-6)},VE,1.6);stroke(g,[[-1,-6],[-6,-11]],2,GN);stroke(g,[[-1,-6],[3,-11]],2,GN);g.restore()}
  g.restore();g.restore()}
/* うしろから 見た 主人公 */
function back(g,t,sp,o={}){const b=Math.sin(t*(4+sp*16))*(1.5+sp*2);g.save();g.translate(0,b);
  for(const s of[-1,1]){const ex=s*(58+sp*16)+Math.sin(t*5+s)*4,ey=-104+sp*34;stroke(g,[[s*34,-24],[s*52,-64],[ex,ey]],13,K);stroke(g,[[s*34,-24],[s*52,-64],[ex,ey]],8.6,'#e9cf9a');ink(g,()=>circ(g,ex,ey,14),CR);circ(g,ex-s*2,ey-6,5.4);g.fillStyle=K;g.fill()}
  ink(g,()=>{g.beginPath();g.moveTo(-46,44);g.quadraticCurveTo(-34,86,0,98);g.quadraticCurveTo(34,86,46,44);g.closePath()},'#e9cf9a');
  // から
  const sh=()=>ell(g,0,8,72,64);ink(g,sh,VE,3);g.save();sh();g.clip();g.strokeStyle=GO2;g.lineWidth=9;for(let i=0;i<9;i++){const a=i/9*TAU+.2;g.beginPath();g.moveTo(0,8);g.quadraticCurveTo(Math.cos(a)*40-Math.sin(a)*18,8+Math.sin(a)*36+Math.cos(a)*18,Math.cos(a)*78,8+Math.sin(a)*70);g.stroke()}g.restore();ink(g,sh,0,3);g.save();g.scale(1,.89);spiral(g,0,9,70,3);g.restore();
  g.translate(0,-46+b*.6);g.rotate(o.lean||0);
  ink(g,()=>{g.beginPath();g.moveTo(-34,8);g.quadraticCurveTo(0,-8,34,8);g.lineTo(40,30);g.quadraticCurveTo(0,16,-40,30);g.closePath()},LA);g.fillStyle=GO2;for(let i=0;i<7;i++){circ(g,-30+i*10,18-Math.abs(3-i)*-1.4-4,2.6);g.fill()}
  ink(g,()=>{g.beginPath();g.moveTo(-28,8);g.quadraticCurveTo(-34,-38,-16,-44);g.lineTo(16,-44);g.quadraticCurveTo(34,-38,28,8);g.quadraticCurveTo(0,14,-28,8)},LA2);stroke(g,[[0,-42],[0,10]],1.6);ink(g,()=>circ(g,0,8,11),CR);hatch(g,()=>{g.beginPath();g.rect(8,-44,24,54)},1,5);
  ink(g,()=>{g.beginPath();g.moveTo(-22,-40);g.quadraticCurveTo(-46,-34,-42,-8);g.lineTo(-30,-8);g.quadraticCurveTo(-28,-24,-16,-30)},'#b9c0c9');
  for(const s of[-1,1]){g.save();g.translate(s*10,-82);g.rotate(s*(.16+sp*.12)+Math.sin(t*11+s)*.06);ink(g,()=>{g.beginPath();g.moveTo(-8,8);g.bezierCurveTo(-15,-34,-7,-60+sp*14,0,-60+sp*14);g.bezierCurveTo(9,-58+sp*14,14,-28,8,8);g.closePath()},CR);g.restore()}
  ink(g,()=>{g.beginPath();g.moveTo(-26,-46);g.bezierCurveTo(-34,-92,34,-92,26,-46);g.quadraticCurveTo(0,-36,-26,-46)},'#b9c0c9');stroke(g,[[-28,-60],[0,-55],[28,-60]],2);for(let i=0;i<5;i++){circ(g,-20+i*10,-49+Math.abs(2-i)*-1,1.8);g.fillStyle=K;g.fill()}
  ink(g,()=>{g.beginPath();g.moveTo(-3,-80);g.bezierCurveTo(-26,-98,-20,-52+Math.sin(t*12)*3,-8,-34);g.bezierCurveTo(-2,-44,4,-52,6,-40);g.bezierCurveTo(14,-60,18,-88,4,-82);g.closePath()},VE);
  g.restore()}
// 手まえの やり：(x0,y0) 手もと → (x,y) 先
const lance=(g,x0,y0,x,y,k,t)=>{const a=Math.atan2(y-y0,x-x0),L=hyp(x-x0,y-y0),w0=15,w1=lerp(4.6,7,k),nx=-Math.sin(a),ny=Math.cos(a),P=q=>{const w=lerp(w0,w1,q);return[[x0+(x-x0)*q+nx*w,y0+(y-y0)*q+ny*w],[x0+(x-x0)*q-nx*w,y0+(y-y0)*q-ny*w]]};ink(g,()=>{const A=P(0),B=P(1);poly(g,[A[0],B[0],B[1],A[1]])},CR,2.8);for(let i=0;i<9;i++){const q=i/9+.02,A=P(q),B=P(q+.055);poly(g,[A[0],B[0],[B[1][0]+(B[1][0]-A[1][0])*.6,B[1][1]+(B[1][1]-A[1][1])*.6],[A[1][0]+(B[1][0]-A[1][0])*.6,A[1][1]+(B[1][1]-A[1][1])*.6]]);g.fillStyle=VE;g.fill()}{const A=P(0),B=P(1);poly(g,[A[0],B[0],B[1],A[1]]);g.lineWidth=2.8;g.strokeStyle=K;g.stroke()}
  g.save();g.translate(x,y);g.rotate(a);const s=lerp(.9,1.5,k);g.scale(s,s);ink(g,()=>poly(g,[[-2,-10],[24,0],[-2,10]]),'#d5dce2',2.6);stroke(g,[[0,-1],[18,0]],1.4);g.restore();
  g.save();g.translate(x0+(x-x0)*.2,y0+(y-y0)*.2);g.rotate(a);ink(g,()=>{g.beginPath();g.moveTo(14,-30);g.quadraticCurveTo(26,0,14,30);g.lineTo(-14,14);g.lineTo(-14,-14);g.closePath()},GO,3);stroke(g,[[4,-20],[8,0],[4,20]],1.6);g.restore()};
const targ=(g,x,y,r,t)=>{g.save();g.translate(x,y);ink(g,()=>circ(g,0,0,r),CR,3);ink(g,()=>circ(g,0,0,r*.7),VE,2);ink(g,()=>circ(g,0,0,r*.4),gold(g,-r*.4,r*.4,t*3),2);g.rotate(t*2);g.strokeStyle=GO2;g.lineWidth=3;for(let i=0;i<8;i++){g.rotate(TAU/8);g.beginPath();g.moveTo(r+5,0);g.lineTo(r+11,0);g.stroke()}g.restore()};
/* あいて。原点は 足もと。だいたい 高さ 190 */
function frog(g,t,o){const b=Math.sin(t*13)*3;
  // ガチョウ
  for(const s of[-1,1]){g.save();g.translate(s*36,-44);g.rotate(s*(-.2+Math.sin(t*16)*.4));ink(g,()=>{g.beginPath();g.moveTo(0,-12);g.quadraticCurveTo(s*52,-34,s*62,-8);g.quadraticCurveTo(s*48,-8,s*50,6);g.quadraticCurveTo(s*36,4,s*34,18);g.quadraticCurveTo(s*8,18,0,12);g.closePath()},CR);g.restore();ink(g,()=>poly(g,[[s*16-10,0],[s*16,-14+(s*Math.sin(t*13)>0?-6:0)],[s*16+12,0]]),'#e88a2a')}
  ink(g,()=>ell(g,0,-42,44,34),CR);hatch(g,()=>{g.beginPath();g.ellipse(0,-30,42,22,0,0,Math.PI)},.7,6);
  g.save();g.translate(-34,-52);g.rotate(-.25+Math.sin(t*6)*.08);ink(g,()=>{g.beginPath();g.moveTo(-9,10);g.quadraticCurveTo(-20,-30,-10,-52);g.lineTo(8,-52);g.quadraticCurveTo(0,-26,12,8)},CR);ink(g,()=>circ(g,-1,-58,14),CR);circ(g,-6,-61,2.6);g.fillStyle=K;g.fill();circ(g,5,-61,2.6);g.fill();ink(g,()=>{g.beginPath();g.moveTo(-9,-55);g.lineTo(8,-55);g.quadraticCurveTo(4,-38,-1,-37);g.quadraticCurveTo(-6,-38,-9,-55)},'#e88a2a',2);g.restore();
  // カエル
  g.translate(6,-70+b);ink(g,()=>{g.beginPath();g.moveTo(-30,8);g.quadraticCurveTo(-34,-34,0,-36);g.quadraticCurveTo(34,-34,30,8);g.closePath()},VE);g.fillStyle=GO2;for(let i=0;i<4;i++){circ(g,0,-26+i*9,2.8);g.fill()}
  ink(g,()=>{g.beginPath();g.moveTo(-26,-28);for(let i=0;i<=6;i++)g.quadraticCurveTo(-30+i*9.5,-14,-26+i*8.7,-28);g.closePath()},CR,2);
  g.translate(0,-54);ink(g,()=>{g.beginPath();g.moveTo(-42,4);g.bezierCurveTo(-46,-26,-26,-30,0,-26);g.bezierCurveTo(26,-30,46,-26,42,4);g.bezierCurveTo(38,30,-38,30,-42,4)},GN2);for(const s of[-1,1]){ink(g,()=>circ(g,s*22,-26,13),GN2);ink(g,()=>circ(g,s*22,-27,9),CR,2);circ(g,s*22+(o.dz?Math.cos(t*20)*4:0),-26,o.dz?2.5:4.4);g.fillStyle=K;g.fill();ell(g,s*30,4,6,4);g.fillStyle=PK;g.fill()}
  if(o.dz)ink(g,()=>ell(g,0,10,16,11),VE);else{g.lineWidth=2.8;g.strokeStyle=K;g.beginPath();g.moveTo(-32,4);g.quadraticCurveTo(0,20,32,4);g.stroke()}
  stroke(g,[[-3,-8],[-22,-2],[-30,-10]],3.4);stroke(g,[[3,-8],[22,-2],[30,-10]],3.4);g.save();g.translate(0,-30);g.rotate(Math.sin(t*5)*.08);ink(g,()=>poly(g,[[-17,4],[-20,-20],[-9,-9],[0,-26],[9,-9],[20,-20],[17,4]]),gold(g,-20,20,t));for(const s of[-1,0,1]){circ(g,s*9,-1,2.6);g.fillStyle=VE;g.fill()}g.restore()}
function cat(g,t,o){const b=Math.sin(t*14)*3;
  for(const s of[-1,1])ink(g,()=>rr(g,s*26-9,-20+(s*Math.sin(t*14)>0?-6:0),18,22,5),'#8a5a3a');ink(g,()=>ell(g,0,-46,56,40),'#a86f4a');for(const s of[-1,1])ink(g,()=>{g.beginPath();g.moveTo(s*30,-74);g.lineTo(s*58,-96);g.lineTo(s*52,-62);g.closePath()},'#a86f4a');hatch(g,()=>{g.beginPath();g.ellipse(0,-34,54,30,0,0,Math.PI)},.7,6);
  for(const s of[-1,1]){circ(g,s*24,-60,4.6);g.fillStyle=K;g.fill();stroke(g,[[s*34,-72],[s*16,-67]],3.2);ink(g,()=>{g.beginPath();g.moveTo(s*18,-28);g.quadraticCurveTo(s*36,-28,s*34,-50);g.quadraticCurveTo(s*24,-40,s*14,-38);g.closePath()},CR,2)}ink(g,()=>ell(g,0,-40,20,14),PK);for(const s of[-1,1]){ell(g,s*7,-40,3,5);g.fillStyle=K;g.fill()}
  g.translate(0,-88+b);ink(g,()=>{g.beginPath();g.moveTo(-32,14);g.quadraticCurveTo(-36,-26,0,-28);g.quadraticCurveTo(36,-26,32,14);g.closePath()},'#7a4a94');ink(g,()=>poly(g,[[-7,-24],[7,-24],[9,14],[-9,14]]),gold(g,-10,10,t),2);
  g.translate(0,-46);for(const s of[-1,1])ink(g,()=>{g.beginPath();g.moveTo(s*12,-22);g.lineTo(s*36,-40);g.lineTo(s*35,-8);g.closePath()},'#d9d2c4');ink(g,()=>{g.beginPath();g.moveTo(-38,2);g.bezierCurveTo(-40,-34,40,-34,38,2);g.bezierCurveTo(36,28,-36,28,-38,2)},'#d9d2c4');for(const q of[-10,0,10])stroke(g,[[q,-24],[q*.8,-14]],3,'#8c8272');
  for(const s of[-1,1]){if(o.dz){stroke(g,[[s*17-6,-6],[s*17+6,6]],3);stroke(g,[[s*17-6,6],[s*17+6,-6]],3)}else{ink(g,()=>{g.beginPath();g.moveTo(s*28,-8);g.quadraticCurveTo(s*17,10,s*6,0);g.closePath()},GO2,2.4);ell(g,s*17,-1,2,4);g.fillStyle=K;g.fill();stroke(g,[[s*31,-13],[s*5,-3]],3.6)}for(const q of[0,7])stroke(g,[[s*24,8+q*.6],[s*46,5+q]],1.5)}
  ink(g,()=>poly(g,[[-4,5],[4,5],[0,10]]),VE,1.8);if(o.dz)ink(g,()=>ell(g,0,17,8,7),VE);else{g.lineWidth=2.6;g.strokeStyle=K;g.beginPath();g.moveTo(-12,17);g.quadraticCurveTo(0,8,12,17);g.stroke()}
  g.save();g.translate(0,-28);g.rotate(Math.sin(t*5)*.06);ink(g,()=>{g.beginPath();g.moveTo(-23,6);g.bezierCurveTo(-32,-26,-12,-42,0,-56);g.bezierCurveTo(12,-42,32,-26,23,6);g.closePath()},CR);ink(g,()=>poly(g,[[-3.6,-48],[3.6,-48],[3.6,-28],[15,-28],[15,-21],[3.6,-21],[3.6,2],[-3.6,2],[-3.6,-21],[-15,-21],[-15,-28],[-3.6,-28]]),VE,1.6);ink(g,()=>{g.beginPath();g.moveTo(-24,-1);g.quadraticCurveTo(0,8,24,-1);g.lineTo(23,8);g.quadraticCurveTo(0,17,-23,8);g.closePath()},GO,2);g.restore()}
function dragon(g,t,o){const br=o.fire||0;for(const s of[-1,1]){g.save();g.translate(s*36,-96);g.rotate(s*(Math.sin(t*7)*.18-.1));ink(g,()=>{g.beginPath();g.moveTo(0,20);g.quadraticCurveTo(s*30,-70,s*112,-84);g.quadraticCurveTo(s*100,-52,s*116,-34);g.quadraticCurveTo(s*88,-28,s*90,-4);g.quadraticCurveTo(s*58,-10,s*50,16);g.quadraticCurveTo(s*26,14,0,40);g.closePath()},VE,3);for(const q of[[112,-84],[116,-34],[90,-4]])stroke(g,[[s*4,18],[s*q[0]*.55,q[1]*.75],[s*q[0],q[1]]],2);g.restore()}
  // 首
  const N=[];for(let i=0;i<=12;i++){const k=i/12;N.push([Math.sin(k*4+t*2)*24*(1-k*.7),lerp(6,-118,k)])}stroke(g,N,60,K);stroke(g,N,54,GN);g.strokeStyle=GO2;for(let i=0;i<9;i++){const q=N[i+1];g.lineWidth=5;g.beginPath();g.arc(q[0],q[1]-8,18,.4,Math.PI-.4);g.stroke()}
  g.translate(N[12][0],-128);for(const s of[-1,1]){ink(g,()=>{g.beginPath();g.moveTo(s*22,-38);g.bezierCurveTo(s*30,-84,s*62,-74,s*56,-98);g.bezierCurveTo(s*84,-66,s*58,-44,s*44,-24);g.closePath()},GO,2.6);ink(g,()=>{g.beginPath();g.moveTo(s*46,-18);g.lineTo(s*84,-30);g.lineTo(s*70,-10);g.lineTo(s*82,4);g.lineTo(s*46,8);g.closePath()},VE,2.4)}
  ink(g,()=>{g.beginPath();g.moveTo(-52,-10);g.bezierCurveTo(-54,-54,54,-54,52,-10);g.bezierCurveTo(56,14,44,40,28,44);g.lineTo(-28,44);g.bezierCurveTo(-44,40,-56,14,-52,-10)},GN,3);hatch(g,()=>{g.beginPath();g.ellipse(30,0,24,40,0,0,TAU)},1,6);
  for(const s of[-1,1]){if(o.dz){spiral(g,s*24,-20,13,2,K,2.6)}else{ink(g,()=>circ(g,s*24,-20,14),GO2,2.8);ell(g,s*22,-18,3.4,9);g.fillStyle=K;g.fill();ink(g,()=>{g.beginPath();g.moveTo(s*4,-24);g.lineTo(s*44,-40);g.lineTo(s*38,-26);g.closePath()},GN,2.6)}}
  ink(g,()=>{g.beginPath();g.moveTo(-34,8);g.quadraticCurveTo(0,-8,34,8);g.quadraticCurveTo(44,40,0,42);g.quadraticCurveTo(-44,40,-34,8)},GN2,2.8);for(const s of[-1,1]){ell(g,s*13,13,4,6,s*.3);g.fillStyle=K;g.fill()}
  const mo=o.dz?16:6+br*22;ink(g,()=>{g.beginPath();g.moveTo(-36,32);g.quadraticCurveTo(0,42,36,32);g.quadraticCurveTo(30,36+mo*2,0,36+mo*2);g.quadraticCurveTo(-30,36+mo*2,-36,32)},'#7a1a14',2.8);for(let i=0;i<6;i++){poly(g,[[-30+i*10.5,34+(i%5?3:0)],[-21+i*10.5,34+(i%5?3:0)],[-25.5+i*10.5,45+(i%5?3:0)]]);g.fillStyle='#fff';g.fill();g.lineWidth=1.4;g.strokeStyle=K;g.stroke()}}
const flame=(g,x,y,r,t)=>{g.save();g.translate(x,y);for(const[k,c]of[[1.35,VE],[1,'#ee8a22'],[.6,GO2]]){ink(g,()=>{g.beginPath();for(let i=0;i<=22;i++){const a=i/22*TAU,q=r*k*(.86+.2*Math.sin(i*2.9+t*22*k)+.1*Math.sin(i*5+t*31));g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath()},c,k>1?2.6:0)}g.restore()};
const lettuce=(g,x,y,s,t,go)=>{g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<9;i++){const a=i/9*TAU+.3;g.save();g.rotate(a);ink(g,()=>{g.beginPath();g.moveTo(0,-8);for(let k=0;k<=6;k++){const u=k/6;g.quadraticCurveTo(10+u*24,-20+Math.sin(u*Math.PI)*-6+(k%2)*5,8+u*24,-16+u*16)}for(let k=6;k>=0;k--){const u=k/6;g.lineTo(8+u*24,16-u*16+(k%2)*4)}g.closePath()},go?gold(g,-30,40,t+i*.1):i%2?GN2:'#a9c45a',1.8);stroke(g,[[4,0],[26,0]],1.3);g.restore()}ink(g,()=>circ(g,0,0,15),go?GO2:'#c9dc84',2);spiral(g,0,0,12,1.6,K,1.5);g.restore()};
const banner=(g,s,y,sz,col,k=1)=>{if(k<=0)return;const w=Math.min(330,[...s].length*sz*1.02+56);g.save();g.translate(195,y);g.scale(k,1);const h=sz*1.7;for(const q of[-1,1])ink(g,()=>poly(g,[[q*(w/2-16),-h/2+9],[q*(w/2+16),-h/2+9],[q*(w/2+5),9],[q*(w/2+16),h/2+9],[q*(w/2-16),h/2+9]]),col==='g'?'#b57d12':'#8f2616');ink(g,()=>{g.beginPath();g.rect(-w/2,-h/2,w,h)},col==='g'?GO:VE,2.6);g.strokeStyle=GO2;g.lineWidth=1.5;g.strokeRect(-w/2+5,-h/2+5,w-10,h-10);text(g,s,0,2,sz,F,CR);g.restore()};
const big=(g,s,x,y,sz,c=GO2,rot=0,k=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(k,k);otext(g,s,0,0,sz,F,CR,K,sz*.34);otext(g,s,0,0,sz,F,c,K,sz*.16);g.restore()};

const def={id:'katatsumuri',bg:PA,quit:{bg:K,fg:PA},
 thumb(g,w,h,t){const s=spr();g.drawImage(s.paper,0,0,390,880);g.save();rr(g,12,12,w-24,h-24,2);g.clip();g.fillStyle=g.createPattern(s.sky,'repeat');g.save();g.scale(.42,.42);g.fillRect(0,0,w*3,h*3);g.restore();ink(g,()=>{g.beginPath();g.moveTo(0,h);for(let i=0;i<=8;i++)g.quadraticCurveTo(i*w/8-w/16,h*.63+(i%2)*9,i*w/8,h*.72);g.lineTo(w,h);g.closePath()},GN);ink(g,()=>{g.beginPath();g.rect(0,h-32,w,40)},GN2);g.restore();g.lineWidth=6;g.strokeStyle=K;g.strokeRect(12,12,w-24,h-24);g.lineWidth=3.4;g.strokeStyle=gold(g,0,w,t);g.strokeRect(12,12,w-24,h-24);
  g.save();g.translate(w*.45,h-24);const q=Math.min(.6,(h-70)/235);g.scale(q,q);side(g,t,{run:1});g.restore();otext(g,'とつげき！',w/2-4,27,18,F,GO2,K,6);otext(g,'カタツムリきし',w/2,49,21,F,CR,K,7)}
};
def.create=H0=>{
  let H=H0,t=0,mode='title',mt=0,no=0,z=30,sp=0,rub=0,slow=1,sh=0,msg='',msgT=9,msgR=0,hit=0,tip={x:250,y:300},grab=null,lun=0,hurt=0,passes=0,perf=0,tq=0,freeze=0,scroll=0,ph=0,balls=0,lean=0,drg=0,lastR=0,fl=null,moon=0;
  const s=spr(),ps=[],FO=[{n:'カエル だんしゃく',d:frog,ty:[-22,-86],q:t=>[Math.sin(t*1.6)*16,Math.cos(t*1.1)*8]},{n:'ネコ だいしきょう',d:cat,ty:[10,-118],q:t=>[Math.sin(t*2.6)*44,Math.sin(t*3.7)*34]},{n:'らんがいの ドラゴン',d:dragon,ty:[0,-108],q:t=>[Math.sin(t*2)*30,Math.sin(t*2.9)*16]}];
  const go=m=>{mode=m;mt=0},say=(q,r=-.06)=>{msg=q;msgT=0;msgR=r};
  /* 曲：ハーディガーディの うなりと ふえ */
  const ME=[62,0,65,67,0,69, 72,0,69,67,0,65, 64,0,60,64,0,67, 65,0,64,62,0,0, 69,0,72,74,0,72, 69,0,67,65,0,67, 64,65,67,64,0,60, 62,0,0,62,0,0];
  const pipe=(m,T,d,v=.05)=>{au.tone({type:'square',f:mtof(m),d,r:.05,a:.02,v,lp:1900,vib:5,vr:6,t:T,rev:.4});au.tone({type:'sawtooth',f:mtof(m)*1.003,d,r:.05,a:.02,v:v*.55,lp:2600,t:T,rev:.4})};
  const drum=(T,v)=>{au.tone({f:180,to:80,sl:.08,d:.03,r:.14,pl:1,v:v*.5,t:T});au.noise({t:T,d:.07,f:1400,v:v*.3,q:.8})};
  const mus=au.loop(()=>mode==='run'?.115:mode==='rub'?.135:.165,(k,T)=>{const q=k%6,b=(k/6|0)%8;if(q===0){au.tone({type:'sawtooth',f:mtof(38),d:.9,r:.2,a:.05,v:.05,lp:480,t:T});au.tone({type:'sawtooth',f:mtof(45),d:.9,r:.2,a:.05,v:.036,lp:700,t:T})}au.tone({type:'sawtooth',f:mtof(b%4===2?48:50),d:.04,r:.05,v:q%3?.013:.03,lp:900,t:T});
    if(q===0||q===3||(q===5&&mode==='run'))drum(T,q?.3:.6);if(q===2||q===5)au.noise({t:T,d:.03,f:8000,v:.06,ft:'highpass'});
    if(slow<.6)return;const m=ME[k%48];if(m){pipe(m+12,T,.13);if(mode==='run'||mode==='end')pipe(m+(b%2?7:5)+12>84?m:m+7,T,.1,.022)}});
  const fan=()=>[[62,0],[62,.12],[62,.24],[69,.36],[66,.6],[69,.72]].forEach(([m,d])=>{pipe(m+12,au.now+d,d>.3?.2:.08,.09);pipe(m+5,au.now+d,d>.3?.2:.08,.05)});
  const clang=()=>{for(const f of[523,1187,1873,2790])au.tone({type:'triangle',f:f*rnd(.97,1.03),d:.02,r:.7,pl:1,v:.1,rev:.5});au.noise({d:.3,f:900,v:.5,q:.4,rev:.4});au.tone({f:130,to:40,sl:.2,d:.1,r:.3,pl:1,v:.7})};
  const leafs=(x,y,n,cs,v0=420)=>{for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(v0*.2,v0);ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,c:pick(cs),s:rnd(4,12),r:rnd(TAU),vr:rnd(-8,8),l:rnd(.7,1.7)})}if(ps.length>150)ps.splice(0,ps.length-150)};
  const hy=()=>H*.44;const pj=(x,q)=>{const k=1/Math.max(.35,q);return[195+x*k,hy()+(H*.36)*k,k]};
  const fs=()=>2.9/Math.max(.9,z);
  const tpos=()=>{const f=FO[no],k=fs(),[x,y]=pj(0,z);if(no===2&&balls<3){const q=[[-74,-26],[78,8],[-20,-64]][balls];const u=clamp(1-(z-1)/9);return[lerp(195,195+q[0],u),lerp(hy()-40,hy()+q[1]+20,u),Math.max(7,34*k/2.9*1.5)]}const m=f.q(tq);return[x+(f.ty[0]+m[0])*k,y+(f.ty[1]+m[1])*k,23*k]};
  const start=i=>{no=i;z=9;sp=0;rub=0;balls=0;tq=rnd(9);hit=0;fl=null;go('intro');fan();if(i===2)sh=8};
  const thrust=()=>{lun=1;const[x,y,r]=tpos(),d=hyp(tip.x-x,tip.y-y);au.noise({d:.12,f:900,to:3000,v:.2,q:1.4});if(z>2.15){say('まだ とどかない！');return}if(d>(r*1.35+13)*(1+Math.min(3,passes)*.22)){say('おしい！');return}
    const pf=d<r*.6+6&&z<1.45;if(no===2&&balls<3){balls++;perf+=pf?1:0;leafs(x,y,20,[VE,'#ee8a22',GO2]);sh=10;freeze=.05;clang();say(pf?'カキーン！':'カン！');z=balls<3?7.5:8.5;slow=1;return}
    hit=pf?2:1;perf+=pf?1:0;freeze=.16;sh=22;clang();setTimeout(clang,130);leafs(x,y,46,[GO,GO2,VE,CR,LA2],620);fl={x:195,y:pj(0,z)[1],vx:rnd(120,190)*(tip.x>195?-1:1),vy:-820,r:0,s:fs()};go('hit');slow=1;say(pf?'みごと！':'ドッカーン！')};
  const endB=endButtons({font:F,fg:K,bg:CR,ac:VE,acfg:CR,line:K,lw:2.6,r:3});
  return{
   resize(h){H=h},stop(){mus.stop()},
   dbg:{tip,get mode(){return mode},get no(){return no},get z(){return z},get rub(){return rub},tpos,get slow(){return slow},get perf(){return perf},get passes(){return passes},get mt(){return mt},get balls(){return balls}},
   down(x,y){if(mode==='title'){if(mt>.4)start(0);return}if(mode==='end'){if(mt>1)endB.hit(x,y);return}grab={x,y,tx:tip.x,ty:tip.y,ly:y,lx:x}},
   move(x,y){if(!grab)return;if(mode==='rub'){const d=hyp(x-grab.lx,y-grab.ly);rub=Math.min(1,rub+d/1500);if(t-lastR>.09&&d>5){lastR=t;au.noise({d:.05,f:2600+rub*2000,v:.12,q:2})}}grab.lx=x;grab.ly=y;if(mode==='run'||mode==='rub'||mode==='intro'){tip.x=clamp(grab.tx+(x-grab.x)*1.15,40,350);tip.y=clamp(grab.ty+(y-grab.y)*1.15,80,H*.74)}},
   up(){if(grab&&mode==='run'&&lun<=0)thrust();grab=null},
   update(dt0){if(freeze>0){freeze-=dt0;return}t+=dt0;msgT+=dt0;mus.update();sh*=Math.exp(-dt0*6);const dt=dt0*slow;mt+=dt0;ph+=dt*(3+sp*14);lun=Math.max(0,lun-dt0*4.5);hurt=Math.max(0,hurt-dt0);lean=lerp(lean,clamp((tip.x-230)*.0016,-.2,.2),dt0*6);
    if(mode==='intro'){scroll+=dt*.2;if(mt>(no===2?2.6:1.9)){go('rub');rub=0}drg=no===2?smooth(mt/1.4):0}
    else if(mode==='rub'){sp=lerp(sp,rub*.8,dt*3);scroll+=dt*(.3+sp*5);z=lerp(z,24,dt*1.8);if(rub>=1||mt>3.4){rub=Math.max(rub,.35);go('run');z=27;say('ドギューン！',-.1);au.noise({d:.9,f:300,to:3600,v:.4,q:.5,rev:.3});au.tone({type:'sawtooth',f:90,to:420,sl:.5,d:.5,r:.2,v:.13,lp:1500});sh=10}}
    else if(mode==='run'){sp=lerp(sp,.6+rub*.4,dt*4);tq+=dt0*(slow<.6?.35:1)*(no===0?.8:1);const near=z<2.5;slow=lerp(slow,near?.2:1,1-Math.exp(-dt0*(near?14:6)));const v=(9+rub*4)*(z<9?.55+z*.05:1)*(no===2&&balls<3?.8:1);z-=v*dt*(near?.62:1);scroll+=dt*(7+rub*5);
      if(z<.86){if(no===2&&balls<3){balls++;hurt=1;sh=16;say('あちちっ！');au.noise({d:.5,f:700,v:.4,ft:'lowpass'});leafs(195,H*.6,18,[VE,'#ee8a22']);z=balls<3?7.5:8.5;slow=1;passes++}else{hurt=1.2;sh=18;passes++;go('miss');slow=1;say('すれちがい！');clang()}}}
    else if(mode==='miss'){scroll+=dt*6;if(mt>1.1){z=20;go('run')}}
    else if(mode==='hit'){sp=lerp(sp,.12,dt*1.2);scroll+=dt*(sp*7);slow=mt<.55?.45:1;fl.x=clamp(fl.x+fl.vx*dt,70,320);fl.y=Math.max(150,fl.y+fl.vy*dt);fl.vy+=dt*640;fl.r+=dt*8*Math.sign(fl.vx);fl.s=lerp(fl.s,.16,1-Math.exp(-dt*1.5));if(mt>.6&&mt-dt0<=.6)say('ぴゅーーーん',.08);if(mt>2.1&&mt-dt0<=2.1){[86,93,98].forEach((m,i)=>au.tone({f:mtof(m),t:au.now+i*.05,d:.02,r:.5,pl:1,v:.09,rev:.6}));leafs(fl.x,Math.max(90,Math.min(H*.35,fl.y)),12,[GO2,CR],200);moon=1}if(mt>2.9){slow=1;if(no<2)start(no+1);else{go('end');shell.finish('katatsumuri');fan();leafs(195,H*.3,50,[GO,GO2,VE,LA2,GN2],560)}}}
    if(mode==='end'){sp=0;scroll+=dt*.3;if(Math.random()<dt*7)leafs(rnd(20,370),-20,1,[GO,GO2,VE,LA2],80)}
    for(const p of ps){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=420*dt;p.vx*=1-dt;p.r+=p.vr*dt;p.l-=dt}for(let i=ps.length;i--;)if(ps[i].l<=0)ps.splice(i,1);
   },
   draw(g,H){
    g.drawImage(s.paper,0,0,390,880);const top=54,bot=H-(mode==='title'||mode==='end'?300:54),X0=30,W=330;
    g.save();if(sh>.3)g.translate(rnd(-1,1)*sh*.7,rnd(-1,1)*sh*.7);
    g.save();g.beginPath();g.rect(X0,top,W,bot-top);g.clip();
    // 空と 太陽
    g.save();g.scale(.62,.62);g.translate(0,((scroll*2)%48));g.fillStyle=g.createPattern(s.sky,'repeat');g.fillRect(0,-60,640,1500);g.restore();
    const big2=mode==='title'||mode==='end',hz=big2?lerp(top,bot,.66):hy();{const sx=big2?86:312,sy=big2?hz-96:lerp(top,hz,.74);g.save();g.translate(sx,sy);g.rotate(t*.2);for(let i=0;i<12;i++){g.rotate(TAU/12);ink(g,()=>{g.beginPath();g.moveTo(-7,-28);g.quadraticCurveTo(3,-38,0,-50);g.quadraticCurveTo(11,-40,8,-28);g.closePath()},i%2?GO:VE,1.8)}g.restore();ink(g,()=>circ(g,sx,sy,29),gold(g,sx-30,sx+30,t),2.6);for(const q of[-1,1]){stroke(g,[[sx+q*15,sy-7],[sx+q*6,sy-5]],2.2);circ(g,sx+q*10,sy-1,2.4);g.fillStyle=K;g.fill();ell(g,sx+q*16,sy+7,4,2.6);g.fillStyle=PK;g.fill()}g.lineWidth=2.2;g.strokeStyle=K;g.beginPath();g.arc(sx,sy+5,8,.3,Math.PI-.3);g.stroke()}
    // おか と おしろ
    ink(g,()=>{g.beginPath();g.moveTo(0,hz+30);for(let i=0;i<=6;i++)g.quadraticCurveTo(i*70-35,hz-44-(i%2)*18,i*70,hz-6);g.lineTo(420,hz+30);g.closePath()},GN);{const x=big2?292:92,y=hz-24;for(const[dx,w,h]of[[-34,18,46],[0,30,62],[34,18,40]]){ink(g,()=>{g.beginPath();g.rect(x+dx-w/2,y-h,w,h+14)},CR);ink(g,()=>poly(g,[[x+dx-w/2-5,y-h],[x+dx,y-h-26],[x+dx+w/2+5,y-h]]),VE);g.fillStyle=K;g.fillRect(x+dx-3,y-h+14,6,10)}}
    ink(g,()=>{g.beginPath();g.rect(-10,hz,420,H)},GN2);
    if(!big2){
     // 道
     ink(g,()=>poly(g,[[195-14,hz],[195+14,hz],[195+430,H+40],[195-430,H+40]]),'#e6cf94',2);g.save();poly(g,[[195-14,hz],[195+14,hz],[195+430,H+40],[195-430,H+40]]);g.clip();for(let i=0;i<14;i++){const q=i-(scroll%1)+.3;if(q<.3)continue;const[,y,k]=pj(0,q);g.fillStyle='rgba(168,106,53,.3)';g.fillRect(0,y,390,10*k)}g.restore();
     // 見物席・木・花：おくから
     for(let i=20;i>=0;i--){const n=i+Math.floor(scroll*.5),q=(i-(scroll*.5)%1)*1.5+.55;if(q<.5||q>28)continue;for(const d of[-1,1]){const[x,y,k]=pj(d*318,q),im=n%3===1?s.tree[n%2]:s.crowd[(n*2+(d>0?1:0))%6],w=im.lw*k*1.25,h=im.lh*k*1.25,jy=Math.abs(Math.sin(t*9+n))*6*k*(n%3!==1?1:0);if(x+w/2<0||x-w/2>390)continue;g.drawImage(im,x-w/2,y-h-jy,w,h)}
      const[fx,fy,fk]=pj((hs(n)-.5)*2*200*(hs(n)>.5?1.6:1.6),q);if(Math.abs(fx-195)>60*fk&&fk<2.4){g.save();g.translate(fx,fy);g.scale(fk,fk);stroke(g,[[0,0],[0,-16]],3,GN);for(let a=0;a<5;a++){circ(g,Math.cos(a*1.257)*6,-20+Math.sin(a*1.257)*6,4.6);g.fillStyle=n%2?VE:CR;g.fill()}circ(g,0,-20,3.6);g.fillStyle=GO2;g.fill();g.restore()}}
     // あいて
     const f=FO[no];if(mode==='intro'||mode==='rub'||mode==='run'){const zz=mode==='intro'?lerp(no===2?26:20,no===2?2.5:2.9,eOut(mt/1.1)):mode==='rub'?z:z,k=2.9/Math.max(.9,zz),[x,y]=pj(0,zz),w=no===2&&mode==='run'&&balls<3?3.4:0;const z2=w||zz,k2=w?2.9/w:k,p2=w?pj(0,w):[x,y];g.save();g.translate(p2[0]+Math.sin(t*1.4)*(w?26:0),p2[1]);ell(g,0,0,58*k2,13*k2);g.fillStyle='rgba(59,35,19,.3)';g.fill();g.scale(k2*1.0,k2);f.d(g,t,{fire:w?clamp(1.3-z/9):no===2&&mode==='intro'?Math.max(0,Math.sin(mt*3)):0});g.restore();
      if(mode==='run'){const[tx,ty,r]=tpos();if(no===2&&balls<3)flame(g,tx,ty,r*1.25,t);if(z<14)targ(g,tx,ty,Math.max(8,r),t);if(z<4.6){const q=clamp((z-1.1)/3.5);g.lineWidth=5;g.strokeStyle=z<1.75?GO2:CR;circ(g,tx,ty,r+q*95);g.stroke();g.lineWidth=1.8;g.strokeStyle=K;circ(g,tx,ty,r+q*95+3.4);g.stroke()}}}
     if(mode==='hit'&&fl){g.save();g.translate(fl.x,fl.y-60*fl.s);g.rotate(fl.r);g.scale(fl.s,fl.s);g.translate(0,80);if(mt<2.1)f.d(g,t,{dz:1});g.restore();if(mt<.32){const k=mt/.32,x=tip.x,y=tip.y;g.save();g.translate(x,y);g.rotate(.2);ink(g,()=>{g.beginPath();for(let i=0;i<32;i++){const a=i/32*TAU,q=(i%2?90:190+hs(i)*60)*(.5+k*.8);g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath()},gold(g,-150,150,t*4),4);ink(g,()=>circ(g,0,0,66*(1-k)),CR,3);g.restore()}
      if(mt>2.05&&mt<2.7){const k=Math.sin(clamp((mt-2.05)/.6)*Math.PI),x=clamp(fl.x,60,330),y=clamp(fl.y,top+50,H*.35);g.save();g.translate(x,y);g.rotate(mt*3);for(const r of[0,Math.PI/4]){g.rotate(r);ink(g,()=>poly(g,[[-34*k,0],[-5*k,-5*k],[0,-34*k],[5*k,-5*k],[34*k,0],[5*k,5*k],[0,34*k],[-5*k,5*k]]),GO2,1.6)}g.restore()}}
     // 集中線
     if(mode==='run'||(mode==='hit'&&mt<.5)){g.fillStyle=slow<.6?'rgba(59,35,19,.5)':'rgba(251,243,220,.55)';for(let i=0;i<22;i++){const a=i/22*TAU+hs(i+(t*14|0))*.3,r=170+hs(i*3+(t*14|0))*90;g.beginPath();g.moveTo(195+Math.cos(a)*r,H*.45+Math.sin(a)*r*1.5);g.lineTo(195+Math.cos(a-.018)*620,H*.45+Math.sin(a-.018)*800);g.lineTo(195+Math.cos(a+.018)*620,H*.45+Math.sin(a+.018)*800);g.fill()}}
    }else{
     for(let i=0;i<9;i++){const x=((i*57-scroll*140)%513+513)%513-40,y=hz+14+(i%3)*18;g.save();g.translate(x,y);stroke(g,[[0,8],[0,-6]],2.6,GN);for(let a=0;a<5;a++){circ(g,Math.cos(a*1.257)*4.6,-9+Math.sin(a*1.257)*4.6,3.6);g.fillStyle=i%2?VE:CR;g.fill()}circ(g,0,-9,2.8);g.fillStyle=GO2;g.fill();g.restore()}
    }
    g.restore();
    // わく
    const fr=(o,lw,c)=>{g.lineWidth=lw;g.strokeStyle=c;g.strokeRect(X0-o,top-o,W+o*2,bot-top+o*2)};fr(2,11,K);fr(2,6.6,gold(g,0,390,t));for(const[x,y]of[[X0-2,top-2],[X0+W+2,top-2],[X0-2,bot+2],[X0+W+2,bot+2]])ink(g,()=>poly(g,[[x-11,y],[x,y-11],[x+11,y],[x,y+11]]),VE,2);
    vine(g,13,top+60,13,bot-10,Math.round((bot-top)/46),t);vine(g,377,top+20,377,bot-10,Math.round((bot-top)/42),t+2,GN);
    // らんがいの ドラゴン（さいしょから いる）
    if(!(no===2&&mode!=='title')){g.save();g.translate(17,top+34);const q=no===1&&mode==='hit'&&mt>1.6?rnd(-2,2):0;g.translate(q,q);const P=[];for(let i=0;i<=18;i++)P.push([Math.sin(i*.75+1)*7,i*6]);stroke(g,P,11,K);stroke(g,P,7.4,GN);ink(g,()=>{g.beginPath();g.moveTo(-11,4);g.quadraticCurveTo(-12,-14,4,-14);g.lineTo(18,-8);g.quadraticCurveTo(20,0,10,2);g.lineTo(2,8);g.closePath()},GN,2);circ(g,3,-7,2.4);g.fillStyle=(t%4)>3.8?GN:GO2;g.fill();ink(g,()=>poly(g,[[-4,-12],[-10,-24],[3,-14]]),GO,1.6);ink(g,()=>{g.beginPath();g.moveTo(4,30);g.quadraticCurveTo(24,14,26,30);g.quadraticCurveTo(16,32,16,42);g.closePath()},VE,1.8);g.restore()}
    // 主人公と やり（わくから はみ出す）
    if(!big2){const hx=132+(mode==='miss'?Math.sin(mt*20)*14:0),yy=H-100+(hurt>0?Math.sin(hurt*30)*5:0),k=eOut(lun),lx=tip.x,ly=tip.y-lun*16;
     if(mode==='rub'||mode==='run')for(let i=0;i<5;i++){const q=(t*4+i*.2)%1;if(sp>.2)ink(g,()=>circ(g,hx-60+i*30,yy+50+q*40,(8+i%2*6)*sp*(1-q*.5)),CR,1.8)}
     lance(g,292,H+34,lx,ly,lun,t);
     g.save();g.translate(hx,yy);if(hurt>.3)g.rotate(Math.sin(hurt*16)*.2);back(g,t,sp,{lean});g.restore();
     if(mode==='rub'){const hw=Math.sin(t*22)*30;lettuce(g,hx+150,H-190+hw*.4,.9,t);}
    }else{g.save();g.translate(mode==='end'?182:176,bot-14);g.scale(mode==='end'?.98:1,mode==='end'?.98:1);side(g,t,mode==='end'?{eat:Math.sin(t*12)>0,up:1}:{run:.25});if(mode==='end')lettuce(g,132,-30,.92,t,1);g.restore()}
    for(const p of ps){g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,Math.cos(p.r*1.7));g.globalAlpha=clamp(p.l*3);poly(g,[[-p.s,0],[0,-p.s*.6],[p.s,0],[0,p.s*.6]]);g.fillStyle=p.c;g.fill();g.lineWidth=1.1;g.strokeStyle=K;g.stroke();g.restore()}
    g.restore();
    if(hurt>.9){g.fillStyle=`rgba(201,63,40,${(hurt-.9)*1.2})`;g.fillRect(0,0,390,H)}
    // 文字
    if(mode==='title'){g.save();g.translate(195,lerp(54,bot,.2));g.rotate(-.05);big(g,'とつげき！',0,0,58,GO2,0,1+Math.sin(t*3)*.02);g.restore();const y=bot+22;ink(g,()=>{g.beginPath();g.rect(26,y,62,62)},LA,3);g.lineWidth=3.4;g.strokeStyle=gold(g,26,90,t);g.strokeRect(31,y+5,52,52);otext(g,'カ',57,y+32,45,F,GO2,K,5);text(g,'タツムリきし',96,y+34,43,F,K,'left');
      lines(g,'むかし むかし、金の レタスを かけて\nカタツムリに のった うさぎが おりました。',195,y+88,15.5,26,F,K);lines(g,'やりで まとを ねらって\n金の わが 重なったら ゆびを はなせ！',195,y+150,17,27,F,VE);if((t*1.6%1)<.7)text(g,'さわって しゅつじん',195,H-34,19,F,LA)}
    if(mode==='intro'){const k=eBack(mt*2.4)*(mt>(no===2?2.3:1.6)?1-clamp((mt-(no===2?2.3:1.6))*5):1);banner(g,FO[no].n,H*.16,26,'r',k);if(k>.5)otext(g,no===2?'絵の わくから 出てきた！？':no?'だい2せん':'だい1せん',195,H*.16+44,17,F,CR,K,5)}
    if(mode==='rub'){banner(g,rub<.08?'のそ のそ のそ':'もっと もっと！',H*.15,23,'g');otext(g,'ゆびで ゴシゴシ！ レタスを くわせろ',195,H*.15+42,17.5,F,CR,K,5);const y=H-30;ink(g,()=>{g.beginPath();g.rect(56,y-10,278,20)},CR);g.fillStyle=gold(g,56,334,t*2);g.fillRect(58,y-8,274*rub,16);const x=60+268*rub;lettuce(g,x,y,.5,t);text(g,'スピード',195,y+1,13,F,K)}
    if(mode==='run'){if(!grab&&z>2.3)otext(g,'おしながら やりを うごかせ',195,H*.13,18.5,F,CR,K,6);else if(slow<.6)big(g,grab?'はなせ！':'おせ！',195,H*.14,40,z<1.75?GO2:CR,0,1+Math.sin(t*24)*.05);else otext(g,'まとに やりの 先を あわせろ',195,H*.13,18.5,F,CR,K,6)}
    if(msgT<.95&&mode!=='title'&&mode!=='end'){const k=eBack(msgT*6);g.globalAlpha=clamp((.95-msgT)*5);big(g,msg,195,H*.26,Math.min(50,340/msg.length*1.05),GO2,msgR,k);g.globalAlpha=1}
    if(mode==='end'){banner(g,'めでたし めでたし',28,20,'r',eBack(mt*2));const y=bot+16;g.save();g.globalAlpha=smooth(mt*2-.6);text(g,'金の レタスは とても おいしかった。',195,y+20,18,F,K);text(g,`みごと ${perf}回`,118,y+56,20,F,VE);text(g,`すれちがい ${passes}回`,270,y+56,20,F,LA);const n=perf>=4&&!passes?3:perf>=2?2:1;for(let i=0;i<3;i++){if(i<n)lettuce(g,135+i*60,y+98,.62,t+i,1);else{g.globalAlpha*=.3;lettuce(g,135+i*60,y+98,.45,t);g.globalAlpha=smooth(mt*2-.6)}}endB.draw(g,y+136);g.restore()}
   }}
};
const hs=a=>{const v=Math.sin(a*127.1+3.7)*43758.5453;return v-Math.floor(v)};
GAMES.push(def);
}
