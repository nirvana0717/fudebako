// メニューの 絵：node tools/ui.js 402,874
const h=require('./h');const sz=(process.argv[2]||'402,874').split(',').map(Number);
(async()=>{const b=h.boot(sz,{seed:4});const N=[];const S=n=>{b.shot('u'+sz[1]+n);N.push('u'+sz[1]+n)};
 b.ev('S.lv=16;S.max=17;for(let i=0;i<17;i++)S.st[i]=i%3?7:3;S.coin=2230;S.star=7;for(const i of ITEMS)if(Math.random()<.62)S.items[i.id]={l:1+(Math.random()*8|0),k:Math.random()*3|0};S.items.w_yuki=S.items.h_mahou=S.items.c_yoa=S.items.o_nek={l:5,k:1};S.eq={w:"w_yuki",h:"h_mahou",c:"c_yoa",o:"o_nek"};for(const e in EV)S.ev[e]=1;for(const k in MOB)S.dex[k]=12;S.tut={duel:1};S.kills=900;S.combo=88;setScene(Home());wipe=0');b.step(20);S('map');b.btn('tab_eq');b.step(6);S('eq');b.btn('sl_h');b.step(4);S('eqh');b.btn('sl_c');b.step(4);S('eqc');b.btn('sl_o');b.step(4);S('eqo');
 b.btn('tab_gacha');b.step(5);S('ga');b.btn('box1');b.step(4);S('ga2');b.btn('g1');b.step(100);S('g1r');b.btn('pok');b.btn('box0');b.btn('g10');b.step(32);S('gi');b.step(90);S('g10r');b.btn('pok');b.btn('tab_skill');b.step(4);S('sk');b.btn('tab_rec');b.btn('rt_dex');b.btn('dx_baku');b.step(4);S('dex');
 await h.sheet(N,'ui'+sz[1],6,330)})().catch(e=>{console.error(e);process.exit(1)});
