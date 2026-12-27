// なかまの ならび：1回＝つける・外す、2回＝大きな ページ。左上を おして いきなり 始まらないか。node tools/pick.js [高さ]
require('./h.js')({w:402,h:+process.argv[2]||874,dpr:1.5}).then(async h=>{const{p,ev,wait,shot}=h;await h.ready();const T='p'+(+process.argv[2]||874)+'_';let bad=0;
 await ev(`S.flag.open=S.flag.tut=S.flag.mv=S.flag.pl=S.flag.v11=1;for(let i=0;i<13;i++)S.st[i]=3;S.read.open=1;for(const k of['ahiru','taiko','roketto','kendama','robo','shabon','planet','usagi'])S.toys[k]=eco.mkToy(k,4);S.party=['roketto','kendama','robo','shabon'];Object.assign(S,{neji:3000,kake:90,cookie:5,coin:5000,pulls:20});V.icons();cur=6;go('home')`);await wait(500);
 const at=async s=>{const b=await(await p.$(s)).boundingBox();return[b.x+b.width/2,b.y+b.height/2]},t1=async s=>p.touchscreen.tap(...await at(s)),t2=async s=>{const q=await at(s);await p.touchscreen.tap(...q);await p.touchscreen.tap(...q)};
 const st=()=>ev('mode+" "+S.pick+" "+S.party.join()+" "+($(".toast")?$(".toast").textContent:"")'),ck=async(n,w)=>{const s=(await st()).trim(),ok=w instanceof RegExp?w.test(s):s===w;if(!ok)bad++;console.log(ok?'ok ':'×× ',n,'→',s)};
 const F='roketto,kendama,robo,shabon';
 // 左上 あたりを すみずみまで おす
 const audit=async(n,open)=>{for(let y=20;y<=240;y+=22)for(let x=12;x<=200;x+=31){await ev(open);await p.touchscreen.tap(x,y);await wait(15);const m=await ev('mode');if(m==='battle'||m==='story'){bad++;console.log('×× ',n,'の',x,y,'で',m,'が 始まった')}}console.log('左上 見た',n)};
 await audit('ステージ','$$(".dim").forEach(e=>e.remove());if(mode!=="home")go("home")');await ev('go("home")');await t1('#en');await wait(200);await shot(T+'end');await ck('おわらない 夜を おした',/^home /);await t1('#ex');await wait(100);
 await t1('nav [data-n="toys"]');await wait(300);await shot(T+'list');
 const a=await ev('performance.now()');await t1('#al [data-k="planet"]');await wait(40);await ck('1回 タップで つける','toys tsumiki '+F+',planet');await wait(450);
 await t1('#al [data-k="planet"]');await wait(40);await ck('もう 1回で 外す','toys tsumiki '+F);await wait(450);
 await t1('#pt [data-k="robo"]');await wait(40);await ck('上の 列でも 外せる','toys tsumiki roketto,kendama,shabon');await wait(450);await t1('#al [data-k="robo"]');await wait(450);await t1('#al [data-k="planet"]');await wait(500);
 await t1('#al [data-k="usagi"]');await wait(500);await shot(T+'full');await ck('6人目',/planet サブは 5人まで/);await wait(1900);
 const B=(await st()).split(' ').slice(1,3).join(' ');
 for(const[s,k]of[['#al [data-k="usagi"]','usagi'],['#al [data-k="robo"]','robo'],['#pt [data-k="kendama"]','kendama'],['#mn [data-k="ahiru"]','ahiru'],['#mn [data-k="tsumiki"]','tsumiki']]){await t2(s);await wait(500);const s1=await ev('mode+" "+UI2.rmk'),ok=s1==='room '+k&&(await st()).split(' ').slice(1,3).join(' ')===B&&!(await p.$('.toast'));if(!ok)bad++;console.log(ok?'ok ':'×× ','2回 タップ',s,'→',s1,ok?'組は そのまま':await st());if(k==='ahiru')await shot(T+'room');await t1('#bk');await wait(420)}
 await t1('#mn [data-k="ahiru"]');await wait(40);await ck('メインを かえる',/^toys ahiru /);await wait(450);await t1('#mn [data-k="ahiru"]');await wait(500);await ck('メインは 外せない',/ahiru .*メインは 1人/);
 await ev('S.party=["robo"];go("toys")');await t1('#al [data-k="robo"]');await wait(500);await ck('さいごの 1人',/robo サブは 1人は/);
 await audit('なかま','if(mode!=="toys")go("toys")');await audit('1人の 画面','if(mode!=="room")go("room")');await audit('アイテム','if(mode!=="items")go("items")');await audit('ガチャ','if(mode!=="gacha")go("gacha")');await audit('ガチャずかん','if(mode!=="gbook")go("gbook")');
 await ev('go("title")');await wait(200);for(const q of[[20,20],[60,120],[200,400],[380,820]]){await p.touchscreen.tap(...q);await wait(60)}await ck('タイトルの ボタンの 外',/^title/);
 console.log('だめ',bad);await h.end()}).catch(e=>{console.log(String(e).slice(0,300));process.exit(1)});
