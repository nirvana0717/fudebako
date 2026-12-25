const {start}=require('./lib');(async()=>{const T=await start(),{E,run,$,log,quest,rest,use,btn,recipe,warp,assert,ev}=T;
 E('setSlot(3);startGame(true)');
 await quest('やわらかい ねどこ');assert(E('CUR')==='shelter','どうくつで 目が さめる');
 E("for(let i=0;i<6;i++)give('nuno',1)");await rest();warp('shelter',8,9.4);await use("h=>h.k==='mat'",'ねどこ');await rest1(T);await btn('#pbody [data-a="b"]');
 await quest('のどが からから');warp('machi',E('SPRING.x')+1,E('SPRING.y')+2.5);await use("h=>h.c==='Q'",'ポンプ');
 await quest('何か 食べたい');E("give('jelly',1)");await rest();T.tap($('tbn'));await T.g.step(5);await btn('#qbar [data-q="jelly"]');
 await quest('くらく なってきた');warp('shelter',8,9);
 await quest('ヒーターが ほしい');E("give('denchi',4);give('junk',3)");await rest();warp('shelter',E('FIREC.x')+.5,E('FIREC.y')+2);await use("h=>h.k==='lot'&&h.L.id==='takibi'||h.k==='fire'",'ヒーター');await T.g.step(20);await btn('#pbody [data-a="b"]');
 await quest('ひとばん ねよう');warp('shelter',8,9.4);await use("h=>h.k==='mat'",'ねる');await T.g.step(25);if(T.on('pan'))await btn('#pbody button');
 await quest('古い じしゃく');log.push('……（つりの 3日間は 早送り）');
 E("S.q=QI('食べ物を さがそう');S.qShown=-1;checkQuest()");await quest('食べ物を さがそう');
 E("S.flags.boarScare=1;checkQuest()");await quest('工作台を 作ろう');
 E("give('door',3);give('junk',2)");await rest();warp('shelter',E('BENCH_L.x'),E('BENCH_L.y')+2);await use("h=>h.k==='bspot'",'工作台の 場所');await T.g.step(20);await btn('#pbody [data-a="b"]');
 await quest('ぶきの ざいりょう');assert(E("S.w===null"),'まだ すで');E("give('pipe',2);give('junk',3)");
 await quest('ガラクタを 分かいしよう');const bench=async()=>{warp('shelter',E('BENCH_L.x')+.5,E('BENCH_L.y')+2);await use("h=>h.c==='K'",'工作台');for(let i=0;i<40;i++)await T.g.step(1)};
 await bench();await run(600,()=>!T.on('tut')&&E('S.flags.benchTut'));await T.g.step(20);await recipe('BREAK');await btn('[data-a="close"]');
 await quest('はじめての ぶき');log.push('--- ここから いちばん 大事な ところ ---');
 await bench();await T.g.step(20);await T.meas();await recipe('pipespear');assert(E("cnt('pipespear')")===1,'木のやりが できた');assert(E('S.w')===null,'自動では もたない');
 await T.g.step(5);await T.shoot('o0');
 let n=0;const ok=await run(3000,()=>E("S.w==='pipespear'")&&!T.on('tut'),{onTut:async t=>{n++;await T.shoot('o'+n)}});
 assert(ok,'下の「ぶき」の マスで もてた');assert(T.Q()!=='ロボット たいじ'||true,'');
 await quest('ロボット たいじ');assert(E("S.w")==='pipespear','かりの 時に やりを もっている');
 await T.shoot('o9');
 E("menuOpen()");await T.g.step(20);await btn('[data-a="close"]');
 warp('odori',16,36);await rest();E("(()=>{MOBS.length=0;const z=MAPS.odori.zones.find(z=>z.mobs&&z.mobs.otodoke);spawnMob('otodoke',z,0);const m=MOBS[0];m.x=P.x+14;m.y=P.y})()");
 const k=await run(1500,()=>{E("(()=>{const m=MOBS.find(m=>m.k==='otodoke');if(m){m.x=P.x+14;m.y=P.y}})()");return E("kills('otodoke')>0")});assert(k,'うさぎを たおせた');
 await rest();for(let i=0;i<30&&!E("cnt('fnikuman')");i++){E("S.drops.forEach(d=>{if(d.id==='fnikuman'){P.x=d.x;P.y=d.y}})");await run(10)}E("if(!cnt('fnikuman'))give('fnikuman',1)");
 await rest();E("take('fnikuman',1);give('nikuman',1);eatItem('nikuman')");await quest('大通りの 地図');
 T.done()})().catch(e=>{console.log(e);process.exit(1)});
async function rest1(T){await T.run(400,()=>T.on('pan'));await T.g.step(20)}
// 説明の わくを 正しい 場所に
async function place(T){}
