// 4 ヤモリたんてい：p04.js 402,874 [でたらめに えらぶ=1]
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),rn=process.argv[3]==='1',pre='g04_';
(async()=>{const b=h.boot(sz,{gl:sz,noPre:1});b.step(5);await b.open(3);b.step(40);const N=[];const S=n=>{if(rn&&n!=='lose')return;b.shot(pre+n);N.push(pre+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,seen={},wr=0,lt=0,over=0,no={};
const cap=(n,c)=>{n=d.ca+n;if(c&&!seen[n]){seen[n]=1;b.step(1);S(n)}};
for(let i=0;i<30*500;i++){b.fast(1);sec+=1/30;lt+=1/30;if(!d.q||d.mode==='title')continue;
 cap(d.mode+(d.mode==='party'?'':d.rd)+(d.mode==='card'?d.ev.length:''),d.mt>(d.mode==='break'?.6:1.2));if(d.mode==='break')cap('brk'+d.rd,d.mt>4);
 if(d.mode==='end'&&d.mt>1.5){b.step(1);cap('fin',1);if(d.ca)break;b.tap(195,b.H-150+25);continue}
 if(d.mode==='lose'){if(d.mt>1.5){over++;no={};b.step(1);S('lose');b.tap(195,b.H*.5+25)}continue}
 if(d.q.length&&lt>1.6){lt=0;b.tap(195,400,1)}else if(d.mode==='look'&&!d.J.walk&&d.mt>1.4&&lt>1){lt=0;const o=[1,0,3,2].find(k=>!d.ev.includes(k));const s=d.spot()[o];b.tap(s.x,s.y,1)}
 else if(d.mode==='pick'&&!d.q.length&&d.mt>1.5&&lt>1){lt=0;let e=d.TS[d.rd].e;const key=d.ca+'_'+d.rd;if(!wr&&!rn){wr=1;e=3}if(rn){no[key]=no[key]||[];const c=[0,1,2,3].filter(x=>!no[key].includes(x));e=c[Math.random()*c.length|0];no[key].push(e)}const r=d.cardR(e);b.tap(r[0]+80,r[1]+30,1)}}
console.log('end',sec.toFixed(1),d.mode,'over',over,'errs',b.w.errs,JSON.stringify(b.ev('rec')));if(N.length)await h.sheet(N,rn?'g04lose':'g04all',rn?2:8,250)})();
