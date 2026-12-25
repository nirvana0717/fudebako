// かり → 7つの ぬし → エンディングまで。ざいりょうと 移動は 早送り、作る・そうび・たたかい・会話は 本物の しくみで
const {start}=require('./lib'),{mid}=require('./mid');(async()=>{const T=await start({file:process.env.F}),{E,run,$,log,quest,rest,use,btn,recipe,warp,assert,on,tap}=T;
 await mid(T,'ロボット たいじ',{pipespear:1},"S.maps={};S.w='pipespear';S.flags.saru=0;S.flags.shop=0;S.flags.wallSaw=0;delete S.comp.g1;S.seen={pipespear:1,fnikuman:1,pipe:1,junk:1,ha:1};S.made={pipespear:1,BREAK:1};S.built={bench:1,takibi:1,mat:1};S.tools={};S.tank=0;S.dex=20;S.str=4;S.boss={};S.flags.gtut={w:1};S.flags.fireTut=1;S.flags.eqx={pipespear:1};S.flags.obsTip=0;for(const k in S.flags)if(/^kabe|^kseen/.test(k))delete S.flags[k];S.maps={}");
 let deaths=0;const give=o=>E(`(()=>{const o=${JSON.stringify(o)};for(const k in o)give(k,o[k],1)})()`);
 const close=async()=>{await T.g.step(20);if(on('zkpop'))await run(400,()=>!on('zkpop'));await T.g.step(20);if(on('pan')){const b=T.d.querySelector('#pbody [data-a="close"],#pbody [data-a="ok"]')||$('pquit');tap(b);await T.g.step(5);if(on('pan')){log.push('✖ とじない '+b.id+b.dataset.a+' '+$('ptitle').textContent+' '+E('performance.now()-panel.t0'));E('closePanel()')}}};
 const bench=async(out,mats)=>{if(mats)give(mats);await rest();E('openBench()');await T.g.step(25);if(on('tut'))await run(900,()=>!on('tut'));await T.g.step(20);if(E("wbt")==='up')await btn('#pbody [data-a="Wt_make"]');await T.g.step(20);await recipe(out);await close()};
 // 下の マスで そうび（説明が 出たら その とおりに）
 const wear=async(t,id)=>{const cur=()=>E(`eqCur('${t}')==='${id}'`);await run(4000,()=>cur()&&!on('tut')||T.free());if(!cur()){tap(T.d.querySelector(`#eqb [data-s="${t}"]`));await T.g.step(3);tap(T.d.querySelector(`#qbar [data-e="${id}"]`));await T.g.step(3)}assert(cur(),'そうび '+id)};
 const hunt=async(k,n)=>{for(let i=0;i<n;i++){E(`(()=>{MOBS.length=0;let z=null;for(const m of [CUR])z=MAPS[m].zones.find(z=>z.mobs&&z.mobs.${k});spawnMob('${k}',z,0);const m=MOBS[0];m.x=P.x+14;m.y=P.y})()`);const k0=E(`kills('${k}')`);await run(3000,()=>{E(`(()=>{S.hp=S.hpMax;S.mz=100;const m=MOBS.find(m=>m.k==='${k}');if(m&&Math.hypot(m.x-P.x,m.y-P.y)>24){m.x=P.x+14;m.y=P.y}})()`);return E(`kills('${k}')`)>k0})}};
 // ぬし：となりに いて たたかう（あぶない 時は 当たる）
 const boss=async(map,k)=>{await rest();E(`goMap('${map}',[15,12],1)`);await rest();const at=E(`(()=>{const m=MOBS.find(m=>m.k==='${k}');return m?[m.x,m.y,m.hp]:null})()`);if(!at)T.fail('ぬしが いない '+k);let hits=0,t0=E('T'),h1=0;log.push('⚔ '+E(`MONS['${k}'][0]`)+' HP'+at[2]+' こうげき'+E('watk(S.w)'));
  const ok=await run(14000,()=>{E(`(()=>{const m=MOBS.find(m=>m.k==='${k}');if(!m||talking()||VIS)return;if(S.hp<S.hpMax*.4){S.hp=S.hpMax;globalThis.HEAL=(globalThis.HEAL||0)+1}S.mz=100;if(m.sl){P.x=m.x;P.y=m.y+50;unstick(P);return}const d=Math.hypot(P.x-m.x,P.y-m.y);if(d>30&&P.stunT<=0){P.x=m.x+(P.x<m.x?-18:18);P.y=m.y+8}})()`);return E(`!!S.boss['${map}']`)});assert(ok,'たおせた（'+Math.round(E('T')-t0)+'びょう・回ふく '+E('globalThis.HEAL||0')+'回）');E('globalThis.HEAL=0');if(!ok)T.fail('ぬしを たおせない '+k)};
 const map=async(m,x,y)=>{await rest();E(`goMap('${m}',[${x},${y}],1)`);await rest()};
 const A={
  'ロボット たいじ':async()=>{warp('odori',16,36);await rest();await hunt('otodoke',1);give({fnikuman:1});await rest();E("openFire()");await T.g.step(20);await btn('#pbody .frow');await close();await run(200);E("eatItem('nikuman')")},
  '大通りの 地図':async()=>{E('S.flags.relicSeen=1');await map('odori',16,30);const c=E('chizuPos()');log.push('relic '+c);E(`P.x=${c?c[0]:0};P.y=${c?c[1]+14:0};unstick(P)`);await use("h=>h.k==='relic'",'たき火の あと')},
  'おとどけロボを つかまえよう':async()=>{warp('odori',16,36);await rest();await hunt('otodoke',3)},
  '鉄こつを とろう':async()=>{await bench('cutter',{pipe:1,ita:1});give({tekkotsu:12})},
  '水を はこぼう':async()=>{await bench('tank',{tekkotsu:1,ha:1});await map('machi',E('SPRING.x')+1,E('SPRING.y')+2.5);await use("h=>h.c==='Q'",'ポンプ')},
  '家を たてよう':async()=>{give({tekkotsu:10,nuno:6,code:6});await map('machi',E('HOUSE.x')+1.5,E('HOUSE.y')+4);await use("h=>h.k==='lot'&&h.L.id==='ie'",'家の 場所');await T.g.step(20);await btn('#pbody [data-a="b"]')},
  'がれきを どけよう':async()=>{await bench('hammer',{pipe:1,gear:1,code:1});await rest();E("(()=>{for(const k of ['brk','mrk','rk'])S[k]=S[k]||{};for(let y=HATA.y-2;y<HATA.y+4;y++)for(let x=HATA.x-2;x<HATA.x+6;x++)if('OZ'.includes(MAPS.machi.M[y][x])){S.brk[x+','+y]=1;MAPS.machi.M[y][x]='.'}})()");if(!E('hataClear()'))log.push('岩 のこり')},
  '畑を はじめよう':async()=>{await bench('shovel',{pipe:1,ita:1,code:1,junk:4});await map('machi',E('HATA.x')+1.5,E('HATA.y')+4);E("openLot(LOTS.find(l=>l.id==='hatake'))");await T.g.step(20);await btn('#pbody [data-a="b"]');await rest();E('openPlot(0)');await T.g.step(20);await btn('#pbody .rec button');await rest();E('S.tank=3;openPlot(0)')},
  'しゅうかく':async()=>{E('S.plots[0].d=9;openPlot(0)')},
  'たすけて！':async()=>{await map('odori',E('HP.trap.x'),E('HP.trap.y')+2);await use("h=>h.k==='trap'",'わな');await bench('nipper',{ha:1,code:1});await map('odori',E('HP.trap.x'),E('HP.trap.y')+2);await use("h=>h.k==='trap'",'わな')},
  'つよい ぶき':async()=>{await bench('shocker',{pipespear:0,ha:1,cable:1});await wear('w','shocker')},
  'ぼうご スーツ':async()=>{await bench('suit1',{sheet:2,cable:1});assert(E('S.arm')===null,'自動で きない');await wear('a','suit1')},
  'あばれローダーを たおそう':async()=>{warp('odori',16,30);await rest();E('S.str=8');await hunt('loader',2)},
  'あつあつの 食べ物を 用意しよう':async()=>give({nikuman:6}),
  'ブルドガン':async()=>{E('S.str=10');await boss('odori','bull')},
  'こまっている ロボット':async()=>{await map('dome',E('JG.saru.x'),E('JG.saru.y')+2);await use("h=>h.k==='saru'",'ロボット');give({orange:3});await rest();if(!E('S.flags.saru')){await use("h=>h.k==='saru'",'ロボット');await rest()}},
  'ウルルの お店':async()=>{await map('machi',E('SHOPP.x')+1,E('SHOPP.y')+3);await use("h=>h.k==='shop'",'お店');await close()},
  'ガブリーナ':async()=>{await bench('laserblade',{pipe:1,p_engine:1,cable:1});await wear('w','laserblade');E('S.str=13');await boss('dome','gabu')},
  'スパイク ブーツ':async()=>{await bench('spike',{p_tsuta:2,cable:1});await wear('k','spike')},
  'クリーン ドリンクを 作ろう':async()=>bench('cleandrink',{koke:2,glass:1}),
  'ゴミバクーン':async()=>{E('S.str=16');await boss('dump','baku')},
  'ボートを 作ろう':async()=>bench('boat',{tekkotsu:3,cable:1,p_motor:1}),
  'たおれている 子':async()=>{await map('minato',E('BOYP.x')+1,E('BOYP.y')+2);await use("h=>h.k==='boy'",'たおれている 子')},
  'クレーンガー':async()=>{E('S.str=19');await boss('minato','crane')},
  'ヘッドライトを 作ろう':async()=>bench('headlight',{pipe:1,nuno:1,cable:1}),
  'むかしの かべ':async()=>{await map('metro',E('OLDW.x'),E('OLDW.y')+2);await use("h=>h.k==='oldw'",'むかしの かべ')},
  'ゴーストメトロ':async()=>{E('S.str=22');await boss('metro','metrobot')},
  'あたたかい スーツ':async()=>{await bench('suit2',{sheet:3,cable:1});await wear('a','suit2')},
  'コオリオン':async()=>{E('S.str=25');await boss('reitou','lion')},
  'マザー':async()=>{await bench('lionsword',{tekkotsu:1,p_fang:1,cable:1});await wear('w','lionsword');E('S.str=28');await boss('tower','mother')},
 };
 const end=E('QUESTS.length')-1;let q0=-1;while(E('S.q')<end){if(E('S.q')===end-1){assert(await run(20000,()=>$('end')&&$('end').classList.contains('on')),'さいごの きろく');break}await rest(20000);const q=E('S.q');if(q>=end)break;const t=T.Q();if(q===q0){T.fail('すすまない：'+t)}q0=q;log.push('▶ '+q+' '+t+' ｜ '+E('qD0(QUESTS[S.q])'));if(/かべ画/.test(t)){const ok=await run(9000,()=>E('S.q')>q||t==='さいごの きろく'&&$('end')&&$('end').classList.contains('on'));if(q===end-1){assert(ok,'さいごの きろく');break}assert(ok,'かべ画が ふえた');continue}if(!A[t])T.fail('やり方が ない '+t);await A[t]();const ok=await run(6000,()=>E('S.q')>q);if(!ok)T.fail('クリアに ならない：'+t);log.push('  ✓ クリア　'+E("[S.w,S.arm,S.acc,S.ft].join(',')"))}
 // エンディング
 let sawEnd=0;for(let i=0;i<9000&&!(sawEnd&&T.free());i++){await run(1);const o=$('end');if(o&&o.classList.contains('on')){if(!sawEnd){sawEnd=1;log.push('★ エンディング');await T.shoot('st_end')}if(o.textContent!==T.et){T.et=o.textContent;log.push('  '+T.et)}if(i%30===0&&o.onpointerdown)o.onpointerdown(new T.w.MouseEvent('pointerdown'))}}
 assert(sawEnd,'エンディングが 出た');await rest(20000);assert(T.Q()==='これからも 町づくり','さいごの クエスト');log.push('きろく：day '+E('S.day')+' ぬし '+E('Object.keys(S.boss).join()'));
 for(const p of ['q','inv','eq','set']){E(`mtab='${p}';qv='';openMenu()`);const L=await T.shoot('st_'+p);assert(!L.length,'エンディング後の メニュー '+p+L.join('/'))}
 E('closePanel();save()');const d=E('localStorage.getItem(KEY)');require('fs').writeFileSync('end_save.json',d);T.done()})().catch(e=>{console.log(e);process.exit(1)});
