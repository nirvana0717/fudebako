// たのまれごと 全部：たのむ→じょうけんを みたす→わたす（場所と ものがたりは 早送り）
const {start}=require('./lib'),{mid}=require('./mid');(async()=>{const T=await start({file:process.env.F}),{E,rest,run,log,assert}=T;await mid(T,'これからも 町づくり',{},"S.flags.kaoMet=1;S.robo={n:'ロボ1ごう',col:1,h:'h1',a:'a1',b:'b1',l:'l1',own:{h1:3,a1:3,b1:3,l1:3},on:1};S.gmo={b1:1,b2:1,m1:1,m2:1,c1:1}");
await rest(20000);const ids=E('SUBQ.map(q=>q.id)');log.length=0;const bad=[];let n=0;
const fin=async g=>{const a=E(`(sqActive('${g}')||{}).id`);if(!a)return;E(`(()=>{const q=sqActive('${g}');if(sqReady(q))return;S.flags.azuke=1;if(q.take)for(const k in q.take)give(k,q.take[k],1);if(q.ctr){if(q.ctr.mk)S.mk[q.ctr.mk]=(S.mk[q.ctr.mk]||0)+q.ctr.n;else S.flags[q.ctr.f]=(S.flags[q.ctr.f]||0)+q.ctr.n}
 if(q.chk){for(const k in MONS)S.mk[k]=S.mk[k]||1;for(const m in BPOS)S.flags['dd_'+m]=1;S.flags.kaoTre=S.flags.kaoTre2=S.flags.kaoTre3=1;if(S.hide)S.hide.n=3;S.inv.coin=90;for(const k in S.comp)S.comp[k].love=9;S.flags.roK=20;for(const k in S.robo.own)S.robo.own[k]=4}})()`);
 if(!E(`sqReady(sqActive('${g}'))`)){bad.push(a+' じょうけん '+E(`JSON.stringify(sqProg(sqActive('${g}')))`)+E(`(sqActive('${g}').chk||'')+''`).slice(0,90));return}
 E(`sqTalk('${g}')`);if(!await run(5000,()=>T.free())&&!E('$("pan").classList.contains("on")'))bad.push(a+' わたす時 とまる');E('closePanel()');await run(200,()=>T.free())};
for(let round=0;round<9;round++)for(const id of ids){if(E(`sqDone('${id}')`))continue;const need=E(`(()=>{try{const q=SUBQ.find(q=>q.id==='${id}');return !q.need||!!q.need()}catch(e){return 'ERR '+e.message}})()`);if(typeof need==='string'){bad.push(id+need);continue}if(!need)continue;
 const g=E(`SUBQ.find(q=>q.id==='${id}').g`);E('closePanel()');
 for(let k=0;k<12&&!E(`sqS()['${id}']`);k++){E(`sqTalk('${g}')`);if(!await run(3000,()=>T.free())){bad.push(id+' おわらない');E('AUTO=null;lines=[];li=-1;$("dlg").classList.remove("on")')}await fin(g)}
 if(E(`sqS()['${id}']`)===1)await fin(g);n++}
log.push('まわった '+n+' おわった '+E('SUBQ.filter(q=>sqDone(q.id)).length')+'/'+ids.length);console.log(E('JSON.stringify(Object.keys(S))'));console.log(bad);console.log(E('SUBQ.filter(q=>!sqDone(q.id)).map(q=>q.id).join()'));T.done()})().catch(e=>{console.log(e);process.exit(1)})
