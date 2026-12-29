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
const newScene=th=>{const L=th.lt,s=new THREE.Scene();s.background=cv3(th.sky);s.add(new THREE.HemisphereLight(L[0],L[1],L[2]));const d=s.sun=new THREE.DirectionalLight(L[3],L[4]);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const c=d.shadow.camera;c.left=-8;c.right=8;c.top=13;c.bottom=-12;c.near=1;c.far=50;d.shadow.bias=-.0012;d.shadow.normalBias=.03;s.add(d);s.add(d.target);return s};
const sunTo=(s,x,z)=>{x=Math.round(x*4)/4;z=Math.round(z*4)/4;s.sun.target.position.set(x,0,z);s.sun.position.set(x-7,18,z+6)};
const sunR=(s,r)=>{r=Math.round(r*2)/2;if(s.sR===r)return;s.sR=r;const c=s.sun.shadow.camera,k=r/8;c.left=-r;c.right=r;c.top=13*k;c.bottom=-12*k;c.updateProjectionMatrix()}; // かげの はんい
// ---- おもちゃ：部品ごとに 動く
const PARTS={};
const partsOf=(id,f)=>{if(!PARTS[id]){const m=new Mod();f(m);PARTS[id]=m.parts.filter(p=>p.l.length).map(p=>({n:p.n,x:p.x,y:p.y,z:p.z,g:m.geo(p)}))}return PARTS[id]};
const mkToy=(id,f)=>{const g=new THREE.Group(),b=new THREE.Group();g.add(b);g.b=b;g.P={};g.ms=[];for(const p of partsOf(id,f)){const o=new THREE.Mesh(p.g,MAT.toy);o.position.set(p.x,p.y,p.z);o.castShadow=true;o.y0=p.y;g.P[p.n]=o;g.ms.push(o);b.add(o)}return g};
const flash=(g,on)=>{if(g.fon===on)return;g.fon=on;for(const m of g.ms)m.material=on?MAT.fl:MAT.toy};
const HATA=m=>{m.part('hata',0,.5,-.24).add(G.cy(.022,.022,1.25,6),'#fff3d0',{y:.45}).add(G.sp(.05,8,6),GOLD,{y:1.1}).add(G.rb(.46,.3,.035,.02),'#ee4036',{x:.25,y:.92}).add(G.st(.09,.04,.02),'#fff3a0',{x:.25,y:.92,z:.02,e:.3}).add(G.st(.09,.04,.02),'#fff3a0',{x:.25,y:.92,z:-.05,e:.3})};
const mkKuma=(face,T,e)=>{const g=mkToy('kuma'+face,m=>{FACE=face;MD('taiko')(m);FACE='n';HATA(m)});g.s0=kuS0(e);g.kuE=e;kiseru(g,T);return g};
// 今の そうびを 着せる（ばち・ぼうし・せなか）
function kiseru(g,T){if(g.kis)for(const o of g.kis)o.parent.remove(o);g.kis=[];if(!S)return;const t=taiOf('kuma',T),h=t?null:S.eq[2],b=t?null:S.eq[3];const ad=(id,f,to,p,r,s=1)=>{const o=new THREE.Mesh(f?geo(id,f):id,MAT.toy);o.castShadow=true;o.position.set(...p);o.rotation.set(...r);o.scale.setScalar(s);to.add(o);g.kis.push(o)};
 if(bkOn('kuma')){ad('bk_kuma',BKM.kuma,g.P.armR,[.06,.02,.2],[.75,0,-.25],.8);ad('bk_kuma',BKM.kuma,g.P.armL,[-.06,.02,.2],[.75,0,.25],.8)}if(h)ad(itG(h),0,g.P.head,[0,.27,0],[0,0,0]);if(b)ad(itG(b),0,g.b,[0,0,0],[0,0,0]);if(t)taiF(g,'kuma',t,1);const e=g.kuE===undefined?kuE():g.kuE;if(e)kuKaza(g,e,ad,{h:h||t,b:b||t})}
const mkFr=(k,T)=>{const e=S&&S.evo[k],m=e||k,b=S&&bkOn(k)?1:0,t=S?taiOf(k,T):null,f=S&&S.fk&&fkOf(k),h=!t&&f&&pita(k,f)?k:0,q=mkMd(m,b,t||h,dan(k));if(h){q.hen=1;q.s0*=1.1}if(t)taiF(q,m,t);else if(f)kiseF(q,m,f,h);if(b)motsu(q,k,m);return q};
// 仲間に 着せる。KAN：[頭の 上 y, z, 顔 y, z, 首 y, z, せなか z, 大きさ, 頭の 部品]。ない 子は 兵隊の 形
const KAN={_:[1.08,0,.63,.2,.47,.02,.0,.82],yumi:[1.02,-.02,.63,.2,.47,.02,-.02,.82],nabe:[.88,0,.63,.2,.47,.02,0,.82],kaizoku:[.98,0,.63,.2,.47,.02,0,.82],mahou:[1.02,0,.63,.2,.47,.02,0,.82],awahei:[1.1,0,.63,.2,.47,.02,0,.82],kiba:[1.42,-.05,.98,.16,.8,-.02,-.02,.8],buriki:[1.08,-.04,.66,.2,.5,.0,-.06,.9],kuru:[1.05,0,.63,.2,.47,.02,0,.82],uchu:[1.1,-.02,.68,.24,.5,.04,-.08,.9],ninja:[.82,-.05,.6,.2,.45,.02,-.05,.82],kishi:[1.0,-.02,.63,.2,.47,.02,-.05,.85],yuusha:[1.02,-.02,.63,.2,.47,.02,-.05,.85],tenshi:[1.0,0,.63,.2,.47,.02,-.05,.82],shiki:[1.05,0,.63,.2,.47,.02,0,.82],daimahou:[1.02,0,.63,.2,.47,.02,-.05,.9],yuki:[1.1,0,.63,.2,.47,.02,0,.82],
ahiru:[.92,.02,.72,.24,.5,.08,-.05,.75,'head'],jishaku:[.84,.02,.62,.14,.36,.06,-.02,.72],kaiju:[1.12,.02,.9,.26,.62,.06,-.05,.9,'head'],heli:[.84,.08,.56,.34,.34,.12,.02,.8],koma:[.98,0,.6,.24,.44,.02,-.06,.72],robo:[1.16,0,.92,.22,.64,.02,-.02,.85,'head'],crayon:[.84,0,.58,.14,.42,.08,.04,.8],dice:[.76,0,.52,.29,.28,.08,.0,.72],kikansha:[.76,.02,.48,.5,.3,.3,-.1,.75],snow:[.9,0,.56,.24,.4,.04,-.06,.7],usagi:[1.0,0,.78,.2,.56,.02,-.02,.75],dragon:[1.12,.38,.98,.62,.7,.22,-.12,.95,'head'],hajime:[1.0,0,.8,.28,.52,.04,-.02,.9,'head']};
function kiseF(g0,m,k,h){const A=KAN[m]||KAN[FR[m]?'_':EVO[m]&&EVO[m].b==='dora'?'_':'_'],s=A[7],I=IT[k],nh=h&&HEN[h].h&&SMD[m]&&(HATX[m]===undefined||HATX[m]>=0),o=new THREE.Mesh(itG(k),MAT.toy),hd=A[8]&&g0.P[A[8]],t=hd||g0.b,oy=hd?hd.position.y:0,oz=hd?hd.position.z:0;o.castShadow=true;const at3=(x,y,z,q,to)=>{const h=to===g0.b;o.position.set(x,y-(h?0:oy),z-(h?0:oz));o.scale.setScalar(q);to.add(o)};
 if(nh&&(I.sl===0||k==='hana'))at3(0,.7+hnOff(m)-(k==='hachimaki'?.05:0),-.01,k==='hachimaki'?1.02:.98,t);else if(k==='hachimaki')at3(0,A[2]+.15,A[1],s*1.08,t);else if(I.sl===0||k==='hana'||k==='wakka')at3(0,A[0]-(k==='hana'?.12:.03),A[1],s*(k==='hana'?.95:.78),t);else if(k==='ribon'){at3(.2,A[0]-.12,A[1]+.12,s*.95,t);o.rotation.z=-.35}else if(k==='gurasa')at3(0,A[2],A[3]+.03,s*.98,t);else if(k==='neku')at3(0,A[4]-.03,A[3]+.03,s*.95,g0.b);else if(k==='mafu')at3(0,A[4],A[5],s*1.0,g0.b);else if(k==='epu')at3(0,Math.max(.2,A[4]-.2),A[3]+.05,s*.9,g0.b);
 else if(I.sl===1||k==='hiro')at3(0,A[4]-.5*s-(nh&&k==='hiro'?.12:0),A[6]+.02,s,g0.b);else{at3(.4,.05,.22,.62,g0.b);o.rotation.y=-.3}o.ki=1;g0.ms.push(o);return g0}
// b：じぶんの 武器を もって いる 時は、もとの 持ち物を はずす
const mkMd=(m,b,h,s)=>{const g=mkToy('md_'+m+(b&&NUGU[m]?'_b':'')+(s?'_2':'')+hnId(h),q=>hnTuku(q,m,b,h,s));g.s0=SMD[m]?s?1.28:1.18:({ahiru:1.35,kikansha:1.45,heli:1.5,dice:1.35,crayon:1.3,dragon:1.4,kaiju:1.25,snow:1.2}[m]||1.25);return g};
const mkEn=(k,big)=>{const e=EN[k],g=mkToy('e_'+k,MD(e.src));g.s0=e.s*(big||1);return g};
// まだの 宝箱の 光：足もとの 光の わと、うすい 光の はしら
const HIK={};
const hikari=gold=>{const k=gold?1:0;if(!HIK.g){const r=new THREE.RingGeometry(.001,.5,28,4).rotateX(-PI/2),w=r.attributes.position,l=[];for(let i=0;i<w.count;i++){const v=1-Math.min(1,Math.hypot(w.getX(i),w.getZ(i))*2);l.push(1,1,1,v*(1.5-.5*v))}r.setAttribute('color',new THREE.Float32BufferAttribute(l,4));HIK.g=r;HIK.c=new THREE.CylinderGeometry(1.0,.62,2.9,20,6,true);const p=HIK.c.attributes.position,a=[];for(let i=0;i<p.count;i++){const v=Math.pow(.5-p.getY(i)/2.9,5);a.push(v,v,v)}HIK.c.setAttribute('color',new THREE.Float32BufferAttribute(a,3))}
 if(!HIK[k])HIK[k]=[new THREE.MeshBasicMaterial({vertexColors:true,color:gold?'#ffc52e':'#ffe88a',transparent:true,opacity:.9,depthWrite:false}),new THREE.MeshBasicMaterial({color:gold?'#ffcf4a':'#fff0a8',vertexColors:true,transparent:true,opacity:.3,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending})];
 const g=new THREE.Group(),d=new THREE.Mesh(HIK.g,HIK[k][0]),h=new THREE.Mesh(HIK.c,HIK[k][1]);d.position.y=.045;d.scale.setScalar(gold?3.5:3);h.position.y=1.45;g.add(d,h);g.d=d;g.h=h;g.s=d.scale.x;return g};
// 歩く 時の はずみ
const hop=(g,ph,amt,s)=>{const b=Math.abs(Math.sin(ph))*amt;g.b.position.y=b*.16;g.b.rotation.z=Math.sin(ph)*.09*amt;g.b.scale.y=1+.06*(b-.5)*amt;if(g.P.armR&&g.P.armL&&g.P.hata){g.P.armR.rotation.x=-.35-.5*Math.max(0,Math.sin(ph))*amt;g.P.armL.rotation.x=-.35-.5*Math.max(0,-Math.sin(ph))*amt}};
// ---- つぶ
class Pool{constructor(sc,k,n){this.m=new THREE.InstancedMesh(geo('d_'+k,DECO[k]),MAT.gn.clone(),n);this.m.material.emissive=cv3(k==='moku'?'#777777':k==='awaP'?'#8fa4ac':'#554a30');this.m.frustumCulled=false;this.m.castShadow=false;this.l=[];this.n=n;sc.add(this.m)}
 add(o){if(this.l.length<this.n)this.l.push(Object.assign({t:0,L:.6,s:1,vx:0,vy:0,vz:0,g:0,r:Math.random()*6,vr:0,gr:0},o))}
 up(dt){let i=0;const l=this.l;for(let j=l.length-1;j>=0;j--){const p=l[j];p.t+=dt;if(p.t>=p.L){l.splice(j,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=p.g*dt;p.r+=p.vr*dt}
  for(const p of l){const u=p.t/p.L,s=p.s*(1+p.gr*u)*Math.min(1,(1-u)*3,u*12+.2);_o.position.set(p.x,p.y,p.z);if(p.face){_o.quaternion.copy(W3.cam.quaternion);_o.rotateZ(p.r)}else _o.rotation.set(p.rx||0,p.ry===undefined?p.r:p.ry,p.rz||0);_o.scale.setScalar(Math.max(.001,s));_o.updateMatrix();this.m.setMatrixAt(i++,_o.matrix)}this.m.count=i;this.m.visible=i>0;if(i)this.m.instanceMatrix.needsUpdate=true}}
const _o=new THREE.Object3D();
const mkPools=sc=>{const P={};for(const k of['moku','hoshi','tama','mizu','ya','kira','kirap','heart','wa','awaP','hi','onpu','onpuM','hika','mamoI','hosi5'])P[k]=new Pool(sc,k,40);const h=P.hika.m.material;h.transparent=true;h.opacity=.5;h.depthWrite=false;return P};
// ---- 地図を 1回だけ 作って まとめる
const C1={mat:['#a4e08a','#9ad97f'],ita:['#e9b67a','#e2ab6c','#eebf87','#dfa565'],gin:['#fffdf6','#ffdcd2','#ffbdb0']};
// 国ごとの 木・大きな 物・かべ
const KI={machi:'broc',daidokoro:'broc',ofuro:'sponge',niwa:'tulip',hon:'enpitsu',yane:'lamp'},OM={daidokoro:['mug',1.02,2.4],ofuro:['shampoo',1.05,0],niwa:['hachi',1.05,0],hon:['pentate',1,0],yane:['trunk',1,0]},OK={daidokoro:['cookie',1],ofuro:['sekken',1.1],niwa:['ishi',1],hon:['keshiB',1],yane:['tokeiB',1]};
const KABE={
machi(M,cx,cz,c,r,lo){const w=['#c9843c','#d08c44','#bf7a34'];M.add(G.rb(2,lo?.7:1.9,2,.08,2),w[(c+r)%3],{x:cx,y:lo?.3:.9,z:cz}).add(G.rb(2.04,.16,2.04,.05,1),'#ffd06a',{x:cx,y:lo?.68:1.9,z:cz})},
daidokoro(M,cx,cz,c,r,lo,rn){for(let i=0;i<2;i++)for(let j=0;j<2;j++){const h=lo?.8+rn()*.12:1.0+(((c+i)*7+(r+j)*5)%3)*.42;M.add(G.rb(.95,h,.95,.1,1),(i+j)%2?'#ffffff':'#fbf1ea',{x:cx-.5+i,y:h/2-.05,z:cz-.5+j,ry:(rn()-.5)*.1})}},
ofuro(M,cx,cz,c,r,lo){const h=lo?.75:1.5+((c*7+r*5)%3)*.35;M.add(G.rb(1.97,h,1.97,.1,1),['#ffffff','#e4f5fc','#bfe6f5'][(c+r*2)%3],{x:cx,y:h/2-.05,z:cz});if(!lo&&(c+r)%3===0)M.add(G.st(.3,.13,.03),'#ffb8d4',{x:cx,y:h*.55,z:cz+1})},
niwa(M,cx,cz,c,r,lo,rn){if(lo){for(let i=0;i<2;i++)M.add(G.rb(.96,.6,.9,.07,1),['#cf7252','#bf6244'][(c+i+r)%2],{x:cx-.5+i,y:.28,z:cz-.45}).add(G.rb(.96,.6,.9,.07,1),['#bf6244','#cf7252'][(c+i+r)%2],{x:cx-.5+i,y:.28,z:cz+.5})}else{const h=1.5+((c*5+r*3)%3)*.3;M.add(G.rb(2.02,h,2.02,.35,2),['#4c9a50','#57a85a','#438d49'][(c+r)%3],{x:cx,y:h/2-.05,z:cz});for(let i=0;i<3;i++)M.add(G.sp(.13,6,4),['#ffffff','#ff9ac8','#ffe45a'][(c+r+i)%3],{x:cx-.7+i*.65,y:h*.35+rn()*h*.5,z:cz+1})}},
hon(M,cx,cz,c,r,lo,rn){const P=['#d85a4a','#4a8fe8','#4cab55','#f0b03a','#a06bd8','#e88ab0','#3f9a9a'];let y=0;const n=lo?2:4+((c*3+r)%2);for(let i=0;i<n;i++){const h=.34+((c*5+r*3+i*7)%3)*.06,k=P[(c*3+r*5+i*2)%7];M.add(G.rb(1.96,h,1.9,.05,1),k,{x:cx,y:y+h/2,z:cz}).add(G.rb(1.9,h*.62,1.92,.01,1),'#fff6e0',{x:cx+.06,y:y+h/2,z:cz+.03}).add(G.rb(.09,h*1.01,1.92,.02,1),k,{x:cx-.94,y:y+h/2,z:cz+.03});y+=h}},
yane(M,cx,cz,c,r,lo,rn){const h=lo?.75:1.35+((c*7+r*5)%3)*.38;M.add(G.rb(1.94,h,1.94,.05,1),['#b9855a','#a8764e','#c4905f'][(c+r*2)%3],{x:cx,y:h/2-.05,z:cz}).add(G.rb(.34,h+.01,1.96,.01,1),'#e0c08a',{x:cx,y:h/2-.04,z:cz});if(!lo&&(c*3+r)%4===0)M.add(G.st(.24,.1,.03),'#ffe08a',{x:cx+.5,y:h*.5,z:cz+.98,e:.5})}
};
// 外がわの 大きな けしき [何, x, z, 大きさ, むき]
const SOTO={
daidokoro:[['pan',21,.6,1.5,0],['gyunyu',8,2.6,1.05,.3],['mug',34.2,2.4,1.8,.5],['gyunyu',-1.8,18,1,.5],['mug',43.8,24,1.9,2],['mug',-1.8,46,1.9,.4],['gyunyu',43.8,50,1,-.4],['mug',-1.8,68,1.7,2],['gyunyu',-1.8,86,1,.4],['mug',43.8,82,1.8,.6]],
ofuro:[['jaguchi',17,.2,1.5,0],['oke',4.2,2.2,1.4,0],['shampoo',30.2,2.6,1.6,0],['shampoo',-1.6,22,1.5,0],['oke',35.6,30,1.5,0],['oke',-1.8,44,1.4,0],['shampoo',35.4,48,1.4,0]],
niwa:[['fensu',4,-.6,1.3,0],['fensu',10.6,-.8,1.3,0],['himawari',26.4,1.4,1.3,0],['himawari',31.4,3,1.1,0],['himawari',5,2.6,1.1,0],['hachi',-1.8,16,1.7,0],['hachi',35.8,26,1.7,0],['himawari',-1.6,34,1.2,0],['himawari',35.8,44,1.2,0],['hachi',-1.8,52,1.6,0]],
hon:[['hontate',4.6,1.2,1.3,0],['lampB',29.6,2.2,1.3,0],['pentate',17,-1.4,1.8,0],['hontate',36,18,1.2,-.6],['pentate',-1.8,34,1.6,0],['hontate',-2.2,60,1.2,.6],['pentate',35.8,50,1.6,0]],
yane:[['mado',17,-1.6,1.25,0],['hakoY',5,2.4,1.2,.2],['hakoY',29,2.2,1.2,-.3],['hakoY',-2,20,1.3,.4],['hakoY',36,34,1.3,-.4],['trunk',-1.8,42,1.6,.5],['trunk',35.6,54,1.6,-.4]]};
const drawOf=m=>m.deep?gkS(m,q=>typeof q[3]==='function'?q[3]():q[3]||':'):m.rows;
// 国ごとの とくべつな ゆか：TLD[字](quad, x, z, かたまり, 列, 行, まわりの字, らんすう)
const TLD={};
function buildMap(m){m.rows=rowsOf(m);const DR=drawOf(m);const th=m.th,sc=newScene(th),ch={};const chk=(x,z)=>{const k=(x>>3)+','+(z>>3);return ch[k]||(ch[k]=new Mod())};const S0=m.k==='machi';
 // 地めんは 色つきの 四角（かげだけ うける）
 const P=[],N=[],C=[],I=[];const quad=(x,z,w,d,y,c)=>{const i=P.length/3,q=cv3(c);P.push(x,y,z,x+w,y,z,x+w,y,z+d,x,y,z+d);for(let j=0;j<4;j++){N.push(0,1,0);C.push(q.r,q.g,q.b)}I.push(i,i+2,i+1,i,i+3,i+2)};
 const rn=mkRng(m.W*7+m.H);const X0=-24,X1=m.W*2+24,Z0=-24,Z1=m.H*2+20;
 if(th.out==='ita'){const ita=(x,z,d)=>{quad(x,z,1.95,d,-.32,C1.ita[((x+40)/2*3)%4|0]);quad(x,z,2,d,-.34,'#b97f45')};for(let x=X0;x<X1;x+=2){if(m.deep&&x>=0&&x<m.W*2){ita(x,Z0,-Z0);ita(x,m.H*2,Z1-m.H*2);for(let r=0;r<m.H;r++)if(DR[r][x/2]==='#')ita(x,r*2,2)}else ita(x,Z0,Z1-Z0)}}else quad(X0,Z0,X1-X0,Z1-Z0,-.32,th.out);
 const T=(c,r)=>r<0||c<0||r>=m.H||c>=m.W?'#':DR[r][c],isP=c=>c===':';
 const yu=(x,z,c)=>{for(let i=0;i<2;i++)quad(x+i,z,.97,2,0,th.yu[((c*2+i)*3)%th.yu.length]);quad(x,z,2,2,-.01,th.yu[1])};
 for(let r=0;r<m.H;r++)for(let c=0;c<m.W;c++){const t=DR[r][c],x=c*2,z=r*2;
  if(t===':'){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,.015,th.pa[th.pa.length>2?i+j:(i+j)%2]);
   const ho=th.ho;if(!isP(T(c-1,r)))quad(x-.06,z-.06,.14,2.12,.03,ho);if(!isP(T(c+1,r)))quad(x+1.92,z-.06,.14,2.12,.03,ho);if(!isP(T(c,r-1)))quad(x-.06,z-.06,2.12,.14,.03,ho);if(!isP(T(c,r+1)))quad(x-.06,z+1.92,2.12,.14,.03,ho)}
  else if(t===',')yu(x,z,c);
  else if(t==='i'){for(let i=0;i<4;i++)quad(x+.02,z+i*.5+.02,1.96,.46,.012,['#f0c98e','#e8bd7e','#f4d29c'][(i+c+r*2)%3]);quad(x,z,2,2,0,'#c8955a');if((c+r)%2===0&&r%2)for(const q of[-1,1])for(let i=0;i<3;i++)quad(x+1+q*(.12+i*.16)-.09,z+1.15-i*.16,.18,.2,.02,'#ffffff')}
  else if(t==='s'){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i+.03,z+j+.03,.94,.94,-1.06,(i+j+c+r)%2?'#cfd8e2':'#dbe3eb');quad(x,z,2,2,-1.08,'#b8c4d0')}
  else if(t==='%'){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,.96,.96,-.005,th.dry[(i+j)%2]);quad(x,z,2,2,-.02,'#ffffff')}
  else if(t==='~'){const e=(q,w)=>!'~='.includes(T(c+q,r+w));for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,-.16,th.wa[(i+j+c)%3?0:1]);for(let i=0;i<2;i++)if(rn()<.5)quad(x+rn()*1.3,z+rn()*1.8,.5,.07,-.15,th.wk);if(e(0,-1))quad(x,z,2,.16,.02,th.ed);if(e(0,1))quad(x,z+1.86,2,.14,.02,th.ed);if(e(-1,0))quad(x,z,.14,2,.02,th.ed);if(e(1,0))quad(x+1.86,z,.14,2,.02,th.ed)}
  else if(t==='='){for(let i=0;i<4;i++)quad(x+.04,z+i*.5+.03,1.92,.44,.05,th.ha[i%2]);quad(x,z,2,2,.02,'#7a4f28')}
  else if(t==='#'&&th.out==='ita')quad(x,z,2,2,0,C1.ita[(c*3+(r>>1))%4]);
  else if(TLD[t])TLD[t](quad,x,z,chk(x,z),c,r,T,rn);
  else for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,0,th.gr[(i+j)%2]);
  const M=chk(x,z),cx=x+1,cz=z+1;
  if(m.deep&&t!=='s'){const s=(a,b)=>T(c+a,r+b)==='s';if(s(0,1))M.add(G.rb(2.02,1.14,.2,.05,1),'#e8eef4',{x:cx,y:-.5,z:z+1.96});if(s(0,-1))M.add(G.rb(2.02,.2,.24,.08,1),'#f4f8fc',{x:cx,y:0,z:z+.06});for(const q of[-1,1])if(s(q,0))M.add(G.rb(.2,1.14,2.02,.05,1),'#d4dde6',{x:cx+q*.96,y:-.5,z:cz})}
  if(t==='T')DECO[KI[m.k]](sub(M,cx,cz,1.02,rn()*6));if(t==='M'&&OM[m.k])DECO[OM[m.k][0]](sub(M,cx,cz,OM[m.k][1],OM[m.k][2]));if(t==='K'&&OK[m.k])DECO[OK[m.k][0]](sub(M,cx,cz,OK[m.k][1],rn()*6));
  if(DECO['tobira_'+m.k]&&t==='D')DECO['tobira_'+m.k](sub(M,cx,cz,1,0));
  if(t==='P'||(t==='.'&&rn()<(th.ha0||.28)))SAKU[m.k==='machi'||m.k==='daidokoro'?'hana':m.k](M,x,z,t==='P'?6:2,rn);
  if(t==='#'){const near=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].some(([a,b])=>T(c+a,r+b)!=='#');if(near)KABE[m.k](M,cx,cz,c,r,S0?r===m.H-1:T(c,r-1)!=='#',rn)}
 }
 if(S0){const n=nClr();for(let r=0;r<m.H;r++)for(let c=0;c<m.W;c++){const t=m.rows[r][c],f=(a,b)=>T(c+a,r+b)===t;if(t==='C'&&!f(-1,0)&&!f(0,-1))DECO.oshiro(sub(chk(c*2,r*2),c*2+5,r*2+2,.98,0));if(t==='W'&&!f(-1,0)&&!f(0,-1))DECO.cupB(sub(chk(c*2,r*2),c*2+3,r*2+2,1.2,.4));if(t==='H'&&!f(-1,0)&&!f(0,-1)){const L=[['#ff8f8a','#4a8fe8',0],['#8fd0ff','#ff9a3a',1],['#ffe08a','#5fc070',0],['#d9b0ff','#ff6a9a',1],['#a8e8c0','#ee6a5a',0],['#ffc8a0','#7a6ae0',1]][(c>7?1:0)+(r<4?0:r<9?2:4)];DECO.ie(...L)(sub(chk(c*2,r*2),c*2+2,r*2+2,1.3,0))}
   const s=m.src[r][c];if(s>='1'&&s<='5'&&t!=='H'&&m.src[r][c-1]!==s&&m.src[r-1][c]!==s){const M=chk(c*2,r*2);for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])M.add(G.cy(.07,.07,.5,6),DWD,{x:c*2+.4+a*3.2,y:.25,z:r*2+.4+b*3.2});for(const b of[0,1])M.add(G.rb(3.2,.05,.05,.02,1),'#fff3d0',{x:c*2+2,y:.4,z:r*2+.4+b*3.2});for(const a of[0,1])M.add(G.rb(.05,.05,3.2,.02,1),'#fff3d0',{x:c*2+.4+a*3.2,y:.4,z:r*2+2})}}
  const him=(z,sag)=>{for(let i=0;i<=16;i++){const u=i/16,x=2+u*26,y=4.4-sag*4*u*(1-u);chk(x|0,z).add(G.sp(.13,8,6),['#ffd84a','#ff7a8a','#7ad0ff','#8fe08a','#ffb0e0'][i%5],{x,y,z,e:.9});if(i<16){const y2=4.4-sag*4*(u+1/16)*(1-u-1/16);chk(x|0,z).add(G.cy(.02,.02,Math.hypot(1.625,y2-y),4),'#8a5a38',{x:x+.81,y:(y+y2)/2+.13,z,rz:Math.atan2(y2-y,1.625)+PI/2})}}};if(n>0)him(5.6,.55);if(n>2)him(16.5,.5)}
 else for(const[k,x,z,s,ry]of m.soto||SOTO[m.k]||[])DECO[k](sub(chk(Math.max(0,x|0),Math.max(0,z|0)),x,z,s,ry));
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setIndex(I);const gm=new THREE.Mesh(g,MAT.gn);gm.receiveShadow=true;sc.add(gm);sc.geos=[g];
 for(const k in ch)if(ch[k].parts[0].l.length){const o=new THREE.Mesh(ch[k].one(),MAT.toy);o.castShadow=true;o.receiveShadow=true;sc.add(o);sc.geos.push(o.geometry)}
 sc.pools=mkPools(sc);m.sc=sc;m.ver=mapVer(m);return sc}
const mapVer=m=>m.k==='machi'?nClr():m.deep?m.vr?m.vr():0:(fl['sen_'+m.k]?1:0)+(fl['aki_'+m.k]?2:0);
// 作りなおし（水が ぬけた、家が ふえた）
const freshMap=m=>{if(m.sc&&m.ver!==mapVer(m)){for(const q of m.sc.geos)q.dispose();m.sc=null}if(!m.sc)buildMap(m);return m.sc};
// 小さな 草花
const SAKU={
hana(M,x,z,n,rn){for(let i=0;i<n;i++){const fx=x+.3+rn()*1.4,fz=z+.3+rn()*1.4,c=['#ffffff','#ffd23a','#ff8ac0'][rn()*3|0];M.add(G.cy(.02,.02,.16,4),'#5fae58',{x:fx,y:.08,z:fz}).add(G.sp(.09,6,4),c,{x:fx,y:.18,z:fz,sy:.5}).add(G.sp(.04,5,4),'#ffb52e',{x:fx,y:.23,z:fz})}},
ofuro(M,x,z,n,rn){for(let i=0;i<n;i++)M.add(G.sp(.07+rn()*.11,8,6),['#ffffff','#e8f8ff','#ffe4f0'][rn()*3|0],{x:x+.2+rn()*1.6,y:.06,z:z+.2+rn()*1.6,e:.25})},
niwa(M,x,z,n,rn){SAKU.hana(M,x,z,n,rn);if(n<4)M.add(G.co(.04,.3,4),'#4c9a50',{x:x+rn()*2,y:.14,z:z+rn()*2}).add(G.co(.04,.24,4),'#5fae58',{x:x+rn()*2,y:.11,z:z+rn()*2})},
hon(M,x,z,n,rn){for(let i=0;i<Math.min(3,n);i++){const q=rn();if(q<.4)M.add(G.to(.1,.018,PI*1.6,10),['#8a9ab8','#ff7a8a','#5ac8f0'][i%3],{x:x+.3+rn()*1.4,y:.03,z:z+.3+rn()*1.4,rx:PI/2,rz:rn()*6});else M.add(G.rb(.2,.02,.2,.01,1),['#ffe45a','#ffb0d0','#a8e8c0'][rn()*3|0],{x:x+.3+rn()*1.4,y:.02,z:z+.3+rn()*1.4,ry:rn()*3})}},
yane(M,x,z,n,rn){for(let i=0;i<n;i++)M.add(G.st(.08+rn()*.05,.04,.02),rn()<.6?'#ffe08a':'#c8b8ff',{x:x+.2+rn()*1.6,y:.03,z:z+.2+rn()*1.6,rx:-PI/2,rz:rn()*3,e:.7})}
};
// 置き場所つきの Mod
function sub(M,x,y,s,ry){const T=new THREE.Matrix4().compose(V3(x,0,y),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry||0,0)),V3(s,s,s));return{add(g,c,o={}){M.add(g,c,o);const q=M.cur.l[M.cur.l.length-1];q.m.premultiply(T);return this}}}
// ---- カメラ：上から ななめ
const TILT=.80;
W3.look=(x,z,w,oy=0,tl=TILT)=>{const C=W3.cam,half=Math.tan(C.fov*PI/360)*C.aspect,d=w/2/half;C.position.set(x,Math.sin(tl)*d,z+Math.cos(tl)*d+oy);C.lookAt(x,0,z+oy);C.updateMatrixWorld()};
W3.scr=(x,y,z)=>{_a.set(x,y,z).project(W3.cam);return[(_a.x+1)/2*W3.W,(1-_a.y)/2*W3.H]};
W3.un=()=>W3.H/(2*Math.tan(W3.cam.fov*PI/360)*W3.cam.position.length());
// 画面の 点 → 高さ h の ゆか
W3.un2=(x,y,h=0)=>{const C=W3.cam,p=V3(x/W3.W*2-1,1-y/W3.H*2,.5).unproject(C).sub(C.position),t=(h-C.position.y)/p.y;return t>0?[C.position.x+p.x*t,C.position.z+p.z*t]:null};
