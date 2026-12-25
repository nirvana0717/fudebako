// ブラウザなしで うごかす（にせの 画面・時計・音 ＋ 本物の canvas 描画）
const N=require('@napi-rs/canvas'),fs=require('fs'),vm=require('vm');
const D='/home/user/fudebako/demo5/';
for(const f of ['Sumi','Pop','Noir','Race','Maru'])N.GlobalFonts.registerFromPath('/tmp/'+f+'.ttf',f);
exports.boot=(sz=[390,740],only)=>{
  const errs=[],L={},store={};let now=1000;const raf=[];let timers=[];
  const num=(...a)=>{for(const v of a)if(!Number.isFinite(v))throw new Error('audio NaN '+a)};
  const param=()=>({value:0,setValueAtTime(v,t){num(v,t);if(t<0)throw new Error('t<0')},linearRampToValueAtTime(v,t){num(v,t)},exponentialRampToValueAtTime(v,t){num(v,t);if(v<=0)throw new Error('exp0')},setTargetAtTime(v,t,c){num(v,t,c)},cancelScheduledValues(){}});
  const audio={notes:0,peak:[]};
  class AC{constructor(){this.state='running';this.sampleRate=8000;this.t0=now;this.destination={}}get currentTime(){return(now-this.t0)/1000+.01}
    node(){return{connect(){},disconnect(){},gain:param(),frequency:param(),detune:param(),Q:param(),pan:param(),threshold:param(),ratio:param(),start(t){if(t!==undefined){num(t);if(t<0)throw new Error('start<0')}audio.notes++},stop(t){if(t!==undefined)num(t)}}}
    createGain(){return this.node()}createOscillator(){return this.node()}createBiquadFilter(){return this.node()}createBufferSource(){return this.node()}createConvolver(){return this.node()}createDynamicsCompressor(){return this.node()}createStereoPanner(){return this.node()}
    createBuffer(c,n){return{getChannelData:()=>new Float32Array(n)}}resume(){return Promise.resolve()}suspend(){}}
  const mk=(w=300,h=150)=>{const c=N.createCanvas(w,h);c.style={};c.setPointerCapture=()=>{};c.addEventListener=(n,f)=>{(L[n]=L[n]||[]).push(f)};return c};
  const cv=mk();
  const w={console,Math,Date,JSON,Promise,innerWidth:sz[0],innerHeight:sz[1],devicePixelRatio:sz[2]||2,AudioContext:exports.noAudio?undefined:AC,addEventListener:(n,f)=>{(L['w'+n]=L['w'+n]||[]).push(f)},requestAnimationFrame:f=>raf.push(f),
    setTimeout:(f,ms)=>timers.push([now+ms,f]),localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},performance:{now:()=>now},
    document:{getElementById:()=>cv,createElement:()=>mk(1,1),addEventListener:(n,f)=>{(L['d'+n]=L['d'+n]||[]).push(f)},body:{style:{}},hidden:false}};
  w.window=w;const cx=vm.createContext(w);
  for(const f of ['shell.js','g1.js','g2.js','g3.js','g4.js','g5.js'])if(fs.existsSync(D+f))vm.runInContext(fs.readFileSync(D+f,'utf8'),cx,{filename:f});
  const ev=s=>vm.runInContext(s,cx);ev('boot()');
  const fire=(n,x,y)=>{const v=ev('view');for(const f of L[n]||[])f({pointerId:1,clientX:x*v.s+v.ox,clientY:y*v.s+v.oy,preventDefault(){}})};
  const noDraw=ev(`(()=>{const d={};return d})()`);
  const step=(n=1,dt=1000/30)=>{for(let i=0;i<n;i++){now+=dt;const t=timers.filter(x=>x[0]<=now);timers=timers.filter(x=>x[0]>now);t.forEach(x=>x[1]());const q=raf.splice(0);for(const f of q)f(now)}};
  return{ev,fire,step,cv,L,audio,store,errs,W:390,get H(){return ev('view.H')},get g(){return ev('cur')},
    tap(x,y,n=2){fire('pointerdown',x,y);step(n);fire('pointerup',x,y);step(1)},
    down:(x,y)=>fire('pointerdown',x,y),move:(x,y)=>fire('pointermove',x,y),up:(x,y)=>fire('pointerup',x,y),
    open(i){ev(`fadeTo=null;swap(${i});fade=0`)},
    // 絵を かかずに 早送り
    fast(n,dt=1/30){const s=ev('cur');for(let i=0;i<n;i++){now+=dt*1000;ev('cur').update(dt)}},
    shot(name){fs.mkdirSync('/tmp/s',{recursive:true});fs.writeFileSync('/tmp/s/'+name+'.png',cv.toBuffer('image/png'))}}};
// 何まいかを 1まいに ならべる
exports.sheet=async(names,out,cols=4,w=360)=>{const im=await Promise.all(names.map(n=>N.loadImage('/tmp/s/'+n+'.png')));const h=im[0].height/im[0].width*w,c=N.createCanvas(cols*w,Math.ceil(im.length/cols)*h),g=c.getContext('2d');im.forEach((m,i)=>g.drawImage(m,(i%cols)*w,(i/cols|0)*h,w-4,h-4));fs.writeFileSync('/tmp/s/'+out+'.png',c.toBuffer('image/png'))};
