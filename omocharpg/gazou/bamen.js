// 4つの 場面。{t びょう, mesh, put} → 物を おき、カメラ・明かり・ふき出しの 場所を かえす
'use strict';
const K=require('./katachi.js'),{THREE:T,G,Mod,MODELS,SMD,TOY,mkRng}=K,PI=Math.PI,TAU=PI*2,GOLD='#ffc93a',INK='#1c1630',WHT='#fdf6e6';
const {sin,cos,abs,max,min,floor}=Math,clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v;
const M4=(x,y,z,ry=0,s=1,rx=0,rz=0,sy=1)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(s,s*sy,s));
const one=f=>()=>{const m=new Mod();f(m);return m.one()};
let C;// いまの {mesh,put}
const P=(id,f,m)=>C.put(C.mesh(id,one(f)),m);
const hei=(k,m)=>P('h_'+k,q=>SMD[k](q,0,TOY[k].c),m);
// 部品が 動く おもちゃ。pose={部品:[rx,ry,rz,dy]}、face＝顔、ex＝足す 形
const parts={};
const toy=(k,m,pose={},face='n',ex)=>{const id='t_'+k+face+(ex?ex.id:'');if(!parts[id]){K.setF(face);const q=new Mod();(MODELS[k]||KATA[k])(q);if(ex)ex.f(q);K.setF('n');parts[id]=q.parts.filter(p=>p.l.length).map(p=>({n:p.n,x:p.x,y:p.y,z:p.z,g:q.geo(p)}))}
  parts[id].forEach((p,i)=>{const o=pose[p.n]||[0,0,0,0];C.put(C.mesh(id+i,()=>p.g),m.clone().multiply(M4(p.x,p.y+(o[3]||0),p.z,o[1]||0,1,o[0]||0,o[2]||0)))})};
// 隊長の くま：せなかに 赤い はた
const HATA={id:'hata',f:m=>{m.part('hata',0,.5,-.24).add(G.cy(.022,.022,1.25,8),'#fff3d0',{y:.45}).add(G.sp(.05),GOLD,{y:1.1,k:.5}).add(G.rb(.46,.3,.035,.02),'#ee4036',{x:.25,y:.92,r:.7}).add(G.st(.09,.04,.02),'#fff3a0',{x:.25,y:.92,z:.02,e:.3}).add(G.st(.09,.04,.02),'#fff3a0',{x:.25,y:.92,z:-.05,e:.3})}};
const kuma=(m,t,face='h',o={})=>toy('taiko',m,{armR:[-.35-.55*max(0,sin(t*TAU*2)),0,0],armL:[-.35-.55*max(0,-sin(t*TAU*2)),0,0],head:[0,0,.05*sin(t*TAU*2)],...o},face,HATA);

const KATA={
 // ぷんぷんポット：おこった 紅茶の ポット
 pot(m){const c='#9b6ee6',d='#7a4fd0';m.add(G.la([[0,.12],[.62,.14],[.95,.45],[1.08,.9],[.98,1.35],[.7,1.68],[.56,1.76],[0,1.76]],48),c,{r:.18}).add(G.to(.6,.07),GOLD,{y:1.75,rx:PI/2,k:.4,r:.25}).add(G.to(.66,.06),GOLD,{y:.17,rx:PI/2,k:.4,r:.25});
  for(const s of[-1,1])m.add(G.sp(.24),d,{x:s*.42,y:.12,z:.2,sy:.7,sz:1.3,r:.25});
  for(const[a,y,r]of[[1.25,1.35,.12],[-1.25,1.3,.13],[1.4,.62,.14],[-1.4,.6,.12],[2.2,1.1,.15],[-2.2,1.05,.15],[3.1,1.2,.15],[.9,.38,.09],[-.95,.4,.09]]){const R=y>1.3?.98:y<.5?.93:1.07;m.add(G.sp(r),'#f3e8ff',{x:sin(a)*R,y,z:cos(a)*R,ry:a,sz:.25,r:.2})}
  // もち手と そそぎ口
  m.add(G.to(.46,.115,PI*1.15,30),d,{x:-1.0,y:.98,rz:PI*.42,r:.2});
  for(let i=0;i<9;i++){const u=i/8;m.add(G.sp(.27-.12*u,24,16),i>7?GOLD:d,{x:.92+u*.62,y:.72+u*u*.75+u*.12,r:.2,k:i>7?.4:0})}
  // 顔
  if(m.nika){for(const s of[-1,1])m.add(G.to(.13,.042,PI),INK,{x:s*.36,y:1.03,z:1.0,ry:s*.34}).add(G.sp(.13),'#ff9fc0',{x:s*.62,y:.84,z:.84,ry:s*.6,sz:.3,sy:.7});m.add(G.to(.13,.04,PI),'#8a2a4a',{y:.86,z:1.05,rz:PI})}
  else{for(const s of[-1,1])m.add(G.sp(.21),'#ffffff',{x:s*.34,y:1.05,z:.93,ry:s*.34,sz:.45,sy:1.15,r:.2}).add(G.sp(.1),INK,{x:s*.29,y:1.02,z:1.045,sz:.4,r:.1}).add(G.sp(.034),'#ffffff',{x:s*.29-.03,y:1.06,z:1.09,e:.8}).add(G.rb(.44,.12,.1,.04),INK,{x:s*.34,y:1.31,z:1.0,ry:s*.34,rz:s*.42}).add(G.sp(.12),'#ff6a8a',{x:s*.64,y:.8,z:.83,ry:s*.6,sz:.3,sy:.7});
   m.add(G.rb(.42,.2,.08,.07),'#5a1f3c',{y:.68,z:1.03}).add(G.rb(.34,.07,.06,.02),'#ffffff',{y:.73,z:1.06})}
  m.part('lid',0,1.78,0).add(G.la([[0,.42],[.2,.4],[.45,.26],[.6,.06],[.6,0],[0,0]],40),c,{r:.18}).add(G.sp(.14),GOLD,{y:.52,k:.4,r:.25}).add(G.to(.59,.045),'#f3e8ff',{y:.05,rx:PI/2})},
 potN(m){m.nika=1;KATA.pot(m)}
};
// ---- 小さな 形
const satou=m=>{m.add(G.rb(.42,.42,.42,.07),'#ffffff',{y:.24,r:.85}).add(G.rb(.09,.07,.12,.03),'#c9b8e8',{x:.11,y:.04}).add(G.rb(.09,.07,.12,.03),'#c9b8e8',{x:-.11,y:.04});for(const s of[-1,1])m.add(G.sp(.05),INK,{x:s*.095,y:.27,z:.205,sz:.4}).add(G.sp(.016),'#fff',{x:s*.095-.012,y:.29,z:.225,e:.8}).add(G.rb(.12,.035,.03,.01),'#7a48c8',{x:s*.1,y:.36,z:.21,rz:s*.45}).add(G.sp(.04),'#d8b0ff',{x:s*.16,y:.19,z:.2,sz:.3});m.add(G.to(.035,.012,PI),'#7a48c8',{y:.16,z:.21})};
const hoshi=c=>m=>m.add(G.st(.5,.2,.05,8),c,{e:.9});
const moku=m=>{m.add(G.sp(.3),'#ffffff',{r:1,e:.12}).add(G.sp(.22),'#ffffff',{x:.26,y:-.03,r:1,e:.12}).add(G.sp(.2),'#ffffff',{x:-.25,y:-.02,r:1,e:.12}).add(G.sp(.18),'#ffffff',{x:.08,y:.2,r:1,e:.12})};
const heart=m=>{const s=new T.Shape();s.moveTo(0,-.42);s.bezierCurveTo(-.55,-.05,-.5,.42,-.2,.42);s.bezierCurveTo(-.05,.42,0,.3,0,.22);s.bezierCurveTo(0,.3,.05,.42,.2,.42);s.bezierCurveTo(.5,.42,.55,-.05,0,-.42);const g=new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.05,bevelThickness:.05,bevelSegments:4,curveSegments:16});g.translate(0,0,-.06);if(!g.index){const n=g.attributes.position.count,I=[];for(let i=0;i<n;i++)I.push(i);g.setIndex(I)}m.add(g,'#ff5f8f',{r:.25,e:.25})};
const kami=(rnd,n,box,t,cols=['#ff5a6e','#ffd23a','#5ac8f0','#6fd07a','#ff8ac0','#b58ae8'])=>{for(let i=0;i<n;i++){const c=cols[i%cols.length],x=box[0]+rnd()*(box[1]-box[0]),z=box[4]+rnd()*(box[5]-box[4]),h=box[3]-box[2],y=box[3]-((rnd()*h+t*(.8+rnd()*.5))%h),a=rnd()*TAU;P('kami'+c,m=>m.add(G.rb(.12,.075,.015,.005),c,{r:.6,e:.15}),M4(x+.15*sin(t*3+a),y,z,a+t*2,1.05,a*2+t*4,a))}};

// ---- 台所の 物（兵隊の 何倍も 大きい）
const D={
 mug:(c,l='#ffffff')=>m=>{m.add(G.la([[0,.05],[1.25,.05],[1.4,.2],[1.45,3.1],[1.35,3.2],[1.25,3.1],[1.22,2.7],[0,2.7]],56),c,{r:.2}).add(G.cy(1.23,1.23,.1),'#7a4526',{y:2.68,r:.35}).add(G.to(.75,.2,PI*1.1,30),c,{x:1.4,y:1.65,rz:-PI*.55,r:.2}).add(G.cy(1.465,1.47,.5),l,{y:1.5,r:.25});for(let i=0;i<7;i++)m.add(G.st(.17,.08,.03),GOLD,{x:sin(i*.9)*1.47,z:cos(i*.9)*1.47,y:1.5,ry:i*.9,e:.1});for(const[x,z,r]of[[.3,.2,.3],[-.4,.35,.4],[.1,-.5,.9],[-.6,-.3,.1],[.65,-.2,.6]])m.add(G.rb(.42,.34,.42,.13),'#fff8f0',{x,z,y:2.86,ry:r,rz:r*.3,r:.9})},
 pan(m){for(let i=0;i<6;i++){const y=.35+i*.52,x=.09*sin(i*2.1),z=.08*cos(i*1.7);m.add(G.la([[0,-.24],[2.1,-.24],[2.3,-.05],[2.3,.08],[2.1,.24],[0,.24]],60),'#e9a94e',{x,y,z,r:.75}).add(G.cy(2.08,2.08,.03),'#c47a2c',{x,y:y+.235,z,r:.7})}
  const y=3.22;m.add(G.cy(1.6,1.6,.09),'#d98618',{y,r:.08}).add(G.sp(1),'#d98618',{y,sx:1.5,sy:.1,sz:1.62,r:.08});for(const[a,h]of[[.4,1.5],[1.15,.9],[2.0,1.9],[-.5,1.1],[-1.3,1.7],[2.8,1.2],[-2.2,1]])m.add(G.ca(.24,h),'#d98618',{x:sin(a)*2.24,z:cos(a)*2.24,y:y-.1-h*.5,r:.08}).add(G.sp(.24),'#d98618',{x:sin(a)*2.0,z:cos(a)*2.0,y:y,sy:.5,r:.08});
  m.add(G.rb(.95,.4,.95,.1),'#fff0a0',{y:y+.28,ry:.5,r:.35}).add(G.cy(3.1,2.6,.16),'#ffffff',{y:.02,r:.2}).add(G.to(3.05,.06),'#5ab0f0',{y:.1,rx:PI/2,r:.2});ichi(m,1.1,y+.35,.5,.8,.5);ichi(m,-1.0,y+.35,.6,.72,-.5)},
 ichigo(m){ichi(m,0,.75,0,1,0)},
 gyunyu(m){const w='#ffffff',b='#4aa8ee';m.add(G.rb(2.6,5.2,2.6,.08),w,{y:2.65,r:.5}).add(G.rb(2.64,1.5,2.64,.08),b,{y:.9,r:.5}).add(G.co(1.83,1.5,4),w,{y:5.95,ry:PI/4,r:.5}).add(G.rb(2.55,.6,.12,.04),b,{y:6.7,r:.5});for(const[x,y,r]of[[-.4,3.6,.62],[.55,3.0,.42],[.5,4.2,.36],[-.8,2.5,.3]])m.add(G.sp(r),'#4a4668',{x,y,z:1.3,sz:.04,sy:.8,r:.5});m.add(G.sp(.24),'#ffb6cc',{x:0,y:4.75,z:1.3,sz:.06,sx:1.6})},
 broc(m){m.add(G.cy(.34,.46,1.3),'#a9d67c',{y:.6,r:.7}).add(G.cy(.2,.24,.8),'#a9d67c',{x:.4,y:1.2,rz:-.7,r:.7}).add(G.cy(.2,.24,.8),'#a9d67c',{x:-.4,y:1.15,rz:.7,r:.7});const q=mkRng(5);for(let i=0;i<46;i++){const a=q()*TAU,h=q(),R=1.05*Math.sqrt(1-h*h*.8);m.add(G.sp(.26+q()*.14,14,10),i%3?'#3f9e4a':'#55b45a',{x:cos(a)*R,z:sin(a)*R,y:1.65+h*.95,r:.95})}m.add(G.sp(1.05),'#358a42',{y:1.75,sy:.85,r:1})},
 tomato(m){m.add(G.sp(1.1,40,28),'#ee4336',{y:.95,sy:.88,r:.18});for(let i=0;i<6;i++)m.add(G.sp(.36),'#4aa84e',{x:sin(i*TAU/6)*.38,z:cos(i*TAU/6)*.38,y:1.86,ry:i*TAU/6,sx:.35,sy:.16,sz:1.2,r:.6});m.add(G.cy(.07,.09,.36),'#4aa84e',{y:2.02,rz:.2})},
 cheese(m){const s=new T.Shape();s.moveTo(0,0);s.lineTo(3.4,0);s.lineTo(3.4,1.7);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:true,bevelSize:.08,bevelThickness:.08,bevelSegments:4});const I=[];for(let i=0;i<g.attributes.position.count;i++)I.push(i);g.setIndex(I);m.add(g,'#ffcf3f',{x:-1.7,y:.08,z:-.85,r:.5});for(const[x,y,r]of[[.9,.75,.3],[.2,.4,.2],[1.3,1.15,.17],[-.5,.28,.14],[.55,1.0,.12]])m.add(G.sp(r),'#e8a422',{x,y,z:.94,sz:.12,r:.7})},
 cube(m){m.add(G.rb(.8,.8,.8,.1),'#ffffff',{y:.4,r:.85})},
 kukki(m){m.add(G.sp(1),'#d9994e',{y:.2,sy:.24,r:.85});for(const[x,z]of[[.3,.4],[-.4,.3],[.5,-.3],[-.2,-.4],[0,0],[-.7,-.1]])m.add(G.sp(.13),'#5a3018',{x,z,y:.42,sy:.6,r:.5})},
 hachi(m){m.add(G.la([[0,.05],[1.0,.05],[1.35,.5],[1.4,1.3],[1.15,2.0],[1.0,2.1],[1.0,2.4],[0,2.4]],48),'#f5a623',{r:.12}).add(G.cy(1.12,1.12,.36),'#fff0cf',{y:2.5,r:.6}).add(G.rb(1.4,.8,.1,.1),'#fff8e6',{y:1.05,z:1.34,r:.8}).add(G.sp(.17),'#ffc93a',{x:-.05,y:1.05,z:1.42,sx:1.5}).add(G.rb(.06,.3,.06,.02),INK,{x:-.05,y:1.05,z:1.58}).add(G.sp(.11),'#ffffff',{x:-.12,y:1.25,z:1.42}).add(G.sp(.11),'#ffffff',{x:.08,y:1.25,z:1.42})},
 spoon(m){m.add(G.sp(.95),'#dfe6ee',{x:0,y:.2,z:1.4,sy:.2,sz:1.35,k:.7,r:.18}).add(G.ca(.16,4.6),'#dfe6ee',{y:.3,z:-1.9,rx:PI/2-.02,k:.7,r:.18})},
 cup:c=>m=>{m.add(G.la([[0,0],[.7,0],[.8,.12],[1.35,.75],[1.5,1.55],[1.42,1.6],[1.26,.85],[.7,.24],[0,.22]],56),c,{r:.2}).add(G.to(1.46,.05),GOLD,{y:1.57,rx:PI/2,k:.4,r:.25}).add(G.to(.42,.12,PI*1.2,26),c,{x:1.45,y:.9,rz:-PI*.6,r:.2});for(let i=0;i<8;i++)m.add(G.sp(.15),'#ff8ac0',{x:sin(i*TAU/8)*1.36,z:cos(i*TAU/8)*1.36,y:.95,ry:i*TAU/8,sz:.25,r:.25})}
};
function ichi(m,x,y,z,s,rz){m.add(G.la([[0,-.75],[.22,-.66],[.5,-.2],[.58,.2],[.45,.48],[0,.55]],36),'#f23b4a',{x,y,z,s,rz,r:.2});for(let i=0;i<6;i++)m.add(G.sp(.2),'#4fb455',{x:x+sin(i*TAU/6)*.24*s-rz*.4*s,z:z+cos(i*TAU/6)*.24*s,y:y+.55*s,ry:i*TAU/6,sx:.4*s,sy:.16*s,sz:1.3*s,r:.7});const q=mkRng(3);for(let i=0;i<20;i++){const a=i*2.4,h=-.5+i/20*.85,R=h<-.2?.22+(h+.66)*.62:.52+(h>.2?-.05:.04);m.add(G.sp(.032),'#ffe08a',{x:x+(sin(a)*R*cos(rz)-h*sin(rz))*s,y:y+(h*cos(rz)+sin(a)*R*sin(rz))*s,z:z+cos(a)*R*s,s,sy:1.4})}}
// 台所の おく：かべ・まど・たな
const oku=(z=-34)=>{P('kabe',m=>{for(let i=-6;i<=6;i++)for(let j=0;j<11;j++)m.add(G.rb(3.86,3.86,.3,.12),(i+j)%2?'#fff3dc':'#ffe9c6',{x:i*4,y:j*4-12,r:.3});m.add(G.bx(60,60,.2),'#e8cfa0',{z:-.2})},M4(0,0,z));
  P('mado',m=>{m.add(G.rb(13,13,.4,.3),'#ffffff',{r:.5}).add(G.rb(11.6,11.6,.3,.1),'#a8dcff',{z:.15,e:.75}).add(G.rb(.6,12,.4,.1),'#ffffff',{z:.25}).add(G.rb(12,.6,.4,.1),'#ffffff',{z:.25});for(const[x,y,r]of[[-3,1.6,1.1],[-1.8,1.9,1.4],[-.5,1.5,1],[2.6,3.4,1],[3.8,3.6,1.2]])m.add(G.sp(r),'#ffffff',{x,y,z:.2,sz:.1,e:.6});for(const s of[-1,1])for(let i=0;i<5;i++)m.add(G.ca(.62,13),i%2?'#ff9d8a':'#ffb3a0',{x:s*(7.3-i*.95),y:.2,z:.8,r:.8});m.add(G.rb(17,1.7,1.4,.4),'#ff8f7a',{y:7,z:.8,r:.8})},M4(1.5,13.5,z+.4));
  P('tana',m=>{m.add(G.rb(11,.6,3,.15),'#c98f4d',{r:.6});[['#ff8a5a',2],['#6fc3f0',2.6],['#ffd35c',1.8],['#7fd08a',2.3]].forEach(([c,h],i)=>m.add(G.cy(.95,.95,h),c,{x:-4+i*2.6,y:.3+h/2,r:.25}).add(G.cy(1.02,1.02,.5),'#fff3dc',{x:-4+i*2.6,y:.5+h,r:.6}))},M4(-11.5,8.5,z+1.8))};
// つくえと ギンガムの ぬの（道）
const tsukue=(z0,z1,o={})=>{P('ita',m=>{const c=['#e9b67a','#e2ab6c','#eebf87','#dfa565'];for(let i=0;i<16;i++)m.add(G.rb(1.96,.4,64,.05),c[i*7%4],{x:-15+i*2,y:-.22,r:.55})},M4(0,0,-12));
  P('nuno'+(o.w||3),m=>{const w=o.w||3,n=Math.round(w*2/.75),s=w*2/n,A=['#fffaf0','#ffc0b0','#ff8f80'];const N=Math.round((z1-z0)/s);for(let i=0;i<n;i++)for(let j=0;j<N;j++){const g=new T.PlaneGeometry(s,s);g.rotateX(-PI/2);m.add(g,A[(i%2)+(j%2)],{x:-w+s*(i+.5),z:z0+s*(j+.5),y:.03,r:.95})}for(const q of[-1,1])m.add(G.rb(.22,.05,z1-z0,.02),'#ffffff',{x:q*(w+.08),z:(z0+z1)/2,y:.02,r:.9})},M4(0,0,0))};
const HIRU={sky:['#dcebff',.52],ex:0,l:[{k:'SUN',e:2.75,c:'#ffe8c4',p:[-7,13,6],to:[0,0,-3],s:.09},{k:'AREA',e:900,c:'#dff0ff',p:[6,12,10],to:[0,0,-6],s:10}]};
const TAI=['ken','nabe','tate','rappa','mahou','yumi','dora','kishi','tenshi','kaizoku','awahei','kuru','ninja','shiki','uchu','yuki','ken','tate'];

// ================= 1 冒険：ぞろぞろ 行列
const LX=z=>1.15*sin(z*.52+.35)*(1+clamp(-z*.035,0,.6)),V1=1.5;
exports.bouken=c=>{C=c;const t=c.t,F=t*V1;
 tsukue(-34,16,{w:2.25});oku();
 P('mug',D.mug('#5ab7f0'),M4(-4.3,0,-6.6,2.6,.95));P('pan',D.pan,M4(5.75,0,-12.5,0,1.1));P('gyunyu',D.gyunyu,M4(-5.0,0,-15.5,.35,1.1));P('hachi',D.hachi,M4(5.2,0,-21,-.3,1.35));P('cheese',D.cheese,M4(-4.9,0,-10.6,.5,.8));P('broc',D.broc,M4(3.75,0,-2.6,0,.75));P('broc',D.broc,M4(4.7,0,-4.2,1,.95));
 P('tomato',D.tomato,M4(-3.9,0,-.9,.4,.72));P('ichigo',D.ichigo,M4(3.7,0,2.2,.4,.85,.3,.5));P('cube',D.cube,M4(-3.5,0,2.9,.3,.8));P('cube',D.cube,M4(-3.9,0,3.8,.9,.8));P('cube',D.cube,M4(-3.65,.62,3.3,.6,.75));P('kukki',D.kukki,M4(3.7,0,6.0,0,1));P('gyunyu',D.gyunyu,M4(-9.0,0,-24,.2,1.0));P('broc',D.broc,M4(-5.4,0,-19.5,1,1.3));
 const go=(d)=>{const z=F-d,x=LX(z),dx=(LX(z+.05)-LX(z-.05))/.1;return[x,z,Math.atan2(dx,1)]};
 {const[x,z,a]=go(0);const b=abs(sin(t*TAU*1));kuma(M4(x,.07*b,z,a,1.42,0,.05*sin(t*TAU),1-.03*b),t,'h')}
 TAI.slice(0,17).forEach((k,i)=>{const d=1.25+i*.88,[x,z,a]=go(d),ph=t*TAU*1.0+i*1.3,b=abs(sin(ph));hei(k,M4(x+.12*sin(i*2.3),.15*b,z,a,1.12,0,.09*sin(ph),1+.05*(b-.5)))});
 const at=(i,h=1.35)=>{const d=i<0?0:1.25+i*.88,[x,z]=go(d);return[x,i<0?1.95:h,z]};
 return{cam:{p:[.1,7.6,12.2+F],l:[.05,1.9,-4.6+F],fov:42,f:13.8,fs:.36},li:HIRU,say:[{p:at(-1),tx:'しゅっぱつ しんこう〜！',big:1},{p:at(2),tx:'ドンドコ ドン♪'},{p:at(4),tx:'おなか すいた〜'},{p:at(9),tx:'パンケーキの 山だ！'},{p:at(14),tx:'まってよ〜'}]}};

// ================= 2 戦い：わちゃわちゃ
exports.tatakai=c=>{C=c;const t=c.t,F=1.5;
 tsukue(-34,16,{w:3.375});oku();P('mug',D.mug('#5ab7f0'),M4(-5.6,0,-8.2,.35,1.0));P('pan',D.pan,M4(6.6,0,-13,0,1.12));P('gyunyu',D.gyunyu,M4(-6.0,0,-17.5,.3,1.2));P('broc',D.broc,M4(4.9,0,-6.6,0,.95));P('hachi',D.hachi,M4(6.6,0,-23,-.3,1.6));
 // ポット：ゆれて おこる
 const w=sin(t*TAU*1.5),pz=-3.6,ps=1.5,pr=.07*w,pm=M4(0,.12*abs(w),pz,.12*sin(t*TAU*.7),ps,-.03,pr,1+.03*sin(t*TAU*3));toy('pot',pm,{lid:[.1*sin(t*17),0,.12*sin(t*13+1),.12+.12*abs(sin(t*TAU*1.5))]});
 const on=(x,y,z)=>{const v=new T.Vector3(x,y,z).applyMatrix4(pm);return[v.x,v.y,v.z]};
 const rnd=mkRng(9);
 // ゆげ
 for(let i=0;i<9;i++){const u=(i/9+t*.6)%1,s=i%2?1:-1;const[x,y,z]=on(s*(.5+u*1.0),1.9+u*.9,.15);P('moku',moku,M4(x,y,z,i,(.35+.75*u)*(u>.8?(1-u)*5:1)))}
 {for(let i=0;i<5;i++){const u=(i/5+t*1.3)%1;const[x,y,z]=on(1.62+u*1.1,1.65+u*.55-u*u*.5,.1+u*.3);P('moku',moku,M4(x,y,z,i*2,(.22+.5*u)*(u>.8?(1-u)*5:1)))}}
 // ポットに のぼる・しがみつく 子
 const cl=(k,p,ry,rz,ph,rx=0)=>{const[x,y,z]=on(...p);hei(k,M4(x,y+.07*abs(sin(t*TAU*2+ph)),z,ry,1.1,rx,rz+pr+.1*sin(t*TAU*2+ph)))};
 cl('ninja',[0,2.42,.05],.3,0,0);cl('nabe',[-1.62,1.35,.05],.5,.35,1);cl('kaizoku',[1.28,1.18,.12],-.5,-.3,2);cl('yuusha',[-.72,1.72,.25],.5,.25,3);cl('ken',[.68,1.74,.25],-.4,-.2,1.5);
 // とびかかる 子：あなたの 方を ななめに 見せながら
 const J=[['ken',-2.2,-1.5,1.05,0],['kishi',2.05,-1.6,-1.05,.33],['tate',-1.35,-.35,2.2,.62],['kuru',1.45,-.35,-2.25,.15],['shiki',-2.6,-3.1,1.2,.5],['ken',2.5,-3.1,-1.2,.8]];
 J.forEach(([k,x,z,a,ph],i)=>{const u=(t*1.15+ph)%1,h=sin(u*PI),f=.55*u*(1-u)*4*.5;const X=x-sin(-a)*f*-1,Z=z+cos(a)*f*(abs(a)>1.6?1:1);hei(k,M4(X,.95*h,Z,a,1.12,-.35+u*.7,0,1+.08*h));if(u>.42&&u<.62){P('hosY',hoshi('#ffe45a'),M4(X*.72,1.15+h*.5,Z*.78+pz*.2,0,.75+(u-.42)*2,0,i))}});
 // さとうの てきと とっくみあい
 [[-1.6,1.5,.9,0],[1.6,1.75,-.7,.4],[.15,.75,.1,.7],[-2.6,.4,.8,.2],[2.6,.2,-.8,.55]].forEach(([x,z,a,ph],i)=>{const u=(t*1.6+ph)%1;P('satou',satou,M4(x,.4*sin(u*PI),z,a+.3*sin(t*9+i),1.35,.2*sin(t*8+i),.2*sin(t*7+i*2)))});
 [['tate',-.95,2.0,-1.7,0],['nabe',-2.2,2.0,2.1,1],['yumi',.95,2.35,1.4,2],['ken',2.3,2.45,-2.0,3],['uchu',.75,1.25,-1.4,4],['yuki',-.55,1.2,1.5,5]].forEach(([k,x,z,a,q])=>{const b=abs(sin(t*TAU*1.6+q));hei(k,M4(x+.08*sin(t*6+q),.2*b,z,a*.62,1.12,.16*sin(t*TAU*1.6+q),.12*sin(t*7+q)))});
 // 目を 回した 子と おうえん
 hei('dora',M4(-1.75,.0,3.6,.35+.3*sin(t*5),1.12,0,.1*sin(t*12)));hei('tenshi',M4(1.85,.35+.12*sin(t*5),3.7,-.35,1.12));hei('rappa',M4(-2.75,.1*abs(sin(t*9)),3.1,.6,1.12));hei('mahou',M4(2.8,.0,1.3,-.5,1.12,0,.07*sin(t*6)));
 kuma(M4(.05,.12*abs(sin(t*TAU)),3.7,.12,1.42,0,.05*sin(t*TAU)),t,'k');
 // すなけむり
 for(let i=0;i<8;i++){const a=i*TAU/8+.4,u=(i*.37+t*1.2)%1;P('moku',moku,M4(cos(a)*(2.1+u*.6),.18+u*.25,pz+1.0+sin(a)*1.7,i,(.5+.4*u)*(1-u*u)))}
 return{cam:{p:[.0,10.3,14.5],l:[.0,.7,-.55],fov:42,f:16,fs:.5},li:HIRU,
  say:[{p:[.05,1.95,3.7],tx:'とつげきー！',big:1},{p:[-2.3,2.3,-1.3],tx:'それー！'},{p:on(1.28,2.1,.12),tx:'あちちっ！'},{p:[1.85,1.8,3.7],tx:'がんばれ〜'},{p:on(0,3.3,0),tx:'のぼったよー！'}],
  num:[[on(-.8,.9,1.2),'38'],[on(.9,.55,1.2),'52!'],[[1.75,1.2,1.75],'14'],[[-1.9,1.1,1.5],'21']]}};

// ================= 3 出会い：まいごの アヒル
exports.deai=c=>{C=c;const t=c.t;tsukue(-34,16,{w:3.75});oku();
 P('gyunyu',D.gyunyu,M4(-4.7,0,-7.8,.4,1.05));P('hachi',D.hachi,M4(4.6,0,-7.2,-.3,1.25));P('cube',D.cube,M4(3.4,0,-2.6,.4,.95));P('cube',D.cube,M4(4.2,0,-2.0,.1,.95));P('cube',D.cube,M4(3.75,.76,-2.3,.8,.95));P('kukki',D.kukki,M4(-4.0,.0,-2.6,0,1.05));P('kukki',D.kukki,M4(-3.8,.4,-2.7,1,1.0));P('ichigo',D.ichigo,M4(3.3,-.05,2.4,.4,.8,.2,.7));
 // たおれた カップ：アヒルが かくれて いた 所
 P('cupW',D.cup('#8fd3f5'),M4(.3,1.2,-3.9,-.25,1.15,PI/2-.14,0));
 const j=abs(sin(t*TAU*1.1));toy('ahiru',M4(0,.16*j,-.35,.0,1.85,0,.06*sin(t*TAU*1.1),1+.05*(j-.5)),{head:[-.08,0,.08*sin(t*TAU*1.1)]},'h');
 const j2=abs(sin(t*TAU*1.1+.8));kuma(M4(-1.6,.18*j2,.35,.6,1.42),t,'h');
 const R=[['ken',1.65,.35,-.7,0],['rappa',-2.55,-1.5,.6,1],['mahou',2.4,-.9,-.75,2],['nabe',-1.65,-1.75,.45,3],['tenshi',1.7,-1.75,-.45,4],['kishi',-2.55,1.15,.95,5],['yumi',2.35,.85,-.95,1.5],['tate',1.75,2.0,-1.95,3.5],['kaizoku',.75,2.75,-2.75,4.5],['ninja',-.6,2.85,2.75,5.5],['dora',2.75,-2.4,-.6,2.2],['kuru',-2.9,-2.7,.5,3.2],['yuki',2.4,2.6,-2.3,.7],['uchu',-2.45,2.6,2.3,1.1]];
 R.forEach(([k,x,z,a,q],i)=>{const b=max(0,sin(t*TAU*1.1+q));hei(k,M4(x*.89,.5*b,z,a,1.14,-.1*b,.1*sin(t*TAU*1.1+q),1+.06*(b-.3)))});
 kami(mkRng(4),70,[-4.2,4.2,.3,7.5,-3,4],t);
 [[-.75,2.55,.2,.5,0],[.85,2.85,.0,.65,1],[.25,3.45,-.2,.4,2],[-1.35,3.2,-.4,.38,3]].forEach(([x,y,z,s,q])=>P('heart',heart,M4(x,y+.12*sin(t*3+q),z,.2*sin(t*2+q),s*(1+.08*sin(t*6+q)),0,.15*sin(t*2+q))));
 return{cam:{p:[0,7.9,13.9],l:[0,.9,-.6],fov:41,f:15,fs:.5},li:{sky:['#e4efff',.6],l:[...HIRU.l,{k:'SPOT',e:900,c:'#fff0b8',p:[-2,11,5],to:[0,.5,-.5],s:1}]},
  say:[{p:[-1.6,2.2,.35],tx:'もう だいじょうぶ！',big:1},{p:[1.75,1.75,-1.75],tx:'よかった〜！'},{p:[-.6,1.35,2.85],tx:'かわいい〜'},{p:[.7,1.3,2.75],tx:'なかまだ！'}]}};

// ================= 4 おもちゃばこの 町
const ie=(w,h,d,c,r,o={})=>m=>{m.add(G.rb(w,h,d,.07),c,{y:h/2,r:.45});for(const s of[-1,1])m.add(G.rb(.5,.55,.08,.05),'#fff7e0',{x:s*w*.25,y:h*.66,z:d/2}).add(G.rb(.38,.43,.08,.03),'#ffdf7a',{x:s*w*.25,y:h*.66,z:d/2+.025,e:2.2}).add(G.rb(.04,.43,.05,.01),'#fff7e0',{x:s*w*.25,y:h*.66,z:d/2+.06}).add(G.rb(.38,.04,.05,.01),'#fff7e0',{x:s*w*.25,y:h*.66,z:d/2+.06});m.add(G.rb(.56,.82,.1,.08),'#8a4f28',{y:.42,z:d/2}).add(G.sp(.04),GOLD,{x:.16,y:.42,z:d/2+.07,e:.3});
  if(o.maru)m.add(G.hs(w*.62),r,{y:h-.02,r:.35}).add(G.sp(.15),GOLD,{y:h+w*.66,e:.3});else m.add(G.co(w*.84,o.rh||1.3,4),r,{y:h+(o.rh||1.3)/2,ry:PI/4,r:.45}).add(G.sp(.13),GOLD,{y:h+(o.rh||1.3)+.05,e:.3});if(o.en)m.add(G.rb(.34,.7,.34,.04),'#e8483f',{x:w*.3,y:h+.75})};
exports.machi=c=>{C=c;const t=c.t,hop=(q,v=1.2)=>abs(sin(t*TAU*v*.5+q));
 // ゆか・かべ（おもちゃばこの 中）
 P('hyuka',m=>{m.add(G.rb(24,.4,30,.1),'#8fd07a',{y:-.22,r:.95});m.add(G.cy(4.0,4.0,.06),'#f7dfa8',{y:.02,z:1.0,r:.95});m.add(G.rb(2.3,.06,9,.03),'#f7dfa8',{y:.012,z:8,r:.95});const q=mkRng(8);for(let i=0;i<60;i++){const x=-7+q()*14,z=-6+q()*18;if(Math.hypot(x,z-1)<4.3||abs(x)<1.5&&z>3)continue;m.add(G.sp(.09),['#ffffff','#ffd23a','#ff8ac0'][i%3],{x,z,y:.05,sy:.5})}},M4(0,0,0));
 P('hkabe',m=>{const c=['#c9843c','#d08c44','#bf7a34'];for(let i=0;i<5;i++)m.add(G.rb(24,1.5,.5,.08),c[i%3],{y:.7+i*1.52,z:-9,r:.55});for(const s of[-1,1])for(let i=0;i<4;i++)m.add(G.rb(.5,1.5,30,.08),c[(i+1)%3],{x:s*8.2,y:.7+i*1.52,z:4,r:.55});m.add(G.rb(24.5,.5,.9,.12),'#ffd06a',{y:7.7,z:-9,r:.4});for(const[x,y,s,k]of[[-5.2,6.2,1,'#ffd84a'],[5.2,6.2,1,'#ff7a8a']])m.add(G.st(.7*s,.32*s,.06),k,{x,y,z:-8.7,rz:x*.1,e:.12})},M4(0,0,0));
 P('futa',m=>{m.add(G.rb(24,13,.5,.1),'#e23a34',{r:.6}).add(G.rb(22,11.6,.3,.1),'#ffe9b8',{z:.25,r:.9});for(let i=0;i<5;i++)for(let j=0;j<3;j++)m.add(G.st(.55,.25,.05),['#ff9f6a','#ffd23a','#8ad0ff'][(i+j)%3],{x:-8+i*4+(j%2)*2,y:-4+j*3.6,z:.42,rz:i,e:.05})},M4(0,14.2,-9.9,0,1,.1));
 // 家
 P('ie1',ie(2.3,2.0,1.9,'#ff8f8a','#4a8fe8',{en:1}),M4(-4.75,0,-4.4,.4,1.05));P('ie2',ie(2.2,2.5,1.9,'#8fd0ff','#ff9a3a',{maru:1}),M4(4.75,0,-4.2,-.4,1.0));P('ie3',ie(1.9,1.7,1.7,'#ffe08a','#5fc070',{rh:1.1,en:1}),M4(-5.35,0,-.9,.8,.95));P('ie4',ie(1.9,1.8,1.7,'#d9b0ff','#ff6a9a',{rh:1.2}),M4(5.35,0,-.8,-.8,.95));
 // まん中の お城（つみき）
 P('oshiro',m=>{m.add(G.rb(4,2.3,2,.08),'#fff3dc',{y:1.15,r:.5});for(let i=0;i<5;i++)m.add(G.rb(.5,.45,2.06,.05),['#ff7a6a','#ffd23a','#6fc3f0','#7fd08a','#ff9ac8'][i],{x:-1.7+i*.85,y:2.45});m.add(G.rb(1.9,2.4,1.5,.08),'#ffd98a',{y:3.4}).add(G.co(1.65,1.6,4),'#ee4036',{y:5.35,ry:PI/4,r:.45}).add(G.cy(.62,.62,.12),'#ffffff',{y:3.65,z:.78,rx:PI/2,e:.3}).add(G.to(.62,.07),GOLD,{y:3.65,z:.82}).add(G.rb(.07,.42,.04,.02),INK,{y:3.82,z:.88}).add(G.rb(.3,.07,.04,.02),INK,{x:.13,y:3.65,z:.88});
  for(const s of[-1,1])m.add(G.cy(.66,.72,3.1),s>0?'#8fd0ff':'#ffa8b8',{x:s*2.2,y:1.55,z:.2}).add(G.co(.9,1.3),s>0?'#4a8fe8':'#ee4f7a',{x:s*2.2,y:3.75,z:.2,r:.4}).add(G.sp(.12),GOLD,{x:s*2.2,y:4.45,z:.2,e:.3}).add(G.rb(.34,.5,.1,.08),'#ffdf7a',{x:s*2.2,y:2.1,z:.86,e:2.2});m.add(G.rb(1.2,1.5,.12,.1),'#8a4f28',{y:.75,z:1.05}).add(G.cy(.59,.59,.12),'#8a4f28',{y:1.5,z:1.042,rx:PI/2}).add(G.to(.64,.08,PI),GOLD,{y:1.47,z:1.08});K.flag(m,0,6.0,0,'#ffc93a',2.6)},M4(0,0,-6.0,0,1.05));
 // ひもの 明かり
 const him=(a,b,sag,n)=>{for(let i=0;i<=n;i++){const u=i/n,y=a[1]+(b[1]-a[1])*u-sag*4*u*(1-u),x=a[0]+(b[0]-a[0])*u,z=a[2]+(b[2]-a[2])*u,cc=['#ffd84a','#ff7a8a','#7ad0ff','#8fe08a','#ffb0e0'][i%5];P('tama'+cc,m=>m.add(G.sp(.15),cc,{e:2.4}).add(G.cy(.06,.06,.1),'#5a3a28',{y:.17}),M4(x,y+.03*sin(t*4+i),z))}
  P('himo'+a+b,m=>{for(let i=0;i<30;i++){const u=(i+.5)/30,y=a[1]+(b[1]-a[1])*u-sag*4*u*(1-u),dy=(b[1]-a[1])/30-sag*4*(1-2*u)/30,dx=(b[0]-a[0])/30;m.add(G.cy(.022,.022,Math.hypot(dx,dy)*1.05),'#5a3a28',{x:a[0]+(b[0]-a[0])*u,y:y+.2,z:a[2]+(b[2]-a[2])*u,rz:Math.atan2(dy,dx)+PI/2})}},M4(0,0,0))};
 him([-7.6,7.0,-3],[7.6,7.0,-3],1.2,16);him([-7.6,5.0,2.0],[7.6,5.4,-1.0],1.0,14);
 // 線路と 汽車
 const RX=4.05,RZ=3.35,rz0=1.0;P('senro',m=>{for(let i=0;i<54;i++){const a=i*TAU/54;m.add(G.rb(.62,.05,.13,.02),'#a8703a',{x:cos(a)*RX,z:rz0+sin(a)*RZ,y:.06,ry:-Math.atan2(sin(a)/RZ,cos(a)/RX)})}for(const q of[-.17,.17]){const pts=[];for(let i=0;i<120;i++){const a=i*TAU/120;m.add(G.rb((RX+RZ)/2*TAU/120*1.25,.06,.05,.02),'#8f9cb2',{x:cos(a)*(RX+q),z:rz0+sin(a)*(RZ+q),y:.11,ry:Math.atan2(-cos(a)*RZ,-sin(a)*RX),k:.6})}}},M4(0,0,0));
 const rail=d=>{const a=3.98-t*.28-d;return[cos(a)*RX,rz0+sin(a)*RZ,Math.atan2(sin(a)*RX,-cos(a)*RZ)]};
 {const[x,z,r]=rail(0);P('loco',m=>K.LOCO(m,1),M4(x,.1,z,r,1.5))}
 ['#ff7a6a','#ffd23a','#6fc3f0'].forEach((cc,i)=>{const[x,z,r]=rail(-.27-i*.235);P('kasha'+cc,m=>m.add(G.rb(.56,.34,.86,.06),cc,{y:.32}).add(G.rb(.42,.1,.7,.03),'#6a3a18',{y:.47}).add(G.cy(.13,.13,.62),INK,{y:.13,z:.25,rz:PI/2}).add(G.cy(.13,.13,.62),INK,{y:.13,z:-.25,rz:PI/2}),M4(x,.1,z,r,1.15));hei(['yuki','ninja','kaizoku'][i],M4(x,.5+.05*hop(i,3),z,r,.95))});
 // カップの 池と アヒル
 P('cupB',D.cup('#fff7fb'),M4(-.1,.02,.2,.5,1.0));P('mizu',m=>m.add(G.cy(1.33,1.33,.08),'#7ad4f5',{r:.05,e:.12}).add(G.to(.7,.025),'#ffffff',{y:.05,rx:PI/2}).add(G.to(1.05,.02),'#ffffff',{y:.05,rx:PI/2}),M4(-.1,1.36,.2));toy('ahiru',M4(-.1+.2*sin(t*1.2),1.3,.2,.35*sin(t),1.25,0,.06*sin(t*3)),{},'h');
 // お茶会：なかなおりした ポット
 toy('potN',M4(2.4,.0,2.0,-.45,.84,0,.05*sin(t*4)),{lid:[0,0,.05*sin(t*5),.03]});P('tsuku',m=>m.add(G.cy(.8,.8,.1),'#ffffff',{y:.55,r:.4}).add(G.cy(.12,.2,.52),'#c98f4d',{y:.27}).add(G.cy(.84,.84,.04),'#ff9ac0',{y:.52}).add(G.la([[0,0],[.1,0],[.17,.2],[.15,.21],[.09,.04],[0,.04]]),'#ffffff',{x:.3,y:.6,z:.2,s:1.2}).add(G.la([[0,0],[.1,0],[.17,.2],[.15,.21],[.09,.04],[0,.04]]),'#ffffff',{x:-.35,y:.6,z:.1,s:1.2}).add(G.cy(.2,.2,.14),'#fff0d8',{y:.67,z:-.25}).add(G.sp(.07),'#f23b4a',{y:.78,z:-.25}),M4(1.75,0,3.95));
 hei('nabe',M4(.85,.06*hop(1,3),4.35,.9,1.1));hei('mahou',M4(2.55,.06*hop(2,3),4.6,-.9,1.1));
 // ぶたい
 P('butai',m=>m.add(G.cy(1.7,1.8,.36),'#ff8fb0',{y:.18,r:.5}).add(G.to(1.72,.07),GOLD,{y:.36,rx:PI/2,k:.4}),M4(-2.15,0,2.3,0,.8));toy('orugoru',M4(-1.7,.29+.05*hop(0,3),1.85,t*1.6,1.1),{},'h');toy('mokkin',M4(-2.55,.29,2.5,.35,1.1),{armR:[.5*max(0,sin(t*12)),0,0],armL:[.5*max(0,-sin(t*12)),0,0]},'h');hei('rappa',M4(-1.45,.29+.1*hop(2,3),2.8,-.1,1.05));
 // みんな
 kuma(M4(.0,.1*hop(0,2),6.6,.0,1.45),t,'h');toy('tsumiki',M4(-1.75,.12*hop(1,2),6.0,.5,1.4),{armR:[0,0,-.5-.3*sin(t*8)]},'h');
 toy('dice',M4(-2.95,.1*hop(3,2),6.9,.5,1.25),{},'h');toy('matryo',M4(2.9,0,6.9,-.45,1.3));toy('crayon',M4(3.0,.08*hop(2,2),5.7,-.4,1.15));hei('ken',M4(1.35,.18*hop(2,2.4),6.3,-.25,1.12));hei('tate',M4(-3.05,.0,5.35,.6,1.12));hei('tenshi',M4(4.7,2.0+.15*sin(t*2),1.5,-.5,1.1));hei('uchu',M4(-3.75,.15*hop(1,2),4.35,.6,1.1));hei('yumi',M4(-.95,.12*hop(4,2),4.65,2.6,1.1));
 toy('kaiju',M4(-2.7,.1*hop(2,2),-3.0,.4,1.35),{},'h');toy('hajime',M4(2.75,.12*hop(1,2),-3.3,-.35,1.35),{armR:[0,0,.5+.4*sin(t*7)]},'n');toy('usagi',M4(1.85,0,-3.5,-.6,1.2),{},'h');toy('robo',M4(3.95,0,3.9,-.5,1.1));hei('kuru',M4(-1.0,0,-4.4,.1,1.1));hei('kishi',M4(.95,0,-4.4,-.1,1.1));hei('shiki',M4(-3.75,.1*hop(1,3),1.05,2.3,1.05));
 for(let i=0;i<5;i++){const u=(i/5+t*.25)%1;P('moku',moku,M4(-4.2+u*.5+.1*sin(u*9),3.9+u*2.0,-4.9,i,(.25+.5*u)*(u>.8?(1-u)*5:1)))}
 return{cam:{p:[0,13.4,22.6],l:[0,1.5,-1.2],fov:39.5,f:24.5,fs:.6},li:{sky:['#8f9be8',.42],ex:.1,l:[{k:'SUN',e:1.7,c:'#ffd3a0',p:[-9,13,9],to:[0,0,0],s:.12},{k:'POINT',e:420,c:'#ffc978',p:[0,6.4,.5],s:.8},{k:'POINT',e:200,c:'#ffb060',p:[-5,4,3],s:.5},{k:'POINT',e:200,c:'#ffb060',p:[5,4,3],s:.5},{k:'AREA',e:700,c:'#ffd9a8',p:[0,10,-1],to:[0,2,-9],s:6}]},
  say:[{p:[0,2.05,6.6],tx:'ただいま〜！',big:1},{p:[-1.75,1.95,6.0],tx:'おかえり！'},{p:[2.4,2.45,2.0],tx:'お茶が 入ったよ'},{p:[-2.55,1.75,2.5],tx:'ポロロン♪'},{p:[-.1,2.95,.2],tx:'きもち いい〜'},{p:[-2.7,1.75,-3.0],tx:'おみやげ なあに？'}]}};

// 会話の わくに 入れる 顔
exports.kao=c=>{C=c;toy('ahiru',M4(0,0,0,.35,1.5),{},'h');return{cam:{p:[0,1.5,3.4],l:[0,.78,0],fov:46},li:{clear:1,sky:['#ffffff',.8],l:[{k:'SUN',e:2.6,c:'#fff0d8',p:[-3,5,5],to:[0,0,0],s:.2}]}}};
