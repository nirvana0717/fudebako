// 「20この ゲームばこ」の 共通の 入れ物：画面の大きさ、指、音、立体の だい、読みこみ、あとかたづけ、入り口。
// 絵・遊び・曲は それぞれの games/01〜20.js に ある（ここには 入れない）。
// ゲームは DEFS[番号]=()=>def の 形。はじめる たびに よび直して、やめたら まるごと 捨てる（名前が ぶつからない・前の 物が のこらない）。
'use strict';
const DEFS=[];
const TAU=Math.PI*2;
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
const eOut=t=>1-Math.pow(1-clamp(t),3), eBack=t=>{t=clamp(t)-1;return 1+2.7*t*t*t+1.7*t*t}, eIn=t=>{t=clamp(t);return t*t*t};
const eElas=t=>t<=0?0:t>=1?1:Math.pow(2,-9*t)*Math.sin((t*9-.75)*TAU/3)+1;
const hyp=Math.hypot, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), pick=a=>a[Math.random()*a.length|0];
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mixc=(a,b,t)=>`rgb(${a[0]+(b[0]-a[0])*t|0},${a[1]+(b[1]-a[1])*t|0},${a[2]+(b[2]-a[2])*t|0})`;
const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const angd=(a,b)=>{let d=(b-a)%TAU;return d>Math.PI?d-TAU:d<-Math.PI?d+TAU:d};
const rr=(g,x,y,w,h,r)=>{r=Math.max(0,Math.min(r,w/2,h/2));g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
const circ=(g,x,y,r)=>{g.beginPath();g.arc(x,y,Math.max(0,r),0,TAU)};
const ell=(g,x,y,a,b,rot=0)=>{g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b),rot,0,TAU)};
const poly=(g,p,close=1)=>{g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));if(close)g.closePath()};
const text=(g,s,x,y,size,font,col,al='center',base='middle')=>{g.font=`${size}px ${font}`;g.textAlign=al;g.textBaseline=base;g.fillStyle=col;g.fillText(s,x,y)};
const lines=(g,s,x,y,size,lh,font,col,al='center')=>s.split('\n').forEach((l,i)=>text(g,l,x,y+i*lh,size,font,col,al));
// ふちどりの 字
const otext=(g,s,x,y,size,font,col,line,lw,al='center')=>{g.font=`${size}px ${font}`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=lw;g.strokeStyle=line;g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)};

const cv=document.getElementById('cv'), glcv=document.getElementById('gl'), G=cv.getContext('2d');
const view={W:390,H:780,s:1,ox:0,oy:0,dpr:1,q:1};
let slow=16,slowN=0;
// ゲームが 作った 絵の 下じきは ぜんぶ おぼえておき、やめた時に 小さくして 返す（iPhone は これを しないと たまる）
let made=[];
const mkCanvas=(w,h)=>{const c=document.createElement('canvas');made.push(c);c.width=Math.max(1,Math.ceil(w));c.height=Math.max(1,Math.ceil(h));return c};
const dropCanvases=()=>{for(const c of made)c.width=c.height=1;made=[]};
// あとで 鳴らす 物など。ゲームを やめたら 動かない
let turn=0;const later=(f,ms)=>{const n=turn;setTimeout(()=>{if(n===turn)f()},ms)};
// 先に かいておく 絵（k倍の 細かさ）
const sprite=(w,h,draw,k=2)=>{const c=mkCanvas(w*k,h*k),g=c.getContext('2d');g.scale(k,k);draw(g,w,h);c.lw=w;c.lh=h;return c};
function resize(){
  const iw=window.innerWidth,ih=window.innerHeight,d=Math.min(window.devicePixelRatio||1,2)*view.q,oH=view.H;
  view.s=Math.min(iw/390,ih/600);view.H=Math.min(880,Math.round(ih/view.s));view.ox=(iw-390*view.s)/2;view.oy=(ih-view.H*view.s)/2;view.dpr=d;
  cv.width=Math.round(iw*d);cv.height=Math.round(ih*d);cv.style.width=iw+'px';cv.style.height=ih+'px';
  if(stage.r&&stage.on)stage.size();
  if(cur&&cur.resize&&oH!==view.H)cur.resize(view.H);
}

/* ---------- 立体の だい（WebGL）。使う ゲームだけ ---------- */
const stage={r:null,bad:false,on:false,
  init(){if(this.r||this.bad)return !!this.r;try{this.watch();const r=this.r=new THREE.WebGLRenderer({canvas:glcv,antialias:true,powerPreference:'high-performance'});r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.NoToneMapping;this.size();return true}catch(e){this.bad=true;this.r=null;return false}},
  // 使っていない 間は 画面の 分の メモリーを 返す
  rest(){if(!this.r)return;this.r.setAnimationLoop&&this.r.setAnimationLoop(null);this.r.renderLists.dispose();this.r.setPixelRatio(1);this.r.setSize(1,1,false)},
  size(){const w=390*view.s,h=view.H*view.s;this.r.setPixelRatio(view.dpr);this.r.setSize(w,h,false);glcv.style.width=w+'px';glcv.style.height=h+'px';glcv.style.left=view.ox+'px';glcv.style.top=view.oy+'px'},
  // かたづけ：GPU に のせた 物（形・絵・色ぬり・かげ）は のせた 時に ぜんぶ おぼえて、やめる 時に ぜんぶ 返す
  held:new Set(),
  watch(){const p=THREE.EventDispatcher.prototype,add=p.addEventListener,h=this.held;p.addEventListener=function(n,f){if(n==='dispose')h.add(this);return add.call(this,n,f)}},
  free(){for(const o of[...this.held])o.dispose&&o.dispose();this.held.clear()}
};

/* ---------- 音の 部品 ---------- */
const au={ctx:null,bus:null,beds:new Set(),
  init(){
    if(this.ctx){if(this.ctx.state!=='running')this.ctx.resume&&this.ctx.resume();return}
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    try{const c=this.ctx=new C();this.master=c.createGain();this.master.gain.value=.8;
      const k=c.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;this.master.connect(k);k.connect(c.destination);
      const n=c.sampleRate|0,b=this.nb=c.createBuffer(1,n,n),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
      const L=(c.sampleRate*2.2)|0,ir=c.createBuffer(2,L,c.sampleRate);for(let ch=0;ch<2;ch++){const q=ir.getChannelData(ch);for(let i=0;i<L;i++)q[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.8)}
      this.rev=c.createConvolver();this.rev.buffer=ir;const rg=c.createGain();rg.gain.value=.5;this.rev.connect(rg);rg.connect(this.master);
      this.newBus();c.resume&&c.resume();
    }catch(e){this.ctx=null}
  },
  newBus(){const c=this.ctx;if(!c)return;for(const s of this.beds)try{s.stop(c.currentTime+.5)}catch(e){}this.beds.clear();if(this.bus){const o=this.bus,s=this.send;o.gain.cancelScheduledValues(c.currentTime);o.gain.setTargetAtTime(0,c.currentTime,.06);s.gain.setTargetAtTime(0,c.currentTime,.06);setTimeout(()=>{o.disconnect();s.disconnect()},700)}
    this.bus=c.createGain();this.bus.connect(this.master);this.send=c.createGain();this.send.connect(this.rev)},
  get now(){return this.ctx&&this.ctx.state==='running'?this.ctx.currentTime:0},
  out(node,rev,pan){const c=this.ctx;let o=node;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.value=clamp(pan,-1,1);node.connect(p);o=p}o.connect(this.bus);if(rev){const s=c.createGain();s.gain.value=rev;o.connect(s);s.connect(this.send)}},
  // 高さのある音。type, f(Hz), t(時こく), d(長さ), v(大きさ), a(立ち上がり), r(消え方), to(すべる先), lp(ローパス), vib, rev, pan, fm(ゆらす音)
  tone(o){const c=this.ctx;if(!c||c.state!=='running')return;const t=Math.max(o.t||0,c.currentTime),d=o.d||.2,a=o.a||.005,r=o.r===undefined?d*.6:o.r,v=o.v===undefined?.2:o.v;
    const s=c.createOscillator(),g=c.createGain();s.type=o.type||'sine';s.frequency.setValueAtTime(Math.max(1,o.f),t);if(o.to)s.frequency.exponentialRampToValueAtTime(Math.max(1,o.to),t+(o.sl||d));if(o.det)s.detune.value=o.det;
    if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vr||5.5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(o.vib,t+Math.min(.4,d*.6));l.connect(lg);lg.connect(s.frequency);l.start(t);l.stop(t+d+r)}
    if(o.fm){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.f*(o.fr||2);lg.gain.setValueAtTime(o.fm*o.f,t);lg.gain.exponentialRampToValueAtTime(.01,t+(o.fd||d));l.connect(lg);lg.connect(s.frequency);l.start(t);l.stop(t+d+r)}
    g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.pl)g.gain.exponentialRampToValueAtTime(Math.max(.0001,v*.001),t+d+r);else{g.gain.setValueAtTime(v,t+Math.max(a,d));g.gain.linearRampToValueAtTime(0.0001,t+Math.max(a,d)+r)}
    let n=s;if(o.lp){const f=c.createBiquadFilter();f.type=o.ft||'lowpass';f.frequency.setValueAtTime(o.lp,t);if(o.lpt)f.frequency.exponentialRampToValueAtTime(o.lpt,t+d);f.Q.value=o.q||1;s.connect(f);n=f}
    n.connect(g);this.out(g,o.rev,o.pan);s.start(t);s.stop(t+Math.max(a,d)+r+.05)},
  noise(o){const c=this.ctx;if(!c||c.state!=='running')return;const t=Math.max(o.t||0,c.currentTime),d=o.d||.1,v=o.v===undefined?.2:o.v,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();
    s.buffer=this.nb;s.loop=true;f.type=o.ft||'bandpass';f.frequency.setValueAtTime(o.f||2000,t);if(o.to)f.frequency.exponentialRampToValueAtTime(o.to,t+d);f.Q.value=o.q||1;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+(o.a||.002));g.gain.exponentialRampToValueAtTime(.0005,t+Math.max(d,(o.a||.002)+.01));s.connect(f);f.connect(g);this.out(g,o.rev,o.pan);s.start(t,Math.random()*.9);s.stop(t+d+.03)},
  // ずっと鳴る 風の 音など
  bed(o){const c=this.ctx;if(!c||c.state!=='running')return null;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=this.nb;s.loop=true;f.type=o.ft||'lowpass';f.frequency.value=o.f||800;f.Q.value=o.q||.7;g.gain.value=0;g.gain.setTargetAtTime(o.v||.05,c.currentTime,.8);s.connect(f);f.connect(g);g.connect(this.bus);s.start();this.beds.add(s);return{set(v,fr){g.gain.setTargetAtTime(v,c.currentTime,.12);if(fr)f.frequency.setTargetAtTime(fr,c.currentTime,.12)},stop(){au.beds.delete(s);try{s.stop()}catch(e){}}}},
  // 曲：1ステップごとに fn(step, 時こく) を よぶ。update を 毎フレーム よぶ。
  loop(stepSec,fn,at=0){let n=0,next=at,on=true;const sp=()=>typeof stepSec==='function'?stepSec(n):stepSec;return{update(){if(!on||!au.now)return;if(!next)next=au.now+.08;while(next<au.now-.12){next+=sp();n++}while(next<au.now+.18){fn(n,next);n++;next+=sp()}},stop(){on=false},get step(){return n}}}
};
const mtof=m=>440*Math.pow(2,(m-69)/12);

/* ---------- 読みこみ（えらばれた 物だけ。入り口に いる 間に のこりも 先に とっておく） ---------- */
const got={};
const script=src=>got[src]=got[src]||new Promise((ok,ng)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{delete got[src];s.remove();ng(new Error(src))};document.head.appendChild(s)});
const font=f=>got[f]=got[f]||Promise.race([document.fonts.load('20px '+f,'あ').catch(()=>{delete got[f]}),new Promise(r=>setTimeout(r,5000))]);
const load=async i=>{const d=LIST[i];await Promise.all([script(`games/${String(i+1).padStart(2,'0')}.js`),d.gl&&script('three.min.js'),...d.f.map(font)]);if(!DEFS[i+1])throw new Error('no game')};
async function preload(){for(let i=0;i<LIST.length;i++){while(curI>=0||fadeTo)await new Promise(r=>setTimeout(r,500));try{await load(i)}catch(e){}}}

/* ---------- 画面の 切りかえ ---------- */
const INK='#23203f',BOX='#ffc526';
let cur=null,curDef=null,curI=-1,last=0,fade=1,fadeTo=null;
// 端末に のこす 物：rec[id]={v:作りの 番号, s:星（1〜3、0は 星なし）, g:とちゅうの きろく}
let rec={};const KEY='demo20-clear';
try{rec=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
const recOf=i=>{const d=LIST[i],r=rec[d.id];return r&&r.v===(d.v||1)?r:null};
const cleared=i=>{const r=recOf(i);return r&&r.s!==undefined?r.s+1:0};   // 0=まだ, 1=クリア, 2〜4=星1〜3
const put=o=>{const d=LIST[curI];rec[d.id]=Object.assign({},recOf(curI),{v:d.v||1},o);try{localStorage.setItem(KEY,JSON.stringify(rec))}catch(e){}};
const shell={
  open(i){if(fadeTo)return;const f=fadeTo={i,t:0,ok:i<0,ng:false};if(i>=0)load(i).then(()=>f.ok=true,()=>f.ng=true)},
  // クリア。星は 前より いい時だけ かえる。とちゅうの きろくは けす
  finish(s=0){const r=recOf(curI);put({s:Math.max(s,r&&r.s||0),g:null})},
  // とちゅうの きろく（ゲームごとの {st:面, …}）。つぎに 開いた時に つづきから
  save(o){put({g:o})},
  load(){const r=recOf(curI);return r&&r.g||null},
  next(){shell.open(curI<LIST.length-1?curI+1:-1)},
  again(){shell.open(curI)},
  menu(){shell.open(-1)}
};
// 前の ゲームを ぜんぶ かたづけてから 次を 作る
function swap(i){
  turn++;
  try{if(cur&&cur.stop)cur.stop()}catch(e){console.error(e)}
  if(stage.r)stage.free();
  au.newBus();cur=null;curDef=null;dropCanvases();
  const gl=i>=0&&!!LIST[i].gl;stage.on=false;
  if(!gl)stage.rest();
  // 絵の 細かさは ゲームごとに はかり直す
  slow=16;slowN=0;if(view.q!==1){view.q=1;resize()}
  curI=i;quitP=false;
  if(i<0)cur=makeMenu();
  else{curDef=DEFS[i+1]();if(gl&&!stage.init())cur=noGL();else{if(gl){stage.on=true;stage.size()}try{cur=curDef.create(view.H)}catch(e){console.error(e);return swap(-1)}}}
  glcv.style.display=stage.on?'block':'none';
  document.body.style.background=curDef?curDef.bg:BOX;last=0;
}
// 立体が 出せない 時
const noGL=()=>({update(){},draw(g,H){g.fillStyle='#222';g.fillRect(0,0,390,H);lines(g,'この画面では 立体の絵が\n出せないみたいです。\nほかの ゲームを ためしてね',195,H/2-40,18,30,'sans-serif','#fff')},up(){shell.menu()}});
// おわりの 画面の ボタン（色と 字は ゲームごと）
function endButtons(st){ // st:{font,fg,bg,ac,acfg,r,line,lw}
  const bs=[{s:'つぎの ゲーム',f:shell.next},{s:'もういちど',f:shell.again},{s:'えらぶ',f:shell.menu}];
  if(curI===LIST.length-1){bs[0]={s:'さいしょへ もどる',f:shell.menu};bs.pop()}
  return buttons(st,bs);
}
// しっぱいした 時の ボタン：その面を もういちど
const retryButtons=(st,again)=>buttons(st,[{s:'もういちど',f:again},{s:'えらぶ',f:shell.menu}]);
function buttons(st,bs){
  bs[0].main=1;
  const lay=y=>{const two=bs.slice(1),w=two.length>1?139:290;bs[0].b=[50,y,290,54];two.forEach((b,i)=>b.b=[50+i*151,y+64,w,46])};
  return{draw(g,y,a=1){lay(y);g.save();g.globalAlpha*=a;for(const b of bs){const[x,yy,w,h]=b.b;if(st.shape)st.shape(g,x,yy,w,h,b.main);else{rr(g,x,yy,w,h,st.r===undefined?14:st.r);g.fillStyle=b.main?st.ac:st.bg;g.fill();if(st.line){g.lineWidth=st.lw||2;g.strokeStyle=st.line;g.stroke()}}text(g,b.s,x+w/2,yy+h/2+1,(b.main?20:16)*(st.k||1),st.font,b.main?st.acfg:st.fg)}g.restore()},
    hit(x,y){for(const b of bs)if(b.b&&x>b.b[0]&&x<b.b[0]+b.b[2]&&y>b.b[1]&&y<b.b[1]+b.b[3]){b.f();return true}return false}};
}

/* ---------- 入り口：20この しきりの ある はこ ---------- */
const pics=new Image();pics.src='pics.webp';               // 1まいに 5×4こ ならべた 絵（tools/pics.js で 作る）
const PW=264,PH=356;
// 絵を x,y,w,h に はみ出さず 切りぬいて かく
function pic(g,i,x,y,w,h){if(!pics.complete||!pics.naturalWidth)return;const a=Math.min(PH,PW*h/w),b=a*w/h;g.drawImage(pics,(i%5)*PW+(PW-b)/2,(i/5|0)*PH+(PH-a)*(LIST[i].cy===undefined?.42:LIST[i].cy),b,a,x,y,w,h)}
const star=(g,x,y,r,c)=>{poly(g,Array.from({length:10},(_,i)=>{const a=i*TAU/10-TAU/4,q=i%2?r*.48:r;return[x+Math.cos(a)*q,y+Math.sin(a)*q]}));g.fillStyle=c;g.fill()};
const fit=(g,s,x,y,size,max,font,col)=>{g.font=`${size}px ${font}`;const w=g.measureText(s).width;text(g,s,x,y,w>max?size*max/w:size,font,col)};
function makeMenu(){
  let t=0,press=-1;
  const X0=13,CW=94,PWD=82,TOP=64;
  const row=()=>(view.H-TOP-16)/5;
  const box=i=>{const h=row();return[X0+(i%4)*CW,TOP+(i/4|0)*h,PWD,h-44]};
  const at=(x,y)=>{const i=Math.floor((x-X0+6)/CW)+4*Math.floor((y-TOP+4)/row());return x>X0-6&&x<X0-6+CW*4&&y>TOP-4&&i>=0&&i<20?i:-1};
  return{
    update(dt){t+=dt},
    draw(g,H){
      g.fillStyle=BOX;g.fillRect(0,0,390,H);
      text(g,'20この ゲームばこ',14,35,25,'Pop',INK,'left');
      const n=LIST.filter((d,i)=>cleared(i)).length;
      if(n)text(g,n===20?'ぜんぶ クリア！':`クリア ${n}こ`,376,37,14,'Pop',INK,'right');
      LIST.forEach((d,i)=>{const[x,y,w,h]=box(i),on=press===i,a=eOut((t-.018*i)*3.2);
        // しきりの くぼみ
        rr(g,x-3,y-3,w+6,h+6,13);g.fillStyle=INK;g.fill();
        g.save();rr(g,x,y,w,h,10);g.clip();g.translate(0,(1-a)*h+(on?3:0));pic(g,i,x,y,w,h);if(on){g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,y-4,w,h+4)}g.restore();
        const c=cleared(i);if(c){ // クリアの リボンと 星
          g.save();rr(g,x,y,w,h,10);g.clip();g.fillStyle='#e8352e';g.fillRect(x,y+h-17,w,17);g.restore();
          if(c>1)for(let k=0;k<3;k++)star(g,x+w/2+(k-1)*18,y+h-8.5,7,k<c-1?BOX:'rgba(0,0,0,.28)');else text(g,'クリア',x+w/2,y+h-8,11.5,'Pop','#fff')}
        const nm=d.m||d.n,one=nm.length===1;nm.forEach((s,k)=>fit(g,s,x+w/2,y+h+(one?18:13)+k*15,12.5,CW-3,'Pop',INK))});
    },
    down(x,y){press=at(x,y)},
    move(x,y){if(press>=0&&at(x,y)!==press)press=-1},
    up(){if(press>=0)shell.open(press);press=-1}
  };
}
// ゲームを とりだす 時の カード（幕の 上に かく）
function card(g,f,H){
  const d=LIST[f.i],k=eBack(f.t*3.4),y=H/2-40;
  if(f.ng){lines(g,'よみこめませんでした。\nでんぱの いい 所で ためしてね。\nさわると もどるよ',195,H/2-32,19,34,'Pop','#fff');return}
  if(k<=0)return;
  g.save();g.translate(195,y);g.scale(k,k);rr(g,-104,-139,208,278,22);g.fillStyle=BOX;g.fill();rr(g,-96,-131,192,262,16);g.clip();pic(g,f.i,-96,-131,192,262);g.restore();
  d.n.forEach((s,j)=>fit(g,s,195,y+176+j*36,30,350,'Pop','#fff'));
  const sv=recOf(f.i),st=sv&&sv.g&&sv.g.st;if(st>0){rr(g,195-88,y-190,176,34,17);g.fillStyle='#fff';g.fill();text(g,`ステージ ${st+1}から`,195,y-172,17,'Pop',INK)}
  if(f.t>1.2&&!f.ok)text(g,'よみこみ中'+'・'.repeat(1+(f.t*3|0)%3),195,y+254,16,'Pop',BOX);
}

/* ---------- 毎フレーム ---------- */
let quitP=false;
function frame(now){
  requestAnimationFrame(frame);
  let dt=last?Math.min(.05,(now-last)/1000):.016;
  // 重い スマホでは 絵の 細かさを 少し 下げる
  if(last&&now-last<200){slow=slow*.97+(now-last)*.03;if(slow>25&&view.q>.6&&++slowN>50){view.q*=.8;slowN=0;slow=16;resize()}}
  last=now;
  if(fadeTo){const f=fadeTo;fade=Math.min(1.15,fade+dt*4.5);f.t+=dt;if(fade>=1.15&&f.ok&&(f.i<0||f.t>.75)){fadeTo=null;swap(f.i)}}else if(fade>0)fade=Math.max(0,fade-dt*3);
  if(!cur)return;
  if(!(fadeTo&&fade>=1))cur.update(dt); // 幕が しまったら 前の ゲームは 止める
  const k=view.dpr*view.s;G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.globalCompositeOperation='source-over';
  if(stage.on&&cur.scene){G.clearRect(0,0,cv.width,cv.height);cur.pre&&cur.pre();stage.r.render(cur.scene,cur.camera)}
  else{G.fillStyle=curDef?curDef.bg:BOX;G.fillRect(0,0,cv.width,cv.height)}
  G.setTransform(k,0,0,k,view.ox*view.dpr,view.oy*view.dpr);
  G.save();G.beginPath();G.rect(0,0,390,view.H);G.clip();cur.draw(G,view.H);G.restore();
  if(curDef){const q=curDef.quit||{};G.globalAlpha=quitP?1:.85;circ(G,26,26,16);G.fillStyle=q.bg||'rgba(0,0,0,.35)';G.fill();G.strokeStyle=q.fg||'#fff';G.lineWidth=2.6;G.lineCap='round';G.beginPath();G.moveTo(20.5,20.5);G.lineTo(31.5,31.5);G.moveTo(31.5,20.5);G.lineTo(20.5,31.5);G.stroke();G.globalAlpha=1}
  if(fade>0){G.setTransform(1,0,0,1,0,0);G.globalAlpha=clamp(fade);G.fillStyle=INK;G.fillRect(0,0,cv.width,cv.height);if(fadeTo&&fadeTo.i>=0){G.setTransform(k,0,0,k,view.ox*view.dpr,view.oy*view.dpr);card(G,fadeTo,view.H)}G.globalAlpha=1}
}
let pid=null;
const pos=e=>[(e.clientX-view.ox)/view.s,(e.clientY-view.oy)/view.s];
cv.addEventListener('pointerdown',e=>{if(e.preventDefault)e.preventDefault();au.init();if(fadeTo&&fadeTo.ng){fadeTo=null;swap(-1);return}if(pid!==null&&cur&&cur.multi&&!fadeTo&&!quitP){const[x,y]=pos(e);cur.down&&cur.down(x,y,e.pointerId);return}if(pid!==null||fadeTo||!cur)return;pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(_){}const[x,y]=pos(e);if(curDef&&x<52&&y<52){quitP=true;return}cur.down&&cur.down(x,y,pid)});
cv.addEventListener('pointermove',e=>{if(e.pointerId!==pid||!cur||quitP)return;const[x,y]=pos(e);cur.move&&cur.move(x,y)});
const upf=e=>{if(e.pointerId!==pid){if(cur&&cur.multi&&cur.up){const[x,y]=pos(e);cur.up(x,y,e.pointerId)}return}pid=null;au.init();const[x,y]=pos(e);if(quitP){quitP=false;if(x<70&&y<70)shell.menu();return}if(cur&&!fadeTo)cur.up&&cur.up(x,y,e.pointerId)};
cv.addEventListener('pointerup',upf);cv.addEventListener('pointercancel',upf);
for(const n of['touchstart','touchmove','gesturestart','contextmenu'])document.addEventListener(n,e=>{if(e.cancelable!==false)e.preventDefault()},{passive:false});
document.addEventListener('touchend',()=>au.init());
document.addEventListener('visibilitychange',()=>{last=0;if(!au.ctx)return;if(document.hidden)au.ctx.suspend&&au.ctx.suspend();else au.ctx.resume&&au.ctx.resume()});
window.addEventListener('resize',resize);
function boot(){resize();swap(-1);fade=1;requestAnimationFrame(frame);setTimeout(preload,1500)}
