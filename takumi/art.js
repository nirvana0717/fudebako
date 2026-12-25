// 絵の 道具：筆、紙、人、ぶき、けしき、ボス。ぜんぶ コードで かく。
'use strict';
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
function paper(g,W,H,base){g.fillStyle=base;g.fillRect(0,0,W,H);const R=rng(9);for(let i=0;i<W*2.3;i++){g.fillStyle=R()<.5?'rgba(120,96,60,.05)':'rgba(255,255,255,.07)';circ(g,R()*W,R()*H,R()*2.2);g.fill()}g.lineWidth=.6;for(let i=0;i<W*.44;i++){g.strokeStyle=R()<.5?'rgba(110,84,50,.13)':'rgba(255,255,255,.2)';const x=R()*W,y=R()*H,a=R()*TAU;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*12+R()*8,y+Math.sin(a)*12,x+Math.cos(a+.6)*26,y+Math.sin(a+.6)*26);g.stroke()}}
function ridge(g,W,y,amp,seed,rgb,al,fall){const R=rng(seed),p=[R()*9,R()*9,R()*9];const f=x=>y-Math.abs(Math.sin(x*.011+p[0]))*amp-Math.sin(x*.031+p[1])*amp*.22-Math.sin(x*.093+p[2])*amp*.07;const q=g.createLinearGradient(0,y-amp,0,y+fall);q.addColorStop(0,`rgba(${rgb},${al})`);q.addColorStop(.45,`rgba(${rgb},${al*.4})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.beginPath();g.moveTo(-5,y+fall);for(let x=-5;x<=W+5;x+=4)g.lineTo(x,f(x)+(R()-.5)*1.6);g.lineTo(W+5,y+fall);g.fill()}
const sunDisc=(g,x,y,r,col)=>{const R=rng(4);g.fillStyle=col;g.beginPath();for(let i=0;i<=70;i++){const a=i/70*TAU,q=r*(1+(R()-.5)*.016);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill();g.save();g.clip();g.strokeStyle='rgba(238,228,205,.16)';for(let i=0;i<46;i++){g.lineWidth=.5+R()*2.4;const yy=y-r+R()*2*r;g.beginPath();g.moveTo(x-r,yy);g.quadraticCurveTo(x,yy+R()*10-5,x+r*(R()*1.6-.6),yy+R()*6-3);g.stroke()}g.restore()};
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
const seal=(g,x,y,s,a=1,col=RED)=>{const L=[...s];g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(-.05);const h=L.length*28+12;rr(g,-20,-h/2,40,h,5);g.fillStyle=col;g.fill();L.forEach((c,i)=>text(g,c,0,-h/2+21+i*28,25,F,'#f8efdc'));g.restore()};
const vert=(g,s,x,y,sz,col,gap=1.04)=>[...s].forEach((c,i)=>{if(c==='ー'){g.save();g.translate(x,y+i*sz*gap);g.rotate(Math.PI/2);text(g,c,0,0,sz,F,col);g.restore()}else{const sm='っゃゅょッャュョ、。'.includes(c);text(g,c,x+(sm?sz*.1:0),y+i*sz*gap-(sm?sz*.1:0),sz,F,col)}});
const plate=(g,s,y,sz,a=1,x=195)=>{g.save();g.globalAlpha*=a;g.font=fo(sz);const w=Math.min(372,g.measureText(s).width+52);brush(g,[[x-w/2,y+2],[x-w*.1,y-2],[x+w/2,y+1]],u=>sz*1.95*(u<.05||u>.97?.82:1),'rgba(27,23,20,.94)',{n:20,seed:s.length+2,rough:.1});text(g,s,x,y+1,sz,F,'#fbf4e2');g.strokeStyle='#fbf4e2';g.lineWidth=.6;g.strokeText(s,x,y+1);g.restore()};
const poly=(g,P,k=1)=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]*k,p[1]*k));g.closePath()};
const fs=(g,f,s,w=2.2)=>{if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.stroke()}};

/* ========== ぶき（にぎる所が 原点・右むき） ========== */
function drawWeap(g,w,o={}){ // w:{ty,bl(刃の色),ac(かざり),sh(形ちがい)}
  const ink=o.ink||INK,bl=o.inv||w.bl||'#fffdf4',ac=w.ac||RED,ty=w.ty;g.lineJoin='round';g.lineCap='round';
  const grip=(a,b,h)=>brush(g,[[a,0],[b,0]],h,ink,{n:5,rough:.1});
  if(ty==='ken'){
    if(w.sh==='ki'){grip(-16,0,7);rr(g,0,-5,66,10,5);fs(g,bl,ink,2);g.lineWidth=1;g.beginPath();g.moveTo(8,-1);g.lineTo(52,1);g.moveTo(20,3);g.lineTo(60,2);g.stroke();rr(g,-2,-10,6,20,3);fs(g,ac,ink,1.8);return}
    grip(-17,0,6.5);poly(g,[[3,-6],[60,-7],[80,0],[60,7],[3,6]]);fs(g,bl,ink,2);g.beginPath();g.moveTo(8,0);g.lineTo(68,0);g.lineWidth=1.2;g.stroke();
    if(w.sh==='hi'){g.fillStyle=ac;for(let i=0;i<4;i++){g.beginPath();g.moveTo(10+i*15,-6);g.quadraticCurveTo(18+i*15,-16-i%2*6,24+i*15,-6);g.fill()}}
    rr(g,-1,-13,6,26,3);fs(g,ac,ink,1.8);circ(g,-19,0,4);fs(g,ac,ink,1.5)}
  else if(ty==='dai'){
    if(w.sh==='bo'){grip(-22,0,6);rr(g,0,-11,74,22,10);fs(g,bl,ink,2.2);grip(76,92,6);return}
    grip(-26,0,8);
    if(w.sh==='kiba'){g.beginPath();g.moveTo(2,-14);g.quadraticCurveTo(70,-24,112,-6);g.quadraticCurveTo(66,4,34,16);g.lineTo(2,14);g.closePath();fs(g,bl,ink,2.6);g.lineWidth=1.3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(18+i*16,-12);g.lineTo(26+i*15,4);g.stroke()}}
    else{poly(g,[[2,-14],[84,-17],[106,0],[84,17],[2,14]]);fs(g,bl,ink,2.6);poly(g,[[14,-4],[78,-5],[88,0],[78,5],[14,4]]);fs(g,ac,null)}
    rr(g,-3,-21,8,42,4);fs(g,ac,ink,2);circ(g,-28,0,5.5);fs(g,ac,ink,2)}
  else if(ty==='futa'){for(const[a,s]of[[.62,.86],[0,1]]){g.save();g.rotate(a);g.scale(s,s);grip(-14,0,6);g.beginPath();g.moveTo(2,-5);g.quadraticCurveTo(36,-12,62,-3);g.quadraticCurveTo(36,3,2,5);g.closePath();fs(g,bl,ink,2);circ(g,0,0,6);fs(g,ac,ink,1.6);g.restore()}}
  else if(ty==='yari'){brush(g,[[-46,0],[74,0]],5.5,ink,{n:8,rough:.08});if(w.sh==='sao'){brush(g,[[-46,0],[78,0]],4,bl,{n:8,rough:0});return}poly(g,[[72,-8],[108,0],[72,8],[79,0]]);fs(g,bl,ink,2);brush(g,[[70,0],[58,8],[60,20]],u=>7*(1-u*.6),ac,{n:6});brush(g,[[70,0],[54,3],[48,14]],u=>7*(1-u*.6),ac,{n:6,seed:9})}
  else if(ty==='kama'){brush(g,[[-40,0],[58,0]],6,ink,{n:8,rough:.08});g.beginPath();g.moveTo(52,-5);g.quadraticCurveTo(82,-10,92,38);g.quadraticCurveTo(74,8,52,8);g.closePath();fs(g,bl,ink,2.2);circ(g,54,1,6);fs(g,ac,ink,1.6)}
  else if(ty==='fude'){rr(g,-46,-4.5,92,9,4);fs(g,bl,ink,2);rr(g,38,-8,12,16,3);fs(g,ac,ink,2);g.beginPath();g.moveTo(50,-9);g.bezierCurveTo(66,-17,82,-8,100,2);g.bezierCurveTo(80,14,64,14,50,9);g.closePath();fs(g,'#f6efdf',ink,2);g.save();g.clip();g.fillStyle=w.tip||INK;g.fillRect(74,-20,40,40);g.restore()}
}
/* ========== あたま（頭の中心が 原点・半径1の 大きさ r） ========== */
function drawHat(g,h,r,t,ink=INK){ const c=h.co||RED,d=h.ac||'#e0b64a';g.save();g.scale(r,r);g.lineJoin='round';const L=2.2/r,S=(f,w=1)=>fs(g,f,ink,L*w);
  switch(h.sh){
  case'hachi':g.beginPath();g.moveTo(-.98,-.3);g.quadraticCurveTo(0,-.72,1,-.3);g.lineTo(.98,-.08);g.quadraticCurveTo(0,-.48,-.98,-.06);g.closePath();S(c);for(const k of[0,.25])brush(g,[[-.95,-.18],[-1.4,-.05+k+Math.sin(t*5+k*9)*.08],[-1.85,-.1+k*1.6+Math.sin(t*5+1)*.14]],u=>.2*(1-u*.4),c,{n:6});break;
  case'mugi':g.beginPath();g.ellipse(.02,-.5,1.75,.4,-.06,0,TAU);S(c);g.beginPath();g.moveTo(-.85,-.55);g.bezierCurveTo(-.85,-1.6,.9,-1.6,.88,-.62);g.quadraticCurveTo(0,-.3,-.85,-.55);S(c);g.beginPath();g.moveTo(-.86,-.6);g.quadraticCurveTo(0,-.36,.88,-.68);g.lineTo(.86,-.88);g.quadraticCurveTo(0,-.58,-.86,-.82);g.closePath();S(d);break;
  case'nabe':g.beginPath();g.moveTo(-1.02,-.3);g.bezierCurveTo(-1.05,-1.65,1.05,-1.65,1.02,-.36);g.closePath();S(c);rr(g,-1.15,-.42,2.3,.2,.1);S(c);rr(g,-1.5,-.62,.42,.2,.08);S(ink);rr(g,1.08,-.66,.42,.2,.08);S(ink);circ(g,0,-1.36,.14);S(ink);break;
  case'gog':g.beginPath();g.moveTo(-1,-.5);g.quadraticCurveTo(0,-.95,1.05,-.55);g.lineTo(1.02,-.35);g.quadraticCurveTo(0,-.72,-1,-.3);g.closePath();S('#6b4a30');for(const x of[.12,.72]){circ(g,x,-.68,.32);S(d);circ(g,x,-.68,.2);S(c)}break;
  case'neko':g.beginPath();g.moveTo(-1.02,.75);g.bezierCurveTo(-1.5,-.5,-.9,-1.35,.1,-1.3);g.bezierCurveTo(.9,-1.25,1.15,-.8,1.08,-.35);g.quadraticCurveTo(.3,-.75,-.3,-.35);g.quadraticCurveTo(-.55,.2,-.45,.85);g.closePath();S(c);poly(g,[[-1.0,-.85],[-.95,-1.75],[-.3,-1.22]]);S(c);poly(g,[[.35,-1.28],[.95,-1.75],[1,-.92]]);S(c);poly(g,[[-.84,-1.05],[-.82,-1.5],[-.5,-1.2]]);g.fillStyle=d;g.fill();poly(g,[[.55,-1.25],[.86,-1.5],[.88,-1.05]]);g.fill();break;
  case'kabuto':g.beginPath();g.moveTo(-1.08,.2);g.bezierCurveTo(-1.35,-1.6,1.1,-1.65,1.1,-.32);g.lineTo(.2,-.42);g.lineTo(-.3,-.2);g.lineTo(-.45,.4);g.closePath();S(c);g.beginPath();g.moveTo(-1.02,-.35);g.quadraticCurveTo(0,-.62,1.08,-.48);g.stroke();brush(g,[[-.1,-1.3],[-.7,-1.75],[-1.5,-1.3+Math.sin(t*4)*.1]],u=>.42*(1-u*.5),d,{n:8});break;
  case'mahou':g.beginPath();g.ellipse(.02,-.52,1.6,.34,-.05,0,TAU);S(c);g.beginPath();g.moveTo(-.86,-.6);g.quadraticCurveTo(-.7,-1.6,-.9,-2.35+Math.sin(t*2)*.05);g.quadraticCurveTo(.3,-1.9,.86,-.66);g.quadraticCurveTo(0,-.36,-.86,-.6);S(c);circ(g,.1,-1.05,.17);g.fillStyle=d;g.fill();circ(g,-.35,-1.5,.11);g.fill();break;
  case'mushi':g.beginPath();g.moveTo(-1.06,-.1);g.bezierCurveTo(-1.2,-1.55,1.05,-1.6,1.08,-.4);g.quadraticCurveTo(0,-.7,-1.06,-.1);S(c);brush(g,[[.55,-1.05],[1.1,-1.6],[1.2,-2.3]],u=>.34*(1-u*.35),c,{n:8,rough:.02});for(const s of[-.42,.4])brush(g,[[1.18,-2.15],[1.18+s*.6,-2.35],[1.18+s,-2.75]],u=>.22*(1-u*.4),c,{n:6,rough:.02});g.beginPath();g.moveTo(-.1,-1.25);g.lineTo(-.25,-.6);g.stroke();break;
  case'men':g.save();g.translate(-.62,-.6);g.rotate(-.5);g.beginPath();g.moveTo(-.6,-.5);g.lineTo(-.5,-1.05);g.lineTo(-.12,-.62);g.lineTo(.2,-.62);g.lineTo(.55,-1.05);g.lineTo(.62,-.5);g.quadraticCurveTo(.6,.25,.05,.62);g.quadraticCurveTo(-.55,.25,-.6,-.5);S(c);g.fillStyle=d;poly(g,[[-.42,-.65],[-.42,-.88],[-.24,-.66]]);g.fill();poly(g,[[.34,-.66],[.46,-.9],[.48,-.62]]);g.fill();g.lineWidth=L;g.beginPath();g.moveTo(-.38,-.12);g.quadraticCurveTo(-.22,-.28,-.08,-.08);g.moveTo(.16,-.08);g.quadraticCurveTo(.3,-.28,.46,-.12);g.stroke();circ(g,.05,.45,.09);g.fillStyle=ink;g.fill();g.restore();break;
  case'kaizoku':g.beginPath();g.moveTo(-1.45,-.25);g.quadraticCurveTo(-1.1,-.6,-1,-1.05);g.quadraticCurveTo(0,-1.75,1.05,-1.1);g.quadraticCurveTo(1.15,-.7,1.5,-.4);g.quadraticCurveTo(0,-1,-1.45,-.25);S(c);g.strokeStyle=d;g.lineWidth=L*1.5;g.beginPath();g.moveTo(-1.2,-.42);g.quadraticCurveTo(0,-1.1,1.25,-.52);g.stroke();circ(g,.12,-1.12,.2);g.fillStyle=d;g.fill();break;
  case'hoshi':g.beginPath();g.moveTo(-.78,-.62);g.lineTo(-.95,-1.35);g.lineTo(-.42,-1.02);g.lineTo(.02,-1.68);g.lineTo(.46,-1.05);g.lineTo(.98,-1.4);g.lineTo(.86,-.68);g.quadraticCurveTo(0,-.9,-.78,-.62);S(c);for(const[x,y]of[[-.95,-1.38],[.02,-1.72],[.98,-1.43]]){circ(g,x,y,.13);S(d,.7)}break;
  case'ryu':g.beginPath();g.moveTo(-1.02,-.2);g.bezierCurveTo(-1.15,-1.4,1,-1.45,1.05,-.4);g.quadraticCurveTo(0,-.75,-1.02,-.2);S(c);for(const[x,s]of[[-.3,-1],[.5,-.7]]){brush(g,[[x,-1.05],[x+s*.35,-1.7],[x+s*.95-.25,-2.15]],u=>.32*(1-u*.8),d,{n:8,rough:.02})}g.fillStyle=ink;for(let i=0;i<5;i++){circ(g,-.7+i*.35,-.75-Math.sin(i/4*3)*.2,.05);g.fill()}break;
  }g.restore()}
/* ========== 人（足もとが 原点・右むき） ==========
 c:{B 体の大きさ, hr 頭, skin, hair 形, hc 髪の色, cl:{st 服の形, co, ac, cape}, pa ズボン, bo くつ, sc マフラー, hat, wp, ink, face} */
const SKIN='#f6d9b8';
function hito(g,p,t,c){
  const ink=c.ink||INK,inv=c.inv,B=c.B||1,hr=c.hr||20,cr=p.cr||0,ln=p.ln||0,st=p.st||0,wd=p.wind||0,br=Math.sin(t*2)*.8,cl=c.cl||{co:'#3f6f9a'};
  const col=x=>inv?'#0e0c0b':c.gray?mixc(hex(x[0]==='#'&&x.length===7?x:'#cccccc'),[206,198,180],.92):x;
  const lg=31*B*(1-cr*.42),to=31*B,hy=-lg-2;g.save();g.lineCap='round';g.lineJoin='round';
  // 足
  const leg=(fx,hx,kn,up)=>{const kx=(hx+fx)/2+kn,ky=hy*.52,fy=-3-(up||0);for(const[w,cc]of[[12.5*B,ink],[8.6*B,col(c.pa||'#4a5a78')]]){g.strokeStyle=cc;g.lineWidth=w;g.beginPath();g.moveTo(hx,hy);g.lineTo(kx,ky);g.stroke()}for(const[w,cc]of[[9.5*B,ink],[5.8*B,col(c.long?c.pa:c.skin||SKIN)]]){g.strokeStyle=cc;g.lineWidth=w;g.beginPath();g.moveTo(kx,ky);g.lineTo(fx,fy-2);g.stroke()}
    g.beginPath();g.moveTo(fx-6*B,fy+3);g.quadraticCurveTo(fx-7*B,fy-7*B,fx,fy-7*B);g.quadraticCurveTo(fx+12*B,fy-5*B,fx+11*B,fy+3);g.closePath();fs(g,col(c.bo||'#8a4b2c'),ink,2)};
  const rn=p.run||0,rs=Math.sin(rn),rc=Math.cos(rn);
  if(rn){leg(-2+rs*22,-3*B,4,Math.max(0,rc)*12);leg(-2-rs*22,4*B,5,Math.max(0,-rc)*12)}else{leg((-7-st*20)*B,-4*B,(-2-st*5));leg((8+st*18)*B,4*B,(2+st*7))}
  g.translate(0,hy+(rn?-Math.abs(rs)*4:0));g.rotate(ln);
  const sy=-to; // かた
  // マント
  if(cl.cape){const w=k=>Math.sin(t*3+k)*(3+wd*5);g.beginPath();g.moveTo(-8*B,sy+2);g.bezierCurveTo((-26-wd*14)*B,sy*.5,(-34-wd*30)*B+w(0),-2,(-30-wd*42)*B+w(1),24*B-wd*12);g.quadraticCurveTo((-14-wd*20)*B,20*B+w(2),(4)*B,18*B);g.lineTo(9*B,sy+2);g.closePath();fs(g,col(cl.cape),ink,2.4);g.lineWidth=1.3;g.beginPath();g.moveTo(-10*B,sy+8);g.quadraticCurveTo(-22*B-wd*20,-6,-20*B-wd*28+w(1),18*B-wd*8);g.stroke()}
  // マフラーの しっぽ
  if(c.sc){const w=k=>Math.sin(t*4.2+k)*(4+wd*7),y0=sy-1;brush(g,[[-4,y0],[-22,y0+4+w(0)],[-42-wd*14,y0+10+w(1)],[-62-wd*26,y0+4+w(2.2)]],u=>(10-u*2.5)*B,c.sc,{n:12,seed:2});brush(g,[[-4,y0+2],[-18,y0+13+w(1)],[-32-wd*16,y0+24+w(2)],[-44-wd*26,y0+22+w(3)]],u=>(8.5-u*3)*B,c.sc,{n:10,seed:8})}
  const sa=p.sw===undefined?.5:p.sw,hx=(17+(p.ax||0))*B,hy2=sy+15*B+(p.ay||0);
  // おくの うで
  g.strokeStyle=ink;g.lineWidth=9.5*B;g.beginPath();g.moveTo(5*B,sy+7*B);g.lineTo(hx-3,hy2+1);g.stroke();g.strokeStyle=col(cl.co);g.lineWidth=6*B;g.stroke();
  // 体
  const tor=()=>{g.beginPath();g.moveTo(-11*B,5*B);g.bezierCurveTo(-15*B,sy*.4,-12*B,sy*.9,-6*B,sy);g.lineTo(8*B,sy);g.bezierCurveTo(14*B,sy*.8,13*B,sy*.4,13*B,6*B);g.quadraticCurveTo(1*B,11*B,-11*B,5*B);g.closePath()};
  tor();fs(g,col(cl.co),null);g.save();g.clip();const ac=col(cl.ac||'#f0e2c0');g.fillStyle=ac;
  switch(cl.st){
    case'shima':for(let i=0;i<5;i++)g.fillRect(-20*B,sy+3+i*8*B,40*B,3.6*B);break;
    case'gi':g.strokeStyle=ink;g.lineWidth=2;g.beginPath();g.moveTo(-6*B,sy);g.lineTo(8*B,-8*B);g.moveTo(9*B,sy);g.lineTo(0,-12*B);g.stroke();break;
    case'plate':g.strokeStyle=ink;g.lineWidth=1.6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-18*B,sy+9*B+i*8*B);g.quadraticCurveTo(0,sy+14*B+i*8*B,18*B,sy+9*B+i*8*B);g.stroke()}g.fillRect(-1*B,sy,5*B,30*B);break;
    case'happi':g.fillRect(2*B,sy,4*B,50*B);g.fillRect(-20*B,-1*B,40*B,4*B);circ(g,-6*B,sy+15*B,4.6*B);g.fill();break;
    case'fuwa':for(let i=0;i<9;i++){circ(g,-14*B+i*3.6*B,6*B+Math.sin(i*2)*1.5,4.2*B);g.fill()}g.fillRect(1*B,sy,3*B,36*B);break;
    case'hono':for(let i=0;i<5;i++){g.beginPath();g.moveTo(-15*B+i*6*B,12*B);g.quadraticCurveTo(-14*B+i*6*B,-4*B,-10*B+i*6*B,-14*B+i%2*7*B);g.quadraticCurveTo(-9*B+i*6*B,0,-6*B+i*6*B,12*B);g.fill()}break;
    case'star':for(const[x,y,r]of[[-7,-22,1.6],[4,-14,2],[-4,-6,1.4],[8,-24,1.3],[7,-2,1.7],[-9,-12,1.2]]){circ(g,x*B,y*B,r*B);g.fill()}break;
    case'uroko':g.strokeStyle=ac;g.lineWidth=1.8;for(let j=0;j<5;j++)for(let i=0;i<6;i++){g.beginPath();g.arc((-14+i*6+j%2*3)*B,sy+(5+j*8)*B,3.4*B,0,Math.PI);g.stroke()}break;
    case'kappa':g.fillRect(-1*B,sy,3*B,44*B);for(let i=0;i<3;i++){circ(g,5*B,sy+10*B+i*9*B,1.8*B);g.fill()}break;
    default:g.fillRect(-20*B,-5*B,40*B,5*B)}
  g.restore();tor();fs(g,null,ink,2.4);
  if(!['plate','happi','kappa'].includes(cl.st))brush(g,[[-12*B,-3*B],[0,0],[13*B,-3*B]],4.5*B,ink,{n:6});
  if(c.sc){ell(g,1*B,sy,10.5*B,5.4*B,.05);fs(g,c.sc,ink,1.6)}
  // 頭
  g.save();g.translate(2.5*B,sy-hr*.84+br);g.rotate(-ln*.6+(p.hd||0));head(g,p,t,c,hr,ink,col);g.restore();
  // ぶきと 手前の うで
  if(c.wp&&!p.nowp){g.save();g.translate(hx,hy2);g.rotate(sa);drawWeap(g,c.wp,{ink,inv:inv&&'#f4eede'});g.restore()}
  g.strokeStyle=ink;g.lineWidth=11*B;g.beginPath();g.moveTo(-3*B,sy+8*B);g.quadraticCurveTo(2*B,sy+20*B,hx-1,hy2);g.stroke();g.strokeStyle=col(cl.sl||cl.co);g.lineWidth=7*B;g.stroke();circ(g,hx,hy2,4.6*B);fs(g,col(c.skin||SKIN),ink,1.8);
  g.restore()}
function head(g,p,t,c,hr,ink,col){
  const k=hr,hc=c.inv?'#f4eede':c.gray?'#77705f':c.hc||INK,wd=p.wind||0,w=n=>Math.sin(t*5+n)*(.03+wd*.05)-wd*.12;const P=(a,f=1)=>{poly(g,a,k);if(f){g.fillStyle=hc;g.fill();g.strokeStyle=ink;g.lineWidth=1.2;g.stroke()}};
  // うしろ髪
  if(c.hair==='pony'){brush(g,[[-.7*k,-.5*k],[-1.5*k,-.6*k+w(1)*k],[-1.9*k,.3*k+w(2)*k],[-1.7*k,1.1*k]],u=>.62*k*Math.sin(clamp(u*.8+.2)*3),hc,{n:12})}
  if(c.hair==='long'){g.beginPath();g.moveTo(-.2*k,-1*k);g.bezierCurveTo(-1.5*k,-.9*k,-1.4*k,.9*k,-1.25*k,1.9*k);g.lineTo(.1*k,1.8*k);g.lineTo(.2*k,0);g.closePath();fs(g,hc,ink,1.4)}
  if(c.hair==='bob'){g.beginPath();g.ellipse(-.14*k,-.02*k,1.18*k,1.12*k,0,0,TAU);fs(g,hc,ink,1.4)}
  ell(g,0,0,k,k*.94);fs(g,c.inv?'#0e0c0b':col(c.skin||SKIN),ink,2.2);
  if(c.hair!=='bald')0;ell(g,-.52*k,.16*k,.17*k,.23*k);fs(g,col(c.skin||SKIN),ink,1.5);
  // 目・まゆ・口
  const e=p.face||c.face||'';g.fillStyle=ink;g.strokeStyle=ink;const ey=.12*k,X=[.2*k,.7*k];
  if(!c.inv){g.fillStyle=c.gray?'rgba(0,0,0,0)':'rgba(226,96,70,.42)';ell(g,.02*k,.42*k,.16*k,.1*k);g.fill();ell(g,.8*k,.4*k,.1*k,.1*k);g.fill()}
  const ec=c.inv?'#f4eede':c.ey||ink;g.fillStyle=ec;g.strokeStyle=ec;
  if(p.shut||e==='shut'||e==='smile'){g.lineWidth=2;for(const x of X){g.beginPath();const s=e==='smile'?-1:1;g.moveTo(x-.13*k,ey);g.quadraticCurveTo(x,ey+s*.14*k,x+.13*k,ey);g.stroke()}}
  else for(const x of X){ell(g,x,ey,.115*k,(e==='wow'?.25:.2)*k);g.fill();if(!c.inv){circ(g,x+.035*k,ey-.07*k,.05*k);g.fillStyle='#fff';g.fill();g.fillStyle=ec}}
  g.lineWidth=c.brow||2.4;const bw=e==='sad'?-.09:e==='smile'||e==='wow'?0:.09,by=ey-(e==='wow'?.42:.32)*k;g.beginPath();g.moveTo(X[0]-.17*k,by-bw*.6*k);g.lineTo(X[0]+.14*k,by+bw*k);g.moveTo(X[1]-.1*k,by+bw*k);g.lineTo(X[1]+.13*k,by-bw*.4*k);g.stroke();
  g.lineWidth=1.8;g.beginPath();if(e==='wow'){g.ellipse(.48*k,.54*k,.09*k,.13*k,0,0,TAU);g.fill()}else if(e==='smile'||e==='yell'){g.moveTo(.3*k,.44*k);g.quadraticCurveTo(.48*k,.5*k,.66*k,.43*k);g.quadraticCurveTo(.5*k,.86*k,.3*k,.44*k);g.fillStyle=c.inv?'#0e0c0b':col('#b8402e');g.fill();g.stroke()}else if(e==='sad'){g.moveTo(.36*k,.6*k);g.quadraticCurveTo(.48*k,.5*k,.6*k,.6*k);g.stroke()}else{g.moveTo(.36*k,.52*k);g.quadraticCurveTo(.5*k,.58*k,.62*k,.5*k);g.stroke()}
  // 髪
  if(c.hair==='bald'){for(const s of[0,1,2])brush(g,[[-.7*k,-.35*k+s*.22*k],[-1.15*k,-.35*k+s*.26*k],[-1.35*k,-.15*k+s*.3*k]],u=>.34*k*(1-u*.7),hc,{n:6,seed:s});}
  else if(c.hair==='bob'){P([[.98,-.02],[.88,-.62],[.4,-1.02],[-.3,-1.12],[-.95,-.7],[-1.2,0],[-1.12,.8],[-.62,.86],[-.5,.2],[-.32,-.28],[.1,-.18],[.45,-.3],[.7,-.16]])}
  else if(c.hair==='pony'||c.hair==='long'){P([[1,-.05],[.92,-.6],[.45,-1.05],[-.3,-1.1],[-.9,-.75],[-1.05,-.1],[-.75,.3],[-.62,-.12],[-.1,-.42],[.25,-.12],[.5,-.48],[.78,-.12]])}
  else if(c.hair==='sage'){P([[.96,-.15],[.9,-.62],[.4,-1.08],[-.4,-1.12],[-1,-.7],[-1.16,-.05],[-1.0,.6],[-.62,.5],[-.6,-.1],[-.2,-.5],[.3,-.4],[.65,-.52]])}
  else{const a=w(0),b=w(1),d=w(2);P([[.98,-.02],[.76,-.42],[.62,-.02],[.4,-.46],[.2,.02],[0,-.44],[-.2,.06],[-.42,-.14],[-.5,.36],[-.86,.66+a],[-.82,.24],[-1.4+a,.36+b],[-1.02,-.08],[-1.62+b,-.22+a],[-1.06,-.48],[-1.48+d,-.94+b],[-.76,-.9],[-.82+a,-1.5],[-.26,-1.1],[.02+b,-1.68],[.36,-1.12],[.88+d*.5,-1.36],[.82,-.86],[1.26,-.76],[.98,-.4]])}
  if(c.beard){g.beginPath();g.moveTo(-.42*k,.3*k);g.quadraticCurveTo(.1*k,.62*k,.46*k,.4*k);g.quadraticCurveTo(.8*k,.6*k,.98*k,.3*k);g.quadraticCurveTo(1.05*k,1.2*k,.5*k,1.75*k);g.quadraticCurveTo(-.4*k,1.3*k,-.42*k,.3*k);fs(g,hc,ink,1.6)}
  if(c.hat)drawHat(g,c.hat,k,t,ink)}
// すみまる：小さな すみの 子
function sumimaru(g,p,t,c={}){const ink=c.ink||'#1b1714',b=Math.sin(t*4)*.06+(p.sq||0);g.save();g.scale(1+b,1-b);g.lineCap='round';
  brush(g,[[0,-34],[6,-46],[-3,-54]],u=>8*(1-u*.8),ink,{n:7});for(const s of[-1,1]){ell(g,s*8,-2,6,3.4);g.fillStyle=ink;g.fill()}
  const R=rng(3);g.beginPath();for(let i=0;i<=30;i++){const a=i/30*TAU,q=20*(1+Math.sin(a*5+t*2)*.03+(R()-.5)*.05);g[i?'lineTo':'moveTo'](Math.cos(a)*q,-20+Math.sin(a)*q*.94)}g.fillStyle=ink;g.fill();
  const e=p.face||'';for(const x of[3,14]){if(e==='smile'||p.shut){g.strokeStyle='#fdf8ea';g.lineWidth=2.4;g.beginPath();g.arc(x,-20,3.6,Math.PI*1.1,Math.PI*1.9);g.stroke()}else{ell(g,x,-22,4.6,e==='wow'?6.6:5.6);g.fillStyle='#fdf8ea';g.fill();circ(g,x+1.2,-21.5+(e==='sad'?1.5:0),2.4);g.fillStyle=ink;g.fill()}}
  if(e==='smile'||e==='wow'){ell(g,9,-12,3,e==='wow'?3.6:2.2);g.fillStyle='#e07a5c';g.fill()}g.fillStyle='rgba(226,96,70,.6)';ell(g,-2,-14,2.6,1.6);g.fill();ell(g,18,-14,2,1.6);g.fill();
  if(e==='sad'){ell(g,17,-15+((t*9)%8),1.6,2.6);g.fillStyle='#8fc3e0';g.fill()}g.restore()}
/* ========== 出てくる 人たち ========== */
const CH={
  takumi:{hair:'toge',skin:SKIN,cl:{st:'nuno',co:'#2f7f8c',ac:'#f0d79a'},pa:'#5b4636',bo:'#a5532f',sc:'#d8432c'},
  koharu:{B:.8,hr:18,hair:'bob',hc:'#4a2f22',cl:{st:'shima',co:'#f0b23e',ac:'#fbe9b8'},pa:'#b8573a',bo:'#c9463a',brow:1.6},
  jii:{B:1.05,hr:19,hair:'bald',hc:'#e8e2d4',beard:1,cl:{st:'gi',co:'#7b6a55',ac:'#c9b48c'},pa:'#4d463d',bo:'#3a3029',long:1,brow:4},
  momo:{B:1.02,hr:19,hair:'pony',hc:'#a8562e',cl:{st:'nuno',co:'#5f8f4a',ac:'#f2e2b0'},pa:'#7a5a3a',bo:'#6a4028',brow:1.8},
  nagi:{B:1.08,hr:19,hair:'long',hc:'#2d4a66',cl:{st:'shima',co:'#f4efe0',ac:'#3a6ea5'},pa:'#2d3f5c',bo:'#3a2c26',hat:{sh:'kaizoku',co:'#28405f',ac:'#e6bd52'},brow:2},
  tomoshi:{B:1,hr:19,hair:'sage',hc:'#5a2f3c',cl:{st:'happi',co:'#b8372c',ac:'#f5dfae'},pa:'#3c3340',bo:'#2f2622',long:1},
  hayato:{B:1.5,hr:21,hair:'toge',cl:{st:'gi',co:'#35506e',ac:'#e4d3a8',cape:'#7c2f28'},pa:'#3d3a40',bo:'#3a2a22',long:1,sc:'#d8432c',brow:3,wp:{ty:'ken',bl:'#f4f6f8',ac:'#d8a53a'}},
  kurogane:{B:1.5,hr:21,hair:'toge',hc:'#15131a',skin:'#3a3744',ey:'#ff5a3c',cl:{st:'plate',co:'#2b2935',ac:'#5a5470',cape:'#191722'},pa:'#201e28',bo:'#17151c',long:1,sc:'#4b4560',brow:3,hat:{sh:'ryu',co:'#2a2833',ac:'#6d6688'},wp:{ty:'dai',bl:'#8f8ba6',ac:'#4a4560'},ink:'#0b0a0f'}
};
// さいごの 相手：夜の マントを きた 大きな 王さま
function yonaga(g,p,t,c={}){const ink=c.ink||'#0a0912',inv=c.inv,cr=p.cr||0,ln=p.ln||0,fl=Math.sin(t*1.4)*5;g.save();g.translate(0,-10+fl+cr*14);g.rotate(ln*.5);g.lineJoin='round';g.lineCap='round';
  const w=k=>Math.sin(t*1.8+k)*7;const cloak=()=>{g.beginPath();g.moveTo(-14,-168);g.bezierCurveTo(-58,-140,-70,-60,-84+w(0),6);for(let i=0;i<6;i++){const x=-84+i*32;g.quadraticCurveTo(x+8+w(i),-20,x+32*(i<5?1:.8)+w(i+1)*.5,(i%2?-4:12))}g.bezierCurveTo(72,-50,56,-140,16,-168);g.closePath()};
  cloak();fs(g,inv?'#0e0c0b':'#1c1a3a',inv?'#f4eede':ink,4);g.save();g.clip();const R=rng(8);for(let i=0;i<46;i++){const x=-80+R()*170,y=-160+R()*170,r=.8+R()*1.7;g.globalAlpha=inv?1:.45+.55*Math.abs(Math.sin(t*1.6+i));circ(g,x,y,r);g.fillStyle=inv?'#f4eede':'#ffe9a8';g.fill()}g.globalAlpha=1;brush(g,[[-6,-160],[-20,-80],[-14,10]],10,inv?'#f4eede':'#100e22',{n:12});brush(g,[[18,-160],[34,-80],[44,0]],7,inv?'#f4eede':'#100e22',{n:12});g.restore();
  // えり
  g.beginPath();g.moveTo(-40,-150);g.quadraticCurveTo(-46,-196,-30,-214);g.quadraticCurveTo(-18,-176,4,-160);g.quadraticCurveTo(26,-176,40,-208);g.quadraticCurveTo(52,-184,38,-148);g.quadraticCurveTo(0,-128,-40,-150);fs(g,inv?'#0e0c0b':'#322c5e',inv?'#f4eede':ink,3);
  // 顔
  g.save();g.translate(6,-190);g.rotate(-ln*.4);ell(g,0,0,25,28);fs(g,inv?'#0e0c0b':'#f3efe2',inv?'#f4eede':ink,3);const ec=inv?'#e0402a':'#1c1a3a';g.fillStyle=ec;g.strokeStyle=ec;
  if(p.face==='smile'||p.shut){g.lineWidth=2.6;for(const x of[-5,14]){g.beginPath();g.arc(x,2,5,p.shut?.1*Math.PI:1.1*Math.PI,p.shut?.9*Math.PI:1.9*Math.PI);g.stroke()}g.beginPath();g.arc(5,10,5,.15*Math.PI,.85*Math.PI);g.stroke()}
  else{for(const x of[-5,14]){g.beginPath();g.moveTo(x-7,-2);g.quadraticCurveTo(x,-7+(p.face==='sad'?-2:3),x+6,0);g.quadraticCurveTo(x,6,x-7,-2);g.fill();circ(g,x,-.5,1.4);g.fillStyle='#ffd866';g.fill();g.fillStyle=ec}g.lineWidth=2;g.beginPath();if(p.face==='sad')g.arc(5,18,5,1.2*Math.PI,1.8*Math.PI);else{g.moveTo(0,14);g.lineTo(11,13)}g.stroke()}
  if(p.face==='sad'){ell(g,17,8+((t*10)%10),2,3.4);g.fillStyle='#8fc3e0';g.fill()}
  // 三日月の かんむり
  g.beginPath();g.arc(2,-44,30,.12*Math.PI,.9*Math.PI);g.arc(2,-54,29,.82*Math.PI,.2*Math.PI,true);g.closePath();fs(g,inv?'#f4eede':'#f2cf5b',inv?'#f4eede':ink,2.4);g.restore();
  // 三日月の つえ
  const sa=p.sw===undefined?.1:p.sw;g.save();g.translate(44,-96);g.rotate(sa*.6-.9);brush(g,[[-60,0],[74,0]],7,inv?'#f4eede':ink,{n:8});g.beginPath();g.arc(98,0,30,.55*Math.PI,1.45*Math.PI,true);g.arc(84,0,30,1.38*Math.PI,.62*Math.PI);g.closePath();fs(g,inv?'#f4eede':'#f6dc7a',inv?'#f4eede':ink,2.6);g.restore();
  brush(g,[[16,-128],[40,-120],[46,-94]],u=>24-u*6,inv?'#f4eede':'#322c5e',{n:9});circ(g,45,-93,7);fs(g,inv?'#0e0c0b':'#f3efe2',inv?'#f4eede':ink,2);g.restore()}
/* うみの ぬし */
function umibozu(g,p,t,c){const ink=c.ink||INK,inv=c.inv,ln=p.ln||0,cr=p.cr||0,f=(p.wing||0);g.save();g.rotate(ln*.35);g.translate(0,cr*12+Math.sin(t*1.6)*4);
  const bd=()=>{g.beginPath();g.moveTo(-86,14);g.bezierCurveTo(-92,-70,-74,-176,4,-180);g.bezierCurveTo(80,-176,96,-76,88,14);g.closePath()};bd();fs(g,inv?'#0e0c0b':'#23303a',inv?'#f4eede':ink,4);g.save();g.clip();for(let i=0;i<9;i++)brush(g,[[-96+i*15,16],[-88+i*18,-60-Math.sin(i)*20],[-50+i*12,-150+i*3]],u=>11*(1-u*.7),inv?'rgba(244,238,222,.5)':`rgba(120,164,184,${.10+i%3*.07})`,{n:10,seed:i+4});g.restore();
  for(const[x,s]of[[8,1.05],[54,.95]]){ell(g,x,-112,17*s,20*s);fs(g,inv?'#f4eede':'#fbf3d4',ink,3);circ(g,x+5,-109,7.5*s);g.fillStyle=inv?'#e0402a':'#1b1714';g.fill();circ(g,x+7,-113,2.4);g.fillStyle='#fff';g.fill();brush(g,[[x-20,-136],[x,-138+ (x>30?6:-4)],[x+18,-130]],7,inv?'#f4eede':ink,{n:7,seed:x|0})}
  g.beginPath();g.moveTo(-6,-74);g.quadraticCurveTo(32,-58-f*8,74,-76);g.quadraticCurveTo(40,-34-f*14,-6,-74);fs(g,inv?'#f4eede':'#e07a5c',inv?'#f4eede':ink,3);g.fillStyle='#fbf3d4';for(let i=0;i<4;i++){g.beginPath();g.moveTo(10+i*14,-67+Math.abs(i-1.5)*-1);g.lineTo(16+i*14,-56);g.lineTo(22+i*14,-68);g.fill()}
  // うで
  const sa=p.sw===undefined?.2:p.sw;for(const[s,a]of[[-1,-.6],[1,sa]]){const x0=s*74,ex=x0+s*Math.cos(a)*52,ey=-60+Math.sin(a)*62;brush(g,[[x0-s*10,-56],[x0+s*22,-70],[ex,ey]],u=>30-u*8,inv?'#f4eede':'#23303a',{n:10,seed:3});for(let k=-1;k<2;k++)brush(g,[[ex,ey],[ex+s*12+k*7,ey+k*9-4],[ex+s*22+k*9,ey+k*12+6]],u=>11*(1-u*.4),inv?'#f4eede':'#23303a',{n:6,seed:k+5})}
  // なみ
  for(let i=0;i<7;i++){const x=-112+i*36,y=8+Math.sin(t*2+i)*3;brush(g,[[x-16,y+8],[x,y-14],[x+20,y-12],[x+16,y-2]],u=>9*(1-u*.7),inv?'#f4eede':'#3a6f96',{n:9,seed:i+1});}
  brush(g,[[-120,14],[0,10],[124,14]],14,inv?'#f4eede':'#2c5a7e',{n:20,dry:inv?0:10,seed:3,pap:'#bcd3dc'});g.restore()}
/* 九本の しっぽの きつね */
function kyubi(g,p,t,c){const ink=c.ink||INK,inv=c.inv,ln=p.ln||0,cr=p.cr||0,W=inv?'#0e0c0b':'#fbf3e2',A=inv?'#f4eede':'#d8542e',L=inv?'#f4eede':ink;g.save();g.lineJoin='round';g.lineCap='round';g.rotate(ln*.4);
  for(let i=0;i<9;i++){const a=-2.75+i*.2+Math.sin(t*1.7+i*.7)*.07-(p.wing||0)*.12*(i-4)*.3,l=118+Math.sin(i*1.4)*12;const ex=-34+Math.cos(a)*l*.94,ey=-50+Math.sin(a)*l*1.12,mx=-34+Math.cos(a+.34)*l*.55,my=-46+Math.sin(a+.34)*l*.62;const wf=k=>u=>k*Math.sin(clamp(u*.93+.05)*Math.PI);brush(g,[[-34,-42],[mx,my],[ex,ey]],wf(33),L,{n:14,seed:i+1,rough:.05});brush(g,[[-34,-42],[mx,my],[ex,ey]],wf(27),i%2?W:A,{n:14,seed:i+1,rough:.05});brush(g,[[lerp(mx,ex,.45),lerp(my,ey,.45)],[lerp(mx,ex,.75),lerp(my,ey,.75)],[ex,ey]],u=>17*Math.sin(clamp(u*.9+.08)*Math.PI),i%2?A:W,{n:8,seed:i})}
  const lg=(x,s,k)=>{g.beginPath();g.moveTo(x-11,-44+cr*8);g.quadraticCurveTo(x-5+k*.3,-26,x-4+k,-3);g.lineTo(x+7+k,-3);g.quadraticCurveTo(x+3+k*.6,-26,x+12,-44+cr*8);g.closePath();fs(g,W,L,2.6);rr(g,x-6+k,-8,17,9,4);fs(g,A,L,2.2)};const s=(p.st||0)*18;lg(-36,1,-s);lg(26,1,s*.6);lg(-24,1,-s*.3);lg(40,1,s);
  g.beginPath();g.moveTo(-50,-48+cr*10);g.bezierCurveTo(-46,-84,20,-82,42,-92+cr*14);g.bezierCurveTo(66,-70,58,-34,30,-32+cr*8);g.quadraticCurveTo(-20,-26,-50,-48+cr*10);fs(g,W,L,3);for(let i=0;i<5;i++)brush(g,[[34+i*5,-86+i*7+cr*12],[42+i*3,-66+i*6],[34+i*4,-48+i*4]],6,i%2?A:L,{n:6,seed:i});
  g.save();g.translate(52,-106+cr*16);g.rotate(-ln*.5);g.scale(1.32,1.25);for(const[x,k]of[[-18,-1],[10,1]]){poly(g,[[x-9,-12],[x+k*3-4,-48],[x+13,-16]]);fs(g,A,L,2.6);poly(g,[[x-3,-16],[x+k*3-3,-36],[x+7,-18]]);g.fillStyle=inv?'#0e0c0b':'#3a2620';g.fill()}
  g.beginPath();g.moveTo(-30,-8);g.quadraticCurveTo(-22,-28,2,-28);g.quadraticCurveTo(26,-26,28,-8);g.quadraticCurveTo(38,0,42,9);g.quadraticCurveTo(28,20,8,20);g.quadraticCurveTo(-26,16,-30,-8);fs(g,W,L,3);circ(g,41,8,4);g.fillStyle=L;g.fill();g.fillStyle=A;for(const x of[-8,20]){g.beginPath();g.moveTo(x-10,-12);g.quadraticCurveTo(x,-22,x+11,-9);g.quadraticCurveTo(x,-14,x-10,-12);g.fill()}g.strokeStyle=inv?'#e0402a':ink;g.lineWidth=3;for(const x of[-6,20]){g.beginPath();g.moveTo(x-8,-2);g.quadraticCurveTo(x,-10,x+8,-1);g.stroke()}g.lineWidth=2;g.beginPath();g.moveTo(22,14);g.quadraticCurveTo(32,17,39,11);g.stroke();circ(g,6,-20,3);g.fillStyle=A;g.fill();g.restore();
  // 青い 火
  for(let i=0;i<3;i++){const a=t*1.3+i*2.1,x=Math.cos(a)*96,y=-120+Math.sin(a*1.3)*26,q=1+Math.sin(t*9+i)*.12;g.beginPath();g.moveTo(x,y-20*q);g.quadraticCurveTo(x+13,y-2,x,y+9);g.quadraticCurveTo(x-13,y-2,x,y-20*q);fs(g,inv?'#f4eede':'#5fb7d6',L,2)}g.restore()}
/* とけいガエル：もとの 大ガマの おなかに とけいを つける */
function tokigama(g,p,t,c){gama(g,p,t,c);const inv=c.inv;g.save();g.translate(30,-32);circ(g,0,0,31);fs(g,inv?'#0e0c0b':'#f6ead0',c.ink,4);g.strokeStyle=c.ink;g.lineWidth=2.4;for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(Math.cos(a)*24,Math.sin(a)*24);g.lineTo(Math.cos(a)*28,Math.sin(a)*28);g.stroke()}const h=(a,l,w)=>{g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.lineTo(Math.sin(a)*l,-Math.cos(a)*l);g.stroke()};h(t*2.2,20,3);h(t*.4,13,4.4);circ(g,0,0,3.4);g.fillStyle=c.red;g.fill();g.restore()}
function owl(g,p,t,c={}){const ink=INK,G=c.gray,b=G?'#cdc6b4':'#9a6a3c',l=G?'#ded7c6':'#f0dcb4',w=(p.wing||0);g.save();g.lineJoin='round';for(const s of[-1,1]){g.strokeStyle=ink;g.lineWidth=3;g.beginPath();g.moveTo(s*10-6,-2);g.lineTo(s*10,-8);g.lineTo(s*10+7,-1);g.stroke()}
  g.beginPath();g.moveTo(-34,-40);g.bezierCurveTo(-40,-104,40,-104,36,-40);g.bezierCurveTo(34,2,-30,2,-34,-40);fs(g,b,ink,3);ell(g,6,-32,21,25);fs(g,l,null);g.strokeStyle=ink;g.lineWidth=1.6;for(let j=0;j<3;j++)for(let i=0;i<3;i++){g.beginPath();g.arc(-4+i*10+j%2*4,-40+j*11,4,0,Math.PI);g.stroke()}
  brush(g,[[-28,-60],[-42-w*16,-34-w*20],[-28-w*20,-10-w*30]],u=>18*(1-u*.5),ink,{n:8});for(const s of[-1,1])poly(g,[[s*18+2,-84],[s*30+2,-104],[s*8+2,-90]]),fs(g,b,ink,2.4);
  for(const x of[-9,18]){circ(g,x,-70,13);fs(g,'#fbf3e0',ink,2.6);circ(g,x+2,-69,p.shut?0:6);g.fillStyle=ink;g.fill();if(!p.shut){circ(g,x+4,-72,2);g.fillStyle='#fff';g.fill()}else{g.lineWidth=2.4;g.beginPath();g.moveTo(x-7,-69);g.lineTo(x+7,-69);g.stroke()}}
  g.strokeStyle=G?ink:'#b98a2c';g.lineWidth=2;circ(g,18,-70,16);g.stroke();g.beginPath();g.moveTo(34,-66);g.quadraticCurveTo(42,-46,34,-30);g.stroke();poly(g,[[1,-66],[10,-66],[7,-54]]);fs(g,G?'#bbb':'#e0a63a',ink,2);g.restore()}
function bear(g,p,t,c={}){const ink=INK,G=c.gray,b=G?'#d5cfc0':'#f4f1ea',s=G?'#bbb4a4':'#6f8fc0';g.save();g.lineJoin='round';for(const x of[-22,22]){rr(g,x-15,-22,30,24,10);fs(g,b,ink,3)}g.beginPath();g.moveTo(-46,-20);g.bezierCurveTo(-54,-110,54,-110,48,-20);g.quadraticCurveTo(0,-2,-46,-20);fs(g,b,ink,3);for(const x of[-28,34]){circ(g,x,-146,12);fs(g,b,ink,3)}ell(g,4,-122,42,36);fs(g,b,ink,3);brush(g,[[-38,-90],[0,-82],[44,-90]],14,s,{n:12,rough:.05});brush(g,[[-20,-88],[-34,-66],[-28,-44]],u=>12-u*2,s,{n:8});
  ell(g,20,-112,17,13);fs(g,G?'#e6e0d2':'#fffaf0',ink,2);ell(g,26,-119,6,4.4);g.fillStyle=ink;g.fill();g.lineWidth=2;g.strokeStyle=ink;g.beginPath();g.moveTo(24,-114);g.quadraticCurveTo(20,-104,12,-108);g.stroke();for(const x of[0,32]){if(p.shut||p.face==='smile'){g.beginPath();g.arc(x,-128,4.6,1.1*Math.PI,1.9*Math.PI);g.stroke()}else{ell(g,x,-130,3.4,4.6);g.fill()}}
  brush(g,[[36,-76],[56,-60],[50,-40]],u=>20-u*4,b,{n:8});g.save();g.translate(52,-42);g.rotate(-.7);rr(g,-8,-7,40,14,4);fs(g,G?'#aaa':'#b98a2c',ink,2.4);rr(g,30,-9,22,18,4);fs(g,G?'#999':'#8a5f22',ink,2.4);g.restore();g.restore()}
