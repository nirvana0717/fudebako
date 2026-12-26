// 16 はなび：p16.js 402,874 [うで 0〜1] [絵]  うで：多く 集まった 所を えらべるか、ねらいの ずれ
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3]||!!process.argv[4];
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(15);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g16_'+n);N.push('g16_'+n)};b.fast(45);S('title');b.tap(200,500);const d=b.g.dbg;let sec=0,w=0,over=0,log=[],lr=0,f=0;
while(d.mode!=='end'&&sec<500&&over<12){w-=1/30;if(d.rd!==lr){log.push(`○${lr+1}`);lr=d.rd}if(d.mode==='intro'&&d.mt>1)S('intro'+d.rd);
 if(d.mode==='lose'){b.fast(40);sec+=1.4;S('lose');over++;log.push(`×${d.rd+1}(${d.got}/${d.nd()} hp${d.hp.toFixed(2)})`);b.step(1);b.tap(195,b.H*.36+106+27);b.fast(2);if(d.mode==='lose'){log.push('NG');break}continue}
 if(d.mode==='play'&&d.cool<=0&&d.shots>0&&w<0&&!d.S.length&&!d.B.some(q=>q.b>=0)&&d.B.length>10){let bs=-1,bb=null;for(const q of d.B){if(Math.random()>.15+.85*sk)continue;let n=0;for(const p of d.B)if(Math.hypot(p.x-q.x,p.y-q.y)<90)n+=p.wet?-.5:1;if(Math.random()>sk)n=Math.random()*6;if(n>bs){bs=n;bb=q}}if(bb){b.tap(bb.x+(Math.random()-.5)*80*(1-sk),bb.y+(Math.random()-.5)*80*(1-sk),1);w=1.8+Math.random()}}
 if(d.mode==='play'&&d.X.length>4)S('ch'+d.rd);if(d.mode==='play'&&d.mt>1.2)S('p'+d.rd);if(d.mode==='blow'&&d.mt>.5)S('blow');
 if(d.mode==='fuse'&&d.mt>1.5){if(!f){f=1;b.down(200,500)}if(d.mt>2.2)S('fuse')}if(d.mode==='rise'){if(f===1){f=2;b.up(0,0)}S('r1')}if(d.mode==='bigb'){if(d.mt>1.2)S('b1')}
 b.fast(1);sec+=1/30}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'sum',d.sum,'best',d.best,'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.fast(90);S('end');if(shots)await h.sheet(N,'g16all'+(process.argv[4]||''),8,240)})();
