// めちゃくちゃに さわる・放っておく・音なし・画面の大きさが 変わる： fz.js 番号 rand|idle|noaudio|resize|wide
const h=require('./h');const g=+process.argv[2],mode=process.argv[3];
let s=g*97+mode.length*13;const R=()=>(s=(s*1664525+1013904223)>>>0)/4294967296;
const sz=mode==='wide'?[1200,800]:[402,874];const b=h.boot(sz,{gl:sz,noAudio:mode==='noaudio'});b.step(5);b.open(g);let ends=0,seen=new Set(),was='';
try{const n=mode==='idle'?30*100:30*110;for(let i=0;i<n;i++){
 const c=b.g;if(!c.dbg){b.open(g);continue}const m=c.dbg.mode;seen.add(m+(c.dbg.i??c.dbg.st??c.dbg.wave??''));if(m==='end'&&was!=='end')ends++;was=m;
 for(const k of['x','z','S','vx','vz','time'])if(typeof c.dbg[k]==='number'&&!Number.isFinite(c.dbg[k]))throw new Error('NaN '+k);
 if(mode==='idle'){if(i===40)b.tap(195,400,1)}
 else if(R()<.35){const x=R()*390,y=55+R()*(b.H-55);b.down(x,y);for(let k=0;k<4;k++){b.move(x+(R()-.5)*200,y+(R()-.5)*200);b.fast(1)}b.up(x,y);if(b.ev('!!fadeTo'))b.step(12)}
 if(mode==='resize'&&i%200===100){b.ev(`window.innerHeight=${560+(R()*300|0)}`);for(const f of b.L.wresize)f()}
 b.fast(1);if(i%60===0)b.step(1)}
console.log(g+1,mode,'ok ends',ends,[...seen].join(','),'errs',b.w.errs)}catch(e){console.log(g+1,mode,'ERR',e.stack.split('\n').slice(0,4).join(' | '))}
