// ガチャの 画面を 音ありで：長く いる、1回（全部の しゅるい・新しい・かぶり・金色まで）、10連、とばす、のこり わずか、おやすみ、そのまま 着る・変身。 node tools/gacha_zen.js [きろく.json] [seed]
const fs=require('fs'),f=process.argv[2],seed=+process.argv[3]||1;const h=require('./h.js')({ls:f?{'omocha-rpg-trial1':fs.readFileSync(f,'utf8')}:{}}),ev=h.ev;let ng=0,sr=seed*7919;
h.c.Math.random=()=>{sr=(sr*1103515245+12345)%2147483648;return sr/2147483648};
const T=(n,fn)=>{let e='';const s=ev('au.skip'),q=h.OT.n;try{const r=fn();if(typeof r==='string')e=r}catch(x){e=x.message+' '+String(x.stack).split('\n').filter(l=>/\.js:/.test(l))[0]}if(ev('au.skip')>s)e+=' 音 '+ev('au.skL.slice(-1)[0]');if(e)ng++;console.log(e?'×だめ':'○',n,e,'音'+(h.OT.n-q))};
const run=(s,fps=12)=>h.run(s,fps);
ev("mode='map';enter('machi',15,17.4,0,1)");run(2);ev("S.co=1e6;fl.start=1;if(gaN()<200)S.it={};ov={t:0};mode='gacha'");
T('ただ 見ている 60秒',()=>run(60));
const kind=ev("[1,2,3,4].map(r=>Object.keys(IT).filter(k=>itOpen(k)&&IT[k].r===r)[0]).filter(q=>q)");
for(const k of kind)for(const had of[0,1,ev('PMAX')-1])T('1こ '+k+' もち数'+had,()=>{ev(`if(${had})S.it['${k}']=${had};else delete S.it['${k}'];ov={t:0};ov.r={L:[{k:'${k}',had:addIt('${k}')}],run:1};GTY.play(ov.r.L.map(q=>({...q,r:IT[q.k].r})),()=>{ov.r.run=0;ov.r.t=TT})`);run(12);return ev('ov.r.run')?'おわらない':''});
T('1回 まわして 見おわって 40秒',()=>{ev('ov={t:0};draw(1)');run(50);return !ev('ov.r&&ov.r.L.length')?'まわって いない':ev('!!ov.r.run')?'おわらない':''});
T('10連 さいごまで 見て 30秒',()=>{ev('ov={t:0};draw(10)');run(60);return !ev('ov.r&&ov.r.L.length')?'まわって いない':ev('!!ov.r.run')?'おわらない':''});
T('10連 すぐ とばす',()=>{ev('ov={t:0};draw(10)');run(.5);ev('SE.tap();GTY.skip()');run(8)});
T('10連 つぎつぎ タップ',()=>{ev('ov={t:0};draw(10)');for(let i=0;i<60;i++){run(.4);ev('GTY.tap()')}run(3)});
// 出た 物の いちらんで、押せる 所を 全部 おす（変身も さいごまで）
let hen=0;T('いちらんの ボタンを 全部',()=>{for(let r=0;r<3;r++){const n=ev('ov={t:0};draw(10);GTY.skip();1')&&(run(1.5),ev('HIT.length'));for(let i=0;i<n;i++){ev("if(mode!=='gacha'||!ov||!ov.r){mode='gacha';ov={t:0};draw(10);GTY.skip()}");run(.8);ev(`(HIT[${i}]||{f(){}}).f()`);run(1.5);if(ev('mode')==='hen'){hen++;run(14)}run(.5)}}});
let c=0;T('出る 物が なくなるまで',()=>{ev("mode='gacha'");while(ev('gaN()')>0&&c<400){ev('S.co=1e6;ov={t:0};draw(10)');run(.4);ev('if(ov.r.run)GTY.skip()');run(.3);c++}return ev('gaN()')?'のこり '+ev('gaN()'):''});
T('ぜんぶ おわった 画面で 30秒',()=>{ev('ov={t:0}');run(30)});T('しめて 町で 20秒',()=>{ev('close()');run(20);return ev('mode')==='map'?'':ev('mode')});
console.log('10連',c,'変身',hen,'だめ',ng);process.exitCode=ng?1:0;
