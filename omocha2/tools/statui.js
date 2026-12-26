// ステータスの 画面を 本物の 指の 操作で たどる。node tools/statui.js [高さ]
const H=+process.argv[2]||874;require('./h.js')({w:402,h:H,dpr:1.5}).then(async h=>{const{p,ev,shot,wait}=h;const T='u'+H+'_';await h.ready();
 const tap=async s=>{const e=await p.$(s);if(!e)throw Error('ない '+s);await e.tap();await wait(260)};
 const over=n=>ev(`(()=>{const o=[];document.querySelectorAll('.det *,.stg *,.dfb *,.bst *,.toast,.rkb *,.room *,.card2 *').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||e.closest('svg')||e.closest('.cell')||e.closest('.fms')||e.closest('.pic'))return;if(r.left<-1||r.right>403||r.bottom>${H}+1||e.scrollWidth>e.clientWidth+2&&e.clientWidth&&!e.closest('.b')&&getComputedStyle(e).display!=='inline')o.push((e.className||e.tagName)+':'+e.textContent.slice(0,24)+' '+[r.left,r.right,r.bottom].map(Math.round))});const a=document.querySelector('.det .acts'),w=document.querySelector('.det .why')||[...document.querySelectorAll('.det>p,.det>.fms')].pop();if(a&&w&&w.getBoundingClientRect().bottom>a.getBoundingClientRect().top+1)o.push('ボタンに かかる '+Math.round(w.getBoundingClientRect().bottom-a.getBoundingClientRect().top));return o})()`).then(o=>o.length&&console.log(n,'はみ出し',o));
 await ev(`S.flag.open=S.flag.tut=S.flag.mv=S.flag.pl=S.flag.v11=1;for(let i=0;i<8;i++)S.st[i]=3;for(const k of['ahiru','taiko','roketto','kendama','robo','shabon','planet','usagi'])S.toys[k]=eco.mkToy(k,4);S.party=['roketto','kendama','robo','shabon','planet'];S.toys.tsumiki.lv=11;S.neji=3000;S.kake=200;S.coin=500;S.cookie=5;S.cake=3;S.toys.robo.lv=25;S.toys.robo.rk=2;for(let i=0;i<8;i++)S.read['p'+i]=S.read['e'+i]=1;S.read.open=1;for(const k in FOES)S.seen['f_'+k]=1;save()`);
 await ev('go("toys")');await wait(500);await shot(T+'a');await over('なかま');
 await tap('#lv');await wait(300);await shot(T+'b');await over('レベル');
 for(const k of['ahiru','taiko','roketto','planet','usagi','robo','shabon']){await tap(`[data-k="${k}"]`);await over(k);await tap('#s1');await over(k+' せつめい');if(k==='roketto')await shot(T+'c');await tap('#s0')}
 await tap('[data-k="roketto"]');await tap('#l5');await wait(300);await shot(T+'d');await over('まとめて');
 await tap('[data-k="tsumiki"]');await shot(T+'e');await tap('#s1');await over('ツミキ せつめい');await shot(T+'f');await tap('#rk');await p.waitForSelector('.dfb',{timeout:120000});await wait(700);await shot(T+'g');await over('変身');
 await ev('S.read.fs2=S.read.fs3=S.read.fs4=1');await tap('#ok');await wait(300);
 await tap('[data-k="robo"]');await wait(200);await tap('#rk');await p.waitForSelector('.dfb',{timeout:120000});await wait(700);await shot(T+'h');await over('レア度');await tap('#ok');
 await ev('UI2.rmk="roketto";go("room")');await wait(600);await tap('.snk[data-i="cake"]');await shot(T+'i');await over('おやつ');await tap('#fv');await wait(400);await shot(T+'j');await over('いちばん');
 await ev('cur=6;start(6)');await wait(500);const pos=i=>ev(`(()=>{const t=sim.T[${i}];return V.px(t.x,.55,t.y)})()`);await ev('sim.bat=5000;speed=1');
 await ev('window.__o=sim.T.length;for(let i=0;i<4;i++)put(i,bestPad(i));0');await wait(300);
 for(let i=0;i<2;i++){await p.touchscreen.tap(...await pos(i));await ev('clearTimeout(UIB.bt)');await wait(350);await shot(T+'k'+i);await over('パワー'+i)}
 const[x,y]=await pos(3);const up0=await ev('sim.T[3].up');const c=await p.context().newCDPSession(p);await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await wait(700);await ev('clearTimeout(UIB.bt)');await shot(T+'l');await over('長おし');await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await wait(200);console.log('長おしで 強くならない',up0===await ev('sim.T[3].up'));
 await tap('#ps');await shot(T+'m');await over('とめる');await tap('#p1');
 await ev('S.toys.roketto.bp=(BONDN[S.toys.roketto.b]||1)-1;sim.E.length=0;sim.over="win"');await wait(1700);await shot(T+'n');await over('けっか');
 await h.end()}).catch(e=>{console.log(e);process.exit(1)});
