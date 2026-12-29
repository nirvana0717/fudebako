// 重い 時の 音：コマが 時々 とぶ 中で 全部の 曲を 鳴らし、「おくれて いきなり 始まる 音」と「ためて 一度に 鳴った かたまり」を 数える。 node tools/oto_omoi.js [きろく]
const h=require('./h.js')(),ev=h.ev,c=h.c;ev("{const f=au.tone,g=au.noise;au.tone=function(o){__OT.ch=this.ch;return f.call(this,o)};au.noise=function(o){__OT.ch=this.ch;return g.call(this,o)}}".replace(/__OT/g,'globalThis.__o'.replace('globalThis.','')).replace(/^/,'globalThis.__o={ch:0};'));
Object.defineProperty(h.OT,'ch',{get:()=>ev('__o.ch')});
// おとの 出口は 0.011秒 先を もう 作って いる（iPhone の ひとまとめ 512こ くらい）。それより 前の 時こくは「おくれ」
const BUF=.0107,mode=[['かるい（60コマ）',i=>1/60],['重い（20コマ・時々 0.2〜0.35秒 とぶ）',i=>i%47===46?.2+.15*((i*7919)%100)/100:1/20],['とても 重い（時々 0.6秒 とぶ）',i=>i%61===60?.6:1/15]];
let bad=0;for(const[n,dt]of mode){let A=[0,0,0,0];const pr=[];for(const k of ev("Object.keys(SONG)")){ev("playSong('')");ev(`playSong('${k}')`);h.OT.L=[];let T=0;for(let i=0;T<60;i++){const d=dt(i);T+=d;c.__t=(c.__t||0)+d*1e3;ev('songL.update()')}
  const L=h.OT.L.slice(3);const late=L.filter(q=>q[1]<q[0]+BUF-1e-9);const g={};for(const q of late){g[q[0].toFixed(3)]=(g[q[0].toFixed(3)]||0)+1}const big=Object.values(g).filter(v=>v>=4).length;let gap=0,last=0;for(const q of L){if(last&&q[1]-last>1.2)gap++;last=Math.max(last,q[1])}A[0]+=L.length;A[1]+=late.length;A[2]+=big;A[3]+=gap;if(late.length)pr.push(k+late.length+'/'+big)}
 console.log(n,'音',A[0],'おくれて 始まった 音',A[1],'一度に かたまった 所',A[2],'1.2秒より 長い すきま',A[3],pr.join(' '));bad+=A[1]}
console.log(bad?'×だめ':'○','おくれ',bad);
