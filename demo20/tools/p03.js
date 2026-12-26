// 3 トントン：p03.js 402,874 [ずれ(秒の ばらつき)] [ぬけ 0〜1]
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),jt=+(process.argv[3]||.015),ms=+(process.argv[4]||.08),pics=!process.argv[3],pre='g03_';
(async()=>{const b=h.boot(sz,{gl:sz,noPre:1});b.step(5);b.ev('au.init()');await b.open(2);b.step(40);const N=[];const S=n=>{if(!pics)return;b.shot(pre+n);N.push(pre+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,seen={},over=0;
const gs=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.15;
for(let i=0;i<60*600&&d.mode!=='end';i++){b.fast(1,1/60);sec+=1/60;const key=d.rd+d.mode;const cap=(n,c)=>{if(c&&pics&&!seen[key+n]){seen[key+n]=1;b.step(1);S(key+n)}};
 if(d.mode==='order'){cap('',d.mt>1.6);if(d.mt>1.8)b.tap(195,400,1)}
 else if(d.mode==='play'){const bt=d.beat();cap('a',bt>1.5);cap('b',bt>13.1);cap('d',bt>20.1);for(const n of d.notes){if(n.go===undefined)n.go=Math.random()<ms||n.k==='bomb'&&Math.random()>.1?null:gs()*jt;if(!n.done&&n.go!==null&&!n.hit&&(bt-n.b)*d.beatD>=n.go){n.hit=1;b.tap(195,400,1)}}}
 else if(d.mode==='eat')cap('y',d.mt>2);else if(d.mode==='lose'&&d.mt>1.2){over++;b.step(1);S('lose');b.tap(195,b.H*.62+25)}}
console.log('end',sec.toFixed(1),d.mode,'over',over,JSON.stringify(d.rs),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.step(60);S('end');if(pics)await h.sheet(N,'g03all',7,280)})();
