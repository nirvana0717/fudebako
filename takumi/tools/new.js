// 大行進・大物・ごほうび・とどめ の 絵：node tools/new.js ステージ…
const h=require('./h');(async()=>{for(const n of process.argv.slice(2).map(Number)){const N=[],b=h.boot([402,760],{seed:n+5});b.ev(`S.lv=${n+3};S.max=${n};S.tut={duel:1,move:1,mik:1,ogi:1,guard:1,baku:1,neko:1};S.items.w_higu={l:6,k:0};S.items.w_hana={l:6,k:0};S.eq.w=${n}%2?'w_higu':'w_hana';setScene(Battle(${n}));wipe=0`);b.step(50);let seen={};
 for(let i=0;i<900;i++){const d=b.sc.dbg;if(!d||!d.foes)break;if(d.card.length){b.step(18);b.tap(195,300);continue}const F=d.foes.filter(f=>!f.cut&&f.sp<=0&&f.x>10&&f.x<380);const S=(k,w)=>{if(!seen[k]){seen[k]=1;b.step(w||0);b.shot('n'+n+k);N.push('n'+n+k)}};
  if(F.some(f=>f.mar)&&!seen.march){b.step(45);S('march');break}if(F.some(f=>f.nm&&f.life>1.2))S('king');if(F.filter(f=>f.k==='neko').length>2)S('neko',4);
  if(F.length){const f=F[i%F.length],q=F[(i*3+1)%F.length];b.down(f.x,f.y-20);b.step(1);b.move((f.x+q.x)/2,(f.y+q.y)/2-20);b.step(1);b.move(q.x,q.y-20);b.step(1);b.up(q.x,q.y-20)}
  if(d.mode==='fight'&&d.foes.length&&d.foes.every(f=>f.cut)&&d.wv===b.ev('mkStage('+n+').waves.length')-1){b.step(3);S('last')}
  if(d.mode==='clear'){S('clear',6);break}b.step(3)}
 await h.sheet(N,'new'+n,5,390);console.log(n,N.join())}})().catch(e=>{console.error(e);process.exit(1)});
