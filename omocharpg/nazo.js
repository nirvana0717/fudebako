// 仕掛け：仲間の とくいわざで ひらく・みんなで おす・じゅんばん・よける・音まね・リズム・つみあげ。
// EV の k:'gt'。きろくは fl.z_名前（1＝とけた）。fr＝ひらく 仲間、nin＝おす 人数、kd＝とくべつな うごき、hw・hd＝はば の 半分（ます）、tp＝画面で ちょくせつ さわれる
// ほかの 国でも 同じ 書き方で つかえる
'use strict';
const zf=id=>fl['z_'+id]|0,ents=id=>W3.ents.find(o=>o.e.id===id);
// ---------- ひらいた 時の すがた。u 0 とじて いる → 1 ひらいた
const NPOSE={
ribon(o,u){const P=o.g.P,q=sm01(u);P.obiL.rotation.y=-1.35*q;P.obiR.rotation.y=1.35*q;P.obiL.position.y=P.obiL.y0-.55*q;P.obiR.position.y=P.obiR.y0-.55*q;const m=P.musu;m.position.y=m.y0+Math.sin(Math.min(1,u*1.2)*PI)*1.6-1.2*u;m.rotation.z=u*5;m.visible=u<.95},
tomato(o,u){o.g.b.position.set(-3*u,9*u*(1.35-u*.35),-7*u);o.g.b.rotation.z=u*9;o.g.b.scale.setScalar(1-.55*u);o.g.visible=u<1},
tamago(o,u){const t=o.g.P.tama;t.position.y=t.y0+Math.abs(Math.sin(u*PI*3))*1.1+(u>.6?(u-.6)*16:0);t.rotation.y=u*9;o.g.b.scale.set(1,1-.96*seg(u,.5,1),1);o.g.visible=u<1},
yuge(o,u){if(u>0&&!o.tate){const q=new THREE.Mesh(geo('ar_a5',ARM.a5),MAT.toy);q.castShadow=true;q.rotation.y=PI/2;q.scale.setScalar(2.1);q.position.set(-2.1,.95,0);o.g.b.add(q);o.tate=q}if(o.tate)o.tate.scale.setScalar(Math.max(.01,2.1*eB(u)))},
todana(o,u){o.g.b.position.y=-2.4*sm01(u);o.g.visible=u<1},
hasi(o,u){const q=u<.62?Math.pow(u/.62,2):1-.07*Math.sin((u-.62)/.38*PI);o.g.P.ita.rotation.x=-PI/2*(1-q)},
kan(o,u){o.g.b.position.z=5.5*u*u;o.g.b.rotation.x=u*u*5.6;o.g.b.position.y=u>.9?-(u-.9)*14:0;o.g.visible=u<1},
kukiK(o,u){for(let i=0;i<6;i++){const p=o.g.P['p'+i],s=i-2.5;p.position.set(s+s*2.2*u,Math.sin(u*PI)*(2.2+(i%3)*.7)-u*.6,-(1+(i%2)*2)*u*1.6);p.rotation.set(-u*(4+i),s*u,u*s*2);p.scale.setScalar(Math.max(.01,1-u*u))}o.g.visible=u<1},
kaku(o,u){o.g.b.position.y=-1.75*sm01(u);o.g.b.position.x=u>0&&u<1?.05*Math.sin(TT*60):0;o.g.visible=u<1},
reizo(o,u){o.g.b.position.z=-1.85*sm01(u)},
mikan(o,u){o.g.P.futa.rotation.x=-1.9*(1-eB(u))},
taiko(o,u){o.g.b.position.z=-.12*u}
};
const npose=(o,u)=>{const f=NPOSE[o.e.kd==='kaku'?'kaku':o.e.id];if(f)f(o,u)};
// 地図に おく（main.js の addEnt から）
function nzMk(o){const e=o.e,g=mkToy('gt_'+e.id,e.mk?e.mk():DECO[e.md]);o.s=1;o.r=e.r||0;o.hw=(e.hw||0)*2;o.hd=(e.hd||0)*2;o.open=e.op?e.op():e.kd==='jagu'?0:e.kd==='chomi'?zf('todana'):e.kd==='koppu'||e.kd==='suzu'?zf('suzu'):e.kd==='tou'?zf('tou'):zf(e.id);o.g=g;if(e.mx)g.b.position.x=e.mx;if(e.mz)g.b.position.z=e.mz*1;npose(o,o.open?1:0);if(e.kd==='jagu')mizuMk(o);if(e.kd==='todana')o.lp=[];return g}
// ひらく：きろくして 通れる ように する
function nzOpen(o){fl['z_'+o.e.id]=1;o.open=1;M.rows=rowsOf(M);mini();save()}
const nzPuff=(o,n=16,w=1.6)=>{const P=W3.sc.pools;for(let i=0;i<n;i++){const a=rnd(0,TAU),r=rnd(.3,w);P[i%3?'moku':'kira'].add({x:o.x+Math.cos(a)*r*Math.max(1,o.hw*.45),y:rnd(.2,1.4),z:o.z+Math.sin(a)*r*Math.max(1,o.hd*.45),s:rnd(.6,1.2),L:rnd(.5,1),vx:Math.cos(a)*1.6,vz:Math.sin(a)*1.4,vy:rnd(.4,2),g:2,face:i%3===0,vr:3})}};
// ---------- 小さな お芝居。W3.nz={t,T,up(t,dt),ev:[[時こく,すること]],end}
function nzPlay(T,up,ev,end){mode='trans';stick.on=0;stick.id=null;W3.nz={t:0,T,up,ev,i:0,end}}
function nzStep(dt){const z=W3.nz;z.t+=dt;while(z.i<z.ev.length&&z.t>=z.ev[z.i][0])z.ev[z.i++][1]();z.up&&z.up(z.t,dt);if(z.t>=z.T){W3.nz=null;for(const f of W3.fol)if(f.hold){f.hold=0;yoiF(f.g)}yoiF(W3.me);W3.me.position.set(W3.px,0,W3.pz);mode='map';W3.safe=Math.max(W3.safe,.8);z.end&&z.end()}}
const yoiF=g=>{g.b.rotation.set(0,0,0);g.b.position.set(0,0,0);g.b.scale.set(1,1,1)};
// 人を 所定の 場所へ（u 0〜1）。ぴょんぴょん 行く
const nzGo=(f,x,z,u,ry)=>{const g=f.g;if(!f.hold){f.hold=1;f.x0=g.position.x;f.z0=g.position.z}const q=sm01(u);g.position.x=lerp(f.x0,x,q);g.position.z=lerp(f.z0,z,q);g.b.position.y=u>0&&u<1?Math.abs(Math.sin(u*PI*3))*.45:0;if(ry!==undefined)g.rotation.y=turn(g.rotation.y,u<1?Math.atan2(x-f.x0,z-f.z0):ry,u<1?.4:.5)};
const mukou=o=>{const dx=clamp(W3.px-o.x,-o.hw*.6,o.hw*.6),dz=clamp(W3.pz-o.z,-o.hd*.6,o.hd*.6);let ax=W3.px-o.x-dx,az=W3.pz-o.z-dz;const l=Math.hypot(ax,az)||1;return{x:o.x+dx,z:o.z+dz,ax:ax/l,az:az/l}}; // 近い 所と、こちら向き
const kutiN=(f,s)=>{W3.say=[{f,tx:s,t:0}]};
// 仲間の とくいわざ
function nzWaza(o){const e=o.e,k=e.fr,f=W3.fol.find(q=>q.k===k),m=mukou(o),P=W3.sc.pools,w=e.wz||{},far=k==='yumi',sx=far?W3.px+.9:o.x+(o.hw?0:m.ax*1.3),sz=far?W3.pz+.1:o.hw?o.z+m.az*(k==='tate'?1.35:1.5):o.z,ry=far?Math.atan2(o.x-sx,(o.z-4.4)-sz):Math.atan2(o.x-sx,(o.hw?o.z-sz:0)||.001);const H=w.H||(k==='yumi'?1.55:1.15);
 const ta=k==='tate'?-1:0; // たて兵は ゆげの 前に 立つ
 nzPlay(H+1.15,(t,dt)=>{const u=clamp(t/.5);nzGo(f,sx,sz,u,ry);const g=f.g,q=t-.5;W3.me.rotation.y=turn(W3.me.rotation.y,Math.atan2(o.x-W3.px,o.z-W3.pz),dt*9);
  if(q>0&&t<H+.3){if(k==='ken'){g.b.rotation.y=q*22;g.b.position.y=Math.sin(clamp(q/.8)*PI)*1.3}else if(k==='rappa'){g.b.scale.set(1-.12*Math.abs(Math.sin(q*12)),1+.18*Math.abs(Math.sin(q*12)),1);if(Math.random()<dt*22)P.wa.add({x:g.position.x,y:1.2,z:g.position.z-.4*0,L:.5,s:.5,gr:2.4,face:1})}
   else if(k==='tate'){g.b.position.x=.03*Math.sin(q*60);g.b.scale.y=1-.1*Math.sin(clamp(q/.6)*PI)}
   else if(k==='yumi'){g.b.rotation.x=-.12*Math.sin(clamp(q/.4)*PI)}
   else if(k==='nabe'){const v=clamp(q/.62);g.b.position.y=Math.sin(v*PI)*1.7;g.b.rotation.x=v<1?-.6+1.4*v:0}}
  if(w.up&&q>0)w.up(g,q,P,o,dt,H-.5);
  const v=clamp((t-H)/.75);if(t>=H)npose(o,v)},
 [[.05,()=>kutiN(f,w.s||{ken:'まかせて！ えいっ！',rappa:'パッパラパ〜！！',tate:'みんな、ぼくの うしろへ！',yumi:'ねらって… そこだ！',nabe:'おなべで ゴーン！',dora:'ドンドコ ドン！'}[k])],[.52,()=>{if(k==='rappa')SE.rappa();else if(k==='ken')SE.wsy&&SE.punch(0);else if(w.se)w.se();else SE.pop()}],
  ...(k==='yumi'?[[.95,()=>{SE.pop();P.ya.add({x:sx,y:1,z:sz,L:H-.95,s:1.6,vx:(o.x-sx)/(H-.95),vz:(o.z-3.9-sz)/(H-.95),vy:1.6/(H-.95),ry:Math.atan2(o.x-sx,o.z-3.9-sz)})}]]:[]),
  [H,()=>{SE.boom(k==='nabe'?2:1);if(k==='yumi'){for(let i=0;i<10;i++)P.hoshi.add({x:o.x+rnd(-.8,.8),y:rnd(1.8,3.2),z:o.z-3.7,s:.7,L:.7,vy:1,face:1,vr:4})}else nzPuff(o,k==='nabe'?26:16)}],[H+.55,()=>{if(k==='yumi'){SE.quake();nzPuff({x:o.x,z:o.z-1,hw:5,hd:3},18)}SE.gold()}]],
 ()=>{nzOpen(o);if(e.af)return e.af(o);toast(e.ok);nzNext(e.id)})}
// みんなで おす
function nzOsu(o){const e=o.e,m=mukou(o),P=W3.sc.pools,L=[{g:W3.me,k:'kuma'},...W3.fol],yo=Math.abs(m.az)>.5,ry=Math.atan2(-m.ax,-m.az),W=yo?Math.max(2.2,o.hw):Math.max(2.2,o.hd),n=L.length,pr=Math.max(3,Math.round(W/.85));
 nzPlay(3.1,(t,dt)=>{L.forEach((f,i)=>{const r=i/pr|0,c=Math.min(pr,n-r*pr),q=((i%pr)-(c-1)/2)*Math.min(.95,W/c),d=1.75+r*.85,x=yo?o.x+q:o.x+m.ax*d,z=yo?o.z+m.az*d:o.z+q;nzGo(f,x,z,clamp((t-i*.012)/.7),ry);if(t>1.05&&t<2.05){f.g.b.rotation.x=.28+.1*Math.sin(TT*20+i);f.g.b.position.y=0}else if(t>=2.05){f.g.b.rotation.x=0;f.g.b.position.y=Math.abs(Math.sin((t-2.05)*8+i))*.5}});
  if(t>1.05&&t<2.0)o.g.b.rotation.z=.04*Math.sin(TT*40);if(t>=2)npose(o,clamp((t-2)/.9))},
 [[.75,()=>{W3.tx={s:'せーの…！',t:0,L:1.1};SE.drum()}],[1.1,()=>SE.quake()],[1.5,()=>SE.quake()],[2,()=>{SE.boom(2);W3.tx={s:'それー！',t:0,L:.9};nzPuff(o,24)}],[2.6,()=>SE.gold()]],
 ()=>{nzOpen(o);W3.me.hold=0;toast(e.ok);nzNext(e.id)})}
const nzNext=id=>{refresh()};
// ---------- しらべた 時
function nazo(o){const e=o.e,back=()=>{mode='map'};W3.ry=Math.atan2(o.x-W3.px,o.z-W3.pz);
 if(e.gya&&e.gya(o))return talk(e.n,e.gyaL,null,back);
 if(e.kd){const f=NKD[e.kd];if(f)return f(o)}
 if(e.fr){if(!has(e.fr))return talk(e.n,e.no,null,back);return nzWaza(o)}
 if(e.nin){const n=S.fr.length+1;if(n<e.nin){o.sh=.5;SE.quake();return talk(e.n,['うーん… うーん…！ '+(n<2?'ひとりじゃ':n+'人じゃ')+' びくとも しない。','ぜんぶで '+e.nin+'人 いれば うごきそうだ。あと '+(e.nin-n)+'人！'],null,back)}return nzOsu(o)}}
const NKD={
kaku(o){nzPlay(1.3,(t)=>npose(o,clamp((t-.3)/.9)),[[0,()=>SE.quake()],[.3,()=>{SE.quake();nzPuff(o,14)}],[1,()=>SE.rare(1)]],()=>{nzOpen(o);W3.tx={s:'かくし道 はっけん！',t:0,L:1.6};toast(o.e.ok);nzNext()})},
// 5つの じゅんばん
chomi(o){const i=o.e.i,d=ents('todana'),n=W3.co|0;o.bo=.4;if(i===n){SE.star(i);W3.co=n+1;nzLamp();for(let j=0;j<6;j++)W3.sc.pools.kira.add({x:o.x+rnd(-.5,.5),y:rnd(.6,1.4),z:o.z+rnd(-.2,.4),s:.7,L:.7,vy:1,face:1,vr:3});if(W3.co===5){W3.cf=0;nzPlay(2,(t,dt)=>{npose(d,clamp((t-.6)/1.1));for(const q of d.lp)q.visible=t<.7},[[.3,()=>SE.gold()],[.6,()=>{SE.quake();nzPuff(d,20)}]],()=>{nzOpen(d);for(const q of W3.ents)if(q.e.kd==='chomi')q.open=1;W3.tx={s:'さしすせそ！',t:0,L:1.4};toast('とだなの とびらが ひらいた！');nzNext()})}}
 else{W3.co=i===0?1:0;W3.cf=(W3.cf|0)+(i===0?0:1);nzLamp();if(i===0){SE.star(0);return}SE.no();if(gate('tst',900))toast(W3.cf>1?'光って いる 子から トントン たたこう！':'あれれ… さいしょの 「さ」から もう いちど！')}},
todana(o){talk(o.e.n,['がっちり しまって いる。丸い あかりが 5つ ついて いる。','「りょうりの じゅんばん」に たたくと ひらくらしい。立てふだを 読んで みよう。'],null,()=>{mode='map'})},
// すず → 音まね（3・4・5 こ）
suzu(o){if(W3.kp&&W3.kp.st==='play')return;o.bo=.3;SE.bell();W3.kp={r:W3.kp?W3.kp.r:0,f:W3.kp?W3.kp.f:0};kpNew();kpPlay()},
koppu(o){const k=W3.kp;o.bo=.35;kpNe(o.e.i);if(!k||k.st!=='in'){if(!k&&gate('tst',1500))toast('まん中の すずを ならすと はじまるよ');return}if(k.L[k.i]===o.e.i){k.i++;if(k.i>=k.L.length){k.r++;if(k.r>2){W3.kp=null;const s=ents('suzu');nzPlay(1.6,()=>{},[[.3,()=>SE.win()],[.4,()=>nzPuff({x:4,z:18.6,hw:0,hd:0},20)]],()=>{nzOpen(s);for(const q of W3.ents)if(q.e.kd==='koppu')q.open=1;nzNext();W3.tx={s:'せいかい！',t:0,L:1.3};toast('宝箱が 出て きた！')})}else{k.st='ok';k.t=0;SE.ok();W3.tx={s:'いいぞ！ つぎは '+(3+k.r)+'つ！',t:0,L:1.2}}}}
 else{k.f++;k.st='ng';k.t=0;SE.no();if(gate('tst',900))toast(k.f>1?'光った コップを たたけば だいじょうぶ！':'おしい！ もう いちど きいてね')}},
jagu(o){const L=zf('mizu'),n=L===1?2:1;W3.co2=0;nzPlay(L?1.9:2.4,(t,dt)=>{const P=o.g.P;P.neji.rotation.y+=dt*(t<.7?9:0);const u=clamp((t-.4)/(L?1.3:1.8));mizuPo(o,L,n,u);if(Math.random()<dt*22)W3.sc.pools.mizu.add({x:o.mzx+rnd(-.4,.4),y:-.1,z:66.2+rnd(-.3,.3),s:rnd(.4,.9),L:.5,vy:rnd(1,2.4),g:6})},[[0,()=>SE.knob()],[.4,()=>SE.wash()]],()=>{fl.z_mizu=n;M.rows=rowsOf(M);mini();save();SE.ok();toast(L?'お皿が ながれて、道が かわった！':'水が たまって、お皿が ういた！')})},
mikan(o){W3.mk=null;nzOsu({...o,hw:2.2,e:{...o.e,ok:'オレンジは もう ころがって こないよ！'}});const f=W3.nz.end;W3.nz.end=()=>{f();o.open=1;W3.tx={s:'坂を のぼりきった！',t:0,L:1.5}}},
taiko(o){if(!has('dora'))return talk(o.e.n,o.e.no,null,()=>{mode='map'});talk('たいこ兵',['この とだな、リズムに 合わせて たたくと ひらくよ！'],faceOf('dora'),()=>miniGo('taiko',ok=>{if(ok){nzOpen(o);npose(o,1);nzNext();toast('とだなから 宝箱が 出て きた！')}}))},
tou(o){miniGo('tou',ok=>{if(ok){fl.z_tou=1;M.rows=rowsOf(M);save();SE.gold();refresh();const p=ents('tw1');if(p)p.off=0;toast('パンケーキの 台に のると、上へ ピョーン！')}})}
};
// とだなの あかり
function nzLamp(){const d=ents('todana');if(!d||!d.lp)return;while(d.lp.length<5){const i=d.lp.length,q=new THREE.Mesh(geo('lampS',DECO.lampS),MAT.toy);q.position.set(0,2.12,-2.2+i*1.1);d.g.b.add(q);d.lp.push(q)}d.lp.forEach((q,i)=>q.visible=i<(W3.co|0))}
const kpNe=i=>{box(PENT[i*2],0,.16,1.2);wood(PENT[i*2]-12,0,.06)};
const kpNew=()=>{const k=W3.kp,n=3+k.r;if(!k.L||k.L.length!==n){k.L=[];while(k.L.length<n){const i=Math.random()*4|0;if(i!==k.L[k.L.length-1])k.L.push(i)}}},kpPlay=()=>{const k=W3.kp;k.st='play';k.t=-.6;k.i=-1};
function kpStep(dt){const k=W3.kp;if(!k)return;const s=ents('suzu');if(!s||s.open||Math.hypot(W3.px-s.x,W3.pz-s.z)>9){W3.kp=null;return}k.t+=dt;if(k.st==='play'){const i=Math.floor(k.t/.62);if(k.t>=0&&i!==k.i){k.i=i;if(i>=k.L.length){k.st='in';k.i=0}else{const o=ents('kop'+k.L[i]);o.hi=.5;o.bo=.35;kpNe(k.L[i])}}}else if((k.st==='ok'||k.st==='ng')&&k.t>1.1){kpNew();kpPlay()}}
// ---------- 流しの 水と お皿
const MZP=[[[13,64],[30,66],[18,66]],[[26,62],[13,62],[20,62]]]; // 2まいの お皿：水が ない 時・1・2 の 場所
function mizuMk(o){const G0=o.g,add=(q,x,y,z)=>{q.position.set(x-o.x,y,z-o.z);G0.add(q);return q};const g1=new THREE.PlaneGeometry(24,8,12,4).rotateX(-PI/2);{const n=g1.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){const v=.86+.14*Math.sin(i*2.7);c[i*3]=v*.42;c[i*3+1]=v*.82;c[i*3+2]=v}g1.setAttribute('color',new THREE.BufferAttribute(c,3))}
 o.wt=add(new THREE.Mesh(g1,mizuM||(mizuM=new THREE.MeshLambertMaterial({vertexColors:true,transparent:true,opacity:.86,emissive:'#1a5a8a'}))),22,0,64);o.pl=[0,1].map(()=>{const q=new THREE.Mesh(geo('sara',DECO.sara),MAT.toy);q.castShadow=q.receiveShadow=true;G0.add(q);return q});o.nz=new THREE.Mesh(geo('mizuN',DECO.mizuN),MAT.toy);o.g.P.kubi.add(o.nz);o.nz.position.set(0,-.4,-2.6);const L=zf('mizu');mizuPo(o,L,L,1)}
let mizuM=null;
function mizuPo(o,a,b,u){const q=sm01(u),h=L=>L?-.17:-1.1,y=lerp(h(a),h(b),q);o.wt.position.y=y;o.wt.visible=y>-1.08;o.pl.forEach((p,i)=>{const A=MZP[i][a],B=MZP[i][b],s=Math.sin(u*PI)*(a&&b!==a?1:0);p.position.set(lerp(A[0],B[0],q)-o.x,Math.max(-.93,y+.16),lerp(A[1],B[1],q)+s*(i?-.4:.5)*0-o.z);p.rotation.y=a!==b&&a?Math.sin(u*PI)*.5:0});const an=L=>L===1?-.5:L===2?.35:0,r=lerp(an(a),an(b),q);o.g.P.kubi.rotation.y=r;o.nz.visible=b>0&&u>.05;o.nz.scale.y=1.0;o.mzx=o.x-Math.sin(r)*2.6;o.my=y}
// ---------- まいコマ（歩いて いる 間）
function nzTick(dt){if(!M.deep)return;for(const o of W3.ents){if(o.k!=='gt')continue;const e=o.e;if(o.bo>0){o.bo-=dt;const u=clamp(o.bo/.4);o.g.b.scale.set(1+.14*Math.sin(u*PI),1-.2*Math.sin(u*PI),1+.14*Math.sin(u*PI));o.g.b.rotation.z=.16*Math.sin(u*18)*u}else if(o.bo){o.bo=0;yoiF(o.g)}if(o.hi>0)o.hi-=dt;if(o.sh>0){o.sh-=dt;o.g.b.rotation.z=.05*Math.sin(TT*50)*(o.sh>0?1:0)}
  if(e.tk){e.tk(o,dt);continue}
  if(e.id==='yuge'&&Math.abs(W3.pz-o.z)<22){const P=W3.sc.pools;if(Math.random()<dt*(o.open?9:26)){const X=o.x+e.mx-1.6;if(o.open)P.moku.add({x:X-.3+rnd(-.2,.2),y:1.7,z:o.z+rnd(-.2,.2),s:rnd(.6,1),L:1.1,vy:1.8,gr:.9});else P.moku.add({x:X,y:rnd(.8,1.2),z:o.z+rnd(-.15,.15),s:rnd(.7,1.1),L:rnd(.55,.8),vx:-rnd(5.5,7.5),vy:rnd(-.6,.9),vz:rnd(-.8,.8),gr:1.5})}}
  else if(e.id==='tamago'&&!o.open)o.g.P.tama.scale.y=1+.05*Math.sin(TT*2.4);
  else if(e.id==='tomato'&&!o.open&&!(o.sh>0))o.g.b.scale.set(1+.02*Math.sin(TT*2),1-.025*Math.sin(TT*2),1);
  else if(e.kd==='kaku'&&!o.open&&Math.abs(W3.px-o.x)<7&&Math.abs(W3.pz-o.z)<9&&Math.random()<dt*2.4)W3.sc.pools.kira.add({x:o.x+rnd(-.8,.8),y:rnd(.4,1.3),z:o.z+1.05,s:rnd(.5,.9),L:.9,vy:.5,face:1,vr:2});
  else if(e.kd==='jagu'&&zf('mizu')){const y=.03*Math.sin(TT*1.7);o.pl[0].position.y=o.my+.16+y;o.pl[1].position.y=o.my+.16-y;if(Math.random()<dt*9&&Math.abs(W3.pz-o.z)<20)W3.sc.pools.mizu.add({x:o.mzx+rnd(-.3,.3),y:-.1,z:66.2+rnd(-.2,.2),s:rnd(.3,.6),L:.4,vy:rnd(.8,1.8),g:6})}}
 if(M.tick)M.tick(dt)}
MAPS.daidokoro.tick=dt=>{kpStep(dt);mikanUp(dt)};
// ---------- オレンジの 坂
const MKZ=[37.6,54.4],MKX=[21,33],CKB=[[25,43],[31,47],[25,51]];
function mikanUp(dt){const on=!zf('mikan')&&W3.pz>35.5&&W3.pz<54.2&&W3.px>19.5&&W3.px<34.5&&(mode==='map'||mode==='talk');let k=W3.mk;if(!on){if(k&&k.L.length){for(const m of k.L){m.t2=(m.t2||0)+dt;m.g.scale.setScalar(Math.max(.01,1-m.t2*4))}k.L=k.L.filter(m=>{if(m.t2>.25){W3.grp.remove(m.g);return false}return true})}return}
 if(!k||k.grp!==W3.grp)k=W3.mk={L:[],t:.6,hit:k?k.hit:0,grp:W3.grp,lx:27};const as=Math.min(6,k.hit);k.t-=dt;if(k.t<=0&&mode==='map'){k.t=(1.05+.17*as)*rnd(.8,1.2);let x;do{x=rnd(MKX[0]+.6,MKX[1]-.6)}while(Math.abs(x-k.lx)<2.4);k.lx=x;const g=mkToy('mikan',DECO.mikan);W3.grp.add(g);k.L.push({g,x,z:MKZ[0],y:1.2,vy:1,v:(4.7+rnd(0,.9))*(1-.055*as),w:rnd(-.35,.35),r:0});if(gate('mkk',400))SE.pop()}
 for(const m of k.L){m.r+=m.v*dt/.72;m.z+=m.v*dt;m.x+=m.w*dt;if(m.x<MKX[0]||m.x>MKX[1])m.w*=-1;m.vy-=14*dt;m.y+=m.vy*dt;if(m.y<.7){m.y=.7;m.vy=m.vy<-2.5?-m.vy*.35:0}if(m.po){m.po+=dt;m.y+=dt*3;m.g.scale.setScalar(Math.max(.01,1-m.po*2.4))}m.g.position.set(m.x,m.y,m.z);m.g.rotation.x=m.r;
  for(const[a,b]of CKB)if(!m.po&&Math.hypot(m.x-a,m.z-b)<1.6){m.po=.01;m.v*=-.3;SE.pop();for(let i=0;i<5;i++)W3.sc.pools.moku.add({x:m.x+rnd(-.4,.4),y:.8,z:m.z+rnd(-.2,.3),s:.7,L:.45,vy:.6})}
  if(!m.po&&mode==='map'&&!W3.kb&&W3.safe<=0&&Math.hypot(m.x-W3.px,m.z-W3.pz)<1.08){m.po=.01;m.v=1;k.hit++;W3.kb={t:.62,v:7};W3.safe=1.5;stick.on=0;stick.id=null;SE.punch(1);W3.tx={s:pick(['コテン！','おっとっと！','ころりん！']),t:0,L:.7};for(let i=0;i<8;i++)W3.sc.pools.hoshi.add({x:W3.px+rnd(-.5,.5),y:rnd(.6,1.6),z:W3.pz,s:.5,L:.6,vy:1.6,vx:rnd(-2,2),face:1,vr:4});if(k.hit===3)toast('すこし ゆっくりに なったよ。クッキーの かげも つかおう！')}}
 k.L=k.L.filter(m=>{if(m.z>MKZ[1]||m.po>.42){W3.grp.remove(m.g);for(let i=0;i<4&&m.z>MKZ[1];i++)W3.sc.pools.moku.add({x:m.x+rnd(-.4,.4),y:.4,z:m.z,s:.7,L:.4,vy:.6});return false}return true})}
// ぶつかって ころがる（walk の かわり）
function korori(dt){const k=W3.kb;k.t-=dt;const z=W3.pz+k.v*dt*clamp(k.t/.4);if(!blocked(W3.px,z,.4)&&z<(k.mx||53.2))W3.pz=z;const u=1-k.t/.62;W3.me.position.set(W3.px,Math.sin(clamp(u)*PI)*.7,W3.pz);W3.me.b.rotation.x=-u*TAU;const t=W3.trail[0];if(Math.hypot(W3.px-t[0],W3.pz-t[1])>.09){W3.trail.unshift([W3.px,W3.pz,W3.ry]);if(W3.trail.length>260)W3.trail.pop()}if(k.t<=0){W3.kb=null;yoiF(W3.me)}}
// ---------- 画面の しるし
function uiNz(){for(const o of W3.ents){if(o.k!=='gt')continue;const e=o.e;if(Math.abs(o.x-W3.cx)>W3.vw*.75||Math.abs(o.z-W3.cz)>W3.vw*1.7)continue;const near0=Math.hypot(W3.px-o.x,W3.pz-o.z)<9;
  if(e.kd==='chomi'){const[a,b]=W3.scr(o.x,1.75,o.z),on=o.open||(W3.co|0)>e.i,hint=!o.open&&(W3.cf|0)>1&&(W3.co|0)===e.i,r=17+(hint?2.5*Math.sin(TT*8):0);if(hint){g.beginPath();g.arc(a,b,r+7,0,7);g.fillStyle='rgba(255,228,90,.6)';g.fill()}g.beginPath();g.arc(a,b,r,0,7);g.fillStyle=on?'#ffe45a':'#fff';g.fill();g.lineWidth=3;g.strokeStyle=on?'#e0861a':BR;g.stroke();tx('さしすせそ'[e.i],a,b+7,20,on?'#a5420a':BR,{a:'center'});continue}
  if(e.kd==='koppu'){const k=W3.kp;if(o.open||!k)continue;const L=o.hi>0,h=k.st==='in'&&k.f>1&&k.L[k.i]===e.i;if(L||h){const[a,b]=W3.scr(o.x,.7,o.z),R=30+(L?10:4*Math.sin(TT*8));g.beginPath();g.arc(a,b,R,0,7);g.fillStyle='rgba(255,240,140,'+(L?.6:.35)+')';g.fill();g.lineWidth=3.5;g.strokeStyle='#ffe45a';g.stroke()}continue}
  if(e.ui){e.ui(o,near0);continue}
  if(o.open||e.kd==='kaku'||o.hid)continue;
  if(e.kd==='suzu'){const k=W3.kp;if(near0){const[a,b]=W3.scr(o.x,1.2,o.z);bubble(!k?'ならして みて！':k.st==='in'?'まねして！ '+k.i+'／'+k.L.length:k.st==='play'?'よく きいてね…':'♪',a,b,0)}continue}
  const h={ribon:2.2,tomato:3.1,tamago:2.5,yuge:2.7,todana:2.6,hasi:2.2,kan:2.6,kukiK:2.7,reizo:3.2,taiko:2.5,mikan:2.3,jagu:3.3,tou:1.4}[e.id]||e.lh||2,hx=e.id==='hasi'?0:0;const[a,b]=W3.scr(o.x+hx,h,o.z),y=b-20-2.5*Math.sin(TT*3+o.x),R=21;
  if(e.gya&&e.gya(o)){continue}
  if(e.fr){const ok=has(e.fr);g.beginPath();g.moveTo(a-7,y+R-3);g.lineTo(a,y+R+10);g.lineTo(a+7,y+R-3);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(a,y,R,0,7);g.fillStyle=ok?'#fff8d8':'#fff';g.fill();g.lineWidth=3;g.strokeStyle=ok?'#ffb01f':'#c39a63';g.stroke();g.save();g.beginPath();g.arc(a,y,R-2,0,7);g.clip();const t=ok?frTh(e.fr):kage(e.fr);g.drawImage(t,a-R,y-R+2,R*2,R*2);g.restore();tx(ok?'！':'？',a+R-3,y-R+13,20,ok?'#ffe45a':'#fff',{a:'center',o:'#7a1f12',w:5})}
  else if(e.nin){const n=S.fr.length+1,ok=n>=e.nin,s=n+'／'+e.nin+'人',w=tw(s,14)+36;rr(a-w/2,y-14,w,28,14);g.fillStyle=ok?'#ffb01f':'#fff';g.fill();g.lineWidth=2.5;g.strokeStyle=ok?'#fff':'#c39a63';g.stroke();hito(a-w/2+15,y,13,ok?'#fff':BR);tx(s,a-w/2+26,y+5,14,ok?'#fff':BR)}
  else tx('！',a,y+10-3*Math.abs(Math.sin(TT*4)),26,'#ffe45a',{a:'center',o:'#7a1f12',w:6})}
 if(M.ui)M.ui();
 const T=W3.tx;if(T){T.t+=1/60;const u=T.t<.16?eB(T.t/.16):T.t>T.L-.18?Math.max(.01,(T.L-T.t)/.18):1;g.save();g.translate(W3.W/2,W3.H*.34);g.rotate(-.03);g.scale(u,u);tx(T.s,0,0,fit(T.s,36,W3.W-50),'#ffe45a',{a:'center',o:'#a51f1a',w:10});g.restore();if(T.t>=T.L)W3.tx=null}}
// 画面で ちょくせつ さわる（ならんだ 物を えらぶ 時）
function nzTap(x,y){if(!M.deep)return null;let b=null,q=44;for(const o of W3.ents)if(o.k==='gt'&&o.e.tp&&!o.open){if(Math.hypot(o.x-W3.px,o.z-W3.pz)>6.5)continue;const[X,Y]=W3.scr(o.x,.7,o.z),d=Math.hypot(X-x,(Y-y)*.8);if(d<q){q=d;b=o}}return b}
// つぎに する こと（台所の 国）
function nzGoal(){const K=M.k;if(!M.goal)return null;const n=nIn(K),N=NK[K].length,h=has;if(!fl['c_'+K]||n<N){for(const[k,s]of M.goal)if(typeof k==='function'?!k():k[1]==='_'?!fl[k]:!h(k))return s;if(!fl['c_'+K])return'いちばん おくへ 行こう'}
 const B=EV[K].filter(e=>e.k==='box'),b=B.filter(e=>fl[e.id]).length;return n<N?'まいごを さがそう '+n+'／'+N:b<B.length?'宝箱を さがそう '+b+'／'+B.length:'この国は ぜんぶ 見つけた！'}
MAPS.daidokoro.goal=[['ken','たすけてー！の 声を さがそう'],['z_ribon','リボンの 門を ひらこう'],['z_mizu','流しの じゃぐちを まわそう'],['tate','ふるえて いる 子を さがそう'],['z_yuge','やかんの ゆげを ふせごう'],['yumi','おーい！の 声を さがそう'],['z_todana','さしすせその とびらを ひらこう'],['z_mikan','オレンジの 坂を のぼろう'],['z_hasi','川の むこうの まとを ねらおう'],['nabe','おなかの 音を さがそう'],['z_kukiK','クッキーの かべを くだこう'],['z_tou','パンケーキの 台を つもう']];
