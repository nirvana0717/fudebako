// 剣士たくみ：画面の大きさ、指、音、ボタン、画面の切りかえ。
'use strict';
const TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const eOut=t=>1-Math.pow(1-clamp(t),3), eBack=t=>{t=clamp(t)-1;return 1+2.7*t*t*t+1.7*t*t}, eIn=t=>{t=clamp(t);return t*t*t};
const hyp=Math.hypot, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mixc=(a,b,t)=>`rgb(${a[0]+(b[0]-a[0])*t|0},${a[1]+(b[1]-a[1])*t|0},${a[2]+(b[2]-a[2])*t|0})`;
const rr=(g,x,y,w,h,r)=>{r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const circ=(g,x,y,r)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU)};
const ell=(g,x,y,a,b,rot=0)=>{g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b),rot,0,TAU)};
// 大きい字は 筆、小さい字は 読みやすい 字。数字は どちらも 同じ 太い字
const fo=sz=>`${sz}px ${sz<25?'Num,Body':'Num,Sumi'},sans-serif`;
const text=(g,s,x,y,size,font,col,al='center',base='middle')=>{g.font=fo(size);g.textAlign=al;g.textBaseline=base;g.fillStyle=col;g.fillText(s,x,y)};
const lines=(g,s,x,y,size,lh,font,col,al='center')=>s.split('\n').forEach((l,i)=>text(g,l,x,y+i*lh,size,font,col,al));

const cv=document.getElementById('cv'), G=cv.getContext('2d');
const view={W:390,H:780,s:1,ox:0,oy:0,dpr:1,q:1};
let slow=16,slowN=0;
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
// 先に かいておく 絵（k倍の 細かさ）
const sprite=(w,h,draw,k=2)=>{const c=mkCanvas(w*k,h*k),g=c.getContext('2d');g.scale(k,k);draw(g,w,h);c.lw=w;c.lh=h;return c};
function resize(){
  const iw=window.innerWidth,ih=window.innerHeight,d=Math.min(window.devicePixelRatio||1,2)*view.q,oH=view.H;
  view.s=Math.min(iw/390,ih/600);view.H=Math.min(880,Math.round(ih/view.s));view.ox=(iw-390*view.s)/2;view.oy=(ih-view.H*view.s)/2;view.dpr=d;
  cv.width=Math.round(iw*d);cv.height=Math.round(ih*d);cv.style.width=iw+'px';cv.style.height=ih+'px';
  if(scene&&scene.resize&&oH!==view.H)scene.resize(view.H);
}

/* ---------- 音の 部品 ---------- */
const au={ctx:null,bus:null,muted:false,vol:.8,
  init(){
    if(this.ctx){if(this.ctx.state!=='running')this.ctx.resume&&this.ctx.resume();return}
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    try{const c=this.ctx=new C();this.master=c.createGain();this.master.gain.value=this.muted?0:.8;
      const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;this.master.connect(k);k.connect(c.destination);
      const n=c.sampleRate|0,b=this.nb=c.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
      const L=(c.sampleRate*2.6)|0,ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const q=ir.getChannelData(ch);for(let i=0;i<L;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}
      this.rev=c.createConvolver();this.rev.buffer=ir;const rg=c.createGain();rg.gain.value=.5;this.rev.connect(rg);rg.connect(this.master);
      this.newBus();c.resume&&c.resume();
    }catch(e){this.ctx=null}
  },
  newBus(){const c=this.ctx;if(!c)return;if(this.bus){const o=this.bus,s=this.send;o.gain.cancelScheduledValues(c.currentTime);o.gain.setTargetAtTime(0,c.currentTime,.06);s.gain.setTargetAtTime(0,c.currentTime,.06);setTimeout(()=>{o.disconnect();s.disconnect()},700)}
    this.bus=c.createGain();this.bus.connect(this.master);this.send=c.createGain();this.send.connect(this.rev)},
  mute(m){this.muted=m;if(this.ctx)this.master.gain.setTargetAtTime(m?0:.8,this.ctx.currentTime,.03)},
  get now(){return this.ctx&&this.ctx.state==='running'?this.ctx.currentTime:0},
  out(node,t,rev,pan){const c=this.ctx;let o=node;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;node.connect(p);o=p}o.connect(this.bus);if(rev){const s=c.createGain();s.gain.value=rev;o.connect(s);s.connect(this.send)}},
  // 高さのある音。type, f(Hz), t(時こく), d(長さ), v(大きさ), a(立ち上がり), r(消え方), to(すべる先), lp(ローパス), vib, rev, pan
  tone(o){const c=this.ctx;if(!c||c.state!=='running')return;const t=Math.max(o.t||0,c.currentTime),d=o.d||.2,a=o.a||.005,r=o.r===undefined?d*.6:o.r,v=o.v===undefined?.2:o.v;
    const s=c.createOscillator(),g=c.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(o.f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(Math.max(1,o.to),t+(o.sl||d));if(o.det)s.detune.value=o.det;
    if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vr||5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.vib,t+Math.min(.4,d*.6));l.connect(lg);lg.connect(s.frequency);l.start(t);l.stop(t+d+r)}
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.pl)g.gain.exponentialRampToValueAtTime(Math.max(.0001,v*.001),t+d+r);else{g.gain.setValueAtTime(v,t+Math.max(a,d));g.gain.linearRampToValueAtTime(0.0001,t+Math.max(a,d)+r)}
    let n=s;if(o.lp){const f=c.createBiquadFilter();f.type=o.ft||'lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lpt)f.frequency.exponentialRampToValueAtTime(o.lpt,t+d);f.Q.value=o.q||1;s.connect(f);n=f}
    n.connect(g);this.out(g,t,o.rev,o.pan);s.start(t);s.stop(t+Math.max(a,d)+r+.05)},
  noise(o){const c=this.ctx;if(!c||c.state!=='running')return;const t=Math.max(o.t||0,c.currentTime),d=o.d||.1,v=o.v===undefined?.2:o.v,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();
    s.buffer=this.nb;s.loop=true;f.type=o.ft||'bandpass';f.frequency.setValueAtTime(o.f||2000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);f.Q.value=o.q||1;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.002));g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(f);f.connect(g);this.out(g,t,o.rev,o.pan);s.start(t,Math.random()*.9);s.stop(t+d+.03)},
  // ずっと鳴る ざあざあ・びゅう
  bed(o){const c=this.ctx;if(!c||c.state!=='running')return null;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;s.loop=true;f.type=o.ft||'lowpass';f.frequency.value=o.f||800;f.Q.value=o.q||.7;g.gain.value=0;g.gain.setTargetAtTime(o.v||.05,c.currentTime,.8);s.connect(f);f.connect(g);g.connect(this.bus);s.start();return{set(v,fr){g.gain.setTargetAtTime(v,c.currentTime,.12);if(fr)f.frequency.setTargetAtTime(fr,c.currentTime,.12)},stop(){try{s.stop()}catch(e){}}}},
  // 曲：1ステップごとに fn(step, 時こく) を よぶ。update を 毎フレーム よぶ。
  loop(stepSec,fn,at=0){let n=0,next=at,on=true;const sp=()=>typeof stepSec==='function'?stepSec(n):stepSec;return{update(){if(!on||!au.now)return;if(!next)next=au.now+.08;while(next<au.now-.12){next+=sp();n++}while(next<au.now+.18){fn(n,next);n++;next+=sp()}},stop(){on=false},get step(){return n}}}
};
const mtof=m=>440*Math.pow(2,(m-69)/12);


/* ---------- ボタン：かくと 同時に さわれる 所を おぼえる ---------- */
const UI={list:[],press:null,t:0,
  // f は 指を はなした 時。id が 同じなら 同じ ボタン
  zone(id,x,y,w,h,f,o={}){this.list.push({id,x,y,w,h,f,...o});return this.press===id},
  at(x,y){for(let i=this.list.length-1;i>=0;i--){const b=this.list[i];if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)return b}return null},
  down(x,y){const b=this.at(x,y);this.press=b&&b.f?b.id:null;if(b&&b.now){this.press=null;b.f(x,y)}return !!b},
  up(x,y){const p=this.press;this.press=null;if(p===null)return false;const b=this.list.find(q=>q.id===p);if(b&&x>b.x-12&&x<b.x+b.w+12&&y>b.y-12&&y<b.y+b.h+12){b.f(x,y);return true}return false}
};

/* ---------- 画面の 切りかえ（すみの 筆が 通りすぎる） ---------- */
let scene=null,last=0,wipe=0,wipeF=null;
const setScene=s=>{if(scene&&scene.stop)scene.stop();au.newBus();UI.list=[];UI.press=null;scene=s;last=0};
const go=(mk,fast)=>{if(wipeF)return;if(fast){setScene(mk());return}wipeF=mk;wipe=.01;SE&&SE.wipe()};
let tnow=0;
function frame(now){
  requestAnimationFrame(frame);
  let dt=last?Math.min(.05,(now-last)/1000):.016;
  // 重い スマホでは 絵の 細かさを 少し 下げる
  if(last&&now-last<200){slow=slow*.97+(now-last)*.03;if(slow>24&&view.q>.6&&++slowN>70){view.q*=.82;slowN=0;slow=16;resize()}}
  last=now;tnow+=dt;
  if(wipeF){wipe+=dt*2.6;if(wipe>=1){const f=wipeF;wipeF=null;wipe=1;setScene(f())}}else if(wipe>0){wipe+=dt*2.3;if(wipe>2.05)wipe=0}
  if(!scene)return;
  scene.update(dt);
  const k=view.dpr*view.s;G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.globalCompositeOperation='source-over';
  G.fillStyle=scene.bg||'#14110f';G.fillRect(0,0,cv.width,cv.height);
  G.setTransform(k,0,0,k,view.ox*view.dpr,view.oy*view.dpr);
  G.save();G.beginPath();G.rect(0,0,390,view.H);G.clip();UI.list=[];scene.draw(G,view.H);
  if(wipe>0)inkWipe(G,view.H,wipe);
  G.restore();
}
function inkWipe(g,H,wp){const u=wp<1?wp:1,v=wp>1?wp-1:0;for(let i=0;i<7;i++){const y=(i+.5)*H/7,a=clamp(u*1.6-i*.08),b=clamp(v*1.6-i*.08);if(b>=1)continue;const x0=lerp(-60,470,b),x1=lerp(-60,470,a);if(x1-x0<8)continue;g.save();if(i%2){g.translate(390,0);g.scale(-1,1)}brush(g,[[x0,y+8],[lerp(x0,x1,.4),y-6],[x1,y+4]],w=>H/7*1.5*(w<.04?.8:w>.95?.8:1),'#14110f',{n:22,seed:i+3,rough:.09});g.restore()}}
let pid=null,uiP=false;
const pos=e=>[(e.clientX-view.ox)/view.s,(e.clientY-view.oy)/view.s];
cv.addEventListener('pointerdown',e=>{if(e.preventDefault)e.preventDefault();au.init();if(pid!==null||wipeF||!scene)return;pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(_){}const[x,y]=pos(e);uiP=UI.down(x,y);if(!uiP)scene.down&&scene.down(x,y)});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid||!scene||uiP)return;const l=e.getCoalescedEvents?e.getCoalescedEvents():null;for(const q of l&&l.length?l:[e]){const[x,y]=pos(q);scene.move&&scene.move(x,y)}});
const upf=e=>{if(e.pointerId!==pid)return;pid=null;au.init();const[x,y]=pos(e);if(uiP){uiP=false;if(e.type!=='pointercancel'&&!wipeF)UI.up(x,y);UI.press=null;return}if(scene&&!wipeF)scene.up&&scene.up(x,y)};
cv.addEventListener('pointerup',upf);cv.addEventListener('pointercancel',upf);
for(const n of['touchstart','touchmove','gesturestart','contextmenu'])document.addEventListener(n,e=>{if(e.cancelable!==false)e.preventDefault()},{passive:false});
document.addEventListener('touchend',()=>au.init());
document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden&&scene&&scene.hide)scene.hide();if(!au.ctx)return;if(document.hidden)au.ctx.suspend&&au.ctx.suspend();else au.ctx.resume&&au.ctx.resume()});
window.addEventListener('resize',resize);
