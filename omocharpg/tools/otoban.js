// テスト用の 音の 土台：ブラウザと 同じ きまりで、数でない 値・0への 指数カーブ・まちがった つなぎ方を その場で 投げる。時こくは ゲームの 時間で 進む
module.exports=(c)=>{const R={n:0,E:[],L:null,ch:0};const bad=(k,m)=>{const e=new(k==='Range'?RangeError:TypeError)(m);if(R.E.length<200)R.E.push(m+' '+String(e.stack).split('\n').filter(l=>/\.js:/.test(l)&&!/otoban/.test(l)).slice(0,3).map(l=>(l.match(/([\w-]+\.js:\d+:\d+)/)||[])[1]).join('<'));throw e};
 const num=(v,w)=>{if(typeof v!=='number'&&v===undefined||!Number.isFinite(+v))bad('Type','The provided value is non-finite: '+w+'='+v);return+v},tim=(t,w)=>{num(t,w);if(+t<0)bad('Range',w+' 時こくが マイナス '+t)};
 class P{constructor(n,v){this.n=n;this._=v}get value(){return this._}set value(v){this._=num(v,this.n)}setValueAtTime(v,t){num(v,this.n);tim(t,this.n);this._=v}linearRampToValueAtTime(v,t){num(v,this.n);tim(t,this.n)}exponentialRampToValueAtTime(v,t){num(v,this.n);tim(t,this.n);if(+v===0)bad('Range',this.n+' 指数カーブで 0')}
  setTargetAtTime(v,t,k){num(v,this.n);tim(t,this.n);num(k,this.n+' k');if(k<0)bad('Range',this.n+' k<0')}cancelScheduledValues(t){tim(t,this.n)}}
 class N{constructor(k,o){this.k=k;for(const q in o)this[q]=o[q]}connect(d){if(!(d instanceof N)&&!(d instanceof P))bad('Type',this.k+' connect('+d+')');return d}disconnect(){}
  start(t=0,o=0){tim(t,this.k+' start');tim(o,this.k+' offset');if(this.st)bad('Type',this.k+' 2回 start');this.st=1;R.n++;if(R.L)R.L.push([c.__t/1e3+.01,+t,R.ch]);if(t>c.__t/1e3+30)bad('Range',this.k+' start が 30秒より 先')}stop(t=0){tim(t,this.k+' stop');if(!this.st)bad('Type',this.k+' start 前の stop')}}
 const TY=new Set(['sine','square','sawtooth','triangle']),FT=new Set(['lowpass','highpass','bandpass','lowshelf','highshelf','peaking','notch','allpass']);
 const typed=(n,S)=>{let v;Object.defineProperty(n,'type',{get:()=>v,set:q=>{if(!S.has(q))bad('Type',n.k+' type='+q);v=q}});return n};
 class AC{constructor(){this.state='running';this.sampleRate=48000;this.destination=new N('dest')}get currentTime(){const t=c.__t||0;if(!Number.isFinite(t))throw Error('テストの 時計が こわれて いる');return t/1e3+.01}resume(){this.state='running';return Promise.resolve()}suspend(){this.state='suspended';return Promise.resolve()}
  createGain(){return new N('gain',{gain:new P('gain',1)})}createOscillator(){return typed(new N('osc',{frequency:new P('frequency',440),detune:new P('detune',0)}),TY)}
  createBiquadFilter(){return typed(new N('filter',{frequency:new P('filter.f',350),Q:new P('Q',1),gain:new P('fgain',0)}),FT)}createBufferSource(){return new N('buf',{buffer:null,loop:false,playbackRate:new P('rate',1)})}
  createDynamicsCompressor(){return new N('comp',{threshold:new P('th',-24),knee:new P('kn',30),ratio:new P('ra',12),attack:new P('at',.003),release:new P('re',.25)})}createConvolver(){return new N('conv',{buffer:null})}createStereoPanner(){return new N('pan',{pan:new P('pan',0)})}
  createBuffer(a,l,s){return{getChannelData:()=>new Float32Array(16)}}}
 c.AudioContext=AC;return R};
