// たたかいを 立体で 見せる。sim.js の ようすを 毎回 読んで かく
'use strict';
const V={sz:1.2,W:402,H:760,dpr:2,q:1,T:0,shake:0,fly:[],num:[],fling:[],mil:[],ups:[],tk:[],dm:[],toys:new Map(),koro:[]};
// ---------- まとめて かく（たくさんの てき・玉）
class Inst{constructor(geo,cap,shadow=true,mat=MAT.inst){this.cap=cap;this.f=new THREE.InstancedBufferAttribute(new Float32Array(cap*2),2);this.f.setUsage(THREE.DynamicDrawUsage);const g=geo.clone();g.setAttribute('iF',this.f);this.m=new THREE.InstancedMesh(g,mat,cap);this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.m.frustumCulled=false;this.m.castShadow=shadow;this.n=0;this.a=this.m.instanceMatrix.array}
  put(mat,fl=0,fr=0){if(this.n>=this.cap)return;this.a.set(mat.elements,this.n*16);this.f.array[this.n*2]=fl;this.f.array[this.n*2+1]=fr;this.n++}
  end(){this.m.count=this.n;this.m.visible=this.n>0;if(this.n){this.m.instanceMatrix.needsUpdate=true;this.f.needsUpdate=true}this.n=0}}
const insts={};
const inst=(kind,k)=>{const id=kind+':'+k;if(insts[id])return insts[id];const zk=kind==='foe'&&ZAKO[k],n2=kind==='foe2',M=model(n2?'foe':kind,k).g,i=new Inst(zk?thin(M,.075):n2?thin(M,.036):M,kind==='foe'?(['nezu','ahi','kuki','chiro'].includes(k)?300:k==='waru'?220:120):140,!zk&&!n2,zk?MAT.lite:MAT.inst);V.dyn.add(i.m);return insts[id]=i};
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_e=new THREE.Euler(),_p=new THREE.Vector3(),_s=new THREE.Vector3(),_v=new THREE.Vector3();
const mat=(x,y,z,rx,ry,rz,sx,sy,sz)=>{_e.set(rx,ry,rz,'YXZ');_q.setFromEuler(_e);_p.set(x,y,z);_s.set(sx,sy,sz);return _m.compose(_p,_q,_s)};
// ---------- 光の 板（わ・きらきら・ビーム・はんい）。1回で ぜんぶ かく
const Q={cap:1600,n:0,init(){const c=this.cap,g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));g.setIndex([0,1,2,0,2,3]);const mk=(n,s)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(c*s),s);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(n,a);return a};this.P=mk('iP',3);this.A=mk('iA',3);this.B=mk('iB',3);this.C=mk('iC',4);this.K=mk('iK',2);this.g=g;
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,
      vertexShader:'attribute vec3 iP,iA,iB;attribute vec4 iC;attribute vec2 iK;varying vec4 c;varying vec2 u,k;void main(){c=iC;u=position.xy;k=iK;gl_Position=projectionMatrix*viewMatrix*vec4(iP+iA*position.x+iB*position.y,1.);}',
      fragmentShader:`varying vec4 c;varying vec2 u,k;void main(){float r=length(u),a=0.,w=k.y;int t=int(k.x+.5);
       if(t==0){a=smoothstep(.62,.9,r)*(1.-smoothstep(.93,1.,r));}
       else if(t==1){a=1.-smoothstep(0.,1.,r);a*=a;}
       else if(t==2){float y=abs(u.y);a=(1.-smoothstep(.2,1.,y));vec3 q=mix(c.rgb,vec3(1.),(1.-smoothstep(0.,.45,y))*.85);a*=c.a*(1.-smoothstep(.9,1.,abs(u.x)));gl_FragColor=vec4(q*a,a*w);return;}
       else if(t==3){float e=1.-smoothstep(.985,1.,r);float g=smoothstep(.93,.965,r)*e;float d=step(.5,fract(atan(u.y,u.x)*5.0930+k.y*0.));a=e*.13+g*(.35+.65*d);w=1.;}
       else if(t==4){float s=max(0.,1.-abs(u.x*u.y)*22.)*(1.-smoothstep(.1,1.,r));a=s+(1.-smoothstep(0.,.3,r));}
       else if(t==5){a=1.-smoothstep(.8,1.,r);a*=.55+.45*smoothstep(-1.,1.,u.y+u.x*.3);}
       else if(t==6){a=(1.-smoothstep(.9,1.,r))*(.12+.88*smoothstep(.72,.97,r));float h=1.-smoothstep(.0,.2,length(u-vec2(-.4,.45)));a=max(a,h);}
       else if(t==7){float n=sin(atan(u.y,u.x)*3.+r*9.);a=(1.-smoothstep(.55,1.,r+n*.12));}
       else if(t==8){float an=abs(atan(u.y,u.x));a=smoothstep(.5,.93,r)*(1.-smoothstep(.95,1.,r))*(1.-smoothstep(.5,1.5,an));}
       a*=c.a;gl_FragColor=vec4(c.rgb*a,a*w);}`});
    this.m=new THREE.Mesh(g,m);this.m.frustumCulled=false;this.m.renderOrder=5;return this.m},
  add(k,x,y,z,ax,ay,az,bx,by,bz,r,g,b,a,w=0){const i=this.n;if(i>=this.cap)return;this.n++;const j=i*3;this.P.array[j]=x;this.P.array[j+1]=y;this.P.array[j+2]=z;this.A.array[j]=ax;this.A.array[j+1]=ay;this.A.array[j+2]=az;this.B.array[j]=bx;this.B.array[j+1]=by;this.B.array[j+2]=bz;const l=i*4;this.C.array[l]=r;this.C.array[l+1]=g;this.C.array[l+2]=b;this.C.array[l+3]=a;this.K.array[i*2]=k;this.K.array[i*2+1]=w},
  flat(k,x,y,z,s,c,a,w){this.add(k,x,y,z,s,0,0,0,0,-s,c[0],c[1],c[2],a,w)},
  // むきの ある 三日月：ang＝戦場の 向き
  arc(x,y,z,ang,s,c,a,w=0){const C=Math.cos(ang)*s,D=Math.sin(ang)*s;this.add(8,x,y,z,C,s*.25,D,-D,0,C,c[0],c[1],c[2],a,w)},
  bill(k,x,y,z,s,c,a,w,rot=0){const R=V.camR,U=V.camU,cs=Math.cos(rot)*s,sn=Math.sin(rot)*s;this.add(k,x,y,z,R.x*cs+U.x*sn,R.y*cs+U.y*sn,R.z*cs+U.z*sn,U.x*cs-R.x*sn,U.y*cs-R.y*sn,U.z*cs-R.z*sn,c[0],c[1],c[2],a,w)},
  beam(x,y,z,X,Y,Z,w,c,a){const dx=(X-x)/2,dy=(Y-y)/2,dz=(Z-z)/2;_v.set(dx,dy,dz).cross(V.camF).normalize().multiplyScalar(w);this.add(2,x+dx,y+dy,z+dz,dx,dy,dz,_v.x,_v.y,_v.z,c[0],c[1],c[2],a,.35)},
  end(){this.g.instanceCount=this.n;if(this.n)for(const a of[this.P,this.A,this.B,this.C,this.K]){a.clearUpdateRanges();a.addUpdateRange(0,this.n*a.itemSize);a.needsUpdate=true}this.n=0}};
const FSD=[.33,.06,.55],ASD=[.1,.42,.85]; // 足もとの 色：てきは むらさき、味方は 青
const C3=h=>{const c=new THREE.Color(h);c.convertLinearToSRGB();return[c.r,c.g,c.b]};
const CL={y:C3('#ffe45a'),w:[1,1,1],o:C3('#ff9a3a'),r:C3('#ff5a4a'),p:C3('#8a5ad8'),P:C3('#5a3a9a'),b:C3('#6ad0ff'),pk:C3('#ff7ab8'),g:C3('#7dffb0'),br:C3('#d8b890'),gd:C3('#ffc83a'),dk:C3('#2a1850')};
const RB=['#ff5a6e','#ffa03a','#ffee5a','#5ee07a','#4ac8ff','#a06bff'].map(C3);
const ROC={u:C3('#4a9cff'),b:C3('#ff6a5a'),s:C3('#4fd07a'),c:C3('#ffa03a'),h:C3('#ff8ac4')};
// ---------- つぶ
const parts=[];
const pt=(o)=>{if(parts.length<620)parts.push(Object.assign({t:0,l:.5,s:.1,g:0,k:1,w:0,vx:0,vy:0,vz:0,a:1,r:0,vr:0},o))};
const burst=(x,y,z,n,o)=>{for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(.4,1)*(o.v||2);pt({...o,x,y,z,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.3,1)*(o.up||2),l:(o.l||.5)*rnd(.7,1.2),s:(o.s||.1)*rnd(.6,1.2),r:rnd(6),c:o.cs?pick(o.cs):o.c})}};
function partsDraw(dt){let w=0;for(const p of parts){p.t+=dt;if(p.t>=p.l)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;const dr=1-dt*(p.dr||2);p.vx*=dr;p.vz*=dr;if(p.y<.12&&p.g){p.y=.12;p.vy*=-.4}p.r+=p.vr*dt;const u=p.t/p.l,a=p.a*(p.fi?Math.min(1,u*5):1)*(1-u*u),s=p.s*(p.gr?1+p.gr*eOut(u):1-u*.5);if(p.flat)Q.flat(p.k,p.x,p.y,p.z,s,p.c,a,p.w);else Q.bill(p.k,p.x,p.y,p.z,s,p.c,a,p.w,p.r);parts[w++]=p}parts.length=w}
const fxs=[]; // 時間つきの 絵（わ・ビームなど）
const fx=(l,f)=>{if(fxs.length<120)fxs.push({t:0,l,f})};

// ---------- けしき（床・かざり・ベッド）は 動かない。1回だけ 影と 光つきで かいて 絵に とっておき、毎コマは その 絵を はるだけ
// 地めん（y=0）の (x,z) → 画面 の 3×3
const gMat=C=>{const e=_m2.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse).elements;return new THREE.Matrix3().set(e[0],e[8],e[12],e[1],e[9],e[13],e[3],e[11],e[15])},_m2=new THREE.Matrix4(),_i3=new THREE.Matrix3(),_t3=new THREE.Matrix3();
const BgOf=()=>({t:null,tb:null,dirty:1,k:0,init(){const g=new THREE.BufferGeometry(),I=()=>({value:new THREE.Matrix3()});g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.u={t:{value:null},tb:{value:null},a:I(),b:I(),g:I(),s:{value:-1e6}};
   this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:this.u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t,tb;uniform mat3 a,b,g;uniform float s;varying vec2 v;void main(){vec3 p=vec3(v,1.),q=a*p;vec3 c=texture2D(t,q.xy/q.z*.5+.5).rgb;if(s>-1e5){vec3 w=g*p;float k=smoothstep(s+.5,s-.5,w.y/w.z);if(k>0.){q=b*p;c=mix(c,texture2D(tb,q.xy/q.z*.5+.5).rgb,k);}}gl_FragColor=vec4(c,1.);}'}));this.m.frustumCulled=false;this.m.renderOrder=-10;return this.m},
 // 部屋を 1回 かいて 絵に する。w：0 野原、1 庭、2 近づいた 時の 細かい 絵
 shot(w){const R=V.R,s=V.battle,C=V.cam,hid=[],rm=V.rooms[w===2?this.k:w];if(!rm)return;for(const o of s.children)if(!o.isLight&&o!==rm&&o.visible&&o!==s.sun.target){hid.push(o);o.visible=false}rm.visible=true;s.sun.castShadow=true;const p=C.position.clone();C.position.copy(V.base);V.view(w===2?V.zm:Z1);C.updateMatrixWorld();R.shadowMap.autoUpdate=true;R.render(s,C);
   this.grab(['t','tb','t2'][w]);const G=gMat(C);if(w===2){this.G2=G;this.d2=1}else this.G=G;for(const o of hid)o.visible=true;rm.visible=false;s.sun.castShadow=false;C.position.copy(p);V.view(V.zm);C.updateMatrixWorld()},
 bake(){this.dirty=0;this.d2=0;this.shot(0);if(V.rooms[1])this.shot(1)},
 // いま かいた 画面を 絵に とる
 grab(k='t'){const R=V.R,w=R.domElement.width,h=R.domElement.height;let t=this[k];if(!t||t.image.width!==w||t.image.height!==h){t&&t.dispose();t=this[k]=new THREE.FramebufferTexture(w,h);t.minFilter=t.magFilter=THREE.LinearFilter;t.wrapS=t.wrapT=THREE.MirroredRepeatWrapping}if(k!=='t2')this.u[k].value=t;
   R.copyFramebufferToTexture(new THREE.Vector2(0,0),t)},
 // 今の カメラ（近づく・ゆれ・進む）に 合わせて、絵の どこを うつすか
 fit(mv){const u=this.u;_i3.copy(gMat(V.cam)).invert();const M=(G,o)=>_t3.set(1,0,0,0,1,o||0,0,0,1).premultiply(G).multiply(_i3);if(mv){u.t.value=this.t;u.a.value.copy(M(this.G));u.b.value.copy(M(this.G,DY));u.g.value.copy(_i3);u.s.value=GATE-.2}else{u.s.value=-1e6;u.t.value=this.d2?this.t2:this.k?this.tb:this.t;u.a.value.copy(M(this.d2?this.G2:this.G))}}}),Bg=BgOf();
// 三角を へらす：近い 点を 1つに まとめる（小さく しか 見えない ざこ用）
const thin=(g,c)=>{const p=g.attributes.position,n=g.attributes.normal,k=g.attributes.color,m=g.attributes.aM,ix=g.index,M=new Map(),id=new Int32Array(p.count),A=[];for(let i=0;i<p.count;i++){const q=Math.round(p.getX(i)/c)+','+Math.round(p.getY(i)/c)+','+Math.round(p.getZ(i)/c)+','+Math.round(k.getX(i)*24)+','+Math.round(k.getY(i)*24)+','+Math.round(k.getZ(i)*24);let j=M.get(q);if(j===undefined){j=A.length;M.set(q,j);A.push([0,0,0,0,0,0,k.getX(i),k.getY(i),k.getZ(i),m.getX(i),m.getY(i),m.getZ(i),0])}id[i]=j;const a=A[j];a[0]+=p.getX(i);a[1]+=p.getY(i);a[2]+=p.getZ(i);a[3]+=n.getX(i);a[4]+=n.getY(i);a[5]+=n.getZ(i);a[12]++}
 const I=[];for(let i=0;i<ix.count;i+=3){const a=id[ix.getX(i)],b=id[ix.getX(i+1)],d=id[ix.getX(i+2)];if(a!==b&&b!==d&&a!==d)I.push(a,b,d)}const P=[],N=[],K=[],Z=[];for(const a of A){P.push(a[0]/a[12],a[1]/a[12],a[2]/a[12]);const l=Math.hypot(a[3],a[4],a[5])||1;N.push(a[3]/l,a[4]/l,a[5]/l);K.push(a[6],a[7],a[8]);Z.push(a[9],a[10],a[11])}
 const o=new THREE.BufferGeometry(),F=(q,s)=>new THREE.BufferAttribute(new Float32Array(q),s);o.setAttribute('position',F(P,3));o.setAttribute('normal',F(N,3));o.setAttribute('color',F(K,3));o.setAttribute('aM',F(Z,3));o.setIndex(I);return o};
// 遠くから 見る 時は 三角を へらした 形、近づいたら 細かい 形
const soli=(k,g,n)=>{const c=S.toys[k]?S.toys[k].c||0:0,id='sol:'+k+(g?'G':DLV(k,c))+(n?'n':'');if(insts[id])return insts[id];const m=SOLM(k,c,g),i=new Inst(n?m:thin(m,.05),72,false,MAT.lite);V.dyn.add(i.m);return insts[id]=i};
const forti=(k,b)=>{const id='fort:'+k+b+(V.ci||0);if(insts[id])return insts[id];/* 前の お城の 形は すてる */for(const q in insts)if(q.startsWith('fort:')&&!q.endsWith(k+b+(V.ci||0))&&insts[q].ci!==V.ci){V.dyn.remove(insts[q].m);insts[q].m.geometry.dispose();delete insts[q]}const m=new Mod();FORT[k](m,b);const i=new Inst(m.one(),1,false,MAT.lite);i.ci=V.ci;V.dyn.add(i.m);return insts[id]=i};
// 金の かんむり（きょうか さい高の しるし）
const crown=root=>{if(root.cr)return;const b=new THREE.Box3().setFromObject(root),m=new Mod();m.add(G.cy(.2,.18,.1,10),'#ffc928',{y:.05,k:.5,r:.2,e:.15});for(let i=0;i<5;i++)m.add(G.co(.06,.15,4),'#ffd95a',{x:Math.cos(i*TAU/5)*.16,z:Math.sin(i*TAU/5)*.16,y:.16,k:.5,r:.2,e:.2});m.add(G.sp(.05,6,5),'#ff4a7a',{z:.19,y:.06,e:.4});const o=root.cr=new THREE.Mesh(m.one(),MAT.toy);o.position.y=Math.min(1.75,b.max.y/(root.scale.y||1)-.06);root.add(o)};
// ---------- 用意
V.init=cv=>{
  const R=V.R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;
  MAT.toy=toyMat(false);MAT.inst=toyMat(true);MAT.lite=toyMat(true,{},1);MAT.dim=toyMat(false);MAT.dim.userData.iF={value:new THREE.Vector2(0,.35)};MAT.dim.color=new THREE.Color('#8088b0');MAT.ghost=toyMat(false,{transparent:true,opacity:.75});
  // うつりこみ用の 小さな 部屋
  const es=new THREE.Scene(),bx=(w,h,d,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);es.add(m)};
  bx(20,20,20,0,0,0,'#6f8fb0',.7);bx(7,.2,5,0,8,-2,'#dfeaff',5);bx(.2,6,4,-9,2,3,'#9fc4ff',4);bx(4,3,.2,6,1,9,'#ffc98a',5);
  const pm=new THREE.PMREMGenerator(R);V.env=pm.fromScene(es,.04).texture;pm.dispose();
  V.cam=new THREE.PerspectiveCamera(24,.5,1,120);V.camR=new THREE.Vector3();V.camU=new THREE.Vector3();V.camF=new THREE.Vector3();
  V.battle=V.newScene();{const d=V.battle.sun,c=d.shadow.camera;d.target.position.set(3.5,0,FL/2);d.position.set(-3,24,FL/2+6);c.left=-11;c.right=11;c.top=FL/2+3;c.bottom=-FL/2-3;c.far=54;d.shadow.mapSize.set(1152,2048);c.updateProjectionMatrix();V.battle.lamp.position.set(10.2,3.2,FL+.4);V.battle.lamp.distance=13;V.battle.lamp.intensity=16}V.battle.add(Bg.init());V.live=new THREE.Group();V.battle.add(V.live);V.dyn=new THREE.Group();V.battle.add(V.dyn);V.battle.add(Q.init());V.size()};
V.newScene=()=>{const s=new THREE.Scene();s.environment=V.env;s.background=new THREE.Color('#8fd0ee');
  const h=new THREE.HemisphereLight('#dff0ff','#8a9a70',.62);s.add(h);const d=s.sun=new THREE.DirectionalLight('#ffeede',1.8);d.position.set(-1.5,14,3);d.target.position.set(3.5,0,5.4);d.position.add(d.target.position);d.position.x-=4;d.castShadow=true;d.shadow.mapSize.set(1536,1536);const c=d.shadow.camera;c.left=-5.2;c.right=5.2;c.top=7.5;c.bottom=-7.5;c.near=2;c.far=26;d.shadow.bias=-.0006;d.shadow.normalBias=.025;d.shadow.radius=3;s.add(d,d.target);
  const p=s.lamp=new THREE.PointLight('#ffb060',9,7,1.6);p.position.set(6.4,1.8,10.4);s.add(p);return s};
// V.P＝画面の 一番 下を あける 高さ（iPhoneの 引き上げる 線に かさねない）、V.NB＝シートの 下の はし
V.size=()=>{const W0=V.W,H0=V.H,z=Object.assign({},V.zm);V.W=innerWidth;V.H=innerHeight;V.P=V.H>=800?30:V.H>=700?22:14;V.NB=62+V.P;document.documentElement.style.setProperty('--np',V.P+'px');document.documentElement.style.setProperty('--nb',V.NB+'px');V.dpr=Math.min(devicePixelRatio||1,2)*V.q;V.redo&&V.redo();V.R.setPixelRatio(V.dpr);V.R.setSize(V.W,V.H,false);const o=$('#ov');if(o){const d=Math.min(devicePixelRatio||1,2)*(V.q<.7?.75:1),oh=V.H-120;o.width=V.W*d;o.height=oh*d;o.style.height=oh+'px';V.ov=o.getContext('2d');V.ovd=d}V.cam.aspect=V.W/V.H;if(V.box){V.fit(V.box);if(V.W===W0&&V.H===H0&&z.z>1)V.zoom(z.z,z.x,z.y)}};
// カメラ：盤が 四角 r=[x,y,w,h]（ピクセル）に ちょうど 入るように
V.fit=(r,pts,tilt,fov)=>{Bg.dirty=1;V.box=r;V.fv=fov=fov||V.fv||24;V.tilt=tilt=tilt||V.tilt||1.02;pts=V.pts=pts||V.pts;const C=V.cam,W=V.W,H=V.H;C.clearViewOffset();C.aspect=W/H;C.fov=fov;C.updateProjectionMatrix();const cx=(pts[0]+pts[1])/2,cz=(pts[2]+pts[3])/2;let D=26;const t=new THREE.Vector3(cx,0,cz),dir=new THREE.Vector3(0,Math.sin(tilt),Math.cos(tilt));const P=[[pts[0],0,pts[2]],[pts[1],0,pts[2]],[pts[0],0,pts[3]],[pts[1],0,pts[3]],[cx,1.2,pts[2]+.4]];let bb;
  const calc=()=>{C.position.copy(t).addScaledVector(dir,D);C.lookAt(t);C.updateMatrixWorld();let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of P){_v.set(...p).project(C);const x=(_v.x+1)/2*W,y=(1-_v.y)/2*H;a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}bb=[a,c,b-a,d-c]};
  for(let i=0;i<12;i++){calc();D*=Math.max(bb[2]/r[2],bb[3]/r[3])}calc();const ox=bb[0]+bb[2]/2-(r[0]+r[2]/2),oy=bb[1]+bb[3]/2-(r[1]+r[3]/2);V.vo=[ox,oy];Object.assign(V.zm,Z1);V.zt=null;V.view(V.zm);V.base=C.position.clone();C.matrixWorld.extractBasis(V.camR,V.camU,V.camF);V.unit=bb[2]/(pts[1]-pts[0])};
// ---------- 近づく・はなれる：z 何ばい、x・y 見える 四角の 左上（もとの 画面の ピクセル）、s とまってからの びょう
const Z1={z:1,x:0,y:0,s:9};V.zm=Object.assign({},Z1);const ZMAX=4;
V.view=z=>{const C=V.cam,W=V.W,H=V.H,o=V.vo||[0,0];C.setViewOffset(W,H,o[0]+z.x,o[1]+z.y,W/z.z,H/z.z);C.updateProjectionMatrix()};
// 戦場の 外が 見えない ように
const zClamp=q=>{const b=V.box,k=1/q.z;q.z=clamp(q.z,1,ZMAX);q.x=clamp(q.x,b[0]*(1-k),(b[0]+b[2])*(1-k));q.y=clamp(q.y,b[1]*(1-k),(b[1]+b[3])*(1-k));return q};
V.zoom=(z,x,y)=>{const q=zClamp({z:clamp(z,1,ZMAX),x,y});if(q.z<1.03)Object.assign(q,{z:1,x:0,y:0});const o=V.zm;if(q.z===o.z&&Math.abs(q.x-o.x)<.01&&Math.abs(q.y-o.y)<.01)return;Object.assign(o,q,{s:0});Bg.d2=0;V.view(o)};
// 画面の (px,py) を 動かさずに z ばいへ
V.zoomAt=(z,px,py)=>{const o=V.zm,q=clamp(z,1,ZMAX);V.zoom(q,o.x+px/o.z-px/q,o.y+py/o.z-py/q)};
V.zoomTo=(z,px,py)=>{const o=V.zm,q=clamp(z,1,ZMAX),bx=o.x+px/o.z,by=o.y+py/o.z,b=V.box;V.zt=zClamp({z:q,x:bx-(b[0]+b[2]/2)/q,y:by-(b[1]+b[3]/2)/q});if(q===1)V.zt={z:1,x:0,y:0}};
V.zstep=dt=>{const o=V.zm;o.s+=dt;const t=V.zt;if(!t)return;const k=1-Math.exp(-dt*13),z=lerp(o.z,t.z,k);if(Math.abs(z-t.z)<.012&&Math.abs(o.x-t.x)+Math.abs(o.y-t.y)<1.5){V.zoom(t.z,t.x,t.y);V.zt=null}else V.zoom(z,lerp(o.x,t.x,k),lerp(o.y,t.y,k))};
V.un=y=>{const a=V.px(3,0,y)[0],b=V.px(4,0,y)[0];return b-a};
V.px=(x,y,z)=>{_v.set(x,y,z).project(V.cam);return[(_v.x+1)/2*V.W,(1-_v.y)/2*V.H]};
V.ground=(px,py,h=.1)=>{_v.set(px/V.W*2-1,1-py/V.H*2,.5).unproject(V.cam);const c=V.cam.position,k=(h-c.y)/(_v.y-c.y);return[c.x+(_v.x-c.x)*k,c.z+(_v.z-c.z)*k]};

// ---------- 部屋（ステージの けしき）
const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t};
const FLOOR=[(g,W,H)=>{for(let y=0;y<8;y++)for(let x=0;x<6;x++){g.fillStyle=(x+y)%2?'#9be07a':'#8bd66c';g.fillRect(x*W/6,y*H/8,W/6+1,H/8+1)}g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=3;for(let x=1;x<6;x++){g.beginPath();g.moveTo(x*W/6,0);g.lineTo(x*W/6,H);g.stroke()}for(let y=1;y<8;y++){g.beginPath();g.moveTo(0,y*H/8);g.lineTo(W,y*H/8);g.stroke()}}];
// 国ごとの けしき：fl 外の ゆか、p 道の 色、c かざりの 色
const LOOK=[{c:['#ff6a6a','#5ab0f0','#ffd23a','#6fc96a','#b58ae8'],sun:'#fff4dc',p:'#f3dca6',e:'#ff7a7a',
  fl:(g,W,H)=>{const r=mkRng(2);for(let i=0;i<8;i++){g.fillStyle=['#e0b078','#d8a56c','#e4b884','#d4a066'][i%4];g.fillRect(i*W/8,0,W/8,H);g.fillStyle='rgba(120,70,30,.25)';g.fillRect(i*W/8,0,3,H);g.fillRect(i*W/8,r()*H,W/8,3)}}},
 {c:['#ffd23a','#ff8ac0','#ffffff','#5ac8f0','#8ae0b0'],sun:'#f6fbff',p:'#ecd6a2',e:'#5ab0f0',
  fl:(g,W,H)=>{for(let y=0;y<6;y++)for(let x=0;x<6;x++){g.fillStyle=(x+y)%2?'#cdeaf4':'#b4dcec';g.fillRect(x*W/6,y*H/6,W/6,H/6);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(x*W/6,y*H/6,W/6,5);g.fillRect(x*W/6,y*H/6,5,H/6)}}},
 {c:['#ff8ac0','#fff0a8','#8ae0d0','#ff9a5a','#b89af0'],sun:'#fff0e4',p:'#f6dcae',e:'#ff8ac0',
  fl:(g,W,H)=>{g.fillStyle='#e8b468';g.fillRect(0,0,W,H);for(let y=0;y<6;y++)for(let x=0;x<6;x++){g.fillStyle='#d49a4c';g.beginPath();g.roundRect(x*W/6+8,y*H/6+8,W/6-16,H/6-16,8);g.fill();g.fillStyle='#c4883c';g.fillRect(x*W/6+10,y*H/6+10,W/6-20,6)}}},
 {c:['#ffe45a','#7ac8ff','#ff8ad0','#8fffe0','#b89aff'],sun:'#eef0ff',p:'#ecdc9c',e:'#8a7af0',
  fl:(g,W,H)=>{const r=mkRng(6),q=g.createLinearGradient(0,0,W,H);q.addColorStop(0,'#2c2a6e');q.addColorStop(.5,'#3c2f86');q.addColorStop(1,'#2c2a6e');g.fillStyle=q;g.fillRect(0,0,W,H);for(let i=0;i<120;i++){g.fillStyle=['#ffffff','#ffe9a0','#a8d8ff'][i%3];g.globalAlpha=.35+r()*.6;g.beginPath();g.arc(r()*W,r()*H,1+r()*2.4,0,TAU);g.fill()}g.globalAlpha=1}}];
// 地めんの もよう（こちらがわ）：草・あわ・つぶつぶ チョコ・星
const DOT=[(g,x,y,i)=>{g.strokeStyle='rgba(60,140,50,.45)';g.lineWidth=2.5;g.beginPath();g.moveTo(x,y);g.lineTo(x-4,y-9);g.moveTo(x,y);g.lineTo(x+4,y-10);g.stroke();if(i%4===0){g.fillStyle=['#ffffff','#ffe45a','#ff9ac0'][i%3];for(let k=0;k<5;k++){g.beginPath();g.arc(x+Math.cos(k*1.257)*5,y-12+Math.sin(k*1.257)*5,3.4,0,TAU);g.fill()}g.fillStyle='#ffb52e';g.beginPath();g.arc(x,y-12,2.8,0,TAU);g.fill()}},
 (g,x,y,i)=>{const q=4+(i*7)%11;g.fillStyle='rgba(255,255,255,.34)';g.beginPath();g.arc(x,y,q,0,TAU);g.fill();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2;g.stroke();if(i%5===0){g.strokeStyle='rgba(40,140,180,.35)';g.lineWidth=3;g.beginPath();g.moveTo(x-18,y+16);g.quadraticCurveTo(x-9,y+8,x,y+16);g.quadraticCurveTo(x+9,y+24,x+18,y+16);g.stroke()}},
 (g,x,y,i)=>{g.save();g.translate(x,y);g.rotate(i*1.7);g.fillStyle=['#ff6a9a','#7ad0ff','#ffd23a','#ffffff','#9a7af0'][i%5];g.beginPath();g.roundRect(-7,-2.4,14,4.8,2.4);g.fill();g.restore()},
 (g,x,y,i)=>{const q=i%6===0?9:3.4;g.fillStyle=['#ffffff','#fff0a0','#d8f4ff'][i%3];g.globalAlpha=.85;g.beginPath();for(let k=0;k<8;k++){const a=k*PI/4,z=k%2?q*.38:q;g[k?'lineTo':'moveTo'](x+Math.cos(a)*z,y+Math.sin(a)*z)}g.closePath();g.fill();g.globalAlpha=1}];
// ふちの かざり：国ごと
const DECO=[(dm,x,z,k,c,rg,a,cc)=>{if(k===0){dm.add(G.cy(.09,.12,.4,7),'#a8693c',{x,y:.2,z});for(let i=0;i<3;i++)dm.add(G.co(.46-i*.1,.5,9),['#4fae52','#5cbc5c','#6cca66'][i],{x,y:.6+i*.3,z})}else if(k===1)dm.add(G.cy(.1,.14,.34,8),'#fff3dc',{x,y:.17,z}).add(G.sp(.3,12,8),'#ff5f5f',{x,y:.36,z,sy:.7}).add(G.sp(.07,6,5),'#ffffff',{x:x+.12,y:.54,z:z+.1}).add(G.sp(.06,6,5),'#ffffff',{x:x-.14,y:.5,z:z+.14});else if(k===2)dm.add(G.rb(.42,.42,.42,.04),c,{x,y:.21,z,ry:a}).add(G.rb(.3,.3,.3,.04),cc[(rg()*5)|0],{x:x+.03,y:.57,z,ry:a+.5});else if(k===3)dm.add(G.sp(.3,12,9),'#5cbc5c',{x,y:.2,z}).add(G.sp(.22,10,8),'#74cf6c',{x:x+.24,y:.15,z:z+.1});else dm.add(G.sp(.2,12,9),c,{x,y:.2,z,r:.2})},
 (dm,x,z,k,c,rg,a)=>{if(k===0)dm.add(G.sp(.3,12,9),'#ffd23a',{x,y:.24,z,sz:1.2}).add(G.sp(.2,10,8),'#ffd23a',{x:x+Math.sin(a)*.12,y:.6,z:z+Math.cos(a)*.12}).add(G.co(.09,.2,6),'#ff8a3a',{x:x+Math.sin(a)*.34,y:.58,z:z+Math.cos(a)*.34,rx:PI/2,ry:a});else if(k===1)dm.add(G.cy(.2,.22,.7,10),c,{x,y:.35,z}).add(G.cy(.07,.07,.18,7),'#ffffff',{x,y:.78,z}).add(G.rb(.26,.08,.12,.03),'#ffffff',{x:x+.06,y:.9,z}).add(G.rb(.24,.24,.02,.01),'#ffffff',{x,y:.36,z:z+.21});else if(k===2)for(let i=0;i<4;i++)dm.add(G.sp(.2+rg()*.12,10,8),'#ffffff',{x:x+(rg()-.5)*.5,y:.16+(i%2)*.18,z:z+(rg()-.5)*.4,r:.15});else if(k===3)dm.add(G.rb(.62,.24,.4,.1),'#ffb8d8',{x,y:.13,z,ry:a}).add(G.rb(.34,.05,.2,.02),'#ffffff',{x,y:.26,z,ry:a});else dm.add(G.co(.26,.4,5),'#ff9a6a',{x,y:.14,z,rx:.6,ry:a}).add(G.sp(.18,9,7),'#fff0d8',{x:x+.26,y:.12,z:z+.1,sy:.6})},
 (dm,x,z,k,c,rg,a,cc)=>{if(k===0)dm.add(G.cy(.04,.04,.9,6),'#ffffff',{x,y:.45,z}).add(G.cy(.36,.36,.12,14),c,{x,y:1.05,z,rx:PI/2-.3}).add(G.to(.2,.05,TAU,12),'#ffffff',{x,y:1.07,z:z+.06,rx:-.3});else if(k===1)dm.add(G.cy(.28,.2,.3,10),'#d88a4a',{x,y:.15,z}).add(G.sp(.3,10,8),c,{x,y:.4,z,sy:.7}).add(G.sp(.2,9,7),'#ffffff',{x,y:.6,z,sy:.7}).add(G.sp(.09,7,6),'#ff4a6a',{x,y:.78,z});else if(k===2)dm.add(G.to(.26,.14,TAU,14),'#d8a05a',{x,y:.16,z,rx:PI/2}).add(G.to(.26,.125,TAU,14),c,{x,y:.2,z,rx:PI/2,r:.2});else if(k===3)for(let i=0;i<3;i++)dm.add(G.sp(.17,8,7),cc[(i+(a|0))%5],{x:x+(i-1)*.28,y:.17,z:z+(i%2)*.16,r:.1,e:.08});else dm.add(G.rb(.5,.42,.16,.04),'#6a3a20',{x,y:.22,z,ry:a}).add(G.rb(.52,.18,.18,.04),'#ff5a7a',{x,y:.12,z,ry:a})},
 (dm,x,z,k,c,rg,a)=>{if(k===0)dm.add(G.st(.42,.19,.12),'#ffe45a',{x,y:.44,z,ry:(rg()-.5)*.8,e:.5});else if(k===1)dm.add(G.sp(.3,12,9),c,{x,y:.32,z}).add(G.to(.46,.05,TAU,16),'#fff3c0',{x,y:.32,z,rx:1.2,ry:a*.2,e:.3});else if(k===2)dm.add(G.cy(.16,.18,.55,9),'#eef2fa',{x,y:.4,z}).add(G.co(.17,.32,9),'#ff5a6a',{x,y:.83,z}).add(G.sp(.07,7,5),'#7ac8ff',{x,y:.46,z:z+.16,e:.4}).add(G.rb(.5,.2,.05,.02),'#ff5a6a',{x,y:.16,z,ry:a});else if(k===3)dm.add(G.oc(.22),c,{x,y:.28,z,ry:a,e:.4}).add(G.oc(.14),'#ffffff',{x:x+.26,y:.16,z:z+.08,ry:a,e:.4});else dm.add(G.sp(.26,9,7),'#b8a8e0',{x,y:.12,z,sy:.7}).add(G.sp(.09,6,5),'#9484c4',{x:x+.1,y:.26,z:z+.08,sy:.5})}];
// 外がわに ならぶ 大きな もの
const WALL=[(dm,x,z,i,cc,rg,b)=>dm.add(b?G.rb(1.1,1.4+rg()*2,1,.06):G.rb(1.2,1.2,1.2,.1),cc[i%5],{x,y:b?.9:.45,z,ry:b?(rg()-.5)*.3:rg()}),
 (dm,x,z,i,cc,rg,b)=>i%3===0?dm.add(G.sp(.75,12,9),'#ffd23a',{x,y:.5,z}).add(G.sp(.48,12,9),'#ffd23a',{x,y:1.3,z:z+.2}).add(G.co(.2,.42,6),'#ff8a3a',{x,y:1.24,z:z+.78,rx:PI/2}):i%3===1?dm.add(G.cy(.55,.6,b?2.4:1.7,12),cc[i%5],{x,y:.8,z}).add(G.cy(.2,.2,.4,8),'#ffffff',{x,y:b?2.2:1.8,z}).add(G.rb(.7,.2,.3,.06),'#ffffff',{x:x+.12,y:b?2.45:2.05,z}):dm.add(G.sp(.62,11,9),'#ffffff',{x,y:.4,z,r:.15}).add(G.sp(.42,10,8),'#eefaff',{x:x+.5,y:.3,z:z+.4,r:.15}).add(G.sp(.36,10,8),'#ffffff',{x:x-.2,y:.95,z,r:.15}),
 (dm,x,z,i,cc,rg,b)=>i%3===0?dm.add(G.cy(.62,.46,.8,11),'#d88a4a',{x,y:.35,z}).add(G.sp(.72,12,9),cc[i%5],{x,y:.95,z,sy:.75}).add(G.sp(.45,10,8),'#ffffff',{x,y:1.45,z,sy:.75}).add(G.sp(.2,8,7),'#ff4a6a',{x,y:1.85,z}):i%3===1?dm.add(G.cy(.09,.09,1.8,7),'#ffffff',{x,y:.8,z}).add(G.cy(.8,.8,.24,16),cc[i%5],{x,y:2,z,rx:PI/2-.4}).add(G.to(.44,.1,TAU,14),'#ffffff',{x,y:2.05,z:z+.12,rx:-.4}):dm.add(G.to(.56,.32,TAU,16),'#d8a05a',{x,y:.35,z,rx:PI/2-.3}).add(G.to(.56,.29,TAU,16),cc[i%5],{x,y:.44,z:z+.03,rx:PI/2-.3,r:.2}),
 (dm,x,z,i,cc,rg,b)=>i%3===0?dm.add(G.sp(.7,13,10),cc[i%5],{x,y:.7,z}).add(G.to(1.05,.1,TAU,20),'#fff3c0',{x,y:.7,z,rx:1.15,ry:.3,e:.3}):i%3===1?dm.add(G.cy(.4,.44,1.3,11),'#eef2fa',{x,y:.8,z}).add(G.co(.42,.8,11),'#ff5a6a',{x,y:1.85,z}).add(G.sp(.16,8,6),'#7ac8ff',{x,y:1,z:z+.38,e:.4}).add(G.rb(1.2,.5,.1,.04),'#ff5a6a',{x,y:.35,z}):dm.add(G.st(.8,.36,.2),'#ffe45a',{x,y:.8,z,ry:rg()-.5,e:.5})];
const CLK=[{g:'#8fd46a',y:['#a48fd2','#c3b4e0','#b7a4da'],w:'#8370b4',W:'#9a88c8',r:'#c23a68',s:'#7a66a8'},{g:'#c4d86a',y:['#d8a878','#ecd0a4','#e2bd8c'],w:'#a8693c',W:'#c88a52',r:'#e0572f',s:'#a87848'},{g:'#8ad8b4',y:['#7fb4d8','#b8dcec','#9cc8e4'],w:'#4f7fa8',W:'#6fa4cc',r:'#3f58c0',s:'#5f8fb0'},{g:'#b8dc7c',y:['#88b890','#c0dcb4','#a4ccA0'],w:'#4f8468',W:'#6ca888',r:'#d89a1c',s:'#6a9878'},{g:'#d8c88a',y:['#c0707c','#e4b4b0','#d49094'],w:'#6a3048',W:'#8c465e',r:'#d8342a',s:'#985060'},
 {g:'#8fe2ea',y:['#a89ae0','#cbd4f4','#b8b8ea'],w:'#5a7fc0',W:'#7fa4e0',r:'#ffb52e',s:'#6a88c0'},{g:'#a4e8dc',y:['#c09ae0','#e4ccf4','#d2b4ea'],w:'#8a68c0',W:'#ad8ce0',r:'#f07ab8',s:'#9478c0'},{g:'#8fd4f0',y:['#dca0a8','#f4d4cc','#e8b8b8'],w:'#b05a64',W:'#d07c80',r:'#e8483f',s:'#b07078'},{g:'#9cf0d0',y:['#8ac0dc','#ccecf4','#acd8e8'],w:'#4a90a8',W:'#74b8cc',r:'#3f6fe0',s:'#5a98b0'},{g:'#7fdcf4',y:['#9c86d8','#d8c8f4','#bca8e8'],w:'#5a48a0',W:'#7c68c4',r:'#c23a88',s:'#6a58a8'},
 {g:'#ffd8a8',y:['#c49a80','#ecd4bc','#d8b49c'],w:'#8a5a3a',W:'#b07a50',r:'#e0572f',s:'#9a7050'},{g:'#ffc8dc',y:['#b48ae0','#e4d0f8','#ccaeee'],w:'#8a4ab8',W:'#ac70d8',r:'#3fb88a',s:'#8a60b0'},{g:'#d8f0b8',y:['#e08ab0','#fcd4e4','#f0b0cc'],w:'#c04a80',W:'#e0709c',r:'#ff5f8a',s:'#b86088'},{g:'#ffe4b0',y:['#8cc4c0','#d4f0e8','#b0dcd4'],w:'#4a9088',W:'#74b8ac',r:'#d8743a',s:'#5a9890'},{g:'#ffbcd0',y:['#c890d0','#f4d8f4','#e0b4e4'],w:'#a0588c',W:'#c87cb0',r:'#e83a60',s:'#a86898'},
 {g:'#c0ccf8',y:['#8a9cd8','#ccd8f8','#aabcec'],w:'#5a68a8',W:'#8090cc',r:'#ff7a4a',s:'#6878b0'},{g:'#b8e4f0',y:['#84ccac','#ccf0dc','#a8e0c4'],w:'#3f8a70',W:'#68b094',r:'#8a4ad8',s:'#549880'},{g:'#d0c4f4',y:['#a888d0','#dcccf0','#c4a8e4'],w:'#54408c',W:'#7860b4',r:'#b03ae0',s:'#6a5498'},{g:'#c4dcfc',y:['#d89cb0','#f8d8dc','#eabcc8'],w:'#a04a68',W:'#c87088',r:'#ff4a4a',s:'#a86478'},{g:'#ccc4fc',y:['#e0b468','#fcecb8','#f0d490'],w:'#6a48b0',W:'#9470d8',r:'#ffb52e',s:'#a88848'}];
const ck=()=>CLK[V.ci||0];
V.build=st=>{if(V.ci!==(st.i||0)&&insts['foe:tou']){V.dyn.remove(insts['foe:tou'].m);delete insts['foe:tou'];for(const q in cache)if(q.startsWith('foetou'))delete cache[q]}V.ci=st.i||0;if(!V.lid){const m=new Mod();futa(m);V.lid=insts.futa=new Inst(m.one(),1,false,MAT.lite);V.dyn.add(V.lid.m);const b=new Mod();hako(b);V.hako=insts.hako=new Inst(b.one(),1,false,MAT.lite);V.dyn.add(V.hako.m)}if(mode==='battle')V.la=V.lt=0;for(const k in V.jr||{})V.battle.remove(V.jr[k]);V.jr={};V.lf=0;V.crew=null;V.la=0;V.lt=0;V.koro.length=0;V.sb.length=0;Bg.dirty=1;while(V.live.children.length)V.live.remove(V.live.children[0]);
  Bg.k=0;for(const r of V.rooms||[]){V.battle.remove(r);r.traverse(o=>{if(o.geometry&&!o.geometry.keep)o.geometry.dispose();if(o.material&&o.material.map){o.material.map.dispose();o.material.dispose()}})}
  for(const v of V.toys.values())V.battle.remove(v.root);V.toys.clear();parts.length=0;fxs.length=0;V.fly.length=0;V.num.length=0;V.fling.length=0;V.mil.length=0;V.ups.length=0;V.tk.length=0;V.dm.length=0;
  V.rooms=[];V.rooms[0]=V.mkRoom(st,0);if(mode==='battle')V.rooms[1]=V.mkRoom(st,1);V.kid=null;V.holes=[];V.flow=[];V.crash=0;V.mu=0;V.by=FL};
// k：0 門の 前の 野原、1 お城の 庭。BL＝みどりと むらさきの さかい
V.mkRoom=(st,k)=>{const BL=k?GATE+DY:GATE-.3,room=new THREE.Group();room.visible=false;V.battle.add(room);const w=st.world,LK=LOOK[w];V.battle.sun.color.set(LK.sun);const std=o=>new THREE.MeshStandardMaterial(Object.assign({roughness:.9},o));
  const plane=(w,h,x,y,z,o)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),std(o));m.rotation.x=-PI/2;m.position.set(x,y,z);m.receiveShadow=true;room.add(m);return m};
  // 外の ゆか、その上に 国の マット
  plane(90,90,3.5,-.12,8,{map:tex(512,512,LK.fl,[7,3.5])});
  const rg=mkRng((st.i||0)*97+3+k*31),cc=LK.c,yy=y=>(y+2.5)/(FL+5);
  plane(16.6,FL+5,3.5,0,FL/2,{map:tex(840,2075,(g,W,H)=>{const Y=y=>yy(y)*H,X=x=>(x+4.8)/16.6*W,r=mkRng(4);
    // 奥ほど こい 緑。門から 先は むらさきの 庭
    const K=ck();g.fillStyle=K.g;g.fillRect(0,0,W,H);for(let i=0;i<21;i++){g.fillStyle=i%2?'rgba(255,255,255,.09)':w?'rgba(40,40,140,.035)':'rgba(40,120,40,.06)';g.fillRect(0,i*H/21,W,H/21)}
    const N=k?19:2,q=g.createLinearGradient(0,0,0,Y(BL));q.addColorStop(0,k?K.y[0]:K.y[2]);q.addColorStop(1,K.y[1]);g.fillStyle=q;g.fillRect(0,0,W,Y(BL));for(let i=0;i<N;i++){if(i%2){g.fillStyle='rgba(255,255,255,.1)';g.fillRect(0,i*Y(BL)/N,W,Y(BL)/N)}}
    // 道
    g.lineCap='round';g.strokeStyle=LK.p;g.lineWidth=W*.34;g.beginPath();g.moveTo(X(3.5),Y(FL+1));if(k)g.bezierCurveTo(X(5.4),Y(28),X(1.6),Y(16),X(3.5),Y(3));else{g.bezierCurveTo(X(1.2),Y(27),X(5.8),Y(17),X(3.5),Y(GATE));g.lineTo(X(3.5),Y(0))}g.stroke();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=5;g.setLineDash([22,20]);g.stroke();g.setLineDash([]);
    for(let i=0;i<420;i++){const x=r()*W,y=r()*H;if(Math.abs(x-W/2)<W*.18)continue;if(y>Y(BL))DOT[w](g,x,y,i);else{g.fillStyle='rgba(90,60,140,.2)';g.beginPath();g.arc(x,y,3+r()*7,0,TAU);g.fill()}}
    g.lineWidth=16;g.strokeStyle='#ffffff';g.strokeRect(8,8,W-16,H-16);g.setLineDash([46,46]);g.strokeStyle=LK.e;g.strokeRect(8,8,W-16,H-16)})});
  const side=new Mod();side.add(G.bx(16.6,.12,FL+5),k?ck().s:w?ck().w:'#5fae48',{x:3.5,y:-.065,z:FL/2,r:.9});const ps=new THREE.Mesh(side.geo({l:side.parts[0].l}),MAT.toy);ps.receiveShadow=true;room.add(ps);
  // かざり：木・きのこ・つみき。こちらがわは 明るく、むこうは とげとげ
  const dm=new Mod();const deco=(x,z,k)=>{const c=cc[rg()*5|0],a=rg()*6;if(z<BL){if(k%2)dm.add(G.co(.3,.9+rg()*.4,5),'#6a4a9a',{x,y:.45,z,rz:(rg()-.5)*.3}).add(G.co(.2,.6,5),'#8a62c0',{x:x+.25,y:.28,z:z+.1,rz:-.3});else dm.add(G.rb(.5,.4,.5,.05),'#8a76b8',{x,y:.2,z,ry:a})}
    else DECO[w](dm,x,z,k,c,rg,a,cc)};
  for(let y=0;y<FL+1;y+=1.05)for(const x of[-3.75,10.75])if(rg()<.85)deco(x+(rg()-.5)*.4,y+(rg()-.5)*.4,rg()*5|0);
  for(let i=0;i<21;i++){WALL[w](dm,-6.4-rg()*1.4,-2+i*1.9,i,cc,rg);WALL[w](dm,13.4+rg()*1.4,-2.6+i*1.9,i+2,cc,rg)}
  for(let i=0;i<17;i++)WALL[w](dm,-5.6+i*1.15,-4.2-rg()*.6,i*2,cc,rg,1);
  const dmm=new THREE.Mesh(dm.geo({l:dm.parts[0].l}),MAT.toy);dmm.castShadow=dmm.receiveShadow=true;room.add(dmm);
  return room};
const _m3=new THREE.Matrix4(),_m4=new THREE.Matrix4();
const TSC=1.75,FSCZ=1.3,FSCE=1.6; // 戦場での 大きさ：おもちゃ・ざこ・強い てき
// ---------- おもちゃの うごき。a=うってからの 秒、T=時間
const pop=(a,d=.25)=>a<d?Math.sin(PI*a/d):0;
const ANIM={
 tsumiki(P,t,T){const h=P.head,y=h.userData.y;if(!P.halo&&!P.armR.userData.z){P.armR.rotation.x=t.a<.3?-2.2+t.a/.3*3:-.1;h.position.y=y+pop(t.a)*.06;return}
  h.position.y=y+pop(t.a)*.05+Math.sin(T*2.2)*.008;if(P.halo){P.halo.rotation.z=Math.sin(T*1.2)*.12;P.armR.rotation.x=-pop(t.a,.3)*1.6;P.armL.rotation.x=-pop(Math.max(0,t.a-.1),.3)*1.6}else for(const a of[P.armR,P.armL])a.position.z=a.userData.z-pop(t.a,.2)*.1},
 ahiru(P,t,T){P.head.rotation.x=t.a<.3?.15:0;P.head.position.z=P.head.userData.z+pop(t.a,.2)*.06;if(P.tail){P.tail.rotation.x=Math.sin(T*2.4)*.22;P.finR.rotation.z=Math.sin(T*2.4)*.3;P.finL.rotation.z=-Math.sin(T*2.4)*.3;P.spout.scale.y=.8+.25*Math.abs(Math.sin(T*3))+pop(t.a,.3)*.4}},
 taiko(P,t,T){const h=t.a<.5?Math.abs(Math.sin(t.a*13))*(1-t.a*2):0;P.armR.rotation.x=-h*1.2;P.armL.rotation.x=-(t.a<.5?Math.abs(Math.cos(t.a*13))*(1-t.a*2):0)*1.2;P.head.rotation.z=Math.sin(T*3)*.06;if(P.ring){P.ring.rotation.z=T*.35;P.bolt.visible=t.a<.5||Math.sin(T*9)>.3}},
 bikkuri(P,t,T){const o=t.a<.4?Math.sin(PI*Math.min(1,t.a/.4)):0;P.spring.scale.y=1+o*.4+Math.sin(T*4)*.05;P.glove.position.y=.86+o*.12+Math.sin(T*4)*.014;P.glove.visible=!(t.a<.34&&t.hx!==undefined);P.spring.visible=P.glove.visible},
 kuruma(P,t){P.car.position.z=t.a<.5?-.25+t.a*.5:0;P.car.scale.setScalar(t.a<.15?.01:Math.min(1,(t.a-.15)*4))},
 kendama(P,t,T){const on=t.a>.62;P.ball.visible=on;P.ball.position.y=.98+Math.abs(Math.sin(T*3))*.05},
 hikouki(P,t,T){P.spin.rotation.y=T*1.6;P.spin.scale.setScalar(t.a<.3?.3+t.a*2.3:1)},
 koma(P,t,T){P.top.rotation.y=T*14;P.top.rotation.z=Math.sin(T*3)*.09;P.face.position.y=.62+Math.sin(T*3)*.02},
 shabon(P,t,T){P.wand.rotation.z=Math.sin(T*2)*.12-pop(t.a,.4)*.6},
 mokkin(P,t,T){const v=T*7;P.armR.rotation.x=-Math.max(0,Math.sin(v))*.7;P.armL.rotation.x=-Math.max(0,-Math.sin(v))*.7;P.head.rotation.z=Math.sin(v*.5)*.12},
 roketto(P,t,T){P.r1.position.y=.28+(t.a<.6?-.5+t.a*.83:0);P.r1.visible=t.a>.2;P.r2.position.y=.28+Math.abs(Math.sin(T*3))*.03},
 biidama(P,t){P.gun.position.z=-pop(t.a,.3)*.14},
 robo(P,t,T){P.key.rotation.z=T*(t.beam?9:2);P.armR.rotation.x=Math.sin(T*2)*.25;P.armL.rotation.x=-Math.sin(T*2)*.25;P.head.position.y=.66+(t.beam?Math.sin(T*40)*.012:0)},
 kikansha(P,t,T){P.loco.position.z=t.a<.8?-.3+t.a*.375:0;P.loco.scale.setScalar(t.a<.4?.01+t.a*1.2:clamp(.5+(t.a-.4)*1.2));P.loco.position.y=.15+Math.abs(Math.sin(T*9))*.012},
 orugoru(P,t,T){P.spin.rotation.y=T*(t.a<.6?4:1.6);if(P.wingR){const f=Math.sin(T*2.6)*.16+pop(t.a,.5)*.35;P.wingR.rotation.z=f;P.wingL.rotation.z=-f}if(P.moon){P.spin.rotation.y=Math.sin(T*1.1)*.5;P.moon.rotation.z=Math.sin(T*.8)*.06;P.ring.rotation.y=-T*.9}},
 kaiju(P,t,T){P.head.rotation.x=t.fl&&t.a<.2?.12:-.05;P.head.position.y=P.head.userData.y+Math.sin(T*(t.fl?22:3))*.012;P.armR.rotation.z=Math.sin(T*5)*.2;P.armL.rotation.z=-Math.sin(T*5)*.2;if(P.wingR){const f=Math.sin(T*(t.fl?9:4))*.26;P.wingR.rotation.z=f;P.wingL.rotation.z=-f}},
 prism(P,t,T){P.gem.rotation.y=T*(t.a<.3?9:2);P.gem.position.y=1.02+Math.sin(T*2)*.03;P.tube.position.z=-pop(t.a,.2)*.07},
 planet(P,t,T){P.core.rotation.y=T*.8;P.orb.rotation.y=-T*1.3;P.star.rotation.y=T*2;P.star.position.y=1.18+Math.sin(T*2.4)*.04;P.star.scale.setScalar(1+pop(t.a,.3)*.5)},
 dragon(P,t,T){const f=Math.sin(T*(t.sa>0?14:4));P.wingR.rotation.z=.25+f*.4;P.wingL.rotation.z=-.25-f*.4;P.head.rotation.x=t.a<.5?.3-Math.sin(t.a*6)*.3:Math.sin(T*2)*.05},
 king(P,t,T){P.armR.rotation.x=t.a<.4?-pop(t.a,.4)*1.4:Math.sin(T*2)*.08;P.head.rotation.z=Math.sin(T*1.6)*.04},
 yoyo(P,t,T){P.yo.visible=!(t.sp1>.1);P.yo.position.y=.42+Math.sin(T*4)*.14;P.yo.rotation.x=T*12;P.head.rotation.z=Math.sin(T*3)*.06},
 dice(P,t,T){const u=t.a<.5?t.a*2:1;P.cube.rotation.y=(1-u)*9+Math.sin(T*1.5)*.15;P.cube.position.y=.52+Math.sin(PI*u)*.5+Math.abs(Math.sin(T*3))*.03},
 crayon(P,t,T){['c1','c2','c3'].forEach((k,i)=>P[k].position.y=[.45,.5,.44][i]+Math.abs(Math.sin(T*3+i))*.05+pop(t.a-i*.08>0?t.a-i*.08:9,.25)*.2)},
 matryo(P,t){P.body.rotation.z=pop(t.a,.3)*.12},
 jishaku(P,t,T){P.mag.position.y=.62+Math.sin(T*3)*.03;P.mag.rotation.z=t.a<.5?Math.sin(T*50)*.06:0},
 heli(P,t,T){P.rot.rotation.y=T*26;P.fly.visible=t.hx===undefined;P.fly.position.y=.55+Math.sin(T*4)*.04},
 usagi(P,t,T){P.wand.rotation.z=-pop(t.a,.35)*1.1;P.bun.position.y=.5+Math.abs(Math.sin(T*2.6))*.04},
 hammer(P,t,T){const u=t.a<.24?-.7*Math.sin(t.a/.24*PI/2):t.a<.6?-.7+Math.min(1,(t.a-.24)/.07)*2.2:t.a<1?1.5-(t.a-.6)*3.75:0;P.ham.rotation.x=u;P.body.rotation.z=Math.sin(T*2)*.05},
 snow(P,t,T){P.q.scale.setScalar(1.25);P.fl.position.x=0;P.q.rotation.y=Math.sin(T)*.4;P.fl.rotation.y=T*1.4;P.fl.position.y=1.2+Math.sin(T*2)*.04;P.fl.scale.setScalar(1+pop(t.a,.4)*.6)},
 gattai(P,t,T){P.fist.visible=P.armR.visible=t.a>.9;P.armL.rotation.x=Math.sin(T*2)*.12;P.head.position.y=.8+Math.sin(T*2.4)*.012;P.wing.scale.setScalar(1+(t.sa>0?.3:0))},
 hajime(P,t,T){P.hrt.position.y=P.hrt.userData.y+Math.sin(T*2.5)*.05;if(P.wingR){const f=Math.sin(T*2.2)*.18;P.wingR.rotation.z=f;P.wingL.rotation.z=-f}P.hrt.scale.setScalar(1+pop(t.a,.4)*.5);P.armR.rotation.z=-pop(t.a,.4)*.8+Math.sin(T*2)*.1;P.armL.rotation.z=pop(t.a,.4)*.8-Math.sin(T*2)*.1;P.head.rotation.z=Math.sin(T*1.4)*.07}
};
// すがたごとの せの 高さ（ことばや 星を 出す 所）と、台に のせる 時の 大きさ
const LEAP=.62,LBIG=1.5; // 兵隊が 箱から とび出す 時間、戦いの 隊長の 大きさ
const HGT={tsumiki:[1,1,1.2,1.35,1.55],ahiru:[1,1,1.35,1.3],taiko:[1,1,1.15,1.35],orugoru:[1,1,1.15,1.25],kaiju:[1,1,1.15,1.15],hajime:[1,1,1.1,1.2]},FSC={tsumiki:[1,1,.95,.92,1],ahiru:[1,1,.88,.9],taiko:[1,1,.94,.88],orugoru:[1,1,.94,.9],kaiju:[1,1,.94,.9],hajime:[1,1,1,.9]};
const hgt=t=>HGT[t.k]?HGT[t.k][t.rk]||1:1,fsc=t=>FSC[t.k]?FSC[t.k][t.rk]||1:1;
const heliAt=(x,y,ry,t)=>{const h=1.35+Math.sin(t*5)*.06;inst('proj','heli').put(mat(x,h,y,.18,ry,0,1.25,1.25,1.25));inst('proj','rotor').put(mat(x,h+.32,y,0,t*30,0,1.25,1.25,1.25));Q.flat(5,x,.16,y,.3,[0,0,0],.3,1)};
const toyRoot=(k,m,rk,f)=>model('toy',k,rk,f).make(m);
V.toyAnim=(root,k,t,T,dt)=>{const P=root.P;ANIM[k]&&ANIM[k](P,t,T,dt);const s=pop(t.a,.22)*.1;root.scale.set((1+s)*root.sc,(1-s*.8)*root.sc,(1+s)*root.sc)};

// 大ばくはつ：光 → 火の 玉 → 広がる わ → もくもく けむり。続けて 起きても 重く ならない ように、つぶは 数を 決める
V.boomBig=(x,y,r,f)=>{const F=V.sim.fort;if(F&&!F.dead&&y<F.y+1.3&&Math.abs(x-3.5)<6)y=F.y+(V.sim.ph?2:1.35);const m=parts.length<300?1:.45,R=r*1.25;V.shake=Math.max(V.shake,Math.min(.13,.05+r*.035));
 // まんがの ような 火の玉（ぬりつぶし）：赤 → 黄 → 白 の 丸が ふくらんで ちぎれる
 const B=[[0,0,1],[.55,.25,.62],[-.6,.15,.58],[.2,.62,.55],[-.25,-.3,.5]];fx(.46,u=>{const g=eOut(Math.min(1,u*2.4)),v=u<.45?1:1-(u-.45)/.55,k=u<.45?1:1-(u-.45)*.9;for(const[a,b,z]of B)Q.bill(5,x+a*R*g*.8,.7+b*R*.5*g+u*.5,y,R*.62*z*g*k,f?CL.pk:CL.o,v,1);for(const[a,b,z]of B)Q.bill(5,x+a*R*g*.7,.75+b*R*.45*g+u*.5,y+.05,R*.44*z*g*k,CL.y,v,1);if(u<.34)Q.bill(5,x,.8+u*.4,y+.1,R*.36*g,CL.w,1-u*2.4,1);Q.flat(0,x,.19,y,R*(.3+1*eOut(u)),f?CL.pk:CL.r,1-u,.9);Q.flat(0,x,.2,y,R*(.2+.85*eOut(u)),CL.y,1-u,.9);if(u<.3)Q.bill(4,x,.9,y,R*2.1*(1-u*2),CL.w,1,0,1)});
 fx(1,u=>Q.flat(7,x,.13,y,R*.7,CL.P,(1-u)*.45,1));
 for(let i=0;i<9*m;i++){const a=i*TAU/9+rnd(.5),v=rnd(1.4,3)*r;pt({x:x+Math.cos(a)*.2,y:.5,z:y+Math.sin(a)*.2,vx:Math.cos(a)*v,vy:rnd(3.5,6.5),vz:Math.sin(a)*v*.8,g:9,s:rnd(.16,.28),l:rnd(.5,.8),c:f?pick(RB):pick([CL.o,CL.y,CL.r]),k:f?4:1,vr:4})}
 let sm=0;fx(.3,u=>{if(u<.75||sm)return;sm=1;for(let i=0;i<7*m;i++){const a=rnd(TAU),q=rnd(.2,.8)*r;pt({x:x+Math.cos(a)*q,y:rnd(.3,.7),z:y+Math.sin(a)*q*.7,vx:Math.cos(a)*.7,vy:rnd(.9,2),vz:Math.sin(a)*.5,dr:.8,s:rnd(.36,.6),l:rnd(.7,1.15),c:i%2?SMK:SMK2,w:1,a:.6,gr:.8,fi:1,k:5})}});
 if(f){burst(x,1,y,14*m,{v:5,up:5,g:4,s:.2,l:.9,cs:RB,k:4})}SE.dokan(r)};
const SLB=[.2,.62,1],SLD=[.16,.42,.95],SMK=[.93,.9,.86],SMK2=[.55,.5,.56];
// わざの 間だけ 出る 大きな なかま
const insF=(k,rk)=>{const id=k+rk;V.big=V.big||{};let o=V.big[id];if(!o){o=V.big[id]=toyRoot(k,null,rk);if(o.P.ped)o.P.ped.visible=false}if(!o.parent)V.battle.add(o);return{put(x,y,z,ry,s,rx=0){o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.scale.setScalar(s);o.visible=true;o.on=1}}};
// ---------- できごと → 絵と 音
let shakeN=0;
const coinFly=e=>{if(e.c){const p=V.px(e.x,.5,e.y);for(let i=0;i<Math.min(8,Math.ceil(e.c/2));i++)V.fly.push({t:-i*.04,x:p[0]+rnd(-14,14),y:p[1]+rnd(-14,14),v:Math.ceil(e.c/Math.min(8,Math.ceil(e.c/2)))})}};
const EV={
 mil(e){const t=e.t;for(let i=V.mil.length;i--;){const q=V.mil[i];if(q.o===t||Math.hypot(q.o.x-t.x,(q.o.y-t.y)*.6)<4.2)V.mil.splice(i,1)}if(V.mil.length>1)V.mil.shift();V.mil.push({t:0,o:t,n:e.n});fx(.5,u=>Q.flat(0,t.x,.15,t.y,1.6*eOut(u),CL.y,1-u,0));if(gate('mil',250))SE.star(e.n>25?2:1)},
 place(e){const t=e.t;UIB.bark(t,'put');burst(t.x,.2,t.y,12,{v:2.2,up:1.5,s:.12,l:.45,c:CL.br,w:.8,k:1});fx(.35,(u)=>Q.flat(0,t.x,.14,t.y,.4+u*.7,CL.w,1-u,0));SE.put()},
 up(e){const t=e.t;if(e.da&&!e.all)(V.ups=V.ups.filter(q=>q.o!==t)).push({t:0,o:t,a:Math.round(e.da),h:Math.round(e.dh)});fx(.6,u=>{for(let i=0;i<3;i++)Q.flat(0,t.x,.15+((u*1.6+i*.25)%1)*1.4,t.y,.55,CL.gd,(1-u)*.9,0)});burst(t.x,.4,t.y,16,{v:1.4,up:3.5,s:.12,l:.7,cs:[CL.y,CL.w,CL.gd],k:4});if(gate('pup',300))SE.up()},
 offer(){},picked3(e){UIB.picked3(e.L);V.tint=[CL.gd,1];V.shake=.12;for(const h of V.sim.H)if(!h.out){pt({x:h.x,y:.7,z:h.y,vy:1.8,s:.17,l:.8,c:CL.y,k:4})}},picked(e){UIB.picked(e.q);if(e.q.id==='evo'||e.q.all&&e.q.id!=='gold')return;if(e.q.id==='gold'){SE.rare(3);V.shake=.1;V.tint=[CL.gd,1];for(const h of V.sim.H)if(!h.out&&h.u.ty===e.q.k){const x=h.x,y=h.y;fx(.8,u=>{Q.add(2,x,2,y,0,2.2,0,.4*(1-u),0,0,...CL.y,1-u,.1);Q.flat(0,x,.2,y,1.1*eOut(u),CL.gd,1-u,0)});burst(x,.6,y,5,{v:2.4,up:3.6,s:.17,l:.8,cs:[CL.y,CL.gd,CL.w],k:4})}return}V.tint=[CL.gd,.7];SE.up();if(e.q.id==='num'||e.q.id==='sol')for(const h of V.sim.H)pt({x:h.x,y:.7,z:h.y,vy:1.4,s:.14,l:.6,c:CL.y,k:4})},
 evolve(e){V.slowmo=Math.max(V.slowmo||0,.75);const u=e.u,c=C3(u.d.c),R=u.d.r>1,H=V.sim.H.filter(h=>h.u===u&&!h.out);V.tint=[R?CL.gd:CL.w,R?1.1:.6];R?SE.rare(u.d.r):SE.up2();SE.evo(u.d.r);V.shake=R?.12:.05;
  H.sort((a,b)=>b.y-a.y).forEach((h,i)=>{h.ev=-.12-i*(.55/Math.max(8,H.length));h.evk=e.from;h.evr=R})},
 raise(e){const h=e.h;fx(.8,u=>{Q.add(2,h.x,1.6,h.y,0,1.8,0,.3*(1-u),0,0,...CL.y,1-u,.1);Q.flat(0,h.x,.2,h.y,.8*eOut(u),CL.y,1-u,0)});burst(h.x,.6,h.y,6,{v:1.4,up:2.6,s:.14,l:.6,cs:[CL.w,CL.y],k:4});if(gate('raise',500))SE.star(1)},
 muster(e){if(parts.length<200)pt({x:e.h.x,y:.2,z:e.h.y,vy:.6,s:.2,l:.35,c:CL.br,w:.8,k:1})},poof(e){const h=e.h;if(V.koro.length<40)V.koro.push({k:h.k,z:h.d.sz,x:h.x,y:h.y,a:PI/2-h.ang,t:0,s:h.id%2?1:-1});if(parts.length<380)burst(h.x,.3,h.y,3,{v:1.5,up:2,s:.17,l:.4,cs:[CL.w,CL.br],w:.7,k:5})},toot(e){const h=e.h,X=h.x,Y=h.y;fx(.6,u=>{const v=Math.min(1,u*1.5);Q.flat(0,e.x,.16,e.y,e.r*eOut(u),e.g?CL.gd:CL.g,(1-u)*.8,.8);inst('proj','note').put(mat(lerp(X,e.x,v)+Math.sin(u*7)*.25,1.2+Math.sin(v*3)*1.3,lerp(Y,e.y,v),0,Math.sin(u*9)*.5,0,1.7*(1-u*u),1.7*(1-u*u),1.7*(1-u*u)))});if(gate('toot',1400))SE.bell()},
 beat(e){const h=e.h,X=h.x,Y=h.y;fx(.45,u=>{const v=Math.min(1,u*1.4);inst('proj','note').put(mat(lerp(X,e.x,v),1.1+Math.sin(v*3)*1.2,lerp(Y,e.y,v),0,Math.sin(u*9)*.5,0,1.5*(1-u*u),1.5*(1-u*u),1.5*(1-u*u)));Q.flat(0,e.x,.16,e.y,e.r*eOut(u),e.g?CL.gd:CL.o,(1-u)*.8,.8);Q.flat(0,e.x,.17,e.y,e.r*eOut(Math.max(0,u-.25)),CL.o,(1-u)*.6,0)});if(gate('beat',900))SE.drum()},yukib(e){fx(.3,u=>Q.flat(1,e.x,.17,e.y,e.r*(.6+.5*u),CL.b,(1-u)*.8,.2));if(parts.length<420)burst(e.x,.3,e.y,6,{v:2.2,up:2,s:.14,l:.4,cs:[CL.w,CL.b],k:5,w:.7})},
 land(e){const t=e.t;V.shake=.22;UIB.bark(t,'put');fx(.5,u=>{Q.flat(0,t.x,.18,t.y,2.9*eOut(u),CL.y,1-u,0);Q.flat(0,t.x,.19,t.y,1.8*eOut(u),CL.w,1-u,0)});burst(t.x,.3,t.y,22,{v:4.5,up:3.5,s:.2,l:.6,cs:[CL.br,CL.w,CL.y],k:1,w:.4});SE.quake();SE.up2();for(const h of V.sim.H)if(!h.out)pt({x:h.x,y:.7,z:h.y,vy:1.4,s:.14,l:.6,c:CL.y,k:4})},
 fort(e){const f=e.e,Y=f.y;V.shake=.5;V.slowmo=f.k==='mon'?.7:1.4;for(let i=0;i<6;i++)burst(3.5+(i-2.5)*1.7,.8,Y+.3,12,{v:5,up:6,g:7,s:.3,l:1,cs:[CL.p,CL.br,CL.y],k:i%2?1:4,w:.5});fx(.8,u=>{Q.flat(0,3.5,.2,Y+.4,9*eOut(u),CL.y,1-u,0);Q.bill(1,3.5,1.2,Y,5*u,CL.w,1-u,0)});SE.bossdie();UIB.fort(f)},
 cure(e){const t=e.to;for(let i=0;i<(e.all?5:2);i++)pt({x:t.x+rnd(-.35,.35),y:rnd(.2,.6),z:t.y+.3,vy:rnd(.8,1.5),s:.13,l:.6,c:pick([CL.g,CL.w]),k:4});if(!e.all){fx(.35,u=>Q.beam(e.t.x,.9,e.t.y,lerp(e.t.x,t.x,Math.min(1,u*2)),.5,lerp(e.t.y,t.y,Math.min(1,u*2)),.05,CL.g,.8*(1-u)));if(gate('cure',260))SE.star(0)}},
 moon(e){V.tint=[CL.y,.8];SE.bell();for(let i=0;i<8;i++)pt({x:rnd(0,7),y:rnd(1,2),z:rnd(FL-1,FL+1),vy:1,s:.18,l:.9,c:CL.y,k:4})},
 pair(e){for(const t of[e.a,e.b])burst(t.x,1,t.y,8,{v:1.4,up:2.4,s:.15,l:.7,cs:[CL.pk,CL.w],k:4});UIB.pair(e)},
 healall(){V.tint=[CL.g,1.4];SE.up2();SE.bell()},
 guard(){for(const t of V.sim.T)fx(.7,u=>Q.flat(0,t.x,.24,t.y,1.3*eOut(u),CL.b,1-u,0));SE.up2();SE.drum()},
 ouch(e){const t=e.t;if(parts.length<420)burst(t.x,.6,t.y-.3,e.big?5:2,{v:1.6,up:1.6,s:.13,l:.25,cs:[CL.r,CL.o],k:4});if(gate('ouch',130))SE.hit()},
 fall(e){const t=e.t;burst(t.x,.4,t.y,18,{v:2.4,up:3,s:.17,l:.7,cs:[CL.w,CL.p,CL.br],k:5,w:.6});fx(.6,u=>Q.bill(4,t.x,.6+u*1.6,t.y,.5*(1-u*.4),CL.w,1-u,0));SE.sleep();SE.no();UIB.fall(t)},
 rev(e){const t=e.t;fx(.8,u=>{Q.add(2,t.x,2,t.y,0,2.2,0,.42*(1-u),0,0,...CL.y,1-u,.1);Q.flat(0,t.x,.22,t.y,1.1*eOut(u),CL.y,1-u,0)});burst(t.x,.6,t.y,18,{v:2,up:3.6,s:.16,l:.8,cs:RB,k:4});SE.up();UIB.rev(t)},
 spit(e){SE.bub()},splat(e){burst(e.x,.5,e.y,7,{v:1.8,up:1.6,s:.15,l:.35,cs:[CL.p,CL.P],w:.7,k:5})},
 stomp(e){V.shake=Math.max(V.shake,.12);fx(.4,u=>Q.flat(0,e.x,.2,e.y,1.8*eOut(u),CL.p,1-u,.2));SE.quake()},
 charge(e){UIB.charge(e);SE.roar()},
 slam(e){V.shake=.42;const q=e.e,X=q.x,Y=q.y,R=e.u==='sleep'?4:3.5;if(e.u==='fire'){fx(.8,u=>{for(let i=0;i<16;i++)if(i/16<u*1.5)for(const k of[-.6,.1,.75])Q.bill(1,X+k,.4,Y+.6+i*.62,.62*(1-u*.5),i%2?CL.o:CL.r,(1-u)*.9,0)});SE.dragon()}else if(e.u==='back'){for(const p of q.ul)fx(.7,u=>{Q.bill(1,p[0],.4,p[1],1.5*(.4+u),CL.o,1-u,0);Q.flat(0,p[0],.24,p[1],1.5*eOut(u),CL.r,1-u,.2)})}else{fx(.7,u=>{Q.flat(1,X,.2,Y,R,e.u==='sleep'?CL.p:CL.r,1-u,.1);for(let j=0;j<3;j++)Q.flat(0,X,.24,Y,(R+.4)*eOut(Math.max(0,u-j*.12)),j%2?CL.r:CL.p,1-u,.2)})}burst(X,.5,Y,30,{v:7,up:4,s:.24,l:.7,cs:[CL.p,CL.P,CL.r],w:.6,k:5});SE.bossdie()},
 back(e){const t=e.t;burst(t.x,.5,t.y,14,{v:2,up:3,s:.15,l:.5,cs:[CL.g,CL.y,CL.w],k:4});SE.coin()},
 wake(e){burst(e.t.x,.9,e.t.y,8,{v:1.5,up:2,s:.12,l:.4,c:CL.y,k:4});SE.up()},
 atk(e){SE.atk(e.t.k)},
 spark(e){if(parts.length<420)burst(e.x,.4,e.y,2,{v:1.4,up:1.6,s:.13,l:.22,c:e.c?CL.pk:CL.y,k:4});SE.hit()},
 water(e){const t=e.t,c=Math.cos(t.ang),s=Math.sin(t.ang);for(let i=0;i<9;i++){const a=t.ang+rnd(-.36,.36),v=rnd(4.5,6.5);pt({x:t.x+c*.3,y:.65,z:t.y+s*.3,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.2,1.2),g:3.5,dr:1.2,l:rnd(.3,.42),s:rnd(.07,.13),c:i%3?CL.b:CL.w,w:.6,k:5})}SE.water()},
 pulse(e){const c=e.c==='gold'?CL.gd:CL.o,B=e.big||0;fx(B?.5:.35,u=>{Q.flat(0,e.x,.22,e.y,e.r*(.25+.8*eOut(u)),c,(1-u)*(B?1:.7),.2);if(B)Q.flat(0,e.x,.23,e.y,e.r*(.1+.7*eOut(u)),CL.w,(1-u)*.8,0)});if(B>1||e.c==='gold')V.shake=Math.max(V.shake,B>1?.2:.03);e.c==='gold'?SE.quake():SE.drum()},
 punch(e){const t=e.t;if(e.big)fx(.55,u=>{const s=2.2*(u<.25?eBack(u*4):1);inst('glove','x').put(mat(e.x,.3+(1-Math.min(1,u*5))*4,e.y,PI/2,0,0,s*2.2,s*2.2,s*2.2),u<.12?.6:0,0)});else fx(.3,u=>{const k=u<.35?u/.35:1-(u-.35)/.65,x=lerp(t.x,e.x,k),z=lerp(t.y,e.y,k);inst('glove','x').put(mat(x,.62,z,0,Math.atan2(e.x-t.x,e.y-t.y),0,1.25,1.25,1.25));for(let i=1;i<7;i++)Q.bill(6,lerp(t.x,x,i/7),.62,lerp(t.y,z,i/7),.11,CL.w,.9,.8)});
   burst(e.x,.4,e.y,e.big?30:7,{v:e.big?6:3,up:2.5,s:.16,l:.35,cs:[CL.y,CL.w,CL.r],k:4});fx(.25,u=>Q.flat(0,e.x,.2,e.y,(e.big?3.4:.8)*eOut(u),CL.w,1-u,0));if(e.big)V.shake=.2;SE.punch(e.big)},
 boom(e){const r=e.r,c=e.c;if(c==='dokan'){V.boomBig(e.x,e.y,r,0);return}if(c==='hanabi'){V.boomBig(e.x,e.y,r,1);return}if(c==='dust'){burst(e.x,.2,e.y,5,{v:2,up:1.8,s:.15,l:.35,c:CL.br,w:.8});SE.hit();return}const A=c==='mizu'?[CL.b,CL.w,CL.b]:c==='star'?[CL.y,CL.w,CL.b]:[CL.o,CL.y,CL.r];fx(.3,u=>{Q.bill(1,e.x,.35,e.y,r*(.6+u*.9),c==='star'||c==='mizu'?CL.b:CL.o,(1-u)*.95,0);Q.bill(1,e.x,.35,e.y,r*(.5+u*.3),CL.w,(1-u)*(1-u),0);Q.flat(0,e.x,.18,e.y,r*(.3+1.1*eOut(u)),c==='star'||c==='mizu'?CL.w:CL.y,(1-u)*.9,0)});if(parts.length<430)burst(e.x,.35,e.y,c==='star'?7:9,{v:r*3.4,up:c==='mizu'?5:3,g:c==='mizu'?9:5,s:.15,l:.45,cs:A,k:c==='star'?4:c==='mizu'?5:1});if(c==='fire')burst(e.x,.4,e.y,4,{v:r*1.4,up:1.4,s:.28,l:.6,c:CL.P,w:.8,a:.5,gr:.8});V.shake=Math.max(V.shake,r>1.5?.16:.035);SE.boom(r)},
 chain(e){const p=e.pts.map(q=>[q[0]+0,q[2],q[1]]);fx(.24,u=>{for(let i=1;i<p.length;i++)Q.beam(...p[i-1],...p[i],.085*(1.2-u),RB[(i-1)%6],1-u*u)});p.slice(1).forEach((q,i)=>pt({x:q[0],y:q[1],z:q[2],s:.38,l:.25,c:RB[i%6],k:4,r:rnd(3)}));SE.ray()},
 bubble(e){SE.bub()},pop(e){if(e.all)for(let i=0;i<40;i++)pt({x:rnd(7),y:.5,z:rnd(10),s:rnd(.2,.5),l:rnd(.2,.5),c:pick([CL.b,CL.w,CL.pk]),k:6,gr:1,w:.2});else{fx(.22,u=>Q.bill(6,e.x,.4,e.y,e.r*(1+u*.5),CL.b,1-u,.2));burst(e.x,.4,e.y,6,{v:2.5,up:2,s:.09,l:.3,c:CL.w,k:5,w:.5})}SE.pop()},
 dance(e){const t=e.t;fx(.4,u=>Q.flat(0,t.x,.2,t.y,(t.k==='orugoru'?t.def.rg:1.4)*(.3+.7*u),CL.pk,(1-u)*.4,.1));if(gate('dance',420))SE.bell()},
 fire(e){const t=e.t,c=Math.cos(t.ang),s=Math.sin(t.ang);for(let i=0;i<5;i++){const a=t.ang+rnd(-.27,.27),v=rnd(4.6,6.4);pt({x:t.x+c*.4,y:.8,z:t.y+s*.4,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:-rnd(.6,1.4),dr:1.4,l:rnd(.35,.5),s:rnd(.12,.2),gr:1.3,c:pick([CL.o,CL.y,CL.r]),k:1,a:.9})}SE.flame()},
 breath(e){const t=e.t;fx(.3,u=>{const n=9;for(let i=0;i<n;i++){const k=i/n;if(k<u*1.4)Q.bill(1,lerp(t.x,e.x,k),lerp(1,.3,k),lerp(t.y,e.y,k),.18+k*.3,i%2?CL.o:CL.y,1-u,0)}});SE.dragon()},
 flame(e){for(let i=0;i<3;i++)pt({x:e.x+rnd(-.35,.35),y:.2,z:e.y+rnd(-.35,.35),vy:rnd(1.2,2.8),s:rnd(.2,.34),l:rnd(.3,.6),c:pick([CL.o,CL.y,CL.r]),k:1,a:.95})},
 heal(e){fx(.4,u=>Q.flat(0,e.x,.17,e.y,1.4*u,CL.g,1-u,0))},
 sleep(e){SE.sleep();fx(.4,u=>Q.beam(e.x,.5,e.y,lerp(e.x,e.t.x,u),.6,lerp(e.y,e.t.y,u),.1,CL.p,1-u))},
 call2(e){fx(.5,u=>Q.flat(0,e.x,.2,e.y,1.6*u,CL.p,1-u,.5));SE.roar()},
 die(e){const q=e.e;if(q.zk){const t=q.lt,dx=t?q.x-t.x:0,dy=t?q.y-t.y:-1,l=Math.hypot(dx,dy)||1;if(V.fling.length<70)V.fling.push({k:q.k,x:q.x,y:q.y,vx:dx/l*4+rnd(-1.5,1.5),vz:Math.min(0,dy/l*4)-1.5+rnd(-1.5,1),vy:rnd(3.5,6),a:rnd(6),t:0});if(parts.length<260)burst(q.x,.4,q.y,2,{v:2,up:2,s:.24,l:.35,cs:[CL.p,CL.y],k:4});if(gate('zdie',45))SE.die(V.sim?V.sim.combo:1);coinFly(e);return}const b=q.f.boss,n=parts.length>380?3:b?46:q.f.big?18:6;burst(e.x,q.f.fly?.6:.3,e.y,n,{v:b?5:2,up:b?5:2.2,s:b?.34:.17,l:.5,cs:[CL.p,CL.P,CL.dk],w:.85,k:5});burst(e.x,.4,e.y,b?40:parts.length>380?1:3,{v:b?6:2.4,up:3.4,s:.15,l:.55,cs:[CL.y,CL.w],k:4});if(b){V.shake=.35;V.slowmo=1.1;fx(.7,u=>{Q.bill(1,e.x,.6,e.y,4*u,CL.w,1-u,0);Q.flat(0,e.x,.2,e.y,6*eOut(u),CL.y,1-u,0)});SE.bossdie()}else SE.die(V.sim?V.sim.combo:1);coinFly(e)},
 leak(e){V.shake=.18;burst(e.x,.7,e.y,14,{v:2,up:2.5,s:.2,l:.6,c:CL.P,w:.9,k:5});SE.leak();V.red=.5;UIB.leak(e.v)},
 wave(e){SE.wave(e.boss);UIB.wave(e)},call(){SE.up()},
 super(e){const t=e.t;V.shake=.08;fx(.6,u=>{Q.add(2,t.x,2.2,t.y,0,2.4,0,.5*(1-u),0,0,...RB[2],1-u,.1);Q.flat(0,t.x,.18,t.y,2.6*eOut(u),CL.y,1-u,0);Q.flat(0,t.x,.18,t.y,1.6*eOut(u),CL.w,1-u,0)});burst(t.x,.5,t.y,22,{v:3,up:4,s:.17,l:.7,cs:RB,k:4});SE.super(t.rk);UIB.cut(t,e.g)},
 wash(e){const L=e.w?2:1;fx(1.1,u=>{const z=FL+.5-u*(FL+3);for(let j=0;j<L;j++)for(let i=0;i<26;i++){const x=i*.55-3.4;Q.add(5,x,.35+j*.35+Math.sin(i+u*20)*.1,z+j*.7+Math.sin(i*1.7)*.25,.42,0,0,0,.42,.1,...(i%3?CL.b:CL.w),.85,.7);if(!j)Q.flat(1,x,.18,z+.7,.7,CL.b,.55,.3)}if(e.w){const y=.6+Math.sin(PI*clamp(u*1.15))*2.2;insF('ahiru',3).put(3.5,y,z-.4,PI,1.9,Math.cos(PI*clamp(u*1.15))*-.7)}});SE.wash()},
 // フェニックス：大きな 火の 鳥に なって 部屋を 横切る
 tobu(e){fx(1.9,u=>{const x=3.5+Math.sin(u*5+.5)*2.1,z=-2.5+u*(FL+4),y=2+Math.sin(PI*u)*.8;insF('kaiju',3).put(x,y,z,Math.cos(u*5)*.5,2.1,.3);for(let i=0;i<3;i++)pt({x:x+rnd(-1,1),y:y+rnd(-.2,.6),z:z-rnd(.2,1),vy:-.6,s:rnd(.3,.6),l:rnd(.4,.8),c:pick([CL.o,CL.r,CL.y]),k:1,a:.95});Q.flat(1,x,.16,z,1.6,CL.o,.5*Math.sin(PI*u),0)});SE.dragon()},
 jet(e){const t=e.t,c=Math.cos(t.ang),q=Math.sin(t.ang);burst(t.x-c*.3,.7,t.y-q*.3,8,{v:2.4,up:1.2,s:.2,l:.35,cs:[CL.o,CL.y,CL.w],k:1});if(gate('jet',140))SE.punch(0)},
 kaminari(e){fx(.3,u=>{let x=e.x+.5,z=e.y-.6,y=5;for(let i=0;i<6;i++){const k=(i+1)/6,X=i>4?e.x:e.x+(i%2?.34:-.34)*(1-k),Y=5*(1-k)+.2,Z=e.y-.6*(1-k);Q.beam(x,y,z,X,Y,Z,.17*(1-u),i%2?CL.y:CL.w,1-u*u);x=X;y=Y;z=Z}Q.bill(4,e.x,.5,e.y,1.5*(1-u*.4),CL.y,1-u,0);Q.flat(0,e.x,.18,e.y,1.3*eOut(u),CL.w,1-u,0)});V.shake=Math.max(V.shake,.05);if(gate('kmn',90))SE.quake()},
 // ツミキング：つみきが ぐるぐる 集まって、大きな おしろが ふってくる
 oukan(e){const t=e.t,L=V.sim.E.filter(e=>!e.dead);V.mid=L.length?[clamp(L.reduce((a,e)=>a+e.x,0)/L.length,-.5,7.5),L.reduce((a,e)=>a+e.y,0)/L.length]:[3.5,FL/2];fx(2.7,u=>{for(let i=0;i<22;i++){const a=i*.9+u*9,R=(4.4*(1-u*.8))*(.5+.5*((i*7)%5)/4),h=2.2+u*2.6+Math.sin(i*2+u*6)*.5;inst('proj','block').put(mat(V.mid[0]+Math.cos(a)*R,h,V.mid[1]+Math.sin(a)*R,a,a*1.3,0,1.8,1.8,1.8));if(i%4===0)Q.bill(4,V.mid[0]+Math.cos(a)*R,h,V.mid[1]+Math.sin(a)*R,.35,RB[i%6],.9,0)}Q.bill(1,V.mid[0],3+u*2,V.mid[1],1+u*3,CL.y,u*.6,0)})},
 oshiro(){fx(1.3,u=>{const y=u<.18?6*(1-u/.18):0,s=3.1*(u>.8?(1-u)*5:1),q=u>.18&&u<.4?1+Math.sin((u-.18)/.22*PI)*.14:1;inst('proj','shiro').put(mat(V.mid[0],.15+y,V.mid[1],0,0,0,s*q,s/q,s*q))});setTimeout(()=>{if(mode!=='battle')return;V.shake=.42;for(let i=0;i<4;i++)burst(V.mid[0]+(i-1.5)*1.7,.4,V.mid[1]+(i%2),18,{v:6,up:5,s:.24,l:.8,cs:RB,k:4});fx(.8,u=>{Q.flat(0,V.mid[0],.2,V.mid[1],8*eOut(u),CL.y,1-u,0);Q.flat(0,V.mid[0],.21,V.mid[1],5.5*eOut(u),CL.w,1-u,0)});SE.bossdie()},230)},
 boost(){V.tint=[CL.pk,8]},stop(){V.tint=[CL.b,5];SE.stop()},night(){V.tint=[CL.p,3.6]},
 fly(e){fx(2.6,u=>{const m=inst('proj','dragonfly');const z=FL+1-u*(FL+4);m.put(mat(3.5+Math.sin(u*6)*1.4,3.2,z,0,PI,Math.sin(u*6)*.3,2.3,2.3,2.3))});SE.dragon()},
 over(){},
 revive(e){burst(e.x,.4,e.y,14,{v:2,up:3,s:.17,l:.5,cs:[CL.g,CL.w],k:4});fx(.5,u=>Q.flat(0,e.x,.2,e.y,.3+u,CL.g,1-u,0));SE.sleep()},
 rage(e){burst(e.x,.6,e.y,8,{v:1.5,up:2.5,s:.18,l:.5,c:CL.r,k:1});if(gate('rage',200))SE.no()},
 // ---- しかけ
 gim(e){if(e.g==='nami')SE.no();else if(e.g==='warp')SE.sleep();else SE.no();if(!S.flag['g_'+e.g]&&UIB.gimT)UIB.gimT(e.g)},
 nami(){V.shake=Math.max(V.shake,.1);SE.wash()},
 gdon(e){V.shake=Math.max(V.shake,.12);const w=V.sim.st.world;if(w===3){fx(.4,u=>{Q.bill(4,e.x,.6,e.y,3*(1-u*.5),CL.y,1-u,0,u);Q.flat(0,e.x,.2,e.y,e.r*(.4+.8*eOut(u)),CL.pk,1-u,.4)});burst(e.x,.4,e.y,14,{v:5,up:4,s:.24,l:.6,cs:RB,k:4})}EV.boom({x:e.x,y:e.y,r:e.r,c:'fire',n:3});SE.quake()},
 beta(e){const z=e.z;burst(z.x,.4,z.y,14,{v:3,up:2.4,s:.26,l:.5,cs:[CL.pk,CL.w],w:.9,k:5});if(gate('beta',120)){au.noise({d:.25,f:500,to:160,v:.2,q:.8});SE.bub()}},
 ana(e){burst(e.z.x,.5,e.z.y,16,{v:2.6,up:3,s:.2,l:.6,cs:[CL.p,CL.b,CL.w],k:4});SE.up2()},
 naosu(e){const f=V.sim.fort;for(let i=0;i<(e.q?5:2);i++)pt({x:3.5+rnd(-3,3),y:rnd(.6,2.6),z:f.y+.6,vy:1.3,s:.24,l:.8,c:CL.g,k:4});if(e.q&&gate('nao',900))SE.bell()},
 katai(e){fx(.35,u=>Q.bill(6,3.5+rnd(-.05,.05),1.4,V.sim.fort.y+.8,2.6+u*.4,V.sim.st.world===2?CL.pk:CL.b,(1-u)*.7,.2))},
 touko(e){V.shake=.16;burst(e.x,.8,e.y,26,{v:4,up:4.5,s:.26,l:.7,cs:RB,k:4});fx(.6,u=>Q.flat(0,e.x,.2,e.y,3*eOut(u),CL.w,1-u,0));SE.bossdie();UIB.touko&&UIB.touko(e.n)},
 nushi0(e){V.shake=.4;V.tint=[CL.r,2.2];SE.quake();fx(2.2,u=>{for(let i=0;i<3;i++)pt({x:3.5+rnd(-2.6,2.6),y:rnd(.2,1.2),z:V.sim.fort.y+rnd(-.5,1.4),vy:rnd(1,3),s:.34,l:.6,c:pick([CL.P,CL.p,CL.o]),w:.8,k:5});V.shake=Math.max(V.shake,.1)});UIB.nushi0&&UIB.nushi0(e)},
 laser(e){const h=e.h,c=Math.cos(e.a),s=Math.sin(e.a),X=e.x+c*e.l,Z=e.y+s*e.l;fx(.2,u=>{const g=h.u&&h.u.g;Q.beam(e.x+c*.5,.6,e.y+s*.5,X,.45,Z,e.w*.42*(1-u)+.06,g?CL.gd:CL.b,1);Q.beam(e.x+c*.5,.62,e.y+s*.5,X,.47,Z,e.w*.16*(1-u)+.03,CL.w,1);Q.bill(4,X,.45,Z,.6*(1-u),CL.w,1,0,u*3)});if(gate('las',90))au.tone({type:'square',f:1500,to:420,sl:.09,d:.07,r:.04,v:.05})},
 warp(e){burst(e.x,.4,e.y,6,{v:1,up:1.5,s:.17,l:.5,c:CL.b,w:.5,k:5});burst(e.X,.4,e.Y,6,{v:1,up:1.5,s:.17,l:.5,c:CL.w,k:4})},
 dig(e){burst(e.x,.2,e.y,8,{v:1.8,up:2.2,g:6,s:.12,l:.45,c:CL.br,w:.9,k:5});if(gate('dig',160))au.noise({d:.12,f:500,v:.1,q:.6})},
 cheer(e){fx(.35,u=>Q.flat(0,e.x,.17,e.y,1.6*u,CL.o,(1-u)*.7,.1))},
 num(e){V.num.push({t:0,x:e.x,z:e.y,s:String(e.n),z0:e.n===6?34:22,c:e.n===6?'#ffd53a':'#ffffff'});if(e.n<6)SE.hit()},
 magnet(e){const t=e.t,r=e.r;fx(e.all?1:.45,u=>{const k=(u*(e.all?3:1.5))%1;for(let i=0;i<3;i++){const q=1-((k+i/3)%1);Q.flat(0,t.x,.17+i*.01,t.y,r*q,i%2?CL.b:CL.r,(1-u)*.8,.2)}});SE.bub()},
 gun(e){const c=e.g?CL.gd:CL.y;fx(.13,u=>{Q.beam(lerp(e.x,e.X,u*.75),1.05-.6*u*.75,lerp(e.y,e.Y,u*.75),e.X,.4,e.Y,e.g?.15:.11,c,1-u*u);Q.bill(4,e.x,1,e.y,.42*(1-u),CL.w,1,0,u*2)});if(parts.length<420)burst(e.X,.4,e.Y,2,{v:2,up:1.6,s:.15,l:.22,cs:[CL.y,CL.w],k:4});if(gate('gun',85))au.noise({d:.04,f:1900,v:.09,q:.8})},
 // 近くで 戦う 兵隊：剣は 三日月、たては 青い 光の かべ、木馬は 星、ブリキは じしん、くるみは 口
 hitk(e){const h=e.h,q=e.e,k=h.k,a=h.ang,X=h.x+Math.cos(a)*.75,Y=h.y+Math.sin(a)*.75;if(V.off&&V.off(h.x,h.y))return;
  if(k==='ken'||k==='kishi'||k==='yuusha'||k==='kaizoku'){const s=h.id%2?1:-1;fx(.2,u=>Q.arc(h.x+Math.cos(a)*.35,1.15,h.y+Math.sin(a)*.35,a+s*(.9-u*1.8),1.4,SLB,(1-u*u)*.95,1));fx(.2,u=>Q.arc(h.x+Math.cos(a)*.38,1.2,h.y+Math.sin(a)*.38,a+s*(.9-u*1.8),1.25,CL.w,1-u*u,1));if(parts.length<380)pt({x:X,y:.8,z:Y,s:.3,l:.18,c:CL.w,k:4,vr:6});if(gate('zan',90))au.noise({d:.06,f:3600,to:6200,v:.06,q:1.4})}
  else if(k==='nabe'){fx(.3,u=>{Q.flat(0,X,.3,Y,1.1*eOut(u),CL.o,1-u,0);Q.bill(4,X,.7,Y,.8*(1-u),CL.y,1,.4,u*2)});if(gate('nabe',160))au.tone({type:'triangle',f:900,to:760,d:.05,r:.4,v:.09,rev:.3})}
  else if(k==='tate'||k==='oodate'||k==='toride')fx(k==='oodate'?.3:.24,u=>{Q.arc(h.x+Math.cos(a)*(.15+u*.45),.95,h.y+Math.sin(a)*(.15+u*.45),a,k==='oodate'?1.75:1.25,SLD,(1-u)*1,1)});
  else if(k==='kiba'){fx(.28,u=>{Q.bill(4,X,.7,Y,e.c?1.7*(.5+u):.7,CL.o,1-u,.9,u);if(e.c)Q.flat(0,X,.2,Y,1.3*eOut(u),CL.p,1-u,.9)});if(e.c&&parts.length<380)burst(X,.4,Y,6,{v:3,up:2.4,s:.17,l:.35,cs:[CL.y,CL.o,CL.w],k:4});if(e.c&&gate('kib',120))SE.punch(0)}
  else if(k==='buriki'){V.shake=Math.max(V.shake,.05);fx(.4,u=>{Q.flat(0,e.x,.2,e.y,e.r*eOut(u),CL.o,1-u,0);Q.flat(7,e.x,.14,e.y,e.r*.75*eOut(u*2),CL.br,(1-u)*.8,1)});if(parts.length<380)burst(e.x,.2,e.y,8,{v:3,up:4,g:9,s:.2,l:.5,c:CL.br,w:.9,k:5});if(gate('buri',140))SE.drum()}
  else if(k==='kuru'){const b=q.f.boss||q.f.big?1.5:1;fx(.26,u=>{const g=(1-Math.min(1,u*2.4))*.7*b;Q.bill(8,q.x,.6+g,q.y,.85*b,CL.r,1-u*u,1,-PI/2);Q.bill(8,q.x,.6-g,q.y,.85*b,CL.r,1-u*u,1,PI/2);if(u>.4)Q.bill(4,q.x,.6,q.y,.8*b*(1-u),CL.y,1,0)});if(gate('kuru',150))SE.punch(1)}},
 // たいほう：ドン！ と ひを ふいて 後ろへ 下がる
 hou(e){const h=e.h,c=Math.cos(h.ang),s=Math.sin(h.ang),x=h.x+c*.95,z=h.y+s*.95;h.a=0;fx(.2,u=>{Q.bill(5,x,.75,z,.42*(1-u*.5),CL.o,1-u,1);Q.bill(4,x,.8,z,.95*(1-u),CL.y,1,.5,u*3)});if(parts.length<420)for(let i=0;i<3;i++)pt({x,y:.7,z,vx:c*2+rnd(-.8,.8),vy:rnd(.6,1.6),vz:s*2+rnd(-.8,.8),s:.2,l:.5,c:i?SMK:SMK2,w:1,a:.55,gr:.9,k:5});if(gate('hou',110)){dub(.55,0,150);au.noise({d:.12,f:900,to:200,v:.22,q:.6})}},
 kin(e){fx(.35,u=>{Q.flat(0,e.x,.21,e.y,e.r*(.4+.7*eOut(u)),CL.gd,1-u,0);Q.flat(0,e.x,.22,e.y,e.r*(.3+.5*eOut(u)),CL.w,(1-u)*.7,0)});if(parts.length<380)burst(e.x,.5,e.y,4,{v:2.2,up:2.6,s:.16,l:.4,cs:[CL.y,CL.gd,CL.w],k:4})},
 march(){V.zoomTo(1,0,0);V.sb.length=0;SE.rappa();UIB.march()},
 arrive(){for(const p of parts)p.z+=DY;for(const q of V.koro)q.y+=DY;for(const q of V.fling)q.y+=DY;for(const h of V.sim.H)if(h.ty)h.ty+=DY;fxs.length=0;V.dm.length=0;V.shake=.16;Bg.d2=0;for(let i=0;i<9;i++)burst(-1+i*1.1,.2,FL+.6+(i%2)*2,4,{v:3,up:2.4,s:.3,l:.6,c:SMK,w:.9,k:5});SE.quake();UIB.arrive()},
 sortie(e){V.lt=1;SE.rappa()},
 candy(e){fx(.7,u=>inst('proj','candy').put(mat(e.x,.4+Math.sin(PI*u)*.9,e.y,0,u*9,u*6,1.5,1.5,1.5)));burst(e.x,.4,e.y,8,{v:2,up:2.4,s:.15,l:.45,cs:[CL.pk,CL.w,CL.y],k:4});SE.up2()},
 hammer(e){const B=e.big;if(B)fx(.42,u=>inst('proj','ham').put(mat(e.x+.1,.9,e.y+1.1,-1.2+Math.min(1,u*3)*-.35,0,0,1.9,1.9,1.9)));fx(.35,u=>{Q.flat(0,e.x,.18,e.y,(B?2.4:1.2)*eOut(u),CL.y,1-u,0);Q.bill(4,e.x,.4,e.y,(B?1.8:1)*(1-u*.4),CL.w,1-u,0)});burst(e.x,.2,e.y,B?20:9,{v:B?5:3,up:2.5,s:.17,l:.4,cs:[CL.br,CL.y],w:.6});V.shake=Math.max(V.shake,B?.2:.06);SE.punch(1)},
 snow(e){fx(.5,u=>{Q.flat(1,e.x,.17,e.y,e.r*(.7+.5*u),CL.b,(1-u)*.8,.2);Q.flat(0,e.x,.18,e.y,e.r*eOut(u),CL.w,1-u,0)});for(let i=0;i<12;i++)pt({x:e.x+rnd(-e.r,e.r),y:rnd(.5,1.8),z:e.y+rnd(-e.r,e.r)*.7,vy:-1,s:.12,l:.7,c:pick([CL.w,CL.b]),k:4,vr:3});if(e.t)fx(.2,u=>Q.beam(e.t.x,1.2,e.t.y,lerp(e.t.x,e.x,Math.min(1,u*2)),.4,lerp(e.t.y,e.y,Math.min(1,u*2)),.12,CL.b,1-u));SE.bell()},
 blizzard(){V.tint=[CL.b,4.6];fx(4.4,u=>{for(let i=0;i<5;i++)pt({x:rnd(-1,8),y:rnd(1,3.5),z:rnd(-1,17),vx:-5,vy:-1.5,vz:2,dr:.1,s:rnd(.08,.2),l:.7,c:pick([CL.w,CL.b]),k:4,vr:4})});SE.wash()},
 sword(e){const t=e.t;fx(1.15,u=>{const k=u<.55?smooth(u/.55)*.25:.25+eIn((u-.55)/.2)*1.45;inst('proj','sword').put(mat(3.5,.6,11.4,-Math.min(1.7,k),0,0,1.9,2.5,1.9),u<.2?1-u*5:0);if(u>.7)Q.beam(3.5,.6,11,3.5,.6,-1,2.6*(1-(u-.7)*3),CL.b,1)});setTimeout(()=>{V.shake=.35;SE.quake()},780);SE.dragon()},
 love(e){fx(e.big?1:.45,u=>{Q.flat(0,e.x,.17,e.y,e.r*eOut(u),CL.pk,1-u,.1);if(e.big)Q.flat(1,e.x,.16,e.y,e.r*eOut(u),CL.y,(1-u)*.6,0)});burst(e.x,1,e.y,e.big?40:4,{v:e.big?5:1.5,up:2.5,s:.15,l:.8,cs:[CL.pk,CL.w,CL.y],k:4});SE.bell()}
};
// ---------- 1まい かく
let _lastT=0;
V.redo=()=>{Bg.dirty=1;Gx.bk&&(Gx.bk.dirty=1);Th.gb&&(Th.gb.dirty=1)};
V.draw=(sim,dt,o={})=>{if(window.__quiet){sim.ev.length=0;return}V.sim=sim;V.T+=dt;const T=V.T,C=V.cam;
  for(const e of sim.ev)EV[e.k]&&EV[e.k](e);sim.ev.length=0;
  // ゆれ
  if(V.shake>0){V.shake=Math.max(0,V.shake-dt*.7);C.position.copy(V.base);C.position.x+=Math.sin(T*71)*V.shake;C.position.z+=Math.cos(T*83)*V.shake}else C.position.copy(V.base);
  // 箱を はこぶ 間：カメラも 先へ。はじめと おわりは ゆっくり
  const mv=sim.mv>0?1:0,mu=mv?smooth(clamp((1-sim.mv/MT-.1)/.86)):0,by=FL-DY*mu;V.mu=mu;V.by=by;if(mv)C.position.z-=DY*mu;C.updateMatrixWorld();if(!window.__nogl){Bg.k=sim.ph?1:0;if(Bg.dirty)Bg.bake();if(V.zm.z>1.02&&!Bg.d2&&V.zm.s>.14&&!mv)Bg.shot(2);Bg.fit(mv)}
  // てき
  const zb=V.zm.z>1.02?(()=>{const b=V.box,a=V.ground(b[0]-26,b[1]-8,0),c=V.ground(b[0]+b[2]+26,b[1]-8,0),d=V.ground(b[0],b[1]+b[3]+46,0);return[a[0]-.6,c[0]+.6,a[1]-.8,d[1]+1.2]})():null,off=(x,y)=>zb&&(x<zb[0]||x>zb[1]||y<zb[2]||y>zb[3]),near2=V.zm.z>1.9;V.off=off;
  const frz=sim.stopT>0?1:0;for(const e of sim.E){if(off(e.x,e.y))continue;if(e.hid){if(e.ug){Q.flat(7,e.x,.16,e.y,.34,CL.br,.95,1);if(Math.random()<dt*14)pt({x:e.x+rnd(-.2,.2),y:.2,z:e.y,vx:rnd(-.6,.6),vy:rnd(1,2),g:6,s:.09,l:.5,c:CL.br,w:.9,k:5})}continue}const f=e.f,wob=e.stun>0||frz?0:1,t=e.age*(f.boss?2.4:4+e.sp*3);const hop=f.fly?.18+Math.sin(e.age*3)*.08:Math.abs(Math.sin(t))*(f.boss?.05:.11)*wob,sq=1+Math.sin(t*2)*.08*wob;const born=clamp((e.d+.1)*2.4),s=born*(f.boss?1.9:e.zk?FSCZ:FSCE);if(e.chg>0)Q.bill(1,e.x,1,e.y,1.6+.2*Math.sin(T*20),CL.r,.5,0);const bt=e.bite>0?Math.sin(PI*(1-e.bite/.3))*.26:0;const hx=e.hit>0?1:0;const ry=e.k==='toge'?T*14+e.id:Math.atan2(e.dx,e.dy)*.75;const rl=e.k==='toge'?0:Math.sin(t)*.09*wob;
    inst(near2&&e.zk?'foe2':'foe',e.k).put(mat(e.x+(e.chg>0?Math.sin(T*60)*.04:0),.13+hop+(e.y>GATE-1.3&&e.y<GATE+1.1&&sim.behind(e)?Math.sin(PI*clamp((e.y-GATE+1.3)/2.4))*2.1:0),e.y+bt,(e.kb>0?-.5:0)-.3,ry,rl,s*sq,s*(2-sq),s*sq),hx*e.hit*6,frz||e.ice>0?.7:e.stun>0&&!e.bub?.4:e.slowT>0?.22:0);if(e.rg&&Math.random()<dt*6)pt({x:e.x,y:.7,z:e.y,vy:1.2,s:.16,l:.4,c:CL.r,k:1});
    if(e.sh>0)Q.bill(6,e.x,(f.boss?.95:.36)+hop,e.y,f.boss?1.25:.46+Math.sin(T*5+e.id)*.02,CL.b,.8,.2);if(e.ch>0&&Math.random()<dt*3)pt({x:e.x+rnd(-.2,.2),y:.6,z:e.y,vy:1.2,s:.12,l:.45,c:CL.o,k:4});
    if(e.bub>0){e.bub-=dt;Q.bill(6,e.x,.45+Math.sin(e.age*4)*.06,e.y,e.r*1.7+.1,CL.b,.95,.25)}
    if(e.burnT>0&&Math.random()<dt*7)pt({x:e.x+rnd(-.2,.2),y:.4,z:e.y+.1,vy:1.4,s:.15,l:.35,c:pick([CL.o,CL.y]),k:1});
    if(f.coin&&Math.random()<dt*9)pt({x:e.x+rnd(-.3,.3),y:rnd(.2,.8),z:e.y,s:.12,l:.4,c:CL.y,k:4});
    Q.flat(5,e.x,.05,e.y,e.r*(f.boss?1.7:1.42),f.coin?CL.gd:FSD,.62,1)}
  // しかけ：光って 知らせる 所、なみ、ベタベタ、ワープの あな
  for(const z of sim.Z||[]){const al=.45+.3*Math.sin(T*12);if(z.k==='nami'){if(z.w>0){const L=(sim.fort.y+1.5);for(let i=0;i<9;i++){const u=((T*1.6+i/9)%1),y=L+u*(FL-L);Q.flat(1,z.x,.12,y,1.75,CL.b,.55*al+.2,.35)}Q.add(2,z.x-z.r,.14,(L+FL)/2,0,0,(FL-L)/2,.12,0,0,...CL.w,al,.6);Q.add(2,z.x+z.r,.14,(L+FL)/2,0,0,(FL-L)/2,.12,0,0,...CL.w,al,.6)}else for(let j=0;j<3;j++)for(let i=0;i<8;i++){const x=z.x-z.r+.25+i*.47,y=z.y-j*.55;Q.add(5,x,.5+Math.sin(i*1.3+T*22+j)*.14+(j===0?.32:.1),y+Math.sin(i*1.7)*.18,.42,0,0,0,.46,.1,...(j===0||i%3===0?CL.w:CL.b),.92,.7);if(j===2&&Math.random()<.2)pt({x,y:.5,z:y,vy:2.2,vz:-1,g:7,s:.18,l:.5,c:CL.w,w:.8,k:5})}}
   else if(z.k==='hou'){const u=clamp(1-z.w/2);Q.flat(5,z.x,.11,z.y,z.r,CL.r,.3+.2*al,.3);Q.flat(0,z.x,.13,z.y,z.r*1.05,CL.r,1,.2);Q.flat(0,z.x,.14,z.y,z.r*u,CL.w,.9,.2);if(z.w<.5){const h=z.w/.5*9;if(sim.st.world===3){Q.bill(4,z.x+h*.12,h+.4,z.y,1,CL.y,1,0,T*9);Q.beam(z.x+h*.12+.5,h+3,z.y-.4,z.x+h*.12,h+.4,z.y,.3,CL.y,.8)}else inst('proj','tama').put(mat(z.x,h+.4,z.y,T*9,0,0,3,3,3))}}
   else if(z.k==='beta'){const on=!(z.w>0),k=on?Math.min(1,(9-z.t)*5,z.t*2):al,c=sim.st.world===2?CL.pk:CL.b;if(!on)Q.flat(0,z.x,.13,z.y,z.r,c,.9,.2);else{Q.flat(7,z.x,.1,z.y,z.r*1.25,CL.w,.95*k,1);Q.flat(7,z.x,.11,z.y,z.r*1.12,c,.95*k,1);Q.flat(5,z.x-.4,.12,z.y-.3,.3,CL.w,.7*k,1)}}
   else if(z.k==='warp'){const o=z.w>0,q=o?.4+.6*clamp(1-z.w/2.3):Math.min(1,z.t);for(let i=0;i<3;i++)Q.flat(8,z.x,.12+i*.01,z.y,z.r*q*(1-i*.24),[CL.p,CL.b,CL.w][i],.95,.4);Q.flat(5,z.x,.11,z.y,z.r*q*.9,CL.dk,.85,1);if(Math.random()<dt*16)pt({x:z.x+rnd(-.8,.8)*q,y:.2,z:z.y+rnd(-.8,.8)*q,vy:1.8,s:.16,l:.6,c:pick([CL.p,CL.b]),k:4})}}
  for(const h of sim.H)if(h.stk>0&&Math.random()<dt*2)pt({x:h.x,y:.2,z:h.y,vy:.8,s:.15,l:.4,c:sim.st.world===2?CL.pk:CL.b,w:.8,k:5});
  // たおされた ざこ：くるくる 飛んで いく
  {let w=0;for(const q of V.fling){q.t+=dt;if(q.t>.55)continue;V.fling[w++]=q;const u=q.t/.55;inst('foe',q.k).put(mat(q.x+q.vx*q.t,.3+q.vy*q.t-7*q.t*q.t,q.y+q.vz*q.t,q.t*13,q.a,q.t*9,FSCZ*(1-u*.55),FSCZ*(1-u*.55),FSCZ*(1-u*.55)),.5*(1-u),0)}V.fling.length=w}
  // とぶ もの
  for(const p of sim.P){const a=PI/2-(p.ang||0);if(p.k==='none')continue;if(p.k==='yami'){Q.bill(5,p.x,p.z,p.y,.2,CL.P,1,1);Q.bill(1,p.x,p.z,p.y,.42,CL.p,.9,.1);if(Math.random()<.6)pt({x:p.x,y:p.z,z:p.y,s:.12,l:.35,c:CL.p,w:.5,k:5});continue}if(p.k==='car'){const n=(p.n||0)%3;inst('proj',n?'car'+n:'car').put(mat(p.x,.14,p.y,0,a,0,1,1,1));if(Math.random()<dt*20)pt({x:p.x,y:.25,z:p.y,s:.13,l:.3,c:CL.w,w:.6,a:.6,k:1,gr:.7})}
    else if(p.k==='top'){const s=p.n?1.7:1.05;inst('proj','top').put(mat(p.x,.14,p.y,Math.sin(T*5+p.t)*.1,T*22,Math.cos(T*5)*.1,s,s,s));Q.flat(0,p.x,.16,p.y,p.wid*1.1,CL.w,.35+.2*Math.sin(T*30),0)}
    else if(p.k==='train'){inst('proj',p.n?'wagon':'train').put(mat(p.x,.14+Math.abs(Math.sin(T*18+p.n))*.03,p.y,0,a,0,1.25,1.25,1.25));if(!p.n&&Math.random()<dt*34)pt({x:p.x,y:1.05,z:p.y,vy:1,s:.2,l:.7,c:CL.w,w:.8,a:.75,gr:1.2,k:5})}
    else if(p.k==='bigmarble'){inst('proj','bigmarble').put(mat(p.x,.75,p.y,-p.t*7,a,0,1,1,1).multiply(new THREE.Matrix4().makeTranslation(0,-.62,0)));}
    else if(p.k==='marble')inst('proj','marble').put(mat(p.x,.34,p.y,p.t*20,a,0,1,1,1)),Q.beam(p.x-Math.cos(p.ang)*.9,.34,p.y-Math.sin(p.ang)*.9,p.x,.34,p.y,.12,CL.b,.7);
    else if(p.k==='ball'){const s=p.big?1.9:1;inst('proj','ball').put(mat(p.x,p.big?.5:.55,p.y,0,p.t*9,0,s,s,s));if(p.own&&!p.big)Q.beam(p.own.x,.75,p.own.y,p.x,.55,p.y,.028,CL.w,.9);else if(p.own)Q.beam(p.own.x,.8,p.own.y,p.x,.5,p.y,.04,CL.y,.9)}
    else if(p.k==='block')inst('proj','block').put(mat(p.x,p.z,p.y,p.t*9,p.t*7,0,p.vz?1.7:1,p.vz?1.7:1,p.vz?1.7:1));
    else if(p.k==='plane'){inst('proj','plane').put(mat(p.x,p.z,p.y,0,a,Math.sin(p.t*9)*.4,1.1,1.1,1.1));Q.beam(p.x-Math.cos(p.ang)*.5,p.z,p.y-Math.sin(p.ang)*.5,p.x,p.z,p.y,.04,CL.w,.5)}
    else if(p.k==='rocket'){const l=p.l0||1,rem=Math.hypot(p.tx-p.x,p.ty-p.y),dz=Math.cos(PI*clamp(1-rem/l))*p.arc*PI/l;inst('proj','rocket').put(mat(p.x,p.z,p.y,-Math.atan(dz),a,0,1,1,1));pt({x:p.x,y:p.z,z:p.y,s:.14,l:.3,c:Math.random()<.5?CL.o:CL.y,k:1});if(Math.random()<.4)pt({x:p.x,y:p.z,z:p.y,s:.16,l:.6,c:CL.w,w:.6,a:.5,k:1,gr:.8})}
    else if(p.k==='bubble'){const s=.36+Math.min(.2,p.t*.3);Q.bill(6,p.x,p.z,p.y,s,CL.b,1,.25)}
    else if(p.k==='note')inst('proj','note').put(mat(p.x,p.z,p.y,0,Math.sin(p.t*8)*.5,Math.sin(p.t*10)*.3,1.3,1.3,1.3));
    else if(p.k==='paint'){const c=RB[p.c],a=Math.min(1,p.t*6,(p.life-p.t)*2);Q.flat(7,p.x,.15,p.y,p.wid*1.12*eBack(p.t*4),c,a*.85,1)}
    else if(p.k==='dice')inst('proj','dice').put(mat(p.x,p.z,p.y,p.t*11,p.t*7,p.t*5,p.vz?1.9:1.1,p.vz?1.9:1.1,p.vz?1.9:1.1));
    else if(p.k==='doll'){const s=p.s||1;inst('proj','doll').put(mat(p.x,p.z,p.y,p.t*9,a,0,s,s,s))}
    else if(p.k==='yoyo'){inst('proj','yoyo').put(mat(p.x,.5,p.y,p.t*20,p.t*3,0,1.8,1.8,1.8));Q.beam(p.own.x,.6,p.own.y,p.x,.5,p.y,.035,CL.w,.9)}
    else if(p.k==='tama'){const s=p.vz?1.5:p.own&&p.own.h?1.75:1;inst('proj','tama').put(mat(p.x,p.z,p.y,p.t*8,a,0,s,s,s));if(parts.length<420&&Math.random()<.7)pt({x:p.x,y:p.z,z:p.y,s:.15,l:.35,c:Math.random()<.5?CL.o:SMK2,w:.8,a:.6,k:1,gr:.4})}
    else if(p.k==='ya'){const l=p.l0||1,rem=Math.hypot(p.tx-p.x,p.ty-p.y),dz=Math.cos(PI*clamp(1-rem/l))*p.arc*PI/l,c=Math.cos(p.ang)*.62,q=Math.sin(p.ang)*.62;Q.beam(p.x-c,p.z-dz*.62+.12,p.y-q,p.x,p.z+.12,p.y,.075,CL.br,1);Q.bill(4,p.x,p.z+.12,p.y,.17,CL.w,1,.5);Q.bill(5,p.x-c,p.z-dz*.62+.12,p.y-q,.09,CL.g,1,1)}
    else if(p.k==='hoshid'){Q.bill(4,p.x,p.z+.1,p.y,.44,CL.y,1,.4,p.t*8);Q.bill(1,p.x,p.z+.1,p.y,.5,CL.p,.7,0);if(Math.random()<.5)pt({x:p.x,y:p.z,z:p.y,s:.14,l:.35,c:pick([CL.p,CL.y]),k:4})}
    else if(p.k==='shuri'){Q.bill(4,p.x,.62,p.y,.34,CL.dk,1,1,p.t*30);Q.bill(4,p.x,.63,p.y,.24,CL.w,1,1,p.t*30);Q.beam(p.x-Math.cos(p.ang)*.7,.6,p.y-Math.sin(p.ang)*.7,p.x,.6,p.y,.05,CL.w,.5)}
    else if(p.k==='zan'){const a=clamp((p.len-p.go)/1.2),z=p.big?1.6:1.15;Q.arc(p.x-Math.cos(p.ang)*.3,.75,p.y-Math.sin(p.ang)*.3,p.ang,z*1.12,p.big?CL.gd:SLB,a*.9,1);Q.arc(p.x-Math.cos(p.ang)*.3,.78,p.y-Math.sin(p.ang)*.3,p.ang,z*.95,CL.w,a,1);if(Math.random()<.25)pt({x:p.x,y:.7,z:p.y,s:.15,l:.3,c:CL.b,k:4})}
    else if(p.k==='yukid'){Q.bill(1,p.x,p.z,p.y,.34,CL.w,1,.9);if(Math.random()<.4)pt({x:p.x,y:p.z,z:p.y,s:.1,l:.3,c:CL.w,w:.8,k:5})}
    else if(p.k==='heitai')inst('proj','heitai').put(mat(p.x,.13+Math.abs(Math.sin(p.t*11+p.n))*.09,p.y,0,a,Math.sin(p.t*11+p.n)*.13,.95,.95,.95));
    else if(p.k==='mizu'){inst('proj','mizu').put(mat(p.x,p.z,p.y,p.t*5,a,0,1.2,1.2,1.2));if(parts.length<420)pt({x:p.x,y:p.z,z:p.y,s:.09,l:.3,c:CL.b,w:.5,k:5})}
    else if(p.k==='hane'){inst('proj','hane').put(mat(p.x,p.z,p.y,0,a,Math.sin(p.t*14)*.5,1.2,1.2,1.2));Q.beam(p.x-Math.cos(p.ang)*.45,p.z,p.y-Math.sin(p.ang)*.45,p.x,p.z,p.y,.05,CL.w,.5)}
    else if(p.k==='hpunch'){const s=p.big?1.9:1.3;inst('proj','hpunch').put(mat(p.x,.6,p.y,0,a,0,s,s,s));pt({x:p.x-Math.cos(p.ang)*.5,y:.6,z:p.y-Math.sin(p.ang)*.5,s:.26,l:.3,c:pick([CL.o,CL.y,CL.r]),k:1})}
    else if(p.k==='heli')heliAt(p.x,p.y,PI/2-p.ang,p.t);
    else if(p.k==='fist'){inst('proj','fist').put(mat(p.x,.6,p.y,0,a,p.t*12,p.big?2:1.35,p.big?2:1.35,p.big?2:1.35));for(let i=0;i<2;i++)pt({x:p.x-Math.cos(p.ang)*.5,y:.6,z:p.y-Math.sin(p.ang)*.5,vx:rnd(-.5,.5),vz:rnd(-.5,.5),s:.26,l:.3,c:pick([CL.o,CL.y]),k:1})}
    else if(p.k==='magic'){Q.bill(4,p.x,p.z,p.y,.4,CL.pk,1,0,p.t*9);pt({x:p.x,y:p.z,z:p.y,s:.13,l:.4,c:pick(RB),k:4})}
    else if(p.k==='hosi'){inst('proj','hosi').put(mat(p.x,p.z,p.y,p.t*6,p.t*8,0,1.2,1.2,1.2));Q.beam(p.x+.25,p.z+1.8,p.y-.5,p.x,p.z,p.y,.13,CL.y,.85);Q.flat(0,p.x,.16,p.y,.3+p.z*.08,CL.y,.6,0)}}
  // 門・お城・前に 行けた 所の 旗
  {const f=sim.fort,h=e=>e&&e.hit>.06?.12:0;if(f){const q=f.hit>0?Math.sin(T*60)*.05:0;if(sim.ph){forti('mon',1).put(mat(3.5,0,GATE+DY,0,0,0,1,1,1),0,0);const u=f.dead?1:0;forti('shiro',u).put(mat(3.5+q,0,CASTLE-.8,0,0,0,1,1,1),h(f),0)}else if(mv){forti('mon',1).put(mat(3.5,0,GATE,0,0,0,1,1,1),0,0);if(mu>.35)forti('shiro',0).put(mat(3.5,0,CASTLE-.8-DY,0,0,0,1,1,1),0,0)}else forti('mon',0).put(mat(3.5+q,0,GATE,0,0,0,1,1,1),h(f),0)
    const u=1-Math.max(0,f.hp)/f.max;if(!f.dead&&u>.45&&Math.random()<dt*u*9)pt({x:3.5+rnd(-3,3),y:rnd(.6,2),z:f.y+.4,vy:1,s:.32,l:1,c:CL.P,w:.7,a:.6,gr:1,k:5});if(!f.dead&&u>.7&&Math.random()<dt*8)pt({x:3.5+rnd(-2.6,2.6),y:rnd(.5,1.6),z:f.y+.6,vy:1.4,s:.26,l:.5,c:pick([CL.o,CL.y]),k:1})}}
  // おもちゃばこ：出げきの 時に ふたが パカッと 開く。門を やぶったら、みんなで わっしょい
  {if(!mv&&(sim.H.some(h=>!h.hold&&!(h.b0>LEAP*.45))||sim.G.some(g=>g.jp>0)||mode==='battle'&&!sim.over&&sim.sT<.22&&sim.waitN()>0))V.lt=.55;V.lt-=dt;const w=!mv&&(V.lt>0||mode!=='battle')?1:0;if(w&&V.la<.05&&mode==='battle')SE.lid();V.la+=(w-V.la)*Math.min(1,dt*(w?13:7));
   const run=mv&&mu>0&&mu<1?1:0,lf=V.lf=(V.lf||0)+((mv&&mu<.985?1:0)-(V.lf||0))*Math.min(1,dt*9),bz=by+1.7,st=T*15,hy=lf*(.62+Math.abs(Math.sin(st))*.16),rz=lf*Math.sin(st)*.035,rx=lf*Math.sin(st*.5)*.02;
   if(!off(3.5,by-.5)||mv){V.hako.put(mat(3.5,hy,bz,rx,0,rz,1,1,1));if(mode==='battle')_m3.copy(_m).multiply(_m4.makeTranslation(0,1.2,1.06)).multiply(_m4.makeRotationX(3.72*V.la)).multiply(_m4.makeTranslation(0,0,-2.21));else _m3.copy(_m).multiply(_m4.makeTranslation(0,1.2,-1.15)).multiply(_m4.makeRotationX(-1.85*V.la-(V.lt>0?Math.sin(T*22)*.03:0)));V.lid.put(_m3)}
   if(lf>.05&&sim.K.length){const C=V.crew=V.crew||Array.from({length:14},(_,i)=>({id:i,h:1,d:{sz:1},x:i<7?-.6+i*1.37:i<12?.3+(i-7)*1.6:i===12?-1.75:8.75,dz:i<7?1.5:i<12?-1.6:.1,hp:1,max:1}));for(const c of C){c.y=bz+c.dz;const k=sim.K[c.id%sim.K.length],q=k.d.sz>1.15?k.ty:k.k,sw=run?Math.sin(st+c.id*1.7):0,s=V.sz*Math.min(1,lf*1.2);soli(S.toys[q]?q:'ken').put(mat(c.x,.02+Math.abs(sw)*.16,c.y,.12*run,PI+(c.id===12?-.3:c.id===13?.3:0),sw*.2,s,s,s),0,0);Q.flat(5,c.x,.05,c.y,.36,ASD,.42*lf,1);if(run&&Math.random()<dt*9)pt({x:c.x,y:.15,z:c.y+.3,vx:rnd(-.6,.6),vy:rnd(.6,1.6),vz:rnd(.5,2),s:.2,l:.4,c:SMK,w:.9,a:.7,gr:.6,k:5})}if(run&&gate('wsy',330)){SE.drum();SE.wsy()}}else V.crew=null}
  // 兵隊
  const yay=sim.over==='win';for(const h of sim.H){if(h.b0===undefined)h.b0=h.hold?9:-.001-(h.id%6)*.045;if(h.b0>0||V.la>.62||mode!=='battle')h.b0+=dt;if(h.b0<=0||h.b0>LEAP&&off(h.x,h.y))continue;const fr=h.fr>0,w=yay?0:h.wk||fr?Math.sin(fr?T*26+h.id:h.wn):0,q=h.a<.25?Math.sin(PI*h.a/.25):0,s=V.sz*h.d.sz*(1+h.u.up*.13+(h.u.g?.16:0)),born=h.b0,lu=h.hold?1:clamp(born/LEAP),jp=lu<1?Math.sin(PI*lu)*2.3+(1-lu)*.55:0,near=h.ro==='u'||h.ro==='b';if(fr)h.fr-=dt;const hop=h.hold?Math.max(0,Math.sin(T*3.1+h.id*1.7)-.72)*1.1:0;
    // 勝ったら みんなで 行進
    const mz=yay?Math.sin(T*9+(h.id%2)*PI):0,tr=tripOf(h,dt),hx=lu<1?lerp(3.5+clamp((h.x-3.5)*.92,-4.1,4.1),h.x,lu):h.x+tr[0],hy=lu<1?lerp(by+1.6,h.y,lu):h.y+tr[1];let ek=h.k,es=1,eh=0;if(h.ev!==undefined){// 進化：ぐっと ちぢんで、ぽんっ と 大きく
     h.ev+=dt;const u=h.ev;if(u<0){ek=h.evk;es=1}else if(u<.16){ek=h.evk;es=1-u/.16*.45;eh=1}else{if(!h.evb){h.evb=1;const n=parts.length<360?7:3;for(let i=0;i<n;i++){const a=rnd(TAU);pt({x:h.x,y:.6,z:h.y,vx:Math.cos(a)*2.4,vy:rnd(.6,2),vz:Math.sin(a)*2,dr:2,s:rnd(.3,.46),l:rnd(.35,.55),c:i%3?CL.w:SMK,w:1,a:.95,gr:.7,k:5})}burst(h.x,.9,h.y,h.evr?6:3,{v:2.6,up:3.4,s:.17,l:.7,cs:h.evr?RB:[CL.y,CL.w],k:4});const x=h.x,y=h.y,R=h.evr;fx(.5,q=>{Q.flat(0,x,.2,y,1.15*eOut(q),R?CL.gd:CL.w,1-q,0);if(R)Q.add(2,x,1.8,y,0,2,0,.34*(1-q),0,0,...CL.y,1-q,.1)});if(gate('pon',55))SE.pon()}const v=clamp((u-.16)/.34);es=eBack(v)*(h.evr?1.22:1.12)-(h.evr?.22:.12)*smooth(clamp((u-.5)/.35));if(es<.05)es=.05;eh=Math.max(0,1-(u-.16)*5);if(u>.9){h.ev=h.evb=undefined;es=1}}}
    soli(ek,h.u.g,near2||mode!=='battle').put(mat(hx+(fr?Math.sin(T*34+h.id)*.06:0),.02+Math.abs(w)*.1+jp+hop+(yay?Math.abs(mz)*.45:0),hy,(near?.4:-.16)*q+(jp?.35-lu*.7:0)+tr[2],yay?Math.sin(T*1.3+h.id)*.5:h.hold?Math.sin(T*1.1+h.id*2)*.35:PI/2-h.ang+(h.spin>0?h.spin/.32*TAU:0),w*(fr?.24:.15)+mz*.2,s*es*(jp?.94:1),s*es*(1+Math.abs(w)*.05)*(jp?1+.16*Math.sin(PI*lu):1),s*es),eh?eh*.8:h.hit>0?h.hit*4:0,0);if(lu>.3)Q.flat(5,hx,.05,hy,.37*h.d.sz,h.u.g?CL.gd:ASD,h.u.g?.75:.42,1);if(h.d.r>1)Q.flat(0,hx,.07,hy,.46*h.d.sz,h.d.r>2?RB[((T*3|0)+h.id)%6]:CL.gd,.85,0);if(h.u.g&&Math.random()<dt*1.6)pt({x:hx+rnd(-.3,.3),y:rnd(.3,1.3),z:hy,vy:.7,s:.15,l:.6,c:CL.y,k:4});
    if(h.bf>0&&Math.random()<dt*2.5)pt({x:h.x+rnd(-.2,.2),y:.9,z:h.y,vy:1,s:.15,l:.5,c:CL.y,k:4});if(h.u.mx&&Math.random()<dt*1.2)pt({x:h.x+rnd(-.3,.3),y:rnd(.3,1.2),z:h.y,vy:.6,s:.12,l:.6,c:CL.gd,k:4})}
  // たおれた 兵隊：ころんと たおれて 消える
  {let w=0;for(const q of V.koro){q.t+=dt;if(q.t>.75)continue;V.koro[w++]=q;const u=clamp(q.t/.32),s=V.sz*q.z*(q.t>.5?1-(q.t-.5)/.25:1);soli(q.k).put(mat(q.x+q.s*.3*u,.06+Math.sin(PI*u)*.28,q.y+.25*u,0,q.a,q.s*PI/2*eOut(u),s,s,s),q.t<.1?.5:0,0)}V.koro.length=w}
  // おもちゃ
  for(const v of V.toys.values())v.on=false;
  // 隊長の とび出し：箱の 中から、高く とんで、たたかいの まん中へ
  for(const g of sim.G||[])if(g.jp>0){let root=V.jr[g.k];if(!root){NOB=1;root=V.jr[g.k]=toyRoot(g.k,null,g.mem.rk);NOB=0;if(root.P.ped)root.P.ped.visible=false;V.battle.add(root)}const u=clamp(1-g.jp/JT),x0=3.5+(g.i?1.4:-1.4),y0=by+1.6,sc=TSC*LBIG*(1.08+(g.mem.bn||0)*.2)*fsc({k:g.k,rk:g.mem.rk||TOY[g.k].r})*(.72+.28*smooth(clamp(u/.3)));root.visible=true;root.sc=sc;root.position.set(lerp(x0,g.jx,u),Math.sin(PI*u)*(3.4+Math.abs(y0-g.jy)*.1)+.35*(1-u),lerp(y0,g.jy,u));root.rotation.set(-.45*Math.sin(PI*u*2),PI*.8,0);const st=u<.75?1.1:1;root.scale.set(sc/st,sc*st,sc/st);Q.flat(5,root.position.x,.05,root.position.z,.8*u,ASD,.42,1);if(Math.random()<dt*50)pt({x:root.position.x,y:root.position.y+.6,z:root.position.z,s:.24,l:.4,c:pick([CL.y,CL.w,CL.gd]),k:4})}else if(V.jr[g.k]&&!g.on){V.battle.remove(V.jr[g.k]);delete V.jr[g.k]}
  for(const t of sim.T){let v=V.toys.get(t.id);if(!v){let root=t.lp&&V.jr[t.k];if(root){delete V.jr[t.k];root.rotation.x=0}else{NOB=1;root=toyRoot(t.k,null,t.rk);NOB=0;V.battle.add(root)}root.position.set(t.x,.08,t.y);root.sc=1;if(root.P.ped)root.P.ped.visible=false;v={root,ry:PI*.8,t,born:t.hold||t.lp?1:0};V.toys.set(t.id,v)}v.on=true;v.born+=dt;const root=v.root;const slp=t.sleep>0;let want=t.hold?(t.x<3.4?.25:t.x>3.6?-.25:0):PI/2-(t.a<.9||t.beam||!t.wk&&t.tg?t.ang:t.fa===undefined?-PI/2:t.fa);want=Math.atan2(Math.sin(want),Math.cos(want));if(!t.hold)want*=.8;let d=want-v.ry;d=Math.atan2(Math.sin(d),Math.cos(d));v.ry+=d*Math.min(1,dt*14);root.rotation.y=v.ry;root.position.x=t.x;root.position.z=t.y;const wk=t.wk?Math.sin(t.wn):0;root.rotation.z=wk*.1;v.up=lerp(v.up===undefined?t.up:v.up,t.up,Math.min(1,dt*6));root.sc=TSC*(t.hold?1.12:LBIG)*(1.08+v.up*.2)*fsc(t);
    if(v.slp!==slp){v.slp=slp;root.traverse(q=>{if(q.isMesh)q.material=slp?MAT.dim:MAT.toy})}
    if(!slp)V.toyAnim(root,t.k,t,T+t.id,dt);if(!t.hold){Q.flat(0,t.x,.09,t.y+.1,.98+Math.sin(T*4)*.04,CL.gd,.75,0)}let y=-.06+Math.abs(wk)*.15;if(t.k==='king'&&t.a<.32)y+=Math.sin(PI*t.a/.32)*(t.sa>0||V.kingBig>0?1.4:.55);if(t.k==='dragon'&&t.sa>0)y+=.3;root.position.y=y+(t.hold||v.born>.28?0:(1-v.born/.28)*7);
    if(t.bf&&Math.random()<dt*4)pt({x:t.x+rnd(-.4,.4),y:.9,z:t.y,vy:1,s:.1,l:.5,c:CL.pk,k:4});
    Q.flat(5,t.x,.05,t.y+.08,.62,[0,0,0],.34,1);
    Q.flat(0,t.x,.18,t.y,.95,CL.gd,.95,.35);Q.flat(4,t.x,.17,t.y,1.25,CL.y,.35,0);
    if(t.hit>0)Q.bill(1,t.x,.5,t.y+.2,.75,CL.r,t.hit*3.4,.3);if(sim.gd>0){const a=Math.min(1,sim.gd)*(sim.gd<2?.55+.45*Math.sin(T*14):1);Q.bill(6,t.x,.52,t.y+.12,.66+.02*Math.sin(T*4+t.id),CL.b,.62*a,.25)}
    const R=TOY[t.k].main?t.rk:1;if(R>=2)Q.flat(0,t.x,.19,t.y,.47+Math.sin(T*3)*.02,R>2?RB[(T*3|0)%6]:CL.gd,.75,0);if(R>2&&Math.random()<dt*5)pt({x:t.x+rnd(-.5,.5),y:rnd(.2,1.2),z:t.y+rnd(-.3,.4),vy:.5,s:.13,l:.6,c:pick(RB),k:4});
    if(t.up)Q.flat(1,t.x,.17,t.y,.8+t.up*.16,CL.o,.25+t.up*.12,0);
    if(t.beam){const b=t.beam,c=Math.cos(b.a),s=Math.sin(b.a),x=t.x+c*.25,z=t.y+s*.25,X=t.x+c*b.l,Z=t.y+s*b.l;Q.beam(x,.95,z,X,.3,Z,b.w*1.5*(1+.15*Math.sin(T*50)),b.big?RB[(T*20|0)%6]:CL.r,1);Q.bill(4,x,.92,z,.5,CL.w,1,0,T*4);Q.bill(1,X,.3,Z,.5,CL.o,.9,0);if(b.big)V.shake=Math.max(V.shake,.03);SE.beam()}
    if(t.k==='orugoru'&&!slp)Q.flat(1,t.x,.17,t.y,1.5,CL.pk,.1+.03*Math.sin(T*2),0)}
  // ぬしの 大わざの ねらい：赤い 所から にげる
  for(const e of sim.E)if(e.chg>0){const u=1-e.chg/3,al=.3+.22*Math.sin(T*(8+u*10)),c=e.uk==='sleep'?CL.p:CL.r;if(e.uk==='fire')Q.add(2,e.x,.12,e.y+5.5,0,0,6,1.25,0,0,...c,al+.3,.2);else if(e.uk==='back')for(const q of e.ul){Q.flat(1,q[0],.12,q[1],1.5,c,al+.25,.2);Q.flat(0,q[0],.13,q[1],1.3,c,1,.2)}else{const R=e.uk==='sleep'?4:3.5;Q.flat(5,e.x,.11,e.y,R,c,al*.75,.3);Q.flat(0,e.x,.13,e.y,R*1.05,c,1,.2);Q.flat(0,e.x,.13,e.y,R*u,CL.w,.8,.2)}}
  for(const[id,v]of V.toys)if(!v.on){V.battle.remove(v.root);V.toys.delete(id)}
  if(o.sel&&!o.sel.out){const t=o.sel;Q.flat(3,t.x,.15,t.y,t.def.rg,CL.w,1,1);if(t.def.hl&&!t.def.far)Q.flat(3,t.x,.16,t.y,2.6,CL.g,1,1)}
  // たおれた 子の いた 所
  for(const f of sim.F)Q.flat(7,f.x,.12,f.y,.34,CL.p,.5,1);
  for(let i=fxs.length;i--;){const f=fxs[i];f.t+=dt;const u=Math.min(1,f.t/f.l);f.f(u);if(u>=1)fxs.splice(i,1)}
  if(V.tint){V.tint[1]-=dt;if(V.tint[1]<=0)V.tint=null;else for(let i=0;i<2;i++)Q.flat(1,3.5,.14+i*.01,FL/2-DY*mu,FL*.75,V.tint[0],Math.min(1,V.tint[1])*.13,0)}
  for(const k in V.big){const o=V.big[k];o.visible=!!o.on;o.on=0}partsDraw(dt);Q.end();for(const k in insts)insts[k].end();
  if(window.__nogl)return;V.R.render(V.battle,C);V.over(sim,dt,o)};
// ---------- 上に かさねる 平らな 絵（体力・数字・コイン）
const F1=s=>`${s}px Pop,Body,sans-serif`;
const otx=(g,s,x,y,z,c,o='#2a1850',w)=>{g.font=F1(z);g.lineWidth=w||z*.24;g.strokeStyle=o;g.lineJoin='round';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const drawCoin=(g,x,y,r,sq=1)=>{g.fillStyle='#b8741a';g.beginPath();g.ellipse(x,y+1.2,r*sq,r,0,0,TAU);g.fill();g.fillStyle='#ffcf3a';g.beginPath();g.ellipse(x,y,r*sq,r,0,0,TAU);g.fill();g.fillStyle='#fff3a8';g.beginPath();g.ellipse(x-r*.18*sq,y-r*.18,r*.5*sq,r*.5,0,0,TAU);g.fill()};
// ---------- ダメージの 数字：当たった てきの 上に ぴょこっと。
// 1ひきに つき .3びょうに 1つまで（続けて 当たる 分は 足して 出す）。ほかの 数字と 重なる 時は 場所を ずらし、あきが なければ 次まで ためる
const DMS=[{z:13,c:'#ffffff',o:'#2a1850',w:3.5,l:.55},{z:15,c:'#ffd93a',o:'#5a2a08',w:4,l:.62},{z:18,c:'#fff36a',o:'#c81e3c',w:5,l:.7},{z:11.5,c:'#b9c4e6',o:'#26305a',w:3.5,l:.55},{z:15,c:'#ff7a6a',o:'#4a0e1c',w:4,l:.65},{z:16,c:'#7dff9a',o:'#0e4a26',w:4,l:.75}],DMG='0123456789.万！＋−';
const dmAt=k=>{const D=DMS[k];if(D.im)return D;const r=Math.max(2,V.ovd)*1.15,m=document.createElement('canvas').getContext('2d');m.font=F1(D.z);D.gw={};let x=0;for(const c of DMG){const w=m.measureText(c).width;D.gw[c]=[x,w];x+=w+D.w*2+2}const c=document.createElement('canvas');c.width=Math.ceil(x*r);c.height=Math.ceil((D.z*1.3+D.w*2)*r);const g=c.getContext('2d');g.scale(r,r);g.textBaseline='middle';for(const q of DMG){g.textAlign='left';otx(g,q,D.gw[q][0]+D.w,c.height/r/2,D.z,D.c,D.o,D.w)}D.r=r;D.h=c.height/r;D.im=c;return D};
const dmText=v=>v<9999.5?String(Math.max(1,Math.round(v))):(v<99950?Math.round(v/1000)/10:Math.round(v/1e4))+'万';
const DMO=[[0,0],[0,-17],[-22,-7],[22,-7],[-13,-25],[13,-25],[-34,2],[34,2]];
const dmAdd=(X0,Y0,k,s)=>{const D=dmAt(k),L=V.dm,big=k===1||k===2;if(L.length>=(k===2?6:k===1?6:k===3?3:k>3?9:5))return false;let w=0;for(const c of s)w+=D.gw[c][1];const h=D.z*.98,X=clamp(X0,w/2+6,V.W-w/2-6),Y=Math.max(V.box[1]+12,Y0);
  const hit=(x,y)=>L.filter(q=>Math.abs(q.x-x)<(q.w+w)/2+5&&Math.abs(q.y-y)<(q.h+h)/2+1);let at=null;for(const[a,c]of DMO){const x=clamp(X+a,w/2+6,V.W-w/2-6),y=Math.max(V.box[1]+12,Y+c);if(!hit(x,y).length){at=[x,y];break}}
  if(!at){if(!big)return false;const H=hit(X,Y);if(H.some(q=>q.k===2||q.k>=k&&q.k!==3))return false;for(const q of H)L.splice(L.indexOf(q),1);at=[X,Y]}
  L.push({x:at[0],y:at[1],w,h,k,s,t:0});return true};
// 0 ふつう・1 よく 効いた（！つき）・2 ひっさつ・3 効きにくい（小さい 青）
const dmPut=(e,k)=>{const b=e.f.boss;if(!e.fix&&!b&&!e.f.big&&k!==2){e.dn[k]=0;return true}const p=V.px(e.fix?e.x+rnd(-1.6,1.6):e.x,e.fix?1.9:b?1.9:1.25,e.y);if(!dmAdd(p[0],p[1]-(b?26:14)-(k===2?5:0),k,dmText(e.dn[k])+(k===1?'！':'')))return false;e.dn[k]=0;return true};
V.dmg=(sim,dt,g)=>{V.dT=(V.dT||0)+dt;const n=V.dT,Q=sim.hl;let w=0;for(const e of Q){const d=e.dn;e.da=(e.da||0)+dt;let ok=1;if(e.dead||n-(e.dt0||-9)>=.32){let p=0;for(const k of[2,1,0,3])if(d[k]>=.5&&dmPut(e,k)){p=1;break}if(p){e.dt0=n;e.da=0}}
    if(!(d[0]>=.5||d[1]>=.5||d[2]>=.5||d[3]>=.5)||e.gone||e.dead&&e.da>.25||e.da>.6)ok=0;if(ok)Q[w++]=e;else{e.dq=0;e.da=0;d[0]=d[1]=d[2]=d[3]=0}}Q.length=w;
  // なかまが 受けた ダメージ（赤 −）は 右、回ふく（緑 ＋）は 左。HPの 線とは かさねない
  for(const t of sim.T){if(t.dn>=t.max*.12&&n-(t.d0||-9)>.5){const p=V.px(t.x,.75,t.y);dmAdd(p[0]+14,p[1],4,'−'+dmText(t.dn));t.dn=0;t.d0=n}if(t.hn>=t.max*.12&&n-(t.h0||-9)>.7){const p=V.px(t.x,.75,t.y);dmAdd(p[0]-14,p[1]-6,5,'＋'+dmText(t.hn));t.hn=0;t.h0=n}}
  w=0;for(const q of V.dm){q.t+=dt;const D=DMS[q.k];if(q.t>D.l)continue;V.dm[w++]=q;const t=q.t,s=t<.09?.35+t/.09*.95:t<.18?1.3-(t-.09)/.09*.3:1,y=q.y+Math.max(0,1-t/.14)*13;g.globalAlpha=Math.min(1,(D.l-t)*6);let x=q.x-q.w*s/2;for(const c of q.s){const[a,b]=D.gw[c],W=b+D.w*2;g.drawImage(D.im,a*D.r,0,W*D.r,D.im.height,x-D.w*s,y-D.h*s/2,W*s,D.h*s);x+=b*s}}V.dm.length=w;g.globalAlpha=1};
// タイプの しるし：四角＝かちかち、雲＝ふわふわ、星＝ぴかぴか（色が 見えなくても 形で わかる）
const tyMark=(g,ty,x,y,r)=>{g.save();g.translate(x,y);g.lineJoin='round';g.lineWidth=r*.62;g.strokeStyle='#fff';g.fillStyle=TYPE[ty].d;const P=()=>{g.beginPath();if(ty===0)g.roundRect(-r*.82,-r*.82,r*1.64,r*1.64,r*.28);else if(ty===1){g.arc(-r*.5,r*.18,r*.52,0,TAU);g.moveTo(r*1.02,r*.18);g.arc(r*.5,r*.18,r*.52,0,TAU);g.moveTo(r*.62,-r*.3);g.arc(0,-r*.3,r*.62,0,TAU);g.rect(-r*.5,0,r,r*.7)}else for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?r*.52:r*1.12;g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}if(ty===2)g.closePath()};P();g.stroke();g.lineWidth=r*.3;g.strokeStyle=TYPE[ty].d;g.stroke();g.fillStyle=TYPE[ty].c;g.fill();g.restore()};
const HPC=u=>u>.55?'#6fe06a':u>.28?'#ffcf3a':'#ff5a4a';
// ---------- がやがや：小さな 吹き出し。兵隊は 白、悪い おもちゃは むらさき。いちどに 3つまで、隊長には かさねない
const SAY={mv:['わっしょい！','わっしょい！','よいしょ！','それっ！','おもいよ〜！'],mvs:['いそげー！','つぎは お城だ！','まってー！','やったね！','はこを たのむ！'],evo:['へんしん！','わあ、強そう！','ぽんっ！','かっこいい！'],kin:['ピカーン！','パワー ぜんかい！','まぶしい？'],go:['とつげきー！','とつげきー！','いくぞー！','わーっ！','まってー！'],tate:['ふせげー！','とおさないぞ！'],ken:['えいっ！','やあっ！'],kishi:['きしの 名に かけて！','せいっ！'],yuusha:['光の けん！','ぼくに つづけー！'],oodate:['どっしーん！','かべに なるぞ！'],toride:['とりで、前進！','ここは 通さん！'],yumi:['ねらって…えい！','いけー、矢！'],ninja:['しゅしゅっ！','にん にん！'],tenshi:['おきて おきて〜','いたいの とんでけ！'],mahou:['キラキラ〜！','まほう いくよ！'],daimahou:['星よ、ふれー！','ゴロゴロ ドーン！'],teppo:['うてー！','あたれー！'],taiho:['ドカーン！','大きいの いくよ'],rappa:['プップー！','元気 だして！'],kiba:['ヒヒーン！','道を あけろー！'],dora:['ドンドン！','もっと はやく！'],kaizoku:['ヨーソロー！','おたから どこだ〜？'],awahei:['ぷわ〜ん！','つつんじゃえ！'],nabe:['ゴーン！','おなべ バリア！'],shiki:['ワン、ツー、さん、はい！','もっと 元気に！'],uchu:['ビーム、はっしゃ！','ピピピ！'],yuki:['それっ、ゆき！','つめたいぞ〜'],buriki:['ガシーン！','ピピ…アタック！'],roke:['3、2、1、ドーン！','はっしゃー！'],kuru:['ガブリ！','かたいの すき！'],run:['にげろー！','わわっ！','いたーい！'],win:['やったー！','ばんざーい！','勝ったぞー！'],mon:['門を こわせー！','おせおせー！'],shiro:['お城まで あと少し！','みんな いけー！'],cheer:['がんばれー！','まけるなー！','だいじょうぶ？'],trip:['わっ！','いてて…'],land:['隊長だー！','待ってました！'],
 foe:['まけるなー！','かえれー！','キキーッ！','こっち 来るなー！'],fcry:['うわーん！','おぼえてろー！','ひえー！'],fgate:['門が あぶない！','ふせげー！'],lose:['かえろう…','くやしいー！','つぎは 勝つぞ！'],
 home:['ねじは まいた？','ドキドキ するね','ぼうし まがってるよ','おなか すいた〜','きょうこそ お城へ！','ならんで ならんで','ぼくが いちばん 前！','隊長 まだかな？','ひげ かいたの だれ？','ころばないでね','うしろは まかせて！','エイエイ オー！','あの お城 高いね','くつひもが ない！'],homeR:['オー！','うん！','えへへ','しーっ！','ぼくも！']};
V.sb=[];V.sbT=0;V.sbN=3;
// 走って いる とちゅうで ころぶ（見た目だけ。すぐ 追いつく）
const tripOf=(h,dt)=>{if(h.tr===undefined){h.tr=0;h.tw=1+Math.random()*9}if(h.tr>0){h.tr-=dt;const u=1.15-h.tr;if(h.tr<=0){h.tr=0;h.tw=99}if(u<.7)return[h.tx-h.x,h.ty-h.y,Math.min(1.5,u*9)*(u<.55?1:(.7-u)/.15)];const k=1-(u-.7)/.45;return[(h.tx-h.x)*k,(h.ty-h.y)*k,0]}if(mode==='battle'&&h.wk&&!h.hold&&(!h.tg||h.y-h.tg.y>4.5)&&(h.tw-=dt)<=0){if(Math.random()<.5&&V.T-(V.tpT||-9)>2.2&&!V.sim.over){V.tpT=V.T;h.tr=1.15;h.tx=h.x;h.ty=h.y;V.trip=h;burst(h.x,.15,h.y-.2,5,{v:1.4,up:1.2,s:.14,l:.4,c:CL.br,w:.8,k:5})}else h.tw=4+Math.random()*8}return[0,0,0]};
const bubPut=(sim,g,k,h,s)=>{const f=!!h.f,p=V.px(h.x,f?1.1:1.25*(h.d&&h.d.sz||1),h.y);g.font=F1(14);const w=g.measureText(s).width+15,x=clamp(p[0],w/2+4,V.W-w/2-4),y=p[1]-17,top=mode==='battle'?150:mode==='home'?66:200,bot=V.box[1]+V.box[3]+(sim.mv>0?14:-8);if(y<top||y>bot)return false;if(sim.T.some(t=>{const q=V.px(t.x,.7,t.y);return Math.abs(q[0]-x)<w/2+17&&Math.abs(q[1]-y)<32})||V.sb.some(q=>Math.abs(q.X-x)<(w+q.w)/2+5&&Math.abs(q.Y-y)<27))return false;if(k==='run')h.fr=1;V.sb.push({k,h,s,f,t:0,l:mode==='battle'?1.5:1.9,w,X:x,Y:y});return true};
const bubTry=(sim,g,k,L,n=7)=>{for(;n--&&L.length;){const h=L[Math.random()*L.length|0];if(!V.sb.some(q=>q.h===h)&&bubPut(sim,g,k,h,pick(SAY[k])))return h}return null};
V.voice=(sim,dt,g)=>{const T=V.T,hm=mode==='home'||mode==='title';if(mode==='battle'||hm){const win=sim.over==='win',lose=sim.over==='lose';if((win||lose)&&!V.sbW)V.sb.length=0;V.sbW=win||lose;V.sbN=win?6:V.spd>2?2:3;V.sbT-=dt;const H=sim.H.filter(h=>!h.out);
 if(V.trip&&!sim.over){const h=V.trip;V.trip=null;if(bubPut(sim,g,'trip',h,pick(SAY.trip))){const N=H.filter(q=>q!==h&&Math.hypot(q.x-h.x,q.y-h.y)<4);if(N.length)setTimeout(()=>{if(mode==='battle'&&!sim.over)bubTry(sim,V.ov,'cheer',N,4)},420)}}
 if(sim.mv>0&&V.sbT<=0&&V.sb.length<4){V.sbT=.22;const C=V.crew,k=C&&Math.random()<.6&&!V.sb.filter(q=>q.k==='mv')[1]?'mv':'mvs';bubTry(sim,g,k,k==='mv'?C:H,3)}
 if(V.sbT<=0&&V.sb.length<V.sbN&&H.length&&!sim.offer&&!(sim.mv>0)){const busy=k=>V.sb.some(q=>q.k===k);let ok=null;
  if(hm){V.sbT=.9+Math.random()*1.1;if(V.sb.length<2){ok=bubTry(sim,g,'home',H);if(ok&&Math.random()<.45){const N=H.filter(q=>q!==ok&&Math.hypot(q.x-ok.x,q.y-ok.y)<5);setTimeout(()=>{if(mode===(hm?'home':'')&&N.length)bubTry(sim,V.ov,'homeR',N,5)},700)}}else ok=1}
  else if(win){V.sbT=.12;ok=bubTry(sim,g,'win',H)}else if(lose){V.sbT=.3;ok=bubTry(sim,g,'lose',H)}
  else{V.sbT=.3+Math.random()*.4;const C=[],E=sim.E.filter(e=>!e.dead&&!e.hid&&e.d>.4),f=sim.fort,hurt=H.filter(h=>h.hp<h.max*.5&&h.hit>0),nw=H.filter(h=>h.y>FL-5);if(hurt.length)C.push(['run',hurt]);if(nw.length)C.push(['go',nw],['go',nw]);const ev=H.filter(h=>h.ev>.4);if(ev.length)C.push(['evo',ev],['evo',ev],['evo',ev]);const gd=H.filter(h=>h.u.g);if(gd.length&&Math.random()<.4)C.push(['kin',gd]);const at=H.filter(h=>h.tg&&h.tg.fix);if(at.length>2)C.push([sim.ph?'shiro':'mon',at],[sim.ph?'shiro':'mon',at]);for(const u of sim.K){const L=H.filter(h=>h.u===u&&h.a<.4);if(L.length)C.push([u.k,L])}
   if(!V.sb.some(q=>q.f)){const cry=E.filter(e=>e.hit>0);if(E.length)C.push(['foe',E],['foe',E]);if(cry.length)C.push(['fcry',cry]);if(f&&!f.dead&&f.hp<f.max*.5)C.push(['fgate',E])}
   const D=C.filter(c=>!busy(c[0]));for(let z=0;z<5&&!ok&&D.length;z++){const c=pick(D);ok=bubTry(sim,g,c[0],c[1],2)}}
  if(!ok)V.sbT=.12}}
 let n=0;for(const q of V.sb){q.t+=mode==='battle'&&!sim.over&&V.rd||dt;if(q.t>q.l||(q.h.out||q.h.dead)&&q.t>.45||mode==='battle'&&q.k.startsWith('home'))continue;V.sb[n++]=q;const p=V.px(q.h.x,q.f?1.1:1.25*(q.h.d&&q.h.d.sz||1),q.h.y),x=q.X+=(clamp(p[0],q.w/2+4,V.W-q.w/2-4)-q.X)*Math.min(1,dt*8),y=q.Y+=(p[1]-17-q.Y)*Math.min(1,dt*8),k=q.t<.12?eBack(q.t/.12):1,c=q.f?'#5a2f9a':q.k==='run'||q.k==='trip'?'#2f5fc0':q.k==='cheer'?'#c0531a':'#43270f';g.globalAlpha=Math.min(1,(q.l-q.t)*6);g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=q.f?'#e6d8ff':'#fff';g.strokeStyle=c;g.lineWidth=1.8;g.beginPath();g.roundRect(-q.w/2,-12,q.w,22,10);g.stroke();g.fill();g.beginPath();g.moveTo(-4,9);g.lineTo(0,16);g.lineTo(4,9);g.fill();g.font=F1(14);g.fillStyle=c;g.fillText(q.s,0,0);g.restore()}V.sb.length=n;g.globalAlpha=1};
V.over=(sim,dt,o)=>{const g=V.ov,T=V.T;g.setTransform(V.ovd,0,0,V.ovd,0,0);g.clearRect(0,0,V.W,V.H);g.textAlign='center';g.textBaseline='middle';
  // てき：けがを したら HP。タイプの しるしは、小さい 子と 重なる 所では はぶく
  const mk=[];for(const e of sim.E.filter(e=>!e.zk&&e.y>-.3&&!e.hid).sort((a,b)=>b.y-a.y)){const b=e.f.boss,big=b||e.f.big,p=V.px(e.x,b?2:big?1.2:e.f.fly?.95:.78,e.y),hurt=e.hp<e.max&&(big||e.k!=='nezu'),w=b?84:big?34:24,h=b?8:4.5;
    const show=big||e.k!=='nezu'&&!mk.some(q=>Math.abs(q[0]-p[0])<19&&Math.abs(q[1]-p[1])<15);if(hurt&&(show||big)){g.fillStyle='#1a1033';g.fillRect(p[0]-w/2-1.5,p[1]-1.5,w+3,h+3);g.fillStyle='#c05ae8';g.fillRect(p[0]-w/2,p[1],w*clamp(e.hp/e.max),h)}
    if(show){mk.push(p);if(sim.ty)tyMark(g,e.f.ty,p[0]-(hurt?w/2+5:0),p[1]+h/2,b?9:big?7:5.6)}
    if(e.chg>0){const u=1-e.chg/3;g.fillStyle='#3a0a20';g.fillRect(p[0]-44,p[1]-19,88,11);g.fillStyle='#ff4a4a';g.fillRect(p[0]-42,p[1]-17,84*u,7)}}
  for(const f of sim.F)if(f.t<30){const p=V.px(f.x,.25,f.y),im=V.img(f.k),z=V.un(f.y)*.6;g.globalAlpha=.5*1;if(im)g.drawImage(im,p[0]-z/2,p[1]-z*.7,z,z);g.globalAlpha=1}
  // ねて いる 子
  for(const t of sim.T)if(t.sleep>0){const q=V.px(t.x,.95,t.y);for(let i=0;i<3;i++){const u=(T*.7+i/3)%1;g.globalAlpha=1-u;otx(g,'z',q[0]+8+Math.sin(u*5)*5,q[1]-u*24,12+u*8,'#cfe0ff')}g.globalAlpha=1;if(Math.sin(T*8)>-.3)otx(g,'タップ！',q[0],q[1]+16,13,'#fff')}
  // なかまの HP：足もとに 1本。左の しるしが タイプ
  for(const t of sim.T.slice().sort((a,b)=>a.y-b.y)){if(t.hold)continue;const U=V.un(t.y),p=V.px(t.x,.05,t.y+.52),w=U,u=clamp(t.hp/t.max),x=p[0]-w/2+5;t.sh=t.sh===undefined?u:Math.max(u,t.sh-dt*.6);g.fillStyle='#1a1033';g.beginPath();g.roundRect(x-1.5,p[1]-4,w+3,8,4);g.fill();if(t.sh>u){g.fillStyle='#fff';g.fillRect(x,p[1]-2.5,w*t.sh,5)}g.fillStyle=HPC(u);g.beginPath();g.roundRect(x,p[1]-2.5,Math.max(3,w*u),5,2.5);g.fill();if(sim.gd>0){g.strokeStyle='#8fd0ff';g.lineWidth=2;g.beginPath();g.roundRect(x-1.5,p[1]-4,w+3,8,4);g.stroke()}if(sim.ty)tyMark(g,t.def.ty,x-4,p[1],5.4);
    if(u<.3&&Math.sin(T*9)>0){g.strokeStyle='#ff5a4a';g.lineWidth=2.5;g.beginPath();g.roundRect(x-3,p[1]-5.5,w+6,11,5.5);g.stroke()}}
  V.dmg(sim,dt,g);V.voice(sim,dt,g);
  // ひとこと
  {let w=0;for(const b of V.tk){b.t+=dt;if(b.t>b.l||!sim.T.includes(b.o))continue;V.tk[w++]=b;const t=b.o,p=V.px(t.x,1.62*LBIG*hgt(t)+t.up*.07,t.y),k=Math.min(1,b.t*7,(b.l-b.t)*6);g.font=F1(14);const W=g.measureText(b.s).width+20,x=clamp(p[0],W/2+6,V.W-W/2-6),y=Math.max(V.box[1]+14,p[1]-30);g.globalAlpha=k;g.fillStyle='#fff';g.strokeStyle='#43270f';g.lineWidth=2.5;g.beginPath();g.roundRect(x-W/2,y-14,W,28,12);g.moveTo(p[0]-6,y+13);g.lineTo(p[0],y+21);g.lineTo(p[0]+6,y+13);g.stroke();g.fill();g.fillStyle='#43270f';g.fillText(b.s,x,y+1)}V.tk.length=w;g.globalAlpha=1}
  {let w=0;for(const n of V.num){n.t+=dt;if(n.t>.8)continue;const p=V.px(n.x,.6,n.z);g.globalAlpha=Math.min(1,(0.8-n.t)*4);otx(g,n.s,p[0],p[1]-n.t*34,n.z0*(n.t<.12?.5+n.t*5:1),n.c);V.num[w++]=n}V.num.length=w;g.globalAlpha=1}
  let w=0;for(const f of V.fly){f.t+=dt;if(f.t<0){V.fly[w++]=f;continue}const D=.75;if(f.t>=D){UIB.coin(f.v);SE.coin();continue}const u=f.t/D,k=u<.3?0:eIn((u-.3)/.7),b=UIB.coinPos();drawCoin(g,lerp(f.x,b[0],k),lerp(f.y-Math.sin(PI*Math.min(1,u/.3))*22,b[1],k),8,Math.abs(Math.cos(T*9+f.x)));V.fly[w++]=f}V.fly.length=w;
  // なんびき たおしたか：10・25・50…で その子の 上に
  // パワーアップで 上がった 分（赤＝こうげき、みどり＝HP）
  {let w=0;const R=[],sn=new Set();for(const q of V.ups){q.t+=dt;if(q.t>1.9||!sim.T.includes(q.o))continue;V.ups[w++]=q;if(sn.has(q.o.k))continue;sn.add(q.o.k);const p=V.px(q.o.x,1.3,q.o.y),k=q.t<.15?.4+q.t/.15*.75:1,W=10+String(Math.max(q.a,q.h)).length*8.5,x=clamp(p[0],W/2+4,V.W-W/2-4);if(q.dy===undefined){let y=p[1]-20,n=0;while(n++<9&&R.some(r=>Math.abs(r[0]-x)<(r[2]+W)/2&&Math.abs(r[1]-y)<29))y-=8;q.dy=y-p[1]}const y=p[1]+q.dy-Math.min(1,q.t*1.5)*8;R.push([x,y+8,W]);g.globalAlpha=Math.min(1,(1.9-q.t)*3);otx(g,'＋'+q.a,x,y-7,14*k,'#ffd23f','#8c1f14',3.6);otx(g,'＋'+q.h,x,y+7,13*k,'#8ff08a','#14532a',3.4)}V.ups.length=w;g.globalAlpha=1}
  {let w=0;for(const q of V.mil){q.t+=dt;if(q.t>1.3||!sim.T.includes(q.o))continue;V.mil[w++]=q;const p=V.px(q.o.x,1.9,q.o.y),k=q.t<.15?.4+q.t/.15*.8:1,z=(q.n>=100?24:q.n>=50?21:18)*k;g.globalAlpha=Math.min(1,(1.3-q.t)*4);otx(g,q.n+'ひき！',clamp(p[0],36,V.W-36),Math.max(V.box[1]+14,p[1]-10-q.t*12),z,q.n>=100?'#ff9ad0':q.n>=50?'#ffb03a':'#ffe45a','#7a1f12',z*.26)}V.mil.length=w;g.globalAlpha=1}
  if(V.red>0){V.red-=dt;g.fillStyle=`rgba(120,30,120,${Math.max(0,V.red)*.5})`;g.fillRect(0,0,V.W,V.H)}};
// ---------- 絵の アイコン（ガチャ・えらぶ 画面用）
const icons={};const imgs={};V.img=k=>{if(!icons[k])return null;const c=imgs[k];if(c&&c.u===icons[k])return c.i;const i=new Image();i.src=icons[k];imgs[k]={i,u:icons[k]};return i};
const NUS={boss3:1,boss5:1,boss7:1};const BIGS={shiki:1,uchu:1,nabe:1,awahei:1,kaizoku:1,kiba:1,buriki:1,kuru:1,mahou:1,daimahou:1,yuusha:1,toride:1,roke:1,tenshi:1};
V.icon1=(k,shot,r,id)=>{if(SMD[k]){const o=toyRoot(k),z=BIGS[k];o.sc=1;shot(id||k,o,k==='kiba'?.8:.66,z?4.9:4.05,.38);return}const rk=r||(S.toys[k]?S.toys[k].rk:TOY[k].r),o=toyRoot(k,null,rk);o.sc=1;V.toyAnim(o,k,{a:9,sa:0},k==='planet'?.25:.6,0);const h=HGT[k]?HGT[k][rk]:1,b=rk>1;shot(id||k,o,(b?.6:k==='orugoru'?.62:.55)*(h>1?.82+h*.18:1),b?3.75*(.5+h*.5):k==='orugoru'?3.9:3.5,k==='orugoru'&&rk<3?-.9:.42)};
// すがたの 絵（なかまの 画面の ならび）
V.forms=k=>{const L=Object.keys(FORMS[k]).map(Number).filter(r=>!icons[k+r]);if(L.length)V.icons(L.map(r=>[k,r]))};
V.icons=one=>{const R=V.R,Z=220,sc=V.newScene();sc.background=null;sc.lamp.intensity=0;sc.sun.position.set(-3,6,5);sc.sun.target.position.set(0,0,0);sc.sun.castShadow=false;const cam=new THREE.PerspectiveCamera(22,1,.1,50);R.setPixelRatio(1);R.setSize(Z,Z,false);R.setClearColor(0,0);
  const cv=document.createElement('canvas');cv.width=cv.height=Z;const g=cv.getContext('2d');const shot=(id,o,h,d,ry)=>{sc.add(o);o.rotation.y=ry;cam.position.set(0,h+d*.36,d);cam.lookAt(0,h,0);R.clear();R.render(sc,cam);g.clearRect(0,0,Z,Z);g.drawImage(R.domElement,0,0,Z,Z);icons[id]=cv.toDataURL('image/png');sc.remove(o)};
  if(one){one=[].concat(one);for(const k of one)Array.isArray(k)?V.icon1(k[0],shot,k[1],k[0]+k[1]):V.icon1(k,shot);V.size();return}
  for(const t of TOYS)V.icon1(t.k,shot);
  for(const k in IM){const o=model('item',k).make();shot('i_'+k,o,.55,2.7,.3)}
  const ms=new THREE.Mesh();for(const k of FK){const o=new THREE.Mesh(model('foe',k).g,MAT.toy);const b=FOES[k].boss;const n=NUS[k];shot('f_'+k,o,n?1.3:b?.8:k==='tou'?.85:k==='kage'?.62:FOES[k].big?.5:k==='waru'||k==='ame'?.46:.36,n?8.6:b?6.7:k==='tou'?4.6:k==='kage'?3.9:FOES[k].big?3.4:k==='waru'||k==='ame'?3.2:2.5,.3)}
  {const S1=r=>new THREE.Mesh(SOLM(r),MAT.toy);shot('sol',S1('ken'),.62,3.6,.3);const g3=new THREE.Group();[['teppo',-.46,-.2],['taiho',.46,-.2],['tate',0,.35]].forEach(([r,x,z])=>{const o=S1(r);o.position.set(x,0,z);g3.add(o)});shot('sol3',g3,.58,4.6,.1)}
  const cn=new THREE.Mesh(model('proj','coin').g,MAT.toy);cn.position.y=.0;cn.rotation.x=PI/2;V.size()};
PM.dragonfly=m=>MODELS.dragon(m);
// びっくりばこの グローブ
insts['glove:x']=null;
const mkGlove=()=>{const m=new Mod();m.add(G.sp(.21),'#f0372f',{sz:1.1,r:.25}).add(G.sp(.09),'#f0372f',{x:.17,y:.04,z:.02,sy:1.3,r:.25}).add(G.cy(.13,.15,.12),'#ffffff',{z:-.2,rx:PI/2});cache['glovexn']={g:m.one()};delete insts['glove:x']};
