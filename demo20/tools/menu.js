// 入り口・カード・×で もどる・読みこみ しっぱい・20こを 続けて 切りかえ（あとかたづけ）
const h=require('./h');const ok=(n,v)=>{console.log(v?'ok  ':'NG  ',n);if(!v)process.exitCode=1};
// 同時に 走らせる 時：a=入り口とカード, b=3しゅう, c=つぎの ゲーム（なければ 全部）
const P=process.argv[2]||'abc',on=k=>P.includes(k);
(async()=>{
 if(on('a')){for(const sz of[[402,874],[402,700]]){const b=h.boot(sz,{gl:sz});await b.run(40);b.shot('menu'+sz[1]);b.ev("LIST.slice(0,7).forEach((d,i)=>rec[d.id]={v:d.v||1,s:i%4});rec[LIST[7].id]={v:99,s:3}");b.down(60,120);b.step(1);b.shot('menub'+sz[1]);b.up(380,5)}
 let off=false;const b=h.boot([402,874],{gl:[402,874],offline:()=>off,noPre:1});await b.run(40);
 ok('はじめは 入り口の 分だけ 読む',b.scripts.length===0);
 b.tap(60,120);await b.run(8);b.shot('card');await b.run(40);ok('1を さわると クラゲ',b.ev('curDef&&curDef.id')==='kurage');ok('立体の ファイルは まだ 読まない',!b.scripts.includes('three.min.js'));
 b.tap(26,26);await b.run(30);ok('×で もどる',b.ev('curI')===-1&&!b.ev('curDef'));
 off=true;b.tap(60,b.H-60);await b.run(40);b.shot('offline');ok('でんぱなし：しらせが 出る',b.ev('!!(fadeTo&&fadeTo.ng)'));b.tap(200,400);await b.run(30);ok('さわると 入り口',b.ev('curI')===-1&&!b.ev('fadeTo'));
 off=false;b.tap(60,b.H-60);await b.run(60);ok('つながったら 遊べる',b.ev('curI')===16);b.tap(26,26);await b.run(30);
 ok('エラー0',b.w.errs===0);await h.sheet(['menu874','menub874','card','offline'],'menus',4,450);await h.sheet(['menu700','menub700'],'menus7',2,450)}
 const b=h.boot([402,874],{gl:[402,874],noPre:1});await b.run(40);
 if(on('b')){
 // 本物の ボタンの 道で：入り口→ゲーム→さわる→× を 20こ、3しゅう
 const row=(b.H-64-16)/5;let base;
 for(let lap=0;lap<3;lap++){let bad=[],px=0;for(let i=0;i<20;i++){b.tap(13+(i%4)*94+41,64+(i/4|0)*row+40);await b.run(45);if(b.ev('curI')!==i)bad.push('open'+(i+1));
   for(let k=0;k<3;k++){b.down(195,450);b.step(2);b.move(260,380);b.step(2);b.up(260,380);b.step(3)}px=Math.max(px,+b.px()[1]);
   if(b.ev('curI')===i){b.tap(26,26);await b.run(30)}if(b.ev('curI')!==-1)bad.push('back'+(i+1))}
  await b.run(60);if(global.gc)global.gc();
  const s=[b.audio.live.size,b.raf.length,b.timers,b.ev('made.length'),b.ev('stage.held.size'),b.ev('stage.r.info.memory.geometries+stage.r.info.memory.textures')];
  ok(`${lap+1}しゅう目 20こ 入って もどる`,!bad.length);if(bad.length)console.log(bad.join());console.log('   のこり: 鳴り続ける音',s[0],'フレーム',s[1],'タイマー',s[2],'絵の下じき',s[3],'GPU',s[4],s[5],'／遊び中の 絵 さいだい',px,'Mpx');
  ok('のこり物なし',s[1]===1&&s[3]===0&&s[4]===0&&s[5]===0)}}
 if(on('c')){
 // 「つぎの ゲーム」で 1→20→入り口
 await b.open(0);const seen=[];for(let i=0;i<20;i++){seen.push(b.ev('curI'));b.ev('shell.next()');await b.run(45)}ok('つぎの ゲームで 1から20まで、さいごは 入り口',seen.join()===[...Array(20).keys()].join()&&b.ev('curI')===-1);
 // 重い ゲームで 下げた 絵の 細かさが 次に のこらない
 await b.open(0);b.ev('view.q=.6;resize()');await b.open(1);ok('絵の 細かさが もどる',b.ev('view.q')===1)}
 ok('エラー0',b.w.errs===0);ok('記ろくの キーは 1つだけ',Object.keys(b.store).every(k=>k==='demo20-clear'));})();
