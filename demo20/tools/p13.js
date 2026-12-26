// 13 カタツムリ：p13.js 402,874 [うで 0〜1]  うで：ねらいの ずれ、はなす 時
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3]||!!process.argv[4];
(async()=>{const b=h.boot(sz,{gl:sz,noPre:1});b.step(2);await b.open(12);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g13_'+n);N.push('g13_'+n)};b.fast(30);S('title');b.tap(200,300);const d=b.g.dbg,R=Math.random;let sec=0,on=0,k=0,cx=200,cy=600,over=0,log=[],ex=0,ey=0,zr=1.35,ls=0;
while(d.mode!=='end'&&sec<600&&over<12){k++;if(d.mode==='intro'&&d.mt>1.2)S('in'+d.no);if(d.no!==ls){log.push('○'+(ls+1));ls=d.no}
 if(d.mode==='lose'){b.fast(40);sec+=1.3;S('lose');over++;log.push('×'+(d.no+1));b.up(0,0);on=0;b.step(1);b.tap(195,b.H*.5-20+70+27);b.fast(2);if(d.mode!=='intro'){log.push('NG');break}continue}
 if(d.mode==='rub'){if(on!==1){b.up(0,0);b.down(200,600);on=1}b.move(200,600+(k%2?60:-60));if(d.rub>.6)S('rub'+d.no)}
 else if(d.mode==='run'){if(on===1){b.up(0,0);on=0}if(!on){cx=200;cy=600;b.down(cx,cy);on=2;ex=(R()-.5)*90*(1-sk);ey=(R()-.5)*90*(1-sk);zr=1.35+R()*1.1*(1-sk)}const[x,y]=d.tpos(),g=.06+.12*sk;cx+=(x+ex-d.tip.x)*g;cy+=(y+ey-d.tip.y)*g;b.move(cx,cy);if(d.z<12)S('run'+d.no);if(d.z<2)S('near'+d.no+d.balls);if(d.z<zr&&d.slow<.6){b.up(cx,cy);on=0;S('imp'+d.no)}}
 if(d.mode==='hit'){if(d.mt>.8)S('hitB'+d.no)}
 b.fast(1);sec+=1/30}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'perf',d.perf,'pass',d.passes,'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.up(0,0);b.fast(45);S('end');if(shots)await h.sheet(N,'g13all'+(process.argv[4]||''),9,220)})();
