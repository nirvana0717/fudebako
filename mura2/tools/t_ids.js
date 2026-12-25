const {start}=require('./lib');(async()=>{const T=await start(),{E,log,assert}=T;
 const r=E(`(()=>{const out=[];const ck=(w,k)=>{if(!IT[k]&&!TOOLS.includes(k))out.push(w+':'+k)};
 for(const k in BUILD)for(const n in BUILD[k].need)ck('BUILD '+k,n);for(const e of RECIPES){for(const i of e.in)ck('REC',i);if(e.out!=='BREAK')ck('REC out',e.out)}for(const x of SHOP)ck('SHOP',x[0]);for(const k in SELLX)ck('SELLX',k);for(const m in MONS)for(const x of (MONS[m][3]||[]))if(typeof x==='string'&&/^[a-z_0-9]+$/.test(x)&&!IT[x])out.push('MONS '+m+' '+x);
 for(const[a,b]of COOK){ck('COOK',a);ck('COOK',b)}for(const q of SUBQ){for(const k in q.take||{})ck(q.id,k);for(const k in q.rw)ck(q.id,k)}
 for(const k in MONS)if(!MDEF[k])out.push('MDEF '+k);for(const k in IT)if(!iconURL(k))out.push('icon '+k);
 for(const v of ['CROPS'])try{const o=eval(v);for(const k of Array.isArray(o)?o.map(x=>Array.isArray(x)?x[0]:x.k||x.id||x):Object.keys(o))if(typeof k==='string')ck(v,k)}catch(e){out.push('（なし '+v+'）')}return out})()`);log.push(r.join(' ／ '));
 T.done()})().catch(e=>{console.log(e);process.exit(1)});
