// めちゃくちゃに さわる・放っておく・音なし・画面の大きさが 変わる
const h=require('./h');const g=+process.argv[2],mode=process.argv[3];if(mode==='noaudio')h.noAudio=true;
let s=g*97+mode.length*13;const R=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const sz=mode==='wide'?[1200,800]:[390,740];const b=h.boot(sz);b.step(10);b.open(g);let ends=0,seen=new Set(),swaps=0;
try{const n=mode==='idle'?30*90:30*110;for(let i=0;i<n;i++){
 const c=b.g;if(!c.dbg){swaps++;b.open(g);continue}seen.add(c.dbg.mode);if(c.dbg.mode==='end'&&!b.e){b.e=1;ends++}
 if(mode==='idle'){if(i===40)b.tap(195,400,1)}
 else if(R()<.35){const x=R()*390,y=55+R()*(b.H-55);b.down(x,y);for(let k=0;k<4;k++){b.move(x+(R()-.5)*160,y+(R()-.5)*160);b.fast(1)}b.up(x,y);if(b.ev('!!fadeTo')){b.step(20);b.e=0;swaps++}}
 if(mode==='resize'&&i%200===100){b.ev(`window.innerHeight=${560+(R()*300|0)}`);for(const f of b.L.wresize)f()}
 b.fast(1);if(i%23===0)b.step(1)}
console.log(g+1,mode,'ok ends',ends,'swaps',swaps,[...seen].join(','),'notes',b.audio.notes)}catch(e){console.log(g+1,mode,'ERR',e.stack.split('\n').slice(0,3).join(' | '))}
