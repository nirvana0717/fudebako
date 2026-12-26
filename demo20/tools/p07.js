// 7 ヨネ：p07.js 402,874 [うで 0〜1]  うで：反のうの おそさ・ねらいの ずれ・れんだの はやさ
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3];
(async()=>{const b=h.boot(sz,{noPre:1});b.step(2);await b.open(6);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g07_'+n);N.push('g07_'+n)};b.step(20);S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,a=0,over=0,log=[],nt=0,down=0,ls=-1,jit=0,ld=null,dec=0;
const st=n=>{b.fast(n);sec+=n/30};const R=()=>Math.random();
while(!(d.mode==='end'&&d.ep===2)&&sec<900&&over<9){const i=d.i,e='e'+d.ep+'_'+d.s;
 if(d.mode==='over'){S('over');over++;log.push('×'+(d.ep+1));st(30);b.step(1);b.tap(195,b.H-150+27);st(2);if(d.mode==='over')log.push('NG');continue}
 if(d.mode==='end'){st(50);S('end'+d.ep);log.push('○'+(d.ep+1)+' '+d.score.join('')+' のこり'+d.life);b.step(1);b.tap(195,b.H-122+27);st(2);if(d.mode==='end')log.push('NG');continue}
 if(d.ph==='act'){const re=.25+(1-sk)*.9;
  if(i===0||i===7){if(d.pt>.7)S(e+'a');if(d.pt>1.6)S(e+'b');if(d.pt>3.4)S(e+'c')}
  if(i===6||i===8||i===10){if(d.pt>1)S(e+'a');if(d.pt>4)S(e+'c')}
  if(i===1&&d.pt>re+.2){S(e);b.down(100,400);const l=R()<.3*(1-sk)?50:130;for(let k=0;k<6;k++){b.move(100+k*l/6,400);st(1)}b.up(100+l,400);st(3)}
  if(i===2&&d.pt>re&&sec>nt){b.down(200,400);b.up(200,400);nt=sec+1/(4.2+sk*3)*(.8+R()*.4);if(d.n===6)S(e)}
  if(i===3){const q=d.balls.find(q=>!q.hit&&!q.gone);if(q){if(q.t>.5*q.T)S(e);if(q.j===undefined)q.j=(R()-.5)*.5*(1-sk);if(q.t>=q.T+q.j-.02&&!q.tr){q.tr=1;b.down(200,400);b.up(200,400)}}}
  if(i===4&&d.pt>re){if(ls!==i){b.down(260,400);ls=i}a+=(.22+.2*sk);b.move(195+Math.cos(a)*65,400+Math.sin(a)*65);if(d.spin>9)S(e+'a')}
  if(i===5&&d.pt>re+.3&&!d.shot){b.up(0,0);b.down(200,430);const ex=(R()-.5)*50*(1-sk);for(let k=0;k<8;k++){b.move(200-k*(6+ex/8),430+k*10);st(1)}S(e+'a');b.up(140-ex,530);st(8);S(e+'b')}
  if(i===9){const c=d.fs[d.fs.length-1];if(c&&!c.gone&&c.t>.18+(1-sk)*.55&&!c.de){c.de=1;S(e);const to=R()<.12*(1-sk)?c.s:1-c.s;b.down(to?300:90,500);b.up(to?300:90,500)}}
 }else if(ls>=0){b.up(0,0);ls=-1}
 if(d.ph==='miss')S('miss'+i);if(d.ph==='hit'&&d.pt>.42&&(d.ep===0||i===9||i===5))S(e+'hit');st(1)}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'ep',d.ep,'over',over,'mis',d.mis,log.join(' '),d.score.join(''),'errs',b.w.errs,JSON.stringify(b.ev('rec')));st(50);S('end');if(shots)await h.sheet(N,'g07all',9,220)})();
