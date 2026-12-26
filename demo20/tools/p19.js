// 19 ネオン：p19.js 402,874 [うで 0〜1] [絵]  うで：フリッパーを あげる 早さと、見のがし
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3]||!!process.argv[4];
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(18);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g19_'+n);N.push('g19_'+n)};b.fast(45);S('title');const d=b.g.dbg;b.tap(200,430);let sec=0,over=0,log=[],ls=0;const on=[0,0],H=b.H;
while(d.mode!=='end'&&sec<900&&over<12){if(d.st!==ls){log.push(`○${ls+1}:${d.gt.toFixed(0)}s-${d.lost}`);ls=d.st}
 if(d.mode==='lose'){for(const i of[0,1])if(on[i]){b.up(i?300:90,600,i+1);on[i]=0}b.fast(50);sec+=1.7;S('lose');over++;log.push(`×${d.st+1}(${d.boss?'B'+d.boss.hp:d.lit})`);b.up(0,0);b.step(1);b.tap(195,H*.36+100+27);b.fast(2);if(d.mode==='lose'){log.push('NG');break}continue}
 const m=d.balls.find(q=>q.main);if(m){for(const i of[0,1]){const s=i?1:-1;const near=d.balls.some(q=>q.y>5.7&&q.y<7.4&&q.x*s>-.15&&q.x*s<2.3&&q.vy>-4);if(near&&!on[i]&&Math.random()<.08+.62*sk){b.down(i?300:90,600,i+1);on[i]=1+sec}else if(on[i]&&sec-on[i]+1>.22){b.up(i?300:90,600,i+1);on[i]=0}}}
 if(d.lit>=3)S('p3'+d.st);if(d.st===1&&d.GH.length&&d.GH[0].t>1.5)S('gh');if(d.mode==='clear'&&d.mt>.6)S('clear');if(d.boss&&d.boss.t>1.6)S('boss');if(d.boss&&d.boss.hp<4)S('boss2');if(d.mode==='fever'){if(d.mt>.4)S('f1')}if(d.saves&&!seen.paw&&m&&m.y>6&&m.vy<-15)S('paw');
 b.fast(1);sec+=1/30}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'gt',d.gt.toFixed(1),'lost',d.lost,'score',d.score,'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.fast(90);S('end');if(shots)await h.sheet(N,'g19all'+(process.argv[4]||''),7,260)})();
