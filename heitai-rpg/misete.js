// 戦いの 見せ方：数字の 見える化・ふっとばし・重い 一撃・後ろの 子の 動き・とくいわざの 見せ場。計算（tatakai.js）には さわらない
'use strict';
Object.assign(DECO,{
 onpu(m){m.add(G.sp(.13,9,7),'#ffd23a',{y:-.16,x:-.1,e:.7}).add(G.cy(.03,.03,.46,6),'#ffd23a',{x:.01,y:.06,e:.7}).add(G.rb(.2,.09,.05,.03),'#ffd23a',{x:.09,y:.25,rz:-.4,e:.7})},
 onpuM(m){m.add(G.sp(.13,9,7),'#6df09a',{y:-.16,x:-.1,e:.7}).add(G.cy(.03,.03,.46,6),'#6df09a',{x:.01,y:.06,e:.7}).add(G.rb(.2,.09,.05,.03),'#6df09a',{x:.09,y:.25,rz:-.4,e:.7})},
 hosi5(m){m.add(G.st(.42,.19,.12),'#ffe45a',{e:.8})},
 hika(m){m.add(G.co(.13,1.5,8),'#fff2a8',{rx:-PI/2,z:-.75,e:.9})},
 mamoI(m){m.add(G.rb(.62,.5,.08,.05),'#4a94ff',{y:.1,e:.5}).add(G.co(.36,.42,4),'#4a94ff',{y:-.3,rx:PI,ry:0,sx:1.2,sz:.16,e:.5}).add(G.st(.17,.075,.04),'#ffffff',{y:.08,z:.07,e:.7})}
});
const MS={c:{}}; // c：見せ場に 出た 回数（順番が みんなに 回るように）
const kanma=n=>{n=Math.round(n);return n<1e3?''+n:(''+n).replace(/\B(?=(\d{3})+(?!\d))/g,',')};
const irom=(g,m)=>{if(g.mm===m||!g.ms)return;g.mm=m;for(const o of g.ms)if(!o.gho)o.material=m||MAT.toy};
// ---- 戦いの はじめ：てきとの 強さの さ
function msStart(o){MAT.mi||(MAT.mi=toyMat(false,{emissive:new THREE.Color('#2f9a4a')},1),MAT.mi.userData.iF={value:new THREE.Vector2(.05,0)},MAT.hk=toyMat(false,{emissive:new THREE.Color('#4a3208')},1),MAT.hk.userData.iF={value:new THREE.Vector2(.16,0)});
 const R=B.R=B.dps*B.pw/(B.T.D/.8),lz=S.lv-B.T.t;B.raku=!B.boss&&!o.e.oya&&R>=2.4&&lz>=5&&B.T.c<nClr();B.tobu=clamp(.22+.36*Math.log2(Math.max(1,R)),.2,1);
 B.tot=0;B.totV=0;B.totP=0;B.ukT=0;B.ukV=0;B.hr=B.hp;B.hw=0;B.hs=-9;B.fu=null;B.ukL=[];B.ukX=0;B.kaT=0;B.uk=null;B.omT=0;B.avg=B.dps*B.pw/B.al.length*1.3;B.ms=null;B.msG=.9;B.dim=0;B.msW=0;B.grn=[];B.efx=[];B.spk=[];B.doT=0;B.shT=0;B.yuT=0;B.hurN=0;
 B.ush=B.al.filter(a=>a.d.ro!=='n'&&!a.cl);B.deb=null;B.deT=.6;B.deI=Math.random()*B.ush.length|0;}
// ---- できごと：数字
function msHit(v){const e=v.e,a=v.a;B.tot+=v.n;B.totP=1;e.la=a;if(v.gat||!a||v.k!=='hit')return 0;
 const gp=B.al.length>14?2.3:1.7;if(!B.gat&&!e.mini0&&TT-B.omT>gp&&v.n>=B.avg*(B.al.length>9?3:2.1)&&v.n>=4){B.omT=TT;B.stop=Math.max(B.stop,.075);B.sk=Math.max(B.sk,.42);SE.omoi();e.nk=1;e.nkx=e.x-a.x;e.nkz=e.z-a.z;const P=BS.pools,y=e.d.boss?1.5:.7;P.wa.add({x:e.x,y,z:e.z+.4,L:.3,s:1.5,gr:1.6,rx:0,face:1});for(let i=0;i<7;i++){const q=i/7*TAU;P.hoshi.add({x:e.x,y,z:e.z+.3,s:.7,L:.32,vx:Math.cos(q)*5,vy:Math.sin(q)*5,face:1,vr:6})}return 1}return 0}
function msHurt(v){B.ukT+=v.n;B.kaT+=v.cut||0;const u=B.uk;if(u&&u.t<.6&&u.T<1.3&&u.g===!!v.g){u.n+=v.n;u.c+=v.cut||0;u.t=0;u.p=1}else B.uk={n:v.n,c:v.cut||0,t:0,T:0,p:1,g:!!v.g};
 // 受けた 数字：前の 列と 後ろの 列の あいだに ピョコッと。何人も いっしょに うけた 時は 1つに まとめる
 {const q=B.ukL[B.ukL.length-1];if(q&&q.T<.55&&!q.e){q.n+=v.n;q.t=Math.min(q.t,.12)}else{const m=B.ms&&B.ms.on&&B.ms.a.g?B.ms.a.g.position:null,mid=v.n>=B.mx*.12&&!(m&&Math.abs(m.x)<1.4&&m.z>.4);B.ukX=B.ukX>0?-1:1;B.ukL.push({n:v.n,t:0,T:0,x:mid?0:B.ukX})}}
 // へった 分は 赤く のこる：つづけて うけた 時は、まとめて 見せてから ちぢむ
 if(B.hr-B.hp<=v.n+1)B.hs=TT;if(TT-B.hs<1.4)B.hw=.6;
 // 大きい こうげきだけ、画面の ふちを 1回 赤く
 {const q=Math.max(v.n,B.uk.n*.8)/B.mx;if(q>=.08&&!B.uk.f&&(!B.fu||B.fu.t>1.2)){B.uk.f=1;B.fu={t:0,s:clamp(.4+(q-.08)*2.4)}}}
 // まもる 子が うけとめて いる しるし
 if(TT-(B.maT||-9)>.55&&!B.gat){const L=B.al.filter(a=>(a.d.p.dm||KM[a.k]==='m')&&!a.cl&&a.st<=0);if(L.length){B.maT=TT;B.hurN=TT;const a=L[(B.maI=(B.maI||0)+1)%L.length];BS.pools.mamoI.add({x:a.g.position.x,y:1.25,z:a.g.position.z-.35,s:1.15,L:.5,vy:.5,face:1,r:0});a.ut=.3}}}
// ---- 見せ場：1人ずつ、間を あけて
const msPas=a=>{const p=a.d.p,w=a.d.w;if(a.cl||a.k==='kuma'||!w.n)return'';if(w.ev||w.k==='start')return'';if(a.d.heal)return'heal';if(p.dm)return'dm';if(p.gr)return'gr';if(p.sp)return'sp';if(p.all)return'all';return''};
const msTx=a=>{const p=a.d.p,k=msPas(a);return k==='dm'?'うける ダメージ −'+Math.round(100-100*p.dm)+'％':k==='gr'?'合体わざが たまる はやさ ＋'+Math.round(p.gr*100)+'％':k==='sp'?'みんなの はやさ ＋'+Math.round(p.sp*100)+'％':k==='all'?'みんなの 力 ＋'+Math.round(p.all*100)+'％':''};
const msFree=()=>!B.ms&&B.msG<=0&&!B.over&&!B.gat&&B.intro<=0&&!B.pick&&!(B.runT>0)&&!(B.an&&B.an.t<B.an.C+.25)&&!B.pit&&!(B.nice>.25)&&!B.gb&&!B.en.some(e=>!e.dead&&(e.cast>0||e.rn>0));
const msOk=a=>{if(a.cl||a.k==='kuma')return false;let m=1e9;for(const q of B.al)if(!q.cl&&q.k!=='kuma')m=Math.min(m,MS.c[q.k]||0);return(MS.c[a.k]||0)<=m+(msPas(a)?B.msW/2.4|0:B.msW/.8|0)};
function msOn(a,tx){if(B.ms&&B.ms.a===a){if(B.ms.wait){B.ms.wait=0;return 1}if(!B.ms.on){B.ms.on=1;B.ms.t=0;msGo(a,tx);return 1}return 0}if(!msFree()||!msOk(a))return 0;B.ms={a,t:0,on:1};msGo(a,tx);return 1}
function msGo(a,tx){MS.c[a.k]=(MS.c[a.k]||0)+1;B.msW=0;const m=B.ms;m.n=a.d.n;m.w=a.d.w.n;m.tx=tx||'';m.k=a.k;a.jp=.62;B.say=B.say.filter(q=>q.big);SE.waza(a.d.w.k==='crit'?'line':a.d.w.k||'buff');const P=BS.pools,x=a.g.position.x,z=a.g.position.z;for(let i=0;i<10;i++){const q=i/10*TAU;P.kira.add({x:x+Math.cos(q)*.4,y:.4,z:z+Math.sin(q)*.3,s:1,L:.6,vx:Math.cos(q)*1.6,vy:2.6,vz:Math.sin(q),g:4,face:1,vr:5})}}
const msL=1.05;
// 玉が とんで いる 間に、名前を 先に 出す
function msUtsu(a){const m=B.ms;if(m&&m.a===a&&!m.on&&a.d.w.ev){m.on=1;m.t=0;m.wait=1;msGo(a,'')}}
function msStep(dt){const n=B.al.length;if(B.fu)B.fu.t+=dt;for(const q of B.ukL){q.t+=YM;q.T+=YM}B.ukL=B.ukL.filter(q=>q.t<1.05);if(B.hr<B.hp)B.hr=B.hp;else if((B.hw-=dt)<=0)B.hr=Math.max(B.hp,B.hr-dt*Math.max(B.mx*.3,(B.hr-B.hp)*4.5));
 if(B.ms){const m=B.ms,cs=B.an&&B.an.t<B.an.C;m.t+=m.on?YM:dt;if(B.over||B.gat||(m.on?m.t>msL:m.t>.8||m.a.st>0)||cs&&m.t>.3){B.ms=null;B.msG=m.on?(n>14?.85:.95):.25}}
 else{B.msG-=dt;if(B.msG<=0)B.msW+=dt;if(msFree()){let b=null,s=1e9;const hu=TT-B.hurN<.3;for(const a of B.al){if(a.st>0||a.mv||a.cl||a.k==='kuma'||!msOk(a))continue;const w=a.d.w,p=msPas(a);let ok=0;if(w.ev&&KOTAI&&a.d.ro==='n')ok=!a.sk&&a.stk>0&&a.wc+a.stk>=w.ev&&!(B.guard>0);else if(w.ev)ok=a.cd<.3&&a.cd>0&&!(B.guard>0)&&(a.d.ro==='h'?(a.wc+1)%w.ev===0:a.wc>=w.ev-1);else if(p==='heal')ok=a.cd<.25;else if(p==='dm')ok=hu;else if(p)ok=B.t>1.2;if(ok){const c=(MS.c[a.k]||0)+(p?.4:0)+Math.random()*.5;if(c<s){s=c;b=a}}}if(b){B.ms={a:b,t:0,on:0};const p=msPas(b);if(p&&p!=='heal'){B.ms.on=1;msGo(b,msTx(b));msPfx(b,p)}}}}
 B.dim=lerp(B.dim,B.ms||B.gat&&B.gat.k==='ryu'&&B.gat.t<B.gat.T-.5?1:0,Math.min(1,dt*(B.ms?9:6)));
 // 後ろの 子の 出番：順番に 前へ
 if(B.ush.length&&!B.over&&!B.gat){B.deT-=dt;if(B.deb&&(B.deT<=0||B.deb.st>0)){B.deb=null;B.deT=.25}if(!B.deb&&B.deT<=0)for(let i=0;i<B.ush.length;i++){const a=B.ush[(B.deI+i)%B.ush.length];if(a.cd<.75&&a.st<=0&&!a.mv){B.deb=a;B.deI=(B.deI+i+1)%B.ush.length;B.deT=1.35;break}}}else B.deb=null;
 // いつも きく わざの しるし
 const P=BS.pools;if(!B.over&&B.intro<=0&&!B.gat){const D=B.al.filter(a=>a.d.p.gr&&!a.cl);if(D.length&&B.gauge<100&&(B.doT-=dt)<=0){B.doT=.85;const a=D[(B.doI=(B.doI||0)+1)%D.length],q=a.g.position,[x,y]=W3.scr(q.x,1,q.z);a.od=.35;P.wa.add({x:q.x,y:.1,z:q.z,L:.45,s:.7,gr:1.2,rx:PI/2,ry:0});B.spk.push({x,y,t:0})}const H=B.al.filter(a=>a.d.p.sp&&a.d.p.sp>.1&&!a.cl);if(H.length&&(B.shT-=dt)<=0){B.shT=1.5;const q=H[0].g.position;H[0].od=.5;for(let i=0;i<4;i++)P.onpu.add({x:q.x+rnd(-.3,.3),y:1.4,z:q.z,s:.8,L:.7,vx:(i-1.5)*1.3,vy:1.1,vz:-1.2,face:1,r:0,vr:rnd(-1,1)})}if(B.P.slow<1&&(B.yuT-=dt)<=0){B.yuT=.3;const e=B.en.find(e=>!e.dead&&Math.random()<.4)||B.en[0];if(!e.dead)P.kira.add({x:e.x+rnd(-.6,.6),y:2.1,z:e.z,s:.45,L:.9,vy:-1.4,face:1,vr:2})}}
 for(const q of B.spk)q.t+=dt;B.spk=B.spk.filter(q=>q.t<.55);
 for(const q of B.grn){q.t-=dt;if(q.t<=0){q.b.gr=.55;P.wa.add({x:q.b.g.position.x,y:.12,z:q.b.g.position.z,L:.4,s:.6,gr:1,rx:PI/2,ry:0})}}B.grn=B.grn.filter(q=>q.t>0);
 msEfx(dt);if(B.uk&&(B.uk.T+=YM,B.uk.t+=YM)>1.05)B.uk=null;if(B.uk)B.uk.p=Math.max(0,B.uk.p-dt*6);B.totV=B.tot-B.totV<1?B.tot:lerp(B.totV,B.tot,Math.min(1,dt*9));B.totP=Math.max(0,B.totP-dt*5);B.ukV=B.ukT-B.ukV<1?B.ukT:lerp(B.ukV,B.ukT,Math.min(1,dt*9))}
// 音符を 味方へ とばす。m＝みどり（元気が もどる）
function onpuTo(a,n,m){const P=BS.pools,p=a.g.position,L=B.al.filter(b=>b!==a&&!b.cl);for(let i=0;i<n&&L.length;i++){const j=(B.onI=(B.onI||0)+7)%L.length,b=L.splice(j,1)[0],T=.5+i*.05,g=7;P[m?'onpuM':'onpu'].add({x:p.x,y:1.5,z:p.z,s:1.15,L:T+.06,vx:(b.g.position.x-p.x)/T,vz:(b.g.position.z-p.z)/T,vy:(.8-1.5)/T+g*T/2,g,face:1,r:0,vr:rnd(-2,2)});if(m)B.grn.push({b,t:T})}}
// ---- 1人ずつの からだの 動き（見た目だけ。もとの 場所は かえない）。もどり値：前へ 出る 分
function msPose(a,dt){const g=a.g,d=a.d,me=B.ms&&B.ms.a===a,wt=B.over||B.gat||B.intro>0||a.st>0||B.guard>0||B.runT>0;let to=0,rx=0,y=0,s=1;
 if(a.gr>0)a.gr-=dt;if(a.ut>0)a.ut-=dt;if(a.od>0)a.od-=dt;if(a.jp>0)a.jp-=dt;
 if(!wt){if(d.ro==='f'){const rdy=!a.mv&&a.cd<.42||a.at>0;to=me?1.5:a===B.deb?1.15:rdy?.42:0;if(!a.mv&&a.at<=0&&a.cd<.42){const u=1-a.cd/.42;rx=.42*u;s=1+.1*u;y=.06*u}else if(a.at>0){const u=1-a.at/.32;rx=-.45*Math.sin(Math.min(1,u*1.3)*PI);y=.16*Math.sin(u*PI)}}
  else if(KOTAI&&d.ro==='n'&&!a.sk&&a.at<=0){if(a.yo>0)a.yo-=dt;y=.09*Math.abs(Math.sin(TT*6.2+a.hx*2.1))+(a.yo>0?.42*Math.sin((1-a.yo/.3)*PI):0)}
  else if(d.ro==='h'){to=me?1.3:a===B.deb?.95:0;const b=TT*7.2+a.k.length;y=Math.abs(Math.sin(b))*(a===B.deb||me?.2:.09);g.b.rotation.z=(a===B.deb||me?.24:.12)*Math.sin(b);if(a.od>0)y+=.35*Math.sin(clamp(a.od/.9)*PI)}}
 if(a.jp>0){const u=1-a.jp/.62;y+=1.15*Math.sin(u*PI);s*=1+.28*Math.sin(u*PI)}if(a.ut>0&&!wt){s*=1+.1*Math.sin(a.ut/.3*PI);rx=-.12}
 a.fz=lerp(a.fz||0,to,Math.min(1,dt*(to>(a.fz||0)?11:6)));a.fs=lerp(a.fs||1,s*(me?1.16:a===B.deb?1.08:1),Math.min(1,dt*16));if(!a.cl)irom(g,a.gr>0?MAT.mi:me?MAT.hk:MAT.toy);a.py=y;a.prx=rx;return a.fz}
// ---- てきが ふっとぶ：強いほど 遠くへ
function msTobu(e,dt){const g0=e.g,s=g0.s0*(e.mini?.62:1),k=B.tobu*(e.oya?.6:1),T=.42+.4*k;if(!e.fk){e.fk=1;const a=e.la||B.al[0];let x=e.x-(a.gat?0:a.x),z=e.z-a.z;z=Math.min(z,-.35);const l=Math.hypot(x,z)||1,D=.9+7.4*k*k;e.fx0=g0.position.x;e.fz0=g0.position.z;e.vx=x/l*D+rnd(-.5,.5);e.vz=z/l*D;e.vh=1+3.1*k;e.vs=(Math.random()<.5?-1:1)*rnd(9,15)}
 const u=e.dt/T;if(u>=1){if(g0.visible){g0.visible=false;const P=BS.pools;if(k>.62&&(!e.mini||e.id%2)){P.kira.add({x:g0.position.x,y:g0.position.y,z:g0.position.z,s:1.7,L:.4,face:1,vr:5})}else P.moku.add({x:g0.position.x,y:.4,z:g0.position.z,s:.8,L:.4,vy:.5})}return}
 const q=1-Math.pow(1-u,1.7);g0.position.set(e.fx0+e.vx*q,k>.62?e.vh*Math.sin(u*PI*.62):Math.sin(u*PI)*e.vh,e.fz0+e.vz*q);g0.rotation.y+=dt*e.vs;g0.b.rotation.z+=dt*e.vs*.7;g0.scale.setScalar(s*(1-.62*u*u));if(k>.5&&Math.random()<dt*(KOTAI&&B.al.length>9?7:22))BS.pools.moku.add({x:g0.position.x,y:g0.position.y+.3,z:g0.position.z,s:.4,L:.3})}
// ---- とくいわざの 大きな 形（後ろの 子だけ）
const EFG={},efM=c=>EFG[c]||(EFG[c]=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide}));
const efGeo=k=>EFG['g'+k]||(EFG['g'+k]=k==='ring'?new THREE.RingGeometry(.78,1,40).rotateX(-PI/2):k==='beam'?new THREE.CylinderGeometry(1,1,1,14,1,true).rotateX(PI/2):k==='niji'?new THREE.TorusGeometry(1,.06,6,30,PI):new THREE.SphereGeometry(1,16,12));
const efAdd=(k,c,L,up)=>{const m=new THREE.Mesh(efGeo(k),efM(c));m.renderOrder=2;B.gp.add(m);const q={m,t:0,L,up};B.efx.push(q);up(m,0);return q};
function msEfx(dt){for(const q of B.efx){q.t+=dt;const u=Math.min(1,q.t/q.L);q.up(q.m,u);if(u>=1){B.gp.remove(q.m);q.d=1;if(q.end)q.end()}}B.efx=B.efx.filter(q=>!q.d)}
const efRing=(x,z,R,c,L=.55,y=.07)=>efAdd('ring',c,L,(m,u)=>{const s=Math.max(.01,R*(1-Math.pow(1-u,2.4)));m.position.set(x,y,z);m.scale.set(s,1,s);m.material.opacity=.85*(1-u*u)});
const efBeam=(a,e,c,w)=>{const p=a.g.position,x0=p.x,z0=p.z,y=.95,l=Math.hypot(e.x-x0,e.z-z0)||1,dx=(e.x-x0)/l,dz=(e.z-z0)/l,Ln=l+4;for(const[cc,ww]of[[c,1],['#ffffff',.45]])efAdd('beam',cc,.5,(m,u)=>{const k=Math.min(1,u*7),r=w*ww*(u<.7?1+.12*Math.sin(u*60):1-(u-.7)/.3)+.001;m.position.set(x0+dx*Ln*k/2,y,z0+dz*Ln*k/2);m.rotation.y=Math.atan2(dx,dz);m.scale.set(r,r,Math.max(.01,Ln*k));m.material.opacity=ww<1?.95:.62})};
const efTama=(x,z,c,r,f,dx=2.2)=>{const q=efAdd('sp',c,.24,(m,u)=>{m.position.set(x+dx*(1-u),.4+6.2*(1-u),z+1.6*(1-u));m.scale.setScalar(r);m.material.opacity=.95});q.end=f;return q};
const bara=(k,x,z,n,o={})=>{const P=BS.pools[k];for(let i=0;i<n;i++){const q=i/n*TAU+rnd(0,.3),v=(o.v||4)*rnd(.7,1.1);P.add({x,y:o.y||.5,z,s:rnd(.8,1.4)*(o.s||1),L:rnd(.45,.75),vx:Math.cos(q)*v,vz:Math.sin(q)*v*.8,vy:rnd(1.5,4),g:7,face:o.fa===0?undefined:1,vr:rnd(-5,5)})}};
function msHade(a,e){const k=S.evo[a.k]||a.k,x=e?e.x:0,z=e?e.z:-1.5,P=BS.pools,by=e&&e.d.boss?1.4:.7;
 if(k==='ahiru')efTama(x,z,'#5fc4ff',.75,()=>{efRing(x,z,2.4,'#8fdcff');bara('mizu',x,z,16,{fa:0,s:1.4});bara('awaP',x,z,8);SE.wash()});
 else if(k==='heli'||k==='toride'||k==='taiho')efTama(x,z,k==='heli'?'#ff8a3a':'#4a4658',k==='heli'?.42:.62,()=>{efRing(x,z,2.5,'#ffb04a');bara('hi',x,z,14,{fa:0,s:1.5});bara('moku',x,z,9);SE.boom(1);B.sk=Math.max(B.sk,.22)},k==='heli'?.2:-2.4);
 else if(k==='mahou'||k==='daimahou'||k==='snow'){const n=k==='daimahou'?20:13,c=k==='snow'?'#dff4ff':'#ffe45a';for(let i=0;i<n;i++){const L=.34,d=i*(k==='daimahou'?.03:.035),q=i*2.4,R=1.9*Math.sqrt((i+.5)/n),X=x+Math.cos(q)*R,Z=z+Math.sin(q)*R*.75,vx=-2.6/L,vy=-5/L,o={x:X+2.6-vx*d,y:5.4-vy*d,z:Z,L,t:-d,vx,vy};if(k==='snow')P.kira.add({...o,s:1.7,face:1,vr:6});else{P.hosi5.add({...o,s:rnd(.9,1.4),face:1,vr:9});if(i%2)P.kira.add({...o,x:o.x+.5,y:o.y+.9,s:.9,face:1,vr:6})}}efRing(x,z,2.7,c,.75);bara('kira',x,z,12)}
 else if(k==='robo'||k==='uchu'||k==='roke'){efBeam(a,e,k==='robo'?'#58d8ff':k==='uchu'?'#ffe45a':'#ff8a3a',.34);bara(k==='roke'?'hi':'kira',x,z,14,{fa:k==='roke'?0:1});efRing(x,z,1.8,k==='robo'?'#9fe8ff':'#ffe9a0');SE.ray()}
 else if(k==='yumi'||k==='teppo'){efBeam(a,e,'#ffe9a0',.13);efRing(x,z,1.7,'#ffd23a');for(let i=0;i<2;i++)P.wa.add({x,y:by,z:z+.4,L:.35+i*.12,s:1.4+i*.5,gr:1.6,rx:0,face:1});bara('hoshi',x,z,10,{y:by})}
 else if(k==='ninja'){for(let i=0;i<5;i++){const p=a.g.position,L=.26;P.hoshi.add({x:p.x+(i-2)*.25,y:1,z:p.z,s:1.4,L,vx:(x+(i-2)*.2-p.x)/L,vz:(z-p.z)/L,vy:0,face:1,vr:18})}efRing(x,z,1.7,'#a07aff');bara('moku',x,z,7)}
 else if(k==='awahei'||k==='yuki'){const c=k==='yuki'?'#a8e4ff':'#ffc4e8';efAdd('sp',c,.95,(m,u)=>{const r=(e.d.boss?2.1:1)*(u<.2?eB(u/.2):u>.85?1+(u-.85)*2:1);m.position.set(e.x,by,e.z);m.scale.setScalar(Math.max(.01,r));m.material.opacity=.42*(u>.85?1-(u-.85)/.15:1)});bara('awaP',x,z,14);efRing(x,z,1.9,c)}
 else if(k==='crayon'){['#ee4036','#ffb52e','#ffe45a','#45c070','#4a94ff'].forEach((c,i)=>efAdd('niji',c,1.05,(m,u)=>{const r=(4.1-i*.3)*(u<.35?eB(u/.35):1);m.position.set(0,.1,1.2);m.scale.set(Math.max(.01,r),Math.max(.01,r*.8),2.6);m.material.opacity=.8*(u>.7?1-(u-.7)/.3:1)}));bara('kira',0,1.6,12)}
 else{const c=k==='rappa'||k==='shiki'?'#6df09a':'#ffe45a',p=a.g.position;efRing(p.x,p.z,5,c,.8);efRing(p.x,p.z,3,c,.6);onpuTo(a,7,1)}}
// いつも きく わざの 見せ場
function msPfx(a,p){const P=BS.pools,q=a.g.position;if(p==='dm'){efRing(0,1.8,4.6,'#7ab8ff',.7);for(let i=0;i<7;i++)P.mamoI.add({x:-3.3+i*1.1,y:.9,z:-.1+Math.abs(i-3)*.12,s:1.2,L:.75,vy:.35,face:1,r:0})}else{a.od=.9;efRing(q.x,q.z,4,p==='gr'?'#ffb52e':'#ffe45a',.7);for(let i=0;i<9;i++)P.onpu.add({x:q.x,y:1.4,z:q.z,s:1.1,L:.8,vx:Math.cos(i*.7)*3,vz:Math.sin(i*.7)*2,vy:2.2,g:3,face:1,r:0,vr:rnd(-2,2)});if(p==='gr'){const[x,y]=W3.scr(q.x,1.2,q.z);for(let i=0;i<5;i++)B.spk.push({x:x+rnd(-20,20),y:y+rnd(-14,14),t:-i*.06})}}}
// ---- 画面の 上：数字・見せ場
function msDim(W,H,py){if(B.dim<.03||!B.ms&&!B.dmX)return;if(B.ms){const p=B.ms.a.g.position;[B.dmX,B.dmY]=W3.scr(p.x,p.y+.7,p.z)}const q=g.createRadialGradient(B.dmX,B.dmY,34,B.dmX,B.dmY,150),a=.36*B.dim;q.addColorStop(0,'rgba(24,12,50,0)');q.addColorStop(.35,'rgba(24,12,50,'+a*.25+')');q.addColorStop(1,'rgba(24,12,50,'+a+')');g.fillStyle=q;g.fillRect(0,0,W,py);if(B.ms){g.save();g.globalAlpha=B.dim;rays(B.dmX,B.dmY,74,12,'rgba(255,240,150,.3)');g.restore()}else if(B.dim<.05)B.dmX=0}
// ゴールの あとの 大群：たおした かず
function muUi(W,H,y){if(!B.mu||B.intro>.2)return;if(B.knS!==B.kn){B.knT=TT;B.knS=B.kn}const n=B.kn,Y=H*.645,u=1+.34*Math.max(0,1-(TT-(B.knT||0))*6),c=n>=50?'#ff6ad0':n>=30?'#ffb52e':n>=10?'#ffe45a':'#ffffff';if(!n)return;g.save();const w=tw(''+n,46);g.translate(14,Y);g.rotate(-.06);tx('たい',w+8,0,18,'#fff',{o:'#7a1f12',w:6});g.translate(w/2,0);g.scale(u,u);tx(''+n,0,0,46,c,{a:'center',o:'#a51f1a',w:10});g.restore();if(n>=30){const s=n>=50?'だいむそう！！':'むそう！';tx(s,16,Y-46,19,c,{o:'#7a1f12',w:7})}}
function msUi(W,H,y,py){
 // 与えた 合計と れんぞく
 if((B.tot>0||B.ukT>0)&&!B.gb){const s=kanma(B.totV),p=1+.1*B.totP,z=fit(s,40,148),Y=y+146,sh=B.pit||B.nice>.25?.55:1;g.save();g.globalAlpha=sh;g.save();g.translate(W-14,Y);g.scale(p,p);tx(s,0,0,z,'#ffe45a',{a:'right',o:'#a5321a',w:9});g.restore();tx('あたえた 合計',W-14,Y-z*.86-3,12,'#fff',{a:'right',o:'#7a2a12',w:4});{const v=kanma(B.ukV),q=1+.12*(B.uk?B.uk.p:0),zz=20;g.save();g.translate(W-14,Y+23);g.scale(q,q);tx(v,0,0,zz,'#ff7a68',{a:'right',o:'#6a1212',w:6});g.restore();tx('うけた 合計',W-20-tw(v,zz),Y+22,12,'#fff',{a:'right',o:'#7a2a12',w:4})}if(B.kon>=5&&B.konT>0){g.globalAlpha=sh*Math.min(1,B.konT*2);tx(B.kon+' れんぞく',W-14,Y+39,13,'#ffd0a0',{a:'right',o:'#7a2a12',w:4})}g.restore()}
 // 見せ場の おび
 const m=B.ms;if(m&&m.on&&!(B.an&&B.an.t<B.an.C)){const t=m.t,u=t<.14?eB(t/.14):t>msL-.14?Math.max(0,(msL-t)/.14):1,back=m.a.d.ro!=='n',s=m.w+(/[！!]$/.test(m.w)?'':'！'),z=fit(s,23,172),w=Math.max(tw(s,z),tw(m.n,14),m.tx?tw(m.tx,11.5,'b'):0)+88,h=m.tx?70:60,X=-w-20+(w+20)*u,Y=Math.max(y+168,H*.27);g.save();g.beginPath();g.moveTo(X-20,Y);g.lineTo(X+w+6,Y);g.lineTo(X+w-14,Y+h);g.lineTo(X-20,Y+h);g.closePath();const K=KUMI[KM[m.k]]||KUMI.t;g.fillStyle=K.c;g.fill();g.lineWidth=3.5;g.strokeStyle='#ffe08a';g.stroke();g.drawImage(m.k==='kuma'?kumaTh():frTh(m.k),X-2,Y-14,78,78);tx(m.n,X+74,Y+20,14,'#fff6d8',{o:K.d,w:4});tx(s,X+74,Y+46,z,'#fff',{o:K.d,w:5.5});if(m.tx)tx(m.tx,X+74,Y+62,11.5,'#fff',{f:'b'});g.restore()}}
// 元気の バー（へった 分は 赤く のこる）・受けた 数字は まん中・まもりで へった 分は バーの 右に 小さく
function msBar(x,y,w){const u=B.hp/B.mx,r=B.hr/B.mx;heartI(x+8,y+6.5,8,'#ff5f7a');bar(x+20,y,w-20,15,r>u+.002?r:0,'#e5121c');if(u>0)bar(x+20,y,w-20,15,u,u<.3?'#ff9a2a':u<.55?'#ffd21f':'#5ed07a','rgba(0,0,0,0)')}
function msUke(W,py){for(const q of B.ukL){const u=Math.pow(clamp((q.n/B.mx-.01)/.22),.75),s='−'+kanma(q.n),z=fit(s,lerp(21,52,u),210),t=q.t,[a,b]=W3.scr(0,.2,KOTAI?1.95:1.3),h=t<.3?Math.sin(t/.3*PI)*(16+18*u):t<.5?Math.sin((t-.3)/.2*PI)*(5+5*u):0,k=t<.08?.4+.9*t/.08:t<.18?1.3-.3*(t-.08)/.1:1;g.save();g.globalAlpha=Math.min(1,(1.05-t)*5);g.translate(clamp(a+q.x*W*.17,tw(s,z)/2+12,W-tw(s,z)/2-12),b+z*.24-h);g.scale(k,k);tx(s,0,0,z,u>.35?'#ff2418':'#ff4a3a',{a:'center',o:'#fff',w:lerp(6,11,u)});g.restore()}
 const u=B.uk;if(!u||!(u.c>0))return;const v=kanma(u.c),w=tw('−'+v,12.5)+30,x=W-12-w;g.save();g.globalAlpha=Math.min(1,(1.05-u.t)*4);rr(x,py-3,w,19,9.5);g.fillStyle='#2f7be8';g.fill();g.lineWidth=2;g.strokeStyle='#fff';g.stroke();shieldI(x+12,py+6.5,6);tx('−'+v,x+22,py+11,12.5,'#fff');g.restore()}
function msFuti(W,H){const f=B.fu;if(!f||f.t>.6)return;const a=.78*f.s*(f.t<.06?f.t/.06:Math.pow(1-(f.t-.06)/.54,1.4)),d=44+46*f.s,c=q=>'rgba(255,28,20,'+a*q+')';for(const[x,y,X,Y,rx,ry,w,h]of[[0,0,d,0,0,0,d,H],[W,0,W-d,0,W-d,0,d,H],[0,0,0,d,0,0,W,d],[0,H,0,H-d*.6,0,H-d*.6,W,d*.6]]){const G=g.createLinearGradient(x,y,X,Y);G.addColorStop(0,c(1));G.addColorStop(.4,c(.42));G.addColorStop(1,c(0));g.fillStyle=G;g.fillRect(rx,ry,w,h)}}
function msSpk(W,py){for(const q of B.spk){if(q.t<0)continue;const u=q.t/.55,v=u*u,x=lerp(q.x,W-70,v),y=lerp(q.y,py+67,v)-60*Math.sin(u*PI)*.6;g.beginPath();g.arc(x,y,5.5*(1-.3*u),0,7);g.fillStyle='#ffc93a';g.fill();g.lineWidth=2;g.strokeStyle='#fff6d8';g.stroke()}}
