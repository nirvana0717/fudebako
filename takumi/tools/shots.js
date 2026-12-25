// 主な 画面を とる：node tools/shots.js 390,740
const h=require('./h');const sz=(process.argv[2]||'390,740').split(',').map(Number),tg='s'+sz[1]+'_';
(async()=>{const b=h.boot(sz,{seed:3});const N=[];const S=n=>{b.shot(tg+n);N.push(tg+n)};b.step(60);S('title');b.btn('start');b.step(45);b.step(40);S('pro0');for(let i=0;i<14;i++){b.tap(195,300);b.step(3);b.tap(195,300);b.step(12);if(i===6){b.step(50);S('pro1')}}b.step(20);S('pro2');b.btn('skip');b.step(40);S('b0');b.step(75);S('b1');
 b.ev('S.lv=12;S.max=13;for(let i=0;i<13;i++)S.st[i]=7;S.coin=5230;S.star=7;for(const i of ITEMS)if(Math.random()<.6)S.items[i.id]={l:1+(Math.random()*8|0),k:Math.random()*3|0};S.eq={w:"w_higu",h:"h_kabu",c:"c_mori",o:"o_kaza"};for(const e in EV)S.ev[e]=1;S.items.w_higu=S.items.h_kabu=S.items.c_mori=S.items.o_kaza={l:5,k:1};S.tut={duel:1,move:1,mik:1,ogi:1,guard:1,baku:1,neko:1}');
 b.ev('setScene(Home())');b.step(20);S('map');for(const t of['eq','gacha','skill','rec']){b.btn('tab_'+t);b.step(10);S(t)}for(const t of['dex','ev','set']){b.btn('rt_'+t);b.step(4);S('r'+t)}
 b.btn('tab_gacha');b.btn('g10');b.step(30);S('g1');b.step(80);S('g2');b.btn('sh9');b.step(20);S('g3');
 for(const n of[7,12,21,27]){b.ev('setScene(Battle('+n+'))');b.step(75);for(let i=0;i<60;i++){const d=b.sc.dbg,L=d.foes.filter(f=>!f.cut&&f.sp<=0);if(L.length){const f=L[0],q=L[L.length-1];b.down(f.x,f.y-20);b.step(1);b.move((f.x+q.x)/2,(f.y+q.y)/2-20);b.step(1);b.move(q.x,q.y-20);b.step(2);if(i===22||i===40)S('w'+n+'_'+i);b.up(q.x,q.y-20)}b.step(3)}}
 for(let r=0;r<6;r++){b.ev('setScene(Duel('+(r*5+4)+',{hurt:0,mik:0,kills:3,coin:40,combo:20,lv0:12},1))');b.step(30);if(r===0||r===5)S('d'+r+'i');let c=0;while(b.sc.dbg.mode!=='cue'&&c++<200)b.step(1);b.step(9);S('d'+r)}
 await h.sheet(N,tg+'all',6,330);console.log(N.length)})();
