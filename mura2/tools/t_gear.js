const {start}=require('./lib'),{mid}=require('./mid');(async()=>{const T=await start(),{E,run,$,log,quest,rest,btn,recipe,assert,tap,on}=T;
 const bench=async()=>{E("openBench()");await T.g.step(25);if(on('tut'))await run(400,()=>!on('tut'));await T.g.step(20)};
 log.push('=== 毛皮の ふく（はじめての ふく）→ 下の マスで きる');
 await mid(T,'ぼうご スーツ',{pipespear:1,shocker:1,sheet:12,cable:6,p_tsuta:2,glass:8,code:4,pipe:3,p_engine:1,tekkotsu:2,ita:2},"S.w='shocker';S.made={pipespear:1,shocker:1}");
 await bench();await recipe('suit1');assert(E("cnt('suit1')===1&&S.arm===null"),'作っても 自動で きない');
 await run(3000,()=>E("S.arm==='suit1'")&&!on('tut'));assert(E("S.arm==='suit1'"),'説明の とおりに タップして きられた');
 await quest('あばれローダーを たおそう');
 log.push('=== 2つめの ぶき：NEW と ひとりごと だけ');
 E("S.q=QI('こまっている ロボット');S.qShown=S.q;S.boss.odori=1");await rest();await bench();await recipe('laserblade');assert(E("S.w==='shocker'"),'自動で もちかえない');await T.g.step(20);if(on('pan'))await btn('[data-a="close"]');await rest();
 assert(!!T.d.querySelector('#eqb [data-s="w"] .nw'),'ぶきの マスに NEW');tap(T.d.querySelector('#eqb [data-s="w"]'));await T.g.step(3);assert(on('qbar'),'えらぶ まどが 開く');const t0=E('T');await T.g.step(20);assert(E('T')===t0,'開いている 間は 時間が 止まる');
 tap($('tbn'));await T.g.step(3);assert(E("qRefresh.m===null"),'どうぐの まどと 入れかわる');if(on('qbar')){tap($('tbn'));await T.g.step(2)}
 tap(T.d.querySelector('#eqb [data-s="w"]'));await T.g.step(3);assert(!T.d.querySelector('#eqb .nw'),'開くと NEW が きえる');log.push('まど：'+$('qbar').textContent.trim());tap(T.d.querySelector('#qbar [data-e="laserblade"]'));await T.g.step(3);assert(E("S.w==='laserblade'")&&!on('qbar'),'1回の タップで もちかえて とじる');
 tap(T.d.querySelector('#eqb [data-s="w"]'));await T.g.step(3);tap(T.d.querySelector('#qbar [data-e="-"]'));await T.g.step(3);assert(E('S.w===null'),'すで に もどせる');E("eqSet('w','laserblade')");
 log.push('=== ワニ皮のくつ → メニューの そうび画面で はく');
 E("S.q=QI('スパイク ブーツ');S.qShown=S.q;S.boss.dome=1;S.flags.gtut.k=1");await rest();await bench();await recipe('spike');await T.g.step(20);if(on('pan'))await btn('[data-a="close"]');await rest();
 tap($('bMenu'));await T.g.step(20);await btn('#pbody [data-a="teq"]');await btn('#pbody [data-a="Meqs_k"]');await btn('#pbody [data-a="Mes_spike"]');log.push('数字：'+T.d.querySelector('.est').textContent);await T.shoot('g_menu');assert(E("S.ft==='spike'"),'はけた');await btn('[data-a="close"]');await quest('ゴミバクーン');
 log.push('=== かざり（店・ごほうびから もらう）');E("give('pendant',1)");await run(3000,()=>E("S.acc==='pendant'")&&!on('tut'));assert(E("S.acc==='pendant'"),'もらった 時も 説明 → つけられた');
 await rest();T.done()})().catch(e=>{console.log(e);process.exit(1)});
