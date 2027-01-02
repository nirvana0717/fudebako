// 場面
'use strict';
const {sin,cos,abs,min,max,floor,round,hypot}=Math;let ENV=null;
function KANKYO(){const es=new THREE.Scene(),bx=(w,h,d,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);es.add(m)};
 bx(20,20,20,0,0,0,'#cfd8ea',.62);bx(9,.2,7,-2,8,0,'#fff6e6',4.5);bx(.2,6,5,-9,2,3,'#bfd8ff',2.6);bx(5,3,.2,6,2,9,'#ffe0b8',3);bx(20,.2,20,0,-9,0,'#c8a888',.5);const pm=new THREE.PMREMGenerator(R);ENV=pm.fromScene(es,.04).texture;pm.dispose()}
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const sora=(s,top,mid,bot)=>{const g=new THREE.SphereGeometry(150,24,24),p=g.attributes.position,l=[],A=new THREE.Color(top),B=new THREE.Color(mid),C=new THREE.Color(bot);for(let i=0;i<p.count;i++){const u=p.getY(i)/150,q=u>0?B.clone().lerp(A,min(1,u*2.2)):B.clone().lerp(C,min(1,-u*3));l.push(q.r,q.g,q.b)}g.setAttribute('color',new THREE.Float32BufferAttribute(l,3));s.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false})))};
const scene=(o={})=>{const s=new THREE.Scene();s.background=new THREE.Color(o.bg||'#bfe0ff');const h=new THREE.HemisphereLight(o.h0||'#f2f4ff',o.h1||'#e8b890',o.hi===undefined?1.75:o.hi);s.add(h);const d=new THREE.DirectionalLight(o.sc||'#fff0d4',o.si||1.75),t=o.st||[0,0,0],p=o.sp||[-6,13,7];d.position.set(t[0]+p[0],t[1]+p[1],t[2]+p[2]);d.target.position.set(...t);d.castShadow=true;d.shadow.mapSize.set(2048,2048);const c=d.shadow.camera,r=o.sr||7;c.left=-r;c.right=r;c.top=r*1.3;c.bottom=-r*1.3;c.near=.5;c.far=60;d.shadow.bias=-.0006;d.shadow.normalBias=.025;d.shadow.radius=3;s.add(d,d.target);const f=new THREE.DirectionalLight(o.fc||'#cfe0ff',o.fi===undefined?.55:o.fi);f.position.set(8,6,5);s.add(f);return s};
const one1=(s,f,x=0,y=0,z=0,ry=0,sc=1,o={})=>{const m=new Mod();f(m);const q=new THREE.Mesh(m.one(),MAT.toy);q.position.set(x,y,z);q.rotation.set(o.rx||0,ry,o.rz||0,'YXZ');q.scale.setScalar(sc);q.castShadow=o.cast!==false;q.receiveShadow=true;s.add(q);return q};
// 部品で 動く 子。pose={部品:[rx,ry,rz,dy]}
const ko=(s,f,x,z,ry=0,sc=1,o={})=>{const m=new Mod();NOB=1;FACE=o.face||'n';f(m);NOB=0;FACE='n';const g=new THREE.Group();for(const p of m.parts){if(!p.l.length)continue;const q=new THREE.Mesh(m.geo(p),MAT.toy),a=(o.pose||{})[p.n]||[0,0,0,0];q.position.set(p.x,p.y+(a[3]||0),p.z);q.rotation.set(a[0],a[1],a[2]);q.castShadow=q.receiveShadow=true;g.add(q)}g.position.set(x,o.y||0,z);g.rotation.set(o.rx||0,ry,o.rz||0,'YXZ');g.scale.setScalar(sc);s.add(g);return g};
// 足もとの やわらかい かげ
const kage=(s,x,z,r,a=.28,y=.012)=>{const g=new THREE.CircleGeometry(r,30);g.rotateX(-PI/2);const p=g.attributes.position,l=[];for(let i=0;i<p.count;i++)l.push(.16,.1,.22,i===0?a:0);g.setAttribute('color',new THREE.Float32BufferAttribute(l,4));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false}));m.position.set(x,y,z);m.renderOrder=1;s.add(m)};
// 光の 丸（足し算）
const hikari=(s,x,y,z,r,c,a=.6,cam)=>{const g=new THREE.CircleGeometry(r,36),p=g.attributes.position,q=new THREE.Color(c),l=[];const ng=new THREE.BufferGeometry(),P=[],C=[],I=[];const RN=8,SN=32;for(let j=0;j<=RN;j++)for(let i=0;i<SN;i++){const u=j/RN,t=i/SN*TAU;P.push(cos(t)*u*r,sin(t)*u*r,0);const k=pow2(1-u)*a;C.push(q.r*k,q.g*k,q.b*k)}for(let j=0;j<RN;j++)for(let i=0;i<SN;i++){const i2=(i+1)%SN,A=j*SN+i,B=j*SN+i2,D=A+SN,E=B+SN;I.push(A,D,B,B,D,E)}ng.setAttribute('position',new THREE.Float32BufferAttribute(P,3));ng.setAttribute('color',new THREE.Float32BufferAttribute(C,3));ng.setIndex(I);const m=new THREE.Mesh(ng,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide}));m.position.set(x,y,z);if(cam)m.quaternion.copy(cam.quaternion);else m.rotation.x=-PI/2;s.add(m);return m};
const pow2=u=>u*u;
const camera=(p,l,fov=30)=>{const C=new THREE.PerspectiveCamera(fov,402/874,.1,300);C.position.set(...p);C.lookAt(...l);C.updateMatrixWorld();C.updateProjectionMatrix();return C};
const scr=(C,x,y,z)=>{const v=V3(x,y,z).project(C);return[(v.x+1)/2*402,(1-v.y)/2*874]};
const BASHO={};
// ためし：5人を ならべて 見る
BASHO.mihon=()=>{const s=scene({bg:'#9fc8e8',sr:4});const C=camera([0,2.6,8.6],[0,1.72,0],30);one1(s,m=>m.add(G.rb(30,.2,30,.05),'#d8b080',{y:-.1,r:.9}));
 const A=globalThis.__m||0;(A?[['kusa',-.62,2.3],['toge',.62,2.3],['tobi',0,1]]:[['yusha',-.62,2.3],['shinkan',.62,2.3],['mahou',-.62,1.15],['kishi',.62,1.15],['senshi',0,-.1]]).forEach(([k,x,y])=>{ko(s,m=>A?MAM[k](m,1):NAK[k](m),x,k==='senshi'?-1:0,.25*(x<0?1:-1),1,{y,face:k==='senshi'?'k':'n',pose:k==='kishi'?{armL:[0,-.35,0]}:{}})});R.render(s,C);return{}};
// まるい タイルの 地面：色つきの うすい 板を ならべる
const tiles=(s,list)=>{const m=new Mod();for(const[x,z,w,d,c,y,h]of list)m.add(new THREE.BoxGeometry(1,1,1),c,{x:x+w/2,y:(y||0)-(h||.1)/2,z:z+d/2,sx:w,sy:h||.1,sz:d,r:.92});const q=new THREE.Mesh(m.one(),MAT.toy);q.receiveShadow=true;s.add(q)};
const hosi4=(s,C,l)=>{for(const[x,y,z,r,c]of l){const sh=new THREE.Shape();for(let i=0;i<8;i++){const a=i*PI/4+PI/2,q=i%2?r*.2:r;sh[i?'lineTo':'moveTo'](cos(a)*q,sin(a)*q)}sh.closePath();const q=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:c||'#fffbe0',transparent:true,depthWrite:false}));q.position.set(x,y,z);q.quaternion.copy(C.quaternion);s.add(q);hikari(s,x,y,z,r*1.5,c||'#ffe9a0',.16,C)}};

// ===== 1 仲間 5人
const nak=(s,k,x,z,ry,sc,o={})=>ko(s,NAK[k],x,z,ry,sc,Object.assign({},o,{y:(o.y||0)-(SAGE[k]||0)*sc}));
BASHO.nakama=()=>{const s=scene({bg:'#5a58b8',sr:6,sp:[-4,9,9],st:[0,2,0],h0:'#f0ecff',h1:'#e0a8a0',hi:1.7,si:1.75,sc:'#ffeccc'});sora(s,'#2a2f78','#8a6fd0','#ffc2a0');
 const C=camera([0,4.5,18.2],[0,2.95,0],27);
 one1(s,m=>{const P=['#ff9a8a','#ffd678','#8fd0f4','#a0dc96','#c8a8f0'];const row=(z,n,w,h,d,o)=>{for(let i=0;i<n;i++)m.add(G.rb(w-.03,h,d,.09),P[(i*2+o)%5],{x:(i-(n-1)/2)*w,y:h/2,z,r:.55})};row(-2.3,4,1.5,3.35,1.5,0);row(-.75,4,1.5,1.12,1.6,3);m.add(G.cy(9,9,.3,60),'#8fd27a',{y:-.15,z:.5,r:.95});m.add(G.cy(1.2,1.25,.1,44),'#fff3dc',{y:.03,z:1.35,r:.6}).add(G.to(1.21,.04,TAU,50),GOLD,{y:.08,z:1.35,rx:PI/2,k:.4})});
 nak(s,'kishi',-.76,-2.05,.1,1.42,{y:3.35,pose:{armL:[0,-.22,0]}});nak(s,'senshi',.8,-2.1,-.3,1.42,{y:3.35,face:'k',pose:{armR:[.05,0,-.42]}});
 nak(s,'shinkan',-1.28,-.55,.28,1.34,{y:1.12});nak(s,'mahou',1.22,-.5,-.3,1.42,{y:1.12});
 nak(s,'yusha',0,1.35,.12,1.72,{y:.08,face:'k',pose:{armR:[.15,0,-.2],armL:[0,-.1,-.1]}});
 for(const[x,z,y,r,a]of[[0,1.35,.095,.75,.35],[-1.28,-.55,1.135,.7,.35],[1.22,-.5,1.135,.6,.35],[-.76,-2.05,3.365,.7,.35],[.98,-2.1,3.365,.7,.35]])kage(s,x,z,r,a,y);
 for(const[x,z,c,q]of[[-1.75,1.5,'#ff8fc4',1],[-1.45,2.3,'#ffffff',.9],[1.8,1.5,'#ffe45a',1],[1.5,2.4,'#ff8fc4',.9],[-1.95,2.6,'#ffe45a',.8],[1.95,2.9,'#ffffff',.9],[-.9,3.1,'#ffffff',.8],[.75,3.3,'#ffe45a',.8]])one1(s,SEK.hana(c),x,0,z,0,1.3*q);
 one1(s,m=>{for(const[x,y,z,r,c]of[[-1.95,7.15,-3,.26,'#ffe45a'],[-1.0,7.75,-4,.2,'#ff9ac8'],[1.35,7.65,-3,.22,'#8fe0ff'],[2.15,6.9,-4,.24,'#ffe45a'],[.1,6.3,-4,.17,'#c9b0ff']])m.add(G.st(r,r*.46,.08),c,{x,y,z,rz:x*.2,e:.6}).add(G.cy(.008,.008,4,6),'#fff3d0',{x,y:y+2+r,z,e:.3})},0,0,0,0,1,{cast:false});
 one1(s,m=>{for(const[x,y,q]of[[-2.5,5.6,1],[2.65,5.0,.9]])for(const[a,b,r]of[[0,0,.5],[.5,-.08,.38],[-.5,-.1,.36],[.15,.25,.36]])m.add(G.sp(r*q),'#fff0f4',{x:x+a*q,y:y+b*q,z:-5,sz:.5,r:.95,e:.25})},0,0,0,0,1,{cast:false});
 const rn=mkRng(21),st=[];for(let i=0;i<22;i++)st.push([-3.4+rn()*6.8,4.5+rn()*5,-9,.05+rn()*.07]);hosi4(s,C,st);hosi4(s,C,[[.66,2.62,2.2,.11],[-.74,3.24,.3,.11,'#d8fff8'],[1.72,2.78,.3,.12,'#fff3a0']]);
 R.render(s,C);return{ato:{th:225},na:[['yusha',...scr(C,0,.0,2.9)],['shinkan',...scr(C,-1.25,.62,.08)],['mahou',...scr(C,1.25,.62,.08)],['kishi',...scr(C,-1.3,3.0,-1.5)],['senshi',...scr(C,.8,3.02,-1.5)]]}};

// 上から ななめ：おもちゃRPGと 同じ 角度と 画角（ちょうどいい と 言われた 見え方）
const mioroshi=(x,z,w,tl=.80,oy=0)=>{const fov=30,half=Math.tan(fov*PI/360)*402/874,d=w/2/half;return camera([x,sin(tl)*d,z+cos(tl)*d+oy],[x,0,z+oy],fov)};
// ===== 2 最初の 町
BASHO.machi=()=>{const s=scene({bg:'#8fd07a',sr:12,st:[0,0,-3],sp:[-7,15,6],h0:'#eef0ff',h1:'#e6b0a0',hi:1.6,si:1.65,sc:'#ffe2b8'});
 const C=mioroshi(0,0,10.4,.80,-1.5);
 const L=[],gr=['#8fd07e','#84c774'],ro=['#efd9c4','#e6cbb6'],PX=x=>abs(x)<=1.999;
 const plaza=(x,z)=>z>=-11&&z<-3&&hypot((x+.5)/5.2,(z+.5+6.6)/4.3)<1;
 for(let z=-22;z<14;z++)for(let x=-9;x<9;x++){if(z>=5&&z<8)continue;const road=(x>=-2&&x<2)||plaza(x,z)||(z>=1&&z<3&&false);if(road)L.push([x+.02,z+.02,.96,.96,ro[(x+z+40)%2],.06,.14]);else L.push([x,z,1,1,gr[(x+z+40)%2],0,.1])}
 L.push([-9,-22,18,36,'#e8c48a',-.06,.1]);
 // 川
 L.push([-9,4.9,18,3.2,'#4ab4f4',-.0,.02]);tiles(s,L);
 one1(s,m=>{for(const z of[4.95,8.05])for(const sg of[-1,1])for(let i=0;i<5;i++)m.add(G.rb(1.36,.3,.34,.1),i%2?'#fff3dc':'#ffe0b0',{x:sg*(2.75+i*1.4),y:.1,z,r:.6});const q=mkRng(3);for(let i=0;i<26;i++){const x=(q()<.5?-1:1)*(2.4+q()*4),z=5.4+q()*2.2;m.add(G.rb(.5+q()*.4,.02,.06,.01),'#c8f0ff',{x,z,y:.03,e:.4})}for(let i=0;i<9;i++){const x=(i%2?-1:1)*(2.6+q()*3.2);m.add(G.sp(.17+q()*.06),['#ff9ac8','#ffe45a','#8fe0c0','#c8a0ff'][i%4],{x,z:5.5+q()*2,y:.06,r:.08,e:.2})}});
 one1(s,SEK.kenban(3.4,3.5,9),0,.06,6.5);
 // クリスタルの 泉
 one1(s,SEK.cup,0,.06,-6.7,.5,.98);const cy=2.75;one1(s,SEK.crys,0,cy,-6.7,.25,1.3);hikari(s,0,cy,-7.3,2.2,'#2a78c0',.42,C);
 // 光の 道しるべ（石だたみの 星）
 for(let i=0;i<4;i++){one1(s,m=>m.add(G.st(.3,.135,.03),['#ffe45a','#8fe0ff','#ffb0dc','#c8b0ff'][i],{rx:-PI/2,e:.45}),0,.08,-3.1+i*1.2,0,1,{cast:false});hikari(s,0,.1,-3.1+i*1.2,.6,['#ffe45a','#8fe0ff','#ffb0dc','#c8b0ff'][i],.1)}
 // 家
 one1(s,SEK.buki,-4.85,0,-10.9,.16,1.0);one1(s,SEK.dougu,4.75,0,-11.2,-.2,1.0);one1(s,SEK.yado,-4.75,0,-1.1,.2,1.0);one1(s,SEK.mag,4.75,0,-1.3,-.25,1.0);
 one1(s,m=>{DECO.oshiro(m)},0,0,-17.2,0,1.0);
 // 明かり・花・木
 for(const[x,z]of[[-2.5,3.6],[2.5,3.6]]){one1(s,SEK.ranta,x,0,z,0,.92);hikari(s,x,1.6,z,1.0,'#a8682c',.5,C)}
 one1(s,SEK.ki('#5fc070','#7fd88a'),-4.4,0,3.5,0,.85);one1(s,SEK.ki('#f59ac0','#ffb8d6'),4.5,0,3.4,1,.85);one1(s,SEK.ki('#5fc070','#7fd88a'),-5.0,0,-6.3,2,.75);one1(s,SEK.ki('#f59ac0','#ffb8d6'),5.35,0,-6.9,2,.8);
 const q=mkRng(12);for(let i=0;i<34;i++){const x=(i%2?-1:1)*(2.5+q()*3),z=-4+q()*17;if(z>4.4&&z<8.5||abs(x)<2.3||(z<1.2&&z>-3.5&&abs(x)>2.9))continue;one1(s,SEK.hana(['#ff8fc4','#ffffff','#ffe45a','#b89aff'][i%4]),x,0,z,0,.7+q()*.3)}
 one1(s,SEK.saku(9),-6.1,0,8.75,0,1);one1(s,SEK.saku(9),2.75,0,8.75,0,1);
 // 人
 const hito=(f,x,z,r,k,o)=>{ko(s,f,x,z,r,k,o);kage(s,x,z,.5*k,.35,.075)};
 hito(NAK.yusha,0,2.2,PI-.3,1.5,{pose:{armR:[0,0,.25]}});
 hito(MODELS.matryo,-3.3,-4.7,.75,1.35,{face:'h'});hito(MODELS.crayon,-3.0,-8.9,.5,1.15,{face:'h'});hito(MODELS.yoyo,3.35,-9.1,-.4,1.2,{face:'h'});
 hito(m=>SMD.mahou(m,0,TOY.mahou.c),1.35,-2.1,-.8,1.5,{face:'h'});
 hito(m=>SMD.kishi(m,0,TOY.kishi.c),-2.2,9.3,.25,1.35);hito(m=>SMD.kishi(m,0,'#2f6fe8'),2.2,9.3,-.25,1.35);
 // 魔法：ひとりで はく ほうき、とぶ 本、うかぶ つみき
 one1(s,SEK.houki,-1.45,.18,-.9,.4,1.05,{rz:.35,rx:.1});hosi4(s,C,[[-1.85,.45,-.6,.2],[-1.1,.35,-.4,.13,'#8fe0ff'],[-2.05,1.7,-.9,.14,'#ffb0dc']]);
 one1(s,SEK.hon('#7a4fe0'),2.45,2.5,-5.6,-.5,1.1,{rx:.5});one1(s,SEK.hon('#e8483f'),-2.3,3.0,-8.4,.5,1.1,{rx:.5});one1(s,SEK.hon('#2fae9c'),1.75,3.9,-9.4,-.3,1.0,{rx:.5});
 hosi4(s,C,[[-1.0,3.6,-6.2,.2],[1.05,2.7,-5.8,.18,'#d8fbff'],[-1.05,2.0,-5.6,.15,'#ffd0ec'],[2.45,2.0,-5.2,.13,'#d8c8ff'],[-2.7,2.7,-8.0,.13,'#ffe9a0']]);
 R.render(s,C);return{ato:{top:.13,bot:.08,bl:1.8,th:236,bloom:.8},yu:scr(C,0,1.9,2.2),mahou:scr(C,1.35,1.95,-2.1)}};

// ===== 3 外の フィールドと 洞窟の 入り口
const yamaN=(s,list)=>{const c=['#d9a668','#cf9858','#e2b478','#c98f54'];list.forEach(([x,z,k,r],i)=>one1(s,SEK.yama(c[i%4],i%3?'#fff6ea':'#ffe9d0',i+2),x,0,z,r||0,k))};
BASHO.soto=()=>{const s=scene({bg:'#8fd07a',sr:12.5,st:[0,0,-3],sp:[-7,14,7],h0:'#eef4ff',h1:'#e8c090',hi:1.65,si:1.75,sc:'#ffeac0'});
 const C=mioroshi(0,0,11.2,.80,-2.2);
 // 草原：フェルトの つぎはぎ
 const L=[],gr=['#93d47c','#88ca72','#9ddb86'],q=mkRng(7);
 const kisi=z=>z<1?-99:z<6?-4:z<10?-3:-2;
 for(let z=-40;z<16;z++)for(let x=-11;x<11;x++){const k=kisi(z),su=x<k+1||(z===0&&x<-3);if(x<k)L.push([x,z,1,1,'#45b0f2',-.12,.06]);else if(su)L.push([x,z,1,1,(x+z+40)%2?'#fbe6b4':'#f5dca2',-.02,.1]);else L.push([x,z,1,1,gr[(x+z+40)%2],0,.1])}
 // 道
 const mi=z=>z<-3.5?0:1;for(let z=-9;z<16;z++)for(const k of z===-4?[-1,-.5,0]:[-1,0]){const x=(z===-4?k*2+1:mi(z)+k);L.push([x+.04,z+.04,.92,.92,(z+k+40)%2?'#f3dcae':'#ead09c',.05,.1])}
 tiles(s,L);
 // なみ
 one1(s,m=>{for(let i=0;i<26;i++){const z=1.6+q()*13,x=kisi(floor(z))-.9-q()*3.5;m.add(G.rb(.35+q()*.45,.02,.06,.01),'#c8f0ff',{x,z,y:-.1,e:.4})}for(let z=1;z<16;z++)m.add(G.rb(.13,.03,1.0,.01),'#ffffff',{x:kisi(z)-.06,y:-.07,z:z+.5,e:.3});for(const[x0,x1,z]of[[-9,-4,1],[-4,-3,6],[-3,-2,10]])m.add(G.rb(x1-x0,.03,.13,.01),'#ffffff',{x:(x0+x1)/2,y:-.07,z:z+.06,e:.3})});
 // つみきの 山と 洞窟
 yamaN(s,[[-5.4,-9.6,1.25,.2],[-2.9,-9.9,1.35,-.1],[2.9,-9.9,1.35,.15],[5.4,-9.5,1.25,-.2],[-4.2,-12.9,1.75,.1],[-.9,-12.9,1.9,-.1],[2.2,-13.1,1.7,.2],[5.3,-13.0,1.8,0],[-6.2,-15.8,2,.2],[-2.6,-16.4,2.1,.1],[1.0,-16.2,2.2,-.1],[4.6,-16.6,2.1,.2],[-5.6,-20,2.3,.1],[-1.6,-20.4,2.4,0],[2.6,-20.2,2.3,.2],[6.2,-20.4,2.4,.1],[-4,-24.5,2.7,.1],[.6,-24.8,2.8,0],[5,-24.6,2.7,.1],[-6,-29,3,0],[-1.5,-29.5,3.1,.1],[3.4,-29.2,3,0],[7.5,-29,3,0],[-6,-6.8,.95,.3],[6.0,-6.7,.9,-.2]]);
 one1(s,SEK.dou,0,0,-9.1,0,1.12);hikari(s,0,1.0,-8.55,1.15,'#7a4fe0',.75,C);hikari(s,0,.1,-7.5,1.3,'#4a38a0',.07);hosi4(s,C,[[-.3,1.3,-8.5,.16,'#d8c8ff'],[.32,.8,-8.5,.11,'#bfe8ff'],[.05,1.75,-8.5,.09,'#ffe9a0']]);
 for(const x of[-2.15,2.15]){one1(s,SEK.ranta,x,0,-7.3,0,.95);hikari(s,x,1.65,-7.3,.95,'#a8682c',.5,C)}
 // 立てふだ
 one1(s,m=>{KATA.kanban(m);m.add(G.rb(.62,.34,.03,.01),'#fff0cf',{y:.9,z:.1}).add(G.rb(.34,.09,.03,.01),'#e8594a',{x:0,y:.84,z:.13,rz:PI/2}).add(G.co(.13,.17,3),'#e8594a',{x:0,y:1.02,z:.13,sz:.2})},1.95,0,-5.0,-.25,1.25);
 // 森と 宝箱
 const mori=[[3.9,-3.9,.95],[5.1,-3.0,1.1],[4.1,-2.0,1],[5.6,-1.4,1.05],[5.6,1.7,1],[4.3,4.6,1.0],[5.4,5.4,1.1],[4.0,6.4,.9],[5.2,7.6,1],[5.5,-.2,1]];mori.forEach(([x,z,k],i)=>one1(s,i%3===1?SEK.momi:SEK.ki(i%2?'#4fb868':'#5fc476',i%2?'#6fd084':'#82dc94'),x,0,z,i,k*1.1));
 one1(s,SEK.takara,3.95,0,.55,-.45,1.15);hikari(s,3.95,.1,.55,1.2,'#a07820',.4);hosi4(s,C,[[3.4,1.3,.7,.19],[4.6,1.05,.8,.14],[4.1,1.75,.4,.11]]);
 for(const[x,z,k]of[[-4.3,-4.9,1],[-5.5,-3.9,1.1],[-4.6,-3.0,.9]])one1(s,SEK.momi,x,0,z,0,k*1.1);
 for(let i=0;i<60;i++){const x=-6+q()*12,z=-6.5+q()*17;if(abs(x-mi(z))<1.5||x<kisi(floor(z))+1.3||z<1&&z>-.5&&x<-2.5||x>3)continue;one1(s,SEK.hana(['#ffffff','#ffe45a','#ff8fc4'][i%3]),x,0,z,0,.65+q()*.25)}
 // とぶ ちょうちょ（紙）
 for(const[x,y,z,c,r]of[[-1.9,1.4,-.6,'#8fd0ff',.5],[2.1,1.5,3.2,'#ffb0dc',-.6]])one1(s,m=>{for(const k of[-1,1])m.add(G.sp(.15,14,10),c,{x:k*.13,y:.05,sz:.12,sy:1.2,rz:k*.5,ry:k*.5,r:.8}).add(G.sp(.1,14,10),c,{x:k*.1,y:-.12,sz:.12,ry:k*.5,r:.8});m.add(G.ca(.025,.2),'#5a3a28',{})},x,y,z,r,1.15,{rx:-.5});
 const X=mi(1.9);ko(s,NAK.yusha,X,1.9,PI+.15,1.5,{pose:{armR:[0,0,.25]}});kage(s,X,1.9,.75,.38,.065);
 R.render(s,C);return{ato:{top:.15,bot:.1,bl:1.9,th:236,bloom:.8}}};

// ===== 4 コマンドの 戦い
BASHO.tatakai=()=>{const s=scene({bg:'#8fd07a',sr:7.5,st:[0,0,-.5],sp:[-5,11,5],h0:'#eef4ff',h1:'#e8c090',hi:1.65,si:1.75,sc:'#ffeac0'});
 const C=mioroshi(0,0,7.0,.74,2.75);
 const L=[],gr=['#8fd07a','#84c670'];for(let z=-22;z<10;z++)for(let x=-10;x<10;x++)L.push([x,z,1,1,gr[(x+z+40)%2],0,.1]);tiles(s,L);
 // まるい 戦いの ぶたい
 one1(s,m=>{m.add(G.cy(3.72,3.78,.1,64),'#fff3dc',{y:.03,r:.85}).add(G.cy(3.45,3.45,.03,64),'#f4dcb2',{y:.085,r:.9}).add(G.to(3.58,.035,TAU,72),GOLD,{y:.09,rx:PI/2,k:.3});for(let i=0;i<16;i++){const a=i*TAU/16;m.add(G.st(.11,.05,.015),i%2?'#ff9a8a':'#8fc8f4',{x:cos(a)*3.58,z:sin(a)*3.58,y:.11,rx:-PI/2})}m.add(G.st(1.5,.68,.012),'#ecd09c',{y:.098,rx:-PI/2,r:.9})},0,0,.45);
 yamaN(s,[[-4.2,-8.6,1.3,.2],[-1.5,-9.2,1.5,-.1],[1.5,-9.1,1.4,.2],[4.3,-8.6,1.35,-.1],[-2.9,-12,2,0],[.3,-12.4,2.2,.1],[3.3,-12,2,-.2]]);
 [[-3.6,-5.6,1],[3.7,-5.7,1.05],[-4.4,-3.9,.9],[4.5,-3.8,.95]].forEach(([x,z,k],i)=>one1(s,i%2?SEK.momi:SEK.ki('#5fc476','#82dc94'),x,0,z,i,k));
 const q=mkRng(5);for(let i=0;i<22;i++){const a=q()*TAU,r=4.15+q()*1.0,x=cos(a)*r,z=sin(a)*r+.35;if(z>3.9)continue;one1(s,SEK.hana(['#ffffff','#ffe45a','#ff8fc4'][i%3]),x,0,z,0,.6+q()*.2)}
 const TB=-.3; // 顔が 見えるように すこし 上を むく
 ko(s,m=>MAM.toge(m,1),-1.9,-1.35,.28,1.28,{rx:TB*.6});kage(s,-1.9,-1.35,1.0,.42,.11);
 ko(s,m=>MAM.kusa(m,1),1.9,-1.25,-.28,1.2,{rx:TB*.6});kage(s,1.9,-1.25,.9,.42,.11);
 ko(s,m=>MAM.tobi(m),0,-2.6,.0,1.35,{y:2.25,rx:TB,rz:.1});kage(s,0,-2.4,.85,.5,.11);
 // かぜ
 one1(s,m=>{for(const[x,y,w]of[[-1.35,1.9,.5],[1.4,2.1,.6],[-1.2,1.3,.35],[1.25,1.4,.4]])m.add(G.ca(.02,w),'#ffffff',{x,y:y+.3,z:-2.6,rz:PI/2+.12,e:.6})},0,0,0,0,1,{cast:false});
 // くさもこの ひかり
 hikari(s,1.9,.9,-1.4,1.25,'#b89a30',.5,C);hosi4(s,C,[[1.35,1.75,-1,.13],[2.55,1.55,-1,.15],[2.0,2.05,-1,.1]]);
 // 仲間：うしろから
 const P=[['yusha',-1.0,2.65,PI-.28,1.4,{armR:[.1,0,.1],armL:[0,.25,0]}],['shinkan',1.05,2.85,PI+.25,1.32,{}]];
 for(const[k,x,z,r,sc,pose]of P){nak(s,k,x,z,r,sc,{pose,y:.1});kage(s,x,z,.8,.42,.11)}
 // いま えらぶ 子の 光の わ
 one1(s,m=>m.add(G.to(.72,.045,TAU,48),'#fff06a',{rx:PI/2,e:.9}),-1.0,.12,2.65,0,1,{cast:false});hikari(s,-1.0,.13,2.65,1.05,'#a8801c',.55);
 R.render(s,C);return{ato:{top:.1,bl:1.9,th:236,bloom:.8},toge:scr(C,-1.9,1.75,-1.35),kusa:scr(C,1.9,1.75,-1.25),tobi:scr(C,0,3.6,-3.1),t0:scr(C,-1.9,0,-.5),k0:scr(C,1.9,0,-.45),b0:scr(C,0,0,-1.95)}};
