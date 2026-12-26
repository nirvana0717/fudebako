const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),pre='g02_';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(20);b.shot('menu');await b.open(1);b.step(40);const N=[],tg=pre+sz[1]+'_';const S=n=>{b.shot(tg+n);N.push(tg+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,seen={},miss=0;
const sw=dir=>{const[x,y]=d.DIR[dir];b.down(195,400);for(let i=1;i<7;i++){b.move(195+x*i*16,400+y*i*16)}b.up(1,1)};
for(let i=0;i<30*150&&d.mode!=='end';i++){b.fast(1);sec+=1/30;const k=d.st+d.mode;
 if(!seen[k]&&((d.mode==='intro'&&d.mt>1.3)||(d.mode==='cue'&&d.cue.t>.3)||(d.mode==='still'&&d.mt>.4)||(d.mode==='clash'&&d.mt>.15)||(d.mode==='ready'&&d.mt>.5)||(d.mode==='kill'&&d.mt>.3)||(d.mode==='hurt'&&d.mt>.12))){seen[k]=1;b.step(1);S(k)}
 if(d.mode==='kill'&&d.mt>2.2&&!seen[k+'b']){seen[k+'b']=1;b.step(1);S(k+'b')}
 if(d.mode==='cue'&&!d.cue.f&&d.cue.t>.5){if(d.st===1&&!miss){miss=1;sw((d.cue.d+1)%4)}else sw(d.cue.d)}if(d.mode==='ready'&&d.mt>.8)sw(d.cue.d)}
console.log('end',sec.toFixed(1),d.mode,'hits',d.hits);b.step(100);S('end');await h.sheet(N,tg+'all',6,300)})();
