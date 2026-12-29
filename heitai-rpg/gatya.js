// ガチャ：カプセルトイの 機械。おもちゃシリーズ（ものがたり・おもちゃの兵隊）と 同じ 形・同じ 見せ方
'use strict';
// カプセルの 色：r（めずらしさ）の 順。0 は 白。めずらしさを ふやす 時は ここに 1色と、mono.js の RN・RCOL に 1つ 足す
const GCC=['#dfe9f2','#3f8cff','#ffc23d','#ff6fb5','#8a4aff'];
// 機械の 形。f 大きさ、kn つまみを 別の 部品に するか。町の 機械も ガチャの 部屋の 機械も これ 1つ
function gcKi(m,f=1,kn=1){const k=['x','y','z'],A=(g0,c,o={})=>{const q={...o};for(const a of k)if(q[a])q[a]*=f;q.sx=(q.sx||1)*f;q.sy=(q.sy||1)*f;q.sz=(q.sz||1)*f;m.add(g0,c,q)};
 A(G.rb(2.1,1.7,1.7,.16),'#e8392f',{y:.95,r:.25});A(G.rb(2.3,.22,1.9,.08),'#fff0cf',{y:.11,r:.5});A(G.rb(2.3,.2,1.9,.08),'#ffc928',{y:1.85,r:.25,k:.2});A(G.rb(1.5,1.05,.1,.08),'#fff0cf',{y:1.12,z:.85,r:.5});A(G.rb(.72,.5,.16,.08),'#4a1a20',{y:.42,z:.84});A(G.rb(.86,.12,.34,.05),'#ffc928',{y:.17,z:.98,k:.2,r:.25});A(G.cy(.42,.46,.12,28),'#c4cbd6',{y:1.2,z:.92,rx:PI/2,k:.6,r:.25});A(G.cy(.95,1.12,.2,32),'#e8392f',{y:3.86,r:.25});A(G.sp(.42,20,12),'#ffc928',{y:4.02,sy:.6,k:.3,r:.2});A(G.st(.34,.16,.12),'#fff08a',{y:4.5,e:.7});for(let i=0;i<4;i++)A(G.st(.13,.06,.03),'#ff8a3a',{x:-.56+i*.373,y:1.55,z:.92});
 if(kn)m.part('knob',0,1.2*f,1.0*f);const y=kn?0:1.2,z=kn?0:1;A(G.cy(.3,.3,.1,24),'#eef2f7',{rx:PI/2,k:.5,r:.2,y,z});A(G.rb(.62,.17,.18,.07),'#ff8a2a',{z:z+.1,y,r:.25})}
// ガラスの 中の カプセル
function gcTama(c,f=1,n=46,q0=14){const r=mkRng(6);for(let i=0;i<n;i++){const a=r()*TAU,q=Math.sqrt(r())*.72,y=2.12+(i/n)*1.0+r()*.12,cl=GCC[[0,0,0,1,1,2,0,1,3,0][i%10]],o={x:Math.cos(a)*q*f,z:Math.sin(a)*q*f,y:y*f,rx:r()*2-1,rz:r()*2-1,r:.2};c.add(G.hs(.24*f,q0),cl,o).add(G.sp(.232*f,q0,Math.round(q0*.72)),'#ffffff',o)}}
const GCG=(f,o)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1.08*f,28,20),o);m.position.y=2.86*f;m.scale.y=1.02;m.renderOrder=2;return m};
// 町に 立って いる 機械（ガラスは すきとおる ので べつに のせる）
const GCM=.47;
KATA.gachaki=m=>{gcKi(m,GCM,0);gcTama(m,GCM,30,9)};
const gcMati=g0=>{if(!MAT.gcg)MAT.gcg=new THREE.MeshBasicMaterial({color:'#cfeeff',transparent:true,opacity:.26,depthWrite:false});const m=GCG(GCM,MAT.gcg),h=new THREE.Mesh(geo('gcH',q=>q.add(G.sp(.09,10,8),'#ffffff',{x:-.22,y:1.62,z:.38,sx:.6,sy:1.5,rz:.5,e:1})),MAT.toy);g0.b.add(m,h);return g0};
// 中から 出て くる 物の 立体。衣装など ちがう 種類を 足す 時は q.make を わたす
const gcToy=q=>{const g0=new THREE.Group(),m=isTai(q.k)?taiGr(q.k,Math.min(PMAX-1,q.had|0)):new THREE.Mesh(itG(q.k,Math.min(PMAX-1,q.had|0)),GTY.mt),b=new THREE.Box3().setFromObject(m),c=b.getCenter(V3(0,0,0)),s=1.02/Math.max(b.max.y-b.min.y,(b.max.x-b.min.x)*.92,.05),g1=new THREE.Group();m.position.sub(c);g1.add(m);g1.scale.setScalar(s);g1.position.y=.5;g0.add(g1);return g0};
// ---------- 光の 板と つぶ
const GTQ={cap:700,n:0,L:[],R:V3(1,0,0),U:V3(0,1,0),init(){const c=this.cap,q=new THREE.InstancedBufferGeometry();q.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));q.setIndex([0,1,2,0,2,3]);const mk=(n,s)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(c*s),s);a.setUsage(THREE.DynamicDrawUsage);q.setAttribute(n,a);return a};this.P=mk('iP',3);this.A=mk('iA',3);this.B=mk('iB',3);this.C=mk('iC',4);this.K=mk('iK',2);this.g=q;
  this.m=new THREE.Mesh(q,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,vertexShader:'attribute vec3 iP,iA,iB;attribute vec4 iC;attribute vec2 iK;varying vec4 c;varying vec2 u,k;void main(){c=iC;u=position.xy;k=iK;gl_Position=projectionMatrix*viewMatrix*vec4(iP+iA*position.x+iB*position.y,1.);}',fragmentShader:'varying vec4 c;varying vec2 u,k;void main(){float r=length(u),a=0.;if(k.x<2.){a=1.-smoothstep(0.,1.,r);a*=a;}else{float s=max(0.,1.-abs(u.x*u.y)*22.)*(1.-smoothstep(.1,1.,r));a=s+(1.-smoothstep(0.,.3,r));}a*=c.a;gl_FragColor=vec4(c.rgb*a,a*k.y);}'}));this.m.frustumCulled=false;this.m.renderOrder=5;return this.m},
 add(k,x,y,z,ax,ay,az,bx,by,bz,c,a,w=0){const i=this.n;if(i>=this.cap)return;this.n++;this.P.setXYZ(i,x,y,z);this.A.setXYZ(i,ax,ay,az);this.B.setXYZ(i,bx,by,bz);this.C.setXYZW(i,c[0],c[1],c[2],a);this.K.setXY(i,k,w)},
 bill(k,x,y,z,s,c,a,w=0,rot=0){const R=this.R,U=this.U,p=Math.cos(rot)*s,q=Math.sin(rot)*s;this.add(k,x,y,z,R.x*p+U.x*q,R.y*p+U.y*q,R.z*p+U.z*q,U.x*p-R.x*q,U.y*p-R.y*q,U.z*p-R.z*q,c,a,w)},
 pt(o){if(this.L.length<420)this.L.push({t:0,l:.5,s:.1,g:0,k:4,vx:0,vy:0,vz:0,vr:0,r:0,...o})},
 end(dt){const L=this.L;let w=0;for(const p of L){p.t+=dt;if(p.t>=p.l)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;const d=1-dt*2;p.vx*=d;p.vz*=d;p.r+=p.vr*dt;const u=p.t/p.l;this.bill(p.k,p.x,p.y,p.z,p.s*(1-u*.5),p.c,(p.fi?Math.min(1,u*5):1)*(1-u*u),0,p.r);L[w++]=p}L.length=w;this.g.instanceCount=this.n;if(this.n)for(const a of[this.P,this.A,this.B,this.C,this.K])a.needsUpdate=true;this.n=0}};
const gC3=h=>{const c=new THREE.Color(h);c.convertLinearToSRGB();return[c.r,c.g,c.b]},GRB=['#ff5a6e','#ffa03a','#ffee5a','#5ee07a','#4ac8ff','#a06bff'].map(gC3),GCY=gC3('#ffe45a'),GCB=gC3('#6ad0ff'),GCO=gC3('#ffc83a'),GC3=GCC.map(gC3);
const gSm=t=>{t=clamp(t);return t*t*(3-2*t)},gOu=t=>1-Math.pow(1-clamp(t),3);
// ---------- ガチャの 部屋。mode：idle まつ、turn 回す、open わる、show 見せる、end おわり
const GTY={on:false,items:[],t:0,T:0,mode:'idle',nm:null,
 init(){const R=W3.R,s=this.sc=new THREE.Scene();s.background=new THREE.Color('#1d2550');
  // うつりこみ用の 小さな 部屋（つやと 金ぞくの ひかり）
  try{const es=new THREE.Scene(),bx=(w,h,d,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);es.add(m)};bx(20,20,20,0,0,0,'#27324f',.55);bx(7,.2,5,0,8,-2,'#dfeaff',5);bx(.2,6,4,-9,2,3,'#9fc4ff',4);bx(4,3,.2,6,1,9,'#ffc98a',5);const pm=new THREE.PMREMGenerator(R);s.environment=pm.fromScene(es,.04).texture;pm.dispose()}catch(e){}
  s.add(new THREE.HemisphereLight('#9fb8ff','#6a4a60',.72));const d=new THREE.DirectionalLight('#ffeede',2.2);d.position.set(-3,9,7);d.target.position.set(0,1,0);s.add(d,d.target);const p=new THREE.PointLight('#ffb060',14,7,1.6);p.position.set(2.4,3,3);s.add(p);
  this.mt=toyMat(false);
  const cv=document.createElement('canvas');cv.width=cv.height=512;const q=cv.getContext('2d'),W=512;const c=q.createRadialGradient(W/2,W/2,0,W/2,W/2,W/2);c.addColorStop(0,'#8a5fae');c.addColorStop(.35,'#6a4590');c.addColorStop(1,'#33245a');q.fillStyle=c;q.fillRect(0,0,W,W);const e=q.createRadialGradient(W/2+4,W/2-3,18,W/2+4,W/2-3,64);e.addColorStop(0,'rgba(20,8,40,.75)');e.addColorStop(1,'rgba(20,8,40,0)');q.fillStyle=e;q.fillRect(0,0,W,W);const tt=typeof HTMLCanvasElement==='undefined'?new THREE.DataTexture(new Uint8Array(q.getImageData(0,0,W,W).data.buffer),W,W):new THREE.CanvasTexture(cv);tt.colorSpace=THREE.SRGBColorSpace;tt.needsUpdate=true;
  const fl0=new THREE.Mesh(new THREE.CircleGeometry(16,48),new THREE.MeshBasicMaterial({map:tt,depthWrite:false}));fl0.renderOrder=-5;fl0.rotation.x=-PI/2;s.add(fl0);
  const M0=this.M=new THREE.Group();this.kn=null;for(const p of partsOf('gcKi',m=>gcKi(m))){const o=new THREE.Mesh(p.g,this.mt);o.position.set(p.x,p.y,p.z);if(p.n==='knob')this.kn=o;M0.add(o)}s.add(M0);
  this.balls=new THREE.Mesh(geo('gcTama',m=>gcTama(m)),this.mt);s.add(this.balls);const gl=GCG(1,new THREE.MeshStandardMaterial({color:'#bfe6ff',transparent:true,opacity:.2,roughness:.03,metalness:0,envMapIntensity:2.6,depthWrite:false}));s.add(gl);this.kk=[M0,this.balls,gl];
  this.caps=GCC.map((c,i)=>[geo('gcA'+i,m=>m.add(new THREE.SphereGeometry(.4,24,10,0,TAU,0,PI/2),c,{r:.14}).add(G.to(.4,.022,TAU,28),'#ffffff',{rx:PI/2,r:.3})),geo('gcB',m=>m.add(new THREE.SphereGeometry(.395,24,10,0,TAU,PI/2,PI/2),'#ffffff',{r:.14}))]);
  s.add(GTQ.init());this.cam=new THREE.PerspectiveCamera(30,1,.1,60)},
 // 変身の 間は 機械を かたづける
 mati(on){for(const o of this.kk)o.visible=!on},
 mkCap(r){const g0=new THREE.Group(),[a,b]=this.caps[r]||this.caps[0];g0.a=new THREE.Mesh(a,this.mt);g0.b=new THREE.Mesh(b,this.mt);g0.add(g0.a,g0.b);return g0},
 enter(){if(!this.sc)this.init();this.on=true;this.mode='idle';this.t=0;this.nm=null;this.clear();playSong('gacha')},
 leave(){this.on=false;this.clear();this.mode='idle';this.nm=null;this.done=null;if(M&&M.song&&mode!=='trans'&&mode!=='eiga')playSong(M.song)},
 clear(){for(const i of this.items){this.sc.remove(i.cap);if(i.toy)this.sc.remove(i.toy)}this.items=[]},
 view(){const C=this.cam,a=W3.W/W3.H;if(C.aspect!==a){C.aspect=a;C.updateProjectionMatrix()}const D=Math.max(9.3,4.9/a/.54*.62+3.6);C.position.set(0,2.5,D);C.lookAt(0,1.35,0);C.updateMatrixWorld();C.matrixWorld.extractBasis(GTQ.R,GTQ.U,V3(0,0,0))},
 // out=[{k,r,had}]（had 0＝新しい）。done は 見せおわった 時
 play(out,done){if(!this.on)this.enter();this.clear();this.mode='turn';this.t=0;this.done=done;this.cur=-1;this.nm=null;SE.knob();const n=out.length;out.forEach((o,i)=>{const fake=o.r>=2&&Math.random()<.45?1:o.r,cap=this.mkCap(fake);cap.visible=false;this.sc.add(cap);const rw=i<3?0:i<7?1:2,cx=[i-1,i-4.5,i-8][rw];this.items.push({o,cap,fake,i,st:'in',t:-(1.0+i*.1),x:n===1?0:cx*.72,y:n===1?1.7:[2.75,1.9,1.05][rw],z:n===1?4.6:3.8})})},
 skip(){if(this.mode==='idle')return;const d=this.done;this.mode='idle';this.nm=null;this.done=null;this.clear();if(d)d()},
 tap(){if(this.mode==='show'&&this.t>.35)this.next();else if(this.mode==='turn'&&this.t>1.1&&this.items.length>1)this.t=99},
 next(){this.nm=null;const it=this.items[this.cur];if(this.items.length===1)return this.skip();if(it)it.big=false;this.mode='open';this.openT=.12},
 up(dt){if(!this.on)this.enter();this.t+=dt;const T=this.T+=dt,one=this.items.length===1,tn=this.mode==='turn'?this.t:9;if(this.kn)this.kn.rotation.z=tn<.9?-TAU*gSm(tn/.9):0;const sh=tn<.95?Math.sin(T*60)*.025:0;this.M.position.x=sh;if(tn<.9)this.balls.rotation.y=tn*1.2;this.balls.position.y=Math.abs(sh)*2;
  let landed=0;for(const it of this.items){it.t+=dt;const c=it.cap;if(it.t<0)continue;if(!it.dn){it.dn=1;c.visible=true;SE.drop()}
   if(it.st==='in'){const u=Math.min(1,it.t/.6),e=gSm(u);c.position.set(lerp(0,it.x,e),lerp(.45,it.y,e)+Math.sin(PI*u)*.9,lerp(1.1,it.z,e));c.rotation.set((1-u)*7,0,(1-u)*5+Math.sin(T*3+it.i)*.1);c.scale.setScalar(lerp(.7,one?1.35:.74,u));if(u>=1){it.st='ready';if(one||it.i%3===0)SE.wob()}}
   else if(it.st==='ready'){c.position.y=it.y+Math.sin(T*3+it.i)*.03;c.rotation.z=Math.sin(T*3+it.i)*.12;landed++}
   else if(it.st==='open')this.wari(it,T,dt,one)}
  if(this.mode==='turn'&&landed&&landed===this.items.length){this.mode='open';this.openT=.35}
  if(this.mode==='open'&&(this.openT-=dt)<=0){this.openT=99;const it=this.items[++this.cur];if(!it){this.mode='end';this.t=0}else{it.st='open';it.ot=0;it.big=one||it.o.r>=2;it.pre=it.o.r>=2?1.15:it.big?.55:.16}}
  if(this.mode==='show'&&this.t>(one?6:1.9))this.next();if(this.mode==='end'&&this.t>.8)this.skip();
  // 遠くの ひかり
  for(let i=0;i<10;i++)GTQ.bill(1,-4+i*.9+Math.sin(i*7)*.4,2.2+Math.sin(i*3.3)*2.2,-5,.35+.12*Math.sin(T*1.5+i),i%3?GCO:GCB,.4);if(Math.random()<dt*5)GTQ.pt({x:rnd(-3,3),y:rnd(.3,4.6),z:rnd(-1,2),vy:.3,s:.09,l:1.2,c:GCY,fi:1});this.view();GTQ.end(dt)},
 // カプセルが ゆれて、（色が 上がって、）われて 出る
 wari(it,T,dt,one){const c=it.cap,u=it.ot+=dt,r=it.o.r,base=one?1.35:.74;
  if(u<it.pre){const k=u/it.pre;c.rotation.z=Math.sin(u*48)*.22*k;c.scale.setScalar(base*(1+k*.18));if(it.big){const e=gSm(k*1.6);c.position.set(lerp(it.x,0,e),lerp(it.y,1.75,e),lerp(it.z,5,e))}if(it.fake!==r&&u>it.pre*.55&&!it.up){it.up=1;c.a.geometry=(this.caps[r]||this.caps[0])[0];SE.upg();for(let i=0;i<26;i++)GTQ.pt({x:c.position.x,y:c.position.y,z:c.position.z,vx:rnd(-3,3),vy:rnd(-3,3),vz:rnd(0,2),l:.6,s:.16,c:pick(GRB)})}GTQ.bill(1,c.position.x,c.position.y,c.position.z-.3,.9+k*1.4*(r+1)*.4,it.up||it.fake===r?GC3[r]:GCB,.35+k*.5);return}
  if(!it.bang){it.bang=1;SE.crack();if(it.big)SE.rare(r);else SE.kap(it.i);const p=c.position,n=[10,16,46,80][r]||80;for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(1,4+r);GTQ.pt({x:p.x,y:p.y,z:p.z,vx:Math.cos(a)*v,vy:Math.sin(a)*v,vz:rnd(-1,1),l:rnd(.4,1),s:rnd(.08,.2),c:r>=3?pick(GRB):pick([GCY,[1,1,1],GC3[r]]),vr:3})}it.toy=gcToy(it.o);it.toy.scale.setScalar(.01);this.sc.add(it.toy);if(it.big)this.nm={o:it.o,t:TT}}
  const w=u-it.pre,k=gOu(w/.5),big=it.big;c.a.position.set(-.2*k,k*1.3,-k*.7);c.a.rotation.z=k*2;c.b.position.set(.2*k,-k*1.2,-k*.7);c.b.rotation.z=-k*2;c.visible=w<.45;const s=eB(w/.35)*(big?1.25:.56);it.sc=it.sc===undefined?s:lerp(it.sc,s,w<.36?1:Math.min(1,dt*10));const tg=big?[0,1.15,5]:[it.x,it.y-.4,it.z];if(!it.p)it.p=[c.position.x,c.position.y-.55,c.position.z];for(let j=0;j<3;j++)it.p[j]=lerp(it.p[j],tg[j],Math.min(1,dt*9));const t=it.toy;t.position.set(...it.p);t.rotation.y=big?T*1.6:Math.sin(T*1.5+it.i)*.5;t.scale.setScalar(Math.max(.01,it.sc)*(1+(big?.02*Math.sin(T*6):0)));
  {const Z=it.p,m=r>=3?10:r===2?8:big?6:0;for(let i=0;i<m;i++){const a=i*TAU/m+T*.5,L=big?3.4:1.1,ca=Math.cos(a),sa=Math.sin(a);GTQ.add(1,Z[0]+ca*L*.5,Z[1]+.55+sa*L*.5,Z[2]-.8,ca*L*.62,sa*L*.62,0,-sa*L*.09,ca*L*.09,0,r>=3?GRB[i%6]:GC3[r],.65)}if(m)GTQ.bill(1,Z[0],Z[1]+.5,Z[2]-.8,big?1.7:.75,GC3[r],.6)}
  if(!it.fin&&w>.3){it.fin=1;if(big){this.mode='show';this.t=0}else this.openT=.16}}
};
