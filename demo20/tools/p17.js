// 17 りゅう：p17.js 402,874 [うで 0〜1] [絵]  うで：指の 早さ、よけるか
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3]||!!process.argv[4];
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(16);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g17_'+n);N.push('g17_'+n)};b.fast(45);S('title');b.down(200,500);b.up(200,500);const d=b.g.dbg;let sec=0,on=0,fx=200,fy=500,wait=0,hold=0,over=0,log=[],ls=0,dodge=0,k=0;
while(d.mode!=='end'&&sec<500&&over<12){k++;if(d.st!==ls){log.push(`○${ls+1}:-${d.lost}`);ls=d.st}
 if(d.mode==='lose'){b.up(0,0);on=0;b.fast(50);sec+=1.7;S('lose');over++;log.push(`×${d.st+1}${d.boss?'B':''}`);b.step(1);b.tap(195,b.H*.42+2+27);b.fast(2);if(d.mode==='lose'){log.push('NG');break}continue}
 if(d.mode==='play'){const T=d.targets();const hx=d.P[0].x,hy=d.P[0].y;let dg=0;if(k%3===0){dodge=0;if(Math.random()<.3+.7*sk)for(const e of d.E)if(e.k==='shot'&&e.v){const tt=(hy-e.y)/(e.v[1]||1);if(tt>0&&tt<.75){const x=e.x+e.v[0]*tt;if(Math.abs(x-hx)<42)dodge=x>hx?-1:1}}if(hx<70&&dodge<0)dodge=1;if(hx>320&&dodge>0)dodge=-1}
  if(!on){if(wait--<=0){b.down(fx,fy);on=1;hold=0}}else{hold+=1/30;let bq=null,bd=1e9;for(const q of T){const D=Math.hypot(q.x-fx,q.y+46-fy);if(D<bd){bd=D;bq=q}}if(dodge){fx=Math.max(20,Math.min(370,fx+dodge*18));b.move(fx,fy)}else if(bq){const m=Math.min(1,(6+12*sk)/(bd||1));fx+=(bq.x-fx)*m;fy+=(bq.y+46-fy)*m;b.move(fx,fy)}if((!bq&&d.L.length)||d.L.length>=14||(hold>2.2&&d.L.length>3)){b.up(fx,fy);on=0;wait=8+20*(1-sk)|0}}
  if(d.gt>1)S('s'+d.st);if(d.gt>(d.st===1?10:9)&&d.st)S('co'+d.st);if(d.gt>17)S('w'+d.st);if(d.gt>30)S('x'+d.st);if(d.boss&&d.boss.t>2.4)S('boss');if(d.boss&&d.boss.core)S('core')}else if(on){b.up(0,0);on=0}
 if(d.mode==='clear'&&d.mt>1)S('cl'+d.st);if(d.mode==='dawn'){if(d.mt>1.3)S('d2')}
 b.fast(1);sec+=1/30}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'lost',d.lost,'score',d.score,'best',d.best,'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.fast(50);S('end');if(shots)await h.sheet(N,'g17all'+(process.argv[4]||''),8,240)})();
