// 20. ドドドド！マンモスだいこうしん：どうくつの 壁画が 走りだす。むれを 大きくして 出口へ。
'use strict';
DEFS[20]=()=>{
const F='Cave',BK='#2a1712',RD='#a63a1c',OC='#d8942e',YE='#eebc55',WH='#fbecd0',BR='#6e3a20';
const hs=(a,b=0)=>{const v=Math.sin(a*113.1+b*271.9+3.3)*43758.5453;return v-Math.floor(v)};
// なめらかに つなぐ
const cat=(g,p,cl=1,nb=0)=>{const n=p.length,P=i=>cl?p[(i+n)%n]:p[clamp(i,0,n-1)];if(!nb)g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=0;i<(cl?n:n-1);i++){const a=P(i-1),b=P(i),c=P(i+1),d=P(i+2);g.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}if(cl)g.closePath()};
// すみの 線（太さが ゆれる）
const char=(g,p,w,c,seed,cl=1)=>{g.lineCap=g.lineJoin='round';for(let k=0;k<3;k++){g.save();g.translate((hs(seed,k)-.5)*w*.7,(hs(seed,k+9)-.5)*w*.7);cat(g,p,cl);g.globalAlpha=k?.5:.92;g.lineWidth=w*(k?.55:1);g.strokeStyle=c;g.stroke();g.restore()}};
/* ---------- どうぶつの 絵（むかって 右向き） ---------- */
const SP={
 mam:{c:'#8a4526',c2:'#3d1e14',b:[[-52,-8],[-44,-38],[-14,-52],[14,-50],[26,-62],[46,-62],[58,-44],[58,-24],[50,-14],[34,-4],[18,8],[-16,10],[-42,8]],leg:[[-38,2,34],[-22,5,34],[10,5,34],[24,2,34]],lw:12,k:1.08},
 uma:{c:'#dda544',c2:'#8a5a22',b:[[-46,-10],[-38,-28],[-10,-26],[14,-30],[30,-48],[46,-58],[56,-48],[66,-38],[60,-32],[46,-34],[36,-14],[22,4],[-12,10],[-38,6]],leg:[[-36,2,36],[-26,4,36],[16,2,36],[26,-2,36]],lw:6.5,k:.86},
 sika:{c:'#b9502a',c2:'#7a2a16',b:[[-42,-14],[-32,-28],[-6,-24],[16,-28],[28,-48],[42,-56],[60,-46],[56,-40],[42,-40],[34,-18],[20,0],[-10,4],[-34,2]],leg:[[-32,-2,40],[-24,0,40],[14,-2,40],[22,-4,40]],lw:5,k:.86},
 usi:{c:'#80492c',c2:'#24120d',b:[[-52,-8],[-46,-30],[-20,-34],[6,-54],[26,-50],[46,-36],[58,-20],[52,-6],[40,-2],[24,10],[-10,8],[-42,6]],leg:[[-42,0,30],[-30,3,30],[12,5,30],[24,3,30]],lw:8.5,k:.92},
 yagi:{c:'#e8d2a2',c2:'#8a6a3a',b:[[-38,-10],[-30,-26],[-4,-26],[18,-32],[30,-46],[44,-48],[54,-38],[46,-32],[36,-16],[20,2],[-10,6],[-32,4]],leg:[[-30,0,32],[-20,2,32],[14,0,32],[22,-2,32]],lw:5.4,k:.78},
 tora:{c:'#3a2a30',c2:'#120a0c',b:[[-56,-14],[-44,-28],[-10,-26],[20,-32],[34,-44],[52,-42],[64,-28],[62,-18],[46,-14],[28,2],[-14,6],[-44,2]],leg:[[-42,-2,32],[-32,0,32],[18,0,32],[28,-4,32]],lw:9,k:1}
};
function beast(g,k,ph,o={}){const s=SP[k],L=BK;
  const leg=(i,c)=>{const[x,y,l]=s.leg[i],a=Math.sin(ph*TAU+[0,.5,2.6,3.1][i])*.85,b=Math.max(0,Math.cos(ph*TAU+[0,.5,2.6,3.1][i]))*.9+.1,kx=x+Math.sin(a)*l*.5,ky=y+Math.cos(a)*l*.5,bx=kx+Math.sin(a-b)*l*.52,by=ky+Math.cos(a-b)*l*.52;const dr=(w,col)=>{g.strokeStyle=col;g.lineCap=g.lineJoin='round';g.lineWidth=w;g.beginPath();g.moveTo(x,y-6);g.lineTo(kx,ky);g.stroke();g.lineWidth=w*.72;g.beginPath();g.moveTo(kx,ky);g.lineTo(bx,by);g.lineTo(bx+4,by+1.5);g.stroke()};dr(s.lw+4.5,L);dr(s.lw,c)};
  // 白い ふちどり（かべから うきあがる）
  if(o.halo){g.save();g.lineJoin='round';cat(g,s.b);g.lineWidth=13;g.strokeStyle='rgba(251,236,208,.75)';g.stroke();g.restore()}
  leg(1,s.c2);leg(3,s.c2);
  // しっぽ
  const tl={mam:[[-52,-14],[-60,-4],[-60,8]],uma:[[-45,-16],[-62,-14],[-74,-4],[-78,8]],sika:[[-41,-18],[-48,-18]],usi:[[-52,-18],[-68,-26],[-78,-18]],yagi:[[-38,-16],[-46,-22]],tora:[[-55,-18],[-76,-24],[-90,-38]]}[k];cat(g,tl,0);g.lineCap='round';g.lineWidth=k==='uma'?9:4.5;g.strokeStyle=L;g.stroke();
  cat(g,s.b);g.fillStyle=s.c;g.fill();g.save();g.clip();
  // ふきつけた 色
  const R=rng(k.length*31+k.charCodeAt(0));for(let i=0;i<60;i++){const x=-60+R()*125,y=-62+R()*76,up=y<-22+Math.sin(x*.08)*6;g.globalAlpha=up?.2:.16;g.fillStyle=up?s.c2:(k==='tora'?'#5a3c40':WH);circ(g,x,y,4+R()*8);g.fill()}g.globalAlpha=1;
  if(k==='tora'){g.strokeStyle='#c8442a';g.lineWidth=4;g.lineCap='round';for(let i=0;i<6;i++){g.beginPath();g.moveTo(-42+i*13,-32);g.quadraticCurveTo(-46+i*13,-20,-40+i*13,-10);g.stroke()}}
  if(k==='sika'){g.fillStyle=WH;for(const[x,y]of[[-28,-16],[-16,-12],[-4,-15],[8,-10],[-10,-4],[-24,-6]]){circ(g,x,y,2.4);g.fill()}}
  g.restore();
  if(k==='mam'){g.strokeStyle=s.c2;g.lineWidth=3.4;g.lineCap='round';for(let i=0;i<13;i++){const x=-42+i*6.2;g.beginPath();g.moveTo(x,2+Math.sin(i)*2);g.lineTo(x-3-Math.sin(ph*TAU)*3,16+hs(i)*5);g.stroke()}g.beginPath();for(let i=0;i<5;i++){g.moveTo(30+i*4,-60);g.lineTo(27+i*4,-70-hs(i)*5)}g.stroke()}
  if(k==='usi'){g.fillStyle=s.c2;cat(g,[[36,-10],[50,-6],[46,10],[38,4]]);g.fill()}
  char(g,s.b,k==='mam'?4.4:3.6,L,k.charCodeAt(1));leg(0,s.c);leg(2,s.c);
  // 頭の かざり
  if(k==='mam'){const sw=Math.sin(ph*TAU)*5,T=[[56,-34],[68,-26],[72,-8],[68+sw*.5,8],[74+sw,18],[82+sw,14]];cat(g,T,0);g.lineWidth=14;g.strokeStyle=L;g.stroke();g.lineWidth=9;g.strokeStyle=s.c;g.stroke();cat(g,[[50,-18],[62,0],[84,4],[96,-14]],0);g.lineWidth=9.5;g.strokeStyle=L;g.stroke();g.lineWidth=5.4;g.strokeStyle=WH;g.stroke();cat(g,[[24,-50],[18,-36],[24,-24],[34,-34],[34,-50]]);g.fillStyle=s.c2;g.fill()}
  if(k==='uma'){g.strokeStyle=L;g.lineWidth=5.5;g.lineCap='round';g.beginPath();for(let i=0;i<8;i++){const u=i/7,x=lerp(12,44,u),y=lerp(-31,-58,u);g.moveTo(x,y);g.lineTo(x-7,y-7-Math.sin(ph*TAU+i)*2)}g.stroke();poly(g,[[42,-57],[42,-68],[49,-59]]);g.fillStyle=L;g.fill()}
  if(k==='sika'){g.strokeStyle=L;g.lineCap='round';for(const d of[0,7]){g.lineWidth=3.4;g.beginPath();g.moveTo(38+d,-54);g.quadraticCurveTo(22+d,-72,34+d,-98);for(const[x,y,a,b]of[[29,-70,42,-78],[28,-80,14,-92],[31,-88,46,-98]]){g.moveTo(x+d,y);g.lineTo(a+d,b)}g.stroke()}}
  if(k==='usi'){cat(g,[[42,-40],[52,-48],[52,-58]],0);g.lineWidth=5.4;g.strokeStyle=L;g.stroke()}
  if(k==='yagi'){for(const d of[0,5]){cat(g,[[34+d,-48],[28+d,-66],[10+d,-70],[2+d,-58]],0);g.lineWidth=5.4;g.strokeStyle=L;g.stroke()}g.beginPath();g.moveTo(48,-33);g.lineTo(46,-24);g.lineWidth=3;g.stroke()}
  if(k==='tora'){for(const x of[50,57]){poly(g,[[x-3,-20],[x+3,-20],[x+1,1]]);g.fillStyle=WH;g.fill();g.lineWidth=1.6;g.strokeStyle=L;g.stroke()}poly(g,[[32,-42],[34,-54],[43,-44]]);g.fillStyle=L;g.fill();circ(g,50,-32,4.2);g.fillStyle='#ffd23c';g.fill();circ(g,51.5,-32,1.8);g.fillStyle=L;g.fill()}
  else{const[x,y]={mam:[45,-42],uma:[50,-48],sika:[46,-49],usi:[46,-24],yagi:[44,-41]}[k];circ(g,x,y,k==='mam'?3.6:2.8);g.fillStyle=k==='usi'?WH:L;g.fill();if(k==='usi'){circ(g,x+.8,y,1.3);g.fillStyle=L;g.fill()}}
}
// 少年 ウホ
function kid(g,t,o={}){const a=Math.sin(t*9)*.14,L=BK,ln=(p,w,c)=>{cat(g,p,0);g.lineCap='round';g.lineWidth=w;g.strokeStyle=c;g.stroke()};g.save();g.rotate(a);
  const lb=(p,w=7)=>{ln(p,w+5,L);ln(p,w,'#e08a4a')};lb([[0,-4],[9,3],[8,13]]);
  // やり
  g.save();g.translate(17,-24);g.rotate((o.up?-.1:.55)+Math.sin(t*9)*.18);ln([[0,26],[0,-34]],4.4,L);poly(g,[[-6,-32],[0,-50],[6,-32]]);g.fillStyle=WH;g.fill();g.lineWidth=2.6;g.strokeStyle=L;g.lineJoin='round';g.stroke();g.restore();
  cat(g,[[-8,-20],[8,-20],[9,-2],[-9,-2]]);g.fillStyle='#e8b33c';g.fill();g.lineWidth=3;g.strokeStyle=L;g.stroke();g.fillStyle=L;for(const[x,y]of[[-4,-14],[4,-10],[-3,-6]]){circ(g,x,y,1.6);g.fill()}
  lb([[6,-18],[13,-20],[17,-24]],5.5);lb(o.up?[[-6,-18],[-15,-28],[-15,-38]]:[[-6,-18],[-14,-12],[-8,-6]],5.5);
  // かみ
  g.beginPath();for(let i=0;i<=13;i++){const u=Math.PI*(.72+i/13*1.42),r=i%2?14:24+Math.sin(t*8+i)*2;g[i?'lineTo':'moveTo'](Math.cos(u)*r-2,-34+Math.sin(u)*r)}g.closePath();g.fillStyle='#d6451e';g.fill();g.lineWidth=3;g.lineJoin='round';g.stroke();
  circ(g,1,-31,12.5);g.fillStyle='#e08a4a';g.fill();g.lineWidth=3;g.stroke();g.fillStyle=L;for(const x of[0,8]){ell(g,x,-33,1.9,2.8);g.fill()}g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.moveTo(-6,-28);g.lineTo(-3,-26);g.moveTo(9,-27.5);g.lineTo(12,-28.5);g.stroke();
  if(o.up||o.sh){ell(g,4,-25,3.6,4);g.fillStyle='#6a1a10';g.fill()}else{g.beginPath();g.arc(4,-28,4,.3,Math.PI-.3);g.strokeStyle=L;g.lineWidth=2;g.stroke()}g.restore()}
const hand=(g,x,y,s,c,a,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.globalAlpha*=a;g.strokeStyle=g.fillStyle=c;g.lineCap='round';ell(g,0,4,9,10);g.fill();[[-7,0,-11,-15],[-3,-4,-4,-22],[2,-4,3,-22],[6,-2,10,-17],[8,6,17,1]].forEach(([x0,y0,x1,y1],i)=>{g.lineWidth=i===4?5.5:5;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()});g.restore()};
/* ---------- 先に かく 絵 ---------- */
const NF=10,CW=200,CH=200;let A=null;
const frames=(k,o)=>Array.from({length:NF},(_,i)=>sprite(CW,CH,g=>{g.translate(CW/2-10,CH/2+22);beast(g,k,i/NF,o)},1.7));
const art=()=>A||(A={sp:Object.fromEntries(Object.keys(SP).map(k=>[k,frames(k)])),lead:frames('mam',{halo:1}),
 vig:sprite(200,200,g=>{const q=g.createRadialGradient(100,100,18,100,100,100);q.addColorStop(0,'rgba(20,8,4,0)');q.addColorStop(.55,'rgba(20,8,4,.12)');q.addColorStop(1,'rgba(14,5,3,.94)');g.fillStyle=q;g.fillRect(0,0,200,200)},1),
 warm:sprite(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,196,96,.55)');q.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=q;g.fillRect(0,0,128,128)},1)});
const WW=980;
const wall=H=>sprite(WW,H,(g,w,h)=>{const R=rng(77),wr=(x,r,f)=>{for(const d of[-WW,0,WW])if(x+d+r>0&&x+d-r<WW){g.save();g.translate(d,0);f();g.restore()}};g.fillStyle='#d2a56c';g.fillRect(0,0,w,h);
  for(let i=0;i<150;i++){const x=R()*WW,y=R()*h,r=40+R()*130,c=['#e9c891','#b97a45','#c98d55','#f0d6a6','#a4683c','#d9b07a'][R()*6|0];wr(x,r,()=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c+'66');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)})}
  // 岩の でこぼこ
  for(let i=0;i<46;i++){let x=R()*WW,y=R()*h;const p=[[x,y]];let a=R()*TAU;for(let k=0;k<6;k++){a+=(R()-.5)*1.5;x+=Math.cos(a)*(16+R()*26);y+=Math.sin(a)*(10+R()*18);p.push([x,y])}wr(x,260,()=>{cat(g,p,0);g.lineCap='round';g.lineWidth=1.4+R()*2.2;g.strokeStyle='rgba(70,34,18,.34)';g.stroke();g.save();g.translate(1.5,2.5);cat(g,p,0);g.lineWidth=1.6;g.strokeStyle='rgba(255,236,196,.38)';g.stroke();g.restore()})}
  for(let i=0;i<5200;i++){g.fillStyle=R()<.5?'rgba(80,40,20,.17)':'rgba(255,240,205,.2)';const s=.8+R()*2;g.fillRect(R()*WW,R()*h,s,s*.8)}
  // むかしの しるし
  g.globalAlpha=.5;[[90,.13,RD],[430,.86,BK],[760,.2,RD],[640,.7,OC]].forEach(([x,y,c],i)=>{for(let k=0;k<3;k++)hand(g,x+k*42,h*y+(k%2)*18,1.15,c,.8,(R()-.5)*.6)});
  g.fillStyle=RD;for(let i=0;i<9;i++){circ(g,250+i*17,h*.09+Math.sin(i)*4,4.6);g.fill()}g.strokeStyle=BK;g.lineWidth=4;g.lineCap='round';g.beginPath();for(let i=0;i<=40;i++){const a=i*.42,r=i*.95;g[i?'lineTo':'moveTo'](560+Math.cos(a)*r,h*.12+Math.sin(a)*r)}g.stroke();g.strokeStyle=RD;g.beginPath();for(let i=0;i<5;i++){g.moveTo(860+i*13,h*.88);g.lineTo(866+i*13,h*.94)}g.stroke();circ(g,170,h*.9,22);g.lineWidth=5;g.stroke();for(let i=0;i<10;i++){const a=i/10*TAU;g.beginPath();g.moveTo(170+Math.cos(a)*29,h*.9+Math.sin(a)*29);g.lineTo(170+Math.cos(a)*41,h*.9+Math.sin(a)*41);g.stroke()}g.globalAlpha=1},1.2);
const title=(g,s,x,y,z,c,t,rot=0,w=.2)=>{const cs=[...s];g.save();g.translate(x,y);g.rotate(rot);const ws=cs.map(c=>z*(c===' '?.4:.9));let px=-ws.reduce((a,b)=>a+b)/2;cs.forEach((ch,i)=>{const j=Math.abs(Math.sin(t*7+i*.9))*z*.07;g.save();g.translate(px+ws[i]/2,-j);g.rotate((hs(i,3)-.5)*.16);otext(g,ch,0,0,z*(.94+hs(i)*.16),F,c,WH,z*w);otext(g,ch,0,0,z*(.94+hs(i)*.16),F,c,BK,z*.045);g.restore();px+=ws[i]});g.restore()};

const def={id:'mammoth',bg:'#3a2014',quit:{bg:'rgba(42,23,18,.8)',fg:WH},
 thumb(g,w,h,t){if(!def.w)def.w=wall(420);const im=def.w,o=(t*70)%WW;g.drawImage(im,-o,0,WW,h*1.2);g.drawImage(im,WW-o-1,0,WW,h*1.2);const a=art();for(let i=0;i<15;i++){const r=i/15,k=['uma','sika','usi','yagi'][i%4],s=.62,x=w*.62-hs(i)*w*.72,y=h*.32+r*h*.58;g.drawImage(a.sp[k][(t*15+i*3|0)%NF],x-CW*s/2,y-CH*s/2,CW*s,CH*s)}
  const lx=w*.7,ly=h*.68,s=.95;g.drawImage(a.lead[(t*14|0)%NF],lx-CW*s/2,ly-CH*s/2,CW*s,CH*s);g.save();g.translate(lx-8,ly-32+Math.abs(Math.sin(t*14))*2);g.scale(.8,.8);kid(g,t,{sh:1});g.restore();g.drawImage(a.vig,-w*.35,-h*.35,w*1.7,h*1.7);title(g,'ドドドド！',w/2,24,Math.min(34,w/5.8),RD,t,-.03);title(g,'マンモス だいこうしん',w/2,h-18,Math.min(24,w/10.4),BK,t,0,.24)}
};
def.create=H0=>{
  let H=H0,t=0,mode='title',mt=0,cx=0,sp=60,seg=0,ty=H0*.5,z=1,sh=0,msg='',msgT=9,sub='',best=1,lost=0,tora=0,flash=0,tap=0,wallHp=1,wallX=1e9,push=0,out=0,rock=wall(H0),dark=0,cheer=0,hintT=0,nextC=0,lastTap=0,n0=4,ez=0,over=0;const LEN=[2300,2500,2700,3000],s0=shell.load();if(s0){seg=clamp(s0.st|0,0,3);n0=clamp(s0.n|0,4,118);tora=s0.t|0;over=s0.l|0}const need=()=>Math.round([27,38,57,80][seg]*Math.max(.5,1-ez*.12));
  const a=art(),ld={x:0,y:H0*.5,vy:0},HD=[],EN=[],DB=[],ST=[],R=rng(5);
  const KS=['uma','sika','usi','yagi'];
  const go=m=>{mode=m;mt=0};const say=(s,s2='')=>{msg=s;sub=s2;msgT=0};
  /* 曲：たいこと ほねの ふえ */
  const tom=(f,T,v)=>{au.tone({f,to:f*.55,sl:.14,d:.05,r:.24,pl:1,v,t:T,rev:.2});au.noise({t:T,d:.03,f:1200,v:v*.25})};
  const uho=(T,f=150,v=.1)=>{for(const[q,g2]of[[650,1],[1100,.5]])au.tone({type:'sawtooth',f,to:f*.8,sl:.12,d:.1,r:.07,v:v*g2,lp:q,ft:'bandpass',q:5,t:T,rev:.35})};
  const FL=[69,0,72,74,0,72,69,67, 69,0,0,0,64,67,69,0, 74,0,76,79,0,76,74,72, 74,0,72,0,69,0,0,0];
  const mus=au.loop(()=>mode==='wall'?.1:.125,(k,T)=>{const s=k%16,n=HD.length,q=mode==='title';if(mode==='out'&&mt<.6)return;if([0,3,6,8,11,14].includes(s))tom(s===0?70:86,T,q?.24:.42);if(n>8&&[2,5,7,10,13,15].includes(s))tom(140+(s%3)*34,T,.16);if(n>25&&s%2)au.noise({t:T,d:.03,f:5200,q:2,v:.07,pan:.3});if(n>45&&s%4===2)tom(200,T,.12);
    if(!q&&(s===4||s===12)&&n>12)for(let i=0;i<3;i++)uho(T+i*.012,[146,174,220][i]*(s===12?1.12:1),.055);
    if(k%2===0){const m=FL[(k>>1)%32];if(m&&(q||(k>>6)%2===0||mode==='out'))au.tone({type:'sine',f:mtof(m+(mode==='out'?5:0)),t:T,d:.16,a:.03,r:.12,v:.1,vib:6,rev:.6,pan:-.2}),au.noise({t:T,d:.16,f:mtof(m)*2,q:9,v:.035,rev:.3})}});
  const deb=(x,y,n,cs,sp0=260,s=8)=>{for(let i=0;i<n;i++){const u=rnd(TAU),v=rnd(sp0*.2,sp0);DB.push({x,y,vx:Math.cos(u)*v+sp*.45,vy:Math.sin(u)*v-90,r:rnd(TAU),vr:rnd(-8,8),s:rnd(s*.4,s*1.5),c:pick(cs),l:rnd(.45,1.1)})}if(DB.length>240)DB.splice(0,DB.length-240)};
  const slot=i=>{const r=25*Math.sqrt(i+1.6),u=((i*.618034)%1-.5)*2.8;return[-r*Math.cos(u)*1.02-14,r*Math.sin(u)*1.42]};
  const join=(k,x,y)=>{if(HD.length>=119)return;const i=HD.length;HD.push({k,x,y,p:Math.random(),v:rnd(.9,1.12),j:rnd(-7,7)});best=Math.max(best,HD.length+1);ST.push({x,y,t:0,c:pick([RD,OC,WH,YE]),r:rnd(-.5,.5)});if(ST.length>20)ST.shift();au.tone({type:'triangle',f:mtof([57,60,62,64,67,69,72][i%7]+(i>30?12:0)),to:mtof([57,60,62,64,67,69,72][i%7]+(i>30?24:12)),sl:.06,d:.05,r:.12,v:.11,pl:1});const n=HD.length+1;if(n===20||n===50||n===80){say(n+'とう！');cheer=1;sh=6;for(let q=0;q<4;q++)uho(au.now+.05+q*.13,[150,150,190,220][q],.14)}};
  // 道の なかみ。seg ごとに ならべる
  const fill=()=>{const x0=cx+470,L=LEN[seg];const grp=(x,y,n,k)=>{for(let i=0;i<n;i++)EN.push({k:'ani',s:k||KS[R()*4|0],x:x+(i%3)*42+R()*12,y:clamp(y+(i/3|0)*44+R()*14-20,H*.17,H*.85),p:R()})};
    let x=x0,i=0;while(x<x0+L-330){const y=H*(.24+R()*.5);grp(x,y,[3+i%3,3+(R()*3|0),3+(R()*3|0),4+(R()*4|0)][seg]+Math.min(3,ez),KS[(i+seg)%4]);if(i%2===1||seg)EN.push({k:'rock',x:x+120+R()*60,y:H*(.2+R()*.6),r:26+R()*20,s:R()*99|0});if(seg>0&&(i%2===0||seg===1))EN.push({k:'hole',x:x+190,y:y<H*.5?H*(.6+R()*.18):H*(.24+R()*.16),r:40+R()*10,s:R()*99|0});if(seg>1&&i%3===1)for(let q=0;q<1+seg;q++)EN.push({k:'tora',x:x+260+q*56,y:H*(.26+R()*.46),p:R(),hp:1});x+=seg===0?265:290;i++}
    wallX=x0+L;wallHp=1};
  const NM=[['なかまを あつめろ！','ゆびの たかさへ むれが はしる'],['あなに おちるな！','ふちどりを よけて はしろう'],['キバの とら！','まんなかの マンモスで はねとばせ'],['やみが おってくる！','でぐちは もうすぐ！']];
  const begin=k=>{seg=k;EN.length=0;tap=0;if(HD.length>n0)HD.length=n0;while(HD.length<n0)HD.push({k:KS[HD.length%4],x:ld.x-60-R()*90,y:ld.y+(R()-.5)*120,p:R(),v:.9+R()*.22,j:R()*14-7});if(k)shell.save({st:k,n:n0,t:tora,l:over});go('run');fill();say(...NM[k])};
  const ram=()=>{tap++;push=1;const n=HD.length+1;wallHp-=[.115,.095,.08,.06][seg]*(.8+Math.min(1,n/60)*.45);sh=Math.min(14,7+seg*1.5);lastTap=0;deb(wallX-6,ld.y+rnd(-120,120),7,['#b98a56','#8a5a34','#e2be8a',BK],320,11);au.tone({f:95+tap%3*8,to:38,sl:.13,d:.05,r:.25,pl:1,v:.6,rev:.25});au.noise({d:.14,f:700,to:200,v:.4});if(tap%4===0)uho(au.now,190,.15);if(wallHp<=0)smash()};
  const smash=()=>{sh=24;flash=seg===3?1:.45;for(let i=0;i<13;i++)deb(wallX+rnd(-20,60),i/12*H,9,['#b98a56','#8a5a34','#e2be8a','#6a4024',WH],620,20);au.noise({d:1.1,f:900,to:90,v:.8,q:.4,rev:.5});au.tone({f:70,to:24,sl:.6,d:.3,r:.9,pl:1,v:.9,rev:.4});tap=0;cheer=1;sp=430;if(seg<3){ez=0;n0=HD.length;begin(seg+1)}else{go('out');out=0;EN.length=0;for(let q=0;q<6;q++)uho(au.now+.4+q*.16,[150,170,190,220,220,260][q],.16);ST.length=0}};
  const BST={font:F,fg:BK,bg:YE,ac:RD,acfg:WH,r:22,line:BK,lw:3.4,k:1.4},endB=endButtons(BST),rb=retryButtons(BST,()=>{ez++;begin(seg)});const stars=()=>{const n=HD.length+1;return n>=90&&!over?3:over<3?2:1};
  for(let i=0;i<n0;i++)HD.push({k:KS[i%4],x:-40-i%9*30,y:H*.5,p:R(),v:1,j:0});
  return{
   resize(h){H=h;rock=wall(h)},stop(){mus.stop()},
   dbg:{EN,HD,ld,get mode(){return mode},get seg(){return seg},get cx(){return cx},get mt(){return mt},get n(){return HD.length+1},get best(){return best},get lost(){return lost},get over(){return over},need,get z(){return z}},
   down(x,y){if(mode==='title'){if(mt>.5){ld.x=cx;ld.y=H*.5;ty=H*.5;begin(seg);for(let q=0;q<3;q++)uho(au.now+.05+q*.14,[150,150,200][q],.15)}return}if(mode==='out'){if(mt>4.2)endB.hit(x,y);return}if(mode==='lose'){if(mt>1)rb.hit(x,y);return}if(mode==='wall'){if(mt>.25)ram();return}ty=y},
   move(x,y){if(mode==='run'||mode==='wall')ty=y},up(){},
   update(dt){t+=dt;mt+=dt;msgT+=dt;hintT+=dt;lastTap+=dt;mus.update();sh*=Math.exp(-dt*7);flash=Math.max(0,flash-dt*(mode==='out'?.45:1.6));cheer=Math.max(0,cheer-dt*.7);push=Math.max(0,push-dt*6);
    const n=HD.length+1,zt=mode==='title'?1.12:mode==='out'?.86:lerp(1.02,.68,clamp(n/90));z=lerp(z,zt,1-Math.exp(-dt*1.6));
    const vs=mode==='title'?120:mode==='run'?[205,222,240,262][seg]:mode==='wall'||mode==='lose'?0:mode==='out'?(mt<4?330:190):0;sp=lerp(sp,vs,1-Math.exp(-dt*(mode==='wall'?9:2)));cx+=sp*dt;dark=lerp(dark,(mode==='run'||mode==='wall'||mode==='lose')&&seg===3?1:0,1-Math.exp(-dt*1.2));
    // 先頭
    const fx=lerp(96,186,clamp(n/80))/z;ld.x=lerp(ld.x,cx+fx+(mode==='wall'?push*34:0),mode==='title'?1:1-Math.exp(-dt*(mode==='wall'?14:8)));const gy=mode==='run'||mode==='wall'?clamp(ty,H*.14,H*.88):mode==='out'?H*(mt>3.2?.36:.56):H*.5+Math.sin(t*.8)*20;const yy=(gy-H/2)/z+H/2;ld.vy=(yy-ld.y)*6;ld.y+=clamp(ld.vy,-620,620)*dt;
    HD.forEach((m,i)=>{const[sx,sy]=slot(i),d=1-Math.exp(-dt*(4.6-Math.min(2.4,i*.03))),tx=ld.x+sx+Math.sin(t*2.2*m.v+i)*7+m.j-(mode==='wall'?-push*18:0),tyy=ld.y+sy+Math.sin(t*1.7*m.v+i*2)*6;m.x+=sp*dt*.93;m.x=lerp(m.x,tx,d);m.y=lerp(m.y,clamp(tyy,H/2-(H*.4)/z,H/2+(H*.4)/z),d);m.p+=dt*(1.5+sp*.0032)*m.v});
    ld.p=(ld.p||0)+dt*(1.2+sp*.003);
    if(mode==='run'){
      for(let i=EN.length;i--;){const e=EN[i];if(e.x<cx-140){EN.splice(i,1);continue}if(e.x>cx+430/z)continue;const near=(r)=>{if(hyp(ld.x+20-e.x,ld.y-e.y)<r+30)return ld;for(const m of HD)if(Math.abs(m.x-e.x)<r+20&&Math.abs(m.y-e.y)<r+16)return m;return null};
        if(e.k==='ani'){if(Math.abs(e.y-ld.y)<150&&near(20)){EN.splice(i,1);join(e.s,e.x,e.y)}}
        else if(e.k==='rock'){if(near(e.r*.75)){EN.splice(i,1);deb(e.x,e.y,14,['#8a5a34','#b98a56',BK,'#e2be8a'],330,e.r*.35);sh=Math.min(10,sh+4);au.noise({d:.2,f:900,to:250,v:.3});tom(80,au.now,.4)}}
        else if(e.k==='tora'){e.x-=dt*70;e.y+=Math.sin(t*3+e.p*9)*dt*30;e.p+=dt*2.2;const m=near(24);if(m&&m!==ld&&Math.abs(m.y-ld.y)>86&&!(e.cd>t)&&HD.length>2){e.cd=t+.7;for(let q=0;q<2&&HD.length>2;q++){const j=q?HD.findIndex(w=>w!==m&&hyp(w.x-e.x,w.y-e.y)<70):HD.indexOf(m);if(j<0)break;const w=HD[j];HD.splice(j,1);lost++;DB.push({flee:w.k,x:w.x,y:w.y,vx:-60+q*50,vy:(w.y>ld.y?1:-1)*rnd(260,360),r:0,vr:rnd(-4,4),s:1,l:1})}say('ガブッ！');au.tone({type:'sawtooth',f:180,to:90,sl:.2,d:.2,r:.1,v:.14,lp:900});sh=Math.min(12,sh+4)}else if(m&&!(e.cd>t)){EN.splice(i,1);tora++;DB.push({tora:1,x:e.x,y:e.y,vx:sp+rnd(240,420),vy:-rnd(330,520),r:0,vr:rnd(7,13),s:1,l:1.5});deb(e.x,e.y,8,[YE,WH,RD],300,7);sh=Math.min(12,sh+5);au.tone({type:'sawtooth',f:700,to:180,sl:.35,d:.3,r:.1,v:.09,lp:1800,vib:40,vr:30,rev:.3});tom(110,au.now,.5);say(pick(['ドカン！','ふっとべ！','つよいぞ！']))}}
        else if(e.k==='hole'){for(let j=HD.length;j--;){const m=HD[j];if(Math.abs(m.x-e.x)<e.r*.75&&Math.abs(m.y-e.y+8)<e.r*.5&&Math.random()<dt*9&&HD.length>3&&(e.n=(e.n||0))<5){e.n++;HD.splice(j,1);lost++;DB.push({fall:m.k,x:m.x,y:m.y,vx:sp*.2,vy:0,r:0,vr:5,s:1,l:.6,hx:e.x,hy:e.y});au.tone({type:'sine',f:900,to:180,sl:.4,d:.35,r:.1,v:.1})}}}}
      if(ld.x>wallX-150){tap=0;if(HD.length+1>=need()){go('wall');say('れんだで ぶちやぶれ！')}else{over++;go('lose');sh=16;push=1;deb(wallX-6,ld.y,14,['#b98a56','#8a5a34',BK],320,9);au.tone({f:80,to:30,sl:.3,d:.1,r:.5,pl:1,v:.8,rev:.4});[57,55,52,45].forEach((m,i)=>au.tone({type:'sine',f:mtof(m+12),t:au.now+.4+i*.24,d:.18,r:.14,v:.12,vib:6,rev:.5}))}}
    }
    if(mode==='lose'){cx=lerp(cx,wallX-fx-130,1-Math.exp(-dt*6));sp=0}
    if(mode==='wall'){cx=lerp(cx,wallX-fx-112,1-Math.exp(-dt*6));sp=0;if(lastTap>1.6&&mt>5){ram();lastTap=.9}}
    if(mode==='out'){out=Math.min(1,out+dt*.8);if(mt>1&&best<120&&Math.random()<dt*5&&mt<3.6)say(''+(HD.length+1)+'とう で だっしゅつ！');if(mt>3.4&&!def.fin){def.fin=1;shell.finish(stars())}}
    for(let i=DB.length;i--;){const p=DB[i];if(p.fall){p.x=lerp(p.x,p.hx,dt*8);p.y=lerp(p.y,p.hy,dt*8);p.s*=Math.exp(-dt*4)}else{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.flee?0:620*dt}p.r+=p.vr*dt;p.l-=dt;if(p.l<=0)DB.splice(i,1)}
    for(let i=ST.length;i--;)if((ST[i].t+=dt)>.8)ST.splice(i,1);
   },
   draw(g,H){const X=x=>(x-cx)*z,Y=y=>(y-H/2)*z+H/2,o=mode==='out';
    g.save();if(sh>.3)g.translate(rnd(-1,1)*sh,rnd(-1,1)*sh);
    const rockAt=(clipR)=>{g.save();if(clipR!==undefined){g.beginPath();g.moveTo(-30,-30);for(let y=-30;y<=H+30;y+=26)g.lineTo(clipR+Math.sin(y*.05)*16+hs(y)*14,y);g.lineTo(-30,H+30);g.closePath();g.clip()}const off=((cx*z)%WW+WW)%WW;for(let x=-off-1;x<400;x+=WW-1)g.drawImage(rock,x,-12,WW,H+24);g.restore()};
    if(o){ // 外の せかい
      const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#4fb4ec');q.addColorStop(.42,'#c9ecf2');q.addColorStop(.43,'#9ed36a');q.addColorStop(1,'#4f9e48');g.fillStyle=q;g.fillRect(-20,-20,430,H+40);
      g.save();g.translate(290,H*.13);g.fillStyle='#fff3c0';circ(g,0,0,44);g.fill();g.strokeStyle='#ffd24a';g.lineWidth=8;g.lineCap='round';for(let i=0;i<14;i++){const u=i/14*TAU+t*.3;g.beginPath();g.moveTo(Math.cos(u)*58,Math.sin(u)*58);g.lineTo(Math.cos(u)*(76+i%2*12),Math.sin(u)*(76+i%2*12));g.stroke()}g.restore();
      const hill=(par,y,am,c,s)=>{g.fillStyle=c;g.beginPath();g.moveTo(-20,H);for(let x=-20;x<=420;x+=20){const u=(x+cx*par)*.008*s;g.lineTo(x,y+Math.sin(u)*am+Math.sin(u*2.3+1)*am*.5)}g.lineTo(420,H);g.fill()};
      g.fillStyle='#8fb8d8';g.beginPath();g.moveTo(-20,H*.44);for(let i=0;i<9;i++){const x=i*80-((cx*.05)%80)-60;g.lineTo(x+40,H*(.27+hs(i+(cx*.05/80|0))*.08));g.lineTo(x+80,H*.4)}g.lineTo(420,H*.44);g.fill();hill(.14,H*.41,16,'#7cc07a',1);hill(.3,H*.46,14,'#8ccf62',1.4);
      for(let i=0;i<5;i++){const x=((i*131-cx*.03)%560+560)%560-80,y=H*(.07+hs(i)*.2);g.fillStyle='rgba(255,255,255,.9)';for(const[dx,dy,r]of[[-26,4,16],[0,-4,24],[26,4,17]]){circ(g,x+dx,y+dy,r);g.fill()}}
      for(let i=0;i<46;i++){const y=H*(.5+hs(i,2)*.52),s=.6+(y/H-.5)*1.8,x=((hs(i)*900-(cx-wallX)*z*(.5+s*.35))%520+520)%520-60;g.strokeStyle='#3f8a3c';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-9*s);g.stroke();g.fillStyle=['#fff','#ffd23c','#ff7fa0','#ff9a3c'][i%4];for(let k=0;k<5;k++){circ(g,x+Math.cos(k*1.257)*3.6*s,y-11*s+Math.sin(k*1.257)*3.6*s,2.8*s);g.fill()}}
      const wx=X(wallX+40);if(wx>-40){rockAt(wx);g.fillStyle='rgba(20,8,4,.35)';g.fillRect(-20,-20,wx,H+40)}
    }else rockAt();
    if(!o&&seg===2){g.fillStyle='rgba(150,40,20,.16)';g.fillRect(-20,-20,430,H+40)}
    // たきびの あかり
    if(!o){const fl=1+Math.sin(t*11)*.03+Math.sin(t*23)*.02,r=(mode==='title'?330:360)*fl;g.globalCompositeOperation='lighter';g.globalAlpha=.55;g.drawImage(a.warm,X(ld.x)-r,Y(ld.y)-r,r*2,r*2);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
    // あな・岩
    for(const e of EN){const x=X(e.x),y=Y(e.y);if(x<-90||x>480)continue;
      if(e.k==='hole'){g.save();g.translate(x,y);g.scale(z,z);const p=Array.from({length:10},(_,i)=>{const u=i/10*TAU,r=e.r*(.85+hs(e.s,i)*.3);return[Math.cos(u)*r*1.15,Math.sin(u)*r*.72]});cat(g,p);g.lineWidth=12;g.strokeStyle='rgba(251,236,208,.6)';g.stroke();g.fillStyle='#120806';g.fill();g.lineWidth=5;g.strokeStyle=RD;g.setLineDash([9,8]);g.stroke();g.setLineDash([]);for(const s of[-1,1]){ell(g,s*9,-2,4,Math.abs(Math.sin(t*1.7+e.s))>.1?5:.6);g.fillStyle='#ffcf3a';g.fill()}g.restore()}
      else if(e.k==='rock'){g.save();g.translate(x,y);g.scale(z,z);const p=Array.from({length:8},(_,i)=>{const u=i/8*TAU,r=e.r*(.82+hs(e.s,i)*.36);return[Math.cos(u)*r,Math.sin(u)*r*.9]});cat(g,p);g.fillStyle='#8d6a4c';g.fill();char(g,p,4,BK,e.s);g.strokeStyle=WH;g.lineWidth=3;g.lineCap='round';g.beginPath();for(let i=0;i<=22;i++){const u=i*.5,r=i*e.r*.028;g[i?'lineTo':'moveTo'](Math.cos(u)*r,Math.sin(u)*r)}g.stroke();g.restore()}}
    // 足あとの スタンプ
    for(const s of ST){const u=s.t/.8;hand(g,X(s.x),Y(s.y)-u*20,(.8+eBack(u*3)*.7)*z,s.c,1-u,s.r)}
    // むれ（奥から 手前へ）
    const Q=[];for(const m of HD)Q.push(m);for(const e of EN)if(e.k==='ani'||e.k==='tora')Q.push(e);ld.L=1;Q.sort((p,q)=>p.y-q.y);Q.push(ld);
    // 土けむり
    if(mode!=='wall'||push>0){g.fillStyle=o?'rgba(255,255,255,.4)':'rgba(251,226,180,.34)';for(let i=0;i<Math.min(46,10+HD.length);i++){const m=HD[i%Math.max(1,HD.length)]||ld,k=(t*2.1+hs(i))%1;circ(g,X(m.x-30-k*70),Y(m.y+34+hs(i,2)*12-k*18),(3+k*11)*z);g.globalAlpha=1-k;g.fill()}g.globalAlpha=1}
    for(const m of Q){const x=X(m.x),y=Y(m.y);if(x<-90||x>480)continue;
      if(m.L){const s=z*1.34,b=Math.sin(ld.p*TAU)*3*z,w=CW*s,rt=clamp(ld.vy*.0006,-.25,.25)-push*.12;g.save();g.translate(x,y+b);g.rotate(rt);g.drawImage(a.lead[(ld.p*NF|0)%NF],-w/2,-w/2,w,w);g.save();g.translate(-6*s,-30*s+Math.abs(Math.sin(ld.p*TAU))*3);g.scale(s*.92,s*.92);kid(g,t,{up:o||cheer>0,sh:mode==='wall'});g.restore();g.restore()}
      else if(m.k==='tora'){const s=z*.92,w=CW*s;g.save();g.translate(x,y);g.scale(-1,1);g.drawImage(a.sp.tora[(m.p*NF|0)%NF],-w/2,-w/2,w,w);g.restore()}
      else if(m.k==='ani'){const k=SP[m.s].k,s=z*k*.84,w=CW*s,b=Math.abs(Math.sin(t*4+m.p*9))*7;g.drawImage(a.warm,x-50*z,y-50*z,100*z,100*z);g.drawImage(a.sp[m.s][2],x-w/2,y-w/2-b,w,w)}
      else{const k=SP[m.k].k,s=z*k*.8,w=CW*s,b=Math.sin(m.p*TAU)*3.4*z;g.drawImage(a.sp[m.k][(m.p*NF|0)%NF],x-w/2,y-w/2+b,w,w)}}
    // かべ
    if(!o&&X(wallX)<460){const wx=X(wallX),k=1-wallHp;g.save();const jag=y=>wx+Math.sin(y*.04)*14+hs(Math.round(y/28),seg)*20;g.beginPath();g.moveTo(480,-30);g.lineTo(jag(-30),-30);for(let y=-30;y<=H+30;y+=28)g.lineTo(jag(y),y);g.lineTo(480,H+30);g.closePath();g.fillStyle=['#7a5236','#75603c','#6a3a2a','#5a4a52'][seg];g.fill();g.save();g.clip();const im=rock;g.globalAlpha=.42;g.drawImage(im,wx-60,-10,WW,H+20);g.globalAlpha=1;
       if(seg===3){g.globalCompositeOperation='lighter';const q=g.createLinearGradient(wx,0,wx+170,0);q.addColorStop(0,`rgba(255,240,190,${.1+k*.35})`);q.addColorStop(1,`rgba(255,250,220,${.3+k*.6})`);g.fillStyle=q;g.fillRect(wx-30,-20,500,H+40);g.globalCompositeOperation='source-over'}
       g.lineCap='round';for(const[w,c]of[[8,'rgba(20,8,4,.92)'],[seg===3?2+k*4:1.2,seg===3?'#fff6cf':'#a8754a']]){g.strokeStyle=c;g.beginPath();const nn=Math.round(2+k*11);for(let i=0;i<nn;i++){const y0=lerp(H*.5,Y(ld.y),.7)+(hs(i,seg)-.5)*H*.5*Math.min(1,.3+k);let x=jag(y0)-4,y=y0;g.moveTo(x,y);for(let j=0;j<4;j++){x+=(6+hs(i,j*3+seg)*62)*(.35+k);y+=(hs(j*5+2,i+7+seg*3)-.5)*78*(.5+k);g.lineTo(x,y)}}g.lineWidth=w*(.4+k*.8);g.stroke()}
       g.restore();g.lineWidth=7;g.strokeStyle=BK;g.lineJoin='round';g.beginPath();for(let y=-30;y<=H+30;y+=28)g[y<0?'moveTo':'lineTo'](jag(y),y);g.stroke();g.restore()}
    for(const p of DB){g.save();g.translate(X(p.x),Y(p.y));g.rotate(p.r);g.globalAlpha=clamp(p.l*3);if(p.tora){const w=CW*z*.92;g.drawImage(a.sp.tora[3],-w/2,-w/2,w,w)}else if(p.flee){const w=CW*z*.7;g.drawImage(a.sp[p.flee][(t*14|0)%NF],-w/2,-w/2,w,w)}else if(p.fall){const w=CW*z*.75*p.s;g.drawImage(a.sp[p.fall][0],-w/2,-w/2,w,w)}else{const s=p.s*z;poly(g,[[-s,-s*.5],[s*.3,-s],[s,s*.2],[-s*.2,s*.9]]);g.fillStyle=p.c;g.fill()}g.restore()}
    if(!o){const r=(mode==='title'?560:620)-dark*110+Math.sin(t*13)*6,vx=lerp(195,X(ld.x),.35),vy=lerp(H/2,Y(ld.y),.35);g.fillStyle='rgba(14,5,3,.94)';g.drawImage(a.vig,vx-r,vy-r*1.12,r*2,r*2.24);
      // やみ
      if(dark>.02){for(let i=0;i<11;i++){const y=(i+.5)/11*H+Math.sin(t*1.5+i)*14,l=(34+Math.sin(t*2.3+i*1.9)*20)*dark;g.fillStyle='#0c0404';ell(g,-22,y,l+24,H/16+8);g.fill();if(i%3===1){for(const d of[0,11]){ell(g,l-22+d,y,3.4,Math.abs(Math.sin(t*1.3+i))>.12?5.4:.8);g.fillStyle='#ff5a2a';g.fill()}}}}}
    g.restore();
    if(flash>0){g.fillStyle=`rgba(255,248,222,${clamp(flash*1.1)})`;g.fillRect(0,0,390,H)}
    /* 文字 */
    if(mode==='title'){const u=eBack(mt*1.7);g.save();g.translate(195,H*.17);g.scale(u,u);title(g,'ドドドド！',0,-26,74,RD,t,-.05,.17);title(g,'マンモス',0,54,60,BK,t+1,.02,.2);title(g,'だいこうしん',0,116,50,OC,t+2,-.02,.22);g.restore();
      const p=Array.from({length:12},(_,i)=>{const q=i/12*TAU;return[195+Math.cos(q)*(176+hs(i)*8),H-146+Math.sin(q)*(58+hs(i,2)*6)]});cat(g,p);g.fillStyle=WH;g.fill();char(g,p,4.5,BK,4);lines(g,'かべの えが はしりだした！\nむれを ふやして そとへ でよう',195,H-165,23,33,F,BK);if((t*1.5%1)<.7)otext(g,seg?`${seg+1}つめの みちから`:'さわって スタート',195,H-44,30,F,WH,BK,7)}
    if(mode==='run'||mode==='wall'){hand(g,338,36,1.12,WH,.95,.1);otext(g,''+(HD.length+1),296,38,38*(1+cheer*.25),F,WH,BK,9,'right'.replace('right','center'));
      // 道のり
      const L=LEN[seg],k=(seg+(mode==='wall'?1:clamp(1-(wallX-150-ld.x)/L)))/4;g.lineCap='round';g.strokeStyle=BK;g.lineWidth=11;g.beginPath();g.moveTo(62,32);g.lineTo(232,32);g.stroke();g.strokeStyle=WH;g.lineWidth=5;g.stroke();g.strokeStyle=RD;g.beginPath();g.moveTo(62,32);g.lineTo(62+170*Math.max(.01,k),32);g.stroke();for(let i=1;i<5;i++){circ(g,62+170*i/4,32,i===4?8:5);g.fillStyle=i===4?'#ffe27a':BK;g.fill();g.lineWidth=3;g.strokeStyle=BK;g.stroke()}
      {const nd=need(),ok=HD.length+1>=nd;rr(g,248,66,132,30,15);g.fillStyle=ok?'#3f8a3c':RD;g.fill();g.lineWidth=3;g.strokeStyle=BK;g.stroke();otext(g,ok?'かべ OK！':`かべ ${nd}とう`,314,82,21,F,WH,BK,5)}
      if(mode==='run'&&seg===0&&mt<4.5&&mt>1.9){g.save();g.globalAlpha=.9;const y=H*.5+Math.sin(t*3)*70;hand(g,330,y,1.5,WH,1);g.strokeStyle=WH;g.lineWidth=5;g.beginPath();g.moveTo(330,H*.5-140);g.lineTo(322,H*.5-128);g.moveTo(330,H*.5-140);g.lineTo(338,H*.5-128);g.moveTo(330,H*.5+140);g.lineTo(322,H*.5+128);g.moveTo(330,H*.5+140);g.lineTo(338,H*.5+128);g.stroke();g.restore()}
      if(mode==='wall'&&mt>.8){const s=1+push*.2+Math.sin(t*16)*.04;g.save();g.translate(195,H-74);g.scale(s,s);title(g,'トントントン！',0,0,40,RD,t,-.03,.22);g.restore();hand(g,300,H-150-push*16,1.7,WH,.95,-.3)}}
    if(mode==='lose'&&mt>.5){const k=eBack((mt-.5)*1.8),y=H*.28;g.fillStyle=`rgba(14,5,3,${.4*clamp(mt-.5)})`;g.fillRect(0,0,390,H);g.save();g.translate(0,(1-k)*-330);const p=Array.from({length:16},(_,i)=>{const q=(i+.5)/16*TAU,c=Math.cos(q),s=Math.sin(q),m=Math.pow(Math.pow(Math.abs(c),5)+Math.pow(Math.abs(s),5),-.2);return[195+c*m*(168+hs(i)*7),y+122+s*m*(120+hs(i,4)*7)]});cat(g,p);g.fillStyle='#ecc98e';g.fill();char(g,p,5,BK,8);title(g,'びくとも しない…',195,y+44,39,RD,t*.3,0,.2);text(g,`あと ${Math.max(1,need()-HD.length-1)}とう いれば やぶれた`,195,y+90,24,F,BK);rb.draw(g,y+118);g.restore()}
    if(msgT<1.8&&msg&&mode!=='title'&&mode!=='lose'){const k=eBack(msgT*5),al=clamp((1.8-msgT)*4);g.save();g.globalAlpha=al;g.translate(195,sub||mode==='wall'?H*.17:H*.15);g.scale(k,k);title(g,msg,0,0,Math.min(48,340/([...msg].length*.9)),mode==='wall'?RD:BK,t,-.03,.22);if(sub)otext(g,sub,0,48,25,F,WH,BK,7);g.restore()}
    if(o&&mt>3.8){const k=eBack((mt-3.8)*1.8),y=H-292,n=HD.length+1;g.save();g.translate(0,(1-k)*330);const p=Array.from({length:16},(_,i)=>{const q=(i+.5)/16*TAU,c=Math.cos(q),s=Math.sin(q),m=Math.pow(Math.pow(Math.abs(c),5)+Math.pow(Math.abs(s),5),-.2);return[195+c*m*(170+hs(i)*7),y+138+s*m*(136+hs(i,4)*7)]});cat(g,p);g.fillStyle='#ecc98e';g.fill();char(g,p,5,BK,8);title(g,'そとに でられた！',195,y+38,39,RD,t,0,.2);text(g,'なかま',74,y+84,24,F,BK);otext(g,n+'とう',152,y+82,32,F,WH,BK,7);text(g,'とら',242,y+84,24,F,BK);otext(g,tora+'ひき',308,y+82,32,F,WH,BK,7);const s=stars();for(let i=0;i<3;i++)hand(g,142+i*52,y+122,1.02,i<s?RD:'#b08a5c',i<s?1:.6,(i-1)*.16);endB.draw(g,y+148);g.restore()}
   }};
};
const _c=def.create;def.create=h=>{def.fin=0;return _c(h)};
return def;
};
