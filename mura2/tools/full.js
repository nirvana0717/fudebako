// フルコンプの きろく（さいごの ボスの 直前）を 作る： node full.js 出力.json
const {start}=require('./lib'),{mid}=require('./mid');const fs=require('fs');(async()=>{const T=await start({}),{E,rest,run}=T;
await mid(T,'ガラスの カプセル',{});await rest(20000);
const r=E(`(()=>{const NOT=['p_heart','megabeam','f_heart','starbadge','lockerbox'];
 const has=id=>IT[id]&&!NOT.includes(id)&&IT[id][0]!=='ー'&&!/^dummy/.test(id);
 S.flags.l1='dome';Object.assign(S.flags,{hanaMet:1,kaiMet:1,mioMet:1,shut:1,ojii:1,ojiMet:1,roUp:1,gmUse:1,shop:1,kaoMet:1,upTut:1,roNm:1,furQ:1,ieIn:1,ieBed:1,ieKit:1,obsTip:1,gvx:1,rockN:9,fc:30});
 for(const k in TIPS)S.flags['tip_'+k]=1;for(const k in S.boss);TIPQ.length=0;S.flags.gtut={w:1,a:1,x:1,k:1};
 for(const k of['hana','kai','gad','mio','roro','pico'])if(!S.comp[k])joinComp(k,17,21);for(const k in S.comp)S.comp[k].love=9;
 for(const id in IT){if(!has(id))continue;S.seen[id]=1;const t=IT[id][2];if(TOOLS.includes(id)){S.tools[id]=UPG.includes(id)?3:0;continue}if(id==='boat'){S.inv[id]=1;continue}S.inv[id]=GEAR(id)?1:id==='coin'?500:t==='f'?15:/^f_/.test(id)?1:t==='z'||id==='cable'?50:1;if(t==='f')S.eaten[id]=1}
 for(const id of NOT){delete S.seen[id];delete S.inv[id]}
 S.made={};for(const k in MONS)if(k!=='mother')S.mk[k]=30;delete S.mk.mother;
 for(const m in MAPS){S.maps[m]=1;const st=mapState(m);st.fog='1'.repeat(MAPS[m].W*MAPS[m].H);st.seen=1}S.mapQ=[];
 S.sw.tower={0:1,1:1};S.str=29;S.dex=80;S.gm={b:'b1',m:'m1',c:'c4'};S.gmo={};for(const k in GMOD)if(GMOD[k].need)S.gmo[k]=1;
 S.robo={n:'ロボ1ごう',col:0,h:'h4',a:'a4',b:'b4',l:'l4',own:{},on:1};for(const k in RPART)S.robo.own[k]=RLMAX;S.flags.roK=99;S.flags.core_dump=1;S.day=60;
 // たのまれごと：さいごの ボスの まえに できる ものを ぜんぶ
 sqS();const nt=q=>!q.need||(()=>{try{return !!q.need()}catch(e){return false}})();S.hide={n:3};S.flags.kaoTre=S.flags.kaoTre2=S.flags.kaoTre3=1;
 const left=[];for(let i=0;i<12;i++)for(const q of SUBQ){if(S.sq[q.id]===2||!nt(q))continue;S.sq[q.id]=2;if(q.house!=null){S.vh=S.vh||{};S.vh[q.house]=VHS[q.house]}if(q.id==='m_ie2')S.built.ie2=40}
 for(const q of SUBQ)if(S.sq[q.id]!==2)left.push(q.id);delete S.hide;
 S.hpMax=60+58+2*Object.keys(S.eaten).length;S.hp=S.hpMax;S.accHp=0;S.w='lionsword';S.arm='suit4';S.acc='sunstone';S.ft='heatboots';S.mz=100;S.tank=okeCap();S.time=600;S.rain=0;S.gnew={};S.znew={};S.flags.eqx={};S.sp=100;
 // ものがたり：マザーの 直前
 S.q=QI('マザー');S.qShown=S.q;S.qSeen=S.q;S.flags.picoN=S.comp.pico.name;S.flags.picoL=9;delete S.comp.pico;S.flags.picoGone=1;for(const k of['roro','mio','hana','kai','gad'])S.comp[k].party=['mio','hana','gad'].includes(k)?1:0;
 S.tag='フルコンプ';applyIe();return{left,not:Object.keys(IT).filter(k=>!S.seen[k]&&!TOOLS.includes(k)),hp:S.hpMax}})()`);console.log(JSON.stringify(r));
// ボスの 手前（歩いて 行ける 所）
E(`goMap('tower',null,1);vhLoad()`);const p=E(`(()=>{const b=BPOS.tower,e=MAPS.tower.exits[0];const R={},q=[[Math.floor(e.at?17:17),Math.min(MH-3,31),0]];let best=null;const st=freeAt(P,17*TS+8,31*TS)?[17,31]:[Math.floor(P.x/TS),Math.floor(P.y/TS)];q[0]=[...st,0];R[st]=1;while(q.length){const[x,y,n]=q.shift();const d=Math.hypot(x-b[1],y-b[2]);if(d>9&&d<12&&(!best||d<best[2])&&freeAt(P,x*TS+8,y*TS+12)){let near=0;for(const z of MAPS.tower.zones);best=[x,y,d]}for(const[a,c]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+c;if(X<0||Y<0||X>=MW||Y>=MH||R[[X,Y]]||block(X,Y))continue;R[[X,Y]]=1;q.push([X,Y,n+1])}}return best})()`);console.log('場所',p);
E(`P.x=${p[0]}*TS+8;P.y=${p[1]}*TS+12;P.dir='u';MOBS=[];updHUD()`);await run(60);E("S.hp=S.hpMax;S.mz=100;S.time=600;S.day=60;save()");fs.writeFileSync(process.argv[2],E('localStorage.getItem(KEY)'));console.log('バイト',E('localStorage.getItem(KEY)').length,E('CUR'),E('Object.keys(S.sq).filter(k=>S.sq[k]===2).length+"/"+SUBQ.length'),T.g.errs);process.exit()})().catch(e=>{console.log(e);process.exit(1)})
