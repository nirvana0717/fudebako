/* ===== じぶんで 作る 戦闘ロボット（部品を かえて、かいぞう Lvを 上げると 強くなる） ===== */
const RSL=[['h','あたま'],['a','うで'],['b','からだ'],['l','あし']];
const RPART={
 h1:{s:'h',n:'カメラ',d:'ふつうの あたま。まわりを よく 見る'},
 h2:{s:'h',n:'アンテナ',d:'とおくの 相手も 見つけて うつ',need:{pipe:2,code:3,ita:1},c:1},
 h3:{s:'h',n:'ツノ',d:'ときどき「かいしん」が 出る',need:{ha:4,ita:2},c:2},
 h4:{s:'h',n:'スター',d:'こうげきも、うつ はやさも アップ',need:{rarechip:2,iroglass:2,gear:2},c:4},
 a1:{s:'a',n:'バルカン',d:'小さな たまを ダダダッと うつ'},
 a2:{s:'a',n:'パンチ',d:'とびこんで 大きな 手で パンチ',need:{ita:3,gear:2,junk:4},c:1},
 a3:{s:'a',n:'ビーム',d:'相手を つきぬける ビーム',need:{glass:4,cable:2,denchi:2},c:2},
 a4:{s:'a',n:'ミサイル',d:'おいかけて、当たると ばくはつ',need:{tekkotsu:3,propera:3,gear:2},c:3},
 a5:{s:'a',n:'カミナリ',d:'ビリビリで 相手を しびれさせる',need:{cable:4,rarechip:1,denchi:3},c:4},
 b1:{s:'b',n:'ブリキ',d:'ふつうの からだ'},
 b2:{s:'b',n:'シールド',d:'前に 出て、てきの たまを ふせいで くれる',need:{sheet:3,ita:2},c:1},
 b3:{s:'b',n:'ナース',d:'たたかいの 中、おなかを 少しずつ 元気に',need:{jelly:4,cable:1,sheet:2},c:2},
 b4:{s:'b',n:'ロケット',d:'せなかの ロケットで、こうげき アップ',need:{jetnozzle:1,tekkotsu:3,gear:3},c:6},
 l1:{s:'l',n:'ちょこちょこ',d:'ふつうの あし'},
 l2:{s:'l',n:'タイヤ',d:'とても はやく 走る',need:{tube:3,gear:2},c:1},
 l3:{s:'l',n:'キャタピラ',d:'どっしり。ＨＰが ふえる',need:{tekkotsu:4,gear:4},c:3},
 l4:{s:'l',n:'ホバー',d:'ふわふわ ういて、てきの たまを よけやすい',need:{propera:4,denchi:2,rarechip:1},c:4}};
const RCOL=[['#ff5a5a','#b82a3a','あか'],['#4a9aff','#2a62c8','あお'],['#5ac86a','#2a8a44','みどり'],['#ffc83a','#c0841a','きいろ'],['#b07aff','#7044c0','むらさき'],['#f4f8ff','#a8b4cc','しろ'],['#ffd23a','#b8860a','ゴールド'],['#ff6ad0','#7a5aff','にじ色']];
const rcol=(R,t)=>R.col===7?[`hsl(${Math.round(t*70)%360},95%,64%)`,`hsl(${Math.round(t*70+40)%360},75%,42%)`]:RCOL[R.col||0];
const RO_NEED={junk:4,pipe:2,gear:1};
const RLMAX=5;const rLv=id=>S.robo&&S.robo.own[id]||0;const roLv=()=>S.robo?RSL.reduce((a,[s])=>a+rLv(S.robo[s]),0):0;
// かいぞう Lvを 上げる ざいりょう
const rUpNeed=(id,lv)=>{const s=RPART[id].s,m=lv-1,o={junk:1+2*lv};if(s==='a'){o.ha=lv;if(m)o.pipe=3*m}if(s==='h'){o.code=2*lv;if(m)o.glass=1+m}if(s==='b'){o.sheet=lv;if(m)o.nuno=1+2*m}if(s==='l'){o.gear=lv;if(m)o.propera=m}o.coin=lv*3;if(lv>=3)o.rarechip=lv-2;return o};
const roGet=()=>S&&S.robo;
let RB={x:0,y:0,dir:'d',mv:0,cd:0,ko:0,hp:null};
function roMax(){const R=roGet();let h=44+(S.str||0)*4;h*=1+.22*(rLv(R.b)-1);if(R.l==='l3')h*=1.35+.06*(rLv('l3')-1);if(R.b==='b2')h*=1.3;return Math.round(h)}
function roStat(){const R=roGet(),al=rLv(R.a),hl=rLv(R.h);let p=4+(S.str||0)*.55+(al-1)*2.6;p*=1+.05*(hl-1);let cdk=1;if(R.h==='h4'){p*=1.12;cdk=.88}if(R.b==='b4')p*=1.12+.04*(rLv('b4')-1);
 const A={a1:{cd:.3,k:.5,r:96,sp:260,st:'dot',c:['#fff','#ffb03a']},a2:{cd:.95,k:2.1,r:20,melee:1},a3:{cd:.95,k:1.55,r:118,sp:400,st:'laser',c:['#fff','#6aff9a'],pierce:1},a4:{cd:1.5,k:2.5,r:124,sp:170,st:'mis',c:['#ffd83a','#ff7a2a'],home:1,area:26},a5:{cd:.8,k:1.2,r:92,sp:300,st:'elec',c:['#fff','#ffe04a'],stun:.35}}[R.a];
 const G=Object.assign({},A);G.cd*=cdk;G.r*=R.h==='h2'?1.25+.05*(hl-1):1;return{G,dmg:p*A.k,cr:R.h==='h3'?.2+.04*(hl-1):0,sp:R.l==='l2'?150+10*(rLv('l2')-1):R.l==='l4'?120:R.l==='l3'?88:98,ev:R.l==='l4'?.3+.06*(rLv('l4')-1):0}}
function roMake(){S.robo={n:'ロボ1ごう',col:1,h:'h1',a:'a1',b:'b1',l:'l1',own:{h1:1,a1:1,b1:1,l1:1},on:1};RB.hp=roMax();RB.x=P.x+16;RB.y=P.y+4;RB.ko=0}
// バーストの 間は ロボと 合体：ダメージが 半分・少し はやい・ふんで こうげき
const gtOn=()=>!!(S&&BURST>T&&roHere()&&!(RB.ko>T)&&RB.gt);
const roHere=()=>{const R=roGet();return !!(R&&R.on)};
// てきの たまを うける（シールドは 自分から うけに いく）
function roHit(b){if(!roHere()||RB.ko>T)return false;const R=roGet(),rr=R.b==='b2'?15:8;if(Math.hypot(b.x-RB.x,b.y-(RB.y-8))>rr)return false;const st=roStat();if(st.ev&&Math.random()<st.ev&&!b.ev){b.ev=1;FX.push({k:'num',x:RB.x,y:RB.y-24,t:.6,v:'ひらり',good:2});return false}if(b.ev)return false;roHurt(b.dmg*(R.b==='b2'?.5:.8));return true}
function roHurt(n){if(RB.ko>T)return;RB.hp-=Math.max(1,Math.round(n));RB.hT=T;if(RB.hp<=0){RB.hp=0;RB.ko=T+10;sfx('hit');FX.push({k:'dust',x:RB.x,y:RB.y-6,t:.8});if(!S.flags.qk_ro){S.flags.qk_ro=1;monoNow(`${roGet().n}が 止まった！ 少し まつと、じぶんで なおるよ。`)}}}
function roTick(dt){const R=roGet();if(!roHere())return;const mx=roMax();if(RB.hp==null)RB.hp=mx;if(!RB.x||Math.hypot(RB.x-P.x,RB.y-P.y)>190){RB.x=P.x+14;RB.y=P.y+6;unstick(RB)}
 if(RB.ko){if(RB.ko>T)return;RB.ko=0;RB.hp=mx;FX.push({k:'poof',x:RB.x,y:RB.y-6,t:.5});sfx('piro')}
 if(BURST>T&&!RB.gt){RB.gt=1;SHAKE=.35;sfx('build');FX.push({k:'poof',x:P.x,y:P.y-10,t:.6});FX.push({k:'num',x:P.x,y:P.y-62,t:1.5,v:'がったい！！',good:2})}
 if(!(BURST>T)&&RB.gt){RB.gt=0;RB.x=P.x+14;RB.y=P.y+4;unstick(RB);FX.push({k:'poof',x:RB.x,y:RB.y-6,t:.4})}
 if(talking()||busy()){RB.mv=0;return}
 const st=roStat(),G=st.G;RB.cd-=dt;if(T-(RB.hT||-9)>4&&RB.hp<mx)RB.hp=Math.min(mx,RB.hp+dt*mx*.08);
 // ねらう 相手
 let tg=null,bd=1e9;for(const m of MOBS){if(!canAim(m)||MDEF[m.k].flee||m.k==='gabu'&&(m.st==='dive'||m.st==='rise'))continue;const d=Math.hypot(m.x-RB.x,m.y-RB.y),dp=Math.hypot(m.x-P.x,m.y-P.y);if(dp>150||!(m.st||m.angry||dp<80))continue;if(d<bd&&d<(G.melee?120:G.r)&&los(RB.x,RB.y-8,m.x,mMid(m))){bd=d;tg=m}}
 let gx=P.x+(P.dir==='l'?18:P.dir==='r'?-18:16),gy=P.y+(P.dir==='u'?14:P.dir==='d'?-8:4);
 if(tg&&G.melee){gx=tg.x+(RB.x<tg.x?-13:13);gy=tg.y+2}else if(tg&&R.b==='b2'){const a=Math.atan2(tg.y-P.y,tg.x-P.x);gx=P.x+Math.cos(a)*22;gy=P.y+Math.sin(a)*18}else if(tg){const a=Math.atan2(P.y-tg.y,P.x-tg.x)+.7;gx=P.x+Math.cos(a)*24;gy=P.y+Math.sin(a)*16}
 if(RB.gt){RB.x=P.x;RB.y=P.y+.3;RB.mv=P.mv>0?1:0;if(!tg)RB.dir=P.dir;for(const m of MOBS.slice())if(canAim(m)&&!MDEF[m.k].flee&&Math.hypot(m.x-P.x,m.y-P.y)<(m.st?32:24)&&!(m.trT>T)){m.trT=T+.45;SHAKE=Math.max(SHAKE,.12);gunHit({G:{area:0},vx:m.x-P.x,vy:m.y-P.y+.1,dmg:st.dmg/G.k*1.1,x:m.x,y:mMid(m),ro:1},m)}}else{
 const dx=gx-RB.x,dy=gy-RB.y,d=Math.hypot(dx,dy);RB.mv=0;if(d>5){const sp=Math.min(d,(d>60?st.sp*1.3:st.sp)*dt),ox=RB.x,oy=RB.y;RB.x+=dx/d*sp;RB.y+=dy/d*sp;if(!freeAt(RB,RB.x,RB.y)){RB.x=ox+dx/d*sp;RB.y=oy;if(!freeAt(RB,RB.x,RB.y)){RB.x=ox;RB.y=oy+dy/d*sp;if(!freeAt(RB,RB.x,RB.y)){RB.x=ox;RB.y=oy;if(d>90){RB.x=P.x;RB.y=P.y+4}}}}RB.mv=1;if(!tg)RB.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')}}
 if(tg){const tx=tg.x-RB.x,ty=mMid(tg)-(RB.y-9);RB.dir=Math.abs(tx)>Math.abs(ty)*.7?(tx>0?'r':'l'):(ty>0?'d':'u');if(RB.cd<=0){const bu=BURST>T;
   if(G.melee){if(Math.hypot(tg.x-RB.x,tg.y-RB.y)<(tg.st?26:20)){RB.cd=G.cd*(bu?.6:1);RB.at=T;sfx('swing');gunHit({G:{area:0},vx:tx,vy:ty,dmg:st.dmg*(bu?1.2:1),x:tg.x,y:mMid(tg),cr:st.cr,ro:1},tg)}}
   else{RB.cd=G.cd*(bu?.6:1);RB.at=T;const a=Math.atan2(ty,tx)+(Math.random()-.5)*.08;shoot({x:RB.x+Math.cos(a)*9,y:RB.y-9+Math.sin(a)*6,vx:Math.cos(a)*G.sp,vy:Math.sin(a)*G.sp,t:(G.r+30)/G.sp,id:'junk',dmg:st.dmg,G,tg,cr:st.cr,ro:1});if(R.a!=='a1'||Math.random()<.4)sfx(R.a==='a1'?'gun1':'gun2')}}}
 for(const m of MOBS)if(MDEF[m.k].atk&&(m.angry||m.st&&!m.sl)&&Math.hypot(m.x-RB.x,m.y-RB.y)<(m.st?18:12)&&!(m.rc>T)){m.rc=T+1.1;roHurt(MDEF[m.k].atk*.4)}
 if(R.b==='b3'&&T-FIGHT_T<2&&T-(RB.nT||-9)>5&&S.hp<S.hpMax){RB.nT=T;const h=2+rLv('b3');S.hp=Math.min(S.hpMax,S.hp+h);FX.push({k:'num',x:P.x,y:P.y-30,t:1,v:'おなか+'+h,good:1})}}

/* ---- ロボの 絵（部品と かいぞう Lvで 見た目が かわる） ---- */
function drawRobo(g,x,y,dir,fr,R,o){o=o||{};const C=rcol(R,o.t||0),f=dir==='l'?-1:1,side=dir==='l'||dir==='r',bk=dir==='u',t=o.t||0,lv=id=>R.own&&R.own[id]||1,g3=s=>lv(R[s])>=3,k=o.k||1;
 const Q=(c,a,b,w,h)=>{g.fillStyle=c;const X=f<0?-a-w:a;g.fillRect(Math.round(x+X*k),Math.round(y+b*k),Math.round(w*k),Math.round(h*k))};
 const gold='#ffd83a',met='#c8d0dc',dk='#5a6480',ol='#140c18',hov=R.l==='l4',up=hov?-3+Math.round(Math.sin(t*5)):0;
 // あし
 if(R.l==='l1'){Q(ol,-6,-5,5,6);Q(ol,1,-5,5,6);Q(dk,-5,-4-(fr?1:0),3,4);Q(dk,2,-4-(fr?0:1),3,4);Q(g3('l')?gold:met,-6,-1-(fr?1:0),5,1);Q(g3('l')?gold:met,1,-1-(fr?0:1),5,1)}
 else if(R.l==='l2'){for(const a of side?[-7,1]:[-8,3]){Q(ol,a,-7,7,8);Q('#2a2e3e',a+1,-6,5,6);Q(g3('l')?gold:met,a+2,-4,3,2);Q('#fff',a+2+(fr?1:0),-5,1,1)}}
 else if(R.l==='l3'){Q(ol,-10,-7,20,8);Q('#3a4258',-9,-6,18,6);for(let i=0;i<4;i++)Q(g3('l')?gold:'#8a92a8',-8+i*5-(fr?1:0),-4,2,3);Q('#6a7288',-9,-6,18,1)}
 else{Q('rgba(90,255,232,.5)',-7,-2,14,2);Q('#5affe8',-5,-3,10,1);Q(ol,-7,-7+up*.5,14,4);Q(g3('l')?gold:met,-6,-6+up*.5,12,2)}
 const b=-7+up;
 // せなか
 if(R.b==='b4'){Q(ol,side?-11:-9,b-9,side?6:18,10);Q('#ff7a3a',side?-10:-8,b-8,side?4:16,8);if(o.on||fr){Q('#ffd83a',side?-10:-7,b+1,3,2+(fr?2:0));if(!side)Q('#ffd83a',4,b+1,3,2+(fr?2:0))}}
 if(R.b==='b2'&&bk)Q('#3a6ab0',-9,b-10,18,11);
 // からだ
 Q(ol,-7,b-9,14,11);Q(C[0],-6,b-8,12,9);Q(C[1],-6,b-1,12,2);Q('rgba(255,255,255,.45)',-6,b-8,12,1);
 if(!bk){if(R.b==='b3'){Q('#fff',-3,b-7,6,6);Q('#ff4a6a',-1,b-6,2,4);Q('#ff4a6a',-2,b-5,4,2)}else if(R.b==='b4'){Q(gold,-2,b-6,4,3)}else{Q(ol,-3,b-6,6,4);Q(g3('b')?gold:'#5affe8',-2,b-5,4,2)}}else Q(dk,-3,b-6,6,5);
 if(g3('b')){Q(gold,-7,b-9,2,2);Q(gold,5,b-9,2,2)}
 // あたま
 const h=b-9;Q(ol,-6,h-9,12,10);Q(met,-5,h-8,10,8);Q('#fff',-5,h-8,10,1);Q('#8a92a8',-5,h-1,10,1);
 if(!bk){const ex=side?0:-3;Q('#1c2a44',ex-1,h-6,side?6:8,4);Q(o.ko?'#5a6480':'#5affd8',ex+(side?2:0),h-5,2,2);Q(o.ko?'#5a6480':'#5affd8',ex+(side?4:4),h-5,2,2)}
 if(R.h==='h1'){Q(ol,-1,h-12,2,3);Q('#ff5a5a',-1,h-13,2,2)}
 if(R.h==='h2'){Q(met,-6,h-14,1,6);Q(met,5,h-14,1,6);Q(g3('h')?gold:'#5ab0ff',-8,h-16,5,3);Q(g3('h')?gold:'#5ab0ff',3,h-16,5,3)}
 if(R.h==='h3'){Q(ol,-8,h-13,4,7);Q(ol,4,h-13,4,7);Q(g3('h')?gold:'#fff4d8',-7,h-12,2,5);Q(g3('h')?gold:'#fff4d8',5,h-12,2,5);Q(ol,-1,h-13,2,4)}
 if(R.h==='h4'){Q(ol,-5,h-13,10,5);Q(gold,-4,h-11,8,3);Q(gold,-4,h-13,2,2);Q(gold,-1,h-14,2,3);Q(gold,2,h-13,2,2);Q('#ff5ad8',-1,h-10,2,1)}
 // うで
 const at=o.at?2:0,ay=b-6;const L2=g3('a')?gold:met;
 if(R.a==='a1'){Q(ol,side?1+at:6,ay-1,side?9:5,5);Q(L2,side?2+at:7,ay,side?7:3,3);Q('#ffb03a',side?8+at:7,ay+1,2,1);if(!side){Q(ol,-11,ay-1,5,5);Q(L2,-10,ay,3,3)}}
 if(R.a==='a2'){const p=o.at?6:0;Q(ol,side?3+p:6,ay-3+(side?0:p*.5),9,9);Q('#ff5a5a',side?4+p:7,ay-2+(side?0:p*.5),7,7);Q('#ffb0a0',side?5+p:8,ay-1+(side?0:p*.5),3,2);if(!side){Q(ol,-15,ay-3,9,9);Q('#ff5a5a',-14,ay-2,7,7)}if(g3('a'))Q(gold,side?4+p:7,ay+4,7,1)}
 if(R.a==='a3'){Q(ol,side?1:6,ay-2,side?13:6,6);Q('#e8f6ff',side?2:7,ay-1,side?11:4,4);Q(g3('a')?gold:'#6aff9a',side?3:8,ay,side?9:2,2);if(o.at)Q('#fff',side?13:8,ay-2,3,5)}
 if(R.a==='a4'){for(const a of side?[-3]:[-11,5]){Q(ol,a,b-15,7,7);Q(g3('a')?gold:'#5a8a5a',a+1,b-14,5,5);Q('#ff5a3a',a+1,b-13,2,2);Q('#ff5a3a',a+4,b-13,2,2);Q('#ff5a3a',a+2,b-11,2,1)}}
 if(R.a==='a5'){Q(ol,side?1:6,ay-2,side?8:5,6);Q(g3('a')?gold:'#8a5aff',side?2:7,ay-1,side?6:3,4);Q('#ffe04a',side?9:7,ay-3,2,2);Q('#ffe04a',side?9:7,ay+3,2,2);if(o.at||Math.floor(t*6)%3===0)Q('#fff',side?11:8,ay,2,2);if(!side){Q(ol,-11,ay-2,5,6);Q('#8a5aff',-10,ay-1,3,4)}}
 if(R.b==='b2'&&!bk){Q(ol,side?6:-11,b-11,side?5:7,14);Q('#3a6ab0',side?7:-10,b-10,side?3:5,12);Q('#8ac0ff',side?7:-10,b-10,1,12);if(g3('b'))Q(gold,side?8:-8,b-6,2,3)}
 // Lv5 は きらきら
 if(RSL.some(([s])=>lv(R[s])>=RLMAX)&&Math.floor(t*3)%2){Q('#fff6a0',-9,h-8,1,1);Q('#fff6a0',8,b-3,1,1);Q('#fff6a0',-8,b-2,1,1)}}
function roboDraw(g,ox,oy,L){const R=roGet();if(!roHere()||PLACE)return;if(gtOn()){L.push({y:P.y-.1,f:()=>{const x=Math.round(P.x+ox),y=Math.round(P.y+oy);sh(g,x,y,28);g.globalAlpha=.25+.12*Math.sin(T*16);g.fillStyle='#ff9ae0';g.beginPath();g.arc(x,y-24,30,0,7);g.fill();g.globalAlpha=1;drawRobo(g,x,y,RB.dir,RB.mv?Math.floor(T*8)%2:0,R,{t:T,at:T-(RB.at||-9)<.14,on:1,k:1.9})}});return}L.push({y:RB.y,f:()=>{const x=Math.round(RB.x+ox),y=Math.round(RB.y+oy),ko=RB.ko>T;sh(g,x,y,14);if(RB.hT&&T-RB.hT<.3&&Math.floor(T*24)%2)return;drawRobo(g,x,y+(ko?2:0),ko?'d':RB.dir,RB.mv?Math.floor(T*8)%2:0,R,{t:T,at:T-(RB.at||-9)<.14,ko,on:RB.mv});
  if(ko){g.fillStyle='rgba(120,120,130,.7)';for(let i=0;i<3;i++)g.fillRect(x-4+i*3+Math.round(Math.sin(T*3+i)*2),y-28-((Math.floor(T*6)+i*3)%8),3,3)}
  const m=roMax();if(RB.hp<m&&!ko){g.fillStyle='#140c18';g.fillRect(x-9,y+3,18,4);g.fillStyle='#5ae06a';g.fillRect(x-8,y+4,Math.round(16*RB.hp/m),2)}}})}
const rcvC={};function roPic(R,s){const c=document.createElement('canvas');c.width=s;c.height=s;const g=c.getContext('2d');g.imageSmoothingEnabled=false;drawRobo(g,s/2,s-Math.round(s*.08),'d',0,R,{t:.5,k:s/40});return c.toDataURL()}
const rpU={};function rpURL(id){const R=Object.assign({h:'h1',a:'a1',b:'b1',l:'l1',col:1,own:{}},{[RPART[id].s]:id});return rpU[id]=rpU[id]||roPic(R,80)}

/* ===== 工作台「ロボ」 ===== */
let roSl='a';
const roOpen=id=>!RPART[id].c||coreN()>=RPART[id].c;
const roCan=()=>S.q>=QI('じぶんの ロボ');
const roAff=()=>roCan()&&(!S.robo?needOkO(RO_NEED):Object.keys(RPART).some(k=>!rLv(k)&&roOpen(k)&&needOkO(RPART[k].need))||RSL.some(([s])=>{const l=rLv(S.robo[s]);return l<RLMAX&&needOkO(rUpNeed(S.robo[s],l))}));
function renderRobo(){let h=wbTabs(),pop='';const R=S.robo;
 if(!R){const ok=needOkO(RO_NEED);h+=`<div class="romk"><img src="${roPic({h:'h1',a:'a1',b:'b1',l:'l1',col:1,own:{}},160)}" alt="" class="${ok?'':'sil2'}"><b>戦う ロボットを 作ろう</b><p class="pp sm">いっしょに 歩いて、ロボットや ボスと 戦って くれるよ。<br>部品を かえたり かいぞうしたり すると、どんどん 強くなる！</p>${needHTML(RO_NEED)}</div>`;
  panel('工作台',`<div class="mbody">${h}</div><button class="big" data-a="mk" ${ok?'':'disabled'}>${ok?'組み立てる！':'ざいりょうが 足りない'}</button><button class="big w quit" data-a="close">とじる</button>`,a=>{if(cusCommon(a,renderRobo))return;if(a==='mk'&&needOkO(RO_NEED)){for(const k in RO_NEED)takeA(k,RO_NEED[k]);roMake();sfx('build');setTimeout(()=>sfx('fanfare'),500);S.flags.roNm=1;S.dex+=3;renderRobo();save()}});$('pan').classList.add('menu');swipeFn=null;return}
 const st=roStat(),id=R[roSl],lv=rLv(id);
 h+=`<div class="gtop"><div class="gpic ro"><img src="${roPic(R,120)}" alt=""><button class="rnm" data-a="Rnm">${R.n}</button></div><div class="gst"><div class="gsr"><span>かいぞうLv</span><b>${roLv()}</b></div><div class="gsr"><span>つよさ</span><i><u style="width:${Math.max(6,Math.min(100,st.dmg/st.G.cd/80*100))}%"></u></i></div><div class="gsr"><span>ＨＰ</span><i><u style="width:${Math.max(6,Math.min(100,roMax()/360*100))}%"></u></i></div><div class="rcl">${RCOL.map((c,i)=>i===6&&!S.flags.mgGold||i===7&&!S.flags.dfAll?'':`<button data-a="Rc${i}" class="${R.col===i?'on':''}" style="background:${i===7?'linear-gradient(135deg,#ff5a5a,#ffd83a,#5ae06a,#5ab0ff,#c06aff)':c[0]}" aria-label="${c[2]}"></button>`).join('')}</div></div></div>`;
 h+=`<div class="tabs rst">${RSL.map(([s,n])=>`<button data-a="Rs${s}" class="${roSl===s?'on':''}">${n}<small>Lv${rLv(R[s])}</small></button>`).join('')}</div>`;
 const L=Object.keys(RPART).filter(k=>RPART[k].s===roSl);
 h+=`<div class="gro rg n${L.length}">${L.map(k=>{const D=RPART[k],op=roOpen(k),l=rLv(k);return`<button data-a="Rp${k}" class="${R[roSl]===k?'eq':''} ${l?'':'no'}">${!l&&op&&needOkO(D.need)?'<b class="n ok">作れる</b>':l?`<b class="n">Lv${l}</b>`:''}<img src="${rpURL(k)}" alt="" class="${op?'':'sil'}"><small>${op?D.n:'？？？'}</small></button>`}).join('')}</div>`;
 const D=RPART[id];h+=`<div class="rup"><div><b>${D.n}　Lv${lv}${lv>=RLMAX?'（さいこう）':''}</b><small>${D.d}</small>${lv<RLMAX?`<div class="rnd">${Object.entries(rUpNeed(id,lv)).map(([k,n])=>`<span class="${cntA(k)<n?'miss':''}"><img src="${iconURL(k)}" alt="">${cntA(k)}/${n}</span>`).join('')}</div>`:''}</div>${lv<RLMAX?`<button data-a="Rup" class="${needOkO(rUpNeed(id,lv))?'':'off'}">かいぞう<br><small>Lv${lv+1}へ</small></button>`:''}</div>`;
 h+=`<p class="gdc">${renderBench.msg||(R.on?'いっしょに 歩いているよ':'ひろばの 工作台で お休み中')}</p>`;
 if(cusSel==='nm')pop=`<div class="rpop" data-a="rx"><div class="rpc" data-a="nop"><b class="rn">ロボの 名前</b><div class="ren"><input id="rrn" maxlength="7" value="${R.n}" aria-label="名前"><button data-a="Rno">きめる</button></div><button class="rbk" data-a="rx">もどる</button></div></div>`;
 else if(cusSel&&RPART[cusSel]&&!rLv(cusSel)){const D=RPART[cusSel],op=roOpen(cusSel),ok=op&&needOkO(D.need);pop=`<div class="rpop" data-a="rx"><div class="rpc" data-a="nop"><img class="ri ${op?'':'sil'}" src="${rpURL(cusSel)}" alt=""><b class="rn">${op?D.n:'？？？'}</b><p>${op?D.d:`コアを ${D.c}つ もどすと 作れるように なるよ`}</p>${op?needHTML(D.need)+(ok?'':'<p class="miss">ざいりょうが 足りない</p>')+`<div class="rcb"><button data-a="Rmk" ${ok?'':'disabled'}><b>作って つける</b></button></div>`:''}<button class="rbk" data-a="rx">もどる</button></div></div>`}
 renderBench.msg='';panel('工作台',`<div class="mbody">${h}</div><div class="rbt"><button class="big b" data-a="Ron">${R.on?'お休みさせる':'いっしょに 行く'}</button><button class="big w quit" data-a="close">とじる</button></div>${pop}`,a=>{
  if(cusCommon(a,renderRobo))return;
  if(a==='Rup'){const l=rLv(id),n=rUpNeed(id,l);if(l>=RLMAX)return;if(!needOkO(n)){sfx('ng');renderBench.msg='ざいりょうが 足りない。集めて こよう！';renderRobo();return}for(const k in n)takeA(k,n[k]);R.own[id]=l+1;S.flags.roUp=1;RB.hp=roMax();S.dex+=1;sfx('craft');setTimeout(()=>sfx('quest'),250);renderBench.msg=`トンカン！ <b>${D.n}</b>が Lv${l+1}に なった！${l+1===3?' 金色の かざりが ついた！':l+1===RLMAX?' さいこうの 部品だ！':''}`;renderRobo();save();return}
  if(a==='Rmk'){const k=cusSel,E=RPART[k];if(!needOkO(E.need))return;for(const i in E.need)takeA(i,E.need[i]);R.own[k]=1;R[E.s]=k;roSl=E.s;S.flags.roUp=1;S.dex+=2;cusSel=null;RB.hp=roMax();sfx('build');setTimeout(()=>sfx('quest'),300);renderBench.msg=`<b>${E.n}</b>を つけた！ ${E.d}`;renderRobo();save();return}
  if(a==='Rnm'){cusSel='nm';sfx('tap');renderRobo();return}if(a==='Rno'){const v=($('rrn').value||'').replace(/[<>&"]/g,'').trim().slice(0,7);if(v){R.n=v;sfx('craft')}cusSel=null;renderRobo();save();return}
  if(a==='Ron'){R.on=R.on?0:1;RB.x=0;sfx('tap');renderRobo();save();return}
  if(a.startsWith('Rc')){R.col=+a.slice(2);sfx('tap');renderRobo();save();return}
  if(a.startsWith('Rs')){roSl=a.slice(2);sfx('tap');renderRobo();return}
  if(a.startsWith('Rp')){const k=a.slice(2);if(rLv(k)){R[RPART[k].s]=k;RB.hp=Math.min(RB.hp,roMax());sfx('craft');renderBench.msg=`<b>${RPART[k].n}</b>：${RPART[k].d}`;save()}else{cusSel=k;sfx('tap')}renderRobo();return}
 });$('pan').classList.add('menu');swipeFn=null}
