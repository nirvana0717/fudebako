// 場面の とちゅうで アプリを とじて、開き直す
const {start}=require('./lib'),{mid}=require('./mid');const {LIB}=(()=>{try{return{LIB:require('fs').readFileSync('./child.js','utf8').match(/const LIB=`([\s\S]*?)`;/)[1]}}catch(e){return{}}})();
const SC=[
 ['ピコを おこす','ねむっている ロボット','delete S.comp.pico;S.inv.denchi=2;goMap("shelter",[4.5,8.6],1)','wakePico()','S.comp.pico'],
 ['ドア','開かない ドア','S.flags.door=0;goMap("shelter",[8,10],1)','openDoor()','S.flags.door'],
 ['ロロ','ゴミ山の 声','delete S.comp.roro;S.inv.shovel=1;goMap("dump",[10.5,14.6],1)','meetRoro()','S.comp.roro&&hasMap("dump")'],
 ['ミオ','シャッターの むこう','delete S.comp.mio;S.flags.mioMet=1;S.flags.shut=1;goMap("metro",[29,12.6],1)','meetMio2()','S.comp.mio&&hasMap("metro")'],
 ['シャッター','シャッターの むこう','delete S.comp.mio;S.flags.mioMet=1;S.flags.shut=0;S.inv.fuse=3;goMap("metro",[29,12.6],1)','shutter()','S.flags.shut'],
 ['ハナ','みち1-1','S.flags.l1="dome";delete S.comp.hana;S.flags.hanaMet=1;S.tools.tank=0;S.tank=3;goMap("dome",[HANAP.x+.5,HANAP.y+1.6],1)','meetHana()','S.comp.hana&&hasMap("dome")'],
 ['カイ','みち2-1','S.flags.l1="dome";delete S.comp.kai;S.flags.kaiMet=1;S.flags.kai0=0;S.flags.fc=5;goMap("minato",[KAIP.x+.5,KAIP.y+1.6],1)','meetKai()','S.comp.kai&&hasMap("minato")'],
 ['ガド','こおった なみだ','delete S.comp.gad;S.flags.gadMet=1;S.inv.gohan=3;goMap("reitou",[GADP.x+.5,GADP.y+1.6],1)','meetGad()','S.comp.gad&&hasMap("reitou")'],
 ['信号','とまった 信号','S.sw.odori={0:1,1:1};goMap("odori",[SWS.odori[2][0]+.5,SWS.odori[2][1]+1.6],1);delete S.maps.odori','hitSw(2)','swAll("odori")&&hasMap("odori")'],
 ['ピコが いなくなる','川の むこう','S.flags.picoGone=0;S.inv.boat=1','goMap("tower",[17,32.6])','S.flags.picoGone&&!S.comp.pico'],
 ['カプセル','ガラスの カプセル','S.flags.ojii=0;S.sw.tower={0:1,1:1};S.flags.picoGone=1;delete S.comp.pico;goMap("tower",[OJIP.x+1.5,OJIP.y+1.6],1)','meetOji()','S.flags.ojii'],
 ['コア','電気の コア','S.boss.dump=1;delete S.flags.core_dump;goMap("machi",[PIL.x+1,PIL.y+2.8],1)','lookPil()','coreOn("dump")||coreHave()==="dump"'],
 ['ボスを たおす','ゴミバクーン','delete S.boss.dump;S.robo=null;goMap("dump",[7,27],1);initMobs()','(()=>{const m=MOBS.find(m=>m.k==="baku");m.sl=0;hurtMob(m,9999,0,0)})()','S.boss.dump&&cntA("p_motor")||!S.boss.dump&&!cntA("p_motor")'],
 ['エンディング','さいごの コア','S.boss.tower=1;S.flags.picoGone=1;S.flags.picoN="ピコ";delete S.comp.pico;delete S.flags.core_tower;goMap("machi",[PIL.x+1,PIL.y+2.8],1)','lookPil()','coreOn("tower")&&S.comp.pico&&S.flags.vill'],
 ['ねる','空の 荷物','goMap("ie",null,1)','sleep(true)','S.time<700'],
 ['たおれる','でんげんを 切ろう','goMap("dump",[14,14],1)','S.hp=0;faint()','S.hp>0'],
 ['家を なおす','電車を 家に しよう','S.built={};S.inv={nuno:9,junk:9,code:9};goMap("machi",[HOUSE.x+1.5,HOUSE.y+3.7],1)','openLot(LOTS[0]);const b=document.querySelector(\'#pbody [data-a="b"]\');b&&panel.fn&&panel.fn("b")','1']];
(async()=>{const want=process.argv.slice(2).map(Number);let bad=0;for(const[i,[n,q,pre,act,exp]]of SC.entries()){if(want.length===2&&(i<want[0]||i>=want[1]))continue;for(const at of [3,40,110,300,900]){
 const A=await start({file:process.env.F});await mid(A,q,{},pre);if(/goMap/.test(pre))A.E(pre.slice(pre.indexOf('goMap(')).replace(/;delete.*|;initMobs\(\)/,''));A.E('CFG.tsp=2;TIPQ.length=0');if(/^S.boss|"ゴミバクーン/.test(pre)||n==='ボスを たおす')A.E('initMobs()');try{A.E(act)}catch(e){console.log(n,'しかけ エラー',e.message);bad++;break}
 for(let k=0;k<at;k++){await A.g.step(1);if(k%5===0){if(A.on('dlg'))A.ev(A.$('dlg'),'pointerdown');const o=A.$('end');if(k%30===0&&o&&o.classList.contains('on')&&o.onpointerdown)o.onpointerdown(new A.w.MouseEvent('pointerdown'))}}
 A.E('save()');const sv=A.E('localStorage.getItem(KEY)');
 const C=await start({file:process.env.F});C.E(LIB);C.E('CFG.tsp=2');C.E(`localStorage.setItem(KEY0,${JSON.stringify(sv)});setSlot(1);startGame(false)`);
 let ok=false;for(let k=0;k<9000&&!ok;k++){await C.run(1);const o=C.$('end');if(k%30===0&&o&&o.classList.contains('on')&&o.onpointerdown)o.onpointerdown(new C.w.MouseEvent('pointerdown'));ok=k>150&&C.T!==0&&C.E('mode==="play"&&!AUTO&&!LOCK&&!talking()&&!busy()&&!VIS&&!ON("tut")&&!ON("qb")&&!ON("zkpop")&&!zkPop.q.length&&!ON("chz")&&!checkQuest.busy&&!qFlow()&&!(whenFree.n>0)&&!(S.mapQ&&S.mapQ.length)')&&!(o&&o.classList.contains('on'))}
 const e=C.E(`!!(${exp})`);const sz=C.E('RT().size');const good=ok&&e&&!C.g.errs.length&&!A.g.errs.length&&sz>12;if(!good){bad++;console.log('✖',n,'とじた時',at,'おちつく',ok,'けっか',e,'広さ',sz,C.E('CUR+" "+(QUESTS[S.q]||{}).t+" busy"+checkQuest.busy+" cb"+[talking(),ON("tut"),ON("pan"),whenFree.n,JSON.stringify(S.mapQ)]'),C.g.errs.concat(A.g.errs).slice(0,2))}}
 console.log(n,'おわり')}console.log(bad?'✖ '+bad:'✓ ぜんぶ OK');process.exit()})().catch(e=>{console.log(e);process.exit(1)})
