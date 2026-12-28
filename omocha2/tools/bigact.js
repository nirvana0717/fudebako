// 大きい マップ・橋で ひっさつと ぬしの 絵を 見る：node tools/bigact.js <番号> <ひっさつの 子,…>
const start=require('./h.js');const I=+process.argv[2],K=process.argv[3].split(',');
(async()=>{const h=await start({w:402,h:874,dpr:1.5});await h.ready();await h.ev(`for(const t of TOYS){S.toys[t.k]=eco.mkToy(t.k);S.toys[t.k].rk=t.main?maxRk(t.k):3;S.toys[t.k].lv=20}S.flag={open:1,tut:1,mv:1,pl:1,v11:1,zm:1};S.party=['planet','roketto','hikouki','shabon','koma'];for(let j=0;j<44;j++)S.st[j]=3`);
 for(const k of K){await h.ev(`S.pick='${k}';start(${I},1);sim.bat=1e5;for(let i=0;i<5;i++)sim.place(i,bestPad(i));window.__stop=1;for(const p of sim.paths.keys())for(let i=0;i<26;i++)sim.spawn(i%5?'moya':'kabuto',p,{d:i*sim.paths[p].len/27,m:900});sim.spawn('boss1',0,{d:sim.paths[0].len*.32,m:900});for(const e of sim.E)e.sp=.05;const q=sim.T.find(t=>t.k==='${k}');q.sup=1;sim.fire(q);window.__stop=0`);
  for(const w of[500,900,1500]){await h.wait(w===500?500:w===900?400:600);await h.shot('ba_'+I+k+w)}}
 await h.end()})();
