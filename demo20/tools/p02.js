// 2 すみしぶき：p02.js 402,874 [はやさ(秒)] [まちがい 0〜1]  人なら 0.7〜0.9秒くらい
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number),rt=+(process.argv[3]||.5),er=+(process.argv[4]||0),pics=!process.argv[3],pre='g02_';
(async()=>{const b=h.boot(sz,{gl:sz,noPre:1});b.step(5);await b.open(1);b.step(40);const N=[];const S=n=>{if(!pics)return;b.shot(pre+n);N.push(pre+n)};S('title');b.tap(195,400);const d=b.g.dbg;let sec=0,seen={},over=0,cc=null,go=0,wrong=0;
const sw=dir=>{const[x,y]=d.DIR[dir];b.down(195,400);for(let i=1;i<7;i++){b.move(195+x*i*16,400+y*i*16)}b.up(1,1)};
for(let i=0;i<30*400&&d.mode!=='end';i++){b.fast(1);sec+=1/30;const k=d.st+d.mode;
 if(pics&&!seen[k]&&((d.mode==='intro'&&d.mt>1.3)||(d.mode==='cue'&&d.cue.t>.3)||(d.mode==='kill'&&d.mt>.3)||(d.mode==='hurt'&&d.mt>.12))){seen[k]=1;b.step(1);S(k)}
 if(pics&&d.mode==='kill'&&d.mt>2.2&&!seen[k+'b']){seen[k+'b']=1;b.step(1);S(k+'b')}
 if(d.mode==='cue'&&d.cue!==cc){cc=d.cue;go=rt*(.8+Math.random()*.5);wrong=Math.random()<er}
 if(d.mode==='cue'&&cc&&d.cue.t>go){if(d.cue.f){if(wrong)sw(cc.d)}else sw(wrong?(cc.d+1)%4:cc.d);if(d.cue===cc&&d.mode==='cue')go=99}
 if(d.mode==='ready'&&d.mt>.8)sw(d.cue.d);if(d.mode==='lose'&&d.mt>1.6){over++;b.step(1);if(!seen.l){seen.l=1;S('lose')}b.tap(195,b.H*.58+25)}}
console.log('end',sec.toFixed(1),d.mode,'hits',d.hits,'over',over,'errs',b.w.errs,JSON.stringify(b.ev('rec')));b.step(100);S('end');if(pics)await h.sheet(N,'g02all',7,280)})();
