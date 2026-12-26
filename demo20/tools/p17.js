const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(16);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g17_'+n);N.push('g17_'+n)};b.fast(45);S('title');b.down(200,500);const d=b.g.dbg;let sec=0,on=1,fx=200,fy=500,wait=0,tm=0,hold=0;
while(d.mode!=='end'&&sec<150){if(d.mode==='play'){const T=d.targets();if(!on){if(wait--<=0){b.down(fx,fy);on=1;hold=0}}else{hold+=1/30;let bq=null,bd=1e9;for(const q of T){const D=Math.hypot(q.x-fx,q.y+46-fy);if(D<bd){bd=D;bq=q}}if(bq){const m=Math.min(1,18/(bd||1));fx+=(bq.x-fx)*m;fy+=(bq.y+46-fy)*m;b.move(fx,fy)}if((!bq&&d.L.length)||d.L.length>=14||(hold>2.2&&d.L.length>3)){if(d.L.length>7)S('lock'+(d.boss?'B':''));b.up(fx,fy);on=0;wait=8}}
 if(d.gt>3)S('a');if(d.gt>7&&d.gt<12)S('b');if(!on&&wait===1)S('br'+(d.boss?'B':d.gt>16?'2':''));if(d.gt>18)S('c');if(d.gt>25)S('e');if(d.boss&&d.boss.t>1)S('boss');if(d.boss&&d.boss.pn.filter(z=>z.hp<1).length>8)S('boss2');if(d.boss&&d.boss.core)S('core')}
 if(d.mode==='dawn'){if(d.mt>.3)S('d1');if(d.mt>1.3)S('d2')}
 b.fast(1);sec+=1/30}
console.log('end',sec.toFixed(1),'score',d.score,'best',d.best,'errs',b.w.errs);b.fast(50);S('end');const T=Date.now();b.step(10);console.log('ms',(Date.now()-T)/10);if(shots)await h.sheet(N,'g17all',6,330)})();
