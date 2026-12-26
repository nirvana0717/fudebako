// 14 らくがきワン：p14.js 402,874 [うで 0〜1]  うで：かく 早さ、まちがい
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),sk=+(process.argv[3]||1),shots=!process.argv[3]||!!process.argv[4];
const R=(a)=>(Math.random()-.5)*a;const SH=[(x,y,r)=>Array.from({length:26},(_,i)=>[x+Math.cos(i/25*6.1-1.4)*r+R(7),y+Math.sin(i/25*6.1-1.4)*r*1.1+R(7)]),(x,y,r)=>{const c=[[x,y-r],[x+r,y+r*.8],[x-r,y+r*.8],[x+4,y-r+6]],p=[];for(let i=0;i<3;i++)for(let k=0;k<9;k++)p.push([c[i][0]+(c[i+1][0]-c[i][0])*k/9+R(5),c[i][1]+(c[i+1][1]-c[i][1])*k/9+R(5)]);return p},(x,y,r)=>Array.from({length:16},(_,i)=>[x-r+i/15*r*2,y+R(6)+i]),(x,y,r)=>{const p=[];for(let i=0;i<4;i++)for(let k=0;k<6;k++)p.push([x-r+(i+k/6)*r/2+R(4),y+(i%2?1-k/6*2:-1+k/6*2)*r*.6+R(4)]);return p}];
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(13);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g14_'+n);N.push('g14_'+n)};const d0=b.g.dbg;
if(shots){let ok=0,tot=0,bad='';for(let k=0;k<4;k++)for(let i=0;i<200;i++){const q=d0.judge(SH[k](200,400,30+Math.random()*90));tot++;if(q===k)ok++;else bad+=`${k}>${q} `}console.log('judge',ok,'/',tot,bad.slice(0,120))}
b.fast(80);S('title');b.tap(200,300);const d=b.g.dbg;let sec=0,cd=0,over=0,log=[],lp=0,pth=null,pi=0;const gap=()=>8+26*(1-sk);const start=k=>{if(Math.random()>.7+.3*sk)k=(k+1)%4;pth=SH[k](200,b.H*.36,55);pi=0;b.down(...pth[0])};
while(d.mode!=='end'&&sec<500&&over<12){cd--;if(d.pl!==lp){log.push('○'+(lp+1)+':'+d.lost);lp=d.pl}
 if(d.mode==='lose'){if(pth){b.up(0,0);pth=null}b.fast(40);sec+=1.4;S('lose'+d.pl);over++;log.push('×'+(d.pl+1));b.up(0,0);b.step(1);b.tap(195,b.H*.2+90+27);b.fast(2);if(d.mode==='lose'){log.push('NG');break}continue}
 if(pth){pi+=2;if(pi>=pth.length){b.up(0,0);pth=null;cd=gap()}else b.move(...pth[pi])}
 else if(cd<=0){if(d.mode==='ask'&&d.mt>1){S('ask'+d.sc);start(Math.random()*4|0)}
  else if(d.mode==='fight'||d.mode==='boss'&&d.mt>1.4){const f=[...d.foes].filter(f=>f.x<370&&f.q[f.n+f.pn]!=null).sort((a,b)=>a.x-b.x)[0];if(f&&(d.mode==='fight'||f.x<220))start(f.q[f.n+f.pn]);else if(d.mode==='boss')start(d.wk)}}
 if(d.mode==='act'&&d.mt>1.6)S('act'+d.sc);if(d.mode==='fight'){if(d.mt>5)S('f'+d.pl+'a');if(d.mt>10.5)S('f'+d.pl+'b');if(d.mt>15)S('f'+d.pl+'c')}if(d.mode==='boss'){if(d.mt>1.5)S('b1');if(d.hp<6&&d.foes.length)S('b2')}if(d.mode==='win'&&d.mt>.5)S('win');if(d.mode==='walk'&&d.mt>.6)S('w'+d.pl);
 b.fast(1);sec+=1/30}
console.log('うで',sk,'end',sec.toFixed(1),d.mode,'lost',d.lost,'over',over,log.join(' '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.up(0,0);b.fast(75);S('end');if(shots)await h.sheet(N,'g14all'+(process.argv[4]||''),8,240)})();
