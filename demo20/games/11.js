// 11. びよーん！ハナゾウ：切り絵の ジャングルを ゴムの 鼻で ぶらさがって とぶ。
'use strict';
DEFS[11]=()=>{
const F='Pop3',INK='#1c1a3a',CR='#fff5df',TO='#f0442e',CO='#1f45c4',MU='#ffb81c',EM='#0c8f63',PI='#ff8fb0',WH='#fffdf6';
const LEN=21000,ZN=[0,6900,13900,1e9],ZNM=['ピンクの 森','青い たきの 森','夕やけの 森'];
const Z=[{bg:'#f9b4bd',far:['#f58fa4','#fbd0c8'],mid:[EM,'#3cb371',CO],top:'#0a6b4d',top2:'#12a06f',wat:CO,wat2:'#5fc3f0',pad:MU},
 {bg:'#1b48c9',far:['#2f63e2','#1438a4'],mid:['#fffdf6','#7fd6f5',MU],top:'#0d2470',top2:'#2a7be0',wat:'#0fb3b8',wat2:'#d8fbf4',pad:PI},
 {bg:'#ffa51f',far:['#ffbf4d','#f98912'],mid:['#a3182f',TO,'#5b1a4a'],top:'#5b1a4a',top2:'#a3182f',wat:'#d92b4b',wat2:'#ffd98a',pad:EM}];
const zi=x=>x<ZN[1]?0:x<ZN[2]?1:2;
/* ---------- 切り紙 ---------- */
// かげ つきで 切りぬく
const cut=(g,path,col,d=4,a=.24)=>{if(d){g.save();g.translate(d*.7,d);path();g.fillStyle=`rgba(20,10,50,${a})`;g.fill();g.restore()}path();g.fillStyle=col;g.fill()};
// 海そうの ような 葉（まるい えだを 重ねる）
const frond=(w,h,n,col,seed,wd=22)=>sprite(w+14,h+14,g=>{const R=rng(seed*71+5),P=[];const sx=y=>w/2+Math.sin(y/h*3+seed)*w*.07;for(let i=0;i<n;i++){const k=(i+.6)/n,y=h-12-k*(h-46-wd*1.7),l=Math.sin(Math.min(1,k*1.35+.22)*Math.PI*.82)*(w/2-wd*.7);for(const s of[-1,1]){const q=l*(.8+R()*.25);P.push([sx(y),y,s*q,-(26+R()*18)*(h/300)])}}
  g.lineCap='round';for(const[c,o]of[['rgba(20,10,50,.22)',5],[col,0]]){g.strokeStyle=c;g.save();g.translate(o*.8,o);g.lineWidth=wd*.8;g.beginPath();for(let y=h-4;y>wd;y-=12)g[y===h-4?'moveTo':'lineTo'](sx(y),y);g.stroke();for(const[x,y,dx,dy]of P){g.lineWidth=wd;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.65,y+dy*.1,x+dx,y+dy);g.stroke()}g.restore()}},1.3);
const palm=(col,col2,seed)=>sprite(330,300,g=>{const R=rng(seed);g.lineCap='round';for(let i=0;i<7;i++){const a=-Math.PI*(.02+i/6*.96)+(R()-.5)*.1,L=120+R()*26,ex=165+Math.cos(a)*L,ey=150+Math.sin(a)*L*.62+34;cut(g,()=>{const nx=-Math.sin(a)*24,ny=Math.cos(a)*24;g.beginPath();g.moveTo(165,150);g.quadraticCurveTo(165+Math.cos(a)*L*.6+nx,120+Math.sin(a)*L*.7+ny,ex,ey);g.quadraticCurveTo(165+Math.cos(a)*L*.6-nx,120+Math.sin(a)*L*.7-ny,165,150)},i%2?col:col2,4)}},1.3);
let A=null;
const art=()=>A||(A={
 grain:sprite(200,200,g=>{const R=rng(5);for(let i=0;i<2600;i++){g.fillStyle=R()<.5?'rgba(255,255,255,.10)':'rgba(40,20,60,.055)';g.fillRect(R()*200,R()*200,1+R()*1.6,1+R()*1.2)}},1),
 far:Z.map((z,k)=>[0,1,2].map(i=>frond(300,430,6+i,z.far[i%2],k*7+i+1,40))),
 mid:Z.map((z,k)=>[0,1,2].map(i=>frond(190+i*20,300+i*40,6+i,z.mid[i],k*9+i+20,24))),
 palm:Z.map((z,k)=>palm(z.mid[0],z.mid[1],k+3))});
/* ---------- 役者 ---------- */
// trunkTip: からだから 見た 鼻の 先（なければ まるめる）
function trunk(g,x0,y0,x1,y1,w0,w1,t,wig=0){const n=14,P=[];const dx=x1-x0,dy=y1-y0,L=hyp(dx,dy)||1,nx=-dy/L,ny=dx/L;for(let i=0;i<=n;i++){const k=i/n,s=Math.sin(k*Math.PI)*wig*Math.sin(t*30+k*5);P.push([x0+dx*k+nx*s,y0+dy*k+ny*s,lerp(w0,w1,Math.pow(k,.6))*(1+.0*k)])}ribbon(g,P)}
function ribbon(g,P){const n=P.length-1,E=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/l*p[2]/2,(b[0]-a[0])/l*p[2]/2]});
  const path=()=>{g.beginPath();P.forEach((p,i)=>g[i?'lineTo':'moveTo'](p[0]+E[i][0],p[1]+E[i][1]));const q=P[n];g.arc(q[0],q[1],q[2]/2,Math.atan2(E[n][1],E[n][0]),Math.atan2(-E[n][1],-E[n][0]),true);for(let i=n;i>=0;i--)g.lineTo(P[i][0]-E[i][0],P[i][1]-E[i][1]);g.closePath()};
  cut(g,path,CR,5);for(let i=1;i<n;i+=2){const a=P[i],b=P[i+1];g.beginPath();g.moveTo(a[0]+E[i][0],a[1]+E[i][1]);g.lineTo(b[0]+E[i+1][0],b[1]+E[i+1][1]);g.lineTo(b[0]-E[i+1][0],b[1]-E[i+1][1]);g.lineTo(a[0]-E[i][0],a[1]-E[i][1]);g.closePath();g.fillStyle=TO;g.fill()}}
const pants=(g,x,y,s,rot,t,fl=1)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);const w=k=>Math.sin(t*11+k)*4*fl;const p=()=>{g.beginPath();g.moveTo(-34,-24+w(0));g.quadraticCurveTo(0,-20+w(1),34,-24+w(2));g.lineTo(42+w(3),16+w(3));g.lineTo(10,24+w(2));g.quadraticCurveTo(2,4,-8,24+w(1));g.lineTo(-40+w(4),18+w(0));g.closePath()};cut(g,p,WH,6);g.save();p();g.clip();g.fillStyle=TO;for(let i=0;i<14;i++){circ(g,-36+(i%5)*18+(i/5|0)%2*9,-14+(i/5|0)*17+w(i%5)*.6,5);g.fill()}g.fillStyle=CO;g.beginPath();g.moveTo(-36,-27+w(0));g.quadraticCurveTo(0,-23+w(1),36,-27+w(2));g.lineTo(36,-17+w(2));g.quadraticCurveTo(0,-13+w(1),-36,-17+w(0));g.fill();g.restore();g.restore()};
// ハナゾウ。原点は からだの まん中。o:{t,leg,ear,mouth,eye,pants,curl,leaf}
function zou(g,o){const t=o.t,lg=o.leg||0,ear=o.ear||0;
  const leg=(x,y,a,c)=>{g.save();g.translate(x,y);g.rotate(a);cut(g,()=>rr(g,-11,-8,22,36,10),c,3);g.fillStyle=MU;for(const q of[-6,0,6]){circ(g,q,25,3);g.fill()}g.restore()};
  // しっぽ
  g.save();g.translate(-42,-6);g.rotate(.5+Math.sin(t*9)*.35);cut(g,()=>{g.beginPath();g.moveTo(3,-4);g.quadraticCurveTo(-18,-4,-27,8);g.quadraticCurveTo(-16,4,3,4);g.closePath()},CR,3);g.translate(-28,9);cut(g,()=>poly(g,[[4,-5],[-13,-3],[-7,3],[-12,10],[3,5]]),INK,2);g.restore();
  leg(-20,20,lg*.9+.15,'#e9dcc0');leg(24,20,-lg*.8+.1,'#e9dcc0');
  const b=()=>{g.beginPath();g.moveTo(-46,4);g.bezierCurveTo(-52,-44,8,-52,34,-36);g.bezierCurveTo(56,-16,48,34,10,34);g.bezierCurveTo(-24,38,-44,28,-46,4)};cut(g,b,CR,5);
  g.save();b();g.clip();g.fillStyle=CO;for(const[x,y,r]of[[-32,-14,7],[-16,-28,5],[-14,-6,6.5],[-30,10,5],[4,-20,4.5],[-4,14,6],[-18,24,4.5]]){circ(g,x,y,r);g.fill()}g.restore();
  if(o.pants){g.save();g.translate(-22,10);g.rotate(1.2);g.scale(1.06,1.1);pants(g,0,0,1,0,t,.1);g.restore()}else if(o.leaf!==0){g.save();g.translate(-40,8);g.rotate(-.5+Math.sin(t*7)*.12);cut(g,()=>{g.beginPath();g.moveTo(0,-16);g.quadraticCurveTo(20,0,0,22);g.quadraticCurveTo(-20,0,0,-16)},EM,3);g.strokeStyle='#7fe0b0';g.lineWidth=2;g.beginPath();g.moveTo(0,-10);g.lineTo(0,16);g.stroke();g.restore()}
  leg(-28,22,-lg+.05,CR);leg(16,22,lg*.9,CR);
  // 頭
  cut(g,()=>{g.beginPath();g.ellipse(42,-20,30,28,.1,0,TAU)},CR,4);
  // 口
  if(o.mouth){g.beginPath();g.moveTo(36,-2);g.quadraticCurveTo(52,2,58,-4);g.quadraticCurveTo(58,20*o.mouth,44,17*o.mouth);g.quadraticCurveTo(36,12*o.mouth,36,-2);g.fillStyle='#8c1230';g.fill();g.fillStyle=PI;ell(g,46,11*o.mouth,6,4*o.mouth);g.fill()}
  g.fillStyle=PI;ell(g,36,-9,7,5);g.fill();
  // 目
  if(o.eye==='sm'){g.strokeStyle=INK;g.lineWidth=4;g.lineCap='round';g.beginPath();g.arc(48,-24,7,Math.PI*1.1,Math.PI*1.95);g.stroke()}else{circ(g,48,-26,o.eye==='o'?10:9);g.fillStyle='#fff';g.fill();circ(g,50+(o.lx||0),-26+(o.ly||0),o.eye==='o'?4:5.4);g.fillStyle=INK;g.fill();circ(g,52+(o.lx||0),-28.5+(o.ly||0),1.8);g.fillStyle='#fff';g.fill()}
  if(o.curl){const P=[];for(let i=0;i<=12;i++){const k=i/12,a=lerp(.3,o.curl===2?-3.6:3.8,k)+Math.sin(t*4)*.08,r=lerp(30,13,k);P.push([66+(o.curl===2?24:14)*k+Math.cos(a)*r*.62*k*1.3,-12+(o.curl===2?-40:42)*k+Math.sin(a)*r*.5*k,lerp(19,10,k)])}ribbon(g,P)}
  // 耳
  g.save();g.translate(22,-28);g.rotate(-.1+ear);cut(g,()=>{g.beginPath();g.moveTo(4,-10);g.bezierCurveTo(-14,-34,-52,-24,-44,8);g.bezierCurveTo(-40,34,-10,34,0,18);g.bezierCurveTo(8,6,8,0,4,-10)},TO,5);cut(g,()=>{g.beginPath();g.moveTo(-6,-4);g.bezierCurveTo(-16,-18,-36,-12,-33,6);g.bezierCurveTo(-28,20,-12,18,-6,10);g.closePath()},'#ff8a6a',0);g.restore()}
const flower=(g,x,y,r,c,c2,t,n=6)=>{g.save();g.translate(x,y);g.rotate(Math.sin(t)*.15);cut(g,()=>{g.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,q=r*(.78+.24*Math.cos(a*n));g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath()},c,5);cut(g,()=>circ(g,0,0,r*.38),c2,3);g.restore()};
const mango=(g,x,y,s,a)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);cut(g,()=>{g.beginPath();g.moveTo(-15,2);g.bezierCurveTo(-16,-18,12,-22,17,-4);g.bezierCurveTo(20,14,-10,22,-15,2)},MU,4);g.fillStyle=TO;g.beginPath();g.moveTo(-15,2);g.bezierCurveTo(-16,-18,2,-18,6,-16);g.bezierCurveTo(-8,-8,-4,8,-6,12);g.quadraticCurveTo(-13,9,-15,2);g.fill();cut(g,()=>{g.beginPath();g.moveTo(4,-16);g.quadraticCurveTo(12,-32,24,-24);g.quadraticCurveTo(16,-14,4,-16)},EM,0);g.restore()};
const bird=(g,x,y,s,t,c)=>{g.save();g.translate(x,y);g.scale(s,s);const f=Math.sin(t*14)*.7;cut(g,()=>{g.beginPath();g.moveTo(-26,4);g.quadraticCurveTo(-6,-20,14,-8);g.quadraticCurveTo(14,14,-8,12);g.closePath()},INK,4);cut(g,()=>{g.beginPath();g.moveTo(10,-9);g.quadraticCurveTo(38,-16,40,6);g.quadraticCurveTo(26,-2,11,4);g.closePath()},MU,2);circ(g,8,-5,4.5);g.fillStyle='#fff';g.fill();circ(g,9,-5,2.2);g.fillStyle=INK;g.fill();g.save();g.translate(-4,-2);g.rotate(f);cut(g,()=>{g.beginPath();g.moveTo(-8,0);g.quadraticCurveTo(-16,-34,-30,-36);g.quadraticCurveTo(4,-34,10,0);g.closePath()},c,3);g.restore();g.restore()};
const croc=(g,x,y,s,t)=>{g.save();g.translate(x,y);g.scale(s,s);const o=.18+Math.abs(Math.sin(t*2.4))*.4;for(const q of[1,-1]){g.save();g.rotate(-o*(q===1?0:1));g.scale(1,q);cut(g,()=>{g.beginPath();g.moveTo(-10,2);g.lineTo(96,2);g.quadraticCurveTo(104,16,86,18);g.lineTo(-10,26);g.closePath()},EM,q===1?4:0);g.fillStyle='#fff';for(let i=0;i<6;i++){poly(g,[[24+i*12,2],[30+i*12,-8],[36+i*12,2]]);g.fill()}g.restore()}cut(g,()=>circ(g,8,-30,13),EM,3);circ(g,10,-31,8);g.fillStyle='#fff';g.fill();circ(g,12,-32,4);g.fillStyle=INK;g.fill();g.restore()};
const giraffe=(g,x,y,s,t)=>{g.save();g.translate(x,y);g.scale(s,s);g.rotate(Math.sin(t*2+x)*.05);cut(g,()=>{g.beginPath();g.moveTo(-24,10);g.lineTo(-14,-250);g.lineTo(14,-250);g.lineTo(30,10);g.closePath()},'#ffe08a',6);g.fillStyle='#c8501c';for(let i=0;i<8;i++){ell(g,(i%2?7:-7)+(i>5?4:0)*(i%2?1:-1),-228+i*30,8,10,i);g.fill()}cut(g,()=>{g.beginPath();g.moveTo(-18,-248);g.quadraticCurveTo(-10,-300,24,-290);g.lineTo(62,-262);g.quadraticCurveTo(66,-240,40,-242);g.quadraticCurveTo(0,-226,-18,-248)},'#ffe08a',5);for(const q of[-4,12]){cut(g,()=>rr(g,q-3,-316,6,28,3),'#ffe08a',2);circ(g,q,-318,6);g.fillStyle='#c8501c';g.fill()}circ(g,18,-272,6);g.fillStyle='#fff';g.fill();circ(g,20,-272,3.4);g.fillStyle=INK;g.fill();cut(g,()=>ell(g,-22,-278,16,7,.5),'#ffe08a',2);g.restore()};
// トゲだま（さわると いたい）
const thorn=(g,x,y,s,t,c)=>{g.save();g.translate(x,y);g.rotate(t*.8);g.scale(s,s);cut(g,()=>{g.beginPath();for(let i=0;i<24;i++){const a=i/24*TAU,q=i%2?25:42;g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath()},c,5);cut(g,()=>circ(g,0,0,22),INK,0);g.rotate(-t*.8);for(const q of[-1,1]){circ(g,q*8,-3,6.5);g.fillStyle='#fff';g.fill();circ(g,q*7,-2,3);g.fillStyle=INK;g.fill();g.strokeStyle=c;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(q*3,-9);g.lineTo(q*14,-14);g.stroke()}g.restore()};
const drum=(g,x,y,s,hit)=>{g.save();g.translate(x,y);g.scale(s*(1+hit*.12),s*(1-hit*.22));cut(g,()=>{g.beginPath();g.moveTo(-70,-60);g.lineTo(70,-60);g.lineTo(54,40);g.lineTo(-54,40);g.closePath()},TO,8);g.fillStyle=MU;for(let i=0;i<5;i++){poly(g,[[-62+i*28,-52],[-34+i*28,-52],[-46+i*24,30]]);g.fill()}cut(g,()=>ell(g,0,-60,76,20),CR,4);ell(g,0,-61,50,11);g.fillStyle='#f3dfb8';g.fill();g.restore()};
const cloudC=(g,x,y,s,c)=>{g.save();g.translate(x,y);g.scale(s,s);cut(g,()=>{g.beginPath();g.moveTo(-70,20);g.arc(-44,6,28,Math.PI*.7,Math.PI*1.6);g.arc(-4,-14,34,Math.PI*1.1,Math.PI*1.85);g.arc(42,4,28,Math.PI*1.4,Math.PI*.35);g.closePath()},c,7);g.restore()};
// ちぎれた 紙の ふち
const torn=(g,x,H,col,seed)=>{for(const[dx,c]of[[-16,'rgba(20,10,50,.25)'],[-9,WH],[0,col]]){const R=rng(seed);g.beginPath();g.moveTo(x+900,-20);g.lineTo(x+900,H+20);for(let y=H+20;y>-30;y-=22)g.lineTo(x+dx+R()*13-6,y);g.closePath();g.fillStyle=c;g.fill()}};
const logo=(g,s,x,y,sz,c,rot,t)=>{const cs=[...s];g.save();g.translate(x,y);g.rotate(rot);let W=0;const w=cs.map(c=>{const q=sz*(c===' '?.35:/[ーょ！x\d]/.test(c)?.74:.94);W+=q;return q});let px=-W/2;cs.forEach((ch,i)=>{g.save();g.translate(px+w[i]/2,Math.sin(t*3+i*.9)*4);g.rotate(Math.sin(i*2.3)*.1);text(g,ch,3,5,sz,F,'rgba(20,10,50,.3)');g.lineJoin='round';g.lineWidth=sz*.2;g.strokeStyle=WH;g.strokeText(ch,0,0);g.fillStyle=Array.isArray(c)?c[i%c.length]:c;g.fillText(ch,0,0);g.restore();px+=w[i]});g.restore()};

const def={id:'hanazou',bg:'#f9b4bd',quit:{bg:INK,fg:WH},
 thumb(g,w,h,t){const a=art();g.fillStyle='#f9b4bd';g.fillRect(0,0,w,h);g.drawImage(a.far[0][0],-60,h-330,300,430);g.drawImage(a.mid[0][2],w-150,h-250,220,360);g.drawImage(a.mid[0][0],w-240,h-150,190,300);g.drawImage(a.mid[0][1],-70,h-190,210,340);
  g.fillStyle=CO;g.fillRect(0,h-24,w,24);const sw=Math.sin(t*2)*.75,ax=w*.72,ay=-6,L=h*.5+Math.cos(t*4)*6,x=ax-Math.sin(sw)*L-30,y=ay+Math.cos(sw)*L;g.save();trunk(g,x+36,y-10,ax,ay,14,8,t);g.translate(x,y);g.rotate(sw*.6);g.scale(.72,.72);zou(g,{t,leg:Math.cos(t*2)*.8,ear:Math.sin(t*6)*.3,mouth:1});g.restore();flower(g,ax,ay+4,24,MU,TO,t);
  logo(g,'びよーん！',104,h*.32,35,[TO,CO],-.06,t);logo(g,'ハナゾウ',112,h*.32+44,42,[CO,TO,EM,TO],-.04,t+1);text(g,'ゴムの 鼻で ジャングルを とべ',16,h-12,12.5,F,WH,'left');pat(g,a.grain,w,h)}
};
const pat=(g,c,w,h)=>{g.fillStyle=g.createPattern(c,'repeat');g.fillRect(0,0,w,h)};
def.create=H0=>{
  let H=H0,t=0,mode='title',mt=0,hold=false,n=0,combo=0,best=0,slow=1,life=3,inv=0,ez=0,lost=0,msg='',msgT=9,msgC=MU,fv=0,pw=0,cheer=0,zoneT=9,zoneSeen=0;
  const a=art(),e={x:-120,y:-430,vx:0,vy:0,rot:0,leg:0,ear:0,att:null,L:0,tip:0,rel:9,sq:0},cam={x:0,y:-520,z:.72,sh:0},R=rng(99);
  const anc=[],fr=[],dec=[],parts=[],pads=[],dr=[];
  // つかまる 花
  {let x=170,i=0;while(x<LEN+200){anc.push({x,y:-690-R()*90+Math.sin(i*.8)*60,c:[TO,MU,PI,WH,'#8fe0c0'][i%5],c2:[MU,TO,CO][i%3],r:30,p:0});x+=370+R()*70+Math.min(60,x/300);i++}}
  for(let i=1;i<anc.length;i++){const p=anc[i-1],q=anc[i];if(i%5===3)continue;for(let k=0;k<4;k++){const u=(k+.5)/4;fr.push({x:lerp(p.x+110,q.x+90,u),y:-430+Math.sin(u*Math.PI)*-95+Math.sin(i)*46,g:0})}}
  for(let x=900;x<LEN;x+=1250+R()*500)dr.push({x,h:0});
  // しおれた 花（つかまっていると ちる）と トゲだま
  for(let i=6;i<anc.length;i++){const z=zi(anc[i].x);if(z&&i%(z===1?4:3)===0){anc[i].w=1;anc[i].c='#a08aa8';anc[i].c2='#6b5a72'}}
  const hz=[];{const R3=rng(41);for(let x=2500;x<LEN-300;x+=(zi(x)===0?1500:zi(x)===1?1000:760)+R3()*260){const up=R3()<.3;hz.push({x,y0:up?-890:-270-R3()*(zi(x)?110:50),mv:zi(x)===2?95:zi(x)===1?45:0,ph:R3()*6})}for(const q of hz)q.y=q.y0}
  for(let x=300;x<LEN+1500;x+=520+R()*380){const z=zi(x);dec.push(z===2?{k:'gir',x,y:-10,s:1.05+R()*.4}:z===1?{k:'fall',x,w:90+R()*70}:R()<.55?{k:'croc',x,y:-20,s:1.1}:{k:'bird',x,y:-560+R()*200,s:1.3,c:[PI,MU,'#7fd6f5'][x%3|0]})}
  for(let x=600;x<LEN;x+=1500+R()*600)dec.push({k:'bird',x,y:-520-R()*260,s:1.2,c:[PI,TO,'#7fd6f5'][x%3|0]});
  const pt={x:420,y:-560,rot:0};
  /* 曲：マリンバの サンバ */
  const BS=[45,45,50,52,45,54,50,52],ME=[69,0,73,76,0,73,69,0,66,0,69,74,0,69,66,0,71,0,74,76,0,74,71,0,73,76,0,78,0,76,73,0, 81,0,78,76,0,73,76,0,78,0,74,69,0,74,78,0,76,0,74,71,0,68,71,0,69,0,73,69,0,0,0,0];
  const mar=(f,T,v=.13,p=0)=>{au.tone({f,t:T,d:.03,r:.22,pl:1,v,pan:p,rev:.15});au.tone({f:f*4,t:T,d:.01,r:.06,pl:1,v:v*.35,pan:p})};
  const mus=au.loop(.112,(k,T)=>{const s=k%16,b=(k/16|0)%8,r=BS[b],pl=mode!=='title';
    if(s===0||s===8)au.tone({f:s?92:70,to:44,sl:.12,d:.06,r:.2,pl:1,v:s?.5:.32,t:T});au.noise({t:T,d:.035,f:7500,v:[.07,.03,.04,.06][s%4],ft:'highpass'});if([0,3,6,10,12].includes(s))au.noise({t:T,d:.05,f:2600,v:.1,q:5,pan:.4});
    if([0,3,8,11,14].includes(s))au.tone({type:'triangle',f:mtof(r-12+(s===11?7:0)),d:.1,r:.09,v:.24,t:T});if([2,5,7,10,13].includes(s))for(const q of[0,4,7])mar(mtof(r+12+q+(b===3||b===7?0:0)),T,.045,-.4);
    const m=ME[(k>>1)%64];if(k%2===0&&m&&(pl||(k>>5)%2===0)){mar(mtof(m),T,.15,.2);if(fv>620)mar(mtof(m+12),T,.06,.5)}});
  const say=(s,c=MU)=>{msg=s;msgT=0;msgC=c};
  const pao=(p=1)=>{au.tone({type:'sawtooth',f:290*p,to:640*p,sl:.09,d:.16,r:.14,v:.12,vib:40,vr:26,lp:2600,rev:.4});au.tone({type:'square',f:580*p,to:1270*p,sl:.09,d:.13,r:.1,v:.03,rev:.3})};
  const boing=(f=180)=>au.tone({type:'triangle',f,to:f*2.6,sl:.12,d:.14,r:.2,v:.2,vib:30,vr:18});
  const bits=(x,y,k,cs,sp=300)=>{for(let i=0;i<k;i++){const q=rnd(TAU),v=rnd(sp*.3,sp);parts.push({x,y,vx:Math.cos(q)*v+e.vx*.3,vy:Math.sin(q)*v-60,r:rnd(TAU),vr:rnd(-9,9),s:rnd(5,14),c:pick(cs),l:rnd(.6,1.3),k:Math.random()*3|0})}if(parts.length>170)parts.splice(0,parts.length-170)};
  const go=m=>{mode=m;mt=0};
  const target=()=>{let b=null,bs=1e9;for(const q of anc){const dx=q.x-e.x;if(q.dead||dx<-30||dx>560)continue;const d=hyp(dx,q.y-e.y);if(d>620||q.y>e.y-40)continue;const c=Math.abs(dx-200)+(dx<40?160:0);if(c<bs){bs=c;b=q}}return b};
  const grabOn=()=>{const q=target();if(!q)return;e.att=q;e.wt=0;e.tip=0;e.L=Math.max(150,hyp(q.x-e.x,q.y-e.y)*.94);e.L1=Math.max(150,Math.min(330,e.L*.82));q.p=1;boing(170+Math.random()*30);au.noise({d:.07,f:1800,v:.12})};
  const letGo=()=>{if(!e.att)return;const q=e.att,an=Math.atan2(e.x-q.x,e.y-q.y);e.att=null;e.rel=0;boing(240);
    if(e.vx>60){e.vx*=1.04;e.vy-=110;if(an>.3&&an<1.25&&e.vy<0){combo++;best=Math.max(best,combo);e.vx+=70;e.vy-=60;say(combo>1?`ナイス x${combo}`:'ナイス！',combo>4?TO:MU);pao(1+Math.min(8,combo)*.05);bits(e.x,e.y,9,[MU,TO,WH,CO]);cheer=1;cam.sh=Math.min(6,2+combo)}}const v=hyp(e.vx,e.vy);if(v>1000){e.vx*=1000/v;e.vy*=1000/v}};
  const hurt=()=>{if(inv>0||mode!=='play'||e.x<1300)return;inv=1.3;life--;lost++;combo=0;cam.sh=10;say(life?'いたい！':'ぽちゃん…',CO);au.tone({type:'sawtooth',f:420,to:150,sl:.25,d:.25,r:.1,v:.16,lp:1800});if(life<=0){e.att=null;go('lose');[69,66,62,57].forEach((m,i)=>mar(mtof(m),au.now+.2+i*.17,.2))}};
  const begin=(z,first)=>{life=3+Math.min(3,ez);inv=1;combo=0;for(const f of fr)if(f.x>=ZN[z]&&z===zi(f.x))f.g=0;e.x=ZN[z]-(z?-120:60);e.y=-520;e.vx=z?430:330;e.vy=-120;e.att=null;e.rel=9;e.rot=0;zoneSeen=z;zoneT=9;pads.length=0;go('play');hold=!!first;if(z||!first){cam.x=e.x+80;cam.y=-520}pao();if(z||!first)say(ZNM[z],TO)};
  const s0=shell.load(),z0=s0?clamp(s0.st|0,0,2):0;if(s0){n=s0.n|0;lost=s0.l|0}
  const big={x:LEN+640,y:-800};
  const BST={font:F,fg:INK,bg:WH,ac:TO,acfg:WH,r:18},endB=endButtons(BST),reB=retryButtons({font:F,fg:INK,bg:'#eadfc6',ac:TO,acfg:WH,r:18},()=>{ez++;n=nz;begin(zoneSeen)});let nz=n;
  const tot=fr.length,stars=()=>n>=tot*.45&&lost<4?3:n>=tot*.3||lost<5?2:1;
  return{
   resize(h){H=h},stop(){mus.stop()},
   dbg:{e,anc,hz,get life(){return life},get z(){return zoneSeen},get lost(){return lost},get mode(){return mode},get pw(){return pw},get n(){return n},get best(){return best},get x(){return e.x},LEN},
   down(x,y){if(mode==='title'){if(mt>.4)begin(z0,1);return}if(mode==='lose'){if(mt>.9)reB.hit(x,y);return}if(mode==='end'){if(mt>1.1)endB.hit(x,y);return}hold=true;if(mode==='play')grabOn()},
   move(){},up(){hold=false;if(mode==='play')letGo();if(mode==='pull'&&pw>.12)launch()},
   update(dt0){t+=dt0;mt+=dt0;msgT+=dt0;zoneT+=dt0;mus.update();slow=lerp(slow,mode==='catch'?.35:zoneT<.45?.4:1,1-Math.exp(-dt0*14));const dt=dt0*slow;cheer=Math.max(0,cheer-dt0*1.6);cam.sh*=Math.exp(-dt0*7);e.rel+=dt;
    for(const q of anc)q.p=Math.max(0,q.p-dt*3);for(const d of dr)d.h*=Math.exp(-dt*8);
    for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=520*dt;p.vx*=1-dt*1.2;p.r+=p.vr*dt;p.l-=dt}for(let i=parts.length;i--;)if(parts[i].l<=0)parts.splice(i,1);
    if(mode==='play'){
      if(hold&&!e.att&&e.rel>.12&&!e.miss)grabOn();
      const st=Math.max(1,Math.ceil(dt/.008)),h=dt/st;for(let i=0;i<st;i++){e.vy+=1120*h;if(e.att){e.tip=Math.min(1,e.tip+h*16);if(e.att.w&&e.tip>=1&&(e.wt=(e.wt||0)+h)>.95){const q=e.att;q.dead=1;e.att=null;e.rel=.3;e.wt=0;bits(q.x,q.y,12,[q.c,q.c2,WH],200);say('ちった！','#8a6a98');au.noise({d:.2,f:2500,to:700,v:.2});continue}if(e.tip>=1){const q=e.att,dx=q.x-e.x,dy=q.y-e.y,d=hyp(dx,dy)||1;e.L=lerp(e.L,e.L1,1-Math.exp(-h*4));if(d>e.L){const f=(d-e.L)*85,ux=dx/d,uy=dy/d,vr=e.vx*ux+e.vy*uy;e.vx+=(ux*f-ux*vr*2.4)*h;e.vy+=(uy*f-uy*vr*2.4)*h}const v=hyp(e.vx,e.vy)||1;if(v<800){const s=e.vx>0?460:e.vx>-80?200:-220;e.vx+=e.vx/v*s*h;e.vy+=e.vy/v*s*h}}}
        else{e.vx+=(430-e.vx)*(e.vx<430?.5:.12)*h}e.x+=e.vx*h;e.y+=e.vy*h}
      if(e.y<-1010){e.y=-1010;e.vy=Math.max(0,e.vy)}
      // 水の 上：葉っぱや たいこで はねる
      if(e.y>-66&&e.vy>0){const d=dr.find(d=>Math.abs(d.x-e.x)<130);e.y=-66;if(d){d.h=1;e.vy=-1050;e.vx=Math.max(e.vx,560);say('ドン！',TO);cam.sh=9;au.tone({f:150,to:50,sl:.2,d:.1,r:.4,pl:1,v:.6,rev:.3});bits(e.x,e.y+20,16,[MU,TO,WH])}else{e.vy=-790;e.vx=Math.max(e.vx*.72,300);combo=0;au.tone({type:'sine',f:240,to:520,sl:.14,d:.12,r:.2,v:.25});au.noise({d:.25,f:900,to:3000,v:.16});bits(e.x,e.y+30,10,[Z[zi(e.x)].wat2,WH],240);hurt();pads.push({x:e.x,t:0});if(pads.length>4)pads.shift()}e.sq=1;if(e.att){e.att=null;e.rel=0}}
      for(const f of fr)if(!f.g&&Math.abs(f.x-e.x)<62&&Math.abs(f.y-e.y)<74){f.g=.01;n++;mar(mtof([81,85,88,93][n%4]),au.now,.2,.2)}
      if(inv>0)inv-=dt;for(const q of hz){q.y=q.y0+Math.sin(t*1.6+q.ph)*q.mv;if(Math.abs(q.x-e.x)<66&&Math.abs(q.y-e.y)<66&&inv<=0){e.vx=Math.max(160,e.vx*.55);e.vy=q.y>e.y?-420:200;e.att=null;e.rel=0;bits(e.x,e.y,10,[INK,PI,WH]);hurt()}}
      const z=zi(e.x);if(z!==zoneSeen&&mode==='play'){zoneSeen=z;ez=0;nz=n;life=Math.max(3,life);shell.save({st:z,n,l:lost});zoneT=0;cam.sh=12;bits(e.x+30,e.y,46,[WH,Z[z].bg,Z[z-1].bg,MU],620);au.noise({d:.5,f:3000,to:600,v:.45,q:.4,rev:.4});au.noise({d:.22,f:6500,v:.3,ft:'highpass'});e.vx+=110;say(z===1?'ビリビリッ！':'バリバリッ！',TO)}
      // にげる パンツ
      pt.dx=lerp(pt.dx||300,300+Math.sin(t*1.3)*45,1-Math.exp(-dt*3));pt.x=e.x+pt.dx;pt.y=lerp(pt.y,(e.y<-520?-330:-690)+Math.sin(t*2.1)*70,1-Math.exp(-dt*2));pt.rot=Math.sin(t*3)*.4;
      if(e.x>LEN+230&&mode==='play'){e.att=null;go('pull');pw=0;e.fx=e.x;e.fy=e.y;boing(120);pao(.8)}
    }else if(mode==='pull'){
      const k=smooth(mt/.7),bx=big.x-60,by=big.y+330,sh=pw>.7?rnd(-3,3)*pw:0;if(mt>.7&&hold)pw=Math.min(1,pw+dt*.85);else if(!hold)pw=Math.max(0,pw-dt*.3);if(hold&&Math.random()<dt*22)au.tone({type:'triangle',f:130+pw*320,to:170+pw*380,d:.05,r:.05,v:.1});e.x=lerp(e.fx,bx-pw*330,k)+sh;e.y=lerp(e.fy,by+Math.sin(t*3)*14*(1-pw)+pw*190,k)+sh;e.vx=e.vy=0;pt.x=lerp(pt.x,big.x+160,1-Math.exp(-dt*3));pt.y=lerp(pt.y,big.y-60+Math.sin(t*2)*20,1-Math.exp(-dt*3));if(mt>9&&!hold){pw=.8;launch()}
    }else if(mode==='fly'){const k=mt/2.7;e.x+=dt*(520-k*250);e.y-=dt*(1900*(1-k*.72));e.rot=lerp(e.rot,-1.05,1-Math.exp(-dt*6));if(Math.random()<dt*40)bits(e.x-40,e.y+50,1,[MU,TO,WH,PI],120);pt.x=e.x+lerp(330,70,eOut(k));pt.y=e.y-lerp(700,96,eOut(k));if(mt>2.7){go('catch');au.tone({type:'sine',f:900,to:1800,d:.4,r:.4,v:.1,rev:.6})}}
    else if(mode==='catch'){e.x+=dt*160;e.y-=dt*120;pt.x=lerp(pt.x,e.x+72,1-Math.exp(-dt0*3));pt.y=lerp(pt.y,e.y-92,1-Math.exp(-dt0*3));e.rot=lerp(e.rot,-.5,1-Math.exp(-dt0*3));if(mt>1.25){go('end');shell.finish(stars());pao(1.2);later(()=>{if(mode==='end')pao(1.5)},260);cam.sh=10;bits(e.x,e.y,60,[MU,TO,WH,PI,CO],700);say('はけた！',TO)}}
    if(mode==='lose'){e.vx*=1-dt*2;e.y=lerp(e.y,-20,1-Math.exp(-dt*3));e.x+=e.vx*dt*.3}
    if(mode==='title'){e.x=-130+Math.sin(t*1.1)*10;e.y=-430}
    const v=hyp(e.vx,e.vy);fv=lerp(fv,v,1-Math.exp(-dt*4));if(mode==='play'){const tr=clamp(Math.atan2(e.vy,Math.max(200,e.vx))*.55,-.8,.8);e.rot=lerp(e.rot,e.att&&e.tip>=1?clamp((e.att.x-e.x)*-.0022,-.8,.6):tr,1-Math.exp(-dt*8))}else if(mode==='pull')e.rot=lerp(e.rot,-.25-pw*.35,1-Math.exp(-dt*6));
    e.leg=lerp(e.leg,mode==='play'?clamp(e.vx*.0011,-.9,.9)+Math.sin(t*10)*.2:mode==='pull'?.3+Math.sin(t*30)*.25*pw:Math.sin(t*3)*.12,1-Math.exp(-dt*9));e.ear=Math.sin(t*(7+v*.012))*(.12+v*.0005);e.sq*=Math.exp(-dt*7);
    // カメラ
    const zt=mode==='title'?.95:mode==='play'?clamp(.74-(fv-430)*.00022,.58,.74):mode==='pull'?.6-pw*.05:mode==='fly'?.62:mode==='catch'?1.15:1.0;cam.z=lerp(cam.z,zt,1-Math.exp(-dt0*(mode==='catch'?3:2)));const vw=390/cam.z,vh=H/cam.z;let cxT,cyT;
    if(mode==='title'){cxT=-60;cyT=-470}else if(mode==='play'){cxT=e.x+vw*.2;cyT=clamp(lerp(-520,e.y,.45),-1100+vh/2-90,Math.max(-1100+vh/2-90,60-vh/2))}else if(mode==='lose'){cxT=e.x;cyT=-520}else if(mode==='pull'){cxT=big.x-140;cyT=big.y+220}else if(mode==='fly'){cxT=e.x+60;cyT=e.y-vh*.08}else{cxT=e.x+(mode==='catch'?30:10);cyT=e.y+(mode==='end'?70:-20)}
    const ck=mode==='play'?7:mode==='fly'?9:4;cam.x=lerp(cam.x,cxT,1-Math.exp(-dt0*ck));cam.y=lerp(cam.y,cyT,1-Math.exp(-dt0*(mode==='play'?3.4:ck)));
   },
   draw(g,H){
    const z=cam.z,vw=390/z,vh=H/z,L=cam.x-vw/2,T=cam.y-vh/2,skyK=mode==='fly'||mode==='catch'||mode==='end'?1:0,X=x=>(x-L)*z,Y=y=>(y-T)*z;
    const paint=(k)=>{const q=Z[k];g.fillStyle=q.bg;g.fillRect(-20,-20,430,H+40);
      if(k===2){cut(g,()=>circ(g,250,Y(-560)*.35+H*.3,120),TO,8);cut(g,()=>circ(g,250,Y(-560)*.35+H*.3,92),'#ff7a3c',0)}
      const lay=(im,par,step,y0,s,ph)=>{const off=L*par,i0=Math.floor((off-300)/step),i1=Math.ceil((off+vw+300)/step);for(let i=i0;i<=i1;i++){const m=im[((i*7+ph)%im.length+im.length)%im.length],hh=hs(i,ph),w=m.lw*s*(.85+hh*.4),h=m.lh*s*(.85+hh*.4),x=(i*step+hh*90-off)*z,y=Y(y0+(1-par)*(cam.y+520)*.8);g.save();g.translate(x,y);if(i%2)g.scale(-1,1);g.rotate(Math.sin(t*.9+i)*.03);g.drawImage(m,-w*z/2,-h*z,w*z,h*z);g.restore()}};
      lay(a.far[k],.22,330,20,1.75,1);lay(a.mid[k],.5,300,30,1.35,4)};
    g.save();if(cam.sh>.3)g.translate(rnd(-1,1)*cam.sh,rnd(-1,1)*cam.sh);
    const kL=zi(L),kR=zi(L+vw);paint(kL);
    if(kR!==kL){const bx=X(ZN[kR]);g.save();torn(g,bx,H,Z[kR].bg,kR*31);{const R2=rng(kR*31);g.beginPath();g.moveTo(420,-20);g.lineTo(420,H+20);for(let y=H+20;y>-30;y-=22)g.lineTo(bx+R2()*13-6,y);g.closePath();g.clip()}paint(kR);g.restore()}
    const zc=Z[zi(cam.x)];
    // 空（さいご）
    if(Y(-1150)>0&&skyK){const hh=Y(-1150);g.fillStyle='#7fd0f5';g.fillRect(-20,-20,430,hh+20);g.fillStyle=WH;for(let i=-2;i<9;i++){const x=X(LEN+(i*260));circ(g,x,hh,95*z*1.6);g.fill()}for(let i=0;i<26;i++){const y=-1500-i*170;cloudC(g,X(LEN+500+((i*397)%1500)),Y(y),z*(1+hs(i,3)*.9),i%3?WH:'#bfe9fb')}
      if(mode!=='fly'||mt>1){g.save();g.translate(X(e.x+80),Y(e.y-60));const s=mode==='fly'?clamp(mt-1):1;g.globalAlpha=s;g.rotate(t*.15);g.fillStyle=MU;for(let i=0;i<14;i++){g.rotate(TAU/14);poly(g,[[0,0],[-38,-520],[38,-520]]);g.fill()}g.restore()}}
    // 天じょうの 葉
    const topY=Y(-1130);if(topY>-240*z&&!(skyK&&e.y<-1600)){const st=150,i0=Math.floor((L-200)/st),i1=Math.ceil((L+vw+200)/st);for(const[c,dy,ph]of[[1,60,0],[0,0,.5]]){for(let i=i0;i<=i1;i++){const x=X((i+ph)*st),k=zi((i+ph)*st),l=(150+hs(i,c)*110+dy)*z;cut(g,()=>{g.beginPath();g.moveTo(x-80*z,topY-900*z);g.lineTo(x-80*z,topY+l*.5);g.quadraticCurveTo(x+Math.sin(t+i)*8,topY+l*1.45,x+80*z,topY+l*.5);g.lineTo(x+80*z,topY-900*z);g.closePath()},c?Z[k].top2:Z[k].top,5)}}}
    // 花と つる
    const tg=mode==='play'&&!e.att?target():null;
    for(const q of anc){if(q.dead||q.x<L-60||q.x>L+vw+60)continue;const x=X(q.x),y=Y(q.y);g.strokeStyle=Z[zi(q.x)].top;g.lineWidth=7*z;g.beginPath();g.moveTo(x+12*z,Y(-1160));g.quadraticCurveTo(x-14*z,(y+Y(-1100))/2,x,y);g.stroke();if(q===tg){g.strokeStyle=WH;g.lineWidth=5;g.setLineDash([12,9]);g.lineDashOffset=-t*40;circ(g,x,y,52*z+Math.sin(t*9)*3);g.stroke();g.setLineDash([])}flower(g,x+(q.w&&e.att===q?rnd(-4,4):0),y,(44+q.p*16)*z*(q.w?.92:1),q.c,q.c2,t*2+q.x,q.w?5:6)}for(const q of hz)if(q.x>L-60&&q.x<L+vw+60)thorn(g,X(q.x),Y(q.y),z*1.05,t,zi(q.x)===1?PI:'#7a3fb0');
    if(X(big.x)<520&&mode!=='end'&&mode!=='catch'){g.strokeStyle='#5b1a4a';g.lineWidth=16*z;g.beginPath();g.moveTo(X(big.x)+20,Y(-1300));g.lineTo(X(big.x),Y(big.y));g.stroke();flower(g,X(big.x),Y(big.y),104*z,TO,MU,t*1.5,8)}
    // うしろの どうぶつ・たき
    for(const d of dec){if(d.x<L-260||d.x>L+vw+260)continue;const x=X(d.x);if(d.k==='gir')giraffe(g,x,Y(d.y),d.s*z,t);else if(d.k==='croc')croc(g,x,Y(d.y),d.s*z,t);else if(d.k==='bird'){const f=clamp((e.x+240-d.x)/300);bird(g,x+f*180*z,Y(d.y-f*330),d.s*z,t+(f>0?t*1.5:0),d.c)}else{const w=d.w*z;cut(g,()=>rr(g,x-w/2,Y(-900),w,900*z,20*z),WH,6);g.strokeStyle='#7fd6f5';g.lineWidth=9*z;g.lineCap='round';for(let i=0;i<4;i++){const o=(t*520+i*230)%900;g.beginPath();g.moveTo(x-w*.3+i*w*.2,Y(-900+o*.86));g.lineTo(x-w*.3+i*w*.2,Y(-900+o*.86+90));g.stroke()}}}
    // 水
    {const y=Y(-26);if(y<H+30){for(let r=0;r<2;r++){const c=r?zc.wat:zc.wat2,am=9*z;cut(g,()=>{g.beginPath();g.moveTo(-20,H+30);for(let x=-20;x<=420;x+=13){const wx=(x/z+L*(1+r*.0))*.021;g.lineTo(x,y+r*20*z-Math.abs(Math.sin(wx+t*(r?1.1:-.8)+r))*am*2)}g.lineTo(420,H+30);g.closePath()},c,4)}}}
    for(const d of dr)if(d.x>L-120&&d.x<L+vw+120)drum(g,X(d.x),Y(-16),z*1.05,d.h);for(const p of pads){const q=Math.sin(Math.min(1,(t%1)))*0;ell(g,X(p.x),Y(-20)+q,78*z,17*z);g.fillStyle=zc.pad;g.fill()}
    for(const f of fr){if(f.x<L-40||f.x>L+vw+40)continue;if(f.g){f.g+=.09;if(f.g<1.4){g.globalAlpha=clamp(1.4-f.g);mango(g,X(f.x),Y(f.y)-f.g*46,z*(1+f.g*.7),f.g*3);g.globalAlpha=1}}else mango(g,X(f.x),Y(f.y+Math.sin(t*4+f.x)*6),z*1.12,Math.sin(t*3+f.x)*.2)}
    if(mode!=='end')pants(g,X(pt.x),Y(pt.y),z*1.35,pt.rot,t);
    // 風の 線
    if(mode==='fly'||(mode==='play'&&fv>560)){g.strokeStyle=WH;g.lineCap='round';g.globalAlpha=mode==='fly'?.8:clamp((fv-560)/300)*.7;g.lineWidth=4;for(let i=0;i<9;i++){const k=(t*2.6+i*.37)%1;g.beginPath();if(mode==='fly'){const x=(i*47)%390;g.moveTo(x,k*(H+200)-100);g.lineTo(x-14,k*(H+200)-20)}else{const y=H*(.14+((i*.377)%1)*.66),x=430-k*620;g.moveTo(x,y);g.lineTo(x+60,y-e.vy*.02)}g.stroke()}g.globalAlpha=1}
    // ハナゾウ
    if(!(inv>0&&mode==='play'&&(t*14|0)%2)){const x=X(e.x),y=Y(e.y),s=z*(mode==='end'?1.45:1.36)*(mode==='title'?1.15:1),c=Math.cos(e.rot),si=Math.sin(e.rot),bx=x+(60*c+10*si)*s,by=y+(60*si-10*c)*s;const act=mode==='play'&&e.att;
      if(act){const q=e.att,k=eOut(e.tip),d=hyp(X(q.x)-bx,Y(q.y)-by);trunk(g,bx,by,lerp(bx,X(q.x),k),lerp(by,Y(q.y),k),22*s,clamp(2600/d,7,15)*z*1.2,t,e.tip<1?10:0)}
      if(mode==='pull')trunk(g,bx,by,X(big.x),Y(big.y),22*s,(13-pw*6)*z*1.3,t,pw*5);
      if(mode==='catch')trunk(g,bx,by,X(pt.x),Y(pt.y)+4,20*s,11*s,t,3);
      g.save();g.translate(x,y);g.rotate(e.rot+(mode==='end'?Math.sin(t*3)*.08:0));g.scale(s*(1+e.sq*.2),s*(1-e.sq*.22));zou(g,{t,leg:e.leg,ear:e.ear,mouth:mode==='title'?0:mode==='pull'?.4+pw*.5:cheer>.1||mode==='fly'||mode==='catch'||mode==='end'?1.1:.5,eye:mode==='end'?'sm':mode==='catch'||pw>.6&&mode==='pull'?'o':cheer>.4?'sm':0,lx:mode==='title'?1.5:1,ly:mode==='title'?-2:-1,curl:act||mode==='pull'||mode==='catch'?0:mode==='end'?2:mode==='play'||mode==='title'||mode==='fly'?2:1,pants:mode==='end',leaf:mode==='end'?0:1});g.restore()}
    for(const p of parts){g.save();g.translate(X(p.x),Y(p.y));g.rotate(p.r);g.globalAlpha=clamp(p.l*3);g.fillStyle=p.c;const s=p.s*z*1.3;if(p.k===0){g.fillRect(-s/2,-s/2,s,s*.7)}else if(p.k===1){poly(g,[[-s/2,s/2],[0,-s/2],[s/2,s/2]]);g.fill()}else{circ(g,0,0,s*.4);g.fill()}g.restore()}
    g.restore();
    pat(g,a.grain,390,H);
    // 文字
    if(mode==='title'){logo(g,'びよーん！',195,H*.17,58,[TO,CO],-.05,t);logo(g,'ハナゾウ',195,H*.17+72,72,[CO,TO,'#0a6b4d',TO],-.03,t+1);
      cut(g,()=>rr(g,30,H-216,330,146,22),WH,7);lines(g,'たいへん！ お気に入りの パンツが\n風に とばされた！',195,H-188,17,27,F,INK);g.save();g.translate(195,H-114);text(g,'おすと 鼻が のびて つかまる',0,-6,17,F,TO);text(g,'はなすと びゅーんと とぶ',0,22,17,F,CO);g.restore();if((t*1.6%1)<.7)text(g,'さわって スタート',195,H-40,20,F,INK)}
    if(mode==='play'){const pr=clamp(e.x/LEN);cut(g,()=>rr(g,64,16,238,18,9),WH,3);rr(g,67,19,Math.max(12,232*pr),12,6);g.fillStyle=TO;g.fill();pants(g,306,25,.42,.1,t,.3);mango(g,340,27,.72,0);otext(g,''+n,354,27,18,F,INK,WH,5,'left');for(let i=0;i<Math.max(3,life);i++){g.globalAlpha=i<life?1:.28;flower(g,78+i*25,53,11,i<life?TO:INK,i<life?MU:WH,0,5);g.globalAlpha=1}
      if(e.x<1300&&zoneSeen===0&&mt<7){const hl=!!e.att;cut(g,()=>rr(g,60,H-92,270,50,25),hl?MU:WH,5);text(g,hl?'前に ゆれたら はなす！':'おして つかまれ！',195,H-66,20,F,INK)}}
    if(mode==='lose'){const a=eOut(mt*2),y=H-236+(1-a)*260;g.fillStyle=`rgba(28,26,58,${.4*a})`;g.fillRect(0,0,390,H);logo(g,'ぽちゃん…',195,H*.24,58,[CO,TO],-.05,t);cut(g,()=>rr(g,24,y,342,210,26),WH,8);text(g,`${ZNM[zoneSeen]}の はじめから`,195,y+36,18,F,INK);reB.draw(g,y+64)}
    if(mode==='pull'){cut(g,()=>rr(g,44,H-150,302,96,24),WH,6);text(g,pw>.12?'はなせーっ！':'おしつづけて ひっぱれ！',195,H-122,pw>.12?28:22,F,pw>.12?TO:INK);rr(g,72,H-92,246,18,9);g.fillStyle='#e9dcc0';g.fill();if(pw>.03){rr(g,72,H-92,246*pw,18,9);g.fillStyle=pw>.75?TO:MU;g.fill()}}
    if(msgT<.9&&mode!=='title'&&mode!=='lose'){const k=eBack(msgT*5),al=clamp((.9-msgT)*5);g.save();g.globalAlpha=al;g.translate(195,mode==='end'?H*.14:mode==='play'?H-(e.x<1300&&mt<7?124:52):H*.23);g.scale(k,k);logo(g,msg,0,0,mode==='end'?56:46,msgC,-.06,t);g.restore()}
    if(mode==='fly'){g.save();g.translate(195,H*.2);g.rotate(-.1);const k=1+Math.sin(t*20)*.03;g.scale(k,k);logo(g,'びよーーん！',0,0,54,[TO,MU],0,t);g.restore()}
    if(mode==='end'&&mt>.75){const k=eBack((mt-.75)*2),y=H-318;g.save();g.translate(0,(1-k)*340);cut(g,()=>rr(g,24,y,342,300,26),WH,8);text(g,'おかえり、ぼくの パンツ！',195,y+34,21,F,TO);mango(g,62,y+80,1.05,0);text(g,`${n}/${tot}`,86,y+81,20,F,INK,'left');text(g,`ナイス x${best}`,272,y+80,22,F,CO);const s=stars();for(let i=0;i<3;i++)flower(g,135+i*60,y+128,i<s?25:13,i<s?MU:'#e3d9c4',i<s?TO:WH,t+i,5);endB.draw(g,y+166);g.restore()}
   }};
  function launch(){hold=false;go('fly');cam.sh=16;pao(1.3);au.noise({d:1.2,f:400,to:4000,v:.4,q:.5,rev:.4});boing(120);bits(e.x,e.y,30,[MU,TO,WH],500);e.y-=20}
};
const hs=(a,b)=>{const v=Math.sin(a*127.1+b*311.7+9.2)*43758.5453;return v-Math.floor(v)};
return def;
};
