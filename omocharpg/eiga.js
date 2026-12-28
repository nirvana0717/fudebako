// ムービー：短い カットを ならべて 見せる。
// カット {d 秒, st ぶたい, in(c) 人を おく, up(c,t,u,dt) 動き（t だけで 決まる）, cam(t,u)→[目 x,y,z, 見る 所 x,y,z, 広さ], tx [[はじめ,おわり,字]], fk [[はじめ,おわり,ことば,人,高さ]], sd [[時こく,音]], tr 入り方, so 曲}
'use strict';
const EIGA={};let EG=null;
// 0〜1 なめらかに
const sm01=u=>{u=clamp(u);return u*u*(3-2*u)},seg=(t,a,b)=>sm01((t-a)/(b-a)),mixA=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u));
// ---------- 人：顔を かえられる
const acF=(k,f)=>m=>{FACE=f;if(k==='kuma'){MD('taiko')(m);HATA(m)}else if(SMD[k])SMD[k](m,0,TOY[k].c);else MD(EN[k]&&!MODELS[k]?EN[k].src:k)(m);FACE='n'};
function mkAc(k,f='n',s){const g=mkToy('g_'+k+'_'+f,acF(k,f));g.k=k;g.f0=f;g.f1=f;g.s0=s||(k==='kuma'?1.42:k==='tsumiki'?1.4:FR[k]?mkS0(k):EN[k]?EN[k].s:1.4);g.scale.setScalar(g.s0);g.bk=Math.random()*3;return g}
const mkS0=k=>SMD[k]?1.18:({ahiru:1.35,kikansha:1.45,heli:1.5,dice:1.35,crayon:1.3,dragon:1.4,kaiju:1.25,snow:1.2}[k]||1.25);
function setF(g,f){if(g.f1===f)return;g.f1=f;const L=partsOf('g_'+g.k+'_'+f,acF(g.k,f));for(const p of L)if(g.P[p.n])g.P[p.n].geometry=p.g}
const kaoF=(g,f)=>{g.f0=f};
// 立つ 所と 向き
const at=(g,x,z,ry=0,y=0)=>{g.position.set(x,y,z);g.rotation.y=ry};
const yoi=g=>{g.b.position.set(0,0,0);g.b.rotation.set(0,0,0);g.b.scale.set(1,1,1)}; // 体を もどす
// とぶ：t0 から d 秒で 高さ h。前に しゃがみ、あとに つぶれる
const tobu=(g,t,t0,h=.6,d=.45)=>{const u=(t-t0)/d;if(u<-.35||u>1.4)return 0;if(u<0){const q=(u+.35)/.35;g.b.scale.y*=1-.16*Math.sin(q*PI);return 0}if(u>1){const q=(u-1)/.4;g.b.scale.y*=1-.2*Math.sin(q*PI);g.b.scale.x*=1+.1*Math.sin(q*PI);return 0}const y=4*h*u*(1-u);g.b.position.y+=y;g.b.scale.y*=1+.1*Math.sin(u*PI);return y};
const aruku=(g,t,sp=11,a=1)=>hop(g,t*sp,a,1);
const furu=(g,t,sp=9,a=.18)=>{g.b.rotation.z+=Math.sin(t*sp)*a}; // ゆれる・手を ふる かわり
const kowai=(g,t)=>{g.b.position.x+=Math.sin(t*46)*.025}; // ブルブル
// ---------- ぶたい
const SORA={hiru:['#5ab4ee','#d8eff6'],asa:['#78b4ea','#ffe0b0'],yoru:['#141a44','#3a3478'],hako:['#120c1c','#2a1a24'],yane:['#0f1438','#3a2f70']};
const mkSora=(a,b)=>{const q=new THREE.SphereGeometry(90,20,14),p=q.attributes.position,l=[],A=cv3(a),B=cv3(b);for(let i=0;i<p.count;i++){const u=clamp(p.getY(i)/30);l.push(lerp(B.r,A.r,u),lerp(B.g,A.g,u),lerp(B.b,A.b,u))}q.setAttribute('color',new THREE.Float32BufferAttribute(l,3));const m=new THREE.Mesh(q,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,depthWrite:false,fog:false}));m.renderOrder=-9;m.frustumCulled=false;return m};
const akaruku=(s,L)=>{const h=s.children.find(o=>o.isHemisphereLight);h.color.set(L[0]);h.groundColor.set(L[1]);h.intensity=L[2];s.sun.color.set(L[3]);s.sun.intensity=L[4]};
const LTS={hiru:['#ffffff','#f0c8a8',1.5,'#fff2da',2.2],asa:['#fff4e0','#f0b890',1.4,'#ffe0a8',2.5],yoru:['#8c98e8','#4a4488',1.05,'#a8b8ff',.75],hako:['#8a7aa0','#4a3440',.62,'#ffdc9a',1.15],hikaru:['#ffeccc','#b08060',1.1,'#ffe2a0',1.9]};
const setS=(s,sora,lt)=>{if(s.sora)s.remove(s.sora);s.sora=mkSora(...SORA[sora]);s.add(s.sora);akaruku(s,LTS[lt||sora])};
// 光の 丸・光の はしら（うすく 足す）
const hikM={};const maruH=(c,r,o=.5)=>{const k=c+o;hikari(0);const m=new THREE.Mesh(HIK.g,hikM[k]||(hikM[k]=new THREE.MeshBasicMaterial({vertexColors:true,color:c,transparent:true,opacity:o,depthWrite:false,blending:THREE.AdditiveBlending})));m.scale.setScalar(r*2);m.position.y=.05;return m};
const hasira=(c,r,h,o)=>{const q=new THREE.CylinderGeometry(r*.55,r,h,28,8,true),p=q.attributes.position,l=[];for(let i=0;i<p.count;i++){const v=.25+.75*Math.pow(clamp(p.getY(i)/h+.5),1.2);l.push(v,v,v)}q.setAttribute('color',new THREE.Float32BufferAttribute(l,3));const m=new THREE.Mesh(q,new THREE.MeshBasicMaterial({color:c,vertexColors:true,transparent:true,opacity:o,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));m.position.y=h/2;m.geo1=q;return m};
// 地図の 写し（いまの きろくに かんけい なく、はじめの すがた）
const chizuC=k=>{const f=fl;fl={};const m={...MAPS[k],sc:null,rows:null};buildMap(m);fl=f;return m.sc};
const BUTAI={
 machi:()=>chizuC('machi'),daidokoro:()=>chizuC('daidokoro'),
 // 国の 小さな ぶたい
 ...Object.fromEntries(['daidokoro','ofuro','niwa','hon','yane'].map(k=>['f_'+k,()=>mkField(k)])),
 // おもちゃばこの 中
 hako:()=>{const s=newScene({sky:'#120c1c',lt:LTS.hako}),M=new Mod(),rn=mkRng(12),w=['#a8683a','#9a5c32','#b27244'];
  for(let i=-6;i<6;i++)M.add(G.rb(.98,.2,13,.03,1),w[(i+9)%3],{x:i+.5,y:-.1,z:-1});for(let j=0;j<7;j++){const c=w[(j*2)%3];M.add(G.rb(12.4,.98,.3,.05,1),c,{y:j+.5,z:-5});for(const q of[-1,1])M.add(G.rb(.3,.98,13,.05,1),w[(j+1)%3],{x:q*4.6,y:j+.5,z:-1})}
  const T=[['#ee5a4a',-2.6,-3.2,.9,.3],['#4a8fe8',-1.7,-3.9,.9,.1],['#ffc93a',-2.2,-3.6,.8,.7,.9],['#5fc070',2.7,-3.3,1,.4],['#ff8ac0',3.3,-2.4,.8,1],['#a06bd8',-3.6,-1.4,.8,.2],['#ffc93a',3.7,-.4,.7,.6],['#4a8fe8',-3.7,.9,.7,1.1]];for(const[c,x,z,q,r,y=0]of T)M.add(G.rb(q,q,q,.07,1),c,{x,y:q/2+y,z,ry:r}).add(G.rb(q*.55,q*.55,q*1.02,.04,1),'#fff3d8',{x,y:q/2+y,z,ry:r});
  M.add(G.sp(.62,20,14),'#ee5a4a',{x:1.7,y:.6,z:-3.9}).add(G.to(.62,.07,TAU,26),'#ffe9a0',{x:1.7,y:.6,z:-3.9,rx:.5,ry:.4});for(let i=0;i<4;i++)M.add(G.cy(.1,.1,1.5,8),['#ff8a3a','#5ab7f0','#8fd06a','#ff6a9a'][i],{x:-.6+i*.32,y:.1,z:-4.2+rn()*.5,rz:PI/2,ry:rn()*3});
  const o=new THREE.Mesh(M.one(),MAT.toy);o.receiveShadow=true;s.add(o);s.geos=[o.geometry];s.hk=hasira('#ffd890',1.15,8.5,.2);s.hk.rotation.z=.12;s.hk.position.set(.45,4.1,-.6);s.add(s.hk);s.geos.push(s.hk.geo1);s.mr=maruH('#ffcf80',1.7,.5);s.mr.position.set(0,.03,-.6);s.add(s.mr);return s}
};
// 国ごとの ぶたい（戦いの けしきと 同じ 物を、まるい しきもの なしで）
function mkField(k){const th=KS[k],sc=newScene(th),M0=new Mod(),g0=new Mod(),pa=th.pa,yu=th.yu;for(let i=-14;i<14;i++)for(let j=-20;j<14;j++){const p=Math.abs(i+.5)<3;g0.add(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),p?pa[pa.length>2?(i&1)+(j&1):(i+j)&1]:Math.abs(i+.5)<6?yu[((i>>1)+20)%yu.length]:th.gr[(i+j)&1],{x:i+.5,y:p?.01:0,z:j+.5})}
 for(const[d,x,z,s,ry]of BSET[k]){DECO[d](sub(M0,x,z,s,ry));if(Math.abs(x)>4)DECO[d](sub(M0,x*1.75,z*.8-3,s*1.2,ry+1))}const rn=mkRng(77+k.length*9),sk=SAKU[k==='daidokoro'?'hana':k];for(let i=-10;i<10;i+=2)for(let j=-13;j<8;j+=2)if(Math.abs(i+1)>3.2)sk(M0,i,j,3,rn);
 const fm=new THREE.Mesh(g0.one(),MAT.gn);fm.receiveShadow=true;sc.add(fm);const o=new THREE.Mesh(M0.one(),MAT.toy);o.castShadow=o.receiveShadow=true;sc.add(o);sc.geos=[fm.geometry,o.geometry];return sc}
// ---------- うごかす
// k どの ムービー、cb おわったら（とばしても よばれる。1 さいごまで 見た、0 とばした）
function eiga(k,cb){if(EG)return;const m=EIGA[k];EG={k,m,i:-1,t:0,T:0,cb,S:{},q:[],m0:mode,ov0:ov,t0:TT};ov=null;mode='eiga';toastQ=[];stick.on=0;stick.id=null;playSong('');for(const s of new Set(m.cut.map(c=>c.st)))EG.q.push(()=>{EG.S[s]=BUTAI[s]()});const A=Object.entries(m.kao||{});for(let i=0;i<A.length;i+=4)EG.q.push(()=>{for(const[a,f]of A.slice(i,i+4))for(const q of f)partsOf('g_'+a+'_'+q,acF(a,q))});EG.n=EG.q.length}
function cutTo(i){const E=EG;if(E.g&&E.g.parent)E.g.parent.remove(E.g);const c=E.m.cut[i];E.i=i;E.t=0;E.c=c;E.si=0;E.sc=E.S[c.st];E.g=new THREE.Group();E.sc.add(E.g);E.a={};if(!E.P)E.P=mkPools(E.sc);for(const k in E.P){E.P[k].l=[];E.P[k].m.count=0;E.sc.add(E.P[k].m)}W3.say=[];
 E.put=(id,k,f,x,z,ry,s)=>{const g=mkAc(k,f,s);at(g,x,z,ry);E.g.add(g);return E.a[id]=g};E.add=o=>{E.g.add(o);return o};if(c.ld)setS(E.sc,c.ld[0],c.ld[1]);const[sx,sz,sr]=c.sun||[0,0,9];sunR(E.sc,sr);sunTo(E.sc,sx,sz);c.in(E);if(c.so!==undefined)playSong(c.so);eigaCut(0)}
function eigaCut(dt){const E=EG,c=E.c,t=E.t,u=clamp(t/c.d);for(const k in E.a)yoi(E.a[k]);c.up&&c.up(E,t,u,dt);for(const k in E.a){const a=E.a[k],b=(E.T+a.bk)%3.1<.11&&'nko'.includes(a.f0);setF(a,b?'z':a.f0)}
 while(c.sd&&E.si<c.sd.length&&t>=c.sd[E.si][0])c.sd[E.si++][1]();const C=W3.cam,q=c.cam(t,u),f=q[6]||30;if(C.fov!==f){C.fov=f;C.updateProjectionMatrix()}const y=c.yure?c.yure(t):0;C.position.set(q[0]+rnd(-1,1)*y,q[1]+rnd(-1,1)*y,q[2]);C.lookAt(q[3],q[4],q[5]);if(q[7])C.rotateZ(q[7]);C.updateMatrixWorld();if(E.sc.sora)E.sc.sora.position.copy(C.position);for(const k in E.P)E.P[k].up(dt)}
function eigaUp(dt){const E=EG;if(E.i<0){E.w=(E.w||0)+dt;if(E.w>.3){if(E.q.length)E.q.shift()();else if(E.w>.7){cutTo(0)}}return}
 if(E.e){E.e+=dt;if(E.e>.5)return eigaEnd()}E.t+=dt;E.T+=dt;if(E.t>=E.c.d&&!E.e){if(E.i+1<E.m.cut.length){const o=E.t-E.c.d;cutTo(E.i+1);E.t=Math.min(o,.05)}else{E.e=.001;E.fin=1}}eigaCut(dt)}
const eigaSkip=()=>{const E=EG;if(!E||E.e)return;SE.tap();if(E.i<0)return eigaEnd();E.e=.001;E.fin=E.i===E.m.cut.length-1?1:0};
function eigaEnd(){const E=EG;EG=null;W3.say=[];for(const s in E.S){const q=E.S[s];for(const o of q.geos||[])o.dispose();if(q.sora)q.sora.geometry.dispose();q.sun.shadow.map&&q.sun.shadow.map.dispose()}if(E.P)for(const k in E.P){E.P[k].m.material.dispose();E.P[k].m.dispose()}W3.cam.fov=30;W3.cam.updateProjectionMatrix();mode=E.m0;ov=E.ov0;if(M){camTo(1);playSong(mode==='title'?'':M.song)}au.cut();E.cb&&E.cb(E.fin?1:0)}
// ---------- 上に かく 物
const fuki=(L,x,y,u)=>{L=L.split('/');const z=18,w=Math.max(...L.map(s=>tw(s,z)))+34,h=20+L.length*25,cx=clamp(x,w/2+10,W3.W-w/2-10),X=cx-w/2,Y=y-h-14;g.save();g.translate(x,y);g.scale(u,u);g.translate(-x,-y);rr(X+2,Y+4,w,h,20);g.fillStyle='rgba(20,8,30,.35)';g.fill();const p=clamp(x,X+26,X+w-26);g.beginPath();g.moveTo(p-10,Y+h-3);g.lineTo(p+(x-p)*.5,Y+h+13);g.lineTo(p+10,Y+h-3);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=3;g.strokeStyle=BR;g.stroke();rr(X,Y,w,h,20);g.fillStyle='#fff';g.fill();g.stroke();g.beginPath();g.moveTo(p-8,Y+h-1.6);g.lineTo(p+(x-p)*.45,Y+h+9);g.lineTo(p+8,Y+h-1.6);g.closePath();g.fill();L.forEach((s,i)=>tx(s,cx,Y+31+i*25,z,BR,{a:'center'}));g.restore()};
function uiEiga(){const W=W3.W,H=W3.H,E=EG;if(!E)return;const bt=ST+58,bb=SB+132;
 if(E.i<0){g.fillStyle='#0c0814';g.fillRect(0,0,W,H);const u=E.n?1-E.q.length/E.n:1;for(let i=0;i<5;i++){g.beginPath();g.arc(W/2+(i-2)*22,H/2,5,0,7);g.fillStyle=u*5>i?'#ffd06a':'rgba(255,255,255,.18)';g.fill()}}
 else{const c=E.c,t=E.t;
  if(c.kage){const q=g.createRadialGradient(W/2,H*.46,W*.35,W/2,H*.46,H*.5);q.addColorStop(0,'rgba(10,6,30,0)');q.addColorStop(1,`rgba(10,6,30,${c.kage})`);g.fillStyle=q;g.fillRect(0,0,W,H)}
  if(c.ue)c.ue(E,t);for(const[a,b,s,id,h]of c.fk||[]){if(t<a||t>b)continue;const o=E.a[id].position,by=E.a[id].b.position.y,[x,y]=W3.scr(o.x,o.y+h+by*.5,o.z);fuki(s,x,Math.max(bt+70,y),eB(Math.min(1,(t-a)*5))*Math.min(1,(b-t)*8+.01))}
  g.fillStyle='#0c0814';g.fillRect(0,0,W,bt);g.fillRect(0,H-bb,W,bb);
  for(const[a,b,s]of c.tx||[]){if(t<a||t>b)continue;const L=s.split('/');g.globalAlpha=Math.min(1,(t-a)*4,(b-t)*4+.02);L.forEach((q,i)=>tx(q,W/2,H-bb+56+i*30-(L.length-1)*13,21,'#fff6e0',{a:'center'}));g.globalAlpha=1}
  let k=0;if(c.tr==='kuro')k=1-t/.45;const nx=E.m.cut[E.i+1];if(nx&&nx.tr==='kuro')k=Math.max(k,1-(c.d-t)/.4);if(E.i===0&&t<.7)k=Math.max(k,1-t/.7);if(E.e)k=Math.max(k,E.e/.45);if(k>0){g.fillStyle=`rgba(12,8,20,${clamp(k)})`;g.fillRect(0,0,W,H)}
  if(c.tr==='pika'&&t<.35){g.fillStyle=`rgba(255,250,225,${1-t/.35})`;g.fillRect(0,bt,W,H-bt-bb)}
  if(c.tr==='maru'&&t<.5||nx&&nx.tr==='maru'&&c.d-t<.35){const u=t<.5&&c.tr==='maru'?t/.5:(c.d-t)/.35;g.beginPath();g.rect(0,0,W,H);g.arc(W/2,H*.46,Math.max(.1,sm01(u)*H*.62),0,7,true);g.fillStyle='#0c0814';g.fill()}}
 area(0,0,W,H,()=>{E.tp=TT});const p=E.tp&&TT-E.tp<.5?1+.09*Math.sin((TT-E.tp)*2*PI):1,bw=96*p,bh=38*p,X=W-64,Y=ST+30;rr(X-bw/2,Y-bh/2,bw,bh,bh/2);g.fillStyle='rgba(255,255,255,.16)';g.fill();g.lineWidth=2;g.strokeStyle='rgba(255,246,224,.75)';g.stroke();tx('とばす',X-7,Y+6,16,'#fff6e0',{a:'center'});g.beginPath();g.moveTo(X+27,Y-6);g.lineTo(X+36,Y);g.lineTo(X+27,Y+6);g.closePath();g.fillStyle='#fff6e0';g.fill();area(X-64,0,W-X+64,ST+66,eigaSkip)}
// ---------- オープニング：なぜ 旅に 出るのか
{const TAI=['ken','rappa','tate','yumi','dora','nabe','ahiru','mahou','awahei','kaizoku','jishaku','koma','dice','snow'];
 // 2れつの 行列。i 番めの 人の 場所（先頭 z、間 s）
 const RETU=(E,t,z,s=.95,x=15,sp=11)=>TAI.forEach((k,i)=>{const g=E.a[k];at(g,x+(i%2?.62:-.62),z-Math.floor(i/2)*s,0);aruku(g,t+i*.13,sp)});
 const oku=(E,f='h')=>TAI.forEach((k,i)=>E.put(k,k,f,0,0,0));
 const wai=[['ワイワイ','ガヤガヤ','わっしょい！'],['パッパラパー！','いち に、いち に！','たのしみ〜！']];
 const kiz=(E,dt,n,B,o)=>{if(Math.random()<dt*n)E.P[pick(o||['kira','hoshi','heart'])].add({x:rnd(B[0],B[1]),y:rnd(B[2],B[3]),z:rnd(B[4],B[5]),s:rnd(.14,.32),L:rnd(1,1.9),vy:-1,vx:rnd(-.4,.4),face:1,vr:rnd(-3,3)})};
 const MAI=(id,st,k,f,say,x,o={})=>({d:1.86,st,ld:['yoru','yoru'],kage:.72,sun:[0,0,6],in(E){E.put('a',k,f,0,0,o.ry||0);E.add(maruH('#cfd8ff',1.5,.5));o.in&&o.in(E)},up(E,t,u,dt){const a=E.a.a;o.up?o.up(E,t,dt):kowai(a,t)},cam:(t,u)=>mixA(o.c0||[.9,1.9,6.2,0,.75,0,28],o.c1||[.5,1.5,4.9,0,.72,0,28],sm01(u)),fk:[[.18,1.86,say,'a',o.h||1.25]],sd:[[.15,()=>SE.voice(x)]]});
 EIGA.op={kao:{kuma:['z','o','s','n','k','h'],tsumiki:['h','s','n','z'],...Object.fromEntries(TAI.map(k=>[k,['h']])),ken:['h','t'],ahiru:['h','t'],kaiju:['t'],uchu:['s']},cut:[
 // 1 町の 朝：広場を 行列が 回る
 {d:5.71,st:'machi',so:'op1',ld:['hiru'],sun:[15,14,13],in(E){oku(E);E.put('ts','tsumiki','h',15,13.2,0).visible=false},
  up(E,t,u,dt){TAI.forEach((k,i)=>{const a=1.95+t*.36-i*.3,g=E.a[k];at(g,15+3.7*Math.cos(a),13.2+4.9*Math.sin(a),Math.atan2(-Math.sin(a)*3.7,Math.cos(a)*4.9));aruku(g,t+i*.13)});kiz(E,dt,14,[11,19,3,5,8,19])},
  cam:(t,u)=>mixA([15,19,38,15,1,9.5,42],[15,9.4,31,15,.9,14,42],sm01(u)),tx:[[.6,3,'ここは、おもちゃばこの 町。'],[3.2,5.71,'もうすぐ みんなの/大パレードの 日！']],ue(E,t){WAI(E,t,0)}},
 // 2 行列の 前から
 {d:3.81,st:'machi',sun:[15,18,8],in(E){oku(E)},up(E,t,u,dt){RETU(E,t,17.4+t*.95);kiz(E,dt,10,[13,17,2.4,3.4,15,22])},cam:(t,u)=>{const z=17.4+t*.95;return[15+lerp(-1.5,1.3,sm01(u)),1.15,z+5.2,15,.98,z-1.2,34]},ue(E,t){WAI(E,t,1)},tx:[[.3,3.6,'みんなは、うれしくて うれしくて']]},
 // 3 門の 外へ
 {d:3.81,st:'machi',sun:[15,23,9],in(E){oku(E);E.put('ts','tsumiki','h',14.35,19.6,PI-.5)},up(E,t){RETU(E,t,27.4+t*1.7);furu(E.a.ts,t);tobu(E.a.ts,t%.9,.2,.3)},cam:(t,u)=>mixA([14.5,2.2,12.2,15.2,.9,24,34],[14.7,3.4,12.8,15.1,.9,26,34],sm01(u)),tx:[[.2,3.6,'家じゅうへ、練習に 出かけました。']],fk:[[.5,2.9,'いってらっしゃ〜い！','ts',1.5]],sd:[[.5,()=>SE.voice(74)]]},
 // 4 夜：だれも 帰って こない
 {d:5,st:'machi',tr:'kuro',so:'op2',ld:['yoru'],kage:.6,sun:[15,23,10],in(E){E.put('ts','tsumiki','s',15,24.6,0);E.add(maruH('#ffd890',1.7,.6)).position.set(15,.04,24.6)},up(E,t,u,dt){const g=E.a.ts;g.rotation.y=.75*Math.sin(clamp((t-.6)/2.4)*TAU);if(t>3.3){g.b.scale.y=1-.07*sm01((t-3.3)/.4);if(g.P.head)g.P.head.rotation.x=.3*sm01((t-3.3)/.5)}if(Math.random()<dt*3)E.P.kira.add({x:rnd(10,20),y:rnd(5,9),z:rnd(8,20),s:rnd(.2,.4),L:1.5,face:1})},
  cam:(t,u)=>mixA([15,1.5,30.4,15,1.05,24,30],[15,5.6,37.5,15,1.7,22,30],sm01(u)),tx:[[.7,2.6,'でも、夜に なっても…'],[2.8,4.8,'だれも 帰って きません。']],fk:[[3.3,4.9,'みんな… おそいなあ','ts',1.45]],sd:[[3.3,()=>SE.voice(62)]]},
 // 5 あちこちで まいご
 MAI('m1','f_daidokoro','ken','t','たすけて〜！',72,{in(E){E.put('n1','nezu','n',-1,-1.6,.5);E.put('n2','nezu','n',1.1,-1.9,-.5)},up(E,t){kowai(E.a.a,t);for(const[k,x,z,s]of[['n1',-1.05,-2.1,1],['n2',1.15,-2.4,-1]]){const g=E.a[k];at(g,x*(1-.2*t/1.8),z+t*.55,s*.45);aruku(g,t+(s>0?0:.2),13)}}}),
 MAI('m2','f_ofuro','ahiru','t','グワ… ぐすん',66,{h:1.35,ry:.35,up(E,t){const g=E.a.a;g.b.rotation.z=.07*Math.sin(t*5);tobu(g,t,.75,.12,.25);tobu(g,t,1.15,.12,.25)}}),
 MAI('m3','f_niwa','kaiju','t','ガ、ガオ〜…',57,{h:1.35,ry:-.3}),
 MAI('m4','f_hon','crayon','s','ここ、どこ〜？',76,{h:1.3,c0:[-1,1.2,6.2,0,.8,0,28],c1:[-.5,1.1,5.2,0,.78,0,28],up(E,t){const g=E.a.a;g.rotation.y=Math.sin(t*2.4)*.6;tobu(g,t%.6,.15,.12,.25)}}),
 // 6 おもちゃばこの 中：クマが ねて いる
 {d:6.9,st:'hako',tr:'kuro',ld:['hako'],kage:.55,sun:[0,-.6,6],in(E){const k=E.put('ku','kuma','z',0,-.6,.12);k.P.hata.visible=false;E.put('ts','tsumiki','h',1.12,-.75,-.8)},
  up(E,t,u,dt){const k=E.a.ku,T=E.a.ts;if(t<4.5){k.b.rotation.x=.16+.03*Math.sin(t*2.2);k.b.scale.y=.93+.025*Math.sin(t*2.2);if(k.P.head)k.P.head.rotation.set(.22,0,.16)}else{kaoF(k,'o');if(k.P.head)k.P.head.rotation.set(0,0,0);tobu(k,t,4.5,.85,.5);k.rotation.y=lerp(.12,.6,seg(t,5,5.4))}
   const a=3.15,y=t<a?6.5*Math.pow(clamp((a-t)/.55),1)*1:0;T.visible=t>a-.55;at(T,1.12,-.75,-.75,Math.min(7,y));if(t>a){const q=(t-a)/.3;if(q<1)T.b.scale.y=1-.45*Math.sin(q*PI);tobu(T,t,3.75,.4,.35);tobu(T,t,4.2,.4,.35)}if(t>a&&!E.f1){E.f1=1;for(let i=0;i<9;i++)E.P.moku.add({x:1.12+rnd(-.5,.5),y:.15,z:-.5+rnd(-.3,.3),s:rnd(.5,.9),L:.6,vx:rnd(-1.4,1.4),vy:.7,gr:.6})}
   if(Math.random()<dt*5)E.P.kira.add({x:rnd(-1.6,1.8),y:rnd(1.5,4.5),z:rnd(-1.6,.6),s:rnd(.1,.2),L:2.2,vy:-.35,face:1})},
  cam:(t,u)=>mixA([-1.4,3.6,10.5,.2,1.7,-.8,32],[.5,1.7,8.2,.5,.95,-.6,32],seg(t,0,3.2)),
  ue(E,t){if(t<3.1){const[x,y]=W3.scr(.45,1.25,-.6);for(let i=0;i<3;i++){const q=(t*.55+i/3)%1;g.globalAlpha=Math.sin(q*PI);tx('z',x+16*Math.sin(q*5)+q*26,y-q*70,18+q*16,'#fff6e0',{a:'center',o:'#43270f',w:4});g.globalAlpha=1}}if(t>4.5&&t<5.2){const[x,y]=W3.scr(0,2.5,-.6);tx('！',x,y,52*eB(Math.min(1,(t-4.5)*7)),'#ffe45a',{a:'center',o:'#7a1f12',w:9})}},
  tx:[[.6,2.9,'そのころ、はこの すみっこで…']],fk:[[3.55,4.45,'おきて おきて！','ts',1.5],[5.35,6.9,'ふあ… なあに？','ku',1.6]],sd:[[.8,()=>SE.sleep()],[3.15,()=>SE.drop()],[3.6,()=>SE.voice(76)],[4.5,()=>SE.pop()],[5.35,()=>SE.voice(64)]]},
 // 7 隊長に なる
 {d:3.1,st:'hako',kage:.45,sun:[0,-.6,6],in(E){E.put('ts','tsumiki','h',.6,0,-.25)},up(E,t){tobu(E.a.ts,t,.25,.35,.4);tobu(E.a.ts,t,1.6,.3,.35)},cam:(t,u)=>mixA([-.5,1.15,4.3,.45,1.0,0,30],[-.35,1.1,3.8,.48,1.0,0,30],sm01(u)),fk:[[.2,3.1,'クマくん！ きょうから/きみが 隊長だよ！','ts',1.55]],sd:[[.2,()=>SE.voice(76)]]},
 {d:2.2,st:'hako',kage:.45,sun:[0,-.6,6],in(E){E.put('ku','kuma','o',0,0,.3).P.hata.visible=false},up(E,t){const k=E.a.ku;tobu(k,t,.12,.4,.35);kowai(k,Math.max(0,.7-t)*2)},cam:(t,u)=>mixA([.9,1.1,5.2,0,.85,0,30],[.45,1.05,3.3,0,.95,0,30],sm01(t/.35)),fk:[[.15,2.2,'ぼくが… 隊長！？','ku',1.6]],sd:[[.1,()=>SE.up()]]},
 {d:3.3,st:'hako',kage:.55,sun:[0,-.6,6],in(E){E.put('ku','kuma','n',-.56,-.1,.55).P.hata.visible=false;E.put('ts','tsumiki','s',.68,-.3,-.45)},up(E,t){const T=E.a.ts;if(T.P.head)T.P.head.rotation.x=.22*seg(t,.2,.8);T.b.scale.y=1-.05*seg(t,.2,.8);if(t>1.9)kaoF(E.a.ku,'s')},cam:(t,u)=>mixA([.1,1.7,9.4,.03,1,0,30],[.05,1.6,8.7,.03,1,0,30],sm01(u)),fk:[[.25,3.3,'みんなが まいごなんだ…/むかえに 行けるのは きみだけ','ts',1.5]],sd:[[.25,()=>SE.voice(66)]]},
 // 8 たいこを 見る。トン…
 {d:3.2,st:'hako',so:'',kage:.6,sun:[0,-.6,6],in(E){E.put('ku','kuma','s',0,-.3,0).P.hata.visible=false},up(E,t){const k=E.a.ku;if(k.P.head)k.P.head.rotation.x=.42*seg(t,.2,.9)-.42*seg(t,2.35,2.6);if(k.P.armR)k.P.armR.rotation.x=-.35-.9*seg(t,1.2,1.65)+1.1*seg(t,1.66,1.72)-.2*seg(t,1.8,2.1);if(t>2.4)kaoF(k,'k');if(t>1.7)k.b.scale.y*=1-.08*Math.sin(clamp((t-1.7)/.25)*PI)},cam:(t,u)=>mixA([.75,1.75,3.9,0,.72,0,30],[.35,1.5,3.1,0,.72,0,30],sm01(t/1.6)),ue(E,t){if(t>1.7&&t<2.5){const[x,y]=W3.scr(0,.6,.2),q=(t-1.7)/.8;for(let i=0;i<2;i++){g.beginPath();g.arc(x,y,40+q*(150+i*60),0,7);g.lineWidth=6*(1-q);g.strokeStyle=`rgba(255,226,140,${.8*(1-q)})`;g.stroke()}tx('トン…',x+88,y-44,30,'#fff6e0',{a:'center',o:'#43270f',w:7})}},sd:[[1.68,()=>SE.drum()]]},
 // 9 決めた！
 {d:5.45,st:'hako',tr:'pika',so:'op3',ld:['hako','hikaru'],sun:[0,-.6,6],yure:t=>[0,.45,.91].some(b=>t>b&&t<b+.12)?.05:0,in(E){E.put('ku','kuma','k',0,-.3,0);E.put('ts','tsumiki','h',2.1,-1.9,-.6);E.sc.hk.material.opacity=.3},
  up(E,t,u,dt){const k=E.a.ku;for(const b of[0,.45,.91]){const q=(t-b)/.26;if(q>0&&q<1){k.b.scale.y*=1-.12*Math.sin(q*PI)}if(k.P.armR&&q>-.5&&q<1){const s=b===.45?k.P.armL:k.P.armR;s.rotation.x=-.35-(q<0?1.2*(q+.5)*2:1.2*(1-q))}}const h=k.P.hata,w=seg(t,1.35,1.75);h.visible=t>1.35;h.scale.setScalar(.01+1.05*eB(w));h.rotation.z=.1*Math.sin(t*6);h.rotation.y=.25*Math.sin(t*5);if(t>1.35)tobu(k,t,1.45,.6,.5);if(t>2.2)kaoF(k,t<4.6?'k':'h');tobu(E.a.ts,(t-1.6)%.8,.2,.5);kiz(E,dt,26,[-2,2,2.4,4.5,-2.2,.4],['kira','hoshi','kirap'])},
  cam:(t,u)=>t<1.35?[.3,.55,4.6,0,.95,0,32]:mixA([-1.1,.42,6,.1,1.3,0,34],[1.0,.5,6.6,.12,1.35,0,34],sm01((t-1.35)/4.1)),
  ue(E,t){for(const[b,s,x]of[[0,'ドン',-1],[.45,'ドン',1],[.91,'ドン！',-1]])if(t>b&&t<b+.42)tx(s,W3.W/2+x*92,W3.H*.36-(t-b)*30,38*eB(Math.min(1,(t-b)*9)),'#ffe45a',{a:'center',o:'#a02a18',w:10})},
  fk:[[2.1,5.4,'ぼくが ひとりずつ/むかえに 行くよ！','ku',2.5]],sd:[[0,()=>SE.drum()],[.45,()=>SE.drum()],[.91,()=>SE.drum()],[1.4,()=>SE.rare(1)],[2.1,()=>SE.voice(67)]]},
 // 10 大きな 世界
 {d:5.45,st:'daidokoro',tr:'kuro',ld:['asa'],sun:[16,44,16],in(E){E.put('ku','kuma','k',17,48,PI)},up(E,t,u,dt){const k=E.a.ku;at(k,17,48.4-t*.75,PI);aruku(k,t,9.5);if(t>4.2)tobu(k,t,4.3,.7,.5);k.P.hata.rotation.z=.08*Math.sin(t*6);kiz(E,dt,6,[11,20,2,6,34,46],['kira'])},cam:(t,u)=>mixA([17.6,1.1,52.4,16.6,1.3,44,40],[16.4,13.5,59,14.6,.6,33,46],sm01(clamp((t-.6)/4.3))),tx:[[.5,2.9,'目ざすは、広い 広い 家の 中。'],[3.1,5.4,'クマ隊長の 大冒険が はじまる！']]},
 // 11 ひとりが ふたり、ふたりが…
 ...[['f_daidokoro',1,'ひとりが…'],['f_ofuro',3,'ふたり、さんにん…'],['f_niwa',7,'なかまが ふえて'],['f_hon',14,'どんどん ふえて']].map(([st,n,s],j)=>({d:1.82,st,ld:[st==='f_hon'?'asa':'hiru'],sun:[0,0,9],in(E){E.put('ku','kuma','h',0,0,0);TAI.slice(0,n===1?0:n).forEach(k=>E.put(k,k,'h',0,0,0))},up(E,t,u,dt){const z=-1.2+t*1.7;at(E.a.ku,0,z,0);aruku(E.a.ku,t,13);TAI.slice(0,n===1?0:n).forEach((k,i)=>{const r=i/3|0,c=i%3-1;at(E.a[k],c*1.05+(r%2?.3:0),z-1.15-r*1.0,0);aruku(E.a[k],t+i*.17,13)});kiz(E,dt,14,[-2,2,2,3.6,-3,3])},cam:(t,u)=>{const z=-1.2+t*1.7,k=j%2?-1:1;return[k*lerp(1.7,.9,u),1.1+j*.42,z+5.4+j*.8,0,.9+j*.1,z-.1-j*.3,30+j*2]},tx:[[0,1.82,s]]})),
 // 12 みんなで！ と 題名
 {d:7.28,st:'machi',tr:'pika',ld:['hiru'],sun:[15,18,12],in(E){E.put('ku','kuma','h',15,21.4,0);TAI.forEach((k,i)=>{const r=i<4?0:i<9?1:2,n=[4,5,5][r],c=i-[0,4,9][r]-(n-1)/2;const g=E.put(k,k,'h',15+c*1.12,20.2-r*1.15,0);g.i=i});E.put('ts','tsumiki','h',17.2,21,-.2)},
  up(E,t,u,dt){const b=60/132*2;for(const k in E.a){const a=E.a[k],i=a.i||0;tobu(a,(t+(i%3)*.07)%b,.12,k==='ku'?.75:.5,.42);furu(a,t+i,7,.05)}E.a.ku.P.hata.rotation.z=.1*Math.sin(t*7);kiz(E,dt,34,[11,19,3,6.5,15,23],['kira','hoshi','heart','kirap'])},
  cam:(t,u)=>mixA([15,1.5,28.5,15,1.6,20,36],[15,3.4,33.5,15,2.7,19.6,36],sm01(t/3)),ue(E,t){if(t>.9){const u=eB(Math.min(1,(t-.9)*2.6)),y=ST+178;rays(W3.W/2,y-10,300*Math.min(1,u),14,'rgba(255,240,150,.2)');g.save();g.translate(W3.W/2,y);g.scale(u,u);g.translate(-W3.W/2,-y);DAIMEI(y);g.restore()}},
  fk:[[.15,1.1,'しゅっぱ〜つ！','ku',1.7]],tx:[[1.6,7.1,'さあ、みんなを むかえに 行こう！']],sd:[[.15,()=>SE.voice(69)],[.9,()=>SE.rare(2)]]}
 ]};
 // 行列の おしゃべり（小さな ふきだし）
 function WAI(E,t,n){const L=[['ken','rappa','ahiru','nabe','yumi','dora'],['dora','tate','ken','rappa','yumi']][n],W=['ワイワイ','パッパラパー♪','ガヤガヤ','たのしみ〜！','わっしょい！','グワグワッ'];L.forEach((k,i)=>{const q=t-.35-i*(n?.55:.8);if(q<0||q>1.25)return;const p=E.a[k].position,[x,y]=W3.scr(p.x,1.65,p.z);if(x>30&&x<W3.W-30&&y>ST+110&&y<W3.H-SB-170)bubble(W[(i+n*2)%W.length],x,y,1,eB(Math.min(1,q*6))*Math.min(1,(1.25-q)*8))})}
}
