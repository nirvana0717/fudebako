// 6つの 土地の けしき。col=0 は 色を ぬすまれた 世界、1 は 色が もどった 世界。
'use strict';
const wash=(g,x,y,a,b,col,al=1,mode='multiply')=>{g.save();g.globalCompositeOperation=mode;g.globalAlpha=al;g.translate(x,y);g.scale(a,b);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,col);q.addColorStop(.55,col);q.addColorStop(1,/^#/.test(col)?`rgba(${hex(col)},0)`:col);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()};
const band=(g,W,y0,y1,c0,c1,mode='multiply')=>{g.save();g.globalCompositeOperation=mode;const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(0,y0,W,y1-y0);g.restore()};
const hill=(g,W,y,amp,f,ph,col,H)=>{g.fillStyle=col;g.beginPath();g.moveTo(-5,H);for(let x=-5;x<=W+5;x+=6)g.lineTo(x,y-Math.sin(x*f+ph)*amp-Math.sin(x*f*2.3+ph*2)*amp*.25);g.lineTo(W+5,H);g.fill()};
const PALS=[
 {n:'かざぐるまの おか',pap:PAP,ink:INK,paint:['#5fae5a','#f2b632','#8ccf6a','#e8703a']},
 {n:'とけいの 森',pap:'#e6e0cf',ink:'#1c1a17',paint:['#ee8c2f','#e2b93b','#2f9c8a','#c65a33']},
 {n:'くじら 海がん',pap:'#e2e4de',ink:'#171b1f',paint:['#2f86c4','#54c0d0','#f3cf62','#2a5fa8']},
 {n:'さかさ ちょうちん 町',pap:'#ecdcc4',ink:'#1f1614',paint:['#e0452f','#f08aa0','#f5b13a','#a43a6a']},
 {n:'ほしふり 雪原',pap:'#d9dce6',ink:'#14141c',night:1,paint:['#7a62c8','#6fc3e0','#f4d766','#d77fc0']},
 {n:'よなが じょう',pap:'#1d1a2c',ink:'#0a0912',night:1,dark:1,paint:['#f4d766','#e0452f','#54c0d0','#7fcf6a','#c07fe0','#f08aa0']}];
const cloud=(g,x,y,s,col)=>{g.strokeStyle=col;g.lineCap='round';g.lineWidth=2*s;for(const[dx,dy,l]of[[0,0,60],[-22,9,84],[8,18,64]]){g.beginPath();g.moveTo(x+dx*s,y+dy*s);g.lineTo(x+(dx+l)*s,y+dy*s);g.stroke()}};
const windmill=(g,x,y,s,rot,col)=>{const k='rgba(34,29,25,'+(.45+s*.4)+')';g.save();g.translate(x,y);g.scale(s,s);poly(g,[[-17,0],[-10,-74],[10,-74],[17,0]]);fs(g,col?'#f6ead0':'#dccfb2',k,3);poly(g,[[-15,-72],[0,-94],[15,-72]]);fs(g,col?'#c9553a':'#6a6054',k,3);rr(g,-5,-20,10,20,4);fs(g,k,null);circ(g,0,-50,5);fs(g,k,null);g.translate(0,-74);g.rotate(rot);for(let i=0;i<4;i++){g.rotate(Math.PI/2);brush(g,[[0,0],[0,-64]],4,k,{n:5});poly(g,[[2,-14],[17,-18],[15,-62],[2,-62]]);fs(g,col?['#f2b632','#5fae5a','#e8703a','#58b0c8'][i]:'rgba(240,230,208,.9)',k,1.8);g.lineWidth=1;for(let j=0;j<4;j++){g.beginPath();g.moveTo(2,-24-j*10);g.lineTo(16,-26-j*10);g.stroke()}}circ(g,0,0,5);fs(g,k,null);g.restore()};
const clock=(g,x,y,r,h,m,ink,face)=>{circ(g,x,y,r);fs(g,face,ink,r*.13);g.strokeStyle=ink;for(let i=0;i<12;i++){const a=i/12*TAU;g.lineWidth=i%3?r*.05:r*.1;g.beginPath();g.moveTo(x+Math.cos(a)*r*.74,y+Math.sin(a)*r*.74);g.lineTo(x+Math.cos(a)*r*.88,y+Math.sin(a)*r*.88);g.stroke()}for(const[a,l,w]of[[h,.45,.12],[m,.66,.08]]){g.lineWidth=r*w;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.sin(a)*r*l,y-Math.cos(a)*r*l);g.stroke()}circ(g,x,y,r*.08);g.fillStyle=ink;g.fill()};
const gear=(g,x,y,r,n,ink,face)=>{g.beginPath();for(let i=0;i<n*4;i++){const a=i/(n*4)*TAU,q=i%4<2?r:r*.8;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();fs(g,face,ink,r*.08);circ(g,x,y,r*.34);fs(g,null,ink,r*.1)};
const house=(g,x,y,w,h,ln,ink,c)=>{g.save();g.translate(x,y);g.transform(1,0,ln,1,0,0);g.beginPath();g.rect(-w/2,-h,w,h);fs(g,c.wall,ink,2.6);poly(g,[[-w*.66,-h],[-w*.4,-h-w*.42],[w*.4,-h-w*.42],[w*.66,-h]]);fs(g,c.roof,ink,2.6);g.lineWidth=1.2;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(i*w*.13,-h-w*.4);g.lineTo(i*w*.24,-h-2);g.stroke()}for(let j=0;j<h/38-.6;j++)for(const s of[-1,1]){rr(g,s*w*.22-w*.12,-h+12+j*36,w*.24,20,2);fs(g,c.win,ink,1.8);g.beginPath();g.moveTo(s*w*.22,-h+12+j*36);g.lineTo(s*w*.22,-h+32+j*36);g.stroke()}g.restore()};
const lantern=(g,x,y,s,ink,c)=>{g.save();g.translate(x,y);g.scale(s,s);ell(g,0,14,11,14);fs(g,c,ink,2);g.lineWidth=1;for(let i=-1;i<2;i++){g.beginPath();g.moveTo(-10,14+i*7);g.quadraticCurveTo(0,17+i*7,10,14+i*7);g.stroke()}rr(g,-6,-2,12,4,1);fs(g,ink,null);rr(g,-6,26,12,4,1);fs(g,ink,null);g.restore()};
const fir=(g,x,y,s,ink,sn)=>{brush(g,[[x,y],[x,y-20*s]],6*s,ink,{n:4});for(let i=0;i<4;i++){const w=(30-i*6)*s,yy=y-(12+i*17)*s;poly(g,[[x-w,yy],[x,yy-28*s],[x+w,yy]]);g.fillStyle=ink;g.fill();poly(g,[[x-w*.55,yy-10*s],[x,yy-28*s],[x+w*.3,yy-16*s],[x-w*.1,yy-15*s]]);g.fillStyle=sn;g.fill()}};
const star=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,q=i%2?r*.32:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};
// 地めん：もように ならない うすい すじ
const ground=(g,W,H,gy,rgb,seed)=>{const R=rng(seed);for(let i=0;i<W/22;i++){const x=R()*W,y=gy+16+R()*R()*(H-gy),l=20+R()*70;brush(g,[[x,y],[x+l/2,y+R()*4-2],[x+l,y+R()*3]],2+R()*4,`rgba(${rgb},${.05+R()*.08})`,{n:7,seed:i})}};
function scn(g,W,H,gy,r,col){const P=PALS[r],R=rng(31+r*7),ink=P.ink;g.lineJoin='round';g.lineCap='round';paper(g,W,H,P.pap);
 if(r===0){if(col){band(g,W,0,gy,'#8fd0ea','#fbeec2');band(g,W,gy-10,H,'#b9dc7c','#d9e8a4')}
  sunDisc(g,W*.68,gy-150,46,col?'#ee5f35':'rgba(70,62,52,.42)');for(let i=0;i<4;i++)cloud(g,W*(.06+i*.27),gy-190+R()*60,.8+R()*.4,col?'rgba(255,255,255,.95)':'rgba(60,52,44,.26)');
  ridge(g,W,gy-50,56,3,'40,34,30',.3,70);hill(g,W,gy-36,16,.013,1,col?'#7fbf62':'rgba(92,82,68,.42)',gy+14);
  [[.12,-30,.62],[.42,-34,.5],[.88,-28,.72],[.63,-18,.95],[.24,-10,1.1]].forEach(([x,y,s],i)=>windmill(g,W*x,gy+y,s,.3+i*.5,col));
  hill(g,W,gy-4,7,.017,2,col?'#94cc68':'#d8caa8',gy+20);brush(g,[[-20,gy+4],[W*.3,gy-2],[W*.7,gy+6],[W+30,gy]],7,'rgba(30,25,22,.6)',{dry:12,seed:3,n:50});
  for(let i=0;i<W/11;i++){const x=R()*W,h=7+R()*13;brush(g,[[x,gy+6],[x+3,gy-h*.5],[x+8,gy-h]],2.6,col?'rgba(52,110,46,.85)':'rgba(30,25,22,.6)',{n:4,seed:i})}ground(g,W,H,gy,'60,50,30',5);
  if(col)for(let i=0;i<W/14;i++){const x=R()*W,y=gy+20+R()*(H-gy-20);for(let k=0;k<4;k++){circ(g,x+Math.cos(k*1.57)*2.6,y+Math.sin(k*1.57)*2.6,2);g.fillStyle=['#fff','#f7c948','#f08aa0'][i%3];g.fill()}}}
 else if(r===1){if(col){band(g,W,0,gy,'#f6b65c','#fff0c4');band(g,W,gy,H,'#e8d08a','#cfe0b0')}
  for(let i=0;i<W/34;i++){const d=i/(W/34),x=R()*W,w=14+R()*22,al=.1+d*.2;brush(g,[[x,gy+4],[x+R()*8-4,gy*.5],[x+R()*16-8,-20]],w,`rgba(40,36,30,${al})`,{n:12,seed:i})}
  const T=[[.1,54],[.38,40],[.66,62],[.93,46]];T.forEach(([x,w],i)=>{x*=W;brush(g,[[x-6,gy+16],[x,gy*.55],[x+(i%2?14:-10),-30]],u=>w*(1.35-u*.6),col?'#6a4a30':'#4a433a',{n:22,dry:14,seed:i+2,pap:col?'#a87a4c':'#8d8271'});for(const s of[-1,1])brush(g,[[x,gy+4],[x+s*w*.7,gy+10],[x+s*w*1.2,gy+22]],u=>18*(1-u*.8),col?'#6a4a30':'#4a433a',{n:8,seed:i+s+4});brush(g,[[x,gy*.34],[x+(i%2?-46:50),gy*.24],[x+(i%2?-96:104),gy*.2]],u=>15*(1-u*.75),col?'#6a4a30':'#4a433a',{n:10,seed:i});
   clock(g,x+(i%2?4:-3),gy*(.56+i%3*.09),w*.44,1+i*1.3,2.5+i*2,'#1c1a17',col?'#fff1cc':'#ddd5c0')});
  for(let i=0;i<W/40;i++)gear(g,R()*W,R()*gy*.42,10+R()*17,8+(R()*4|0),'rgba(28,26,23,.75)',col?['#e2b93b','#d98a3a','#3aa08c'][i%3]:'#bdb39c');
  for(let i=0;i<W/6;i++){const x=R()*W,y=R()*R()*gy*.34-6;splat(g,x,y,8+R()*11,col?['rgba(238,140,47,.85)','rgba(226,185,59,.85)','rgba(198,90,51,.8)'][i%3]:`rgba(40,37,32,${.25+R()*.4})`,i+3)}
  band(g,W,gy-70,gy+16,'rgba(230,224,207,0)',col?'rgba(255,240,196,.8)':'rgba(230,224,207,.85)','source-over');ground(g,W,H,gy,'50,44,34',6)}
 else if(r===2){if(col){band(g,W,0,gy-60,'#6fc0e8','#e6f6f2');band(g,W,gy,H,'#f8e4a8','#fdeec4')}
  for(let i=0;i<5;i++)cloud(g,W*(.02+i*.24),30+R()*70,.9+R()*.6,col?'rgba(255,255,255,.95)':'rgba(40,48,54,.24)');sunDisc(g,W*.18,gy-160,30,col?'#f7b733':'rgba(60,66,72,.35)');
  const sea=gy-74;g.fillStyle=col?'#3a93c8':'#9aa3a6';g.fillRect(0,sea,W,80);for(let i=0;i<W/9;i++){const x=R()*W,y=sea+6+R()*60;brush(g,[[x,y],[x+12,y-3],[x+28,y]],2.4,col?'rgba(255,255,255,.6)':'rgba(255,255,255,.45)',{n:5,seed:i})}
  // くじらの ほね
  const bx=W*.66,bc=col?'#fffdf2':'#f1ede0';for(let i=0;i<7;i++){const x=bx-82+i*28,h=112-Math.abs(i-2.5)*13;for(const[w,c]of[[13,ink],[8.6,bc]])brush(g,[[x,gy+2],[x+14,gy-h*.6],[x+44,gy-h]],u=>w*(1-u*.45),c,{n:10,seed:i+1,rough:.03})}for(const[w,c]of[[17,ink],[12,bc]])brush(g,[[bx-96,gy-38],[bx-20,gy-124],[bx+90,gy-112],[bx+158,gy-52]],w,c,{n:22,seed:3,rough:.04});g.save();g.translate(bx-112,gy-24);g.beginPath();g.moveTo(-54,18);g.quadraticCurveTo(-60,-22,-8,-36);g.quadraticCurveTo(40,-32,34,14);g.quadraticCurveTo(-10,24,-54,18);fs(g,bc,ink,3);circ(g,2,-10,9);fs(g,ink,null);g.restore();
  // なみ
  for(let i=0;i<W/54;i++){const x=i*54+R()*20-10,s=.7+R()*.6,c=col?['#2f7fb8','#2768a4'][i%2]:'#5a666c';brush(g,[[x-34*s,gy+4],[x-8*s,gy-34*s],[x+24*s,gy-42*s],[x+32*s,gy-24*s],[x+20*s,gy-20*s]],u=>17*s*(1-u*.62),c,{n:16,seed:i+2,dry:5,pap:'#eef4f4'});for(let k=0;k<4;k++){circ(g,x+(16+k*7)*s,gy-(46-k*7)*s,(3.4-k*.4)*s);fs(g,'#fff',c,1)}}
  brush(g,[[-20,gy+6],[W*.4,gy+1],[W+30,gy+7]],15,col?'#fffaf0':'#f3f3ec',{n:40,seed:5});ground(g,W,H,gy,'70,70,60',7);for(let i=0;i<W/40;i++){const x=R()*W,y=gy+30+R()*(H-gy-30);circ(g,x,y,3+R()*3);fs(g,col?['#f3b9a4','#fff6e0'][i%2]:'#cfcfc4','rgba(30,30,34,.5)',1.2)}}
 else if(r===3){if(col){band(g,W,0,gy,'#f7a48a','#ffe2b0');band(g,W,gy,H,'#f3c8a0','#f6dcc0')}
  const C=i=>col?{wall:['#fbe8c8','#f6d2b8','#f0dce0'][i%3],roof:['#c4402e','#8f3a5c','#d9772e'][i%3],win:'#ffd866'}:{wall:'#dccdb2',roof:'#5e544a',win:'#8a7d6a'};
  let i=0;for(let x=10;x<W+40;x+=58+R()*16,i++)house(g,x,gy+3,46+R()*16,58+R()*66,(R()-.5)*.22,ink,C(i));
  g.save();g.translate(0,0);g.scale(1,-1);for(let x=34;x<W+40;x+=70+R()*22,i++)house(g,x,3,44+R()*16,18+R()*42,(R()-.5)*.2,ink,C(i));g.restore();
  for(let j=0;j<3;j++){const y0=gy*(.42+j*.1);g.strokeStyle=ink;g.lineWidth=1.8;for(let x=-40+j*50;x<W;x+=170){g.beginPath();g.moveTo(x,y0);g.quadraticCurveTo(x+85,y0+40,x+170,y0-4);g.stroke();for(let k=1;k<5;k++){const u=k/5,xx=x+170*u,yy=(1-u)*(1-u)*y0+2*u*(1-u)*(y0+40)+u*u*(y0-4);if(col)wash(g,xx,yy+12,26,26,'#ffd27a',.5,'screen');lantern(g,xx,yy+2,.72,ink,col?['#e0452f','#f5b13a','#f08aa0'][(k+j)%3]:'#cbbda2')}}}
  brush(g,[[-20,gy+5],[W*.5,gy+1],[W+30,gy+6]],8,'rgba(31,22,20,.75)',{n:40,dry:12,seed:4,pap:P.pap});ground(g,W,H,gy,'70,40,30',8)}
 else if(r===4){g.fillStyle=col?'#1c2150':'#17161e';g.fillRect(0,0,W,gy+20);band(g,W,0,gy+10,'rgba(8,8,14,.6)',col?'rgba(120,110,200,.55)':'rgba(92,94,112,.6)','source-over');
  if(col)for(let i=0;i<5;i++)for(let k=0;k<9;k++){const x=W*(.02+i*.2)+k*13,y=gy*.36+Math.sin(k*.5+i)*18;const q=g.createLinearGradient(0,y-70,0,y+46);const c=['110,240,190','130,200,255','200,140,255'][i%3];q.addColorStop(0,`rgba(${c},0)`);q.addColorStop(.75,`rgba(${c},.34)`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(x,y-70,12,116)}
  for(let i=0;i<W/7;i++){const s=.8+R()*R()*2.6;s>2.4?star(g,R()*W,R()*gy*.75,s*2.4,col?'#ffe58a':'#eceae2'):(circ(g,R()*W,R()*gy*.8,s*.7),g.fillStyle='rgba(255,255,255,.8)',g.fill())}
  sunDisc(g,W*.24,gy*.3,30,col?'#ffeeb0':'#dcd9cf');ridge(g,W,gy-34,86,21,'176,182,206',.42,90);ridge(g,W,gy-6,44,5,'222,226,238',.66,50);
  for(let i=0;i<W/46;i++)fir(g,R()*W,gy+4,.6+R()*.7,col?'#24405a':'#1d1c26','#eef1f8');
  g.fillStyle=P.pap;g.beginPath();g.moveTo(-5,H);for(let x=-5;x<=W+5;x+=8)g.lineTo(x,gy+3+Math.sin(x*.03)*3);g.lineTo(W+5,H);g.fill();if(col)band(g,W,gy,H,'#dfe6ff','#cfc6f0');ground(g,W,H,gy,'60,66,100',9)}
 else{g.fillStyle=col?'#241f4e':'#15131f';g.fillRect(0,0,W,H);band(g,W,0,gy,'rgba(6,5,12,.7)',col?'rgba(150,90,190,.6)':'rgba(74,68,104,.7)','source-over');
  for(let i=0;i<W/9;i++){circ(g,R()*W,R()*gy*.8,.5+R()*1.1);g.fillStyle=col?'rgba(255,240,180,.95)':'rgba(200,196,220,.4)';g.fill()}
  const mx=W*.3,my=gy*.34;g.beginPath();g.arc(mx,my,52,.35*Math.PI,1.55*Math.PI);g.arc(mx+22,my-8,46,1.42*Math.PI,.48*Math.PI,true);g.closePath();fs(g,col?'#ffe27a':'#cfcadc',null);
  const cs=(x,s,c)=>{g.save();g.translate(x,gy+6);g.scale(s,s);g.fillStyle=c;for(const[dx,w,h]of[[-74,30,120],[-40,26,170],[0,44,214],[42,28,158],[78,30,112]]){g.fillRect(dx-w/2,-h,w,h);poly(g,[[dx-w*.72,-h],[dx,-h-w*1.7],[dx+w*.72,-h]]);g.fill()}g.fillRect(-90,-62,184,64);for(let i=0;i<12;i++)g.fillRect(-90+i*15.6,-70,8,10);g.fillStyle=col?'#ffd866':'#d0453a';for(const[x2,y]of[[-74,-98],[-40,-140],[0,-176],[0,-138],[42,-128],[78,-88],[-20,-40],[24,-40]]){rr(g,x2-4,y,8,14,4);g.fill()}g.restore()};
  cs(W*.72,.62,col?'#4a3f86':'#2f2a42');cs(W*.44,1,col?'#332a68':'#1b1826');for(let i=0;i<4;i++){const x=W*(.06+i*.3),y=gy*(.5+i%2*.14);poly(g,[[x-30,y],[x+30,y],[x+12,y+20],[x-4,y+30],[x-18,y+16]]);fs(g,col?'#4a3f86':'#2a263a','#0a0912',2)}
  g.fillStyle=col?'#3a3272':'#2b2740';g.fillRect(0,gy,W,H-gy);band(g,W,gy,H,'rgba(130,120,170,.28)','rgba(8,6,16,.5)','source-over');g.strokeStyle='rgba(190,182,226,.16)';g.lineWidth=1.6;const vx=W/2;for(let i=-14;i<15;i++){g.beginPath();g.moveTo(vx+i*42,gy);g.lineTo(vx+i*110,H);g.stroke()}for(let j=1;j<9;j++){const y=gy+(H-gy)*Math.pow(j/9,1.6);g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}brush(g,[[-20,gy+2],[W*.5,gy],[W+30,gy+3]],6,'#0a0912',{n:40,seed:4})}
}
// うごく 空気（雨は ない：見やすさを じゃましない）
function weather(g,H,r,t,l,gy){ if(l&&r<4&&r!==0)return;
 if(r===0){if(!l)return;g.fillStyle='rgba(120,104,70,.5)';for(let i=0;i<9;i++){const u=(t*.16+i*.113)%1,x=u*440-20,y=gy*.5+(i*97)%(H-gy*.5)+Math.sin(t*2+i)*14;ell(g,x,y,4,1.8,t*2+i);g.fill()}}
 else if(r===1){g.fillStyle='rgba(120,92,50,.55)';for(let i=0;i<9;i++){const x=(i*71+Math.sin(t+i)*26)%400,y=(i*113+t*34)%(H+20);ell(g,x,y,5,2.4,Math.sin(t*1.6+i)*1.4);g.fill()}}
 else if(r===3){for(let i=0;i<8;i++){const x=(i*61+Math.sin(t*.5+i)*18)%390,y=H-((i*131+t*22)%(H+20));circ(g,x,y,2+i%3*.7);g.fillStyle='rgba(224,120,60,.5)';g.fill()}}
 else if(r===4){g.fillStyle=l?'rgba(255,255,255,.9)':'rgba(255,255,255,.7)';for(let i=l?1:0;i<44;i+=2){const x=(i*71+Math.sin(t*.7+i)*22+t*9)%400,y=(i*113+t*(26+i%4*14))%(H+10);circ(g,x,y,l?1.3+i%3*.7:1+i%2*.5);g.fill()}}
 else if(r===5&&!l){g.fillStyle='rgba(190,170,240,.4)';for(let i=0;i<14;i++){const x=(i*61+Math.sin(t*.6+i)*20)%390,y=H-((i*131+t*18)%(H+20));circ(g,x,y,1.4+i%3*.6);g.fill()}}}
