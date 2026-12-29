// 音の 部品（heitai/core.js の 写し）
'use strict';
/* ---------- 音の 部品 ---------- */
// 道：曲 bus→mv→master、効果音 sb→sv→おさえ sk→master。効果音が 鳴っても 曲は 下げない（おさえは 効果音だけに きく。さいごの k は 音われ よけで、ふだんは きかない）
// ch：いま 鳴らす 道（0 曲、1 効果音、3 お知らせ＝cut で 前の 音を 止められる 効果音、2 勝ち負けの ファンファーレ＝効果音の 大きさで、曲を かえると いっしょに 止まる）。gn：効果音ごとの 大きさ
// 音の まもり：数でない 値の 音は 鳴らさずに とばす（ゲームは 止めない）。とばした 回数は skip に のこり、テストは 0で ないと 落ちる
const auNG=(o,L)=>L.find(k=>o[k]!==undefined&&!Number.isFinite(o[k]));
// バチッと させない：音は かならず 少し 先（ATO 秒）から 0で 始める。いま ちょうどや 前の 時こくだと、立ち上がりの とちゅうから 急に 鳴って プツッと なる
const ATO=.014;
const AUK=['f','t','d','v','a','r','to','sl','lp','lpt','q','vib','vr','det','rev','pan'];
const au={skip:0,skL:[],miss(w){this.skip++;if(this.skL.length<20)this.skL.push(w);return null},ctx:null,bus:null,muted:false,vol:.8,ch:0,gn:1,MV:1.1,SV:1,lm:1,ls:1,
  init(){
    if(this.ctx){if(this.ctx.state!=='running')this.ctx.resume&&this.ctx.resume();return}
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    try{const c=this.ctx=new C();this.master=c.createGain();this.master.gain.value=this.muted?0:.8;
      const cp=(t,r,kn,a,z)=>{const k=c.createDynamicsCompressor();k.threshold.value=t;k.ratio.value=r;k.knee.value=kn;k.attack.value=a;k.release.value=z;return k},gn=v=>{const q=c.createGain();q.gain.value=v;return q},k=cp(-1,20,0,.001,.05);this.master.connect(k);k.connect(c.destination);
      this.mv=gn(this.MV*this.lm);this.mv.connect(this.master);const sk=cp(-6,20,4,.001,.09);this.sv=gn(this.SV*this.ls);this.sb=gn(1);this.sb.connect(this.sv);this.sv.connect(sk);sk.connect(this.master);
      const n=c.sampleRate|0,b=this.nb=c.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
      // ひびき：2.6秒で 消える 形の、聞こえる 1.6秒だけ（計算を 軽く する。大きさは rg で 前と そろえる）
      const L0=c.sampleRate*2.6,L=(c.sampleRate*1.6)|0,ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const q=ir.getChannelData(ch);for(let i=0;i<L;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/L0,2.6)*Math.min(1,(L-i)/(c.sampleRate*.2))}
      this.rev=c.createConvolver();this.rev.buffer=ir;const rg=c.createGain();rg.gain.value=.5*Math.sqrt(2.6/1.6);this.rev.connect(rg);rg.connect(this.master);this.mr=gn(this.MV*this.lm);this.mr.connect(this.rev);this.sr=gn(this.SV*this.ls);this.sr.connect(this.rev);this.cut();
      this.newBus();c.resume&&c.resume();
    }catch(e){this.ctx=null}
  },
  // hold 秒は 前の 音を のこしてから 消す
  newBus(hold=0){const c=this.ctx;if(!c)return;if(this.bus){const t=c.currentTime+hold,L=[this.bus,this.send,this.jb,this.js];for(const o of L){o.gain.cancelScheduledValues(c.currentTime);o.gain.setTargetAtTime(0,t,.06)}setTimeout(()=>{for(const o of L)o.disconnect()},700+hold*1000)}
    const g=d=>{const q=c.createGain();q.connect(d);return q};this.bus=g(this.mv);this.send=g(this.mr);this.jb=g(this.sv);this.js=g(this.sr)},
  // お知らせの 道を 新しくする＝鳴って いる お知らせを 止める
  cut(){const c=this.ctx;if(!c||!this.sv)return;if(this.ab){const L=[this.ab,this.as];for(const o of L){o.gain.cancelScheduledValues(c.currentTime);o.gain.setTargetAtTime(0,c.currentTime,.02)}setTimeout(()=>{for(const o of L)o.disconnect()},300)}const g=d=>{const q=c.createGain();q.connect(d);return q};this.ab=g(this.sv);this.as=g(this.sr)},
  // せってい：曲と 効果音の 大きさ
  level(m,s){this.lm=m;this.ls=s;if(!this.ctx)return;const t=this.ctx.currentTime;for(const[q,v]of[[this.mv,this.MV*m],[this.mr,this.MV*m],[this.sv,this.SV*s],[this.sr,this.SV*s]])q.gain.setTargetAtTime(v,t,.03)},
  mute(m){this.muted=m;if(this.ctx)this.master.gain.setTargetAtTime(m?0:.8,this.ctx.currentTime,.03)},
  get now(){return this.ctx&&this.ctx.state==='running'?this.ctx.currentTime:0},
  out(node,t,rev,pan){const c=this.ctx;let o=node;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=pan;node.connect(p);o=p}const h=this.ch;o.connect([this.bus,this.sb,this.jb,this.ab][h]);if(rev){const s=c.createGain();s.gain.value=rev;o.connect(s);s.connect([this.send,this.sr,this.js,this.as][h])}},
  // 高さのある音。type, f(Hz), t(時こく), d(長さ), v(大きさ), a(立ち上がり), r(消え方), to(すべる先), lp(ローパス), vib, rev, pan
  tone(o){const c=this.ctx;if(!c||c.state!=='running')return;const x=o.f===undefined||o.f===null?'f':auNG(o,AUK);if(x)return this.miss('tone '+x);const t=Math.max(o.t||0,c.currentTime+ATO),d=o.d||.2,a=o.a||.005,r=o.r===undefined?d*.6:o.r,v=(o.v===undefined?.2:o.v)*this.gn;
    const s=c.createOscillator(),g=c.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(o.f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(Math.max(1,o.to),t+(o.sl||d));if(o.det)s.detune.value=o.det;
    if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vr||5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.vib,t+Math.min(.4,d*.6));l.connect(lg);lg.connect(s.frequency);l.start(t);l.stop(t+d+r)}
    g.gain.value=0;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.pl)g.gain.exponentialRampToValueAtTime(Math.max(.0001,v*.001),t+d+r);else{g.gain.setValueAtTime(v,t+Math.max(a,d));g.gain.linearRampToValueAtTime(0.0001,t+Math.max(a,d)+r)}
    let n=s;if(o.lp){const f=c.createBiquadFilter();f.type=o.ft||'lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lpt)f.frequency.exponentialRampToValueAtTime(o.lpt,t+d);f.Q.value=o.q||1;s.connect(f);n=f}
    n.connect(g);this.out(g,t,o.rev,o.pan);s.start(t);s.stop(t+Math.max(a,d)+r+.05)},
  noise(o){const c=this.ctx;if(!c||c.state!=='running')return;const x=auNG(o,AUK);if(x)return this.miss('noise '+x);const t=Math.max(o.t||0,c.currentTime+ATO),d=o.d||.1,v=(o.v===undefined?.2:o.v)*this.gn,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();
    s.buffer=this.nb;s.loop=true;f.type=o.ft||'bandpass';f.frequency.setValueAtTime(o.f||2000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);f.Q.value=o.q||1;
    g.gain.value=0;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.002));g.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(f);f.connect(g);this.out(g,t,o.rev,o.pan);s.start(t,Math.random()*.9);s.stop(t+d+.03)},
  // ずっと鳴る ざあざあ・びゅう
  bed(o){const c=this.ctx;if(!c||c.state!=='running')return null;const x=auNG(o,AUK);if(x)return this.miss('bed '+x);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;s.loop=true;f.type=o.ft||'lowpass';f.frequency.value=o.f||800;f.Q.value=o.q||.7;g.gain.value=0;g.gain.setTargetAtTime(o.v||.05,c.currentTime,.8);s.connect(f);f.connect(g);g.connect(this.bus);s.start();return{set(v,fr){if(!Number.isFinite(v)||(fr&&!Number.isFinite(fr)))return au.miss('bed set');g.gain.setTargetAtTime(v,c.currentTime,.12);if(fr)f.frequency.setTargetAtTime(fr,c.currentTime,.12)},stop(){try{s.stop()}catch(e){}}}},
  // 曲：1ステップごとに fn(step, 時こく) を よぶ。update を 毎フレーム よぶ。
  // LA 秒 先まで 先に 予約する（画面が 重くて コマが とんでも 曲は とぎれない）。それでも おくれた 音は、ためて 一度に 鳴らさずに すてる
  loop(stepSec,fn,at=0,LA=.5){let n=0,next=at,on=true;const sp=()=>typeof stepSec==='function'?stepSec(n):stepSec;return{update(){if(!on||!au.now)return;const t0=au.now;if(!next)next=t0+.08;if(!n)next=Math.max(next,t0+ATO);while(next<t0+ATO){next+=sp();n++}while(next<t0+LA){try{fn(n,next)}catch(e){au.miss('きょく '+(e&&e.message)+' '+String(e&&e.stack).split('\n')[1])}n++;next+=sp()}},stop(){on=false},get step(){return n}}}
};
const mtof=m=>440*Math.pow(2,(m-69)/12);


