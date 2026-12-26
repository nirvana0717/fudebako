const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(11);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g12_'+n);N.push('g12_'+n)};b.fast(30);S('title');b.tap(200,300);const d=b.g.dbg;let sec=0,cd=0,rn=0,ln=0;b.fast(40);S('hint');
while(d.mode!=='end'&&sec<140){cd--;const[cx,cy]=d.C();const L=d.gs.filter(c=>!c.st).sort((p,q)=>p.d-q.d)[0];
 if(d.mode==='play'&&d.rush<=0){if(rn){b.up(195,400);rn=0}if(L&&cd<=0&&L.d<215){const a=Math.atan2(L.y-cy+60,L.x-cx);b.down(195,600);b.move(195+Math.cos(a)*40,600+Math.sin(a)*40);b.up(0,0);cd=9;if(++ln===6)S('play1');if(ln===16)S('play2');if(ln===28)S('play3')}}
 if(d.rush>0&&L){if(!rn){b.down(L.x,L.y);rn=1}b.move(L.x,L.y);if(d.rush<3.4)S('rush')}
 if(d.mode==='warn')S('warn');if(d.mode==='boss'){const o=d.bo;if(o.st==='eat'){if(rn<2){b.down(o.x,o.y+40);rn=2}b.move(o.x,o.y+40);if(o.got>10)S('boss1');if(o.got>60)S('boss2')}if(o.st==='burp'&&o.t>.3)S('burp');if(o.st==='full'&&o.t>.5)S('full')}
 b.fast(1);sec+=1/30}
console.log('end',sec.toFixed(1),'n',d.n,'stars',d.stars,'bestC',d.bestC,'errs',b.w.errs);b.fast(45);S('end');const T=Date.now();b.step(10);console.log('ms/frame',(Date.now()-T)/10);if(shots)await h.sheet(N,'g12all',6,330)})();
