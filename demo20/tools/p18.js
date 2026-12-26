// 18 きょうりゅうあらい：p18.js 402,874 [うで 0〜1] [絵]  うで：指の 早さ、よごれた 所を ねらえるか、気づく 早さ
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3]||!!process.argv[4];
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(17);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g18_'+n);N.push('g18_'+n)};b.fast(45);S('title');const d=b.g.dbg;b.tap(200,430);let sec=0,on=0,k=0,fx=195,fy=430,tx=195,ty=430,over=0,log=[],ls=0,md=1,T=0;const H=b.H,sp=5+15*sk;
while(d.mode!=='end'&&sec<500&&over<10){k++;if(d.st!==ls){log.push(`○${ls+1}:${d.sum.toFixed(2)}`);ls=d.st}
 if(d.mode==='lose'){b.up(0,0);on=0;b.fast(50);sec+=1.7;S('lose');over++;log.push(`×${d.st+1}(${d.prog.toFixed(2)})`);b.step(1);b.tap(195,H-250+68+27);b.fast(2);if(d.mode==='lose'){log.push('NG');break}continue}
 if(d.mode==='drop'&&d.mt>1)S('drop'+d.st);if(d.mode==='wash'){if(!on){b.down(fx,fy);on=1}
 tx=195+Math.sin(k*(.12+.1*sk))*112;ty=H*.5+Math.cos(k*.047)*(d.st<2?95:150);
 const see=Math.random()<.02+.2*sk;if(see)T=1;if(!d.MD.length&&!d.FL.length)T=0;if(T&&d.MD.length&&d.MD[0].t>.3){tx=d.MD[0].x;ty=d.MD[0].y}else if(T&&d.FL.length&&d.FL[0].t>.3){tx=d.FL[0].x;ty=d.FL[0].y}
 const D=Math.hypot(tx-fx,ty-fy),m=Math.min(1,sp/(D||1));fx+=(tx-fx)*m;fy+=(ty-fy)*m;b.move(fx,fy);if(d.prog>.5)S('w'+d.st+'b');if(d.MD.length>5&&d.MD[5].t>.2)S('mud');if(d.FL.length>2&&d.FL[2].t>.8)S('fly')}else if(on){b.up(fx,fy);on=0}
 if(d.mode==='rinse'&&d.mt>.7)S('rinse');if(d.mode==='shine'&&d.mt>1)S('sh'+d.st);
 b.fast(1);sec+=1/30}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'wash',d.total.toFixed(1),'sum',d.sum.toFixed(2),'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.fast(60);S('end');if(shots)await h.sheet(N,'g18all'+(process.argv[4]||''),8,240)})();
