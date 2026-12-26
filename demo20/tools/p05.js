// 5 ムササビ：p05.js 402,874 [うで 0.2〜1]（指の はやさと ねらいの せいかくさ）
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),pre='g05_',sk=+(process.argv[3]||1),pics=!process.argv[3];
(async()=>{const b=h.boot(sz,{gl:sz,noPre:1});b.step(5);await b.open(4);b.step(40);const N=[];const S=n=>{if(!pics)return;b.shot(pre+n);N.push(pre+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,seen={},over=0,nx0=null,ex0=0,ey0=0,log=[];
const cap=(n,c)=>{if(c&&pics&&!seen[n]){seen[n]=1;b.step(1);S(n)}};let fx=195,fy=400;
for(let i=0;i<30*600;i++){b.fast(1);sec+=1/30;const c=d.ci;cap('ready'+c,d.mode==='ready'&&d.mt>.9);if(d.mode==='race'){if(!seen['d'+c+over]){seen['d'+c+over]=1;fx=195;fy=400;b.up(1,1);b.down(fx,fy)}
 const pr=d.props;let nx=null;for(let k=pr.length;k--;)if(pr[k].z>d.p.z+4&&(pr[k].k==='ring'||pr[k].r)){nx=pr[k];break}
 if(nx){if(nx!==nx0){nx0=nx;ex0=(Math.random()-.5)*2*52*(1-sk);ey0=(Math.random()-.5)*2*42*(1-sk)}let gx=nx.ox+ex0,gy=nx.oy+ey0;if(nx.r){gx=(nx.ox>0?-22:22)+ex0;gy=5}const ex=gx-d.p.tx,ey=gy-d.p.ty,m=4+5*sk;fx+=Math.max(-m,Math.min(m,ex/.62));fy-=Math.max(-m,Math.min(m,ey/.55));b.move(fx,fy)}
 for(const q of[.12,.3,.42,.6,.72,.9])cap(c+'z'+q,d.p.z>q*d.LEN)}
 if(d.mode==='end'&&d.mt>1.5){b.step(1);cap(c+'end'+d.okay(),1);log.push(c+1+':'+d.rank+'位 '+d.rings+'/'+d.props.filter(p=>p.k==='ring').length+' ぶつかり'+d.props.filter(p=>p.hit).length);if(c===2&&d.okay()||over>15)break;if(!d.okay())over++;b.tap(195,b.H-142+25)}}
console.log('うで',sk,'end',sec.toFixed(1),'over',over,log.join(' | '),'errs',b.w.errs,JSON.stringify(b.ev('rec')));if(pics)await h.sheet(N,'g05all',7,280)})();
