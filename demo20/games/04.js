// 4. 雨の日の ヤモリたんてい：かべも 天井も 歩ける たんていの、小さな なぞとき。
'use strict';
DEFS[4]=()=>{
const F='Noir',INK='#081217',T1='#10232c',T2='#1b3d48',T3='#2f6470',CR='#f6ebcf',MU='#f0b22e',RD='#d8432c';
const path=(g,P,fill,st,lw=3)=>{g.beginPath();P.forEach((p,i)=>p.length===2?g[i?'lineTo':'moveTo'](...p):p.length===4?g.quadraticCurveTo(...p):g.bezierCurveTo(...p));if(fill){g.closePath();g.fillStyle=fill;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=lw;g.lineCap=g.lineJoin='round';g.stroke()}};
const O=(g,x,y,a,b,c,r=0)=>{ell(g,x,y,a,b,r);g.fillStyle=c;g.fill()};
/* --- ジロー。原点=足。せの高さ およそ 100。gv=[x,y] 重力（からだから 見た むき） --- */
function jiro(g,t,o={}){
  const w=o.walk?Math.sin(t*13):0,gv=o.gv||[0,1],bob=o.walk?Math.abs(Math.cos(t*13))*3:Math.sin(t*2)*.8;
  const SK='#c3cc5a',SD='#8f9a3a',CO='#d09a52',CD='#9c6a34',HT='#3a2a22';
  g.save();g.lineCap=g.lineJoin='round';
  // しっぽ
  const hang=(x,y,L,n,bx,by,k)=>{const P=[[x,y]];let dx=bx,dy=by;for(let i=0;i<n;i++){dx=lerp(dx,gv[0],k);dy=lerp(dy,gv[1],k);x+=dx*L/n+Math.sin(t*3+i*.8)*1.4;y+=dy*L/n;P.push([x,y])}return P};
  const tl=hang(-10,-26,62,9,-1,.1,.13);for(let i=1;i<tl.length;i++){g.strokeStyle=SK;g.lineWidth=12-i*1.15;g.beginPath();g.moveTo(...tl[i-1]);g.lineTo(...tl[i]);g.stroke()}for(let i=2;i<8;i+=2){const p=tl[i];O(g,p[0],p[1]-1,2.4,1.8,SD)}
  // 足
  for(const s of[-1,1]){const f=s*w*13;g.strokeStyle='#4c3a30';g.lineWidth=9;g.beginPath();g.moveTo(s*5,-26-bob);g.lineTo(s*6+f*.6,-13);g.lineTo(s*6+f,-4-Math.max(0,s*Math.cos(t*13)*(o.walk?7:0)));g.stroke();const fx=s*6+f,fy=-Math.max(0,s*Math.cos(t*13)*(o.walk?7:0));for(const q of[-5,1,7]){g.strokeStyle=SK;g.lineWidth=3.4;g.beginPath();g.moveTo(fx,fy-4);g.lineTo(fx+q,fy-1.6);g.stroke();O(g,fx+q+1,fy-1.8,3,2.2,SK)}}
  g.translate(0,-bob);
  // コート
  const sw=[gv[0]*10,Math.min(0,gv[1])*9];path(g,[[-12,-62],[-20,-36],[-23+sw[0]-w*3,-15+sw[1]],[-6+sw[0]*.7,-12+sw[1]*.7],[2+sw[0]*.5,-19],[8+sw[0]*.7,-12+sw[1]*.7],[21+sw[0]+w*3,-15+sw[1]],[18,-38],[12,-62]],CO);path(g,[[2,-60],[4,-38],[2+sw[0]*.5,-19]],null,CD,2);path(g,[[-20,-39],[18,-39],[18,-33],[-21,-33]],CD);g.fillStyle=MU;g.fillRect(1,-40,6,8);O(g,9,-46,1.8,1.8,HT);O(g,9,-54,1.8,1.8,HT);
  path(g,[[-12,-63],[-3,-50],[2,-60],[9,-50],[14,-63]],CD);
  const ti=hang(3,-58,17,3,gv[0],gv[1],.9);path(g,ti,null,RD,5);
  // 後ろの手
  if(o.hold!==1)path(g,[[-13,-56],[-22,-46,-17,-35]],null,CO,9),O(g,-16,-32,4.6,4.6,SK);
  // 頭
  g.save();g.translate(4,-72);g.rotate((o.nod||0)+Math.sin(t*1.7)*.02);
  path(g,[[-18,2],[-22,-20,2,-22],[24,-20,33,-3],[34,9,12,13],[-12,14,-18,2]],SK);for(const[x,y,r]of[[-10,-8,2.6],[-13,1,2],[-4,-13,2]])O(g,x,y,r,r*.8,SD);path(g,[[4,7],[20,9,31,1]],null,'#59631d',2);if(o.grin)path(g,[[28,3],[31,1,30,-3]],null,'#59631d',2);
  const bl=((t*.31)%1)>.97;O(g,11,-9,10,10.5,'#fff8df');if(bl||o.shut)O(g,11,-9,10.4,10.8,SK),path(g,[[2,-7],[11,-3,20,-7]],null,'#59631d',2.4);else{O(g,13+(o.lx||0)*2,-9+(o.ly||0)*2,o.wide?2:3.2,o.wide?4:7.4,INK);O(g,11.6+(o.lx||0)*2,-12.6,1.4,1.8,'#fff');path(g,[[1,-15-(o.wide?4:0)],[11,-22-(o.wide?5:-2),21,-15-(o.wide?4:0)]],null,SD,3)}
  O(g,29,-4,1.2,1,'#59631d');
  // ぼうし
  path(g,[[-24,-13],[0,-20,30,-19],[31,-14,0,-13],[-14,-10,-24,-13]],HT);path(g,[[-15,-15],[-16,-33,-9,-36],[-1,-32,4,-37],[15,-38,16,-19],[0,-18,-15,-15]],HT);path(g,[[-15,-17],[0,-21,16,-20],[16,-25],[0,-26,-15,-22]],RD);g.restore();
  // 前の手
  if(o.point)path(g,[[11,-56],[28,-58],[44,-60]],null,CO,9),O(g,47,-60,5,5,SK),path(g,[[48,-61],[59,-62]],null,SK,4),O(g,60,-62,3.2,2.8,SK);
  else if(o.glass){path(g,[[11,-55],[25,-44,33,-55]],null,CO,9);O(g,35,-57,4.6,4.6,SK);path(g,[[36,-58],[43,-68]],null,HT,4);circ(g,49,-77,11);g.fillStyle='rgba(200,235,240,.4)';g.fill();g.strokeStyle=MU;g.lineWidth=3.4;g.stroke()}
  else if(o.hold===1){path(g,[[12,-56],[24,-66,17,-86]],null,CO,9);O(g,16,-90,4.6,4.6,SK)}
  else path(g,[[12,-56],[21,-45,14,-37]],null,CO,9),O(g,13,-35,4.6,4.6,SK);
  g.restore()}
/* --- 3人。原点=足もと。高さ およそ 200 --- */
const WHO=[
 {n:'マダム・ミャウ',job:'歌手',draw(g,t,o){const s=o.shock,b=Math.sin(t*2)*2;g.save();
   path(g,[[-34,-6],[-92,-8,-84,-64],[-80,-88,-66,-80+Math.sin(t*2)*6]],null,'#2a2030',13);
   path(g,[[-22,-128],[-32,-90],[-22,-70],[-52,-30],[-62,0],[62,0],[50,-32],[22,-70],[30,-92],[20,-128]],'#7a1f3d');path(g,[[22,-70],[30,-92],[20,-128],[8,-126],[14,-90],[6,-66],[30,-28],[34,0],[62,0],[50,-32]],'#54122b');for(let i=0;i<12;i++)O(g,-34+i*7+Math.sin(i*5)*6,-16-(i*37%80),1.6,1.6,'#f3c9a0');
   const ah=s?-26:0;path(g,[[-22,-120],[-44,-104+ah*.3],[-36,-78+ah]],null,'#2a2030',11);path(g,[[20,-120],[48,-118+ah*.4],[50,-146+ah]],null,'#2a2030',11);
   path(g,[[-26,-124],[0,-108,26,-124],[34,-136,20,-140],[0,-126,-20,-140],[-34,-136,-26,-124]],'#efe6da');
   g.save();g.translate(0,-164+b+(s?-5:0));g.rotate(s?.06:Math.sin(t*1.3)*.05);path(g,[[-38,-14],[-42,-52],[-16,-34]],'#2a2030');path(g,[[38,-14],[42,-52],[16,-34]],'#2a2030');path(g,[[-35,-20],[-37,-41],[-22,-32]],'#a8506a');path(g,[[35,-20],[37,-41],[22,-32]],'#a8506a');O(g,0,0,42,34,'#2a2030');path(g,[[-26,14],[0,2,26,14],[24,34,0,34],[-24,34,-26,14]],'#46384e');
   for(const q of[-1,1]){if(s){O(g,q*17,-4,12,13,'#f7e27a');O(g,q*17,-4,2.6,5,INK)}else{path(g,[[q*5,-4],[q*16,-17,q*32,-8],[q*20,6,q*5,-4]],'#f7e27a');O(g,q*17,-5,2.6,6.4,INK);path(g,[[q*4,-6],[q*16,-19,q*34,-11],[q*40,-17]],null,INK,3.4)}}
   path(g,[[-4,9],[4,9],[0,14]],'#e08a9a');if(s)O(g,0,22,6,8,'#7a1f3d');else path(g,[[-10,17],[-4,23,0,15],[4,23,10,17]],null,'#efe6da',2.4);for(const q of[-1,1])for(const k of[0,1])path(g,[[q*18,13+k*5],[q*46,10+k*9]],null,'rgba(246,235,207,.75)',1.6);
   O(g,-28,-32,9,9,RD);O(g,-28,-32,4,4,MU);path(g,[[-36,26],[0,48,36,26]],null,'#f3e9d8',5);O(g,0,37,6,6,'#5fc3c9');g.restore();g.restore()}},
 {n:'バンズ',job:'コック',draw(g,t,o){const s=o.shock,b=Math.abs(Math.sin(t*2.4))*3;g.save();g.translate(0,0);
   const sp=s?1.24:1;g.fillStyle='#4a3527';g.beginPath();for(let i=0;i<=34;i++){const a=Math.PI*(.86+i/34*1.28),r=(i%2?98*sp:76)+Math.sin(t*4+i)*1.4;g[i?'lineTo':'moveTo'](Math.cos(a)*r*.86,-84+Math.sin(a)*r)}g.closePath();g.fill();g.fillStyle='#6b4d38';g.beginPath();for(let i=0;i<=26;i++){const a=Math.PI*(.9+i/26*1.2),r=(i%2?80*sp:62);g[i?'lineTo':'moveTo'](Math.cos(a)*r*.86,-82+Math.sin(a)*r)}g.closePath();g.fill();
   for(const q of[-1,1])O(g,q*24,-4,20,8,'#3a2a22');path(g,[[-52,-88],[-66,-40],[-50,-8],[50,-8],[66,-40],[52,-88]],'#f1ead9');path(g,[[20,-90],[26,-44],[18,-8],[50,-8],[66,-40],[52,-88]],'#cfc6b2');for(const y of[-66,-48,-30])for(const x of[-9,9])O(g,x,y,3.4,3.4,'#3a2a22');path(g,[[-28,-92],[0,-78,28,-92],[14,-74],[0,-70],[-14,-74]],RD);
   path(g,[[-54,-78],[-78,s?-104:-56],[s?-66:-60,s?-128:-34]],null,'#f1ead9',19);O(g,s?-66:-59,s?-134:-28,11,11,'#e8bd8c');path(g,[[54,-78],[78,s?-104:-56],[s?66:60,s?-128:-34]],null,'#cfc6b2',19);O(g,s?66:59,s?-134:-28,11,11,'#e8bd8c');
   g.save();g.translate(0,-116-b*.5);O(g,0,0,46,39,'#e8bd8c');for(const q of[-1,1]){O(g,q*42,-18,10,11,'#c9915f');O(g,q*17,-7,s?10:6,s?11:7,s?'#fff8df':INK);O(g,q*17,-7,3,3.6,INK);O(g,q*15.5,-9.5,1.5,1.5,'#fff');path(g,[[q*9,-22-(s?5:0)],[q*25,s?-28:-18]],null,'#4a3527',5);O(g,q*28,9,8,5,'#df8a6a')}O(g,0,5,10,8,'#3a2a22');O(g,-3,2,3,2,'#8a6a58');if(s)O(g,0,25,11,8,'#7a2a24');else path(g,[[-13,20],[0,29,13,20]],null,'#3a2a22',3);
   path(g,[[-30,-28],[-52,-50,-34,-68],[-22,-86,0,-76],[22,-86,34,-68],[52,-50,30,-28]],'#fbf6e8');path(g,[[12,-78],[24,-82,34,-68],[52,-50,30,-28],[10,-28]],'#d9d0bd');path(g,[[-31,-36],[31,-36],[30,-24],[-30,-24]],'#e4dcc9');g.restore();g.restore()}},
 {n:'ホー先生',job:'学者',draw(g,t,o){const s=o.shock,b=Math.sin(t*1.5)*2;g.save();for(const q of[-1,1]){path(g,[[q*18,-12],[q*18,-2]],null,MU,6);for(const k of[-9,0,9])path(g,[[q*18,-3],[q*18+k,0]],null,MU,4)}
   path(g,[[-50,-110],[-68,-50,-46,-14],[0,4,46,-14],[68,-50,50,-110]],'#7d6a56');path(g,[[-30,-104],[-38,-40,0,-10],[38,-40,30,-104]],'#d8c8a8');for(let r=0;r<4;r++)for(let c=-2;c<=2;c++)if(Math.abs(c)*12<34-r*2)path(g,[[c*13-5+r%2*6,-84+r*17],[c*13+r%2*6,-77+r*17],[c*13+5+r%2*6,-84+r*17]],null,'#a08c6c',2.4);
   for(const q of[-1,1]){const w=s?-1.1:0;g.save();g.translate(q*48,-104);g.rotate(q*w);path(g,[[0,-6],[q*26,28,q*8,78],[-q*8,60,-q*6,10]],'#5d4d3f');for(let i=0;i<3;i++)path(g,[[q*4,30+i*14],[q*13,36+i*13]],null,'#7d6a56',2.4);g.restore()}
   path(g,[[-24,-104],[0,-94],[24,-104],[22,-88],[0,-92],[-22,-88]],'#35608a');
   g.save();g.translate(0,-142+b);g.rotate(s?0:Math.sin(t*.9)*.09);path(g,[[-50,6],[-58,-40,-44,-58],[-30,-42,0,-42],[30,-42,44,-58],[58,-40,50,6],[34,42,0,42],[-34,42,-50,6]],'#7d6a56');for(const q of[-1,1]){O(g,q*21,-4,25,26,'#efe2c4');circ(g,q*21,-5,18);g.fillStyle='#fffaf0';g.fill();g.strokeStyle='#3b2d22';g.lineWidth=4;g.stroke();if(!s&&((t*.27)%1)>.96)O(g,q*21,-5,17,17,'#a08c6c');else{O(g,q*21+(o.lx||0)*4,-5,s?5:10,s?5:10,INK);O(g,q*21-3,-9,3,3,'#fff')}path(g,[[q*4,-30-(s?6:0)],[q*24,-36,q*46,-24-(s?12:0)]],null,'#d8c8a8',7)}g.strokeStyle='#3b2d22';g.lineWidth=4;g.beginPath();g.moveTo(-3,-6);g.lineTo(3,-6);g.stroke();path(g,[[-9,8],[0,3,9,8],[5,s?18:24,0,s?22:27],[-5,s?18:24,-9,8]],MU);if(s)path(g,[[-6,24],[0,34],[6,24]],'#c98a1e');path(g,[[-14,30],[0,40,14,30],[8,60,0,64],[-8,60,-14,30]],'#e9e0cc');g.restore();g.restore()}}];
/* --- しょうこの 絵（およそ 100×100） --- */
const ITEM=[
 (g,t)=>{g.fillStyle='#0d2a3a';g.fillRect(-50,-50,100,100);for(let i=0;i<5;i++){g.fillStyle='#07161f';g.fillRect(-50+i*21,-5-(i*17%30),18,60);g.fillStyle=MU;for(let k=0;k<4;k++)if((i+k)%3)g.fillRect(-46+i*21,2-(i*17%30)+k*11,4,5)}g.strokeStyle='rgba(190,225,235,.75)';g.lineWidth=2;for(let i=0;i<16;i++){const y=((i*37+t*160)%130)-65,x=-52+i*7;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+15);g.stroke()}g.strokeStyle='#5b3b26';g.lineWidth=8;g.strokeRect(-48,-48,96,96);g.beginPath();g.moveTo(0,-48);g.lineTo(0,48);g.stroke()},
 (g,t)=>{g.fillStyle='#2b1a16';g.fillRect(-50,-50,100,100);path(g,[[-50,-14],[50,-26],[50,20],[-50,32]],'#120a0a');path(g,[[-50,-20],[50,-32],[50,-26],[-50,-14]],'#5b3b2c');const R=rng(5);for(let i=0;i<120;i++){O(g,-48+R()*96,-14+R()*36,R()*1.7,R()*1.2,`rgba(230,220,200,${.3+R()*.5})`)}path(g,[[-14,14],[-2,-10,14,2],[24,8,30,-8]],null,'#120a0a',7);path(g,[[-50,32],[50,20],[50,50],[-50,50]],'#3a241c')},
 (g,t)=>{g.fillStyle='#3d6a6c';g.fillRect(-50,-50,100,100);g.strokeStyle='rgba(8,18,23,.25)';g.lineWidth=2;for(let i=-50;i<50;i+=25){g.beginPath();g.moveTo(i,-50);g.lineTo(i,50);g.moveTo(-50,i);g.lineTo(50,i);g.stroke()}path(g,[[-30,-36],[30,-36]],null,'#c9b48a',5);const w=Math.sin(t*2)*2;path(g,[[-24,-36],[24,-36],[26+w,34],[14,30],[0+w,36],[-12,30],[-26+w,34]],'#f6ebcf');path(g,[[-24,-22],[24,-22],[24,-15],[-24,-15]],RD);path(g,[[-25,12],[25,12],[25.5,18],[-25,18]],RD);path(g,[[34,-10],[42,-18]],null,MU,3);path(g,[[36,4],[46,4]],null,MU,3);path(g,[[-34,-10],[-42,-18]],null,MU,3);path(g,[[-36,4],[-46,4]],null,MU,3)},
 (g,t)=>{g.fillStyle='#2a4a50';g.fillRect(-50,-50,100,100);g.fillStyle='#1a2f36';g.fillRect(-50,-50,100,14);const C=[RD,MU,'#5fc3c9','#f6ebcf','#e08a9a'];for(let i=0;i<8;i++){const x=-44+i*12.6,y=-28+Math.sin(i/7*Math.PI)*40+Math.sin(t*2+i)*1.5;g.strokeStyle=C[i%5];g.lineWidth=6;ell(g,x,y,8.5,i%2?10:7,i%2?.5:-.4);g.stroke()}}];
/* 2つめの じけんの しょうこ */
const ITEM2=[
 (g,t)=>{g.fillStyle='#3b2f29';g.fillRect(-50,-50,100,100);for(let i=0;i<4;i++)path(g,[[-50,-30+i*24],[50,-36+i*24]],null,'#2b2320',3);O(g,4,22,36,12,'rgba(150,205,220,.35)');O(g,-6,20,18,5,'rgba(220,245,250,.45)');g.save();g.rotate(-.5+Math.sin(t*2)*.04);path(g,[[-36,4],[-10,-20,34,-8],[42,0,34,6],[-6,20,-36,4]],'#d8c8a8');path(g,[[-44,6],[0,0,36,-1]],null,'#7d6a56',3);for(let i=0;i<6;i++)path(g,[[-20+i*9,1-i*.3],[-26+i*9,-9+i*.6]],null,'#7d6a56',2);g.restore()},
 (g,t)=>{g.fillStyle='#3d2430';g.fillRect(-50,-50,100,100);for(let i=0;i<5;i++){g.fillStyle='#f3e7cb';g.fillRect(-48+i*20,-28,18,64);}g.fillStyle=INK;for(const i of[0,1,3])g.fillRect(-35+i*20,-28,11,36);path(g,[[-8,-14],[4,-24,16,-12],[30,-14,28,4],[36,20,20,22],[14,42,8,24],[-8,26,-10,10],[-20,-2,-8,-14]],'#f0a81e');O(g,4,-2,7,4,'#ffe08a');path(g,[[12,24],[13,36+Math.sin(t*2)*3]],null,'#f0a81e',6)},
 (g,t)=>{g.fillStyle='#3d6a6c';g.fillRect(-50,-50,100,100);g.fillStyle='#2b2320';g.fillRect(-50,28,100,22);for(let i=0;i<5;i++)path(g,[[-26+i*13,30],[-30+i*13,20+Math.sin(t*9+i)*3],[-22+i*13,14],[-18+i*13,30]],i%2?'#ff8a3d':RD);path(g,[[-32,-6],[32,-6],[28,22],[-28,22]],'#8a99a0');path(g,[[-38,-10],[38,-10],[38,-4],[-38,-4]],'#b9c6cb');path(g,[[34,-6],[50,-12]],null,'#3a2a22',6);for(let i=0;i<3;i++){const u=(t*.6+i/3)%1;path(g,[[-16+i*16,-14-u*20],[-10+i*16+Math.sin(t*3+i)*4,-24-u*20],[-18+i*16,-34-u*14]],null,`rgba(255,255,255,${.7*(1-u)})`,4)}},
 (g,t)=>{g.fillStyle='#1f4550';g.fillRect(-50,-50,100,100);g.fillStyle=INK;g.fillRect(-50,-50,100,10);g.strokeStyle='rgba(240,240,240,.55)';g.lineWidth=1.4;for(let i=0;i<7;i++){const a=.1+i*.5;g.beginPath();g.moveTo(-50,-42);g.lineTo(-50+Math.cos(a)*110,-42+Math.sin(a)*110);g.stroke()}for(let k=1;k<6;k++){circ(g,-50,-42,k*19);g.stroke()}g.save();g.translate(4,4);g.rotate(.2+Math.sin(t*1.6)*.06);path(g,[[-24,-26],[22,-26],[26,26],[8,22],[-4,30],[-26,24]],CR);for(let i=0;i<4;i++)path(g,[[-18,-16+i*10],[18,-16+i*10]],null,'rgba(8,18,23,.4)',1.3);for(const[x,y]of[[-10,-6],[2,4],[12,-10]]){O(g,x,y,4,3,INK);path(g,[[x+3.4,y],[x+3.4,y-13]],null,INK,1.8)}g.restore()}];
const EV=[{n:'雨の まど',s:'夕方から ずっと 大雨だ。\n雲で 空は まっくらだな。'},{n:'ピアノの ほこり',s:'ふたに ほこりが つもってる。\n長いこと だれも ひいてない。'},{n:'かわいた ふきん',s:'ふきんは カラカラ。\n今夜は だれも 水を 使ってない。'},{n:'紙の わっか',s:'天井に 紙の わっか？\n…なんだ、これは。'}];
const TS=[{w:0,e:1,s:'プリンが 消えた とき？\nずっと ピアノを ひいて いたわ',r:'ピアノの ふたは ほこりだらけ。\nだれも ひいて いないはずだ',b:'うっ…！ 言えないわ。\nきょう だけは 言えないの！'},{w:1,e:2,s:'おれは 台所で\n皿を あらってたぞ！',r:'ふきんは カラカラだった。\nあらった 皿は どうやって ふいた？',b:'うぐっ…！ すまねえ。\nでも 言えねえんだ！'},{w:2,e:0,s:'わしは まどから\n星を ながめて おったよ',r:'今夜は 夕方から 大雨だ。\n星は ひとつも 見えない',b:'ホッ！？ …ばれたかのう。\nじゃが、まだ 言えん！'}];
const EV2=[{n:'まどの 羽',s:'まどの 下が ぬれて いる。\nここに 大きな 羽が 1まい。'},{n:'はちみつの けんばん',s:'けんばんが ベタベタだ。\nこれは… はちみつか。'},{n:'あつい なべ',s:'火は 消えて いるのに\nなべは まだ あつい。'},{n:'やぶれた 楽ふ',s:'天井の くもの すに\n楽ふの 切れはしが ある！'}];
const TS2=[{w:2,e:0,s:'わしは ずっと 本を 読んで おった。\nまどには 近づいて おらんよ',r:'まどの 下に 大きな 羽が あった。\nホー先生、あなたの 羽だ',b:'ホッ！ じつは まどを あけたら\n風が ビューッと 入ってのう…',x:'ほっほ。それは わしと\n関係 ないのう'},{w:1,e:2,s:'台所は とっくに しめたぜ。\n火なんか 使っちゃ いねえ',r:'なべは まだ あつかった。\nさっきまで 何か にていたな',b:'バレたか！ 夜食の\nはちみつだんごだよ…',x:'なんの ことだ？\nおれには わからねえな'},{w:0,e:1,s:'わたしの ピアノよ。今日は\nだれも さわって いないわ',r:'けんばんに はちみつが ついていた。\nだれかが 食べながら ひいたんだ',b:'まあ、ばれちゃった？ だって\nおだんご おいしかったのよ',x:'あら、それが どうか したの？\nわたしは 知らないわ'}];
const CASE=[{n:'消えた 金の プリン',who:'みんな',ev:EV,it:ITEM,ts:TS},{n:'とんでいった 楽ふ',who:'風',ev:EV2,it:ITEM2,ts:TS2}];
const def={id:'yamori',bg:INK,quit:{bg:'rgba(246,235,207,.16)',fg:CR},
 thumb(g,w,h,t){g.fillStyle=T2;g.fillRect(0,0,w,h);path(g,[[250,0],[330,0],[480,h],[90,h]],'#e0a62e');path(g,[[262,0],[318,0],[430,h],[130,h]],MU);g.strokeStyle='rgba(8,18,23,.3)';g.lineWidth=1.6;for(let i=0;i<34;i++){const y=((i*41+t*420)%(h+40))-20,x=(i*31)%w;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y+15);g.stroke()}
  g.save();g.translate(292,0);g.scale(-1,1);g.rotate(Math.PI);g.scale(1.12,1.12);g.translate(0,-2);jiro(g,t,{gv:[0,-1],hold:1,lx:Math.sin(t)});g.restore();
  g.fillStyle=INK;path(g,[[0,h*.24],[218,h*.2],[206,h*.86],[0,h*.82]],INK);text(g,'雨の日の',18,h*.36,17,F,MU,'left');text(g,'ヤモリたんてい',16,h*.36+27,26,F,CR,'left');text(g,'かべも 天井も 歩く なぞとき',18,h*.36+53,13,F,'#a9c6c9','left');playedMark(g,'yamori',346,h-38,RD,CR,F)},
 create(H0){
  let H=H0,t=0,mode='title',mt=0,ev=[],sel=null,q=[],qi=0,typed=0,rd=0,press=null,flash=0,bolt=-9,boltN=4,shake=0,cb=null,wrong=0,last=0,parts=[],dark=0,ca=0,hp=3,tot=0;const sv=shell.load();if(sv){ca=1;tot=sv.w||0}
  const C=()=>CASE[ca];
  const W0=20,W1=370,CE=58,FL=()=>H-206;
  // まわりの 道：0 ゆか左 → ゆか右 → 右かべ → 天井 → 左かべ（ぐるっと 1しゅう）
  const per=()=>{const w=W1-W0,h=FL()-CE;return{w,h,L:2*(w+h)}};
  const at=s=>{const p=per();s=((s%p.L)+p.L)%p.L;if(s<p.w)return{x:W0+s,y:FL(),a:0};s-=p.w;if(s<p.h)return{x:W1,y:FL()-s,a:-Math.PI/2};s-=p.h;if(s<p.w)return{x:W1-s,y:CE,a:Math.PI};s-=p.w;return{x:W0,y:CE+s,a:Math.PI/2}};
  const spot=()=>{const p=per();return[{x:86,y:CE+p.h*.36,s:p.w+p.h+p.w+p.h*.40},{x:196,y:FL()-78,s:p.w*.32},{x:334,y:FL()-p.h*.44,s:p.w+p.h*.40},{x:238,y:CE+20,s:p.w+p.h+p.w*.30}]};
  const J={s:104,to:104,dir:1,ang:0,walk:0};let goal=-1;
  const say=(L,f)=>{q=L;qi=0;typed=0;cb=f;last=0};
  const adv=()=>{const s=q[qi].s;if(typed<s.length){typed=s.length;return}qi++;typed=0;last=0;au.tone({type:'triangle',f:300,d:.02,r:.05,v:.08});if(qi>=q.length){const f=cb;q=[];cb=null;f&&f()}};
  const go=m=>{mode=m;mt=0};
  /* ジャズ：歩くベース、ブラシ、ビブラフォン */
  const BS=[36,39,43,46,48,46,43,39, 41,44,48,51,53,51,48,44, 43,47,50,53,55,53,50,47, 36,43,39,42,43,41,38,35],CH=[[63,67,70,74],[63,65,68,72],[59,65,68,71],[60,63,67,70]],ME=[72,0,0,75,74,72,0,0, 0,0,72,0,75,77,0,75, 74,0,0,71,0,0,68,0, 67,0,0,0,0,0,0,0];
  const vib=(m,T,v)=>{au.tone({f:mtof(m),t:T,d:.04,r:1.5,pl:1,v,rev:.8});au.tone({f:mtof(m)*4,t:T,d:.01,r:.3,pl:1,v:v*.25})};
  const mus=au.loop(n=>n%2?.19:.36,(n,T)=>{const b=n>>1,s=b%4,bar=(b/8|0)%4;if(mode==='dark')return;const party=mode==='party'||mode==='end';
   if(n%2===0){const m=BS[b%32];au.tone({type:'triangle',f:mtof(m)*.985,to:mtof(m),sl:.05,t:T,d:.18,r:.18,v:.3,lp:900});au.noise({t:T,d:.05,f:3000,v:.02});au.noise({t:T,d:s%2?.16:.09,f:7200,v:s%2?.055:.03,ft:'highpass'});if(s%2)au.noise({t:T,d:.13,f:2200,v:.05,a:.03,q:.6})}else{if(s%2)au.noise({t:T,d:.05,f:7600,v:.03,ft:'highpass'})}
   if((n%16===5)||(n%16===12))CH[bar].forEach((m,i)=>vib(m+(party?12:0),T+i*.008,.032));const k=ME[b%32];if((mode==='title'||party)&&k&&n%2===0)au.tone({type:'sawtooth',f:mtof(k)*.97,to:mtof(k),sl:.07,t:T,d:.26,a:.03,r:.16,v:.05,lp:1500,q:4,vib:5,rev:.5})});
  let bed=null;
  const thunder=()=>{bolt=t;au.noise({d:1.9,f:190,to:60,v:.4,a:.05,ft:'lowpass',rev:.7})};
  const found=i=>{if(!ev.includes(i))ev.push(i)};
  const BST={font:F,fg:CR,bg:T2,ac:MU,acfg:INK,r:3},lastB=endButtons(BST),midB=buttons(BST,[{s:'つぎの じけん',main:1,f:()=>{ca=1;ev.length=0;rd=0;wrong=0;hp=3;parts=[];J.s=J.to=104;goal=-1;open()}},{s:'もういちど',f:shell.again},{s:'えらぶ',f:shell.menu}]);
  const endB={draw(g,y,a){(ca?lastB:midB).draw(g,y,a)},hit(x,y){return(ca?lastB:midB).hit(x,y)}};
  const reB=retryButtons(BST,()=>{hp=3;rd=0;ask()});
  const open=()=>{thunder();go('intro');say(ca?[{w:'',s:'つぎの 夜も、雨と 風。\nまた じけんが おきた'},{w:'マダム・ミャウ',s:'ジローさん、たいへん！\n今夜 歌う『楽ふ』が ないの！'},{w:'ジロー',s:'また 3人とも そわそわ している。\nよし、しらべよう'}]:[{w:'',s:'雨の夜。\n小さな ホテルで じけんは おきた'},{w:'ホテルの 主人',s:'たいへんです、ジローさん！\n大切な『金の プリン』が 消えました！'},{w:'ジロー',s:'ふむ。はん人は まだ この中に いる。\nしらべて みよう'}],()=>go('look'))};
  const cardR=i=>{const y=H-176;return[14+(i%2)*184,y+(i>>1)*82,178,76]};
  const inR=(x,y,r)=>x>r[0]&&x<r[0]+r[2]&&y>r[1]&&y<r[1]+r[3];
  const ask=()=>{go('ask');sel=null;say([{w:WHO[C().ts[rd].w].n,s:C().ts[rd].s}],()=>{go('pick')})};
  const party=()=>{go('party');flash=.5;[0,4,7,12,7,12,16].forEach((k,i)=>vib(67+k,au.now+.1+i*.09,.12));au.noise({d:.5,f:3000,v:.25,q:.5});for(let i=0;i<70;i++)parts.push({x:rnd(390),y:rnd(-260,60),vx:rnd(-30,30),v:rnd(60,150),r:rnd(9),c:pick([RD,MU,'#5fc3c9',CR,'#e08a9a'])});
    say(ca?[{w:'ジロー',s:'天井を 歩ける わたしなら\n楽ふは すぐに とりもどせる'},{w:'マダム・ミャウ',s:'ありがとう、名たんてい！\nさあ、コンサートを はじめましょ'},{w:'ジロー',s:'はん人は 風。\n…つかまえる のは むずかしいな'}]:[{w:'みんな',s:'たんじょう日 おめでとう、\nジロー！！'},{w:'ホー先生',s:'金の プリンは、おまえさんへの\nおくりもの じゃよ'},{w:'ジロー',s:'…なるほど。はん人は 全員か。\nこれは 1本 とられたな'}],()=>{go('end');tot+=wrong;if(ca)shell.finish(tot<2?3:tot<5?2:1);else shell.save({st:1,w:tot})})};
  return{
   resize(h){H=h},stop(){mus.stop();bed&&bed.stop()},
   dbg:{get mode(){return mode},get mt(){return mt},spot,ev,get rd(){return rd},get ca(){return ca},get hp(){return hp},cardR,get TS(){return C().ts},get q(){return q},J},
   down(x,y){press=[x,y];
    if(mode==='title'){if(mt>.5){bed=au.bed({f:1500,v:.022});open()}return}
    if(mode==='end'){if(mt>1)endB.hit(x,y);return}
    if(mode==='lose'){if(mt>1)reB.hit(x,y);return}
    if(q.length){adv();return}
    if(mode==='look'&&goal<0){const S=spot();let b=-1,bd=62;S.forEach((s,i)=>{const d=hyp(s.x-x,s.y-y);if(d<bd){bd=d;b=i}});if(b>=0){goal=b;J.to=S[b].s;au.tone({type:'triangle',f:520,to:700,d:.05,r:.08,v:.1})}else if(y<FL()+20){const p=per();let bs=0,bdd=1e9;for(let s=0;s<p.L;s+=8){const a=at(s),d=hyp(a.x-x,a.y-y);if(d<bdd){bdd=d;bs=s}}J.to=bs}return}
    if(mode==='pick'){for(let i=0;i<4;i++)if(inR(x,y,cardR(i))){sel=i;const T=C().ts[rd];if(i===T.e){go('break');flash=.25;shake=12;thunder();au.tone({type:'sawtooth',f:110,to:70,d:.25,r:.4,v:.28,lp:900});[63,66,69,75].forEach(m=>vib(m,au.now,.08));say([{w:'ジロー',s:T.r},{w:WHO[T.w].n,s:T.b}],()=>{rd++;if(rd<3)ask();else{go('gather');say(ca?[{w:'ジロー',s:'まどが あいて、風が 入り、\n楽ふは へやを とびまわった…'},{w:'ジロー',s:'行き先は、天井の くもの す！'}]:[{w:'ジロー',s:'3人とも うそを ついた。\nそして 天井の 紙の わっか…'},{w:'ジロー',s:'まさか、はん人は…'}],()=>{go('dark');dark=1;au.noise({d:.05,f:2500,v:.3});au.tone({f:90,to:40,d:.2,r:.3,v:.3})})}})}
       else{wrong++;hp--;shake=5;au.tone({type:'square',f:150,d:.1,r:.1,v:.06,lp:600});say([{w:WHO[T.w].n,s:T.x||['それが どうか した？\nわたしの 話と 関係ないわ','そいつが なんだって？\nおれには わからねえな','ほっほ。それは ちと\nちがうのう'][T.w]}],()=>{if(hp>0)go('pick');else{go('lose');au.tone({type:'sawtooth',f:180,to:60,sl:1,d:1.1,v:.14,lp:700,rev:.6})}})}return}}
   },move(){},up(){press=null},
   update(dt){t+=dt;mt+=dt;mus.update();flash=Math.max(0,flash-dt);shake*=Math.exp(-dt*8);
    if(q.length){const s=q[qi].s,n0=typed|0;typed=Math.min(s.length,typed+dt*30);if((typed|0)!==n0&&(typed|0)%2)au.tone({type:'square',f:q[qi].w==='ジロー'?230:q[qi].w?340:180,d:.012,r:.02,v:.022,lp:1800})}
    if(t>boltN){boltN=t+rnd(7,13);if(mode!=='party'&&mode!=='end')bolt=t}
    const p=per();let d=J.to-J.s;d=((d%p.L)+p.L*1.5)%p.L-p.L/2;if(Math.abs(d)>3){const v=Math.min(Math.abs(d),dt*330);J.s+=Math.sign(d)*v;J.dir=Math.sign(d);J.walk=1;if(Math.sin(t*13)*J.stp<0)au.noise({d:.03,f:900,v:.06});J.stp=Math.sin(t*13)||1}else{J.walk=0;if(goal>=0&&mode==='look'){const i=goal;goal=-1;go('card');sel=i;au.tone({type:'triangle',f:mtof(75),d:.04,r:.5,pl:1,v:.1,rev:.6});au.tone({type:'triangle',f:mtof(82),t:au.now+.09,d:.04,r:.6,pl:1,v:.1,rev:.6});
       say([{w:'ジロー',s:C().ev[i].s}],()=>{found(i);if(ev.length===4){go('ready');say([{w:'ジロー',s:'手がかりは そろった。\n3人の 話を 聞こう'}],ask)}else go('look')})}}
    J.s=((J.s%p.L)+p.L)%p.L;const ta=at(J.s).a;let da=ta-J.ang;da=((da%TAU)+TAU*1.5)%TAU-TAU/2;J.ang+=da*(1-Math.exp(-dt*13));
    if(mode==='dark'&&mt>2.1){dark=0;party()}
    for(const c of parts){c.y+=c.v*dt;c.x+=c.vx*dt;c.r+=dt*4;if(c.y>FL()){c.y=FL();c.v=0;c.vx=0}}
   },
   room(g,lit=1){const fl=FL(),h=fl-CE,b=t-bolt,bl=(b<.09||b>.16&&b<.26)?1:0;const pt=mode==='party'||mode==='end';
    g.fillStyle=pt?'#2b5a62':T2;g.fillRect(0,0,390,fl);
    // かべ紙の しま
    g.fillStyle=pt?'#326771':'#1f4550';for(let x=W0;x<W1;x+=36)g.fillRect(x,CE,18,h);
    // こしいた
    g.fillStyle=pt?'#5a3a2a':'#2b2320';g.fillRect(W0,fl-h*.2,W1-W0,h*.2);g.fillStyle=pt?'#7a5138':'#3b2f29';for(let x=W0+6;x<W1;x+=44)g.fillRect(x,fl-h*.2+8,34,h*.2-14);g.fillStyle=pt?'#8a5f42':'#4a3a30';g.fillRect(W0,fl-h*.2-5,W1-W0,6);
    // まど（後ろの かべ）
    const wx=48,wy=CE+h*.13,ww=92,wh=h*.44;g.save();g.beginPath();g.rect(wx,wy,ww,wh);g.clip();g.fillStyle=bl?'#dff2f4':'#0a1c27';g.fillRect(wx,wy,ww,wh);for(let i=0;i<6;i++){const bh=wh*(.3+((i*29)%40)/100);g.fillStyle=bl?'#1a3540':'#050d13';g.fillRect(wx+i*17-4,wy+wh-bh,16,bh);g.fillStyle='rgba(240,178,46,.8)';for(let k=0;k<5;k++)if((i*3+k*5)%4===0)g.fillRect(wx+i*17+(k%2)*6,wy+wh-bh+6+k*11,3,5)}const on=Math.sin(t*7)>-.8;g.fillStyle=on?RD:'#5a2018';g.fillRect(wx+62,wy+wh*.32,16,wh*.36);['ホ','テ','ル'].forEach((c,i)=>text(g,c,wx+70,wy+wh*.39+i*wh*.11,11,F,on?'#ffe9cf':'#8a4a3a'));g.strokeStyle='rgba(180,215,225,.5)';g.lineWidth=1.4;g.beginPath();for(let i=0;i<30;i++){const y=wy+((i*43+t*340)%(wh+30))-20,x=wx+(i*23)%(ww+8);g.moveTo(x,y);g.lineTo(x-4,y+14)}g.stroke();g.restore();
    g.strokeStyle=pt?'#8a5f42':'#5b4030';g.lineWidth=7;g.strokeRect(wx,wy,ww,wh);g.lineWidth=4;g.beginPath();g.moveTo(wx+ww/2,wy);g.lineTo(wx+ww/2,wy+wh);g.moveTo(wx,wy+wh/2);g.lineTo(wx+ww,wy+wh/2);g.stroke();path(g,[[wx-14,wy-8],[wx+10,wy-8],[wx-2,wy+wh*.55],[wx-14,wy+wh+8]],'#6d1f2c');path(g,[[wx+ww+14,wy-8],[wx+ww-10,wy-8],[wx+ww+2,wy+wh*.55],[wx+ww+14,wy+wh+8]],'#6d1f2c');
    // とけい・絵
    const cx=176,cy=CE+h*.24;O(g,cx,cy,17,17,'#5b4030');O(g,cx,cy,13.5,13.5,CR);g.strokeStyle=INK;g.lineWidth=2.4;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx-5,cy-5);g.moveTo(cx,cy);g.lineTo(cx+2,cy-10);g.stroke();
    // 台所の 小まど と ふきん
    const kx=296,ky=fl-h*.64,kh=h*.34;g.fillStyle='#5b4030';g.fillRect(kx-6,ky-6,W1-kx+6,kh+12);g.fillStyle=pt?'#ffd98a':'#c98f2a';g.fillRect(kx,ky,W1-kx,kh);g.fillStyle='rgba(8,18,23,.55)';for(let i=0;i<3;i++){O(g,kx+14+i*20,ky+16,7,9,'rgba(8,18,23,.55)');g.fillRect(kx+12+i*20,ky,3,10)}path(g,[[kx+24,ky+kh*.45],[kx+52,ky+kh*.45]],null,'#5b4030',3);path(g,[[kx+27,ky+kh*.45],[kx+49,ky+kh*.45],[kx+50+Math.sin(t*1.4)*1.5,ky+kh*.92],[kx+27+Math.sin(t*1.4)*1.5,ky+kh*.92]],CR);path(g,[[kx+27,ky+kh*.55],[kx+49,ky+kh*.55],[kx+49,ky+kh*.63],[kx+27,ky+kh*.63]],RD);
    // ランプ
    const lx=214,ly=CE+34;path(g,[[lx,CE],[lx,ly-10]],null,'#120c10',3);
    if(lit){g.save();g.globalAlpha=pt?.20:.30;path(g,[[lx-22,ly+8],[lx+22,ly+8],[lx+142,fl],[lx-142,fl]],MU);path(g,[[lx-15,ly+8],[lx+15,ly+8],[lx+84,fl],[lx-84,fl]],MU);g.restore()}path(g,[[lx-10,ly-12],[lx+10,ly-12],[lx+26,ly+8],[lx-26,ly+8]],RD);O(g,lx,ly+9,24,4,lit?'#fff1c0':'#3a2018');
    // ピアノ
    path(g,[[142,fl-84],[260,fl-84],[260,fl],[142,fl]],'#1a0f16');path(g,[[142,fl-84],[172,fl-84],[172,fl],[142,fl]],'#26161f');path(g,[[134,fl-93],[268,fl-93],[268,fl-82],[134,fl-82]],'#3d2430');path(g,[[134,fl-93],[268,fl-93]],null,'#a5654c',2.4);
    path(g,[[136,fl-54],[266,fl-54],[272,fl-36],[130,fl-36]],'#3d2430');path(g,[[142,fl-52],[260,fl-52],[264,fl-42],[138,fl-42]],'#f3e7cb');g.fillStyle=INK;for(let i=0;i<16;i++)if(i%7!==2&&i%7!==6)g.fillRect(146+i*7.1,fl-52,3.6,6);g.fillStyle='#1a0f16';g.fillRect(148,fl-36,8,36);g.fillRect(246,fl-36,8,36);
    g.fillStyle='rgba(240,230,210,.75)';for(let i=0;i<26;i++)g.fillRect(138+(i*31)%126,fl-95+(i*7)%5,2.2,1.6);path(g,[[178,fl-122],[224,fl-122],[224,fl-94],[178,fl-94]],'#f3e7cb','#a5654c',3);for(let q=0;q<3;q++)path(g,[[183,fl-115+q*7],[219,fl-115+q*7]],null,'rgba(8,18,23,.35)',1.4);
    // 紙の わっか（天井の すみ）
    const C=[RD,MU,'#5fc3c9',CR,'#e08a9a'];if(pt){for(let i=0;i<30;i++){const x=W0+8+i*11.6,y=CE+8+Math.abs(Math.sin(i/29*Math.PI*3))*30;g.strokeStyle=C[i%5];g.lineWidth=4.4;ell(g,x,y,7,i%2?8:5.5,i%2?.5:-.4);g.stroke()}}else if(!ca)for(let i=0;i<5;i++){g.strokeStyle=C[i];g.lineWidth=3;ell(g,240+i*8,CE+5+Math.sin(i)*2,5,5.5,.4);g.stroke()}
    if(ca&&!pt){g.strokeStyle='rgba(235,240,240,.4)';g.lineWidth=1.2;for(let i=0;i<6;i++){const a=.15+i*.55;g.beginPath();g.moveTo(230,CE);g.lineTo(230+Math.cos(a)*42,CE+Math.sin(a)*42);g.stroke()}for(let k=1;k<4;k++){g.beginPath();g.arc(230,CE,k*13,0,Math.PI);g.stroke()}path(g,[[228,CE+10],[246,CE+8],[248,CE+28],[232,CE+30]],CR);O(g,196,fl-46,9,5,'#f0a81e');O(g,86,fl-6,20,4,'rgba(150,205,220,.35)')}
    // まどの 光
    if(!pt&&lit){g.save();g.globalAlpha=bl?.5:.13;for(let i=0;i<4;i++)path(g,[[70+i*22,fl-h*.2],[84+i*22,fl-h*.2],[126+i*26,fl],[108+i*26,fl]],'#bfe3ea');g.restore()}
    // わく（かべ・天井・ゆか）
    g.fillStyle=INK;g.fillRect(0,0,390,CE);g.fillRect(0,0,W0,fl);g.fillRect(W1,0,390-W1,fl);g.fillRect(0,fl,390,H-fl);g.strokeStyle=pt?'#8a5f42':'#5b4030';g.lineWidth=5;g.strokeRect(W0,CE,W1-W0,h);
   },
   folk(g,sh=0){const fl=FL(),k=.52,pt=mode==='party'||mode==='end';[[0,268],[1,338],[2,62]].forEach(([i,x])=>{g.save();g.translate(x,fl+(pt?-Math.abs(Math.sin(t*5+i))*9:0));g.scale(k*(i===2?1:-1),k);WHO[i].draw(g,t+i*2,{shock:sh,lx:i===2?.6:0});g.restore()})},
   jr(g,o={}){const a=at(J.s),an=J.ang,gv=[Math.sin(an),Math.cos(an)];const f=J.dir>=0?1:-1;g.save();g.translate(a.x,a.y);g.rotate(an);g.scale(f*1.02,1.02);jiro(g,t,{walk:J.walk,gv:[gv[0]*f,gv[1]],hold:gv[1]<.3?1:0,glass:!J.walk&&mode==='card',...o});g.restore()},
   panel(g){const y=H-196;g.fillStyle=INK;g.fillRect(0,y-4,390,200);if(!q.length)return;const c=q[qi];path(g,[[16,y+14],[374,y+8],[372,H-26],[18,H-20]],CR);if(c.w){g.font=`17px ${F}`;const w=g.measureText(c.w).width+30;path(g,[[26,y-5],[28+w,y-9],[26+w,y+25],[26,y+27]],RD);text(g,c.w,26+w/2,y+10,17,F,'#fff6e2')}
     let n=typed|0;const L=c.s.split('\n');const mx=Math.max(...L.map(l=>l.length)),sz=Math.min(23,318/mx*1.06);L.forEach((l,i)=>{text(g,l.slice(0,Math.max(0,n)),40,y+64+i*37,sz,F,INK,'left');n-=l.length+1});if(typed>=c.s.length){const b=Math.sin(t*6)*3;path(g,[[340,H-52+b],[356,H-52+b],[348,H-42+b]],RD)}},
   draw(g){g.save();if(shake>.4)g.translate(rnd(-shake,shake)*.6,rnd(-shake,shake)*.6);
    if(mode==='title')this.title(g);
    else if(mode==='lose'){this.face(g);const a=smooth(mt);g.fillStyle=`rgba(8,18,23,${a*.86})`;g.fillRect(-20,-20,430,H+40);g.globalAlpha=clamp(mt*2-.6);text(g,'すいり しっぱい…',195,H*.3,36,F,MU);text(g,'手がかりを よく 見て、もう 1回',195,H*.3+46,18,F,CR);reB.draw(g,H*.5);g.globalAlpha=1}
    else if(mode==='ask'||mode==='pick'||mode==='break')this.face(g);
    else if(mode==='dark'){this.room(g,0);this.folk(g);g.fillStyle='rgba(4,9,12,.94)';g.fillRect(0,0,390,H);const a=at(J.s);for(const[x,y,c,r]of[[62,FL()-78,'#fffaf0',5],[76,FL()-78,'#fffaf0',5],[262,FL()-88,'#f7e27a',4],[276,FL()-88,'#f7e27a',4],[330,FL()-64,'#fff',3.4],[346,FL()-64,'#fff',3.4]]){if(((t*1.3+x)%2)>.16)O(g,x,y,r,r,c)}const jx=195,jy=H-96;if(((t*.9)%1)>.1)O(g,jx,jy,17,18,'#fff8df'),O(g,jx+Math.sin(t*4)*7,jy,4,10,INK);text(g,mt<1.1?'！？':'…せーの',195,H-46,22,F,CR)}
    else{const pt=mode==='party'||mode==='end';this.room(g,1);this.folk(g,0);
     if(pt){const fl=FL();const x=196,y=fl-92;if(ca){path(g,[[x-24,y-34],[x+24,y-34],[x+24,y+2],[x-24,y+2]],CR,MU,3);for(let i=0;i<4;i++)path(g,[[x-18,y-27+i*7],[x+18,y-27+i*7]],null,'rgba(8,18,23,.5)',1.2);for(let i=0;i<9;i++){const u=(t*.32+i/9)%1,nx=x+Math.sin(i*2.1+t)*(40+u*90),ny=y-30-u*(fl*.62);g.globalAlpha=Math.sin(u*Math.PI);O(g,nx,ny,7,5.4,i%2?MU:CR,-.3);path(g,[[nx+6,ny],[nx+6,ny-22],[nx+13,ny-16]],null,i%2?MU:CR,2.6)}g.globalAlpha=1}else{O(g,x,y,40,6,'#f6f1e4');const jg=Math.sin(t*7)*2;path(g,[[x-26,y-2],[x-19+jg,y-36],[x+19+jg,y-36],[x+26,y-2]],MU);path(g,[[x-20+jg,y-32],[x-19+jg,y-38],[x+19+jg,y-38],[x+20+jg,y-32],[x+12+jg,y-24],[x+4+jg,y-31],[x-8+jg,y-22]],'#7a3d14');g.fillStyle='rgba(255,255,255,.55)';path(g,[[x-17,y-8],[x-13+jg,y-25],[x-8+jg,y-25],[x-11,y-8]],'rgba(255,248,210,.7)');g.fillStyle=CR;g.fillRect(x-2+jg,y-56,4,18);O(g,x+jg,y-61+Math.sin(t*12),4,7,'#ff8a3d');O(g,x+jg,y-59,2,4,'#ffe9a8');
      for(let i=0;i<8;i++){const a=i/8*TAU+t*.6;path(g,[[x+Math.cos(a)*50,y-24+Math.sin(a)*46],[x+Math.cos(a)*62,y-24+Math.sin(a)*58]],null,'#ffe9a8',3)}}
      g.save();g.translate(128,fl);g.scale(1.12,1.12);jiro(g,t,{wide:q.length&&qi<2,grin:1,gv:[0,1],lx:.6});if(!ca){path(g,[[-9,-107],[4,-137],[17,-109]],'#5fc3c9');O(g,4,-138,4.4,4.4,RD)}g.restore();for(const c of parts){g.save();g.translate(c.x,c.y);g.rotate(c.r);g.fillStyle=c.c;g.fillRect(-4,-2.4,8,4.8);g.restore()}
     }else{this.jr(g);
      if(mode==='look'&&goal<0)spot().forEach((s,i)=>{if(ev.includes(i))return;const u=(t*.8+i*.25)%1;g.strokeStyle=MU;g.globalAlpha=1-u;g.lineWidth=3;circ(g,s.x,s.y,10+u*24);g.stroke();g.globalAlpha=1;g.save();g.translate(s.x,s.y);g.rotate(t*.8);g.fillStyle='#fff3c4';g.beginPath();for(let k=0;k<8;k++){const a=k/8*TAU,r=k%2?4:13+Math.sin(t*5+i)*2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.restore()})}
     if(mode==='intro'&&qi<1){g.fillStyle=`rgba(8,18,23,${.55*clamp(1.4-mt*.5)})`;g.fillRect(0,0,390,H)}
     if(mode==='card'){const s=eBack(mt*3.4),y=CE+(FL()-CE)*.44;g.fillStyle='rgba(8,18,23,.72)';g.fillRect(0,0,390,H);path(g,[[195+80,y+80],[195+150,y+150]],null,'#3a2a22',26);path(g,[[195+80,y+80],[195+96,y+96]],null,MU,24);g.save();g.translate(195,y);g.scale(s,s);circ(g,0,0,112);g.fillStyle=MU;g.fill();circ(g,0,0,98);g.save();g.clip();g.scale(2.05,2.05);C().it[sel](g,t);g.restore();g.globalAlpha=.25;path(g,[[-70,-50],[-40,-84,0,-88],[-34,-66,-58,-30]],'#fff');g.restore()}
     if(mode==='look'){g.fillStyle=INK;g.fillRect(0,FL()+4,390,H);for(let i=0;i<4;i++)this.card(g,i,ev.includes(i),0);const l=4-ev.length;text(g,`光る ところを さわろう（あと ${l}）`,195,FL()+18,15.5,F,CR)}
     if(q.length)this.panel(g);
     if(mode==='end'){path(g,[[34,72],[358,64],[354,246],[38,252]],CR);g.save();g.translate(195,150);text(g,`じけんファイル ${ca+1}`,0,-54,17,F,'#6a5a48');text(g,C().n,0,-16,27,F,INK);text(g,`はん人：${C().who}　まちがい：${wrong}回`,0,20,16,F,'#4a3a30');if(ca)for(let i=0;i<3;i++){const n=tot<2?3:tot<5?2:1;path(g,Array.from({length:10},(_,k)=>{const a=k*TAU/10-TAU/4,q=k%2?6.5:14;return[-112+i*32+Math.cos(a)*q,62+Math.sin(a)*q]}),i<n?MU:'#d3c7a8')}const s=lerp(2.6,1,eOut((mt-.5)*5));if(mt>.5){g.rotate(-.12);g.translate(70,66);g.scale(s,s);rr(g,-68,-23,136,46,6);g.strokeStyle=RD;g.lineWidth=4.5;g.stroke();text(g,'かいけつ！',0,1,27,F,RD)}g.restore();g.fillStyle=INK;g.fillRect(0,FL()+4,390,H);endB.draw(g,H-150,clamp((mt-.6)*2))}
    }
    if(flash>0){g.fillStyle=`rgba(255,246,220,${flash*3})`;g.fillRect(-20,-20,430,H+40)}g.restore();
   },
   card(g,i,on,sh){const[x,y,w,h]=cardR(i);path(g,[[x+2,y+2],[x+w-1,y],[x+w,y+h-2],[x,y+h]],on?CR:T1);if(!on){text(g,'？',x+w/2,y+h/2,28,F,T3);return}g.save();g.beginPath();g.rect(x+7,y+8,58,h-16);g.clip();g.translate(x+36,y+h/2);g.scale(.62,.62);C().it[i](g,t);g.restore();const n=C().ev[i].n.split(' ');n.forEach((s,k)=>text(g,s,x+73,y+h/2+(k-(n.length-1)/2)*24,Math.min(18,101/s.length),F,INK,'left'))},
   face(g){const T=C().ts[Math.min(2,rd)],sh=mode==='break'&&qi>0||mode==='break'&&mt<1.2?1:0,fl=H-206;g.fillStyle='#0c1c24';g.fillRect(0,0,390,H);const B=['#5a2038','#6a4a1c','#234a5c'][T.w];path(g,[[-10,40],[400,20],[400,fl+10],[-10,fl+10]],B);path(g,[[150,30],[240,26],[420,fl+10],[-30,fl+10]],mode==='break'?RD:'rgba(240,178,46,.9)');g.strokeStyle='rgba(8,18,23,.22)';g.lineWidth=2;g.beginPath();for(let i=0;i<40;i++){const y=((i*47+t*500)%(fl+40))-20,x=(i*37)%410;g.moveTo(x,y);g.lineTo(x-6,y+20)}g.stroke();
    if(mode==='break'){g.fillStyle='rgba(8,18,23,.9)';for(let i=0;i<18;i++){const a=i/18*TAU+.1;g.beginPath();g.moveTo(195+Math.cos(a)*(170+i%3*20),fl*.5+Math.sin(a)*(170+i%3*20));g.lineTo(195+Math.cos(a-.04)*600,fl*.5+Math.sin(a-.04)*600);g.lineTo(195+Math.cos(a+.05)*600,fl*.5+Math.sin(a+.05)*600);g.fill()}}
    const s=Math.min(1.5,(fl-70)/215);g.save();g.beginPath();g.rect(-20,0,430,fl+4);g.clip();const e=mode==='ask'?eBack(mt*2.4):1;g.translate(195+(1-e)*260+(sh?rnd(-2.4,2.4):0),fl+18*s);g.scale(s,s);WHO[T.w].draw(g,t,{shock:sh});g.restore();
    g.fillStyle=INK;g.fillRect(-10,fl+4,420,220);g.fillRect(-10,-10,420,34);
    if(mode==='break'&&qi===0){const u=eOut(mt*3.6),y=fl*.42;g.save();g.translate((1-u)*-420,0);path(g,[[-20,y-64],[410,y-104],[410,y+44],[-20,y+82]],INK);path(g,[[-20,y-56],[410,y-96],[410,y+36],[-20,y+74]],MU);g.save();g.beginPath();g.moveTo(-20,y-56);g.lineTo(410,y-96);g.lineTo(410,y+36);g.lineTo(-20,y+74);g.clip();g.translate(64,y+186);g.scale(2.3,2.3);jiro(g,t,{point:1});g.restore();g.save();g.translate(292,y-16);g.rotate(-.09);text(g,'それは',-6,-20,30,F,INK);text(g,'おかしい！',4,18,33,F,RD);g.restore();g.restore()}
    if(q.length)this.panel(g);
    else if(mode==='pick'){path(g,[[52,46],[380,42],[376,122],[206,124],[192,146],[186,124],[54,126]],CR);lines(g,T.s,215,68,Math.min(20,318/Math.max(...T.s.split('\n').map(l=>l.length))*1.06),30,F,INK);for(let i=0;i<4;i++)this.card(g,i,true);for(let i=0;i<3;i++){const x=58+i*22,on=i<hp;O(g,x,26,on?7.5:6.5,on?7.5:6.5,on?MU:'#24424c');if(on){path(g,[[x-3,35],[x+3,35]],null,CR,2.4);O(g,x-2,24,2,2.4,'#fff6d6')}}path(g,[[70,fl+2],[320,fl-2],[322,fl+25],[68,fl+27]],RD);text(g,'うそを くずす 手がかりは？',195,fl+13,17,F,'#fff6e2')}
   },
   title(g){g.fillStyle=T1;g.fillRect(0,0,390,H);const b=t-bolt;g.fillStyle=b<.1?'#9fd0d6':T2;g.fillRect(0,40,390,H-130);for(let i=0;i<9;i++){const bh=H*.2+((i*61)%90);g.fillStyle='#0b1c25';g.fillRect(i*48-14,H-90-bh,44,bh);g.fillStyle=MU;for(let k=0;k<9;k++)if((i*7+k*5)%6===0)g.fillRect(i*48-6+(k%3)*12,H-80-bh+k*15,6,8)}
    path(g,[[206,40],[262,40],[430,H-90],[30,H-90]],'#e0a62e');path(g,[[216,40],[252,40],[360,H-90],[100,H-90]],MU);g.fillStyle=INK;g.fillRect(0,0,390,44);path(g,[[208,40],[260,40],[270,56],[198,56]],'#3a2a22');
    // 天井から さかさまの ジロー
    g.save();g.translate(234,44);g.rotate(Math.PI);g.scale(-2.05,2.05);const sw=Math.sin(t*1.5)*.05;g.rotate(sw);jiro(g,t,{gv:[0,-1],hold:1,lx:Math.sin(t*.7),grin:1});g.restore();
    g.strokeStyle='rgba(200,230,235,.35)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<70;i++){const y=((i*47+t*700)%(H-90)),x=(i*37)%410;g.moveTo(x,y);g.lineTo(x-6,y+22)}g.stroke();
    const y=H*.62;path(g,[[-10,y-46],[400,y-66],[400,y+66],[-10,y+84]],INK);path(g,[[-10,y+88],[400,y+70],[400,y+75],[-10,y+93]],RD);g.save();g.translate(195,y+8);g.rotate(-.045);text(g,'雨の日の',-88,-32,25,F,MU);text(g,'ヤモリたんてい',0,17,49,F,CR);g.restore();g.fillStyle=INK;g.fillRect(0,H-92,390,100);g.globalAlpha=.8+.2*Math.sin(t*3);text(g,'さわって 事けんを 見る'.replace('事けん','じけん'),195,H-46,20,F,CR);g.globalAlpha=1}
  }}
};
return def;
};
