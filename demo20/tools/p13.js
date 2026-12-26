const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(12);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g13_'+n);N.push('g13_'+n)};b.fast(30);S('title');b.tap(200,300);const d=b.g.dbg;let sec=0,on=0,k=0,cx=200,cy=600;
while(d.mode!=='end'&&sec<140){k++;if(d.mode==='intro'&&d.mt>1.2)S('in'+d.no);
 if(d.mode==='rub'){if(on!==1){b.down(200,600);on=1}b.move(200,600+(k%2?60:-60));if(d.rub>.6)S('rub'+d.no)}
 else if(d.mode==='run'){if(on===1){b.up(0,0);on=0}if(!on){cx=200;cy=600;b.down(cx,cy);on=2}const[x,y]=d.tpos();cx+=(x-d.tip.x)*.18;cy+=(y-d.tip.y)*.18;b.move(cx,cy);if(d.z<12)S('run'+d.no);if(d.z<2)S('near'+d.no+d.balls);if(d.z<1.35&&d.slow<.6){b.up(cx,cy);on=0;S('imp'+d.no)}}
 if(d.mode==='hit'){if(d.mt>.12)S('hitA'+d.no);if(d.mt>.8)S('hitB'+d.no)}
 b.fast(1);sec+=1/30}
console.log('end',sec.toFixed(1),'perf',d.perf,'pass',d.passes,'errs',b.w.errs);b.fast(45);S('end');const T=Date.now();b.step(10);console.log('ms/frame',(Date.now()-T)/10);if(shots)await h.sheet(N,'g13all',7,285)})();
