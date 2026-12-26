// 6 ドスピヨ：p06.js 402,874 [うで 0〜1]  いちばん近い こわせる物へ 歩く。うでが 低いと よそ見・のんびり
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3];
(async()=>{const b=h.boot(sz,{gl:[sz[0],sz[1]],noPre:1});b.step(2);await b.open(5);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g06_'+n);N.push('g06_'+n)};b.fast(30);S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,over=0,log=[],lost=0,ja=0,rest=0;
b.down(195,500);while(d.mode!=='end'&&sec<700&&over<12){
 if(d.mode==='play'){const LV=d.LV[d.lv];if(rest>0)rest-=1/30;else{if(Math.random()<(1-sk)*.02)rest=.8;if(Math.random()<.05)ja=(Math.random()-.5)*3*(1-sk);let be=null,bd=1e9;const ld=d.objs.find(e=>e.land&&e.alive);if(ld&&LV>=ld.need)be=ld;else for(const e of d.objs)if(e.alive&&e.need<=LV&&!(e.car&&LV<1.4)){const q=Math.hypot(e.x-d.x,e.z-d.z)-(e.pts**.5)*2*sk;if(q<bd){bd=q;be=e}}
   if(be){const a=Math.atan2(be.z-d.z,be.x-d.x)+ja;b.up(0,0);b.down(195,500);b.move(195+Math.cos(a)*50,500+Math.sin(a)*50)}}
  if(d.gauge>=1&&Math.random()<.05*sk){b.up(195,500);b.down(322,b.H-76);b.up(322,b.H-76);b.down(195,500);b.fast(12);S('shout'+d.st)}
  if(d.mt>1&&d.mt<1.2)S('go'+d.st);if(d.lv>=3)S('big'+d.st);if(d.shots.some(q=>q.on))S('shot'+d.st);if(d.land)S('land'+d.st)}
 b.fast(1);sec+=1/30;
 if((d.mode==='clear'||d.mode==='lose')&&d.mt>1){log.push(`${d.st+1}${d.mode==='clear'?'○':'×'} のこり${d.time.toFixed(0)} lv${d.lv}`);if(d.mode==='lose')over++;S(d.mode+d.st);b.up(0,0);b.step(1);b.tap(195,b.H-250+90+27);b.down(195,500);if(d.mode!=='play')log.push('NG')}
 if(d.mode==='fin'){if(!seen.f){seen.f=1;log.push('3○ のこり'+d.time.toFixed(0))}for(const[i,m]of[2.6,5.5].entries())if(d.mt>m)S('fin'+i)}}
console.log('end',sec.toFixed(1),d.mode,'over',over,log.join(' | '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.up(0,0);b.fast(50);S('end');if(shots)await h.sheet(N,'g06all',6,300)})();