// 前の 版の きろくが そのまま 続くか、とちゅうで 閉じても へらないか。node tools/keep.js きろく.json…
const H=require('./h.js'),fs=require('fs');(async()=>{const h=await H({h:874,dpr:1});const{ev,p}=h;await h.ready();let bad=0;
 for(const f of process.argv.slice(2)){const J=fs.readFileSync(f,'utf8'),a=JSON.parse(J);await ev(`window.__stop=1;localStorage.setItem(KEY,${JSON.stringify(J)});Storage.prototype.setItem=()=>0`);await p.reload();await h.ready();await ev('window.__stop=1');
  const b=JSON.parse(await ev('JSON.stringify(S)')),er=[];for(const k of['coin','neji','kake','cookie','cake','candy','kills','pity','pulls','ticket','fav'])if(a[k]!==b[k])er.push(k+':'+a[k]+'→'+b[k]);if(JSON.stringify(a.st)!==JSON.stringify(b.st))er.push('星');for(const k in a.toys){const x=a.toys[k],y=b.toys[k];if(!y||x.lv!==y.lv||x.rk!==y.rk||x.b!==y.b||x.bp!==y.bp)er.push(k)}for(const k in a.read)if(!b.read[k])er.push('読んだ'+k);
  // つづきから → 戦いの とちゅうで 閉じる → 開き直す
  await p.click('#tp button');await h.wait(250);while(await p.$('#nk')){await p.click('#nk');await h.wait(150);await ev("window.__nogl=1;for(let i=0;i<200;i++)tick_(1/30);window.__nogl=0");await ev("Th.on&&Th.close();$$('.dim,.rkb').forEach(e=>e.remove());go('home')")}
  const c0=await ev('S.coin+"/"+S.neji+"/"+Object.keys(S.st).length+"/"+Object.keys(S.toys).length'),md=await ev('mode');
  await ev(`(()=>{start(Math.min(44,Object.keys(S.st).length));window.__nogl=1;for(let i=0;i<300;i++)tick_(1/30);window.__nogl=0})()`);await p.reload();await h.ready();await ev('window.__stop=1');const c1=await ev('S.coin+"/"+S.neji+"/"+Object.keys(S.st).length+"/"+Object.keys(S.toys).length');if(c0!==c1)er.push('とちゅうで 閉じた '+c0+'→'+c1);
  // 勝った けっかの まま 閉じる
  const n=await ev(`(()=>{const i=Math.min(44,Object.keys(S.st).length);S.read['e'+i]=1;start(i);sim.over='win';tick_(.02);return i})()`);await h.wait(200);await p.reload();await h.ready();await ev('window.__stop=1');if(!await ev(`!!S.st[${n}]`))er.push('勝ちが 残らない');
  bad+=er.length;console.log(f.split('/').pop(),'つづき→'+md,'ステージ'+Object.keys(a.st).length+'→'+await ev('Object.keys(S.st).length'),er.length?'だめ '+er.join(' '):'ok')}
 // こわれた きろくでも 始まる
 for(const J of['','{','null','{"v":1}','{"toys":{}}','[]']){await ev(`window.__stop=1;localStorage.setItem(KEY,${JSON.stringify(J)});Storage.prototype.setItem=()=>0`);await p.reload();const ok=await h.ready().then(()=>1,()=>0);if(!ok)bad++;console.log('こわれた',JSON.stringify(J),ok?'始まる':'止まる')}
 console.log('だめ',bad);await h.end()})().catch(e=>{console.log(e);process.exit(1)});
