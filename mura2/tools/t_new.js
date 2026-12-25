const {start}=require('./lib');const fs=require('fs');const S0=require('./shim');(async()=>{const T=await start(),{E,run,log,assert,rest}=T;const G=T.g;
E('setSlot(2);startGame(true)');await rest(9000);assert(E('S.flags.intro')===1&&E('CUR')==='shelter','目ざめの 場面が 終わって シェルターに いる');assert(!E('LOCK'),'うごける');
// キャッチ
E(`S.q=QI('荷物を キャッチしよう');S.qShown=S.q;for(const k in TIPS)S.flags['tip_'+k]=1;TIPQ.length=0;S.flags.ftut0=S.flags.ftut1=S.flags.ftut2=1;give('oldmag',1,1);applyMuraGate()`);await rest();
const pts=E('CUR==="machi"?0:(goMap("machi",[16.5,20],1),JSON.stringify(fishPts()))');log.push('キャッチ場 '+pts);for(const m of['odori','minato','dump']){E(`goMap('${m}',null,1)`);log.push(m+' '+E('JSON.stringify(fishPts())'))}
E('goMap("machi",[16.5,20],1)');await rest();E('{const f=fishPts()[0];P.x=(f.lx+.5)*TS;P.y=(f.ly+.7)*TS;P.dir=f.y>f.ly?"d":f.x>f.lx?"r":"l"}');await T.use("h=>h.fish",'キャッチ場');assert(E('fishing.on')===1,'はじまる');
let got=0,lost=0,shots=0;for(let r=0;r<14;r++){if(!E('fishing.on')){await rest();E("fishing('L')")}
 for(let i=0;i<900&&E('fishing.on');i++){await G.step(1);if(E('fishing.st===1')&&E('Math.abs(Math.sin(fishing.ph)*fishing.amp)<fishing.zr*.7')){if(r===0&&shots<1){shots++;E('fishDraw()');fs.writeFileSync('/tmp/f1.png',S0.real(E('$("fcv")')).toBuffer('image/png'))}if(r===3)continue;E('fishTap()')}else if(E('fishing.st===2')&&E('Math.abs(fishing.pos-fishing.zp)<fishing.zw*.4')){if(shots<3){shots++;E('fishDraw()');fs.writeFileSync('/tmp/f'+shots+'.png',S0.real(E('$("fcv")')).toBuffer('image/png'))}E('fishTap()');await G.step(3)}}
 if(E('fishing.on')){log.push('とまった');break}}
log.push('とれた数 '+E('S.flags.fc')+' '+E('JSON.stringify(S.inv)'));assert(E('S.flags.fc')>=10,'キャッチできる');
// ガン
await rest();E("goMap('odori',[16,30],1)");await rest();E("give('nejigun',1,1);give('plasmagun',1,1);give('megabeam',1,1)");await rest();for(const w of['nejigun','plasmagun','megabeam']){E(`S.w='${w}';SHOTS.length=0;MOBS.length=0;P.gunT=-9;MOBS.push({k:'loader',z:MAPS.odori.zones[2],x:P.x+60,y:P.y,vx:0,vy:0,t:0,f:1,hp:900,hurt:0,cd:9})`);const h=E('MOBS[0].hp');for(let i=0;i<150;i++){E('MOBS[0]&&(MOBS[0].x=P.x+60,MOBS[0].y=P.y,MOBS[0].cd=9);S.hp=60');await G.step(1)}log.push(w+' 5秒の ダメージ '+(h-E('MOBS[0].hp'))+' watk '+E(`watk('${w}')`)+E('JSON.stringify([SHOTS.length,P.atk,T,zkPop.q.length,talking()])'));assert(E('MOBS[0].hp')<h,w+'が あたる')}
T.done()})().catch(e=>{console.log(e);process.exit(1)})
