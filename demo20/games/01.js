// 1. 月をひろった クラゲ：深い海を ただよう、しずかな 光の 話。
'use strict';
DEFS[1]=()=>{
const N=hex, F='Maru7';
const glowC={};
const glow=(g,x,y,r,col,a=1)=>{ // 光の つぶ（足し算で かさねる）
  let c=glowC[col];if(!c){c=glowC[col]=mkCanvas(128,128);const q=c.getContext('2d'),[R,Gg,B]=N(col),gr=q.createRadialGradient(64,64,0,64,64,64);for(const[p,al]of[[0,1],[.12,.72],[.3,.32],[.6,.09],[1,0]])gr.addColorStop(p,`rgba(${R},${Gg},${B},${al})`);q.fillStyle=gr;q.fillRect(0,0,128,128)}
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=clamp(a);g.drawImage(c,x-r,y-r,r*2,r*2);g.restore()};
const DARK=N('#0a1534');
const C=(h,l)=>mixc(DARK,N(h),l);           // l=光の あたりぐあい
// 目：open 0..1
const eye=(g,x,y,r,open,look=0,ink='#101a3c')=>{if(open<.12){g.strokeStyle=ink;g.lineWidth=r*.42;g.lineCap='round';g.beginPath();g.arc(x,y-r*.3,r*.9,.35,Math.PI-.35);g.stroke();return}
  ell(g,x,y,r*.86,r*1.12*open);g.fillStyle=ink;g.fill();ell(g,x-r*.28+look*r*.2,y-r*.42*open,r*.34,r*.36*open);g.fillStyle='#fff';g.fill();ell(g,x+r*.28,y+r*.45*open,r*.16,r*.16*open);g.fill()};

/* --- しゅじんこう ルゥ（体の まん中が 原点） --- */
function mkRopes(x0=0,y0=0){return[-19,-11,-4,4,11,19].map((ox,i)=>({ox,p:Array.from({length:9},(_,k)=>({x:x0+ox,y:y0+14+k*8,px:x0+ox,py:y0+14+k*8})),w:i%5===0?1.7:i===2||i===3?4.4:2.4,L:i===2||i===3?6.2:9.5}))}
function stepRopes(R,x,y,rot,sc,t,dt){const c=Math.cos(rot),s=Math.sin(rot);
  for(const r of R){const n=r.p.length,ax=x+(r.ox*c-15*s)*sc,ay=y+(r.ox*s+15*c)*sc;
    r.p.forEach((q,k)=>{if(!k)return;const vx=(q.x-q.px)*.93,vy=(q.y-q.py)*.93;q.px=q.x;q.py=q.y;q.x+=vx+Math.sin(t*2.1+k*.55+r.ox)*.10;q.y+=vy+30*dt*dt*2});
    r.p[0].x=ax;r.p[0].y=ay;
    for(let it=0;it<3;it++)for(let k=1;k<n;k++){const a=r.p[k-1],b=r.p[k],dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy)||1,e=(d-r.L*sc)/d;if(k===1){b.x-=dx*e;b.y-=dy*e}else{a.x+=dx*e*.4;a.y+=dy*e*.4;b.x-=dx*e*.6;b.y-=dy*e*.6}}
    r.p[0].x=ax;r.p[0].y=ay}}
function drawRopes(g,R,sc){g.lineCap='round';g.lineJoin='round';for(const r of R){const p=r.p;g.beginPath();g.moveTo(p[0].x,p[0].y);for(let k=1;k<p.length-1;k++)g.quadraticCurveTo(p[k].x,p[k].y,(p[k].x+p[k+1].x)/2,(p[k].y+p[k+1].y)/2);const e=p[p.length-1];
    const gr=g.createLinearGradient(p[0].x,p[0].y,e.x,e.y+.01);gr.addColorStop(0,'rgba(190,240,255,.95)');gr.addColorStop(.6,'rgba(255,176,220,.75)');gr.addColorStop(1,'rgba(255,214,150,.25)');
    g.strokeStyle=gr;g.lineWidth=r.w*sc;g.stroke();glow(g,e.x,e.y,9*sc,'#ffd9a0',.8)}}
function drawRuu(g,x,y,rot,sc,sq,t,o={}){ // sq: ふくらみ -1..1
  const bl=((t*.37)%1)>.965?0:1,op=o.happy?0:bl;
  glow(g,x,y,150*sc,'#3f8fe6',.5);
  g.save();g.translate(x,y);g.rotate(rot);g.scale(sc*(1+sq*.13),sc*(1-sq*.12));
  const gr=g.createRadialGradient(-6,-12,3,0,0,40);gr.addColorStop(0,'#ffffff');gr.addColorStop(.4,'#d3f5ff');gr.addColorStop(.78,'#8fd6fb');gr.addColorStop(1,'#d59cf2');
  g.beginPath();g.moveTo(-31,12);g.bezierCurveTo(-37,-22,-18,-36,0,-36);g.bezierCurveTo(18,-36,37,-22,31,12);
  for(let i=0;i<5;i++){const a=31-i*12.4,b=a-12.4;g.quadraticCurveTo((a+b)/2,21+Math.sin(t*4+i)*2.4,b,12)}g.closePath();g.fillStyle=gr;g.globalAlpha=.96;g.fill();g.globalAlpha=1;
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.4;g.beginPath();g.moveTo(-28,4);g.bezierCurveTo(-32,-20,-17,-33,-2,-33);g.stroke();
  // おでこの 三日月
  g.fillStyle='#ffdf86';g.beginPath();g.arc(1,-23,5.4,.5,5.1);g.arc(3.6,-24.4,4.4,4.7,.9,true);g.closePath();g.fill();
  // 顔
  eye(g,-11,-4,5.6,op,o.look||0);eye(g,11,-4,5.6,op,o.look||0);
  g.fillStyle='rgba(255,130,165,.6)';ell(g,-20,4,4.6,2.8);g.fill();ell(g,20,4,4.6,2.8);g.fill();
  g.strokeStyle='#101a3c';g.lineWidth=2;g.lineCap='round';g.beginPath();if(o.happy){g.arc(0,2,5,.1,Math.PI-.1);g.closePath();g.fillStyle='#e0567f';g.fill()}else g.arc(0,1.6,3.6,.25,Math.PI-.25);g.stroke();
  g.restore();
}
/* --- なかまたち。l=明るさ, w=おきている --- */
const CR=[
 function angler(g,t,l,w){ // ちょうちんじいさん
  const b=C('#7a5fc0',l),d=C('#54408f',l),bel=C('#c9a8ea',l);
  g.save();g.scale(1.15,1.15);const tl=Math.sin(t*(w>.5?5:1.2))*.2;
  g.save();g.translate(58,0);g.rotate(tl);g.fillStyle=d;g.beginPath();g.moveTo(-8,0);g.quadraticCurveTo(22,-34,38,-28);g.quadraticCurveTo(26,0,38,28);g.quadraticCurveTo(22,32,-8,0);g.fill();g.restore();
  g.fillStyle=d;g.beginPath();g.moveTo(-10,-40);g.quadraticCurveTo(14,-72,38,-52);g.lineTo(34,-28);g.fill();
  g.beginPath();g.moveTo(-62,4);g.bezierCurveTo(-62,-50,-20,-52,8,-48);g.bezierCurveTo(48,-42,66,-14,66,0);g.bezierCurveTo(62,30,30,50,-6,48);g.bezierCurveTo(-44,48,-64,32,-62,4);g.fillStyle=b;g.fill();
  g.beginPath();g.moveTo(-58,18);g.bezierCurveTo(-30,34,20,34,50,24);g.bezierCurveTo(30,50,-36,58,-58,18);g.fillStyle=bel;g.fill();
  // ひげと 口
  const mo=w>.5?5+Math.sin(t*3)*3:1;g.beginPath();g.moveTo(-58,12);g.quadraticCurveTo(-34,14+mo,-10,8);g.quadraticCurveTo(-34,24+mo*2.4,-58,12);g.fillStyle=C('#2c1648',l*.8);g.fill();
  g.fillStyle=C('#fff6e0',l);for(const[a,h]of[[-50,7],[-38,9],[-24,7]]){g.beginPath();g.moveTo(a-3.5,13);g.lineTo(a+3.5,13);g.lineTo(a,13+h);g.fill()}
  g.strokeStyle=C('#f4ecff',l);g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(-34,4);g.quadraticCurveTo(-52,2,-60,14+Math.sin(t*2)*2);g.moveTo(-32,4);g.quadraticCurveTo(-14,2,-4,15+Math.sin(t*2+1)*2);g.stroke();
  eye(g,-38,-16,8,w,-.5,C('#130b2c',l));eye(g,-12,-18,8,w,-.5,C('#130b2c',l));
  g.strokeStyle=C('#f4ecff',l);g.lineWidth=5;g.beginPath();g.moveTo(-48,-31);g.lineTo(-34,-33);g.moveTo(-18,-35);g.lineTo(-4,-32);g.stroke();
  g.save();g.translate(14,12);g.rotate(.5+tl*1.5);g.fillStyle=d;ell(g,10,6,18,9,.4);g.fill();g.restore();
  const lx=-66+Math.sin(t*1.4)*5,ly=-50+Math.cos(t*1.7)*4;g.strokeStyle=d;g.lineWidth=4;g.beginPath();g.moveTo(-22,-46);g.quadraticCurveTo(-46,-88,lx,ly);g.stroke();
  circ(g,lx,ly,8);g.fillStyle=w>.1?'#fff3b8':C('#8d86a8',l);g.fill();if(w>.1)glow(g,lx,ly,70,'#ffd166',w);g.restore()},
 function tako(g,t,l,w){ // タコの おばさん。つぼの中
  const b=C('#ff7d6b',l),d=C('#d9534f',l),p=C('#5f7fa8',l),pd=C('#44608a',l);
  const up=w*22;g.save();
  for(let i=0;i<4;i++){const s=i%2?1:-1,a=(i<2?1:.55);const sw=Math.sin(t*2.4+i)*9*w;g.strokeStyle=i<2?d:b;g.lineWidth=15-i;g.lineCap='round';g.beginPath();g.moveTo(s*18,-6-up*.4);g.bezierCurveTo(s*52*a,-26-up,s*(70*a+10),10,s*(62*a+8)+sw,-26*w-(i<2?20*w:0)+14);g.stroke()}
  const by=-34-up,br=1+Math.sin(t*2)*.03;g.save();g.translate(0,by);g.scale(br,2-br);
  g.beginPath();g.moveTo(-32,26);g.bezierCurveTo(-32,6,-46,-6,-42,-28);g.bezierCurveTo(-38,-62,38,-62,42,-28);g.bezierCurveTo(46,-6,32,6,32,26);g.closePath();g.fillStyle=b;g.fill();
  g.fillStyle=C('#ffb09c',l);ell(g,-16,-42,11,6,-.4);g.fill();ell(g,4,-47,4,3);g.fill();
  eye(g,-14,-4,7.5,w,0,C('#3a0f1f',l));eye(g,14,-4,7.5,w,0,C('#3a0f1f',l));
  g.strokeStyle=C('#3a0f1f',l);g.lineWidth=2.2;if(w>.5)for(const s of[-1,1]){g.beginPath();g.moveTo(s*20,-9);g.lineTo(s*26,-13);g.moveTo(s*21,-5);g.lineTo(s*28,-6);g.stroke()}
  g.fillStyle=C('#ffc0c8',l);ell(g,-25,7,6,3.4);g.fill();ell(g,25,7,6,3.4);g.fill();
  ell(g,0,10,6,w>.5?6:4);g.fillStyle=C('#ffd0bd',l);g.fill();ell(g,0,10,2.6,w>.5?3:1.4);g.fillStyle=C('#8c2436',l);g.fill();
  // 花の かざり
  for(let k=0;k<5;k++){const a=k/5*TAU+.3;circ(g,30+Math.cos(a)*7,-34+Math.sin(a)*7,5);g.fillStyle=C('#ffe27a',l);g.fill()}circ(g,30,-34,4);g.fillStyle=C('#ff9d4d',l);g.fill();
  g.restore();
  g.beginPath();g.moveTo(-34,-14);g.lineTo(34,-14);g.quadraticCurveTo(30,-4,40,6);g.bezierCurveTo(58,24,48,52,26,56);g.lineTo(-26,56);g.bezierCurveTo(-48,52,-58,24,-40,6);g.quadraticCurveTo(-30,-4,-34,-14);g.fillStyle=p;g.fill();
  g.fillStyle=pd;rr(g,-38,-20,76,10,5);g.fill();g.strokeStyle=C('#a9c4e0',l);g.lineWidth=3;g.beginPath();for(let x=-44;x<=44;x+=4)g[x===-44?'moveTo':'lineTo'](x,26+Math.sin(x*.28)*5);g.stroke();
  g.lineWidth=11;g.strokeStyle=b;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(s*14,-14);g.quadraticCurveTo(s*20,0,s*13,10+Math.sin(t*2+s)*2);g.stroke()}
  g.restore()},
 function turtle(g,t,l,w){ // せなかが 花だんの カメ
  const sk=C('#8fcf9a',l),sd=C('#5da37a',l),sh=C('#b9774a',l),s2=C('#8c5434',l);const fl=Math.sin(t*(w>.5?2.6:.9))*(.1+.3*w);
  g.save();g.fillStyle=sd;g.save();g.translate(44,18);g.rotate(.5+fl);ell(g,18,4,24,10);g.fill();g.restore();
  g.save();g.translate(-26,24);g.rotate(2.2-fl*1.4);ell(g,24,0,34,12);g.fillStyle=sk;g.fill();g.restore();
  g.save();g.translate(-62,-2+w*Math.sin(t*1.6)*3);g.fillStyle=sk;g.beginPath();g.moveTo(26,14);g.quadraticCurveTo(-4,24,-22,14);g.bezierCurveTo(-42,2,-34,-28,-10,-28);g.bezierCurveTo(12,-28,14,-10,28,-6);g.fill();
  eye(g,-16,-6,6.4,w,-.5,C('#14321f',l));g.strokeStyle=C('#14321f',l);g.lineWidth=2;g.beginPath();g.arc(-25,3,6,.1,1.5);g.stroke();g.fillStyle=C('#ffb3a0',l);ell(g,-6,5,5,3);g.fill();g.restore();
  g.beginPath();g.moveTo(-56,20);g.bezierCurveTo(-52,-34,-20,-50,6,-50);g.bezierCurveTo(38,-50,62,-22,62,20);g.quadraticCurveTo(4,40,-56,20);g.fillStyle=sh;g.fill();
  g.fillStyle=s2;for(const[x,y,r]of[[-26,-4,12],[4,-14,14],[34,-2,12]]){g.beginPath();for(let k=0;k<6;k++){const a=k/6*TAU;g[k?'lineTo':'moveTo'](x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.fill()}
  g.fillStyle=C('#e8c79a',l);g.beginPath();g.moveTo(-58,18);g.quadraticCurveTo(4,42,64,18);g.quadraticCurveTo(4,30,-58,18);g.fill();
  const col=['#ff8fb8','#ffd86b','#a5a0ff','#ff9b6b','#7fe0ff'];for(let i=0;i<7;i++){const x=-36+i*13,y=-34-Math.sin((i+.5)/7*Math.PI)*17,h=12+w*(10+i%3*7),s=Math.sin(t*1.5+i)*5;g.strokeStyle=sd;g.lineWidth=3;g.beginPath();g.moveTo(x,y+10);g.quadraticCurveTo(x,y-h*.4,x+s,y-h);g.stroke();
    const r=2.5+w*5;for(let k=0;k<5;k++){const a=k/5*TAU+i;circ(g,x+s+Math.cos(a)*r,y-h+Math.sin(a)*r,r*.72);g.fillStyle=C(col[i%5],l);g.fill()}circ(g,x+s,y-h,r*.6);g.fillStyle=C('#fff6cf',l);g.fill();if(w>.3)glow(g,x+s,y-h,20,col[i%5],w*.6)}
  g.restore()},
 function ribbon(g,t,l,w){ // リボンの ように 長い りゅうの子
  const n=34,P=[];for(let i=0;i<n;i++){const u=i/n,a=u*TAU*1.6+Math.sin(t*.6)*.1,r=18+u*52;const cx=Math.cos(a)*r,cy=Math.sin(a)*r*.72;const sx=-70+i*5.6,sy=Math.sin(i*.33-t*3.2)*20-14;P.push([lerp(cx,sx,w),lerp(cy,sy,w)])}
  P.reverse();const wd=i=>4+Math.sin(clamp(i/n)*Math.PI*.5)*13;
  g.lineCap='round';g.lineJoin='round';
  for(let i=1;i<n;i++){g.strokeStyle=C(i%4<2?'#ff9fce':'#ffb9da',l);g.lineWidth=wd(i)+7;g.beginPath();g.moveTo(...P[i-1]);g.lineTo(...P[i]);g.stroke()}
  for(let i=1;i<n;i++){g.strokeStyle=C('#f4f6ff',l);g.lineWidth=wd(i);g.beginPath();g.moveTo(...P[i-1]);g.lineTo(...P[i]);g.stroke()}
  for(let i=3;i<n-3;i+=3){circ(g,P[i][0],P[i][1],2.6);g.fillStyle=C('#8fc6ff',l);g.fill();if(w>.3)glow(g,P[i][0],P[i][1],16,'#7fd0ff',w*.7)}
  const[hx,hy]=P[n-1],q=P[n-3];let a=Math.atan2(hy-q[1],hx-q[0]);g.save();g.translate(hx,hy);a=lerp(a,0,w);
  if(Math.cos(a)<0){g.scale(-1,1);a=Math.PI-a}g.rotate(clamp(a,-.6,.6));
  g.strokeStyle=C('#ffd25e',l);g.lineWidth=4;for(let k=0;k<3;k++){g.beginPath();g.moveTo(-2-k*5,-14);g.quadraticCurveTo(-8-k*8,-32,-24-k*7+Math.sin(t*3+k)*4,-36+k*6);g.stroke()}
  ell(g,4,0,21,17);g.fillStyle=C('#f8f9ff',l);g.fill();ell(g,17,6,11,8);g.fill();
  eye(g,6,-3,6.6,w,.5,C('#2b2456',l));g.fillStyle=C('#ff9fc0',l);ell(g,0,7,5,3);g.fill();g.strokeStyle=C('#2b2456',l);g.lineWidth=1.8;g.beginPath();g.arc(18,6,5,.3,2);g.stroke();
  g.strokeStyle=C('#ffd25e',l);g.lineWidth=2;g.beginPath();g.moveTo(24,8);g.quadraticCurveTo(38,10,42,20+Math.sin(t*3)*4);g.stroke();
  g.restore()}
];
// くじら（横向き、左が 頭）。長さ およそ 520
function whale(g,t,l,open){
  const b=C('#3f64a8',l),d=C('#2c4a86',l),bel=C('#d6e4f7',l);const tail=Math.sin(t*1.3)*.16;
  g.save();g.save();g.translate(228,-6);g.rotate(tail);g.fillStyle=d;g.beginPath();g.moveTo(-30,-14);g.quadraticCurveTo(24,-16,46,-66);g.quadraticCurveTo(82,-64,74,-22);g.quadraticCurveTo(66,-2,48,4);g.quadraticCurveTo(84,8,92,44);g.quadraticCurveTo(50,46,30,18);g.quadraticCurveTo(0,20,-30,16);g.fill();g.restore();
  g.beginPath();g.moveTo(-262,24);g.bezierCurveTo(-270,-62,-170,-104,-60,-96);g.bezierCurveTo(70,-88,150,-46,238,-20);g.lineTo(240,10);g.bezierCurveTo(150,40,80,84,-60,86);g.bezierCurveTo(-190,88,-256,70,-262,24);g.fillStyle=b;g.fill();
  g.beginPath();g.moveTo(-261,32);g.bezierCurveTo(-190,26,-120,10,-70,24);g.bezierCurveTo(10,44,80,40,130,42);g.bezierCurveTo(60,80,-10,86,-60,86);g.bezierCurveTo(-190,88,-254,72,-261,32);g.fillStyle=bel;g.fill();
  g.strokeStyle=C('#9db9df',l);g.lineWidth=3;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-246+i*6,46+i*8);g.bezierCurveTo(-170,44+i*9,-80,44+i*9,10-i*12,54+i*7);g.stroke()}
  g.strokeStyle=C('#1d3463',l);g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-261,30);g.bezierCurveTo(-200,28,-150,14,-112,18);g.quadraticCurveTo(-98,14,-94,4);g.stroke();
  g.save();g.translate(-40,46);g.rotate(.5+Math.sin(t*1.2)*.18);g.fillStyle=d;g.beginPath();g.moveTo(-18,0);g.bezierCurveTo(-6,40,40,84,78,82);g.bezierCurveTo(74,44,50,8,22,-6);g.fill();g.restore();
  g.fillStyle=C('#5a80c4',l);for(const[x,y,r]of[[-150,-66,8],[-120,-78,5],[-60,-74,9],[-20,-66,5],[40,-52,7]]){ell(g,x,y,r*1.6,r);g.fill()}
  eye(g,-126,-6,13,open,-.4,C('#0b1838',l));g.fillStyle=C('#f5a3c0',l);ell(g,-96,16,13,6);g.fill();
  g.restore()}
const FR=[[[-1,-.1],[-.5,-.9],[.05,-1],[-.05,-.2],[-.4,.1]],[[.05,-1],[.7,-.75],[1,0],[.45,.05],[-.05,-.2]],[[-.4,.1],[-.05,-.2],[.45,.05],[.3,.95],[-.3,.95]],[[-1,-.1],[-.4,.1],[-.3,.95],[-.8,.6]],[[1,0],[.45,.05],[.3,.95],[.8,.6]]];
const shard=(g,i,r)=>{g.beginPath();const f=FR[i];const cx=f.reduce((a,p)=>a+p[0],0)/f.length,cy=f.reduce((a,p)=>a+p[1],0)/f.length;f.forEach((p,k)=>g[k?'lineTo':'moveTo']((p[0]-cx)*r,(p[1]-cy)*r));g.closePath();g.fillStyle='#fff2b8';g.fill();g.strokeStyle='#ffd873';g.lineWidth=1.5;g.lineJoin='round';g.stroke()};
const moon=(g,x,y,r,a=1)=>{glow(g,x,y,r*4,'#ffd98a',.55*a);glow(g,x,y,r*2,'#fff0b8',.6*a);circ(g,x,y,r);const q=g.createRadialGradient(x-r*.3,y-r*.3,r*.1,x,y,r);q.addColorStop(0,'#fffdf0');q.addColorStop(1,'#ffe49a');g.fillStyle=q;g.fill();g.fillStyle='rgba(236,190,96,.45)';for(const[a1,b1,c1]of[[-.3,.2,.2],[.35,-.25,.15],[.25,.42,.12],[-.45,-.3,.1]]){circ(g,x+a1*r,y+b1*r,c1*r);g.fill()}};

const def={id:'kurage',bg:'#050a1f',quit:{bg:'rgba(160,210,255,.18)',fg:'#cfe9ff'},
 thumb(g,w,h,t){const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1a4685');q.addColorStop(1,'#0a1338');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.save();g.globalAlpha=.9;g.translate(350,h*.72);g.scale(.62,.62);CR[1](g,t,.75,1);g.restore();
  for(let i=0;i<16;i++)glow(g,(i*83+Math.sin(t*.4+i)*20)%w,(i*37+h*3-t*6*(1+i%3))%h,5+i%3*3,'#9fe4ff',.5);
  if(!def.R){def.R=mkRopes();def.hx=0}const x=78,y=h*.44+Math.sin(t*1.6)*5;stepRopes(def.R,x,y,Math.sin(t*.8)*.12,1,t,.016);drawRopes(g,def.R,1);drawRuu(g,x,y,Math.sin(t*.8)*.12,1,Math.sin(t*3.2)*.7,t);
  text(g,'月をひろった クラゲ',128,h*.42,22,F,'#fff','left');text(g,'しずかな 海の おはなし',128,h*.42+26,14,F,'#a9d8ff','left');playedMark(g,'kurage',340,24,'#ffe49a','#1a2a55',F)},
 create(H0){
  let H=H0,t=0,mode='title',mt=0,fin=0,tx=0,ty=0,hold=false,said='',sayT=9,lit=150,lt=150,hp=3,inv=0,gr=0,zone=-1,zoneT=9,hurts=0;const WW=700,DEEP=4300;
  const r={x:350,y:150,vx:0,vy:0,rot:0,sq:0,ph:0},ropes=mkRopes(350,150);let rope2=null,rope3=null;
  const cam={x:155,y:-60};
  const cs=[{x:215,y:620,k:0,s:1,line:'おお、あかるい。\n月のかけらは きみに あげよう'},{x:520,y:1420,k:1,s:1,line:'あら、おはよう。\nこれを さがしていたの？'},{x:190,y:2330,k:2,s:1,line:'花が さいたよ。\nありがとう、ちいさな 光さん'},{x:500,y:3220,k:3,s:1,line:'いっしょに いこう！\nかけらは この下に もうひとつ'}].map(c=>({...c,w:0,got:0,pr:0,f:0,hx:c.x,hy:c.y}));
  const goal={x:350,y:DEEP-60,pr:0};
  const R=rng(7);const plank=Array.from({length:140},()=>({x:R()*WW,y:R()*(DEEP+400)-100,s:.6+R()*1.6,p:R()*9,c:R()<.8?'#9fe4ff':'#ffc3ea'}));
  const fishes=Array.from({length:42},(_,i)=>{const s=i%3,bx=[540,160,520][s],by=[980,1860,2780][s];return{bx,by,x:bx+R()*90-45,y:by+R()*60-30,vx:0,vy:0,p:R()*9,c:s?'#ffd28a':'#8af0ea'}});
  const weeds=Array.from({length:46},(_,i)=>({x:i%2?R()*110-10:WW-R()*110+10,y:260+i*86,h:70+R()*120,p:R()*9,c:R()}));
  const wall=(s,y)=>{const e=46+Math.sin(y*.011+s)*26+Math.sin(y*.027+s*2)*14+Math.max(0,(y-1700)*.014);return s>0?WW-e:e};
  // ひかりの つぶ：なかまから なかまへ つづく 道
  const gs=(()=>{const P=[{x:350,y:150},...cs,{x:350,y:DEEP-60}],o=[];for(let k=0;k<5;k++){const a=P[k],b=P[k+1],n=9;for(let i=0;i<n;i++){const u=(i+1.2)/(n+1.4),y=lerp(a.y,b.y,u);o.push({x:clamp(lerp(a.x,b.x,u)+Math.sin(u*TAU*(k%2?1:.8)+k)*(95+k*12),wall(-1,y)+45,wall(1,y)-45),y,got:0,k,p:R()*9})}}return o})();
  // とげとげの ウニ（さわると いたい）。3びき目の なかまの 先は うごきも 大きい
  const un=[[420,900,60,0],[250,1130,0,60],[470,1230,90,0],[330,1690,110,0],[230,1960,0,80],[470,2090,100,0],[360,2560,120,0],[210,2780,60,60],[500,2920,60,60],[340,3040,130,0],[300,3480,120,40],[480,3640,40,110],[230,3760,60,90],[380,3900,140,0]].map(([x,y,ax,ay],i)=>({x0:x,y0:y,ax,ay,x,y,p:i*1.7,w:.7+i*.03}));
  // よこへ おす 海の ながれ
  const cur=[{a:1580,b:1900,d:1},{a:2480,b:2760,d:-1},{a:3340,b:3620,d:1}];
  const ZN=['ひかりの とどく 海','ウニの まち','ながれの 海','よるの 海','いちばん そこ'];
  const back=n=>{cs.forEach((c,i)=>{if(i<n){c.got=1;c.f=3;c.w=1;c.hx=c.x;c.hy=c.y}});const c=cs[n-1];r.x=c?c.x:350;r.y=c?c.y-90:150;r.vx=r.vy=0;hp=3;inv=2;ropes.splice(0,9,...mkRopes(r.x,r.y));cam.x=clamp(r.x-195,0,WW-390);cam.y=r.y-H*.42};
  const sv=shell.load();if(sv){back(sv.st);const on=new Set(sv.on||[]);gs.forEach((q,i)=>{if(on.has(i)){q.got=1;gr++}});hurts=sv.h||0}
  const keep=()=>shell.save({st:nw(),on:gs.map((q,i)=>q.got?i:-1).filter(i=>i>=0),h:hurts});
  const parts=[];const burst=(x,y,n,col,sp=120)=>{for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(.2,1)*sp;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:rnd(.8,1.8),c:col,r:rnd(5,14)})}};
  let bub=[];
  function nw(){return cs.filter(c=>c.got).length}
  const next=()=>cs.find(c=>!c.got)||goal;
  const say=s=>{said=s;sayT=0};
  /* 曲：なかまが ふえると 音も ふえる */
  const CH=[[53,57,60,64],[52,55,59,62],[50,57,60,65],[48,55,59,64]],PEN=[72,74,76,79,81,84,86];
  const mus=au.loop(.42,(n,T)=>{const n4=nw(),bar=(n/8|0)%4,ch=CH[bar],s=n%8,fi=mode==='fin'||mode==='end';
   if(s===0){ch.forEach((m,i)=>au.tone({type:'triangle',f:mtof(m),t:T,d:2.6,a:1,r:1.6,v:.035,lp:900,rev:.8,pan:(i-1.5)*.3}));au.tone({type:'sine',f:mtof(ch[0]-12),t:T,d:2.4,a:.5,r:1.4,v:.09})}
   if((s===0||Math.random()<.34)&&mode!=='title')au.tone({type:'sine',f:mtof(pick(PEN)),t:T,d:.05,r:1.6,pl:1,v:.055,rev:1.2,pan:rnd(-.6,.6)});
   if(n4>0&&s%4===2)au.tone({type:'triangle',f:mtof(ch[0]),t:T,d:.05,r:.7,pl:1,v:.12,lp:700,rev:.3});
   if(n4>1)au.tone({type:'sine',f:mtof(ch[[0,2,1,3,2,1,3,2][s]]+12),t:T,d:.03,r:.6,pl:1,v:.05,rev:.7,pan:s%2?.4:-.4});
   if(n4>2&&s%2)au.noise({t:T,d:.12,f:5200,v:.018,a:.05,rev:.3});
   if((n4>3||fi)&&s===4)au.tone({type:'sine',f:mtof(ch[3]+12),t:T,d:1.6,a:.5,r:1,v:.05,vib:4,rev:1})});
  let bed=null;
  const endB=endButtons({font:F,fg:'#fff',bg:'rgba(20,48,102,.85)',ac:'#ffe49a',acfg:'#17264f',r:27});
  const reB=retryButtons({font:F,fg:'#fff',bg:'rgba(20,48,102,.85)',ac:'#ffe49a',acfg:'#17264f',r:27},()=>{back(nw());mode='play';mt=5;say('もういちど、ゆっくり いこう')});
  const self={
   resize(h){H=h},stop(){mus.stop();bed&&bed.stop()},
   dbg:{r,cs,goal,un,gs,get hp(){return hp},get gr(){return gr},get mode(){return mode},get mt(){return mt},next,cam},
   down(x,y){if(mode==='title'){if(mt>.6){mode='play';mt=0;bed=au.bed({f:320,v:.05});say(nw()?'おかえり。つづきから いこう':'ある夜、月が 海に おちて\nばらばらに なりました')}return}
     if(mode==='end'){if(mt>2)endB.hit(x,y);return}if(mode==='faint'){if(mt>1.2)reB.hit(x,y);return}hold=true;tx=x;ty=y},
   move(x,y){tx=x;ty=y},up(){hold=false},
   update(dt){t+=dt;mt+=dt;sayT+=dt;mus.update();
    if(mode==='title'||mode==='play'||mode==='fin'&&fin<3){
     // うごき：傘を ひらいたり とじたりして すすむ
     let ax=0,ay=0;if(hold&&mode==='play'){const wx=tx+cam.x,wy=ty+cam.y,dx=wx-r.x,dy=wy-r.y,d=hyp(dx,dy);if(d>12){ax=dx/d;ay=dy/d;const p=clamp(d/90);ax*=p;ay*=p}}
     const mv=hyp(ax,ay);r.ph+=dt*(mv>.1?7.6:2.6);const pu=Math.sin(r.ph);r.sq=lerp(r.sq,pu*(mv>.1?1:.45),.3);const th=mv>.1?(pu<0?760:190):0;
     if(mode==='play')for(const c of cur)if(r.y>c.a&&r.y<c.b)r.vx+=c.d*170*dt;
     r.vx+=ax*th*dt;r.vy+=ay*th*dt+(mv>.1?0:6*dt);const dr=Math.exp(-dt*1.75);r.vx*=dr;r.vy*=dr;r.x+=r.vx*dt;r.y+=r.vy*dt;
     r.rot=lerp(r.rot,clamp(r.vx/330,-.7,.7),.08);
     const lw=wall(-1,r.y)+34,rw=wall(1,r.y)-34;if(r.x<lw){r.x=lw;r.vx=Math.abs(r.vx)*.4}if(r.x>rw){r.x=rw;r.vx=-Math.abs(r.vx)*.4}r.y=clamp(r.y,60,DEEP-96);
     stepRopes(ropes,r.x,r.y,r.rot,1,t,dt);
     if(mv>.1&&Math.random()<dt*5)bub.push({x:r.x+rnd(-14,14),y:r.y+22,r:rnd(1.5,4),l:2.4});
     cam.x=lerp(cam.x,clamp(r.x-195+r.vx*.25,0,WW-390),1-Math.exp(-dt*3.5));cam.y=lerp(cam.y,r.y-H*.42+r.vy*.35,1-Math.exp(-dt*3.5));
    }
    lt=lerp(150,300,nw()/4)*(.55+.15*hp);inv=Math.max(0,inv-dt);zoneT+=dt;
    for(const u of un){u.x=u.x0+Math.cos(t*u.w+u.p)*u.ax;u.y=u.y0+Math.sin(t*u.w+u.p)*u.ay}lit=lerp(lit,lt,.03);
    if(mode==='play'){
     const z=nw();if(z!==zone){zone=z;zoneT=-3.4*(z>0)}
     for(const q of gs){if(q.got)continue;const d=hyp(q.x-r.x,q.y-r.y);if(d<95){q.x+=(r.x-q.x)*dt*5;q.y+=(r.y-q.y)*dt*5}if(d<40){q.got=1;gr++;burst(q.x,q.y,6,'#ffe9a8',90);au.tone({type:'triangle',f:mtof(PEN[gr%7]+(gr%14>6?12:0)),d:.03,r:.6,pl:1,v:.09,rev:.8})}}
     if(inv<=0)for(const u of un)if(hyp(u.x-r.x,u.y-r.y)<43){const dx=r.x-u.x,dy=r.y-u.y,d=hyp(dx,dy)||1;hp--;hurts++;inv=1.8;r.vx=dx/d*330;r.vy=dy/d*330;burst(r.x,r.y,18,'#9fe4ff',220);au.tone({type:'triangle',f:420,to:130,d:.3,v:.25,rev:.5});au.noise({d:.15,f:900,v:.2});if(hp<=0){mode='faint';mt=0;hold=false;said='';au.tone({type:'sine',f:300,to:70,sl:1.6,d:1.8,v:.2,rev:1})}break}
     for(const c of cs){const d=hyp(c.hx-r.x,c.hy-r.y);if(!c.got){if(d<125){c.pr=Math.min(1,c.pr+dt/1.7);if(Math.random()<dt*22)parts.push({x:r.x+rnd(-10,10),y:r.y,vx:(c.hx-r.x)*1.1,vy:(c.hy-r.y)*1.1,l:.9,c:'#ffe9a8',r:9});if(Math.random()<dt*7)au.tone({f:mtof(pick(PEN)+(c.pr*12|0)),d:.02,r:.5,pl:1,v:.03,rev:1})}else c.pr=Math.max(0,c.pr-dt*.25);
       if(c.pr>=1){c.got=1;hp=3;say(c.line);keep();burst(c.hx,c.hy,34,'#ffe49a',190);[0,4,7,12,16,19,24].forEach((k,i)=>au.tone({type:'triangle',f:mtof(60+k+nw()*2),t:au.now+i*.075,d:.05,r:1.1,pl:1,v:.11,rev:1}))}}}
     const g0=goal;if(nw()===4){const d=hyp(g0.x-r.x,g0.y-r.y);if(d<150){g0.pr=Math.min(1,g0.pr+dt/1.6);if(g0.pr>=1){mode='fin';fin=0;hold=false;said='';au.tone({type:'sine',f:70,to:128,sl:2.4,d:3.2,a:.8,r:1.4,v:.4,vib:5,vr:3,rev:1});au.tone({type:'triangle',f:141,to:250,sl:2.4,d:3,a:1,r:1.4,v:.1,vib:8,vr:3,rev:1})}}else g0.pr=Math.max(0,g0.pr-dt*.3)}
    }
    cs.forEach((c,i)=>{if(c.got){c.w=Math.min(1,c.w+dt*1.2);c.f+=dt;if(c.f>2.2){const a=t*.32+i*TAU/4,dx=r.x+Math.cos(a)*140-c.hx,dy=r.y+20+Math.sin(a)*165-c.hy,k=1-Math.exp(-dt*.75);c.hx+=dx*k;c.hy+=dy*k;c.dir=dx}c.s=lerp(c.s,c.f>2.2?.62:1,.02)}});
    for(const f of fishes){const a=t*.7+f.p,gx=f.bx+Math.cos(a)*80+Math.sin(f.p*7)*30,gy=f.by+Math.sin(a*1.4)*40+Math.cos(f.p*5)*24;let ax=(gx-f.x)*1.6,ay=(gy-f.y)*1.6;const dx=f.x-r.x,dy=f.y-r.y,d=hyp(dx,dy)||1;if(d<105){ax+=dx/d*(105-d)*17;ay+=dy/d*(105-d)*17}f.vx=(f.vx+ax*dt)*.965;f.vy=(f.vy+ay*dt)*.965;f.x+=f.vx*dt;f.y+=f.vy*dt}
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.975;p.vy*=.975;p.l-=dt}for(let i=parts.length;i--;)if(parts[i].l<=0)parts.splice(i,1);
    for(const b of bub){b.y-=dt*(34+b.r*8);b.x+=Math.sin(t*4+b.r*9)*.4;b.l-=dt}bub=bub.filter(b=>b.l>0);
    if(mode==='fin'){fin+=dt;if(fin>=15){mode='end';mt=0;shell.finish(gr>=38?3:gr>=24?2:1)}if(fin>8.2&&!self.spl){self.spl=1;au.noise({d:1.8,f:900,to:3200,v:.35,a:.05,rev:.6,q:.5});bed&&bed.set(.035,900)}}
    if(mode==='end')fin+=dt;
   },
   draw(g){
    if((mode==='fin'&&fin>3)||mode==='end')return this.finale(g);
    const dp=clamp(cam.y/DEEP),q=g.createLinearGradient(0,0,0,H);const top=mixc(N('#2360a8'),N('#0c1440'),smooth(dp*1.7)),bot=mixc(N('#123472'),N('#040817'),smooth(dp*1.9));q.addColorStop(0,top);q.addColorStop(1,bot);g.fillStyle=q;g.fillRect(0,0,390,H);
    // 上からの 光
    const ga=clamp(1-dp*3.2);if(ga>0){g.save();g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=40+i*88+Math.sin(t*.3+i)*24-cam.x*.15,w0=26+i%2*20;const lg=g.createLinearGradient(0,-cam.y*.5,0,H*.8);lg.addColorStop(0,`rgba(120,190,255,${.17*ga})`);lg.addColorStop(1,'rgba(120,190,255,0)');g.fillStyle=lg;g.beginPath();g.moveTo(x,0);g.lineTo(x+w0,0);g.lineTo(x+w0+70,H*.8);g.lineTo(x-50+70,H*.8);g.fill()}g.restore()}
    // 遠くの 岩
    for(const[pa,col,sd]of[[.35,mixc(N('#1c4583'),N('#0b1236'),smooth(dp*1.7)),3],[.62,mixc(N('#143468'),N('#080e2a'),smooth(dp*1.7)),11]]){g.fillStyle=col;const oy=cam.y*pa;for(const s of[-1,1]){g.beginPath();g.moveTo(s<0?0:390,0);for(let y=0;y<=H+30;y+=12){const Y=y+oy,e=(pa<.5?70:44)+Math.sin(Y*.013+sd+s)*34+Math.sin(Y*.031+sd*s)*18-(s<0?cam.x-155:155-cam.x)*pa*.5;g.lineTo(s<0?e:390-e,y)}g.lineTo(s<0?0:390,H+30);g.closePath();g.fill()}}
    g.save();g.translate(-cam.x,-cam.y);
    const vis=(y,m=160)=>y>cam.y-m&&y<cam.y+H+m;
    const L=(x,y)=>clamp(1.12-hyp(x-r.x,y-r.y)/(lit*1.55));
    for(const p of plank){const y=p.y+Math.sin(t*.5+p.p)*14;if(vis(y,10))glow(g,p.x+Math.cos(t*.3+p.p)*16,y,3+p.s*3.4,p.c,.25+.3*Math.sin(t*1.3+p.p)+L(p.x,y)*.5)}
    // くじらの 背（地面だと 思っている ところ）
    if(vis(DEEP-60,520)){g.save();g.translate(420,DEEP+22);const wl=clamp(.16+goal.pr*.5+(mode==='fin'?fin*.3:0)+L(goal.x,goal.y)*.25);g.scale(1.45,1.45);whale(g,mode==='fin'?t:0,wl,mode==='fin'?smooth((fin-.5)/1.1):0);g.restore();
     if(nw()===4&&mode==='play'){glow(g,goal.x,goal.y-70,70+Math.sin(t*3)*10,'#ffd98a',.5);g.save();g.translate(goal.x,goal.y-70);g.rotate(Math.sin(t)*.2);shard(g,2,20);g.restore()}}
    for(const c of cur){if(c.b<cam.y-40||c.a>cam.y+H+40)continue;g.lineCap='round';for(let i=0;i<34;i++){const y=c.a+((i*73)%100)/100*(c.b-c.a),u=((i*.37+t*.42)%1),x=c.d>0?u*(WW+120)-60:WW+60-u*(WW+120),e=Math.min(1,(y-c.a)/50,(c.b-y)/50);g.strokeStyle=`rgba(170,225,255,${.34*Math.sin(u*Math.PI)*e})`;g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+c.d*28,y-6,x+c.d*62,y+Math.sin(i)*5);g.stroke()}}
    for(const q of gs)if(!q.got&&vis(q.y,20)){const y=q.y+Math.sin(t*2+q.p)*4;glow(g,q.x,y,17+Math.sin(t*4+q.p)*3,'#ffe08a',.75);circ(g,q.x,y,3.6);g.fillStyle='#fff8dc';g.fill()}
    // 岩かべと 海そう
    for(const s of[-1,1]){g.beginPath();g.moveTo(s<0?-20:WW+20,cam.y-40);for(let y=cam.y-40;y<=cam.y+H+60;y+=10)g.lineTo(wall(s,y),y);g.lineTo(s<0?-20:WW+20,cam.y+H+60);g.closePath();g.fillStyle=mixc(N('#0e2450'),N('#050a20'),smooth(dp*1.6));g.fill();g.strokeStyle=`rgba(120,190,255,${.10+.12*(1-dp)})`;g.lineWidth=2;g.stroke()}
    for(const w of weeds){if(!vis(w.y,200))continue;const l=L(w.x,w.y-w.h*.5);g.strokeStyle=mixc(N('#0b2350'),N(w.c<.5?'#2fae9d':'#8a5fd6'),l*.9);g.lineWidth=7;g.lineCap='round';for(let k=0;k<2;k++){const s=Math.sin(t*.9+w.p+k)*18;g.beginPath();g.moveTo(w.x+k*12,w.y+20);g.bezierCurveTo(w.x+k*12-s*.4,w.y-w.h*.3,w.x+k*12+s,w.y-w.h*.6,w.x+k*12+s*1.3,w.y-w.h*(1-k*.3));g.stroke()}if(l>.25)glow(g,w.x+Math.sin(t*.9+w.p)*22,w.y-w.h,12,'#aef5dd',l*.7)}
    for(const f of fishes){if(!vis(f.y,20))continue;const s=f.vx<0?-1:1,l=.45+L(f.x,f.y)*.55;g.save();g.translate(f.x,f.y);g.scale(s,1);g.rotate(clamp(f.vy/120,-.7,.7));g.globalAlpha=l;g.fillStyle=f.c;ell(g,0,0,8,4);g.fill();g.beginPath();g.moveTo(-6,0);g.lineTo(-13,-5+Math.sin(t*14+f.p)*2);g.lineTo(-13,5+Math.sin(t*14+f.p)*2);g.fill();circ(g,4,-1,1.2);g.fillStyle='#0a1534';g.fill();g.restore();glow(g,f.x,f.y,14,f.c,.3)}
    for(const u of un){if(!vis(u.y,60))continue;const l=.35+.65*L(u.x,u.y);g.save();g.translate(u.x,u.y);g.rotate(Math.sin(t*.8+u.p)*.3);g.fillStyle=mixc(N('#2a1846'),N('#8d3fd0'),l);g.beginPath();for(let i=0;i<28;i++){const a=i/28*TAU,q=i%2?17:29+Math.sin(t*5+i)*1.6;g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill();g.strokeStyle=mixc(N('#5b3a8c'),N('#ffb3f0'),l);g.lineWidth=2;g.lineJoin='round';g.stroke();g.rotate(-Math.sin(t*.8+u.p)*.3);for(const s of[-1,1]){circ(g,s*6,-1,3.4);g.fillStyle='#fff';g.fill();circ(g,s*6+1,0,1.7);g.fillStyle='#1a0f30';g.fill();g.beginPath();g.moveTo(s*11,-8);g.lineTo(s*3,-5);g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}g.restore()}
    for(const c of cs){if(!vis(c.hy,170))continue;const l=clamp(Math.max(.13+c.pr*.3,L(c.hx,c.hy))+c.w*.7);if(c.w>0)glow(g,c.hx,c.hy,150*c.s,'#6f9cf0',.4*c.w);
     g.save();g.translate(c.hx,c.hy+Math.sin(t*1.1+c.k)*4-Math.sin(clamp(c.f/.7)*Math.PI)*20);const bk=1+Math.sin(clamp(c.f/.5)*Math.PI)*.16;g.scale(c.s*bk,c.s*bk);CR[c.k](g,t,l,smooth(c.w*1.4));g.restore();
     if(!c.got){const sx=c.hx+(c.k%2?-46:52),sy=c.hy-76+Math.sin(t*2+c.k)*4;glow(g,sx,sy,34+Math.sin(t*3)*5,'#ffd98a',.55);g.save();g.translate(sx,sy);g.rotate(Math.sin(t*.8)*.4);shard(g,c.k<2?c.k:c.k+1,17);g.restore();
      if(c.pr<.05&&Math.sin(t*1.4+c.k)>-.3){for(let z=0;z<3;z++){const zt=(t*.5+z/3)%1;g.globalAlpha=(1-zt)*.6;text(g,'z',c.hx+(c.k%2?52:-40)+zt*16,c.hy-52-zt*36,12+zt*10,F,'#bcd8ff')}g.globalAlpha=1}
      if(c.pr>.02){g.strokeStyle='rgba(255,233,168,.9)';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(c.hx,c.hy-6,100,-Math.PI/2,-Math.PI/2+TAU*c.pr);g.stroke()}}}
    for(const b of bub){g.strokeStyle=`rgba(200,235,255,${clamp(b.l)*.6})`;g.lineWidth=1.2;circ(g,b.x,b.y,b.r);g.stroke()}
    // ルゥ
    glow(g,r.x,r.y,lit,'#2d6fd0',.55);if(inv>0&&mode==='play')g.globalAlpha=.55+.45*Math.sin(t*24);drawRopes(g,ropes,1);
    const hap=cs.some(c=>c.got&&c.f<1.6);drawRuu(g,r.x,r.y,r.rot,1,r.sq,t,{happy:hap,look:clamp(r.vx/100,-1,1)});g.globalAlpha=1;
    const gn=cs.filter(c=>c.got);gn.forEach((c,i)=>{const a=t*1.4+i/Math.max(1,gn.length)*TAU,e=eOut(c.f/1.4),x=lerp(c.x,r.x+Math.cos(a)*54,e),y=lerp(c.y-76,r.y-6+Math.sin(a)*22,e);glow(g,x,y,26,'#ffe08a',.6);g.save();g.translate(x,y);g.rotate(a);shard(g,c.k<2?c.k:c.k+1,11);g.restore()});
    for(const p of parts)glow(g,p.x,p.y,p.r,p.c,clamp(p.l));
    g.restore();
    // つぎの 光の ほう
    if(mode==='play'&&mt>2){const n=next(),nx=(n.hx||n.x),ny=(n.hy||n.y-70),d=hyp(nx-r.x,ny-r.y);if(d>200){const a=Math.atan2(ny-r.y,nx-r.x),x0=r.x-cam.x,y0=r.y-cam.y;for(let i=0;i<4;i++){const u=(t*.55+i/4)%1,ds=66+u*96;glow(g,clamp(x0+Math.cos(a)*ds,14,376),clamp(y0+Math.sin(a)*ds,20,H-20),12,'#ffe49a',Math.sin(u*Math.PI)*.85)}}}
    if(mode==='fin'){g.fillStyle=`rgba(255,250,225,${smooth((fin-2.2)/.8)})`;g.fillRect(0,0,390,H)}
    if(mode==='title')this.title(g);else{
     if(sayT<4.6&&said){const a=clamp(sayT*2)*clamp((4.6-sayT)*1.6);g.globalAlpha=a;const ls=said.split('\n');rr(g,30,H-136,330,84,24);g.fillStyle='rgba(6,14,42,.72)';g.fill();lines(g,said,195,H-94-(ls.length-1)*14,18,28,F,'#f3f9ff');g.globalAlpha=1}
     else if(mode==='play'&&mt>4.6&&nw()===0&&!cs[0].pr){const a=.7+.3*Math.sin(t*3);g.globalAlpha=a;text(g,'さわった ほうへ およぐよ。ねむる友だちに 近づこう',195,H-70,14.5,F,'#d9efff');g.globalAlpha=1}
     if(mode==='play')for(let i=0;i<5;i++){const x=390-26-i*26,on=i<nw();g.save();g.translate(x,28);g.globalAlpha=on?1:.28;if(on)glow(g,0,0,20,'#ffe08a',.7);shard(g,4-i,12);g.restore()}
     if(mode==='play'){for(let i=0;i<3;i++){const x=64+i*24;if(i<hp)glow(g,x,27,17,'#7fd0ff',.9);circ(g,x,27,7);g.fillStyle=i<hp?'#e8f8ff':'rgba(160,200,255,.22)';g.fill()}
      glow(g,322,58,13,'#ffe08a',.8);circ(g,322,58,3.4);g.fillStyle='#fff8dc';g.fill();text(g,`${gr}/${gs.length}`,334,59,15,F,'#ffeebc','left');
      if(zoneT>0&&zoneT<2.6){g.globalAlpha=clamp(zoneT*2)*clamp((2.6-zoneT)*2);text(g,ZN[zone],195,H*.17,27,F,'#fff');g.globalAlpha=1}}
     if(mode==='faint'){const a=smooth(mt/1.1);g.fillStyle=`rgba(3,7,24,${a*.8})`;g.fillRect(0,0,390,H);g.globalAlpha=clamp((mt-.7)*2);text(g,'ひかりが きえちゃった',195,H*.36,27,F,'#fff');text(g,nw()?'さいごの 友だちの ところから つづけよう':'とげとげの ウニに 気をつけよう',195,H*.36+42,15.5,F,'#bfe2ff');reB.draw(g,H*.5);g.globalAlpha=1}
    }
   },
   title(g){const a=clamp(mt*1.2);g.globalAlpha=a;const q=g.createLinearGradient(0,H*.55,0,H);q.addColorStop(0,'rgba(4,9,30,0)');q.addColorStop(1,'rgba(4,9,30,.85)');g.fillStyle=q;g.fillRect(0,H*.5,390,H*.5);
    text(g,'月をひろった',195,H*.62,36,F,'#fff');text(g,'クラゲ',195,H*.62+52,54,F,'#ffe9a8');text(g,'さわって はじめる',195,H*.62+128,17,F,'#bfe2ff');g.globalAlpha=1},
   finale(g){const f=fin-3;const sea=clamp((f-5.2)/1.4);
    if(f<6.2){ // のぼっていく
     const u=clamp(f/6),q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,mixc(N('#0a1238'),N('#4f9be0'),u));q.addColorStop(1,mixc(N('#040817'),N('#1a4a92'),u));g.fillStyle=q;g.fillRect(0,0,390,H);
     g.strokeStyle='rgba(200,235,255,.35)';g.lineWidth=2;for(let i=0;i<42;i++){const x=(i*97)%390,y=((i*139)+f*(300+i%5*90))%(H+80)-40;circ(g,x,y,2+i%4*1.6);g.stroke()}
     const yy=lerp(H*1.05,H*.58,eOut(f/3)),wv=Math.sin(t*1.2)*8;
     glow(g,195,yy-150,260,'#ffd98a',.4);
     cs.forEach((c,i)=>{g.save();g.translate([62,330,78,300][i],yy-[250,240,-120,-140][i]+Math.sin(t*1.5+i)*10+ (1-eOut(f/2.6))*200);g.scale(.62,.62);CR[c.k](g,t,1,1);g.restore()});
     g.save();g.translate(215,yy+wv);g.rotate(.1);g.scale(.74,.74);whale(g,t*1.6,1,1);g.restore();
     const as=smooth(f/2.6),mx=150,my=yy-160+wv;FR.forEach((_,i)=>{const p=FR[i],cx=p.reduce((a,b)=>a+b[0],0)/p.length,cy=p.reduce((a,b)=>a+b[1],0)/p.length,a=i/5*TAU+f*2.4,rr0=(1-as)*150;g.save();g.translate(mx+cx*46*as+Math.cos(a)*rr0,my+cy*46*as+Math.sin(a)*rr0);g.rotate((1-as)*a);if(as<.98)shard(g,i,46);g.restore()});if(as>.9)moon(g,mx,my,46,clamp((as-.9)*10));
     const rx=258,ry=yy-190+Math.sin(t*2)*6;rope2=rope2||mkRopes(rx,ry);stepRopes(rope2,rx,ry,-.12,1,t,.016);drawRopes(g,rope2,1);drawRuu(g,rx,ry,-.12,1,Math.sin(t*6)*.8,t,{happy:1});
    }
    if(sea>0){g.save();g.globalAlpha=sea;const s=Math.max(0,f-5.4),hz=Math.min(H*.6,H-285);
     const q=g.createLinearGradient(0,0,0,hz);q.addColorStop(0,'#0b1440');q.addColorStop(.7,'#27488f');q.addColorStop(1,'#7f8fd0');g.fillStyle=q;g.fillRect(0,0,390,hz+2);
     for(let i=0;i<60;i++){const x=(i*127)%390,y=(i*71)%(hz*.9|0);g.fillStyle=`rgba(255,255,255,${.3+.5*Math.abs(Math.sin(t*1.1+i))})`;circ(g,x,y,i%7?1:1.9);g.fill()}
     const my=lerp(hz-30,H*.2,eOut(s/5.5)),mr=lerp(40,46,clamp(s/5));moon(g,195,my,mr);
     const w=g.createLinearGradient(0,hz,0,H);w.addColorStop(0,'#5f7cc6');w.addColorStop(.25,'#25478f');w.addColorStop(1,'#0a1746');g.fillStyle=w;g.fillRect(0,hz,390,H-hz);
     g.save();g.globalCompositeOperation='lighter';for(let i=0;i<20;i++){const y=hz+5+i*i*.62+i*3,ww=(18+i*5)*(.6+.4*Math.sin(t*2+i*1.9));g.fillStyle=`rgba(255,226,150,${.42-i*.016})`;ell(g,195+Math.sin(t*1.5+i)*6,y,ww,1.6+i*.16);g.fill()}g.restore();
     // くじらの 背と しおふき
     g.save();g.beginPath();g.rect(0,0,390,hz+34);g.clip();g.translate(300,hz+48+Math.sin(t*1.2)*4);g.scale(.42,.42);whale(g,t,.92,Math.sin(t*.8)>-.9?1:0);g.restore();
     g.strokeStyle='rgba(225,240,255,.8)';g.lineWidth=2.6;g.lineCap='round';for(let i=0;i<7;i++){const u=(t*.8+i/7)%1,a=(i-3)*.22;g.globalAlpha=sea*(1-u);g.beginPath();g.arc(258+a*u*60,hz+4-Math.sin(u*Math.PI)*46,1.6,0,TAU);g.stroke()}g.globalAlpha=sea;
     const row=[[60,42,.42,0],[352,74,.4,1],[92,96,.42,2],[282,104,.44,3]];for(const[x,y,sc,k]of row){g.save();g.translate(x,hz+y+Math.sin(t*1.6+k*1.3)*4);g.scale(sc,sc);CR[k](g,t,1,1);g.restore()}
     const rx=190,ry=hz+62+Math.sin(t*1.8)*5;rope3=rope3||mkRopes(rx,ry);stepRopes(rope3,rx,ry,0,1.1,t,.016);drawRopes(g,rope3,1.1);drawRuu(g,rx,ry,Math.sin(t)*.06,1.15,Math.sin(t*3)*.6,t,{happy:Math.sin(t*.7)>0});
     if(s>3.4){g.globalAlpha=clamp((s-3.4)/1.2);text(g,'おかえり、お月さま',195,H*.2+94,24,F,'#fff6d6');if(mode==='end'){const n=gr>=38?3:gr>=24?2:1;for(let i=0;i<3;i++){if(i<n)glow(g,159+i*36,H*.2+130,24,'#ffe08a',.8);g.save();g.translate(159+i*36,H*.2+130);g.globalAlpha=i<n?1:.25;shard(g,i,15);g.restore()}text(g,`ひかりの つぶ ${gr}/${gs.length}`,195,H*.2+160,16,F,'#dfeaff')}}
     g.restore()}
    const wf=clamp(1-f/1.0);if(wf>0){g.fillStyle=`rgba(255,250,225,${wf})`;g.fillRect(0,0,390,H)}
    if(mode==='end'&&mt>1.2)endB.draw(g,H-136,clamp((mt-1.2)*2));
   }
  };return self}
};
return def;
};
