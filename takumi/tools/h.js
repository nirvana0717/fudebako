// ブラウザなしで うごかす 土台（にせの 画面・時計・音 ＋ 本物の canvas 描画）
const N=require('/home/user/work/node_modules/@napi-rs/canvas'),fs=require('fs'),vm=require('vm'),path=require('path');
const D=path.join(__dirname,'..')+'/';for(const f of['Sumi','Body','Num'])N.GlobalFonts.registerFromPath('/tmp/'+f+'.ttf',f);
exports.N=N;exports.FILES=fs.readFileSync(D+'index.html','utf8').match(/src="[^"]+\.js"/g)?.map(s=>s.slice(5,-1))||[];
exports.boot=(sz=[390,740],o={})=>{
  const L={},store=o.store||{};let now=1000;const raf=[];let timers=[];
  const num=(...a)=>{for(const v of a)if(!Number.isFinite(v))throw new Error('audio NaN '+a)};
  const param=()=>({value:0,setValueAtTime(v,t){num(v,t);if(t<0)throw new Error('t<0')},linearRampToValueAtTime(v,t){num(v,t)},exponentialRampToValueAtTime(v,t){num(v,t);if(v<=0)throw new Error('exp0')},setTargetAtTime(v,t,c){num(v,t,c)},cancelScheduledValues(){}});
  const audio={notes:0};
  class AC{constructor(){this.state='running';this.sampleRate=8000;this.t0=now;this.destination={}}get currentTime(){return(now-this.t0)/1000+.01}
    node(){return{connect(){},disconnect(){},gain:param(),frequency:param(),detune:param(),Q:param(),pan:param(),threshold:param(),ratio:param(),start(t){if(t!==undefined){num(t);if(t<0)throw new Error('start<0')}audio.notes++},stop(t){if(t!==undefined)num(t)}}}
    createGain(){return this.node()}createOscillator(){return this.node()}createBiquadFilter(){return this.node()}createBufferSource(){return this.node()}createConvolver(){return this.node()}createDynamicsCompressor(){return this.node()}createStereoPanner(){return this.node()}
    createBuffer(c,n){return{getChannelData:()=>new Float32Array(n)}}resume(){return Promise.resolve()}suspend(){}}
  const mk=(w=300,h=150)=>{const c=N.createCanvas(w,h);c.style={};c.setPointerCapture=()=>{};c.addEventListener=(n,f)=>{(L[n]=L[n]||[]).push(f)};return c};
  const cv=mk();
  const w={console,Math:Object.create(Math,Object.getOwnPropertyDescriptors(Math)),Date,JSON,Promise,innerWidth:sz[0],innerHeight:sz[1],devicePixelRatio:sz[2]||2,AudioContext:o.noAudio?undefined:AC,addEventListener:(n,f)=>{(L['w'+n]=L['w'+n]||[]).push(f)},requestAnimationFrame:f=>raf.push(f),
    setTimeout:(f,ms)=>timers.push([now+ms,f]),localStorage:{getItem:k=>store[k]===undefined?null:store[k],setItem:(k,v)=>store[k]=String(v),removeItem:k=>{delete store[k]}},performance:{now:()=>now},
    document:{getElementById:()=>cv,createElement:()=>mk(1,1),addEventListener:(n,f)=>{(L['d'+n]=L['d'+n]||[]).push(f)},body:{style:{}},hidden:false}};
  w.window=w;w.self=w;if(o.seed!==undefined){let s=o.seed*7919+17;w.Math.random=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
  const cx=vm.createContext(w);
  for(const f of o.files||exports.FILES){let c=fs.readFileSync(D+f,'utf8');if(o.sim&&f==='core.js'){const n=c.length;c=c.replace('const sprite=(w,h,draw,k=2)=>{','const sprite=(w,h,draw,k=2)=>{const z=mkCanvas(1,1);z.lw=w;z.lh=h;return z;').replace('const go=(mk,fast)=>{','const go=(mk,fast)=>{fast=1;');if(c.length<n+50)throw new Error('sim patch')}vm.runInContext(c,cx,{filename:f})}
  const ev=s=>vm.runInContext(s,cx);if(!o.noBoot)ev('boot()');
  const fire=(n,x,y)=>{const v=ev('view');for(const f of L[n]||[])f({pointerId:1,type:n,clientX:x*v.s+v.ox,clientY:y*v.s+v.oy,preventDefault(){}})};
  const step=(n=1,dt=1000/30)=>{for(let i=0;i<n;i++){now+=dt;const t=timers.filter(x=>x[0]<=now);timers=timers.filter(x=>x[0]>now);t.forEach(x=>x[1]());const q=raf.splice(0);for(const f of q)f(now)}};
  return{ev,fire,step,cv,L,audio,store,W:390,get H(){return ev('view.H')},get sc(){return ev('scene')},
    tap(x,y,n=2){fire('pointerdown',x,y);step(n);fire('pointerup',x,y);step(1)},down:(x,y)=>fire('pointerdown',x,y),move:(x,y)=>fire('pointermove',x,y),up:(x,y)=>fire('pointerup',x,y),
    // ボタンを 名前で おす
    btn(id,n=2){step(1);const b=ev('UI.list').find(q=>q.id===id);if(!b)throw new Error('no btn '+id+' in '+ev('UI.list').map(q=>q.id));this.tap(b.x+b.w/2,b.y+b.h/2,n)},has(id){return ev('UI.list').some(q=>q.id===id)},
    fast(n,dt=1/30){for(let i=0;i<n;i++){now+=dt*1000;ev('scene').update(dt)}},
    shot(name){fs.mkdirSync('/tmp/s',{recursive:true});fs.writeFileSync('/tmp/s/'+name+'.png',cv.toBuffer('image/png'))}}};
exports.sheet=async(names,out,cols=4,w=360)=>{const im=await Promise.all(names.map(n=>N.loadImage('/tmp/s/'+n+'.png')));const h=im[0].height/im[0].width*w,c=N.createCanvas(cols*w,Math.ceil(im.length/cols)*h),g=c.getContext('2d');im.forEach((m,i)=>g.drawImage(m,(i%cols)*w,(i/cols|0)*h,w-4,h-4));fs.writeFileSync('/tmp/s/'+out+'.png',c.toBuffer('image/png'))};
// 絵だけ ためす：draw(g) を かいて 保存
exports.pic=(b,name,w,h,code)=>{const c=N.createCanvas(w,h);b.ev('globalThis').__g=c.getContext('2d');b.ev('{const g=__g;'+code+'}');fs.mkdirSync('/tmp/s',{recursive:true});fs.writeFileSync('/tmp/s/'+name+'.png',c.toBuffer('image/png'))};
