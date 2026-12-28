// 字・ふき出し・ボタンは ぜんぶ canvas 2D。HIT＝いま おせる 所
'use strict';
let g=null;const BR='#43270f',NV='rgba(18,14,44,.86)';let HIT=[],HIT2=[];let ST=0,SB=0;
const P2={};
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)))};
const tx=(s,x,y,z,c,o={})=>{g.font=`${z}px ${o.f==='b'?'Body':'Pop'},"Hiragino Maru Gothic ProN",sans-serif`;g.textAlign=o.a||'left';if(o.o){g.lineJoin='round';g.lineWidth=o.w||4;g.strokeStyle=o.o;g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
const tw=(s,z,f)=>{g.font=`${z}px ${f==='b'?'Body':'Pop'},"Hiragino Maru Gothic ProN",sans-serif`;return g.measureText(s).width};
// 分かち書きの 空白で おりかえす
const wrap=(s,z,w)=>{const L=[];let c='';for(const q of s.split(' ')){const n=c?c+' '+q:q;if(c&&tw(n,z,'b')>w){L.push(c);c=q}else c=n}if(c)L.push(c);return L};
const star5=(x,y,r,c)=>{g.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.46:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.fill()};
const coin=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#ffc928';g.fill();g.lineWidth=1.6;g.strokeStyle='#d98f0a';g.stroke();star5(x,y+.3,r*.58,'#fff3b0')};
const candy=(x,y,s)=>{g.fillStyle='#ff9ac8';for(const q of[-1,1]){g.beginPath();g.moveTo(x+q*s*.5,y);g.lineTo(x+q*s*1.15,y-s*.5);g.lineTo(x+q*s*1.15,y+s*.5);g.closePath();g.fill()}g.beginPath();g.arc(x,y,s*.66,0,7);g.fillStyle='#ff5f98';g.fill();g.lineWidth=s*.2;g.strokeStyle='#fff';g.beginPath();g.arc(x,y,s*.34,.4,3);g.stroke()};
const hito=(x,y,s,c='#fff')=>{g.fillStyle=c;g.beginPath();g.arc(x,y-s*.28,s*.36,0,7);g.fill();rr(x-s*.42,y+s*.12,s*.84,s*.5,s*.24);g.fill()};
const flagI=(x,y,s,c='#ff6a5a')=>{g.fillStyle='#fff3d0';g.fillRect(x-s*.5,y-s*.7,s*.16,s*1.5);g.beginPath();g.moveTo(x-s*.34,y-s*.66);g.lineTo(x+s*.62,y-s*.28);g.lineTo(x-s*.34,y+s*.16);g.closePath();g.fillStyle=c;g.fill()};
const heartI=(x,y,s,c)=>{g.beginPath();g.moveTo(x,y+s*.8);g.bezierCurveTo(x-s*1.3,y,x-s*.8,y-s*.9,x,y-s*.25);g.bezierCurveTo(x+s*.8,y-s*.9,x+s*1.3,y,x,y+s*.8);g.fillStyle=c;g.fill()};
const chip=(x,y,s,ic,z=15)=>{const w=tw(s,z)+(ic?36:22);rr(x,y,w,30,15);g.fillStyle=NV;g.fill();if(ic)ic(x+16,y+15);tx(s,x+(ic?28:11),y+15+z*.37,z,'#fff');return x+w+6};
const panel=(x,y,w,h,r=20,c='#fff6e0')=>{rr(x,y+4,w,h,r);g.fillStyle='rgba(60,30,0,.28)';g.fill();rr(x,y,w,h,r);g.fillStyle=c;g.fill();rr(x+1.5,y+1.5,w-3,h-3,r-1.5);g.lineWidth=3;g.strokeStyle='#e2b06c';g.stroke()};
const BC={r:['#ee4036','#a51f1a'],u:['#2f7be8','#174b9c'],g:['#35b05c','#1b7138'],y:['#ffc21f','#b97a05'],w:['#fff4dc','#c39a63'],x:['#a9a2b5','#6d6679']};
// ボタン。f＝おした 時。o={c 色, on 光る, ic 絵, z 字, off}
let prs=null,prT=0;
const btn=(x,y,w,h,s,f,o={})=>{const[c,d]=BC[o.off?'x':o.c||'r'],on=prs&&prs===s+x+y&&TT<prT,q=on?3:0,R=o.r||18;rr(x,y+5,w,h,R);g.fillStyle=d;g.fill();rr(x,y+q,w,h,R);g.fillStyle=c;g.fill();rr(x+3,y+q+3,w-6,h*.4,Math.max(4,R-4));g.fillStyle='rgba(255,255,255,.2)';g.fill();if(o.on){rr(x-3,y+q-3,w+6,h+6,R+3);g.lineWidth=3.5;g.strokeStyle='#ffe45a';g.stroke()}
 const z=o.z||17,col=o.c==='y'||o.c==='w'?BR:'#fff';if(o.ic){o.ic(x+w/2,y+q+h*.34,h*.24);tx(s,x+w/2,y+q+h-11,z,col,{a:'center',o:o.c==='y'||o.c==='w'?null:d,w:3.5})}else tx(s,x+w/2,y+q+h/2+z*.37,z,col,{a:'center'});
 HIT.push({x,y,w,h:h+5,f:()=>{prs=s+x+y;prT=TT+.12;f()}})};
const area=(x,y,w,h,f)=>HIT.push({x,y,w,h,f});
const bar=(x,y,w,h,u,c,b='#3a2418')=>{rr(x,y,w,h,h/2);g.fillStyle=b;g.fill();if(u>0){const W=Math.max(h-4,(w-4)*Math.min(1,u));rr(x+2,y+2,W,h-4,(h-4)/2);g.fillStyle=c;g.fill();rr(x+3,y+2.6,W-2,(h-4)*.36,(h-4)*.18);g.fillStyle='rgba(255,255,255,.35)';g.fill()}};
const ribbon=(s,y,z=19)=>{const w=tw(s,z)+50,x=(W3.W-w)/2,h=z+22,X=W3.W/2;g.fillStyle='#b92a24';for(const q of[-1,1]){const E=X+q*w/2;g.beginPath();g.moveTo(E-q*16,y+8);g.lineTo(E+q*19,y+8);g.lineTo(E+q*9,y+8+h/2);g.lineTo(E+q*19,y+8+h);g.lineTo(E-q*16,y+8+h);g.closePath();g.fill()}rr(x,y,w,h,12);g.fillStyle='#ee4036';g.fill();rr(x+4,y+4,w-8,h-8,9);g.lineWidth=2;g.strokeStyle='#ffd06a';g.stroke();tx(s,X,y+h/2+z*.37,z,'#fff',{a:'center'})};
const bubble=(s,x,y,big,u=1)=>{const z=big?15:12.5,w=tw(s,z,'b')+(big?24:19),h=big?31:25,cx=Math.max(w/2+6,Math.min(W3.W-w/2-6,x)),X=cx-w/2,Y=y-h-8;if(u<1){g.save();g.translate(x,y);g.scale(u,u);g.translate(-x,-y)}const t=Math.max(X+13,Math.min(X+w-13,x));rr(X,Y,w,h,h/2);g.fillStyle='#fff';g.fill();g.lineWidth=2.2;g.strokeStyle=BR;g.stroke();g.beginPath();g.moveTo(t-5,Y+h-1.5);g.lineTo(t+(x-t)*.5,Y+h+7);g.lineTo(t+5,Y+h-1.5);g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(t-5,Y+h-.1);g.lineTo(t+(x-t)*.5,Y+h+7);g.lineTo(t+5,Y+h-.1);g.lineWidth=2;g.lineJoin='round';g.stroke();tx(s,cx,Y+h/2+z*.36,z,BR,{f:'b',a:'center'});if(u<1)g.restore()};
// ---- 小さな 絵
const swordI=(x,y,s)=>{g.save();g.translate(x,y);g.rotate(PI/4);g.fillStyle='#fff';g.beginPath();g.moveTo(-s*.14,s*.3);g.lineTo(-s*.14,-s*.7);g.lineTo(0,-s*.95);g.lineTo(s*.14,-s*.7);g.lineTo(s*.14,s*.3);g.fill();g.fillStyle='#ffd23a';rr(-s*.4,s*.28,s*.8,s*.17,s*.08);g.fill();g.fillStyle='#8a4f28';rr(-s*.1,s*.42,s*.2,s*.42,s*.08);g.fill();g.restore()};
const shieldI=(x,y,s)=>{const p=q=>{g.beginPath();g.moveTo(x,y-s*q);g.quadraticCurveTo(x+s*.5*q,y-s*.7*q,x+s*.78*q,y-s*.7*q);g.quadraticCurveTo(x+s*.85*q,y+s*.5*q,x,y+s*q);g.quadraticCurveTo(x-s*.85*q,y+s*.5*q,x-s*.78*q,y-s*.7*q);g.quadraticCurveTo(x-s*.5*q,y-s*.7*q,x,y-s*q);g.closePath()};p(1);g.fillStyle='#fff';g.fill();p(.78);g.fillStyle='#2f7be8';g.fill();star5(x,y-s*.04,s*.4,'#ffd23a')};
const bowI=(x,y,s)=>{g.save();g.translate(x,y);g.rotate(-PI/4);g.lineCap='round';g.strokeStyle='#fff';g.lineWidth=s*.2;g.beginPath();g.arc(-s*.15,0,s*.78,-1.25,1.25);g.stroke();g.lineWidth=s*.09;g.beginPath();g.moveTo(-s*.15+s*.78*Math.cos(1.25),-s*.74);g.lineTo(-s*.15+s*.78*Math.cos(1.25),s*.74);g.stroke();g.strokeStyle='#ffd23a';g.lineWidth=s*.14;g.beginPath();g.moveTo(-s*.6,0);g.lineTo(s*.85,0);g.stroke();g.fillStyle='#ffd23a';g.beginPath();g.moveTo(s*1.15,0);g.lineTo(s*.75,-s*.24);g.lineTo(s*.75,s*.24);g.fill();g.restore()};
const noteI=(x,y,s)=>{g.fillStyle=g.strokeStyle='#fff';g.lineWidth=s*.2;g.lineCap='round';for(const q of[-1,1]){g.beginPath();g.ellipse(x+q*s*.5-s*.12,y+s*.6-q*s*.1,s*.32,s*.24,-.4,0,7);g.fill();g.beginPath();g.moveTo(x+q*s*.5+s*.1,y+s*.5-q*s*.1);g.lineTo(x+q*s*.5+s*.1,y-s*.62-q*s*.1);g.stroke()}g.lineWidth=s*.32;g.beginPath();g.moveTo(x-s*.4,y-s*.55);g.lineTo(x+s*.6,y-s*.75);g.stroke()};
const KIC={t:(x,y,s)=>swordI(x,y,s),m:(x,y,s)=>shieldI(x,y,s),n:bowI,o:noteI},KC={t:'r',n:'g',o:'y',m:'u'},KL={t:'とつげき',n:'ねらい',o:'おうえん',m:'まもり'};
const runI=(x,y,s,c='#fff')=>{g.strokeStyle=g.fillStyle=c;g.lineCap=g.lineJoin='round';g.lineWidth=s*.25;g.beginPath();g.arc(x+s*.32,y-s*.72,s*.23,0,7);g.fill();const L=(...p)=>{g.beginPath();g.moveTo(x+p[0]*s,y+p[1]*s);for(let i=2;i<p.length;i+=2)g.lineTo(x+p[i]*s,y+p[i+1]*s);g.stroke()};L(.12,-.35,-.08,.18);L(-.08,.18,.32,.42,.18,.88);L(-.08,.18,-.32,.55,-.78,.52);L(.12,-.35,.45,-.1,.72,-.25);L(.12,-.35,-.3,-.35,-.45,-.02);g.lineCap='butt'};
const talkI=(x,y,s)=>{rr(x-s*1.1,y-s*.85,s*2.2,s*1.4,s*.6);g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(x-s*.4,y+s*.4);g.lineTo(x-s*.55,y+s*1.05);g.lineTo(x+s*.2,y+s*.45);g.fill();g.fillStyle=BR;for(const q of[-.5,0,.5]){g.beginPath();g.arc(x+q*s,y-s*.14,s*.14,0,7);g.fill()}};
const boxI=(x,y,s)=>{rr(x-s,y-s*.7,s*2,s*1.5,s*.2);g.fillStyle='#fff3d0';g.fill();g.fillStyle='#d98a3a';g.fillRect(x-s,y-s*.1,s*2,s*.2);g.fillRect(x-s*.16,y-s*.3,s*.32,s*.6)};
// ---- 顔の 絵：1回だけ 立体を かいて とっておく
const TH={};let lut=null;
const thumb=(id,mk,o={})=>{if(TH[id])return TH[id];const n=192,R=W3.R,sc=new THREE.Scene();sc.add(new THREE.HemisphereLight('#ffffff','#f0c8a0',1.35));const d=new THREE.DirectionalLight('#fff0d8',2);d.position.set(-3,5,5);sc.add(d);const t=mk();t.rotation.y=o.ry===undefined?.35:o.ry;t.scale.setScalar(1);sc.add(t);t.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(t),c=b.getCenter(V3(0,0,0)),h=Math.max(b.max.y-b.min.y,(b.max.x-b.min.x))*(o.z||1);const C=new THREE.PerspectiveCamera(24,1,.1,50);const D=h/2/Math.tan(12*PI/180)*1.16;const cx=o.cx?c.x:0;C.position.set(cx,c.y+D*.16+(o.y||0)*h,c.z+D);C.lookAt(cx,c.y+(o.y||0)*h,c.z);
 const rt=new THREE.WebGLRenderTarget(n,n),old=R.getClearColor(new THREE.Color()),oa=R.getClearAlpha();R.setRenderTarget(rt);R.setClearColor('#000000',0);R.clear();R.render(sc,C);const px=new Uint8Array(n*n*4);R.readRenderTargetPixels(rt,0,0,n,n,px);R.setRenderTarget(null);R.setClearColor(old,oa);rt.dispose();
 if(!lut)lut=Array.from({length:256},(_,i)=>{const v=i/255;return Math.round(255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055))});const cv=document.createElement('canvas');cv.width=cv.height=n;const q=cv.getContext('2d'),im=q.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=((n-1-y)*n+x)*4,j=(y*n+x)*4;for(let k=0;k<3;k++)im.data[j+k]=lut[px[i+k]];im.data[j+3]=px[i+3]}q.putImageData(im,0,0);return TH[id]=cv};
const frTh=(k,e)=>{const m=e||S.evo[k]||k,f=e?null:fkOf(k);return thumb('f_'+m+(f?'_'+f:''),()=>f?kiseF(mkMd(m),m,f):mkMd(m))};
const kumaTh=()=>thumb('f_kuma_'+S.eq.join(),()=>mkKuma('n'),{z:1});
const enTh=k=>thumb('e_'+k,()=>mkEn(k));
// 物の 絵：武器・防具・道具・ガチャ
const mono=k=>thumb('m_'+k,()=>{const f=WPM[k]||ARM[k]||DGM[k]||KISE[k]||MOTI[k],o=new THREE.Mesh(geo('mt_'+k,f),MAT.toy),G0=new THREE.Group(),G1=new THREE.Group();if(WPM[k])o.rotation.z=-.6;G1.add(o);G0.add(G1);return G0},{ry:KISE[k]&&IT[k].sl===1?PI+.4:WPM[k]?.2:.35,cx:1});
const monoDef=k=>WP[k]||AR[k]||DG[k]||IT[k];
const pic=(k,x,y,s)=>{if(k==='coin')coin(x+s/2,y+s/2,s*.36);else g.drawImage(mono(k),x,y,s,s)};
const kage=k=>{const id='k_'+k;if(TH[id])return TH[id];const c=document.createElement('canvas');c.width=c.height=192;const q=c.getContext('2d');q.drawImage(EN[k]?enTh(k):FR[k]?frTh(k,k):mono(k),0,0);q.globalCompositeOperation='source-in';q.fillStyle='#b9a070';q.fillRect(0,0,192,192);return TH[id]=c}; // まだの 物は かげ
const bagI=(x,y,s)=>{g.strokeStyle='#fff';g.lineWidth=s*.22;g.beginPath();g.arc(x,y-s*.5,s*.4,PI,0);g.stroke();rr(x-s*.85,y-s*.5,s*1.7,s*1.45,s*.35);g.fillStyle='#fff';g.fill();rr(x-s*.5,y+s*.1,s,s*.5,s*.15);g.fillStyle='#d98a3a';g.fill()};
const fit=(s,z,w,f)=>{const q=tw(s,z,f);return q>w?z*w/q:z};
