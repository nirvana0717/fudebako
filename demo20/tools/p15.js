const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),shots=process.argv[3]!=='0';
(async()=>{let T0=Date.now();const b=h.boot(sz,{gl:sz});b.step(2);await b.open(14);console.log('open ms',Date.now()-T0);const N=[],seen={};const S=n=>{if(!shots||seen[n])return;seen[n]=1;b.step(1);b.shot('g15_'+n);N.push('g15_'+n)};b.fast(35);S('title');b.tap(200,300);const d=b.g.dbg;let sec=0,on=0,k=0,tg=null;const {P,FW,D,tiles}=d;
const near=()=>{let bi=null,bs=-9;for(const a of d.ani)if(!a.a){const q=a.d.dot(P);if(q>.6&&q+.2>bs){bs=q+.2;bi=a.d}}for(let i=0;i<D.length;i+=3)if(!tiles[i].b){const q=D[i].dot(P);if(q>bs){bs=q;bi=D[i]}}return bi};
while(d.mode!=='end'&&sec<160){k++;if(d.mode==='play'){if(!on){b.down(200,600);on=1}if(k%6===1)tg=near();if(tg){const v=tg.clone().addScaledVector(P,-tg.dot(P)).normalize(),r=FW.clone().cross(P).normalize();b.move(200+v.dot(r)*50,600-v.dot(FW)*50)}
 if(d.gt>1)S('p1');if(d.gt>8)S('p2');if(d.prog>.35)S('p3');if(d.prog>.6)S('p4');if(d.prog>.8)S('p5')}else if(on){b.up(0,0);on=0}
 if(d.mode==='wave'&&d.mt>1.2)S('wave');if(d.mode==='melt'){if(d.mt>1)S('m1');if(d.mt>2.2)S('m2');if(d.mt>4)S('m3')}if(d.mode==='hana'&&d.mt>1)S('hana');
 b.fast(1);sec+=1/30}
console.log('end',sec.toFixed(1),'play',d.gt.toFixed(1),'errs',b.w.errs,'calls',b.ev('stage.r.info.render.calls'));b.fast(45);S('end');console.log('tris',b.ev('stage.r.info.render.triangles'));T0=Date.now();b.fast(60);console.log('upd ms',(Date.now()-T0)/60);if(shots)await h.sheet(N,'g15all',6,330)})();
