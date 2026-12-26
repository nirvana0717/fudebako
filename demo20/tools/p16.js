const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(15);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g16_'+n);N.push('g16_'+n)};b.fast(45);S('title');b.tap(200,500);const d=b.g.dbg;let sec=0,w=0,mx=0,tm=0;
while(d.mode!=='end'&&sec<150){w-=1/30;if(d.mode==='intro'&&d.mt>1)S('intro'+d.rd);if(d.mode==='play'&&d.cool<=0&&d.shots>0&&w<0&&!d.S.length&&!d.B.some(q=>q.b>=0)){let bs=-1,bb=null;for(const q of d.B){let n=0;for(const p of d.B)if(Math.hypot(p.x-q.x,p.y-q.y)<90)n++;if(n>bs){bs=n;bb=q}}if(bb){b.tap(bb.x,bb.y,1);w=1.6}}
 if(d.mode==='play'&&d.X.length>4)S('ch'+d.rd);if(d.mode==='play'&&d.X.length>9)S('chh'+d.rd);if(d.mode==='blow'&&d.mt>.5)S('blow');
 if(d.mode==='fuse'&&d.mt>1.5){if(!seen.f){seen.f=1;b.down(200,500)}if(d.mt>2.2)S('fuse')}if(d.mode==='rise'){S('r1');if(d.mt>1.8)S('r2')}if(d.mode==='bigb'){if(d.mt>.5)S('b1');if(d.mt>1.6)S('b2');if(d.mt>3.6)S('b3')}
 if(d.X.length>mx){mx=d.X.length;const T=Date.now();b.step(1);tm=Date.now()-T}
 b.fast(1);sec+=1/30}
console.log('end',sec.toFixed(1),'sum',d.sum,'best',d.best,'errs',b.w.errs,'maxX',mx,tm+'ms');b.fast(90);S('end');if(shots)await h.sheet(N,'g16all',6,330)})();
