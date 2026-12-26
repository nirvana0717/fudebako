// 8 おさいほう：p08.js 402,874 [うで 0〜1]  うで：輪を かく はやさ、はさみ・ハチを 見て やめるか
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3];
(async()=>{const b=h.boot(sz,{noPre:1});b.step(2);const T0=Date.now();await b.open(7);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g08_'+n);N.push('g08_'+n)};b.step(20);S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,over=0,log=[],life0=0;const go=n=>{b.fast(n);sec+=n/30},R=Math.random;
go(40);S('start');while(sec<900&&over<10){const g=b.g;
 if(d.mode==='lose'){go(40);S('lose');over++;log.push('×'+(d.st+1));b.up(0,0);b.step(1);b.tap(195,b.H*.5-110+164+27);go(2);if(d.mode!=='play'){log.push('NG');break}continue}
 if(d.mode==='fin'){go(20);S('fin'+d.st);go(10);continue}
 if(d.mode==='end'){go(50);S('end'+d.st);log.push('○'+(d.st+1)+' '+d.time.toFixed(0)+'秒 糸'+d.life);if(d.st===2)break;b.up(0,0);b.step(1);b.tap(195,b.H-236+127);go(3);if(d.mode!=='play'){log.push('NG');break}continue}
 const L=g.bugs.filter(q=>!q.dead&&!q.in&&q.k!=='bee'&&!q.out),bee=g.bugs.filter(q=>q.k==='bee'&&!q.out),sci=g.bugs.filter(q=>(q.k==='sci'||(q.k==='boss'&&d.st===1))&&!q.dead);if(!L.length){go(3);continue}
 const bs=L.find(q=>q.k==='boss'&&!q.hurt);const c=bs&&R()<.6?bs:L[R()*L.length|0],near=L.filter(q=>Math.hypot(q.x-c.x,q.y-c.y)<75);let x=0,y=0;for(const q of near){x+=q.x;y+=q.y}x/=near.length;y/=near.length;if(c===bs&&bs){x=bs.x;y=bs.y}const r=bs===c?76:62;
 if(R()<sk&&(bee.some(q=>Math.hypot(q.x-x,q.y-y)<r+12)||sci.some(q=>q!==c&&Math.abs(Math.hypot(q.x-x,q.y-y)-r)<34))){b.up(0,0);go(5);continue}
 const nn=Math.round(16+(1-sk)*22);b.up(0,0);go(Math.round(4+(1-sk)*14));b.down(x+r,y+44);go(7);for(let i=1;i<=nn*1.2;i++){if(d.mode!=='play')break;const a=i/nn*Math.PI*2;b.move(x+Math.cos(a)*r,y+44+Math.sin(a)*r);go(1);if(i===12)S(d.st+'w'+d.wave);if(d.life<life0&&d.mode==='play')S('hurt'+d.st);life0=d.life}go(4)}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')),'px',b.px()[1]);if(shots){b.step(2);const t0=Date.now();b.step(10);console.log('ms',(Date.now()-t0)/10);await h.sheet(N,'g08all',7,280)}})();
