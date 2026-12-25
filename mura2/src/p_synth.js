/* ===== 16和音 シンセ（げんしの 楽器） ===== */
const CFG=(()=>{try{return Object.assign({vol:2,tsp:1},JSON.parse(localStorage.getItem('mura2_cfg')||'{}'))}catch(e){return{vol:2,tsp:1}}})();if(![0,1,2,3].includes(CFG.vol))CFG.vol=2;if(![0,1,2].includes(CFG.tsp))CFG.tsp=1;if(![0,1,2].includes(CFG.zm))CFG.zm=0;const ZMS=[220,183,157],ZMN=['ふつう','大きい','もっと 大きい'];const VOLS=[0,.3,.6,.9];
let AC=null,MG=null,active=0,PW25=null,PW12=null,REV=null;
function audio(){if(AC){if(AC.state!=='running'&&AC.resume)AC.resume().catch(()=>{});return}try{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}AC=new(window.AudioContext||window.webkitAudioContext)();MG=AC.createGain();MG.gain.value=VOLS[CFG.vol];BG=AC.createGain();BG.gain.value=1;BG.connect(MG);const comp=AC.createDynamicsCompressor();
 // かんたんな ひびき（ほらあなの こだま）
 const dl=AC.createDelay(),fb=AC.createGain(),wet=AC.createGain(),lp=AC.createBiquadFilter();dl.delayTime.value=.23;fb.gain.value=.28;wet.gain.value=.22;lp.type='lowpass';lp.frequency.value=1800;
 MG.connect(comp);MG.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(wet);wet.connect(comp);comp.connect(AC.destination);
 const pw=d=>{const n=32,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)im[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*d);return AC.createPeriodicWave(re,im)};PW25=pw(.25);PW12=pw(.125)}catch(e){AC=null}}
let NB=null,HUSH=0,BG=null,BGM_ON=0;
function duck(sec){if(!AC)return;if(!BG){return}const t=AC.currentTime;BG.gain.cancelScheduledValues(t);BG.gain.setValueAtTime(BG.gain.value,t);BG.gain.linearRampToValueAtTime(.18,t+.15);BG.gain.setValueAtTime(.18,t+sec);BG.gain.linearRampToValueAtTime(1,t+sec+.8)}
function noiseBuf(){if(!NB){NB=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}return NB}
// 楽器: flute=ふえ reed=オーボエ string=弦 drone=ドローン pluck=つま弾き
function voice(t,f,d,ins,vol,o){
 if(!AC||active>=(BGM_ON?90:90))return;active++;o=o||{};
 const os=AC.createOscillator(),g=AC.createGain(),fl=AC.createBiquadFilter();fl.type='lowpass';
 let att=.01,rel=.08,vib=0;
 if(ins==='flute'){os.type='square';vol*=.42;att=.012;vib=.007;fl.frequency.setValueAtTime(4200,t);fl.frequency.exponentialRampToValueAtTime(1500,t+Math.max(.12,d));fl.Q.value=3}
 else if(ins==='reed'){os.type='sawtooth';vol*=.6;att=.015;vib=.006;fl.frequency.setValueAtTime(700,t);fl.frequency.linearRampToValueAtTime(2600,t+.08);fl.Q.value=6}
 else if(ins==='string'){os.type='sawtooth';att=.04;vib=.006;fl.frequency.value=1500}
 else if(ins==='drone'){os.type='sawtooth';att=.3;rel=.4;fl.frequency.setValueAtTime(300,t);fl.frequency.linearRampToValueAtTime(1100,t+d*.6);fl.Q.value=4}
 else if(ins==='pluck'){os.setPeriodicWave(PW25);att=.004;fl.frequency.value=2600}
 else if(ins==='bass'){os.type='sawtooth';vol*=.55;att=.004;fl.frequency.setValueAtTime(1100,t);fl.frequency.exponentialRampToValueAtTime(220,t+.18);fl.Q.value=5}
 else{os.type='square';fl.frequency.value=4000}
 os.frequency.setValueAtTime(f,t);
 if(o.slide)os.frequency.setValueAtTime(f*Math.pow(2,-2/12),t),os.frequency.exponentialRampToValueAtTime(f,t+.07);
 if(vib&&d>.25){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*vib,t+Math.min(d,.45));l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+d+.1)}
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);
 if(ins==='pluck'||ins==='bass')g.gain.exponentialRampToValueAtTime(Math.max(.0008,vol*.15),t+d);
 else g.gain.setValueAtTime(vol,t+Math.max(att,d-rel));
 g.gain.linearRampToValueAtTime(0,t+d+.01);
 os.connect(fl);fl.connect(g);g.connect(BGM_ON&&BG?BG:MG);
 // ふえの いき
 if(false){active++;const n=AC.createBufferSource(),nf=AC.createBiquadFilter(),ng=AC.createGain();n.buffer=noiseBuf();nf.type='bandpass';nf.frequency.value=f*2;nf.Q.value=2;ng.gain.setValueAtTime(vol*.5,t);ng.gain.exponentialRampToValueAtTime(.001,t+.12);n.connect(nf);nf.connect(ng);ng.connect(BGM_ON&&BG?BG:MG);n.start(t);n.stop(t+.15);n.onended=()=>active--}
 os.start(t);os.stop(t+d+.05);os.onended=()=>{active--};
}
// たいこ
function drum(t,k){
 if(!AC||active>=16)return;
 if(k==='T'||k==='t'||k==='k'){active++;const o=AC.createOscillator(),g=AC.createGain();const f0=k==='T'?120:k==='t'?190:150,f1=k==='T'?55:k==='t'?110:40;
  o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+.18);g.gain.setValueAtTime(k==='k'?.55:.5,t);g.gain.exponentialRampToValueAtTime(.001,t+(k==='T'?.35:.22));
  o.connect(g);g.connect(BGM_ON&&BG?BG:MG);o.start(t);o.stop(t+.4);o.onended=()=>active--;
  if(k!=='k'&&active<(BGM_ON?90:90)){active++;const n=AC.createBufferSource(),f=AC.createBiquadFilter(),ng=AC.createGain();n.buffer=noiseBuf();f.type='lowpass';f.frequency.value=900;ng.gain.setValueAtTime(.18,t);ng.gain.exponentialRampToValueAtTime(.001,t+.05);n.connect(f);f.connect(ng);ng.connect(BGM_ON&&BG?BG:MG);n.start(t);n.stop(t+.08);n.onended=()=>active--}
  return}
 active++;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();
 if(k==='h'){f.type='highpass';f.frequency.value=6000;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.06)}      // マラカス
 else if(k==='s'){f.type='bandpass';f.frequency.value=1100;f.Q.value=1.5;g.gain.setValueAtTime(.35,t);g.gain.exponentialRampToValueAtTime(.001,t+.12)} // 手だいこ
 else{f.type='bandpass';f.frequency.value=3000;f.Q.value=8;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.03)} // 木の ぼう（c）
 s.connect(f);f.connect(g);g.connect(BGM_ON&&BG?BG:MG);s.start(t);s.stop(t+.2);s.onended=()=>active--;
}
const NN={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=s=>{const m=s.match(/^([A-G])([#b]?)(\d)$/);return NN[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12};
const hz=n=>440*Math.pow(2,(n-69)/12);
function chordTones(ch){const m=ch.match(/^([A-G][#b]?)(m?)$/);const r=midi(m[1]+'2');return{r,t:[r,r+(m[2]?3:4),r+7]}}
// トークン: 音名 / -（のばす） / .（休み） / A4/G4（16分2つ）
const TUNES=[
 {n:'タイトル「みらいの まち」',bpm:138,lead:'flute',hi:-12,hins:'pluck',bass:'R . R . O . R .',dr:'T . T . c . c+h . T T t . T+h . c c',drone:0,
  ch:'D D G D Bm G A D D D G D Bm G A D',
  mel:['A5 - B5 A5 G5 - E5 -','D5 - E5 G5 A5 - - -','B5 - A5 - G5 A5 B5 -','A5 - G5 E5 D5 - - -','E5 G5 A5 - B5 A5 G5 E5','G5 - E5 D5 E5 - - -','A5 - B5 - D6 - B5 A5','B5 - A5 G5 A5 - . .',
   'D6 - D6 B5 A5 - B5 -','A5 G5 E5 G5 A5 - - -','B5 - D6 - E6 - D6 B5','A5 - B5 A5 G5 - E5 -','G5 A5 B5 - A5 G5 E5 D5','E5 - G5 - A5 - - -','B5 A5 G5 E5 D5 E5 G5 A5','D5 - - - D5 - . .']},
 {n:'こわれた町「そらは まだ 青い」',bpm:92,lead:'flute',hi:-5,hins:'pluck',bass:'R . . . F . . .',dr:'t . . h t . h c',drone:1,
  ch:'Am D Am G Am D Em Am',
  mel:['A4 - C5 - D5 - E5 -','F#5 - E5 - D5 - - -','E5 - G5 - E5 D5 C5 -','D5 - - - B4 - - -','A4 - C5 - D5 - E5 -','F#5 - A5 - G5 F#5 E5 -','G5 - E5 - D5 - B4 -','A4 - - - - - . .']},
 {n:'大通り「がれきの リズム」',bpm:164,lead:'reed',hi:-7,hins:'string',bass:'R R O R R R O R',dr:'T h t h T T t h',drone:0,
  ch:'Em Em D D C C B B Em Em D D C B Em Em',
  mel:['E5 E5 G5 E5 B5 - G5 E5','F#5 G5 A5 G5 F#5 - E5 -','D5 D5 F#5 D5 A5 - F#5 D5','E5 F#5 G5 F#5 E5 - D5 -','C5 E5 G5 C6 B5 - G5 -','A5 G5 F#5 E5 D5 - C5 -','B4 D#5 F#5 B5 A5 G5 F#5 -','D#5 - E5 - F#5 - - -',
   'B5 - B5 A5 G5 A5 B5 -','A5 - A5 G5 F#5 G5 A5 -','G5 A5 B5 A5 G5 F#5 E5 -','F#5 E5 D5 C5 B4 - D#5 -','E5 E5 G5 E5 B5 - G5 E5','D5 D5 F#5 D5 A5 - F#5 D5','C5 E5 A5 G5 F#5 D#5 B4 -','E5 - - - E4 - . .']},
 {n:'夜「ヒーターのそば」',bpm:62,lead:'flute',hi:-12,hins:'reed',bass:'R . . . . . . .',dr:'T . . . . . . . . . . . c . . .',drone:1,arp:1,fire:1,
  ch:'Dm Bb F C Gm A Bb A Dm Bb Gm C F Bb A Dm',
  mel:['A4 - D5 - E5 - F5 -','F5 - - E5 D5 - - -','C5 - F5 - G5 - A5 -','G5 - - - E5 - - -','D5 - G5 - A5 - Bb5 -','A5 - - G5 F5 - E5 -','D5 - - E5 F5 - G5/F5 E5','E5 - - - C#5 - - -',
   'D6 - - C6 A5 - F5 -','G5 - - F5 D5 - - -','Bb4 - D5 - G5 - F5 -','E5 - - - G5 - - -','A5 - - G5 F5 - E5 -','D5 - - - F5 - E5 -','E5 - - D5 C#5 - E5 -','D5 - - - - - . .']},
 {n:'たたかい「スクラップ バトル」',bpm:150,lead:'reed',hi:-12,hins:'string',bass:'R . R . R . O .',drone:0,
  dr:'T+k . t t T . t . T+k T t . T+s t t+h t',
  dr2:'T+k t T t T+k t T t T+k t T t T+s t+s T+s t+s',
  ch:'Em Em Em Em C D Em Em Em Em C B',
  mel:['. . . . . . . .','. . . . . . . .','E5 - - G5 F#5 - E5 -','B4 - - - - - . .','E5 - G5 - A5 - B5 -','A5 - F#5 - D5 - . .','E5 - - G5 F#5 - E5 D5','E5 - - - - - . .',
   'B5 - - A5 G5 - F#5 -','E5 - G5 - B5 - E6 -','D6 - C6 - B5 - A5 -','B5 - - - D#5 - F#5 -']},

 {n:'港の ボス「はがねの ツメ」',bpm:156,lead:'reed',hi:-12,hins:'pluck',bass:'R . O R . R O .',drone:0,
  dr:'T+k . h t . T t h',dr2:'T+k t T t T+s t T+s t',
  ch:'Gm Gm Eb F Gm Gm Eb D Cm Gm Eb D',
  mel:['G5 - Bb5 - A5 G5 F5 -','G5 - - D5 - - . .','Eb5 - G5 - Bb5 - C6 -','A5 - - - F5 - . .','G5 - Bb5 - D6 - C6 Bb5','A5 G5 F5 - G5 - - -','Bb5 - G5 - Eb5 - G5 -','F#5 - - - D5 - . .',
   'C6 - Bb5 - G5 - Eb5 -','D5 - G5 - Bb5 - D6 -','Eb6 - D6 - C6 - Bb5 -','A5 - F#5 - D5 - . .']},
 {n:'地下鉄の ボス「まよなかの しゃりん」',bpm:144,lead:'string',hi:-12,hins:'reed',bass:'R R . R R . O .',drone:1,
  dr:'T . t . T+k t . t',dr2:'T+k t t t T+s t t+s t',
  ch:'Dm Dm Bb A Dm Dm Bb A Gm Dm Bb A',
  mel:['D5 - F5 - E5 - D5 -','A5 - - - G#5 - A5 -','Bb5 - A5 - G5 - F5 -','E5 - - - C#5 - . .','D5 F5 A5 D6 C6 A5 F5 -','E5 - G5 - F5 E5 D5 -','D6 - C6 - Bb5 - A5 -','A5 - - - - - . .',
   'G5 - Bb5 - D6 - Bb5 -','A5 - F5 - D5 - F5 -','G5 - F5 - E5 - D5 -','C#5 - E5 - A5 - . .']},
 {n:'こおりの ボス「しろい きば」',bpm:120,lead:'reed',hi:-12,hins:'string',bass:'R . . R O . R .',drone:1,
  dr:'T+k . . . T+s . t t',dr2:'T+k . T . T+s . T+s t',
  ch:'Am Am F G Am Am F E Dm Am F E',
  mel:['A4 - - C5 E5 - - -','D5 - C5 - B4 - - -','C5 - - F5 A5 - - -','G5 - - - D5 - - -','A5 - - G5 E5 - C5 -','D5 - E5 - C5 - A4 -','F5 - E5 - D5 - C5 -','B4 - - - G#4 - - -',
   'D5 - F5 - A5 - D6 -','C6 - B5 - A5 - E5 -','F5 - A5 - C6 - A5 -','B5 - - - G#5 - . .']},
 {n:'さいごの ボス「マザー」',bpm:172,lead:'reed',hi:-12,hins:'string',bass:'R O R O R O R O',drone:0,
  dr:'T+k t t+h t T+s t t+h t',dr2:'T+k t+s T+k t+s T+k t+s T+s t+s',
  ch:'Am Am F G Am Am F E Dm Am Bb E Am Am F G Dm E Am Am',
  mel:['A5 - E5 - A5 - C6 -','B5 A5 G5 - E5 - - -','F5 - A5 - C6 - F6 -','E6 - D6 - B5 - G5 -','A5 C6 E6 - D6 C6 B5 A5','G#5 - A5 - B5 - C6 -','D6 - C6 - A5 - F5 -','E5 - - - G#5 - B5 -',
   'D6 - F6 - E6 - D6 -','C6 - E6 - A5 - C6 -','D6 - Bb5 - F5 - D5 -','E5 - G#5 - B5 - E6 -','A5 - E5 - A5 - C6 -','B5 A5 G5 - E5 - - -','F5 - A5 - C6 - F6 -','E6 - D6 - B5 - G5 -',
   'F5 - A5 - D6 - F6 -','E6 - - - G#5 - B5 -','A5 - - - E5 - A5 -','A5 - - - - - . .']},
 {n:'エンディング「みんなの 町」',bpm:84,lead:'flute',hi:-12,hins:'string',bass:'R . . . F . O .',drone:0,arp:1,
  dr:'T . . . t . . . T . . . t . c .',
  ch:'C G Am F C G F G Am Em F C Dm G C C',
  mel:['E5 - - D5 C5 - D5 E5','D5 - - - B4 - - -','C5 - E5 - A5 - G5 -','F5 - - - A4 - - -','G5 - - F5 E5 - D5 C5','D5 - - - G5 - - -','A5 - - G5 F5 - E5 D5','D5 - - - - - . .',
   'E5 - - G5 C6 - B5 A5','B5 - - - G5 - - -','A5 - - C6 F5 - A5 -','G5 - - - E5 - - -','F5 - A5 - D6 - C6 -','B5 - - - D5 - - -','C5 - E5 - G5 - E5 D5','C5 - - - - - . .']},
 {n:'ドーム「みどりの 温室」',bpm:128,lead:'flute',hi:-12,hins:'pluck',bass:'R . O . R R O .',drone:0,
  dr:'T . t c T t c . T . t c T+s t c c',
  ch:'G F G F C G D G',
  mel:['G5 - B5 - D6 - B5 G5','F5 - A5 - C6 - A5 F5','G5 A5 B5 - D6 - C6 B5','A5 - - - F5 - . .','E5 G5 C6 - B5 A5 G5 E5','D5 - G5 - B5 - D6 -','C6 - A5 - F#5 - A5 -','G5 - - - G4 - . .']},
 {n:'ゴミすて場「オイルの ゆらゆら」',bpm:84,lead:'reed',hi:-12,hins:'pluck',bass:'R . . F . . R .',drone:1,
  dr:'T . . c . h . c',
  ch:'Em Em Am B Em Em C B',
  mel:['E5 - - G5 F#5 - E5 -','B4 - - - - - . .','A4 - C5 - E5 - D5 C5','B4 - D#5 - F#5 - - -','G5 - F#5 - E5 - G5 -','B5 - A5 G5 F#5 - E5 -','C5 - E5 - G5 - E5 C5','B4 - - - D#5 - . .']},
 {n:'港「しずんだ 港」',bpm:108,lead:'flute',hi:-12,hins:'pluck',bass:'R . . O . R . .',drone:0,arp:1,
  dr:'T . h . t . h h',
  ch:'F C Dm Bb F C Bb C',
  mel:['A5 - - G5 F5 - C5 -','E5 - G5 - C6 - - -','D6 - C6 - A5 - F5 -','D5 - F5 - Bb5 - - -','A5 - C6 - F6 - E6 D6','C6 - - G5 E5 - - -','D5 F5 Bb5 - A5 G5 F5 D5','E5 - - - G5 - . .']},
 {n:'地下鉄「くらやみの ホーム」',bpm:76,lead:'flute',hi:-12,hins:'reed',bass:'R . . . . . . .',drone:1,
  dr:'k . . . . . c .',
  ch:'Cm Cm Ab G Cm Cm Fm G',
  mel:['C5 - - Eb5 G5 - - -','F5 - Eb5 - D5 - . .','Eb5 - - C5 Ab4 - - -','B4 - - - D5 - G5 -','C6 - - Bb5 G5 - Eb5 -','D5 - Eb5 - C5 - - -','F5 - Ab5 - C6 - Ab5 F5','G5 - - - B4 - . .']},
 {n:'こおりの タワー「つめたい 光」',bpm:96,lead:'flute',hi:-12,hins:'string',bass:'R . . . O . . .',drone:0,arp:1,
  dr:'T . . . c . h .',
  ch:'Bm G D A Bm G Em F#',
  mel:['F#5 - B5 - D6 - C#6 B5','B5 - - - G5 - - -','A5 - F#5 - D5 - F#5 -','E5 - - - C#5 - - -','D5 - F#5 - B5 - A5 -','G5 - B5 - D6 - - -','E6 - D6 - B5 - G5 -','F#5 - - - A#5 - . .']},
 {n:'中央タワー「あかい けいほう」',bpm:140,lead:'reed',hi:-12,hins:'string',bass:'R R O R R O R O',drone:0,
  dr:'T+k . t . T+s . t t',
  ch:'Dm Dm Bb C Dm Dm Bb A',
  mel:['D5 - F5 - A5 - D6 -','C6 - A5 - F5 - - -','Bb5 - A5 - G5 - F5 -','E5 - G5 - C6 - - -','D6 - C6 - A5 - F5 G5','A5 - - - D5 - - -','F5 - Bb5 - D6 - C6 Bb5','A5 - C#5 - E5 - . .']},
 {n:'たくみの 家「おうちで ひとやすみ」',bpm:80,lead:'flute',hi:-12,hins:'pluck',bass:'R . . . F . . .',drone:0,arp:1,
  dr:'c . . . c . . .',
  ch:'C Am F G C Am Dm G',
  mel:['E5 - G5 - C6 - G5 -','A5 - - - E5 - - -','F5 - A5 - C6 - A5 -','G5 - - - D5 - - -','E5 - D5 - C5 - E5 -','A5 - G5 - E5 - C5 -','D5 - F5 - A5 - G5 F5','E5 - D5 - C5 - . .']},
 {n:'シェルター「目ざめの へや」',bpm:88,lead:'flute',hi:-12,hins:'reed',bass:'R . . . R . F .',drone:1,
  dr:'t . . c t . . c',
  ch:'Am F C G Am F G Am',
  mel:['E5 - A5 - C6 - B5 A5','A5 - - - F5 - - -','G5 - E5 - C5 - E5 -','D5 - - - B4 - - -','C5 - E5 - A5 - G5 -','F5 - A5 - C6 - - -','B5 - A5 - G5 - D5 -','E5 - - - - - . .']},
 {n:'大通りの ボス「ブルドガン」',bpm:160,lead:'reed',hi:-12,hins:'string',bass:'R R O R R R O R',drone:0,
  dr:'T+k . t h T+s . t h',dr2:'T+k t T+k t T+s t T+s t',
  ch:'Am Am G G F F E E Am Am G E',
  mel:['A5 - A5 G5 E5 - C5 -','D5 E5 - - A4 - . .','G5 - G5 F5 D5 - B4 -','C5 D5 - - G4 - . .','F5 - A5 - C6 - A5 F5','E5 - G5 - B5 - G5 E5','G#5 - B5 - E6 - D6 B5','G#5 - - - E5 - . .',
   'A5 C6 E6 - D6 C6 B5 A5','G5 - B5 - D6 - B5 G5','A5 - C6 - B5 - A5 -','G#5 - - - E5 - E4 -']},
 {n:'ドームの ボス「ガブリーナ」',bpm:146,lead:'reed',hi:-12,hins:'pluck',bass:'R . R O . R O .',drone:1,
  dr:'T+k . . t T . t+h .',dr2:'T+k t T t T+s t T+s t',
  ch:'Cm Cm Ab Bb Cm Cm Ab G Fm Cm Ab G',
  mel:['C5 - Eb5 - G5 - Eb5 -','C5 - - - G4 - . .','Ab4 - C5 - Eb5 - F5 -','D5 - - - Bb4 - . .','G5 - F5 Eb5 D5 - C5 -','Eb5 - G5 - C6 - - -','C6 - Bb5 - Ab5 - G5 -','G5 - - - D5 - B4 -',
   'F5 - Ab5 - C6 - Ab5 -','G5 - Eb5 - C5 - Eb5 -','Ab5 - G5 - F5 - Eb5 -','D5 - - - B4 - . .']},
 {n:'ゴミすて場の ボス「ゴミバクーン」',bpm:132,lead:'pluck',hi:-12,hins:'reed',bass:'R . O . R . O R',drone:0,
  dr:'T . c T s . c c',dr2:'T+k c T c T+s c T+s c',
  ch:'Em Em C D Em Em C B Am Em C B',
  mel:['E5 - G5 E5 B4 - E5 -','G5 F#5 E5 - B4 - . .','C5 - E5 C5 G4 - C5 -','D5 E5 F#5 - A5 - . .','G5 - B5 G5 E5 - G5 -','F#5 E5 D5 - E5 - - -','C6 - B5 A5 G5 - E5 -','D#5 - F#5 - B5 - . .',
   'A5 - C6 - E6 - C6 A5','G5 - B5 - E5 - G5 -','C6 - B5 - A5 - G5 -','F#5 - D#5 - B4 - . .']},
];
// かみなり・あらし
function thunder(big){audio();if(!AC)return;const t=AC.currentTime;
 const mk=(dur,f0,f1,v,del)=>{const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();s.loop=true;f.type='lowpass';f.frequency.setValueAtTime(f0,t+del);f.frequency.exponentialRampToValueAtTime(f1,t+del+dur);g.gain.setValueAtTime(0,t+del);g.gain.linearRampToValueAtTime(v,t+del+.02);g.gain.exponentialRampToValueAtTime(.001,t+del+dur);s.connect(f);f.connect(g);g.connect(MG);s.start(t+del);s.stop(t+del+dur+.1)};
 if(big){mk(.25,6000,800,1.1,0);mk(2.8,900,60,1.2,.05);const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(70,t);o.frequency.exponentialRampToValueAtTime(30,t+1.2);g.gain.setValueAtTime(.9,t);g.gain.exponentialRampToValueAtTime(.001,t+1.4);o.connect(g);g.connect(MG);o.start(t);o.stop(t+1.5)}
 else{mk(.18,7000,1500,.9,0);mk(.12,5000,1200,.6,.22);mk(2.6,500,50,.9,.35);mk(1.8,300,40,.6,1.1)}}
let STORM=null;function storm(on){if(!AC)return;if(on&&!STORM){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();s.loop=true;f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=0;g.gain.linearRampToValueAtTime(.22,AC.currentTime+1);s.connect(f);f.connect(g);g.connect(MG);s.start();const w=AC.createOscillator(),wg=AC.createGain();w.frequency.value=.25;wg.gain.value=300;w.connect(wg);wg.connect(f.frequency);w.start();STORM={s,g,w}}
 if(!on&&STORM){const{s,g,w}=STORM;STORM=null;const t=AC.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+1.2);s.stop(t+1.3);w.stop(t+1.3)}}
let playing=-1,timer=null;
function mapTune(){return isNight()&&!['shelter','metro','ie'].includes(CUR)?3:MAPS[CUR].music}
function bgmTo(i){if(playing!==i)play(i)}
function play(i){
 audio();if(!AC)return;AC.resume&&AC.resume();
 if(timer){clearInterval(timer);timer=null}
 if(i===playing||i<0){playing=-1;return}
 playing=i;const tn=TUNES[i],st=60/tn.bpm/2;
 const bars=tn.mel.map(b=>b.split(' ')),chs=tn.ch.split(' '),bp=tn.bass.split(' ');
 let step=0,nt=AC.currentTime+.08;const total=bars.length*8;
 const note=(tok,t,len)=>{const ns=tok.split('/');const dd=len*st/ns.length;ns.forEach((q,j)=>{const n=midi(q),tt=t+(j?st/ns.length*j:0),dur=ns.length>1?st/ns.length*.95:len*st*.95;
   voice(tt,hz(n),dur,tn.lead,.13,{slide:ns.length===1&&len>2});voice(tt,hz(n+tn.hi),dur,tn.hins,.05)})};
 timer=setInterval(()=>{
  if(document.hidden)return;
  if(nt<AC.currentTime-.3)nt=AC.currentTime+.05;
  BGM_ON=1;try{while(nt<AC.currentTime+.35){
   const bar=Math.floor(step/8)%bars.length,pos=step%8,tok=bars[bar][pos],C=chordTones(chs[bar%chs.length]);
   if(tok!=='-'&&tok!=='.'){let len=1;while(pos+len<8&&bars[bar][pos+len]==='-')len++;note(tok,nt,len)}
   // ドローン（ひくい 音を のばす：根音と 5度）
   if(pos===0&&tn.drone){voice(nt,hz(C.r+12),8*st,'drone',.05);voice(nt,hz(C.r+19),8*st,'drone',.035)}
   if(pos===0&&!tn.drone){voice(nt,hz(C.t[1]+24),4*st,'string',.025);voice(nt,hz(C.t[2]+24),4*st,'string',.025)}
   const b=bp[pos];if(b!=='.')voice(nt,hz(b==='F'?C.r+7:b==='O'?C.r+12:C.r),st*.9,'bass',.24);
   const DP=(tn.dr2&&bar>=bars.length-4?tn.dr2:tn.dr).split(' ');
   const per=DP.length>8?2:1;for(let q=0;q<per;q++){const tok2=DP[pos*per+q];if(tok2&&tok2!=='.')tok2.split('+').forEach(d=>drum(nt+q*st/2,d))}
   if(tn.arp){const ar=[0,1,2,1,0,2,1,2][pos];voice(nt,hz(C.t[ar]+24),st*1.6,'pluck',.04)}
   if(tn.fire&&Math.random()<.5)drum(nt+Math.random()*st,'c');
   nt+=st;step=(step+1)%total;
  }}finally{BGM_ON=0}
 },90);
}
