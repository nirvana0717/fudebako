const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),pre='g04_';
(async()=>{const b=h.boot(sz,{gl:sz});b.step(20);await b.open(3);b.step(40);const N=[],tg=pre+sz[1]+'_';const S=n=>{b.shot(tg+n);N.push(tg+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,seen={},wr=0,lt=0;
const cap=(n,c)=>{if(c&&!seen[n]){seen[n]=1;b.step(1);S(n)}};
for(let i=0;i<30*200&&d.mode!=='end';i++){b.fast(1);sec+=1/30;lt+=1/30;
 cap(d.mode+(d.mode==='party'?'':d.rd)+(d.mode==='card'?d.ev.length:''),d.mt>(d.mode==='break'?.6:1.2));if(d.mode==='look'&&d.J.walk&&[Math.PI/2,Math.PI].some(a=>Math.abs(Math.abs(d.J.ang)-a)<.05))cap('walk'+Math.round(d.J.ang),true);
 if(d.mode==='break')cap('brk'+d.rd,d.mt>4);
 if(d.q.length&&lt>1.9){lt=0;b.tap(195,400,1)}else if(d.mode==='look'&&!d.J.walk&&d.mt>1.4&&lt>1){lt=0;const o=[1,0,3,2].find(k=>!d.ev.includes(k));const s=d.spot()[o];b.tap(s.x,s.y,1)}
 else if(d.mode==='pick'&&d.mt>1.5&&lt>1){lt=0;let e=d.TS[d.rd].e;if(!wr){wr=1;e=3}const r=d.cardR(e);b.tap(r[0]+80,r[1]+30,1)}}
console.log('end',sec.toFixed(1),d.mode);b.step(60);S('end');await h.sheet(N,tg+'all',7,290)})();
