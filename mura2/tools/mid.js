// とちゅうの データを 作る
exports.mid=async(T,q,inv={},extra='')=>{const{E}=T;E('setSlot(3);startGame(true)');await T.g.step(3);E('URA.skip&&URA.skip();AUTO=null;lines=[];li=-1;$("dlg").classList.remove("on");$("game").classList.remove("talking")');
 E(`(()=>{AUTO=null;S.q=QI('${q}');S.qShown=S.q;S.qSeen=S.q;checkQuest.busy=0;checkQuest.tp=0;Object.assign(S.flags,{intro:1,benchTut:1,drank:1,slept1:1,boarScare:1,wave:1,boarScene:1,saru:1,shop:1,upTut:0});for(const k in TIPS)S.flags['tip_'+k]=1;TIPQ.length=0;
 S.built={bench:1,box:1,takibi:1};S.dex=70;S.str=20;S.hp=S.hpMax=90;S.tools={nipper:0,cutter:0,shovel:0,hammer:0,tank:0};S.tank=3;S.time=600;S.rain=0;
 for(const b of ['odori','dome','dump','minato','metro','reitou'])if(QI('${q}')>QI({odori:'ブルドガン',dome:'ガブリーナ',dump:'ゴミバクーン',minato:'クレーンガー',metro:'ゴーストメトロ',reitou:'コオリオン'}[b]))S.boss[b]=1;
 S.maps={};for(const m in MAPS)S.maps[m]=1;S.mapQ=[];for(const k in IT)S.seen[k]=1;S.znew={};zkPop.q.length=0;S.inv=${JSON.stringify(inv)};S.gnew={};S.w=null;S.arm=null;S.acc=null;S.ft=null;S.comp.g1={name:'ヒカリ',x:0,y:0,home:'machi',dir:'d',trail:[]};${extra}
 $('fade').classList.remove('on');})()`);T.warp('machi',16.5,15);E('updHUD()');await T.rest()};
