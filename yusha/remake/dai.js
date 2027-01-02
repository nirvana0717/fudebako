// おもちゃシリーズの 本物の 形（omocharpg/lib）と three.js を そのまま 使って、ブラウザなしで 画面を 描く 土台
// xvfb-run -a node e.js 場面 出す先   （TOYS＝omocharpg の 場所、PK＝gl と @napi-rs/canvas の 場所）
'use strict';
const vm=require('vm'),fs=require('fs'),path=require('path');
const PK=process.env.PK||'/home/user/pk',TOYS=process.env.TOYS||'/home/user/toys/omocharpg';
const N=require(PK+'/node_modules/@napi-rs/canvas');N.GlobalFonts.registerFromPath(PK+'/pop.ttf','Pop');N.GlobalFonts.registerFromPath(PK+'/body.ttf','Body');
const W=402,H=874;
exports.N=N;exports.W=W;exports.H=H;
exports.boot=(K=3,SS=2)=>{
 const w=W*K*SS,h=H*K*SS,gl=require(PK+'/node_modules/gl')(w,h,{preserveDrawingBuffer:true,antialias:false});if(!gl)throw Error('gl なし');
 const cv={width:w,height:h,style:{},addEventListener(){},removeEventListener(){},getContext:()=>gl};
 const c={console,Math,Float32Array,Uint16Array,Uint32Array,Uint8Array,Int32Array,Array,Object,Promise,JSON,performance,setTimeout,document:{createElement:()=>N.createCanvas(8,8),createElementNS:()=>cv}};c.window=c;c.self=c;vm.createContext(c);
 const L=(d,f)=>vm.runInContext(fs.readFileSync(path.join(d,f),'utf8'),c,{filename:f});
 for(const f of['lib/three.min.js','lib/iro.js','lib/models.js','lib/heitai.js','kata.js'])L(TOYS,f);
 // 丸い 所を すこし なめらかに（今の スマホなら かるい）
 vm.runInContext(`{const sp=G.sp,cy=G.cy,co=G.co,to=G.to,hs=G.hs,la=G.la;G.sp=(r,a=18,b=13)=>sp(r,Math.max(a,r<.06?12:26),Math.max(b,r<.06?9:18));G.cy=(a,b,h,s=20)=>cy(a,b,h,s<7?s:Math.max(s,26));G.co=(r,h,s=18)=>co(r,h,s<7?s:Math.max(s,24));G.to=(R,r,arc=TAU,s=20)=>new THREE.TorusGeometry(R,r,10,Math.max(s,30),arc);G.hs=(r,a=18)=>new THREE.SphereGeometry(r,Math.max(a,26),12,0,TAU,0,PI/2);G.la=(p,s=22)=>la(p,Math.max(s,34))}`,c);
 // 金ぞくは うつりこみの 代わりに、うすく（本物の iPhone では うつりこみも 使える）
 vm.runInContext(`{const ad=Mod.prototype.add;Mod.prototype.add=function(g,c,o={}){if(o.k)o=Object.assign({},o,{k:o.k*.25});return ad.call(this,g,c,o)}}`,c);
 L(__dirname,'kata.js');L(__dirname,'basho.js');
 c.__cv=cv;c.__gl=gl;
 vm.runInContext(`var R=new THREE.WebGLRenderer({canvas:__cv,context:__gl,antialias:false});R.setPixelRatio(1);R.setSize(${w},${h},false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.NoToneMapping;MAT.toy=toyMat(false,{});`,c);
 return{c,ev:s=>vm.runInContext(s,c),gl,w,h,K,SS}};
// 描いた 物を canvas に（SS 倍で 描いて ちぢめる＝ふちの ギザギザ けし）
exports.read=D=>{const{gl,w,h,SS}=D,px=new Uint8Array(w*h*4);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);
 const W2=w/SS,H2=h/SS,C=N.createCanvas(W2,H2),q=C.getContext('2d'),im=q.createImageData(W2,H2),n=SS*SS;
 for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){let r=0,g=0,b=0;for(let j=0;j<SS;j++)for(let i=0;i<SS;i++){const o=((h-1-(y*SS+j))*w+x*SS+i)*4;r+=px[o];g+=px[o+1];b+=px[o+2]}const o=(y*W2+x)*4;im.data[o]=r/n;im.data[o+1]=g/n;im.data[o+2]=b/n;im.data[o+3]=255}
 q.putImageData(im,0,0);return C};
// しあげ：上と下の 遠い 所を すこし ぼかす（小さな 世界に 見せる）・明るい 所の にじみ。どちらも スマホで できる かるい 処理
exports.ato=(C,K,o={})=>{const w=C.width,h=C.height,q=C.getContext('2d');
 const half=N.createCanvas(w>>2,h>>2),a=half.getContext('2d');a.drawImage(C,0,0,w>>2,h>>2);
 if(o.top||o.bot){const B=N.createCanvas(w,h),b=B.getContext('2d');b.filter=`blur(${(o.bl||2.6)*K}px)`;b.drawImage(C,0,0);b.filter='none';b.globalCompositeOperation='destination-in';const g=b.createLinearGradient(0,0,0,h);g.addColorStop(0,`rgba(0,0,0,${o.top?1:0})`);g.addColorStop(o.top||.001,'rgba(0,0,0,0)');g.addColorStop(1-(o.bot||.001),'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${o.bot?1:0})`);b.fillStyle=g;b.fillRect(0,0,w,h);q.drawImage(B,0,0)}
 const im=a.getImageData(0,0,half.width,half.height),d=im.data,T=o.th||228;for(let i=0;i<d.length;i+=4){const m=Math.max(d[i],d[i+1],d[i+2]),mn=Math.min(d[i],d[i+1],d[i+2]),k=Math.max(0,(m-T)/(255-T))*(o.sat?Math.min(1,(m-mn)/60+.25):1);d[i]*=k;d[i+1]*=k;d[i+2]*=k}a.putImageData(im,0,0);
 q.globalCompositeOperation='lighter';for(const[bl,al]of[[3,.16],[10,.13]]){q.globalAlpha=al*(o.bloom===undefined?1:o.bloom);q.filter=`blur(${bl*K}px)`;q.drawImage(half,0,0,w,h)}q.filter='none';q.globalAlpha=1;q.globalCompositeOperation='source-over';return C};
