// p4.js 大きさ 絵 形の ずれ
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0',of=+(process.argv[4]||0);
const R=(a)=>(Math.random()-.5)*a;const SH=[(x,y,r)=>Array.from({length:26},(_,i)=>[x+Math.cos(i/25*6.1-1.4)*r+R(7),y+Math.sin(i/25*6.1-1.4)*r*1.1+R(7)]),(x,y,r)=>{const c=[[x,y-r],[x+r,y+r*.8],[x-r,y+r*.8],[x+4,y-r+6]],p=[];for(let i=0;i<3;i++)for(let k=0;k<9;k++)p.push([c[i][0]+(c[i+1][0]-c[i][0])*k/9+R(5),c[i][1]+(c[i+1][1]-c[i][1])*k/9+R(5)]);return p},(x,y,r)=>Array.from({length:16},(_,i)=>[x-r+i/15*r*2,y+R(6)+i]),(x,y,r)=>{const p=[];for(let i=0;i<4;i++)for(let k=0;k<6;k++)p.push([x-r+(i+k/6)*r/2+R(4),y+(i%2?1-k/6*2:-1+k/6*2)*r*.6+R(4)]);return p}];
(async()=>{const b=h.boot(sz,{gl:sz});b.step(2);await b.open(13);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g14_'+of+n);N.push('g14_'+of+n)};const d0=b.g.dbg;
if(of===0){let ok=0,tot=0,bad='';for(let k=0;k<4;k++)for(let i=0;i<200;i++){const q=d0.judge(SH[k](200,400,30+Math.random()*90));tot++;if(q===k)ok++;else bad+=`${k}>${q} `}console.log('judge',ok,'/',tot,bad.slice(0,120))}
b.fast(80);S('title');b.tap(200,300);const d=b.g.dbg;let sec=0,cd=0,bi=0;const dr=k=>{const p=SH[k](200,sz[1]*.34,58);b.down(...p[0]);for(const q of p){b.move(...q);b.fast(1/2|0)}b.up(0,0)};
while(d.mode!=='end'&&sec<140){cd--;if(d.mode==='ask'&&d.mt>1.6){if(d.mt>3)0;S('ask'+d.sc);dr((d.sc+of)%4)}if(d.mode==='act'){if(d.mt>1.35)S('a'+d.sc);if(d.mt>2.1)S('b'+d.sc)}
 if(d.mode==='boss'&&d.mt>1.6&&cd<=0){dr((bi++)%4);cd=26;b.fast(8);if(bi<6)S('boss'+bi)}if(d.mode==='win'&&d.mt>.3)S('win');if(d.mode==='bell'&&d.mt>.6)S('bell');
 b.fast(1);sec+=1/30}
console.log('end',sec.toFixed(1),'arts',d.arts,'errs',b.w.errs);b.fast(75);S('end');const T=Date.now();b.step(10);console.log('ms/frame',(Date.now()-T)/10);if(shots)await h.sheet(N,'g14all'+of,7,285)})();
