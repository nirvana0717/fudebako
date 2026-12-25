// 水タンク・家の ねだん・じどうで きろく・ねだんや 数の NaN
const {start}=require('./lib'),{mid}=require('./mid');(async()=>{const T=await start(),{E,log,rest,assert}=T;await mid(T,'家を たてよう',{nuno:30,tekkotsu:60,cable:20,laserblade:1},"S.built.mat=1");
 E("S.tank=3;S.mz=10;drinkOke()");assert(E("S.tank===2&&S.mz===55"),'のむと 水が へる '+E('S.tank'));
 for(const k of E('Object.keys(BUILD)')){E(`openLot({id:'${k}',x:5,y:5,w:3,h:2})`);const t=T.$('pbody').textContent;assert(!/NaN|undefined/.test(t),k);E('closePanel()')}
 E("S.day=33;S.q=S.q;localStorage.removeItem(save.k||KEY)");await T.g.step(5);const iv=E("save(),JSON.parse(localStorage.getItem(save.k||KEY)).day");assert(iv===33,'きろく');
 const nan=E("Object.entries(S).filter(([k,v])=>typeof v==='number'&&isNaN(v)).map(x=>x[0]).join()");assert(!nan,'NaN '+nan);T.done()})().catch(e=>{console.log(e);process.exit(1)});
