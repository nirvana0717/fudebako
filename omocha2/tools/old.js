// 1.0の きろくで つづきから：node tools/old.js きろく.json 名前
const H=require('./h.js');const J=require('fs').readFileSync(process.argv[2],'utf8'),n=process.argv[3];
(async()=>{const h=await H({h:760,dpr:1.2});const{ev,p}=h;await h.ready();
 await p.addInitScript(j=>{if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('omocha-mono-save1',j)}},J);await p.reload();await h.ready();await ev('window.__stop=1');
 const run=t=>ev(`(()=>{window.__nogl=1;let n=${t}*30;while(n-->0)tick_(1/30);window.__nogl=0;tick_(.01)})()`);
 const tap=async s=>{const b=await p.waitForSelector(s,{timeout:4000}).catch(()=>0);if(!b){console.log('ない',s,await ev('mode'));return 0}await b.click();await h.wait(120);return 1};
 console.log('読めた',await ev('S.party.join()+" pick "+S.pick+" fav "+S.fav+" 星"+Object.keys(S.st).length+" "+cur'));
 await tap('#tp button');await h.wait(300);await h.shot(n+0);
 if(await p.$('#nk')){await tap('#nk');let q=0;while(q++<9&&await ev('mode')!=='home'){await run(3.4);await h.wait(700);await h.shot(n+q);console.log(await ev(`$('.rkb h2')&&$('.rkb h2').textContent`));if(!await tap('#ok'))break;if(await ev('mode')==='story'){while(await ev('!!Th.L')){await ev('Th.ch=Th.tx.length;Th.tap()')}await h.wait(100)}}}
 console.log('もどった',await ev('mode'),await ev('JSON.stringify([S.flag,Object.keys(S.read).filter(k=>/^f/.test(k))])'));await ev('tick_(.03)');await h.shot(n+'h');
 await tap('#go');if(await ev('mode')==='story')await tap('#sk');await h.wait(200);if(await ev('mode')==='prep'){await h.shot(n+'p');const b=await p.$$('.pmn button.cell:not(.dis):not(.in)');if(b[0]){await b[0].click();await h.wait(150);console.log('えらんだ',await ev('S.pick+" "+eco.lineup(S,cur)'))}await tap('#pg')}await h.wait(200);await run(.4);await h.shot(n+'g');console.log('戦い',await ev('mode+" "+cur+" "+sim.T.map(t=>t.k+t.rk)+" tut"+(tut&&tut.s)'));await h.end()})().catch(e=>{console.log(e);process.exit(1)});
