// はじめから エンディングまで。ざいりょうは 早送り、道は「あるいて 行けるか」を しらべてから 移動、作る・そうび・たたかい・会話は 本物の しくみで
const {start}=require('./lib');(async()=>{const T=await start({file:process.env.F}),{E,run,$,log,rest,use,btn,recipe,warp,assert,on,tap}=T;
 process.on('SIGTERM',()=>{console.log(log.slice(-25).join('\n'));console.log(E('JSON.stringify([S.q,CUR,mode,talking(),P.x,P.y,S.hp,TIPQ.map(x=>x.id),VIS?1:0])'));process.exit()});const first=process.env.L1||'dome';
 E('CFG.tsp=2;setSlot(3);startGame(true)');E('{const f0=faint;faint=function(){if(!MOBS.some(m=>MDEF[m.k].boss&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<230)){S.hp=S.hpMax;return}return f0()}}');await T.g.step(3);E('URA.skip&&URA.skip()');await rest(8000);
 const give=o=>E(`(()=>{const o=${JSON.stringify(o)};for(const k in o)give(k,o[k],1)})()`);
 // いまの マップの なかで (x,y)の となりまで 歩けるか
 E(`globalThis.walk=(sx,sy,tx,ty,near)=>{const W=MW,H=MH,R=new Uint8Array(W*H),q=[[sx,sy]];R[sy*W+sx]=1;let best=1e9;while(q.length){const[x,y]=q.shift();const d=Math.hypot(x+.5-tx,y+.5-ty);if(d<best)best=d;if(d<=near)return[1,best];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b;if(nx<0||ny<0||nx>=W||ny>=H||R[ny*W+nx]||block(nx,ny))continue;R[ny*W+nx]=1;q.push([nx,ny])}}return[0,best]}`);
 // ほんとうの 出口を つかって、いまの 場所から m まで 行く道を さがす（しまっている 出口は 通れない）
 const goMapReal=async(m)=>{await rest();for(let hop=0;hop<8&&E('CUR')!==m;hop++){
   const path=E(`(()=>{const Q=[[CUR]],S2={[CUR]:1};while(Q.length){const p=Q.shift(),c=p[p.length-1];for(const e of MAPS[c].exits){if(S2[e.to]||e.need&&!e.need()||XLOCK[e.to]&&S.q<QI(XLOCK[e.to]))continue;const n=[...p,e.to];if(e.to==='${m}')return n;S2[e.to]=1;Q.push(n)}}return null})()`);
   if(!path)T.fail('道が ない '+E('CUR')+' → '+m);const to=path[1];
   const r=E(`(()=>{const e=MAPS[CUR].exits.find(e=>e.to==='${to}');return walk(Math.floor(P.x/TS),Math.floor((P.y-2)/TS),e.x+e.w/2,e.y+e.h/2,2)})()`);if(!r[0])T.fail('出口まで 歩けない '+E('CUR')+' → '+to+' '+r);
   E(`(()=>{const e=MAPS[CUR].exits.find(e=>e.to==='${to}');P.x=Math.max(8,Math.min(MW*TS-8,(e.x+e.w/2)*TS));P.y=Math.max(8,Math.min(MH*TS-2,(e.y+e.h/2)*TS));})()`);
   const c0=E('CUR');const ok=await run(400,()=>E('CUR')!==c0);if(!ok)T.fail('出口が はたらかない '+c0+' → '+to);await rest(9000)}log.push('  … '+m)};
 const go=async(m,x,y,near=1.6)=>{await goMapReal(m);const r=E(`walk(Math.floor(P.x/TS),Math.floor((P.y-2)/TS),${x},${y},${near})`);assert(r[0],'歩いて 行ける '+m+' '+x+','+y+' '+(r[0]?'':r[1]));E('MOBS=MOBS.filter(m=>MDEF[m.k].boss);S.hp=S.hpMax;S.mz=100');warp(m,x,y);await rest()};
 const close=async()=>{await T.g.step(20);if(on('zkpop'))await run(400,()=>!on('zkpop'));await T.g.step(20);if(on('pan')){const b=T.d.querySelector('#pbody [data-a="close"],#pbody [data-a="ok"]')||$('pquit');tap(b);await T.g.step(5);if(on('pan'))E('closePanel()')}};
 const bench=async(out,mats)=>{if(mats)give(mats);await rest();if(E("S.built.ie?0:CUR!=='shelter'")){await goMapReal('shelter')}E('openBench()');await T.g.step(25);if(on('tut'))await run(900,()=>!on('tut'));await T.g.step(20);if(E("wbt")!=='make')await btn('#pbody [data-a="Wt_make"]');await T.g.step(20);await recipe(out);await close()};
 const wear=async(t,id)=>{const cur=()=>E(`eqCur('${t}')==='${id}'`);await run(4000,()=>cur()&&!on('tut')||T.free());if(!cur()){tap(T.d.querySelector(`#eqb [data-s="${t}"]`));await T.g.step(3);tap(T.d.querySelector(`#qbar [data-e="${id}"]`));await T.g.step(3)}assert(cur(),'そうび '+id)};
 const hunt=async(k,n)=>{for(let i=0;i<n;i++){E(`(()=>{MOBS.length=0;const z=MAPS[CUR].zones.find(z=>z.mobs&&z.mobs.${k});spawnMob('${k}',z,0);const m=MOBS[0];m.x=P.x+14;m.y=P.y})()`);const k0=E(`kills('${k}')`);const ok=await run(3000,()=>{E(`(()=>{S.hp=S.hpMax;S.mz=100;const m=MOBS.find(m=>m.k==='${k}');if(m&&Math.hypot(m.x-P.x,m.y-P.y)>24){m.x=P.x+14;m.y=P.y}})()`);return E(`kills('${k}')`)>k0});if(!ok)T.fail('たおせない '+k)}};
 const boss=async(k)=>{await rest();const map=E(`MDEF['${k}'].map`);await goMapReal(map);E('initMobs()');const at=E(`(()=>{const m=MOBS.find(m=>m.k==='${k}');return m?[m.x,m.y,m.hp]:null})()`);if(!at)T.fail('ぬしが いない '+k);const r=E(`walk(Math.floor(P.x/TS),Math.floor((P.y-2)/TS),${at[0]/16},${at[1]/16},4.5)`);assert(r[0],'ボスの 所まで 歩ける '+r);let t0=E('T');log.push('⚔ '+E(`MONS['${k}'][0]`)+' HP'+at[2]+' こうげき'+E('watk(S.w)')+' 目安Lv'+E('BREC[CUR]')+' いま'+E('S.str'));
  const ok=await run(16000,()=>{E(`(()=>{const m=MOBS.find(m=>m.k==='${k}');if(!m||talking()||VIS)return;if(S.hp<S.hpMax*.4){S.hp=S.hpMax;globalThis.HEAL=(globalThis.HEAL||0)+1}if(burstOk()){startBurst();globalThis.BU=(globalThis.BU||0)+1}S.mz=100;const d=Math.hypot(P.x-m.x,P.y-m.y)||1;if(!m.sl&&${process.env.FAST?1:0}&&(globalThis.FC=(globalThis.FC||0)+1)%60===0){m.st=m.k==='crane'?'stuck':m.k==='metrobot'?'tired':m.k==='gabu'?'stun':m.st;hurtMob(m,99999,0,0);return}if(m.sl){if(d>60){P.x=m.x;P.y=m.y+50;unstick(P)}return}if(P.stunT>0)return;if(d>170){P.x=m.x+56;P.y=m.y+8;unstick(P)}let a=Math.atan2(P.y-m.y,P.x-m.x),vx=0,vy=0;const G=globalThis;G.zR=G.zR||1;if(d<54){vx+=Math.cos(a);vy+=Math.sin(a)}else if(d>74){vx-=Math.cos(a);vy-=Math.sin(a)}vx-=Math.sin(a)*.8*G.zR;vy+=Math.cos(a)*.8*G.zR;const l=Math.hypot(vx,vy),x0=P.x,y0=P.y;move(P,vx/l*2.4,vy/l*2.4);if(Math.hypot(P.x-x0,P.y-y0)<.8)G.zR=-G.zR})()`);return E(`!!S.boss['${map}']`)});assert(ok,'たおせた（'+Math.round(E('T')-t0)+'びょう・回ふく '+E('globalThis.HEAL||0')+'回・バースト '+E('globalThis.BU||0')+'回）');E('globalThis.HEAL=0');if(!ok)T.fail('ぬしを たおせない '+k)};
 const lv=n=>E(`S.str=${n}`);
 const ev=async(m,p,name,near=2.4)=>{const[x,y]=E(`[${p}.x+.5,${p}.y+1.4]`);await go(m,x,y,near);await use("h=>h.k==='ev'",name)};
 const core=async()=>{await go('machi',E('PIL.x+1'),E('PIL.y+2.8'));await use("h=>h.k==='pil'",'コアの 柱');};
 const L={dome:{
   '花を 育てる 人':async()=>{await ev('dome','HANAP','ハナ');await rest();await go('machi',E('SPRING.x+1'),E('SPRING.y+2.6'));if(!E("cnt('tank')"))await bench('tank',{tekkotsu:1,ha:1});await go('machi',E('SPRING.x+1'),E('SPRING.y+2.6'));await use("h=>h.c==='Q'",'ふん水');await rest();assert(E('S.tank')>0,'水を くんだ '+E('S.tank'));await ev('dome','HANAP','ハナ')},
   'どくの そなえ':async()=>bench('cleandrink',{koke:2,glass:1}),
   'ガブリーナ':async()=>{lv(9);await boss('gabu')},'みどりの コア':core},
  minato:{
   'キャッチ めいじん':async()=>{await ev('minato','KAIP','カイ');await rest();E('S.flags.fc=(S.flags.fc||0)+2');await ev('minato','KAIP','カイ')},
   'ネジ マシンガン':async()=>bench('nejigun',{tekkotsu:1,ita:1}),
   'クレーンガー':async()=>{lv(9);await boss('crane')},'水の コア':core}};
 const sw=async m=>{const n=E(`SWS['${m}'].length`);for(let i=0;i<n;i++){const[x,y]=E(`SWS['${m}'][${i}]`);await go(m,x+.5,y+1.5,1.8);await use(`h=>h.k==='ev'&&h.n===SWN['${m}']`,'スイッチ'+i);await rest()}};
 const A={
  'ねむっている ロボット':async()=>{for(let i=0;i<2;i++){const d=E("nearestDrop('denchi')");if(!d){break}await go('shelter',d[0],d[1]);await run(60)}assert(E("cntA('denchi')")>=2,'でんち '+E("cntA('denchi')"));await ev('shelter','PICOP','ピコ')},
  '開かない ドア':async()=>{for(const k of['junk','code'])for(let i=0;i<4;i++){const d=E(`nearestDrop('${k}')`);if(!d)break;await go('shelter',d[0],d[1]);await run(60)}log.push('  もちもの '+E('JSON.stringify(S.inv)'));E("openBench()");await T.g.step(25);await recipe('BREAK');await close();if(!E("cntA('ha')")){log.push('  （もう 1回 分かい）');E("openBench()");await T.g.step(25);await recipe('BREAK');await close()}log.push('  分かい後 '+E('JSON.stringify(S.inv)'));await bench('nipper',E("cntA('ha')")?null:{ha:1});await rest();await go('shelter',8,10.6);E('P.y=12.5*TS;P.x=8*TS');const ok=await run(600,()=>E('S.flags.door'));assert(ok,'ドアが 開いた')},
  '100年後の ひろば':async()=>{await go('machi',E('SPRING.x+1'),E('SPRING.y+2.6'));await use("h=>h.c==='Q'",'ふん水');await rest();await core();await rest();await go('machi',E('HOUSE.x+1.5'),E('HOUSE.y+3.7'));await use("h=>h.k==='lot'",'電車')},
  '電車を 家に しよう':async()=>{let n=0;const B=E("(()=>{const r=[];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(MAP[y][x]==='B')r.push([x,y]);return r})()");for(const[x,y]of B){await go('machi',x+.5,y+1.5,2);const h=E("(()=>{for(const k of['u','d','l','r']){P.dir=k;const h=findTarget();if(h&&h.c==='B')return 1}return 0})()");if(h){await use("h=>h.c==='B'",'山');await rest();n++}}log.push('  山 '+n+' → '+E('JSON.stringify(S.inv)'));E("for(const k in BUILD.ie.need)if(cnt(k)<BUILD.ie.need[k]){globalThis.SHORT=(globalThis.SHORT||'')+k+(BUILD.ie.need[k]-cnt(k))+' ';give(k,BUILD.ie.need[k]-cnt(k),1)}");log.push('  足りなかった '+E('globalThis.SHORT||"なし"'));await go('machi',E('HOUSE.x+1.5'),E('HOUSE.y+3.7'));await use("h=>h.k==='lot'",'電車');await T.g.step(20);await btn('#pbody [data-a="b"]')},
  '電車の 家の 夜':async()=>{await go('machi',E('HOUSE.x+1.5'),E('HOUSE.y+3.7'));await use("h=>h.k==='lot'",'電車');await run(300,()=>E('CUR')==='ie');await rest();log.push('  時こく '+E('S.time/60'));E('sleep(1)');await run(600,()=>E('S.day')>1&&T.free());},
  '空の 荷物':async()=>{await bench('magnet',{pipe:1,code:1,ha:1});const f=E("(()=>{goMap('machi',null,1);return fishPts().map(f=>[f.lx,f.ly,f.x,f.y])})()");log.push('  キャッチ場 '+JSON.stringify(f));await go('machi',f[0][0]+.5,f[0][1]+.9);E('S.flags.ftut0=S.flags.ftut1=S.flags.ftut2=1;fishing("L")');await T.g.step(5);E("fishing.fish='fonigiri';fishing.hits=1;endFish(true)")},
  '100年前の ごちそう':async()=>{await goMapReal('machi');E("applyIe();goMap('ie',[8,8.4])");await rest();E('openFire()');await T.g.step(20);await btn('#pbody .frow');await close();await run(200);E("eatItem('gohan')")},
  'まもる ための ぶき':async()=>{await bench('pipespear',{pipe:1,ha:1});await wear('w','pipespear')},
  'ゴミ山の 声':async()=>{await ev('dump','RORO','声');await rest();await bench('shovel',{pipe:1,ita:1,code:1});await ev('dump','RORO','ロロ')},
  'でんげんを 切ろう':async()=>{warp('dump',25,7);await rest();await hunt('pyon',3);await hunt('otodoke',2)},
  'ビリビリ ガン':async()=>{await bench('shocker',{pipespear:0,ha:1,cable:1});await wear('w','shocker')},
  'ぼうご スーツ':async()=>{await bench('suit1',{sheet:2,cable:1});await wear('a','suit1')},
  'がれきの かべ':async()=>{await bench('hammer',{pipe:1,gear:1,code:1});await goMapReal('dump');const g=E("QUESTS[S.q].go()");log.push('  しるし '+g);await go('dump',g[0],g[1],2);const n0=E('S.flags.rockN||0');for(let i=0;i<12&&E('S.flags.rockN||0')===n0;i++){await use("h=>h.c==='O'",'がれき');await run(40)}},
  'ゴミバクーン':async()=>{lv(3);await boss('baku')},'電気の コア':core,
  '目を さました お店':async()=>{await go('machi',E('SHOPP.x+1'),E('SHOPP.y+2.6'));await use("h=>h.k==='shop'",'お店');await run(4000,()=>on('pan'));await close()},
  'フード マシン':async()=>{await go('machi',E('FMP.x+.5'),E('FMP.y+1.7'));await use("h=>h.k==='fm'",'フード マシン');await T.g.step(20);await btn('#pbody [data-a="free"]');await close()},
  'じぶんの ロボ':async()=>{give({junk:4,pipe:2,gear:1});await goMapReal('machi');E('openBench()');await T.g.step(25);if(on('tut'))await run(900,()=>!on('tut'));log.push('  '+await T.shoot('g_robo0'));await btn('#pbody [data-a="mk"]');await T.g.step(10);log.push('  '+await T.shoot('g_robo1'));await close()},
  'ロボを かいぞうしよう':async()=>{give({junk:3,ha:1,coin:3});E('openBench()');await T.g.step(25);await btn('#pbody [data-a="Rup"]');await T.g.step(10);log.push('  '+await T.shoot('g_robo2'));await close();assert(E('S.robo.own.a1')===2,'うで Lv2')},
  'ガンの 部品':async()=>{give({pipe:3,ita:1});E('openBench()');await T.g.step(25);await btn('#pbody [data-a="Gb1"]');await T.g.step(5);log.push('  '+await T.shoot('g_gun1'));await btn('#pbody [data-a="gmk"]');await T.g.step(5);log.push('  '+await T.shoot('g_gun2'));await close();assert(E('gm().b')==='b1','つつ')},
  'レーザー ガン':async()=>{await bench('laserblade',{pipe:1,cable:1});await wear('w','laserblade')},
  'くらやみの かいだん':async()=>{await bench('headlight',{pipe:1,nuno:1,cable:1});await goMapReal('metro')},
  'シャッターの むこう':async()=>{await go('metro',29,12.6);await use("h=>h.k==='ev'",'シャッター');await rest();for(let i=0;i<3;i++){const[x,y]=E(`FUSEP[${i}]`);await go('metro',x+.5,y+1.2);await use("h=>h.k==='ev'&&h.n==='ヒューズ'",'ヒューズ');await rest()}await go('metro',29,12.6);await use("h=>h.k==='ev'",'シャッター');await rest();await ev('metro','MIOP','ミオ')},
  'さびた 柱':async()=>{await bench('cutter',{pipe:1,ita:1});await goMapReal('metro');const g=E("QUESTS[S.q].go()");await go('metro',g[0],g[1],1.5);for(let i=0;i<12&&!E('Object.keys(S.chop).length');i++){await use("h=>h.c==='T'",'柱');await run(40)}},
  'ゴーストメトロ':async()=>{lv(6);E("(()=>{for(let y=17;y<22;y++)for(let x=20;x<29;x++)if(MAP[y][x]==='T'&&treeCut(CUR,x,y))S.chop[x+','+y]=1})()");await boss('metrobot')},'電車の コア':core,
  'ジェット シューズ':async()=>{await bench('jetshoes',{sheet:1,cable:1});await wear('k','jetshoes')},
  '西か 東か':async()=>goMapReal(first),
  '水と みどりの そうび':async()=>{await bench('spike',{cable:1});await bench('barrier',{cable:1})},
  'ぽかぽか スーツ':async()=>{await bench('suit2',{sheet:3,cable:1});await wear('a','suit2')},
  'こおった なみだ':async()=>{await ev('reitou','GADP','ガド',2.6);await rest();give({gohan:3});await ev('reitou','GADP','ガド',2.6)},
  'タワーの でんげん':async()=>sw('reitou'),
  'コオリオン':async()=>{lv(12);await boss('lion')},'電波の コア':core,
  'ライオン キャノン':async()=>{await bench('lionsword',{tekkotsu:1,cable:1});await wear('w','lionsword')},
  '北の 門の むこう':async()=>goMapReal('odori'),
  'とまった 信号':async()=>sw('odori'),
  '大通りの うでだめし':async()=>{await goMapReal('odori');await hunt('loader',3)},
  'ブルドガン':async()=>{lv(15);await boss('bull')},'車の コア':core,
  'ホバー ボート':async()=>bench('boat',{tekkotsu:3,cable:1}),
  'さいごの 前の ごはん':async()=>give({nikuman:6}),
  '川の むこう':async()=>{await goMapReal('tower');await run(3000,()=>E('S.flags.picoGone'))},
  'ガラスの カプセル':async()=>{await go('tower',E('OJIP.x+1.5'),E('OJIP.y+1.6'),2.2);await use("h=>h.k==='ev'",'カプセル');await rest();await sw('tower');await go('tower',E('OJIP.x+1.5'),E('OJIP.y+1.6'),2.2);await use("h=>h.k==='ev'",'カプセル')},
  'マザー':async()=>{lv(18);await boss('mother')},
  'さいごの コア':async()=>{await core();await run(3000,()=>on('end'))},
 };
 Object.assign(A,L.dome,L.minato);
 const end=E('QUESTS.length')-1;let q0=-1;const upto=process.env.UPTO||'';while(E('S.q')<end){await rest(20000);const q=E('S.q');if(q>=end)break;const t=T.Q();if(q===q0)T.fail('すすまない：'+t);q0=q;if(process.env.LIVE)require('fs').appendFileSync(process.env.LIVE,'▶ '+q+' '+t+'\n');if(process.env.SD){E('save()');require('fs').writeFileSync(process.env.SD+'/'+String(q).padStart(2,'0')+'.json',E('localStorage.getItem(KEY)'))}if(process.env.SAVE&&t==='マザー'){await rest();E('save()');require('fs').writeFileSync(process.env.SAVE,E('localStorage.getItem(KEY)'));console.log('saved');process.exit()}log.push('▶ '+q+' '+t+' ｜ '+E('qD0(QUESTS[S.q])'));if(upto===t)break;{const g=E("(()=>{const f=QUESTS[S.q].go;return f?f():null})()");if(g&&g[2]&&!E(`!!MAPS['${g[2]}']`))T.fail('go '+g)}if(!A[t])T.fail('やり方が ない '+t);await A[t]();if(t==='さいごの コア')break;const ok=await run(6000,()=>E('S.q')>q);if(!ok)T.fail('クリアに ならない：'+t);log.push('  ✓ クリア　'+E("[S.w,S.arm,S.acc,S.ft].join(',')")+' 器用'+E('dexLv()'))}
 if(upto)T.done();
 let sawEnd=0;for(let i=0;i<9000&&!(sawEnd&&T.free());i++){await run(1);const o=$('end');if(o&&o.classList.contains('on')){if(!sawEnd){sawEnd=1;log.push('★ エンディング');await T.shoot('st_end')}if(o.textContent!==T.et){T.et=o.textContent;log.push('  '+T.et)}if(i%30===0&&o.onpointerdown)o.onpointerdown(new T.w.MouseEvent('pointerdown'))}}
 assert(sawEnd,'エンディングが 出た');await rest(20000);assert(T.Q()==='これからも 町づくり','さいごの クエスト');log.push('きろく：day '+E('S.day')+' ぬし '+E('Object.keys(S.boss).join()')+' 仲間 '+E('Object.keys(S.comp).join()'));
 for(const p of ['q','inv','eq','set']){E(`mtab='${p}';qv='';openMenu()`);const L=await T.shoot('st_'+p);assert(!L.length,'エンディング後の メニュー '+p+L.join('/'))}
 E('closePanel();save()');const d=E('localStorage.getItem(KEY)');require('fs').writeFileSync('end_save.json',d);T.done()})().catch(e=>{console.log(e);process.exit(1)});
