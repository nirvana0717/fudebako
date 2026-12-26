// 10. おばけの ひみつ写真：白と黒の 点だけの 絵。がいこつ記者が、おばけの 決めポーズを とる。
'use strict';
DEFS[10]=()=>{
const F='Dot',INK='#17142a',PAP='#f3ecd2',LW=195;
const c=v=>{v=v|0;return`rgb(${v},${v},${v})`};
const box=(g,x,y,w,h,f,l,lw=1)=>{g.fillStyle=c(f);g.fillRect(x,y,w,h);if(l!==undefined){g.strokeStyle=c(l);g.lineWidth=lw;g.strokeRect(x+.5,y+.5,w-1,h-1)}};
const ln=(g,P,v,w=1)=>{g.strokeStyle=c(v);g.lineWidth=w;g.lineCap='round';g.lineJoin='round';poly(g,P,0);g.stroke()};
const fs=(g,f,l,w=1.2)=>{if(f!==null){g.fillStyle=c(f);g.fill()}if(l!==undefined){g.strokeStyle=c(l);g.lineWidth=w;g.lineJoin='round';g.stroke()}};
/* ---------- 点々に する ---------- */
const B8=(()=>{let m=[[0]];for(let k=0;k<3;k++){const n=m.length,q=[];for(let y=0;y<n*2;y++){q.push([]);for(let x=0;x<n*2;x++)q[y].push(m[y%n][x%n]*4+[[0,2],[3,1]][y/n|0][x/n|0])}m=q}return Uint8Array.from(m.flat().map(v=>v*3.8+6|0))})();
const rgba=h=>255<<24|parseInt(h.slice(5,7),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16);
const A32=rgba(INK),B32=rgba(PAP);
function dither(src,dst,w,h){const s=src.getImageData(0,0,w,h).data,o=dst.createImageData(w,h),u=new Uint32Array(o.data.buffer);for(let y=0,i=0;y<h;y++){const r=(y&7)<<3;for(let x=0;x<w;x++,i++)u[i]=s[i<<2]>B8[r|(x&7)]?B32:A32}dst.putImageData(o,0,0)}
const low=(w,h)=>{const k=mkCanvas(w,h);k.g=k.getContext('2d',{willReadFrequently:true});return k};
/* ---------- おばけ ---------- */
// p: 0=ふつう 1=決めポーズ。kind で かざりが かわる
function ghost(g,x,y,s,t,p,kind=0,f=1){g.save();g.translate(x,y);g.scale(s*f,s);const w=k=>Math.sin(t*5+k)*1.6;
  g.beginPath();g.moveTo(-15,20+w(0));g.bezierCurveTo(-17,2,-16,-19,0,-19);g.bezierCurveTo(16,-19,17,2,15,20+w(3));g.quadraticCurveTo(11,14+w(2),7.5,20+w(2));g.quadraticCurveTo(3.5,14+w(1),0,20+w(1));g.quadraticCurveTo(-3.5,14,-7.5,20+w(4));g.quadraticCurveTo(-11,14,-15,20+w(0));fs(g,250,0,1.6);
  g.fillStyle=c(165);g.beginPath();g.moveTo(9,-13);g.bezierCurveTo(15,-6,15,8,13,16);g.bezierCurveTo(10,10,12,-2,9,-13);g.fill();
  const arm=(sx,a,l)=>{const ex=sx*13+Math.cos(a)*l*sx,ey=1+Math.sin(a)*l;ln(g,[[sx*12,2],[ex,ey]],0,8.4);ln(g,[[sx*12,2],[ex,ey]],250,5.6);return[ex,ey]};
  if(p){const j=Math.sin(t*14);if(kind===0){arm(-1,-1.1+j*.15,11);arm(1,-1.1-j*.15,11)}else if(kind===1){arm(-1,.6,7);const h=arm(1,-1.2,12);ln(g,[[h[0]-1,h[1]],[h[0]-4,h[1]-8]],0,4.4);ln(g,[[h[0]+1,h[1]],[h[0]+4,h[1]-8]],0,4.4);ln(g,[[h[0]-1,h[1]],[h[0]-4,h[1]-8]],250,2);ln(g,[[h[0]+1,h[1]],[h[0]+4,h[1]-8]],250,2)}else if(kind===2){arm(-1,-.2+j*.4,12);arm(1,-.2-j*.4,12)}else{arm(-1,-.9,10);arm(1,.7,9)}}else{arm(-1,.7,5);arm(1,.7,5)}
  g.fillStyle=c(0);
  if(p&&kind===0){ell(g,-6,-6,3.6,4.6);g.fill();ell(g,6,-6,3.6,4.6);g.fill();g.fillStyle=c(255);circ(g,-5,-8,1.3);g.fill();circ(g,7,-8,1.3);g.fill();g.beginPath();g.moveTo(-8,2);g.quadraticCurveTo(0,0,8,2);g.quadraticCurveTo(7,10,0,10);g.quadraticCurveTo(-7,10,-8,2);fs(g,0);g.beginPath();ell(g,1,10,3.6,6);fs(g,140,0,1.2)}
  else if(p&&kind===1){ln(g,[[-9,-5],[-6,-8],[-3,-5]],0,2);ln(g,[[3,-5],[6,-8],[9,-5]],0,2);g.beginPath();g.arc(0,1,5,0,Math.PI);g.closePath();fs(g,0)}
  else if(p&&kind===2){ln(g,[[-9,-8],[-4,-5],[-9,-3]],0,2);ln(g,[[9,-8],[4,-5],[9,-3]],0,2);ell(g,0,4,4,5);fs(g,0)}
  else if(p){ell(g,-6,-6,3,4);g.fill();ln(g,[[3,-6],[9,-6]],0,2);g.beginPath();g.arc(1,1,5,.1,Math.PI-.4);g.lineWidth=1.8;g.strokeStyle=c(0);g.stroke()}
  else{const l=Math.sin(t*1.3)*1.5;ell(g,-5+l,-6,2.3,3.4);g.fill();ell(g,5+l,-6,2.3,3.4);g.fill();ell(g,l,1,1.8,1.4);g.fill()}
  g.fillStyle=c(150);ell(g,-10.5,-1,2.6,1.5);g.fill();ell(g,10.5,-1,2.6,1.5);g.fill();
  if(kind===1){g.save();g.translate(7,-18);g.rotate(.35);for(const q of[-1,1]){poly(g,[[0,0],[q*8,-5],[q*8,4]]);fs(g,90,0)}circ(g,0,0,2.4);fs(g,230,0);g.restore()}
  if(kind===2){g.beginPath();g.moveTo(-9,-16);g.bezierCurveTo(-16,-30,-4,-32,0,-27);g.bezierCurveTo(5,-33,16,-29,9,-16);g.closePath();fs(g,255,0,1.4);box(g,-9,-19,18,4,210,0)}
  if(kind===3){box(g,-8,-31,16,13,30,0);box(g,-12,-20,24,3,30,0);box(g,-8,-23,16,2,220);ln(g,[[-7,0],[-2,-1],[0,-2],[2,-1],[7,0]],0,2.6)}
  g.restore()}
/* ---------- がいこつ記者 ホネ山 ---------- */
function hone(g,x,y,s,t,m={}){g.save();g.translate(x,y);g.scale(s,s);const sh=m.scare?rnd(-1.6,1.6):0;g.translate(sh,m.scare?rnd(-1,1):0);
  // コート
  g.beginPath();g.moveTo(-24,46);g.bezierCurveTo(-25,20,-15,13,0,13);g.bezierCurveTo(15,13,25,20,24,46);g.closePath();fs(g,96,0,1.8);poly(g,[[-13,14],[0,30],[-9,38],[-20,20]]);fs(g,140,0,1.4);poly(g,[[13,14],[0,30],[9,38],[20,20]]);fs(g,140,0,1.4);poly(g,[[-3,17],[3,17],[4,30],[0,35],[-4,30]]);fs(g,15,0);
  ln(g,[[0,8],[0,15]],0,7);ln(g,[[0,8],[0,15]],240,4);
  g.save();g.translate(0,m.scare?-5-Math.abs(Math.sin(t*30))*2:Math.sin(t*2.6)*.7);g.rotate((m.tilt||0)+Math.sin(t*1.7)*.04);
  // あご
  const jw=m.scare?8:m.talk?Math.abs(Math.sin(t*17))*3.5:m.smile?1.5:Math.abs(Math.sin(t*24))*.9;g.save();g.translate(0,jw);g.beginPath();g.moveTo(-9,2);g.quadraticCurveTo(-9,12,0,12);g.quadraticCurveTo(9,12,9,2);g.closePath();fs(g,238,0,1.6);for(let i=-2;i<=2;i++)ln(g,[[i*3,2],[i*3,5]],0,.9);g.restore();
  g.beginPath();g.moveTo(-10,4);g.bezierCurveTo(-20,-2,-19,-27,0,-27);g.bezierCurveTo(19,-27,20,-2,10,4);g.closePath();fs(g,252,0,1.8);for(let i=-2;i<=2;i++)ln(g,[[i*3.4,1],[i*3.4,4]],0,.9);ln(g,[[-9,.6],[9,.6]],0,.9);
  g.fillStyle=c(150);g.beginPath();g.moveTo(12,-20);g.bezierCurveTo(18,-12,16,-4,11,1);g.bezierCurveTo(12,-8,13,-13,12,-20);g.fill();
  for(const q of[-1,1]){ell(g,q*7,-9,5.2,m.scare?7:m.smile?4.4:5.8);fs(g,0);if(!m.smile){circ(g,q*7+(m.lx||0),-9+(m.ly||0),m.scare?1.1:1.9);fs(g,255)}else ln(g,[[q*7-3,-8],[q*7,-11],[q*7+3,-8]],255,1.4)}
  poly(g,[[0,-5],[-2.6,-.6],[2.6,-.6]]);fs(g,0);
  g.save();g.translate(0,m.scare?-9:0);g.rotate(-.07);g.beginPath();g.ellipse(0,-20,25,5.5,0,0,TAU);fs(g,70,0,1.8);g.beginPath();g.moveTo(-15,-21);g.bezierCurveTo(-16,-41,-6,-40,0,-36);g.bezierCurveTo(6,-41,16,-40,15,-21);g.quadraticCurveTo(0,-15,-15,-21);fs(g,85,0,1.8);g.beginPath();g.moveTo(-15.5,-25);g.quadraticCurveTo(0,-18,15.5,-25);g.lineTo(15,-20);g.quadraticCurveTo(0,-13,-15,-20);g.closePath();fs(g,10);g.save();g.translate(9,-27);g.rotate(.2);box(g,-6,-6,12,8,255,0);ln(g,[[-4,-3.5],[4,-3.5]],0,.9);ln(g,[[-4,-.8],[2,-.8]],0,.9);g.restore();g.restore();
  if(m.scare)for(const q of[-1,1])for(let i=0;i<3;i++)ln(g,[[q*(21+i*3),-14+i*8],[q*(27+i*3),-17+i*9]],255,1.3);
  g.restore();
  // カメラ
  if(!m.nocam){g.save();g.translate(m.cx||0,33+(m.cy||0));for(const q of[-1,1]){ln(g,[[q*19,10],[q*13,3]],0,7);ln(g,[[q*19,10],[q*13,3]],240,4.4)}rr(g,-13,-9,26,17,2);fs(g,40,0,1.6);box(g,-11,-13,8,5,60,0);circ(g,0,0,6.4);fs(g,200,0,1.5);circ(g,0,0,3.4);fs(g,20);circ(g,-1.3,-1.3,1);fs(g,255);circ(g,16,-17,8);fs(g,225,0,1.5);circ(g,16,-17,3.6);fs(g,255,0,1);ln(g,[[13,-9],[14,-11]],0,2);g.restore()}
  g.restore()}
/* ---------- へや ---------- */
const candle=(g,x,y,t,s=1)=>{box(g,x-1.5*s,y-7*s,3*s,7*s,240,0);const f=Math.sin(t*13+x)*1.1;g.beginPath();g.moveTo(x-2.4*s,y-8*s);g.quadraticCurveTo(x-2*s,y-12*s,x+f,y-16*s);g.quadraticCurveTo(x+3*s,y-11*s,x+2.4*s,y-8*s);g.closePath();fs(g,255,0,.8)};
const ROOMS=[
 {n:'げんかんホール',lights:[[62,.52],[133,.52]],
  bg(g,H){const fl=H*.72;box(g,0,0,LW,H,60);for(let x=0;x<LW;x+=13){g.fillStyle=c(x%26?72:52);g.fillRect(x,0,13,fl)}for(let y=12;y<fl-30;y+=22)for(let x=6;x<LW;x+=26){const k=x+(y/22%2|0)*13;g.save();g.translate(k,y);g.fillStyle=c(100);ell(g,0,-3,2,4);g.fill();ell(g,-3,2,3,1.6,.6);g.fill();ell(g,3,2,3,1.6,-.6);g.fill();g.restore()}
   box(g,0,fl-28,LW,28,40,0);for(let x=3;x<LW;x+=19)box(g,x,fl-24,15,19,58,10);box(g,0,fl-31,LW,4,130,0);
   box(g,0,fl,LW,H-fl,120);for(let i=-14;i<16;i++)ln(g,[[98+i*12,fl],[98+i*34,H]],70,1);for(let i=1;i<6;i++){const y=fl+(H-fl)*(i/6)**1.6;ln(g,[[0,y],[LW,y]],70,1)}
   poly(g,[[66,fl+3],[130,fl+3],[158,H],[38,H]]);fs(g,48,0);poly(g,[[72,fl+5],[124,fl+5],[146,H],[50,H]]);fs(g,95,0)},
  window(g,H,t,li){const y=H*.17,h=H*.3;box(g,72,y,52,h,20,0,2);g.save();g.beginPath();g.rect(74,y+2,48,h-4);g.clip();box(g,72,y,52,h,li>0?250:62);circ(g,108,y+20,10);fs(g,250);circ(g,104,y+17,9);fs(g,li>0?250:62);for(let i=0;i<3;i++){const x=((t*7+i*31)%90)+50;ell(g,x,y+26+i*13,15,4);fs(g,li>0?150:96)}if(li>0)ln(g,[[88,y],[94,y+16],[86,y+22],[96,y+44],[90,y+48],[97,y+70]],0,2.4);poly(g,[[72,y+h],[80,y+h-22],[84,y+h-30],[88,y+h-20],[104,y+h-26],[108,y+h-34],[112,y+h-22],[126,y+h]]);fs(g,12);g.restore();for(const x of[89,106])ln(g,[[x,y],[x,y+h]],0,2.4);ln(g,[[72,y+h*.5],[124,y+h*.5]],0,2.4)},
  fg(g,H,t){const fl=H*.72;// カーテン
   for(const q of[-1,1]){const x=98+q*28;g.beginPath();g.moveTo(x-9*q,H*.15);g.quadraticCurveTo(x+q*2,H*.32,x+q*9,H*.5);g.lineTo(x+q*13,H*.5);g.lineTo(x+q*13,H*.15);g.closePath();fs(g,150,0,1.4);for(let i=0;i<3;i++)ln(g,[[x-q*(5-i*6),H*.15],[x+q*(6+i*3),H*.5]],60,1)}box(g,60,H*.14,76,5,200,0);for(const[x,y]of ROOMS[0].lights){ln(g,[[x,H*y+4],[x,H*y+10],[x>98?x+6:x-6,H*y+12]],0,2.4);candle(g,x,H*y+3,t,1)}}},
 {n:'だいしょくどう',lights:[[70,.585],[126,.585]],
  bg(g,H){const fl=H*.74;box(g,0,0,LW,H,44);for(let y=0;y<fl;y+=13)for(let x=(y/13%2|0)*13-13;x<LW;x+=26){box(g,x,y,26,13,40+((x*7+y*3)%5)*9,8)}box(g,0,fl,LW,H-fl,150);for(let y=0;y<8;y++)for(let x=-9;x<10;x++){if((x+y)%2)continue;const y0=fl+(H-fl)*(y/8)**1.4,y1=fl+(H-fl)*((y+1)/8)**1.4,k0=11+y*3.2,k1=11+(y+1)*3.2;poly(g,[[98+x*k0,y0],[98+(x+1)*k0,y0],[98+(x+1)*k1,y1],[98+x*k1,y1]]);fs(g,55)}},
  window(g,H,t,li){const y=H*.2;g.beginPath();g.moveTo(80,y+58);g.lineTo(80,y+16);g.arc(98,y+16,18,Math.PI,0);g.lineTo(116,y+58);g.closePath();fs(g,li>0?250:70,0,2.4);if(li>0)ln(g,[[104,y],[98,y+20],[106,y+26],[96,y+50]],0,2.4);ln(g,[[98,y-2],[98,y+58]],0,2);ln(g,[[80,y+18],[116,y+18]],0,2);ln(g,[[80,y+38],[116,y+38]],0,2)},
  fg(g,H,t){const y=H*.66;for(const[x,yy]of ROOMS[1].lights)candle(g,x,H*yy+8,t,1.1);box(g,40,y,116,7,235,0,1.4);g.beginPath();g.moveTo(40,y+7);for(let i=0;i<=8;i++){g.lineTo(40+i*14.5,y+24+(i%2?7:0))}g.lineTo(156,y+7);g.closePath();fs(g,220,0,1.4);for(let i=1;i<8;i++)ln(g,[[40+i*14.5,y+8],[40+i*14.5,y+22+(i%2?7:0)]],130,1);for(const x of[50,146])ln(g,[[x,y+28],[x,H*.8]],20,5);ell(g,56,y-2,9,2.6);fs(g,250,0);g.beginPath();g.moveTo(49,y-3);g.quadraticCurveTo(56,y-15,63,y-3);g.closePath();fs(g,120,0);ell(g,140,y-2,8,2.4);fs(g,250,0);for(let i=0;i<3;i++){circ(g,136+i*4,y-5-(i%2)*3,3);fs(g,170,0,1)}}}];
// かくれる 物。k: 0 かくれ〜1 出た  w: がたがた  p: 決めポーズ
const SPOTS=[
 [{x:28,y:.27,kind:3,o:4,snd:'カタ…',draw(g,H,t,k,w,p){const y=H*this.y+w;box(g,8+w,y-27,41,52,215,0,2);box(g,12+w,y-23,33,44,40,0);if(k<.1){ell(g,28,y+18,13,10);fs(g,90,0);ell(g,28,y-1,8,10);fs(g,200,0);box(g,21,y-17,14,8,20,0);box(g,17,y-10,22,2,20);ln(g,[[23,y+4],[28,y+2],[33,y+4]],0,2);circ(g,25,y-3,1.2);fs(g,0);circ(g,31,y-3,1.2);fs(g,0)}else{g.save();g.beginPath();g.rect(p?-20:13,p?-20:y-22,p?120:31,p?H:42);g.clip();ghost(g,28+k*7*(p?1:0),y+8-k*4,.8+k*.28,t,p,3);g.restore()}}},
  {x:168,y:.36,kind:0,o:-30,snd:'ボーン',draw(g,H,t,k,w,p){const y=H*this.y,fl=H*.72;if(k>0)ghost(g,168-k*4,y-6-k*24,.95,t,p,0);box(g,152+w,y-14,32,fl-y+12,70,0,2);box(g,155+w,y+24,26,fl-y-32,30,0);const a=Math.sin(t*3)*.32;ln(g,[[168+w,y+26],[168+Math.sin(a)*26,y+26+Math.cos(a)*28]],220,1.6);circ(g,168+Math.sin(a)*30,y+26+Math.cos(a)*32,4.5);fs(g,250,0);circ(g,168+w,y+4,12);fs(g,250,0,1.8);ln(g,[[168+w,y+4],[168+w+Math.cos(t)*7,y+4+Math.sin(t)*7]],0,1.6);ln(g,[[168+w,y+4],[168+w,y-1]],0,2);box(g,149+w,y-18,38,5,120,0);poly(g,[[152+w,y-18],[168+w,y-29+k*7],[184+w,y-18]]);if(k<.3)fs(g,110,0,1.6)}},
  {x:28,y:.61,kind:2,o:-24,snd:'ガシャ',draw(g,H,t,k,w,p){const y=H*this.y,fl=H*.76;g.save();g.translate(28+w,y);for(const q of[-1,1]){box(g,q*8-4,24,8,fl-y-26,165,0);poly(g,[[q*8-5,fl-y-4],[q*8+5,fl-y-4],[q*8+5+q*3,fl-y],[q*8-5+q*3,fl-y]]);fs(g,120,0)}g.beginPath();g.moveTo(-15,2);g.quadraticCurveTo(0,-5,15,2);g.lineTo(11,26);g.lineTo(-11,26);g.closePath();fs(g,185,0,1.6);ln(g,[[0,0],[0,25]],60,1.2);for(const q of[-1,1]){circ(g,q*17,4,6);fs(g,215,0,1.4);ln(g,[[q*18,8],[q*20,24]],0,6.4);ln(g,[[q*18,8],[q*20,24]],175,3.8)}ln(g,[[22,-34],[22,fl-y]],0,3.4);ln(g,[[22,-34],[22,fl-y]],200,1.6);poly(g,[[22,-52],[27,-38],[22,-32],[17,-38]]);fs(g,235,0,1.2);if(k>0){ghost(g,0,-12-k*13,.86,t,p,2)}g.save();g.translate(0,-10-k*41);g.rotate(k*.35*Math.sin(t*6));g.beginPath();g.moveTo(-10,8);g.lineTo(-10,-3);g.quadraticCurveTo(0,-15,10,-3);g.lineTo(10,8);g.closePath();fs(g,205,0,1.6);box(g,-8,-2,16,3,0);for(let i=-2;i<3;i++)ln(g,[[i*3,3],[i*3,6]],0,1);g.beginPath();g.moveTo(0,-9);g.quadraticCurveTo(-3,-22,-13,-18);g.quadraticCurveTo(-6,-14,0,-9);fs(g,90,0);g.restore();g.restore()}},
  {x:98,y:.41,kind:1,o:0,snd:'ひらり',back:1,draw(g,H,t,k,w,p){if(k>0)ghost(g,98+Math.sin(t*2)*3,H*this.y+22-k*24,.98,t,p,1);ln(g,[[74,H*.485],[122,H*.485]],0,3);box(g,70,H*.475,56,5,150,0)}}],
 [{x:98,y:.19,kind:0,o:-6,snd:'ギィ…',draw(g,H,t,k,w,p){const a=Math.sin(t*1.6)*.05+w*.03+k*Math.sin(t*4)*.13;g.save();g.translate(98,0);g.rotate(a);const y=H*this.y;ln(g,[[0,-5],[0,y-6]],0,3);ln(g,[[0,-5],[0,y-6]],180,1);if(k>0)ghost(g,0,y-8-k*5,.98,t,p,0);g.beginPath();g.ellipse(0,y+10,36,7,0,0,TAU);fs(g,null,0,5);g.beginPath();g.ellipse(0,y+10,36,7,0,0,TAU);fs(g,null,200,2.4);ln(g,[[0,y-6],[-34,y+8]],0,1.4);ln(g,[[0,y-6],[34,y+8]],0,1.4);for(const x of[-34,-17,0,17,34])candle(g,x,y+12-(Math.abs(x)>30?3:-4),t,.8);for(let i=0;i<7;i++){poly(g,[[-30+i*10,y+17],[-27+i*10,y+23],[-30+i*10,y+29],[-33+i*10,y+23]]);fs(g,245,0,1)}g.restore()}},
  {x:30,y:.5,kind:2,o:14,snd:'パチパチ',draw(g,H,t,k,w,p){const y=H*this.y,fl=H*.75;box(g,3,y-24,54,fl-y+24,130,0,1.8);box(g,0,y-29,60,7,205,0,1.6);g.beginPath();g.moveTo(11,fl-2);g.lineTo(11,y);g.arc(30,y,19,Math.PI,0);g.lineTo(49,fl-2);g.closePath();fs(g,8,0,2);g.save();g.clip();for(let i=0;i<5;i++){const h=(16+Math.sin(t*9+i*2)*6)*(1+w*.2);g.beginPath();g.moveTo(11+i*8,fl);g.quadraticCurveTo(12+i*8,fl-h,17+i*8+Math.sin(t*7+i)*2,fl-h*1.5);g.quadraticCurveTo(21+i*8,fl-h*.7,22+i*8,fl);fs(g,i%2?250:190)}g.restore();if(k>0){const yy=lerp(fl+4,y+14,k);g.save();g.beginPath();g.rect(-10,0,p?130:59,fl-2);g.clip();ghost(g,30+(p?6:0),yy,1,t,p,2);g.restore()}ln(g,[[14,fl-3],[46,fl-8]],0,6);ln(g,[[14,fl-3],[46,fl-8]],110,3.6);candle(g,10,y-29,t,.7);box(g,38,y-41,12,12,180,0);circ(g,44,y-35,4);fs(g,250,0)}},
  {x:98,y:.52,kind:3,o:0,snd:'ポコポコ',draw(g,H,t,k,w,p){const y=H*.66;if(k>0){g.beginPath();g.moveTo(112,y-20);g.bezierCurveTo(118,y-30,96,y-30,98,y-30-k*4);g.lineTo(104,y-30-k*4);g.bezierCurveTo(106,y-26,122,y-28,114,y-18);fs(g,245,0,1.2);ghost(g,98+Math.sin(t*2)*2,y-30-k*21,.96,t,p,3)}g.save();g.translate(98+w,y);g.rotate(w*.04);g.beginPath();g.moveTo(-12,0);g.bezierCurveTo(-20,-18,20,-18,12,0);g.closePath();fs(g,215,0,1.6);g.beginPath();g.moveTo(11,-8);g.quadraticCurveTo(17,-9,17,-19);g.lineTo(13,-19);g.quadraticCurveTo(12,-13,8,-12);g.closePath();fs(g,215,0,1.3);g.beginPath();g.arc(-15,-8,5,.9,5);fs(g,null,0,3.6);g.beginPath();g.arc(-15,-8,5,.9,5);fs(g,null,215,1.4);ell(g,0,-14-k*3,7,2);fs(g,190,0,1.2);circ(g,0,-17-k*3,2);fs(g,250,0);for(let i=0;i<4;i++){circ(g,-7+i*4.6,-6,1.3);fs(g,60)}g.restore()}},
  {x:167,y:.45,kind:1,o:-3,snd:'カチャ',draw(g,H,t,k,w,p){const y=H*this.y,fl=H*.76;box(g,146,y-36,46,fl-y+36,85,0,2);box(g,143,y-41,52,6,140,0,1.4);box(g,150,y-31,38,46,18,0);if(k>0){g.save();g.beginPath();g.rect(p?90:150,0,p?110:38,y+15);g.clip();ghost(g,169-(p?9:0),y+18-k*22,.98,t,p,1);g.restore()}ln(g,[[150,y+15],[188,y+15]],200,2);if(k<.4)for(let i=0;i<3;i++){circ(g,157+i*12+w,y-22,5);fs(g,240,0,1);circ(g,157+i*12-w,y+7,5.5);fs(g,220,0,1);circ(g,157+i*12-w,y+7,3);fs(g,null,120,1)}else for(let i=0;i<3;i++){const a=t*4+i*2.1;circ(g,164+Math.cos(a)*26,y-22+Math.sin(a)*12,4.6);fs(g,240,0,1)}ln(g,[[150,y-8],[188,y-8]],k<.4?200:18,1.6);for(const q of[0,1])box(g,150+q*20,y+20,18,fl-y-25,110,0);circ(g,166,y+34,1.4);fs(g,255);circ(g,172,y+34,1.4);fs(g,255)}}]];

const def={id:'obake',bg:INK,quit:{bg:PAP,fg:INK},
 thumb(g,w,h,t){const lw=Math.ceil(w/2),lh=Math.ceil(h/2);if(!def.b||def.b.width!==lw||def.b.height!==lh){def.b=low(lw,lh);def.o=low(lw,lh)}const b=def.b.g,st=Math.floor(t*12)/12;box(b,0,0,lw,lh,34);const fl=(t*.55)%1,on=fl<.09,q=b.createRadialGradient(lw*.62,lh*.55,3,lw*.62,lh*.55,lh*.75);q.addColorStop(0,c(on?255:150));q.addColorStop(1,c(on?160:22));b.fillStyle=q;b.fillRect(0,0,lw,lh);b.fillStyle=c(12);for(let i=0;i<9;i++)b.fillRect(i*13,0,2,lh);ghost(b,lw*.73,lh*.52+Math.sin(st*3)*2,lh/78,st,fl<.5?1:0,0);hone(b,lw*.27,lh*.66,lh/100,st,{scare:fl<.35,lx:1.4});dither(b,def.o.g,lw,lh);g.imageSmoothingEnabled=false;g.drawImage(def.o,0,0,lw*2,lh*2);g.imageSmoothingEnabled=true;g.fillStyle=INK;g.fillRect(0,0,w,h*.1+Math.min(44,w*.24));otext(g,'おばけの',w/2,h*.1,Math.min(20,w*.11),F,PAP,INK,6);otext(g,'ひみつ写真',w/2,h*.1+Math.min(27,w*.14),Math.min(28,w*.158),F,PAP,INK,7)},
 create(H){
  let LH,buf,out,mask,static_=[];const d={mode:'title',t:0,mt:0,room:0,time:0,film:5,best:0,got:0,n:0,shots:[]};
  let fin=null,li=0,liT=3,fl=0,acts=[],photo=null,scare=0,pops=[],music=null,bed=null,bestC=null,groupC=null,fx=98,fy=0,tip=1,sayT=0,sayS='',paper=null,cd=0;
  const layout=()=>{LH=Math.ceil(H/2);buf=low(LW,LH);out=low(LW,LH);mask=low(LW,LH);static_=ROOMS.map(r=>{const k=low(LW,LH);r.bg(k.g,LH);return k});fy=LH*.45};layout();
  const eb=endButtons({font:F,fg:INK,bg:PAP,ac:INK,acfg:PAP,shape(g,x,y,w,h,m){g.fillStyle=m?INK:PAP;g.fillRect(x,y,w,h);g.fillStyle=INK;g.fillRect(x,y,w,3);g.fillRect(x,y+h-3,w,3);g.fillRect(x,y,3,h);g.fillRect(x+w-3,y,3,h);if(m){g.fillStyle=PAP;g.fillRect(x+6,y+6,w-12,2);g.fillRect(x+6,y+h-8,w-12,2)}}});
  /* --- 音：時計の カチコチ と テルミン --- */
  const thunder=()=>{au.noise({f:180,ft:'lowpass',to:60,d:2.2,v:.55,rev:.5,a:.05});au.noise({f:2600,to:300,ft:'lowpass',d:.35,v:.3})};
  const creak=pan=>{au.tone({type:'sawtooth',f:190,to:260,d:.32,v:.05,lp:1200,q:7,pan,vib:14,vr:21});au.noise({f:1700,q:5,d:.05,v:.12,pan});au.noise({f:1500,q:5,t:au.now+.13,d:.05,v:.12,pan})};
  const boo=(k,pan)=>{const f=[330,520,410,250][k];au.tone({type:'sine',f,to:f*1.9,sl:.16,d:.4,v:.16,vib:f*.05,vr:7,rev:.6,pan,a:.03,r:.2});au.tone({type:'triangle',f:f*2,to:f*3.2,d:.12,v:.05,pan})};
  const flashS=()=>{au.noise({ft:'highpass',f:3000,d:.05,v:.4});au.noise({f:900,to:200,ft:'lowpass',d:.35,v:.4,rev:.3});au.tone({f:5200,to:9000,t:au.now+.12,d:.9,v:.012,a:.2})};
  const hp=(m,t,v=.07)=>{au.tone({type:'sawtooth',f:mtof(m),t,d:.02,r:.32,pl:1,v,lp:5200,lpt:1500,rev:.2});au.tone({type:'square',f:mtof(m+12),t,d:.01,r:.12,pl:1,v:v*.3})};
  const BA=[38,45,38,45,37,44,37,44,36,43,36,43,34,41,33,45],TH=[[0,74,3],[3,77,1],[4,76,4],[8,73,3],[11,76,1],[12,74,4],[16,72,3],[19,75,1],[20,74,2],[22,72,2],[24,70,4],[28,69,4]];
  const song=(n,t)=>{const s=n%32;au.noise({f:n%2?2300:3000,q:9,t,d:.02,v:.13});if(n%2===0){const b=BA[(n>>1)%16];au.tone({type:'triangle',f:mtof(b),t,d:.03,r:.3,pl:1,v:.26})}else{const b=BA[(n>>1)%16]+12;hp(b+3+(b%12===9?1:0),t,.035);hp(b+7,t,.035)}
   if(n>=32||d.room>0)for(const w of TH)if(w[0]===s){if((n>>5)%2)au.tone({f:mtof(w[1]-1),to:mtof(w[1]+(d.mode==='group'?0:0)),sl:.1,t,d:w[2]*.2,v:.075,a:.07,r:.12,vib:mtof(w[1])*.02,vr:6,rev:.6});else hp(w[1],t,.09)}};
  /* --- おばけの 出入り --- */
  const enter=r=>{d.room=r;d.mode='room';d.mt=0;d.time=27;d.film=5;acts=SPOTS[r].map((s,i)=>({s,st:'hide',k:0,t:0,w:.6+i*1.5+rnd(.4),shot:0}));d.say=ROOMS[r].n;au.tone({type:'sawtooth',f:120,to:70,d:.8,v:.09,lp:600,vib:9});li=.35;thunder()};
  const start=()=>{music=au.loop(.205,song);bed=au.bed({f:900,ft:'bandpass',v:.035,q:.4});enter(0)};
  const ay=a=>LH*a.s.y+a.s.o;
  const inF=(a,W,HH)=>{const x=Math.abs(a.s.x-fx)/(W/2),y=Math.abs(ay(a)-fy)/(HH/2);return x<1.05&&y<1.15?1-Math.max(x,y)*.8:0};
  const FW=()=>d.mode==='group'?158:92,FH=()=>d.mode==='group'?118:74;
  const speak=(s,t=1.7)=>{sayS=s;sayT=t};
  const line=st=>({0:['ブレた…！','あ、だれも いない','手が ふるえて…'],1:['ひぃ！ いた！','ピンぼけ かな…'],2:['いいぞ、いいぞ！','こ、こわいけど とれた！'],3:['スクープだーっ！！','一面トップ まちがいなし！']})[st];
  function shoot(){
   if(d.mode==='room'){d.film--;d.n++;fl=1;flashS();let sc=0,n=0;for(const a of acts){const q=a.k>.35?inF(a,FW(),FH()):0;if(q>0){const p=(a.st==='pose'?55:22)*Math.min(1,a.k)+q*45;sc=n?sc+p*.45:p;n++;a.got=1}}sc=Math.min(100,Math.round(sc));const st=!n?0:sc<45?1:sc<78?2:3;
    // しあげ：明るい へやを 写す
    render(1);const p=low(FW(),FH());p.g.drawImage(out,-Math.round(fx-FW()/2),-Math.round(fy-FH()/2));photo={c:p,t:0,st,sc,n};if(sc>d.best||!bestC){d.best=sc;bestC=p}if(n){d.got+=n;scare=.9}d.shots.push(sc);for(const a of acts)if(a.got){a.got=0;a.st='sink';a.t=0;a.shot++;boo(a.s.kind,(a.s.x-98)/120)}
    speak(pick(line(st)));if(st===3)[74,78,81,86].forEach((m,i)=>hp(m,au.now+.35+i*.08,.14))}
   else if(d.mode==='group'&&d.pose){d.mode='flash';d.mt=0;fl=1.4;flashS();thunder();render(1,1);const w=184,h=122,p=low(w,h);p.g.drawImage(out,-Math.round(98-w/2),-Math.round(groupY()-h/2-3));groupC=p}
   else if(d.mode==='group'){speak('まだ まだ！ みんなが 決めてから！',1.4);au.tone({type:'square',f:180,d:.12,v:.07})}}
  const groupY=()=>LH*.5;
  const GP=()=>{const y=groupY();return[[30,y-22,1.0,3],[76,y-32,1.06,0],[120,y-32,1.06,2],[166,y-22,1.0,1],[24,y+22,1.02,2],[62,y+30,1.1,1],[134,y+30,1.1,3],[172,y+22,1.02,0]]};
  /* --- 1まいの 絵（lit=1 なら フラッシュの 明かり） --- */
  function render(lit,self){const g=buf.g,t=d.t,R=ROOMS[d.room];g.globalCompositeOperation='source-over';g.drawImage(static_[d.room],0,0);R.window(g,LH,t,li);
   const grp=d.mode==='group'||d.mode==='flash'||d.mode==='lineup';
   for(const a of acts)if(a.s.back)a.s.draw(g,LH,t,a.k,0,a.st==='pose'?1:0);
   R.fg(g,LH,t);if(d.room===1){for(const a of acts)if(!a.s.back)a.s.draw(g,LH,t,grp?0:a.k,a.st==='hint'?Math.sin(t*55)*1.6:0,a.st==='pose'?1:0)}else for(const a of acts)if(!a.s.back)a.s.draw(g,LH,t,grp?0:a.k,a.st==='hint'?Math.sin(t*55)*1.6:0,a.st==='pose'?1:0);
   if(grp){const k=d.mode==='lineup'?clamp(d.mt/1.5):1;GP().forEach((p,i)=>{const q=eBack(clamp(k*2-i*.13));if(i===4&&self!==undefined)hone(g,98,groupY()+22,1.05,t,{smile:1,nocam:1,tilt:-.08});if(q>0)ghost(g,p[0],lerp(-40,p[1],q)+Math.sin(t*3+i)*1.6,p[2],t+i,d.pose||self?1:0,p[3],i%2?-1:1)});if(self!==undefined){}}
   if(!lit){const m=mask.g;m.globalCompositeOperation='source-over';const amb=li>0?140*li/.35+120:d.room?112:138;m.fillStyle=c(amb);m.fillRect(0,0,LW,LH);m.globalCompositeOperation='lighter';const sp=(x,y,r,v)=>{const q=m.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c(v));q.addColorStop(.55,c(v*.62));q.addColorStop(1,c(0));m.fillStyle=q;m.fillRect(x-r,y-r,r*2,r*2)};const fk=Math.sin(t*11)*3+Math.sin(t*17)*2;for(const l of R.lights)sp(l[0],LH*l[1]-6,46+fk,130);if(d.room===1){sp(98,LH*.2,66+fk,110);sp(30,LH*.7,44+fk*2,110)}if(grp)sp(98,groupY(),150,190);sp(fx,fy,d.mode==='room'||d.mode==='group'?80:60,200);for(const a of acts)if(a.k>.05&&!grp)sp(a.s.x,ay(a),42,90*a.k);if(fl>0){m.fillStyle=c(255*Math.min(1,fl));m.fillRect(0,0,LW,LH)}
    g.globalCompositeOperation='multiply';g.drawImage(mask,0,0);g.globalCompositeOperation='source-over'}
   dither(g,out.g,LW,LH)}
  const api={dbg:d,get acts(){return acts},get f(){return[fx,fy]},ay,get LH(){return LH},resize(h){H=h;layout()},
   update(dt){d.t+=dt;d.mt+=dt;music&&music.update();if(li>0)li-=dt;fl=Math.max(0,fl-dt*3);scare=Math.max(0,scare-dt);sayT=Math.max(0,sayT-dt);for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<1);if(photo&&(photo.t+=dt)>(photo.st===3?1.9:1.35))photo=null;
    if(d.mode==='title'){if((liT-=dt)<0){liT=rnd(3,6);li=.35}return}if(d.mode==='end')return;
    if(fin){const gx=clamp(fin.x/2,FW()/2-12,LW-FW()/2+12),gy=clamp(fin.y/2-34,30,LH-34),k=1-Math.exp(-18*dt);fx=lerp(fx,gx,k);fy=lerp(fy,gy,k)}
    if((liT-=dt)<0&&d.mode==='room'){liT=rnd(7,11);li=.35;thunder()}
    if(d.mode==='room'){if(!photo)d.time-=dt;const up=acts.filter(a=>a.st!=='hide').length;
     for(const a of acts){a.t+=dt;const sp=1+d.room*.18;if(a.st==='hide'){a.k=0;a.w-=dt*sp;if(a.w<=0&&up<2&&!photo){a.st='hint';a.t=0;creak((a.s.x-98)/110);pops.push({s:a.s.snd,x:a.s.x*2,y:ay(a)*2-34,t:0})}}
      else if(a.st==='hint'){if(a.t>.75/sp){a.st='rise';a.t=0}}else if(a.st==='rise'){a.k=eOut(a.t/.35);if(a.t>.55){a.st='pose';a.t=0;a.k=1;boo(a.s.kind,(a.s.x-98)/120)}}else if(a.st==='pose'){a.k=1;if(a.t>1.45/sp){a.st='sink';a.t=0}}else{a.k=1-eIn(a.t/.32);if(a.t>.32){a.st='hide';a.k=0;a.w=rnd(1,3.2)+(a.shot?1.2:0)}}}
     if((d.time<=0||d.film<=0)&&!photo){if(d.room===0){d.mode='move';d.mt=0;au.noise({f:300,to:900,d:.6,v:.2,q:3})}else{d.mode='lineup';d.mt=0;acts.forEach(a=>{a.k=0;a.st='hide'});music&&music.stop();music=null;speak('あれ……？ なんだか……',2)}}}
    if(d.mode==='move'&&d.mt>1.1)enter(1);
    if(d.mode==='lineup'){if(d.mt>.2&&d.mt-dt<=.2){for(let i=0;i<8;i++)au.tone({f:300+i*70,to:520+i*80,t:au.now+i*.12,d:.16,v:.12,rev:.5})}if(d.mt>2.1){d.mode='group';d.mt=0;fx=98;fy=groupY();music=au.loop(.19,song);speak('みんなで 写真に うつりたいの！？',2.6)}}
    if(d.mode==='group'){const q=d.mt%4.4,o=d.pose;d.pose=q>2.4;if(d.mt<2.4&&d.mt%4.4<2.4)d.pose=false;if(!o&&d.pose){for(const k of[0,1,2,3])boo(k,(k-1.5)/2)}const n=Math.floor(q/.8);if(q<2.4&&Math.floor((q-dt)/.8)!==n)au.tone({type:'square',f:700,d:.05,v:.07});if(d.mt>17){d.pose=true;shoot()}}
    if(d.mode==='flash'&&d.mt>2.9){d.mode='end';d.mt=0;music&&music.stop();music=null;shell.finish();[62,65,69,74,77,81].forEach((m,i)=>hp(m,au.now+.35+i*.09,.14));au.noise({f:700,to:3000,d:.5,v:.2});paper=mkPaper()}
   },
   draw(g){
    g.imageSmoothingEnabled=false;
    if(d.mode==='title'){const b=buf.g,t=Math.floor(d.t*14)/14;b.globalCompositeOperation='source-over';const q=b.createRadialGradient(98,LH*.52,6,98,LH*.52,LH*.55);const on=li>0;q.addColorStop(0,c(on?255:150));q.addColorStop(.6,c(on?190:62));q.addColorStop(1,c(on?120:12));b.fillStyle=q;b.fillRect(0,0,LW,LH);circ(b,98,LH*.44,56);fs(b,on?250:215);for(let i=0;i<5;i++){const x=((t*9+i*53)%260)-30;ell(b,x,LH*(.3+i*.06),26,4);fs(b,95)}
      poly(b,[[-2,LH],[-2,LH*.6],[16,LH*.6],[16,LH*.5],[24,LH*.42],[32,LH*.5],[32,LH*.64],[60,LH*.68],[140,LH*.68],[158,LH*.62],[158,LH*.47],[168,LH*.36],[178,LH*.47],[178,LH*.6],[LW+2,LH*.6],[LW+2,LH]]);fs(b,8);for(const[x,y]of[[22,.54],[166,.52],[170,.58]])box(b,x,LH*y,5,7,250);
      for(const[i,x,y,k]of[[0,30,.3,0],[1,164,.27,1],[2,158,.8,2],[3,30,.8,3]])ghost(b,x+Math.sin(t*1.3+i)*5,LH*y+Math.sin(t*2+i*2)*4,.92,t+i,Math.sin(t*1.1+i*1.7)>.1?1:0,k,x<98?1:-1);hone(b,98,LH*.56,1.75,t,{scare:Math.sin(t*1.1)>.8,lx:Math.sin(t*2)*2});dither(b,out.g,LW,LH);g.drawImage(out,0,0,390,LH*2);
      otext(g,'おばけの',195,H*.075,31,F,PAP,INK,10);otext(g,'ひみつ写真',195,H*.075+46,56,F,PAP,INK,14);g.fillStyle=PAP;g.fillRect(20,H-144,350,124);g.fillStyle=INK;g.fillRect(24,H-140,342,116);lines(g,'こわがりな がいこつ記者が、\nおばけやしきに せんにゅう取材。\n決めポーズの しゅんかんを ねらえ！',195,H-120,16,25,F,PAP);if(Math.sin(d.t*5)>-.4)text(g,'さわって はじめる',195,H-42,16,F,PAP);g.imageSmoothingEnabled=true;return}
    if(d.mode==='end'){g.fillStyle=INK;g.fillRect(0,0,390,H);const b=buf.g;b.globalCompositeOperation='source-over';const q=b.createRadialGradient(98,LH*.4,10,98,LH*.4,LH*.7);q.addColorStop(0,c(120));q.addColorStop(1,c(10));b.fillStyle=q;b.fillRect(0,0,LW,LH);dither(b,out.g,LW,LH);g.drawImage(out,0,0,390,LH*2);const k=eOut(d.mt*1.5),s=Math.min(1,(H-190)/paper.lh)*k;g.save();g.translate(195,18+(H-176)/2);g.rotate((1-k)*7-.025);g.scale(s,s);g.fillStyle='#000';g.fillRect(-paper.lw/2+6,-paper.lh/2+7,paper.lw,paper.lh);g.imageSmoothingEnabled=true;g.drawImage(paper,-paper.lw/2,-paper.lh/2,paper.lw,paper.lh);g.restore();g.imageSmoothingEnabled=true;eb.draw(g,H-134,clamp(d.mt*2-1.2));return}
    render(0,d.mode==='flash'?1:undefined);
    // 下の がいこつ記者
    if(d.mode!=='flash'){const b=buf.g;b.clearRect(0,0,LW,LH);const w=LW,yy=LH-39;b.save();hone(b,30,yy,.92,d.t,{scare:scare>0,lx:clamp((fx-40)/60,-2.4,2.4),ly:clamp((fy-LH*.8)/60,-3,1),talk:sayT>0});b.restore();const D=b.getImageData(0,Math.max(0,yy-62),76,LH-Math.max(0,yy-62));const o=out.g.getImageData(0,Math.max(0,yy-62),76,LH-Math.max(0,yy-62)),u=new Uint32Array(o.data.buffer),y0=Math.max(0,yy-62);for(let y=0,i=0;y<D.height;y++)for(let x=0;x<76;x++,i++)if(D.data[i*4+3]>110)u[i]=D.data[i*4]>B8[((y+y0)&7)<<3|(x&7)]?B32:A32;out.g.putImageData(o,0,y0)}
    g.drawImage(out,0,0,390,LH*2);
    for(const p of pops){const k=eBack(p.t*6);g.save();g.translate(clamp(p.x,60,335),Math.max(74,p.y));g.rotate(Math.sin(p.t*40)*.05);g.scale(k,k);g.globalAlpha=p.t>.8?0:1;otext(g,p.s,0,0,22,F,PAP,INK,8);g.restore()}
    if(d.mode==='room'||d.mode==='group'){const w=FW()*2,h=FH()*2,x=Math.round(fx)*2-w/2,y=Math.round(fy)*2-h/2,L=26,a=fin?1:.75;let hot=0;if(d.mode==='room')for(const q of acts)if(q.st==='pose'&&inF(q,FW(),FH())>.25)hot=1;if(d.mode==='group')hot=d.pose;g.globalAlpha=a;for(const[cc,ww]of[[INK,9],[PAP,hot?5:3]]){g.strokeStyle=cc;g.lineWidth=ww;g.lineCap='square';for(const[sx,sy]of[[0,0],[1,0],[0,1],[1,1]]){const px=x+sx*w,py=y+sy*h;g.beginPath();g.moveTo(px+(sx?-L:L),py);g.lineTo(px,py);g.lineTo(px,py+(sy?-L:L));g.stroke()}}g.fillStyle=PAP;g.fillRect(x+w/2-7,y+h/2-1,14,2);g.fillRect(x+w/2-1,y+h/2-7,2,14);g.globalAlpha=1;
      if(hot){otext(g,'いま！',x+w/2,y-16,24,F,PAP,INK,8)}}
    // 上の 文字
    const bar=(x,y,w,h)=>{g.fillStyle=PAP;g.fillRect(x,y,w,h);g.fillStyle=INK;g.fillRect(x+2,y+2,w-4,h-4)};
    if(d.mode==='room'){bar(54,10,152,34);for(let i=0;i<5;i++){const x=64+i*28;g.fillStyle=PAP;if(i<d.film){g.fillRect(x,17,20,20);g.fillStyle=INK;g.fillRect(x+4,21,12,12);for(let k=0;k<3;k++){g.fillRect(x+1,19+k*7,2,3);g.fillRect(x+17,19+k*7,2,3)}}else{g.fillRect(x+4,26,12,2)}}bar(306,10,72,34);text(g,Math.ceil(Math.max(0,d.time))+'',342,28,21,F,PAP);if(d.mt<2){const k=clamp(d.mt*5)*clamp((2-d.mt)*5);g.globalAlpha=k;otext(g,d.say,195,H*.3,34,F,PAP,INK,12);g.globalAlpha=1}
      if(tip&&!fin&&d.mt>2){const x=195+Math.sin(d.t*2)*50;otext(g,'おさえて ねらう。はなすと パシャ！',195,H*.61,18,F,PAP,INK,8);circ(g,x,H*.67,14);g.fillStyle=PAP;g.fill();g.lineWidth=3;g.strokeStyle=INK;g.stroke()}}
    if(d.mode==='group'){bar(88,10,214,36);const q=d.mt%4.4;text(g,d.pose?'はい、チーズ！！':'いくよー… '+(3-Math.floor(Math.min(2.39,q)/.8)),195,29,19,F,PAP);if(d.mt>2.6&&d.mt<9)otext(g,'みんなが 決めた しゅんかんに はなす',195,H*.8,17,F,PAP,INK,8)}
    if(d.mode==='move'){const k=clamp(d.mt/.5);g.fillStyle=INK;g.fillRect(0,0,390*k,H);if(d.mt>.5)text(g,'おくへ……',195,H/2,26,F,PAP)}
    if(sayT>0&&d.mode!=='flash'){g.font=`16px ${F}`;const w=g.measureText(sayS).width+28,x=Math.min(120,382-w),y=H-88;g.fillStyle=PAP;g.fillRect(x,y,w,40);g.fillStyle=INK;g.fillRect(x+3,y+3,w-6,34);poly(g,[[x+2,y+12],[x-12,y+24],[x+2,y+28]]);g.fillStyle=PAP;g.fill();text(g,sayS,x+w/2,y+21,16,F,PAP)}
    if(photo){const p=photo,k=eBack(p.t*3.6),s=1.62,w=p.c.width*2*s*.86,h=p.c.height*2*s*.86;g.save();g.translate(195,H*.43-(p.t>1.1&&p.st<3||p.t>1.65?eIn((p.t-(p.st===3?1.65:1.1))*4)*H*.8:0));g.rotate(-.05+(1-k)*.5);g.scale(k,k);g.fillStyle=INK;g.fillRect(-w/2-17,-h/2-15,w+34,h+66);g.fillStyle=PAP;g.fillRect(-w/2-13,-h/2-11,w+26,h+58);g.fillStyle=INK;g.fillRect(-w/2-2,-h/2-2,w+4,h+4);const dv=clamp(p.t*3-.3);g.globalAlpha=dv;g.drawImage(p.c,-w/2,-h/2,w,h);g.globalAlpha=1;text(g,p.n?p.sc+'点':'……',0,h/2+24,25,F,INK);if(p.t>.45){const q=eBack((p.t-.45)*5),lb=['しっぱい','ピンぼけ','いい写真！','スクープ！！'][p.st];g.save();g.translate(w*.2,-h*.36);g.rotate(.14);g.scale(2.4-1.4*Math.min(1,q),2.4-1.4*Math.min(1,q));const lw=lb.length*25+22;g.fillStyle=p.st===3?INK:PAP;g.fillRect(-lw/2,-21,lw,42);g.lineWidth=4;g.strokeStyle=p.st===3?PAP:INK;g.strokeRect(-lw/2+3,-18,lw-6,36);text(g,lb,0,1,24,F,p.st===3?PAP:INK);g.restore()}g.restore()}
    if(d.mode==='flash'){if(d.mt<.9){g.fillStyle=PAP;g.globalAlpha=clamp(1.2-d.mt*1.4);g.fillRect(0,0,390,H);g.globalAlpha=1}if(d.mt>1)otext(g,'きしゃさんも いっしょに！',195,H*.15,25,F,PAP,INK,9)}
    else if(fl>.75){g.fillStyle=PAP;g.fillRect(0,0,390,H)}
    g.imageSmoothingEnabled=true;
   },
   down(x,y){if(d.mode==='title'){start();return}if(d.mode==='end'){if(d.mt>1)eb.hit(x,y);return}if((d.mode==='room'||d.mode==='group')&&!photo){fin={x,y,t:d.t};if(tip===1)tip=2;au.noise({f:2800,q:8,d:.02,v:.1})}},
   move(x,y){if(fin){fin.x=x;fin.y=y}},
   up(){if(fin&&!photo&&(d.mode==='room'||d.mode==='group')&&d.t-fin.t>.12){shoot();tip=0}fin=null},
   stop(){music&&music.stop();bed&&bed.stop()}};
  // 一面トップ
  function mkPaper(){const av=d.shots.length?Math.max(...d.shots):0,hl=av>=90?'世紀の大スクープ！':av>=60?'おばけは いた！':'おばけ、いたかも…';return sprite(320,470,g=>{g.imageSmoothingEnabled=false;g.fillStyle=PAP;g.fillRect(0,0,320,470);g.fillStyle=INK;g.fillRect(10,10,300,3);text(g,'おばけ新聞',160,37,40,F,INK);g.fillRect(10,60,300,2);text(g,'号外',30,72,13,F,INK);text(g,'記者 ホネ山コツ吉',240,72,13,F,INK);g.fillRect(10,82,300,2);g.fillRect(10,90,300,42);text(g,hl,160,112,Math.min(31,290/hl.length),F,PAP);const w=300,h=w*groupC.height/groupC.width;g.fillRect(8,138,304,h+4);g.drawImage(groupC,10,140,w,h);const y=140+h+9;const c2=bestC,w2=132,h2=c2?w2*c2.height/c2.width:106;if(c2){g.fillStyle=INK;g.fillRect(10,y,w2+4,Math.min(h2+4,470-y-10));g.save();g.beginPath();g.rect(12,y+2,w2,Math.min(h2,470-y-14));g.clip();g.drawImage(c2,12,y+2,w2,h2);g.restore()}text(g,'これが しょうこ写真',228,y+12,14,F,INK);text(g,d.best+'点',228,y+37,27,F,INK);g.fillStyle=INK;for(let i=0;i<6;i++){const yy=y+58+i*8;if(yy<460)for(let x=156,R=rng(i+3);x<306;){const l=6+R()*14;g.fillRect(x,yy,Math.min(l,306-x),3);x+=l+4}}},2)}
  return api}
};
return def;
};
