// 2. すみしぶき：和紙の上の 一対一。むきを 見きって はらう。
'use strict';
DEFS[2]=()=>{
const F='Sumi',INK='#1b1714',PAP='#eee4cd',RED='#c73420';
/* --- 筆 --- */
const curve=(P,n=26)=>{const o=[];const L=P.length-1;for(let i=0;i<=n;i++){const u=i/n*L,k=Math.min(L-1,u|0),f=u-k,a=P[Math.max(0,k-1)],b=P[k],c=P[k+1],d=P[Math.min(L,k+2)];o.push([0,1].map(q=>.5*(2*b[q]+(c[q]-a[q])*f+(2*a[q]-5*b[q]+4*c[q]-d[q])*f*f+(3*b[q]-a[q]-3*c[q]+d[q])*f*f*f)))}return o};
// 太さ w(u) の ひと筆。dry=かすれ（紙色の すじ）
function brush(g,P,wf,col,o={}){
  const n=o.n||26,S=curve(P,n),R=rng(o.seed||5),W=typeof wf==='function'?wf:u=>wf*Math.pow(Math.sin(clamp(u*.92+.08)*Math.PI),.45);
  const e=o.to===undefined?n:Math.max(1,Math.round(n*o.to));const l=[],r=[];
  for(let i=0;i<=e;i++){const a=S[Math.max(0,i-1)],b=S[Math.min(n,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=hyp(dx,dy)||1,w=W(i/n)*(1+(R()-.5)*(o.rough===undefined?.16:o.rough))/2;l.push([S[i][0]-dy/d*w,S[i][1]+dx/d*w]);r.push([S[i][0]+dy/d*w,S[i][1]-dx/d*w])}
  g.fillStyle=col;g.beginPath();g.moveTo(...l[0]);for(let i=1;i<=e;i++)g.lineTo(...l[i]);for(let i=e;i>=0;i--)g.lineTo(...r[i]);g.closePath();g.fill();
  if(o.dry){g.strokeStyle=o.pap||PAP;g.lineCap='round';for(let k=0;k<o.dry;k++){const v=(R()*1.7-.85),s=.25+R()*.55;g.lineWidth=.5+R()*1.5;g.globalAlpha=.5+R()*.5;g.beginPath();let f=1;for(let i=Math.round(s*n);i<=e;i++){const t=(v+1)/2;if(R()<.1){f=1;continue}const x=lerp(l[i][0],r[i][0],t),y=lerp(l[i][1],r[i][1],t);g[f?'moveTo':'lineTo'](x,y);f=0}g.stroke()}g.globalAlpha=1}
}
const splat=(g,x,y,s,col,seed=1,ang=null)=>{const R=rng(seed*7919+3);g.fillStyle=col;const m=9+R()*6|0;g.beginPath();for(let i=0;i<=28;i++){const a=i/28*TAU,q=s*(.55+.2*Math.sin(a*m)+R()*.24);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill();
  for(let i=0;i<26;i++){const a=ang===null?R()*TAU:ang+(R()-.5)*1.1,d=s*(.7+R()*R()*3.4),q=s*.16*(1-d/(s*4.6))*(.4+R());ell(g,x+Math.cos(a)*d,y+Math.sin(a)*d,q*(1+R()*1.3),q,a);g.fill()}};
/* --- 紙と けしき（先に かいておく） --- */
function paper(g,H,base){g.fillStyle=base;g.fillRect(0,0,390,H);const R=rng(9);for(let i=0;i<900;i++){g.fillStyle=R()<.5?'rgba(120,96,60,.05)':'rgba(255,255,255,.07)';circ(g,R()*390,R()*H,R()*2.2);g.fill()}g.lineWidth=.6;for(let i=0;i<170;i++){g.strokeStyle=R()<.5?'rgba(110,84,50,.13)':'rgba(255,255,255,.2)';const x=R()*390,y=R()*H,a=R()*TAU;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*12+R()*8,y+Math.sin(a)*12,x+Math.cos(a+.6)*26,y+Math.sin(a+.6)*26);g.stroke()}}
function ridge(g,y,amp,seed,rgb,al,fall){const R=rng(seed),p=[R()*9,R()*9,R()*9];const f=x=>y-Math.abs(Math.sin(x*.011+p[0]))*amp-Math.sin(x*.031+p[1])*amp*.22-Math.sin(x*.093+p[2])*amp*.07;const q=g.createLinearGradient(0,y-amp,0,y+fall);q.addColorStop(0,`rgba(${rgb},${al})`);q.addColorStop(.45,`rgba(${rgb},${al*.4})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.beginPath();g.moveTo(-5,y+fall);for(let x=-5;x<=395;x+=4)g.lineTo(x,f(x)+(R()-.5)*1.6);g.lineTo(395,y+fall);g.fill()}
const sunDisc=(g,x,y,r,col)=>{const R=rng(4);g.fillStyle=col;g.beginPath();for(let i=0;i<=70;i++){const a=i/70*TAU,q=r*(1+(R()-.5)*.016);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill();g.save();g.clip();g.strokeStyle='rgba(238,228,205,.16)';for(let i=0;i<46;i++){g.lineWidth=.5+R()*2.4;const yy=y-r+R()*2*r;g.beginPath();g.moveTo(x-r,yy);g.quadraticCurveTo(x,yy+R()*10-5,x+r*(R()*1.6-.6),yy+R()*6-3);g.stroke()}g.restore()};
const SC=[
 (g,H,gy)=>{paper(g,H,PAP);sunDisc(g,262,gy-210,88,RED);ridge(g,gy-70,92,3,'40,34,30',.42,90);ridge(g,gy-26,46,8,'30,26,22',.6,70);brush(g,[[-20,gy+10],[120,gy+4],[260,gy+12],[420,gy+5]],22,'rgba(30,25,22,.82)',{dry:26,seed:3,n:50});g.fillStyle='rgba(30,25,22,.10)';for(let i=0;i<7;i++){ell(g,60+i*52,gy+46+i%3*26,60,3);g.fill()}},
 (g,H,gy)=>{paper(g,H,'#e4dfcf');const R=rng(12);for(let i=0;i<13;i++){const x=R()*390,w=9+R()*17,al=.09+(i/13)*.34;let y=gy+20;const top=-20;while(y>top){const h=62+R()*50;g.fillStyle=`rgba(34,34,32,${al})`;g.beginPath();g.moveTo(x-w/2,y);g.quadraticCurveTo(x-w*.42,y-h/2,x-w/2,y-h+3);g.lineTo(x+w/2,y-h+3);g.quadraticCurveTo(x+w*.42,y-h/2,x+w/2,y);g.fill();y-=h}
   for(let k=0;k<4;k++){const yy=R()*(gy-90),s=R()<.5?-1:1;for(let m=0;m<3;m++)brush(g,[[x+s*w/2,yy],[x+s*(24+m*8),yy+8+m*9],[x+s*(52+m*5),yy+30+m*13]],u=>9*Math.sin(clamp(u)*Math.PI),`rgba(30,30,28,${al+.1})`,{n:10,seed:i*9+k+m})}}
   const q=g.createLinearGradient(0,gy-120,0,gy+40);q.addColorStop(0,'rgba(228,223,207,0)');q.addColorStop(1,'rgba(228,223,207,.95)');g.fillStyle=q;g.fillRect(0,gy-120,390,160);brush(g,[[-20,gy+6],[150,gy+14],[290,gy+4],[420,gy+12]],26,'rgba(28,28,26,.8)',{dry:30,seed:6,n:50,pap:'#e4dfcf'})},
 (g,H,gy)=>{paper(g,H,'#16151c');const q=g.createLinearGradient(0,0,0,gy);q.addColorStop(0,'rgba(8,8,12,.7)');q.addColorStop(1,'rgba(70,72,92,.5)');g.fillStyle=q;g.fillRect(0,0,390,gy+20);sunDisc(g,118,gy-262,62,'#e9e6da');ridge(g,gy-60,120,21,'170,176,196',.34,110);ridge(g,gy-14,60,5,'215,218,230',.5,60);g.fillStyle='#dcdde4';g.beginPath();g.moveTo(-5,H+5);g.lineTo(-5,gy+4);for(let x=0;x<=395;x+=8)g.lineTo(x,gy+3+Math.sin(x*.03)*4+Math.sin(x*.09)*1.6);g.lineTo(395,H+5);g.fill();const s=g.createLinearGradient(0,gy,0,H);s.addColorStop(0,'rgba(60,62,84,.05)');s.addColorStop(1,'rgba(24,24,38,.92)');g.fillStyle=s;g.fillRect(0,gy,390,H-gy)},
 // あらいそ：大なみと うすい 日
 (g,H,gy)=>{paper(g,H,'#e6e2d2');sunDisc(g,120,gy-230,60,'#d9785f');ridge(g,gy-66,70,14,'44,58,72',.35,80);
   for(let k=0;k<3;k++){const y=gy-64+k*24,al=.3+k*.2;g.fillStyle=`rgba(38,56,74,${al})`;g.beginPath();g.moveTo(-10,gy+20);for(let x=-10;x<=400;x+=5)g.lineTo(x,y-Math.abs(Math.sin(x*.017+k*1.9))*(26-k*4));g.lineTo(400,gy+20);g.fill()}
   const R=rng(8);for(const[x0,s]of[[330,1],[40,.7]]){for(let i=0;i<9;i++){const a=-2.6+i*.24;brush(g,[[x0,gy-20],[x0-50*s+i*7,gy-120*s-i*5],[x0+Math.cos(a)*118*s,gy-70*s+Math.sin(a)*92*s]],u=>20*(1-u*.7)*s,i%3?'rgba(34,50,68,.8)':'rgba(245,243,234,.9)',{n:14,seed:i+3,dry:3})}for(let i=0;i<40;i++){circ(g,x0-110*s+R()*120*s,gy-170*s+R()*70*s,1+R()*4);g.fillStyle=R()<.5?'rgba(250,248,240,.95)':'rgba(34,50,68,.6)';g.fill()}}
   brush(g,[[-20,gy+10],[120,gy+3],[260,gy+13],[420,gy+6]],26,'rgba(30,30,32,.86)',{dry:30,seed:5,n:50,pap:'#e6e2d2'});const q=g.createLinearGradient(0,gy+20,0,H);q.addColorStop(0,'rgba(60,80,98,.10)');q.addColorStop(1,'rgba(38,56,74,.42)');g.fillStyle=q;g.fillRect(0,gy+20,390,H-gy)},
 // 夕ぐれの とりい
 (g,H,gy)=>{paper(g,H,'#d9b99a');const q=g.createLinearGradient(0,0,0,gy);q.addColorStop(0,'rgba(74,42,58,.75)');q.addColorStop(1,'rgba(226,150,98,.25)');g.fillStyle=q;g.fillRect(0,0,390,gy+20);ridge(g,gy-40,120,17,'52,30,40',.5,90);
   for(const[x,s,al]of[[195,.55,.55],[195,.8,.8],[195,1.16,1]]){const w=130*s,h=235*s,c=`rgba(${al<.6?'120,48,44':al<1?'150,46,36':'186,44,28'},${al})`;for(const k of[-1,1])brush(g,[[x+k*w*.8,gy+6],[x+k*w*.74,gy-h*.5],[x+k*w*.68,gy-h]],u=>17*s*(1+(1-u)*.2),c,{n:18,seed:3+k,rough:.06});brush(g,[[x-w*1.2,gy-h-12*s],[x,gy-h+3*s],[x+w*1.2,gy-h-12*s]],u=>24*s,c,{n:26,seed:9,rough:.06});brush(g,[[x-w*1.22,gy-h-24*s],[x,gy-h-9*s],[x+w*1.22,gy-h-24*s]],u=>10*s,`rgba(30,20,24,${al})`,{n:26,seed:2,rough:.06});brush(g,[[x-w*.95,gy-h*.78],[x+w*.95,gy-h*.78]],u=>12*s,c,{n:14,seed:6,rough:.05})}
   brush(g,[[-20,gy+8],[140,gy+3],[270,gy+12],[420,gy+5]],24,'rgba(36,22,26,.88)',{dry:26,seed:4,n:50,pap:'#d9b99a'});const s=g.createLinearGradient(0,gy+14,0,H);s.addColorStop(0,'rgba(60,34,40,.12)');s.addColorStop(1,'rgba(40,22,32,.62)');g.fillStyle=s;g.fillRect(0,gy+14,390,H-gy)}
];
/* --- さぎ（足もとが 原点・右むき）。c={ink,wh,red} --- */
function sagi(g,p,t,c){
  const cr=p.cr||0,ln=p.ln||0,br=Math.sin(t*1.7)*1.6,hy=-66+cr*24,wind=p.wind||0;
  g.save();g.lineCap='round';g.lineJoin='round';
  // 足
  const leg=(fx,hx,kn)=>{g.strokeStyle=c.ink;g.lineWidth=4;g.beginPath();g.moveTo(hx,hy);g.lineTo((hx+fx)/2+kn,hy*.48);g.lineTo(fx,-2);g.stroke();g.lineWidth=2.6;g.beginPath();g.moveTo(fx-7,0);g.lineTo(fx+13,0);g.moveTo(fx,-2);g.lineTo(fx+10,-5);g.stroke()};
  const st=p.st||0;leg(-9-st*30,-5,-7-st*4);leg(9+st*26,5,-5+st*7);
  g.translate(0,hy);g.rotate(ln);
  // 赤い おび
  const sw=k=>Math.sin(t*3.4+k)*(5+wind*7);brush(g,[[-6,-30],[-34,-26+sw(0)],[-62-wind*12,-18+sw(1)],[-88-wind*26,-24+sw(2.2)]],u=>9*(1-u*.55),c.red,{n:14,seed:2});brush(g,[[-6,-28],[-26,-14+sw(1)],[-48-wind*14,-4+sw(2)],[-66-wind*26,-6+sw(3)]],u=>7*(1-u*.6),c.red,{n:12,seed:8});
  // 体（白い 羽）と みの
  g.beginPath();g.moveTo(-20,8);g.bezierCurveTo(-34,-22,-18,-60,8,-66);g.bezierCurveTo(26,-60,26,-14,12,6);g.closePath();g.fillStyle=c.wh;g.fill();g.strokeStyle=c.ink;g.lineWidth=2;g.stroke();
  // 首
  const hd=[25+ln*8,-120+br+cr*10];
  brush(g,[[6,-52],[20,-74],[4,-96],[hd[0]-4,hd[1]+4]],u=>17-u*5,c.ink,{n:18,rough:.05});brush(g,[[6,-52],[20,-74],[4,-96],[hd[0]-4,hd[1]+4]],u=>13.4-u*4.4,c.wh,{n:18,rough:0});
  // みの：わらの 筆すじ
  for(let i=0;i<17;i++){const u=i/16,x0=lerp(-13,17,u),x1=lerp(-39,27,u)-wind*9+Math.sin(t*2.2+i)*1.8;brush(g,[[lerp(-2,9,u),-68],[x0,-44],[x1,-4+Math.sin(i*2.3)*8+cr*4]],w=>4+w*5*(1-w*.55),i%4===3?c.mid:c.ink,{n:7,seed:i+1,rough:.3})}
  // 冠羽
  for(let k=0;k<2;k++)brush(g,[[hd[0]-7,hd[1]-3],[hd[0]-26-wind*8,hd[1]+2+k*7+Math.sin(t*2.6+k)*3],[hd[0]-48-wind*16,hd[1]+15+k*10+Math.sin(t*2.6+k+1)*6]],u=>3.8*(1-u*.8),c.ink,{n:9,rough:.05});
  // 頭と くちばし
  g.save();g.translate(hd[0],hd[1]);g.rotate(-ln*.7+(p.hd||0));ell(g,0,0,12,10);g.fillStyle=c.wh;g.fill();g.strokeStyle=c.ink;g.lineWidth=2;g.stroke();
  g.beginPath();g.moveTo(8,-5);g.quadraticCurveTo(30,-3,56,5);g.quadraticCurveTo(28,7,8,6);g.closePath();g.fillStyle=c.ink;g.fill();g.fillStyle=c.red;ell(g,6,-1,5,2.4,-.1);g.fill();
  if(p.shut){g.strokeStyle=c.ink;g.lineWidth=2;g.beginPath();g.moveTo(-1,-1);g.lineTo(7,-1);g.stroke()}else{circ(g,4,-1,2.7);g.fillStyle=c.ey||c.ink;g.fill()}
  // かさ
  g.beginPath();g.moveTo(-37,-2);g.quadraticCurveTo(-13,-17,-1,-29);g.quadraticCurveTo(3,-31,7,-28);g.quadraticCurveTo(19,-16,41,-7);g.quadraticCurveTo(2,-3,-37,-2);g.fillStyle=c.ink;g.fill();g.strokeStyle=c.hat||'rgba(238,228,205,.55)';g.lineWidth=1;for(let i=0;i<9;i++){g.beginPath();g.moveTo(2,-28);g.lineTo(-32+i*8.7,-4-Math.abs(i-4)*.1-i*.4);g.stroke()}g.restore();
  // かたな
  const sa=p.sw===undefined?.55:p.sw,hx=19,hy2=-40;g.save();g.translate(hx,hy2);g.rotate(sa);
  brush(g,[[-26,0],[0,0]],6.5,c.ink,{n:5,rough:.1});g.fillStyle=c.red;g.fillRect(0,-6,4,12);
  if(!p.sheath){g.beginPath();g.moveTo(4,-3.4);g.quadraticCurveTo(58,-7,102,2);g.quadraticCurveTo(56,1.6,4,3);g.closePath();g.fillStyle=c.bl||'#fffdf4';g.fill();g.strokeStyle=c.ink;g.lineWidth=1.7;g.stroke()}else brush(g,[[4,0],[50,-3],[92,4]],7,c.ink,{n:9,rough:.05});
  g.restore();
  // 羽の うで
  brush(g,[[6,-54],[17,-48],[22,-38]],u=>13-u*4,c.ink,{n:8});
  g.restore();
}
const HERO={ink:INK,wh:'#fbf7ea',red:RED,mid:'#5a4d40'},HNIGHT={ink:'#0c0b10',wh:'#ffffff',red:'#e0402a',mid:'#4a4757',hat:'rgba(255,255,255,.6)',bl:'#fff'},KAGE={ink:'#08070b',wh:'#25232c',red:'#6b5fa8',mid:'#332f3e',ey:'#ff5038',hat:'rgba(190,190,220,.4)',bl:'#cfd0e4'},INV={ink:'#f4eede',wh:'#0e0c0b',red:'#e0402a',mid:'#bdb5a4',hat:'#0e0c0b',bl:'#f4eede',ey:'#e0402a'};
/* --- やみガラス（左むきに するため 右むきで かいて 反転） --- */
function karasu(g,p,t,c){const ln=p.ln||0,cr=p.cr||0,ink=c.ink;g.save();g.lineCap='round';g.strokeStyle=ink;
  for(const s of[-1,1]){g.lineWidth=5;g.beginPath();g.moveTo(s*9,-50+cr*16);g.lineTo(s*15-4,-24);g.lineTo(s*14,-2);g.stroke();g.lineWidth=3;for(const a of[-9,3,13]){g.beginPath();g.moveTo(s*14,-3);g.lineTo(s*14+a,0);g.stroke()}}
  g.translate(0,-54+cr*18);g.rotate(ln);const f=p.wing||0;
  // つばさの マント
  for(const s of[-1,1])for(let i=0;i<11;i++){const u=i/10,fl=Math.sin(t*2+i*.6)*3,a=lerp(1.95,.6,u)+(s<0?0:.1)-f*lerp(2.5,1.2,u),L=lerp(74,96,Math.sin(u*2.4))+f*34;const dx=Math.cos(a)*L*(s<0?-1:.72),dy=Math.sin(a)*L*.86;brush(g,[[s*5,-58],[s*5+dx*.5,-58+dy*.42],[s*5+dx+fl,-52+dy]],w=>7+Math.sin(w*3)*10,i%4===2?c.mid:ink,{n:8,seed:i+20,rough:.35})}
  ell(g,2,-40,27,38,.1);g.fillStyle=ink;g.fill();
  const hx=17,hy=-94+Math.sin(t*1.9)*1.5;brush(g,[[2,-62],[9,-78],[hx,hy]],w=>34-w*8,ink,{n:8});
  g.save();g.translate(hx,hy);g.rotate(-ln*.6);ell(g,0,0,20,17);g.fillStyle=ink;g.fill();for(let k=0;k<5;k++)brush(g,[[-8,-6],[-20-k*2,-10-k*6+Math.sin(t*3+k)*2],[-33+k*5,-12-k*8]],w=>8*(1-w),ink,{n:6,seed:k});
  g.beginPath();g.moveTo(10,-11);g.quadraticCurveTo(38,-15,62,8);g.quadraticCurveTo(38,3,12,10);g.closePath();g.fillStyle=ink;g.fill();g.strokeStyle=c.pap;g.lineWidth=1.3;g.beginPath();g.moveTo(14,2);g.quadraticCurveTo(38,-2,58,7);g.stroke();
  g.fillStyle=c.red;g.beginPath();g.moveTo(-1,-6);g.quadraticCurveTo(9,-9,13,-2);g.quadraticCurveTo(5,1,-1,-6);g.fill();circ(g,7,-4.5,1.7);g.fillStyle=c.pap;g.fill();g.restore();
  const sa=p.sw===undefined?.2:p.sw;for(const[ox,oy,a]of[[26,-44,sa],[14,-36,sa+.55]]){g.save();g.translate(ox,oy);g.rotate(a);brush(g,[[-14,0],[2,0]],6,ink,{n:4});g.beginPath();g.moveTo(2,-3);g.quadraticCurveTo(34,-13,64,-2);g.quadraticCurveTo(34,-3,2,3);g.fillStyle=c.bl;g.fill();g.strokeStyle=ink;g.lineWidth=1.6;g.stroke();g.restore()}
  g.restore()}
/* --- 大ガマ --- */
function gama(g,p,t,c){const br=1+Math.sin(t*1.5)*.025,ln=p.ln||0,ink=c.ink;g.save();g.rotate(ln*.4);g.scale(1/br*1.02,br);
  const wash=c.wash||'#8d8674';
  for(const s of[-1,1]){brush(g,[[s*46,-34],[s*86,-44],[s*88,-10],[s*58,-4]],w=>30-w*10,ink,{n:14,seed:4,dry:7,pap:wash});for(let k=0;k<3;k++)brush(g,[[s*62,-5],[s*(66+k*12),-2],[s*(74+k*15),0]],7,ink,{n:5})}
  g.beginPath();g.moveTo(-70,-8);g.bezierCurveTo(-98,-64,-74,-128,-28,-148);g.bezierCurveTo(4,-160,52,-154,72,-120);g.bezierCurveTo(96,-74,92,-26,70,-6);g.quadraticCurveTo(0,8,-70,-8);g.fillStyle=wash;g.fill();g.strokeStyle=ink;g.lineWidth=5;g.stroke();
  g.save();g.clip();for(let i=0;i<9;i++)brush(g,[[-90+i*8,-150+i*4],[-80+i*5,-80],[-72+i*4,0]],w=>16*(1-w*.3),`rgba(27,23,20,${.32-i*.03})`,{n:9,seed:i+2});const R=rng(33);for(let i=0;i<34;i++){const x=-80+R()*110,y=-146+R()*92,r=2+R()*7;circ(g,x,y,r);g.fillStyle='rgba(27,23,20,.55)';g.fill();circ(g,x-1,y-1,r*.4);g.fillStyle=wash;g.fill()}
  g.fillStyle=c.bel||'#d8cfb6';ell(g,34,-34,52,42);g.fill();g.restore();
  // 口と 目
  brush(g,[[-22,-92],[16,-78],[56,-84],[86,-100]],w=>7*Math.sin(w*2.6+.4),ink,{n:18});
  for(const[x,y]of[[8,-148],[54,-142]]){circ(g,x,y,18);g.fillStyle=wash;g.fill();g.strokeStyle=ink;g.lineWidth=4;g.stroke();circ(g,x+3,y+1,10);g.fillStyle='#f4e7b4';g.fill();rr(g,x-5+p.look*3,y-2,17,5,2.5);g.fillStyle=ink;g.fill();brush(g,[[x-19,y-12],[x+2,y-14],[x+20,y-3]],8,ink,{n:8,seed:3})}
  circ(g,72,-108,2);g.fillStyle=ink;g.fill();
  brush(g,[[-64,-62],[0,-50],[60,-56],[92,-66]],w=>15,c.red,{n:16,seed:7,rough:.1});
  // 大なた
  const sa=p.sw===undefined?-.5:p.sw;g.save();g.translate(66,-58);g.rotate(sa);brush(g,[[-30,0],[34,0]],9,ink,{n:8});g.beginPath();g.moveTo(30,-20);g.lineTo(112,-32);g.quadraticCurveTo(122,-4,110,14);g.lineTo(32,8);g.closePath();g.fillStyle=c.bl;g.fill();g.strokeStyle=ink;g.lineWidth=3;g.stroke();g.lineWidth=1.2;g.beginPath();g.moveTo(36,2);g.lineTo(110,7);g.stroke();circ(g,100,-20,4);g.fillStyle=ink;g.fill();g.restore();
  brush(g,[[28,-44],[52,-40],[68,-56]],w=>24-w*7,ink,{n:9});g.restore()}
/* --- 大ばさみの カニ --- */
function kani(g,p,t,c){const ink=c.ink,ln=p.ln||0,by=-52+(p.cr||0)*14+Math.sin(t*2)*1.5;g.save();g.lineCap=g.lineJoin='round';
  for(const s of[-1,1])for(let i=0;i<4;i++){const a=Math.sin(t*3+i)*2;brush(g,[[s*(26+i*9),by+12],[s*(58+i*13),by-12+i*9+a],[s*(62+i*15),-2]],u=>11*(1-u*.7),ink,{n:9,seed:i+3})}
  g.translate(0,by);g.rotate(ln*.5);
  g.beginPath();g.moveTo(-66,2);g.bezierCurveTo(-62,-44,-30,-54,0,-54);g.bezierCurveTo(34,-54,64,-42,68,2);g.bezierCurveTo(50,34,-46,34,-66,2);g.fillStyle=c.shell;g.fill();g.save();g.clip();for(let i=0;i<8;i++)brush(g,[[-70+i*4,-50+i*9],[-10,-44+i*10],[62,-52+i*11]],u=>9*(1-u*.4),`rgba(40,16,14,${.34-i*.03})`,{n:12,seed:i+2});g.restore();g.lineWidth=4.5;g.strokeStyle=ink;g.stroke();
  brush(g,[[-34,8],[4,18],[44,4]],7,ink,{n:12});for(const[x,s]of[[14,1],[42,.9]]){brush(g,[[x,-46],[x+3,-66]],6,ink,{n:5});circ(g,x+4,-72,12*s);g.fillStyle=c.bl;g.fill();g.lineWidth=3.5;g.strokeStyle=ink;g.stroke();circ(g,x+8,-71,4.5);g.fillStyle=ink;g.fill();brush(g,[[x-9,-86],[x+4,-83],[x+18,-76]],6,ink,{n:6})}
  brush(g,[[-60,-20],[0,-10],[66,-24]],u=>10,c.red,{n:14,seed:7,rough:.1});
  const claw=(x,y,a,k)=>{g.save();g.translate(x,y);g.rotate(a);brush(g,[[0,0],[26,-6],[46,0]],15*k,ink,{n:8});g.translate(44,0);const op=.16+.12*Math.sin(t*5);for(const s of[-1,1]){g.save();g.rotate(s*op);g.beginPath();g.moveTo(-6,0);g.quadraticCurveTo(24,s*34*k,78*k,s*3);g.quadraticCurveTo(34,s*2,-6,0);g.fillStyle=s<0?c.bl:c.shell;g.fill();g.lineWidth=3.2;g.strokeStyle=ink;g.stroke();g.restore()}g.restore()};
  claw(-52,-22,-2.3+Math.sin(t*1.3)*.1,.7);claw(50,-22,(p.sw===undefined?-.5:p.sw)*.8-.1,1.1);g.restore()}
/* --- きつねの めん --- */
function kitsune(g,p,t,c){const ink=c.ink,cr=p.cr||0,ln=p.ln||0,wi=p.wind||0;g.save();g.lineCap=g.lineJoin='round';
  const hy=-60+cr*22,st=p.st||0;for(const[f,h]of[[-10-st*28,-6],[10+st*26,6]]){brush(g,[[h,hy],[(h+f)/2+5,hy*.5],[f,-3]],8,ink,{n:7});brush(g,[[f-6,0],[f+13,0]],5,ink,{n:4})}
  g.translate(0,hy);g.rotate(ln);
  for(let k=0;k<5;k++){const s=Math.sin(t*2+k)*7,a=k*.34;brush(g,[[-8,-10],[-44-k*3-wi*8,-6-k*16+s],[-60+Math.cos(a)*-24,-34-k*25+s*1.6]],u=>5+Math.sin(u*2.9)*19,k%2?c.wh:c.wh2,{n:14,seed:k+2,rough:.16});brush(g,[[-50-k*4,-20-k*18+s],[-60+Math.cos(a)*-24,-34-k*25+s*1.6]],u=>9*(1-u),c.red,{n:6,seed:k})}
  g.beginPath();g.moveTo(-21,10);g.bezierCurveTo(-32,-24,-15,-62,6,-66);g.bezierCurveTo(24,-60,28,-16,16,8);g.closePath();g.fillStyle=ink;g.fill();for(let i=0;i<8;i++)brush(g,[[-4+i*2,-62],[-16+i*5,-30],[-26+i*7-wi*6,10]],u=>4+u*5,i%3===1?c.red:c.mid,{n:7,seed:i+5});brush(g,[[-20,-24],[0,-18],[20,-26]],9,c.red,{n:8});
  g.save();g.translate(12+ln*8,-86+cr*8);g.rotate(-ln*.6);for(const s of[0,1]){g.beginPath();g.moveTo(-17+s*17,-13);g.lineTo(-19+s*22,-46);g.lineTo(1+s*13,-17);g.closePath();g.fillStyle=c.wh;g.fill();g.lineWidth=2.6;g.strokeStyle=ink;g.stroke();brush(g,[[-13+s*18,-20],[-15+s*21,-36]],5,c.red,{n:4})}
  g.beginPath();g.moveTo(-21,-12);g.quadraticCurveTo(-4,-26,18,-16);g.quadraticCurveTo(26,-6,44,6);g.quadraticCurveTo(20,16,2,15);g.quadraticCurveTo(-20,10,-21,-12);g.fillStyle=c.wh;g.fill();g.stroke();brush(g,[[1,-7],[10,-9],[19,-3]],6,c.red,{n:6});brush(g,[[4,-5],[14,-3]],3,ink,{n:4});circ(g,41,4,3.4);g.fillStyle=ink;g.fill();for(let k=0;k<2;k++)brush(g,[[-14,0+k*6],[-3,1+k*5]],3,c.red,{n:4});g.restore();
  g.save();g.translate(18,-40);g.rotate(p.sw===undefined?.3:p.sw);brush(g,[[-20,0],[4,0]],6.5,ink,{n:5});g.beginPath();g.moveTo(4,-3.4);g.quadraticCurveTo(56,-9,98,-3);g.quadraticCurveTo(56,0,4,3);g.closePath();g.fillStyle=c.bl;g.fill();g.strokeStyle=ink;g.lineWidth=1.7;g.stroke();g.restore();brush(g,[[4,-54],[16,-47],[22,-38]],u=>14-u*4,ink,{n:7});g.restore();
  for(let i=0;i<3;i++){const a=t*1.3+i*TAU/3,x=Math.cos(a)*62,y=-96+Math.sin(a*1.3)*26;g.save();g.globalAlpha*=.85;brush(g,[[x-6,y+9],[x+Math.sin(t*9+i)*3,y-5],[x+3,y-24]],u=>17*(1-u),'#5d86c9',{n:7,seed:i+1});brush(g,[[x-3,y+8],[x,y-8]],u=>8*(1-u),'#e8f0fb',{n:5,seed:i});g.restore()}}
const EN=[
 {n:'やみガラス',h:'一の しょうぶ',cuts:2,T:1.9,sc:0,draw:karasu,c:{ink:INK,mid:'#4a4038',red:'#e33a22',pap:PAP,bl:'#fffdf4'},y:112},
 {n:'大ガマ',h:'二の しょうぶ',cuts:3,T:1.6,sc:1,big:1,draw:gama,c:{ink:'#201f1b',red:RED,bl:'#f7f3e6'},y:95},
 {n:'あらいそガニ',h:'三の しょうぶ',cuts:4,T:1.45,sc:3,big:1,chain:1,draw:kani,c:{ink:'#211d1d',shell:'#b4462f',red:'#2c3f55',bl:'#f7f3e6'},y:70},
 {n:'きつねの めん',h:'四の しょうぶ',cuts:4,T:1.35,sc:4,draw:kitsune,c:{ink:'#221820',wh:'#fbf4e4',wh2:'#eadcc4',mid:'#4a3040',red:'#d23a22',bl:'#fffaf0'},y:100,feint:1},
 {n:'かげ',h:'さいごの しょうぶ',cuts:5,T:1.25,sc:2,nt:1,chain:1,draw:sagi,c:KAGE,y:110,feint:1}];
const DIR=[[1,0],[0,1],[-1,0],[0,-1]];
const seal=(g,x,y,s,a=1)=>{const L=[...s];g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(-.05);const h=L.length*28+12;rr(g,-20,-h/2,40,h,5);g.fillStyle=RED;g.fill();L.forEach((c,i)=>text(g,c,0,-h/2+21+i*28,25,F,'#f8efdc'));g.restore()};
const vert=(g,s,x,y,sz,col,gap=1.04)=>[...s].forEach((c,i)=>{if(c==='ー'){g.save();g.translate(x,y+i*sz*gap);g.rotate(Math.PI/2);text(g,c,0,0,sz,F,col);g.restore()}else{const sm='っゃゅょッャュョ、。'.includes(c);text(g,c,x+(sm?sz*.1:0),y+i*sz*gap-(sm?sz*.1:0),sz,F,col)}});

// すみの おびに 白い字（どの けしきでも 読める）
const plate=(g,s,y,sz,a=1)=>{g.save();g.globalAlpha*=a;g.font=`${sz}px ${F}`;const w=Math.min(350,g.measureText(s).width+52);brush(g,[[195-w/2,y+2],[195-w*.1,y-2],[195+w/2,y+1]],u=>sz*1.95*(u<.05||u>.97?.82:1),'rgba(27,23,20,.94)',{n:20,seed:s.length+2,rough:.1});text(g,s,195,y+1,sz,F,'#fbf4e2');g.strokeStyle='#fbf4e2';g.lineWidth=.7;g.strokeText(s,195,y+1);g.restore()};
const def={id:'sumi',bg:'#d9ceb4',quit:{bg:'rgba(27,23,20,.8)',fg:'#eee4cd'},
 thumb(g,w,h,t){if(!def.th||def.th.lh!==Math.ceil(h))def.th=sprite(w,Math.ceil(h),(q,W,HH)=>{q.save();q.translate(0,HH*.86-300);SC[0](q,900,300);q.restore();const l=q.createLinearGradient(0,0,W*.8,0);l.addColorStop(0,'rgba(238,228,205,.9)');l.addColorStop(1,'rgba(238,228,205,0)');q.fillStyle=l;q.fillRect(0,0,W,HH)});g.drawImage(def.th,0,0,w,h);
  g.save();g.translate(296,h*.98);g.scale(-.72,.72);sagi(g,{sw:-.35,wind:1,st:.4,cr:.3},t,HERO);g.restore();
  text(g,'すみしぶき',26,h*.42,37,F,INK,'left');text(g,'さむらい さぎの いっせん',28,h*.42+31,15,F,'#4b3d30','left');playedMark(g,'sumi',52,h*.42-38,RED,'#fff',F)},
 create(H0){
  let H=H0,t=0,mode='title',mt=0,st=0,cut=0,wait=0,cue=null,hits=0,early=0,msg='',msgT=9,shake=0,flash=0,bg=null,dec=null,trail=[],o0=null,gy=0,stops=0,fast=0,feints=0,react=[],life=3,run=0;const sv=shell.load();if(sv){st=Math.min(4,sv.st);hits=sv.h||0}
  const hp={x:92,sw:.55,cr:.2,ln:0,st:.15,wind:.6},ep={x:292,sw:0,cr:.1,ln:0,st:.15,wind:.4,look:1,wing:0};let bits=[],wipe=0,wipeTo=null;
  const mkbg=()=>{gy=Math.round(H*.70);bg=sprite(390,H,(g)=>SC[EN[st].sc](g,H,gy));dec=sprite(390,H,()=>{},1.5)};
  const dg=f=>{const g=dec.getContext('2d');f(g)};
  const say=(s)=>{msg=s;msgT=0};
  const E=()=>EN[st];mkbg();
  /* 音：太こ、こと、尺八、はがね */
  const taiko=(v=.6,T=0)=>{au.tone({f:150,to:52,sl:.16,d:.12,r:.5,pl:1,v,t:T||au.now,rev:.3});au.noise({t:T||au.now,d:.06,f:300,v:v*.4,ft:'lowpass'})};
  const koto=(m,T,v=.13)=>{au.tone({type:'triangle',f:mtof(m)*1.012,to:mtof(m),sl:.05,d:.02,r:1.1,pl:1,v,t:T,rev:.5});au.tone({type:'sawtooth',f:mtof(m),d:.01,r:.22,pl:1,v:v*.35,lp:3400,t:T})};
  const shaku=(m,T,d,v=.07)=>{au.tone({type:'sine',f:mtof(m)*.965,to:mtof(m),sl:.14,d,a:.12,r:.35,v,vib:6,vr:5,t:T,rev:1});au.tone({type:'triangle',f:mtof(m),d,a:.16,r:.3,v:v*.4,t:T,rev:.8});au.noise({t:T,d:d+.2,f:mtof(m)*2,q:3,v:v*.7,a:.1,rev:.4})};
  const steel=(v=.25)=>{for(const f of[2100,3170,4230,5480])au.tone({type:'sine',f:f*rnd(.98,1.02),d:.01,r:.9,pl:1,v:v*.3,rev:.7});au.noise({d:.09,f:6500,v,q:.8})};
  const swish=()=>au.noise({d:.2,f:900,to:6200,v:.3,q:1.4});
  const SCL=[57,58,62,64,65,69,70,74,76];
  const mus=au.loop(.375,(n,T)=>{const s=n%16;if(mode==='title'||mode==='end'){if(s===0)shaku([69,70,65,64][(n/16|0)%4],T,2.2);if(s===10)shaku([64,65,62,57][(n/16|0)%4],T,1.2);if([4,6,7,12].includes(s))koto(pick(SCL),T);return}
   if(mode==='kill')return;if(s%8===0)taiko(.34,T);if(st>0&&s%8===5)taiko(.18,T);if(st>1&&s%4===2)taiko(.14,T);if(st>3&&s%2===1)taiko(.07,T);if(Math.random()<Math.min(3,st+1)*.13)koto(pick(SCL)+(E().nt?-12:0),T,.08);if(s===0&&n%32===0)shaku(pick([69,65,64]),T,1.8,.04)});
  let bed=null;
  const go=m=>{mode=m;mt=0};
  // れんぞく：chain の てきは はじいた すぐ あとに もう 1回 くる
  const still=(q)=>{go('still');wait=q?.1:rnd(.75,1.7);cue=null;stT=0};let stT=0;
  const newCue=()=>{const f=E().feint&&(cut===1||cut===3)&&feints<(cut===1?1:2)&&!run;let d;do d=Math.random()*4|0;while(cue0===d);cue0=d;cue={d,f,T:f?.95:(st===0&&cut===0&&!hits?6:run?Math.min(1.5,E().T*1.1):E().T)*(1+Math.min(.5,stops*.15)),t:0,seed:rnd(99)|0};if(f)feints++;go('cue');o0=null;f?koto(50,au.now,.1):(taiko(.5),au.noise({d:.14,f:1300,v:.16,q:.8}))};let cue0=-1;
  const bitsAt=(x,y,n,col,sp=260)=>{for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(.15,1)*sp;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,r:rnd(1.5,6),c:col,l:rnd(.4,1)})}};
  const swipe=d=>{
   if(mode==='still'){if(mt>.25&&stT<2.6){early++;say('あせるな');mt=0;wait=rnd(.8,1.2);swish()}return}
   if(mode==='cue'&&cue.f){say('うすい すみは うそだ');hurt();return}
   if(mode==='cue'){if(d===cue.d){react.push(cue.t);if(cue.t<.62)fast++;cut++;stops=0;go('clash');shake=9;steel();taiko(.5);const mx=195,my=gy-104;bitsAt(mx,my,26,E().nt?'#e8e8f0':INK);bitsAt(mx,my,9,RED);dg(g=>splat(g,mx+rnd(-40,40),my+rnd(-60,50),rnd(9,17),E().nt?'rgba(230,230,240,.35)':'rgba(27,23,20,.75)',rnd(999)|0,Math.atan2(DIR[d][1],DIR[d][0])))}else{say('むきが ちがう');hurt()}}
   else if(mode==='ready'){if(d===cue.d){go('kill');swish();taiko(.7);cv0=d}}
  };let cv0=0;
  const lose=()=>{go('lose');au.tone({f:90,to:45,d:1.4,r:1,v:.4,rev:.6});shaku(57,au.now+.3,2.4)};
  const again=()=>{life=3;cut=0;feints=0;run=0;cue=null;bits=[];mkbg();ep.x=320;go('intro');taiko(.7)};
  const hurt=()=>{hits++;life--;run=0;stops++;go('hurt');shake=14;taiko(.8);au.noise({d:.25,f:700,to:200,v:.4,q:.6});bitsAt(hp.x+16,gy-110,22,RED);dg(g=>splat(g,hp.x-10,gy-96,15,'rgba(199,52,32,.8)',hits+5,Math.PI))};
  const endB=endButtons({font:F,fg:PAP,bg:'#4a3f35',ac:RED,acfg:'#fff6e4',r:4}),reB=retryButtons({font:F,fg:PAP,bg:'#4a3f35',ac:RED,acfg:'#fff6e4',r:4},again);
  const pose=(o,q,k)=>{for(const i in q)o[i]=lerp(o[i]||0,q[i],k)};
  return{
   resize(h){H=h;mkbg()},stop(){mus.stop();bed&&bed.stop()},
   dbg:{get mode(){return mode},get cue(){return cue},get st(){return st},DIR,get hits(){return hits},get life(){return life},get mt(){return mt}},
   down(x,y){if(mode==='title'){if(mt>.5){go('intro');bed=au.bed({f:500,v:.035});taiko(.7)}return}if(mode==='end'){if(mt>1.8)endB.hit(x,y);return}if(mode==='lose'){if(mt>1.3)reB.hit(x,y);return}o0=[x,y];trail=[[x,y,0]]},
   move(x,y){if(trail.length<60)trail.push([x,y,0]);if(!o0)return void(o0=[x,y]);const dx=x-o0[0],dy=y-o0[1];if(hyp(dx,dy)>44&&!o0.u){o0.u=1;swipe(Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3))}},
   up(){o0=null},
   update(dt){t+=dt;if(wipeTo){wipe+=dt*2.2;if(wipe>=1){wipeTo();wipeTo=null}}else if(wipe>0){wipe+=dt*1.9;if(wipe>2.05)wipe=0}
    mus.update();mt+=dt;msgT+=dt;shake*=Math.exp(-dt*9);flash=Math.max(0,flash-dt);trail.forEach(p=>p[2]+=dt);trail=trail.filter(p=>p[2]<.4);
    for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=520*dt;b.l-=dt}bits=bits.filter(b=>b.l>0);
    const k=1-Math.exp(-dt*12);
    if(mode==='title'){pose(hp,{x:150,sw:-.35,cr:.15,ln:0,st:.35,wind:1},k*.3)}
    if(mode==='intro'){pose(hp,{x:92,sw:.55,cr:.2,ln:0,st:.15,wind:.6},k*.6);if(mt>2.5)still()}
    if(mode==='still'){stT+=dt;pose(hp,{x:92,sw:.62,cr:.28,ln:.05,st:.3,wind:.7},k);pose(ep,{x:E().big?284:292,sw:E().big?-.6:.1,cr:.15,ln:0,st:.25,wing:0,wind:.5},k);if(mt>wait)newCue()}
    if(mode==='cue'){cue.t+=dt;const u=clamp(cue.t/cue.T);pose(ep,{x:292-(cue.f?8:26)*eIn(u),sw:E().big?-1.7:-1.5,cr:.35,ln:-.12,st:.5,wing:.8},k);pose(hp,{cr:.5,ln:.12,st:.55,sw:.3},k*.6);if(cue.t>=cue.T){if(cue.f){say('よく 見た');still();wait=.45}else{say('おそい');ep.sw=.9;hurt()}}}
    if(mode==='clash'){const u=mt/(run?.6:.85);if(u<.35){pose(hp,{x:158,sw:-.7,cr:.3,ln:.32,st:1,wind:1.6},.5);pose(ep,{x:250,sw:.7,cr:.3,ln:.2,st:.9,wing:.5},.5)}else{pose(hp,{x:92,sw:.6,cr:.2,ln:0,st:.2},k*.7);pose(ep,{x:296,sw:.1,cr:.1,ln:-.1,st:.2,wing:0},k*.7)}if(u>=1){if(cut>=E().cuts){cue={d:E().big?1:0,T:99,t:0,seed:3,big:1};go('ready');au.tone({f:58,d:2.4,a:.6,r:1,v:.2})}else{run=E().chain&&!run&&cut%2===1?1:0;if(run)say('つづけて くるぞ');still(run)}}}
    if(mode==='hurt'){if(mt<.18)pose(ep,{x:215,sw:.9,ln:.3,st:1,wing:1},.45);else pose(ep,{x:292,sw:.1,ln:0,st:.2,wing:0},k*.6);pose(hp,{x:mt<.4?66:92,ln:mt<.4?-.4:0,cr:.5,sw:1.2,wind:.2},k);if(mt>1.15)life>0?still():lose()}
    if(mode==='lose')pose(hp,{x:92,ln:.75,cr:1.5,sw:1.5,st:.6,wind:.1},k*.25);
    if(mode==='ready'){cue.t+=dt;pose(hp,{x:62,sw:1.9,cr:.75,ln:.3,st:1,wind:.9},k*.5);pose(ep,{x:E().big?232:222,cr:.2,ln:-.05},k*.3)}
    if(mode==='kill'){if(mt<.12){hp.x=lerp(62,322,mt/.12);hp.sw=-.2}else pose(hp,{x:322,sw:mt>1.55?1.75:.15,cr:mt>1.55?.1:.55,ln:mt>1.55?0:.2,st:mt>1.55?.1:1,wind:.5},k*.7);
      if(mt>=.12&&flash!==-1&&!cue.fl){cue.fl=1;steel(.4)}if(mt>1.62&&!cue.ch){cue.ch=1;au.tone({f:2600,d:.01,r:.3,pl:1,v:.14,rev:.5});au.noise({d:.04,f:5000,v:.2})}
      if(mt>1.85&&!cue.bo){cue.bo=1;shake=16;taiko(.9);au.noise({d:.8,f:400,to:90,v:.5,q:.5,rev:.6});bitsAt(ep.x,gy-90,60,E().nt?'#0a090d':INK,420);dg(g=>{for(let i=0;i<4;i++)splat(g,ep.x+rnd(-46,40),gy-90+rnd(-50,40),rnd(18,34),E().nt?'rgba(8,7,11,.9)':'rgba(27,23,20,.88)',i+st*9+2);splat(g,ep.x+10,gy-60,12,RED,st+40)})}
      if(mt>2.5&&!cue.se){cue.se=1;taiko(.6);koto(69,au.now,.16);koto(76,au.now+.12,.16)}
      if(mt>4&&!wipeTo&&!cue.nx){cue.nx=1;au.noise({d:.6,f:700,to:2400,v:.25,q:.6});wipeTo=()=>{if(st<4){st++;cut=0;feints=0;run=0;life=3;shell.save({st,h:hits});mkbg();bits=[];hp.x=60;ep.x=E().big?286:320;go('intro');taiko(.6)}else{go('end');shell.finish(hits<=2?3:hits<=6?2:1)}}}}
    if(mode==='end')pose(hp,{x:195,sw:1.9,cr:0,ln:0,st:0,wind:.3},.2);
   },
   draw(g){const night=!!E().nt;g.save();if(shake>.4)g.translate(rnd(-shake,shake)*.6,rnd(-shake,shake)*.6);
    const inv=mode==='kill'&&mt>.05&&mt<.62;
    if(inv){g.fillStyle='#0e0c0b';g.fillRect(-20,-20,430,H+40)}else{g.drawImage(bg,0,0,390,H);g.drawImage(dec,0,0,390,H)}
    const hc=inv?INV:night?HNIGHT:HERO,ec=inv?{...E().c,...INV,pap:'#0e0c0b',wash:'#0e0c0b',bel:'#2a2522'}:E().c;
    if(!inv)this.wx(g,0);
    const showE=mode!=='title'&&mode!=='end';
    const foe=(al=1)=>{let y=gy;if(mode==='intro'){const u=clamp(mt/.9);if(st===0)y-=(1-eOut(u))*300;else if(E().big)y-=Math.abs(Math.sin(Math.min(1,u)*Math.PI*2))*60*(1-u)+(u<.01?500:0);else al*=u}
      g.save();g.globalAlpha=al;g.translate(ep.x,y);if(mode==='cue'&&!cue.f){const s=eIn(cue.t/cue.T)*2.2;g.translate(rnd(-s,s),0)}g.scale(-1,1);E().draw(g,ep,t,ec);g.restore()};
    const hero=()=>{g.save();g.translate(hp.x,gy);sagi(g,{...hp,sheath:mode==='kill'&&mt>1.6||mode==='end',shut:mode==='end'||(mode==='kill'&&mt>1.6)},t,hc);g.restore()};
    if(!inv&&showE&&!(mode==='kill'&&mt>1.85)){g.fillStyle=night?'rgba(20,20,34,.35)':'rgba(27,23,20,.16)';ell(g,ep.x,gy+3,58,5);g.fill()}if(!inv){g.fillStyle=night?'rgba(20,20,34,.35)':'rgba(27,23,20,.16)';ell(g,mode==='end'?195:hp.x,gy+3,42,4);g.fill()}
    if(showE){if(mode==='kill'&&mt>1.85){const u=(mt-1.85)/1.5,cy=gy-E().y*.9;for(const s of[-1,1]){g.save();g.beginPath();const sl=E().big?0:.22;if(E().big){g.rect(s<0?0:ep.x,0,s<0?ep.x:390,H)}else{g.moveTo(-10,cy+ (195)*sl);g.lineTo(400,cy-(205)*sl);g.lineTo(400,s<0?-10:H);g.lineTo(-10,s<0?-10:H)}g.translate(E().big?s*u*34:-s*u*34,E().big?0:s<0?-u*16:u*8);g.clip();foe(clamp(1-u*1.15));g.restore()}}else foe()}
    if(inv){const u=clamp((mt-.08)/.1);g.save();if(E().big){brush(g,[[ep.x+20,-20],[ep.x-4,H*.4],[ep.x+8,H*u+20]],w=>13*Math.sin(clamp(w)*3.1)+2,'#fff',{n:30,rough:.2})}else brush(g,[[-20,gy-60],[195,gy-108],[lerp(-20,410,u),gy-146]],w=>15*Math.sin(clamp(w)*3.1)+2,'#fff',{n:30,rough:.2});g.restore()}
    if(mode!=='title')hero();
    for(const b of bits){g.globalAlpha=clamp(b.l*3);g.fillStyle=b.c;const a=Math.atan2(b.vy,b.vx);ell(g,b.x,b.y,b.r*(1+hyp(b.vx,b.vy)/300),b.r,a);g.fill()}g.globalAlpha=1;
    if(!inv)this.wx(g,1);
    // 合図の ひと筆
    if((mode==='cue'||mode==='ready')&&cue){const d=DIR[cue.d],u=clamp(cue.t/.13),cx=195,kk=clamp((gy-60)/450,.72,1),cy=Math.min(H*.28,gy-230),L=(cue.big?122:96)*kk,sz=cue.big?60:52,col=cue.f?(night?'rgba(200,200,220,.3)':'rgba(27,23,20,.25)'):night?'#fbfaf4':INK;
     if(cue.big){g.save();g.globalAlpha=.55+.2*Math.sin(t*5);circ(g,cx,cy,96);g.strokeStyle=RED;g.lineWidth=5;g.stroke();g.restore()}
     const n=[-d[1],d[0]],pt=(a,b)=>[cx+d[0]*a+n[0]*b,cy+d[1]*a+n[1]*b];
     brush(g,[pt(-L,9),pt(-L*.3,-7),pt(L*.35,4),pt(L*.72,0)],w=>sz*(.62+.38*Math.sin(w*3))*(w<.06?w/.06*.6+.4:1),col,{n:30,to:u,dry:cue.f?0:22,seed:cue.seed+1,pap:night?'#23222b':PAP});
     if(u>=1){const a=pt(L*1.12,0),b=pt(L*.46,sz*.92),c=pt(L*.62,0),e=pt(L*.46,-sz*.92);g.fillStyle=cue.f?col:RED;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.lineTo(...e);g.closePath();g.fill()}
     if(mode==='cue'&&!cue.f&&cue.T<5){const q=1-cue.t/cue.T;g.strokeStyle=RED;g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(195-82*q,cy+112);g.lineTo(195+82*q,cy+112);g.stroke()}
     if(cue.T===6||cue.big){plate(g,cue.big?'いまだ、はらえ':'この むきに ゆびで はらう',gy+62,cue.big?29:23)}
     if(cue.T===6){const v=(t*.8)%1,q=pt(lerp(-80,90,eOut(v)),64);g.globalAlpha=Math.sin(v*Math.PI);circ(g,q[0],q[1],13);g.fillStyle='rgba(199,52,32,.85)';g.fill();g.globalAlpha=1}}
    if(trail.length>2){const P=trail.map(p=>[p[0],p[1]]);const pts=[P[0],P[P.length*.33|0],P[P.length*.66|0],P[P.length-1]];if(hyp(pts[3][0]-pts[0][0],pts[3][1]-pts[0][1])>8)brush(g,pts,w=>15*Math.sin(w*3),night||inv?'rgba(255,255,255,.75)':'rgba(27,23,20,.6)',{n:20,seed:4,rough:.3})}
    if(msgT<1.1&&mode!=='kill'){g.globalAlpha=clamp((1.1-msgT)*3);plate(g,msg,gy+62,27);g.globalAlpha=1}
    if(mode==='still'&&st===3&&cut===1&&feints===0){plate(g,'うすい すみは うそ。まて',gy+62,24)}
    if(mode==='intro'){const a=clamp((mt-.5)*3)*clamp((2.5-mt)*4),c=night?'#f6f4ee':INK;g.globalAlpha=a;vert(g,E().n.replace(' ',''),195,H*.12,46,c);vert(g,E().h.replace(' ',''),248,H*.12,19,c);g.globalAlpha=1}
    if(mode==='kill'&&mt>2.5){const s=lerp(2.2,1,eOut((mt-2.5)*7));g.save();g.translate(110,H*.27);g.scale(s,s);seal(g,0,0,'みごと',clamp((mt-2.5)*7));g.restore()}
    if(mode!=='title'&&mode!=='end'&&mode!=='kill'){for(let i=0;i<3;i++){const x=60+i*25;g.save();g.translate(x,27);const on=i<life;ell(g,0,0,on?9:7.5,on?9:7.5);g.fillStyle=on?RED:night?'rgba(255,255,255,.22)':'rgba(27,23,20,.2)';g.fill();if(on)text(g,'命',0,1,11,F,'#fff6e4');g.restore()}const n=E().cuts;for(let i=0;i<n;i++){const x=370-i*20;brush(g,[[x+4,17],[x,26],[x-5,37]],7,i<cut?RED:night?'rgba(255,255,255,.3)':'rgba(27,23,20,.24)',{n:8,seed:i+1})}}
    if(mode==='lose'){const a=smooth(mt/1.2);g.fillStyle=`rgba(12,10,9,${a*.8})`;g.fillRect(-20,-20,430,H+40);g.globalAlpha=clamp((mt-.6)*2);vert(g,'むねん',195,H*.2,54,'#f6f4ee');text(g,E().n+'が つよい',195,H*.2+190,19,F,'#d8cfb8');reB.draw(g,H*.58);g.globalAlpha=1}
    g.restore();
    if(mode==='title')this.title(g);if(mode==='end')this.end(g);
    if(wipe>0){const u=wipe<1?wipe:1,v=wipe>1?wipe-1:0;for(let i=0;i<7;i++){const y=(i+.5)*H/7,d=i%2,a=clamp(u*1.6-i*.08),b=clamp(v*1.6-i*.08);if(b>=1)continue;const x0=lerp(-60,470,b),x1=lerp(-60,470,a);if(x1-x0<8)continue;g.save();if(d){g.translate(390,0);g.scale(-1,1)}brush(g,[[x0,y+8],[lerp(x0,x1,.4),y-6],[x1,y+4]],w=>H/7*1.5*(w<.04?.8:w>.95?.8:1),'#14110f',{n:22,seed:i+3,rough:.09});g.restore()}}
   },
   wx(g,l){const sc=E().sc;if(sc===0){if(l){for(let i=0;i<30;i++){const x=(i*61)%400-5,h=46+(i*37)%70,y=gy+30+(i*53)%Math.max(60,H-gy),s=Math.sin(t*1.1+x*.02)*13+7;brush(g,[[x,y+30],[x+s*.3,y-h*.4],[x+s*1.6,y-h]],w=>4.6*Math.min(1,w*5)*(1-w*.8),'rgba(27,23,20,.8)',{n:7,seed:i+1,rough:.1});if(i%3===0){ell(g,x+s*1.6,y-h-6,3.2,11,.2+s*.02);g.fillStyle='rgba(27,23,20,.8)';g.fill()}}}}
    else if(sc===1){if(l){g.strokeStyle='rgba(27,30,34,.38)';g.lineWidth=1.3;g.beginPath();for(let i=0;i<70;i++){const x=((i*53+t*60)%430)-10,y=((i*97+t*(900+i%5*90))%(H+60))-40;g.moveTo(x,y);g.lineTo(x-5,y+28)}g.stroke();for(let i=0;i<9;i++){const u=(t*1.7+i*.31)%1;g.globalAlpha=(1-u)*.5;ell(g,(i*47+((t*1.7+i*.31)|0)*67)%390,gy+16+(i*29)%Math.max(30,H-gy-20),u*13,u*3.4);g.strokeStyle=INK;g.stroke()}g.globalAlpha=1}}
    else if(sc===3){if(l){g.fillStyle='rgba(250,248,240,.9)';for(let i=0;i<26;i++){const u=(t*.55+i*.137)%1;circ(g,300+Math.sin(i*4)*80-u*60,gy-40-Math.sin(u*Math.PI)*(70+i%5*18)+u*60,(1-u)*4.5);g.fill()}for(let i=0;i<5;i++)brush(g,[[-20,gy+52+i*34],[130+Math.sin(t+i)*20,gy+44+i*34],[260,gy+56+i*34],[410,gy+48+i*34]],u=>4+Math.sin(u*9+t+i)*2.5,i%2?'rgba(38,56,74,.3)':'rgba(250,248,240,.5)',{n:20,seed:i+1})}}
    else if(sc===4){for(let i=l;i<26;i+=2){const x=(i*61+t*(26+i%4*9)+Math.sin(t+i)*24)%430-20,y=(i*97+t*(34+i%5*11))%(H+30)-15;g.save();g.translate(x,y);g.rotate(t*1.4+i);ell(g,0,0,6+i%3,2.8);g.fillStyle=i%3?'rgba(190,52,30,.85)':'rgba(60,30,36,.6)';g.fill();g.restore()}}
    else{g.fillStyle='rgba(255,255,255,.85)';for(let i=l;i<80;i+=2){const x=(i*71+Math.sin(t*.7+i)*22+t*9)%400,y=(i*113+t*(26+i%4*14))%(H+10);circ(g,x,y,l?1.4+i%3*.9:1+i%2*.5);g.fill()}}},
   title(g){g.save();g.translate(158,gy);g.scale(1.38,1.38);sagi(g,{sw:-.35,wind:1.1,st:.5,cr:.25},t,HERO);g.restore();const a=clamp(mt*1.5);g.globalAlpha=a;vert(g,'すみしぶき',72,H*.13,56,INK);seal(g,72,H*.13+318,'さぎ');plate(g,'さわって はじめる',gy+104,23);g.globalAlpha=1},
   end(g){const a=clamp((mt-.7)*1.4);g.globalAlpha=a;const r=hits===0?'むきずの 名人':hits<7?'するどい つかい手':'たおれぬ けん士';vert(g,r.replace(' ',''),300,H*.10,33,'#f6f4ee');const av=react.length?react.reduce((q,w)=>q+w,0)/react.length:0;text(g,'見きり '+(av<.55?'かみなりの ごとし':av<.85?'かぜの ごとし':'山の ごとし'),24,84,19,F,'#f6f4ee','left');text(g,hits?'きず '+hits+'こ':'きず なし',24,116,19,F,'#f6f4ee','left');if(mt>1.3){const s=lerp(2,1,eOut((mt-1.3)*6));g.save();g.translate(350,H*.10+30);g.scale(s,s);seal(g,0,0,'すみ');g.restore();const n=hits<=2?3:hits<=6?2:1;for(let i=0;i<3;i++){ell(g,36+i*30,152,10,10);g.fillStyle=i<n?RED:'rgba(255,255,255,.2)';g.fill()}text(g,n>2?'お見ごと':'もっと きわめよ',24,184,17,F,'#d8cfb8','left')}if(mt>1.5)endB.draw(g,H-136,clamp((mt-1.5)*2));g.globalAlpha=1}
  }}
};
return def;
};
