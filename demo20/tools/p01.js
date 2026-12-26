// 1 クラゲ：p01.js 402,874 [うで 0〜1]  うで=1は 近道、下げると ふらつく
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),pre='g01_'+sz[1]+'_';
(async()=>{const b=h.boot(sz,{gl:sz,noPre:1});b.step(10);await b.open(0);b.fast(40);const N=[],seen={};const S=n=>{if(seen[n]||process.argv[3])return;seen[n]=1;b.step(1);b.shot(pre+n);N.push(pre+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,over=0;b.down(195,500);let jx=0,jy=0;
for(let i=0;i<30*400&&d.mode!=='end';i++){
 if(d.mode==='faint'){if(b.g.dbg.mt>1.4){S('faint');over++;b.up(195,400);b.step(1);b.tap(195,b.H*.5+25);b.down(195,500)}}
 if(d.mode==='play'){const n=d.next();let gx=n.hx||n.x,gy=n.hy||n.y-70;const near=Math.hypot(gx-d.r.x,gy-d.r.y);
  const q=near>140&&d.gs.filter(q=>!q.got&&q.y>d.r.y-60&&q.y<gy+40).sort((a,c)=>a.y-c.y)[0];if(q){gx=q.x;gy=q.y}
  let ax=gx-d.r.x,ay=gy-d.r.y;const l=Math.hypot(ax,ay)||1;ax/=l;ay/=l;
  for(const u of d.un){const dx=d.r.x-u.x,dy=d.r.y-u.y,D=Math.hypot(dx,dy);if(D<130){const w=(130-D)/60*sk;ax+=dx/D*w;ay+=dy/D*w;ax+=-dy/D*w*.5;ay+=dx/D*w*.5}}
  if(i%20===0){jx=(Math.random()-.5)*2*(1-sk);jy=(Math.random()-.5)*2*(1-sk)}ax+=jx;ay+=jy;const m=Math.hypot(ax,ay)||1;b.move(d.r.x+ax/m*Math.max(60,Math.min(l,120))-d.cam.x,d.r.y+ay/m*Math.max(60,Math.min(l,120))-d.cam.y)}
 b.fast(1);sec+=1/30;const g=d.cs.filter(c=>c.got).length;if(d.r.y>1000)S('uni');if(d.r.y>1700)S('nagare');if(d.r.y>2650)S('n2');if(d.r.y>3750)S('soko');if(d.mode==='play'&&d.hp<3)S('hurt');if(d.mode==='fin')S('fin'+g)}
console.log('end',sec.toFixed(1),d.mode,'gr',d.gr,'over',over,'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.up(1,1);b.fast(110);S('end');if(N.length)await h.sheet(N,'g01all',6,330)})();
