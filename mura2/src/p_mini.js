/* ===== ゲーム マシンの ミニゲーム（まとあて・ロボ ラン・コンテナ つみ・ひかりの あんごう） ===== */
// あそんでいる 間は 町の 時間が 止まる。とちゅうで とじても なくなる 物は ない（おわった 時に きろくと ごほうびを いっしょに ほぞん）
const MINI={on:0};const MW0=200;
const mgS=()=>S.mini||(S.mini={r:{},d:0,c:0});
const MGCOIN=3; // コインが もらえるのは 1日 3回まで
const mgLeft=()=>{const M=mgS();return M.d===S.day?Math.max(0,MGCOIN-M.c):MGCOIN};
const MEDN=['','どう','ぎん','きん'],MEDC=['','#d8894a','#d4dce8','#ffd23a'];
const mgTier=(G,s)=>G.md.reduce((a,v,i)=>s>=v?i+1:a,0);
const mgPops=(G,g)=>{for(const p of G.pop){g.font='bold 11px monospace';g.textAlign='center';g.fillStyle='#140c18';g.fillText(p.s,p.x+1,p.y-(.8-p.t)*22+1);g.fillStyle=p.c;g.fillText(p.s,p.x,p.y-(.8-p.t)*22)}};
const mgPop=(G,x,y,s,c)=>G.pop.push({x:Math.max(24,Math.min(MW0-24,x)),y,s,c:c||'#fff',t:.8});
const mgR=g=>(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const mgBad=['skate','tate','hasami','inu','welder','batdrone','firedrone'];
const mgFr=()=>[PICO.d[0],RORO_S.d[0],VILL[2].d[0]];
const mgRobo=()=>S.robo||{h:'h1',a:'a1',b:'b1',l:'l1',col:1,own:{}};
function mgSky(g,H,n){const C=n?['#1a1f4a','#2a2f68','#4a4488','#7a5a9a']:['#5ab4ec','#8accf4','#b8e2fa','#e4f4ff'];for(let i=0;i<4;i++){g.fillStyle=C[i];g.fillRect(0,Math.floor(H*i/4),MW0,Math.ceil(H/4)+1)}}
function mgCity(g,y,off,c,lit){for(let i=0;i<13;i++){const n=i+Math.floor(off/20),h=26+Math.floor(hsh(n,7)*58),x=Math.round(i*20-off%20);g.fillStyle=c;g.fillRect(x,y-h,18,h);for(let k=0;k<h/9-1;k++)for(let q=0;q<2;q++){g.fillStyle=hsh(n*3+q,k)<lit?'#ffe08a':'rgba(20,30,60,.35)';g.fillRect(x+3+q*7,y-h+5+k*9,4,4)}}}
const MGAMES=[
/* ---- まとあて ---- */
{k:'mato',n:'まとあて',core:'dump',u:'点',md:[120,280,500],how:['まどから 出てくる 悪い ロボットを タップ！','つづけて 当てると 点が ふえるよ。','なかまを うったら だめ！'],
 init(G){G.t=30;G.w=[];G.sp=.3;G.cb=0;G.dr=null;G.dt0=6;G.sh=[];const top=56,rows=Math.max(3,Math.floor((G.H-top-70)/62));for(let r=0;r<rows;r++)for(let c=0;c<3;c++)G.w.push({x:12+c*62,y:top+r*62,w:52,h:46,o:null});G.ax=100},
 tick(G,dt){G.t-=dt;const e=1-G.t/30;if(G.t<=0){G.t=0;return miniEnd()}
  for(const w of G.w){const o=w.o;if(!o)continue;o.t+=dt;if(o.hit)o.hit+=dt;if(o.hit>.3||o.t>o.d){if(!o.hit&&!o.f&&o.t>o.d)G.cb=Math.max(0,G.cb-1);w.o=null}}
  G.sp-=dt;if(G.sp<=0){G.sp=.72-e*.36;const fr=G.w.filter(w=>!w.o),up=G.w.length-fr.length;if(fr.length&&up<2+Math.round(e*3)){const w=fr[Math.floor(Math.random()*fr.length)],f=Math.random()<.2&&!G.w.some(q=>q.o&&q.o.f);w.o={t:0,d:1.75-e*.7,f:f?1:0,k:f?Math.floor(Math.random()*3):mgBad[Math.floor(Math.random()*mgBad.length)]}}}
  if(G.dr){G.dr.x+=G.dr.v*dt;if(G.dr.x<-20||G.dr.x>MW0+20)G.dr=null}else{G.dt0-=dt;if(G.dt0<=0){G.dt0=7+Math.random()*3;const l=Math.random()<.5;G.dr={x:l?-15:MW0+15,y:34,v:(l?1:-1)*(62+e*40)}}}
  for(const s of G.sh)s.t-=dt;G.sh=G.sh.filter(s=>s.t>0)},
 tap(G,x,y){G.ax=x;G.sh.push({x,y,t:.14});sfx('gun1');if(G.dr&&Math.hypot(G.dr.x-x,G.dr.y-y)<24){G.sc+=50;mgPop(G,x,y,'＋50','#ffd83a');G.dr=null;sfx('piro');return}
  const w=G.w.find(w=>x>=w.x-4&&x<=w.x+w.w+4&&y>=w.y-6&&y<=w.y+w.h+6),o=w&&w.o;
  if(o&&!o.hit){o.hit=.01;if(o.f){G.sc=Math.max(0,G.sc-20);G.cb=0;mgPop(G,x,y-8,'なかまだよ！','#ff8a8a');sfx('ng')}else{G.cb++;const p=10+Math.min(10,G.cb-1);G.sc+=p;mgPop(G,x,y-8,'＋'+p,G.cb>=5?'#ffd83a':'#fff');sfx('pick')}}else if(!o){if(G.cb>2)mgPop(G,x,y,'はずれ','#c8d0dc');G.cb=0}},
 draw(G,g){const R=mgR(g),H=G.H;mgSky(g,H);R('#7a8498',4,44,192,H-44);R('#8e98ac',4,44,192,4);R('#646e84',4,H-30,192,30);for(let i=0;i<26;i++)R('#6a7488',8+hsh(i,3)*180,50+hsh(i,9)*(H-90),5,2);
  for(const w of G.w){R('#4a5468',w.x-3,w.y-3,w.w+6,w.h+6);R('#1a2036',w.x,w.y,w.w,w.h);R('#26304e',w.x,w.y,w.w,6);const o=w.o;if(o){const up=o.hit?1-o.hit/.3:Math.min(1,o.t/.16,(o.d-o.t)/.16),s=o.f?mgFr()[o.k]:SPR2[o.k].s[0],sw=o.f?s.width*2:SPR2[o.k].w*2.1,sh=o.f?s.height*2:SPR2[o.k].h*2.1;g.save();g.beginPath();g.rect(w.x,w.y,w.w,w.h);g.clip();if(o.f){R('rgba(120,240,150,.35)',w.x,w.y,w.w,w.h)}if(!(o.hit&&Math.floor(o.hit*30)%2))g.drawImage(s,Math.round(w.x+w.w/2-sw/2),Math.round(w.y+w.h-sh*Math.max(0,up)+(o.hit&&!o.f?4:0)),Math.round(sw),Math.round(sh));g.restore()}R('#aab4c8',w.x-3,w.y+w.h,w.w+6,4)}
  if(G.dr){g.save();g.translate(Math.round(G.dr.x),Math.round(G.dr.y+Math.sin(G.dr.x*.08)*3));g.scale(1.6,1.6);drawDrone(g,0,0,'fcake');g.restore()}
  for(const s of G.sh){g.strokeStyle='#ffe04a';g.lineWidth=2;g.beginPath();g.moveTo(G.ax,H-26);g.lineTo(s.x,s.y);g.stroke();const r=9-s.t*30;R('#fff',s.x-r/2,s.y-1,r,2);R('#fff',s.x-1,s.y-r/2,2,r)}
  const p=TK.u[0];g.drawImage(p,Math.round(G.ax-p.width),H-p.height*2+6,p.width*2,p.height*2);if(G.cb>=2){g.font='bold 12px monospace';g.textAlign='left';g.fillStyle='#140c18';g.fillText(G.cb+'れんぞく！',9,H-9);g.fillStyle='#ffd83a';g.fillText(G.cb+'れんぞく！',8,H-10)}}},
/* ---- ロボ ラン ---- */
{k:'run',n:'ロボ ラン',core:'metro',u:'点',md:[70,160,300],how:['じぶんの ロボが 走る！ タップで ジャンプ。','空中で もう1回 タップすると、2だん ジャンプ。','がれきや ドローンに 3回 ぶつかると おしまい。'],
 init(G){G.hp=3;G.x=0;G.gy=Math.round(G.H*.76);G.y=0;G.vy=0;G.j=0;G.ob=[];G.nx=230;G.cn=[];G.c=0;G.inv=0},
 tick(G,dt){const v=G.v=Math.min(210,86+G.x/42);G.x+=v*dt;G.inv-=dt;if(G.y<0||G.vy<0){G.vy+=980*dt;G.y+=G.vy*dt;if(G.y>=0){G.y=0;G.vy=0;G.j=0}}
  if(G.x+MW0+20>G.nx){const r=Math.random(),lv=G.x/900,k=r<.42?'r':r<.66&&lv>.4?'t':r<.86&&lv>.9?'d':'r';G.ob.push({k,x:G.nx+20,h:k==='t'?30:k==='d'?0:16,w:k==='d'?18:16});if(Math.random()<.75){const n=3+Math.floor(Math.random()*3),hi=k!=='d';for(let i=0;i<n;i++)G.cn.push({x:G.nx+20+(i-(n-1)/2)*15,y:hi?-(40+Math.sin((i+.5)/n*3.14)*24):-9})}G.nx+=Math.max(105,v*(1.02+Math.random()*.75))}
  const px=G.x+46;for(const o of G.ob){if(o.hit||G.inv>0)continue;const dx=Math.abs(o.x-px);if(dx<o.w/2+4&&(o.k==='d'?G.y<-20&&G.y>-62:G.y>-o.h+3)){o.hit=1;G.hp--;G.inv=1.3;G.sk=.25;sfx('ouch');mgPop(G,50,G.gy-46,'いたっ！','#ff8a8a');if(G.hp<=0)return miniEnd()}}
  for(const c of G.cn)if(!c.g&&Math.abs(c.x-px)<13&&Math.abs(c.y-(G.y-12))<17){c.g=1;G.c++;sfx('pick')}
  G.ob=G.ob.filter(o=>o.x>G.x-30);G.cn=G.cn.filter(o=>!o.g&&o.x>G.x-30);G.sc=Math.floor(G.x/24)+G.c*3},
 tap(G){if(G.j<2){G.vy=G.j?-300:-335;G.y=Math.min(G.y,-.1);G.j++;sfx('swing')}},
 draw(G,g){const R=mgR(g),H=G.H,y=G.gy,o=G.x;mgSky(g,H,1);mgCity(g,y,o*.12,'#3a3a6a',.12);mgCity(g,y,o*.3,'#4e4a7e',.3);R('#3a3e4e',0,y,MW0,H-y);R('#8a92a8',0,y,MW0,2);R('#555a6c',0,y+2,MW0,12);for(let i=0;i<8;i++)R('#e8e4c8',((i*34-o)%272+272)%272-30,y+22,18,3);for(let i=0;i<16;i++)R('#2e3240',((i*29+hsh(i,4)*20-o)%240+240)%240-10,y+38+hsh(i,2)*(H-y-44),8,2);
  for(const c of G.cn){const x=c.x-o,w=Math.abs(Math.sin(G.tm*5+c.x*.05))*5+2;R('#8a5a10',x-w/2-1,y+c.y-6,w+2,11);R('#ffd83a',x-w/2,y+c.y-5,w,9);R('#fff4a0',x-w/2,y+c.y-5,Math.max(1,w/3),9)}
  for(const q of G.ob){const x=Math.round(q.x-o);if(q.k==='d'){const s=SPR2.batdrone;g.drawImage(s.s[1],x-15,y-52+Math.round(Math.sin(G.tm*6)*3),30,19)}else if(q.k==='t'){R('#140c18',x-9,y-31,18,32);R('#ffd83a',x-8,y-30,16,30);for(let i=0;i<4;i++)R('#1c2030',x-8,y-27+i*8,16,4);R('#ff4a4a',x-3,y-35,6,4)}else g.drawImage(BOULDERC,x-11,y-18,22,20)}
  if(!(G.inv>0&&Math.floor(G.tm*18)%2))drawRobo(g,46,y+G.y+2,'r',Math.floor(G.tm*9)%2,mgRobo(),{k:1.25,t:G.tm,on:1});R('rgba(0,0,0,.3)',36,y+1,20,2);
  for(let i=0;i<3;i++){const x=8+i*17,on=i<G.hp;R('#140c18',x-1,9,14,12);R(on?'#5affd8':'#3a4258',x,10,12,10);if(on)R('#fff',x+1,11,4,2)}}},
/* ---- コンテナ つみ ---- */
{k:'tsumu',n:'コンテナ つみ',core:'minato',u:'だん',md:[7,14,25],how:['クレーンの コンテナを、タップで おとそう。','ずれた ぶんは けずれて、せまく なるよ。','ぴったり つづけると、少し ひろく もどる！'],
 init(G){G.bl=[{x:100,w:92,c:1}];G.w=92;G.mx=0;G.ph=0;G.cam=0;G.fl=[];G.pf=0;G.dn=null;G.bh=20},
 tick(G,dt){const n=G.bl.length-1;G.fl.forEach(f=>{f.vy+=600*dt;f.y+=f.vy*dt;f.x+=f.vx*dt});G.fl=G.fl.filter(f=>f.y<G.H+60);const want=Math.max(0,(n-5)*G.bh);G.cam+=(want-G.cam)*Math.min(1,dt*6);
  if(G.dn){G.dn.y+=520*dt;const ty=G.H-34-(n+1)*G.bh;if(G.dn.y+0>=ty){const p=G.bl[n],d=G.dn.x-p.x,a=Math.abs(d);G.dn=null;if(a>=(p.w+G.w)/2-2){G.fl.push({x:p.x+d,y:ty,w:G.w,c:(n+1)%4,vx:Math.sign(d)*30,vy:0});sfx('lose');G.fin=.9;return}
    if(a<4){G.pf++;let w=p.w;if(G.pf>=3){w=Math.min(92,w+8);G.pf=0;mgPop(G,p.x,ty-G.cam*-1-10,'ひろがった！','#7aeaff')}else mgPop(G,p.x,ty+G.cam-10,'ぴったり！','#ffd83a');G.bl.push({x:p.x,w,c:(n+1)%4});G.w=w;sfx('piro')}
    else{G.pf=0;const l=Math.max(p.x-p.w/2,p.x+d-G.w/2),r=Math.min(p.x+p.w/2,p.x+d+G.w/2),w=r-l,cw=G.w-w;G.fl.push({x:d>0?r+cw/2:l-cw/2,y:ty,w:cw,c:(n+1)%4,vx:Math.sign(d)*40,vy:-30});G.bl.push({x:(l+r)/2,w,c:(n+1)%4});G.w=w;sfx('hit')}G.sc=G.bl.length-1;if(G.sc>=50)G.fin=1}}
  else if(G.fin){G.fin-=dt;if(G.fin<=0)return miniEnd()}else{G.ph+=dt*(1.25+Math.min(2.6,n*.08));G.mx=100+Math.sin(G.ph)*(94-G.w*.28)}},
 tap(G){if(G.dn||G.fin)return;const n=G.bl.length;G.dn={x:G.mx,y:G.H-34-(n-1)*G.bh-G.bh-64};sfx('tap')},
 draw(G,g){const R=mgR(g),H=G.H,c=Math.round(G.cam),BC=[['#d8503a','#a83424'],['#3a7ad0','#285a9e'],['#e8a82a','#b87e18'],['#3aa06a','#27784c']];mgSky(g,H);for(let i=0;i<4;i++){const x=(i*70+G.tm*6)%260-40,y=30+i*46+c*.3%60;R('#fff',x,y,34,6);R('#fff',x+7,y-4,17,4)}mgCity(g,H-14+c*.5,0,'#7a90b8',.1);R('#2a80b0',0,H-14+c,MW0,40);R('#6ac0e8',0,H-14+c,MW0,2);R('#5a6480',30,H-16+c,140,40);R('#8a94ac',30,H-16+c,140,3);
  const box=(x,y,w,k)=>{const q=BC[k];R('#140c18',x-w/2-1,y-1,w+2,G.bh+1);R(q[0],x-w/2,y,w,G.bh-1);R('rgba(255,255,255,.35)',x-w/2,y,w,2);for(let i=4;i<w-3;i+=6)R(q[1],x-w/2+i,y+4,2,G.bh-8)};
  G.bl.forEach((b,i)=>box(b.x,H-34-i*G.bh+c,b.w,b.c));for(const f of G.fl)box(f.x,f.y+c,f.w,f.c);
  const n=G.bl.length,cy=H-34-(n-1)*G.bh-G.bh-64+c;R('#ffc83a',0,cy-30,MW0,7);R('#a87a10',0,cy-24,MW0,2);for(let i=0;i<10;i++)R('#1c2030',i*22,cy-30,8,7);const x=G.dn?G.dn.x:G.mx;if(!G.fin){R('#3a4258',x-8,cy-24,16,8);R('#8a92a8',x-1,cy-16,2,16);if(G.dn)box(G.dn.x,G.dn.y+c,G.w,n%4);else box(x,cy,G.w,n%4)}
  if(G.pf){g.font='bold 11px monospace';g.textAlign='left';g.fillStyle='#fff';g.fillText('ぴったり '+G.pf,8,16)}}},
/* ---- ひかりの あんごう ---- */
{k:'angou',n:'ひかりの あんごう',core:'reitou',u:'回',md:[4,7,10],how:['光った じゅん番を おぼえて、同じ じゅん番で タップ！','1回 できるたびに、1つずつ ふえていく。','まちがいは 1回まで だいじょうぶ。'],
 init(G){G.q=[];G.ph='show';G.i=0;G.w=.8;G.lit=-1;G.lt=0;G.ls=2;const s=82,y=G.H-s*2-26;G.pd=[[14,y],[104,y],[14,y+s+8],[104,y+s+8]].map(([x,y])=>({x,y,s}));G.q.push(Math.floor(Math.random()*4))},
 tone(i){if(AC&&S.snd!==0)voice(AC.currentTime,[523,659,784,1047][i],.28,'flute',.16)},
 tick(G,dt){if(G.lt>0){G.lt-=dt;if(G.lt<=0)G.lit=-1}if(G.ph==='show'){G.w-=dt;if(G.w<=0){if(G.i>=G.q.length){G.ph='in';G.i=0;return}G.lit=G.q[G.i++];const d=Math.max(.24,.5-G.q.length*.022);G.lt=d;G.w=d+.14;this.tone(G.lit)}}
  else if(G.ph==='ok'){G.w-=dt;if(G.w<=0){let v=Math.floor(Math.random()*4);if(G.q.length>1&&G.q.at(-1)===v&&G.q.at(-2)===v)v=(v+1)%4;G.q.push(v);G.ph='show';G.i=0;G.w=.35}}
  else if(G.ph==='ng'){G.w-=dt;if(G.w<=0){if(G.ls<=0)return miniEnd();G.ph='show';G.i=0;G.w=.4}}},
 tap(G,x,y){if(G.ph!=='in')return;const i=G.pd.findIndex(p=>x>=p.x-3&&x<=p.x+p.s+3&&y>=p.y-3&&y<=p.y+p.s+3);if(i<0)return;G.lit=i;G.lt=.22;this.tone(i);if(G.q[G.i]===i){G.i++;if(G.i>=G.q.length){G.sc=G.q.length;if(G.sc>=20)return miniEnd();G.ph='ok';G.w=.75;mgPop(G,100,G.pd[0].y-16,'せいかい！','#7aea5a');setTimeout(()=>sfx('win'),180)}}else{G.ls--;G.ph='ng';G.w=1.1;mgPop(G,100,G.pd[0].y-16,G.ls>0?'おしい！ もう1回 見てね':'ざんねん……','#ff8a8a');sfx('ng')}},
 draw(G,g){const R=mgR(g),H=G.H,y0=G.pd[0].y,C=[['#a8303a','#ff6a6a'],['#2a5ab0','#6ab4ff'],['#a8861a','#ffe04a'],['#2a8a4a','#6aff9a']];R('#10142a',0,0,MW0,H);for(let i=0;i<40;i++)R(hsh(i,1)<.5?'#2a3260':'#3a4a8a',hsh(i,5)*200,(hsh(i,8)*H+G.tm*8*hsh(i,3))%H,1,3);
  const cy=Math.max(40,(y0-30)/2+10),h=Math.min(120,y0-46);R('#140c18',84,cy-h/2,32,h);R('#4a5674',86,cy-h/2+2,28,h-4);R('#7a88ac',86,cy-h/2+2,5,h-4);const cc=G.lit>=0?C[G.lit][1]:'#1c2a44';R('#140c18',92,cy-12,16,24);R(cc,94,cy-10,12,20);if(G.lit>=0){g.globalAlpha=.25;R(cc,60,cy-34,80,68);g.globalAlpha=1}
  g.font='bold 12px monospace';g.textAlign='center';g.fillStyle='#e8f0ff';g.fillText(G.ph==='show'?'よく 見て……':G.ph==='in'?'タップ！（'+G.i+' / '+G.q.length+'）':'',100,y0-6);
  G.pd.forEach((p,i)=>{const on=G.lit===i;R('#140c18',p.x-2,p.y-2,p.s+4,p.s+4);R(C[i][on?1:0],p.x,p.y,p.s,p.s);R('rgba(255,255,255,'+(on?.7:.25)+')',p.x+4,p.y+4,p.s-8,5);const m=p.x+p.s/2,n=p.y+p.s/2+4,w=on?'#fff':'rgba(255,255,255,.55)';if(i===0)R(w,m-13,n-13,26,26);if(i===1)for(let k=0;k<14;k++)R(w,m-k,n-14+k*2,k*2+1,2);if(i===2){g.fillStyle=w;g.beginPath();g.arc(m,n,14,0,7);g.fill()}if(i===3){R(w,m-4,n-14,8,28);R(w,m-14,n-4,28,8)}});
  for(let i=0;i<2;i++){R('#140c18',170+i*13-1,8,12,11);R(i<G.ls?'#ff6a8a':'#3a3a5a',170+i*13,9,10,9)}}}];
const mgOpen=G=>coreOn(G.core);
function mgIcon(G){const c=document.createElement('canvas');c.width=c.height=56;const g=c.getContext('2d'),R=mgR(g);g.imageSmoothingEnabled=false;
 if(G.k==='mato'){R('#7a8498',0,0,56,56);R('#1a2036',6,8,44,40);const s=SPR2.tate;g.drawImage(s.s[0],10,18,36,28);g.strokeStyle='#ff4a4a';g.lineWidth=2;g.beginPath();g.arc(28,30,15,0,7);g.stroke();R('#ff4a4a',27,10,2,40);R('#ff4a4a',8,29,40,2)}
 if(G.k==='run'){R('#2a2f68',0,0,56,56);R('#4e4a7e',4,20,12,24);R('#4e4a7e',38,12,14,32);R('#3a3e4e',0,44,56,12);R('#8a92a8',0,44,56,2);drawRobo(g,24,42,'r',1,mgRobo(),{k:1.2,t:.5,on:1});R('#ffd83a',44,20,6,8)}
 if(G.k==='tsumu'){R('#8accf4',0,0,56,56);[['#3a7ad0',28,44,40],['#e8a82a',30,33,34],['#d8503a',27,22,28],['#3aa06a',34,6,24]].forEach(([k,x,y,w])=>{R('#140c18',x-w/2-1,y-1,w+2,12);R(k,x-w/2,y,w,10)})}
 if(G.k==='angou'){R('#10142a',0,0,56,56);[['#ff6a6a',5,5],['#2a5ab0',30,5],['#a8861a',5,30],['#6aff9a',30,30]].forEach(([k,x,y])=>R(k,x,y,21,21))}
 return c.toDataURL()}
// ゲーム マシンの がめん
function openKao(){const M=mgS(),q=sqMarkOf('kao'),rm=sqRemind('kao');
 const cell=G=>{const op=mgOpen(G),r=M.r[G.k]||{hi:0,m:0};return`<button class="${op?'':'lk'}" data-a="${op?'G'+G.k:'nop'}">${op?`<img src="${mgIcon(G)}" alt=""><small>${G.n}</small><small class="k mgr">${r.m?`<i style="background:${MEDC[r.m]}"></i>`:''}${r.hi?'さいこう '+r.hi+G.u:'まだ あそんでいない'}</small>${op&&!r.hi?'<b class="nw">NEW</b>':''}`:'<small>？？？</small><small class="k">コアが もどると ふえるよ</small>'}</button>`};
 panel('ゲーム マシン',`<div class="mg mgk">${MGAMES.map(cell).join('')}</div><p class="pp sm">メダルを とると ごほうび！ コインは きょう ${mgLeft()?'あと '+mgLeft()+'回 もらえるよ':'もう おしまい（あそぶのは 何回でも OK）'}</p><button class="big b" data-a="bg">ボス ゲーム${q===1?'（NEW）':''}</button>`,a=>{
  if(a==='bg'){closePanel();if(!sqTalk('kao'))say([['ゲーム マシン',rm?rm.replace(/^「[^」]*」/,'')+' がんばれ！':sqDone('d_tower')?'ぜんぶ クリア！ きみは でんせつの チャンピオン！':!cnt('hammer')?'さいしょの ステージは、ハンマーを もっている 人だけ！':'つぎの ステージは じゅんび中。ぼうけんを すすめて また 来てね！']]);return}
  if(a&&a[0]==='G'){closePanel();miniStart(a.slice(1))}})}
function miniStart(k){const D=MGAMES.find(g=>g.k===k);if(!D||!mgOpen(D)||MINI.on)return;joy=null;P.ax=null;P.mv=0;$('mini').classList.add('on');$('game').classList.add('busy');const c=$('mcv'),r=c.getBoundingClientRect();c.width=MW0;c.height=Math.max(240,Math.min(460,Math.round(MW0*(r.height||600)/(r.width||380))));
 Object.assign(MINI,{on:1,D,st:'how',G:{H:c.height,sc:0,tm:0,pop:[],md:D.md}});D.init(MINI.G);miniDraw();miniHud();
 $('mov').innerHTML=`<b>${D.n}</b><div class="hw">${D.how.map(t=>`<p>${t}</p>`).join('')}</div><div class="mds">${D.md.map((v,i)=>`<span><i style="background:${MEDC[i+1]}"></i>${MEDN[i+1]}<br>${v}${D.u}</span>`).join('')}</div><button class="big" data-m="go">はじめる！</button><button class="big w" data-m="no">やめる</button>`;$('mov').className='on'}
function miniHud(){const G=MINI.G;$('msc').textContent=G.sc+MINI.D.u;$('mtm').textContent=MINI.D.k==='mato'?'のこり '+Math.ceil(G.t)+'びょう':'さいこう '+((mgS().r[MINI.D.k]||{}).hi||0)}
function miniDraw(){const g=$('mcv').getContext('2d');g.imageSmoothingEnabled=false;g.save();if(MINI.G.sk>0)g.translate(Math.round(Math.random()*4-2),Math.round(Math.random()*4-2));MINI.D.draw(MINI.G,g);mgPops(MINI.G,g);g.restore();
 if(MINI.st==='cd'){const n=Math.ceil(MINI.cd/.55);g.font='bold 60px monospace';g.textAlign='center';g.fillStyle='#140c18';g.fillText(n,MW0/2+3,MINI.G.H/2+3);g.fillStyle='#ffd83a';g.fillText(n,MW0/2,MINI.G.H/2)}}
function miniTick(dt){const G=MINI.G;G.tm+=dt;if(G.sk>0)G.sk-=dt;for(const p of G.pop)p.t-=dt;G.pop=G.pop.filter(p=>p.t>0);
 if(MINI.st==='cd'){const a=Math.ceil(MINI.cd/.55);MINI.cd-=dt;const b=Math.ceil(MINI.cd/.55);if(b!==a)sfx(b>0?'tap':'win');if(MINI.cd<=0)MINI.st='play'}
 else if(MINI.st==='play')MINI.D.tick(G,dt);
 if(!MINI.on)return;miniDraw();const h=G.sc+'/'+Math.ceil(G.t||0);if(h!==MINI.h){MINI.h=h;miniHud()}}
function miniEnd(){const D=MINI.D,G=MINI.G,M=mgS(),r=M.r[D.k]||(M.r[D.k]={hi:0,m:0,n:0}),t=mgTier(D,G.sc),best=G.sc>r.hi,got=[];MINI.st='end';r.n=(r.n||0)+1;if(best)r.hi=G.sc;
 if(M.d!==S.day){M.d=S.day;M.c=0}if(M.c<MGCOIN&&G.sc>0){M.c++;giveC('coin',1+t);got.push(['coin',1+t])}
 const PR=[0,{coin:5},{coin:8,rarechip:1},{coin:12,rarechip:2}];const up=t>r.m;for(let i=r.m+1;i<=t;i++)for(const k in PR[i]){giveC(k,PR[i][k]);const o=got.find(g=>g[0]===k);if(o)o[1]+=PR[i][k];else got.push([k,PR[i][k]])}if(up)r.m=t;
 let ex='';if(!S.flags.mgGold&&MGAMES.every(g=>(M.r[g.k]||{}).m===3)){S.flags.mgGold=1;ex='金メダルが 4つ そろった！ ロボの 色「ゴールド」が えらべるように なったよ！'}
 save();sfx(up?'qclear':best?'quest':'win');
 const nx=t<3?`${MEDN[t+1]}メダルまで あと ${D.md[t]-G.sc}${D.u}`:'きんメダル たっせい！';
 $('mov').innerHTML=`<b>${best?'しん きろく！':'おしまい！'}</b><div class="rs">${G.sc}<small>${D.u}</small></div>${t?`<div class="mdl"><i style="background:${MEDC[t]}"></i>${MEDN[t]}メダル${up?' を とった！':''}</div>`:''}<p>${ex||nx}</p>${got.length?`<div class="gt">${got.map(([k,n])=>`<span><img src="${iconURL(k)}" alt="">${nm(k)}×${n}</span>`).join('')}</div>`:''}<button class="big" data-m="re">もう1回</button><button class="big w" data-m="no">おわる</button>`;MINI.t0=performance.now();$('mov').className='on';miniHud()}
function miniQuit(){MINI.on=0;MINI.st='';$('mini').classList.remove('on');$('mov').className='';$('game').classList.remove('busy');updHUD();if(!talking())openKao()}
$('mov').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||!MINI.on)return;if(MINI.st==='end'&&performance.now()-MINI.t0<500)return;audio();sfx('tap');const m=b.dataset.m;if(m==='no'){miniQuit();return}if(m==='re'){MINI.G={H:$('mcv').height,sc:0,tm:0,pop:[],md:MINI.D.md};MINI.D.init(MINI.G)}$('mov').className='';MINI.st='cd';MINI.cd=1.65;miniHud()});
$('mqt').addEventListener('click',()=>{if(!MINI.on||MINI.st==='end')return;sfx('tap');miniQuit()});
$('mcv').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!MINI.on||MINI.st!=='play')return;audio();const r=$('mcv').getBoundingClientRect();MINI.D.tap(MINI.G,(e.clientX-r.left)/r.width*MW0,(e.clientY-r.top)/r.height*MINI.G.H)});
