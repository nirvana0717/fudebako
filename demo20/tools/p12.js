// 12 カバ子：p12.js 402,874 [うで 0〜1]  うで：なげる 間かくと 角度の ずれ
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3];
(async()=>{const b=h.boot(sz,{gl:sz,noPre:1});b.step(2);await b.open(11);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g12_'+n);N.push('g12_'+n)};b.fast(30);S('title');b.tap(200,300);const d=b.g.dbg,R=Math.random;let sec=0,cd=0,rn=0,ln=0,over=0,log=[];b.fast(40);S('hint');
while(d.mode!=='end'&&sec<600&&over<12){cd--;const[cx,cy]=d.C();const L=d.gs.filter(c=>!c.st).sort((p,q)=>p.d-q.d)[0];
 if(d.mode==='close'||d.mode==='lose'){const ok=d.mode==='close',s=d.stars;b.fast(50);S((ok?'close':'lose')+d.day);log.push((ok?'○':'×')+(d.day+1)+' 星'+s);if(!ok)over++;b.up(0,0);rn=0;b.step(1);b.tap(195,b.H*.5-20+102+27);b.fast(2);if(d.mode!=='play'){log.push('NG');break}continue}
 if(d.mode==='play'&&d.rush<=0){if(rn){b.up(195,400);rn=0}if(L&&cd<=0&&L.d<215+(1-sk)*60){const a=Math.atan2(L.y-cy+60,L.x-cx)+(R()-.5)*1.7*(1-sk);b.down(195,600);b.move(195+Math.cos(a)*40,600+Math.sin(a)*40);b.up(0,0);cd=9+(1-sk)*22*(.6+R()*.8);if(++ln===6)S('play1');if(d.day&&d.gs.length>4)S('d'+d.day)}}
 if(d.rush>0&&L){if(!rn){b.down(L.x,L.y);rn=1}b.move(L.x,L.y);if(d.rush<3.4)S('rush')}
 if(d.mode==='warn')S('warn');if(d.mode==='boss'){const o=d.bo;if(o.st==='eat'){if(rn<2){b.up(0,0);b.down(o.x,o.y+40);rn=2}if(R()<sk+.15)b.move(o.x+(R()-.5)*120*(1-sk),o.y+40);if(o.got>10)S('boss1')}if(o.st==='burp'&&o.t>.3)S('burp');if(o.st==='full'&&o.t>.5)S('full')}
 b.fast(1);sec+=1/30}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'n',d.n,'星',d.stars,'sum',d.sum,'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.fast(45);S('end');if(shots)await h.sheet(N,'g12all',8,250)})();
