// 12. カバ子の うちゅうラーメン：60年代の いんさつ物ふう。はじいて ラーメンを なげる。
'use strict';
DEFS[12]=()=>{
const F='Retro',B='Pop3',K='#2a1433',CR='#fdeccb',TE='#0e6f78',TL='#13808a',OR='#f4572a',MU='#f7b733',PI='#f78fa7',MV='#b58acb',MV2='#9a6cb8',AQ='#8fd8cf',RD='#c9263e';
// 3日間：t=お店の 時間, sp=おきゃくさんの はやさ, iv=来る 間, wv=ふらふら とぶ, pal=空の 色
const DAY=[{n:'オープンの 日',t:22,sp:0,iv:1.7,wv:0,pal:[TE,TL,'#0b5a63','#1c97a0']},{n:'うわさの 日',t:28,sp:9,iv:1.45,wv:.5,pal:['#57306f','#653a80','#43235a','#8a5aa6']},{n:'おまつりの 日',t:30,sp:13,iv:1.25,wv:.6,pal:['#8f2f4a','#a03a55','#6f2038','#c65a72']}];
/* いんさつの ずれ：色を すこし ずらして ぬり、線は あとから */
const pr=(g,path,fill,lw=2.6,dx=2.4,dy=2)=>{if(fill){g.save();g.translate(dx,dy);path();g.fillStyle=fill;g.fill();g.restore()}if(lw){path();g.lineWidth=lw;g.strokeStyle=K;g.lineJoin='round';g.lineCap='round';g.stroke()}};
let dotP={};const dots=(g,col,sp=6,r=1.5)=>{const k=col+sp+r;if(!dotP[k])dotP[k]=sprite(sp,sp,c=>{c.fillStyle=col;circ(c,sp/4,sp/4,r);c.fill();circ(c,sp*.75,sp*.75,r);c.fill()},2);const p=g.createPattern(dotP[k],'repeat');return p};
const shadeDots=(g,path,col,sp,r)=>{g.save();path();g.clip();g.scale(.5,.5);g.fillStyle=dots(g,col,sp,r);g.fillRect(-600,-600,1200,1200);g.restore()};
const star4=(g,x,y,r,rot,c,k=.13)=>{g.save();g.translate(x,y);g.rotate(rot);g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,q=i%2?r*k:(i%4?r*.62:r);g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.fill();g.restore()};
const star5=(g,x,y,r,rot,c,ln=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i/10*TAU,q=i%2?r*.5:r;g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.fill();if(ln){g.lineWidth=2.4;g.strokeStyle=K;g.lineJoin='round';g.stroke()}g.restore()};
const burst=(g,x,y,r1,r2,n,rot)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=rot+i/(n*2)*TAU,r=i%2?r1:r2;g[i?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath()};
const atom=(g,x,y,s,t,c)=>{g.save();g.translate(x,y);g.scale(s,s);g.strokeStyle=c;g.lineWidth=2;for(let i=0;i<3;i++){ell(g,0,0,34,12,i*Math.PI/3+.3);g.stroke();const a=t*2+i*2,q=i*Math.PI/3+.3,ex=Math.cos(a)*34,ey=Math.sin(a)*12;circ(g,ex*Math.cos(q)-ey*Math.sin(q),ex*Math.sin(q)+ey*Math.cos(q),4);g.fillStyle=OR;g.fill()}circ(g,0,0,7);g.fillStyle=MU;g.fill();g.restore()};
const boom=(g,x,y,s,r,c)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);g.beginPath();g.moveTo(-60,20);g.quadraticCurveTo(-10,-50,60,16);g.quadraticCurveTo(72,34,52,34);g.quadraticCurveTo(0,-4,-46,38);g.quadraticCurveTo(-68,40,-60,20);g.fillStyle=c;g.fill();g.restore()};
let BG=null,BD=-1;const bg=(d=0)=>{if(BG&&BD===d)return BG;if(BG)BG.width=BG.height=1;BD=d;const PL=DAY[d].pal;return BG=sprite(390,880,g=>{const R=rng(12);g.fillStyle=PL[0];g.fillRect(0,0,390,880);g.save();g.translate(195,455);g.fillStyle=PL[1];for(let i=0;i<16;i++){const a=i/16*TAU;poly(g,[[0,0],[Math.cos(a)*900,Math.sin(a)*900],[Math.cos(a+TAU/32)*900,Math.sin(a+TAU/32)*900]]);g.fill()}g.restore();
  boom(g,60,170,1.5,.4,PL[2]);boom(g,330,700,1.7,-2.4,PL[2]);boom(g,340,250,.9,2,PL[3]);boom(g,50,640,.9,-.6,PL[3]);
  for(let y=0;y<880;y+=9)for(let x=(y/9%2)*4.5;x<390;x+=9){const d=hyp((x-195)/1,(y-455)/1.9)/235,r=(d-.62)*4.2;if(r>.4){circ(g,x,y,Math.min(3.6,r));g.fillStyle='rgba(42,20,51,.34)';g.fill()}}
  for(let i=0;i<34;i++)star4(g,R()*390,R()*880,3+R()*9,0,R()<.3?MU:CR,.18);
  for(const[x,y,r,c,rg]of[[62,96,24,OR,1],[344,140,14,PI,0],[36,792,16,MU,0],[338,812,28,AQ,1]]){if(rg){ell(g,x,y,r*1.9,r*.45,-.35);g.strokeStyle=CR;g.lineWidth=4;g.stroke()}pr(g,()=>circ(g,x,y,r),c,2);shadeDots(g,()=>{g.beginPath();g.arc(x,y,r,-.6,2.2);g.closePath()},K,6,1.4);if(rg){g.beginPath();g.ellipse(x,y,r*1.9,r*.45,-.35,.15,Math.PI-.15);g.strokeStyle=CR;g.lineWidth=4;g.stroke()}}},2)};
/* どんぶり */
const bowl=(g,x,y,s,rot=0,t=0,big)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  for(let i=0;i<3;i++){g.strokeStyle='rgba(253,236,203,.75)';g.lineWidth=2.4;g.lineCap='round';g.beginPath();for(let k=0;k<=6;k++){const yy=-14-k*3;g[k?'lineTo':'moveTo']((i-1)*8+Math.sin(t*9+k*.9+i)*3,yy)}g.stroke()}
  pr(g,()=>ell(g,0,-6,22,7),MU,2.4);g.strokeStyle='#fff2b8';g.lineWidth=2.6;for(let i=0;i<4;i++){g.beginPath();g.arc(-9+i*6,-6,4,0,Math.PI);g.stroke()}circ(g,9,-9,5);g.fillStyle='#fff';g.fill();circ(g,9,-9,2.6);g.fillStyle=PI;g.fill();ell(g,-8,-9,6,3.4,.3);g.fillStyle='#b4552e';g.fill();
  pr(g,()=>{g.beginPath();g.moveTo(-22,-5);g.quadraticCurveTo(-20,17,-8,17);g.lineTo(8,17);g.quadraticCurveTo(20,17,22,-5);g.quadraticCurveTo(0,5,-22,-5)},big?MU:OR,2.4);g.strokeStyle=CR;g.lineWidth=2.2;for(let i=0;i<4;i++){g.beginPath();g.rect(-14+i*8,4,4,4);g.stroke()}g.restore()};
/* カバ子。足もとが 原点 */
function kaba(g,o){const t=o.t,a=o.dir===undefined?-.6:o.dir,th=o.th||0,bob=Math.sin(t*6)*2,sw=o.sw||0;g.save();g.rotate(sw*.12);
  // 足と ローラースケート
  for(const s of[-1,1]){g.save();g.translate(s*17+Math.sin(t*5+s)*3,-2);g.rotate(s*.08+Math.sin(t*5+(s>0?0:2))*.14);pr(g,()=>rr(g,-9,-32,18,20,6),MV);pr(g,()=>{g.beginPath();g.moveTo(-11,-20);g.lineTo(10,-20);g.lineTo(11,-10);g.quadraticCurveTo(22,-8,21,0);g.lineTo(-12,0);g.closePath()},CR);g.fillStyle=OR;g.fillRect(-11,-15,20,3);for(const q of[-7,3,14])pr(g,()=>circ(g,q,4,4.6),OR,2);g.restore()}
  g.translate(0,bob*.5);
  // うしろの うで（おぼん）
  const f=Math.cos(a)>=0?1:-1;g.save();g.scale(f,1);g.save();g.translate(-32,-66);g.rotate(.5+Math.sin(t*4)*.06);pr(g,()=>rr(g,-9,-4,17,38,8),MV);g.restore();
  g.save();g.translate(-52,-46+bob);pr(g,()=>ell(g,0,0,26,6),AQ);for(let i=0;i<3;i++)bowl(g,(i%2?2:-2),-14-i*17+Math.sin(t*6+i)*1.4,.72,Math.sin(t*5+i)*.05,t);g.restore();g.restore();
  // からだ
  pr(g,()=>{g.beginPath();g.moveTo(-26,-84);g.bezierCurveTo(-52,-50,-50,-22,-42,-18);g.quadraticCurveTo(0,-8,42,-18);g.bezierCurveTo(50,-22,52,-50,26,-84);g.closePath()},MU);
  const sk=()=>{g.beginPath();g.moveTo(-46,-34);g.lineTo(-52,-16);for(let i=0;i<=8;i++){g.quadraticCurveTo(-52+i*13-6,-6,-52+i*13,-15)}g.lineTo(46,-34);g.closePath()};pr(g,sk,OR,2.4);shadeDots(g,sk,K,7,1.1);
  pr(g,()=>{g.beginPath();g.moveTo(-17,-70);g.lineTo(17,-70);g.lineTo(27,-30);g.quadraticCurveTo(0,-14,-27,-30);g.closePath()},CR,2.2);star4(g,0,-46,11,t*.5,OR,.3);
  // なげる うで
  g.save();const ax=f*30,ay=-74;g.translate(ax,ay);const pull=th>.55?(1-(th-.55)/.45):th/.55;let ang=a+(th>0?(th>.55?-f*1.9*(1-pull):0):0),len=th>0&&th<=.55?46:34;if(!th)ang=a*.3+(f>0?-.55:Math.PI*.7+.55)+Math.sin(t*4)*.1;g.rotate(ang);pr(g,()=>rr(g,-8,-9,len,18,9),MV);pr(g,()=>circ(g,len-4,0,10),MV2);if(o.hold)bowl(g,len+12,-4,.95,-ang,t,o.big);g.restore();
  // 頭
  g.translate(Math.cos(a)*3,-92+bob);g.rotate(Math.cos(a)*.07);
  for(const s of[-1,1]){pr(g,()=>circ(g,s*36,-30,9),MV);circ(g,s*36,-30,4);g.fillStyle=PI;g.fill()}
  // かみ
  const hr=()=>{g.beginPath();g.moveTo(-34,-30);g.bezierCurveTo(-44,-52,-32,-60,-28,-66);g.bezierCurveTo(-34,-92,-16,-106,0,-106);g.bezierCurveTo(18,-106,34,-92,28,-66);g.bezierCurveTo(34,-60,44,-50,34,-30);g.closePath()};
  g.save();g.translate(0,-92);for(const s of[-1,1]){g.save();g.rotate(s*.6);pr(g,()=>rr(g,-2,-34,4,44,2),CR,2);circ(g,0,-34,4);g.fillStyle=OR;g.fill();g.restore()}g.restore();pr(g,hr,OR);shadeDots(g,()=>{g.beginPath();g.ellipse(16,-66,20,40,0,0,TAU)},RD,7,1.6);
  g.strokeStyle=K;g.lineWidth=2.2;for(const[y,w]of[[-58,28],[-72,25],[-87,19]]){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(0,y+9,w,y);g.stroke()}
  g.save();g.translate(-20,-62);g.rotate(-.3);for(const s of[-1,1])pr(g,()=>{g.beginPath();g.moveTo(0,0);g.lineTo(s*17,-10);g.lineTo(s*17,10);g.closePath()},PI,2.2);pr(g,()=>circ(g,0,0,5),MU,2);g.restore();
  // 顔
  pr(g,()=>{g.beginPath();g.moveTo(-32,-30);g.bezierCurveTo(-28,-50,28,-50,32,-30);g.bezierCurveTo(34,-18,50,-14,50,2);g.bezierCurveTo(50,24,-50,24,-50,2);g.bezierCurveTo(-50,-14,-34,-18,-32,-30)},MV);
  const mz=()=>{g.beginPath();g.ellipse(0,1,47,20,0,0,TAU)};mz();g.fillStyle='#cfa9de';g.fill();shadeDots(g,()=>{g.beginPath();g.ellipse(0,14,40,9,0,0,TAU)},MV2,7,1.6);
  for(const s of[-1,1]){ell(g,s*17,-8,5.5,3.6,s*.3);g.fillStyle=K;g.fill();ell(g,s*40,2,6,4);g.fillStyle=PI;g.fill()}
  // 目
  const ex=Math.cos(a)*3,ey=Math.sin(a)*2.5,bl=(t*.31%1)>.96||o.face==='sm';for(const s of[-1,1]){const x=s*14,y=-30;pr(g,()=>ell(g,x,y,9.5,10.5),AQ,2.2,0,0);if(bl){g.fillStyle=AQ;ell(g,x,y,8.4,9.4);g.fill();g.lineWidth=3;g.beginPath();g.arc(x,y-2,7,.3,Math.PI-.3);g.stroke()}else{g.save();ell(g,x,y,8.5,9.5);g.clip();g.fillStyle='#fff';g.fillRect(x-10,y-3,20,14);circ(g,x+ex,y+3+ey*.6,4.6);g.fillStyle=K;g.fill();circ(g,x+ex+1.6,y+1.4,1.6);g.fillStyle='#fff';g.fill();g.restore();g.lineWidth=2.6;g.beginPath();g.moveTo(x-9,y-3);g.lineTo(x+9,y-3);g.stroke()}
    g.lineWidth=2.4;for(let k=0;k<3;k++){g.beginPath();g.moveTo(x+s*(6+k*1.5),y-5-3*(2-k)*.6+2);g.lineTo(x+s*(13+k*1.4),y-13+k*4);g.stroke()}}
  // 口
  if(o.face==='yell'||th>.0){pr(g,()=>{g.beginPath();g.moveTo(-26,6);g.quadraticCurveTo(0,1,26,6);g.quadraticCurveTo(20,31,0,31);g.quadraticCurveTo(-20,31,-26,6)},RD,2.4,0,0);ell(g,0,24,12,6);g.fillStyle=PI;g.fill();for(const s of[-1,1])pr(g,()=>rr(g,s*13-5,20,10,-12+0,2),'#fff',0);for(const s of[-1,1])pr(g,()=>{g.beginPath();g.rect(s*13-4.5,5,9,9)},'#fff',2,0,0)}
  else{g.lineWidth=2.8;g.beginPath();g.moveTo(-32,6);g.quadraticCurveTo(0,20,32,6);g.stroke();for(const s of[-1,1])pr(g,()=>{g.beginPath();g.rect(s*14-4.5,10.5,9,8)},'#fff',2,0,0)}
  for(const s of[-1,1])star4(g,s*46,-14,8,t*2,MU,.4);
  g.restore()}
/* おきゃくさん */
const AC=[['#8fcf5a',PI],[PI,MU],[MU,OR],[AQ,'#e86a9a']];
function guest(g,c,t){const[bc,sc]=AC[c.k],hp=c.st==='ok',mo=hp?0:c.eat>0?.25+Math.abs(Math.sin(t*26))*.5:.55+Math.sin(t*5+c.ph)*.18,bg=c.need>1?1.18:1;g.save();g.translate(c.x,c.y);g.rotate((hp?c.t*9:0)+Math.sin(t*3+c.ph)*.1);const s=bg*(c.eat>0?1+Math.sin(c.eat*20)*.08:1)*(hp?Math.max(.1,1-c.t*.35):1);g.scale(s,s);
  g.save();g.translate(0,-6);
  if(c.k===0){pr(g,()=>{g.beginPath();g.moveTo(-20,10);g.bezierCurveTo(-24,-40,24,-40,20,10);g.closePath()},bc);for(const q of[-1,1]){g.lineWidth=2.4;g.strokeStyle=K;g.beginPath();g.moveTo(q*8,-26);g.quadraticCurveTo(q*10,-40,q*18,-42);g.stroke();pr(g,()=>circ(g,q*18,-42,4.5),sc,2)}eye(g,0,-14,9,hp)}
  else if(c.k===1){pr(g,()=>rr(g,-13,-40,26,52,13),bc);for(let i=0;i<3;i++)eye(g,(i-1)*13,-44-(i===1?9:0),6.5,hp);g.fillStyle=sc;for(let i=0;i<3;i++){ell(g,(i-1)*7,-2-(i%2)*4,2.6,2.6);g.fill()}}
  else if(c.k===2){pr(g,()=>{g.beginPath();g.moveTo(-26,10);g.quadraticCurveTo(-4,-30,0,-46);g.quadraticCurveTo(4,-30,26,10);g.closePath()},bc);eye(g,-7,-12,6,hp);eye(g,7,-12,6,hp);star4(g,0,-48,9,t*3,sc,.4)}
  else{for(const q of[-1,1])pr(g,()=>{g.beginPath();g.moveTo(q*4,-28);g.lineTo(q*22,-40);g.lineTo(q*22,-10);g.closePath()},bc);pr(g,()=>circ(g,0,-12,22),bc);eye(g,-9,-18,7,hp);eye(g,9,-18,7,hp);ell(g,-15,-7,4,2.6);g.fillStyle=sc;g.fill();ell(g,15,-7,4,2.6);g.fill()}
  // 口
  const my=c.k===1?-22:c.k===2?1:2;if(hp){g.lineWidth=2.8;g.strokeStyle=K;g.beginPath();g.arc(0,my-5,7,.2,Math.PI-.2);g.stroke()}else{pr(g,()=>ell(g,0,my,8,8*mo),RD,2.2,0,0);if(c.eat>0){g.strokeStyle='#fff2b8';g.lineWidth=2.4;for(let i=0;i<3;i++){g.beginPath();g.moveTo((i-1)*4,my);g.quadraticCurveTo((i-1)*7+Math.sin(t*30+i)*3,my+10,(i-1)*5,my+20);g.stroke()}}else{g.fillStyle=AQ;ell(g,6,my+8+((t*18+c.ph*9)%9),2.4,3.6);g.fill()}}
  g.restore();
  // えんばん
  pr(g,()=>{g.beginPath();g.moveTo(-36,8);g.quadraticCurveTo(0,-7,36,8);g.quadraticCurveTo(20,25,0,25);g.quadraticCurveTo(-20,25,-36,8)},CR);shadeDots(g,()=>{g.beginPath();g.moveTo(-34,13);g.quadraticCurveTo(0,20,34,13);g.quadraticCurveTo(16,27,0,26);g.quadraticCurveTo(-18,27,-34,13)},K,7,1.4);for(let i=0;i<4;i++){circ(g,-19+i*12.6,11+(i%3?2:0),3.3);g.fillStyle=(t*5+i|0)%2?OR:MU;g.fill()}
  g.restore();
  if(c.need>1&&!hp){for(let i=0;i<c.need;i++){const x=c.x+(i-(c.need-1)/2)*17,y=c.y+38;g.globalAlpha=i<c.got?.35:1;bowl(g,x,y,.36,0,0);g.globalAlpha=1}}}
const eye=(g,x,y,r,hp)=>{if(hp){circ(g,x,y,r);g.fillStyle='#fff';g.fill();g.lineWidth=2.6;g.strokeStyle=K;g.stroke();g.beginPath();g.arc(x,y+2,r*.55,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{pr(g,()=>circ(g,x,y,r),'#fff',2.4,0,0);circ(g,x,y+r*.18,r*.5);g.fillStyle=K;g.fill();circ(g,x+r*.2,y-r*.1,r*.18);g.fillStyle='#fff';g.fill()}};
/* 大ものの おきゃくさん */
function boss(g,b,t){g.save();g.translate(b.x,b.y);const s=1+b.fat*.16+Math.sin(b.eat*40)*.02*(b.eat>0?1:0);g.scale(s*(1+b.fat*.1),s);const mo=b.st==='full'?0:b.st==='burp'?.55:b.eat>0?.62+Math.sin(t*34)*.3:.9+Math.sin(t*4)*.1;
  ell(g,0,16,210,38,-.12);g.strokeStyle=MU;g.lineWidth=15;g.stroke();ell(g,0,16,210,38,-.12);g.strokeStyle=K;g.lineWidth=2.4;g.stroke();
  const bd=()=>circ(g,0,0,132);pr(g,bd,OR,3.4,4,3);g.save();bd();g.clip();g.fillStyle='#d93f22';for(const[y,h]of[[-92,16],[-52,9],[66,20],[104,12]]){g.fillRect(-140,y+Math.sin(t+y)*3,280,h)}g.restore();shadeDots(g,()=>{g.beginPath();g.arc(0,0,130,-.5,2.1);g.closePath()},K,9,2);
  for(const q of[-1,1]){pr(g,()=>{g.beginPath();g.moveTo(q*70,-100);g.quadraticCurveTo(q*84,-168,q*122,-160);g.quadraticCurveTo(q*106,-126,q*100,-78);g.closePath()},CR,3);
    if(b.st==='full'){pr(g,()=>circ(g,q*52,-56,27),'#fff',3,0,0);g.lineWidth=5;g.beginPath();g.arc(q*52,-50,14,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{pr(g,()=>circ(g,q*52,-56,27),'#fff',3,0,0);circ(g,q*52-q*4,-50+Math.sin(t*3)*3,12);g.fillStyle=K;g.fill();circ(g,q*52-q*4+4,-56,4);g.fillStyle='#fff';g.fill();g.fillStyle='#d93f22';g.beginPath();g.moveTo(q*22,-66);g.lineTo(q*84,-94);g.lineTo(q*20,-92);g.fill();g.lineWidth=4;g.strokeStyle=K;g.beginPath();g.moveTo(q*22,-66);g.lineTo(q*84,-88);g.stroke()}ell(g,q*96,-14,17,11);g.fillStyle=PI;g.fill()}
  if(b.st==='full'){g.lineWidth=5;g.strokeStyle=K;g.beginPath();g.arc(0,16,46,.25,Math.PI-.25);g.stroke()}else{const m=()=>ell(g,0,44,72,60*mo);pr(g,m,K,3.4,0,0);g.save();m();g.clip();ell(g,0,44+50*mo,52,30);g.fillStyle=RD;g.fill();ell(g,0,44+58*mo,34,18);g.fillStyle=PI;g.fill();g.fillStyle='#fff';for(let i=0;i<6;i++){poly(g,[[-66+i*22,44-62*mo],[-44+i*22,44-62*mo],[-55+i*22,44-30*mo]]);g.fill()}if(b.st!=='burp')for(let i=0;i<3;i++){const a=t*5+i*2.1;g.strokeStyle='rgba(143,216,207,.55)';g.lineWidth=3;g.beginPath();g.arc(0,44,22+i*13,a,a+2);g.stroke()}g.restore()}
  g.restore()}
const title=(g,s,x,y,sz,c,sh=K,k=1)=>{g.save();g.translate(x,y);g.scale(k,k);g.font=`${sz}px ${F}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=sz*.3;g.strokeStyle=sh;g.strokeText(s,3,4);g.strokeText(s,0,0);g.lineWidth=sz*.1;g.strokeStyle=c;g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore()};
const plate=(g,x,y,s,t)=>{g.save();g.translate(x,y);g.scale(s,s);pr(g,()=>ell(g,0,14,92,33),OR,3);pr(g,()=>ell(g,0,4,92,32),CR,3);g.save();ell(g,0,4,90,30);g.clip();for(let i=0;i<18;i++){if(i%2)continue;const a=i/18*TAU+t*.4,b=(i+1)/18*TAU+t*.4;poly(g,[[Math.cos(a)*66,4+Math.sin(a)*22],[Math.cos(a)*100,4+Math.sin(a)*34],[Math.cos(b)*100,4+Math.sin(b)*34],[Math.cos(b)*66,4+Math.sin(b)*22]]);g.fillStyle=K;g.fill()}g.restore();pr(g,()=>ell(g,0,2,64,21),AQ,2.4);for(let i=0;i<9;i++){const a=i/9*Math.PI;circ(g,Math.cos(a)*89,17+Math.sin(a)*28,4);g.fillStyle=(t*6+i|0)%3?MU:'#fff';g.fill()}g.restore()};

const def={id:'kabako',bg:TE,quit:{bg:K,fg:CR},
 thumb(g,w,h,t){g.drawImage(bg(),0,-(880-h)/2-40,390,880);g.save();g.translate(-5,0);const c={x:w-34,y:h*.33+Math.sin(t*2)*6,k:2,st:'',need:1,got:0,eat:0,ph:1};plate(g,w*.5,h-26,.78,t);g.save();g.translate(w*.5,h-22);const s=Math.min(1,(h-60)/205);g.scale(s,s);const th=(t*.7)%1;kaba(g,{t,dir:-.5,th:th<.25?1-th*4:0,hold:th>.6});g.restore();g.save();g.translate(c.x,c.y);g.scale(.62,.62);g.translate(-c.x,-c.y);guest(g,c,t);g.restore();if(th<.35)bowl(g,lerp(w*.66,w-30,th/.35),lerp(h*.55,h*.33,th/.35),.7,t*14,t);g.restore();title(g,'カバ子の',w*.5-4,22,21,MU);title(g,'うちゅうラーメン',w*.5,46,20.5,CR)}
};
def.create=H0=>{
  let H=H0,t=0,mode='title',mt=0,n=0,stars=5,combo=0,meter=0,rush=0,dir=-.5,th=0,rt=0,gt=0,sh=0,msg='',msgT=9,msgC=MU,press=null,fin=null,big=0,wave=0,spT=0,hint=1,spin=0,bestC=0,seq=0,bo=null,flash=0,rk=0,mult=0,day=0,sum=0,ez=0,n0=0;const s0=shell.load();if(s0){day=clamp(s0.st|0,0,2);sum=s0.s|0;n=n0=s0.n|0}
  let cyk=.55;const C=()=>[195,H*cyk],gs=[],bw=[],ps=[];
  const go=m=>{mode=m;mt=0},say=(s,c=MU)=>{msg=s;msgT=0;msgC=c};
  /* 曲：スイングの ラウンジ。テルミンと ビブラフォン */
  const CH=[[48,52,55,59],[45,52,55,60],[50,53,57,60],[43,53,57,59]],TM=[79,0,0,76,0,74,0,0,72,0,0,0,76,0,0,0,77,0,0,74,0,72,0,0,71,0,74,0,67,0,0,0,79,0,0,84,0,83,0,0,81,0,0,76,0,0,0,0,77,0,76,0,74,0,72,0,71,0,0,0,72,0,0,0];
  const vib=(f,T,v,p=0)=>au.tone({f,t:T,d:.12,r:.6,pl:1,v,rev:.35,pan:p});
  const mus=au.loop(k=>rush>0||mode==='boss'?(k%2?.088:.14):(k%2?.1:.158),(k,T)=>{const s=k%8,b=(k/8|0)%4,c=CH[b],hot=rush>0||mode==='boss';
    au.noise({t:T,d:s%4===0?.12:.05,f:7000,v:s%2?.025:.05,ft:'highpass',pan:.3});if(s===2||s===6)au.noise({t:T,d:.09,f:2400,v:.09,q:.7});if(hot&&(s===0||s===4))au.tone({f:120,to:46,sl:.1,d:.05,r:.12,pl:1,v:.4,t:T});
    if(s%2===0){const w=[c[0]-12,c[1]-12,c[2]-12,c[(s===6?3:0)]-12][s/2];au.tone({type:'triangle',f:mtof(w),d:.16,r:.1,v:.26,t:T,lp:700})}
    if(s===1||s===4||(s===7&&b%2))c.slice(1).forEach((q,i)=>vib(mtof(q+12),T,.05,-.4+i*.3));
    const m=TM[k%64];if(m&&(mode!=='title'||(k>>6)%2===0)){const pv=TM.slice(0,k%64).reverse().find(q=>q)||m;au.tone({type:'sine',f:mtof(pv),to:mtof(m),sl:.07,d:.24,r:.2,a:.05,v:.075,vib:9,vr:6.5,t:T,rev:.5});if(hot)vib(mtof(m+12),T,.05,.3)}});
  const slurp=v=>{au.noise({d:.24,f:700,to:3600,v:.14*v,q:3});au.tone({type:'sine',f:mtof(84+Math.min(9,mult)*2),d:.03,r:.3,pl:1,v:.12*v,rev:.3})};
  const pop=(x,y,k,cs,sp=230)=>{for(let i=0;i<k;i++){const a=rnd(TAU),v=rnd(sp*.4,sp);ps.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,c:pick(cs),s:rnd(5,11),l:rnd(.4,.9),k:i%3,r:rnd(TAU)})}if(ps.length>150)ps.splice(0,ps.length-150)};
  const add=(a,d,o={})=>gs.push(Object.assign({a,d,k:Math.random()*4|0,sp:58+DAY[day].sp+Math.min(20,(n-n0)*.3)-Math.min(26,ez*5),need:1,got:0,eat:0,ph:rnd(9),st:'',t:0,x:0,y:0},o));
  const shoot=(a,o={})=>{const[cx,cy]=C();dir=a;if(!o.rush){let bd=.42+Math.min(.4,ez*.09),ba=a;for(const c of gs){if(c.st)continue;const q=Math.atan2(c.y-(cy-60),c.x-cx),d=Math.abs(angd(a,q));if(d<bd){bd=d;ba=q}}a=dir=ba}th=1;bw.push({x:cx+Math.cos(a)*40,y:cy-60+Math.sin(a)*40,vx:Math.cos(a)*(o.rush?900:780),vy:Math.sin(a)*(o.rush?900:780),h:0,r:0,big:o.big,hs:new Set()});au.noise({d:.12,f:1200,to:3800,v:.16,q:1.2});au.tone({type:'triangle',f:300,to:620,sl:.08,d:.06,r:.06,v:.1})};
  const startRush=()=>{rush=5;meter=0;rk=0;say('大もり ラッシュ！',OR);sh=9;au.tone({type:'sawtooth',f:220,to:880,sl:.5,d:.5,r:.2,v:.1,lp:2500});for(let i=0;i<26;i++)add(rnd(TAU),430+i*30,{sp:92})};
  const BS={font:B,fg:K,bg:CR,ac:OR,acfg:'#fff',line:K,lw:2.6,r:23},endB=endButtons(BS),nb=buttons(BS,[{s:'つぎの 日へ',f:()=>{ez=0;day++;open()}},{s:'えらぶ',f:shell.menu}]),rb=retryButtons(BS,()=>{ez++;n=n0;open()});
  const open=()=>{n0=n;stars=5;combo=meter=rush=seq=spT=spin=0;bo=null;gs.length=bw.length=0;press=fin=null;go('play');add(0,250,{sp:22,k:0});say(`${day+1}日目！`,MU)};
  const rank=()=>sum>=12?3:sum>=8?2:1;
  const lose=()=>{go('lose');bw.length=0;rush=0;spin=0;[60,58,55,51].forEach((q,i)=>vib(mtof(q),au.now+.1+i*.2,.16))};
  const aim=(x,y)=>{const[cx,cy]=C();return Math.atan2(y-(cy-60),x-cx)};
  return{
   resize(h){H=h},stop(){mus.stop()},
   dbg:{gs,bw,get day(){return day},get sum(){return sum},get mode(){return mode},get n(){return n},get stars(){return stars},get rush(){return rush},get bo(){return bo},C,get bestC(){return bestC}},
   down(x,y){if(mode==='title'){if(mt>.4)open();return}if(mode==='close'){if(mt>.9)nb.hit(x,y);return}if(mode==='lose'){if(mt>.9)rb.hit(x,y);return}if(mode==='end'){if(mt>1)endB.hit(x,y);return}press={x,y,f:0};fin=[x,y]},
   move(x,y){fin=[x,y];if(!press||press.f||rush>0||mode==='boss')return;const d=hyp(x-press.x,y-press.y);if(d>26&&mode==='play'){press.f=1;hint=0;shoot(Math.atan2(y-press.y,x-press.x))}},
   up(x,y){if(press&&!press.f&&mode==='play'&&!(rush>0)){hint=0;shoot(aim(x,y))}press=null},
   update(dt){t+=dt;mt+=dt;msgT+=dt;gt+=dt;mus.update();sh*=Math.exp(-dt*7);flash=Math.max(0,flash-dt*3);cyk=lerp(cyk,mode==='boss'?.71:.55,1-Math.exp(-dt*2));th=Math.max(0,th-dt*4.4);const[cx,cy]=C();
    if(mode==='play'){spT-=dt;
     if(rush>0){rush-=dt;rk-=dt;if(fin){const a=aim(...fin);dir+=angd(dir,a)*(1-Math.exp(-dt*18))}else dir+=dt*4;spin+=dt*13;if(rk<=0){rk=.075;shoot(dir+rnd(-.05,.05),{rush:1})}if(rush<=0){spin=0;spT=1}}
     else if(mt>2.6&&spT<=0){seq++;wave=mt;const big3=seq%4===3,a=rnd(TAU);if(big3){const m=3+Math.min(2,seq/6|0);for(let i=0;i<m;i++)add(a,440+i*58,{k:seq%4,sp:50+DAY[day].sp*.5})}else if(seq%5===0||day===2&&seq%5===2)add(a,430,{need:day===2&&seq%5===2?2:3,sp:36+DAY[day].sp*.4});else{add(a,430);if(seq>5)add(a+rnd(1.6,4.6),470)}spT=Math.max(.72,DAY[day].iv+Math.min(.8,ez*.15)-seq*.05)}
     if(meter>=12&&rush<=0)startRush();
     if((mt>DAY[day].t&&rush<=0&&gs.filter(c=>!c.st).length<2||mt>DAY[day].t+12&&rush<=0)&&day<2){sum+=stars;shell.save({st:day+1,s:sum,n});go('close');gs.forEach(c=>{if(!c.st){c.st='ok';c.t=0}});[72,76,79,84].forEach((q,i)=>vib(mtof(q),au.now+i*.09,.15))}else if(mt>DAY[day].t&&rush<=0&&gs.filter(c=>!c.st).length<2||mt>DAY[day].t+12&&rush<=0){go('warn');say('',MU);sh=6;for(let i=0;i<4;i++)au.tone({type:'sawtooth',f:i%2?92:110,t:au.now+i*.32,d:.22,r:.1,v:.14,lp:900});gs.forEach(c=>{if(!c.st){c.st='ok'}})}}
    if(mode==='warn'&&mt>1.5){go('boss');bo={x:195,y:-200,need:Math.max(48,78-ez*8),got:0,eat:0,fat:0,st:'in',t:0};fin=null}
    if((mode==='lose'||mode==='close')&&bo)bo.t+=dt;if(mode==='end')bo.y=lerp(bo.y,Math.min(H*.27,228),1-Math.exp(-dt*3));
    if(mode==='boss'){bo.t+=dt;bo.eat=Math.max(0,bo.eat-dt);bo.fat=lerp(bo.fat,bo.got/bo.need,1-Math.exp(-dt*5));const by=Math.min(H*.23,196)+(mode==='end'?20:0);
     if(bo.st==='in'||bo.st==='eat'){bo.y=lerp(bo.y,by+Math.sin(bo.t*1.6)*10,1-Math.exp(-dt*2.4));bo.x=195+Math.sin(bo.t*1.15)*(bo.st==='eat'?92:0);if(bo.st==='in'&&bo.t>1.5){bo.st='eat';bo.t=0;bo.lim=13+ez*4;say('とまらない！ なげまくれ',OR);press=null}}
     if(bo.st==='eat'&&bo.t>bo.lim&&bo.got<bo.need){say('まにあわない！',PI);stars=0;sh=14;lose()}else if(bo.st==='eat'){rk-=dt;spin+=dt*13;if(fin){const a=aim(...fin);dir+=angd(dir,a)*(1-Math.exp(-dt*18))}else dir=lerp(dir,-Math.PI/2,dt*3);if(rk<=0&&(press||bo.t>5)){rk=.072;shoot(press?dir:aim(bo.x,bo.y),{rush:1})}
      if(bo.got>=bo.need){bo.st='burp';bo.t=0;spin=0;sh=20;flash=1;say('ゲフーーーッ！',MU);au.tone({type:'sawtooth',f:86,to:52,sl:1,d:1.1,r:.3,v:.3,vib:16,vr:24,lp:700,rev:.4});au.noise({d:1.2,f:300,v:.3,ft:'lowpass'});for(let i=0;i<46;i++)ps.push({x:bo.x,y:bo.y+46,vx:rnd(-330,330),vy:rnd(120,620),c:pick([MU,CR,PI]),s:rnd(8,18),l:rnd(.8,1.7),k:0,r:rnd(TAU)})}}
     if(bo.st==='burp'){bo.x=lerp(bo.x,195,dt*3);if(bo.t>1.5){bo.st='full';bo.t=0;[72,76,79,84,88].forEach((q,i)=>vib(mtof(q),au.now+i*.09,.14))}}
     if(bo.st==='full'&&bo.t>1.3){sum+=stars;go('end');shell.finish(rank())}}
    // どんぶり
    for(const b of bw){b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=dt*13;b.l=(b.l||0)+dt;for(const c of gs){if(c.st||b.hs.has(c)||hyp(c.x-b.x,c.y-6-b.y)>(c.need>1?50:44))continue;b.hs.add(c);b.h++;c.got++;c.eat=.35;n++;mult=b.h;slurp(rush>0?.5:1);if(c.got>=c.need){c.st='ok';c.t=0;pop(c.x,c.y,6,[MU,PI,CR]);if(rush<=0)meter++;combo++;if(b.h>1){bestC=Math.max(bestC,b.h);if(rush<=0){say(`${b.h}れん つらぬき！`,PI);meter++;sh=4+b.h}}}else{c.d+=26;b.dead=1}}
     if(bo&&bo.st==='eat'&&hyp(b.x-bo.x,(b.y-bo.y-44))<72){b.dead=1;bo.got++;bo.eat=.12;n++;mult=bo.got%8;if(bo.got%2)slurp(.55);if(bo.got%3===0)pop(b.x,b.y,2,[MU,CR,OR],180)}
     if(b.x<-60||b.x>450||b.y<-80||b.y>H+80)b.dead=1}for(let i=bw.length;i--;)if(bw[i].dead)bw.splice(i,1);
    for(const c of gs){c.eat=Math.max(0,c.eat-dt);if(c.st==='ok'){c.t+=dt;c.d+=dt*(120+c.t*900)}else if(c.st==='bite'){c.t+=dt;c.d+=dt*300}else{c.d-=c.sp*dt*(c.eat>0?.2:1);if(DAY[day].wv&&c.need<2)c.a+=Math.sin(t*2+c.ph)*DAY[day].wv*dt*.55;if(c.d<84){c.st='bite';c.t=0;stars=Math.max(0,stars-1);combo=0;sh=12;if(!stars&&mode==='play')lose();say('ガブッ！',PI);au.tone({type:'square',f:170,to:60,sl:.2,d:.2,r:.1,v:.2,lp:900});pop(c.x,c.y,8,[CR,OR])}}c.x=cx+Math.cos(c.a)*c.d;c.y=cy-34+Math.sin(c.a)*c.d}
    for(let i=gs.length;i--;)if((gs[i].st&&(gs[i].t>1.6||gs[i].d>720)))gs.splice(i,1);
    for(const p of ps){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-dt*1.6;p.vy*=1-dt*1.6;p.r+=dt*5;p.l-=dt}for(let i=ps.length;i--;)if(ps[i].l<=0)ps.splice(i,1);
   },
   draw(g,H){const[cx,cy]=C();g.save();if(sh>.3)g.translate(rnd(-1,1)*sh,rnd(-1,1)*sh);
    g.save();g.translate(195,H*.52);if(rush>0||mode==='boss'){g.rotate(Math.sin(t*2)*.03);g.scale(1.08,1.08)}g.drawImage(bg(day),-195,-455,390,880);g.restore();if(H>846){g.fillStyle=TE}
    if(rush>0||mode==='boss'){g.save();g.translate(cx,cy-50);g.rotate(t*.7);g.globalAlpha=.3;g.fillStyle=MU;for(let i=0;i<10;i++){g.rotate(TAU/10);poly(g,[[0,0],[-60,-900],[60,-900]]);g.fill()}g.restore()}
    atom(g,322,H*.83,.8,t,CR);atom(g,66,H*.2,.62,-t,AQ);
    if(bo)boss(g,bo,t);
    // ねらいの 線
    if(rush>0||(mode==='boss'&&bo&&bo.st==='eat')){g.save();g.translate(cx,cy-60);g.rotate(dir);g.strokeStyle='rgba(253,236,203,.7)';g.lineWidth=4;g.setLineDash([4,14]);g.lineCap='round';g.lineDashOffset=-t*200;g.beginPath();g.moveTo(60,0);g.lineTo(520,0);g.stroke();g.setLineDash([]);g.restore()}
    for(const c of gs)if(c.y<cy-20)guest(g,c,t);
    const ty=mode==='title'?H*.62:mode==='end'?H-326:cy,ks=mode==='title'?Math.min(1.55,(H*.505-84)/212):mode==='end'?1.2:1.02;plate(g,cx,ty,mode==='title'?ks*.97:mode==='end'?1.15:.86,t+(spin>0?t*3:0));
    g.save();g.translate(cx,ty+4);g.scale(ks*(spin>0?Math.cos(spin*2.2):1),ks);if(spin>0&&Math.abs(Math.cos(spin*2.2))<.3)g.scale(1.8,1);if(mode!=='close'&&mode!=='lose')kaba(g,{t,dir:spin>0?-.4:mode==='title'||mode==='end'?-.5:dir,th,hold:th<.3,face:mode==='end'?'sm':rush>0||mode==='boss'&&bo.st==='eat'?'yell':'',sw:Math.sin(t*3)*.5});g.restore();
    if(spin>0){g.strokeStyle=CR;g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.ellipse(cx,cy-20-i*24,60-i*5,14,0,t*14+i,t*14+i+1.8);g.stroke()}}
    for(const c of gs)if(c.y>=cy-20)guest(g,c,t);
    for(const b of bw){const a=Math.atan2(b.vy,b.vx);g.save();g.translate(b.x,b.y);g.rotate(a);g.strokeStyle='#fff2b8';g.lineWidth=3;g.lineCap='round';for(let i=0;i<3;i++){g.beginPath();for(let k=0;k<=5;k++)g[k?'lineTo':'moveTo'](-14-k*8,(i-1)*7+Math.sin(t*30+k+i)*3.4);g.stroke()}g.restore();bowl(g,b.x,b.y,rush>0||bo?.85:1.05,b.r,t)}
    for(const p of ps){g.globalAlpha=clamp(p.l*3);if(p.k===0)star4(g,p.x,p.y,p.s*1.3,p.r,p.c,.35);else if(p.k===1){circ(g,p.x,p.y,p.s*.45);g.fillStyle=p.c;g.fill()}else{g.save();g.translate(p.x,p.y);g.rotate(p.r*.2);g.scale(p.s/9,p.s/9);g.beginPath();g.moveTo(0,7);g.bezierCurveTo(-14,-4,-5,-13,0,-5);g.bezierCurveTo(5,-13,14,-4,0,7);g.fillStyle=p.c;g.fill();g.restore()}g.globalAlpha=1}
    g.restore();if(flash>0){g.fillStyle=`rgba(253,236,203,${flash*.8})`;g.fillRect(0,0,390,H)}
    if(mode==='title'){title(g,'カバ子の',195,H*.115,50,MU);title(g,'うちゅうラーメン',195,H*.115+58,43,CR);
      pr(g,()=>rr(g,28,H-184,334,124,26),CR,3,4,4);lines(g,'はらぺこの 宇ちゅう人が やってくる！'.replace('宇ちゅう','うちゅう'),195,H-156,16.5,26,B,K);lines(g,(day?`${day+1}日目「${DAY[day].n}」`:'ゆびを はじいて ラーメンを なげよう')+'\nならんだ客は まとめて おなかいっぱい！',195,H-124,15,26,B,RD);if((t*1.6%1)<.7)otext(g,'さわって かいてん',195,H-32,20,B,CR,K,6)}
    if(mode==='play'||mode==='warn'||mode==='boss'){for(let i=0;i<5;i++)star5(g,70+i*25,27,12,0,i<stars?MU:'rgba(42,20,51,.45)');if(mode==='play'){const u=clamp(1-mt/DAY[day].t);rr(g,58,46,124,9,4.5);g.fillStyle=K;g.fill();if(u>.03){rr(g,60,48,120*u,5,2.5);g.fillStyle=AQ;g.fill()}otext(g,`${day+1}日目`,220,28,17,B,CR,K,5)}bowl(g,314,28,.6,0,t);otext(g,''+n,333,28,18,B,CR,K,5,'left');
      if(mode==='play'){const y=H-34;pr(g,()=>rr(g,70,y-11,250,22,11),K,0,0,0);const q=rush>0?rush/5:meter/12;if(q>0){rr(g,73,y-8,Math.max(16,244*clamp(q)),16,8);g.fillStyle=rush>0?((t*10|0)%2?OR:MU):MU;g.fill()}otext(g,rush>0?'ゆびの 方へ なげまくれ！':'大もりゲージ',195,y,14,B,CR,K,4.5)}
      if(mode==='boss'&&bo.st==='eat'){const y=H-34;rr(g,50,y-12,290,24,12);g.fillStyle=K;g.fill();rr(g,54,y-8,Math.max(16,282*bo.got/bo.need),16,8);g.fillStyle=OR;g.fill();text(g,press?'おなかの ぐあい':'おしながら 口を ねらえ！',195,y+1,14,B,'#fff');otext(g,Math.ceil(Math.max(0,bo.lim-bo.t))+'',352,68,32,B,bo.lim-bo.t<4?PI:CR,K,8)}
      if(hint&&day===0&&mode==='play'&&mt>.8){const k=(t*.8)%1,x=lerp(150,262,eOut(k)),y=cy+112;otext(g,'右へ はじいて！',195,y+48,21,B,CR,K,6);g.globalAlpha=1-k*k;g.strokeStyle=MU;g.lineWidth=8;g.lineCap='round';g.beginPath();g.moveTo(140,y);g.lineTo(x,y);g.stroke();pr(g,()=>circ(g,x,y,15),CR,3);g.globalAlpha=1}}
    if(mode==='warn'){const k=Math.abs(Math.sin(mt*6));g.fillStyle=`rgba(201,38,62,${.25*k})`;g.fillRect(0,0,390,H);title(g,'グゥゥ〜〜',195,H*.2,52,PI,K,1+k*.08);otext(g,'だれかの おなかの音…'.replace('…','？'),195,H*.2+52,18,B,CR,K,6)}
    if(mode==='close'||mode==='lose'){const ok=mode==='close',a=eOut(mt*2),y=H*.5-20+(1-a)*300;g.fillStyle=`rgba(42,20,51,${.5*a})`;g.fillRect(0,0,390,H);title(g,ok?`${day+1}日目 おしまい！`:'お店が ボロボロ…',195,H*.12,Math.min(42,ok?42:38),ok?MU:PI,K,eElas(mt*1.2));g.save();g.translate(195,y-6);kaba(g,{t,dir:-.5,th:0,face:ok?'sm':''});g.restore();pr(g,()=>rr(g,24,y,342,232,26),CR,3,4,4);for(let i=0;i<5;i++)star5(g,103+i*46,y+40,i<stars?19:12,0,i<stars?MU:'#e0cfae');text(g,ok?`あしたは「${DAY[day+1].n}」`:'もう 1回 やってみよう',195,y+78,17,B,ok?K:RD);(ok?nb:rb).draw(g,y+102)}
    if(msg&&msgT<1&&mode!=='title'&&mode!=='close'&&mode!=='lose'){const k=eBack(msgT*5);g.save();g.globalAlpha=clamp((1-msgT)*5);title(g,msg,195,mode==='boss'?H*.52:H*.17,Math.min(44,360/msg.length*1.05),msgC,K,k);g.restore()}
    if(mode==='end'){const y=H-(H>740?296:286);title(g,'ごちそうさま！',195,bo.y>90?46:46,37,CR);g.save();g.translate(0,(1-eBack(mt*1.6))*330);pr(g,()=>rr(g,24,y,342,278,26),CR,3,4,4);text(g,`なげた ラーメン  ${n}はい`,195,y+32,21,B,K);const rk3=rank();for(let i=0;i<3;i++)star5(g,135+i*60,y+74,i<rk3?26:16,Math.sin(t*3+i)*.15,i<rk3?MU:'#e0cfae');text(g,rk3>2?'うちゅう一の お店！':rk3>1?'また 食べたい お店！':'いそがしかったね！',195,y+114,17,B,RD);endB.draw(g,y+142);g.restore()}
   }}
};
return def;
};
