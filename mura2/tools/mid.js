// とちゅうの データを 作る（0.2）
exports.mid=async(T,q,inv={},extra='')=>{const{E}=T;E('setSlot(3);startGame(true)');await T.g.step(3);E('URA.skip&&URA.skip()');await T.g.step(40);E('AUTO=null;lines=[];li=-1;$("dlg").classList.remove("on");$("game").classList.remove("talking")');
 E(`(()=>{AUTO=null;const q=S.q=QI('${q}');S.qShown=S.q;S.qSeen=S.q;checkQuest.busy=0;checkQuest.tp=0;Object.assign(S.flags,{intro:1,drank:1,slept1:1,shop:1,seeT:1,pil:1,door:1,fm:1,fnt:1,kaoMet:1});for(const k in TIPS)S.flags['tip_'+k]=1;TIPQ.length=0;
 S.built={box:1,ie:1};S.dex=70;S.str=20;S.hp=S.hpMax=90;S.tools={nipper:0,cutter:0,shovel:0,hammer:0,tank:0,magnet:0};S.tank=3;S.time=600;S.rain=0;
 const on=(k,x,y)=>{if(!S.comp[k])joinComp(k,x||17,y||21)};on('pico');
 const past=t=>q>QI(t);if(past('ゴミ山の 声'))on('roro');if(past('シャッターの むこう')){on('mio');S.flags.mioMet=S.flags.shut=1}if(past('みち1-4')||past('みち2-4')){on('hana');on('kai');S.flags.l1='dome'}if(past('こおった なみだ'))on('gad');
 const C=[['dump','目を さました お店'],['metro','ジェット シューズ'],['dome','みち2-1'],['minato','水と みどりの そうび'],['reitou','ライオン ソード'],['odori','ホバー ボート'],['tower','これからも 町づくり']];S.sw={};
 for(const[b,t]of C)if(q>=QI(t)){S.boss[b]=1;S.flags['core_'+b]=1}if(q>QI('タワーの 電源'))S.sw.reitou={0:1,1:1,2:1};if(q>QI('とまった 信号'))S.sw.odori={0:1,1:1,2:1};if(q>QI('ガラスの カプセル')){S.sw.tower={0:1,1:1};S.flags.ojii=1;S.flags.ojiMet=1}
 S.maps={};for(const m in MAPS)S.maps[m]=1;S.mapQ=[];for(const k in IT)S.seen[k]=1;S.znew={};zkPop.q.length=0;S.inv=${JSON.stringify(inv)};S.gnew={};S.w=null;S.arm=null;S.acc=null;S.ft=null;for(const m in MAPS)mapState(m).seen=1;applyGates();applyIe();${extra}
 $('fade').classList.remove('on');})()`);T.warp('machi',16.5,22);E('updHUD()');await T.rest()};
