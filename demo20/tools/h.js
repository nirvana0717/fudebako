// ブラウザなしで うごかす（にせの 画面・時計・音 ＋ 本物の canvas と WebGL の 描画）
// npm i @napi-rs/canvas gl。字は 先に fontbuild.py で /tmp/f に 出す。NODE_PATH=…/node_modules xvfb-run -a -s "-screen 0 1280x1024x24" node all.js
const N=require('@napi-rs/canvas'),fs=require('fs'),vm=require('vm');
const D=process.env.DEMO||require('path').join(__dirname,'../');
for(const f of fs.readdirSync('/tmp/f'))N.GlobalFonts.registerFromPath('/tmp/f/'+f,f.slice(0,-4));
exports.boot=(sz=[390,740],o={})=>{
  const L={},store=o.store||{},all=[];let now=1000;const raf=[];let timers=[];
  const num=(...a)=>{for(const v of a)if(!Number.isFinite(v))throw new Error('audio NaN '+a)};
  const param=()=>({value:0,setValueAtTime(v,t){num(v,t);if(t<0)throw new Error('t<0')},linearRampToValueAtTime(v,t){num(v,t)},exponentialRampToValueAtTime(v,t){num(v,t);if(v<=0)throw new Error('exp0')},setTargetAtTime(v,t,c){num(v,t,c)},cancelScheduledValues(){}});
  const audio={notes:0,live:new Set()};
  class AC{constructor(){this.state='running';this.sampleRate=8000;this.t0=now;this.destination={}}get currentTime(){return(now-this.t0)/1000+.01}
    node(){return{connect(){},disconnect(){},gain:param(),frequency:param(),detune:param(),Q:param(),pan:param(),threshold:param(),ratio:param(),start(t){if(t!==undefined){num(t);if(t<0)throw new Error('start<0')}audio.notes++;audio.live.add(this)},stop(t){if(t!==undefined)num(t);audio.live.delete(this)}}}
    createBuffer(c,n){return{getChannelData:()=>new Float32Array(n)}}resume(){return Promise.resolve()}suspend(){}}
  for(const k of['Gain','Oscillator','BiquadFilter','BufferSource','Convolver','DynamicsCompressor','StereoPanner','WaveShaper'])AC.prototype['create'+k]=function(){return this.node()};
  const mk=(w=300,h=150)=>{const c=N.createCanvas(w,h);c.style={};c.setPointerCapture=()=>{};c.addEventListener=(n,f)=>{(L[n]=L[n]||[]).push(f)};all.push(new WeakRef(c));return c};
  // <script> を 足すと その ファイルを 読む。o.offline() が true の 間は しっぱいする
  const runS=f=>vm.runInContext(fs.readFileSync(D+f,'utf8'),cx,{filename:f});const scripts=[];
  const mkS=()=>({remove(){}});
  class Img{constructor(){const m=new N.Image();const p=Object.getOwnPropertyDescriptor(N.Image.prototype,'src');Object.defineProperty(m,'src',{set(v){p.set.call(m,fs.existsSync(D+v)?fs.readFileSync(D+v):Buffer.alloc(0))}});return m}}
  const cv=mk();let glx=null;const gs=o.gl||[390,740],glc={style:{},_w:gs[0],_h:gs[1],get width(){return this._w},set width(v){},get height(){return this._h},set height(v){},addEventListener(){},removeEventListener(){},setAttribute(){},
    getContext(n){if(o.noGL)return null;if(glx)return glx;glx=require('gl')(gs[0],gs[1],{preserveDrawingBuffer:true,antialias:false,stencil:true});const ti=glx.texImage2D.bind(glx);let fy=false;const ps=glx.pixelStorei.bind(glx);glx.pixelStorei=(k,v)=>{if(k===glx.UNPACK_FLIP_Y_WEBGL)fy=!!v;ps(k,v)};glx.texImage2D=(...a)=>{const c=a[5];if(a.length===6&&c&&c.getContext){const W=c.width,H=c.height,d=c.getContext('2d').getImageData(0,0,W,H).data;return ti(a[0],a[1],a[2],W,H,0,a[3],a[4],new Uint8Array(d.buffer.slice(0)))}return ti(...a)};return glx}};
  const w={console:{log:console.log,error:(...a)=>{console.log('CONSOLE.ERROR',...a);w.errs++},warn(){}},errs:0,Math,Date,JSON,Promise,Float32Array,Uint8Array,Uint16Array,Uint32Array,Int32Array,Uint8ClampedArray,innerWidth:sz[0],innerHeight:sz[1],devicePixelRatio:sz[2]||1,AudioContext:o.noAudio?undefined:AC,addEventListener:(n,f)=>{(L['w'+n]=L['w'+n]||[]).push(f)},Image:Img,requestAnimationFrame:f=>raf.push(f),cancelAnimationFrame(){},
    setTimeout:(f,ms)=>timers.push([now+ms,f]),localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},performance:{now:()=>now},
    document:{getElementById:i=>i==='gl'?glc:cv,fonts:{load:()=>Promise.resolve([])},head:{appendChild(s){Promise.resolve().then(()=>{if(o.offline&&o.offline())s.onerror();else{scripts.push(s.src);runS(s.src);s.onload()}})}},createElement:n=>n==='script'?mkS():mk(1,1),createElementNS:()=>mk(1,1),addEventListener:(n,f)=>{(L['d'+n]=L['d'+n]||[]).push(f)},body:{style:{}},hidden:false}};
  w.HTMLCanvasElement=cv.constructor;w.window=w;w.self=w;w.globalThis=w;const cx=vm.createContext(w);
  runS('list.js');runS('shell.js');
  const ev=s=>vm.runInContext(s,cx);if(o.noPre)ev('preload=async()=>{}');ev('boot()');
  const fire=(n,x,y,id=1)=>{const v=ev('view');for(const f of L[n]||[])f({pointerId:id,clientX:x*v.s+v.ox,clientY:y*v.s+v.oy,preventDefault(){}})};
  const step=(n=1,dt=1000/30)=>{for(let i=0;i<n;i++){now+=dt;const t=timers.filter(x=>x[0]<=now);timers=timers.filter(x=>x[0]>now);t.forEach(x=>x[1]());const q=raf.splice(0);for(const f of q)f(now)}};
  return{ev,fire,step,cv,L,audio,store,w,scripts,raf,get timers(){return timers.length},px(){let n=0,k=0;for(const r of all){const c=r.deref();if(c&&c.width*c.height>4){n+=c.width*c.height;k++}}return[k,(n/1e6).toFixed(1)]},
    // 画面を すすめながら 読みこみも 待つ
    async run(n=1){for(let i=0;i<n;i++){step(1);await new Promise(r=>setImmediate(r))}},get H(){return ev('view.H')},get g(){return ev('cur')},
    tap(x,y,n=2){fire('pointerdown',x,y);step(n);fire('pointerup',x,y);step(1)},
    down:(x,y,i)=>fire('pointerdown',x,y,i),move:(x,y,i)=>fire('pointermove',x,y,i),up:(x,y,i)=>fire('pointerup',x,y,i),
    async open(i){if(i>=0)await ev(`load(${i})`);ev(`fadeTo=null;swap(${i});fade=0`)},
    // 絵を かかずに 早送り
    fast(n,dt=1/30){for(let i=0;i<n;i++){now+=dt*1000;const t=timers.filter(x=>x[0]<=now);timers=timers.filter(x=>x[0]>now);t.forEach(x=>x[1]());ev('cur').update(dt)}},
    shot(name){fs.mkdirSync('/tmp/s',{recursive:true});let out=cv;
      if(ev('stage.on')&&glx){const W=gs[0],H=gs[1],b=new Uint8Array(W*H*4);glx.readPixels(0,0,W,H,glx.RGBA,glx.UNSIGNED_BYTE,b);const t=N.createCanvas(W,H),tg=t.getContext('2d'),d=tg.createImageData(W,H);for(let y=0;y<H;y++)d.data.set(b.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);for(let i=3;i<d.data.length;i+=4)d.data[i]=255;tg.putImageData(d,0,0);out=N.createCanvas(cv.width,cv.height);const g=out.getContext('2d');g.drawImage(t,0,0,cv.width,cv.height);g.drawImage(cv,0,0)}
      fs.writeFileSync('/tmp/s/'+name+'.png',out.toBuffer('image/png'))}}};
// 何まいかを 1まいに ならべる
exports.sheet=async(names,out,cols=4,w=360)=>{const im=[];for(const n of names)im.push(await N.loadImage('/tmp/s/'+n+'.png'));const h=im[0].height/im[0].width*w,c=N.createCanvas(cols*w,Math.ceil(im.length/cols)*h),g=c.getContext('2d');im.forEach((m,i)=>g.drawImage(m,(i%cols)*w,(i/cols|0)*h,w-4,h-4));fs.writeFileSync('/tmp/s/'+out+'.png',c.toBuffer('image/png'))};
