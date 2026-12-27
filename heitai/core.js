// おもちゃの兵隊：小さな 道具と 音の 部品
'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const el=(h)=>{const d=document.createElement('template');d.innerHTML=h.trim();return d.content.firstChild};
const eOut=t=>1-Math.pow(1-clamp(t),3),eBack=t=>{t=clamp(t)-1;return 1+2.7*t*t*t+1.7*t*t},eIn=t=>{t=clamp(t);return t*t*t},smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const TRIAL=0,LASTST=OPEN; // お試し版の 印（本番は 0・45）
const KEY=TRIAL?'omocha-heitai-trial2':'omocha-heitai-save1';
let S=null; // きろく
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const load=()=>{let o=null;try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}const f=eco.fresh();if(!o||typeof o!=='object'||!o.toys){S=f;S.sn={};return false}
  S=Object.assign(f,o);for(const k of Object.keys(S.toys))if(!TOY[k])delete S.toys[k];eco.fix(S);if(!S.sn){S.sn={};if(S.flag.open){S.flag.oh=1;for(const i in S.st)if(S.st[i])S.sn['p'+i]=S.sn['e'+i]=1}}return true};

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


