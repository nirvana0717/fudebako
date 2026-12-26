// 11 ハナゾウ：p11.js 402,874 [うで 0〜1]  うで：はなす 角度と、つかむ タイミングの ずれ
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3];
(async()=>{const b=h.boot(sz,{gl:sz,noPre:1});b.step(2);await b.open(10);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g11_'+n);N.push('g11_'+n)};b.fast(30);S('title');b.down(200,500);const d=b.g.dbg,e=d.e,R=Math.random;let sec=0,held=1,ne=1,fr=0,lo=0,an0=.62,rl=.22,over=0,log=[],L0=0;
while(d.mode!=='end'&&sec<500&&over<12){if(d.mode==='play'){if(e.att){const an=Math.atan2(e.x-e.att.x,e.y-e.att.y);if(an>an0&&e.vx>0||(e.att.w&&e.wt>.7)){if(!seen['sw'+ne]&&ne<3)S('sw'+ne);b.up(200,500);held=0;an0=.62+(R()-.5)*1.1*(1-sk);rl=.22+R()*.5*(1-sk)}}else if(!held&&e.rel>rl&&(e.vy>80||e.y>-300)){b.down(200,500);held=1}else if(held&&e.rel>.4){b.up(200,500);held=0}
 if(e.att&&e.att.w)S('w');const q=d.hz.find(q=>Math.abs(q.x-e.x)<160);if(q)S('hz'+d.z);if(d.life<L0)S('hurt'+d.z);L0=d.life;
 for(const[k,x]of[['a',1500],['t1',6750],['c',9000],['d',11200],['t2',13760],['e',15500],['f',18500]])if(e.x>x&&(!k.startsWith('t')||e.x<x+400))S(k)}
 if(d.mode==='lose'){b.fast(40);sec+=1.3;S('lose');over++;log.push('×'+(d.z+1));b.up(0,0);b.step(1);b.tap(195,b.H-236+64+27);held=0;b.fast(2);if(d.mode!=='play'){log.push('NG');break}}
 if(d.mode==='pull'){if(!held){b.down(200,500);held=1}if(d.pw>.5)S('pull');if(d.pw>.97){b.up(200,500);held=0}}
 if(d.mode==='fly'){fr++;if(fr===12)S('fly1');if(fr===60)S('fly2')}if(d.mode==='catch'){lo++;if(lo===25)S('catch')}
 b.fast(1);sec+=1/30}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'x',e.x|0,'n',d.n,'best',d.best,'lost',d.lost,'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.up(0,0);b.fast(45);S('end');if(shots)await h.sheet(N,'g11all',8,250)})();
