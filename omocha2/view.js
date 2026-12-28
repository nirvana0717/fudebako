// たたかいを 立体で 見せる。sim.js の ようすを 毎回 読んで かく
'use strict';
const V={W:402,H:760,dpr:2,q:1,T:0,shake:0,fly:[],num:[],tk:[],dm:[],toys:new Map()};
// ---------- まとめて かく（たくさんの てき・玉）
class Inst{constructor(geo,cap,shadow=true){this.cap=cap;this.f=new THREE.InstancedBufferAttribute(new Float32Array(cap*2),2);this.f.setUsage(THREE.DynamicDrawUsage);const g=geo.clone();g.setAttribute('iF',this.f);this.m=new THREE.InstancedMesh(g,MAT.inst,cap);this.m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);this.m.frustumCulled=false;this.m.castShadow=shadow;this.n=0;this.a=this.m.instanceMatrix.array}
  put(mat,fl=0,fr=0){if(this.n>=this.cap)return;this.a.set(mat.elements,this.n*16);this.f.array[this.n*2]=fl;this.f.array[this.n*2+1]=fr;this.n++}
  end(){this.m.count=this.n;this.m.visible=this.n>0;if(this.n){this.m.instanceMatrix.needsUpdate=true;this.f.needsUpdate=true}this.n=0}}
const insts={};
const inst=(kind,k)=>{const id=kind+':'+k;if(insts[id])return insts[id];const i=new Inst(kind==='foe'&&ZAKO[k]?thin(model(kind,k).g,.034):model(kind,k).g,kind==='foe'?(k==='chibi'?300:k==='moya'?220:90):140);V.dyn.add(i.m);return insts[id]=i};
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
       a*=c.a;gl_FragColor=vec4(c.rgb*a,a*w);}`});
    this.m=new THREE.Mesh(g,m);this.m.frustumCulled=false;this.m.renderOrder=5;return this.m},
  add(k,x,y,z,ax,ay,az,bx,by,bz,r,g,b,a,w=0){const i=this.n;if(i>=this.cap)return;this.n++;const j=i*3;this.P.array[j]=x;this.P.array[j+1]=y;this.P.array[j+2]=z;this.A.array[j]=ax;this.A.array[j+1]=ay;this.A.array[j+2]=az;this.B.array[j]=bx;this.B.array[j+1]=by;this.B.array[j+2]=bz;const l=i*4;this.C.array[l]=r;this.C.array[l+1]=g;this.C.array[l+2]=b;this.C.array[l+3]=a;this.K.array[i*2]=k;this.K.array[i*2+1]=w},
  flat(k,x,y,z,s,c,a,w){this.add(k,x,y,z,s,0,0,0,0,-s,c[0],c[1],c[2],a,w)},
  bill(k,x,y,z,s,c,a,w,rot=0){const R=V.camR,U=V.camU,cs=Math.cos(rot)*s,sn=Math.sin(rot)*s;this.add(k,x,y,z,R.x*cs+U.x*sn,R.y*cs+U.y*sn,R.z*cs+U.z*sn,U.x*cs-R.x*sn,U.y*cs-R.y*sn,U.z*cs-R.z*sn,c[0],c[1],c[2],a,w)},
  beam(x,y,z,X,Y,Z,w,c,a){const dx=(X-x)/2,dy=(Y-y)/2,dz=(Z-z)/2;_v.set(dx,dy,dz).cross(V.camF).normalize().multiplyScalar(w);this.add(2,x+dx,y+dy,z+dz,dx,dy,dz,_v.x,_v.y,_v.z,c[0],c[1],c[2],a,.35)},
  end(){this.g.instanceCount=this.n;if(this.n)for(const a of[this.P,this.A,this.B,this.C,this.K]){a.clearUpdateRanges();a.addUpdateRange(0,this.n*a.itemSize);a.needsUpdate=true}this.n=0}};
// 橋の 上は、つぶや 光も 橋の 高さに
V.lift=(x,z)=>{const L=V.lg;if(!L)return 0;let b=0,m=.36;for(const p of L){const d=(p[0]-x)**2+(p[1]-z)**2;if(d<m){m=d;b=p[2]}}return b};
const C3=h=>{const c=new THREE.Color(h);c.convertLinearToSRGB();return[c.r,c.g,c.b]};
const CL={y:C3('#ffe45a'),w:[1,1,1],o:C3('#ff9a3a'),r:C3('#ff5a4a'),p:C3('#8a5ad8'),P:C3('#5a3a9a'),b:C3('#6ad0ff'),pk:C3('#ff7ab8'),g:C3('#7dffb0'),br:C3('#d8b890'),gd:C3('#ffc83a'),dk:C3('#2a1850')};
const RB=['#ff5a6e','#ffa03a','#ffee5a','#5ee07a','#4ac8ff','#a06bff'].map(C3);
// ---------- つぶ
const parts=[];
const pt=(o)=>{if(parts.length<620)parts.push(Object.assign({t:0,l:.5,s:.1,g:0,k:1,w:0,vx:0,vy:0,vz:0,a:1,r:0,vr:0},o))};
const burst=(x,y,z,n,o)=>{y+=V.lift(x,z);for(let i=0;i<n;i++){const a=rnd(TAU),v=rnd(.4,1)*(o.v||2);pt({...o,x,y,z,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.3,1)*(o.up||2),l:(o.l||.5)*rnd(.7,1.2),s:(o.s||.1)*rnd(.6,1.2),r:rnd(6),c:o.cs?pick(o.cs):o.c})}};
function partsDraw(dt){let w=0;for(const p of parts){p.t+=dt;if(p.t>=p.l)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;const dr=1-dt*(p.dr||2);p.vx*=dr;p.vz*=dr;if(p.y<.12&&p.g){p.y=.12;p.vy*=-.4}p.r+=p.vr*dt;const u=p.t/p.l,a=p.a*(p.fi?Math.min(1,u*5):1)*(1-u*u),s=p.s*(p.gr?1+p.gr*eOut(u):1-u*.5);if(p.flat)Q.flat(p.k,p.x,p.y,p.z,s,p.c,a,p.w);else Q.bill(p.k,p.x,p.y,p.z,s,p.c,a,p.w,p.r);parts[w++]=p}parts.length=w}
const fxs=[]; // 時間つきの 絵（わ・ビームなど）
const fx=(l,f)=>{if(fxs.length<120)fxs.push({t:0,l,f})};

// ---------- けしき（床・道・台・かざり・ベッド）は 動かない。1回だけ 影と 光つきで かいて 絵に とっておき、毎コマは その 絵を はるだけ
const BgOf=()=>({t:null,dirty:1,init(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));this.u={t:{value:null},o:{value:new THREE.Vector2()},q:{value:new THREE.Vector3(1,0,0)}};
   this.m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:this.u,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D t;uniform vec2 o;uniform vec3 q;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,(v-o)*q.x+q.yz).rgb,1.);}'}));this.m.frustumCulled=false;this.m.renderOrder=-10;return this.m},
 bake(){this.dirty=0;const R=V.R,s=V.battle,C=V.cam,hid=[];for(const o of s.children)if(!o.isLight&&o!==V.room&&o.visible&&o!==s.sun.target){hid.push(o);o.visible=false}V.room.visible=true;s.sun.castShadow=true;const p=C.position.clone();C.position.copy(V.base);C.updateMatrixWorld();R.render(s,C);
   this.grab();for(const o of hid)o.visible=true;V.room.visible=false;s.sun.castShadow=false;C.position.copy(p);C.updateMatrixWorld();_v.set(3.5,0,5).project(C);this.rx=_v.x;this.ry=_v.y;this.shook=0},
 // いま かいた 画面を 絵に とる
 grab(){const R=V.R,w=R.domElement.width,h=R.domElement.height;if(!this.t||this.t.image.width!==w||this.t.image.height!==h){this.t&&this.t.dispose();this.t=new THREE.FramebufferTexture(w,h);this.t.minFilter=this.t.magFilter=THREE.LinearFilter;this.u.t.value=this.t}
   R.copyFramebufferToTexture(new THREE.Vector2(0,0),this.t)},
 // ゆれて いる 時は、絵も 同じだけ ずらす
 shake(on){if(on){_v.set(3.5,0,5).project(V.cam);this.u.o.value.set((_v.x-this.rx)/2,(_v.y-this.ry)/2);this.shook=1}else if(this.shook){this.u.o.value.set(0,0);this.shook=0}}}),Bg=BgOf(),Bz=BgOf(); // Bz＝指で 広げた 時の 細かい 絵
// 絵が きえた 時（画面の 大きさが かわった・ほかの アプリから もどった）は かき直す
V.redo=()=>{Bg.dirty=Bz.dirty=1;if(Gx.bk)Gx.bk.dirty=1;if(Th.gb)Th.gb.dirty=1};
// まるい かげ：動く 子の 足もと
const BLK=[.03,.01,.08],shade=(x,z,s,a,y=.137)=>Q.flat(1,x+s*.1,y,z+s*.12,s,BLK,a,1);
// 三角を へらす：近い 点を 1つに まとめる（小さく しか 見えない ざこ用）
const thin=(g,c)=>{const p=g.attributes.position,n=g.attributes.normal,k=g.attributes.color,m=g.attributes.aM,ix=g.index,M=new Map(),id=new Int32Array(p.count),A=[];for(let i=0;i<p.count;i++){const q=Math.round(p.getX(i)/c)+','+Math.round(p.getY(i)/c)+','+Math.round(p.getZ(i)/c)+','+Math.round(k.getX(i)*24)+','+Math.round(k.getY(i)*24)+','+Math.round(k.getZ(i)*24)+','+Math.round(n.getX(i))+Math.round(n.getY(i))+Math.round(n.getZ(i));let j=M.get(q);if(j===undefined){j=A.length;M.set(q,j);A.push([0,0,0,0,0,0,k.getX(i),k.getY(i),k.getZ(i),m.getX(i),m.getY(i),m.getZ(i),0])}id[i]=j;const a=A[j];a[0]+=p.getX(i);a[1]+=p.getY(i);a[2]+=p.getZ(i);a[3]+=n.getX(i);a[4]+=n.getY(i);a[5]+=n.getZ(i);a[12]++}
 const I=[];for(let i=0;i<ix.count;i+=3){const a=id[ix.getX(i)],b=id[ix.getX(i+1)],d=id[ix.getX(i+2)];if(a!==b&&b!==d&&a!==d)I.push(a,b,d)}const P=[],N=[],K=[],Z=[];for(const a of A){P.push(a[0]/a[12],a[1]/a[12],a[2]/a[12]);const l=Math.hypot(a[3],a[4],a[5])||1;N.push(a[3]/l,a[4]/l,a[5]/l);K.push(a[6],a[7],a[8]);Z.push(a[9],a[10],a[11])}
 const o=new THREE.BufferGeometry(),F=(q,s)=>new THREE.BufferAttribute(new Float32Array(q),s);o.setAttribute('position',F(P,3));o.setAttribute('normal',F(N,3));o.setAttribute('color',F(K,3));o.setAttribute('aM',F(Z,3));o.setIndex(I);return o};
// ---------- 用意
V.init=cv=>{
  const R=V.R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;
  MAT.toy=toyMat(false);MAT.inst=toyMat(true);MAT.dim=toyMat(false);MAT.dim.userData.iF={value:new THREE.Vector2(0,.35)};MAT.dim.color=new THREE.Color('#8088b0');MAT.ghost=toyMat(false,{transparent:true,opacity:.75});
  // うつりこみ用の 小さな 部屋
  const es=new THREE.Scene(),bx=(w,h,d,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);es.add(m)};
  bx(20,20,20,0,0,0,'#27324f',.55);bx(7,.2,5,0,8,-2,'#dfeaff',5);bx(.2,6,4,-9,2,3,'#9fc4ff',4);bx(4,3,.2,6,1,9,'#ffc98a',5);
  const pm=new THREE.PMREMGenerator(R);V.env=pm.fromScene(es,.04).texture;pm.dispose();
  V.cam=new THREE.PerspectiveCamera(24,.5,1,120);V.camR=new THREE.Vector3();V.camU=new THREE.Vector3();V.camF=new THREE.Vector3();
  V.battle=V.newScene();V.battle.add(Bg.init());V.battle.add(Bz.init());Bz.m.visible=false;V.live=new THREE.Group();V.battle.add(V.live);V.mz=new THREE.MeshBasicMaterial({colorWrite:false});V.dyn=new THREE.Group();V.battle.add(V.dyn);V.battle.add(Q.init());V.size()};
V.newScene=()=>{const s=new THREE.Scene();s.environment=V.env;s.background=new THREE.Color('#131a33');
  const h=new THREE.HemisphereLight('#9fb8ff','#6a4a60',.72);s.add(h);const d=s.sun=new THREE.DirectionalLight('#ffeede',1.95);d.position.set(-1.5,14,3);d.target.position.set(3.5,0,5.4);d.position.add(d.target.position);d.position.x-=4;d.castShadow=true;d.shadow.mapSize.set(1536,1536);const c=d.shadow.camera;c.left=-5.2;c.right=5.2;c.top=7.5;c.bottom=-7.5;c.near=2;c.far=26;d.shadow.bias=-.0006;d.shadow.normalBias=.025;d.shadow.radius=3;s.add(d,d.target);
  const p=s.lamp=new THREE.PointLight('#ffb060',9,7,1.6);p.position.set(6.4,1.8,10.4);s.add(p);return s};
// V.P＝画面の 一番 下を あける 高さ（iPhoneの 引き上げる 線に かさねない）、V.NB＝シートの 下の はし
V.size=()=>{V.W=innerWidth;V.H=innerHeight;V.P=V.H>=800?30:V.H>=700?22:14;V.NB=62+V.P;document.documentElement.style.setProperty('--np',V.P+'px');document.documentElement.style.setProperty('--nb',V.NB+'px');V.dpr=Math.min(devicePixelRatio||1,2)*V.q;V.redo();V.R.setPixelRatio(V.dpr);V.R.setSize(V.W,V.H,false);const o=$('#ov');if(o){const d=Math.min(devicePixelRatio||1,2);o.width=V.W*d;o.height=V.H*d;V.ov=o.getContext('2d');V.ovd=d}V.cam.aspect=V.W/V.H;if(V.box){const z={...V.zm};V.fit(V.box);V.zoom(z.z,z.x,z.y)}};
// カメラ：盤が 四角 r=[x,y,w,h]（ピクセル）に ちょうど 入るように
// 指で 広げる：z=何ばい、x・y=ずらす 量（ぜんぶ 見えて いる 時の 画面の 点）
V.zm={z:1,x:0,y:0};V.zt=0;
V.zoom=(z,x=0,y=0)=>{const r=V.box,m=V.zm,W=V.W,H=V.H,k=1-1/z;m.z=z;m.x=clamp(x,r[0]*k,(r[0]+r[2])*k);m.y=clamp(y,r[1]*k,(r[1]+r[3])*k);V.cam.setViewOffset(W,H,V.of[0]+m.x,V.of[1]+m.y,W/z,H/z);V.unit=V.u0*z;Bg.u.q.value.set(1/z,m.x/W,1-m.y/H-1/z);Bz.dirty=1;V.zt=z>1?.14:0};
// 盤の 大きさは ステージごとに ちがう
V.board=st=>{const m=st.map,[W,H]=dimOf(m);return[-.05,W+.05,-.9,H+(m.bed?1.1:1.9)]};
V.fit=(r,pts,tilt)=>{Bg.dirty=1;V.box=r;V.tilt=tilt=tilt||V.tilt||1.02;pts=V.pts=pts||V.pts;const C=V.cam,W=V.W,H=V.H;C.clearViewOffset();C.aspect=W/H;C.fov=24;C.updateProjectionMatrix();const cx=(pts[0]+pts[1])/2,cz=(pts[2]+pts[3])/2;let D=26;const t=new THREE.Vector3(cx,0,cz),dir=new THREE.Vector3(0,Math.sin(tilt),Math.cos(tilt));const P=[[pts[0],0,pts[2]],[pts[1],0,pts[2]],[pts[0],0,pts[3]],[pts[1],0,pts[3]],[cx,1.2,pts[2]+.4]];let bb;
  const calc=()=>{C.position.copy(t).addScaledVector(dir,D);C.lookAt(t);C.updateMatrixWorld();let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const p of P){_v.set(...p).project(C);const x=(_v.x+1)/2*W,y=(1-_v.y)/2*H;a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}bb=[a,c,b-a,d-c]};
  for(let i=0;i<12;i++){calc();D*=Math.max(bb[2]/r[2],bb[3]/r[3])}calc();const ox=bb[0]+bb[2]/2-(r[0]+r[2]/2),oy=bb[1]+bb[3]/2-(r[1]+r[3]/2);V.of=[ox,oy];V.base=C.position.clone();C.matrixWorld.extractBasis(V.camR,V.camU,V.camF);V.u0=bb[2]/(pts[1]-pts[0]);V.zoom(1)};
V.px=(x,y,z)=>{_v.set(x,y,z).project(V.cam);return[(_v.x+1)/2*V.W,(1-_v.y)/2*V.H]};
V.ground=(px,py,h=.1)=>{_v.set(px/V.W*2-1,1-py/V.H*2,.5).unproject(V.cam);const c=V.cam.position,k=(h-c.y)/(_v.y-c.y);return[c.x+(_v.x-c.x)*k,c.z+(_v.z-c.z)*k]};

// ---------- 部屋（ステージの けしき）
const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...rep)}return t};
const FLOOR=[
 (g,w,h,N=8)=>{ // じゅうたん：ほし と 月の おりもの
  g.fillStyle='#22666c';g.fillRect(0,0,w,h);const r=mkRng(4);for(let i=0;i<9000;i++){g.fillStyle=r()<.5?'rgba(255,255,255,.035)':'rgba(0,20,40,.07)';g.fillRect(r()*w,r()*h,3,2)}
  const u=w/N;g.lineWidth=u*.1;g.strokeStyle='#e9a94a';g.strokeRect(u*.17,u*.17,w-u*.34,h-u*.34);g.lineWidth=u*.035;g.strokeStyle='#f4dfae';g.strokeRect(u*.32,u*.32,w-u*.64,h-u*.64);
  for(let y=1;y<h/u-.5;y++)for(let x=1;x<N;x++){const X=x*u+(y%2?u*.5:0),Y=y*u;if(X>w-u*.7)continue;g.fillStyle=(x+y)%3?'#2d7b7e':'#388c8a';g.beginPath();if((x+y)%3===0){g.arc(X,Y,u*.17,.6,5.2);g.arc(X+u*.07,Y-u*.02,u*.12,4.9,.9,true)}else for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?u*.05:u*.12;g[i?'lineTo':'moveTo'](X+Math.cos(a)*q,Y+Math.sin(a)*q)}g.fill()}},
 (g,w,h)=>{ // つくえ：木目と 使いこんだ えんぴつの あと
  g.fillStyle='#8a5333';g.fillRect(0,0,w,h);const r=mkRng(8);for(let i=0;i<150;i++){const x=r()*w;g.strokeStyle=r()<.5?'rgba(60,25,10,.16)':'rgba(255,205,150,.09)';g.lineWidth=1+r()*5;g.beginPath();g.moveTo(x,0);for(let y=0;y<=h;y+=60)g.lineTo(x+Math.sin(y*.004+x*.02)*14+Math.sin(y*.011+i)*4,y);g.stroke()}for(let i=0;i<3;i++){const x=w*(.2+.3*i),y=h*(.2+.27*i);for(let k=6;k>0;k--){g.strokeStyle='rgba(60,25,10,.2)';g.lineWidth=3;g.beginPath();g.ellipse(x,y,k*7,k*13,0,0,TAU);g.stroke()}}
  g.strokeStyle='rgba(235,240,255,.13)';g.lineWidth=5;g.lineCap='round';for(let i=0;i<4;i++){const x=w*(.15+r()*.7),y=h*(.1+r()*.8);g.beginPath();g.arc(x,y,26+r()*20,r()*6,r()*6+4);g.stroke()}},
 (g,w,h)=>{ // 本だな：古い 地図の ような 紙の 床
  g.fillStyle='#4d6b45';g.fillRect(0,0,w,h);const r=mkRng(5);for(let i=0;i<7000;i++){g.fillStyle=r()<.5?'rgba(255,255,220,.035)':'rgba(0,30,0,.07)';g.fillRect(r()*w,r()*h,4,2)}const u=w/8;g.lineWidth=u*.09;g.strokeStyle='#d8b25a';g.strokeRect(u*.2,u*.2,w-u*.4,h-u*.4);g.strokeStyle='rgba(225,205,130,.28)';g.lineWidth=u*.05;for(let y=1;y<h/u;y++)for(let x=1;x<8;x++)if((x+y)%2){g.beginPath();g.moveTo(x*u-u*.18,y*u);g.quadraticCurveTo(x*u-u*.08,y*u-u*.09,x*u,y*u);g.quadraticCurveTo(x*u+u*.08,y*u-u*.09,x*u+u*.18,y*u);g.stroke()}},
 (g,w,h)=>{ // まどべ：月あかりと しも
  const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#5b7fb5');q.addColorStop(1,'#34548c');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='rgba(225,240,255,.16)';for(const[x,y]of[[.12,.06],[.54,.06],[.12,.4],[.54,.4]]){g.beginPath();g.moveTo(w*x+w*.05,h*y);g.lineTo(w*(x+.36)+w*.05,h*y);g.lineTo(w*(x+.36)-w*.04,h*(y+.29));g.lineTo(w*x-w*.04,h*(y+.29));g.fill()}const r=mkRng(12);g.strokeStyle='rgba(235,248,255,.5)';g.lineWidth=3;for(let i=0;i<26;i++){const x=r()*w,y=r()*h,s=10+r()*22;for(let k=0;k<3;k++){const a=k*PI/3+r()*.1;g.beginPath();g.moveTo(x-Math.cos(a)*s,y-Math.sin(a)*s);g.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s);g.stroke()}}},
 (g,w,h)=>{ // おしいれ：たたんだ ふとんの もよう
  g.fillStyle='#4a3557';g.fillRect(0,0,w,h);const u=w/8;for(let y=0;y<h/u;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#523c60':'#432f50';g.fillRect(x*u,y*u,u,u);g.fillStyle='rgba(255,190,150,.17)';g.beginPath();g.arc((x+.5)*u,(y+.5)*u,u*.13,0,TAU);g.fill()}g.strokeStyle='rgba(20,8,30,.35)';g.lineWidth=5;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*u,0);g.lineTo(i*u,h);g.stroke()}for(let i=0;i<=h/u;i++){g.beginPath();g.moveTo(0,i*u);g.lineTo(w,i*u);g.stroke()}},
 (g,w,h)=>{ // ゆめの 中：夕やけの 雲
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5a4bb0');q.addColorStop(.5,'#c86aa8');q.addColorStop(1,'#f0a070');g.fillStyle=q;g.fillRect(0,0,w,h);const r=mkRng(21);for(let i=0;i<34;i++){const x=r()*w,y=r()*h,s=30+r()*60;g.fillStyle=`rgba(255,235,250,${.07+r()*.1})`;for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+(k-2)*s*.55,y+Math.sin(k*2)*s*.15,s*.6,s*.38,0,0,TAU);g.fill()}}g.fillStyle='rgba(255,250,210,.75)';for(let i=0;i<60;i++){const x=r()*w,y=r()*h*.6,s=2+r()*4;g.beginPath();g.arc(x,y,s,0,TAU);g.fill()}},
 (g,w,h)=>{ // おふろ：タイルと 水
  const u=w/10;for(let y=0;y<h/u;y++)for(let x=0;x<10;x++){const k=(x*7+y*13)%5;g.fillStyle=['#3fa3b8','#46adc0','#3a9ab0','#4cb4c6','#419fb6'][k];g.fillRect(x*u,y*u,u,u);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x*u+4,y*u+4,u-8,u*.16)}g.strokeStyle='rgba(225,248,255,.4)';g.lineWidth=5;for(let i=0;i<=10;i++){g.beginPath();g.moveTo(i*u,0);g.lineTo(i*u,h);g.stroke()}for(let i=0;i<=h/u;i++){g.beginPath();g.moveTo(0,i*u);g.lineTo(w,i*u);g.stroke()}const r=mkRng(31);for(let i=0;i<40;i++){const x=r()*w,y=r()*h,s=5+r()*20;g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2.5;g.beginPath();g.arc(x,y,s,0,TAU);g.stroke();g.fillStyle='rgba(255,255,255,.1)';g.fill()}},
 (g,w,h)=>{ // やねうら：古い 板と 月あかり
  const r=mkRng(17),n=9,u=w/n;for(let i=0;i<n;i++){g.fillStyle=['#5e4b3c','#665242','#574536','#604d3d'][i%4];g.fillRect(i*u,0,u,h);for(let k=0;k<16;k++){g.strokeStyle='rgba(30,18,10,.18)';g.lineWidth=1+r()*3;const x=i*u+r()*u;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+8,h*.3,x-8,h*.6,x+4,h);g.stroke()}g.fillStyle='rgba(15,8,5,.5)';g.fillRect(i*u,0,4,h);const y=r()*h;g.fillRect(i*u,y,u,4);g.fillStyle='rgba(20,12,8,.55)';for(const d of[-14,14]){g.beginPath();g.arc(i*u+u*.5,y+d,4,0,TAU);g.fill()}}g.fillStyle='rgba(190,215,255,.13)';g.beginPath();g.moveTo(w*.1,0);g.lineTo(w*.5,0);g.lineTo(w*.95,h);g.lineTo(w*.4,h);g.fill();for(let i=0;i<120;i++){g.fillStyle=`rgba(255,245,220,${r()*.2})`;g.beginPath();g.arc(r()*w,r()*h,1+r()*3,0,TAU);g.fill()}},
 (g,w,h)=>{ // 星空：天の川
  const q=g.createLinearGradient(0,0,w*.6,h);q.addColorStop(0,'#101a4c');q.addColorStop(.55,'#1f3a7a');q.addColorStop(1,'#155a74');g.fillStyle=q;g.fillRect(0,0,w,h);const r=mkRng(77);for(let i=0;i<70;i++){const t=r(),x=w*(t*1.2-.1)+(r()-.5)*w*.35,y=h*(1-t)+(r()-.5)*h*.12,s=50+r()*110;const k=g.createRadialGradient(x,y,0,x,y,s);k.addColorStop(0,`rgba(170,205,255,${.05+r()*.07})`);k.addColorStop(1,'rgba(170,205,255,0)');g.fillStyle=k;g.fillRect(x-s,y-s,s*2,s*2)}for(let i=0;i<420;i++){g.fillStyle=['#ffffff','#ffe9a8','#b8dcff'][i%3];g.globalAlpha=.3+r()*.6;g.beginPath();g.arc(r()*w,r()*h,.8+r()*2.4,0,TAU);g.fill()}g.globalAlpha=1;g.strokeStyle='rgba(200,225,255,.35)';g.lineWidth=3;for(let c=0;c<5;c++){let x=w*(.1+r()*.7),y=h*(.08+c*.19);g.beginPath();g.moveTo(x,y);for(let k=0;k<4;k++){g.fillStyle='#fff';x+=(r()-.35)*w*.17;y+=(r()-.4)*h*.07;g.lineTo(x,y)}g.stroke()}}
];
const LOOK=[ // 道の 色、台の 色、ふち、かざりの 色
 {p:['#e2b46c','#d49c50','#e6c284','#c99046'],a:'#6fb0aa',b:'#8fccc2',s:'#1c4d54',c:['#d9534a','#3f78c8','#e0a63a','#4c9a62','#8a62b8'],sun:'#ffeede'},
 {p:['#a9bac8','#95a9ba','#b5bfae','#889eb2'],a:'#c8a06a',b:'#e0bb84',s:'#5e3520',c:['#d9534a','#3f78c8','#e0a63a','#4c9a62','#8a62b8'],sun:'#ffeede'},
 {p:['#e0cfa2','#cfb984','#dac491','#c4ab74'],a:'#a8553f',b:'#c97a5c',s:'#33492e',c:['#a8443c','#3a5f8f','#c08a34','#3f7a4a','#6a4a8a'],sun:'#fff0d0'},
 {p:['#cfe2f2','#b4cfe8','#c2d8ee','#a3c2e0'],a:'#5a63a8',b:'#8088cc',s:'#24406e',c:['#7fb0e0','#a8c8f0','#6a7ac8','#d0e4f8','#8ad0d8'],sun:'#dceaff'},
 {p:['#c08a86','#ad7474','#b98078','#9c6668'],a:'#4f8088',b:'#74a8ac',s:'#2c1c38',c:['#7a4a6a','#4a5a8a','#a06a4a','#5a7a6a','#6a4a9a'],sun:'#ffdcc8'},
 {p:['#cdb6e6','#b89fd9','#c6addf','#a98fce'],a:'#6a58c0',b:'#968ae0',s:'#7a4a8a',c:['#ff9ac0','#ffd07a','#8ad0ff','#b8a0ff','#9ae0b8'],sun:'#fff0e8'},
 {p:['#f0dcae','#e2c88e','#ead4a0','#d6ba7c'],a:'#e07a6a',b:'#f2a08e',s:'#1f5f70',c:['#ff7a6a','#ffd24a','#5ab0f0','#ffffff','#7ad0a0'],sun:'#fff6ea'},
 {p:['#b9a68c','#a5917a','#b09c80','#97836c'],a:'#4f7a8a',b:'#74a0ac',s:'#33261c',c:['#8a4a3a','#4a6078','#a07a3a','#5a7050','#75506a'],sun:'#ffe6c4'},
 {p:['#c9d2f2','#b0bbe6','#bcc6ec','#9faadc'],a:'#4a4fa0',b:'#6f76c4',s:'#0c1438',c:['#ffd86a','#8ac8ff','#ff9ac8','#c0a8ff','#8af0d8'],sun:'#e8eeff'}];
V.ft={}; // 床の 絵は 1まいだけ とっておく（同じ 部屋の つぎの ステージで 使う）
// 道の 1つ分の つみき（まるい 道 用）：a・b＝はしの 左右、ya・yb＝上の 高さ、t＝あつさ（0なら 床まで）
const wedge=(a,b,ya,yb,t)=>{const P=[],N=[],u=new THREE.Vector3(),v=new THREE.Vector3(),tri=(...q)=>{u.set(q[2][0]-q[0][0],q[2][1]-q[0][1],q[2][2]-q[0][2]);v.set(q[3][0]-q[1][0],q[3][1]-q[1][1],q[3][2]-q[1][2]);u.cross(v).normalize();for(const[A,B,C]of[[q[0],q[1],q[2]],[q[0],q[2],q[3]]])for(const p of[A,B,C]){P.push(...p);N.push(u.x,u.y,u.z)}};
  const c=[a[0],a[1],b[1],b[0]],Y=[ya,ya,yb,yb],m=[0,1].map(k=>c.reduce((s,p)=>s+p[k],0)/4),e=.035,I=c.map((p,i)=>{const dx=m[0]-p[0],dz=m[1]-p[1],l=Math.hypot(dx,dz)||1;return[p[0]+dx/l*e*1.4,Y[i],p[1]+dz/l*e*1.4]}),O=c.map((p,i)=>[p[0],Y[i]-e,p[1]]),D=c.map((p,i)=>[p[0],t?Y[i]-t:-.02,p[1]]);
  const w=(c[1][0]-c[0][0])*(c[3][1]-c[0][1])-(c[1][1]-c[0][1])*(c[3][0]-c[0][0])>0,q=(...L)=>tri(...(w?L.reverse():L));q(I[0],I[1],I[2],I[3]);for(let i=0;i<4;i++){const j=(i+1)%4;q(O[i],O[j],I[j],I[i]);q(D[i],D[j],O[j],O[i])}if(t)q(D[3],D[2],D[1],D[0]);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(N),3));return g};
V.build=st=>{Bg.dirty=1;const[MW,MH]=dimOf(st.map),MP=st.map,PT=pathsOf(MP),cx0=MW/2,cz0=MH/2,fw=MW+1.6,fh=MH+2.6,BD=MP.bed||[cx0,MH+1.05],bx=BD[0]-3.5,bz=BD[1]-11.05;V.MW=MW;V.MH=MH;V.kx=[2.1+bx,10.9+bz];V.cs=MP.k||1;V.lg=null;{const L=[];for(const p of PT)for(let i=0;i<p.pts.length;i+=2)if(p.pts[i][2]>.12)L.push(p.pts[i]);if(L.length)V.lg=L}
  {const S=V.battle.sun,c=S.shadow.camera;c.left=-fw/2-.9;c.right=fw/2+.9;c.top=fh/2+1.2;c.bottom=-fh/2-1.2;c.updateProjectionMatrix();S.target.position.set(cx0,0,cz0+.4);S.position.set(cx0-5.5,14,cz0+3.4);V.battle.lamp.position.set((MP.lamp?MP.lamp[0]:7.05+bx)-.65,1.8,MP.lamp?MP.lamp[1]+.1:10.4+bz)}while(V.live.children.length)V.live.remove(V.live.children[0]);
  if(V.room){V.battle.remove(V.room);V.room.traverse(o=>{if(o.geometry&&!o.geometry.keep)o.geometry.dispose();if(o.material&&o.material.map)o.material.dispose()})}{const id=st.world+':'+fw+':'+fh;if(V.ft.w!==id){V.ft.m&&V.ft.m.dispose();V.ft={w:id,m:tex(1024,Math.round(1024*fh/fw/4)*4,(g,w,h)=>(FLOOR[st.world]||FLOOR[0])(g,w,h,Math.max(6,Math.round(fw/1.075))))}}}
  for(const v of V.toys.values())V.battle.remove(v.root);V.toys.clear();parts.length=0;fxs.length=0;V.fly.length=0;V.num.length=0;V.tk.length=0;V.dm.length=0;
  const room=V.room=new THREE.Group();V.battle.add(room);const w=st.world,LK=LOOK[w];V.battle.sun.color.set(LK.sun);const std=o=>new THREE.MeshStandardMaterial(Object.assign({roughness:.9},o));
  // 遠くの ゆか
  const far=new THREE.Mesh(new THREE.PlaneGeometry(60,60),std({map:V.far||(V.far=tex(512,512,(g,W,H)=>{const r=mkRng(2);for(let i=0;i<8;i++){g.fillStyle=['#3a2c4a','#423253','#362845','#3e2f4f'][i%4];g.fillRect(i*W/8,0,W/8,H);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(i*W/8,0,3,H);g.fillRect(i*W/8,r()*H,W/8,3)}},[7,3.5]))}));far.rotation.x=-PI/2;far.position.set(cx0,-.12,cz0);far.receiveShadow=true;room.add(far);
  const f=new THREE.Mesh(new THREE.PlaneGeometry(fw,fh),std({map:V.ft.m}));f.rotation.x=-PI/2;f.position.set(cx0,0,cz0);f.receiveShadow=true;room.add(f);
  const side=new Mod();side.add(G.bx(fw,.12,fh),LK.s,{x:cx0,y:-.065,z:cz0,r:.9});
  // けしきは 絵に なるので、前に ある 物の うしろに かくれる ように、見えない 形だけ のこす
  const hide=o=>{const z=new THREE.Mesh(o.geometry,V.mz);z.renderOrder=-9;V.live.add(z)};
  // 道：つみきを ならべた 道
  const cells=new Map();if(!MP.o)for(const p of st.map.p)for(let k=1;k<p.length;k++){let[x,y]=p[k-1];const[X,Y]=p[k];for(;;){cells.set(x+','+y,[x,y]);if(x===X&&y===Y)break;x+=Math.sign(X-x);y+=Math.sign(Y-y)}}
  const rg=mkRng(st.i*97+3),pc=LK.p;const top=new Mod();for(const[x,y]of cells.values()){if(y>9)continue;const ch=y<0?'#':st.map.m[y][x],R0=rg()*2|0;side.add(G.rb(.965,.16,.965,.045,2),ch==='>'?((x+y)%2?'#3f9fe0':'#58b2ec'):ch==='~'?((x+y)%2?'#ffd3e6':'#ffe4f0'):pc[(x*3+y*5+R0)%4],{x:x+.5,y:.055,z:y+.5,r:ch==='>'?.12:.62});
    if(ch==='~')for(let i=0;i<9;i++){const a=i*2.4,q=.24+.2*(i%3)/2;side.add(G.sp(.06+.05*((i*5)%3)/2,10,7),'#ffffff',{x:x+.5+Math.cos(a)*q,y:.14,z:y+.5+Math.sin(a)*q,r:.15,e:.12})}
    if(ch==='='){const X=x+.5,Z=y+.5,is=(a,b)=>st.map.m[b]&&st.map.m[b][a]==='=',on=(a,b)=>cells.has(a+','+b);top.add(G.rb(1.0,.66,1.0,.03,2),(x+y)%2?'#c4935a':'#b98850',{x:X,y:.46,z:Z,r:.85});const h=is(x-1,y)||is(x+1,y);top.add(G.rb(h?1.0:.2,.012,h?.2:1.0,.004),'#ead2a0',{x:X,y:.796,z:Z,r:.6});for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(on(x+a,y+b)&&!is(x+a,y+b)){top.add(G.rb(a?.06:.7,.52,b?.06:.7,.02),'#1b1026',{x:X+a*.49,y:.38,z:Z+b*.49,r:1}).add(G.rb(a?.3:.96,.03,b?.3:.96,.01),'#d9ac70',{x:X+a*.62,y:.8,z:Z+b*.62,rx:b*.45,rz:-a*.45,r:.85})}}}
  if(MP.o)free(PT,side,top,pc);
  if(top.parts[0].l.length){const tm=new THREE.Mesh(top.geo({l:top.parts[0].l}),MAT.toy);tm.castShadow=tm.receiveShadow=true;room.add(tm);hide(tm)}
  // 流れを 見せる 点（道の じゅん番）
  V.flow=[];if(!MP.o){const sn=new Set();for(const p of PT)for(let d=.1;d<p.len;d+=.5){const o=p.at(d),ch=o.y<0?'#':(st.map.m[o.y|0]||'')[o.x|0];const k=o.x.toFixed(1)+','+o.y.toFixed(1);if(ch==='>'&&!sn.has(k)){sn.add(k);V.flow.push([o.x,o.y,o.dx,o.dy])}}}
  const ps=new THREE.Mesh(side.geo({l:side.parts[0].l}),MAT.toy);ps.receiveShadow=true;room.add(ps);
  // おく 台
  const pads=V.pads=padsOf(st.map);const pm=new Mod();pads.forEach(([x,y,hi])=>hi?pm.add(G.cy(.42,.46,.12,26),'#e8a81e',{x,y:.05,z:y,r:.25,k:.5}).add(G.cy(.35,.35,.02,26),'#fff0b4',{x,y:.115,z:y,r:.6,e:.25}).add(G.st(.25,.115,.02),'#ffb51f',{x,y:.13,z:y,rx:-PI/2,r:.3,e:.45}):pm.add(G.cy(.41,.44,.07,26),LK.a,{x,y:.035,z:y,r:.6}).add(G.cy(.33,.33,.02,26),LK.b,{x,y:.075,z:y,r:.7}));const pmm=new THREE.Mesh(pm.geo({l:pm.parts[0].l}),MAT.toy);pmm.receiveShadow=true;room.add(pmm);
  // かざり
  const dm=new Mod();const used=new Set([...cells.keys(),...pads.map(([x,y])=>(x-.5)+','+(y-.5))]);const cc=LK.c;
  const deco=(x,z,k)=>{const c=cc[rg()*5|0],a=rg()*6;if(k===0){dm.add(G.rb(.3,.3,.3,.03),c,{x,y:.15,z,ry:a}).add(G.rb(.22,.22,.22,.03),cc[(rg()*5)|0],{x:x+.02,y:.41,z,ry:a+.5})}else if(k===1){dm.add(G.cy(.055,.055,.62,6),c,{x,y:.06,z,rz:PI/2,ry:a}).add(G.co(.055,.12,6),'#f1d3a0',{x:x+Math.cos(a)*.37,y:.06,z:z-Math.sin(a)*.37,rz:-PI/2,ry:a})}else if(k===2)dm.add(G.sp(.17),c,{x,y:.17,z,r:.15});else if(k===3)for(let i=0;i<4;i++)dm.add(G.rb(.07,.3,.17,.02),i%2?'#f4efe4':'#2b2f3f',{x:x-.24+i*.16,y:.15,z,ry:.2});else if(k===5){dm.add(G.sp(.2,14,10),'#eef7ff',{x,y:.14,z,r:.9}).add(G.sp(.14,14,10),'#eef7ff',{x,y:.4,z,r:.9}).add(G.co(.03,.12,6),'#ff9a3a',{x,y:.4,z:z+.16,rx:PI/2}).add(G.sp(.02,6,5),'#1c1630',{x:x+.05,y:.45,z:z+.125}).add(G.sp(.02,6,5),'#1c1630',{x:x-.05,y:.45,z:z+.125})}else if(k===6){for(let i=0;i<4;i++)dm.add(G.sp(.14+rg()*.08,12,8),'#fff4fb',{x:x-.22+i*.15,y:.1+(i%2)*.05,z,r:.95})}else if(k===8){if(rg()<.5)dm.add(G.sp(.17,14,10),'#ffd836',{x,y:.15,z,sy:.8,r:.3}).add(G.sp(.11,12,9),'#ffd836',{x,y:.33,z:z+.07,r:.3}).add(G.co(.035,.08,6),'#ff8a2a',{x,y:.32,z:z+.2,rx:PI/2}).add(G.sp(.015,6,5),'#1c1630',{x:x+.045,y:.36,z:z+.165}).add(G.sp(.015,6,5),'#1c1630',{x:x-.045,y:.36,z:z+.165});else dm.add(G.rb(.42,.16,.28,.07),'#ffc0d8',{x,y:.09,z,ry:a,r:.3}).add(G.sp(.09,10,8),'#ffffff',{x:x+.12,y:.2,z,r:.1}).add(G.sp(.06,10,8),'#ffffff',{x:x-.02,y:.21,z:z+.05,r:.1})}
    else if(k===9){dm.add(G.rb(.5,.34,.44,.02),'#b98850',{x,y:.17,z,ry:a,r:.85}).add(G.rb(.5,.01,.1,.003),'#ead2a0',{x,y:.345,z,ry:a});if(rg()<.5)dm.add(G.rb(.3,.22,.28,.02),'#a97a48',{x:x+.03,y:.45,z,ry:a+.6,r:.85})}
    else if(k===10){if(rg()<.45)dm.add(G.sp(.19,16,12),c,{x,y:.2,z,r:.4}).add(G.to(.29,.03,TAU,26),'#fff0c0',{x,y:.2,z,rx:1.25,ry:.3,e:.3});else dm.add(G.st(.2,.09,.07),'#ffe06a',{x,y:.2,z,rx:-.6,rz:a*.2,e:.6})}
    else if(k===7){for(let i=0;i<3;i++)dm.add(G.rb(.5,.1,.36,.02),cc[(i+(a|0))%5],{x,y:.05+i*.1,z,ry:a+i*.35,r:.7}).add(G.rb(.46,.07,.34,.005),'#f6ecd2',{x:x+.015,y:.05+i*.1,z:z+.015,ry:a+i*.35})}else dm.add(G.st(.17,.08,.07),'#e7c04a',{x,y:.06,z,rx:-PI/2,rz:a})};
  const dk=()=>w===3&&rg()<.6?5:w===5&&rg()<.6?6:w>5&&rg()<.75?w+2:w===2&&rg()<.5?7:rg()*5|0;
  if(MP.o){const A=PT.flatMap(p=>p.pts),D=[];for(let i=0;i<260;i++){const x=.4+rg()*(MW-.8),z=.4+rg()*(MH-.8);if(A.some(p=>Math.hypot(p[0]-x,p[1]-z)<.86)||pads.some(p=>Math.hypot(p[0]-x,p[1]-z)<.82)||D.some(p=>Math.hypot(p[0]-x,p[1]-z)<.9)||Math.abs(x-BD[0])<3.4&&Math.abs(z-BD[1])<1.35||MP.lamp&&Math.hypot(x-MP.lamp[0],z-MP.lamp[1])<1)continue;D.push([x,z]);if(rg()<.8)deco(x,z,dk())}}
  else for(let y=0;y<10;y++)for(let x=0;x<7;x++)if(!used.has(x+','+y)&&rg()<.42)deco(x+.5,y+.5,dk());
  // まわりの 大きな もの
  for(let i=0;i<Math.ceil((MH+3.3)/1.9);i++){dm.add(G.rb(.8,.8,.8,.08),cc[i%5],{x:-1.1-rg()*1.2,y:.35,z:-1+i*1.9,ry:rg()});dm.add(G.rb(.8,.8,.8,.08),cc[(i+2)%5],{x:MW+1.1+rg()*1.2,y:.35,z:-1.6+i*1.9,ry:rg()})}
  for(let i=0;i<Math.ceil(MW+2);i++)dm.add(G.rb(.42,1.5+rg()*.9,1.1,.04),cc[(i*2)%5],{x:-.6+i*1.02+rg()*.2,y:.9,z:-3.2-rg()*.4,rz:(rg()-.5)*.12,r:.8});
  // ベッド
  bed(dm,bx,bz,MP.lamp);const dmm=new THREE.Mesh(dm.geo({l:dm.parts[0].l}),MAT.toy);dmm.castShadow=dmm.receiveShadow=true;room.add(dmm);hide(dmm);
  const k=V.kid=nene(1);k.position.set(1.95+bx,.8,10.95+bz);V.live.add(k);k.traverse(q=>{q.castShadow=q.receiveShadow=false});
  // 出口の あな
  V.holes=[...new Map(st.map.p.map(p=>[p[0].join(),p[0]])).values()].map(MP.o?([x,y])=>[x,clamp(y,-.62,MH+.62)]:([x,y])=>[x+.5,y<0?-.62:y+.5]);
};
// まるい 道と 橋。同じ 所を 通る 道は 1回だけ かく
function free(PT,side,top,pc){const done=[],H=.48;PT.forEach((p,j)=>{const n=Math.round(p.len/.44),at=[];for(let i=0;i<=n;i++){const o=p.at(p.len*i/n);at.push([o.x,o.y,o.dx,o.dy,o.el])}
   const lr=(o,h,g=0)=>[[o[0]+o[2]*g-o[3]*h,o[1]+o[3]*g+o[2]*h],[o[0]+o[2]*g+o[3]*h,o[1]+o[3]*g-o[2]*h]];const low=(x,z,r)=>PT.some(q=>q.pts.some(v=>v[2]<.2&&Math.hypot(v[0]-x,v[1]-z)<r));
   for(let i=0;i<n;i++){const a=at[i],b=at[i+1],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;if(done.some(q=>q[2]!==j&&Math.hypot(q[0]-mx,q[1]-mz)<.34))continue;done.push([mx,mz,j]);const up=Math.max(a[4],b[4])>.2,y=.135-j*.004;
     (up?top:side).add(wedge(lr(a,H,.012),lr(b,H,-.012),y+a[4],y+b[4],up&&Math.min(a[4],b[4])>.3?.17:0),pc[(i*3+j)%4],{r:.62});
     if(up){for(const s of[0,1]){const A=[lr(a,.51)[s],lr(a,.42)[s]],B=[lr(b,.51)[s],lr(b,.42)[s]];if(s){A.reverse();B.reverse()}top.add(wedge(A,B,y+a[4]+.2,y+b[4]+.2,.07),'#d9534a',{r:.4});if(i%2===0)top.add(G.rb(.1,.26,.1,.03,1),'#ffd24a',{x:A[s][0],y:y+a[4]+.09,z:A[s][1],r:.4})}
       if(i%3===0&&a[4]>.4&&!low(a[0],a[1],1.0))for(const s of[-1,1]){const A=lr(a,.3)[s>0?0:1];top.add(G.rb(.24,a[4],.24,.04,1),s>0?'#3f78c8':'#4c9a62',{x:A[0],y:a[4]/2,z:A[1],r:.5})}}}})}
function bed(m0,ox=0,oz=0,lamp){const z=11.05,m={add(g,c,o){m0.add(g,c,{...o,x:o.x+ox,z:o.z+oz});return m}};m.add(G.rb(5.9,.5,1.75,.12),'#a8693c',{x:3.5,y:.2,z,r:.6}).add(G.rb(5.6,.34,1.6,.13),'#fbf6ea',{x:3.5,y:.5,z,r:.9}).add(G.rb(.28,1.25,1.95,.1),'#8d5330',{x:.55,y:.55,z,r:.55}).add(G.rb(.24,.85,1.9,.1),'#8d5330',{x:6.45,y:.42,z,r:.55}).add(G.rb(1.0,.26,1.25,.12),'#ffffff',{x:1.4,y:.74,z,r:.95}).add(G.rb(3.6,.34,1.72,.16),'#3f6fd0',{x:4.45,y:.66,z,r:.95}).add(G.rb(.5,.36,1.74,.15),'#fff3d6',{x:2.75,y:.67,z,r:.95});
  for(let i=0;i<9;i++)m.add(G.st(.13,.06,.02),i%3?'#ffe07a':'#ffffff',{x:3.35+(i%5)*.68+(i>4?.3:0),y:.845,z:z-.42+(i>4?.75:0),rx:-PI/2,rz:i,r:.9,e:.12});
  // まくらもとの あかり
  if(lamp){ox=lamp[0]-7.05;oz=lamp[1]-10.3}m.add(G.cy(.2,.26,.08),'#e8b34a',{x:7.05,y:.55,z:10.3,k:.4}).add(G.cy(.04,.04,.5,8),'#e8b34a',{x:7.05,y:.8,z:10.3,k:.4}).add(G.cy(.2,.36,.34),'#ffdf9a',{x:7.05,y:1.15,z:10.3,e:1.1}).add(G.rb(.8,.6,.8,.06),'#7a4a2c',{x:7.05,y:.25,z:10.3})}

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
const HGT={tsumiki:[1,1,1.2,1.35,1.55],ahiru:[1,1,1.35,1.3],taiko:[1,1,1.15,1.35],orugoru:[1,1,1.15,1.25],kaiju:[1,1,1.15,1.15],hajime:[1,1,1.1,1.2]},FSC={tsumiki:[1,1,.95,.92,1],ahiru:[1,1,.88,.9],taiko:[1,1,.94,.88],orugoru:[1,1,.94,.9],kaiju:[1,1,.94,.9],hajime:[1,1,1,.9]};
const hgt=t=>HGT[t.k]?HGT[t.k][t.rk]||1:1,fsc=t=>FSC[t.k]?FSC[t.k][t.rk]||1:1;
const heliAt=(x,y,ry,t)=>{const h=1.35+Math.sin(t*5)*.06;inst('proj','heli').put(mat(x,h,y,.18,ry,0,1.25,1.25,1.25));inst('proj','rotor').put(mat(x,h+.32,y,0,t*30,0,1.25,1.25,1.25));Q.flat(5,x,.16,y,.3,[0,0,0],.3,1)};
const toyRoot=(k,m,rk,f)=>model('toy',k,rk,f).make(m);
V.toyAnim=(root,k,t,T,dt)=>{const P=root.P;ANIM[k]&&ANIM[k](P,t,T,dt);const s=pop(t.a,.22)*.1;root.scale.set((1+s)*root.sc,(1-s*.8)*root.sc,(1+s)*root.sc)};

// わざの 間だけ 出る 大きな なかま
const insF=(k,rk)=>{const id=k+rk;V.big=V.big||{};let o=V.big[id];if(!o){o=V.big[id]=toyRoot(k,null,rk);if(o.P.ped)o.P.ped.visible=false}if(!o.parent)V.battle.add(o);return{put(x,y,z,ry,s,rx=0){o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.scale.setScalar(s);o.visible=true;o.on=1}}};
// ---------- できごと → 絵と 音
let shakeN=0;
const EV={
 place(e){const t=e.t;UIB.bark(t,'put');burst(t.x,.2,t.y,12,{v:2.2,up:1.5,s:.12,l:.45,c:CL.br,w:.8,k:1});fx(.35,(u)=>Q.flat(0,t.x,.14,t.y,.4+u*.7,CL.w,1-u,0));SE.put()},
 up(e){const t=e.t;UIB.bark(t,'up');fx(.6,u=>{for(let i=0;i<3;i++)Q.flat(0,t.x,.15+((u*1.6+i*.25)%1)*1.4,t.y,.55,CL.gd,(1-u)*.9,0)});burst(t.x,.4,t.y,16,{v:1.4,up:3.5,s:.12,l:.7,cs:[CL.y,CL.w,CL.gd],k:4});SE.up()},
 move(e){const t=e.t;burst(t.fx,.2,t.fy,9,{v:2,up:1.6,s:.12,l:.4,c:CL.br,w:.8});SE.pop()},land(e){burst(e.t.x,.2,e.t.y,10,{v:2.2,up:1.4,s:.12,l:.4,c:CL.br,w:.8});SE.put()},
 pair(e){for(const t of[e.a,e.b])burst(t.x,1,t.y,8,{v:1.4,up:2.4,s:.15,l:.7,cs:[CL.pk,CL.w],k:4});SE.up2();UIB.pair(e)},cure(){SE.bell();UIB.cure()},
 back(e){const t=e.t;burst(t.x,.5,t.y,14,{v:2,up:3,s:.15,l:.5,cs:[CL.g,CL.y,CL.w],k:4});SE.coin()},
 wake(e){burst(e.t.x,.9,e.t.y,8,{v:1.5,up:2,s:.12,l:.4,c:CL.y,k:4});SE.up()},
 atk(e){SE.atk(e.t.k)},
 spark(e){if(parts.length<420)burst(e.x,.4,e.y,2,{v:1.4,up:1.6,s:.13,l:.22,c:e.c?CL.pk:CL.y,k:4});SE.hit()},
 water(e){const t=e.t,c=Math.cos(t.ang),s=Math.sin(t.ang);for(let i=0;i<9;i++){const a=t.ang+rnd(-.36,.36),v=rnd(4.5,6.5);pt({x:t.x+c*.3,y:.65,z:t.y+s*.3,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:rnd(.2,1.2),g:3.5,dr:1.2,l:rnd(.3,.42),s:rnd(.07,.13),c:i%3?CL.b:CL.w,w:.6,k:5})}SE.water()},
 pulse(e){const c=e.c==='gold'?CL.gd:CL.o,B=e.big||0;fx(B?.5:.35,u=>{Q.flat(0,e.x,.17,e.y,e.r*(.25+.8*eOut(u)),c,(1-u)*(B?1:.8),.2);Q.flat(1,e.x,.16,e.y,e.r*eOut(u),c,(1-u)*.3,0);if(B)Q.flat(0,e.x,.2,e.y,e.r*(.1+.7*eOut(u)),CL.w,(1-u)*.8,0)});if(B>1||e.c==='gold')V.shake=Math.max(V.shake,B>1?.22:.05);e.c==='gold'?SE.quake():SE.drum()},
 punch(e){const t=e.t;if(e.big)fx(.55,u=>{const s=2.2*(u<.25?eBack(u*4):1);inst('glove','x').put(mat(e.x,.3+(1-Math.min(1,u*5))*4,e.y,PI/2,0,0,s*2.2,s*2.2,s*2.2),u<.12?.6:0,0)});else fx(.3,u=>{const k=u<.35?u/.35:1-(u-.35)/.65,x=lerp(t.x,e.x,k),z=lerp(t.y,e.y,k);inst('glove','x').put(mat(x,.62,z,0,Math.atan2(e.x-t.x,e.y-t.y),0,1.25,1.25,1.25));for(let i=1;i<7;i++)Q.bill(6,lerp(t.x,x,i/7),.62,lerp(t.y,z,i/7),.11,CL.w,.9,.8)});
   burst(e.x,.4,e.y,e.big?30:7,{v:e.big?6:3,up:2.5,s:.16,l:.35,cs:[CL.y,CL.w,CL.r],k:4});fx(.25,u=>Q.flat(0,e.x,.2,e.y,(e.big?3.4:.8)*eOut(u),CL.w,1-u,0));if(e.big)V.shake=.2;SE.punch(e.big)},
 boom(e){const r=e.r,c=e.c,L=V.lift(e.x,e.y);if(c==='dust'){burst(e.x,.2,e.y,5,{v:2,up:1.8,s:.15,l:.35,c:CL.br,w:.8});SE.hit();return}const A=c==='mizu'?[CL.b,CL.w,CL.b]:c==='star'?[CL.y,CL.w,CL.b]:[CL.o,CL.y,CL.r];fx(.3,u=>{Q.bill(1,e.x,.35+L,e.y,r*(.6+u*.9),c==='star'||c==='mizu'?CL.b:CL.o,(1-u)*.95,0);Q.bill(1,e.x,.35+L,e.y,r*(.5+u*.3),CL.w,(1-u)*(1-u),0);Q.flat(0,e.x,.18+L,e.y,r*(.3+1.1*eOut(u)),c==='star'||c==='mizu'?CL.w:CL.y,(1-u)*.9,0)});if(parts.length<430)burst(e.x,.35,e.y,c==='star'?7:9,{v:r*3.4,up:c==='mizu'?5:3,g:c==='mizu'?9:5,s:.15,l:.45,cs:A,k:c==='star'?4:c==='mizu'?5:1});if(c==='fire')burst(e.x,.4,e.y,4,{v:r*1.4,up:1.4,s:.28,l:.6,c:CL.P,w:.8,a:.5,gr:.8});V.shake=Math.max(V.shake,r>1.5?.16:.035);SE.boom(r)},
 chain(e){const p=e.pts.map(q=>[q[0]+0,q[2],q[1]]);fx(.24,u=>{for(let i=1;i<p.length;i++)Q.beam(...p[i-1],...p[i],.085*(1.2-u),RB[(i-1)%6],1-u*u)});p.slice(1).forEach((q,i)=>pt({x:q[0],y:q[1],z:q[2],s:.38,l:.25,c:RB[i%6],k:4,r:rnd(3)}));SE.ray()},
 bubble(e){SE.bub()},pop(e){if(e.all)for(let i=0;i<40;i++)pt({x:rnd(V.MW),y:.5,z:rnd(V.MH),s:rnd(.2,.5),l:rnd(.2,.5),c:pick([CL.b,CL.w,CL.pk]),k:6,gr:1,w:.2});else{fx(.22,u=>Q.bill(6,e.x,.4,e.y,e.r*(1+u*.5),CL.b,1-u,.2));burst(e.x,.4,e.y,6,{v:2.5,up:2,s:.09,l:.3,c:CL.w,k:5,w:.5})}SE.pop()},
 dance(e){const t=e.t;fx(.4,u=>Q.flat(0,t.x,.16,t.y,(e.all?V.MH*.8:V.sim.rng(t))*(.3+.7*u),CL.pk,(1-u)*.5,.1));if(Math.random()<.5)pt({x:t.x+rnd(-.5,.5),y:.8,z:t.y+rnd(-.5,.5),vy:1,s:.12,l:.7,c:CL.y,k:4});SE.bell()},
 fire(e){const t=e.t,c=Math.cos(t.ang),s=Math.sin(t.ang);for(let i=0;i<5;i++){const a=t.ang+rnd(-.27,.27),v=rnd(4.6,6.4);pt({x:t.x+c*.4,y:.8,z:t.y+s*.4,vx:Math.cos(a)*v,vz:Math.sin(a)*v,vy:-rnd(.6,1.4),dr:1.4,l:rnd(.35,.5),s:rnd(.12,.2),gr:1.3,c:pick([CL.o,CL.y,CL.r]),k:1,a:.9})}SE.flame()},
 breath(e){const t=e.t;fx(.3,u=>{const n=9;for(let i=0;i<n;i++){const k=i/n;if(k<u*1.4)Q.bill(1,lerp(t.x,e.x,k),lerp(1,.3,k),lerp(t.y,e.y,k),.18+k*.3,i%2?CL.o:CL.y,1-u,0)}});SE.dragon()},
 flame(e){const L=V.lift(e.x,e.y);for(let i=0;i<3;i++)pt({x:e.x+rnd(-.35,.35),y:.2+L,z:e.y+rnd(-.35,.35),vy:rnd(1.2,2.8),s:rnd(.2,.34),l:rnd(.3,.6),c:pick([CL.o,CL.y,CL.r]),k:1,a:.95})},
 heal(e){fx(.4,u=>Q.flat(0,e.x,.17,e.y,1.4*u,CL.g,1-u,0))},
 sleep(e){SE.sleep();fx(.4,u=>Q.beam(e.x,.5,e.y,lerp(e.x,e.t.x,u),.6,lerp(e.y,e.t.y,u),.1,CL.p,1-u))},
 call2(e){fx(.5,u=>Q.flat(0,e.x,.2,e.y,1.6*u,CL.p,1-u,.5));SE.roar()},
 die(e){const q=e.e,b=q.f.boss,n=parts.length>380?3:b?46:q.k==='iwa'?18:6;burst(e.x,q.f.fly?.6:.3,e.y,n,{v:b?5:2,up:b?5:2.2,s:b?.34:.17,l:.5,cs:[CL.p,CL.P,CL.dk],w:.85,k:5});burst(e.x,.4,e.y,b?40:parts.length>380?1:3,{v:b?6:2.4,up:3.4,s:.15,l:.55,cs:[CL.y,CL.w],k:4});if(b){V.shake=.35;V.slowmo=1.1;fx(.7,u=>{Q.bill(1,e.x,.6,e.y,4*u,CL.w,1-u,0);Q.flat(0,e.x,.2,e.y,6*eOut(u),CL.y,1-u,0)});SE.bossdie()}else SE.die(V.sim?V.sim.combo:1);if(e.c){const p=V.px(e.x,.5,e.y);for(let i=0;i<Math.min(8,Math.ceil(e.c/2));i++)V.fly.push({t:-i*.04,x:p[0]+rnd(-14,14),y:p[1]+rnd(-14,14),v:Math.ceil(e.c/Math.min(8,Math.ceil(e.c/2)))})}},
 leak(e){V.shake=.18;burst(e.x,.7,e.y,14,{v:2,up:2.5,s:.2,l:.6,c:CL.P,w:.9,k:5});SE.leak();V.red=.5;UIB.leak(e.v)},
 wave(e){SE.wave(e.boss);UIB.wave(e)},call(){SE.up()},
 super(e){const t=e.t;V.shake=.08;fx(.6,u=>{Q.add(2,t.x,2.2,t.y,0,2.4,0,.5*(1-u),0,0,...RB[2],1-u,.1);Q.flat(0,t.x,.18,t.y,2.6*eOut(u),CL.y,1-u,0);Q.flat(0,t.x,.18,t.y,1.6*eOut(u),CL.w,1-u,0)});burst(t.x,.5,t.y,22,{v:3,up:4,s:.17,l:.7,cs:RB,k:4});SE.super(t.rk);UIB.cut(t)},
 wash(e){const L=e.w?2:1;fx(1.1,u=>{const z=V.MH+1-u*(V.MH+3);for(let j=0;j<L;j++)for(let i=0,n=Math.ceil(V.MW*2);i<n;i++){const x=i*(V.MW+.35)/(n-1)-.15;Q.add(5,x,.35+j*.35+Math.sin(i+u*20)*.1,z+j*.7+Math.sin(i*1.7)*.25,.42,0,0,0,.42,.1,...(i%3?CL.b:CL.w),.85,.7);if(!j)Q.flat(1,x,.18,z+.7,.7,CL.b,.55,.3)}if(e.w){const y=.6+Math.sin(PI*clamp(u*1.15))*2.2;insF('ahiru',3).put(V.MW/2,y,z-.4,PI,1.9,Math.cos(PI*clamp(u*1.15))*-.7)}});SE.wash()},
 // フェニックス：大きな 火の 鳥に なって 部屋を 横切る
 tobu(e){fx(1.9,u=>{const x=V.MW/2+Math.sin(u*5+.5)*V.MW*.3,z=-2.5+u*(V.MH+4),y=2+Math.sin(PI*u)*.8;insF('kaiju',3).put(x,y,z,Math.cos(u*5)*.5,2.1,.3);for(let i=0;i<3;i++)pt({x:x+rnd(-1,1),y:y+rnd(-.2,.6),z:z-rnd(.2,1),vy:-.6,s:rnd(.3,.6),l:rnd(.4,.8),c:pick([CL.o,CL.r,CL.y]),k:1,a:.95});Q.flat(1,x,.16,z,1.6,CL.o,.5*Math.sin(PI*u),0)});SE.dragon()},
 jet(e){const t=e.t,c=Math.cos(t.ang),q=Math.sin(t.ang);burst(t.x-c*.3,.7,t.y-q*.3,8,{v:2.4,up:1.2,s:.2,l:.35,cs:[CL.o,CL.y,CL.w],k:1});if(gate('jet',140))SE.punch(0)},
 kaminari(e){fx(.3,u=>{let x=e.x+.5,z=e.y-.6,y=5;for(let i=0;i<6;i++){const k=(i+1)/6,X=i>4?e.x:e.x+(i%2?.34:-.34)*(1-k),Y=5*(1-k)+.2,Z=e.y-.6*(1-k);Q.beam(x,y,z,X,Y,Z,.17*(1-u),i%2?CL.y:CL.w,1-u*u);x=X;y=Y;z=Z}Q.bill(4,e.x,.5,e.y,1.5*(1-u*.4),CL.y,1-u,0);Q.flat(0,e.x,.18,e.y,1.3*eOut(u),CL.w,1-u,0)});V.shake=Math.max(V.shake,.05);if(gate('kmn',90))SE.quake()},
 // ツミキング：つみきが ぐるぐる 集まって、大きな おしろが ふってくる
 oukan(e){const t=e.t;fx(2.7,u=>{for(let i=0;i<22;i++){const a=i*.9+u*9,R=(4.4*(1-u*.8))*(.5+.5*((i*7)%5)/4),h=2.2+u*2.6+Math.sin(i*2+u*6)*.5;const cx=V.MW/2,cz=V.MH/2-.4;inst('proj','block').put(mat(cx+Math.cos(a)*R,h,cz+Math.sin(a)*R,a,a*1.3,0,1.8,1.8,1.8));if(i%4===0)Q.bill(4,cx+Math.cos(a)*R,h,cz+Math.sin(a)*R,.35,RB[i%6],.9,0)}Q.bill(1,V.MW/2,3+u*2,V.MH/2-.4,1+u*3,CL.y,u*.6,0)})},
 oshiro(){fx(1.3,u=>{const y=u<.18?6*(1-u/.18):0,s=3.1*(u>.8?(1-u)*5:1),q=u>.18&&u<.4?1+Math.sin((u-.18)/.22*PI)*.14:1;inst('proj','shiro').put(mat(V.MW/2,.15+y,V.MH/2-.2,0,0,0,s*q,s/q,s*q))});setTimeout(()=>{if(mode!=='battle')return;V.shake=.42;for(let i=0;i<4;i++)burst(V.MW/2-2.5+i*1.7,.4,V.MH/2-2+i,18,{v:6,up:5,s:.24,l:.8,cs:RB,k:4});fx(.8,u=>{const x=V.MW/2,z=V.MH/2-.2;Q.flat(0,x,.2,z,8*eOut(u),CL.y,1-u,0);Q.flat(0,x,.21,z,5.5*eOut(u),CL.w,1-u,0)});SE.bossdie()},230)},
 boost(){V.tint=[CL.pk,8]},stop(){V.tint=[CL.b,5];SE.stop()},night(){V.tint=[CL.p,3.6]},
 fly(e){fx(2.6,u=>{const m=inst('proj','dragonfly');const z=V.MH+2-u*(V.MH+5);m.put(mat(V.MW/2+Math.sin(u*6)*1.4,3.2,z,0,PI,Math.sin(u*6)*.3,2.3,2.3,2.3))});SE.dragon()},
 over(){},
 revive(e){burst(e.x,.4,e.y,14,{v:2,up:3,s:.17,l:.5,cs:[CL.g,CL.w],k:4});fx(.5,u=>Q.flat(0,e.x,.2,e.y,.3+u,CL.g,1-u,0));SE.sleep()},
 rage(e){burst(e.x,.6,e.y,8,{v:1.5,up:2.5,s:.18,l:.5,c:CL.r,k:1});if(gate('rage',200))SE.no()},
 warp(e){burst(e.x,.4,e.y,6,{v:1,up:1.5,s:.17,l:.5,c:CL.b,w:.5,k:5});burst(e.X,.4,e.Y,6,{v:1,up:1.5,s:.17,l:.5,c:CL.w,k:4})},
 dig(e){burst(e.x,.2,e.y,8,{v:1.8,up:2.2,g:6,s:.12,l:.45,c:CL.br,w:.9,k:5});if(gate('dig',160))au.noise({d:.12,f:500,v:.1,q:.6})},
 cheer(e){fx(.35,u=>Q.flat(0,e.x,.17,e.y,1.6*u,CL.o,(1-u)*.7,.1))},
 num(e){V.num.push({t:0,x:e.x,z:e.y,s:String(e.n),z0:e.n===6?34:22,c:e.n===6?'#ffd53a':'#ffffff'});if(e.n<6)SE.hit()},
 magnet(e){const t=e.t,r=e.r;fx(e.all?1:.45,u=>{const k=(u*(e.all?3:1.5))%1;for(let i=0;i<3;i++){const q=1-((k+i/3)%1);Q.flat(0,t.x,.17+i*.01,t.y,r*q,i%2?CL.b:CL.r,(1-u)*.8,.2)}});SE.bub()},
 gun(e){fx(.07,u=>Q.beam(e.x,1.2,e.y,e.X,.35,e.Y,.05,CL.y,1));if(parts.length<420)burst(e.X,.35,e.Y,2,{v:1.8,up:1.6,s:.13,l:.2,cs:[CL.y,CL.o],k:4});if(gate('gun',85))au.noise({d:.04,f:1900,v:.09,q:.8})},
 candy(e){fx(.7,u=>inst('proj','candy').put(mat(e.x,.4+Math.sin(PI*u)*.9,e.y,0,u*9,u*6,1.5,1.5,1.5)));burst(e.x,.4,e.y,8,{v:2,up:2.4,s:.15,l:.45,cs:[CL.pk,CL.w,CL.y],k:4});SE.up2()},
 hammer(e){const B=e.big;if(B)fx(.42,u=>inst('proj','ham').put(mat(e.x+.1,.9,e.y+1.1,-1.2+Math.min(1,u*3)*-.35,0,0,1.9,1.9,1.9)));fx(.35,u=>{Q.flat(0,e.x,.18,e.y,(B?2.4:1.2)*eOut(u),CL.y,1-u,0);Q.bill(4,e.x,.4,e.y,(B?1.8:1)*(1-u*.4),CL.w,1-u,0)});burst(e.x,.2,e.y,B?20:9,{v:B?5:3,up:2.5,s:.17,l:.4,cs:[CL.br,CL.y],w:.6});V.shake=Math.max(V.shake,B?.2:.06);SE.punch(1)},
 snow(e){fx(.5,u=>{Q.flat(1,e.x,.17,e.y,e.r*(.7+.5*u),CL.b,(1-u)*.8,.2);Q.flat(0,e.x,.18,e.y,e.r*eOut(u),CL.w,1-u,0)});for(let i=0;i<12;i++)pt({x:e.x+rnd(-e.r,e.r),y:rnd(.5,1.8),z:e.y+rnd(-e.r,e.r)*.7,vy:-1,s:.12,l:.7,c:pick([CL.w,CL.b]),k:4,vr:3});if(e.t)fx(.2,u=>Q.beam(e.t.x,1.2,e.t.y,lerp(e.t.x,e.x,Math.min(1,u*2)),.4,lerp(e.t.y,e.y,Math.min(1,u*2)),.12,CL.b,1-u));SE.bell()},
 blizzard(){V.tint=[CL.b,4.6];fx(4.4,u=>{for(let i=0;i<5;i++)pt({x:rnd(-1,V.MW+1),y:rnd(1,3.5),z:rnd(-1,V.MH),vx:-5,vy:-1.5,vz:2,dr:.1,s:rnd(.08,.2),l:.7,c:pick([CL.w,CL.b]),k:4,vr:4})});SE.wash()},
 sword(e){const t=e.t;fx(1.15,u=>{const k=u<.55?smooth(u/.55)*.25:.25+eIn((u-.55)/.2)*1.45;const x=V.MW/2,z=V.MH;inst('proj','sword').put(mat(x,.6,z+1.4,-Math.min(1.7,k),0,0,1.9,2.5*(z+1)/11,1.9),u<.2?1-u*5:0);if(u>.7)Q.beam(x,.6,z+1,x,.6,-1,2.6*(1-(u-.7)*3),CL.b,1)});setTimeout(()=>{V.shake=.35;SE.quake()},780);SE.dragon()},
 love(e){fx(e.big?1:.45,u=>{Q.flat(0,e.x,.17,e.y,e.r*eOut(u),CL.pk,1-u,.1);if(e.big)Q.flat(1,e.x,.16,e.y,e.r*eOut(u),CL.y,(1-u)*.6,0)});burst(e.x,1,e.y,e.big?40:4,{v:e.big?5:1.5,up:2.5,s:.15,l:.8,cs:[CL.pk,CL.w,CL.y],k:4});SE.bell()}
};
// ---------- 1まい かく
let _lastT=0;
V.draw=(sim,dt,o={})=>{if(window.__quiet){sim.ev.length=0;return}V.sim=sim;V.T+=dt;const T=V.T,C=V.cam;
  for(const e of sim.ev)EV[e.k]&&EV[e.k](e);sim.ev.length=0;
  // ゆれ
  if(V.shake>0){V.shake=Math.max(0,V.shake-dt*.7);C.position.copy(V.base);C.position.x+=Math.sin(T*71)*V.shake;C.position.z+=Math.cos(T*83)*V.shake}else C.position.copy(V.base);C.updateMatrixWorld();if(!window.__nogl){if(Bg.dirty){const z={...V.zm};if(z.z>1)V.zoom(1);Bg.bake();if(z.z>1)V.zoom(z.z,z.x,z.y)}
   // 広げて いる 時：指が 動いて いる 間は 元の 絵を のばし、止まったら 細かく かき直す
   if(V.zt>0)V.zt-=dt;const zb=V.zm.z>1&&V.zt<=0;if(zb&&Bz.dirty)Bz.bake();Bg.m.visible=!zb;Bz.m.visible=zb;if(zb)Bz.shake(V.shake>0);else if(V.zm.z===1)Bg.shake(V.shake>0);else Bg.shake(0)}
  if(V.kid){V.kid.scale.setScalar(1.25+Math.sin(T*1.6)*.02);V.kid.rotation.z=Math.sin(T*.8)*.03}
  // 出口の あな
  for(const[x,z]of V.holes){Q.flat(5,x,.16,z,.62,[.05,.02,.12],1,1);for(let i=0;i<3;i++)Q.flat(0,x,.17+i*.01,z,.62*(1-((T*.5+i/3)%1)*.8),CL.p,.8*((T*.5+i/3)%1),.3);if(Math.random()<dt*7)pt({x:x+rnd(-.4,.4),y:.2,z:z+rnd(-.2,.3),vy:rnd(.4,1),s:.14,l:.9,c:CL.P,w:.8,k:1,fi:1})}
  for(const[x,y,dx,dy]of V.flow){const u=(T*1.8+x*.7+y*.7)%1,k=(u-.5)*.5,a=Math.sin(PI*u);for(const s of[-1,1])Q.add(1,x+dx*k-dy*s*.2,.15,y+dy*k+dx*s*.2,dx*.2,0,dy*.2,-dy*.05,0,dx*.05,1,1,1,a*.8,.5)}
  // てき
  const frz=sim.stopT>0?1:0;for(const e of sim.E){if(e.d<-.05)continue;if(e.hid){if(e.ug){Q.flat(7,e.x,.16,e.y,.34,CL.br,.95,1);if(Math.random()<dt*14)pt({x:e.x+rnd(-.2,.2),y:.2,z:e.y,vx:rnd(-.6,.6),vy:rnd(1,2),g:6,s:.09,l:.5,c:CL.br,w:.9,k:5})}continue}const f=e.f,wob=e.stun>0||frz?0:1,t=e.age*(f.boss?2.4:4+e.sp*3);const el=e.el||0,hop=el+(f.fly?.18+Math.sin(e.age*3)*.08:Math.abs(Math.sin(t))*(f.boss?.05:.11)*wob),sq=1+Math.sin(t*2)*.08*wob;const born=clamp((e.d+.1)*2.4),s=born*(f.boss?1.15:1.12)*V.cs;const hx=e.hit>0?1:0;const ry=Math.atan2(e.dx,e.dy)*.75;const rl=e.k==='hayate'?0:Math.sin(t)*.09*wob;
    inst('foe',e.k).put(mat(e.x,.13+hop,e.y,(e.kb>0?-.5:0)-.38,ry,rl,s*sq,s*(2-sq),s*sq),hx*e.hit*6,frz||e.ice>0?.7:e.stun>0&&!e.bub?.4:e.slowT>0?.22:0);if(e.rg&&Math.random()<dt*6)pt({x:e.x,y:.7,z:e.y,vy:1.2,s:.16,l:.4,c:CL.r,k:1});
    if(e.sh>0)Q.bill(6,e.x,(f.boss?.95:.36)+hop,e.y,f.boss?1.25:.46+Math.sin(T*5+e.id)*.02,CL.b,.8,.2);if(e.ch>0&&Math.random()<dt*3)pt({x:e.x+rnd(-.2,.2),y:.6,z:e.y,vy:1.2,s:.12,l:.45,c:CL.o,k:4});
    if(e.bub>0){e.bub-=dt;Q.bill(6,e.x,.45+el+Math.sin(e.age*4)*.06,e.y,e.r*1.7+.1,CL.b,.95,.25)}
    if(e.burnT>0&&Math.random()<dt*7)pt({x:e.x+rnd(-.2,.2),y:.4,z:e.y+.1,vy:1.4,s:.15,l:.35,c:pick([CL.o,CL.y]),k:1});
    if(f.coin&&Math.random()<dt*9)pt({x:e.x+rnd(-.3,.3),y:rnd(.2,.8),z:e.y,s:.12,l:.4,c:CL.y,k:4});
    shade(e.x,e.y,e.r*(f.boss?1.9:f.fly?1.5:1.7)*born*V.cs,f.fly?.5:.72,el?.15+el:.137)}
  // とぶ もの
  for(const p of sim.P){const a=PI/2-(p.ang||0),el=p.el||0;if(p.k==='none')continue;if(p.k==='car'){const n=(p.n||0)%3;inst('proj',n?'car'+n:'car').put(mat(p.x,.14+el,p.y,0,a,0,1,1,1));if(Math.random()<dt*20)pt({x:p.x,y:.25+el,z:p.y,s:.13,l:.3,c:CL.w,w:.6,a:.6,k:1,gr:.7})}
    else if(p.k==='top'){const s=p.n?1.7:1.05;inst('proj','top').put(mat(p.x,.14+el,p.y,Math.sin(T*5+p.t)*.1,T*22,Math.cos(T*5)*.1,s,s,s));Q.flat(0,p.x,.16+el,p.y,p.wid*1.1,CL.w,.35+.2*Math.sin(T*30),0)}
    else if(p.k==='train'){inst('proj',p.n?'wagon':'train').put(mat(p.x,.14+el+Math.abs(Math.sin(T*18+p.n))*.03,p.y,0,a,0,1.25,1.25,1.25));if(!p.n&&Math.random()<dt*34)pt({x:p.x,y:1.05+el,z:p.y,vy:1,s:.2,l:.7,c:CL.w,w:.8,a:.75,gr:1.2,k:5})}
    else if(p.k==='bigmarble'){inst('proj','bigmarble').put(mat(p.x,.75+el,p.y,-p.t*7,a,0,1,1,1).multiply(new THREE.Matrix4().makeTranslation(0,-.62,0)));}
    else if(p.k==='marble')inst('proj','marble').put(mat(p.x,.34,p.y,p.t*20,a,0,1,1,1)),Q.beam(p.x-Math.cos(p.ang)*.9,.34,p.y-Math.sin(p.ang)*.9,p.x,.34,p.y,.12,CL.b,.7);
    else if(p.k==='ball'){const s=p.big?1.9:1;inst('proj','ball').put(mat(p.x,p.big?.5:.55,p.y,0,p.t*9,0,s,s,s));if(p.own&&!p.big)Q.beam(p.own.x,.75,p.own.y,p.x,.55,p.y,.028,CL.w,.9);else if(p.own)Q.beam(p.own.x,.8,p.own.y,p.x,.5,p.y,.04,CL.y,.9)}
    else if(p.k==='block')inst('proj','block').put(mat(p.x,p.z,p.y,p.t*9,p.t*7,0,p.vz?1.7:1,p.vz?1.7:1,p.vz?1.7:1));
    else if(p.k==='plane'){inst('proj','plane').put(mat(p.x,p.z,p.y,0,a,Math.sin(p.t*9)*.4,1.1,1.1,1.1));Q.beam(p.x-Math.cos(p.ang)*.5,p.z,p.y-Math.sin(p.ang)*.5,p.x,p.z,p.y,.04,CL.w,.5)}
    else if(p.k==='rocket'){const l=p.l0||1,rem=Math.hypot(p.tx-p.x,p.ty-p.y),dz=Math.cos(PI*clamp(1-rem/l))*p.arc*PI/l;inst('proj','rocket').put(mat(p.x,p.z,p.y,-Math.atan(dz),a,0,1,1,1));pt({x:p.x,y:p.z,z:p.y,s:.14,l:.3,c:Math.random()<.5?CL.o:CL.y,k:1});if(Math.random()<.4)pt({x:p.x,y:p.z,z:p.y,s:.16,l:.6,c:CL.w,w:.6,a:.5,k:1,gr:.8})}
    else if(p.k==='bubble'){const s=.36+Math.min(.2,p.t*.3);Q.bill(6,p.x,p.z,p.y,s,CL.b,1,.25)}
    else if(p.k==='note')inst('proj','note').put(mat(p.x,p.z,p.y,0,Math.sin(p.t*8)*.5,Math.sin(p.t*10)*.3,1.3,1.3,1.3));
    else if(p.k==='paint'){const c=RB[p.c],a=Math.min(1,p.t*6,(p.life-p.t)*2);Q.flat(7,p.x,.15+V.lift(p.x,p.y),p.y,p.wid*1.12*eBack(p.t*4),c,a*.85,1)}
    else if(p.k==='dice')inst('proj','dice').put(mat(p.x,p.z,p.y,p.t*11,p.t*7,p.t*5,p.vz?1.9:1.1,p.vz?1.9:1.1,p.vz?1.9:1.1));
    else if(p.k==='doll'){const s=p.s||1;inst('proj','doll').put(mat(p.x,p.z,p.y,p.t*9,a,0,s,s,s))}
    else if(p.k==='yoyo'){inst('proj','yoyo').put(mat(p.x,.5,p.y,p.t*20,p.t*3,0,1.8,1.8,1.8));Q.beam(p.own.x,.6,p.own.y,p.x,.5,p.y,.035,CL.w,.9)}
    else if(p.k==='tama'){const s=p.vz?1.5:1;inst('proj','tama').put(mat(p.x,p.z,p.y,p.t*8,a,0,s,s,s));if(parts.length<420&&Math.random()<.5)pt({x:p.x,y:p.z,z:p.y,s:.15,l:.35,c:CL.w,w:.5,a:.5,k:1,gr:.6})}
    else if(p.k==='heitai')inst('proj','heitai').put(mat(p.x,.13+el+Math.abs(Math.sin(p.t*11+p.n))*.09,p.y,0,a,Math.sin(p.t*11+p.n)*.13,.95,.95,.95));
    else if(p.k==='mizu'){inst('proj','mizu').put(mat(p.x,p.z,p.y,p.t*5,a,0,1.2,1.2,1.2));if(parts.length<420)pt({x:p.x,y:p.z,z:p.y,s:.09,l:.3,c:CL.b,w:.5,k:5})}
    else if(p.k==='hane'){inst('proj','hane').put(mat(p.x,p.z,p.y,0,a,Math.sin(p.t*14)*.5,1.2,1.2,1.2));Q.beam(p.x-Math.cos(p.ang)*.45,p.z,p.y-Math.sin(p.ang)*.45,p.x,p.z,p.y,.05,CL.w,.5)}
    else if(p.k==='hpunch'){const s=p.big?1.9:1.3;inst('proj','hpunch').put(mat(p.x,.6,p.y,0,a,0,s,s,s));pt({x:p.x-Math.cos(p.ang)*.5,y:.6,z:p.y-Math.sin(p.ang)*.5,s:.26,l:.3,c:pick([CL.o,CL.y,CL.r]),k:1})}
    else if(p.k==='heli')heliAt(p.x,p.y,PI/2-p.ang,p.t);
    else if(p.k==='fist'){inst('proj','fist').put(mat(p.x,.6,p.y,0,a,p.t*12,p.big?2:1.35,p.big?2:1.35,p.big?2:1.35));for(let i=0;i<2;i++)pt({x:p.x-Math.cos(p.ang)*.5,y:.6,z:p.y-Math.sin(p.ang)*.5,vx:rnd(-.5,.5),vz:rnd(-.5,.5),s:.26,l:.3,c:pick([CL.o,CL.y]),k:1})}
    else if(p.k==='magic'){Q.bill(4,p.x,p.z,p.y,.4,CL.pk,1,0,p.t*9);pt({x:p.x,y:p.z,z:p.y,s:.13,l:.4,c:pick(RB),k:4})}
    else if(p.k==='hosi'){inst('proj','hosi').put(mat(p.x,p.z,p.y,p.t*6,p.t*8,0,1.2,1.2,1.2));Q.beam(p.x+.25,p.z+1.8,p.y-.5,p.x,p.z,p.y,.13,CL.y,.85);Q.flat(0,p.x,.16,p.y,.3+p.z*.08,CL.y,.6,0)}}
  // おもちゃ
  for(const v of V.toys.values())v.on=false;
  for(const t of sim.T){let v=V.toys.get(t.id);if(!v){const root=toyRoot(t.k,null,t.rk);root.position.set(t.x,.08,t.y);root.sc=1;V.battle.add(root);v={root,ry:0,t,born:t.m?1:0};V.toys.set(t.id,v)}v.on=true;v.born+=dt;const root=v.root;const slp=t.sleep>0;let want=t.a<1.6||t.beam?PI/2-t.ang:0;if(t.m&&t.rk>1){want=clamp(Math.atan2(Math.sin(want),Math.cos(want)),-1.05,1.05)}let d=want-v.ry;d=Math.atan2(Math.sin(d),Math.cos(d));v.ry+=d*Math.min(1,dt*14);root.rotation.y=v.ry;root.sc=V.cs*(1.22+t.up*(t.m?.05:.07))*fsc(t)*(v.born<.3?eBack(v.born/.3):1);
    if(v.slp!==slp){v.slp=slp;root.traverse(q=>{if(q.isMesh)q.material=slp?MAT.dim:MAT.toy})}
    if(!slp)V.toyAnim(root,t.k,t,T+t.id,dt);let y=.08;shade(t.mv>0?root.position.x:t.x,t.mv>0?root.position.z:t.y,.78,.75);if(t.k==='king'&&t.a<.32)y+=Math.sin(PI*t.a/.32)*(t.sa>0||V.kingBig>0?1.4:.55);if(t.k==='dragon'&&t.sa>0)y+=.3;if(t.mv>0){const u=1-t.mv/t.mv0,k=smooth(u);root.position.x=lerp(t.fx,t.x,k);root.position.z=lerp(t.fy,t.y,k);y+=Math.sin(PI*u)*1.3;v.mv=1}else if(v.mv){v.mv=0;root.position.x=t.x;root.position.z=t.y;EV.land({t})}root.position.y=y;if(t.mv>0)continue;
    if(t.m){const r=.1+.03*Math.sin(T*2.2);Q.flat(1,t.x,.135,t.y,AURA*1.12,CL.gd,o.aura?.42:.2+r*.4,0);Q.flat(3,t.x,.14,t.y,AURA,CL.gd,o.aura?.9:.3,0);for(let i=0;i<3;i++){const a=T*.9+i*TAU/3;Q.flat(0,t.x+Math.cos(a)*.62,.18,t.y+Math.sin(a)*.62,.09,CL.y,.95,.6)}}
    else if(t.au&&Math.random()<dt*2.2)pt({x:t.x+rnd(-.35,.35),y:.25,z:t.y+rnd(-.2,.35),vy:1.3,s:.11,l:.7,c:CL.gd,k:4});
    const R=t.rk;if(R>=2)Q.flat(0,t.x,.17,t.y,.56+Math.sin(T*3)*.02,R>2?RB[(T*3|0)%6]:CL.gd,.75,0);if(R>2&&Math.random()<dt*5)pt({x:t.x+rnd(-.5,.5),y:rnd(.2,1.2),z:t.y+rnd(-.3,.4),vy:.5,s:.13,l:.6,c:pick(RB),k:4});
    for(let i=0;i<t.up;i++)Q.flat(0,t.x,.18+i*.02,t.y,.48+i*.055,i>2?CL.o:CL.y,.9,.3);
    if(t.bf&&Math.random()<dt*4)pt({x:t.x+rnd(-.4,.4),y:.9,z:t.y,vy:1,s:.1,l:.5,c:CL.pk,k:4});
    if(t.sup>=1&&!slp){Q.flat(1,t.x,.17,t.y,.9,CL.y,.5+.3*Math.sin(T*8),0);if(Math.random()<dt*8)pt({x:t.x+rnd(-.4,.4),y:.2,z:t.y+rnd(-.4,.4),vy:2,s:.12,l:.6,c:CL.y,k:4})}
    if(t.beam){const b=t.beam,c=Math.cos(b.a),s=Math.sin(b.a),x=t.x+c*.25,z=t.y+s*.25,X=t.x+c*b.l,Z=t.y+s*b.l;Q.beam(x,.92,z,X,.3,Z,b.w*1.5*(1+.15*Math.sin(T*50)),b.big?RB[(T*20|0)%6]:CL.r,1);Q.bill(4,x,.92,z,.5,CL.w,1,0,T*4);Q.bill(1,X,.3,Z,.5,CL.o,.9,0);if(b.big)V.shake=Math.max(V.shake,.03);SE.beam()}
    if(t.k==='yoyo'&&t.sp1>.05)for(let i=0;i<1+(t.up>0);i++){const a=t.ph+i*PI,R=sim.rng(t)*.8*t.sp1,x=t.x+Math.cos(a)*R,z=t.y+Math.sin(a)*R;inst('proj','yoyo').put(mat(x,.45,z,T*20,-a,0,1.25,1.25,1.25));Q.beam(t.x+.2,.7,t.y,x,.45,z,.025,CL.w,.9)}
    if(t.k==='heli'&&t.hx!==undefined&&!slp)heliAt(t.hx,t.hy,PI/2-(t.ha||-PI/2),T+t.id);
    if(t.k==='orugoru'&&!slp)Q.flat(1,t.x,.15,t.y,sim.rng(t),CL.pk,.13+.04*Math.sin(T*2),0);
    if(t.k==='mokkin'&&!slp)Q.flat(0,t.x,.15,t.y,sim.rng(t)*((T*.6)%1),CL.pk,.4*(1-(T*.6)%1),0)}
  for(const[a,b]of sim.links){if(a.mv>0||b.mv>0)continue;const u=(T*.7)%1;Q.beam(a.x,.5,a.y,b.x,.5,b.y,.05,CL.pk,.55+.2*Math.sin(T*4));Q.bill(4,lerp(a.x,b.x,u),.55,lerp(a.y,b.y,u),.2,CL.w,.9*Math.sin(PI*u),0)}
  for(const[id,v]of V.toys)if(!v.on){V.battle.remove(v.root);V.toys.delete(id)}
  // おく 時の しるしと はんい
  if(o.pads)for(const i of o.pads){const[x,z]=V.pads[i];Q.flat(1,x,.13,z,.8,CL.gd,.42+.16*Math.sin(T*6),0);Q.flat(0,x,.15,z,.47+.05*Math.sin(T*6),CL.y,1,.8)}
  if(o.range){const[x,z,r,k]=o.range;Q.flat(3,x,.2,z,Math.min(r,14),k===0?CL.r:CL.w,1,1)}
  V.ghost(o.ghost);
  for(let i=fxs.length;i--;){const f=fxs[i];f.t+=dt;const u=Math.min(1,f.t/f.l);f.f(u);if(u>=1)fxs.splice(i,1)}
  if(V.tint){V.tint[1]-=dt;if(V.tint[1]<=0)V.tint=null;else for(let i=0;i<2;i++)Q.flat(1,V.MW/2,.14+i*.01,V.MH/2,V.MH*.9,V.tint[0],Math.min(1,V.tint[1])*.13,0)}
  for(const k in V.big){const o=V.big[k];o.visible=!!o.on;o.on=0}partsDraw(dt);Q.end();for(const k in insts)insts[k].end();
  if(window.__nogl)return;V.R.render(V.battle,C);V.over(sim,dt,o)};
V.ghost=g=>{if(!g){if(V.gh)V.gh.visible=false;return}if(!V.gh||V.gh.k!==g.k){if(V.gh)V.battle.remove(V.gh);V.gh=toyRoot(g.k,MAT.ghost,S.toys[g.k]&&S.toys[g.k].rk);V.gh.k=g.k;V.battle.add(V.gh)}V.gh.sc=1.2*V.cs;V.gh.visible=true;V.gh.position.set(g.x,.1+Math.abs(Math.sin(V.T*5))*.08,g.y);V.toyAnim(V.gh,g.k,{a:9,sa:0,sup:0},V.T,0)};
// ---------- 上に かさねる 平らな 絵（体力・数字・コイン）
const F1=s=>`${s}px Pop,Body,sans-serif`;
const otx=(g,s,x,y,z,c,o='#2a1850',w)=>{g.font=F1(z);g.lineWidth=w||z*.24;g.strokeStyle=o;g.lineJoin='round';g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)};
const drawCoin=(g,x,y,r,sq=1)=>{g.fillStyle='#b8741a';g.beginPath();g.ellipse(x,y+1.2,r*sq,r,0,0,TAU);g.fill();g.fillStyle='#ffcf3a';g.beginPath();g.ellipse(x,y,r*sq,r,0,0,TAU);g.fill();g.fillStyle='#fff3a8';g.beginPath();g.ellipse(x-r*.18*sq,y-r*.18,r*.5*sq,r*.5,0,0,TAU);g.fill()};
// ---------- ダメージの 数字：当たった てきの 上に ぴょこっと。
// 1ひきに つき .3びょうに 1つまで（続けて 当たる 分は 足して 出す）。ほかの 数字と 重なる 時は 場所を ずらし、あきが なければ 次まで ためる
const DMS=[{z:16,c:'#ffffff',o:'#2a1850',w:4,l:.62},{z:20,c:'#ffd93a',o:'#5a2a08',w:5,l:.75},{z:24,c:'#fff36a',o:'#c81e3c',w:7,l:.95},{z:13,c:'#ffb25a',o:'#4a1a10',w:3.5,l:.5}],DMG='0123456789.万';
const dmAt=k=>{const D=DMS[k];if(D.im)return D;const r=Math.max(2,V.ovd)*1.15,m=document.createElement('canvas').getContext('2d');m.font=F1(D.z);D.gw={};let x=0;for(const c of DMG){const w=m.measureText(c).width;D.gw[c]=[x,w];x+=w+D.w*2+2}const c=document.createElement('canvas');c.width=Math.ceil(x*r);c.height=Math.ceil((D.z*1.3+D.w*2)*r);const g=c.getContext('2d');g.scale(r,r);g.textBaseline='middle';for(const q of DMG){g.textAlign='left';otx(g,q,D.gw[q][0]+D.w,c.height/r/2,D.z,D.c,D.o,D.w)}D.r=r;D.h=c.height/r;D.im=c;return D};
const dmText=v=>v<9999.5?String(Math.max(1,Math.round(v))):(v<99950?Math.round(v/1000)/10:Math.round(v/1e4))+'万';
const DMO=[[0,0],[0,-17],[-22,-7],[22,-7],[-13,-25],[13,-25],[-34,2],[34,2]];
const dmPut=(e,k)=>{const D=dmAt(k),s=dmText(e.dn[k]),L=V.dm,b=e.f.boss,big=k===1||k===2;if(L.length>=(k===2?11:k===1?10:k===3?6:9))return false;let w=0;for(const c of s)w+=D.gw[c][1];const p=V.px(e.x,(b?1.9:e.k==='iwa'||e.k==='donyo'?1.25:.95)+(e.el||0),e.y),h=D.z*.98,X=clamp(p[0],w/2+6,V.W-w/2-6),Y=Math.max(V.box[1]+12,p[1]-(b?15:9)-(k===2?5:0));
  const hit=(x,y)=>L.filter(q=>Math.abs(q.x-x)<(q.w+w)/2+6&&Math.abs(q.y-y)<(q.h+h)/2+2);let at=null;for(const[a,c]of DMO){const x=clamp(X+a,w/2+6,V.W-w/2-6),y=Math.max(V.box[1]+12,Y+c);if(!hit(x,y).length){at=[x,y];break}}
  if(!at){if(!big)return false;const H=hit(X,Y);if(H.some(q=>q.k===2||q.k>=k&&q.k<3))return false;for(const q of H)L.splice(L.indexOf(q),1);at=[X,Y]}
  L.push({x:at[0],y:at[1],w,h,k,s,t:0});e.dn[k]=0;return true};
V.dmg=(sim,dt,g)=>{V.dT=(V.dT||0)+dt;const n=V.dT,Q=sim.hl;let w=0;for(const e of Q){const d=e.dn;e.da=(e.da||0)+dt;let ok=1;if(e.dead||n-(e.dt0||-9)>=.3){let p=0;for(const k of[2,1,0])if(d[k]>0&&dmPut(e,k))p=1;if(d[3]>0&&(d[3]>=.5&&n-(e.dt0||-9)>.5||e.dead)&&!p&&dmPut(e,3))p=1;if(p){e.dt0=n;e.da=0}}
    if(!(d[0]||d[1]||d[2]||d[3])||e.gone||e.dead&&e.da>.25||e.da>.6)ok=0;if(ok)Q[w++]=e;else{e.dq=0;e.da=0;d[0]=d[1]=d[2]=d[3]=0}}Q.length=w;
  w=0;for(const q of V.dm){q.t+=dt;const D=DMS[q.k];if(q.t>D.l)continue;V.dm[w++]=q;const t=q.t,s=t<.09?.35+t/.09*.95:t<.18?1.3-(t-.09)/.09*.3:1,y=q.y+Math.max(0,1-t/.14)*13;g.globalAlpha=Math.min(1,(D.l-t)*6);let x=q.x-q.w*s/2;for(const c of q.s){const[a,b]=D.gw[c],W=b+D.w*2;g.drawImage(D.im,a*D.r,0,W*D.r,D.im.height,x-D.w*s,y-D.h*s/2,W*s,D.h*s);x+=b*s}}V.dm.length=w;g.globalAlpha=1};
V.over=(sim,dt,o)=>{const g=V.ov,T=V.T;g.setTransform(V.ovd,0,0,V.ovd,0,0);g.clearRect(0,0,V.W,V.H);g.textAlign='center';g.textBaseline='middle';
  for(const e of sim.E){if(e.d<0||e.hid||e.hp>=e.max||!(e.f.boss||e.f.coin||e.f.heal||e.f.cheer||e.f.w>=4))continue;const b=e.f.boss,p=V.px(e.x,(b?1.9:e.k==='iwa'||e.k==='donyo'?1.25:.95)+(e.el||0),e.y),w=b?64:e.k==='iwa'?34:24,h=b?7:4.5,u=clamp(e.hp/e.max);g.fillStyle='#1a1033';g.fillRect(p[0]-w/2-1.5,p[1]-1.5,w+3,h+3);g.fillStyle=u>.5?'#7be06a':u>.25?'#ffcf3a':'#ff5a4a';g.fillRect(p[0]-w/2,p[1],w*u,h)}
  V.dmg(sim,dt,g);
  const US=clamp(V.unit/54,.78,1.25); // 小さく 見えて いる 時は、しるしも 小さく
  for(const t of sim.T){const p=V.px(t.x,1.25*hgt(t)+t.up*.1,t.y);if(t.sleep>0){const q=V.px(t.x,.9,t.y);for(let i=0;i<3;i++){const u=(T*.7+i/3)%1;g.globalAlpha=1-u;otx(g,'z',q[0]+8+Math.sin(u*5)*5,q[1]-u*26,12+u*8,'#cfe0ff')}g.globalAlpha=1;if(Math.sin(T*8)>-.3)otx(g,'タップ！',q[0],q[1]+14,13,'#fff')}
    else if(t.sup>=1&&(sim.ready(t)||t.up>=MAXUP||sim.bat<sim.upCost(t))){const s=(.92+Math.sin(T*8)*.08)*US,y=p[1]-9*US-Math.abs(Math.sin(T*4))*5;g.save();g.translate(p[0],y);g.scale(s,s);g.fillStyle='#7a2a10';g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?8.5:17.5;g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q+1)}g.closePath();g.fill();g.fillStyle='#ffe04a';g.beginPath();for(let i=0;i<10;i++){const a=i*PI/5-PI/2,q=i%2?6.8:14.5;g[i?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill();g.restore()}
    else if(t.sup>.02){const q=V.px(t.x,.02,t.y+.46);g.fillStyle='rgba(20,12,45,.75)';g.fillRect(q[0]-13,q[1],26,4);g.fillStyle='#ffe04a';g.fillRect(q[0]-12,q[1]+1,24*t.sup,2)}
    if(o.canUp&&!(t.sleep>0)&&t.up<MAXUP&&sim.bat>=sim.upCost(t)&&!sim.ready(t)){const q=V.px(t.x+(t.m?0:.34),t.m?1.32*hgt(t)+t.up*.08:.85,t.y),b=Math.sin(T*5+t.id)*1.5-(t.m?(1-US)*22:0),z=(t.m?1.45:.95)*US;if(t.m&&V.tk.some(b=>b.o===t))continue;g.save();g.translate(q[0],q[1]+b);g.scale(z,z);g.fillStyle='#12502c';g.beginPath();g.moveTo(0,-10);g.lineTo(9.5,1.5);g.lineTo(-9.5,1.5);g.fill();g.fillStyle='#6df08a';g.beginPath();g.moveTo(0,-6.5);g.lineTo(5.5,0);g.lineTo(-5.5,0);g.fill();g.restore();if(t.m)otx(g,String(sim.upCost(t)),q[0],q[1]+b+9,12,'#d8ffe0','#12502c',3)}}
  // ひとこと
  {let w=0;for(const b of V.tk){b.t+=dt;if(b.t>b.l||!sim.T.includes(b.o))continue;V.tk[w++]=b;const t=b.o,p=V.px(t.x,1.35*hgt(t)+t.up*.07,t.y),k=Math.min(1,b.t*7,(b.l-b.t)*6);g.font=F1(14);const W=g.measureText(b.s).width+20,x=clamp(p[0],W/2+6,V.W-W/2-6),y=Math.max(V.box[1]+14,p[1]-30);g.globalAlpha=k;g.fillStyle='#fff';g.strokeStyle='#43270f';g.lineWidth=2.5;g.beginPath();g.roundRect(x-W/2,y-14,W,28,12);g.moveTo(p[0]-6,y+13);g.lineTo(p[0],y+21);g.lineTo(p[0]+6,y+13);g.stroke();g.fill();g.fillStyle='#43270f';g.fillText(b.s,x,y+1)}V.tk.length=w;g.globalAlpha=1}
  {let w=0;for(const n of V.num){n.t+=dt;if(n.t>.8)continue;const p=V.px(n.x,.6,n.z);g.globalAlpha=Math.min(1,(0.8-n.t)*4);otx(g,n.s,p[0],p[1]-n.t*34,n.z0*(n.t<.12?.5+n.t*5:1),n.c);V.num[w++]=n}V.num.length=w;g.globalAlpha=1}
  // ねいき
  if(V.kid){const p=V.px(V.kx[0],1.5,V.kx[1]);for(let i=0;i<3;i++){const u=(T*.32+i/3)%1;g.globalAlpha=(1-u)*.9;otx(g,'z',p[0]+u*16+Math.sin(u*6)*4,p[1]-u*24,9+u*8,'#dfe9ff','#27406e')}g.globalAlpha=1}
  let w=0;for(const f of V.fly){f.t+=dt;if(f.t<0){V.fly[w++]=f;continue}const D=.75;if(f.t>=D){UIB.coin(f.v);SE.coin();continue}const u=f.t/D,k=u<.3?0:eIn((u-.3)/.7),b=UIB.coinPos();drawCoin(g,lerp(f.x,b[0],k),lerp(f.y-Math.sin(PI*Math.min(1,u/.3))*22,b[1],k),8,Math.abs(Math.cos(T*9+f.x)));V.fly[w++]=f}V.fly.length=w;
  if(o.sel){const t=o.sel;const q=V.px(t.x,1.5,t.y);const c=sim.upCost(t),s=c?`あと でんち ${Math.max(1,Math.ceil(c-sim.bat))}`:'さい高の 強さ！';otx(g,s,clamp(q[0],90,V.W-90),Math.max(V.box[1]+12,q[1]-12*hgt(t)-8),15,c?'#ffe04a':'#ffb0d0')}
  if(sim.combo>=8){const z=20+Math.min(16,sim.combo*.16),s=1+Math.max(0,sim.comboT-.95)*1.6;V.cb=[sim.combo,z];g.save();g.translate(V.W-14,V.box[1]+26);g.scale(s,s);g.rotate(-.05);g.textAlign='right';otx(g,sim.combo+'ひき',0,0,z,sim.combo>=60?'#ff8ac4':sim.combo>=30?'#ffb03a':'#ffe45a');otx(g,'れんぞく！',0,z*.86,z*.5,'#fff');g.restore();g.textAlign='center'}
  if(V.red>0){V.red-=dt;g.fillStyle=`rgba(120,30,120,${Math.max(0,V.red)*.5})`;g.fillRect(0,0,V.W,V.H)}};
// ---------- 絵の アイコン（ガチャ・えらぶ 画面用）
const icons={};
V.icon1=(k,shot,r,id)=>{const rk=r||(S.toys[k]?S.toys[k].rk:TOY[k].r),o=toyRoot(k,null,rk);o.sc=1;V.toyAnim(o,k,{a:9,sa:0},k==='planet'?.25:.6,0);const h=HGT[k]?HGT[k][rk]:1,b=rk>1;shot(id||k,o,(b?.6:k==='orugoru'?.62:.55)*(h>1?.82+h*.18:1),b?3.75*(.5+h*.5):k==='orugoru'?3.9:3.5,k==='orugoru'&&rk<3?-.9:.42)};
// すがたの 絵（なかまの 画面の ならび）
V.forms=k=>{const L=Object.keys(FORMS[k]).map(Number).filter(r=>!icons[k+r]);if(L.length)V.icons(L.map(r=>[k,r]))};
V.icons=one=>{const R=V.R,Z=220,sc=V.newScene();sc.background=null;sc.lamp.intensity=0;sc.sun.position.set(-3,6,5);sc.sun.target.position.set(0,0,0);sc.sun.castShadow=false;const cam=new THREE.PerspectiveCamera(22,1,.1,50);R.setPixelRatio(1);R.setSize(Z,Z,false);R.setClearColor(0,0);
  const cv=document.createElement('canvas');cv.width=cv.height=Z;const g=cv.getContext('2d');const shot=(id,o,h,d,ry)=>{sc.add(o);o.rotation.y=ry;cam.position.set(0,h+d*.36,d);cam.lookAt(0,h,0);R.clear();R.render(sc,cam);g.clearRect(0,0,Z,Z);g.drawImage(R.domElement,0,0,Z,Z);icons[id]=cv.toDataURL('image/png');sc.remove(o)};
  if(one){one=[].concat(one);for(const k of one)Array.isArray(k)?V.icon1(k[0],shot,k[1],k[0]+k[1]):V.icon1(k,shot);V.size();return}
  for(const t of TOYS)V.icon1(t.k,shot);
  for(const k in IM){const o=model('item',k).make();shot('i_'+k,o,.55,2.7,.3)}
  const ms=new THREE.Mesh();for(const k of FK){const o=new THREE.Mesh(model('foe',k).g,MAT.toy);const b=FOES[k].boss;if(k==='gaon'){shot('f_'+k,o,.55,3.5,.3);continue}shot('f_'+k,o,b?.8:k==='iwa'||k==='donyo'?.5:.36,b?6:k==='iwa'||k==='donyo'?3.4:2.5,.3)}
  const cn=new THREE.Mesh(model('proj','coin').g,MAT.toy);cn.position.y=.0;cn.rotation.x=PI/2;V.size()};
PM.dragonfly=m=>MODELS.dragon(m);
// びっくりばこの グローブ
insts['glove:x']=null;
const mkGlove=()=>{const m=new Mod();m.add(G.sp(.21),'#f0372f',{sz:1.1,r:.25}).add(G.sp(.09),'#f0372f',{x:.17,y:.04,z:.02,sy:1.3,r:.25}).add(G.cy(.13,.15,.12),'#ffffff',{z:-.2,rx:PI/2});cache['glovexn']={g:m.one()};delete insts['glove:x']};
