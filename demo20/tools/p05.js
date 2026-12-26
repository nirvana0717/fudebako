const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),pre='g05_',skill=+(process.argv[3]||1);
(async()=>{const b=h.boot(sz,{gl:sz});b.step(20);b.step(30);b.shot('menu');await b.open(4);b.step(50);const N=[],tg=pre+sz[1]+'_';const S=n=>{b.shot(tg+n);N.push(tg+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,seen={};
const cap=(n,c)=>{if(c&&!seen[n]){seen[n]=1;b.step(1);S(n)}};let fx=195,fy=400;b.fast(10);cap('ready',1);
let T0=0,n=0;for(let i=0;i<30*120&&d.mode!=='end';i++){b.fast(1);sec+=1/30;if(d.mode==='race'){if(!seen.d){seen.d=1;b.down(fx,fy)}
 const nx=[...d.props].reverse().find(q=>q.z>d.p.z+4&&(q.k==='ring'||q.r));if(nx){let gx=nx.ox,gy=nx.oy;if(nx.r){gx=nx.ox>0?-20:20;gy=5}const ex=gx-d.p.tx,ey=gy-d.p.ty;fx+=Math.max(-9,Math.min(9,ex/.62))*skill;fy-=Math.max(-9,Math.min(9,ey/.55))*skill;b.move(fx,fy)}
 for(const z of[150,500,880,1500,2100,2330,2540,3420,3900,4040,4900,5500])cap('z'+z,d.p.z>z)}if(d.mode==='finish'){cap('fin',d.mt>.7);cap('fin2',d.mt>2)}}
console.log('end',sec.toFixed(1),'rank',d.rank,'rings',d.rings,'/',d.props.filter(p=>p.k==='ring').length,'t',d.time.toFixed(1),'hits',d.props.filter(p=>p.hit).length);b.step(40);S('end');
const t0=process.hrtime.bigint();b.step(30);console.log('ms/frame',Number(process.hrtime.bigint()-t0)/3e7);await h.sheet(N,tg+'all',7,290)})();
