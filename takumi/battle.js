// なぎ倒す たたかい：ゆびで なぞると たくみが 走って 切る
'use strict';
const segDist=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?clamp(((px-ax)*dx+(py-ay)*dy)/l):0;return hyp(px-ax-dx*t,py-ay-dy*t)};
const angd=(a,b)=>{let d=(a-b)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return Math.abs(d)};
const num=(g,s,x,y,sz,col,ol='#fffaf0',al='center')=>{g.font=fo(sz);g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=sz*.2;g.strokeStyle=ol;g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y);g.lineWidth=sz*.03;g.strokeStyle=col;g.strokeText(s,x,y)};
// 走った あとの 筆あと：ふるい所ほど 細い
function trailDraw(g,T,w,col,edge,life){const n=T.length;let i=0;while(i<n){let j=i+1;while(j<n&&!T[j].b)j++;if(j-i>1){for(const[k,c]of[[1.45,edge],[1,col]]){if(!c)continue;const l=[],r=[];for(let q=i;q<j;q++){const a=T[Math.max(i,q-1)],b=T[Math.min(j-1,q+1)],dx=b.x-a.x,dy=b.y-a.y,d=hyp(dx,dy)||1,p=T[q],ww=w*k*Math.pow(clamp(1-p.t/life),.8)*Math.min(1,(j-1-q)*.3+.3)*Math.min(1,(q-i)*.22+.12)*(.86+.28*Math.abs(Math.sin(p.x*.11+p.y*.07)))*.5;l.push(p.x-dy/d*ww,p.y+dx/d*ww);r.push(p.x+dy/d*ww,p.y-dx/d*ww)}
      g.fillStyle=c;g.beginPath();g.moveTo(l[0],l[1]);for(let q=2;q<l.length;q+=2)g.lineTo(l[q],l[q+1]);for(let q=r.length-2;q>=0;q-=2)g.lineTo(r[q],r[q+1]);g.fill()}}i=j}}
let META=null; // 自動テストが のぞくための 窓
function Battle(n,o={}){
  const endless=o.endless,sg=endless?{n:0,r:0,i:0,waves:[],name:'むげんの 道'}:mkStage(n);let r=sg.r,P0=PALS[r],dif=DIF(n||0);
  let H=view.H,hz=0,bg=null,dec=null,cam=0,st=calc(),mode='intro',mt=0,t=0,wv=0,gq=[],gT=0,hs=0,ts=1,shake=0,flash=0,paused=false,card=[],og=null,quake=0;
  const run={n,kills:0,coin:0,xp:0,combo:0,mik:0,hurt:0,lv0:S.lv,t:0,dead:0,endless,wave:0};
  let combo=0,cT=0,best=0,gauge=S.tut.gauge||0,funb=1,stamp=null,multi=0,flags={};
  const HC=heroC();const P={x:195,y:0,hp:o.hp||st.hp,face:1,inv:0,ink:st.ink,rest:0,q:[],dash:0,run:0,pose:{},hurtT:0,sw:.5};
  let sk=null,sid=0,foes=[],shots=[],coins=[],fx=[],bits=[],pops=[],trail=[],clones=[],pend=0;
  const cx=()=>P.x,cy=()=>P.y-34;const top=()=>hz+34,bot=()=>H-22;
  const mkbg=()=>{hz=Math.round(H*.27);bg=sprite(585,H,g=>scn(g,585,H,hz,r,S.st[r*5+4]||n>=NST||endless?1:0),1.5);dec=sprite(585,H,()=>{},1)};
  const prep=()=>{const ks=new Set(['sumi','neko']);(endless?[...POOL[r],'oosumi','goro']:sg.waves.flat().map(q=>q.k)).forEach(k=>ks.add(k));mkSprites([...ks],r)};
  mkbg();prep();P.y=hz+(H-hz)*.55;
  let song=playSong(r);
  /* --- 出す --- */
  const place=(f,c)=>{const w=[70,320],h=[top()+26,bot()-24];let X,Y,k=0;do{X=rnd(...w);Y=rnd(...h)}while(hyp(X-P.x,Y-P.y)<105&&++k<20);const a=rnd(TAU),L=[];for(let i=0;i<c;i++){const u=c>1?i/(c-1)-.5:0;let x,y;
      if(f==='line'){const l=Math.min(270,c*38);x=X+Math.cos(a)*l*u;y=Y+Math.sin(a)*l*u}else if(f==='ring'){x=P.x+Math.cos(i/c*TAU+a)*142;y=P.y+Math.sin(i/c*TAU+a)*128}else if(f==='arc'){const b=a+u*2.4;x=X+Math.cos(b)*84-Math.cos(a)*50;y=Y+Math.sin(b)*84-Math.sin(a)*50}else if(f==='two'){const l=c*19;x=X+Math.cos(a)*l*u*2+(i%2?22:-22)*Math.sin(a);y=Y+Math.sin(a)*l*u*2-(i%2?22:-22)*Math.cos(a)}else if(f==='vee'){x=X+Math.abs(u)*110*Math.cos(a)+u*190*Math.sin(a);y=Y+Math.abs(u)*110*Math.sin(a)-u*190*Math.cos(a)}else{const q=20+c*6;x=X+rnd(-q,q);y=Y+rnd(-q,q)*.8}
      x=clamp(x,30,360);y=clamp(y,top()+10,bot());if(hyp(x-P.x,y-P.y)<70){const b=Math.atan2(y-P.y,x-P.x);x=clamp(P.x+Math.cos(b)*84,30,360);y=clamp(P.y+Math.sin(b)*84,top()+10,bot())}L.push([x,y])}return L};
  const mkFoe=(k,x,y,d=0,o2={})=>{let m=MOB[k];if(o2.king)m={...m,r:m.r*2.1,hp:m.hp*11+160,at:m.at*1.35,xp:15,co:34,big:1,king:1,sp:m.sp*.85};const hp=Math.round(m.hp*dif.hp*(o2.march?.55:1));const f={k,m,x,y,z:m.fly||0,hp,mhp:hp,at:m.at*dif.at,vx:0,vy:0,face:x<P.x?1:-1,ph:rnd(1),sp:.45+d,st:'walk',tm:rnd(.4,1.6),hc:0,fl:0,stun:0,slow:0,life:0,sgn:pick([-1,1]),gd:m.ai==='guard'?1:0,dir:pick([0,1,2,3])};if(m.ai==='pass'){f.sgn=x<195?1:-1;f.x=f.sgn>0?-30-d*60:420+d*60;f.sp=0}if(o2.king){f.sc=2.1;f.nm=KING[r][1];f.gd=0;f.sum=9;king=f}if(o2.march){f.mar=o2.march;f.x=o2.march>0?-24:414;f.sp=0;f.wv=rnd(TAU)}if(!S.dex[k])S.dex[k]=0;foes.push(f);return f};
  let king=null,march=null,zoom=null,ban=null;
  const spawn=q=>{if(q.f==='march'){march={q,n:q.c,t:0,d:pick([-1,1]),k0:run.kills};ban={s:'大行進！',d:'ぜんぶ 切れるかな',t:0};SE.stamp();return}if(q.bonus){ban={s:'ごほうび タイム！',d:'コインネコを たくさん 切ろう',t:0};SE.rare(1)}if(q.king){const y=hz+(H-hz)*.3;ban={s:KING[r][1],d:'大物が 出たぞ！',t:0};SE.boom();shake=10;mkFoe(q.k,P.x<195?290:100,y,.5,{king:1});return}place(q.f,q.c).forEach(([x,y],i)=>mkFoe(q.k,x,y,i*.045))};
  const endWave=w=>{const rr2=(w/5|0)%RN;if(rr2!==r){r=rr2;P0=PALS[r];mkbg();prep();song.stop();song=playSong(r)}dif=DIF(Math.round(2+w*1.7));const pool=POOL[r],g=[],cn=3+Math.min(3,w/8|0);for(let i=0;i<cn;i++)g.push({k:pick(pool),c:Math.min(13,6+(w/5|0)+(Math.random()*3|0)),f:pick(['line','ring','arc','two','mob','vee'])});if(w%5===4)g.push({k:'goro',c:1+(w/15|0),f:'mob'},{k:'oosumi',c:1,f:'mob'});if(w%4===2)g.push({k:'neko',c:1,f:'mob'});return g};
  const startWave=()=>{gq=(endless?endWave(wv):sg.waves[wv]).slice();gT=.2;mode='fight';mt=0;march=null};
  const go2=m=>{mode=m;mt=0;if(m==='pan'){const g=dec.getContext('2d');g.save();g.globalCompositeOperation='destination-out';g.globalAlpha=.4;g.fillRect(0,0,585,H);g.restore()}};
  /* --- 切る --- */
  const paint=()=>pick(P0.paint);
  const decal=(x,y,s,c)=>{const g=dec.getContext('2d'),i=Math.random()*5|0,q=splSpr(c,i);g.save();g.globalAlpha=P0.dark?.3:.36;g.translate(x+cam,y);g.scale(1,.62);g.rotate(rnd(TAU));const w=90*s;g.drawImage(q,-w/2,-w/2,w,w);g.restore()};
  const drops=(x,y,c,cnt,sp,ang)=>{if(bits.length>130)cnt=cnt/3|0;for(let i=0;i<cnt;i++){const a=ang===undefined?rnd(TAU):ang+rnd(-.9,.9),v=rnd(.25,1)*sp;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.8-70,r:rnd(1.6,5.2),c,l:rnd(.3,.75)})}};
  const pop=(s,x,y,sz,c,v=1)=>{if(pops.length>26)pops.shift();pops.push({s,x:clamp(x,24,366),y,sz,c,t:0,v})};
  const addG=v=>{gauge=Math.min(100,gauge+v*(1+st.ef.gauge/100)*(S.lv>=38?1.4:1))};
  const heal=(p,q)=>{if(P.hp<=0)return;const h=Math.max(1,Math.round(st.hp*p));if(P.hp<st.hp){P.hp=Math.min(st.hp,P.hp+h);if(!q){pop('+'+h,P.x,P.y-86,20,'#3f8f4a');SE.heal()}}};
  const coin=(x,y,v,c)=>{for(let i=0;i<c;i++)coins.push({x,y,z:20,vx:rnd(-90,90),vy:rnd(-70,70),vz:rnd(120,240),t:0,v:v/c})};
  function addXp(v){v=Math.max(1,Math.round(v*(1+st.ef.exp/100)));if(S.lv>=LVCAP)return;S.exp+=v;run.xp+=v;let up=0;while(S.lv<LVCAP&&S.exp>=need(S.lv)){S.exp-=need(S.lv);S.lv++;up=1;const k=SKILL.find(q=>q.lv===S.lv);if(k)card.push({t:'わざを おぼえた！',n:k.n,d:k.d,k:k.id})}
    if(up){st=calc();P.hp=st.hp;stamp={s:'レベル '+S.lv,t:0,k:'lv'};SE.lv();fx.push({k:'ring',x:P.x,y:P.y-20,r:170,c:'#f0b428',t:0,T:.5});for(const f of foes)if(!f.cut&&hyp(f.x-P.x,f.y-P.y)<130)hit(f,1.2,Math.atan2(f.y-P.y,f.x-P.x),'lv')}}
  function hit(f,mul,ang,src){if(f.cut||f.sp>0||f.gone)return;const me=src==='me';let m=mul*st.ty.mul,mk=false,cr=false;
    if(f.gd){const da=f.dir*Math.PI/2;if(me&&angd(ang,da)<.95||src==='ogi'||src==='boom'){f.gd=0;f.stun=2.4;f.gt=6;m*=1.8;pop('くずした',f.x,f.y-80,19,'#2a6496');SE.crit();drops(f.x,f.y-40,P0.ink,6,200)}else{if(me)SE.clang();f.fl=.06;if(me&&!(f.kan>t)){f.kan=t+.5;pop('カン',f.x,f.y-76,16,'#6d6458')}m*=.1;fx.push({k:'spark',x:f.x,y:f.y-40,t:0,T:.18})}}
    if(me&&f.st==='wind'&&f.tm<(st.ef.mik?.48:.32)){mk=true;m*=2.4;S.mik++;run.mik++;addG(9);pop('見切り！',f.x,f.y-90,25,RED);SE.mik();ts=.25;flash=.12;f.stun=1.4;f.st='rest';f.tm=1.2;if(has('mik')){fx.push({k:'ring',x:f.x,y:f.y-20,r:120,c:'#fff',t:0,T:.35});later(.05,()=>area(f.x,f.y,120,.9,'mik',f))}}
    if(Math.random()*100<st.crit){cr=true;m*=st.el==='hikari'?2.7:1.8}
    if(has('funb')&&P.hp<st.hp*.3)m*=1.3;
    let d=Math.max(1,Math.round(st.at*m*rnd(.92,1.08)));if(st.el==='yami'&&me&&!f.m.big&&f.hp-d<f.mhp*.35)d=Math.max(d,f.hp);
    f.hp-=d;f.fl=.09;f.hc=st.ty.cd||.17;if(!f.gd&&(me||cr||src==='ogi'||src==='boom'||src==='inaz'||src==='mane'))pop(d,f.x+rnd(-10,10),f.y-f.m.r*2-f.z-6,cr||mk?27:me?20:15,cr||mk?RED:P0.dark?'#fff8e0':INK);if(cr)SE.crit();
    addG(me?.7:.25);if(f.k==='neko'){coin(f.x,f.y,4*dif.co*(1+st.ef.coin/100),2)}
    if(me){if(st.el==='hi'){area(f.x,f.y,58,.3,'el',f);if(Math.random()<.5)fx.push({k:'fire',x:f.x,y:f.y-16,t:0,T:.4})}
      if(st.el==='kami'&&Math.random()<.4){let a=f,seen=new Set([f]);for(let i=0;i<3;i++){let b=null,bd=135;for(const q of foes)if(!q.cut&&!seen.has(q)&&q.sp<=0){const dd=hyp(q.x-a.x,q.y-a.y);if(dd<bd){bd=dd;b=q}}if(!b)break;seen.add(b);fx.push({k:'bolt',x:a.x,y:a.y-22,x1:b.x,y1:b.y-22,t:0,T:.2,s:rnd(99)});hit(b,.45,0,'el');a=b}if(seen.size>1)SE.bolt()}
      if(st.el==='koori')f.slow=3;if(st.el==='hana'&&Math.random()<.05)heal(.03)}
    if(f.hp<=0){f.cut=1;f.ca=ang;f.cT=me?.34:.07;run.kills++;S.kills++;S.dex[f.k]=(S.dex[f.k]||0)+1;combo++;cT=2.6;if(combo>best)best=combo;if(combo>S.combo)S.combo=combo;multi++;addG(1.6);hs=Math.min(.05,hs+.014);comboUp();if(!endless&&wv===sg.waves.length-1&&!gq.length&&!march&&!foes.some(q=>!q.cut)){zoom={x:f.x,y:f.y-f.m.r,t:0};ts=.16;flash=.12;SE.mik()}if(f.nm){king=null;ts=.2;flash=.16}}
    else{if(!f.m.big){f.vx+=Math.cos(ang)*150;f.vy+=Math.sin(ang)*150;if(!f.gd&&f.stun<.26)f.stun=.26;if(f.st==='wind'&&!f.gd){f.st='rest';f.tm=.5}}if(me){hs=Math.min(.045,hs+.018);SE.hit()}}}
  const area=(x,y,rad,m,src,ex)=>{for(const f of foes)if(f!==ex&&!f.cut&&hyp(f.x-x,(f.y-y)*1.15)<rad+f.m.r*.6)hit(f,m,Math.atan2(f.y-y,f.x-x),src)};
  const lat=[];const later=(s,f)=>lat.push({t:s,f});
  function comboUp(){if(combo%10===0){if(has('genk')||st.ef.heal)heal(.02*(has('genk')?1:0)+.02*(st.ef.heal||0));if(has('inaz')){const L=foes.filter(f=>!f.cut&&f.sp<=0).sort(()=>Math.random()-.5).slice(0,4);L.forEach((f,i)=>later(.06*i,()=>{fx.push({k:'bolt',x:f.x+rnd(-30,30),y:-20,x1:f.x,y1:f.y-14,t:0,T:.24,s:rnd(99)});hit(f,1.6,Math.PI/2,'inaz')}));if(L.length)SE.bolt()}}
    const w={10:'いいね',25:'すごい',50:'みごと',100:'てんさい',200:'でんせつ'}[combo];if(w){stamp={s:w,t:0,k:'seal'};SE.stamp()}}
  function burst(f){f.gone=1;const m=f.m,c=paint(),y=f.y-m.r-f.z;if(!m.big||1)fx.push({k:'half',s:SPR[f.k+'@'+r][0],x:f.x,y:f.y-f.z,fc:f.face,sc:f.sc||1,a:f.ca,t:0,T:.42});drops(f.x,y,c,m.big?34:9,m.big?380:270,f.ca);drops(f.x,y,pick(P0.paint),m.big?14:4,200);decal(f.x,f.y,(m.big?2.8:1.5)*rnd(.75,1.25),c);
    SE.kill(combo-1);if(m.big){shake=13;SE.boom();hs=.07}else shake=Math.max(shake,2.5);
    const cb=1+Math.min(1,combo/100);coin(f.x,f.y,m.co*dif.co*cb*(1+st.ef.coin/100)*(f.k==='neko'?1.2:1),m.co>20?9:m.co>9?5:1);addXp(m.xp*dif.xp);if(st.ty.drain)heal(.006,1);
    if(m.big&&f.k!=='neko'||(P.hp<st.hp*.45&&Math.random()<.035))coins.push({x:f.x,y:f.y,z:20,vx:rnd(-40,40),vy:rnd(-40,40),vz:200,t:0,oni:1});
    if(m.ai==='bomb')boom(f,false);else if(has('shib')){const b=has('shi2');fx.push({k:'spl',x:f.x,y:y+8,c,r:b?84:58,t:0,T:.24});later(.05,()=>area(f.x,f.y,b?84:58,b?.85:.5,'shib',f))}
    if(m.split&&!f.sp2)for(let i=0;i<5;i++){const a=i/5*TAU;const q=mkFoe('sumi',clamp(f.x+Math.cos(a)*30,30,360),clamp(f.y+Math.sin(a)*26,top(),bot()));q.sp=.25;q.vx=Math.cos(a)*220;q.vy=Math.sin(a)*180}}
  const boom=(f,hurts)=>{SE.boom();shake=12;fx.push({k:'boom',x:f.x,y:f.y-16,t:0,T:.4,r:104});decal(f.x,f.y,1.6,P0.dark?'#0a0814':'#8b7a68');decal(f.x+rnd(-30,30),f.y+rnd(-20,20),1.9,paint());later(.03,()=>area(f.x,f.y,104,2.6,'boom',f));if(hurts&&hyp(P.x-f.x,P.y-f.y)<92)ouch(f.at)};
  function ouch(a,big){if(P.inv>0||P.dash>0||mode!=='fight'||og||P.hp<=0)return;let d=dmgIn(a,st.df);P.hp-=d;run.hurt+=d;P.inv=1.15;P.hurtT=.35;combo=0;shake=11;flash=.1;SE.hurt();pop('-'+d,P.x,P.y-88,24,RED);drops(P.x,P.y-40,'#fff3c4',10,220);if(sk)endStroke();P.q=[];if(sk)sk.dead=1;if(P.hp<=0){if(has('funb')&&funb){funb=0;P.hp=1;P.inv=2.4;pop('ふんばり！',P.x,P.y-110,26,'#2a6496')}else{P.hp=0;go2('dead');ts=.25;song.stop()}}}
  /* --- ひとふで --- */
  function startStroke(x,y){if(mode!=='fight'||P.hp<=0)return;x=clamp(x,14,376);y=clamp(y,hz-40,H-26);sk={id:++sid,path:[[cx(),cy()]],moved:0,idle:0,up:0,dead:0,cut0:run.kills};P.q=[[x,y]];trail.push({x:cx(),y:cy(),t:0,b:1});SE.swish();multi=0}
  function endStroke(){if(!sk||sk.done)return;sk.done=1;const s=sk;const C=foes.filter(f=>f.cut&&!f.gone);const dx=[Math.cos(P.la||0),Math.sin(P.la||0)];C.sort((a,b)=>hyp(a.x-s.path[0][0],a.y-s.path[0][1])-hyp(b.x-s.path[0][0],b.y-s.path[0][1]));C.forEach((f,i)=>f.cT=Math.min(.32,.03+i*.028));
    if(s.moved>30){const x=P.x,y=P.y;if(has('maru')){fx.push({k:'arc',x,y:y-30,r:66,t:0,T:.22});area(x,y,58,.6,'maru')}
      if(st.ty.tip||st.el==='kaze'){const L=st.ty.tip||110;fx.push({k:'thr',x,y:y-34,a:P.la,l:L,c:st.el?EL[st.el].c:'#fff',t:0,T:.24});for(const f of foes)if(!f.cut&&segDist(f.x,f.y-f.m.r-f.z,x,y-34,x+dx[0]*L,y-34+dx[1]*L)<20+f.m.r*.8)hit(f,.8,P.la,'thr')}
      if(st.ty.wave&&s.moved>60){const p=s.path.slice();later(.24,()=>ghost(p,.55,paint(),1))}
      if(has('mane'))for(let i=0;i<(has('man2')?2:1);i++){const p=s.path.slice();clones.push({p,d:-.26-i*.3,i:0,m:.6})}}
    if(multi>=5){const k=multi;later(.18,()=>{pop(k+'体 切り！',195,hz+(H-hz)*.24,k>9?44:34,RED,.4);if(k>=8){ts=.35;flash=.14;SE.stamp()}})}multi=0}
  const ghost=(p,m,c,w)=>{fx.push({k:'gl',p,c,t:0,T:.35});for(const f of foes){if(f.cut||f.sp>0)continue;for(let i=1;i<p.length;i++)if(segDist(f.x,f.y-f.m.r-f.z,p[i-1][0],p[i-1][1],p[i][0],p[i][1])<st.w*1.2+f.m.r*.7){hit(f,m,Math.atan2(p[i][1]-p[i-1][1],p[i][0]-p[i-1][0]),'wave');break}}};
  function moveHero(dt){P.dash=Math.max(0,P.dash-dt);P.inv=Math.max(0,P.inv-dt);P.hurtT=Math.max(0,P.hurtT-dt);
    if(sk&&!sk.done){let v=(has('haya')?2350:2000)*dt,mv=0;while(v>.5&&P.q.length&&P.ink>0&&!sk.dead){const[qx,qy]=P.q[0],x0=cx(),y0=cy(),d=hyp(qx-x0,qy-y0);if(d<1){P.q.shift();continue}const s=Math.min(d,v,24),x1=x0+(qx-x0)/d*s,y1=y0+(qy-y0)/d*s;P.la=Math.atan2(y1-y0,x1-x0);if(Math.abs(x1-x0)>.6)P.face=x1>x0?1:-1;P.x=x1;P.y=y1+34;v-=s;mv+=s;P.ink-=s;sk.moved+=s;P.dash=.13;const L=sk.path[sk.path.length-1];if(hyp(L[0]-x1,L[1]-y1)>16)sk.path.push([x1,y1]);trail.push({x:x1,y:y1,t:0});
        for(const f of foes)if(!f.cut&&f.sp<=0&&f.hc<=0&&segDist(f.x,f.y-f.m.r-f.z,x0,y0,x1,y1)<st.w*.62+f.m.r*.92)hit(f,1,P.la,'me');
        for(const q of shots)if(!q.dead&&segDist(q.x,q.y,x0,y0,x1,y1)<st.w*.6+11){q.dead=1;addG(2);drops(q.x,q.y,q.c,6,190);pop('切った',q.x,q.y-14,15,'#2a6496')}
        if(s>=d-.01)P.q.shift()}
      sk.idle=mv?0:sk.idle+dt;if(P.ink<=0&&!sk.dead){sk.dead=1;P.q=[]}
      if(sk.dead||(!P.q.length&&(sk.up||sk.idle>.09)))endStroke()}
    if(!sk||sk.done){P.rest+=dt;if(P.rest>.1)P.ink=Math.min(st.ink,P.ink+st.ink*(has('haya')?4.6:3.6)*dt)}else P.rest=0;
    if(!P.dash){if(P.y<top())P.y=Math.min(top(),P.y+420*dt);P.y=Math.min(P.y,bot());P.x=clamp(P.x,22,368);let b=null,bd=1e9;for(const f of foes)if(!f.cut&&f.sp<=0){const d=hyp(f.x-P.x,f.y-P.y);if(d<bd){bd=d;b=f}}if(b&&Math.abs(b.x-P.x)>8)P.face=b.x>P.x?1:-1}}
  /* --- てきの 考え --- */
  function ai(f,dt){const m=f.m;if(f.mar&&!f.cut&&!(f.stun>0)){f.life+=dt;f.hc-=dt;f.fl-=dt;f.x+=f.mar*96*(1+r*.05)*dt;f.y=clamp(f.y+Math.sin(f.life*3+f.wv)*16*dt,top(),bot());f.ph=(f.ph+dt*2.4)%1;f.face=f.mar;if(hyp(P.x-f.x,P.y-f.y)<17)ouch(f.at*.7);if(f.x<-34||f.x>424){f.gone=1;f.esc=1}return}
    if(f.nm&&!f.cut&&f.sp<=0&&mode==='fight'){f.sum-=dt;if(f.sum<0&&foes.length<14){f.sum=8;for(let i=0;i<5;i++){const a=i/5*TAU;mkFoe(r===4?'yuki':r===2?'kani':'sumi',clamp(f.x+Math.cos(a)*80,30,360),clamp(f.y+Math.sin(a)*66,top(),bot()),i*.05)}}}f.life+=dt;f.hc-=dt;f.fl-=dt;if(f.sp>0){f.sp-=dt;return}if(f.cut){f.cT-=dt;if(f.cT<=0&&(!sk||sk.done||f.cT<-.25))burst(f);return}
    if(f.gt>0&&!f.gd){f.gt-=dt;if(f.gt<=0&&m.ai==='guard'){f.gd=1;f.dir=pick([0,1,2,3])}}
    if(f.slow>0){f.slow-=dt;dt*=.45}
    f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=Math.exp(-dt*7);f.vy*=Math.exp(-dt*7);if(m.ai!=='pass'){f.x=clamp(f.x,20,370);f.y=clamp(f.y,top(),bot())}
    if(f.stun>0){f.stun-=dt;return}
    const dx=P.x-f.x,dy=P.y-f.y,d=hyp(dx,dy)||1,ux=dx/d,uy=dy/d;f.tm-=dt;const V=m.sp*(1+Math.min(.5,r*.06));
    const wind=(s,tl)=>{const busy=foes.filter(q=>q!==f&&(q.st==='wind'||q.st==='act')&&!q.cut).length;if(busy>=2+(r>0)+(r>2)+(r>4)+(n>=NST?1:0))return false;f.st='wind';f.tm=f.wT=s*(m.big?1:.95);f.tl=tl;return true};const rest=s=>{f.st='rest';f.tm=s*rnd(.85,1.2)};
    const mv=(a,b,v)=>{f.x+=a*v*dt;f.y+=b*v*dt*.85;f.ph=(f.ph+dt*(v/46+.6))%1;if(Math.abs(a)>.12)f.face=a>0?1:-1};const calm=mode!=='fight'||P.hp<=0;
    if(f.st==='rest'){f.ph=(f.ph+dt*.5)%1;if(f.tm<=0)f.st='walk',f.tm=rnd(.1,.5);return}
    switch(m.ai){
    case'hop':if(f.st==='walk'){mv(ux,uy,V);if(!calm&&d<92+m.r&&f.tm<0){if(!wind(.8,{k:'c',x:P.x,y:P.y,r:m.big?62:36}))f.tm=.3}}
      else if(f.st==='wind'){f.face=dx>0?1:-1;if(f.tm<=0){f.st='act';f.tm=.26;f.sx=f.x;f.sy=f.y}}
      else{const u=clamp(1-f.tm/.26);f.x=lerp(f.sx,f.tl.x,u);f.y=lerp(f.sy,f.tl.y,u);f.z=Math.sin(u*Math.PI)*46;if(f.tm<=0){f.z=0;if(hyp(P.x-f.x,P.y-f.y)<f.tl.r+8)ouch(f.at);if(m.big)shake=8;rest(1.1)}}break;
    case'lunge':case'charge':{const L=m.ai==='charge'?320:165,T=m.ai==='charge'?.6:.2;if(f.st==='walk'){mv(ux,uy,V);if(!calm&&d<L*.8&&f.tm<0){if(!wind(m.ai==='charge'?.95:.75,{k:'l',a:Math.atan2(dy,dx),l:L,w:m.r*1.5}))f.tm=.3}}
      else if(f.st==='wind'){f.face=Math.cos(f.tl.a)>0?1:-1;if(f.tm<=0){f.st='act';f.tm=T;f.sx=f.x;f.sy=f.y;f.hitd=0}}
      else{const u=clamp(1-f.tm/T);f.x=clamp(f.sx+Math.cos(f.tl.a)*L*u,16,374);f.y=clamp(f.sy+Math.sin(f.tl.a)*L*u,top(),bot());f.ph=(f.ph+dt*4)%1;if(!f.hitd&&hyp(P.x-f.x,P.y-f.y)<m.r+12){f.hitd=1;ouch(f.at)}if(f.tm<=0)rest(1.3)}break}
    case'swoop':if(f.st==='walk'){const a=Math.atan2(-dy,-dx)+f.sgn*.6,tx=P.x+Math.cos(a)*128,ty=P.y+Math.sin(a)*112,q=hyp(tx-f.x,ty-f.y)||1;mv((tx-f.x)/q,(ty-f.y)/q,V);f.face=dx>0?1:-1;f.z=m.fly+Math.sin(f.life*3)*5;if(!calm&&f.tm<-.6&&d<190){if(!wind(.7,{k:'l',a:Math.atan2(dy,dx),l:235,w:26}))f.tm=.2}}
      else if(f.st==='wind'){if(f.tm<=0){f.st='act';f.tm=.4;f.sx=f.x;f.sy=f.y;f.hitd=0}}else{const u=clamp(1-f.tm/.4);f.x=clamp(f.sx+Math.cos(f.tl.a)*235*u,16,374);f.y=clamp(f.sy+Math.sin(f.tl.a)*235*u,top(),bot());f.z=m.fly*(1-Math.sin(u*Math.PI)*.8);if(!f.hitd&&hyp(P.x-f.x,P.y-f.y)<28){f.hitd=1;ouch(f.at)}if(f.tm<=0)rest(1.2)}break;
    case'shoot':if(f.st==='walk'){const w=d<140?-1:d>210?1:0;mv(ux*w+(-uy)*f.sgn*.5,uy*w+ux*f.sgn*.5,V);f.face=dx>0?1:-1;if(!calm&&f.tm<-.5){if(!wind(.8,{k:'g'}))f.tm=.2}}
      else if(f.tm<=0){f.face=dx>0?1:-1;shots.push({x:f.x+f.face*12,y:f.y-24,vx:ux*128,vy:uy*128,at:f.at,t:0,c:'#ff8a2e'});rest(2)}break;
    case'blink':if(f.st==='walk'){f.ph=(f.ph+dt)%1;f.face=dx>0?1:-1;if(f.tm<-1.1){const a=rnd(TAU);fx.push({k:'puff',x:f.x,y:f.y-20,t:0,T:.3});f.x=clamp(P.x+Math.cos(a)*rnd(110,170),30,360);f.y=clamp(P.y+Math.sin(a)*rnd(100,150),top(),bot());fx.push({k:'puff',x:f.x,y:f.y-20,t:0,T:.3});f.tm=.5;f.rd=1}else if(f.rd&&f.tm<0&&!calm){if(wind(.8,{k:'g'}))f.rd=0}}
      else if(f.tm<=0){for(const o2 of[-.35,0,.35]){const a=Math.atan2(dy,dx)+o2;shots.push({x:f.x,y:f.y-46,vx:Math.cos(a)*120,vy:Math.sin(a)*120,at:f.at*.8,t:0,c:'#5fb7d6'})}rest(1.6)}break;
    case'side':if(f.st==='walk'){if(f.x<34)f.sgn=1;if(f.x>356)f.sgn=-1;mv(f.sgn*(d>150?1:0)+ux*(d>150?.2:1),uy*.9,V);if(!calm&&d<52&&f.tm<0){if(!wind(.6,{k:'c',x:f.x,y:f.y,r:50,own:1}))f.tm=.2}}
      else if(f.st==='wind'){if(f.tm<=0){f.st='act';f.tm=.18;if(d<58)ouch(f.at)}}else if(f.tm<=0)rest(.9);break;
    case'guard':if(f.st==='walk'){mv(ux,uy,V);if(!calm&&d<68&&f.tm<0){if(!wind(.9,{k:'c',x:f.x+ux*26,y:f.y+uy*26,r:52}))f.tm=.2}}
      else if(f.st==='wind'){if(f.tm<=0){f.st='act';f.tm=.2;if(hyp(P.x-f.tl.x,P.y-f.tl.y)<60)ouch(f.at)}}else if(f.tm<=0)rest(1.3);break;
    case'bomb':if(f.st==='walk'){mv(ux,uy,V);if(!calm&&d<54&&f.tm<0){f.st='wind';f.tm=f.wT=1.05;f.tl={k:'c',x:f.x,y:f.y,r:90,own:1}}}else if(f.tm<=0){f.gone=1;boom(f,true);drops(f.x,f.y,'#ff9a2e',16,300)}break;
    case'slam':if(f.st==='walk'){mv(ux,uy,V);if(!calm&&d<120&&f.tm<0){f.st='wind';f.tm=f.wT=1.15;f.tl={k:'c',x:f.x+ux*30,y:f.y+uy*26,r:104}}}else if(f.st==='wind'){if(f.tm<=0){f.st='act';f.tm=.3;shake=12;SE.boom();fx.push({k:'ring',x:f.tl.x,y:f.tl.y,r:112,c:P0.dark?'#b9a8f0':'#4a4037',t:0,T:.3});if(hyp(P.x-f.tl.x,(P.y-f.tl.y)*1.1)<106)ouch(f.at)}}else if(f.tm<=0)rest(1.7);break;
    case'pass':f.x+=f.sgn*V*1.25*dt;f.y+=Math.sin(f.life*2.6+f.ph)*22*dt;f.z=m.fly+Math.sin(f.life*5+f.ph*6)*13;f.face=f.sgn;f.ph=(f.ph+dt*2)%1;if((f.sgn>0&&f.x>430)||(f.sgn<0&&f.x<-40)){f.sgn*=-1;f.y=clamp(P.y+rnd(-90,90),top(),bot())}if(!calm&&hyp(P.x-f.x,P.y-f.y)<20)ouch(f.at);break;
    case'flee':{let ax=-ux,ay=-uy;if(f.x<44)ax+=1.4;if(f.x>346)ax-=1.4;if(f.y<top()+20)ay+=1.4;if(f.y>bot()-26)ay-=1.4;const q=hyp(ax,ay)||1;mv(ax/q,ay/q,d<150?V:V*.35);if(f.life>11){f.gone=1;fx.push({k:'puff',x:f.x,y:f.y-20,t:0,T:.3})}break}}
  }
  /* --- おうぎ --- */
  const useOgi=()=>{if(gauge<100||og||mode!=='fight'||paused||card.length)return;gauge=0;if(sk&&!sk.done)endStroke();og={t:0,h:0,s:rnd(99)|0};SE.ogi();P.inv=2};
  const OGN=5;
  const upOgi=dt=>{og.t+=dt;while(og.h<OGN&&og.t>.28+og.h*.13){og.h++;SE.slash();shake=8;for(const f of foes)if(!f.cut&&f.sp<=0){f.hc=0;hit(f,1.5,rnd(TAU),'ogi');if(f.cut)f.cT=99}shots.forEach(q=>q.dead=1)}if(og.t>1.25){let i=0;for(const f of foes)if(f.cut&&!f.gone)f.cT=.03+(i++)*.022;og=null;flash=.2;ts=.5}};
  const drOgi=g=>{const u=og.t,D='#0e0c0b';g.fillStyle=D;g.fillRect(-20,-20,430,H+40);const k=st.tk,R=rng(og.s),col=st.el?EL[st.el].c:'#fff';
    for(const f of foes){if(f.sp>0)continue;const s=SPR[f.k+'@'+r][6],w=s.lw*1.02;g.globalAlpha=.9;g.save();g.translate(f.x,f.y-f.z);g.scale(f.face*(f.sc||1),f.sc||1);g.drawImage(s,-w/2,-s.lh+8,w,s.lh);g.restore()}g.globalAlpha=1;
    const line=(P1,w,c,to)=>brush(g,P1,q=>w*Math.sin(clamp(q)*3.1)+1.5,c,{n:22,rough:.2,to});
    for(let i=0;i<OGN;i++){const v=clamp((u-.2-i*.13)/.1);if(v<=0)continue;const al=clamp(1.6-(u-.2-i*.13)*1.8);g.globalAlpha=al;const y=hz+(H-hz)*(.15+R()*.7);
      if(k==='ken')line([[-20,y+60],[195,y],[410,y-70]],22,i%2?col:'#fff',v);else if(k==='dai')line([[40+R()*310,-20],[195+(R()-.5)*200,H*.5],[40+R()*310,H+20]],34,i%2?col:'#fff',v);else if(k==='futa')for(let j=0;j<3;j++)line([[R()*390,hz+R()*(H-hz)],[R()*390,hz+R()*(H-hz)],[R()*390,hz+R()*(H-hz)]],11,j%2?col:'#fff',v);
      else if(k==='yari')for(let j=0;j<5;j++){const x=R()*390;line([[x+70,-30],[x,H*(.3+R()*.7)]],13,j%2?col:'#ffe9a8',v)}else if(k==='kama'){g.save();g.translate(P.x,P.y-30);g.rotate(i*1.3+u*4);line([[60+i*26,0],[0,60+i*26],[-60-i*26,0],[0,-60-i*26]],24,i%2?col:'#fff',v);g.restore()}
      else line([[-20,y],[100,y-70],[250,y+60],[410,y-20]],40,['#e0452f','#f2b632','#5fae5a','#2f86c4','#7a62c8'][i],v)}g.globalAlpha=1;
    g.save();const q=eOut(u*4);g.translate(lerp(-120,110,q),H-150);g.scale(1.9,1.9);hito(g,{sw:-1.2+eOut((u-.2)*5)*1.6,st:.9,cr:.3,ln:.2,wind:1.6,face:'yell'},t,{...HC,ink:'#0e0c0b'});g.restore();
    if(u>.08){const s=lerp(1.7,1,eOut((u-.08)*6));g.save();g.translate(330,150);g.scale(s,s);vert(g,'おうぎ',-46,-60,20,'#f4eede');vert(g,st.ty.ogi,0,-66,40,'#fff');g.restore()}};
  /* --- まとめて 進める --- */
  const comboMax=()=>{run.combo=best;return best};
  const fin=()=>{song.stop();S.tut.gauge=Math.min(99,gauge);comboMax();run.t=t;run.hpr=P.hp/st.hp;run.wave=wv};
  const D={
    bg:'#14110f',stop(){song.stop()},hide(){if(mode==='fight')paused=true;save()},
    get dbg(){return{foes,P,st,get mode(){return mode},get gauge(){return gauge},run,hz,H,shots,wv,combo,get card(){return card},useOgi,get og(){return og},get paused(){return paused}}},
    resize(h){H=h;mkbg();P.y=clamp(P.y,top(),bot())},
    down(x,y){if(card.length){if(card[0].t0>.45){card.shift();SE.ok()}return}if(paused||og)return;startStroke(x,y)},
    move(x,y){x=clamp(x,14,376);y=clamp(y,hz-40,H-26);if(!sk||sk.up||sk.dead)return;if(sk.done){if(mode==='fight'&&!og&&hyp(x-sk.lx,y-sk.ly)>9)startStroke(x,y);if(sk)sk.lx=x,sk.ly=y;return}const L=P.q[P.q.length-1]||[cx(),cy()];if(hyp(L[0]-x,L[1]-y)>5)P.q.push([x,y]);sk.lx=x;sk.ly=y},
    up(){if(sk)sk.up=1},
    update(dt0){t+=dt0;song.update();if(paused)return;if(card.length){card[0].t0=(card[0].t0||0)+dt0;return}mt+=dt0;
      shake*=Math.exp(-dt0*9);flash=Math.max(0,flash-dt0);if(stamp){stamp.t+=dt0;if(stamp.t>1.25)stamp=null}if(zoom&&(zoom.t+=dt0)>.75)zoom=null;if(ban&&(ban.t+=dt0)>1.7)ban=null;
      if(og){upOgi(dt0);return}
      let dt=dt0;if(hs>0){hs-=dt0;dt=dt0*.08}else{dt*=ts;ts=Math.min(1,ts+dt0*2.4)}
      for(const l of lat.splice(0)){l.t-=dt;l.t<=0?l.f():lat.push(l)}
      moveHero(mode==='dead'?0:dt);
      for(const c of clones){c.d+=dt;if(c.d<0)continue;let v=1900*dt;while(v>0&&c.i<c.p.length-1){const a=c.p[c.i],b=c.p[c.i+1];c.i++;v-=hyp(b[0]-a[0],b[1]-a[1]);c.x=b[0];c.y=b[1];c.t2=(c.t2||[]);c.t2.push({x:b[0],y:b[1],t:0});for(const f of foes)if(!f.cut&&f.sp<=0&&segDist(f.x,f.y-f.m.r-f.z,a[0],a[1],b[0],b[1])<26+f.m.r*.8&&f['cl']!==c){f.cl=c;hit(f,c.m,Math.atan2(b[1]-a[1],b[0]-a[0]),'mane')}}(c.t2||[]).forEach(p=>p.t+=dt);if(c.i>=c.p.length-1&&(c.e=(c.e||0)+dt)>.3)c.dead=1}clones=clones.filter(c=>!c.dead);
      for(const f of foes)ai(f,dt);foes=foes.filter(f=>!f.gone);
      for(const q of shots){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(hyp(q.x-P.x,q.y-(P.y-26))<19){if(P.inv<=0&&P.dash<=0){q.dead=1;ouch(q.at)}}if(q.x<-20||q.x>410||q.y<hz-60||q.y>H+20||q.t>6)q.dead=1}shots=shots.filter(q=>!q.dead);
      for(const c of coins){c.t+=dt;if(c.t<.42){c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.vz-=900*dt;if(c.z<0){c.z=0;c.vz*=-.4}}else{const d=hyp(P.x-c.x,P.y-20-c.y)||1,v=(260+c.t*900)*dt;c.z*=.9;if(d<=v+12){c.dead=1;if(c.oni){heal(.22)}else{run.coin+=c.v;S.coin+=c.v;SE.coin()}}else{c.x+=(P.x-c.x)/d*v;c.y+=(P.y-20-c.y)/d*v}}}coins=coins.filter(c=>!c.dead);
      for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=620*dt;b.l-=dt}bits=bits.filter(b=>b.l>0);for(const a of[fx,pops]){for(const q of a)q.t+=dt*(q.v?1:1)}fx=fx.filter(q=>q.t<q.T);pops=pops.filter(q=>q.t<.75);trail.forEach(p=>p.t+=dt);trail=trail.filter(p=>p.t<.3);
      if(combo){cT-=dt;if(cT<=0&&mode==='fight')combo=0}
      if(mode==='intro'){P.run+=dt*13;if(mt>1.5)startWave()}
      else if(mode==='fight'){gT-=dt;const al=foes.filter(f=>!f.cut).length;if(gq.length&&!march&&(gT<=0&&(al<=5||gT<-3.5)&&al<24&&!(gq[0].f==='march'&&al))){spawn(gq.shift());gT=.9}
        if(march){march.t-=dt;if(march.t<=0&&march.n>0){march.t=.24;for(let i=0;i<3&&march.n>0;i++,march.n--){const f=mkFoe(march.q.k,0,rnd(top()+16,bot()-60),0,{march:march.d})}}if(march.n<=0&&!foes.length){const k=run.kills-march.k0,c=march.q.c,all=k>=c;ban={s:k+'／'+c+'体！',d:all?'ぜんぶ 切った！ ボーナス':'よく がんばった',t:0};if(k>c*.6){const v=Math.round((all?50:24)*dif.co*(1+st.ef.coin/100));coin(195,hz+(H-hz)*.4,v,12);SE.rare(all?2:1)}march=null}}
        if(!gq.length&&!march&&!foes.length&&mt>.6){if(endless){wv++;S.endless=Math.max(S.endless,wv);run.wave=wv;save();heal(.12);mt=0;go2('pan')}else if(wv<sg.waves.length-1){wv++;heal(.1);save();go2('pan')}else{coins.forEach(c=>c.t=Math.max(c.t,.42));go2('clear');save()}}}
      else if(mode==='pan'){const T=1.15,w=endless?39:195/Math.max(1,sg.waves.length-1),dx=w/T*dt;if(mt<T){cam=Math.min(195,cam+dx);P.run+=dt*14;P.face=1;P.x=lerp(P.x,170,1-Math.exp(-dt*3));P.y=lerp(P.y,hz+(H-hz)*.55,1-Math.exp(-dt*3))}else{if(endless&&cam>=195)cam=0;startWave()}}
      else if(mode==='clear'){if(mt>1.3&&!flags.e){flags.e=1;fin();if(sg.boss)go(()=>Duel(n,run,Math.min(1,P.hp/st.hp+.4)));else go(()=>Result(run,true))}}
      else if(mode==='dead'){if(mt>1.7&&!flags.e){flags.e=1;fin();run.dead=1;save();go(()=>Result(run,false))}}
      // 説明は、その時に 一度だけ
      if(mode==='fight'&&!card.length){const tip=(k,n2,d)=>{if(!S.tut[k]){S.tut[k]=1;card.push({t:'おぼえよう',n:n2,d,k});if(sk){sk.up=1;P.q=[]}}};
        if(mt>.7&&n===0&&wv===0)tip('move','なぞって 切る','画面を ゆびで なぞると、たくみが\nその 道を 走って 切るよ。\n一ふでで たくさん まきこもう！');
        if(foes.some(f=>f.st==='wind'))tip('mik','見切り','赤い しるしは こうげきの 合図。\n走って いる 間は 当たらないよ。\n出す しゅん間に 切ると 大ダメージ！');
        if(gauge>=100)tip('ogi','おうぎ','ゲージが いっぱい！\n右下の まるを おすと、\nぶきごとの ひっさつわざが 出るよ。');
        if(foes.some(f=>f.gd&&f.sp<=0))tip('guard','たての てき','頭の 上の やじるしと\n同じ むきに なぞると、\nたてを くずせるよ。');
        if(foes.some(f=>f.k==='baku'&&f.sp<=0))tip('baku','バクダンボウ','切ると ばくはつ！\nてきが 集まった 所で 切ると、\nまとめて ふきとばせるよ。');
        if(foes.some(f=>f.k==='neko'&&f.sp<=0))tip('neko','コインネコ','にげる 前に たくさん 切ろう。\nコインが どんどん 出て くるよ！')}
    },
    draw(g){META=this;g.save();if(zoom){const u=zoom.t/.75,z=1+.5*Math.sin(clamp(u)*Math.PI)**.6,X=clamp(zoom.x,195/z,390-195/z),Y=clamp(zoom.y,H/2/z,H-H/2/z);g.translate(195,H/2);g.scale(z,z);g.translate(-X,-Y)}if(shake>.4)g.translate(rnd(-shake,shake)*.55,rnd(-shake,shake)*.55);
      if(og){drOgi(g);g.restore();return}
      g.drawImage(bg,-cam,0,585,H);weather(g,H,r,t,0,hz);g.drawImage(dec,-cam,0,585,H);
      // こうげきの 合図
      for(const f of foes)if(f.st==='wind'&&!f.cut&&f.tl){const u=clamp(1-f.tm/f.wT),q=f.tl;g.globalAlpha=.9;if(q.k==='c'){const x=q.own?f.x:q.x,y=q.own?f.y:q.y;ell(g,x,y,q.r,q.r*.72);g.fillStyle='rgba(224,64,42,.17)';g.fill();ell(g,x,y,q.r*u,q.r*.72*u);g.fillStyle='rgba(224,64,42,.3)';g.fill();ell(g,x,y,q.r,q.r*.72);g.strokeStyle='#e0402a';g.lineWidth=2.4;g.stroke()}else if(q.k==='l'){g.save();g.translate(f.x,f.y-6);g.rotate(q.a);g.fillStyle='rgba(224,64,42,.17)';g.fillRect(0,-q.w/2,q.l,q.w);g.fillStyle='rgba(224,64,42,.32)';g.fillRect(0,-q.w/2,q.l*u,q.w);g.strokeStyle='#e0402a';g.lineWidth=2;g.strokeRect(0,-q.w/2,q.l,q.w);g.restore()}g.globalAlpha=1}
      const E=[...foes,...coins.map(c=>(c.isC=1,c)),P,...clones.filter(c=>c.x)].sort((a,b)=>a.y-b.y);
      g.fillStyle=P0.dark?'rgba(4,2,12,.4)':'rgba(27,23,20,.17)';for(const f of foes)if(f.sp<=0){ell(g,f.x,f.y+1,f.m.r*.95,f.m.r*.32);g.fill()}
      for(const e of E){if(e===P){this.hero(g);continue}if(e.p){g.save();g.translate(e.x,e.y+30);g.globalAlpha=.85;sumimaru(g,{face:'smile'},t);g.restore();continue}
        if(e.isC){if(e.oni){g.save();g.translate(e.x,e.y-e.z);poly(g,[[-13,6],[0,-16],[13,6]]);g.lineJoin='round';g.strokeStyle='#fff';g.lineWidth=7;g.stroke();fs(g,'#fff',INK,1.6);rr(g,-5,-2,10,10,1);fs(g,INK,null);g.restore()}else{const w=Math.abs(Math.cos(e.t*9))*6.5+1.2;ell(g,e.x,e.y-e.z,w,7);fs(g,'#f4c23c','#7a5510',1.6)}continue}
        this.foe(g,e)}
      for(const f of foes)if(!f.cut&&f.sp<=0){const y=f.y-f.m.r*2.3-f.z-12;if(!f.nm&&f.hp<f.mhp&&(f.m.big||f.mhp>st.at*1.6)){const w=f.m.big?74:34;rr(g,f.x-w/2-1.5,y-1.5,w+3,6,3);g.fillStyle='rgba(20,16,14,.75)';g.fill();rr(g,f.x-w/2,y,w*clamp(f.hp/f.mhp),3,1.5);g.fillStyle='#e0452f';g.fill()}
        if(f.gd){g.save();g.translate(f.x,y-22);g.rotate(f.dir*Math.PI/2);circ(g,0,0,16);fs(g,'#fffaf0',INK,2.2);poly(g,[[-9,-3.5],[1,-3.5],[1,-9],[11,0],[1,9],[1,3.5],[-9,3.5]]);g.fillStyle='#2a6496';g.fill();g.restore()}else if(f.st==='wind'){num(g,'！',f.x,y-8,24+4*Math.sin(t*20),RED)}if(f.stun>.5&&!f.m.big){for(let i=0;i<3;i++)star(g,f.x+Math.cos(t*5+i*2.1)*15,y+4+Math.sin(t*5+i*2.1)*5,5,'#f0b428')}}
      for(const q of shots){circ(g,q.x,q.y,12);g.fillStyle=q.c;g.globalAlpha=.35;g.fill();g.globalAlpha=1;circ(g,q.x,q.y,8+Math.sin(q.t*20));fs(g,q.c,INK,1.8);circ(g,q.x,q.y,3.6);g.fillStyle='#fff6d0';g.fill()}
      const ec=st.el?EL[st.el].c:HC.sc;if(trail.length)trailDraw(g,trail,st.w*.95,P0.dark?'#f8f2ff':INK,ec,.3);if(P.dash>0||trail.length>2)this.hero(g);for(const c of clones)if(c.t2)trailDraw(g,c.t2.filter(p=>p.t<.26),20,P0.dark?'rgba(200,180,255,.8)':'rgba(60,50,44,.7)',null,.26);
      for(const q of fx)this.fx(g,q);
      for(const b of bits){g.globalAlpha=clamp(b.l*4);g.fillStyle=b.c;ell(g,b.x,b.y,b.r*(1+hyp(b.vx,b.vy)/330),b.r,Math.atan2(b.vy,b.vx));g.fill()}g.globalAlpha=1;
      weather(g,H,r,t,1,hz);
      for(const q of pops){const u=q.t/.75;g.globalAlpha=clamp((1-u)*3);const s=u<.12?lerp(1.6,1,u/.12):1;num(g,q.s,q.x,q.y-eOut(u)*24*q.v,q.sz*s,q.c,P0.dark&&q.c!==RED?'#1a1430':'#fffaf0')}g.globalAlpha=1;
      if(flash>0){g.globalAlpha=clamp(flash*3.4);g.fillStyle='#fff';g.fillRect(-20,-20,430,H+40);g.globalAlpha=1}
      g.restore();this.hud(g)},
    foe(g,f){const s=SPR[f.k+'@'+r];let i=f.st==='wind'?4:f.st==='act'?5:(f.ph*4|0)%4;if(f.sp>0){const u=clamp(1-f.sp/.45);if(f.sp>.45)return;g.globalAlpha=.75;ell(g,f.x,f.y,f.m.r*1.25*eOut(u*1.6),f.m.r*.45*eOut(u*1.6));g.fillStyle=P0.dark?'#7a68c0':INK;g.fill();g.globalAlpha=1;g.save();g.beginPath();g.rect(f.x-120,f.y-260,240,262);g.clip();g.translate(f.x,f.y+(1-eOut(u))*f.m.r*2.6-f.z*u);g.scale(f.face*(f.sc||1),f.sc||1);g.drawImage(s[0],-s[0].lw/2,-s[0].lh+8,s[0].lw,s[0].lh);g.restore();return}
      g.save();g.translate(f.x+(f.st==='wind'?rnd(-1.4,1.4):0),f.y-f.z);g.scale(f.face*(f.sc||1),f.sc||1);if(f.slow>0&&!f.cut)g.globalAlpha=.8;g.drawImage(s[f.cut?5:i],-s[i].lw/2,-s[i].lh+8,s[i].lw,s[i].lh);if(f.fl>0||f.cut){g.globalAlpha=f.cut?.5:.75;g.drawImage(s[6],-s[6].lw/2,-s[6].lh+8,s[6].lw,s[6].lh)}g.restore();g.globalAlpha=1;
      if(f.cut){const l=f.m.r*2.1,y=f.y-f.m.r-f.z,a=f.ca;brush(g,[[f.x-Math.cos(a)*l,y-Math.sin(a)*l],[f.x,y],[f.x+Math.cos(a)*l,y+Math.sin(a)*l]],u=>5*Math.sin(u*3.1)+.6,'#fff',{n:8,rough:0})}
      if(f.slow>0){g.fillStyle='rgba(120,200,240,.8)';for(let k=0;k<3;k++)star(g,f.x-12+k*12,f.y-8-((t*20+k*9)%22),4,'#bfe8fa')}},
    hero(g){const d=P.dash>0;if(P.inv>0&&!d&&(t*16|0)%2&&mode==='fight')return;g.fillStyle=P0.dark?'rgba(4,2,12,.45)':'rgba(27,23,20,.2)';ell(g,P.x,P.y+1,20,6);g.fill();g.save();g.translate(P.x,P.y);g.scale(P.face*.8,.8);const rn=mode==='intro'||mode==='pan'?P.run:0;
      const near=mode==='clear';hito(g,near&&mt>.25?{sw:-1.35,st:.2,wind:.5,face:'smile',ay:-12}:P.hurtT>0?{sw:1.2,ln:-.35,cr:.3,face:'sad',wind:.2}:mode==='dead'?{sw:1.4,cr:.9,ln:.3,shut:1,face:'sad'}:d?{sw:-.25+Math.sin(t*50)*.5,ln:.42,st:1.1,cr:.25,wind:2.2,face:'yell'}:{sw:rn?.7:.35,wind:rn?1.5:.45,st:.35,cr:.1,run:rn,face:''},t,HC);g.restore();
      if(P.ink<st.ink*.97&&mode==='fight'){const w=44;rr(g,P.x-w/2-1.5,P.y+8,w+3,6.5,3);g.fillStyle='rgba(20,16,14,.6)';g.fill();rr(g,P.x-w/2,P.y+9.5,w*clamp(P.ink/st.ink),3.5,1.7);g.fillStyle='#fff6dc';g.fill()}},
    fx(g,q){const u=q.t/q.T;if(q.k==='half'){const s=q.s,a=q.a,dx=-Math.sin(a),dy=Math.cos(a),cyy=-s.lh*.42*q.sc;g.globalAlpha=clamp((1-u)*1.8);for(const k of[-1,1]){g.save();g.translate(q.x+k*dx*eOut(u)*20,q.y+k*dy*eOut(u)*16+u*u*16);g.rotate(k*u*.35);g.save();g.translate(0,cyy);g.rotate(a);g.beginPath();g.rect(-160,k<0?-160:0,320,160);g.restore();g.clip();g.scale(q.fc*q.sc,q.sc);g.drawImage(s,-s.lw/2,-s.lh+8,s.lw,s.lh);g.restore()}g.globalAlpha=1}
      else if(q.k==='ring'){g.globalAlpha=1-u;ell(g,q.x,q.y,q.r*eOut(u),q.r*.72*eOut(u));g.strokeStyle=q.c;g.lineWidth=12*(1-u)+1;g.stroke();g.globalAlpha=1}
      else if(q.k==='spl'){const s=splSpr(q.c,(q.x|0)%5),w=q.r*2.1*eOut(u*1.4);g.globalAlpha=(1-u)*.9;g.drawImage(s,q.x-w/2,q.y-w/2,w,w);g.globalAlpha=1}
      else if(q.k==='arc'){g.save();g.translate(q.x,q.y);g.scale(1,.7);g.rotate(u*5*P.face);g.globalAlpha=1-u*.8;brush(g,[[q.r,0],[0,q.r],[-q.r,0],[-q.r*.3,-q.r]],v=>17*Math.sin(v*3)*(1-u*.6),P0.dark?'#fff':INK,{n:18});g.restore();g.globalAlpha=1}
      else if(q.k==='thr'){const l=q.l*eOut(u*1.8);g.save();g.translate(q.x,q.y);g.rotate(q.a);g.globalAlpha=1-u;poly(g,[[0,-13],[l,-3],[l+20,0],[l,3],[0,13]]);fs(g,q.c,null);poly(g,[[0,-6],[l,0],[0,6]]);fs(g,'#fff',null);g.restore();g.globalAlpha=1}
      else if(q.k==='gl'){g.globalAlpha=(1-u)*.85;const p=q.p,m=[p[0],p[p.length*.33|0],p[p.length*.66|0],p[p.length-1]];brush(g,m,v=>st.w*1.7*Math.sin(clamp(v*.9+.06)*3.1)*(1-u*.4),q.c,{n:20});g.globalAlpha=1}
      else if(q.k==='bolt'){const R=rng(q.s|0);g.globalAlpha=1-u;for(const[w,c]of[[7,'#f0b428'],[3,'#fffbe0']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(q.x,q.y);const R2=rng(q.s|0);for(let i=1;i<6;i++)g.lineTo(lerp(q.x,q.x1,i/6)+(R2()-.5)*30,lerp(q.y,q.y1,i/6)+(R2()-.5)*18);g.lineTo(q.x1,q.y1);g.stroke()}g.globalAlpha=1}
      else if(q.k==='fire'){g.globalAlpha=1-u;for(let i=0;i<3;i++){const x=q.x+(i-1)*13,y=q.y-u*26-i%2*8,s=1-u*.5;g.beginPath();g.moveTo(x,y-20*s);g.quadraticCurveTo(x+13*s,y,x,y+9*s);g.quadraticCurveTo(x-13*s,y,x,y-20*s);g.fillStyle=i%2?'#f5b13a':'#e8582c';g.fill()}g.globalAlpha=1}
      else if(q.k==='boom'){g.globalAlpha=1-u;circ(g,q.x,q.y,q.r*eOut(u*1.3));g.fillStyle='#ff9a2e';g.fill();circ(g,q.x,q.y,q.r*.72*eOut(u*1.3));g.fillStyle='#ffe28a';g.fill();for(let i=0;i<9;i++){const a=i/9*TAU+q.x;circ(g,q.x+Math.cos(a)*q.r*eOut(u*1.5),q.y+Math.sin(a)*q.r*.8*eOut(u*1.5),16*(1-u));g.fillStyle=i%2?'#e0452f':'#5a4a40';g.fill()}g.globalAlpha=1}
      else if(q.k==='spark'){g.globalAlpha=1-u;for(let i=0;i<6;i++){const a=i/6*TAU+q.x;brush(g,[[q.x+Math.cos(a)*8,q.y+Math.sin(a)*8],[q.x+Math.cos(a)*(18+u*22),q.y+Math.sin(a)*(18+u*22)]],3.4,'#f0b428',{n:3})}g.globalAlpha=1}
      else if(q.k==='puff'){g.globalAlpha=(1-u)*.7;for(let i=0;i<6;i++){const a=i/6*TAU;circ(g,q.x+Math.cos(a)*22*eOut(u),q.y+Math.sin(a)*18*eOut(u),12*(1-u)+2);g.fillStyle=P0.dark?'#9a86e0':'#8b8272';g.fill()}g.globalAlpha=1}},
    hud(g){const q=g.createLinearGradient(0,0,0,74);q.addColorStop(0,'rgba(20,16,14,.55)');q.addColorStop(1,'rgba(20,16,14,0)');g.fillStyle=q;g.fillRect(0,0,390,74);
      circ(g,32,31,21);fs(g,'#1b1714','#f6efdc',2.4);text(g,'レベル',32,23,9,F,'#f6efdc');text(g,S.lv,32,37,20,F,'#ffd866');
      const w=168,h=clamp(P.hp/st.hp);rr(g,58,15,w,17,8);fs(g,'rgba(20,16,14,.8)','#f6efdc',1.8);if(h>0){rr(g,60.5,17.5,(w-5)*h,12,6);g.fillStyle=h>.5?'#6bb84f':h>.25?'#f0b030':'#e0452f';g.fill()}num(g,Math.ceil(P.hp)+'／'+st.hp,58+w/2,24.5,13,'#fff','#1b1714');
      rr(g,62,36,w-8,6,3);g.fillStyle='rgba(20,16,14,.75)';g.fill();rr(g,62,36,(w-8)*clamp(S.exp/need(S.lv)),6,3);g.fillStyle='#5fb7d6';g.fill();
      ell(g,247,24,7,8);fs(g,'#f4c23c','#7a5510',1.8);num(g,Math.floor(S.coin),260,25,17,'#fff','#1b1714','left');
      if(endless)num(g,(wv+1)+'の 間',247,45,14,'#fff','#1b1714','left');else sg.waves.forEach((_,i)=>{const dx=Math.min(15,78/sg.waves.length);circ(g,248+i*dx,45,i===wv?5.2:3.8);fs(g,i<wv?'#ffd866':i===wv?'#e0452f':'rgba(20,16,14,.6)','#f6efdc',1.4)}),sg.boss&&(star(g,250+sg.waves.length*15,45,8,'#ffd866'));
      if(mode==='fight'){UI.zone('pause',340,4,50,54,()=>{paused=true;SE.tap()});circ(g,364,28,16);fs(g,'rgba(27,23,20,.8)','#f6efdc',2);g.fillStyle='#f6efdc';g.fillRect(358,21,4.5,14);g.fillRect(365.5,21,4.5,14)}
      if(combo>=3){const s=1+Math.max(0,cT-2.45)*2.4;g.save();g.translate(372,96);g.scale(s,s);num(g,combo,-52,0,combo>99?40:46,combo>=50?RED:combo>=25?'#c9761a':INK,'#fffaf0','right');num(g,'れんぞく',0,8,14,INK,'#fffaf0','right');g.restore();rr(g,300,121,72*clamp(cT/2.6),4,2);g.fillStyle=RED;g.fill()}
      // おうぎ
      if(mode!=='dead'){const x=342,y=H-52,f=gauge/100,rd=gauge>=100,p=UI.press==='ogi';if(rd){circ(g,x,y,40+Math.sin(t*6)*3);g.fillStyle='rgba(240,180,40,.35)';g.fill()}circ(g,x,y,p?31:34);fs(g,rd?RED:'rgba(27,23,20,.72)','#f6efdc',2.4);if(!rd){g.strokeStyle='#ffd866';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(x,y,28,-Math.PI/2,-Math.PI/2+TAU*Math.max(.001,f));g.stroke()}text(g,'おうぎ',x,y+1,rd?18:15,F,rd?'#fff':'#d8cdb4');if(rd&&mode==='fight')UI.zone('ogi',x-40,y-40,80,80,useOgi,{now:1})}
      if(stamp){const u=stamp.t,s=lerp(2.1,1,eOut(u*6)),a=clamp(u*8)*clamp((1.25-u)*4);if(stamp.k==='lv'){g.globalAlpha=a;const y=hz+70;brush(g,[[-10,y+4],[195,y-4],[400,y+3]],58,'rgba(27,23,20,.9)',{n:20,seed:4});g.save();g.translate(195,y);g.scale(s,s);num(g,stamp.s+'！',0,0,36,'#ffd866','#1b1714');g.restore();g.globalAlpha=1}else{g.save();g.translate(44,hz+94);g.scale(s,s);seal(g,0,0,stamp.s,a);g.restore()}}
      if(king&&!king.gone){const y=hz+16;num(g,king.nm,195,y-2,17,'#fff','#1b1714');rr(g,75,y+10,240,12,6);fs(g,'rgba(20,16,14,.8)','#f6efdc',1.8);const l=235*clamp(king.hp/king.mhp);if(l>1){rr(g,77.5,y+12.5,l,7,3.5);g.fillStyle='#e0452f';g.fill()}}
      if(ban){const u=ban.t,a=clamp(u*7)*clamp((1.7-u)*4),y=hz*.66;g.globalAlpha=a;brush(g,[[lerp(-400,-20,eOut(u*4)),y+6],[lerp(-200,170,eOut(u*4)),y-5],[lerp(0,410,eOut(u*4)),y+4]],92,'rgba(27,23,20,.9)',{n:24,seed:6,dry:12,pap:'rgba(240,230,205,.25)'});num(g,ban.s,195,y-9,29,'#ffd866','#1b1714');text(g,ban.d,195,y+22,16,F,'#fff8e6');g.globalAlpha=1}
      if(mode==='intro'){const a=clamp(mt*4)*clamp((1.5-mt)*4),y=H*.4;g.globalAlpha=a;brush(g,[[-20,y+6],[150,y-5],[410,y+4]],118,'rgba(27,23,20,.93)',{n:24,seed:5,dry:14,pap:'rgba(240,230,205,.25)'});text(g,endless?'どこまで 行けるかな':PALS[r].n+(sg.ura?'・うら':''),195,y-26,18,F,'#e9dcc0');num(g,endless?sg.name:sg.name,195,y+12,36,'#fff8e6','#1b1714');g.globalAlpha=1}
      if(mode==='clear'){const s=lerp(2,1,eOut(mt*5));g.save();g.translate(195,H*.36);g.scale(s,s);g.globalAlpha=clamp(mt*6);num(g,sg.boss?'ぬしが 来る！':'やった！',0,0,46,RED);g.restore();g.globalAlpha=1}
      if(mode==='dead'){g.globalAlpha=clamp(mt*.8)*.75;g.fillStyle='#14110f';g.fillRect(0,0,390,H);g.globalAlpha=1}
      if(card.length)this.card(g,card[0]);
      if(paused){UI.list=[];g.fillStyle='rgba(20,16,14,.72)';g.fillRect(0,0,390,H);UI.zone('bg',0,0,390,H,()=>{});const y=H/2-110;panel(g,45,y,300,226);text(g,'ひとやすみ',195,y+40,26,F,INK);btn(g,'res',70,y+72,250,58,'つづける',()=>{paused=false;last=0},{main:1});btn(g,'ret',70,y+146,250,50,'この 道から もどる',()=>{fin();save();go(()=>Home())})}},
    card(g,c){const u=c.t0||0,s=eBack(clamp(u*5)),y=H*.32;g.fillStyle='rgba(20,16,14,.6)';g.fillRect(0,0,390,H);g.save();g.translate(195,y+110);g.scale(lerp(.8,1,s),lerp(.8,1,s));g.translate(-195,-y-110);panel(g,28,y,334,232);text(g,c.t,195,y+34,17,F,RED);num(g,c.n,195,y+72,30,INK,'#fffaf0');wrap(g,c.d,195,y+116,18,27,F,INK,290);if(u>.45)text(g,'さわって つづける',195,y+210,15,F,'#8a7a62');g.restore()}
  };
  return D}
