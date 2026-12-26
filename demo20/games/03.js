// 3. トントン・モンスター：まよなかの しょくどう。リズムに のって きざむ。
'use strict';
DEFS[3]=()=>{
const F='Potta',LN='#2a1140';
let bt=0;                                   // 線の ゆれ（コマ）
const J=(i,a=1.1)=>{const v=Math.sin(i*127.1+bt*311.7)*43758.5;return((v-Math.floor(v))-.5)*2*a};
// ふとい線で かこんだ 形（線が 手がきのように ゆれる）
const blob=(g,P,fill,o={})=>{const n=P.length,q=P.map((p,i)=>[p[0]+J(i*2+(o.s||0),o.j),p[1]+J(i*2+1+(o.s||0),o.j)]);g.beginPath();if(o.open){g.moveTo(...q[0]);for(let i=1;i<n-1;i++)g.quadraticCurveTo(...q[i],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);g.lineTo(...q[n-1])}else{g.moveTo((q[n-1][0]+q[0][0])/2,(q[n-1][1]+q[0][1])/2);for(let i=0;i<n;i++){const b=q[(i+1)%n];g.quadraticCurveTo(...q[i],(q[i][0]+b[0])/2,(q[i][1]+b[1])/2)}g.closePath()}
  if(fill){g.fillStyle=fill;g.fill()}if(o.lw!==0){g.strokeStyle=o.ln||LN;g.lineWidth=o.lw||5;g.lineJoin=g.lineCap='round';g.stroke()}};
const poly=(g,P,fill,lw=5,s=0)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+J(i*2+s,.9),p[1]+J(i*2+1+s,.9)));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(lw){g.strokeStyle=LN;g.lineWidth=lw;g.lineJoin='round';g.stroke()}};
const oval=(x,y,a,b,n=9,r=0)=>Array.from({length:n},(_,i)=>{const q=i/n*TAU+r;return[x+Math.cos(q)*a*1.06,y+Math.sin(q)*b*1.06]});
const dot=(g,x,y,r,c)=>{circ(g,x,y,r);g.fillStyle=c;g.fill()};
const eyeB=(g,x,y,r,lx=0,ly=0,shut=0)=>{if(shut){g.strokeStyle=LN;g.lineWidth=4.5;g.lineCap='round';g.beginPath();if(shut===2){g.moveTo(x-r*.6,y-r*.5);g.lineTo(x+r*.4,y);g.lineTo(x-r*.6,y+r*.5)}else g.arc(x,y+r*.35,r*.75,Math.PI+.2,-.2);g.stroke();return}blob(g,oval(x,y,r,r*1.06,8),'#fff',{lw:4,j:.7,s:x});dot(g,x+lx*r*.4,y+ly*r*.4,r*.5,LN);dot(g,x+lx*r*.4-r*.17,y+ly*r*.4-r*.2,r*.17,'#fff')};
/* --- トントン（まんなか下が 原点）。k=切る 0..1, b=はずみ, mood --- */
function tonton(g,t,o){const b=o.b||0,k=o.k||0,md=o.mood||'';
  g.save();g.scale(1+b*.07,1-b*.09);
  // しっぽと 足
  blob(g,[[46,-22],[80,-28+Math.sin(t*6)*6],[92,-54+Math.sin(t*6)*8],[74,-52],[60,-40]],'#5fd0c0',{s:3});
  for(const s of[-1,1])blob(g,oval(s*26,-5,21,11,8),'#f2a13c',{s:s+9});
  // 体：もじゃもじゃ
  const P=[];for(let i=0;i<30;i++){const a=i/30*TAU-Math.PI/2,r=i%2?1:.89;P.push([Math.cos(a)*61*r*(Math.sin(a)>0?1.04:.93),-64+Math.sin(a)*59*r])}
  g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+J(i,1),p[1]+J(i+40,1)));g.closePath();g.fillStyle='#5fd0c0';g.fill();g.strokeStyle=LN;g.lineWidth=5.5;g.lineJoin='round';g.stroke();
  g.fillStyle='#39a99e';for(const[x,y,r]of[[-42,-84,6],[-49,-62,4.5],[46,-88,5],[50,-66,4]]){ell(g,x,y,r,r*.8);g.fill()}
  // エプロン
  blob(g,[[-37,-42],[0,-47],[37,-42],[42,-14],[20,-6],[-20,-6],[-42,-14]],'#fff6df',{s:20,lw:4.5});blob(g,[[-14,-32],[14,-32],[12,-17],[-12,-17]],'#ff5d73',{lw:3.5,s:30});
  // 顔
  const sh=md==='bad'?2:md==='joy'?1:0,bl=((t*.4)%1)>.96&&!sh?1:sh;const ly=o.look||0;
  eyeB(g,-20,-78,14,ly,.25,bl);if(md==='bad'){g.save();g.scale(-1,1);eyeB(g,-20,-78,14,0,0,2);g.restore()}else eyeB(g,20,-78,14,ly,.25,bl);
  dot(g,-40,-62,7,'#ff8fa0');dot(g,40,-62,7,'#ff8fa0');
  if(md==='bad'){blob(g,[[-13,-53],[-6,-59],[0,-53],[7,-59],[13,-53]],null,{open:1,lw:4.5,s:44})}else{const op=md==='joy'?17:5+k*7;blob(g,[[-18,-61],[0,-58],[18,-61],[13,-61+op],[0,-59+op*1.25],[-13,-61+op]],'#8d1d3f',{s:50,lw:4.5});poly(g,[[-10,-60],[-2,-59],[-6,-51]],'#fff',2.5,60)}
  // コックぼうと つの
  g.save();g.translate(0,-114);g.rotate(Math.sin(t*5)*.05+(o.tilt||0));blob(g,[[-27,-6],[-46,-27],[-31,-50],[-8,-48],[4,-60],[27,-52],[45,-32],[28,-6]],'#fff',{s:70});poly(g,[[-29,-9],[29,-9],[27,8],[-27,8]],'#ffd84d',5,80);poly(g,[[15,-50],[24,-81],[33,-46]],'#ffb13d',4.5,85);g.strokeStyle=LN;g.lineWidth=3;g.beginPath();g.moveTo(20,-60);g.lineTo(28,-57);g.stroke();g.restore();
  // 左手（おさえる）
  blob(g,[[-52,-52],[-74,-38],[-62,-20],[-44,-30]],'#5fd0c0',{s:90});
  // 右手と 大ぼうちょう
  const a=lerp(-1.15,.42,k);g.save();g.translate(50,-50);g.rotate(a);blob(g,[[-9,-9],[26,-12],[32,3],[20,12],[-8,10]],'#5fd0c0',{s:95});g.save();g.translate(28,-1);poly(g,[[-3,-6],[26,-8],[26,6],[-3,6]],'#a2542e',4,99);poly(g,[[24,-31],[92,-36],[104,-22],[100,12],[24,14]],'#e9f1f7',5,104);poly(g,[[30,4],[98,2],[97,8],[30,10]],'#b8cad8',0);g.restore();g.restore();
  g.restore()}
/* --- 食べ物。c=切れた ときの かたほう -1/1 --- */
const FOOD={
 toma(g,h){blob(g,h?[[0,-22],[h*22,-14],[h*25,8],[h*12,21],[0,22]]:oval(0,0,25,22),'#ff4b3e',{s:1});if(h){blob(g,oval(h*7,2,7,13),'#ffc56b',{lw:3,s:4});return}blob(g,[[-12,-20],[-3,-19],[0,-31],[4,-19],[13,-20],[4,-13],[-5,-13]],'#3fbf5a',{lw:4,s:9});dot(g,-10,-6,4,'#ffb3a8')},
 onio(g,h){blob(g,h?[[0,-30],[h*18,-14],[h*22,8],[h*10,21],[0,22]]:[[0,-35],[13,-17],[25,2],[16,20],[0,24],[-16,20],[-25,2],[-13,-17]],'#ffd9f0',{s:2});g.strokeStyle='#d980c0';g.lineWidth=3;g.beginPath();g.moveTo(h?h*4:-9,-12);g.quadraticCurveTo(h?h*14:-16,4,h?h*4:-7,16);if(!h){g.moveTo(9,-12);g.quadraticCurveTo(16,4,7,16)}g.stroke();if(!h){eyeB(g,-7,3,4.6,0,.4);eyeB(g,8,3,4.6,0,.4)}},
 daik(g,h,n=0){const L=[96,70,44][n]||96;if(h){blob(g,oval(0,0,13,20),'#f7fff0',{lw:4,s:3});blob(g,oval(3,0,7,12),'#e2f3d4',{lw:0});return}blob(g,[[-L/2,-17],[L/2-10,-15],[L/2+6,0],[L/2-10,15],[-L/2,17],[-L/2-6,0]],'#f7fff0',{s:4});for(const k of[-1,0,1])blob(g,[[L/2,k*5],[L/2+20,k*17-4],[L/2+29,k*19],[L/2+16,k*17+5]],'#3fbf5a',{lw:4,s:k+12})},
 kabo(g,h,n=0){if(h){blob(g,[[0,-27],[h*24,-18],[h*30,6],[h*14,24],[0,26]],'#2f8f5b',{s:2});blob(g,oval(h*9,1,12,17),'#ffb13d',{lw:3.5,s:6});for(let i=0;i<3;i++)dot(g,h*(6+i*4),-6+i*7,2.6,'#fff3c4');return}blob(g,oval(0,2,34,27,10),'#2f8f5b',{s:7});g.strokeStyle='#1d6a42';g.lineWidth=3.5;for(const q of[-1,0,1]){g.beginPath();g.moveTo(q*7,-22);g.quadraticCurveTo(q*28,2,q*7,27);g.stroke()}blob(g,[[-5,-24],[-3,-36],[7,-38],[6,-23]],'#8a5a34',{lw:4,s:9});if(n){g.strokeStyle='#ffd84d';g.lineWidth=5;g.beginPath();g.moveTo(-3,-24);g.lineTo(5,-10);g.lineTo(-5,2);g.lineTo(4,16);g.lineTo(-2,28);g.stroke()}},
 bomb(g,h,n,t=0){blob(g,oval(0,2,23,22),'#4a3a78',{s:5});blob(g,[[0,-20],[6,-31],[17,-31]],null,{open:1,lw:5,s:7});const s=1+Math.sin(t*30)*.3;for(let i=0;i<6;i++){const a=i/6*TAU+t*6;g.strokeStyle=i%2?'#ffd84d':'#ff6a3c';g.lineWidth=4;g.beginPath();g.moveTo(19+Math.cos(a)*4,-32+Math.sin(a)*4);g.lineTo(19+Math.cos(a)*11*s,-32+Math.sin(a)*11*s);g.stroke()}dot(g,-8,-2,6,'#fff');dot(g,8,-2,6,'#fff');dot(g,-7,-1,3,LN);dot(g,7,-1,3,LN);poly(g,[[-9,9],[-4,13],[0,9],[4,13],[9,9]],null,3,8)}
};
/* --- お客。e=たべている 0..1（大げさに のびる）, w=わくわく --- */
const GUEST=[
 {n:'ギョロさん',d:'トマトいため',c:'#ffb53a',draw(g,t,b,e,m){const s=1+e*.55,L=Math.sin(t*3)*.03;g.save();g.rotate(L);
   blob(g,[[-44,30],[-50,-30],[-44,-96*s],[-20,-132*s],[20,-132*s],[44,-96*s],[50,-30],[44,30]],'#ff8a3d',{s:200});for(let i=0;i<5;i++)dot(g,-30+i*15,-20+(i%2)*18,4.5,'#d95f22');
   blob(g,oval(0,-86*s,33+e*7,33+e*7,10),'#fff',{s:210,lw:5});dot(g,m==='wait'?Math.sin(t*2)*10:0,-82*s+(m==='wait'?6:-4*e),16+e*6,'#3a7be0');dot(g,m==='wait'?Math.sin(t*2)*10:0,-82*s,8+e*2,LN);dot(g,-6,-91*s,4.5,'#fff');
   if(m==='yum'||e>0)blob(g,[[-30,-42],[0,-36],[30,-42],[22,-16],[0,-8-e*8],[-22,-16]],'#8d1d3f',{s:220});else blob(g,[[-20,-34],[0,-28],[20,-34]],null,{open:1,s:222});
   for(const q of[-1,1])blob(g,[[q*46,-28],[q*70,-34-b*16-e*60],[q*74,-14-e*70],[q*48,-8]],'#ff8a3d',{s:225+q});poly(g,[[-13,-130*s],[-8,-156*s],[0,-132*s],[8,-156*s],[13,-130*s]],'#ffe27a',4.5,230);g.restore()}},
 {n:'プルと プニ',d:'だいこんサラダ',c:'#ff7bb5',draw(g,t,b,e,m){for(const[q,c,d]of[[-1,'#ff6fae','#ffb0d4'],[1,'#8f7bff','#c3b8ff']]){const w=Math.sin(t*4+q)*3,hh=(74+b*10)*(1+e*(q<0?.9:.2)),ww=44*(1+e*(q<0?-.15:.45));g.save();g.translate(q*46,e>0?22:4);blob(g,[[-ww,0],[-ww-4,-hh*.4],[-ww*.6+w,-hh],[ww*.6+w,-hh],[ww+4,-hh*.4],[ww,0]],c,{s:240+q});blob(g,oval(-ww*.45+w*.7,-hh*.74,8,5,7),d,{lw:0});
    eyeB(g,-13+w*.5,-hh*.5,10,0,m==='wait'?.5:-.5,e>.3?1:0);eyeB(g,13+w*.5,-hh*.5,10,0,m==='wait'?.5:-.5,e>.3?1:0);blob(g,e>0||m==='yum'?oval(w*.3,-hh*.22,10,8+e*5):[[-8,-hh*.24],[0,-hh*.18],[8,-hh*.24]],e>0||m==='yum'?'#8d1d3f':null,{open:!(e>0||m==='yum'),lw:4,s:250});g.restore()}
    if(e>.2)for(let i=0;i<8;i++){const u=(t*1.4+i/8)%1;dot(g,Math.sin(i*2.4)*80*u,-40-u*110,6*(1-u),i%2?'#ff6fae':'#8f7bff')}}},
 {n:'バーバ夫人',d:'まよなか フルコース',c:'#7b5cff',draw(g,t,b,e,m){g.save();g.rotate(Math.sin(t*2)*.03);
   for(const q of[-1,1])blob(g,[[q*24,-30],[q*72,-96-e*40],[q*104,-70-e*50],[q*92,-30-e*20],[q*74,-22],[q*60,26],[q*20,30]],'#5a2a8f',{s:260+q});
   blob(g,[[-40,30],[-34,-44],[0,-56],[34,-44],[40,30]],'#c22a54',{s:270});dot(g,0,-30,7,'#ffd84d');
   blob(g,[[-30,-84],[-36,-58],[0,-36],[36,-58],[30,-84],[0,-104]],'#d8f0c8',{s:275});
   blob(g,[[-34,-66],[-50,-96],[-36,-128],[-14,-134-e*40],[0,-150-e*60],[14,-134-e*40],[36,-128],[50,-96],[34,-66],[24,-94],[0,-90],[-24,-94]],'#f4f1ff',{s:280});
   eyeB(g,-14,-74,9,0,m==='wait'?.6:-.3,e>.2?1:0);eyeB(g,14,-74,9,0,m==='wait'?.6:-.3,e>.2?1:0);g.strokeStyle='#ffd84d';g.lineWidth=3.5;circ(g,14,-74,13);g.stroke();g.beginPath();g.moveTo(26,-68);g.quadraticCurveTo(38,-50,30,-34);g.stroke();
   if(e>0||m==='yum'){blob(g,oval(0,-51,12,8+e*5),'#8d1d3f',{s:285,lw:4});}else blob(g,[[-10,-52],[0,-48],[10,-52]],null,{open:1,lw:4});for(const q of[-1,1])poly(g,[[q*8-3,-54],[q*8+3,-54],[q*8,-43]],'#fff',2.5,290);
   if(e>.1){for(let i=0;i<10;i++){const u=(t*1.8+i/10)%1,a=-Math.PI/2+(i-4.5)*.16;blob(g,oval(Math.cos(a)*u*150,-52+Math.sin(a)*u*170,(6+u*20)*(1-u*.6),(6+u*20)*(1-u*.6),6),['#ffd84d','#ff8a3d','#ff4b3e'][i%3],{lw:3,s:i})}}g.restore()}},
 {n:'イカスミ きょうだい',d:'かぼちゃの 丸やき',c:'#7ff0dc',draw(g,t,b,e,m){[[-62,.74,'#ffb3c8',0],[62,.74,'#bfe8ff',2],[0,1.02,'#fff1f4',1]].forEach(([x,s,c,k])=>{const w=Math.sin(t*3+k)*4,up=e*26*(1+.4*Math.sin(t*9+k*2));g.save();g.translate(x,26-up);g.scale(s,s);
    for(let i=0;i<5;i++){const a=(i-2)*17,q=Math.sin(t*5+i+k)*7;blob(g,[[a-7,-30],[a-9+q*.4,-8],[a-5+q,16],[a+6+q,16],[a+7+q*.4,-8],[a+7,-30]],c,{lw:4.5,s:400+i+k*9})}
    blob(g,[[-44,-104],[-20,-112+w],[0,-150-w],[20,-112+w],[44,-104],[33,-86],[34,-30],[-34,-30],[-33,-86]],c,{s:420+k*9});eyeB(g,-14,-62,11,0,m==='wait'?.6:-.3,e>.2?1:0);eyeB(g,14,-62,11,0,m==='wait'?.6:-.3,e>.2?1:0);dot(g,-27,-48,5,'#ff8fa0');dot(g,27,-48,5,'#ff8fa0');blob(g,oval(0,-40,e>0||m==='yum'?10:5,e>0||m==='yum'?8+e*6:5),'#8d1d3f',{lw:4,s:430+k});g.restore();
    if(e>.15)for(let i=0;i<6;i++){const u=(t*1.6+i/6+k*.1)%1,a=-Math.PI/2+(i-2.5)*.3;blob(g,oval(x+Math.cos(a)*u*90,-90-up+Math.sin(a)*u*120,12*(1-u),12*(1-u),6),'#4a3a78',{lw:0,s:i+k})}})}},
 {n:'モグ大王',d:'ぜんぶのせ',c:'#ffd23f',draw(g,t,b,e,m){const s=1+e*.38;g.save();g.rotate(Math.sin(t*2)*.02);
    blob(g,[[-88,40],[-84,-40],[-50,-66],[50,-66],[84,-40],[88,40]],'#e0245e',{s:500});for(let i=0;i<9;i++)dot(g,-76+i*19,24-Math.abs(i-4)*-3,6,'#fff');
    blob(g,[[-58*s,34],[-66*s,-40],[-52*s,-92*s],[0,-112*s],[52*s,-92*s],[66*s,-40],[58*s,34]],'#6b4a8f',{s:510});blob(g,oval(0,2,38*s,30),'#c9a8e8',{lw:4,s:520});
    eyeB(g,-20,-78*s,9,0,m==='wait'?.6:-.3,m==='yum'||e>0?1:0);eyeB(g,20,-78*s,9,0,m==='wait'?.6:-.3,m==='yum'||e>0?1:0);blob(g,oval(0,-60*s,17,12,8),'#ff8fa0',{s:530});for(const q of[-1,1]){g.strokeStyle=LN;g.lineWidth=3;for(const k of[-1,1]){g.beginPath();g.moveTo(q*26,-56*s+k*3);g.lineTo(q*50,-58*s+k*9);g.stroke()}
     blob(g,[[q*58,-30],[q*(82+b*6),-50-e*60],[q*(100+b*6),-36-e*66],[q*96,-14-e*30],[q*62,-6]],'#ff8fa0',{s:535+q});for(let k=0;k<3;k++)poly(g,[[q*(84+k*7),-46-e*62+k*8],[q*(98+k*7),-54-e*66+k*9],[q*(90+k*6),-38-e*62+k*8]],'#fff',3,540+k)}
    if(e>0||m==='yum')blob(g,oval(0,-36*s,18,10+e*9),'#8d1d3f',{lw:4.5,s:550});else blob(g,[[-14,-38],[0,-32],[14,-38]],null,{open:1,lw:4.5,s:550});
    poly(g,[[-34,-104*s],[-40,-142*s],[-18,-122*s],[0,-152*s],[18,-122*s],[40,-142*s],[34,-104*s]],'#ffd23f',5,560);dot(g,0,-116*s,6,'#e0245e');
    if(e>.15)for(let i=0;i<12;i++){const u=(t*1.2+i/12)%1,a=i/12*TAU;g.save();g.translate(Math.cos(a)*(60+u*130),-60+Math.sin(a)*(50+u*110));g.rotate(t*4+i);poly(g,[[0,-10*(1-u)],[4*(1-u),0],[0,10*(1-u)],[-4*(1-u),0]],i%2?'#ffd23f':'#7ff0dc',2.5,i);g.restore()}g.restore()}}
];
/* --- 楽ふ。beat, 何, --- 1小せつ 4はく。飛んでくるのは 2はく前 --- */
const T=(b,k='toma')=>({b,k});
const D=b=>[{b,k:'daik',n:0},{b:b+.5,k:'daik',n:1},{b:b+1,k:'daik',n:2}];
const K=b=>[{b,k:'kabo',n:0},{b:b+.5,k:'kabo',n:1}];   // かぼちゃは 2回で われる
const GRP={daik:3,kabo:2};
const O=b=>({b:b+.5,k:'onio'});           // うら拍の たまねぎ
const SONG=[
 {bpm:112,len:24,notes:[T(4),T(6),T(8),T(10),T(12),T(13),T(14),T(16),T(18),T(20),T(21),T(22)]},
 {bpm:120,len:28,notes:[...D(4),...D(8),T(12),T(13),...D(14),T(18),T(19),...D(20),T(23),T(24),...D(25)].filter((n,i,a)=>a.findIndex(m=>m.b===n.b)===i)},
 {bpm:132,len:36,notes:[T(4),O(5),T(7),T(8),O(9),{b:11,k:'bomb'},T(12),...D(13),O(15),T(17),{b:18,k:'bomb'},T(19),...D(20),T(22),O(22.5+.5),T(25),T(26),{b:27,k:'bomb'},...D(28),T(30),O(30.5+.5),T(32.5),T(33),T(33.5),T(34)]},
 {bpm:126,len:37,notes:[...K(4),T(6),T(7),...K(8),O(10),T(12),...K(13),...K(15),{b:18,k:'bomb'},T(19),...K(20),O(22),T(24),T(25),...K(26),...K(28),T(30),T(31),...K(32),T(34)]},
 {bpm:136,len:49,notes:[T(4),T(5),...D(6),O(8),...K(10),T(12),{b:13,k:'bomb'},...D(14),...K(16),O(18),T(20),T(20.5),T(21),{b:23,k:'bomb'},...D(24),T(26),...K(27),O(29),T(31),...K(32),...D(34),{b:36,k:'bomb'},T(37),T(38),...K(39),...K(41),T(43),T(43.5),T(44),...K(45)]}];
const LAST=SONG.length-1;let PASS=.5;   // やり直すたびに 少し あまくする
const def={id:'tonton',bg:'#ff5d8f',quit:{bg:'#2a1140',fg:'#fff'},
 thumb(g,w,h,t){bt=(t*8|0)%4;g.fillStyle='#ffd23f';g.fillRect(0,0,w,h);g.fillStyle='#ff9f1c';for(let y=0;y<h+10;y+=15)for(let x=(y/15%2)*8-((t*10)%16);x<w+10;x+=16){circ(g,x,y,lerp(1,6,clamp(x/w)));g.fill()}
  const b=Math.abs(Math.sin(t*5.8)),k=Math.pow(Math.abs(Math.sin(t*5.8)),6);g.save();g.translate(78,h*.99);g.scale(.72,.72);tonton(g,t,{b,k,look:.6});g.restore();
  g.save();g.translate(262,h*.4);g.rotate(-.05);g.font=`34px ${F}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=10;g.strokeStyle=LN;g.strokeText('トントン',0,-11);g.strokeText('モンスター',0,24);g.fillStyle='#fff';g.fillText('トントン',0,-11);g.fillStyle='#7ff0dc';g.fillText('モンスター',0,24);g.restore();text(g,'きざんで リズム りょうり',262,h*.4+53,14,F,LN);playedMark(g,'tonton',345,h*.4-46,'#ff4b6e','#fff',F)},
 create(H0){
  let H=H0,t=0,mode='title',mt=0,rd=0,notes=[],t0=0,beatD=.5,k=0,mood='',moodT=0,pops=[],halves=[],rs=[],flash=0,zoom=0,combo=0,duck=0,pot=0,pt=0,base=0,wasOn=0,stuck=0;
  // 楽ふの 時計。音が 鳴っている あいだは 音の 時計に 合わせ、音が 止まれば 楽ふも 止まる
  const tick=dt=>{if(au.now){if(!wasOn){base=au.now-pt;wasOn=1}pt=au.now-base;stuck=0}else{wasOn=0;stuck+=dt;if(!au.ctx||stuck>1)pt+=dt}};
  const sv=shell.load();if(sv){rd=Math.min(LAST,sv.st);rs=sv.rs||[]}
  const beat=()=>(pt-t0)/beatD;
  let mus=null;
  const kick=T=>au.tone({f:130,to:46,sl:.1,d:.06,r:.18,pl:1,v:.5,t:T}),hat=(T,v=.06)=>au.noise({t:T,d:.04,f:8500,v,ft:'highpass'}),clap=T=>{au.noise({t:T,d:.12,f:1700,v:.26,q:.8});au.noise({t:T+.012,d:.08,f:2300,v:.16})};
  const bass=(m,T,d=.12)=>au.tone({type:'sawtooth',f:mtof(m),d,r:.06,v:.17,lp:700,lpt:220,q:6,t:T}),stab=(ms,T)=>ms.forEach(m=>au.tone({type:'square',f:mtof(m),d:.05,r:.09,v:.035,lp:2600,t:T,rev:.2}));
  const BL=[[40,0,40,52,0,40,43,0],[45,0,45,57,0,45,43,0],[36,0,36,48,0,36,38,0],[38,0,38,50,42,0,47,0]],CHD=[[64,67,71],[64,69,72],[64,67,72],[66,69,74]],MEL=[76,0,79,76,83,0,81,79, 76,0,74,76,72,0,71,0, 72,0,76,79,84,0,83,79, 78,0,81,78,83,81,78,75];
  const groove=(d,at,lv)=>{if(mus)mus.stop();mus=au.loop(d/2,(n,T)=>{const s=n%8,b=(n/8|0)%4;if(s%4===0)kick(T);if(s%4===2)clap(T);hat(T,s%2?.07:.03);const m=BL[b][s];if(m)bass(m,T);if(s===3||s===6)stab(CHD[b],T);const q=MEL[n%32];if(lv>0&&q)au.tone({type:'square',f:mtof(q-12),d:.09,r:.07,v:.05,lp:3200,t:T,rev:.15});if(lv>1&&s%2===1)au.tone({type:'triangle',f:mtof(CHD[b][n%3]+12),d:.03,r:.08,v:.07,t:T})},at);return mus};
  const chopS=(q,kd)=>{au.noise({d:.05,f:kd==='daik'?2600:1500,v:.5,q:1.2});au.tone({type:'square',f:kd==='daik'?640:kd==='onio'?880:420,to:180,sl:.05,d:.02,r:.06,v:.13});if(q>1)au.tone({type:'triangle',f:mtof(84+Math.min(12,combo%13)),d:.02,r:.16,pl:1,v:.12,rev:.3})};
  const toss=n=>{const f=n.k==='kabo'?250:n.k==='bomb'?170:n.k==='onio'?620:n.k==='daik'?390:480;au.tone({type:'triangle',f,to:f*1.7,sl:.12,d:.08,r:.06,v:.15});if(n.k==='bomb')au.noise({d:.5,f:5200,v:.05})};
  const setMood=(m,s=.45)=>{mood=m;moodT=s};
  const pop=(s,x,y,c,sz=30)=>pops.push({s,x,y,c,sz,t:0,r:rnd(-.16,.16)});
  const go=m=>{mode=m;mt=0};
  const start=()=>{const S=SONG[rd];beatD=60/S.bpm;tick(0);t0=pt+.3;notes=S.notes.map(n=>({...n,done:0,tossed:0}));rs[rd]={g:0,o:0,m:0};go('play');groove(beatD,wasOn?base+t0:0,rd);pot=0;combo=0};
  const order=()=>{go('order');if(mus)mus.stop();mus=groove(.27,0,-1);[0,4,7].forEach((q,i)=>au.tone({type:'square',f:mtof(72+q),t:au.now+i*.09,d:.06,r:.08,v:.09}))};
  const hitX=195,hitY=()=>H-172;
  const judge=()=>{const b=beat();let best=null,bd=9;for(const n of notes)if(!n.done){const d=Math.abs(n.b-b)*beatD;if(d<bd){bd=d;best=n}}
    k=1;
    if(best&&bd<.19){best.done=1;if(best.k==='bomb'){au.noise({d:.6,f:300,to:70,v:.7,q:.4});au.tone({f:90,to:30,d:.2,r:.4,v:.5});flash=.35;setMood('bad',.9);pop('ドカン！',hitX,hitY()-50,'#ff4b3e',52);combo=0;rs[rd].m++;for(let i=0;i<14;i++)halves.push({x:hitX,y:hitY(),vx:rnd(-300,300),vy:rnd(-520,-120),r:0,vr:rnd(-9,9),dust:1,t:0});return}
      const g=bd<.085;rs[rd][g?'g':'o']++;combo++;chopS(g?2:1,best.k);pop(g?pick(['ザクッ','トン！','スパッ']):'トン',hitX+rnd(-60,60),hitY()-64,g?'#fff':'#ffe27a',g?40:29);
      if(best.k==='kabo'&&!best.n){au.noise({d:.1,f:600,v:.4});for(let i=0;i<5;i++)halves.push({x:hitX,y:hitY(),vx:rnd(-200,200),vy:rnd(-320,-120),r:0,vr:rnd(-6,6),dust:1,t:.4})}else if(best.k==='daik')halves.push({k:'daik',h:1,x:hitX+34-best.n*13,y:hitY(),vx:rnd(120,190),vy:-440,r:0,vr:6,t:0});else for(const h of[-1,1])halves.push({k:best.k,h,x:hitX+h*8,y:hitY(),vx:h<0?rnd(140,180):rnd(200,250),vy:h<0?-470:-430,r:0,vr:h*7,t:0});if(g)setMood('joy',.25)}
    else{au.noise({d:.05,f:700,v:.25});pop('スカッ',hitX+50,hitY()-40,'#cdbbe6',22)}};
  const endB=endButtons({font:F,fg:LN,bg:'#fff',ac:'#ffd23f',acfg:LN,r:27,line:LN,lw:5}),reB=retryButtons({font:F,fg:LN,bg:'#fff',ac:'#ffd23f',acfg:LN,r:27,line:LN,lw:5},()=>order());
  const guest=(g,x,y,sc,b,e,m)=>{g.save();g.translate(x,y);g.scale(sc,sc);GUEST[rd].draw(g,t,b,e,m);g.restore()};
  return{
   resize(h){H=h},stop(){mus&&mus.stop()},
   dbg:{get mode(){return mode},get mt(){return mt},get notes(){return notes},beat,get rs(){return rs},get rd(){return rd},get beatD(){return beatD}},
   down(x,y){if(mode==='title'){if(mt>.5)order();return}if(mode==='lose'){if(mt>.9)reB.hit(x,y);return}if(mode==='order'){if(mt>.7)start();return}if(mode==='play'){judge();return}if(mode==='end'){if(mt>1.4)endB.hit(x,y);return}},
   update(dt){t+=dt;mt+=dt;bt=(t*8|0)%4;
    if(!mus&&mode==='title'&&au.now)mus=groove(.27,0,-1);
    tick(dt);mus&&mus.update();
    k=Math.max(0,k-dt*7);moodT-=dt;if(moodT<0)mood='';flash=Math.max(0,flash-dt);
    if(mode==='play'){
     const b=beat();
     for(const n of notes){if(!n.tossed&&b>n.b-2){n.tossed=1;if(!GRP[n.k]||n.n===0)toss(n)}
      if(!n.done&&b>n.b+.19/beatD){n.done=1;if(n.k==='bomb'){pop('セーフ',hitX+70,hitY()-50,'#7ff0dc',28);rs[rd].g++;n.safe=1;halves.push({k:'bomb',h:0,x:hitX,y:hitY(),vx:260,vy:-260,r:0,vr:5,t:0})}else{rs[rd].m++;combo=0;setMood('bad',.5);n.miss=1;halves.push({k:n.k,h:0,n:n.n||0,x:hitX,y:hitY(),vx:rnd(-60,60),vy:-260,r:0,vr:4,t:0});au.tone({type:'sawtooth',f:180,to:90,d:.12,r:.1,v:.1,lp:700})}}}
     if(b>SONG[rd].len){go('eat');mus.stop();au.tone({type:'square',f:660,d:.05,r:.1,v:.1})}
    }
    if(mode==='eat'){if(mt>.75&&!this.s1){this.s1=1;au.noise({d:.25,f:500,v:.4,q:.7});au.tone({f:220,to:520,d:.2,r:.1,v:.2})}if(mt>1.25&&!this.s2){this.s2=1;const ok=rate(rd)>.55;setMood(ok?'joy':'',2.4);(ok?[0,4,7,12,16,19]:[7,4,0]).forEach((q,i)=>au.tone({type:'square',f:mtof(67+q),t:au.now+i*.07,d:.08,r:.2,v:.11,rev:.4}));if(ok)au.noise({d:1.2,f:1400,to:4200,v:.13,q:.5})}
     if(mt>3.7){this.s1=this.s2=0;if(rate(rd)<PASS){PASS=Math.max(.2,PASS-.06);go('lose');mus.stop();mus=null;[60,58,55,51].forEach((q,i)=>au.tone({type:'square',f:mtof(q),t:au.now+i*.16,d:.12,r:.1,v:.1,lp:1500}))}else if(rd<LAST){PASS=.5;rd++;shell.save({st:rd,rs});order()}else{go('end');const q=avg();shell.finish(q>.9?3:q>.72?2:1);mus=groove(.25,0,2)}}}
    for(const h of halves){h.t+=dt;h.x+=h.vx*dt;h.y+=h.vy*dt;h.vy+=1350*dt;h.r+=h.vr*dt;if(!h.in&&!h.dust&&h.vy>0&&h.x>258&&h.x<384&&h.y>H-128){h.in=1;h.t=9;pot=.3;pops.push({sp:1,x:h.x,y:H-128,t:0})}}halves=halves.filter(h=>h.t<1.6&&h.y<H+60);pot=Math.max(0,pot-dt);
    for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<.6);
   },
   draw(g){const b=mode==='play'?beat():t/.54,pu=Math.pow(1-(((b%1)+1)%1),3);
    const C1=['#ffd23f','#ff9ec7','#8f7bff','#7ff0dc','#ff8a5c'][rd],C2=['#ffb703','#ff74ac','#7560ee','#4fd6c4','#ff6a3c'][rd];
    if(mode==='end')return this.end(g,pu);if(mode==='lose')return this.lose(g);
    g.fillStyle=C1;g.fillRect(0,0,390,H);g.save();g.translate(195,H*.34);g.rotate(t*.12);g.fillStyle=C2;for(let i=0;i<14;i++){const a=i/14*TAU;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*900,Math.sin(a)*900);g.lineTo(Math.cos(a+TAU/28)*900,Math.sin(a+TAU/28)*900);g.fill()}g.restore();
    g.fillStyle='rgba(42,17,64,.13)';for(let y=0;y<150;y+=14)for(let x=(y/14%2)*7;x<396;x+=14){circ(g,x,y+4,5.4*(1-y/150)*(1+pu*.3));g.fill()}
    // ちょうちんの かざり
    g.strokeStyle=LN;g.lineWidth=4;g.beginPath();g.moveTo(-5,58);g.quadraticCurveTo(195,112,395,58);g.stroke();for(let i=0;i<6;i++){const x=32+i*65,y=62+Math.sin((x/390)*Math.PI)*27;g.save();g.translate(x,y);g.rotate(Math.sin(t*4+i)*.12);blob(g,oval(0,21,15,18,8),i%2?'#ff5d73':'#7ff0dc',{lw:4,s:300+i});g.restore()}
    // お客
    const cy=H-280,big=clamp((cy-120)/190,.75,1.3);
    if(mode==='title'){
     const s=Math.min(1.75,H/420);g.save();g.translate(182,H*.80);g.scale(s,s);tonton(g,t,{b:pu,k:Math.pow(pu,2)*.8,mood:Math.sin(t)>.6?'joy':''});g.restore();
     this.logo(g,H*.2);this.btn(g,'さわって スタート',H*.80+70,pu);return}
    let e=0,m='wait',gx=195;if(mode==='order')gx=lerp(520,195,eBack(mt*1.8));if(mode==='eat'){const ok=rate(rd)>.55;m=mt>.7?'yum':'wait';e=mt>1.25?(ok?1:.12)*(1-Math.pow(1-clamp((mt-1.25)*2.4),3))*(1+Math.sin(t*22)*.05*(1-clamp((mt-1.3)*.6))):0;if(mt>3.1)e*=1-clamp((mt-3.1)*2.2)}
    guest(g,gx,cy+24,big,pu,e,m);
    if(mode==='eat'&&mt<1.2){const u=clamp(mt/.75),x=lerp(315,195,u),y=lerp(H-150,cy-40,u)-Math.sin(u*Math.PI)*130;if(u<1){g.save();g.translate(x,y);g.rotate(u*TAU);blob(g,oval(0,8,46,14,9),'#fff',{s:320});for(let i=0;i<6;i++)blob(g,oval(-24+i*10,-3-(i%2)*8,10,9,6),['#ff4b3e','#3fbf5a','#f7fff0'][i%3],{lw:3.5,s:330+i});g.restore()}else for(let i=0;i<10;i++){const a=i/10*TAU,q=(mt-.75)*220;dot(g,195+Math.cos(a)*q,cy-40+Math.sin(a)*q,6,'#fff')}}
    // カウンター
    poly(g,[[-10,cy+22],[400,cy+22],[400,cy+50],[-10,cy+50]],'#fff6df',5,340);poly(g,[[-10,cy+50],[400,cy+50],[400,H+10],[-10,H+10]],['#ff5d8f','#3fb7d8','#ff8a3d','#8f7bff','#3fbf8a'][rd],5,344);g.fillStyle='rgba(42,17,64,.12)';for(let i=0;i<9;i++)g.fillRect(i*48-6,cy+53,22,H);
    // なべ
    const pw=1+pot*.5;g.save();g.translate(322,H-74);g.scale(pw,2-pw);for(const s of[-1,1])blob(g,oval(s*62,-24,13,10,7),'#ffd23f',{s:350+s});blob(g,[[-58,-48],[-56,20],[-34,40],[34,40],[56,20],[58,-48]],'#3b2a63',{s:352});blob(g,oval(0,-48,59,15,10),'#5a438f',{s:356});blob(g,oval(0,-46,48,9,9),'#ff9f1c',{lw:3.5,s:358});for(let i=0;i<4;i++){const u=(t*1.1+i*.27)%1;circ(g,-30+i*20,-48-u*5,6*(1-u));g.fillStyle='#ffd98a';g.fill()}dot(g,-14,-8,5,'#fff');dot(g,14,-8,5,'#fff');g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(0,-2,9,.2,Math.PI-.2);g.stroke();g.restore();
    // トントンと まないた
    g.save();g.translate(84,H-46);g.scale(1.12,1.12);tonton(g,t,{b:pu*.8+(mood==='joy'?.3:0),k,mood,look:.7});g.restore();
    poly(g,[[134,H-150],[262,H-150],[276,H-128],[122,H-128]],'#e6a45c',5,360);poly(g,[[122,H-128],[276,H-128],[276,H-114],[122,H-114]],'#b8733a',5,364);g.strokeStyle='#b8733a';g.lineWidth=2.5;for(let i=0;i<4;i++){g.beginPath();g.moveTo(150+i*26,H-146);g.lineTo(146+i*28,H-133);g.stroke()}
    if(mode==='play'){
     // 拍の 輪
     const nx=notes.find(n=>!n.done&&n.b>b-.3);
     for(const n of notes){if(!n.tossed||n.done)continue;if(GRP[n.k]&&n.n>0&&notes.some(q=>q.k===n.k&&!q.done&&q.b<n.b&&n.b-q.b<GRP[n.k]*.5-.4))continue;
      const first=GRP[n.k]?n.b-n.n*.5:n.b,u=(b-(first-2))/2;const x=lerp(-40,hitX,Math.min(1,u)),y=u<1?lerp(H*.42,hitY()+4,u)-Math.sin(u*Math.PI)*H*.20:hitY()+4;const near=clamp(1-Math.abs(n.b-b)*1.4);
      g.save();g.translate(x,y);g.rotate(n.k==='daik'?(1-Math.min(1,u))*-1.4:(1-Math.min(1,u))*-5);const s=1+near*.16;g.scale(s,s);FOOD[n.k](g,0,n.n||0,t);g.restore();
      if(u>0){const q=clamp((n.b-b)/2);g.strokeStyle=n.k==='bomb'?'#ff4b3e':'#fff';g.globalAlpha=.9;g.lineWidth=5;circ(g,hitX,hitY()+4,34+q*70);if(nx===n)g.stroke();g.globalAlpha=1}}
     g.setLineDash([9,7]);g.strokeStyle='rgba(42,17,64,.65)';g.lineWidth=3.5;circ(g,hitX,hitY()+4,34);g.stroke();g.setLineDash([]);
     if(combo>4)this.tag(g,combo+' れんぞく',195,140,22,'#fff',LN);
     const S=SONG[rd],pr=clamp(b/S.len);rr(g,60,20,270,14,7);g.fillStyle='#fff';g.fill();g.strokeStyle=LN;g.lineWidth=4;g.stroke();rr(g,62,22,Math.max(10,266*pr),10,5);g.fillStyle='#ff4b6e';g.fill();
     const q0=rs[rd],nn=q0.g+q0.o+q0.m;if(nn>3){const ok=rate(rd)>=PASS;this.tag(g,ok?'おいしそう':'まずいかも…',338,58,15,ok?'#fff':'#ffd23f',ok?'#2f8f5b':'#e0245e')}
     if(b<3.6){const s=['3','2','1'][Math.floor(b)-0]||'';const tip=rd===0?'輪が ちぢんだら 画面を トン！':rd===1?'だいこんは トトトンと 3回！':rd===2?'ばくだんは さわらない！':rd===3?'かぼちゃは トントンと 2回！':'さいごの おきゃくさま！';this.tag(g,tip,195,150,21,'#fff','#e0245e');if(b>.0&&s)this.tag(g,s,195,215,60,'#ffd23f',LN)}
    }
    for(const h of halves){g.save();g.translate(h.x,h.y);g.rotate(h.r);if(h.dust)blob(g,oval(0,0,12*(1-h.t),12*(1-h.t),6),h.vr>0?'#ff8a3d':'#5a438f',{lw:3});else if(h.t<5)FOOD[h.k](g,h.h,h.n||0,t);g.restore()}
    for(const p of pops){const s=eBack(p.t*7);if(p.sp){for(let i=0;i<5;i++)dot(g,p.x+(i-2)*14*p.t*4,p.y-Math.sin(clamp(p.t*2.4)*Math.PI)*(30+i%2*14),5*(1-p.t),'#ff9f1c');continue}g.save();g.translate(p.x,p.y-p.t*46);g.rotate(p.r);g.scale(s,s);g.globalAlpha=clamp((.6-p.t)*5);this.tag(g,p.s,0,0,p.sz,p.c,LN);g.restore()}
    if(mode==='order'){const a=eBack((mt-.35)*3.2);if(mt>.35){g.save();g.translate(195,cy-206*big*.86+0);g.scale(a,a);const yy=0;blob(g,[[-150,-46],[0,-54],[150,-46],[156,0],[150,40],[20,46],[4,66],[-10,46],[-150,40],[-156,0]],'#fff',{s:380});text(g,GUEST[rd].n,0,-22,20,F,'#e0245e');this.tag(g,`${rd+1}人目`,-112,-56,19,'#ffd23f',LN);text(g,GUEST[rd].d+' ください！',0,12,Math.min(22,274/(GUEST[rd].d.length+6)),F,LN);g.restore()}if(mt>1)this.btn(g,'さわって はじめる',H-38,pu)}
    if(mode==='eat'&&mt>1.4){const r=rate(rd),s=r>.92?'さいこう！':r>.55?'おいしい！':'うーん…';g.save();g.translate(195,150);const q=eBack((mt-1.4)*4);g.scale(q,q);g.rotate(-.06);this.tag(g,s,0,0,52,r>.55?'#ffd23f':'#cdbbe6',LN);g.restore()}
    if(flash>0){g.fillStyle=`rgba(255,255,255,${flash*2})`;g.fillRect(0,0,390,H)}
   },
   tag(g,s,x,y,sz,c,l){g.font=`${sz}px ${F}`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=sz*.3+3;g.strokeStyle=l;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)},
   btn(g,s,y,pu){g.save();g.translate(195,y);const q=1+pu*.05;g.scale(q,q);blob(g,[[-120,-24],[0,-28],[120,-24],[126,0],[120,24],[0,28],[-120,24],[-126,0]],'#fff',{s:390});text(g,s,0,1,22,F,LN);g.restore()},
   logo(g,y){[...'トントン'].forEach((c,i)=>{g.save();g.translate(75+i*80,y+Math.abs(Math.sin(t*5.8+i*.8))*-14);g.rotate((i%2?.1:-.1));this.tag(g,c,0,0,74,['#ff4b6e','#7ff0dc','#fff','#ff8a3d'][i],LN);g.restore()});this.tag(g,'モンスター',195,y+70,46,'#fff','#e0245e')},
   lose(g){g.fillStyle='#4a3a78';g.fillRect(0,0,390,H);g.save();g.translate(195,H*.4);g.rotate(t*.05);g.fillStyle='#54438a';for(let i=0;i<14;i++){const a=i/14*TAU;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*900,Math.sin(a)*900);g.lineTo(Math.cos(a+TAU/28)*900,Math.sin(a+TAU/28)*900);g.fill()}g.restore();
    g.save();g.translate(195,H*.52);g.scale(1.25,1.25);tonton(g,t,{b:0,k:0,mood:'bad'});g.restore();this.tag(g,'うーん… まずい！',195,H*.14,38,'#cdbbe6',LN);this.tag(g,`${GUEST[rd].n}が まだ まってるよ`,195,H*.14+48,18,'#fff',LN);reB.draw(g,H*.62)},
   end(g,pu){g.fillStyle='#ff5d8f';g.fillRect(0,0,390,H);g.save();g.translate(195,H*.45);g.rotate(t*.2);g.fillStyle='#ff7ba5';for(let i=0;i<14;i++){const a=i/14*TAU;g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*900,Math.sin(a)*900);g.lineTo(Math.cos(a+TAU/28)*900,Math.sin(a+TAU/28)*900);g.fill()}g.restore();
    for(let i=0;i<26;i++){const x=(i*83)%390,y=((i*131)+t*(90+i%5*30))%(H+30)-15;g.save();g.translate(x,y);g.rotate(t*3+i);g.fillStyle=['#ffd23f','#7ff0dc','#fff','#8f7bff'][i%4];g.fillRect(-5,-3,10,6);g.restore()}
    const by=H-222,sc=Math.min(1,(H-330)/420);const q=rd;for(const i of[2,1,3,0,4]){rd=i;guest(g,[50,112,195,278,340][i],by-[96,168,228,168,96][i]*sc-10,sc*[.68,.62,.7,.6,.66][i],pu,Math.max(0,Math.sin(t*3+i*2))*.25,'yum')}rd=q;
    g.save();g.translate(195,by+30);g.scale(1.02,1.02);tonton(g,t,{b:pu,k:pu*.6,mood:'joy'});g.restore();
    const r=avg();this.tag(g,r>.92?'でんせつの コック！':r>.7?'一りゅうの コック！':r>.45?'見ならい コック！':'つまみぐい コック！',195,86,34,'#ffd23f',LN);this.tag(g,`きれいに 切れた ${Math.round(r*100)}点`,195,130,20,'#fff',LN);const ns=r>.9?3:r>.72?2:1;for(let i=0;i<3;i++){const s=eBack((mt-.5-i*.2)*3);if(s>0){g.save();g.translate(147+i*48,172);g.scale(s,s);g.rotate(Math.sin(t*2+i)*.1);poly(g,Array.from({length:10},(_,k)=>{const a=k*TAU/10-TAU/4,q=k%2?10:21;return[Math.cos(a)*q,Math.sin(a)*q]}),i<ns?'#ffd23f':'#c23a6c',4.5,i);g.restore()}}
    if(mt>.9)endB.draw(g,H-136,clamp((mt-.9)*2))}
  };
  function avg(){let s=0;for(let i=0;i<=LAST;i++)s+=rate(i);return s/(LAST+1)}
  function rate(i){const r=rs[i]||{g:0,o:0,m:0},n=r.g+r.o+r.m||1;return(r.g+r.o*.65)/n}
 }
};
return def;
};
