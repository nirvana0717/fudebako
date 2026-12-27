// 赤い 丸の お知らせが、開いて 見たら 消えるか。node tools/bell.js [高さ]
require('./h.js')({w:402,h:+process.argv[2]||874,dpr:1.5}).then(async h=>{const{p,ev,wait,shot}=h;await h.ready();let bad=0;
 await ev(`S.flag.open=S.flag.tut=S.flag.mv=S.flag.pl=S.flag.v11=1;for(let i=0;i<8;i++)S.st[i]=3;for(const k of['ahiru','taiko','roketto','kendama'])S.toys[k]=eco.mkToy(k,4);S.party=['roketto','kendama'];S.toys.tsumiki.lv=11;S.toys.tsumiki.b=2;Object.assign(S,{neji:3000,kake:0,cookie:5,coin:5000});V.icons();go('home')`);await wait(500);
 const dots=()=>ev(`[...document.querySelectorAll('nav .dot,.t4 .dt,.mm .nw')].map(e=>e.textContent.trim()).join()||'なし'`),tap=async s=>{const e=await p.$(s);if(!e)throw Error('ない '+s);if(/^#(mn|al) /.test(s)){const b=await e.boundingBox();for(let i=0;i<2;i++)await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2)}else await e.tap();await wait(250)};
 const ck=async(n,w)=>{const d=await dots();if(d!==w)bad++;console.log(d===w?'ok ':'×× ',n,d,d===w?'':'（正しくは '+w+'）')};
 await ck('さいしょ','なかま,ガチャ');await tap('nav [data-n="toys"]');await shot('b1');await ck('なかまを 見た','ガチャ');await tap('nav [data-n="gacha"]');await ck('ガチャを 見た','なし');await tap('nav [data-n="home"]');await ck('ステージに もどる','なし');
 await tap('nav [data-n="toys"]');await tap('#mn [data-k="tsumiki"]');await ck('1人の 画面','なかよし');await tap('[data-t="2"]');await shot('b2');await ck('なかよしを 見た','思い出 1');await tap('[data-t="0"]');await ck('そだてるへ','なし');await tap('nav [data-n="home"]');await ck('ステージ','なし');
 await p.reload();await h.ready();await wait(300);await(await p.$('#tp button')).tap();await wait(600);await ck('開き直しても','なし');
 await ev('S.kake=99;S.toys.tsumiki.lv=12;go("home")');await ck('変身できるように なった','なかま');await tap('nav [data-n="toys"]');await tap('nav [data-n="items"]');await ck('見た 後','なし');
 await ev('S.coin=0;go("home")');await ev('S.coin=200;go("home")');await ck('コインが また たまった','ガチャ');await tap('nav [data-n="gacha"]');await tap('nav [data-n="home"]');await ck('見た 後','なし');
 await ev('S.neji=0;go("home")');await ev('S.neji=500;go("home")');await ck('ネジが また たまった','なかま');console.log('だめ',bad);await h.end()}).catch(e=>{console.log(String(e).slice(0,300));process.exit(1)});
