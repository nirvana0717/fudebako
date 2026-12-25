// たたかいの 絵
const {start}=require('./lib'),{mid}=require('./mid');const fs=require('fs');const S0=require('./shim');(async()=>{const T=await start({file:process.env.F}),{E,rest,run}=T;const L=[];const cap=async n=>{E('render=globalThis.__r;render()');L.push(S0.real(E('buf')).toBuffer('image/png'));fs.writeFileSync('/tmp/g_'+n+'.png',L.at(-1));E('render=()=>{}')};
const set=async(n,m,x,y,w,R,mobs)=>{T.warp(m,x,y);E(`MOBS=[];SHOTS.length=0;EB=[];S.w='${w}';S.time=720;S.sp=70;S.robo=Object.assign({n:'ロボ1ごう',on:1,own:{}},${JSON.stringify(R)});for(const s of['h','a','b','l'])S.robo.own[S.robo[s]]=${n==='c'?5:n==='b'?3:1};RB.hp=roMax();RB.x=P.x+18;RB.y=P.y+6;RB.ko=0`);for(const[k,dx,dy]of mobs)E(`(()=>{const z=MAPS[CUR].zones.find(z=>z.mobs)||MAPS[CUR].zones[0];spawnMob('${k}',z,0);const m=MOBS.at(-1);m.x=P.x+${dx};m.y=P.y+${dy};m.hp=9999;m.angry=1})()`);await T.g.step(process.env.N?+process.env.N:70);await cap(n);};
await mid(T,'ぽかぽか スーツ',{});
await set('a','dump',20,15,'pipespear',{h:'h1',a:'a1',b:'b1',l:'l1',col:1},[['pyon',60,-10],['slime',-50,-30]]);
await set('b','dome',17,20,'laserblade',{h:'h3',a:'a2',b:'b2',l:'l2',col:0},[['tate',55,0],['snake',-50,20]]);
await set('c','odori',20,15,'nejigun',{h:'h4',a:'a4',b:'b4',l:'l4',col:4},[['loader',60,-10],['firedrone',-50,-30]]);
console.log(T.g.errs.slice(0,4),E('S.hp'),E('SHOTS.length+"/"+EB.length'));process.exit()})().catch(e=>{console.log(e);process.exit(1)})
