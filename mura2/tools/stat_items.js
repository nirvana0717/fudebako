// 素材ごとの 入り口と 使い道（しらべるだけ） node stat_items.js 出力.json
const {start}=require('./lib');(async()=>{const T=await start({file:process.env.F});const r=JSON.parse(T.E(`(()=>{setSlot(3);startGame(true);const O={};const o=k=>O[k]=O[k]||{n:IT[k]&&IT[k][0],t:IT[k]&&IT[k][2],src:[],use:[]};
 const A=(L,k,v)=>{if(IT[k])o(k)[L].push(v)};
 for(const m in MAPS)for(const z of MAPS[m].zones)for(const k in z.drops||{})if(z.drops[k])A('src',k,['地面',m,z.n,z.drops[k]]);
 for(const k in MDEF)for(const[i,p]of MDEF[k].drop||[])A('src',i,['てき',MONS[k]?MONS[k][0]:k,MDEF[k].boss?'ボス':'',p]);
 for(const s of SHOP)A('src',s[0],['店',s[1],s[2]]);for(const[c,L]of FMENU)for(const i of L)A('src',i,['フード',c]);for(const c in CDEF)for(const i of CDEF[c].g||[])A('src',i,['仲間',CDEF[c].n||c]);
 for(const m in SRCH)A('src',SRCH[m].id,['しらべる',m,SRCH[m].k]);
 for(const q of SUBQ){for(const k in q.rw||{})A('src',k,['たのまれごと',q.t,q.rw[k]]);for(const k in q.take||{})A('use',k,['たのまれごと',q.t,q.take[k]])}
 for(const r of RECIPES){const c={};for(const i of r.in)c[i]=(c[i]||0)+1;for(const k in c)A('use',k,[r.out==='BREAK'?'分かい':'作る',r.out==='BREAK'?'分かい':nm(r.out),c[k]]);if(r.out!=='BREAK')A('src',r.out,['作る',r.lv])}
 for(const b in BUILD)for(const k in BUILD[b].need)A('use',k,['建てる',BUILD[b].n,BUILD[b].need[k]]);
 for(const g in GMOD)for(const k in GMOD[g].need||{})A('use',k,['ガン',GMOD[g].n,GMOD[g].need[k]]);
 for(const g in RPART)for(const k in RPART[g].need||{})A('use',k,['ロボ',RPART[g].n,RPART[g].need[k]]);
 {const t={};for(const[s]of RSL)for(let l=1;l<RLMAX;l++){const n=rUpNeed(s+'1',l);for(const k in n)t[k]=(t[k]||0)+n[k]}for(const k in t)A('use',k,['かいぞう','4つを Lv5まで',t[k]])}
 for(const[a,b]of COOK){A('use',a,['あたため',nm(b),1]);A('src',b,['あたため',nm(a)])}
 for(const k of UPM)A('use',k,['どうぐ',4,8]);
 return JSON.stringify(O)})()`));require('fs').writeFileSync(process.argv[2]||'/tmp/items.json',JSON.stringify(r));
 for(const k in r){const x=r[k];if('zfm'.includes(x.t))console.log(x.n+'['+k+'] 出:'+x.src.map(s=>s.filter(y=>y!=='').join('/')).join(' , ')+' ‖ 使:'+x.use.map(s=>s.join('/')).join(' , '))}process.exit()})();
