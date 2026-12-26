const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),pre='g01_';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(20);b.shot(pre+'menu');await b.open(0);b.step(30);const N=[],tg=pre+sz[1]+'_';const S=n=>{b.shot(tg+n);N.push(tg+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,shots=0,last=-1;
b.down(195,500);
for(let i=0;i<30*200&&b.g.dbg.mode!=='end';i++){if(d.mode==='play'){const n=d.next(),nx=n.hx||n.x,ny=(n.hy||n.y-70);const dist=Math.hypot(nx-d.r.x,ny-d.r.y);b.move(nx-d.cam.x+(dist<100?60:0),ny-d.cam.y-(dist<100?70:0))}
 b.fast(1);sec+=1/30;const g=d.cs.filter(c=>c.got).length;if(g!==last){last=g;b.fast(20);b.step(1);S('w'+g)}if(i===130){b.step(1);S('go')}if(d.mode==='fin'&&!b.f){b.f=1;console.log('fin at',sec.toFixed(1));b.fast(50);b.step(1);S('f1');b.fast(110);b.step(1);S('f2');b.fast(75);b.step(1);S('f3')}}
console.log('end',sec.toFixed(1),d.mode);b.up(1,1);b.step(150);S('end');await h.sheet(N,tg+'all',5,300)})();
