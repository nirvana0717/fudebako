const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);if(shots){b.step(20);b.shot('g11_menu')}await b.open(10);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g11_'+n);N.push('g11_'+n)};b.fast(30);S('title');b.down(200,500);const d=b.g.dbg,e=d.e;let sec=0,held=1,ne=1,t0=Date.now(),fr=0,ft=0,lo=0;
while(d.mode!=='end'&&sec<150){if(d.mode==='play'){if(e.att){const an=Math.atan2(e.x-e.att.x,e.y-e.att.y);if(an>.62&&e.vx>0){if(!seen['sw'+ne]&&ne<3)S('sw'+ne);b.up(200,500);held=0}}else if(!held&&e.rel>.22&&(e.vy>80||e.y>-300)){b.down(200,500);held=1}else if(held&&e.rel>.4){b.up(200,500);held=0}
 for(const[k,x]of[['a',1500],['b',4300],['t1',5750],['c',8000],['d',10200],['t2',11760],['e',13500],['f',16500]])if(e.x>x&&(!k.startsWith('t')||e.x<x+400))S(k)}
 if(d.mode==='pull'){if(!held){b.down(200,500);held=1}if(d.pw>.5)S('pull');if(d.pw>.97){b.up(200,500);held=0}}
 if(d.mode==='fly'&&b.ev('1')){fr++;if(fr===12)S('fly1');if(fr===60)S('fly2')}if(d.mode==='catch'){lo++;if(lo===25)S('catch')}
 b.fast(1);sec+=1/30}
console.log('end',sec.toFixed(1),'n',d.n,'best',d.best,'errs',b.w.errs);b.fast(45);S('end');const T=Date.now();b.step(10);console.log('ms/frame',(Date.now()-T)/10);if(shots)await h.sheet(N,'g11all',6,330)})();
