const {start}=require('./lib'),{mid}=require('./mid');(async()=>{const T=await start(),{E,log,assert}=T;const Z=process.env.SZ||'d';
await mid(T,'これからも 町づくり',{},"S.robo={n:'ロボ1ごうだよ',col:4,h:'h4',a:'a4',b:'b4',l:'l4',own:{h1:5,h2:2,h3:3,h4:5,a1:3,a2:1,a4:4,b1:1,b4:3,l1:2,l4:3},on:1};S.gmo={b1:1,b2:1,m1:1,m2:1,c1:1};S.w='lionsword';for(const k in IT)if(!TOOLS.includes(k))S.inv[k]=99;S.tools.cutter=1");
const go=async(n,c)=>{E('closePanel()');E(c);await T.g.step(5);const L=await T.shoot('n3_'+Z+'_'+n);assert(!L.length,n+' '+L.join(' / '))};
await go('gun',"wbt='gun';cusSel=null;renderBench()");await go('gunp',"wbt='gun';cusSel='b3';renderBench()");await go('gunp2',"wbt='gun';cusSel='c4';renderBench()");
for(const s of 'habl')await go('ro_'+s,`wbt='robo';cusSel=null;roSl='${s}';renderBench.msg='トンカン！ <b>キャタピラ</b>が Lv5に なった！ さいこうの 部品だ！';renderBench()`);
await go('rop',"wbt='robo';cusSel='a5';renderBench()");await go('ron',"wbt='robo';cusSel='nm';renderBench()");await go('ro0',"S.robo0=S.robo;S.robo=null;wbt='robo';cusSel=null;renderBench()");E('S.robo=S.robo0');
await go('make',"wbt='make';renderBench()");await go('up',"wbt='up';renderBench()");
T.done()})().catch(e=>{console.log(e);process.exit(1)})
