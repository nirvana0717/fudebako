const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0';
(async()=>{let T0=Date.now();const b=h.boot(sz,{gl:sz});b.step(2);T0=Date.now();await b.open(17);console.log('open ms',Date.now()-T0);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g18_'+n);N.push('g18_'+n)};b.fast(45);S('title');const d=b.g.dbg;console.log('verts',d.D.map(q=>q.n));b.tap(200,430);let sec=0,on=0,k=0,fx=195,fy=430,tx=195,ty=430;const H=b.H;
while(d.mode!=='end'&&sec<170){k++;if(d.mode==='drop'&&d.mt>1)S('drop'+d.st);if(d.mode==='wash'){if(!on){b.down(fx,fy);on=1}
 tx=195+Math.sin(k*.35)*112;ty=H*.5+Math.cos(k*.047)*(d.st===0?95:150);
 if(d.MD.length&&d.MD[0].t>.3){tx=d.MD[0].x;ty=d.MD[0].y}
 const D=Math.hypot(tx-fx,ty-fy),m=Math.min(1,26/(D||1));fx+=(tx-fx)*m;fy+=(ty-fy)*m;b.move(fx,fy);if(d.prog>.2)S('w'+d.st+'a');if(d.prog>.6)S('w'+d.st+'b');if(d.MD.length>5&&d.MD[5].t>.2)S('mud')}else if(on){b.up(fx,fy);on=0}
 if(d.mode==='rinse'&&d.mt>.7)S('rinse');if(d.mode==='shine'&&d.mt>1)S('sh'+d.st);
 b.fast(1);sec+=1/30}
console.log('end',sec.toFixed(1),'wash',d.total.toFixed(1),'errs',b.w.errs,'calls',b.ev('stage.r.info.render.calls'),b.ev('stage.r.info.render.triangles'));b.fast(60);S('end');T0=Date.now();b.fast(40);console.log('upd ms',(Date.now()-T0)/40);if(shots)await h.sheet(N,'g18all',6,330)})();
