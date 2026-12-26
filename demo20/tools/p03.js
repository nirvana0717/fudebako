const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),pre='g03_';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(20);b.ev('au.init()');await b.open(2);b.step(40);const N=[],tg=pre+sz[1]+'_';const S=n=>{b.shot(tg+n);N.push(tg+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,seen={},k=0;
for(let i=0;i<60*150&&d.mode!=='end';i++){b.fast(1,1/60);sec+=1/60;const key=d.rd+d.mode;const cap=(n,c)=>{if(c&&!seen[key+n]){seen[key+n]=1;b.step(1);S(key+n)}};
 if(d.mode==='order'){cap('',d.mt>1.6);if(d.mt>1.8)b.tap(195,400,1)}
 else if(d.mode==='play'){const bt=d.beat();cap('a',bt>1.5);cap('b',bt>13.1);cap('c',bt>16.6);cap('d',bt>19.8);const n=d.notes.find(n=>!n.done&&n.k!=='bomb'&&Math.abs(n.b-bt)*d.beatD<.02);if(n&&(k++%9!==5))b.tap(195,400,1)}
 else if(d.mode==='eat'){cap('x',d.mt>.5);cap('y',d.mt>2)}}
console.log('end',sec.toFixed(1),d.mode,JSON.stringify(d.rs));b.step(60);S('end');await h.sheet(N,tg+'all',7,290)})();
