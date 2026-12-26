// 6. ずしん！ドスピヨ：町を ふみつぶして どんどん 大きくなる ヒヨコ（立体）。
'use strict';
DEFS[6]=()=>{
const F='Rock',T3=THREE;
// 3つの 町。goal：lv=この 大きさに なる／land=目じるしを たおす。tank=おもちゃの せんしゃの 数
const ST=[{n:'ひるの 町',goal:'9メートルに なろう',lv:3,time:40,tank:0,seed:77,sky:'#9fdcff',hc:'#f4fbff',hi:1.75,sc:'#fff1d2',si:2.5,gr:'#6bb84f'},
 {n:'ゆうやけ まつり',goal:'かんらん車を たおそう',land:'かんらん車',time:50,tank:7,seed:21,sky:'#ffb27a',hc:'#fff0ea',hi:1.75,sc:'#ffc48a',si:2.4,gr:'#8fbf5a'},
 {n:'よるの 大都会',goal:'タワーを たおそう',land:'タワー',time:60,tank:12,seed:52,sky:'#26306b',hc:'#a9b8ff',hi:1.7,sc:'#dfe6ff',si:1.6,gr:'#2f6a5a'}];
const LV=[1,1.45,2.1,3,4.2,5.8,7.8],TH=[0,18,85,300,900,2200,4700],TIME=60,CELL=22,N=4,EDGE=104;
const mm=new T3.Object3D(),col=new T3.Color();
const V=(x=0,y=0,z=0)=>new T3.Vector3(x,y,z);
/* 角を 落とした 積み木 */
function chamfer(b,uvTop){
  const i=.5-b,P=[],U=[];const put=(ps,us)=>{const a=V(...ps[0]),n=V(...ps[1]).sub(a).cross(V(...ps[2]).sub(a)),c=V();ps.forEach(p=>c.add(V(...p)));const o=n.dot(c)>0?ps.map((_,k)=>k):ps.map((_,k)=>ps.length-1-k);for(let k=1;k<ps.length-1;k++)for(const q of[o[0],o[k],o[k+1]]){P.push(...ps[q]);U.push(...(us?us[q]:[.02,.02]))}};
  for(const s of[-.5,.5]){put([[s,-i,-i],[s,i,-i],[s,i,i],[s,-i,i]],[[0,0],[0,1],[1,1],[1,0]]);put([[-i,-i,s],[-i,i,s],[i,i,s],[i,-i,s]],[[0,0],[0,1],[1,1],[1,0]]);put([[-i,s,-i],[i,s,-i],[i,s,i],[-i,s,i]])}
  for(const a of[-1,1])for(const c of[-1,1]){put([[a*.5,c*i,-i],[a*.5,c*i,i],[a*i,c*.5,i],[a*i,c*.5,-i]]);put([[a*.5,-i,c*i],[a*.5,i,c*i],[a*i,i,c*.5],[a*i,-i,c*.5]]);put([[-i,a*.5,c*i],[i,a*.5,c*i],[i,a*i,c*.5],[-i,a*i,c*.5]]);for(const d of[-1,1])put([[a*.5,c*i,d*i],[a*i,c*.5,d*i],[a*i,c*i,d*.5]])}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(P,3));g.setAttribute('uv',new T3.Float32BufferAttribute(U,2));g.computeVertexNormals();return g}
const tex=(w,h,f,rep)=>{const t=new T3.CanvasTexture(sprite(w,h,f,1));t.colorSpace=T3.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(rep,rep)}return t};
class Pool{constructor(geo,mat,n,sc,sh=true){this.m=new T3.InstancedMesh(geo,mat,n);this.m.frustumCulled=false;this.m.castShadow=sh;this.m.receiveShadow=true;this.n=0;this.max=n;mm.position.set(0,-999,0);mm.scale.setScalar(.0001);mm.updateMatrix();for(let i=0;i<n;i++){this.m.setMatrixAt(i,mm.matrix);this.m.setColorAt(i,col.set('#fff'))}sc.add(this.m)}
  add(c){const i=this.n++%this.max;this.m.setColorAt(i,col.set(c));this.m.instanceColor.needsUpdate=true;return i}
  put(i,p,q,s){mm.position.copy(p);mm.quaternion.copy(q);mm.scale.copy(s);mm.updateMatrix();this.m.setMatrixAt(i,mm.matrix);this.m.instanceMatrix.needsUpdate=true}}
const std=(c,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:.55},o));
const ball=(r,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,seg=20)=>{const m=new T3.Mesh(new T3.SphereGeometry(r,seg,Math.round(seg*.7)),typeof c==='string'?std(c):c);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;return m};
/* 主人公 */
function makeChick(){
  const g=new T3.Group(),b=new T3.Group();g.add(b);const yel=std('#ffd02e',{roughness:1}),ora=std('#ff8a1f',{roughness:.5});
  b.add(ball(1,yel,0,1.15,0,1,.98,.98,28),ball(.86,std('#ffe57d',{roughness:1}),0,.98,.22,.96,.92,.96,24));
  // ふわふわの 毛
  const tu=new T3.InstancedMesh(new T3.ConeGeometry(.075,.26,5),yel,150),R=rng(8),up=V(0,1,0);for(let i=0;i<150;i++){const y=1-2*(i+.5)/150,r=Math.sqrt(1-y*y),a=i*2.39996,d=V(Math.cos(a)*r,y,Math.sin(a)*r);const face=d.z>.35&&y>-.75;mm.position.copy(d).multiplyScalar(face?.6:.99).add(V(0,1.15,0));mm.quaternion.setFromUnitVectors(up,d.clone().add(V(0,-.9,0)).normalize());mm.scale.setScalar(.8+R()*.6);mm.updateMatrix();tu.setMatrixAt(i,mm.matrix)}tu.castShadow=true;b.add(tu);
  const eye=[];for(const s of[-1,1]){const e=ball(.15,std('#1c1411',{roughness:.15}),s*.4,1.42,.83,1,1.15,.7,14);e.add(ball(.05,new T3.MeshBasicMaterial({color:'#fff'}),.04,.06,.11,1,1,1,8));b.add(e);eye.push(e);b.add(ball(.17,std('#ff9d8c',{roughness:1}),s*.66,1.15,.7,1,.62,.4,12))}
  const bk=new T3.Group();bk.position.set(0,1.2,.95);const bu=new T3.Mesh(new T3.ConeGeometry(.2,.42,4),ora),bd=new T3.Mesh(new T3.ConeGeometry(.16,.32,4),std('#e56f10'));for(const q of[bu,bd]){q.rotation.set(Math.PI/2,Math.PI/4,0,'YXZ');q.rotation.set(Math.PI/2,0,0);q.castShadow=true}bu.scale.set(1.15,1,.6);bu.position.set(0,.05,.12);bd.scale.set(1.1,1,.5);bd.position.set(0,-.05,.08);bk.add(bu,bd);b.add(bk);
  const wing=[];for(const s of[-1,1]){const w=new T3.Group();w.position.set(s*.92,1.3,-.05);const q=ball(.42,yel,s*.1,-.3,0,.34,1.05,.85,14);w.add(q);b.add(w);wing.push(w)}
  for(const[x,r,h]of[[0,0,.5],[-.12,.5,.36],[.12,-.5,.36]]){const c=new T3.Mesh(new T3.ConeGeometry(.09,h,6),yel);c.position.set(x,2.12+h*.3,0);c.rotation.z=r;c.castShadow=true;b.add(c)}
  const tl=new T3.Mesh(new T3.ConeGeometry(.24,.5,7),yel);tl.position.set(0,1.05,-1.06);tl.rotation.x=-1.9;b.add(tl);
  const foot=[];for(const s of[-1,1]){const f=new T3.Group();f.position.set(s*.42,0,.05);const leg=new T3.Mesh(new T3.CylinderGeometry(.075,.075,.4,8),ora);leg.position.y=.24;leg.castShadow=true;f.add(leg);for(const a of[-.45,0,.45]){const t=ball(.1,ora,Math.sin(a)*.24,.07,Math.cos(a)*.26,.8,.6,2,10);t.rotation.y=a;f.add(t)}g.add(f);foot.push(f)}
  return{g,b,eye,wing,foot,bu,bd,bk}}
/* さいごに 出てくる */
function makeRoom(){
  const g=new T3.Group();const wood=tex(512,512,(c)=>{const R=rng(5);for(let i=0;i<8;i++)for(let k=0;k<2;k++){c.fillStyle=['#c98f56','#c1864d','#d29a61','#bb7f47'][R()*4|0];c.fillRect(k*256+(i%2)*128-128,i*64,256,64);c.fillRect(k*256+(i%2)*128+384,i*64,256,64);c.strokeStyle='rgba(90,50,20,.25)';for(let m=0;m<5;m++){c.beginPath();const y=i*64+8+R()*50;c.moveTo(0,y);c.bezierCurveTo(150,y+R()*10-5,350,y+R()*10-5,512,y);c.stroke()}c.strokeStyle='#8a5a2c';c.lineWidth=2;c.strokeRect(k*256+(i%2)*128,i*64,256,64);c.lineWidth=1}},7);
  const fl=new T3.Mesh(new T3.PlaneGeometry(1500,1500),new T3.MeshStandardMaterial({map:wood,roughness:.6}));fl.rotation.x=-Math.PI/2;fl.position.y=-3;fl.receiveShadow=true;g.add(fl);
  const wp=tex(256,256,c=>{c.fillStyle='#ffe9c9';c.fillRect(0,0,256,256);c.fillStyle='#ffdcae';c.fillRect(0,0,64,256);c.fillRect(128,0,64,256);c.fillStyle='#f7a35c';for(const[x,y]of[[96,64],[224,190]]){circ(c,x,y,9);c.fill();for(let i=0;i<5;i++){circ(c,x+Math.cos(i*TAU/5)*15,y+Math.sin(i*TAU/5)*15,8);c.fill()}}},7);
  const wl=new T3.Mesh(new T3.PlaneGeometry(1500,700),new T3.MeshBasicMaterial({map:wp}));wl.position.set(0,345,-430);g.add(wl);
  const sk=new T3.Mesh(new T3.BoxGeometry(1500,36,12),std('#fff8ec'));sk.position.set(0,15,-424);g.add(sk);
  const cb=chamfer(.05);[[-150,34,-190,64,'#ff5a4e',.3],[-150,92,-196,52,'#3da5ff',.8],[-205,30,-120,58,'#37c46a',-.4],[165,30,-230,60,'#ffb52e',.5]].forEach(([x,y,z,s,c,r])=>{const m=new T3.Mesh(cb,std(c));m.position.set(x,y-3,z);m.scale.setScalar(s);m.rotation.y=r;m.castShadow=true;g.add(m)});
  // かあさん
  const h=new T3.Group(),w=std('#fffaf0',{roughness:1}),red=std('#ee3b32'),ora=std('#ffab2e');
  h.add(ball(34,w,0,62,0,1,.95,1.12,30),ball(21,w,0,104,16,1,1.08,1,26),ball(17,w,0,86,10,1.1,1.3,1,20));
  for(const[y,z,r]of[[128,24,7],[131,14,8.5],[127,4,7]])h.add(ball(r,red,0,y,z,.5,1.1,1,14));
  for(const s of[-1,1]){h.add(ball(3.3,std('#1c1411',{roughness:.2}),s*10,108,33,1,1.2,.7,14));h.add(ball(1.1,new T3.MeshBasicMaterial({color:'#fff'}),s*9.2,110,35.6,1,1,1,8));h.add(ball(4.6,std('#ffb3a2',{roughness:1}),s*14.5,100,29,1,.6,.5,12));h.add(ball(4,red,s*3,88,36,.8,1.6,.7,12));
    const l=new T3.Mesh(new T3.CylinderGeometry(3,3,34,10),ora);l.position.set(s*13,14,0);l.castShadow=true;h.add(l);for(const a of[-.5,0,.5]){const t=ball(4,ora,s*13+Math.sin(a)*11,1,Math.cos(a)*11,.9,.7,3,10);t.rotation.y=a;h.add(t)}}
  const bk=new T3.Mesh(new T3.ConeGeometry(6,15,6),ora);bk.position.set(0,101,42);bk.rotation.x=Math.PI/2;h.add(bk);
  const wg=[];for(const s of[-1,1]){const q=new T3.Group();q.position.set(s*32,74,2);q.add(ball(18,w,s*4,-12,0,.42,1.2,1.1,18));h.add(q);wg.push(q)}
  for(const a of[-.5,0,.5]){const t=new T3.Mesh(new T3.ConeGeometry(9,36,8),w);t.position.set(Math.sin(a)*14,82,-40);t.rotation.set(-1,0,-a*.7);h.add(t)}
  // エプロン
  const ap=new T3.Mesh(new T3.SphereGeometry(35.2,24,16,Math.PI*.18,Math.PI*.64,Math.PI*.38,Math.PI*.42),std('#ff7d9c',{side:T3.DoubleSide}));ap.position.set(0,62,0);ap.scale.set(1,.96,1.13);h.add(ap);const pk=new T3.Mesh(new T3.SphereGeometry(36,16,8,Math.PI*.38,Math.PI*.24,Math.PI*.56,Math.PI*.14),std('#fff3d6',{side:T3.DoubleSide}));pk.position.copy(ap.position);pk.scale.copy(ap.scale);h.add(pk);
  h.position.set(18,-3,-165);g.add(h);g.hen=h;g.wg=wg;g.visible=false;return g}

const def={id:'dospiyo',bg:'#8fd3ff',gl:true,quit:{bg:'rgba(40,30,10,.45)',fg:'#fff'},
 thumb(g,w,h,t){
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#ffb648');q.addColorStop(1,'#ffe9a3');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.save();g.translate(w*.66,h*.9);g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++){g.rotate(TAU/14);g.beginPath();g.moveTo(0,0);g.lineTo(-22,-500);g.lineTo(22,-500);g.fill()}g.restore();
  const bl=(x,bw,bh,c,d)=>{g.fillStyle=c;rr(g,x,h-bh,bw,bh+20,4);g.fill();g.fillStyle='rgba(255,255,255,.6)';for(let y=h-bh+9;y<h-4;y+=16)for(let k=0;k<d;k++){rr(g,x+7+k*(bw-8)/d,y,(bw-8)/d-7,8,2);g.fill()}};
  bl(w*.36,34,h*.42,'#e2725b',2);bl(w*.9,46,h*.5,'#4a8fd4',3);
  const k=Math.abs(Math.sin(t*3)),s=h*.36;g.save();g.translate(w*.66,h*.98-k*h*.09);g.scale(1+(1-k)*.06,1-(1-k)*.06);g.rotate(Math.sin(t*3)*.05);
  g.fillStyle='#ff8a1f';for(const a of[-1,1]){ell(g,a*s*.36,4,s*.22,s*.09);g.fill()}
  g.fillStyle='#ffd02e';circ(g,0,-s*1.02,s);g.fill();g.fillStyle='#ffe88f';ell(g,0,-s*.8,s*.72,s*.7);g.fill();g.fillStyle='#ffc400';for(const a of[-1,1]){ell(g,a*s*.98,-s*.95,s*.2,s*.42,-a*(.5+k*.6));g.fill()}
  g.strokeStyle='#ffc400';g.lineWidth=s*.12;g.lineCap='round';for(const a of[-.4,0,.4]){g.beginPath();g.moveTo(0,-s*1.96);g.quadraticCurveTo(a*s*.4,-s*2.15,a*s*.8,-s*2.2);g.stroke()}
  g.fillStyle='#241a12';for(const a of[-1,1]){ell(g,a*s*.4,-s*1.25,s*.12,s*.15);g.fill()}g.fillStyle='#fff';for(const a of[-1,1]){circ(g,a*s*.4+s*.04,-s*1.3,s*.045);g.fill()}
  g.fillStyle='#ff9d8c';for(const a of[-1,1]){ell(g,a*s*.66,-s*1.0,s*.15,s*.09);g.fill()}g.fillStyle='#f47b12';poly(g,[[-s*.2,-s*1.08],[0,-s*1.2],[s*.2,-s*1.08],[0,-s*(.94-k*.1)]]);g.fill();g.restore();
  bl(w*.48,40,h*.24,'#54b07a',2);bl(w*.8,34,h*.2,'#f0f0f0',2);
  const sz=Math.min(40,w*.105);g.save();g.translate(18,h*.3);g.rotate(-.05);otext(g,'ずしん！',0,0,sz*.8,F,'#fff','#b3261e',7,'left');otext(g,'ドスピヨ',0,sz*1.12,sz*1.18,F,'#ffe14a','#b3261e',9,'left');g.restore();
 },
 create(H){
  const scene=new T3.Scene(),SKY=new T3.Color('#9fdcff');scene.background=SKY;scene.fog=new T3.Fog(SKY,40,90);
  const cam=new T3.PerspectiveCamera(42,390/H,.5,1600);
  const hemi=new T3.HemisphereLight('#f4fbff','#c9b58a',1.75),sun=new T3.DirectionalLight('#fff1d2',2.5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.bias=-.0006;sun.shadow.normalBias=.06;scene.add(hemi,sun,sun.target);
  const gt=tex(512,512,c=>{const u=512/CELL;c.fillStyle='#5b616e';c.fillRect(0,0,512,512);c.fillStyle='#d9d3c4';const e=3*u;rr(c,e,e,512-e*2,512-e*2,18);c.fill();c.fillStyle='#8ccf6a';rr(c,e+14,e+14,512-e*2-28,512-e*2-28,12);c.fill();c.strokeStyle='#ffe07a';c.lineWidth=7;c.setLineDash([34,26]);c.strokeRect(0,0,512,512);c.setLineDash([]);c.fillStyle='#fff';for(let i=0;i<4;i++){const q=8+i*16;c.fillRect(q,e+16,9,34);c.fillRect(512-q-9,e+16,9,34);c.fillRect(e+16,q,34,9);c.fillRect(e+16,512-q-9,34,9)}},2*N+1);
  const gd=new T3.Mesh(new T3.PlaneGeometry(CELL*(2*N+1),CELL*(2*N+1)),new T3.MeshStandardMaterial({map:gt,roughness:.95}));gd.rotation.x=-Math.PI/2;gd.receiveShadow=true;scene.add(gd);const s0=shell.load();
  const gmat=std('#6bb84f',{roughness:1}),mat=new T3.Mesh(new T3.BoxGeometry(CELL*(2*N+1)+16,3,CELL*(2*N+1)+16),gmat);mat.position.y=-1.55;mat.receiveShadow=true;scene.add(mat);
  const outer=new T3.Mesh(new T3.PlaneGeometry(1400,1400),gmat);outer.rotation.x=-Math.PI/2;outer.position.y=-.2;scene.add(outer);
  // 部品の 山
  const winT=tex(128,64,(c)=>{c.fillStyle='#fff';c.fillRect(0,0,128,64);for(let i=0;i<3;i++){c.fillStyle='#48627c';rr(c,12+i*38,14,28,36,4);c.fill();c.fillStyle='#9cc4e4';c.beginPath();c.moveTo(14+i*38,40);c.lineTo(30+i*38,16);c.lineTo(38+i*38,16);c.lineTo(14+i*38,48);c.fill()}});
  const litT=tex(128,64,(c)=>{c.fillStyle='#000';c.fillRect(0,0,128,64);for(const[i,k]of[[0,'#ffd76a'],[1,'#ffefb0'],[2,'#6a5530']]){c.fillStyle=k;rr(c,12+i*38,14,28,36,4);c.fill()}}),winM=new T3.MeshStandardMaterial({map:winT,roughness:.5,emissive:'#ffffff',emissiveMap:litT,emissiveIntensity:0});
  const wh=std('#ffffff'),roofG=new T3.CylinderGeometry(.0001,.7071,1,4,1);roofG.rotateY(Math.PI/4);
  const P={box:new Pool(chamfer(.07),wh,1500,scene),win:new Pool(chamfer(.05),winM,1100,scene),roof:new Pool(roofG,std('#ffffff',{flatShading:true}),220,scene),cyl:new Pool(new T3.CylinderGeometry(.5,.5,1,10),wh,900,scene),sph:new Pool(new T3.IcosahedronGeometry(.5,2),std('#ffffff',{roughness:.9}),900,scene),dust:new Pool(new T3.IcosahedronGeometry(.5,1),new T3.MeshStandardMaterial({color:'#fff',roughness:1,transparent:true,opacity:.85}),130,scene,false)};
  const objs=[],Y=V(0,1,0);let R=rng(77),total=1;
  // parts: [種類, 色, x,y,z, sx,sy,sz]
  const obj=(x,z,hw,hd,need,pts,parts,rot=0,o={})=>{const q=new T3.Quaternion().setFromAxisAngle(Y,rot);const e=Object.assign({x,z,hw,hd,need,pts,rot,q,alive:true,wob:0,h:0},o);e.parts=parts.map(a=>{const pool=P[a[0]],i=pool.add(a[1]),s=V(a[5],a[6],a[7]),l=V(a[2],a[3],a[4]);e.h=Math.max(e.h,a[3]+a[6]/2);return{pool,i,s,l}});place(e);objs.push(e);return e};
  const place=(e,tilt=0)=>{const sy=e.sy===undefined?1:e.sy;const q=tilt?e.q.clone().multiply(new T3.Quaternion().setFromAxisAngle(V(0,0,1),tilt)):e.q;for(const p of e.parts)p.pool.put(p.i,V(p.l.x,p.l.y*sy,p.l.z).applyQuaternion(q).add(V(e.x,0,e.z)),q,sy===1?p.s:V(p.s.x,p.s.y*sy,p.s.z))};
  const pc=a=>a[R()*a.length|0];
  const K={
   flower:(x,z)=>obj(x,z,.3,.3,0,1,[['cyl','#4fae4a',0,.3,0,.12,.6,.12],['sph',pc(['#ff6f91','#fff','#ffd23f','#b98cff']),0,.72,0,.55,.4,.55]]),
   mush:(x,z)=>obj(x,z,.4,.4,0,1,[['cyl','#fff3dc',0,.3,0,.3,.6,.3],['sph','#f2503b',0,.68,0,.95,.6,.95]]),
   bench:(x,z,r)=>obj(x,z,1,.5,0,2,[['box','#c9803f',0,.55,0,1.9,.16,.7],['box','#c9803f',0,.95,-.3,1.9,.5,.12],['box','#5b616e',-.7,.25,0,.14,.5,.6],['box','#5b616e',.7,.25,0,.14,.5,.6]],r),
   cone:(x,z)=>obj(x,z,.35,.35,0,1,[['roof','#ff7a1f',0,.5,0,.7,1,.7],['box','#ff7a1f',0,.06,0,.8,.12,.8]]),
   post:(x,z)=>obj(x,z,.4,.4,0,2,[['cyl','#e23b35',0,.6,0,.65,1.2,.65],['sph','#e23b35',0,1.2,0,.7,.4,.7],['box','#2a2320',0,.95,.3,.3,.08,.1]]),
   lamp:(x,z)=>obj(x,z,.3,.3,1.4,2,[['cyl','#4a5060',0,1.6,0,.16,3.2,.16],['sph','#fff4b8',0,3.3,0,.6,.6,.6]]),
   tree:(x,z)=>{const c=pc(['#3fa85a','#56b84c','#2f9464']);return obj(x,z,.7,.7,1.4,3,[['cyl','#9a6a3f',0,.7,0,.4,1.4,.4],['sph',c,0,2.1,0,2.2,2,2.2],['sph',c,.3,3.1,.1,1.4,1.3,1.4]])},
   fence:(x,z,r)=>obj(x,z,r?.2:1.2,r?1.2:.2,0,1,[['box','#fff',0,.75,0,2.4,.16,.12],['box','#fff',0,.4,0,2.4,.16,.12],['box','#fff',-.8,.5,0,.16,1,.16],['box','#fff',.8,.5,0,.16,1,.16]],r?Math.PI/2:0),
   car:(x,z,r,v,c)=>{c=c||pc(['#ef4a3c','#3d8bff','#ffc531','#ffffff','#35b97a','#ff8ab3']);return obj(x,z,1,1,1.4,5,[['box',c,0,.62,0,3,.7,1.5],['win',c,-.15,1.2,0,1.7,.66,1.34],['cyl','#2a2c33',-.9,.3,0,.62,.62,.62],['cyl','#2a2c33',.9,.3,0,.62,.62,.62]],r,{car:v,home:[x,z]})},
   house:(x,z,r)=>{const c=pc(['#fff1d6','#ffd9c2','#d9ecff','#e8f7d2']),f=pc(['#e2553f','#3f7fd0','#3aa06a','#8d5bc4','#f08a2c']);return obj(x,z,2.3,2.1,2.05,14,[['win',c,0,1.5,0,4.4,3,4],['roof',f,0,4,0,5.6,2.2,5.2],['box',c,1.3,4.2,-.6,.7,1.8,.7],['box','#8a5a34',0,.8,2.05,1,1.6,.14]],r)},
   shop:(x,z,r)=>{const f=pc(['#ff6f61','#2fb5a5','#ffb52e','#6d8dff']);return obj(x,z,3,2.6,2.9,24,[['box','#fff7e6',0,1.6,0,5.8,3.2,5],['box',f,0,3,2.9,5.9,.5,1.5],['win','#ffffff',0,4.6,0,5.6,2.8,4.8],['box',f,0,6.2,0,6,.5,5.2],['box','#fff',0,7.1,.4,3.6,1.5,.4],['sph',f,0,7.1,.7,1.1,1.1,.4]],r)},
   mid:(x,z)=>{const c=pc(['#f28f6a','#6fb7e8','#f3d06b','#b9a3e8','#8fd1a8']),n=4+(R()*3|0),p=[];for(let i=0;i<n;i++)p.push(['win',c,0,1.35+i*2.7,0,5.8,2.7,5.8]);p.push(['box','#fff',0,n*2.7+.2,0,6.2,.5,6.2],['cyl','#d0d5dd',1.2,n*2.7+1.3,1,1.7,1.7,1.7]);return obj(x,z,3,3,4.1,46,p)},
   tower:(x,z)=>{const c=pc(['#5aa9e6','#f4f4f4','#ff8f6b','#4fc0a8','#ffce54','#9d8df1']),n=8+(R()*5|0),p=[];for(let i=0;i<n;i++){const s=i>n*.7?5.2:6.6;p.push(['win',c,0,1.6+i*3.2,0,s,3.2,s])}p.push(['box','#fff',0,n*3.2+.3,0,5.6,.6,5.6],['cyl','#e8463c',0,n*3.2+2.4,0,.5,3.6,.5]);return obj(x,z,3.4,3.4,5.7,95,p)},
   land:(x,z)=>{const p=[];for(let i=0;i<15;i++){const s=8.5*(1-i/19);p.push([i%2?'box':'win',i%2?'#ffffff':'#ff4d4d',0,1.7+i*3.4,0,s,3.4,s])}p.push(['sph','#ffd23f',0,54,0,7,7,7],['cyl','#ff4d4d',0,60,0,.7,8,.7]);return obj(x,z,4.4,4.4,7.6,300,p,0,{land:1})},
   // まつりの やたい・ちょうちん・かんらん車、おもちゃの せんしゃ
   yatai:(x,z,r)=>{const f=pc(['#ff5a4e','#3d8bff','#ffb52e','#35b97a']);return obj(x,z,1.7,1.3,1.4,8,[['box','#d99a5b',0,.6,0,3.2,1.2,2.2],['cyl','#8a5a34',-1.5,1.6,1,.14,3.2,.14],['cyl','#8a5a34',1.5,1.6,1,.14,3.2,.14],['box',f,0,3,0,3.7,.4,2.8],['box','#ffffff',-.95,2.65,1.35,.7,.5,.1],['box','#ffffff',.95,2.65,1.35,.7,.5,.1],['sph',pc(['#ff6f91','#ffd23f','#ffffff']),0,1.45,.3,.7,.6,.7]],r)},
   chou:(x,z)=>obj(x,z,.4,.4,0,2,[['cyl','#6b4a30',0,1.2,0,.14,2.4,.14],['sph','#ff5236',0,2.6,0,.9,1.1,.9],['box','#2a2320',0,3.2,0,.45,.14,.45]]),
   wheel:(x,z)=>{const p=[['box','#ffffff',-3,5.4,-1.2,.9,10.8,.9],['box','#ffffff',3,5.4,-1.2,.9,10.8,.9],['box','#ff6f61',0,.6,0,9,1.2,4]],n=12;for(let i=0;i<n;i++){const a=i*TAU/n,c=Math.cos(a),s=Math.sin(a);for(const q of[2.4,4.8])p.push(['sph','#ffe9c9',c*q,12+s*q,0,1.1,1.1,1.1]);p.push(['box',['#ff5a4e','#ffd23f','#3da5ff','#37c46a'][i%4],c*8,12+s*8,0,2.6,2.3,2.2])}p.push(['sph','#ff5a4e',0,12,.4,3,3,2.4]);return obj(x,z,4.6,2.6,4.1,300,p,0,{land:1})},
   tank:(x,z)=>obj(x,z,1.3,1.3,2.05,12,[['box','#3f8f5a',0,.95,0,2.4,.9,2.9],['box','#2f3a36',-1.25,.55,0,.6,1.1,3.2],['box','#2f3a36',1.25,.55,0,.6,1.1,3.2],['sph','#57b374',0,1.7,0,1.8,1.4,1.8],['cyl','#ffd23f',0,2.2,0,.5,1.1,.5]],0,{tank:rnd(1,3)})
  };
  const town=si=>{const Z=ST[si];R=rng(Z.seed);objs.length=0;for(const k in P){const m=P[k];mm.position.set(0,-999,0);mm.scale.setScalar(.0001);mm.updateMatrix();for(let i=0;i<m.max;i++)m.m.setMatrixAt(i,mm.matrix);m.m.instanceMatrix.needsUpdate=true;m.n=0;m.m.count=m.max}
   SKY.set(Z.sky);scene.background=SKY;scene.fog.color=SKY;hemi.color.set(Z.hc);hemi.intensity=Z.hi;sun.color.set(Z.sc);sun.intensity=Z.si;gmat.color.set(Z.gr);gd.material.color.set(si===2?'#8b93c4':si===1?'#fff2e6':'#ffffff');winM.emissiveIntensity=[0,.35,1][si];
  for(let i=-N;i<=N;i++)for(let j=-N;j<=N;j++){const r=Math.max(Math.abs(i),Math.abs(j)),x=i*CELL,z=j*CELL,a=()=>(R()-.5)*12;
   if(r===0){for(let k=0;k<11;k++)K.flower(x+a(),z+a());K.mush(3,-4);K.mush(-3.6,-3);K.bench(-4,3,.4);K.bench(4.5,2,-.6);for(const f of[-4.6,0,4.6]){K.fence(f,-7.4,0);K.fence(-7.4,f,1);K.fence(7.4,f,1)}K.tree(-5.6,-5.6);K.tree(5.6,-5.6)}
   else if(r===1){K.house(x-3.6,z-3.2,0);K.house(x+3.6,z-3.2,0);if(R()<.6)K.house(x+(R()<.5?-3.6:3.6),z+4,0);for(let k=0;k<5;k++)K[pc(['flower','mush','bench','post','flower'])](x+a(),z+1+R()*5,R()*3);K.tree(x+6.6,z+6.6);K.tree(x-6.6,z+6.6);K.fence(x-3,z+7.4,0);K.fence(x+3,z+7.4,0);if(si===1)for(const u of[-7,0,7])K.chou(x+u,z+9.2)}
   else if(r===2){for(const[u,v]of[[-3.8,-3.8],[3.8,-3.8],[-3.8,3.8],[3.8,3.8]]){if(si===1&&R()<.6){K.yatai(x+u-1.6,z+v,0);K.yatai(x+u+2,z+v-.4,0)}else if(R()<.48)K.shop(x+u,z+v,0);else K.house(x+u,z+v,0)}K.tree(x,z);K.tree(x+7,z);K.cone(x-7.6,z+7.6);K.post(x+7.6,z+7.6)}
   else if(si===1&&i===0&&j===-3){K.wheel(x,z);for(const u of[-8,-5,5,8])K.chou(x+u,z+8)}
   else if(r===3){for(const[u,v]of[[-4,-4],[4,-4],[-4,4],[4,4]]){const q=R();if(q<.62)K.mid(x+u,z+v);else K.shop(x+u,z+v,0)}K.tree(x,z);K.lamp(x-8,z+8);K.lamp(x+8,z-8)}
   else if(si===2&&i===0&&j===-N){K.land(x,z);for(const u of[-7,7])for(const v of[-7,7])K.tree(x+u,z+v)}
   else{const o=R()*3|0;if(o===0)K.tower(x,z);else for(const[u,v]of[[-4,-4],[4,4],[4,-4],[-4,4]].slice(0,2+(o>1?1:0)))R()<.75?K.tower(x+u,z+v):K.mid(x+u,z+v);K.tree(x-7,z);K.tree(x+7,z+1)}
   if(r<=2){K.lamp(x+8.4,z+8.4)}}
  for(let k=0;k<Z.tank;k++){const a=k*TAU/Z.tank+.4,q=24+(k%3)*15;K.tank(Math.round((Math.cos(a)*q-11)/CELL)*CELL+11,Math.sin(a)*q)}
  for(let k=0;k<44;k++){const L=(-N+(R()*(2*N)|0)+.5)*CELL*(1)|0,ln=((R()*5|0)-2.5)*CELL,hz=R()<.5,s=R()<.5?1:-1,al=(R()-.5)*(k<26?70:180);const line=Math.round((ln+CELL/2)/CELL)*CELL-CELL/2;hz?K.car(al,line+s*1.5,s>0?0:Math.PI,[s*(3+R()*4),0]):K.car(line-s*1.5,al,s>0?-Math.PI/2:Math.PI/2,[0,s*(3+R()*4)])}
  for(const k in P)if(k!=='dust')P[k].m.count=Math.min(P[k].n,P[k].max);
  total=objs.length};
  let st=s0?clamp(s0.st|0,0,2):0,left=s0&&s0.l||[],ez=0;town(st);
  const C=makeChick();scene.add(C.g);
  const ring=new T3.Mesh(new T3.TorusGeometry(1,.06,8,48),new T3.MeshBasicMaterial({color:'#fff7c0',transparent:true,opacity:.9}));ring.rotation.x=Math.PI/2;ring.visible=false;scene.add(ring);
  let room=null;
  /* --- 状態 --- */
  const d={mode:'title',t:0,mt:0,time:TIME,pts:0,lv:0,S:1,Sv:0,x:0,z:2.5,vx:0,vz:0,dir:0,ph:0,gauge:0,combo:0,ct:0,best:0,broke:0,shake:0,shout:0,land:0,objs,get st(){return st},LV,ST,all:0,shots:[]};
  let popT=0,bodies=[],pops=[],puffs=[],joy=null,downT=0,moved=0,camD=0,camY=0,flash=0,msg=null,music=null,tip=3,step=0,hit=0;
  const eb=endButtons({font:F,fg:'#7a3d00',bg:'#fff6d8',ac:'#e8402a',acfg:'#fff',r:16,line:'#7a3d00',lw:2.5}),BS6={font:F,fg:'#7a3d00',bg:'#fff6d8',ac:'#e8402a',acfg:'#fff',r:16,line:'#7a3d00',lw:2.5},nb=buttons(BS6,[{s:'つぎの 町へ',f:()=>begin(st+1)},{s:'えらぶ',f:shell.menu}]),rb=retryButtons(BS6,()=>{ez++;begin(st,1)});
  const stars=()=>{const n=left.filter(q=>q>=9).length;return n>=3?3:n>=1?2:1};
  // せんしゃの 玉
  const balls=[];for(let i=0;i<10;i++){const m=new T3.Mesh(new T3.SphereGeometry(.5,12,8),std('#ff4a35',{emissive:'#ff2a10',emissiveIntensity:.4}));m.visible=false;m.castShadow=true;scene.add(m);balls.push({m,on:0,v:V(),t:0})}
  d.shots=balls;
  const pop=(s,x,y,z,sz,c='#fff')=>{if(sz<1.5&&d.t-popT<.13)return;popT=d.t;if(pops.length>4)pops.shift();pops.push({s,x,y,z,sz,c,t:0,r:rnd(-.2,.2)})};
  const puff=(x,y,z,s,n)=>{for(let i=0;i<n;i++){const a=rnd(TAU),i2=P.dust.add('#fff');puffs.push({i:i2,p:V(x,y,z),v:V(Math.cos(a)*s*rnd(1,3),rnd(.5,2)*s,Math.sin(a)*s*rnd(1,3)),s:s*rnd(.6,1.3),t:0,d:rnd(.35,.7)})}};
  /* --- 音 --- */
  const chirp=(k=1,v=.12)=>{const f=2500/Math.pow(d.S,.62)*k;au.tone({type:'triangle',f,to:f*1.6,d:.06,r:.04,v});au.tone({type:'triangle',t:au.now+.09,f:f*1.5,to:f*.9,d:.09,r:.06,v})};
  const stompS=()=>{const s=d.S;au.tone({f:150/Math.sqrt(s)+30,to:32,d:.1+.03*s,v:.16+.05*s,r:.1});if(s>2)au.noise({f:260,ft:'lowpass',d:.12+.03*s,v:.05*s})};
  const crash=(big,pan)=>{au.noise({f:big?700:1900,ft:'lowpass',to:big?90:500,d:big?.6:.22,v:big?.42:.24,pan,rev:big?.3:0});au.tone({type:'square',f:rnd(500,900)/(big?3:1),to:120,d:.07,v:.05,pan});if(big)au.tone({f:90,to:28,d:.4,v:.4})};
  const BS=[36,0,31,0,36,0,39,38, 36,0,31,0,36,0,43,41, 41,0,36,0,41,0,44,43, 38,0,43,0,31,0,35,35],ML=[72,0,72,75,0,74,72,0, 67,0,0,0,68,67,65,67, 77,0,77,80,0,79,77,0, 74,0,71,0,67,0,0,0, 72,0,72,75,0,74,72,0, 79,0,0,0,80,79,77,75, 77,0,75,0,74,0,71,0, 72,0,0,72,72,0,0,0];
  const song=(n,t)=>{const lv=d.lv,b=BS[n%32];if(b){au.tone({type:'sawtooth',f:mtof(b),t,d:.13,v:.17,lp:420,lpt:200,a:.012,r:.06});au.tone({type:'triangle',f:mtof(b+12),t,d:.12,v:.08,a:.01})}
   if(n%4===0)au.tone({f:n%8?95:120,to:45,t,d:.13,v:.3});if(n%4===2)au.noise({f:2600,t,d:.09,v:.1,q:.6});if(lv>1&&n%2)au.noise({ft:'highpass',f:7000,t,d:.03,v:.05});
   const m=ML[n%64];if(m&&n>=32){au.tone({type:'triangle',f:mtof(m+(lv<3?12:0)),t,d:.02,v:.13,pl:1,r:.25,fm:1.2,fr:4,fd:.05});if(lv>3)au.tone({type:'sawtooth',f:mtof(m-12),t,d:.17,v:.075,lp:1300,a:.02,r:.07,vib:3})}
   if(lv>4&&n%32===0)au.noise({ft:'highpass',f:4000,t,d:1.1,v:.09});};
  /* --- こわす --- */
  function smash(e,dx,dz,pw,ch=0){if(!e.alive)return;e.alive=false;d.broke++;d.pts+=e.pts;d.gauge=Math.min(1,d.gauge+e.pts/(30+d.pts*.3));d.combo++;d.ct=1.1;d.best=Math.max(d.best,d.combo);const big=e.need>2.5;
   const l=hyp(dx,dz)||1;dx/=l;dz/=l;for(const p of e.parts){const w=p.l.clone().applyQuaternion(e.q);bodies.push({p,pos:V(e.x+w.x,w.y,e.z+w.z),v:V(dx*pw*rnd(.5,1.2)+rnd(-2,2)*Math.sqrt(pw)*.5+w.x*.6,rnd(3,9)+pw*.35+w.y*.12,dz*pw*rnd(.5,1.2)+rnd(-2,2)*Math.sqrt(pw)*.5+w.z*.6),q:e.q.clone(),ax:V(rnd(-1,1),rnd(-1,1),rnd(-1,1)).normalize(),av:rnd(2,8),t:0,hit:false,ch,big:p.s.x>3,s:p.s.clone()})}
   puff(e.x,1,e.z,Math.max(.7,e.hw*.9),big?7:3);const pan=(e.x-d.x)/(10*d.S);crash(big,pan);d.shake=Math.max(d.shake,big?.5:.12);
   if(big||Math.random()<.25)pop(e.land?'ドッガーン！！':big?pick(['ズシン！','ガラガラッ','ドカーン！','バリーン！']):pick(['ポコッ','ガシャ！','ぽいっ']),e.x,Math.min(e.h,14)*.6+1,e.z,big?1.25:.8,big?'#ffe14a':'#fff');
   if(e.land){d.land=1;msg={s:ST[st].land+'を たおした！',t:0};flash=.7;d.shake=1.4}
   while(d.lv<LV.length-1&&d.pts>=TH[d.lv+1]){d.lv++;d.Sv=9;flash=.35;msg={s:'でっかく なった！',t:0};au.tone({type:'square',f:330,to:990,d:.35,v:.12,lp:2400});[0,4,7,12].forEach((q,i)=>au.tone({type:'triangle',f:mtof(67+q),t:au.now+i*.07,d:.12,v:.16,rev:.3}));chirp(.9,.2)}}
  function shout(){if(d.gauge<1||d.shout>0||d.mode!=='play')return;d.gauge=0;d.shout=.001;const f=1500/Math.pow(d.S,.55);au.tone({type:'sawtooth',f:f*.8,to:f*1.5,d:.55,sl:.2,v:.24,vib:f*.05,vr:17,lp:4200,rev:.6,r:.2});au.tone({type:'square',f:f*.4,to:f*.72,d:.5,v:.12,lp:2500})}
  function begin(n,again){if(n!==st)ez=0;st=n;bodies=[];puffs=[];pops=[];balls.forEach(b=>{b.on=0;b.m.visible=false});ring.visible=false;town(st);
   Object.assign(d,{time:ST[st].time+Math.min(24,ez*7),pts:0,lv:0,S:1,Sv:0,x:0,z:2.5,vx:0,vz:0,dir:0,gauge:0,combo:0,ct:0,broke:0,shout:0,land:0,shake:0});camD=0;joy=null;msg=null;flash=.6;start()}
  const won=()=>ST[st].land?d.land:d.lv>=ST[st].lv;
  function over(ok){d.all+=d.broke;joy=null;music&&music.stop();if(ok){left[st]=d.time;if(st===2){finish();return}shell.save({st:st+1,l:left});d.mode='clear';[60,64,67,72].forEach((m,i)=>au.tone({type:'triangle',f:mtof(m),t:au.now+i*.1,d:.2,v:.16,rev:.3}));chirp(1.2,.2)}else{d.mode='lose';[60,57,53,48].forEach((m,i)=>au.tone({type:'triangle',f:mtof(m),t:au.now+i*.2,d:.22,v:.14,rev:.3}))}d.mt=0}
  function shoot(e){const b=balls.find(b=>!b.on);if(!b)return;const l=hyp(d.x-e.x,d.z-e.z)||1,sp=9+d.S*1.6;b.on=1;b.t=0;b.m.visible=true;b.m.scale.setScalar(.8+d.S*.22);b.m.position.set(e.x,1.9,e.z);b.v.set((d.x-e.x)/l*sp,0,(d.z-e.z)/l*sp);e.wob=.3;au.tone({type:'square',f:320,to:120,d:.1,v:.09,pan:(e.x-d.x)/(10*d.S)});puff(e.x,2,e.z,.5,2)}
  function start(){d.mode='play';d.mt=0;d.time=ST[st].time+Math.min(24,ez*7);music=au.loop(.185,song);chirp(1,.2)}
  function finish(){d.mode='fin';d.mt=0;joy=null;music&&music.stop();room=makeRoom();scene.add(room)}
  let finS=0;const Z6=()=>ST[st].goal.replace('なろう','なれなかった').replace('たおそう','たおせなかった');
  const api={scene,camera:cam,dbg:d,
   resize(h){H=h;cam.aspect=390/h;cam.updateProjectionMatrix()},
   update(dt){d.t+=dt;d.mt+=dt;music&&music.update();
    const S=LV[d.lv];d.Sv+=((S-d.S)*130-d.Sv*11)*dt;d.S+=d.Sv*dt;
    // うごく
    let tx=0,tz=0;if(joy&&d.mode==='play'){const l=hyp(joy.dx,joy.dy);if(l>6){const k=Math.min(1,l/42);tx=joy.dx/l*k;tz=joy.dy/l*k}}
    const sp=8.2*Math.pow(S,.86)*(d.shout>0&&d.shout<.35?.15:1),ac=1-Math.exp(-9*dt);d.vx+=(tx*sp-d.vx)*ac;d.vz+=(tz*sp-d.vz)*ac;const v=hyp(d.vx,d.vz);
    if(d.mode==='play'){d.x=clamp(d.x+d.vx*dt,-EDGE,EDGE);d.z=clamp(d.z+d.vz*dt,-EDGE,EDGE);if(tx||tz)d.dir+=angd(d.dir,Math.atan2(tx,tz))*(1-Math.exp(-12*dt));
     if(won()){if((d.wt=(d.wt||0)+dt)>(st===2?1.3:1)){d.wt=0;over(1)}}else{d.wt=0;d.time-=dt;if(d.time<=0){d.time=0;over(0)}}
     // せんしゃと 玉
     for(const e of objs)if(e.tank!==undefined&&e.alive){const l=hyp(e.x-d.x,e.z-d.z);if(l<9+d.S*5&&(e.tank-=dt)<=0){e.tank=rnd(2.4,3.6);shoot(e)}}
     for(const b of balls)if(b.on){b.t+=dt;b.m.position.addScaledVector(b.v,dt);const q=hyp(b.m.position.x-d.x,b.m.position.z-d.z);if(d.shout>.3&&q<d.S*6){b.on=0;b.m.visible=false;puff(b.m.position.x,1.5,b.m.position.z,.5,3)}else if(q<d.S*.85+.4){b.on=0;b.m.visible=false;d.time=Math.max(.1,d.time-2);d.combo=0;hit=.35;d.shake=.4;d.vx+=b.v.x*.9;d.vz+=b.v.z*.9;pop('−2びょう',d.x,d.S*2.6,d.z,1.2,'#ff8a7a');au.tone({type:'square',f:260,to:90,d:.2,v:.15});au.noise({f:900,to:200,d:.15,v:.2})}else if(b.t>3){b.on=0;b.m.visible=false}}
     if(d.mode==='play'){}
     if(d.time<10&&Math.floor(d.time)!==Math.floor(d.time+dt)&&!won())au.tone({type:'square',f:880,d:.05,v:.09});
     // ぶつかる
     const r=d.S*.95;for(const e of objs){if(!e.alive)continue;const ex=d.x-e.x,ez=d.z-e.z;if(Math.abs(ex)>e.hw+r+1||Math.abs(ez)>e.hd+r+1)continue;const cx=clamp(ex,-e.hw,e.hw),cz=clamp(ez,-e.hd,e.hd),ddx=ex-cx,ddz=ez-cz,q=hyp(ddx,ddz);if(q>=(S>=e.need?r:r*.8))continue;
      if(S>=e.need)smash(e,-ex+d.vx*.3,-ez+d.vz*.3,4+v*.85+S*1.4);else if(e.need<=S*2.3&&(tx||tz)&&(e.push=(e.push||0)+dt)>(e.need<=S*1.5?.65:1.5))smash(e,-ex,-ez,4+S*1.4);else{const r=d.S*.95*.8;if(q>.001){d.x+=ddx/q*(r-q);d.z+=ddz/q*(r-q)}else if(Math.abs(ex)/e.hw>Math.abs(ez)/e.hd)d.x=e.x+Math.sign(ex||1)*(e.hw+r);else d.z=e.z+Math.sign(ez||1)*(e.hd+r);if(!e.wob){e.wob=.4;if(v>2){hit=.25;au.tone({f:170,to:90,d:.09,v:.18});if(tip<=0||e.need-S<9)pop('まだ むり！',d.x,d.S*2.6,d.z,.7,'#fff')}}}}
     if(d.ct>0&&(d.ct-=dt)<=0)d.combo=0}
    if(tip>0&&d.mode==='play'&&d.broke>2)tip-=dt;
    // 歩く
    const pw=d.ph;d.ph+=v*dt*2.4/Math.pow(d.S,.86);const run=d.mode==='clear'||d.mode==='lose'?0:d.mode==='fin'||d.mode==='end'?(d.mode==='fin'&&d.mt>4.6?1:0):clamp(v/(sp*.4||1));if(d.mode==='play'&&Math.floor(d.ph/Math.PI)!==Math.floor(pw/Math.PI)&&run>.3){stompS();if(d.S>2.6){d.shake=Math.max(d.shake,.05*d.S);puff(d.x,.2,d.z,d.S*.24,2)}if(++step%9===0)chirp(rnd(.9,1.1),.06)}
    if(d.shout>0){const p=d.shout;d.shout+=dt;if(p<.3&&d.shout>=.3){ring.visible=true;d.shake=.9;flash=.3;pop('ピヨーーーーッ！！',d.x,d.S*2.4,d.z,1.8,'#fff')}if(d.shout>.3){const k=(d.shout-.3)/.55,rr2=(2+k*5.5)*d.S;ring.position.set(d.x,d.S*.8,d.z);ring.scale.set(rr2,rr2,d.S*3);ring.material.opacity=1-k;for(const e of objs)if(e.alive&&S*1.3>=e.need){const q=hyp(e.x-d.x,e.z-d.z);if(q<rr2+e.hw)smash(e,e.x-d.x,e.z-d.z,10+S*4.5)}if(k>=1){d.shout=0;ring.visible=false}}}
    // 車
    if(d.mode!=='fin'&&d.mode!=='end')for(const e of objs)if(e.car&&e.alive){const q=hyp(e.x-d.x,e.z-d.z)<6+d.S*2.4?2.1:1;e.x+=e.car[0]*dt*q;e.z+=e.car[1]*dt*q;if(e.x>99)e.x=-99;if(e.x<-99)e.x=99;if(e.z>99)e.z=-99;if(e.z<-99)e.z=99;place(e,Math.sin(d.t*20+e.home[0])*.012*q)}
    for(const e of objs)if(e.wob){e.wob=Math.max(0,e.wob-dt);if(e.alive)place(e,Math.sin(e.wob*40)*.05*e.wob)}
    // ヒヨコを かくす たてものは ぺしゃんこに なって よける
    if(d.mode==='play'){const cz=camD*.76,cy=camD*1.08;for(const e of objs)if(e.alive&&e.need>1.4&&!e.car){const u=(e.z-e.hd-d.z)/cz,w=(e.z-d.z)/cz;let to=1;if(w>0&&u<1&&Math.abs(e.x-d.x)<e.hw+d.S*1.3){const y=d.S*.7+(cy-d.S*.7)*Math.max(.04,u);if(e.h>y)to=clamp(y*.85/e.h,.1,1)}const o=e.sy===undefined?1:e.sy;if(Math.abs(to-o)>.004){e.sy=o+(to-o)*Math.min(1,dt*10);place(e)}else if(to===1&&o!==1){e.sy=1;place(e)}}}
    // とびちる
    const dq=new T3.Quaternion();for(const b of bodies){b.t+=dt;b.v.y-=30*dt;b.pos.addScaledVector(b.v,dt);dq.setFromAxisAngle(b.ax,b.av*dt);b.q.premultiply(dq);const fl=Math.min(b.s.x,b.s.y,b.s.z)*.5;if(b.pos.y<fl&&b.v.y<0){b.pos.y=fl;if(b.big&&!b.hit){puff(b.pos.x,.3,b.pos.z,1.4,2);if(d.mode==='play'&&!b.ch){for(const e of objs)if(e.alive&&!e.land&&e.need<=S&&Math.abs(e.x-b.pos.x)<e.hw+2.5&&Math.abs(e.z-b.pos.z)<e.hd+2.5){smash(e,b.v.x,b.v.z,9,1);break}}}b.hit=true;b.v.y*=-.36;b.v.x*=.62;b.v.z*=.62;b.av*=.55;if(Math.abs(b.v.y)<1.5)b.v.y=0}
     const k=b.t>1.9?Math.max(0,1-(b.t-1.9)/.4):1;b.p.pool.put(b.p.i,b.pos,b.q,k?mm.scale.copy(b.s).multiplyScalar(k).clone():V(.0001,.0001,.0001));b.dead=k===0}
    if(bodies.length)bodies=bodies.filter(b=>!b.dead);
    const iq=new T3.Quaternion();for(const p of puffs){p.t+=dt;const k=p.t/p.d;p.p.addScaledVector(p.v,dt);p.v.multiplyScalar(Math.exp(-4*dt));const s=k<1?p.s*(.5+k*1.6)*(1-k*k):.0001;P.dust.put(p.i,p.p,iq,V(s,s,s));p.dead=k>=1}if(puffs.length)puffs=puffs.filter(p=>!p.dead);
    for(const p of pops)p.t+=dt;pops=pops.filter(p=>p.t<.9);if(msg&&(msg.t+=dt)>1.6)msg=null;flash=Math.max(0,flash-dt*1.6);d.shake*=Math.exp(-6*dt);hit=Math.max(0,hit-dt);
    // ヒヨコの うごき
    const hp=Math.abs(Math.sin(d.ph)),q=d.S,sq=d.shout>0?(d.shout<.3?-.22*Math.sin(d.shout/.3*Math.PI/2):.2*Math.exp(-(d.shout-.3)*5)*Math.cos((d.shout-.3)*30)):0,id=(1-run)*Math.sin(d.t*3.2)*.025;
    let jx=0;if(d.mode==='title'||d.mode==='end'||d.mode==='clear'){jx=Math.max(0,Math.sin(d.t*4.2))*.5}
    C.g.position.set(d.x,(hp*.34*run+jx)*q,d.z);C.g.rotation.y=d.mode==='title'?Math.sin(d.t*1.1)*.35:d.dir;C.g.scale.set(q,q,q);
    C.b.scale.set(1-sq*.5+(1-hp)*.07*run,1+sq+id-(1-hp)*.09*run,1-sq*.5+(1-hp)*.07*run);C.b.rotation.set(run*.1+(d.shout>0?(d.shout<.3?-.35*d.shout/.3:.28*(1-d.shout)):0),0,Math.sin(d.ph)*.13*run);
    C.foot.forEach((f,i)=>{const s=i?1:-1;f.position.y=Math.max(0,Math.sin(d.ph)*s)*.38*run-jx*.25;f.position.z=.05+Math.cos(d.ph)*s*.34*run;f.rotation.x=-Math.sin(d.ph)*s*.4*run});
    C.wing.forEach((w,i)=>{const s=i?1:-1;w.rotation.z=s*(.22+run*.35+Math.abs(Math.sin(d.t*(run?15:3)))*(.18+run*.5)+(d.shout>0?1.3:0)+jx*2)});
    const op=d.shout>.3?1:(hit>0?.5:.12*Math.max(0,Math.sin(d.t*2)));C.bu.rotation.x=Math.PI/2-op*.5;C.bd.rotation.x=Math.PI/2+op*.8;C.bd.position.y=-.05-op*.12;const bl=(d.t%3.1)<.12?.1:1;C.eye.forEach(e=>e.scale.y=1.15*(d.shout>.3?.25:bl));
    // カメラ
    const tgt=d.mode==='title'?6.2:14.5*Math.pow(d.S,.9);camD=camD?lerp(camD,tgt,1-Math.exp(-3*dt)):tgt;const sh=d.shake*Math.min(4,d.S);
    let px=d.x,py=camD*1.08,pz=d.z+camD*.76,lx=d.x,ly=d.S*1.1,lz=d.z-camD*.06;
    if(d.mode==='title'){py=2.3;pz=d.z+camD*1.45;ly=.95;lz=d.z}
    if(d.mode==='fin'||d.mode==='end'){const t=d.mode==='end'?9:d.mt,k=smooth((t-2.3)/2.2);
     if(d.mode==='fin'){for(const a of[.5,1.2,1.9])if(d.mt>=a&&d.mt-dt<a){d.shake=.8+a*.5;au.tone({f:60,to:24,d:.6,v:.6});au.noise({f:200,ft:'lowpass',d:.5,v:.4});pop(['ズーン…','ズーーン…','ズーーーン！！'][Math.round((a-.5)/.7)],d.x,d.S*3.2,d.z,1.2+a*.3,'#ffe14a')}
      d.dir+=angd(d.dir,Math.PI)*(1-Math.exp(-4*dt));if(d.mt>2.1&&!room.visible){room.visible=true;outer.visible=false;hemi.color.set('#f4fbff');hemi.intensity=1.75;sun.color.set('#fff1d2');sun.intensity=2.4}
      if(d.mt>4.6){const hx=-34-d.x,hz=-112-d.z,l=hyp(hx,hz);if(l>2){const m=Math.min(l,95*dt);d.x+=hx/l*m;d.z+=hz/l*m;d.ph+=dt*17;d.dir=Math.atan2(hx,hz)}else d.dir=.9}if(d.mt>4.4&&d.mt-dt<=4.4){for(let i=0;i<5;i++)au.tone({type:'sawtooth',f:[392,392,392,523,440][i],to:i===3?660:undefined,t:au.now+[0,.16,.32,.48,1][i],d:i===3?.5:.1,v:.16,lp:1800,vib:9,rev:.3})}
      if(d.mt>7.4){d.mode='end';d.mt=0;shell.finish(stars());[60,64,67,72,76,79].forEach((m,i)=>au.tone({type:'triangle',f:mtof(m),t:au.now+i*.1,d:.3,v:.14,rev:.4}))}}
     px=lerp(px,d.x*.3,k);py=lerp(py,128,k);pz=lerp(pz,Math.max(205,d.z+150),k);lx=lerp(lx,8,k);ly=lerp(ly,d.mode==='end'?lerp(46,-4,smooth(d.mt*1.2)):46,k);lz=lerp(lz,-105,k);
     const hk=smooth((t-2.1)/.9);if(room){const h=room.hen;h.position.y=-3+(1-eOut(hk))*170;h.rotation.z=Math.sin(d.t*2.2)*.025;h.rotation.x=.08+Math.sin(d.t*2.2)*.03;room.wg.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.25+Math.abs(Math.sin(d.t*4))*.3))}
     scene.fog.near=lerp(camD*1.6,3000,k);scene.fog.far=lerp(camD*4,6000,k);finS=k}
    else{scene.fog.near=camD*1.7;scene.fog.far=camD*3.9+20}
    cam.position.set(px+rnd(-sh,sh)*.5,py+rnd(-sh,sh)*.5,pz);cam.lookAt(lx,ly,lz);
    const big=finS>.2,sr=big?210:Math.max(9,camD*1.05);sun.target.position.set(big?0:d.x,0,big?-60:d.z-camD*.25);sun.position.copy(sun.target.position).add(V(sr*.75,sr*1.7,sr*.75));const sc=sun.shadow.camera;if(Math.abs(sc.right-sr)>sr*.02){sc.left=-sr;sc.right=sr;sc.top=sr;sc.bottom=-sr;sc.near=.1;sc.far=sr*4.5;sc.updateProjectionMatrix()}
   },
   draw(g){
    const pr=V();for(const p of pops){pr.set(p.x,p.y+p.t*2*d.S,p.z).project(cam);if(pr.z>1)continue;const x=clamp((pr.x+1)*195,60,330),y=(1-pr.y)*H/2,k=eBack(p.t*7)*(p.t>.65?1-(p.t-.65)*4:1);g.save();g.translate(x,y);g.rotate(p.r);g.scale(Math.max(0,k),Math.max(0,k));const sz=Math.min(24*p.sz,360/p.s.length);otext(g,p.s,0,0,sz,F,p.c,'#7a2410',sz*.26);g.restore()}
    if(flash>0){g.fillStyle=`rgba(255,250,220,${flash})`;g.fillRect(0,0,390,H)}
    if(d.mode==='title'){
     g.save();g.translate(195,H*.17);const b=1+Math.sin(d.t*4.2)*.012;g.scale(b,b);g.rotate(-.04);otext(g,'ずしん！',-60,-44,40,F,'#fff','#b3261e',11);otext(g,'ドスピヨ',0,20,76,F,'#ffe14a','#b3261e',17);g.restore();
     rr(g,28,H-196,334,128,20);g.fillStyle='rgba(255,250,232,.95)';g.fill();g.lineWidth=3;g.strokeStyle='#7a3d00';g.stroke();lines(g,'まいごの ヒヨコが 町へ やってきた。\nこわすほど ずんずん 大きくなる！',195,H-170,16.5,25,F,'#5a2d00');text(g,'指を すべらせて 歩く。3つの 町を めざせ',195,H-112,14.5,F,'#b3261e');text(g,'さわって はじめる',195,H-85,16,F,`rgba(90,45,0,${.6+.4*Math.sin(d.t*5)})`);return}
    if(d.mode==='play'){
     const lv=d.lv,a=TH[lv],b=TH[lv+1]||a+1,k=lv<LV.length-1?clamp((d.pts-a)/(b-a)):1;
     rr(g,54,12,226,30,15);g.fillStyle='rgba(60,30,0,.5)';g.fill();if(k>.02){rr(g,58,16,Math.max(22,218*k),22,11);g.fillStyle=lv<LV.length-1?'#ffd02e':'#ff6b4a';g.fill()}otext(g,lv<LV.length-1?`${Math.round(d.S*d.S*.85+1)} メートル`:'さいだい！',167,28,16,F,'#fff','#5a2d00',4.5);
     const ur=d.time<10,p=ur?1+.12*Math.max(0,1-(1-d.time%1)*3):1;g.save();g.translate(333,31);g.scale(p,p);otext(g,Math.ceil(d.time)+'',0,0,38,F,ur?'#ff4a35':'#fff','#5a2d00',8);g.restore();
     if(d.combo>2){const c=Math.min(1,d.ct*3);g.globalAlpha=c;otext(g,d.combo+'',314,96,34+Math.min(20,d.combo*.4),F,'#ffe14a','#b3261e',9,'right');otext(g,'れんぞく',352,100,14,F,'#fff','#b3261e',5);g.globalAlpha=1}
     // さけぶ ボタン
     const bx=322,by=H-76,f=d.gauge>=1,pu=f?1+Math.sin(d.t*9)*.06:1;g.save();g.translate(bx,by);g.scale(pu,pu);circ(g,0,0,43);g.fillStyle='rgba(60,30,0,.45)';g.fill();g.beginPath();g.arc(0,0,38,-Math.PI/2,-Math.PI/2+TAU*d.gauge);g.lineWidth=9;g.strokeStyle=f?'#ff4a35':'#ffd02e';g.stroke();circ(g,0,0,31);g.fillStyle=f?'#ffe14a':'rgba(255,240,200,.65)';g.fill();text(g,'さけぶ',0,1,17,F,f?'#b3261e':'#8a6a3a');g.restore();
     if(f){const s='画面を トンと たたこう！';otext(g,s,268,by,14,F,'#fff','#b3261e',5,'right')}
     // めあて：左下。目じるしが たおせる 大きさに なったら 矢じるし
     const Z=ST[st],ld=Z.land&&objs.find(e=>e.land&&e.alive),can=ld&&LV[d.lv]>=ld.need;rr(g,12,54,Z.goal.length*13.5+18,27,13);g.fillStyle='rgba(60,30,0,.5)';g.fill();text(g,Z.goal,21,68.5,13.5,F,'#ffe9a8','left');
     if(ld&&hyp(ld.x-d.x,ld.z-d.z)>9+d.S*4){const a=Math.atan2(ld.z-d.z,ld.x-d.x),x=195+Math.cos(a)*138,y=H*.48+Math.sin(a)*Math.min(190,H*.26),pu=can?1+Math.sin(d.t*8)*.12:.8;g.save();g.translate(x,y);g.globalAlpha=can?1:.55;g.save();g.scale(pu,pu);g.rotate(a);poly(g,[[24,0],[-10,-19],[-3,0],[-10,19]]);g.lineWidth=6;g.lineJoin='round';g.strokeStyle='#b3261e';g.stroke();g.fillStyle=can?'#ffe14a':'#fff';g.fill();g.restore();if(can)otext(g,Z.land,0,33,14,F,'#fff','#b3261e',5);g.restore()}
     if(joy){g.lineWidth=3;circ(g,joy.x,joy.y,46);g.strokeStyle='rgba(255,255,255,.55)';g.stroke();const l=Math.max(1,hyp(joy.dx,joy.dy)/42);circ(g,joy.x+joy.dx/l,joy.y+joy.dy/l,21);g.fillStyle='rgba(255,255,255,.75)';g.fill()}
     else if(tip>0){const x=150+Math.sin(d.t*3)*46;g.globalAlpha=.9;otext(g,'指を すべらせて 歩こう',195,H-150,18,F,'#fff','#5a2d00',5);circ(g,x,H-105,17);g.fillStyle='rgba(255,255,255,.85)';g.fill();g.globalAlpha=1}
     if(d.mt<1.8){const k=eElas(d.mt*1.2);g.save();g.translate(195,H*.34);g.scale(k,k);g.globalAlpha=clamp((1.8-d.mt)*4);otext(g,'あばれろ！',0,0,52,F,'#fff','#b3261e',13);otext(g,`${st+1}  ${Z.n}`,0,-54,24,F,'#ffe14a','#b3261e',8);g.restore()}
    }
    if(msg&&d.mode==='play'){const k=eElas(msg.t*1.3);g.save();g.translate(195,H*.25);g.scale(k,k);g.globalAlpha=clamp((1.6-msg.t)*4);otext(g,msg.s,0,0,Math.min(38,318/msg.s.length),F,'#ffe14a','#b3261e',11);g.restore()}
    if(d.mode==='clear'||d.mode==='lose'){const ok=d.mode==='clear',k=eElas(d.mt*1.1),a=eOut(d.mt*2.5),y=H-250;g.fillStyle=ok?`rgba(255,200,60,${.22*a})`:`rgba(30,20,50,${.5*a})`;g.fillRect(0,0,390,H);g.save();g.translate(195,H*.22);g.scale(k,k);otext(g,ok?'クリア！':'時間ぎれ…',0,0,62,F,ok?'#ffe14a':'#fff','#b3261e',15);g.restore();
     g.globalAlpha=a;rr(g,20,y,350,226,24);g.fillStyle='rgba(255,246,216,.97)';g.fill();g.lineWidth=3;g.strokeStyle='#7a3d00';g.stroke();text(g,ok?`のこり ${Math.ceil(d.time)}びょう！  こわした ${d.broke}こ`:Z6(),195,y+36,18,F,'#5a2d00');text(g,ok?`つぎは ${ST[st+1].n}`:'つぎは 時間が すこし ふえるよ',195,y+66,14.5,F,'#a0631f');g.globalAlpha=1;(ok?nb:rb).draw(g,y+90,a)}
    if(d.mode==='fin'&&d.mt>4.3){const k=eBack((d.mt-4.3)*3.4);g.save();g.translate(195,H*.13);g.scale(Math.max(0,k),Math.max(0,k));rr(g,-172,-42,344,84,24);g.fillStyle='#fff';g.fill();g.lineWidth=3.5;g.strokeStyle='#5a2d00';g.stroke();poly(g,[[20,40],[52,40],[30,66]]);g.fill();g.beginPath();g.moveTo(20,41);g.lineTo(30,66);g.lineTo(52,41);g.stroke();lines(g,'ピヨスケー！ ごはんよー！\nおもちゃは かたづけてねー！',0,-15,19.5,30,F,'#5a2d00');g.restore()}
    if(d.mode==='end'){const k=eOut(d.mt*2),y=H-292+(1-k)*300;rr(g,20,y,350,276,24);g.fillStyle='rgba(255,246,216,.97)';g.fill();g.lineWidth=3;g.strokeStyle='#7a3d00';g.stroke();
     const ns=stars();for(let i=0;i<3;i++){const e=eBack((d.mt-.4-i*.18)*3);if(e>0){g.save();g.translate(195+(i-1)*58,y-34-(i===1?8:0));g.scale(e,e);poly(g,Array.from({length:10},(_,q)=>{const a=q*TAU/10-TAU/4,l=q%2?12:25;return[Math.cos(a)*l,Math.sin(a)*l]}));g.lineJoin='round';g.lineWidth=9;g.strokeStyle='#7a3d00';g.stroke();g.fillStyle=i<ns?'#ffd02e':'#d9cdb0';g.fill();g.restore()}}text(g,'こわした もの',118,y+30,15,F,'#a0631f');text(g,'いちばんの れんぞく',272,y+30,15,F,'#a0631f');otext(g,d.all+'こ',118,y+66,36,F,'#e8402a','#fff',4);otext(g,d.best+'',272,y+66,36,F,'#e8402a','#fff',4);
     text(g,'3つの 町を せいは！ さいきょうの ピヨスケ',195,y+108,15,F,'#5a2d00');eb.draw(g,y+136,1)}
   },
   down(x,y){if(d.mode==='title'){if(d.mt>.4)start();return}if(d.mode==='clear'||d.mode==='lose'){if(d.mt>.7)(d.mode==='clear'?nb:rb).hit(x,y);return}if(d.mode==='end'){if(d.mt>.6)eb.hit(x,y);return}if(d.mode!=='play')return;downT=d.t;moved=0;if(hyp(x-322,y-H+76)<46){shout();return}joy={x,y,dx:0,dy:0}},
   move(x,y){if(!joy)return;let dx=x-joy.x,dy=y-joy.y;const l=hyp(dx,dy);moved=Math.max(moved,l);if(l>52){joy.x+=dx*(1-52/l);joy.y+=dy*(1-52/l);dx*=52/l;dy*=52/l}joy.dx=dx;joy.dy=dy},
   up(){if(joy&&d.t-downT<.25&&moved<12)shout();joy=null},
   stop(){music&&music.stop()}
  };
  return api}
};
return def;
};
