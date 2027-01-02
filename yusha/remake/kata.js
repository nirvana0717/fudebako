// 仲間5人（おもちゃシリーズの もとの 形＋役の そうび）、魔物、町と 外の 物
'use strict';
const sub2=(m,x,y,z,ry,s,f)=>{const T=new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,ry||0,0)),new THREE.Vector3(s,s,s)),P={add(g,c,o={}){m.add(g,c,o);const q=m.cur.l[m.cur.l.length-1];q.m.premultiply(T);return P}};f(P);return m};
const partOf=(m,n)=>{m.cur=m.parts.find(p=>p.n===n);return m};
const SILV='#c9d5e6',STEEL='#a9b8cc';
// マント：半分の つつ
const manto=(m,y,c,o={})=>{const R0=o.r0||.2,R1=o.r1||.36,h=o.h||.42,g=new THREE.CylinderGeometry(R0,R1,h,26,5,true,PI*.5+(o.cut||.12),PI-(o.cut||.12)*2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getX(i),p.getZ(i)),u=.5-p.getY(i)/h;const k=1+.07*u*Math.sin(a*9);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k*(o.dz||1))}g.computeVertexNormals();
 m.add(g,c,{y,z:o.z||0,r:.75});const g2=g.clone();g2.scale(.965,1,.965);const ix=g2.index,a=ix.array;for(let i=0;i<a.length;i+=3){const t=a[i];a[i]=a[i+2];a[i+2]=t}const n=g2.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i));m.add(g2,o.ura||'#ffd98a',{y,z:o.z||0,r:.8});return m};
// もとの 形は 台の 分だけ うくので 下げる
const SAGE={shinkan:.1,mahou:.1,kishi:.045,senshi:.065};
const NAK={
 // 勇者：つみきの へいたい ツミキ
 yusha(m){MODELS.tsumiki(m);const aR=partOf(m,'armR');
  m.add(G.cy(.032,.032,.2,10),'#7a4322',{y:.3,r:.6}).add(G.rb(.3,.065,.09,.03),GOLD,{y:.41,k:.5,r:.25}).add(G.sp(.045),'#ff5a6a',{y:.41,z:.05,r:.15,e:.3}).add(G.rb(.105,.56,.035,.014),'#d6e9fb',{y:.72,k:.25,r:.16,e:.12}).add(G.co(.074,.13,4),'#d6e9fb',{y:1.055,ry:PI/4,sz:.34,k:.25,r:.16,e:.12}).add(G.rb(.028,.52,.045,.01),'#8fdcff',{y:.72,r:.2,e:.55}).add(G.sp(.05),'#7a4322',{y:.19});
  partOf(m,'armL').add(G.cy(.215,.215,.06,30),SILV,{x:-.07,y:-.02,z:.17,rx:PI/2,k:.45,r:.25}).add(G.cy(.19,.19,.02,30),'#a8703a',{x:-.07,y:-.02,z:.134,rx:PI/2,r:.7}).add(G.cy(.175,.175,.05,30),'#2f6fe8',{x:-.07,y:-.02,z:.188,rx:PI/2,r:.3}).add(G.st(.115,.052,.03),GOLD,{x:-.07,y:-.02,z:.215,e:.25,k:.3});
  partOf(m,'body');for(const x of[-.1,.1])m.add(G.rb(.15,.13,.22,.03),x>0?'#49b86b':'#3a7de0',{x,y:.065,z:.02});manto(m,.31,'#e8342f',{r0:.215,r1:.34,h:.34,z:-.05});m.add(G.to(.19,.032,TAU,26),'#e8342f',{y:.475,rx:PI/2,sx:1.12,r:.7}).add(G.st(.05,.024,.02),GOLD,{y:.455,z:.2,e:.3});
  partOf(m,'head').add(G.rb(.5,.055,.5,.025),GOLD,{y:.325,k:.55,r:.22}).add(G.st(.085,.038,.025),'#fff0a0',{y:.375,z:.235,rx:-.5,e:.4}).add(G.sp(.06,14,10),'#ffffff',{x:.2,y:.43,z:-.1,sx:.55,sy:2.6,rz:-.45,r:.9}).add(G.sp(.05,14,10),'#ff6a5a',{x:.235,y:.41,z:-.13,sx:.5,sy:2.3,rz:-.75,r:.9})},
 // 神官：オルゴールの ひめ メロディ
 shinkan(m){MODELS.orugoru(m);partOf(m,'spin');m.cur.l=m.cur.l.filter(q=>q.m.elements[13]<.75);const Wt='#ffffff',Mi='#8fe0d8';
  m.add(G.la([[.1,.42],[.15,.3],[.335,.19],[.35,.13],[.3,.1]],30),Wt,{r:.55}).add(G.to(.345,.02,TAU,30),GOLD,{y:.14,rx:PI/2,k:.5,r:.25}).add(G.la([[.085,.54],[.16,.45],[.19,.38],[.1,.4]],26),Wt,{r:.55}).add(G.to(.185,.014,TAU,28),GOLD,{y:.385,rx:PI/2,k:.5}).add(G.rb(.085,.3,.02,.01),Mi,{y:.27,z:.24,rx:-.62,r:.6}).add(G.sp(.035),GOLD,{y:.45,z:.135,e:.3,k:.4});
  // ずきん
  const hd=new THREE.SphereGeometry(.205,28,18,PI*.5-PI*.5+.0,TAU,0,PI*.62);m.add(hd,Wt,{y:.69,z:-.055,rx:-.62,r:.6}).add(G.to(.19,.016,TAU,30),GOLD,{y:.715,z:-.0,rx:.95,k:.5,r:.25}).add(G.rb(.022,.075,.022,.006),GOLD,{y:.845,z:.105,rx:-.5,e:.3}).add(G.rb(.065,.022,.022,.006),GOLD,{y:.855,z:.1,rx:-.5,e:.3});
  // つえ
  m.add(G.cy(.018,.02,1.0,10),'#fff3d8',{x:.36,y:.62,z:.05}).add(G.to(.105,.02,TAU,28),GOLD,{x:.36,y:1.22,z:.05,k:.5,r:.22,e:.1}).add(G.oc(.062),'#7ff0e4',{x:.36,y:1.22,z:.05,sy:1.35,e:.75,r:.1}).add(G.sp(.03),GOLD,{x:.36,y:1.1,z:.05}).add(G.sp(.04),'#ffe0c8',{x:.36,y:.645,z:.035});for(const s of[-1,1])m.add(G.co(.032,.14,8),'#ffffff',{x:.36+s*.15,y:1.25,z:.05,rz:-s*1.0,sz:.5})},
 // 魔法使い：手品の ウサギ ラビ
 mahou(m){MODELS.usagi(m);const b=partOf(m,'body');m.add(G.to(.3,.02,TAU,30),GOLD,{y:.475,rx:PI/2,k:.5,r:.25});for(let i=0;i<6;i++)m.add(G.st(.045,.02,.015),'#ffe45a',{x:Math.sin(i*1.05)*.245,z:Math.cos(i*1.05)*.245,y:.25+(i%2)*.07,ry:i*1.05,e:.5});
  partOf(m,'bun');manto(m,-.02,'#6a3fd8',{r0:.14,r1:.3,h:.26,cut:.35,ura:'#ffb0e8'});m.add(G.to(.135,.03,PI*1.1,20),'#6a3fd8',{y:.075,rz:0,rx:PI/2,r:.7});
  // とんがり ぼうし（耳の 前に ちょこんと）
  m.add(G.cy(.2,.2,.022,30),'#5a34c0',{y:.285,z:.035,rx:-.05,r:.6}).add(G.to(.13,.022,TAU,28),GOLD,{y:.305,z:.035,rx:PI/2-.05,k:.4}).add(G.co(.13,.25,26),'#6a3fd8',{y:.42,z:.03,rx:-.05,r:.6}).add(G.co(.055,.15,20),'#6a3fd8',{x:.05,y:.57,z:.02,rz:-.95,r:.6}).add(G.st(.042,.019,.02),'#ffe45a',{x:.115,y:.6,z:.02,e:.9}).add(G.st(.05,.023,.015),'#ffe45a',{y:.385,z:.125,rx:-.5,e:.8});
  const w=partOf(m,'wand').cur;w.l=[];m.add(G.cy(.02,.024,.78,10),'#8a5228',{x:.07,y:.06,rz:-.1,r:.6}).add(G.st(.15,.066,.05),'#ffe45a',{x:.115,y:.53,e:.75}).add(G.to(.1,.014,TAU,24),'#c8a0ff',{x:.115,y:.53,e:.5,rx:.4}).add(G.sp(.06),'#ffffff',{x:.065,y:.02,r:.9})},
 // 重騎士：太この クマ ドン
 kishi(m){MODELS.taiko(m);const A=SILV,B='#2f63d0';partOf(m,'head');
  m.add(new THREE.SphereGeometry(.272,28,14,0,TAU,0,PI*.44),A,{y:.085,z:-.02,rx:-.16,k:.5,r:.24}).add(G.to(.262,.026,TAU,32),GOLD,{y:.135,z:-.03,rx:PI/2-.16,k:.5,r:.25}).add(G.rb(.06,.2,.34,.03),'#ee4036',{y:.38,z:-.07,rx:-.2,r:.7}).add(G.sp(.055),'#ee4036',{y:.37,z:-.26,r:.7}).add(G.sp(.088),'#b3733f',{x:.215,y:.27,r:.85}).add(G.sp(.088),'#b3733f',{x:-.215,y:.27,r:.85}).add(G.sp(.052),'#f0cfa0',{x:.22,y:.27,z:.055}).add(G.sp(.052),'#f0cfa0',{x:-.22,y:.27,z:.055}).add(G.st(.05,.022,.02),GOLD,{y:.18,z:.235,rx:-.3,e:.3});
  partOf(m,'body');for(const s of[-1,1])m.add(new THREE.SphereGeometry(.13,24,12,0,TAU,0,PI*.55),A,{x:s*.24,y:.47,z:.02,rz:-s*.5,k:.5,r:.24}).add(G.to(.125,.016,TAU,24),GOLD,{x:s*.235,y:.465,z:.02,rx:PI/2,ry:s*.5,k:.5});manto(m,.3,B,{r0:.24,r1:.34,h:.42,z:-.05,cut:.3,ura:'#ffe0a0'});
  const aR=partOf(m,'armR').cur;
  const aL=partOf(m,'armL').cur;aL.l=aL.l.slice(0,1);
  // 大たて：太この 皮と 金の ふち
  const s=new THREE.Shape();s.moveTo(-.34,.44);s.quadraticCurveTo(0,.56,.34,.44);s.lineTo(.34,-.06);s.quadraticCurveTo(.3,-.4,0,-.56);s.quadraticCurveTo(-.3,-.4,-.34,-.06);s.closePath();const ex=(k,d,bv)=>{const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:4,curveSegments:16});g.scale(k,k,1);return g};
  const X=-.27,Y=.0,Z=.26;m.add(ex(1,.05,.035),GOLD,{x:X,y:Y,z:Z,k:.5,r:.25}).add(ex(.87,.05,.03),B,{x:X,y:Y,z:Z+.035,r:.35}).add(G.cy(.2,.2,.05,32),'#fff3dc',{x:X,y:Y+.06,z:Z+.12,rx:PI/2,r:.7}).add(G.to(.2,.024,TAU,32),GOLD,{x:X,y:Y+.06,z:Z+.14,k:.5,r:.25}).add(G.st(.125,.056,.03),'#ee4036',{x:X,y:Y+.06,z:Z+.155,r:.4});for(let i=0;i<8;i++){const a=i*TAU/8+.39;m.add(G.sp(.018),'#fff0b0',{x:X+Math.cos(a)*.2,y:Y+.06+Math.sin(a)*.2,z:Z+.165})}},
 // 戦士：おもちゃの かいじゅう ガオーン
 senshi(m){MODELS.kaiju(m);const hd=partOf(m,'head').cur;hd.l=hd.l.slice(0,-4).concat(hd.l.slice(-2));// 頭の トゲの かわりに かぶと
  m.add(new THREE.SphereGeometry(.205,28,14,0,TAU,0,PI*.5),SILV,{y:.215,z:-.055,rx:-.22,k:.5,r:.24}).add(G.to(.203,.026,TAU,32),GOLD,{y:.215,z:-.055,rx:PI/2-.22,k:.5,r:.25}).add(G.rb(.05,.05,.36,.02),GOLD,{y:.4,z:-.09,rx:-.22,k:.4,r:.25,sy:.7});for(const s of[-1,1])m.add(G.sp(.06),GOLD,{x:s*.2,y:.3,z:-.08,k:.4}).add(G.co(.055,.15,18),'#fff6e2',{x:s*.265,y:.34,z:-.08,rz:-s*1.05,r:.5}).add(G.co(.042,.15,18),'#fff6e2',{x:s*.335,y:.43,z:-.08,rz:-s*.35,r:.5});
  partOf(m,'body');for(let i=0;i<11;i++){const a=-.5+i/10*(PI+1);m.add(G.sp(.075,12,9),i%2?'#fff3dc':'#f2dcb4',{x:Math.cos(a)*.245,z:-Math.sin(a)*.2+.02,y:.6+.02*Math.sin(i*2),r:.95})}
  m.add(G.to(.305,.03,TAU,32),'#8a5228',{y:.3,rx:PI/2,sy:1.02,r:.7}).add(G.rb(.12,.1,.04,.02),GOLD,{y:.3,z:.325,rx:-.05,k:.5,r:.25});
  for(const s of[-1,1]){partOf(m,s>0?'armR':'armL').add(G.cy(.072,.066,.06,18),'#8a5228',{z:.06,y:-.01,rx:1.1,r:.7}).add(G.sp(.062),'#4fbf62',{z:.15,y:.045,r:.45})}
  // 大おの
  partOf(m,'armR');const X=.03,Z=.16;m.add(G.cy(.032,.036,1.28,12),'#9a5c30',{x:X,y:.27,z:Z,r:.6}).add(G.sp(.055),GOLD,{x:X,y:-.38,z:Z,k:.5}).add(G.cy(.046,.046,.1,14),'#ee4036',{x:X,y:.48,z:Z,r:.7});
  const sh=new THREE.Shape();sh.moveTo(.02,.12);sh.quadraticCurveTo(.16,.14,.3,.3);sh.quadraticCurveTo(.44,0,.3,-.3);sh.quadraticCurveTo(.16,-.14,.02,-.12);sh.closePath();const ax=(d,k,bv)=>{const g=new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:bv,bevelThickness:bv,bevelSegments:3,curveSegments:18});g.translate(0,0,-d/2);g.scale(k,k,1);return g};
  for(const s of[0,PI])m.add(ax(.03,1,.02),'#eef4fb',{x:X,y:.74,z:Z,ry:s,k:.35,r:.2}).add(ax(.05,.66,.016),'#ff8a3a',{x:X,y:.74,z:Z,ry:s,r:.35});m.add(G.cy(.06,.06,.3,16),GOLD,{x:X,y:.74,z:Z,k:.5,r:.25}).add(G.sp(.06),GOLD,{x:X,y:.91,z:Z,k:.5,r:.25})}
};

const OFF={c:0};
// 魔物（おもちゃ版）。t＝かまえて いる 時
const MAM={
 // くさもこ：フェルトの 草の ポンポン
 kusa(m,t){const q=mkRng(4),A='#4cb85a',B='#6fd06a',C2='#3a9c4c';m.add(G.sp(.44,30,22),A,{y:.44,sy:.92,r:.95});for(let i=0;i<120;i++){const u=1-2*(i+.5)/120,a=i*2.39996,r=Math.sqrt(1-u*u);const x=Math.cos(a)*r,z=Math.sin(a)*r;if(u<-.75||(z>.62&&u<.5&&Math.abs(x)<.62))continue;const n=new THREE.Vector3(x,u,z),e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),n));m.add(G.sp(.1+q()*.035,14,10),[A,B,C2][i%3],{x:x*.43,y:.46+u*.4,z:z*.43,r:.95})}
  m.add(G.sp(.3,26,18),'#d8f2a0',{y:.42,z:.2,sy:.85,r:.9});for(const s of[-1,1])m.add(G.cy(.062,.062,.03,20),INK,{x:s*.13,y:.47,z:.475,rx:PI/2-.1,r:.2}).add(G.sp(.018),'#ffffff',{x:s*.13-.02,y:.495,z:.5,e:.8}).add(G.sp(.05,14,10),'#ff9fb0',{x:s*.225,y:.385,z:.425,sz:.35,sy:.7}).add(G.sp(.11),'#d8f2a0',{x:s*.17,y:.07,z:.2,sy:.7,sz:1.3,r:.9});m.add(G.to(.045,.014,PI,14),'#3a5a2a',{y:.405,z:.497,rz:PI});
  // フェルトの 花
  for(let i=0;i<5;i++){const a=i*TAU/5+.3;m.add(G.sp(.125,18,12),'#ff8fc4',{x:Math.cos(a)*.14,z:Math.sin(a)*.14,y:.93,sy:.4,r:.95})}m.add(G.sp(.09),'#ffe45a',{y:.97,sy:.7,r:.9,e:t?.6:.1})},
 // いわとげ：石の つみきの ハリネズミ
 toge(m,t){const A='#a9b0c2',B='#8a91a8';m.add(G.sp(.46,30,22),B,{y:.4,sy:.86,r:.9});for(let i=0;i<70;i++){const u=1-1.25*(i+.5)/70,a=i*2.39996,r=Math.sqrt(1-u*u),x=Math.cos(a)*r,z=Math.sin(a)*r;if(z>.5&&u<.45)continue;const n=new THREE.Vector3(x,u,z),e=new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),n)),L=t?.36:.24;m.add(new THREE.ConeGeometry(.088,L,5),[A,'#c3c9d8',B][i%3],{x:x*(.44+L*.34),y:.4+u*(.38+L*.34),z:z*(.44+L*.34),rx:e.x,ry:e.y,rz:e.z,r:.6})}
  m.add(G.sp(.3,26,18),'#ff9a52',{y:.34,z:.25,sy:.86,r:.7}).add(G.sp(.15),'#ffd9a8',{y:.25,z:.46,sy:.75,sz:.8,r:.7}).add(G.sp(.055),INK,{y:.32,z:.575,r:.15}).add(G.sp(.016),'#ffffff',{x:-.015,y:.34,z:.62,e:.8});
  for(const s of[-1,1])m.add(G.sp(.05,14,10),INK,{x:s*.13,y:.41,z:.505,sz:.6,r:.15}).add(G.sp(.016),'#ffffff',{x:s*.13-.012,y:.43,z:.535,e:.8}).add(G.rb(.15,.035,.03,.012),'#6a3418',{x:s*.135,y:.495,z:.5,rz:s*.42}).add(G.sp(.1),'#ff9a52',{x:s*.24,y:.06,z:.32,sy:.65,sz:1.3,r:.7});for(const x of[-.05,.05])m.add(G.co(.022,.06,8),'#ffffff',{x,y:.205,z:.575,rx:PI})},
 // かぜとんび：たこ（凧）の とんび
 tobi(m){const s=new THREE.Shape();s.moveTo(0,.72);s.lineTo(.74,.1);s.lineTo(0,-.72);s.lineTo(-.74,.1);s.closePath();const ex=(k,d)=>{const g=new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.015,bevelSegments:3});g.scale(k,k,1);return g};
  const half=(sg,c)=>{const q=new THREE.Shape();q.moveTo(0,.66);q.lineTo(sg*.67,.1);q.lineTo(0,-.66);q.closePath();return new THREE.ExtrudeGeometry(q,{depth:.03,bevelEnabled:false})};
  m.add(ex(1,.03),'#8a4f28',{r:.7}).add(half(1),'#e0924a',{z:.03,r:.8}).add(half(-1),'#eda35a',{z:.03,r:.8});
  for(const sg of[-1,1])for(let i=0;i<3;i++)m.add(G.rb(.34-i*.07,.055,.02,.01),'#fff3dc',{x:sg*(.34-i*.04),y:.07-i*.14,z:.07,rz:sg*-.18,r:.85});
  const w=new THREE.Shape();w.moveTo(0,.1);w.quadraticCurveTo(.2,-.02,.17,-.26);w.lineTo(0,-.5);w.lineTo(-.17,-.26);w.quadraticCurveTo(-.2,-.02,0,.1);m.add(new THREE.ExtrudeGeometry(w,{depth:.02,bevelEnabled:false}),'#fff3dc',{z:.06,r:.9});for(let i=0;i<3;i++)m.add(G.co(.03,.07,3),'#c97a3a',{x:-.07+i*.07,y:-.14-(i%2)*.1,z:.085,rx:PI,sz:.3});
  for(const sg of[-1,1]){m.add(G.cy(.15,.15,.03,28),'#ffffff',{x:sg*.155,y:.26,z:.085,rx:PI/2,r:.5}).add(G.to(.15,.018,TAU,28),'#a8602a',{x:sg*.155,y:.26,z:.1}).add(G.sp(.07),INK,{x:sg*.135,y:.25,z:.1,sz:.4,r:.15}).add(G.sp(.024),'#ffffff',{x:sg*.135-.02,y:.28,z:.13,e:.8}).add(G.rb(.26,.06,.04,.02),'#8a4f28',{x:sg*.17,y:.415,z:.11,rz:sg*.4,r:.7}).add(G.co(.07,.2,4),'#8a4f28',{x:sg*.2,y:.56,z:.03,rz:-sg*.35,r:.7})}
  m.add(G.co(.075,.17,4),'#ffc23a',{y:.14,z:.13,rx:PI-.35,r:.4});
  // しっぽの リボン
  for(const[x,c,k]of[[-.05,'#4ab0f0',0],[.07,'#ff6a7a',1.3]])for(let i=0;i<9;i++)m.add(G.rb(.085,.13,.025,.01),c,{x:x+Math.sin(i*.75+k)*.12*(i/5),y:-.76-i*.105,z:-.02-i*.045,rz:Math.cos(i*.75+k)*.55,rx:.25,r:.7});for(const[i,c]of[[2,'#ffe45a'],[5,'#8fe08a']])for(const s of[-1,1])m.add(G.co(.06,.14,4),c,{x:.02+Math.sin(i*.75)*.12*(i/5)+s*.07,y:-.76-i*.105,z:.0-i*.045,rz:s*PI/2,sz:.4})}
};

// ---- 世界の 物
const SEK={
 block:(w,h,d,c,r=.07)=>m=>m.add(G.rb(w,h,d,r),c,{y:h/2,r:.55}),
 // 星の クリスタル（ティーカップの 泉の 上に うかぶ）
 cup(m){m.add(G.la([[0,0],[.95,0],[1.05,.1],[1.0,.2],[1.55,.55],[1.85,1.0],[1.92,1.12],[1.8,1.14],[1.7,1.0],[0,.9]],44),'#ffffff',{r:.22}).add(G.to(1.86,.06,TAU,48),GOLD,{y:1.12,rx:PI/2,k:.5,r:.25}).add(G.cy(1.72,1.72,.05,48),'#8fe8ff',{y:.97,r:.08,e:.25});for(const[r,w]of[[.7,.022],[1.15,.018]])m.add(G.to(r,w,TAU,48),'#e8fbff',{y:1.0,rx:PI/2,e:.5});for(let i=0;i<9;i++){const a=i*TAU/9;m.add(G.st(.17,.078,.03),i%2?'#8ab4ff':'#c69aff',{x:Math.sin(a)*1.62,z:Math.cos(a)*1.62,y:.62,ry:a,rx:-.6,r:.3})}m.add(G.to(.45,.11,PI*1.15,20),'#ffffff',{x:1.95,y:.62,rz:-PI*.58,r:.22})},
 crys(m){const g=new THREE.CylinderGeometry(0,.52,.95,6,1),h=new THREE.CylinderGeometry(.52,0,1.35,6,1);const fl=g=>g.toNonIndexed();for(const[q,y]of[[fl(g),.95*.5],[fl(h),-1.35*.5]]){q.computeVertexNormals();m.add(q,y>0?'#5cc4ff':'#3f9cf0',{y,r:.06,e:.28})}m.add(G.st(.24,.11,.1),'#fff6c0',{y:0,z:.4,e:1}).add(G.to(.72,.025,TAU,44),GOLD,{rx:PI/2+.35,ry:.2,k:.5,e:.35}).add(G.to(.86,.016,TAU,44),'#ffffff',{rx:PI/2-.3,ry:-.25,e:.5})},
 mado(P,x,y,z,s=1){P.add(G.rb(.56*s,.62*s,.08,.05),'#fff7e0',{x,y,z}).add(G.rb(.43*s,.49*s,.08,.03),'#ffd76a',{x,y,z:z+.02,e:.55}).add(G.rb(.045*s,.5*s,.05,.01),'#fff7e0',{x,y,z:z+.06}).add(G.rb(.44*s,.045*s,.05,.01),'#fff7e0',{x,y,z:z+.06})},
 tobira(P,x,z,c='#8a4f28'){P.add(G.rb(.78,1.12,.1,.05),'#fff7e0',{x,y:.54,z}).add(G.rb(.62,1.0,.12,.05),c,{x,y:.5,z:z+.02,r:.6}).add(G.sp(.05),GOLD,{x:x+.2,y:.5,z:z+.1,k:.4})},
 // 武器屋：つみきの 家
 buki(m){const C=['#ff8a7a','#ffd06a','#7fc8f0','#8fd88a'];for(let j=0;j<3;j++)for(let i=0;i<4;i++)m.add(G.rb(.86,.72,2.4,.07),C[(i+j*3)%4],{x:-1.305+i*.87,y:.36+j*.73,r:.5});SEK.tobira(m,.0,1.22);SEK.mado(m,-1.05,1.35,1.2);SEK.mado(m,1.05,1.35,1.2);m.add(G.rb(3.7,.22,2.7,.07),'#fff3dc',{y:2.28});
  const s=new THREE.Shape();s.moveTo(-1.95,0);s.lineTo(1.95,0);s.lineTo(0,1.35);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:2.3,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3});m.add(g,'#3f7fe8',{y:2.42,z:-1.15,r:.45}).add(G.cy(.34,.34,.12,30),'#fff3dc',{y:2.92,z:1.22,rx:PI/2}).add(G.to(.34,.04),GOLD,{y:2.92,z:1.28,k:.4});
  // けんの かんばん
  m.add(G.rb(.1,.62,.05,.02),'#dbe8f6',{x:0,y:2.95,z:1.34,rz:-.75,r:.2}).add(G.rb(.3,.08,.07,.03),GOLD,{x:-.145,y:2.78,z:1.35,rz:-.75}).add(G.rb(.07,.14,.06,.02),'#8a4f28',{x:-.2,y:2.73,z:1.34,rz:-.75})},
 // 宿屋：絵本の やね
 yado(m){m.add(G.rb(3.3,2.1,2.4,.12),'#ffe9c4',{y:1.05,r:.6});for(const s of[-1,1])m.add(G.rb(.2,2.1,2.46,.06),'#c98f4d',{x:s*1.58,y:1.05});SEK.tobira(m,0,1.22,'#3f9a7a');SEK.mado(m,-1.0,1.25,1.2);SEK.mado(m,1.0,1.25,1.2);
  for(const s of[-1,1]){const r=-s*.52;m.add(G.rb(2.35,.16,3.0,.05),'#e8483f',{x:s*.98,y:2.68,rz:r,r:.6}).add(G.rb(2.2,.2,2.8,.03),'#fff8e6',{x:s*.96,y:2.56,rz:r,r:.9})}m.add(G.cy(.14,.14,3.02,18),'#b92a24',{y:3.28,rx:PI/2,r:.6});
  for(let i=0;i<3;i++)m.add(G.st(.2,.09,.03),GOLD,{x:.45+i*.5,y:3.14-i*.285,z:.9-i*.75,rx:-PI/2,rz:0,ry:-.52,e:.15});
  m.add(G.cy(.33,.33,.1,30),'#4a4fb0',{y:2.35,z:1.34,rx:PI/2}).add(G.to(.33,.035),GOLD,{y:2.35,z:1.39,k:.4}).add(G.to(.15,.055,PI*1.25,20),'#ffe45a',{y:2.35,z:1.41,rz:PI*.65,e:.5})},
 // 道具屋：ガチャの カプセルの 家
 dougu(m){m.add(G.cy(1.5,1.6,1.55,40),'#fff3dc',{y:.77,r:.5}).add(G.cy(1.66,1.66,.18,40),'#ffb52e',{y:1.6,r:.4}).add(G.hs(1.58,40),'#35b08a',{y:1.66,sy:.95,r:.25}).add(G.sp(.2),GOLD,{y:3.24,k:.4}).add(G.to(1.2,.05,TAU,44),'#bff0dc',{y:2.63,rx:PI/2,r:.3});SEK.tobira(m,0,1.56,'#e8687a');for(const s of[-1,1])sub2(m,0,0,0,s*.72,1,P=>SEK.mado(P,0,.95,1.5,.85));
  m.add(G.cy(.33,.33,.1,30),'#ffffff',{y:2.05,z:1.56,rx:PI/2-.3}).add(G.to(.33,.035),GOLD,{y:2.065,z:1.61,rx:-.3}).add(G.sp(.15),'#6fd07a',{y:2.05,z:1.63,sz:.4}).add(G.co(.07,.2,10),'#6fd07a',{y:2.24,z:1.58,rx:-.3})},
 // 民家：マグカップの 家
 mag(m){const c='#b58ae8';m.add(G.la([[0,0],[1.4,0],[1.5,.12],[1.52,2.3],[1.45,2.36],[1.36,2.3],[1.34,2.0],[0,2.0]],44),c,{r:.3}).add(G.to(.62,.17,PI*1.1,20),c,{x:1.5,y:1.2,rz:-PI*.55,r:.3}).add(G.cy(1.535,1.535,.34,44),'#fff3dc',{y:1.85}).add(G.co(1.95,1.5,40),'#6a4fd0',{y:3.05,r:.5}).add(G.to(1.9,.07,TAU,44),GOLD,{y:2.34,rx:PI/2,k:.4}).add(G.st(.28,.13,.08),'#ffe45a',{y:4.0,e:.7});for(let i=0;i<8;i++)m.add(G.st(.13,.06,.03),'#ffe45a',{x:Math.sin(i*.785)*1.55,z:Math.cos(i*.785)*1.55,y:1.85,ry:i*.785});SEK.tobira(m,0,1.46,'#3f7fe8');for(const s of[-1,1])sub2(m,0,0,0,s*.75,1,P=>SEK.mado(P,0,1.0,1.47,.8));for(let i=0;i<7;i++)m.add(G.st(.11,.05,.02),'#d8c8ff',{x:Math.sin(i*1.9)*1.25*(1-(i%3)*.25),z:Math.cos(i*1.9)*1.25*(1-(i%3)*.25),y:2.75+(i%3)*.38,ry:i*1.9,rx:-.6,e:.3})},
 // ほしの ランタン
 ranta(m){m.add(G.cy(.06,.09,1.5,12),'#8a5a38',{y:.75,r:.6}).add(G.cy(.2,.24,.12,20),'#6a4428',{y:.06}).add(G.rb(.42,.06,.42,.02),GOLD,{y:1.52,k:.4}).add(G.sp(.2),'#fff0a8',{y:1.74,e:.9}).add(G.co(.28,.22,4),'#4a5fd0',{y:2.0,ry:PI/4}).add(G.sp(.05),GOLD,{y:2.13})},
 hana(c){return m=>{m.add(G.cy(.025,.025,.26,8),'#4aa858',{y:.13,r:.8});for(let i=0;i<5;i++){const a=i*TAU/5;m.add(G.sp(.085,12,8),c,{x:Math.cos(a)*.09,z:Math.sin(a)*.09,y:.28,sy:.5,r:.8})}m.add(G.sp(.06,12,8),'#ffd23a',{y:.31,r:.7})}},
 // フェルトの 木
 ki(c1,c2){return m=>{m.add(G.cy(.14,.2,.7,16),'#a8703a',{y:.33,r:.8});const q=mkRng(9);for(let i=0;i<26;i++){const u=1-2*(i+.5)/26,a=i*2.4,r=Math.sqrt(1-u*u);m.add(G.sp(.27+q()*.07,16,12),i%3?c1:c2,{x:Math.cos(a)*r*.5,z:Math.sin(a)*r*.5,y:1.22+u*.5,r:.95})}m.add(G.sp(.6),c1,{y:1.2,r:.95})}},
 momi(m){m.add(G.cy(.13,.16,.4,14),'#a8703a',{y:.2,r:.8});for(const[r,h,y,c]of[[.72,.8,.7,'#2f9a62'],[.58,.72,1.15,'#3aab6c'],[.42,.66,1.6,'#4abb7a']])m.add(G.co(r,h,30),c,{y,r:.9});m.add(G.sp(.09),'#ffe45a',{y:1.97,e:.4})},
 // つみきの 山
 yama(c,cs,seed){return m=>{const s=new THREE.Shape();s.moveTo(-1.25,0);s.lineTo(1.25,0);s.lineTo(0,2.0);s.closePath();const g=new THREE.ConeGeometry(1.62,2.3,4,1);m.add(g.toNonIndexed(),c,{y:1.15,ry:PI/4+.0,r:.65}).add(new THREE.ConeGeometry(.66,.94,4,1).toNonIndexed(),cs,{y:1.86,ry:PI/4,r:.7});const q=mkRng(seed||3);for(let i=0;i<3;i++)m.add(G.rb(.42,.34,.42,.06),['#e9b67a','#d99a55','#f0c98e'][i%3],{x:-1.0+i*.95+q()*.2,z:1.15+q()*.25,y:.17,ry:q()*.9,r:.6})}},
 // 洞窟の 入り口：赤い アーチの つみき
 dou(m){const s=new THREE.Shape();s.moveTo(-1.5,0);s.lineTo(-1.5,2.35);s.lineTo(1.5,2.35);s.lineTo(1.5,0);s.lineTo(.82,0);s.lineTo(.82,.95);s.absarc(0,.95,.82,0,PI,false);s.lineTo(-.82,0);s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:1.1,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3,curveSegments:26});m.add(g,'#e8594a',{z:-.5,r:.5}).add(G.rb(3.5,.42,1.5,.08),'#f0c060',{y:2.62}).add(G.rb(1.2,.4,1.2,.08),'#5aa8e8',{x:-.9,y:3.03}).add(G.rb(1.2,.4,1.2,.08),'#7fd08a',{x:.9,y:3.03}).add(new THREE.ConeGeometry(.95,.9,4).toNonIndexed(),'#9a7ae0',{y:3.3,ry:PI/4}).add(G.bx(1.8,2,.1),'#140e2a',{y:1,z:-.45,r:1});
  m.add(G.st(.24,.11,.06),'#ffe45a',{y:2.1,z:.68,e:.5});for(const x of[-1.15,1.15])m.add(G.cy(.13,.13,.05,24),'#fff3dc',{x,y:1.2,z:.68,rx:PI/2})},
 // けんばんの はし
 kenban(w,l,n){return m=>{const k=l/n;m.add(G.rb(w+.3,.28,l+.1,.08),'#2a2440',{y:-.02,r:.35});for(let i=0;i<n;i++)m.add(G.rb(w,.22,k-.035,.05),'#fffaf0',{y:.16,z:-l/2+k*(i+.5),r:.25});for(let i=0;i<n-1;i++)if(i%7!==2&&i%7!==6)m.add(G.rb(w*.58,.14,k*.56,.04),'#2a2440',{x:-w*.21,y:.33,z:-l/2+k*(i+1),r:.25});for(const s of[-1,1])m.add(G.rb(.16,.5,l+.2,.07),'#ee5a4a',{x:s*(w/2+.16),y:.2,r:.35})}},
 saku(n){return m=>{for(let i=0;i<n;i++)m.add(G.rb(.22,.62,.12,.05),['#ff8f8a','#ffd35c','#7fc8f0','#8fd88a'][i%4],{x:i*.42,y:.31,r:.5});for(const y of[.2,.44])m.add(G.rb(n*.42,.07,.06,.02),'#fff3dc',{x:(n-1)*.21,y,z:-.06})}},
 houki(m){m.add(G.cy(.035,.035,1.1,12),'#c98a4a',{y:.95,r:.6}).add(G.cy(.07,.06,.12,14),'#ee4036',{y:.44}).add(G.co(.22,.44,20),'#ffd35c',{y:.24,r:.95}).add(G.st(.07,.03,.02),'#fff0a0',{y:1.55,e:.8})},
 hon(c){return m=>{for(const s of[-1,1])m.add(G.rb(.46,.05,.58,.02),c,{x:s*.2,y:.06,rz:s*.42,r:.6}).add(G.rb(.42,.08,.52,.02),'#fffaf0',{x:s*.19,y:.12,rz:s*.42,r:.9})}},
 takara(m){m.add(G.rb(1.0,.46,.7,.07),'#d8453a',{y:.25,r:.5}).add(new THREE.CylinderGeometry(.35,.35,1.0,26,1,false,0,PI),'#e8584a',{y:.5,rz:PI/2,ry:0,rx:0,r:.5});for(const x of[-.38,.38,0])m.add(G.rb(.1,.5,.74,.03),GOLD,{x,y:.25,k:.4}).add(G.to(.355,.035,PI,20),GOLD,{x,y:.5,ry:PI/2,k:.4});m.add(G.rb(1.04,.09,.74,.03),GOLD,{y:.49,k:.4}).add(G.rb(.2,.24,.08,.04),'#fff0a0',{y:.46,z:.37,e:.3}).add(G.cy(.04,.04,.05,14),INK,{y:.47,z:.41,rx:PI/2})}
};
