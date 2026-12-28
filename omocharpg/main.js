// ゲームの 流れ。mode：title map talk trans battle result get menu gacha mise kuni camp clear
'use strict';
const VER='1.3',KEY='omocha-rpg-trial1';
let S,fl,mode='title',TT=0,M=null,B=null,ov=null;
const TOWN=[15,21.6];
const fresh=()=>({v:2,lv:1,ex:0,co:60,du:{ame:2},ds:{ame:1},fr:[],evo:{},it:{},wp:['w0'],ar:['a0'],eq:['w0','a0',null,null,null],fl:{},zk:{},os:[],map:'machi',x:TOWN[0],z:TOWN[1],hp:0,mu:0,t:0,pity:0});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const num=(v,d,a=0,b=1e7)=>Number.isFinite(v)?clamp(v,a,b):d;
function load(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}S=fresh();fl=S.fl;
 if(o&&o.v===1){ // 前の おためし：コインと ガチャの 物は のこす
  S.co=60+Math.round(num(o.co,0,0,3000));for(const k in o.it||{})if(IT[k])S.it[k]=clamp(o.it[k]|0,1,PMAX);S.mu=o.mu?1:0;S.old=1;(o.eq||[]).forEach((k,i)=>{if(k&&S.it[k]&&IT[k].sl===i)S.eq[i+2]=k})}
 else if(o&&o.v===2){Object.assign(S,o);const A=(a,T,d)=>Array.isArray(a)?[...new Set(a.filter(k=>T[k]))]:d;S.fr=A(S.fr,FR,[]).filter(k=>k!=='kuma');S.wp=A(S.wp,WP,['w0']);S.ar=A(S.ar,AR,['a0']);if(!S.wp.length)S.wp=['w0'];if(!S.ar.length)S.ar=['a0'];
  for(const q of['du','ds','evo','it','fl','zk'])if(!S[q]||typeof S[q]!=='object')S[q]={};for(const k in S.du)if(!DG[k])delete S.du[k];else S.du[k]=num(S.du[k],0,0,99)|0;for(const k in S.it)if(!IT[k])delete S.it[k];else S.it[k]=clamp(S.it[k]|0,1,PMAX);for(const b in S.evo)if(!EVO[S.evo[b]]||EVO[S.evo[b]].b!==b||!S.fr.includes(b))delete S.evo[b];if(!Array.isArray(S.os))S.os=[];
  S.lv=num(S.lv,1,1,LVM)|0;S.vw=S.vw?num(S.vw,VW,VMN,VMX):0;S.bz=S.bz?num(S.bz,1,.8,1.35):0;S.ex=num(S.ex,0);S.co=num(S.co,0)|0;const e=Array.isArray(S.eq)?S.eq:[];S.eq=[S.wp.includes(e[0])?e[0]:S.wp[0],S.ar.includes(e[1])?e[1]:S.ar[0],...[2,3,4].map(i=>e[i]&&S.it[e[i]]&&IT[e[i]].sl===i-2?e[i]:null)];
  fl=S.fl;if(!MAPS[S.map]){S.map='machi';S.x=NaN}const m=MAPS[S.map];m.rows=rowsOf(m);if(!Number.isFinite(S.x)||!Number.isFinite(S.z)||SOLID.includes(cellAt(m,S.x,S.z))){S.map='machi';[S.x,S.z]=TOWN}}
 else o=null;
 if(!(S.hp>0)||S.hp>maxHp())S.hp=maxHp();return!!o}
// ---------- 地図に 入る
const SPC=n=>Math.max(.5,.92-.017*n); // 行列の あいだ
const fIdx=i=>Math.round(((i+1)*SPC(W3.fol.length)+.35)/.09);
function enter(k,x,z,ry,ttl){const m=MAPS[k];M=m;if(!ttl)S.map=k;const sc=W3.sc=freshMap(m);if(W3.grp&&W3.grp.parent)W3.grp.parent.remove(W3.grp);const gp=W3.grp=new THREE.Group();sc.add(gp);
 W3.px=x;W3.pz=z;W3.ry=ry;W3.me=mkKuma('n');gp.add(W3.me);W3.me.scale.setScalar(1.42);W3.trail=[];for(let i=0;i<230;i++)W3.trail.push([x-Math.sin(ry)*i*.09,z-Math.cos(ry)*i*.09,ry]);W3.fol=null;mkFol();
 W3.ents=[];for(const e of EV[k])addEnt(e);W3.safe=1.4;W3.hide=0;W3.band=[m.name,2.6];playSong(m.song);W3.say=[];W3.sayT=2;mini();step0()}
const mkFol=()=>{if(W3.fol)for(const f of W3.fol)W3.grp.remove(f.g);W3.fol=S.fr.map((k,i)=>{const g=mkFr(k);g.scale.setScalar(g.s0);W3.grp.add(g);return{k,g,ph:i*1.3}});W3.fol.forEach((f,i)=>{const p=W3.trail[Math.min(W3.trail.length-1,fIdx(i))];f.g.position.set(p[0],0,p[1]);f.g.rotation.y=p[2]})};
const npcMk=m=>()=>FR[m]&&m!=='kuma'?mkMd(m):mkToy('n_'+m,MD(m));
function addEnt(e){if(e.when&&!e.when())return;if(e.k==='en'&&e.once&&fl[e.once])return;const o={e,x:e.at[0]*2,z:e.at[1]*2,ry:e.ry||0,k:e.k,r:e.r||(e.k==='box'?.6:.45),t:rnd(0,6)};let g0;
 if(e.k==='npc'){const m=e.id==='ahiru'?'ahiruN':e.m;g0=npcMk(m)();o.s=e.s||(m==='kanban'?1:m==='gachaki'?1.15:FR[m]?g0.s0*1.05:1.4)}
 else if(e.k==='box'){g0=mkToy('hako'+(e.gold?1:0),m=>{DECO.hako(m);m.part('futa',0,.62,-.38);DECO.futa(e.gold?'#ffb52e':'#ee4f5a')(m)});o.s=.92;o.open=!!fl[e.id];if(o.open)g0.P.futa.rotation.x=-1.9;else{o.hik=hikari(e.gold);g0.add(o.hik)}}
 else if(e.k==='cupD'){g0=mkToy('cupD',DECO.cupD);o.s=1;o.r=.9}
 else if(e.k==='camp'){g0=mkToy('camp',m=>{DECO.camp(m);m.part('hi',0,.05,0);DECO.honoo(m)});o.s=1.15;o.r=.6;const t=mkToy('tent',DECO.tent);t.position.set(1.5,0,-.7);t.scale.setScalar(1.1);g0.add(t)}
 else if(e.k==='sw'){g0=mkToy('sw_'+e.id,DECO[e.md||'kusari']);o.s=1.1;o.r=.7;o.open=!!fl[e.fl]}
 else if(e.k==='pad'){g0=mkToy('pad',DECO.pad);o.s=1;o.r=0}
 else if(e.k==='en'){g0=mkEn(e.g[0]);o.s=g0.s0*(e.big?1.12:1.45);o.r=e.big?1.7:.55;o.hx=o.x;o.hz=o.z;o.st='idle';o.w=rnd(0,2);if(e.stay)o.stay=1}
 o.g=g0;g0.scale.setScalar(o.s);g0.position.set(o.x,0,o.z);g0.rotation.y=o.ry;W3.grp.add(g0);W3.ents.push(o);return o}
const delEnt=o=>{W3.grp.remove(o.g);W3.ents.splice(W3.ents.indexOf(o),1)};
const refresh=()=>{for(const o of[...W3.ents])if(o.e.when&&!o.e.when()||o.k==='en'&&o.e.once&&fl[o.e.once])delEnt(o);for(const e of EV[M.k])if(e.when&&e.when()&&!W3.ents.some(o=>o.e===e)&&!(e.k==='en'&&(e.once&&fl[e.once]||W3.gone&&W3.gone[e.id])))addEnt(e);mini()};
const remap=()=>{const sc=freshMap(M);if(W3.sc!==sc){sc.add(W3.grp);W3.sc=sc}refresh();step0()};
// ---------- あたり
const solidAt=(x,z)=>SOLID.includes(cellAt(M,x,z));
const blocked=(x,z,r,self)=>{for(const[a,b]of[[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]])if(solidAt(x+a,z+b))return true;const c=Math.floor(x/2),q=Math.floor(z/2);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if((M.rows[q+j]||'')[c+i]==='T'&&Math.hypot(x-(c+i)*2-1,z-(q+j)*2-1)<.62+r)return true;for(const o of W3.ents)if(o!==self&&o.k!=='en'&&o.r&&Math.hypot(x-o.x,z-o.z)<o.r+r)return true;return false};
// ---------- 歩く
const stick={on:0,x:0,y:0,dx:0,dy:0,id:null},keys={};
const turn=(a,b,k)=>{let d=(b-a+PI*3)%TAU-PI;return a+d*Math.min(1,k)};
const ang=(a,b)=>Math.abs((a-b+PI*5)%TAU-PI);
function walk(dt){let dx=stick.on?stick.dx:0,dz=stick.on?stick.dy:0;if(keys.ArrowLeft||keys.a)dx=-1;if(keys.ArrowRight||keys.d)dx=1;if(keys.ArrowUp||keys.w)dz=-1;if(keys.ArrowDown||keys.s)dz=1;let l=Math.hypot(dx,dz);if(l>1){dx/=l;dz/=l;l=1}
 const me=W3.me;let mv=0;if(l>.15){const v=5.4*(1+(W3.spd||0))*Math.max(.45,l)*dt,ux=dx/l,uz=dz/l;const nx=W3.px+ux*v,nz=W3.pz+uz*v,R=.4;if(!blocked(nx,nz,R)){W3.px=nx;W3.pz=nz;mv=1}else if(Math.abs(ux)>.05&&!blocked(nx,W3.pz,R)){W3.px=nx;mv=1}else if(Math.abs(uz)>.05&&!blocked(W3.px,nz,R)){W3.pz=nz;mv=1}
   else{for(const s of[.7,-.7,1.2,-1.2]){const a=Math.atan2(uz,ux)+s,x=W3.px+Math.cos(a)*v*.8,z=W3.pz+Math.sin(a)*v*.8;if(!blocked(x,z,R)){W3.px=x;W3.pz=z;mv=1;break}}}
   W3.ry=turn(W3.ry,Math.atan2(ux,uz),dt*14)}
 W3.mv=lerp(W3.mv||0,mv,Math.min(1,dt*10));if(mv){W3.wk+=dt*11;const t=W3.trail[0];if(Math.hypot(W3.px-t[0],W3.pz-t[1])>.09){W3.trail.unshift([W3.px,W3.pz,W3.ry]);if(W3.trail.length>260)W3.trail.pop()}W3.dust=(W3.dust||0)-dt;if(W3.dust<0){W3.dust=.16;W3.sc.pools.moku.add({x:W3.px+rnd(-.2,.2),y:.12,z:W3.pz+.1,s:.35,L:.45,vy:.5,gr:.6})}}
 me.position.set(W3.px,0,W3.pz);me.rotation.y=W3.ry;hop(me,W3.wk,W3.mv,1);if(!mv)me.b.scale.y=1+.02*Math.sin(TT*3)}
function follow(dt){W3.fol.forEach((f,i)=>{const p=W3.trail[Math.min(W3.trail.length-1,fIdx(i))],g=f.g;g.position.x=lerp(g.position.x,p[0],Math.min(1,dt*16));g.position.z=lerp(g.position.z,p[1],Math.min(1,dt*16));if(Math.hypot(g.position.x-p[0],g.position.z-p[1])>4)g.position.set(p[0],0,p[1]);g.rotation.y=turn(g.rotation.y,p[2],dt*10);f.ph+=dt*11;hop(g,f.ph,W3.mv,1);const D=!f.np&&FD(f.k);if(D&&D.fly){g.b.position.y+=.45+.08*Math.sin(TT*3+i)}anim(g,f.k);if(W3.mv<.2)g.b.scale.y=1+.02*Math.sin(TT*3+i)})}
// 回る 部品など
const anim=(g,k)=>{const P=g.P;if(k==='heli'){const r=P.rotor||P.top||g.ms[1];if(r)r.rotation.y=TT*22}else if(k==='koma')for(const o of g.ms.slice(1))o.rotation.y=TT*9};
const step0=()=>{W3.me.position.set(W3.px,0,W3.pz);W3.me.rotation.y=W3.ry;W3.fol.forEach((f,i)=>{const p=W3.trail[Math.min(W3.trail.length-1,fIdx(i))];f.g.position.set(p[0],0,p[1]);f.g.rotation.y=p[2]});W3.spd=gear().sp;camTo(1)};
const VW=9.4,VMN=6.8,VMX=13,vw=()=>S.vw||VW; // 画面に 入る はば（2本の 指で かわる）
const camTo=k=>{W3.vw=lerp(W3.vw||vw(),vw(),k<1&&!PIN?Math.min(1,k*1.6):1);const w=W3.vw,q=w/8.2,mx=M.W*2,hx=Math.min(mx/2,w/2-.9),tx=clamp(W3.px,hx,mx-hx);W3.cx=lerp(W3.cx===undefined?tx:W3.cx,tx,k);const mz=M.H*2,a=6.5*q,b=mz-(1.2*w-4.6),tz=a>b?(a+b)/2:clamp(W3.pz,a,b);W3.cz=lerp(W3.cz===undefined?tz:W3.cz,tz,k);W3.look(W3.cx,W3.cz,w,.2);sunR(W3.sc,Math.max(8,w*.9));sunTo(W3.sc,W3.cx,W3.cz)};
// ---------- まだの 宝箱は キラキラ。ときどき ぴょこっと はねる
function kirakira(o,dt){const h=o.hik;if(!h||o.open)return;const u=Math.sin(o.t*3.2),q=(o.t+o.x*.37)%2.6;h.d.scale.setScalar(h.s*(1+.13*u));h.h.scale.set(1+.07*u,1+.1*u,1+.07*u);const j=q<.5?Math.sin(q/.5*PI):q<.75?.35*Math.sin((q-.5)/.25*PI):0;o.g.b.position.y=.26*j;o.g.b.rotation.z=q<.75?.07*Math.sin(q*26):0;if(Math.abs(o.x-W3.cx)<W3.vw*.75&&Math.abs(o.z-W3.cz)<W3.vw*1.6&&Math.random()<dt*(o.e.gold?5:3.4))W3.sc.pools.kira.add({x:o.x+rnd(-.75,.75),y:rnd(.3,1.1),z:o.z+rnd(-.4,.5),s:rnd(.6,1.1),L:.95,vy:.9,face:1,vr:rnd(-3,3)})}
// ---------- てきの 動き：見つけたら おってくる。こちらが つよいと にげる
function foes(dt){W3.safe=Math.max(0,W3.safe-dt);W3.hide=Math.max(0,W3.hide-dt);const G0=W3.gst||0;for(const o of[...W3.ents]){o.t+=dt;if(o.k==='box'){kirakira(o,dt);continue}if(o.k==='camp'){o.g.P.hi.scale.set(1+.1*Math.sin(TT*11),1+.18*Math.sin(TT*8),1);if(Math.random()<dt*3)W3.sc.pools.tama.add({x:o.x+rnd(-.2,.2),y:.7,z:o.z,s:.25,L:.8,vy:1.6});continue}
  if(o.k==='pad'){o.g.b.position.y=.06*Math.sin(TT*4+o.x);const d=Math.hypot(W3.px-o.x,W3.pz-o.z);if(d<.8&&W3.safe<=0&&mode==='map'&&!W3.jmp&&o.off!==1){jump(o);return}if(d>1.05)o.off=0;continue}
  if(o.k==='npc'){if(!['kanban','gachaki'].includes(o.e.m)){o.g.b.scale.y=1+.025*Math.sin(TT*3+o.t);if(o.e.lost)o.g.b.position.y=Math.abs(Math.sin(TT*4+o.x))*.08;const d=Math.hypot(W3.px-o.x,W3.pz-o.z);o.g.rotation.y=turn(o.g.rotation.y,d<2.6?Math.atan2(W3.px-o.x,W3.pz-o.z):o.ry,dt*6);if(o.g.P.spin)o.g.P.spin.rotation.y=TT*1.4;anim(o.g,o.e.m);if(o.e.m==='mokkin'){o.g.P.armR.rotation.x=.4*Math.max(0,Math.sin(TT*9));o.g.P.armL.rotation.x=.4*Math.max(0,-Math.sin(TT*9))}}continue}
  if(o.k!=='en')continue;const d=Math.hypot(W3.px-o.x,W3.pz-o.z),weak=S.lv>=o.e.t+4&&!o.stay;o.sl=Math.max(0,(o.sl||0)-dt);let sp=0,a=o.ry;const D=EN[o.e.g[0]];
  if(o.sl>0)o.st='dizzy';else if(!o.stay){if(o.st==='chase'){o.ch-=dt;if(o.ch<0||d>7.5||W3.hide>0){o.st='back';o.ic=['？',1]}else{sp=weak?3.4:4.15;a=Math.atan2(W3.px-o.x,W3.pz-o.z)+(weak?PI:0)}}
   else{const f=ang(Math.atan2(W3.px-o.x,W3.pz-o.z),o.ry);if(d<4.6*(1-G0)&&f<1.15&&W3.safe<=0&&W3.hide<=0&&Math.hypot(o.x-o.hx,o.z-o.hz)<5){o.st='chase';o.ch=weak?2.2:3.4;o.ic=['！',.9];if(!weak)SE.wob()}
    else if(o.st==='back'||o.st==='dizzy'){const q=Math.hypot(o.hx-o.x,o.hz-o.z);if(q<.3)o.st='idle';else{sp=2.2;a=Math.atan2(o.hx-o.x,o.hz-o.z);o.bk=(o.bk||0)+dt;if(o.bk>6){o.bk=0;o.x=o.hx;o.z=o.hz}}}
    else{o.w-=dt;if(o.w<0){o.go=!o.go;o.w=o.go?rnd(.8,1.6):rnd(.8,2);if(o.go)o.wa=Math.hypot(o.x-o.hx,o.z-o.hz)>1.8?Math.atan2(o.hx-o.x,o.hz-o.z):rnd(0,TAU);else if(Math.random()<.5)o.wa=rnd(0,TAU)}if(o.go){sp=1.3;a=o.wa}else if(o.wa!==undefined)a=o.wa}}}
  else if(!o.e.big)a=TT*.8+o.x;
  o.ry=o.e.big?0:turn(o.ry,a,dt*(o.st==='chase'?9:5));if(sp&&!(o.st==='chase'&&o.ch>3.1)){const nx=o.x+Math.sin(a)*sp*dt,nz=o.z+Math.cos(a)*sp*dt;if(!blocked(nx,o.z,.4,o))o.x=nx;if(!blocked(o.x,nz,.4,o))o.z=nz}
  o.g.position.set(o.x,0,o.z);o.g.rotation.y=o.ry;hop(o.g,o.t*(o.st==='chase'?14:8),sp?1:.15,1);if(D.fly)o.g.b.position.y+=.12+.06*Math.sin(TT*5+o.t);if(o.e.big&&o.g.P.lid)o.g.P.lid.position.y=o.g.P.lid.y0+.1*Math.abs(Math.sin(TT*7));if(o.e.big&&Math.random()<dt*5)W3.sc.pools.moku.add({x:o.x+rnd(-.8,.8),y:3.1,z:o.z,s:.7,L:1,vy:1.4,gr:.8});
  o.g.visible=!(o.sl>0&&(TT*8|0)%2);if(o.ic){o.ic[1]-=dt;if(o.ic[1]<0)o.ic=null}
  if(d<o.r+.55&&W3.safe<=0&&!(o.sl>0)&&mode==='map'&&!o.e.big){const fb=ang(Math.atan2(W3.px-o.x,W3.pz-o.z),o.ry),mb=ang(Math.atan2(o.x-W3.px,o.z-W3.pz),W3.ry);encount(o,o.st!=='chase'&&(fb>1.7||W3.hide>0)?1:o.st==='chase'&&mb>2.1?-1:0);return}}}
// ぴょーんと とぶ 台
function jump(o){const to=W3.ents.find(q=>q.e.id===o.e.to);if(!to)return;W3.jmp={t:0,x0:W3.px,z0:W3.pz,x1:to.x,z1:to.z,to};stick.on=0;SE.pop();mode='trans'}
function jumping(dt){const j=W3.jmp;j.t+=dt/.95;const u=Math.min(1,j.t);W3.px=lerp(j.x0,j.x1,u);W3.pz=lerp(j.z0,j.z1,u);W3.ry=Math.atan2(j.x1-j.x0,j.z1-j.z0);W3.me.position.set(W3.px,Math.sin(u*PI)*3.4,W3.pz);W3.me.rotation.y=W3.ry;const t=W3.trail[0];if(Math.hypot(W3.px-t[0],W3.pz-t[1])>.09){W3.trail.unshift([W3.px,W3.pz,W3.ry]);if(W3.trail.length>260)W3.trail.pop()}W3.mv=1;if(u>=1){j.to.off=1;W3.jmp=null;W3.me.position.y=0;W3.safe=1;mode='map';SE.drop();for(let i=0;i<6;i++)W3.sc.pools.moku.add({x:W3.px+rnd(-.5,.5),y:.15,z:W3.pz+rnd(-.3,.3),s:.6,L:.5,vy:.6})}}
// ---------- 近くの 物を しらべる
const near=(q=1.75)=>{let b=null;const q0=q;for(const o of W3.ents){if(o.k==='cupD'||o.k==='pad'||o.k==='en'&&!o.e.big||o.open)continue;const d=Math.hypot(W3.px-o.x,W3.pz-o.z)-o.r+.3;if(d>=q0)continue;const w=d+.45*(1-Math.cos(Math.atan2(o.x-W3.px,o.z-W3.pz)-W3.ry))-.9;if(w<q){q=w;b=o}}return b};
// ことば：L は 文か [だれ, 文]
const faceOf=k=>k==='kuma'?{k:'taiko',mk:()=>mkKuma('n')}:k==='kanban'?null:{k:(S.evo[k]||k),mk:FR[k]?()=>mkFr(k):npcMk(k)};
const talk=(n,L,face,cb)=>{if(typeof L==='string')L=[L];mode='talk';stick.on=0;ov={L:L.map(q=>Array.isArray(q)?{n:nameOf(q[0]),tx:q[1],f:faceOf(q[0]),v:q[0]}:{n,tx:q,f:face}),i:0,t:0,cb,t0:TT};voi(ov.L[0])};
const voi=l=>SE.voice(l.v==='kuma'?66:l.v&&FR[l.v]?70+FALL.indexOf(l.v)%9:72);
// 宝箱：ガタガタ → ぴかっ！ → 中から 物が とび出す
const HK=[.42,1.5];
function hakoStep(dt){const h=W3.hako,o=h.o,P=W3.sc.pools,t0=h.t;h.t+=dt;const t=h.t;if(t<HK[0]){const u=t/HK[0];o.g.b.rotation.z=.1*u*Math.sin(TT*46);o.g.b.position.y=.1*Math.abs(Math.sin(TT*23))*u;return}
 if(t0<HK[0]){o.an=.01;o.g.b.rotation.z=o.g.b.position.y=0;SE.lid();SE.rare(h.gold?2:1);const L=h.L=new THREE.Group();for(const[r0,r1,H,a]of[[.34,.95,2.7,.34],[.2,.5,3.1,.5]]){const m=new THREE.Mesh(new THREE.CylinderGeometry(r1,r0,H,18,1,true),new THREE.MeshBasicMaterial({color:h.gold?'#ffe27a':'#fff3b8',transparent:true,opacity:a,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));m.position.y=H/2+.4;m.a0=a;L.add(m)}L.position.set(o.x,0,o.z);W3.grp.add(L);
  for(let i=0;i<(h.gold?34:20);i++){const a=rnd(0,TAU),v=rnd(.6,2.2);P[pick(h.gold?['kira','hoshi','kirap','kira']:['kira','hoshi','kira'])].add({x:o.x,y:.8,z:o.z,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(3.4,6.4),g:7.5,s:rnd(.7,1.35),L:rnd(.8,1.3),face:1,vr:rnd(-5,5)})}for(let i=0;i<8;i++){const a=i/8*TAU;P.moku.add({x:o.x+Math.cos(a)*.5,y:.15,z:o.z+Math.sin(a)*.5,vx:Math.cos(a)*2,vz:Math.sin(a)*2,s:.7,L:.45})}}
 const u=(t-HK[0])/(HK[1]-HK[0]);for(const m of h.L.children){m.material.opacity=m.a0*(u<.12?u/.12:1-.75*u)*(1+.15*Math.sin(TT*22));m.scale.set(1+.12*Math.sin(TT*9),u<.12?.3+u/.12*.7:1,1+.12*Math.sin(TT*9))}h.L.rotation.y=TT;if(Math.random()<dt*24)P.kira.add({x:o.x+rnd(-.5,.5),y:.8,z:o.z+rnd(-.3,.3),vy:rnd(1.4,2.6),s:rnd(.5,.9),L:.8,face:1,vr:3});
 if(t>=HK[1]){W3.grp.remove(h.L);for(const m of h.L.children){m.geometry.dispose();m.material.dispose()}W3.hako=null;mode='get';ov={t:.18,...h.r,h:h.gold?'すごい 宝箱だ！':'宝箱を あけた！',bx:h.gold?2:1}}}
// 物を もらう。見せる 字と 絵を かえす
function give(o){if(o.co){S.co+=o.co;return{s:['コイン '+o.co+'まい'],ic:'coin'}}if(o.du){S.du[o.du]=(S.du[o.du]||0)+(o.n||1);S.ds[o.du]=1;return{s:[DG[o.du].n+(o.n>1?' '+o.n+'こ':''),DG[o.du].tx],ic:o.du}}
 if(o.it){addIt(o.it);return{s:[IT[o.it].n,effTx(itEff(o.it))],ic:o.it}}if(o.wp||o.ar)return getEq(o.wp||o.ar)}
const isW=k=>!!WP[k],eqV=k=>isW(k)?WP[k].at:AR[k].df;
function getEq(k){const w=isW(k),L=w?S.wp:S.ar,i=w?0:1;if(!L.includes(k))L.push(k);const p0=Math.round(w?pow():dfn()),on=eqV(k)>eqV(S.eq[i]);if(on){S.eq[i]=k;wear()}const p1=Math.round(w?pow():dfn());return{s:[(w?WP:AR)[k].n,on?(w?'こうげき ':'まもり ')+p0+' → '+p1:(w?'こうげき +':'まもり +')+eqV(k)],ic:k}}
const wear=()=>{S.hp=Math.min(S.hp,maxHp());if(W3.me)kiseru(W3.me);const g=gear();W3.spd=g.sp;W3.gst=Math.min(.7,g.st+(S.fr.some(k=>FD(k).p.sneak)?.2:0))};
const addIt=k=>{const had=S.it[k]||0;S.it[k]=Math.min(PMAX,had+1);const sl=IT[k].sl+2;if(!S.eq[sl])S.eq[sl]=k;wear();return had};
const equip=(i,k)=>{S.eq[i]=i>1&&S.eq[i]===k?null:k;wear();save()};
function act(o){if(!o)return;W3.ry=Math.atan2(o.x-W3.px,o.z-W3.pz);W3.me.rotation.y=W3.ry;stick.on=0;const e=o.e;
 if(o.k==='box'){o.open=1;fl[e.id]=1;if(o.hik){o.g.remove(o.hik);o.hik=null}o.g.b.position.y=o.g.b.rotation.z=0;const r=give(e.g);save();mode='trans';W3.hako={o,t:0,r,gold:!!e.gold};SE.drum();return}
 if(o.k==='camp'){fl['cp_'+M.k]=1;mode='camp';ov={t:0};SE.tap();save();return}
 if(o.k==='sw'){if(e.need&&!S.du[e.need])return talk(e.n,e.no,null,()=>{mode='map'});return talk(e.n,e.L,null,()=>{mode='trans';SE.boom(1);if(e.need)delete S.du[e.need];fl[e.fl]=1;o.open=1;if(e.go)e.go();save();fade(()=>{remap()},()=>{mode='map';toast(typeof e.af==='function'?e.af():e.af);SE.ok()})})}
 if(e.big){const b=BOSS[M.k];return talk(b.n,fl['b_'+M.k]?b.b:b.a,{k:e.g[0],mk:()=>mkEn(e.g[0])},()=>{fl['b_'+M.k]=1;save();encount(o,0)})}
 const f=e.m==='kanban'?null:{k:e.id==='ahiru'?'ahiruN':e.m,mk:npcMk(e.id==='ahiru'?'ahiruN':e.m)};const ac=typeof e.act==='function'?e.act():e.act;
 const done=()=>{mode='map';if(ac==='join')join(e);else if(ac==='neru')rest();else if(ac==='mise')openM('mise');else if(ac==='gacha')openM('gacha');else if(ac)ac(o)};
 if(e.act==='gacha'){SE.tap();return done()}
 let L=e.talk&&e.talk();if(!L)return talk('',START_TALK,null,()=>{fl.start=1;save();mode='map';toast('門から 台所の 国へ 行こう');SE.ok()});talk(e.n,L,f,done)}
// やすむ：元気が もどって、たまに おしゃべり
function rest(){mode='trans';fade(()=>{S.hp=maxHp();save();SE.sleep()},()=>{mode='map';const i=nextOsha();if(i>=0){S.os.push(i);save();talk('',OSHA[i].L,null,()=>{mode='map';toast('元気が 全かい！')})}else toast('元気が 全かい！')})}
function join(e){const k=e.j;talk('',[[k,e.bye]],null,()=>{const p0=Math.round(pow()),h0=maxHp();if(!S.fr.includes(k))S.fr.push(k);if(e.take)delete S.du[e.take];S.hp=Math.min(maxHp(),S.hp+(FR[k].hp||14)*3);save();refresh();mkFol();mode='get';ov={t:0,join:k,n0:S.fr.length,h0,h1:maxHp()};SE.win();for(let i=0;i<14;i++)W3.sc.pools[i%3?'kira':'heart'].add({x:W3.px+rnd(-1.6,1.6),y:rnd(.5,2),z:W3.pz+rnd(-1,1),s:rnd(.8,1.5),L:rnd(.8,1.6),vy:1.6,face:1})})}
let toastQ=[],later=[];const toast=s=>toastQ.push({s,t:0}),setTimeout2=(t,f)=>later.push({t,f});
let fd=null;const fade=(mid,end)=>{fd={t:0,mid,end}};
const openM=(k,o)=>{mode=k;stick.on=0;ov={t:0,tab:0,pg:0,...o}};
// 国へ 行く・町へ 帰る
function goKuni(k,camp){const m=MAPS[k];let[x,z]=ctr(...m.start);if(camp){x=m.camp[0]*2-2.4;z=m.camp[1]*2+.6}SE.wave(0);mode='trans';W3.gone={};fade(()=>{enter(k,x,z,PI);S.x=x;S.z=z;save()},()=>{mode='map'})}
function goTown(x=TOWN[0],z=TOWN[1],ry=PI){mode='trans';W3.gone={};fade(()=>{enter('machi',x,z,ry);S.x=x;S.z=z;save()},()=>{mode='map'})}
// 歩いて いる 時の 道具
function useF(k){if(!(S.du[k]>0))return SE.no();const mx=maxHp();if(k==='ame'||k==='melon'){if(S.hp>=mx){toast('元気は いっぱいだよ');return SE.no()}const n=Math.round(k==='ame'?mx*.45:mx);S.hp=Math.min(mx,S.hp+n);SE.up()}else if(k==='kemuri'){W3.hide=25;SE.pop();toast('しばらく てきに 見つからない')}else if(k==='clover'){if(S.clv)return SE.no();S.clv=1;SE.gold();toast('つぎの 戦いは 2ばい！')}else if(k==='cookie'){S.du[k]--;const up=gainEx(Math.round(LVX(S.lv)*.8));SE.up();toast(up?'レベル '+S.lv+'に なった！':'けいけんが たまった！');save();return}
 else if(k==='fue'){if(M.k==='machi'){toast('ここは もう 町だよ');return SE.no()}S.du[k]--;save();SE.rappa();ov=null;return goTown()}else return SE.no();S.du[k]--;save()}
const gainEx=ex=>{S.ex+=ex;let up=0;while(S.lv<LVM&&S.ex>=LVX(S.lv)){S.ex-=LVX(S.lv);S.lv++;up++}if(up)S.hp=maxHp();return up};
// ---------- 戦い
function encount(o,first){SE.wave(1);mode='trans';stick.on=0;fd={t:0,b:1,mid:()=>startB(o,first),end:null}}
let BS=null;
// 国ごとの 戦いの 場所
const BSET={
machi:[['broc',-5.4,-4.6,1.1,0]],
daidokoro:[['pan',-4.9,-9.6,1.5,.2],['gyunyu',-1.7,-10.4,1.45,.3],['mug',1.8,-9.6,1.7,.5],['gyunyu',4.9,-10.2,1.3,-.3],['cookie',-2.9,-7.4,1.05,1],['cookie',3.5,-7.2,.9,2],['mug',-5.3,-6.2,1.35,2.4],['broc',5.2,-6.2,1.25,2],['broc',-4.7,-3.4,1.1,1],['cookie',4.8,-3.2,.85,.4],['broc',4.7,-.4,1.1,4],['mug',-4.8,.2,1,1.2],['broc',-4.6,3.2,1.1,5],['cookie',4.7,3.1,1,1]],
niwa:[['fensu',-4.6,-10.4,1.5,0],['fensu',0,-10.6,1.5,0],['fensu',4.6,-10.4,1.5,0],['himawari',-4.4,-8.4,1.35,0],['himawari',-2,-8.8,1.1,0],['himawari',2.3,-8.8,1.15,0],['himawari',4.6,-8.3,1.35,0],['hachi',0,-8.2,1.25,0],['tulip',-3.2,-7,1.15,1],['tulip',3.3,-6.9,1.2,2],['ishi',-5,-5.6,1.1,3],['hachi',5.1,-5.4,1.1,0],['tulip',-4.7,-3,1.2,1],['tulip',4.7,-2.6,1.1,2],['ishi',4.8,.2,1,1],['tulip',-4.7,.2,1.2,4],['ishi',-4.7,3.2,.9,2],['tulip',4.6,3.2,1.2,5]],
hon:[['hontate',-4.4,-10,1.45,0],['hontate',0,-10.6,1.4,0],['hontate',4.4,-10,1.5,0],['lampB',-2.4,-8,1.1,0],['pentate',2.4,-8,1.3,0],['enpitsu',-4.6,-6.8,1.25,1],['enpitsu',4.7,-6.6,1.2,2],['keshiB',-4.8,-4,1,.6],['enpitsu',4.7,-3.2,1.15,3],['keshiB',4.8,-.2,1,1.2],['enpitsu',-4.7,-.4,1.1,4],['enpitsu',-4.6,3,1.1,5],['keshiB',4.7,3,.9,.5]],
yane:[['mado',0,-11,1.5,0],['hakoY',-4.8,-9.4,1.4,.2],['hakoY',4.8,-9.4,1.4,-.3],['trunk',-2.9,-7.8,1.15,.3],['tokeiB',3,-7.8,1.2,-.3],['lamp',-4.8,-6,1.25,1],['lamp',4.8,-6,1.25,2],['trunk',4.9,-3,1,-.6],['tokeiB',-4.8,-2.8,1,.5],['lamp',-4.7,.4,1.1,4],['lamp',4.7,.4,1.1,3],['hakoY',-4.9,3.4,.8,.5],['trunk',4.8,3.4,.8,.3]],
ofuro:[['jaguchi',0,-10.4,1.8,0],['oke',-4,-9.6,1.55,0],['shampoo',4.4,-9.8,1.6,0],['shampoo',-5.4,-7.4,1.2,0],['sekken',-2.6,-7.4,1.2,.4],['oke',3.4,-7.4,1.15,0],['sponge',5.2,-5.8,1.2,2],['sponge',-4.8,-4.4,1.2,1],['sekken',4.8,-2.8,1.05,1],['sponge',-4.7,-.8,1.1,3],['sponge',4.7,.6,1.1,4],['sekken',-4.7,2.8,1,.8],['sponge',4.7,3.6,1,5]]};
// まん中の まるい しきもの [ふち, 内がわ, もよう, 星]
const RUG={machi:['#ee6a5a','#fff0c8','#ffd06a','#ee6a5a'],daidokoro:['#e8574a','#fff6e0','#ffc95a','#ee8a7a'],ofuro:['#4aa8dc','#eefaff','#a8def5','#ffb0cc'],niwa:['#5aae52','#fff4c8','#ffd35a','#ff9ac0'],hon:['#8a5ac8','#fff4dc','#d8c0f0','#ffb84a'],yane:['#e8b84a','#5a48a8','#7a66cc','#ffe08a']};
const HATAC=['#ee4a40','#ffc93a','#4a8fe8','#5fc070','#ff8ac0','#a06bd8'];
function arena(k,g0,M0){const[a,b,c,d]=RUG[k]||RUG.machi,fl0=(g,q,y,o={})=>g0.add(g.rotateX(-PI/2),q,{y,z:-.1,...o});fl0(new THREE.CircleGeometry(4.05,56),a,.018);fl0(new THREE.CircleGeometry(3.86,56),b,.022);fl0(new THREE.RingGeometry(2.95,3.12,56),a,.026);for(let i=0;i<24;i++){const q=i/24*TAU,t=new THREE.CircleGeometry(.27,3);fl0(t,i%2?c:d,.027,{x:Math.cos(q)*3.48,z:-.1+Math.sin(q)*3.48,ry:-q})}
 const st=new THREE.Shape();for(let i=0;i<10;i++){const q=-PI/2+i*PI/5,r=i%2?.95:2.1;st[i?'lineTo':'moveTo'](Math.cos(q)*r,-Math.sin(q)*r)}fl0(new THREE.ShapeGeometry(st),c,.028);const s2=new THREE.Shape();for(let i=0;i<10;i++){const q=-PI/2+i*PI/5,r=i%2?.72:1.6;s2[i?'lineTo':'moveTo'](Math.cos(q)*r,-Math.sin(q)*r)}fl0(new THREE.ShapeGeometry(s2),b,.031);
 // 旗の かざり
 for(const[z,h,n]of[[-6.4,3.1,14]]){for(const q of[-1,1])M0.add(G.cy(.07,.09,h,8),'#fff3d0',{x:q*5.5,y:h/2,z}).add(G.sp(.17,10,8),'#ffd23a',{x:q*5.5,y:h+.1,z});for(let i=0;i<=n;i++){const u=i/n,x=-5.5+11*u,y=h-.9*4*u*(1-u)*.8;if(i<n){const u2=(i+1)/n,y2=h-.9*4*u2*(1-u2)*.8;M0.add(G.cy(.022,.022,Math.hypot(11/n,y2-y),4),'#fff3d0',{x:x+5.5/n,y:(y+y2)/2,z,rz:Math.atan2(y2-y,11/n)+PI/2}).add(new THREE.CylinderGeometry(.25,.25,.03,3).rotateX(PI/2).rotateZ(PI),HATAC[i%6],{x:x+5.5/n,y:(y+y2)/2-.17,z:z+.02})}}}
 const rn=mkRng(77+k.length*9),sk=SAKU[k==='machi'||k==='daidokoro'?'hana':k];for(let i=-6;i<6;i+=2)for(let j=-9;j<6;j+=2)if(Math.hypot(i+1,(j+1)*.9)>4.6)sk(M0,i,j,3,rn)}
function battleScene(k){if(BS&&BS.kk===k)return BS;if(BS)for(const q of BS.geos)q.dispose();const th=KS[k],sc=newScene(th),M0=new Mod(),g0=new Mod(),pa=th.pa,yu=th.yu;for(let i=-9;i<9;i++)for(let j=-13;j<11;j++){const p=Math.abs(i+.5)<4.6;g0.add(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),p?pa[pa.length>2?(i&1)+(j&1):(i+j)&1]:yu[((i>>1)+20)%yu.length],{x:i+.5,y:p?.01:0,z:j+.5})}
 for(const[d,x,z,s,ry]of BSET[k]||BSET.machi)DECO[d](sub(M0,x,z,s,ry));arena(k,g0,M0);const fm=new THREE.Mesh(g0.one(),MAT.gn);fm.receiveShadow=true;sc.add(fm);const o=new THREE.Mesh(M0.one(),MAT.toy);o.castShadow=o.receiveShadow=true;sc.add(o);sc.geos=[fm.geometry,o.geometry];sc.pools=mkPools(sc);sunTo(sc,0,-1);sc.sun.shadow.camera.left=-9;sc.sun.shadow.camera.right=9;sc.sun.shadow.camera.updateProjectionMatrix();sc.kk=k;return BS=sc}
function startB(o,first){const sc=battleScene(o.e.th||M.k),G0=gear(),m=maxHp(G0);S.hp=Math.min(S.hp,m);B=new Tatakai({g:o.e.g,t:o.e.t,fr:S.fr,hp:S.hp,mx:m,G:G0,du:S.du,first});B.src=o;B.first=first;const gp=B.gp=new THREE.Group();if(BS.gp)BS.remove(BS.gp);BS.gp=gp;BS.add(gp);B.num=[];B.say=[];B.sk=0;B.stop=0;B.end=0;B.msg=null;B.intro=1.45;B.fx=[];B.kon=0;B.konT=0;B.cut=null;B.cuts=[];B.coi=[];B.coN=0;B.kami=[];B.t9=0;
 for(const k of o.e.g)S.zk[k]=S.zk[k]||0;
 for(const a of B.al){a.g=a.k==='kuma'?mkKuma('k'):mkFr(a.k);if(a.k==='kuma'){B.me=a.g;a.g.s0=1.42}a.g.scale.setScalar(a.g.s0*(B.al.length>14?.92:1));a.g.position.set(a.x,0,a.z);a.g.rotation.y=PI;gp.add(a.g);a.ph=rnd(0,6)}
 B.ring=new THREE.Mesh(new THREE.CircleGeometry(1,40).rotateX(-PI/2),MAT.ring);B.ring.visible=false;gp.add(B.ring);B.obi=new THREE.Mesh(new THREE.PlaneGeometry(2,9.4).rotateX(-PI/2),MAT.ring);B.obi.visible=false;gp.add(B.obi);playSong(B.boss?'boss':'w4');mode='battle';const n=EN[o.e.g[0]].n+(o.e.g.length>1?'たち':'');B.msg=[first>0?'うしろから そーっと… 先手だ！':first<0?'うしろから おそわれた！':n+'が あらわれた！',1.7]}
const kamif=n=>{for(let i=0;i<n&&B.kami.length<140;i++)B.kami.push({x:rnd(0,W3.W),y:rnd(-140,-10),vx:rnd(-30,30),vy:rnd(130,260),r:rnd(0,6),w:rnd(-7,7),c:HATAC[i%6],s:rnd(5,9)})};
// わざの 小さな カット（顔と わざの 名前）
const cutin=(a,n)=>{if(a.k==='kuma'||B.cuts.length>2||B.cuts.some(c=>c.k===a.k)||B.cut&&B.cut.k===a.k)return;B.cuts.push({k:a.k,n})};
function moyou(dt){const P=BS.pools,k=BS.kk,r=q=>Math.random()<dt*q;if(k==='niwa'){if(r(3))P.heart.add({x:rnd(-5,5),y:3.4,z:rnd(-9,3),s:rnd(.3,.5),L:2.4,vy:-1.3,vx:rnd(.2,.9),face:1,vr:rnd(-3,3)})}else if(k==='ofuro'){if(r(4))P.awaP.add({x:rnd(-5,5),y:.1,z:rnd(-10,4),s:rnd(.5,1.2),L:2.4,vy:rnd(.7,1.4),vx:rnd(-.2,.2)})}else if(k==='yane'){if(r(5))P.kira.add({x:rnd(-5,5),y:rnd(1,4),z:rnd(-11,2),s:rnd(.3,.7),L:1.4,vy:.15,face:1,vr:1})}else if(k==='hon'){if(r(3))P.hoshi.add({x:rnd(-5,5),y:rnd(2,4),z:rnd(-10,1),s:rnd(.25,.4),L:2.2,vy:-.7,vx:rnd(-.6,.6),face:1,vr:rnd(-4,4)})}else if(r(3)){const q=pick([[-5.3,1.9,-6.2],[1.8,2.4,-9.6]]);P.moku.add({x:q[0]+rnd(-.2,.2),y:q[1],z:q[2],s:rnd(.5,.9),L:1.6,vy:.9,gr:.8})}}
const say=(p,t,big)=>{if(B.say.length<(B.al.length>8?4:3)&&!B.say.some(q=>q.p===p))B.say.push({p,tx:t,t:0,big})};
const SHOT={ahiru:'mizu',mahou:'kira',awahei:'awaP',heli:'tama',robo:'tama',uchu:'kira',snow:'kira',toride:'tama',teppo:'tama',ninja:'hoshi',taiho:'tama',roke:'hi',daimahou:'kira',yuki:'awaP'};
function battle(dt){const P=BS.pools;let d=B.pick?0:dt;if(B.stop>0){B.stop-=dt;d=d*.08}if(B.intro>0){B.intro-=dt;d=0;if(B.intro<=0)say(B.me,S.fr.length?'いくぞー！':'よーし、やるぞ！',1)}if(d&&!B.over)for(let k=Math.max(1,Math.ceil(d/.034)),i=0;i<k;i++)B.step(d/k);
 const many=B.al.length>9;
 for(const v of B.ev.splice(0)){const e=v.e,a=v.a;if(v.k==='hit'){const big=v.wk||v.cr;if(!many||B.num.length<(big?13:8))B.num.push({x:e.x+(e.d.boss?rnd(-1.5,1.5):rnd(-.35,.35)),y:e.d.boss?rnd(1.4,3.2):1.1,z:e.z,n:v.n+(big?'!':''),t:0,c:v.wk?'#ffd93a':v.cr?'#ff9a4a':'#fff',b:big&&!(many&&!v.cr)});if(!e.d.boss)e.fl=.07;e.sq=.12;P.hoshi.add({x:e.x+(a.x-e.x)*.35,y:(e.d.boss?1.3:.7)+rnd(-.2,.3),z:e.z+(a.z-e.z)*.35,s:big?.85:.5,L:.18,face:1,gr:.5});if(!v.sub&&!a.d.rg&&B.fx.length<9)B.fx.push({x:e.x+rnd(-.2,.2),y:e.d.boss?rnd(.9,2):.65,z:e.z+.35,t:0,r:rnd(-1.2,.4),b:big,s:e.d.boss?1.5:e.mini?.8:1.05});B.kon++;B.konT=1.7;SE.hit();if(Math.random()<.05)say(a,pick(['えいっ！','それー！','やあー！','とりゃー！']))}
  else if(v.k==='tap'){SE.drum();P.wa.add({x:e.x,y:e.d.boss?1.6:.8,z:e.z+.3,L:.3,s:1.1,gr:1,rx:0,face:1})}
  else if(v.k==='shot'){const k=SHOT[S.evo[a.k]||a.k]||'ya',L=Math.max(.12,Math.hypot(e.x-a.x,e.z-a.z)/9);P[k].add({x:a.x,y:a.d.fly?1.7:.9,z:a.z,L,s:k==='kira'?1.3:1.1,vx:(e.x-a.x)/L,vz:(e.z-a.z)/L,vy:e.d.boss?1.2:a.d.fly?-.6/L*.4:.1,ry:Math.atan2(e.x-a.x,e.z-a.z),face:k==='kira'||k==='hoshi'})}
  else if(v.k==='area'){const n=v.r>1.7?9:6,pk={mizu:'mizu',mahou:'kira',hi:'hi'}[a.d.t]||(a.k==='heli'||a.k==='dora'?'hi':'hoshi');for(let i=0;i<n;i++){const q=i/n*TAU;P[pk].add({x:v.x+Math.cos(q)*v.r*.35,y:.5,z:v.z+Math.sin(q)*v.r*.35,s:.9,L:.4,vx:Math.cos(q)*v.r*1.6,vz:Math.sin(q)*v.r*1.6,vy:1.2,g:5,face:pk!=='mizu'&&pk!=='hi'})}cutin(a,v.w.n)}
  else if(v.k==='line'){const l=Math.hypot(e.x-a.x,e.z-a.z)||1,pk=a.d.t==='hi'?'hi':'kira';for(let i=0;i<10;i++)P[pk].add({x:a.x,y:.8,z:a.z,s:.8+i*.06,L:.25+i*.045,vx:(e.x-a.x)/l*15,vz:(e.z-a.z)/l*15,vy:0,face:pk==='kira'});cutin(a,v.w.n)}
  else if(v.k==='stun'){for(let i=0;i<5;i++)P[a.k==='awahei'?'awaP':'kira'].add({x:e.x+rnd(-.4,.4),y:.5+rnd(0,.6),z:e.z+rnd(-.3,.3),s:1.1,L:.8,vy:.5,face:1});cutin(a,v.w.n)}
  else if(v.k==='pull'){SE.wob();cutin(a,v.w.n)}else if(v.k==='dice')B.num.push({x:a.x,y:1.9,z:a.z,n:v.n+(v.n===6?'！':''),t:0,c:v.n===6?'#ffe45a':'#fff',b:1})
  else if(v.k==='buff'){cutin(a,a.d.w.n);for(let i=0;i<8;i++)P[i%2?'kira':'heart'].add({x:rnd(-3,3),y:1.2,z:rnd(0,3),s:.8,L:.8,vy:1,face:1})}
  else if(v.k==='guardup'){say(a,'ラララ〜♪');for(const q of B.al)P.wa.add({x:q.x,y:.2,z:q.z,L:.6,s:.9,gr:.8,rx:PI/2,ry:0})}
  else if(v.k==='magic')say(a,['ピタッと とまれ！','元気 いっぱい！','ふしぎな 花！','コインの まほう！'][v.r])
  else if(v.k==='heal'){P.wa.add({x:a.x,y:1.3,z:a.z,L:.5,s:.8,gr:2,ry:0});B.num.push({x:a.x,y:1.6,z:a.z,n:'+'+v.n,t:0,c:'#8dffb0'});if(gate('hl',900))SE.up2()}
  else if(v.k==='hurt'){B.num.push({x:v.x+rnd(-.2,.2),y:1.2,z:v.z,n:v.n,t:0,c:v.g?'#a8d8ff':'#ff8a7a',b:v.n>B.mx*.09});B.sk=Math.max(B.sk,Math.min(.35,v.n/B.mx*1.6));B.hf=.25}
  else if(v.k==='eatk'){if(e.d.rg){const L=Math.max(.12,Math.hypot(e.x-a.x,e.z-a.z)/10);P.tama.add({x:e.x,y:.8,z:e.z,L,s:1,vx:(a.x-e.x)/L,vz:(a.z-e.z)/L})}else SE.drum()}
  else if(v.k==='cast'){B.msg=[e.d.n+'：'+v.b.n+'！',e.cast+.2,1];SE.wob()}
  else if(v.k==='big'){B.sk=.5;SE.boom(2);const all=v.R>9&&v.b.k!=='sen',pk=e.d.src==='sentaku'||e.k==='awa'?'awaP':'moku',n=all?22:10;for(let i=0;i<n;i++){const q=i/n*TAU,r=all?rnd(.5,3.6):rnd(.6,1.7);P[i%2?pk:'moku'].add(all?{x:Math.cos(q)*r,y:rnd(.3,1.6),z:.6+Math.sin(q)*r*.8,s:rnd(1,2),L:rnd(.6,1),vy:1,gr:.8}:v.b.k==='sen'?{x:e.tx+rnd(-.7,.7),y:.25,z:-3.6+i*.8,s:1.1,L:.55,vz:rnd(-1,1),vy:.6}:{x:e.tx+Math.cos(q)*r*.6,y:.25,z:e.tz+Math.sin(q)*r*.6,s:1,L:.55,vx:Math.cos(q)*3,vz:Math.sin(q)*3,vy:.6})}if(v.duck&&!v.ok)say(B.al.find(a=>a.k==='ahiru')||B.me,'水で さますよ！');if(!v.ok)say(pick(B.al),pick(v.b.k==='nemu'?['ふわ〜…','前が 見えない〜','ねむく なっちゃう…']:['あちちっ！','うわわ〜','いたた…']))}
  else if(v.k==='nice'){B.nice=1.3;B.stop=.12;SE.gold();say(B.me,'いまだ！',1)}else if(v.k==='tapeok'){say(B.me,'テープで ふせいだ！',1);SE.gold()}else if(v.k==='li'){B.msg=['まだまだ！ みんな ふんばった！',2];SE.up()}
  else if(v.k==='die'){e.dt=.001;if(e.mini)SE.pop();else SE.die(e.id);{const[X,Y]=W3.scr(e.x,.7,e.z),n=e.d.boss?22:e.mini?1:5;for(let i=0;i<n;i++)B.coi.push({x:X,y:Y,vx:rnd(-90,90)*(e.d.boss?2:1),vy:rnd(-330,-170),t:-rnd(0,.12)})}for(let i=0;i<8;i++)P[i%2?'moku':'kira'].add({x:e.x,y:.6,z:e.z,s:rnd(.6,1.1),L:.6,vx:rnd(-2,2),vz:rnd(-2,2),vy:rnd(1,3),g:4,face:i%2===0});if(e.d.boss){B.stop=1;SE.bossdie()}}
  else if(v.k==='rush'){B.big={s:'とつげき！',t:0};say(B.me,'とつげきー！',1);SE.rappa();for(const a of B.al)if(Math.random()<.22)say(a,pick(['わー！','いくぞー！','それー！','おー！']));for(const a of B.al)P.moku.add({x:a.x,y:.15,z:a.z+.3,s:.8,L:.5,vz:1.5,vy:.4})}
  else if(v.k==='guard'){say(B.me,'ふせげー！',1);SE.punch(0)}else if(v.k==='run'){say(B.me,'にげろ〜！',1);SE.pop()}else if(v.k==='healB'){SE.up();B.num.push({x:0,y:1.5,z:2,n:'+'+v.n,t:0,c:'#8dffb0',b:1})}
  else if(v.k==='use'){if(v.i==='kosho'){B.msg=['ハ…ハックション！',1.6];SE.pop();for(let i=0;i<12;i++)P.moku.add({x:rnd(-3,3),y:.8,z:rnd(-3.5,-.5),s:.7,L:.8,vy:.5})}else if(v.i==='hanabi'){SE.boom(1);for(let i=0;i<20;i++)P[i%2?'hoshi':'kira'].add({x:rnd(-3,3),y:rnd(.5,1.6),z:rnd(-3.5,-.5),s:1.1,L:rnd(.4,.9),vy:1.5,g:3,face:1})}else if(v.i!=='ame'&&v.i!=='melon'){SE.up();say(B.me,{ramune:'シュワッ！',hachi:'あまーい！ 力が 出る！',tape:'ペタペタ… よし！'}[v.i],1)}}
  else if(v.k==='msg')B.msg=[v.tx,2];else if(v.k==='win'){B.end=B.boss?2.6:1.9;kamif(B.boss?90:46);SE.win();playSong('');say(B.me,'やったー！',1);for(const a of B.al)if(Math.random()<.3)say(a,pick(['わーい！','かった！','ばんざーい！']))}else if(v.k==='lose'){B.end=1.8;SE.lose();playSong('')}else if(v.k==='ran')B.end=.25}
 // 見た目
 moyou(dt);if(B.konT>0&&(B.konT-=dt)<=0)B.kon=0;if(!B.cut&&B.cuts.length)B.cut={...B.cuts.shift(),t:0};if(B.cut&&(B.cut.t+=dt)>.95)B.cut=null;if(B.big&&(B.big.t+=dt)>1)B.big=null;for(const f of B.fx)f.t+=dt;B.fx=B.fx.filter(f=>f.t<.2);
 for(const c of B.coi){c.t+=dt;if(c.t<0)continue;if(c.t<.45){c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=900*dt}else{const u=Math.min(1,dt*9);c.x=lerp(c.x,24,u);c.y=lerp(c.y,ST+101,u);if(c.t>.95){c.d=1;B.coP=.18;if(gate('coi',70))SE.tap()}}}B.coi=B.coi.filter(c=>!c.d);B.coP=Math.max(0,(B.coP||0)-dt);B.coN=lerp(B.coN,B.cos,Math.min(1,dt*3));{const a=B.atk(),d=B.def(),k=Math.min(1,dt*12);B.aN=lerp(B.aN||a,a,k);B.dN=lerp(B.dN||d,d,k)}for(const k of B.kami){k.x+=(k.vx+30*Math.sin(TT*3+k.r))*dt;k.y+=k.vy*dt;k.r+=k.w*dt}B.kami=B.kami.filter(k=>k.y<W3.H);if(B.over==='win'&&Math.random()<dt*22)kamif(1);
 for(const a of B.al){const g0=a.g;let y=a.d.fly?.7+.1*Math.sin(TT*4):0,rx=0;a.ph+=dt*13;if(a.at>0&&a.d.ro!=='h'){const u=1-a.at/.32;y+=Math.sin(u*PI)*(a.d.ro==='n'?.75:.25);rx=a.d.ro==='n'?-.3+u*.7:0}const kk=a.k==='kuma'?26:18;if(B.intro>.2){const u=(B.intro-.2)/1.25;g0.position.x=a.x;g0.position.z=a.z+7.5*u*(1+.25*Math.sin(a.x*9+a.z*5));a.mv=1}else{g0.position.x=lerp(g0.position.x,a.x,Math.min(1,dt*kk));g0.position.z=lerp(g0.position.z,a.z,Math.min(1,dt*kk))}g0.rotation.y=turn(g0.rotation.y,a.ry,dt*12);hop(g0,a.ph,a.mv?1:.12,1);anim(g0,a.k);
  if(B.over==='win'){y+=Math.abs(Math.sin(TT*7+a.ph))*.5;g0.rotation.y=turn(g0.rotation.y,.1,dt*8)}else if(B.over==='lose'||a.st>0){g0.b.rotation.z=.35*Math.sin(TT*9+a.ph);if(Math.random()<dt*2)P.kirap.add({x:a.x,y:1.6,z:a.z,s:.8,L:.6,face:1,vr:4,vy:.3})}g0.b.position.y+=y;g0.b.rotation.x=rx;g0.b.scale.setScalar(1);if(B.guard>0)g0.b.scale.y=.9}
 for(const e of B.en){if(!e.g){e.g=mkEn(e.k);e.g.position.set(e.x,0,e.z);B.gp.add(e.g);e.ph=rnd(0,6);if(e.pop>0||B.t>0)for(let i=0;i<5;i++)P.moku.add({x:e.x+rnd(-.4,.4),y:.4,z:e.z,s:1,L:.5,vy:1})}const g0=e.g,s=g0.s0*(e.mini?.62:1);e.ph+=dt*11;
  if(e.dead){e.dt+=dt;if(e.d.boss){g0.b.rotation.z=.1*Math.sin(TT*16)*Math.max(0,1-e.dt);g0.scale.setScalar(s);continue}const u=e.dt/.45;if(u>=1){g0.visible=false;continue}g0.position.y=Math.sin(u*PI)*1.1;g0.rotation.y+=dt*16;g0.scale.setScalar(s*(1-u*.8));continue}
  g0.position.x=lerp(g0.position.x,e.x,Math.min(1,dt*16));g0.position.z=lerp(g0.position.z,e.z,Math.min(1,dt*16));g0.rotation.y=turn(g0.rotation.y,e.ry,dt*9);hop(g0,e.ph,e.mv?1:.15,1);let y=e.d.fly?.2+.08*Math.sin(TT*5+e.ph*.1):0;if(B.intro>0&&B.t===0){const q=Math.max(0,B.intro-.42-e.id*.03);y+=q*q*9;if(q===0&&!e.dn){e.dn=1;if(!e.mini||e.id%2)for(let i=0;i<(e.d.boss?16:5);i++){const a=rnd(0,TAU),r=e.d.boss?1.5:.4;P.moku.add({x:e.x+Math.cos(a)*r,y:.2,z:e.z+Math.sin(a)*r*.7,vx:Math.cos(a)*2,vz:Math.sin(a)*1.4,s:e.d.boss?1.5:.8,L:.5})}if(e.d.boss){B.sk=.5;SE.boom(2)}else if(e.id===0)SE.punch(0)}}if(e.at>0){const u=1-e.at/.32;y+=Math.sin(Math.min(1,u)*PI)*.45}
  if(e.cast>0){const u=1-e.cast/e.ct;if(e.d.boss){g0.b.position.x=.05*Math.sin(TT*50);g0.b.scale.setScalar(1+.08*u);if(e.c.k==='all'&&e.d.src==='sentaku')g0.b.rotation.z=.12*Math.sin(TT*24);if(Math.random()<dt*26)P[e.d.src==='sentaku'?'awaP':'moku'].add({x:e.x+rnd(-1,1),y:2.7,z:e.z+.2,s:rnd(.6,1.3),L:.8,vy:2,gr:1})}else if(e.c.k==='don')y=u<.75?.12*Math.abs(Math.sin(TT*22)):(u-.75)*8;else{g0.b.scale.setScalar(1+.25*u);g0.b.position.x=.04*Math.sin(TT*50)}}else{g0.b.position.x=0;g0.b.scale.setScalar(1);if(e.d.boss)g0.b.rotation.z=.04*Math.sin(TT*3.2)}
  if(e.st>0){g0.b.rotation.z=.2*Math.sin(TT*10);if(Math.random()<dt*7)P.kira.add({x:e.x+rnd(-.5,.5)*(e.d.boss?2:1),y:e.d.boss?3.2:1.3,z:e.z,s:.9,L:.6,face:1,vr:5})}g0.b.position.y+=y;if(g0.P.lid)g0.P.lid.position.y=g0.P.lid.y0+(e.cast>0?.32:.06)*Math.abs(Math.sin(TT*(e.cast>0?18:6)));g0.scale.setScalar(s);e.fl=Math.max(0,(e.fl||0)-dt);flash(g0,e.fl>0);e.sq=Math.max(0,(e.sq||0)-dt);if(e.sq>0&&!(e.cast>0))g0.b.scale.set(1+e.sq*.7,1-e.sq*.8,1+e.sq*.7)}
 const c=B.en.find(e=>!e.dead&&(e.cast>0||e.rn>0));B.ring.visible=!!c&&c.c.k!=='sen';B.obi.visible=!!c&&c.c.k==='sen';if(c){const all=c.c.k==='all'||c.c.k==='ren',u=c.rn>0?1:1-c.cast/c.ct,R=c.c.R||1.75;B.ring.position.set(all?0:c.tx,.04,all?1.2:c.tz);B.ring.scale.set(all?4.4:R,1,all?3.3:R);B.obi.position.set(c.tx,.04,0);B.obi.scale.x=c.c.W||.95;MAT.ring.opacity=.16+.3*u*(.6+.4*Math.sin(TT*(8+u*20)))}
 if(B.runT>0)B.me.position.z+=dt*4;
 for(const n of B.num)n.t+=dt;B.num=B.num.filter(n=>n.t<.8);for(const q of B.say)q.t+=dt;B.say=B.say.filter(q=>q.t<1.3);B.sk=Math.max(0,B.sk-dt);B.hf=Math.max(0,(B.hf||0)-dt);B.nice=Math.max(0,(B.nice||0)-dt);if(B.msg){B.msg[1]-=dt;if(B.msg[1]<=0)B.msg=null}
 const sh=B.sk>0?B.sk*.35:0,n=B.al.length,w=((n<4&&!B.boss?5.9:n<13?7:8.3)+(B.boss?.9:0))*(S.bz||1)*(B.rush>0?.95:1);B.cw=lerp(B.cw||w*1.12,w,Math.min(1,dt*(PIN?14:4)));W3.look(rnd(-1,1)*sh,-.75+rnd(-1,1)*sh,B.cw,.6+clamp((874-W3.H)/184)*1.05,B.boss?.92:.96);for(const k in P)P[k].up(dt);
 if(B.end>0){B.end-=dt;if(B.end<=0)endB()}}
function endB(){const o=B.src,r=B.over;S.hp=Math.max(1,Math.round(B.hp));B.pick=0;for(const k of B.kl||[])S.zk[k]=(S.zk[k]||0)+1;
 if(r==='run'){fd={t:0,mid:()=>{backMap();o.sl=2.6;W3.safe=2.2},end:null};return}
 const G0=gear(),win=r==='win',cl=win&&S.clv?2:1;let co=win?Math.round(B.cos*(1+G0.m+B.P.co)*cl):0,ex=B.exs||0;if(!win&&B.boss)ex+=LVX(B.T.lv)*.5*(1-B.en[0].hp/B.en[0].mx);const lz=S.lv-B.T.t;ex=Math.round(ex*(1+G0.ex)*cl*(lz>3?.6:1));if(win)S.clv=0;S.co+=co;
 const lv0=S.lv,h0=maxHp(),p0=Math.round(pow()),d0=Math.round(dfn()),up=gainEx(ex);if(!up&&G0.rc&&win)S.hp=Math.min(h0,S.hp+Math.round(h0*G0.rc));let dr=null;if(win&&!B.boss&&Math.random()<.14){dr=pick(['ame','ame','ramune','kosho','kemuri',...(nClr()?['hanabi','tape']:[]),...(nClr()>1?['melon','hachi']:[])]);S.du[dr]=(S.du[dr]||0)+1;S.ds[dr]=1}
 mode='result';ov={t:0,r,ex,co,up,lv0,h0,h1:maxHp(),p0,p1:Math.round(pow()),d0,d1:Math.round(dfn()),dr,boss:B.boss,cl};if(win){fl.w1=(fl.w1||0)+1;if(o.e.once)fl[o.e.once]=1;S.wins=(S.wins||0)+1}else{S.hp=maxHp();S.map='machi';S.x=8.6;S.z=20.6;S.los=(S.los||0)+1}save();if(up)SE.rare(2)}
const backMap=()=>{W3.sc=M.sc;mode='map';B=null;playSong(M.song);refresh();S.x=W3.px;S.z=W3.pz;save()};
function afterResult(){const r=ov.r,o=B.src,bs=ov.boss;SE.tap();mode='trans';fd={t:0,mid:()=>{if(r==='win'){W3.gone=W3.gone||{};W3.gone[o.e.id]=1;backMap();if(W3.ents.includes(o))delEnt(o);W3.safe=1.2;if(o.e.om!==undefined)omoiWin(o.e.om);else if(bs)bossEnd(M.k);else if(o.e.once&&o.e.once[0]==='g'&&FR[o.e.once.slice(2)])toast(FR[o.e.once.slice(2)].n+'に 話しかけよう')}
  else{B=null;W3.gone={};enter('machi',8.6,20.6,-1.2);talk('マトリョさん',['あら、目が さめた？ みんなで はこんで きたのよ。',S.los<2?'レベルも 物も そのままよ。ゆっくり やすんで、また いっておいで。':pick(['「ふせげ」は 赤い 印が 出た 時が ねらい目よ。','お店で そうびを そろえるのも いいわね。','道具は 1回の 戦いで 2つまで つかえるのよ。','「みんな」で 仲間を おすと、とくいな ことが わかるわ。'])],{k:'matryo',mk:npcMk('matryo')},()=>{mode='map'})}},end:null}}
function bossEnd(k){const b=BOSS[k];mode='trans';setTimeout2(.5,()=>talk('',b.e,null,()=>{S.du.medal=(S.du.medal||0)+1;S.ds.medal=1;save();if(k==='yane')return parade();mode='trans';fade(()=>{enter('machi',15,17.4,0);S.x=15;S.z=17.4;save()},()=>{mode='clear';ov={t:0,k};SE.win()})}))}
// ---------- 思い出の 戦い
const OMO=['pot','sentaku','zou','wani','moya'];
function omoiGo(i){ov=null;encount({e:{id:'omoi',g:[OMO[i]],t:31+i,om:i,th:KUNI[i]},r:0},0)}
function omoiWin(i){const f=!fl['om_'+i];fl['om_'+i]=1;if(f){give({du:'cookie',n:2});give({du:'medal',n:1})}else S.co+=300;save();toast(f?'けいけんクッキー 2まいと メダルを もらった！':'おまけの コイン 300まい！')}
// ---------- おしまい：大パレード
const PTX=['やねうらから、行列が 帰って きました。','ひとりで はじまった 行列。','いまは、だれにも かぞえられないくらい。','ポットは お茶を くばり、','せんたくきは みんなの 服を ピカピカに。','ゾウの じょうろは 虹を かけて、','ホチキスワニは かざりを カチカチ。','オルゴールが、とぎれて いた 曲の つづきを ひきました。','いちばん 先頭は、クマの 隊長。','いちばん うしろは、はじめの 隊長。','「いい 行列だ」と、ハジメ隊長が わらいました。','まいごは、もう ひとりも いません。'];
function parade(){mode='trans';fade(()=>{enter('machi',23.5,13,0);for(const o of[...W3.ents])if(o.k==='npc'&&!['bikkuri','gacha','matryo'].includes(o.e.id))delEnt(o);const ad=(k,mk,s)=>{const g=mk();g.s0=s;g.scale.setScalar(s);W3.grp.add(g);W3.fol.push({k,g,ph:W3.fol.length*1.3,np:1})};ad('potN',npcMk('potN'),.62);ad('sentakuN',npcMk('sentakuN'),.6);ad('zouN',npcMk('zouN'),.6);ad('waniN',npcMk('waniN'),.6);ad('tsumiki',npcMk('tsumiki'),1.3);ad('orugoru',npcMk('orugoru'),1.1);ad('hajime',npcMk('hajime'),1.3);W3.th=0;W3.trail=[];const pt=a=>[15+8.4*Math.cos(a),13.4+6.4*Math.sin(a)];for(let i=0;i<400;i++){const a=-i*.0122,[x,z]=pt(a);W3.trail.push([x,z,Math.atan2(-Math.sin(a)*8.4,Math.cos(a)*6.4)])}W3.pt=pt;W3.say=[];W3.band=null;step0();playSong('w8')},()=>{mode='parade';ov={t:0,i:0,t1:0}})}
function parading(dt){W3.th+=dt*.27;const a=W3.th,[x,z]=W3.pt(a);W3.px=x;W3.pz=z;W3.ry=Math.atan2(-Math.sin(a)*8.4,Math.cos(a)*6.4);W3.me.position.set(x,0,z);W3.me.rotation.y=W3.ry;W3.wk+=dt*11;W3.mv=1;hop(W3.me,W3.wk,1,1);const t=W3.trail[0];if(Math.hypot(x-t[0],z-t[1])>.09){W3.trail.unshift([x,z,W3.ry]);if(W3.trail.length>420)W3.trail.pop()}
 const P=W3.sc.pools;if(Math.random()<dt*14)P[pick(['kira','heart','hoshi','kira'])].add({x:rnd(4,26),y:rnd(4,6),z:rnd(5,24),s:rnd(.5,1),L:rnd(1.6,2.6),vy:-1.8,vx:rnd(-.5,.5),face:1,vr:rnd(-3,3)});if(Math.random()<dt*1.1&&W3.fol.length&&W3.say.length<4){const f=pick(W3.fol);if(!W3.say.some(q=>q.f===f))W3.say.push({f,tx:pick(['わーい！','ただいま〜！','パレードだ！','ワイワイ！','ガヤガヤ！','わっしょい！','おかえり〜！']),t:0})}
 const sm=q=>{q=clamp(q);return q*q*(3-2*q)},T=ov.t,far=sm((T-1.5)/5)*(1-sm((T-17)/3))+sm((T-38)/4),q=W3.trail[Math.min(W3.trail.length-1,Math.max(0,Math.round(lerp(fIdx(W3.fol.length-1),0,clamp((T-19)/18)))))],c=T<17?[x,z]:q;W3.cx=lerp(c[0],15,far);W3.cz=lerp(c[1],14.4,far);W3.look(W3.cx,W3.cz,lerp(8.6,18.4,far),.2);sunTo(W3.sc,W3.cx,W3.cz);ov.t1+=dt;if(ov.t1>4.2)nextP()}
function nextP(){ov.t1=0;if(++ov.i>=PTX.length){fl.end=1;if(!S.fr.includes('hajime'))S.fr.push('hajime');S.hp=maxHp();mode='trans';SE.win();fade(()=>{enter('machi',15,17.4,0);S.x=15;S.z=17.4;save()},()=>{mode='owari';ov={t:0}})}}
function owariEnd(){const r=give({wp:'w15'});save();mode='get';ov={t:0,...r,h:'ハジメ隊長から もらった！'};SE.rare(3)}
// ---------- ガチャ・お店・しんか
const pool=()=>Object.keys(IT).filter(itOpen);
function draw(){if(S.co<GP||ov.r)return SE.no();S.co-=GP;const q=Math.random(),r=S.pity>=9?2:q<.06?3:q<.32?2:1,L=pool().filter(k=>IT[k].r===r||(S.pity>=9&&IT[k].r>=2)),k=pick(L);S.pity=IT[k].r>=2?0:(S.pity||0)+1;const had=addIt(k);S.gn=(S.gn||0)+1;save();ov.r={k,had,t:0};SE.knob();setTimeout2(.9,()=>SE.rare(IT[k].r))}
const shopL=t=>t<2?Object.keys(t?AR:WP).filter(k=>{const o=(t?AR:WP)[k];return o.co&&o.g<=nClr()}).slice(-8):Object.keys(DG).filter(k=>DG[k].co&&DG[k].g<=nClr());
function buy(t,k){const o=t===2?DG[k]:(t?AR:WP)[k];if(t<2&&(t?S.ar:S.wp).includes(k)){equip(t,k);SE.drop();return}if(S.co<o.co)return SE.no();S.co-=o.co;SE.coin();if(t===2){S.du[k]=(S.du[k]||0)+1;S.ds[k]=1}else{const r=getEq(k);toast(r.s[0]+'を かった！ '+r.s[1]);kiseru(W3.me)}save()}
function evolve(b,k){if(S.evo[b]===k)return;if(!S.evo[b]){if(!(S.du.medal>0))return SE.no();S.du.medal--}S.evo[b]=k;S.hp=Math.min(S.hp,maxHp());save();mkFol();SE.rare(3);ov.ef=TT;toast(EVO[k].n+'に なった！')}
// ---------- 毎コマ
function koma(dt){TT+=dt;if(mode!=='map')noTap=TT+.4;if(mode!=='map'&&mode!=='battle'){PT.clear();PIN=null;}S&&mode!=='title'&&(S.t+=dt);if(songL)songL.update();for(const q of later.splice(0)){q.t-=dt;if(q.t<=0)q.f();else later.push(q)}if(ov)ov.t+=dt;if(ov&&ov.r&&ov.r.k)ov.r.t+=dt;if(toastQ[0]&&(toastQ[0].t+=dt)>2.2)toastQ.shift();
 if(fd){fd.t+=dt;const h=.42;if(fd.mid&&fd.t>=h){const m=fd.mid;fd.mid=null;if(mode==='trans')mode='map';m()}if(fd&&fd.t>=h*2){const e=fd.end;fd=null;if(e)e()}}
 if(B&&(mode==='battle'||mode==='result')&&BS){battle(dt)}
 else if(M){const go=mode==='map'&&!fd;if(W3.hako)hakoStep(dt);if(mode==='parade')parading(dt);else if(W3.jmp)jumping(dt);else if(go)walk(dt);else W3.mv=lerp(W3.mv||0,0,Math.min(1,dt*8)),hop(W3.me,W3.wk,W3.mv,1);follow(dt);if(go)foes(dt);if(mode!=='battle'){for(const o of W3.ents)if(o.an){o.an=Math.min(1,o.an+dt*2.4);o.g.P.futa.rotation.x=-1.9*eB(o.an)}if(mode!=='parade')camTo(Math.min(1,dt*7));for(const k in W3.sc.pools)W3.sc.pools[k].up(dt)}
  if(go&&mode==='map'){for(const e of M.exits)for(const[c,r]of e.c)if(Math.floor(W3.px/2)===c&&Math.floor(W3.pz/2)===r&&W3.pz>r*2+.5){if(e.to==='kuni'){W3.pz-=1;W3.ry=0;stick.on=0;stick.id=null;if(!fl.start){talk('クマ隊長',['その前に、ツミキの 話を 聞いて みよう。'],faceOf('kuma'),()=>{mode='map'})}else{openM('kuni');SE.tap()}}else{SE.wave(0);goTown(15,24.4,PI)}return}
   W3.sayT-=dt;if(W3.sayT<0&&W3.fol.length){const n=W3.fol.length;W3.sayT=rnd(2.6,5)*(n>8?.75:1);const f=pick(W3.fol.slice(0,14));if(!W3.say.some(q=>q.f===f)&&W3.say.length<3)W3.say.push({f,tx:Math.random()<.25&&KUTI[M.k]?pick(KUTI[M.k]):pick(FR[f.k].say),t:0})}W3.sv=(W3.sv||0)+dt;if(W3.sv>4){W3.sv=0;S.x=W3.px;S.z=W3.pz;save()}}
  for(const q of W3.say)q.t+=dt;W3.say=W3.say.filter(q=>q.t<2.4);if(W3.band&&(W3.band[1]-=dt)<0)W3.band=null}
 HIT=[];if(M||mode==='title'){W3.R.render(B&&(mode==='battle'||mode==='result')?BS:W3.sc,W3.cam);ui()}}
const eB=t=>{t=clamp(t)-1;return 1+2.7*t*t*t+1.7*t*t};
const KUTI={machi:['ただいま〜！','おうちが いちばん！','ガチャ まわそうよ！'],daidokoro:['いい におい〜','ここ、すべすべ する！','つまみぐい しちゃダメ？'],ofuro:['ぬれちゃった〜','あったか〜い','あわあわ！','つるっ！ …セーフ'],niwa:['お日さま ぽかぽか〜','お花の いい におい！','アリさん こんにちは！','おべんとうに しようよ'],hon:['この 本、よんで〜！','しーっ、本だなでは 小声で','ピョーン！ もう 1回！','つづきが 気に なる…'],yane:['まっくらで ドキドキ…','星が きれい〜','手、つないでて いい？','ほこりで くしゃみが… ハックション！']};
// ---------- 指
// 短く さわる＝話す・しらべる、なぞる＝歩く、2本の 指＝大きさ
const PT=new Map(),TAP=10;let PIN=null,noTap=0;
const pinD=()=>{const[a,b]=[...PT.values()];return Math.max(20,Math.hypot(a.x-b.x,a.y-b.y))};
function down(x,y,id){au.init();for(let i=HIT.length-1;i>=0;i--){const h=HIT[i];if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h){HIT=[];h.f();return}}
 const bt=mode==='battle'&&B&&!B.pick;if((mode==='map'||bt)&&!fd){PT.set(id,{x,y});if(PT.size>2)PT.delete([...PT.keys()][0]);
  if(PT.size===2&&!PIN&&(bt||!stick.on||!stick.mv||TT-stick.t<.35)){stick.id=null;stick.on=0;PIN={d:pinD(),w:bt?S.bz||1:vw(),b:bt};return}}
 if(PIN)return;if(bt){if(B.intro<=0){const p=W3.un2(x,y,.6);if(p&&B.tapAt(p[0],p[1]))B.t9++}return}
 if(mode==='map'&&!fd&&stick.id===null){stick.id=id;stick.on=1;stick.mv=0;stick.t=TT;stick.x=stick.x0=x;stick.y=stick.y0=y;stick.dx=stick.dy=0}}
function move(x,y,id){const q=PT.get(id);if(q){q.x=x;q.y=y}if(PIN){if(PT.size===2){const k=PIN.d/pinD();if(PIN.b)S.bz=clamp(PIN.w*k,.8,1.35);else S.vw=clamp(PIN.w*k,VMN,VMX);S.zt=1}return}
 if(id!==stick.id)return;let dx=x-stick.x,dy=y-stick.y,l=Math.hypot(dx,dy);if(!stick.mv){if(l<TAP)return;stick.mv=1}const R=46;if(l>R){stick.x+=dx/l*(l-R);stick.y+=dy/l*(l-R);dx*=R/l;dy*=R/l}stick.dx=dx/R;stick.dy=dy/R}
function up(id,cancel){PT.delete(id);if(PIN){if(PT.size===0){PIN=null;save()}return}if(id!==stick.id)return;const t=!stick.mv&&TT-stick.t<.45&&stick.on&&!cancel;stick.id=null;stick.on=0;if(t&&mode==='map'&&!fd){if(TT<noTap){noTap=TT+.45;return}const o=near(2.35);if(o){fl.tp=1;act(o)}else{const p=W3.un2(stick.x0,stick.y0,0);if(p)W3.sc.pools.wa.add({x:p[0],y:.08,z:p[1],L:.35,s:.7,gr:1,rx:PI/2,ry:0})}}}
const front=()=>{const f=HIT.main;HIT=[];if(f)f()};
