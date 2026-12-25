// ぬしとの 一対一：やじるしの むきを 見きって はらう
'use strict';
const DIR=[[1,0],[0,1],[-1,0],[0,-1]];
// mv: 一つ a / 二つ b / 三つ c / うそ f / まぎれ m の 出やすさ
const BOSS=[
 {n:'カゲガラス',id:'karasu',draw:karasu,c:{ink:INK,mid:'#4a4038',red:'#e33a22',pap:PAP,bl:'#fffdf4'},k:10.125,T:1.75,mv:{a:1},y:112,s:1.05},
 {n:'トキガマ',id:'gama',draw:tokigama,c:{ink:'#201f1b',red:RED,bl:'#f7f3e6',wash:'#8fa07a',bel:'#e0d8b0'},k:11.475,T:1.45,mv:{a:5,f:1},y:95,s:1.05},
 {n:'ウミボウズ',id:'umi',draw:umibozu,c:{ink:'#171b1f'},k:12.15,T:1.45,mv:{a:3,b:3},y:100,s:1.05},
 {n:'キュウビ',id:'kyubi',draw:kyubi,c:{ink:'#1f1614'},k:12.825,T:1.35,mv:{a:2,f:2,m:3,b:1},y:80,s:1.15},
 {n:'黒い 剣士',id:'kuro',draw:hito,c:CH.kurogane,k:13.5,T:1.2,mv:{a:2,b:3,f:2,c:1},y:100,s:1.22,soft:1},
 {n:'ヨナガ王',id:'yonaga',draw:yonaga,c:{},k:16.2,T:1.15,mv:{a:1,b:2,c:2,f:2,m:2},y:120,s:1,soft:1}];
const arrow=(g,cx,cy,di,L,sz,col,tip,u=1,seed=2,pap,dry=22)=>{const d=DIR[di],n=[-d[1],d[0]],pt=(a,b)=>[cx+d[0]*a+n[0]*b,cy+d[1]*a+n[1]*b];brush(g,[pt(-L,9),pt(-L*.3,-7),pt(L*.35,4),pt(L*.72,0)],w=>sz*(.62+.38*Math.sin(w*3))*(w<.06?w/.06*.6+.4:1),col,{n:30,to:u,dry,seed,pap});if(u>=1){const a=pt(L*1.12,0),b=pt(L*.46,sz*.92),c=pt(L*.62,0),e=pt(L*.46,-sz*.92);g.fillStyle=tip;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.lineTo(...c);g.lineTo(...e);g.closePath();g.fill()}};
function Duel(n,run,hpr){
  const r=(n%NST)/SN|0,B=BOSS[r],st=calc(),dif=DIF(n),HC=heroC(),P0=PALS[r],night=!!P0.night,INV={...HC,inv:1,ink:'#f4eede',sc:'#e0402a'};
  let H=view.H,gy=0,bg=null,bg1=null,dec=null,t=0,mode='intro',mt=0,cue=null,last0=-1,wait=1,chain=0,shake=0,flash=0,msg='',msgT=9,bits=[],trail=[],o0=null,rush=null,slashes=[],pops=[],rev=0,funb=has('funb'),hits=0;
  let hp=Math.round(st.hp*hpr),bhp=Math.round(20*dif.hp*B.k),bm=bhp;const bat=21*dif.at;const HP=()=>clamp(bhp/bm);
  const hpP={x:92,sw:.5,cr:.1,ln:0,st:.3,wind:.6},ep={x:296,sw:0,cr:.1,ln:0,st:.15,wind:.4,look:1,wing:0};
  const mkbg=()=>{gy=Math.round(H*.70);const done=S.st[r*5+4]||n>=NST;bg=sprite(390,H,g=>scn(g,390,H,gy,r,done?1:0));bg1=done?bg:sprite(390,H,g=>scn(g,390,H,gy,r,1));dec=sprite(390,H,()=>{},1)};mkbg();
  const song=playSong('duel');const setM=m=>{mode=m;mt=0},say=s=>{msg=s;msgT=0};
  const bitsAt=(x,y,c,col,sp=260)=>{for(let i=0;i<c;i++){const a=rnd(TAU),v=rnd(.15,1)*sp;bits.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,r:rnd(1.5,6),c:col,l:rnd(.4,1)})}};
  const dg=(x,y,s,c)=>{const g=dec.getContext('2d');g.globalAlpha=.75;const q=splSpr(c,Math.random()*5|0),w=90*s;g.drawImage(q,x-w/2,y-w/2,w,w);g.globalAlpha=1};
  const pop=(s,x,y,sz,c)=>pops.push({s,x,y,sz,c,t:0});
  const still=()=>{if(bhp<=0){cue={seq:[r===1?1:0],i:0,T:99,t:0,it:0,seed:3,big:1};setM('ready');au.tone({f:58,d:2.4,a:.6,r:1,v:.2});return}if(chain>=4){chain=0;rush={t:0,n:0};setM('rush');say('すきあり！ なぞりまくれ');SE.stamp();return}setM('still');wait=rnd(.55,1.25)*(HP()<.5?.8:1);cue=null};
  const newCue=()=>{const L=[];for(const k in B.mv)for(let i=0;i<B.mv[k];i++)L.push(k);let k=pick(L);if(!S.tut.duel)k='a';if(cue&&cue.k==='f'&&k==='f')k='a';const len=k==='b'?2:k==='c'?3:1,seq=[];for(let i=0;i<len;i++){let d;do d=Math.random()*4|0;while(d===last0);last0=d;seq.push(d)}
    const f=k==='f',T=(f?1:(!S.tut.duel?8:B.T*(1+(len-1)*.62)*(HP()<.5?.9:1)))*(n>=NST?.9:1);cue={k,seq,i:0,f,T,t:0,it:0,seed:rnd(99)|0,dec:k==='m'?[0,1].map(()=>{let d;do d=Math.random()*4|0;while(d===seq[0]);return d}):null};setM('cue');o0=null;f?koto(50,au.now,.1):(taiko(.5),au.noise({d:.14,f:1300,v:.16,q:.8}))};
  const strike=(m,cr)=>{const d=Math.max(1,Math.round(st.at*Math.sqrt(st.ty.mul)*m*rnd(.94,1.06)));bhp=Math.max(0,bhp-d);pop(d,ep.x+rnd(-24,24),gy-B.y-50,cr?34:25,cr?RED:night?'#fff8e0':INK);bitsAt(ep.x-20,gy-B.y*.8,cr?22:12,pick(P0.paint));dg(ep.x+rnd(-60,20),gy+rnd(6,60),rnd(.6,1.2),pick(P0.paint));if(st.ty.drain||st.el==='hana')hp=Math.min(st.hp,hp+Math.round(st.hp*.02))};
  const hurt=()=>{hits++;chain=0;setM('hurt');const d=dmgIn(bat,st.df);hp-=d;run.hurt+=d;shake=14;SE.hurt();pop('-'+d,hpP.x+10,gy-150,28,RED);bitsAt(hpP.x+16,gy-70,14,'#fff3c4');if(hp<=0){if(funb){funb=false;hp=1;say('ふんばり！')}else{hp=0;setM('dead');song.stop()}}};
  const swipe=d=>{
    if(mode==='still'){if(mt>.2){say('あせらないで');mt=0;wait=rnd(.6,1);SE.swish()}return}
    if(mode==='cue'){if(cue.f){say('うすい やじるしは うそ');hurt();return}
      if(d===cue.seq[cue.i]){const q=cue.t-cue.it;cue.i++;cue.it=cue.t;slashes.push({d,t:0,x:rnd(-20,20),y:rnd(-20,20)});if(cue.i<cue.seq.length){steel(.18);SE.swish();shake=5;strike(.45);if(bhp<0)bhp=0;return}
        const fast=q<.55;if(!S.tut.duel){S.tut.duel=1}chain++;setM('clash');shake=9;steel();taiko(.5);strike(fast?1.75:1.05,fast);if(fast){S.mik++;run.mik++;say('見切り！');SE.mik();flash=.08}}
      else{say('むきが ちがう');hurt()}}
    else if(mode==='rush'){rush.n++;slashes.push({d,t:0,x:rnd(-50,50),y:rnd(-50,50)});SE.slash();SE.hit();strike(.34);shake=6;ep.ln=rnd(-.15,.15)}
    else if(mode==='ready'){if(d===cue.seq[0]){setM('kill');SE.slash();taiko(.7)}}};
  const pose=(o,q,k)=>{for(const i in q)o[i]=lerp(o[i]||0,q[i],k)};
  const end=win=>{song.stop();run.hpr=clamp(hp/st.hp);if(!win)run.dead=1;run.boss=1;go(()=>Result(run,win))};
  return{bg:P0.pap,stop(){song.stop()},resize(h){H=h;mkbg()},
    get dbg(){return{get mode(){return mode},get cue(){return cue},get mt(){return mt},get hp(){return hp},get bhp(){return bhp},bm,hits:()=>hits}},
    down(x,y){o0=[x,y];trail=[[x,y,0]]},
    move(x,y){if(trail.length<60)trail.push([x,y,0]);if(!o0)return void(o0=[x,y]);const dx=x-o0[0],dy=y-o0[1];if(hyp(dx,dy)>(mode==='rush'?52:42)&&(!o0.u||mode==='rush')){const d=Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3);o0=[x,y];o0.u=1;swipe(d)}else if(o0.u&&mode==='cue'&&cue&&cue.seq.length>1){const L=trail[trail.length-6];if(L&&hyp(x-L[0],y-L[1])<8)o0=[x,y]}},
    up(){o0=null},
    update(dt){t+=dt;song.update();mt+=dt;msgT+=dt;shake*=Math.exp(-dt*9);flash=Math.max(0,flash-dt);trail.forEach(p=>p[2]+=dt);trail=trail.filter(p=>p[2]<.35);slashes.forEach(s=>s.t+=dt);slashes=slashes.filter(s=>s.t<.3);pops.forEach(p=>p.t+=dt);pops=pops.filter(p=>p.t<.85);
      for(const b of bits){b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=520*dt;b.l-=dt}bits=bits.filter(b=>b.l>0);const k=1-Math.exp(-dt*12);
      if(mode==='intro'){pose(hpP,{x:92,sw:.5,cr:.1,ln:0,st:.3,wind:.6},k*.6);if(mt>2.2)still()}
      if(mode==='still'){pose(hpP,{x:92,sw:.62,cr:.25,ln:.08,st:.5,wind:.7},k);pose(ep,{x:296,sw:r===1?-.6:.1,cr:.15,ln:0,st:.25,wing:0,wind:.5},k);if(mt>wait)newCue()}
      if(mode==='cue'){cue.t+=dt;const u=clamp(cue.t/cue.T);pose(ep,{x:296-(cue.f?8:26)*eIn(u),sw:-1.55,cr:.35,ln:-.12,st:.5,wing:.8},k);pose(hpP,{cr:.4,ln:.16,st:.8,sw:.2},k*.6);if(cue.t>=cue.T){if(cue.f){say('よく 見た');still();wait=.4}else{say('おそい');ep.sw=.9;hurt()}}}
      if(mode==='clash'){const u=mt/.62;if(u<.35){pose(hpP,{x:172,sw:-.7,cr:.3,ln:.35,st:1.2,wind:1.8},.5);pose(ep,{x:262,sw:.7,cr:.3,ln:.2,st:.9,wing:.5},.5)}else{pose(hpP,{x:92,sw:.6,cr:.2,ln:0,st:.3},k*.8);pose(ep,{x:300,sw:.1,cr:.1,ln:-.1,st:.2,wing:0},k*.8)}if(u>=1)still()}
      if(mode==='rush'){rush.t+=dt;pose(hpP,{x:180+Math.sin(t*40)*(rush.n?6:0),sw:Math.sin(t*34)*1.1-.3,cr:.25,ln:.35,st:1.1,wind:2},k);pose(ep,{x:286,cr:.4,sw:1,wing:.3},k);if(rush.t>2.6||bhp<=0)still()}
      if(mode==='hurt'){if(mt<.18)pose(ep,{x:210,sw:.9,ln:.3,st:1,wing:1},.45);else pose(ep,{x:296,sw:.1,ln:0,st:.2,wing:0},k*.6);pose(hpP,{x:mt<.4?62:92,ln:mt<.4?-.4:0,cr:.5,sw:1.2,wind:.2},k);if(mt>1)still()}
      if(mode==='dead'){pose(hpP,{x:80,cr:.95,ln:.3,sw:1.4,st:.2,wind:.2},k*.5);if(mt>1.8&&!run.e){run.e=1;end(false)}}
      if(mode==='ready'){cue.t+=dt;pose(hpP,{x:62,sw:2,cr:.6,ln:.25,st:1.2,wind:1},k*.5);pose(ep,{x:226,cr:.35,ln:-.05,sw:.9},k*.3)}
      if(mode==='kill'){const c=cue;if(mt<.12){hpP.x=lerp(62,326,mt/.12);hpP.sw=-.2}else pose(hpP,{x:326,sw:mt>1.5?-1.3:.15,cr:mt>1.5?0:.5,ln:mt>1.5?0:.2,st:mt>1.5?.2:1.1,wind:.7,ay:mt>1.5?-12:0},k*.7);
        if(mt>=.12&&!c.a){c.a=1;steel(.4)}if(mt>1.3&&!c.b){c.b=1;shake=17;SE.boom();SE.rare(2);flash=.2;if(!B.soft)for(let i=0;i<5;i++){bitsAt(ep.x,gy-90,24,P0.paint[i%P0.paint.length],460);dg(rnd(20,370),gy+rnd(-60,90),rnd(1,2.4),pick(P0.paint))}else bitsAt(ep.x,gy-110,40,'#2b2935',380)}
        if(mt>1.3)rev=clamp((mt-1.3)/1.5);if(mt>2.6&&!c.s){c.s=1;SE.stamp()}if(mt>4.1&&!c.e){c.e=1;end(true)}}},
    draw(g){META=this;g.save();if(shake>.4)g.translate(rnd(-shake,shake)*.6,rnd(-shake,shake)*.6);const inv=mode==='kill'&&mt>.05&&mt<.62;
      if(inv){g.fillStyle='#0e0c0b';g.fillRect(-20,-20,430,H+40)}else{g.drawImage(bg,0,0,390,H);if(rev>0){g.save();circ(g,226,gy-90,eOut(rev)*760);g.clip();g.drawImage(bg1,0,0,390,H);g.restore()}g.drawImage(dec,0,0,390,H);weather(g,H,r,t,0,gy)}
      g.fillStyle=night?'rgba(20,20,34,.35)':'rgba(27,23,20,.16)';if(!inv){if(mode!=='kill'||mt<1.3||B.soft){ell(g,ep.x,gy+4,64,7);g.fill()}ell(g,hpP.x,gy+4,40,6);g.fill()}
      const foe=()=>{let y=gy,al=1,sc=B.s;if(mode==='intro'){const u=clamp(mt/.9);if(r===0||r===5)y-=(1-eOut(u))*320;else if(r===1)y-=Math.abs(Math.sin(u*Math.PI*2))*60*(1-u);else al=u}if(mode==='kill'&&mt>1.3&&!B.soft){const v=clamp((mt-1.3)/.7);al=1-v;sc*=1+v*.25}
        g.save();g.globalAlpha=al;g.translate(ep.x,y);if(mode==='cue'&&!cue.f){const s=eIn(cue.t/cue.T)*2.4;g.translate(rnd(-s,s),0)}if(mode==='rush'&&rush.n)g.translate(rnd(-4,4),0);g.scale(-sc,sc);const soft=B.soft&&mode==='kill'&&mt>1.3;B.draw(g,soft?{sw:1.2,cr:.8,ln:.25,shut:1,face:'sad',nowp:1}:{...ep,face:r===4?'':undefined},t,inv?{...B.c,ink:'#f4eede',mid:'#bdb5a4',red:'#e0402a',pap:'#0e0c0b',wash:'#0e0c0b',bel:'#2a2522',bl:'#f4eede',inv:1}:B.c);g.restore()};foe();
      if(inv){const u=clamp((mt-.08)/.1);brush(g,r===1?[[ep.x+20,-20],[ep.x-4,H*.4],[ep.x+8,H*u+20]]:[[-20,gy-40],[195,gy-88],[lerp(-20,410,u),gy-126]],w=>17*Math.sin(clamp(w)*3.1)+2,'#fff',{n:30,rough:.2})}
      g.save();g.translate(hpP.x,gy);g.scale(1.32,1.32);const f=mode==='kill'&&mt>1.5;hito(g,{...hpP,face:mode==='hurt'||mode==='dead'?'sad':f?'smile':mode==='clash'||mode==='rush'?'yell':'',shut:mode==='dead'},t,inv?INV:HC);g.restore();
      for(const s of slashes){const d=DIR[s.d],u=s.t/.3,x=ep.x-26+s.x,y=gy-B.y*.85+s.y;g.globalAlpha=1-u;brush(g,[[x-d[0]*90-d[1]*8,y-d[1]*90],[x,y+d[0]*8],[x+d[0]*90,y+d[1]*90]],w=>22*Math.sin(w*3.1)*(1-u*.5),'#fff',{n:12,seed:s.x|0});brush(g,[[x-d[0]*90-d[1]*8,y-d[1]*90],[x,y+d[0]*8],[x+d[0]*90,y+d[1]*90]],w=>9*Math.sin(w*3.1)*(1-u*.5),st.el?EL[st.el].c:RED,{n:12,seed:s.x|0});g.globalAlpha=1}
      for(const b of bits){g.globalAlpha=clamp(b.l*3);g.fillStyle=b.c;ell(g,b.x,b.y,b.r*(1+hyp(b.vx,b.vy)/300),b.r,Math.atan2(b.vy,b.vx));g.fill()}g.globalAlpha=1;if(!inv)weather(g,H,r,t,1,gy);
      // やじるし
      if((mode==='cue'||mode==='ready')&&cue&&cue.i<cue.seq.length){const kk=clamp((gy-60)/450,.72,1),cy=Math.min(H*.32,gy-226),L=(cue.big?118:94)*kk,sz=cue.big?58:50,main=night?'#fbfaf4':INK,pale=night?'rgba(200,200,220,.32)':'rgba(27,23,20,.24)',pp=night?'#3a3850':P0.pap;
        if(cue.big){g.save();g.globalAlpha=.55+.2*Math.sin(t*5);circ(g,195,cy,96);g.strokeStyle=RED;g.lineWidth=5;g.stroke();g.restore()}
        if(cue.dec)cue.dec.forEach((d,i)=>arrow(g,i?318:72,cy+(i?34:-30),d,58,36,pale,pale,clamp(cue.t/.13),cue.seed+i+3,pp,0));
        const dx=cue.seq.length>1?-(cue.i)*0:0;arrow(g,195+dx,cy,cue.seq[cue.i],L,sz,cue.f?pale:main,cue.f?pale:RED,clamp((cue.t-cue.it)/.1),cue.seed+cue.i+1,pp,cue.f?0:22);
        for(let i=cue.i+1;i<cue.seq.length;i++)arrow(g,195+(i-cue.i)*74+44,cy+78,cue.seq[i],25,17,main,RED,1,i+3,pp,0);
        if(mode==='cue'&&!cue.f&&cue.T<7){const q=1-cue.t/cue.T;g.strokeStyle=RED;g.lineWidth=6;g.lineCap='round';g.beginPath();g.moveTo(195-86*q,cy+116);g.lineTo(195+86*q,cy+116);g.stroke()}
        if(cue.T>7)plate(g,cue.big?'今だ、はらえ！':'やじるしの むきに なぞる',gy+64,cue.big?28:22);}
      if(trail.length>2){const P=trail,p4=[P[0],P[P.length*.33|0],P[P.length*.66|0],P[P.length-1]];if(hyp(p4[3][0]-p4[0][0],p4[3][1]-p4[0][1])>8)brush(g,p4,w=>15*Math.sin(w*3),night||inv?'rgba(255,255,255,.75)':'rgba(27,23,20,.6)',{n:20,seed:4,rough:.3})}
      for(const q of pops){const u=q.t/.85;g.globalAlpha=clamp((1-u)*3);num(g,q.s,q.x,q.y-eOut(u)*30,q.sz*(u<.12?lerp(1.6,1,u/.12):1),q.c,night&&q.c!==RED?'#1a1430':'#fffaf0')}g.globalAlpha=1;
      if(msgT<1.1&&mode!=='kill'&&mode!=='ready'){plate(g,msg,gy+64,25,clamp((1.1-msgT)*3))}if(mode==='rush'&&msgT>1.1)plate(g,'なぞりまくれ！',gy+64,25);
      if(flash>0){g.globalAlpha=clamp(flash*3.4);g.fillStyle='#fff';g.fillRect(-20,-20,430,H+40);g.globalAlpha=1}
      if(mode==='intro'){const a=clamp((mt-.5)*3)*clamp((2.2-mt)*4),c=night?'#f6f4ee':INK;g.globalAlpha=a;const y=H*.12;brush(g,[[195,y-46],[199,y+90],[193,y+B.n.length*44+20]],66,night?'rgba(14,12,20,.75)':'rgba(248,240,220,.8)',{n:16,seed:2});vert(g,B.n.replace(' ',''),195,y,42,c);g.globalAlpha=1}
      if(mode==='kill'&&mt>2.6){const s=lerp(2.2,1,eOut((mt-2.6)*7));g.save();g.translate(96,H*.27);g.scale(s,s);seal(g,0,0,'みごと',clamp((mt-2.6)*7));g.restore()}
      g.restore();
      if(mode!=='kill'){const q=g.createLinearGradient(0,0,0,70);q.addColorStop(0,'rgba(20,16,14,.55)');q.addColorStop(1,'rgba(20,16,14,0)');g.fillStyle=q;g.fillRect(0,0,390,70);
        const bar=(x,w,v,c,s,al)=>{rr(g,x,28,w,14,7);fs(g,'rgba(20,16,14,.8)','#f6efdc',1.8);const l=(w-5)*clamp(v);if(l>1){rr(g,al==='right'?x+w-2.5-l:x+2.5,30.5,l,9,4.5);g.fillStyle=c;g.fill()}num(g,s,al==='right'?x+w-2:x+2,16,14,'#fff','#1b1714',al)};const v=hp/st.hp;bar(12,170,v,v>.5?'#6bb84f':v>.25?'#f0b030':'#e0452f','たくみ '+Math.max(0,Math.ceil(hp)),'left');bar(208,170,HP(),'#e0452f',B.n,'right');
        for(let i=0;i<4;i++){star(g,20+i*20,56,8,i<chain?'#ffd866':'rgba(246,239,220,.35)')}}
    }}}
