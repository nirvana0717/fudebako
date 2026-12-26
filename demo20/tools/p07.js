const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0';
(async()=>{const b=h.boot(sz);b.step(2);await b.open(6);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g07_'+n);N.push('g07_'+n)};b.step(20);S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,a=0;
while(d.mode!=='end'&&sec<90){const i=d.i;if(d.ph==='act'){if(i===0){if(d.pt>.6)S('0a');if(d.pt>1.6)S('0b');if(d.pt>3.4)S('0c')}
 if(i===1&&d.pt>.7){S('1a');b.down(100,400);for(let k=0;k<6;k++){b.move(100+k*22,400);b.step(1)}b.up(230,400)}
 if(i===2&&d.pt>.6){b.down(200,400);b.up(200,400);if(d.n===6)S('2a');b.step(2)}
 if(i===3){const q=d.balls.find(q=>!q.hit&&!q.gone);if(q&&q.t>.5*q.T)S('3a');if(q&&q.t/q.T>.97){b.down(200,400);b.up(200,400);b.step(3);S('3b')}}
 if(i===4&&d.pt>.6){if(!a)b.down(260,400);a+=.55;b.move(195+Math.cos(a)*65,400+Math.sin(a)*65);if(d.spin>9)S('4a');if(d.spin>24)S('4b')}
 if(i===5&&d.pt>.7&&!d.shot){b.up(0,0);b.down(200,450);for(let k=0;k<8;k++){b.move(200-k*6,450+k*10);b.step(1)}S('5a');b.up(140,530);b.step(8);S('5b')}
 if(i===6){if(d.pt>1)S("6a");if(d.pt>2.3)S("6m");if(d.pt>4)S('6b')}}
 if(d.ph==='hit'&&d.pt>.42)S(i+'hit');b.step(1);sec+=1/30}
console.log('end',sec.toFixed(1),'score',d.score.join(''),'errs',b.w.errs);b.step(50);S('end');if(shots)await h.sheet(N,'g07all',6,330)})();
