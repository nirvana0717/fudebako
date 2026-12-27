// 立体の 世界：地図・人・カメラ・つぶ
'use strict';
const W3={W:402,H:874,dpr:2,q:1,cam:null,R:null,sc:null,map:null,ents:[],fol:[],trail:[],px:0,pz:0,ry:0,wk:0};
const V3=(x,y,z)=>new THREE.Vector3(x,y,z),_a=V3(0,0,0);
const cv3=h=>new THREE.Color(h);
W3.init=cv=>{const R=W3.R=new THREE.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance',...(W3.ctxOpt||{})});R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;
 MAT.toy=toyMat(false,{},1);MAT.fl=toyMat(false,{emissive:new THREE.Color('#6a5a4a')},1);MAT.fl.userData.iF={value:new THREE.Vector2(.25,0)};MAT.gn=new THREE.MeshLambertMaterial({vertexColors:true});MAT.p=toyMat(false,{},1);
 MAT.ring=new THREE.MeshBasicMaterial({color:'#ff4a3a',transparent:true,opacity:.35,depthWrite:false});MAT.kage=new THREE.MeshBasicMaterial({color:'#3a2018',transparent:true,opacity:.22,depthWrite:false});
 W3.cam=new THREE.PerspectiveCamera(30,.46,1,120);W3.size()};
W3.size=()=>{const R=W3.R;W3.dpr=Math.min(typeof devicePixelRatio==='undefined'?1:devicePixelRatio||1,2)*W3.q;R.setPixelRatio(W3.dpr);R.setSize(W3.W,W3.H,false);W3.cam.aspect=W3.W/W3.H;W3.cam.updateProjectionMatrix()};
const newScene=sky=>{const s=new THREE.Scene();s.background=cv3(sky);s.add(new THREE.HemisphereLight('#ffffff','#f0c8a8',1.5));const d=s.sun=new THREE.DirectionalLight('#fff2da',2.2);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=-8;c.right=8;c.top=13;c.bottom=-12;c.near=1;c.far=50;d.shadow.bias=-.0012;d.shadow.normalBias=.03;s.add(d);s.add(d.target);return s};
const sunTo=(s,x,z)=>{x=Math.round(x*4)/4;z=Math.round(z*4)/4;s.sun.target.position.set(x,0,z);s.sun.position.set(x-7,18,z+6)};
// ---- おもちゃ：部品ごとに 動く
const PARTS={};
const partsOf=(id,f)=>{if(!PARTS[id]){const m=new Mod();f(m);PARTS[id]=m.parts.filter(p=>p.l.length).map(p=>({n:p.n,x:p.x,y:p.y,z:p.z,g:m.geo(p)}))}return PARTS[id]};
const mkToy=(id,f)=>{const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.b=b;g.P={};g.ms=[];for(const p of partsOf(id,f)){const o=new THREE.Mesh(p.g,MAT.toy);o.position.set(p.x,p.y,p.z);o.castShadow=true;o.y0=p.y;g.P[p.n]=o;g.ms.push(o);b.add(o)}return g};
const flash=(g,on)=>{if(g.fon===on)return;g.fon=on;for(const m of g.ms)m.material=on?MAT.fl:MAT.toy};
const HATA=m=>{m.part('hata',0,.5,-.24).add(G.cy(.022,.022,1.25,6),'#fff3d0',{y:.45}).add(G.sp(.05,8,6),GOLD,{y:1.1}).add(G.rb(.46,.3,.035,.02),'#ee4036',{x:.25,y:.92}).add(G.st(.09,.04,.02),'#fff3a0',{x:.25,y:.92,z:.02,e:.3}).add(G.st(.09,.04,.02),'#fff3a0',{x:.25,y:.92,z:-.05,e:.3})};
const mkKuma=face=>{const g=mkToy('kuma'+face,m=>{FACE=face;MD('taiko')(m);FACE='n';HATA(m)});g.s0=1.42;kiseru(g);return g};
// 今の ぼうしと せなかを 着せる
function kiseru(g){if(g.kis)for(const o of g.kis)o.parent.remove(o);g.kis=[];if(!S)return;const[h,b]=S.eq;const ad=(k,to,y)=>{const o=new THREE.Mesh(geo('ks_'+k,KISE[k]),MAT.toy);o.castShadow=true;o.position.y=y;to.add(o);g.kis.push(o)};if(h)ad(h,g.P.head,.27);if(b)ad(b,g.b,0)}
const mkFr=k=>{const g=SMD[k]?mkToy('h_'+k,m=>SMD[k](m,0,TOY[k].c)):mkToy('t_'+k,MD(k));g.s0=k==='ahiru'?1.35:1.18;return g};
const mkEn=(k,big)=>{const e=EN[k],g=mkToy('e_'+k,MD(e.src));g.s0=e.s*(big||1);return g};
// 歩く 時の はずみ
const hop=(g,ph,amt,s)=>{const b=Math.abs(Math.sin(ph))*amt;g.b.position.y=b*.16;g.b.rotation.z=Math.sin(ph)*.09*amt;g.b.scale.y=1+.06*(b-.5)*amt;if(g.P.armR&&g.P.armL&&g.P.hata){g.P.armR.rotation.x=-.35-.5*Math.max(0,Math.sin(ph))*amt;g.P.armL.rotation.x=-.35-.5*Math.max(0,-Math.sin(ph))*amt}};
// ---- つぶ
class Pool{constructor(sc,k,n){this.m=new THREE.InstancedMesh(geo('d_'+k,DECO[k]),MAT.gn.clone(),n);this.m.material.emissive=cv3(k==='moku'?'#777777':'#554a30');this.m.frustumCulled=false;this.m.castShadow=false;this.l=[];this.n=n;sc.add(this.m)}
 add(o){if(this.l.length<this.n)this.l.push(Object.assign({t:0,L:.6,s:1,vx:0,vy:0,vz:0,g:0,r:Math.random()*6,vr:0,gr:0},o))}
 up(dt){let i=0;const l=this.l;for(let j=l.length-1;j>=0;j--){const p=l[j];p.t+=dt;if(p.t>=p.L){l.splice(j,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;p.r+=p.vr*dt}
  for(const p of l){const u=p.t/p.L,s=p.s*(1+p.gr*u)*Math.min(1,(1-u)*3,u*12+.2);_o.position.set(p.x,p.y,p.z);if(p.face){_o.quaternion.copy(W3.cam.quaternion);_o.rotateZ(p.r)}else _o.rotation.set(p.rx||0,p.ry===undefined?p.r:p.ry,p.rz||0);_o.scale.setScalar(Math.max(.001,s));_o.updateMatrix();this.m.setMatrixAt(i++,_o.matrix)}this.m.count=i;this.m.visible=i>0;if(i)this.m.instanceMatrix.needsUpdate=true}}
const _o=new THREE.Object3D();
const mkPools=sc=>{const P={};for(const k of['moku','hoshi','tama','mizu','ya','kira','kirap','heart','wa','kasu'])P[k]=new Pool(sc,k,40);return P};
// ---- 地図を 1回だけ 作って まとめる
const C1={mat:['#a4e08a','#9ad97f'],ita:['#e9b67a','#e2ab6c','#eebf87','#dfa565'],gin:['#fffdf6','#ffdcd2','#ffbdb0']};
function buildMap(m){const sc=newScene(m.sky),ch={};const chk=(x,z)=>{const k=(x>>3)+','+(z>>3);return ch[k]||(ch[k]=new Mod())};const S0=m.k==='machi';
 // 地めんは 色つきの 四角（かげだけ うける）
 const P=[],N=[],C=[],I=[];const quad=(x,z,w,d,y,c)=>{const i=P.length/3,q=cv3(c);P.push(x,y,z,x+w,y,z,x+w,y,z+d,x,y,z+d);for(let j=0;j<4;j++){N.push(0,1,0);C.push(q.r,q.g,q.b)}I.push(i,i+2,i+1,i,i+3,i+2)};
 const rn=mkRng(m.W*7+m.H);const X0=-24,X1=m.W*2+24,Z0=-24,Z1=m.H*2+20;
 if(!S0)for(let x=X0;x<X1;x+=2)quad(x,Z0,1.95,Z1-Z0,-.32,C1.ita[((x+40)/2*3)%4|0]);else quad(X0,Z0,X1-X0,Z1-Z0,-.32,'#c98a4a');if(!S0)quad(X0,Z0,X1-X0,Z1-Z0,-.34,'#b97f45');
 const T=(c,r)=>cellAt(m,c*2+1,r*2+1);const isP=c=>c===':';
 for(let r=0;r<m.H;r++)for(let c=0;c<m.W;c++){const t=m.rows[r][c],x=c*2,z=r*2;
  if(t===':'){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,.015,S0?(i+j)%2?'#fbe7b8':'#f8dfa6':C1.gin[i+j]);
   const ho=S0?'#e8c27a':'#ffffff';if(!isP(T(c-1,r)))quad(x-.06,z-.06,.14,2.12,.03,ho);if(!isP(T(c+1,r)))quad(x+1.92,z-.06,.14,2.12,.03,ho);if(!isP(T(c,r-1)))quad(x-.06,z-.06,2.12,.14,.03,ho);if(!isP(T(c,r+1)))quad(x-.06,z+1.92,2.12,.14,.03,ho)}
  else if(t===','){for(let i=0;i<2;i++)quad(x+i,z,.97,2,0,C1.ita[(c*2+i)*3%4]);quad(x,z,2,2,-.01,'#b97f45')}
  else if(t==='~'){const e=(q,w)=>T(c+q,r+w)!=='~'&&T(c+q,r+w)!=='=';for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,-.16,(i+j+c)%3?'#f2a81d':'#f7b732');for(let i=0;i<2;i++)quad(x+rn()*1.2,z+rn()*1.7,.5+rn()*.6,.1,-.15,'#ffd873');const M=chk(x,z);if(e(0,-1))M.add(G.bx(2,.3,.12),'#6fb55c',{x:x+1,y:-.14,z});}
  else if(t==='='){quad(x,z,2,2,.02,'#d9a45a');const M=chk(x,z);for(let i=0;i<4;i++){M.add(G.bx(.08,.06,2),'#b97c36',{x:x+.25+i*.5,y:.03,z:z+1}).add(G.bx(2,.06,.08),'#b97c36',{x:x+1,y:.03,z:z+.25+i*.5})}if(T(c-1,r)==='~')M.add(G.rb(.22,.34,2,.08),'#c98f4d',{x:x+.05,y:.12,z:z+1});if(T(c+1,r)==='~')M.add(G.rb(.22,.34,2,.08),'#c98f4d',{x:x+1.95,y:.12,z:z+1})}
  else{for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,0,C1.mat[(i+j)%2]);}
  const M=chk(x,z),cx=x+1,cz=z+1;
  if(t==='T')DECO.broc(sub(M,cx+rn()*.3-.15,cz+rn()*.3-.15,.92+rn()*.18,rn()*6));
  if(t==='M')DECO.mug(sub(M,cx,cz,1.02,2.4));if(t==='K')DECO.cookie(sub(M,cx,cz,1,rn()*6));
  if(t==='P'||(t==='.'&&rn()<.28))for(let i=0;i<(t==='P'?6:2);i++){const fx=x+.3+rn()*1.4,fz=z+.3+rn()*1.4,c=['#ffffff','#ffd23a','#ff8ac0'][rn()*3|0];M.add(G.cy(.02,.02,.16,4),'#5fae58',{x:fx,y:.08,z:fz}).add(G.sp(.09,6,4),c,{x:fx,y:.18,z:fz,sy:.5}).add(G.sp(.04,5,4),'#ffb52e',{x:fx,y:.23,z:fz})}
  if(t==='#'){const near=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].some(([a,b])=>{const q=T(c+a,r+b);return q!=='#'});
   if(near){if(S0){const w=['#c9843c','#d08c44','#bf7a34'];const lo=r===m.H-1;M.add(G.rb(2,lo?.7:1.9,2,.08,2),w[(c+r)%3],{x:cx,y:lo?.3:.9,z:cz}).add(G.rb(2.04,.16,2.04,.05,1),'#ffd06a',{x:cx,y:lo?.68:1.9,z:cz})}
    else{const lo=T(c,r-1)!=='#',n=lo?1:2;for(let i=0;i<2;i++)for(let j=0;j<2;j++){const h=lo?.8+rn()*.12:1.0+(((c+i)*7+(r+j)*5)%3)*.42;M.add(G.rb(.95,h,.95,.1,1),(i+j)%2?'#ffffff':'#fbf1ea',{x:x+.5+i,y:h/2-.05,z:z+.5+j,ry:(rn()-.5)*.1})}}}}
 }
 // 大きな 物
 if(S0){for(let r=0;r<m.H;r++)for(let c=0;c<m.W;c++){const t=m.rows[r][c],f=(a,b)=>T(c+a,r+b)===t;if(t==='C'&&!f(-1,0)&&!f(0,-1))DECO.oshiro(sub(chk(c*2,r*2),c*2+5,r*2+2,.98,0));if(t==='W'&&!f(-1,0)&&!f(0,-1))DECO.cupB(sub(chk(c*2,r*2),c*2+3,r*2+2,1.2,.4));if(t==='H'&&!f(-1,0)&&!f(0,-1)){const L=[['#ff8f8a','#4a8fe8',0],['#8fd0ff','#ff9a3a',1],['#ffe08a','#5fc070',0],['#d9b0ff','#ff6a9a',1]][(c>5?1:0)+(r>4?2:0)],w=f(1,0)?2:1;DECO.ie(...L)(sub(chk(c*2,r*2),c*2+w,r*2+2,w>1?1.3:1.0,w>1?0:c>5?-.9:.9))}}
  const him=(z,sag)=>{for(let i=0;i<=16;i++){const u=i/16,x=2+u*22,y=4.4-sag*4*u*(1-u);chk(x|0,z).add(G.sp(.13,8,6),['#ffd84a','#ff7a8a','#7ad0ff','#8fe08a','#ffb0e0'][i%5],{x,y,z,e:.9});if(i<16){const y2=4.4-sag*4*(u+1/16)*(1-u-1/16);chk(x|0,z).add(G.cy(.02,.02,Math.hypot(1.375,y2-y),4),'#8a5a38',{x:x+.69,y:(y+y2)/2+.13,z,rz:Math.atan2(y2-y,1.375)+PI/2})}}};him(5.6,.55)}
 else{DECO.pan(sub(chk(14,0),15,1.2,1.35,0));DECO.gyunyu(sub(chk(0,2),4.6,2.4,.95,.3));DECO.mug(sub(chk(24,2),25.6,2.2,1.7,.5));DECO.gyunyu(sub(chk(0,20),-1.8,18,1,.5));DECO.mug(sub(chk(30,24),31.8,30,1.9,2));DECO.mug(sub(chk(0,36),-1.6,40,1.8,.4));DECO.gyunyu(sub(chk(30,44),31.6,45,.9,-.4))}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);const gm=new THREE.Mesh(g,MAT.gn);gm.receiveShadow=true;sc.add(gm);
 for(const k in ch)if(ch[k].parts[0].l.length){const o=new THREE.Mesh(ch[k].one(),MAT.toy);o.castShadow=true;o.receiveShadow=true;sc.add(o)}
 sc.pools=mkPools(sc);m.sc=sc;return sc}
// 置き場所つきの Mod
function sub(M,x,y,s,ry){const T=new THREE.Matrix4().compose(V3(x,0,y),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry||0,0)),V3(s,s,s));return{add(g,c,o={}){M.add(g,c,o);const q=M.cur.l[M.cur.l.length-1];q.m.premultiply(T);return this}}}
// ---- カメラ：上から ななめ
const TILT=.80;
W3.look=(x,z,w,oy=0,tl=TILT)=>{const C=W3.cam,half=Math.tan(C.fov*PI/360)*C.aspect,d=w/2/half;C.position.set(x,Math.sin(tl)*d,z+Math.cos(tl)*d+oy);C.lookAt(x,0,z+oy);C.updateMatrixWorld()};
W3.scr=(x,y,z)=>{_a.set(x,y,z).project(W3.cam);return[(_a.x+1)/2*W3.W,(1-_a.y)/2*W3.H]};
W3.un=()=>W3.H/(2*Math.tan(W3.cam.fov*PI/360)*W3.cam.position.length());
