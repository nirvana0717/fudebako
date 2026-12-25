// ゲームを ブラウザなしで 動かす（jsdom + canvas）
const {JSDOM}=require('jsdom');const N=require('@napi-rs/canvas');const fs=require('fs');
const [VW,VH,SAT,SAB]=(process.env.SZ||'430,932,59,34').split(',').map(Number),BAR=118;
exports.boot=(file)=>{
 let html=fs.readFileSync(file,'utf8').replace(/<link[^>]*googleapis[^>]*>/g,'');
 const errs=[];const {VirtualConsole}=require('jsdom');const vc=new VirtualConsole();vc.on('jsdomError',e=>errs.push(String(e.detail&&e.detail.stack||e.message)));vc.on('error',(...a)=>errs.push('console:'+a.join(' ')));
 const raf=[];let now=1000;const g0={};
 const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:false,url:'https://game.invalid/',virtualConsole:vc,beforeParse(w){
  Object.defineProperty(w,'innerWidth',{value:VW});Object.defineProperty(w,'innerHeight',{value:VH});w.devicePixelRatio=3;
  w.requestAnimationFrame=f=>{raf.push(f);return raf.length};
  w.performance.now=()=>now;
  // 時計を 早回し（にせの 時間で タイマーを 動かす）
  let tid=1;const TM=new Map();exports.TM=TM;w.setTimeout=(f,ms=0,...a)=>{TM.set(tid,{f,at:now+(+ms||0),a});return tid++};w.setInterval=(f,ms=0,...a)=>{TM.set(tid,{f,at:now+(+ms||0),a,iv:Math.max(1,+ms||1)});return tid++};w.clearTimeout=w.clearInterval=i=>{TM.delete(i)};
  g0.tick=()=>{for(let n=0;n<400;n++){let b=null;for(const[i,t]of TM)if(t.at<=now&&(!b||t.at<b[1].at))b=[i,t];if(!b)return;const[i,t]=b;if(t.iv)t.at+=t.iv;else TM.delete(i);try{t.f(...t.a)}catch(e){errs.push('timer:'+e.stack)}}};
  const P=w.HTMLCanvasElement.prototype;const st=new WeakMap();
  const real=c=>{let r=st.get(c);if(!r){r=N.createCanvas(+(c.getAttribute('width')||300),+(c.getAttribute('height')||150));st.set(c,r)}return r};
  exports.real=real;
  Object.defineProperty(P,'width',{get(){return real(this).width},set(v){real(this).width=Math.max(1,v|0)}});
  Object.defineProperty(P,'height',{get(){return real(this).height},set(v){real(this).height=Math.max(1,v|0)}});
  P.getContext=function(){const r=real(this),g=r.getContext('2d');if(!g.__p){g.__p=1;const di=g.drawImage.bind(g),cp=g.createPattern.bind(g);g.drawImage=(i,...a)=>di(i instanceof w.HTMLCanvasElement?real(i):i,...a);g.createPattern=(i,...a)=>cp(i instanceof w.HTMLCanvasElement?real(i):i,...a)}return g};
  P.toDataURL=function(){return real(this).toDataURL('image/png')};
  const box=(l,t,wd,h)=>({left:l,top:t,width:wd,height:h,right:l+wd,bottom:t+h,x:l,y:t});
  w.Element.prototype.getBoundingClientRect=function(){if(exports.sync&&!['cv','game','bmc'].includes(this.id))exports.sync(this);const R=exports.rects&&exports.rects.get(this);if(R&&this.id!=='cv')return box(...R);if(this.id==='cv')return box(0,0,VW,VH-(w.document.getElementById('game').classList.contains('playing')?SAB+BAR:0));if(this.id==='game')return box(0,0,VW,VH);if(this.id==='bmc')return box(12,100,406,459);return box(50,VH-150,80,80)};
  for(const k of ['offsetWidth','clientWidth'])Object.defineProperty(w.HTMLElement.prototype,k,{get(){return 200}});
  for(const k of ['offsetHeight','clientHeight'])Object.defineProperty(w.HTMLElement.prototype,k,{get(){return 60}});
  w.matchMedia=w.matchMedia||(()=>({matches:false,addEventListener(){},addListener(){}}));w.scrollTo=()=>{};
  if(!w.PointerEvent)w.PointerEvent=class extends w.MouseEvent{};
 }});
 const w=dom.window;
 const step=async(n=1,dt=33)=>{for(let i=0;i<n;i++){now+=dt;const q=raf.splice(0);for(const f of q)try{f(now)}catch(e){errs.push('raf:'+e.stack)}g0.tick();if(i%60===0)await new Promise(r=>setImmediate(r))}};
 return{w,errs,step,ev:s=>w.eval(s),wait:ms=>new Promise(r=>setTimeout(r,ms)),VW,VH,SAT,SAB,BAR}};
