// ゲームの 流れ。mode：title map talk battle result menu gacha mise get end
'use strict';
const VER='おためし 0.1',KEY='omocha-rpg-trial1';
let S,fl,mode='title',TT=0,M=null,B=null,ov=null;
const fresh=()=>({v:1,lv:1,ex:0,co:80,ame:2,fr:[...START],it:{},eq:[null,null,null],fl:{},map:'machi',x:13,z:21,hp:0,mu:0,t:0});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const load=()=>{let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}S=fresh();if(o&&o.v===1&&MAPS[o.map]){Object.assign(S,o);S.fr=S.fr.filter(k=>FR[k]);for(const k in S.it)if(!IT[k])delete S.it[k];else S.it[k]=Math.min(PMAX,S.it[k]);const q=cellAt(MAPS[S.map],S.x,S.z);if(!(S.x>0)||SOLID.includes(q)){S.map='machi';S.x=13;S.z=21}S.eq=S.eq.map(k=>k&&S.it[k]?k:null)}else S.hp=0;fl=S.fl;if(!S.hp||S.hp>maxHp())S.hp=maxHp();return!!o};
const seq=[];// 1つずつ 見せる 物の 列
// ---------- 地図に 入る
function enter(k,x,z,ry,ttl){const m=MAPS[k];M=m;if(!ttl)S.map=k;if(!m.sc)buildMap(m);const sc=W3.sc=m.sc;if(W3.grp)W3.grp.parent&&W3.grp.parent.remove(W3.grp);const gp=W3.grp=new THREE.Group();sc.add(gp);
 W3.px=x;W3.pz=z;W3.ry=ry;W3.me=mkKuma('n');gp.add(W3.me);W3.me.scale.setScalar(1.42);W3.trail=[];for(let i=0;i<170;i++)W3.trail.push([x-Math.sin(ry)*i*.09,z-Math.cos(ry)*i*.09,ry]);mkFol();
 W3.ents=[];for(const e of EV[k])addEnt(e);W3.safe=1.2;W3.band=[m.name,2.6];playSong(m.song);W3.say=null;W3.sayT=2.5;mini();step0()}
const mkFol=()=>{if(W3.fol)for(const f of W3.fol)W3.grp.remove(f.g);W3.fol=S.fr.map((k,i)=>{const g=mkFr(k);g.scale.setScalar(g.s0);W3.grp.add(g);return{k,g,ph:i*1.3}})};
function addEnt(e){if(e.when&&!e.when())return;if(e.k==='en'&&e.once&&fl[e.once])return;const o={e,x:e.at[0]*2,z:e.at[1]*2,ry:e.ry||0,k:e.k,r:e.r||(e.k==='box'?.6:.45),t:rnd(0,6)};let g0;
 if(e.k==='npc'){g0=SMD[e.m]?mkFr(e.m):mkToy('n_'+e.m,MD(e.m));o.s=e.s||(e.m==='kanban'?1:e.m==='gachaki'?1.15:SMD[e.m]?1.2:1.4)}
 else if(e.k==='box'){g0=mkToy('hako'+(e.gold?1:0),m=>{DECO.hako(m);m.part('futa',0,.62,-.38);DECO.futa(e.gold?'#ffb52e':'#ee4f5a')(m)});o.s=.92;o.open=!!fl[e.id];if(o.open)g0.P.futa.rotation.x=-1.9}
 else if(e.k==='cupD'){g0=mkToy('cupD',DECO.cupD);o.s=1;o.r=.9}
 else if(e.k==='en'){const q=e.g[0];g0=mkEn(q);o.s=g0.s0*(e.big?1.12:1.45);o.r=e.big?1.7:.55;o.hx=o.x;o.hz=o.z;o.st='idle';o.w=rnd(0,2);o.dx=0;o.dz=0;if(e.stay)o.stay=1}
 o.g=g0;g0.scale.setScalar(o.s);g0.position.set(o.x,0,o.z);g0.rotation.y=o.ry;W3.grp.add(g0);W3.ents.push(o);return o}
const delEnt=o=>{W3.grp.remove(o.g);W3.ents.splice(W3.ents.indexOf(o),1)};
const refresh=()=>{for(const o of[...W3.ents])if(o.e.when&&!o.e.when())delEnt(o);for(const e of EV[M.k])if(e.when&&e.when()&&!W3.ents.some(o=>o.e===e))addEnt(e);mini()};
// ---------- あたり
const solidAt=(x,z)=>SOLID.includes(cellAt(M,x,z));
const blocked=(x,z,r,self)=>{for(const[a,b]of[[r,0],[-r,0],[0,r],[0,-r],[r*.7,r*.7],[-r*.7,r*.7],[r*.7,-r*.7],[-r*.7,-r*.7]])if(solidAt(x+a,z+b))return true;const c=Math.floor(x/2),q=Math.floor(z/2);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)if((M.rows[q+j]||'')[c+i]==='T'&&Math.hypot(x-(c+i)*2-1,z-(q+j)*2-1)<.62+r)return true;for(const o of W3.ents)if(o!==self&&o.k!=='en'&&Math.hypot(x-o.x,z-o.z)<o.r+r)return true;return false};
// ---------- 歩く
const stick={on:0,x:0,y:0,dx:0,dy:0,id:null},keys={};
function walk(dt){let dx=stick.on?stick.dx:0,dz=stick.on?stick.dy:0;if(keys.ArrowLeft||keys.a)dx=-1;if(keys.ArrowRight||keys.d)dx=1;if(keys.ArrowUp||keys.w)dz=-1;if(keys.ArrowDown||keys.s)dz=1;let l=Math.hypot(dx,dz);if(l>1){dx/=l;dz/=l;l=1}
 const me=W3.me;let mv=0;if(l>.15){const v=5.4*Math.max(.45,l)*dt,ux=dx/l,uz=dz/l;let nx=W3.px+ux*v,nz=W3.pz+uz*v;const R=.4;if(!blocked(nx,nz,R)){W3.px=nx;W3.pz=nz;mv=1}else if(Math.abs(ux)>.05&&!blocked(nx,W3.pz,R)){W3.px=nx;mv=1}else if(Math.abs(uz)>.05&&!blocked(W3.px,nz,R)){W3.pz=nz;mv=1}
   else{for(const s of[.7,-.7,1.2,-1.2]){const a=Math.atan2(uz,ux)+s,x=W3.px+Math.cos(a)*v*.8,z=W3.pz+Math.sin(a)*v*.8;if(!blocked(x,z,R)){W3.px=x;W3.pz=z;mv=1;break}}}
   W3.ry=turn(W3.ry,Math.atan2(ux,uz),dt*14)}
 W3.mv=lerp(W3.mv||0,mv,Math.min(1,dt*10));if(mv){W3.wk+=dt*11;const t=W3.trail[0];if(Math.hypot(W3.px-t[0],W3.pz-t[1])>.09){W3.trail.unshift([W3.px,W3.pz,W3.ry]);if(W3.trail.length>200)W3.trail.pop()}W3.dust=(W3.dust||0)-dt;if(W3.dust<0){W3.dust=.16;W3.sc.pools.moku.add({x:W3.px+rnd(-.2,.2),y:.12,z:W3.pz+.1,s:.35,L:.45,vy:.5,gr:.6})}}
 me.position.set(W3.px,0,W3.pz);me.rotation.y=W3.ry;hop(me,W3.wk,W3.mv,1);if(!mv)me.b.scale.y=1+.02*Math.sin(TT*3)}
const turn=(a,b,k)=>{let d=(b-a+PI*3)%TAU-PI;return a+d*Math.min(1,k)};
function follow(dt){W3.fol.forEach((f,i)=>{const n=Math.min(W3.trail.length-1,Math.round((i+1)*10+4)),p=W3.trail[n];const g=f.g;g.position.x=lerp(g.position.x,p[0],Math.min(1,dt*16));g.position.z=lerp(g.position.z,p[1],Math.min(1,dt*16));if(Math.hypot(g.position.x-p[0],g.position.z-p[1])>4)g.position.set(p[0],0,p[1]);g.rotation.y=turn(g.rotation.y,p[2],dt*10);f.ph+=dt*11;hop(g,f.ph,W3.mv,1);if(W3.mv<.2)g.b.scale.y=1+.02*Math.sin(TT*3+i)})}
const step0=()=>{W3.me.position.set(W3.px,0,W3.pz);W3.me.rotation.y=W3.ry;W3.fol.forEach((f,i)=>{const p=W3.trail[Math.min(W3.trail.length-1,(i+1)*10+4)];f.g.position.set(p[0],0,p[1]);f.g.rotation.y=p[2]});camTo(1)};
const camTo=k=>{const hx=4,mx=M.W*2;W3.cx=lerp(W3.cx===undefined?W3.px:W3.cx,clamp(W3.px,hx-.9,mx-hx+.9),k);const mz=M.H*2,tz=clamp(W3.pz,6.5,mz-5.6);W3.cz=lerp(W3.cz===undefined?tz:W3.cz,tz,k);if(k===1){W3.cx=clamp(W3.px,hx-.9,mx-hx+.9);W3.cz=tz}W3.look(W3.cx,W3.cz,8.2,.2);sunTo(W3.sc,W3.cx,W3.cz)};
// ---------- てきの 動き：見つけたら おってくる。つよく なると にげる
function foes(dt){W3.safe=Math.max(0,W3.safe-dt);for(const o of[...W3.ents]){o.t+=dt;if(o.k==='npc'){if(!['kanban','gachaki'].includes(o.e.m)){o.g.b.scale.y=1+.025*Math.sin(TT*3+o.t);if(o.e.lost)o.g.b.position.y=Math.abs(Math.sin(TT*4+o.x))*.08;const d=Math.hypot(W3.px-o.x,W3.pz-o.z);o.g.rotation.y=turn(o.g.rotation.y,d<2.6?Math.atan2(W3.px-o.x,W3.pz-o.z):o.ry,dt*6);if(o.g.P.spin)o.g.P.spin.rotation.y=TT*1.4;if(o.e.m==='mokkin'){o.g.P.armR.rotation.x=.4*Math.max(0,Math.sin(TT*9));o.g.P.armL.rotation.x=.4*Math.max(0,-Math.sin(TT*9))}}continue}
  if(o.k!=='en')continue;const d=Math.hypot(W3.px-o.x,W3.pz-o.z),weak=S.lv>=o.e.lv+4&&!o.stay;o.sl=Math.max(0,(o.sl||0)-dt);let sp=0,a=o.ry;
  if(o.sl>0){o.st='dizzy'}else if(!o.stay){if(o.st==='chase'){o.ch-=dt;if(o.ch<0||d>7.5){o.st='back';o.ic=['？',1]}else{sp=weak?3.4:4.15;a=Math.atan2(W3.px-o.x,W3.pz-o.z)+(weak?PI:0)}}
   else{const f=Math.abs((Math.atan2(W3.px-o.x,W3.pz-o.z)-o.ry+PI*3)%TAU-PI);if(d<4.6&&f<1.15&&W3.safe<=0&&Math.hypot(o.x-o.hx,o.z-o.hz)<5){o.st='chase';o.ch=weak?2.2:3.4;o.ic=['！',.9];if(!weak)SE.wob()}
    else if(o.st==='back'||o.st==='dizzy'){const q=Math.hypot(o.hx-o.x,o.hz-o.z);if(q<.3)o.st='idle';else{sp=2.2;a=Math.atan2(o.hx-o.x,o.hz-o.z);o.bk=(o.bk||0)+dt;if(o.bk>6){o.bk=0;o.x=o.hx;o.z=o.hz}}}
    else{o.w-=dt;if(o.w<0){o.go=!o.go;o.w=o.go?rnd(.8,1.6):rnd(.8,2);if(o.go)o.wa=Math.hypot(o.x-o.hx,o.z-o.hz)>1.8?Math.atan2(o.hx-o.x,o.hz-o.z):rnd(0,TAU);else if(Math.random()<.5)o.wa=rnd(0,TAU)}if(o.go){sp=1.3;a=o.wa}else if(o.wa!==undefined)a=o.wa}}}
  else if(!o.e.big)a=TT*.8+o.x;
  o.ry=o.e.big?0:turn(o.ry,a,dt*(o.st==='chase'?9:5));if(sp&&!(o.st==='chase'&&o.ch>3.1)){const nx=o.x+Math.sin(a)*sp*dt,nz=o.z+Math.cos(a)*sp*dt;if(!blocked(nx,o.z,.4,o))o.x=nx;if(!blocked(o.x,nz,.4,o))o.z=nz}
  o.g.position.set(o.x,0,o.z);o.g.rotation.y=o.ry;hop(o.g,o.t*(o.st==='chase'?14:8),sp?1:.15,1);if(o.e.big&&o.g.P.lid)o.g.P.lid.position.y=o.g.P.lid.y0+.1*Math.abs(Math.sin(TT*7));if(o.e.big&&Math.random()<dt*5)W3.sc.pools.moku.add({x:o.x+rnd(-.8,.8),y:3.1,z:o.z,s:.7,L:1,vy:1.4,gr:.8});
  o.g.visible=!(o.sl>0&&(TT*8|0)%2);if(o.ic){o.ic[1]-=dt;if(o.ic[1]<0)o.ic=null}
  if(d<o.r+.55&&W3.safe<=0&&!(o.sl>0)&&mode==='map'&&!o.e.big){const fb=Math.abs((Math.atan2(W3.px-o.x,W3.pz-o.z)-o.ry+PI*3)%TAU-PI),mb=Math.abs((Math.atan2(o.x-W3.px,o.z-W3.pz)-W3.ry+PI*3)%TAU-PI);encount(o,o.st!=='chase'&&fb>1.7?1:o.st==='chase'&&mb>2.1?-1:0);return}}}
// ---------- 近くの 物を しらべる
const near=()=>{let b=null,q=1.75;for(const o of W3.ents){if(o.k==='cupD'||o.k==='en'&&!o.e.big||o.open)continue;const d=Math.hypot(W3.px-o.x,W3.pz-o.z)-o.r+.3;if(d<q){q=d;b=o}}return b};
const talk=(n,L,face,cb)=>{if(typeof L==='string')L=[L];mode='talk';stick.on=0;ov={n,L,i:0,t:0,face,cb,t0:TT}};
function act(o){if(!o)return;W3.ry=Math.atan2(o.x-W3.px,o.z-W3.pz);W3.me.rotation.y=W3.ry;stick.on=0;
 if(o.k==='box'){o.open=1;fl[o.e.id]=1;SE.lid();o.an=.01;const G0=o.e.g;let s,ic;if(G0.co){S.co+=G0.co;s=['コイン '+G0.co+'まい'];ic='coin'}else if(G0.ame){S.ame+=G0.ame;s=['アメ '+G0.ame+'こ'];ic='ame'}else if(G0.it){addIt(G0.it);s=[IT[G0.it].n,effTx(G0.it)];ic=G0.it}else{fl[G0.fl]=1;s=[G0.n,'だれかが さがして いた 物かな？'];ic='boushi'}save();setTimeout2(.55,()=>{mode='get';ov={t:0,s,ic,h:'宝箱を あけた！'};SE.rare(G0.it||G0.fl?2:1)});return}
 if(o.e.big)return talk('ぷんぷんポット',fl.pot1?['また 来たの！？ ぷんぷん！']:['だれよ！ わたしの 台に 入って くるのは！','ぷんぷん！ アツアツに してやるわ！'],{k:'pot',mk:()=>mkEn('pot')},()=>{fl.pot1=1;save();encount(o,0)});
 const e=o.e,f=e.m==='kanban'?null:{k:e.m,mk:()=>SMD[e.m]?mkFr(e.m):mkToy('n_'+e.m,MD(e.m))};const ac=typeof e.act==='function'?e.act():e.act;const done=()=>{mode='map';if(ac==='join')join(e);else if(ac==='neru'){fade(()=>{S.hp=maxHp();save();SE.sleep()},()=>toast('元気が 全かい！'))}else if(ac==='mise')openM('mise');else if(ac==='gacha')openM('gacha')};
 if(e.act==='gacha'){SE.tap();return done()}
 let L=e.talk&&e.talk();if(!L){talk(e.n,['クマ隊長！ たいへんなんだ！','台所へ あそびに 行った みんなが 帰って こないんだよ。','ポットが ぷんぷん おこって、みんなを おいかけ回したんだって。','まいごは 3人。みんなを 見つけて、おもちゃばこへ つれて 帰って！'],f,()=>{fl.start=1;save();mode='map';toast('まいごの おもちゃを さがそう');SE.ok()});return}SE.voice(72);talk(e.n,L,f,done)}
function join(e){const k=e.j;talk(e.n,[e.bye],{k:e.m,mk:()=>mkFr(k)},()=>{S.fr.push(k);S.hp=Math.min(maxHp(),S.hp+(FR[k].hp||14)*2);save();refresh();mkFol();mode='get';ov={t:0,join:k,n0:S.fr.length};SE.win();for(let i=0;i<14;i++)W3.sc.pools[i%3?'kira':'heart'].add({x:W3.px+rnd(-1.6,1.6),y:rnd(.5,2),z:W3.pz+rnd(-1,1),s:rnd(.8,1.5),L:rnd(.8,1.6),vy:1.6,face:1})})}
const addIt=k=>{const had=S.it[k]||0;S.it[k]=Math.min(PMAX,had+1);const sl=IT[k].sl;if(!S.eq[sl])S.eq[sl]=k;kiseru(W3.me);return had};
let toastQ=[],later=[];const toast=s=>toastQ.push({s,t:0}),setTimeout2=(t,f)=>later.push({t,f});
let fd=null;const fade=(mid,end)=>{fd={t:0,mid,end}};
const openM=k=>{mode=k;stick.on=0;ov={t:0,tab:0,pg:0}};
// ---------- 戦い
function encount(o,first){SE.wave(1);mode='trans';stick.on=0;fd={t:0,b:1,mid:()=>startB(o,first),end:null}}
let BS=null;
function battleScene(){if(BS)return BS;const sc=newScene('#e8b877'),M0=new Mod();const g0=new Mod();const q=mkRng(3);for(let i=-9;i<9;i++)for(let j=-13;j<11;j++){const p=Math.abs(i+.5)<4.6;g0.add(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),p?C1.gin[(i&1)+(j&1)]:C1.ita[((i>>1)+20)%4],{x:i+.5,y:p?.01:0,z:j+.5})}const fm=new THREE.Mesh(g0.one(),MAT.gn);fm.receiveShadow=true;sc.add(fm);
 for(const[x,z,s]of[[-5.4,-4.6,1],[5.4,-5.2,1.1],[-5.6,-1.6,.9],[5.5,-1.4,.95],[-5.5,1.8,.9],[5.6,2.4,1]])DECO.broc(sub(M0,x,z,s*1.1,q()*6));DECO.mug(sub(M0,-4.6,-7.6,1.5,2.4));DECO.pan(sub(M0,4.6,-9.2,1.1,0));DECO.gyunyu(sub(M0,-1.6,-10.6,1.2,.3));DECO.cookie(sub(M0,1.4,-8.4,.9,1));const o=new THREE.Mesh(M0.one(),MAT.toy);o.castShadow=o.receiveShadow=true;sc.add(o);sc.pools=mkPools(sc);sunTo(sc,0,-1);sc.sun.shadow.camera.left=-9;sc.sun.shadow.camera.right=9;sc.sun.shadow.camera.updateProjectionMatrix();return BS=sc}
function startB(o,first){const sc=battleScene();const m=maxHp();B=new Tatakai({g:o.e.g,lv:o.e.lv,fr:S.fr,hp:S.hp,mx:m,atk:atkMul(),gear:gear(),ame:S.ame,first});B.src=o;B.first=first;if(BS.gp)BS.remove(BS.gp);const gp=BS.gp=new THREE.Group();BS.add(gp);B.gp=gp;B.num=[];B.say=[];B.sk=0;B.stop=0;B.end=0;B.msg=null;B.intro=1.0;B.fr0=[];
 for(const a of B.al){a.g=mkFr(a.k);a.g.scale.setScalar(a.g.s0);gp.add(a.g);a.ph=rnd(0,6)}B.me=mkKuma('k');B.me.scale.setScalar(1.42);B.me.position.set(0,0,3.95);B.me.rotation.y=PI*.86;gp.add(B.me);
 B.ring=new THREE.Mesh(new THREE.CircleGeometry(1,40).rotateX(-PI/2),MAT.ring);B.ring.visible=false;gp.add(B.ring);playSong(B.boss?'boss':'w4');mode='battle';B.msg=[first>0?'うしろから そーっと… 先手だ！':first<0?'うしろから おそわれた！':B.boss?'ぷんぷんポットが あらわれた！':EN[o.e.g[0]].n+'たちが あらわれた！',1.7]}
const say=(p,t,big)=>{if(B.say.length<3&&!B.say.some(q=>q.p===p))B.say.push({p,tx:t,t:0,big})};
function battle(dt){const P=BS.pools;let d=dt;if(B.stop>0){B.stop-=dt;d=dt*.08}if(B.intro>0){B.intro-=dt;d=0;if(B.intro<=0)say(B.me,'いくぞー！',1)}if(d&&!B.over)for(let k=Math.max(1,Math.ceil(d/.034)),i=0;i<k;i++)B.step(d/k);
 for(const v of B.ev.splice(0)){const e=v.e,a=v.a;if(v.k==='hit'){B.num.push({x:e.x+rnd(-.3,.3),y:e.d.boss?2.2:1.1,z:e.z,n:v.n+(v.cr||v.wk?'!':''),t:0,c:v.wk?'#ffd93a':v.cr?'#ff9a4a':'#fff',b:v.wk||v.cr});e.fl=e.d.boss?0:.07;e.sq=.12;P.hoshi.add({x:e.x+(a.x-e.x)*.35,y:(e.d.boss?1.3:.7)+rnd(-.2,.3),z:e.z+(a.z-e.z)*.35,s:v.wk||v.cr?.85:.5,L:.18,face:1,gr:.5});SE.hit();if(Math.random()<.05)say(a,pick(['えいっ！','それー！','やあー！','とりゃー！']))}
  else if(v.k==='shot'){const k=a.k==='yumi'?'ya':a.k==='ahiru'?'mizu':'kira',L=Math.hypot(e.x-a.x,e.z-a.z)/9;P[k].add({x:a.x,y:.9,z:a.z,L:Math.max(.12,L),s:k==='kira'?1.3:1.1,vx:(e.x-a.x)/Math.max(.12,L),vz:(e.z-a.z)/Math.max(.12,L),vy:e.d.boss?1.2:.1,ry:Math.atan2(e.x-a.x,e.z-a.z),face:k==='kira'})}
  else if(v.k==='heal'){P.wa.add({x:a.x,y:1.3,z:a.z,L:.5,s:.8,gr:2,ry:0});B.num.push({x:a.x,y:1.6,z:a.z,n:'+'+v.n,t:0,c:'#8dffb0'});if(gate('hl',900))SE.up2()}
  else if(v.k==='hurt'){B.num.push({x:v.x+rnd(-.2,.2),y:1.2,z:v.z,n:v.n,t:0,c:v.g?'#a8d8ff':'#ff8a7a',b:v.n>20});B.sk=Math.max(B.sk,Math.min(.35,v.n/90));B.hf=.25}
  else if(v.k==='eatk')SE.drum();
  else if(v.k==='cast'){B.msg=[e.d.boss?'ポットが ゆげを ためて いる…！':e.d.n+'が '+e.d.big.n+'ぞ！',e.cast+.2,1];SE.wob()}
  else if(v.k==='big'){B.sk=.5;SE.boom(2);const n=v.R>9?22:10;for(let i=0;i<n;i++){const q=i/n*TAU,r=v.R>9?rnd(.5,3.6):rnd(.6,1.7);P.moku.add(v.R>9?{x:Math.cos(q)*r,y:rnd(.3,1.6),z:.6+Math.sin(q)*r*.8,s:rnd(1,2),L:rnd(.6,1),vy:1,gr:.8}:{x:e.tx+Math.cos(q)*r*.6,y:.25,z:e.tz+Math.sin(q)*r*.6,s:1,L:.55,vx:Math.cos(q)*3,vz:Math.sin(q)*3,vy:.6})}if(v.duck&&!v.ok)say(B.al.find(a=>a.k==='ahiru'),'水で さますよ！');if(!v.ok)say(pick(B.al),pick(['あちちっ！','うわわ〜','いたた…']))}
  else if(v.k==='nice'){B.nice=1.3;B.stop=.12;SE.gold();say(B.me,'いまだ！',1)}
  else if(v.k==='die'){e.dt=.001;SE.die(e.id);for(let i=0;i<8;i++)P[i%2?'moku':'kira'].add({x:e.x,y:.6,z:e.z,s:rnd(.6,1.1),L:.6,vx:rnd(-2,2),vz:rnd(-2,2),vy:rnd(1,3),g:4,face:i%2===0});if(e.d.boss){B.stop=1;SE.bossdie()}}
  else if(v.k==='rush'){say(B.me,'とつげきー！',1);SE.rappa();for(const a of B.al)if(Math.random()<.35)say(a,pick(['わー！','いくぞー！','それー！']));for(const a of B.al)P.moku.add({x:a.x,y:.15,z:a.z+.3,s:.8,L:.5,vz:1.5,vy:.4})}
  else if(v.k==='guard'){say(B.me,'ふせげー！',1);SE.punch(0)}else if(v.k==='run'){say(B.me,'にげろ〜！',1);SE.pop()}else if(v.k==='ame'){S.ame=B.ame;SE.up();B.num.push({x:0,y:1.5,z:2,n:'+'+v.n,t:0,c:'#8dffb0',b:1})}
  else if(v.k==='msg')B.msg=[v.tx,2];else if(v.k==='win'){B.end=1.5;SE.win();playSong('');say(B.me,'やったー！',1)}else if(v.k==='lose'){B.end=1.8;SE.lose();playSong('')}else if(v.k==='ran')B.end=.25}
 // 見た目
 for(const a of B.al){const g0=a.g;let y=0,rx=0;a.ph+=dt*13;if(a.at>0&&a.d.ro!=='h'){const u=1-a.at/.32;y=Math.sin(u*PI)*(a.d.ro==='n'?.75:.25);rx=a.d.ro==='n'?-.3+u*.7:0}g0.position.x=lerp(g0.position.x,a.x,Math.min(1,dt*18));g0.position.z=lerp(g0.position.z,a.z,Math.min(1,dt*18));g0.rotation.y=turn(g0.rotation.y,a.ry,dt*12);hop(g0,a.ph,a.mv?1:.12,1);
  if(B.over==='win'){y=Math.abs(Math.sin(TT*7+a.ph))*.5;g0.rotation.y=turn(g0.rotation.y,.1,dt*8)}else if(B.over==='lose'||a.st>0){g0.b.rotation.z=.35*Math.sin(TT*9+a.ph);if(Math.random()<dt*3)P.kirap.add({x:a.x,y:1.6,z:a.z,s:.8,L:.6,face:1,vr:4,vy:.3})}g0.b.position.y+=y;g0.b.rotation.x=rx;g0.b.scale.setScalar(1);if(B.guard>0)g0.b.scale.y=.9}
 for(const e of B.en){if(!e.g){e.g=mkEn(e.k);e.g.position.set(e.x,0,e.z);B.gp.add(e.g);e.ph=rnd(0,6);if(e.pop>0||B.t>0)for(let i=0;i<5;i++)P.moku.add({x:e.x+rnd(-.4,.4),y:.4,z:e.z,s:1,L:.5,vy:1})}const g0=e.g,s=g0.s0;e.ph+=dt*11;
  if(e.dead){e.dt+=dt;if(e.d.boss){g0.b.rotation.z=.1*Math.sin(TT*16)*Math.max(0,1-e.dt);g0.scale.setScalar(s);continue}const u=e.dt/.45;if(u>=1){g0.visible=false;continue}g0.position.y=Math.sin(u*PI)*1.1;g0.rotation.y+=dt*16;g0.scale.setScalar(s*(1-u*.8));continue}
  g0.position.x=lerp(g0.position.x,e.x,Math.min(1,dt*16));g0.position.z=lerp(g0.position.z,e.z,Math.min(1,dt*16));g0.rotation.y=turn(g0.rotation.y,e.ry,dt*9);hop(g0,e.ph,e.mv?1:.15,1);let y=0;if(e.at>0){const u=1-e.at/.32;y=Math.sin(Math.min(1,u)*PI)*.45}if(e.cast>0){const u=1-e.cast/e.d.big.t;if(e.d.boss){g0.b.position.x=.05*Math.sin(TT*50);g0.b.scale.setScalar(1+.08*u);if(Math.random()<dt*26)P.moku.add({x:e.x+rnd(-1,1),y:2.7,z:e.z+.2,s:rnd(.6,1.3),L:.8,vy:2,gr:1})}else y=u<.75?.12*Math.abs(Math.sin(TT*22)):(u-.75)*8}else{g0.b.position.x=0;g0.b.scale.setScalar(1);if(e.d.boss)g0.b.rotation.z=.04*Math.sin(TT*3.2)}
  if(e.st>0){g0.b.rotation.z=.2*Math.sin(TT*10);if(Math.random()<dt*7)P.kira.add({x:e.x+rnd(-.5,.5)*(e.d.boss?2:1),y:e.d.boss?3.2:1.3,z:e.z,s:.9,L:.6,face:1,vr:5})}g0.b.position.y+=y;if(g0.P.lid)g0.P.lid.position.y=g0.P.lid.y0+(e.cast>0?.32:.06)*Math.abs(Math.sin(TT*(e.cast>0?18:6)));g0.scale.setScalar(s);e.fl=Math.max(0,(e.fl||0)-dt);flash(g0,e.fl>0);e.sq=Math.max(0,(e.sq||0)-dt);if(e.sq>0&&!(e.cast>0))g0.b.scale.set(1+e.sq*.7,1-e.sq*.8,1+e.sq*.7)}
 const c=B.en.find(e=>!e.dead&&e.cast>0);B.ring.visible=!!c;if(c){const all=c.d.big.k==='yuge',u=1-c.cast/c.d.big.t;B.ring.position.set(all?0:c.tx,.04,all?1.2:c.tz);B.ring.scale.set(all?4.4:1.75,1,all?3.3:1.75);MAT.ring.opacity=.16+.3*u*(.6+.4*Math.sin(TT*(8+u*20)))}
 hop(B.me,TT*(B.rush>0?16:9),.8,1);if(B.over==='win')B.me.rotation.y=turn(B.me.rotation.y,.1,dt*8);else if(B.runT>0)B.me.position.z+=dt*4;
 for(const n of B.num)n.t+=dt;B.num=B.num.filter(n=>n.t<.8);for(const q of B.say)q.t+=dt;B.say=B.say.filter(q=>q.t<1.3);B.sk=Math.max(0,B.sk-dt);B.hf=Math.max(0,(B.hf||0)-dt);B.nice=Math.max(0,(B.nice||0)-dt);if(B.msg){B.msg[1]-=dt;if(B.msg[1]<=0)B.msg=null}
 for(const k in P)P[k].up(dt);
 const sh=B.sk>0?B.sk*.35:0;W3.look(rnd(-1,1)*sh,-.75+rnd(-1,1)*sh,B.boss?7.4:6.3,.5+clamp((874-W3.H)/184)*1.05,.74);
 if(B.end>0){B.end-=dt;if(B.end<=0)endB()}}
function endB(){const o=B.src,r=B.over;S.hp=Math.max(1,Math.round(B.hp));S.ame=B.ame;
 if(r==='run'){fd={t:0,mid:()=>{backMap();o.sl=2.6;W3.safe=2.2},end:null};return}
 const G0=gear(),co=Math.round(B.cos*(1+G0.m)),lv0=S.lv,h0=maxHp(),ex=B.exs;S.ex+=ex;if(r==='win')S.co+=co;let up=0;while(S.lv<30&&S.ex>=LVX(S.lv)){S.ex-=LVX(S.lv);S.lv++;up++}const h1=maxHp();
 if(up)S.hp=h1;else if(G0.rc&&r==='win')S.hp=Math.min(h1,S.hp+Math.round(h1*G0.rc));mode='result';ov={t:0,r,ex,co:r==='win'?co:0,up,lv0,h0,h1,boss:B.boss};if(r==='win'){fl.w1=1;if(o.e.once)fl[o.e.once]=1;S.wins=(S.wins||0)+1}else{S.hp=h1;S.map='machi';S.x=4.4;S.z=15.6}save();if(up)SE.rare(2)}
const backMap=()=>{W3.sc=M.sc;mode='map';B=null;playSong(M.song);refresh();S.x=W3.px;S.z=W3.pz;save()};
function afterResult(){const r=ov.r,o=B.src,bs=ov.boss;SE.tap();mode='trans';fd={t:0,mid:()=>{if(r==='win'){backMap();if(W3.ents.includes(o))delEnt(o);W3.safe=1.2;if(bs)bossEnd();else if(o.e.once==='gmahou')toast('まほう兵に 話しかけよう')}else{B=null;enter('machi',4.6,15.4,.6);talk('ねむりクマ',['ん… 目が さめた？ みんなで はこんで きたよ。','レベルと 物は そのままだよ。ゆっくり やすんだら、また 行こう！'],{k:'hajime',mk:()=>mkToy('n_hajime',MD('hajime'))},()=>{mode='map'})}},end:null}}
function bossEnd(){mode='trans';setTimeout2(.5,()=>talk('ポット',['…ふう。おもいっきり おこったら、すっきり したわ。','ほんとは ね、だれも お茶を のんで くれなくて、さみしかったの。','…え？ おもちゃばこの 町で、みんなで お茶会を しようって？','うれしい！ とびきり おいしいのを いれるわね！'],{k:'potN',mk:()=>mkToy('n_potN',MD('potN'))},()=>{fl.boss=1;save();fade(()=>{enter('machi',8.6,16.2,-1.2)},()=>{mode='end';ov={t:0};SE.win()})}))}
// ---------- ガチャ
function draw(){if(S.co<GP||ov.r)return SE.no();S.co-=GP;const q=Math.random(),r=S.pity>=9?2:q<.06?3:q<.32?2:1,L=Object.keys(IT).filter(k=>IT[k].r===r||(S.pity>=9&&IT[k].r>=2)),k=pick(L);S.pity=IT[k].r>=2?0:(S.pity||0)+1;const had=addIt(k);save();ov.r={k,had,t:0};SE.knob();setTimeout2(.9,()=>SE.rare(IT[k].r))}
// ---------- 毎コマ
function koma(dt){TT+=dt;S&&(S.t+=dt);if(songL)songL.update();for(const q of later.splice(0)){q.t-=dt;if(q.t<=0)q.f();else later.push(q)}if(ov)ov.t+=dt;if(ov&&ov.r&&ov.r.k)ov.r.t+=dt;if(toastQ[0]&&(toastQ[0].t+=dt)>2.2)toastQ.shift();
 if(fd){fd.t+=dt;const h=.42;if(fd.mid&&fd.t>=h){const m=fd.mid;fd.mid=null;if(mode==='trans')mode='map';m()}if(fd.t>=h*2){const e=fd.end;fd=null;if(e)e()}}
 if(B&&(mode==='battle'||mode==='result')&&BS){if(mode==='battle'||B.over)battle(dt)}
 else if(M){const go=mode==='map'&&!fd;if(go)walk(dt);else W3.mv=lerp(W3.mv||0,0,Math.min(1,dt*8)),hop(W3.me,W3.wk,W3.mv,1);follow(dt);if(go)foes(dt);if(mode!=='battle'){for(const o of W3.ents)if(o.an){o.an=Math.min(1,o.an+dt*2.4);o.g.P.futa.rotation.x=-1.9*eB(o.an)}camTo(Math.min(1,dt*7));for(const k in W3.sc.pools)W3.sc.pools[k].up(dt)}
  if(go){for(const e of M.exits)for(const[c,r]of e.c)if(Math.floor(W3.px/2)===c&&Math.floor(W3.pz/2)===r&&W3.pz>r*2+.5){if(!fl.start){if(W3.warn!==1){W3.warn=1;W3.pz-=.9;talk('クマ隊長',['その前に、ツミキの 話を 聞いて みよう。'],{k:'taiko',mk:()=>mkKuma('n')},()=>{mode='map';W3.warn=0})}return}SE.wave(0);const[x,z]=ctr(...e.at);fade(()=>{enter(e.to,x,z,e.dir);S.x=x;S.z=z;save()});mode='trans';return}
   W3.sayT-=dt;if(W3.sayT<0){W3.sayT=rnd(4,7);const f=pick(W3.fol);W3.say={f,tx:pick(FR[f.k].say),t:0}}W3.sv=(W3.sv||0)+dt;if(W3.sv>4){W3.sv=0;S.x=W3.px;S.z=W3.pz;save()}}
  if(W3.say&&(W3.say.t+=dt)>2.4)W3.say=null;if(W3.band&&(W3.band[1]-=dt)<0)W3.band=null}
 HIT=[];if(M||mode==='title'){W3.R.render(B&&(mode==='battle'||mode==='result')?BS:W3.sc,W3.cam);ui()}}
const eB=t=>{t=clamp(t)-1;return 1+2.7*t*t*t+1.7*t*t};
// ---------- 指
function down(x,y,id){au.init();for(let i=HIT.length-1;i>=0;i--){const h=HIT[i];if(x>=h.x&&x<=h.x+h.w&&y>=h.y&&y<=h.y+h.h){HIT=[];h.f();return}}if(mode==='map'&&!fd&&stick.id===null){stick.id=id;stick.on=1;stick.x=stick.x0=x;stick.y=stick.y0=y;stick.dx=stick.dy=0}}
function move(x,y,id){if(id!==stick.id)return;let dx=x-stick.x,dy=y-stick.y,l=Math.hypot(dx,dy);const R=46;if(l>R){stick.x+=dx/l*(l-R);stick.y+=dy/l*(l-R);dx*=R/l;dy*=R/l}stick.dx=dx/R;stick.dy=dy/R}
function up(id){if(id===stick.id){stick.id=null;stick.on=0}}
const front=()=>{const f=HIT.main;HIT=[];if(f)f()};
