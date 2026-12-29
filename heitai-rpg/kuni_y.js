// やねうらの 国：あかりの パズル、だるまさんが ころんだ、こおる 川、星つなぎ、大時計、まほうの ぼうし、ブロックの ドラゴン、かげ絵、金庫。
'use strict';
// ---------- 形
const YHC=['#ff5a6a','#ffd23a','#4a9af0','#5cc070','#ff9ad0','#9a6ae0','#ff9a3a','#f4f4ff','#4a4468']; // ぼうしの リボンの 色
const YHS=[m=>{for(const s of[-1,1])m.add(G.sp(.16,10,8),YHC[0],{x:s*.12,y:.08,sz:.5,e:.3});m.add(G.co(.25,.34,12),YHC[0],{y:-.13,rx:PI,sz:.5,e:.3})},m=>m.add(G.st(.3,.13,.07),YHC[1],{e:.4}),m=>m.add(G.to(.2,.08,PI*1.25,14),YHC[2],{rz:-PI*.6,e:.4}),m=>{for(let i=0;i<4;i++)m.add(G.sp(.12,8,6),YHC[3],{x:Math.cos(i*PI/2+.78)*.13,y:Math.sin(i*PI/2+.78)*.13,sz:.5,e:.3})},m=>m.add(G.to(.2,.08,TAU,18),YHC[4],{e:.3}),m=>m.add(G.oc(.27),YHC[5],{sz:.5,e:.3}),m=>m.add(G.co(.28,.44,3),YHC[6],{sz:.4,ry:PI,e:.3}),m=>m.add(G.rb(.38,.38,.12,.05,1),YHC[7],{e:.3}),m=>{for(const s of[-1,1])m.add(G.rb(.12,.5,.12,.04,1),YHC[8],{rz:s*PI/4})}];
const yBou=i=>m=>{m.add(G.cy(1.0,1.02,.12,26),'#2e2650',{y:.08}).add(G.to(1.0,.05,TAU,28),'#6a58a8',{y:.12,rx:PI/2}).add(G.cy(.78,.66,.95,24),'#3a3064',{y:.6}).add(G.cy(.7,.7,.06,24),'#120e24',{y:1.07}).add(G.to(.76,.05,TAU,26),'#6a58a8',{y:1.08,rx:PI/2}).add(G.cy(.73,.69,.26,24),YHC[i],{y:.34,e:.15});m.part('mk',0,.66,.76).add(G.cy(.36,.36,.05,20),i===7?'#5a4a90':'#fffdf6',{rx:PI/2});YHS[i]({add(g,c,o={}){m.add(g,c,{...o,z:(o.z||0)+.06});return this}});m.part('ki',0,1.2,0);for(let q=0;q<3;q++)m.add(G.st(.1,.045,.03),YHC[i],{x:Math.cos(q*2.1)*.4,y:.1+q*.14,z:Math.sin(q*2.1)*.4,e:.8})};
Object.assign(DECO,{
...Object.fromEntries(YHC.map((_,i)=>['bou'+i,yBou(i)])),
// パズルの あかり
ranpN(m){m.add(G.cy(.5,.62,.2,16),'#6a4a9a',{y:.1}).add(G.cy(.1,.14,.9,10),GOLD,{y:.62}).add(G.to(.3,.05,TAU,18),GOLD,{y:1.08,rx:PI/2}).add(G.co(.42,.34,14),'#6a4a9a',{y:2.0}).add(G.sp(.09,8,6),GOLD,{y:2.2});m.part('off',0,1.5,0).add(G.sp(.44,16,12),'#6f6a94',{sy:1.05});for(const s of[-1,1])m.add(G.to(.08,.026,PI,8),INK,{x:s*.15,y:.0,z:.43,rz:PI});m.part('on',0,1.5,0).add(G.sp(.48,16,12),'#ffe27a',{sy:1.05,e:.9});for(const s of[-1,1])m.add(G.sp(.06,8,6),INK,{x:s*.15,y:.04,z:.46,sz:.5}).add(G.sp(.08,8,6),'#ff9a6a',{x:s*.29,y:-.08,z:.4,sz:.4,e:.4});m.add(G.to(.08,.024,PI,8),INK,{y:-.04,z:.47,rz:PI})},
// あかりの とびら（はば 6）
ranG(m){for(const s of[-1,1])m.add(G.rb(.62,3.2,.8,.14,2),'#6a4a9a',{x:s*2.85,y:1.6}).add(G.sp(.34,12,9),GOLD,{x:s*2.85,y:3.4});m.add(G.rb(5.6,.5,.8,.14,2),'#6a4a9a',{y:3.2});for(let i=0;i<6;i++)m.add(G.sp(.2,10,8),'#4a3a70',{x:(i-2.5)*.8,y:3.2,z:.4});for(const s of[-1,1])m.part(s<0?'tL':'tR',s*2.6,0,0).add(G.rb(2.58,2.8,.3,.08,1),'#8362b8',{x:-s*1.3,y:1.45}).add(G.rb(2.1,2.3,.1,.05,1),'#a07ad8',{x:-s*1.3,y:1.45,z:.14}).add(G.st(.4,.17,.06),'#ffe08a',{x:-s*1.3,y:1.6,z:.24,e:.2}).add(G.sp(.1,8,6),GOLD,{x:-s*2.3,y:1.3,z:.24});for(let i=0;i<6;i++)m.part('b'+i,(i-2.5)*.8,3.2,.42).add(G.sp(.24,12,9),'#ffe27a',{e:.95})},
// 大だるま（門の 上）
darumaG(m){for(const s of[-1,1])m.add(G.rb(.6,2.6,.9,.12,2),'#8a5a34',{x:s*2.9,y:1.3}).add(G.sp(.36,12,9),GOLD,{x:s*2.9,y:2.8});m.add(G.rb(6.2,.3,1.7,.08,1),'#c8564a',{y:.15,z:-.2});
 m.part('d',0,.3,-.2).add(G.sp(2.15,28,20),'#e23a30',{y:1.95,sy:.94}).add(G.sp(1.62,24,16),'#ffeedd',{y:2.35,z:.78,sy:.72,sz:.86}).add(G.to(1.5,.12,TAU,30),GOLD,{y:2.35,z:1.16,sy:.72});for(const s of[-1,1])m.add(G.sp(.4,14,11),'#ffffff',{x:s*.58,y:2.5,z:2.02,sz:.35}).add(G.sp(.2,10,8),INK,{x:s*.54,y:2.48,z:2.15,sz:.35}).add(G.to(.44,.1,PI*.8,12),INK,{x:s*.62,y:2.72,z:1.94,rz:.3+(s<0?.0:-.05)}).add(G.to(.34,.07,PI*.9,10),INK,{x:s*.42,y:1.86,z:2.02,rz:PI+.15}).add(G.rb(.16,.9,.1,.04,1),GOLD,{x:s*1.1,y:.86,z:1.6,rz:s*.5,rx:-.35});m.add(G.rb(.5,.1,.1,.03,1),'#c8402a',{y:1.72,z:2.08}).add(G.st(.36,.16,.06),GOLD,{y:.82,z:1.86,rx:.4});m.add(G.rb(1.2,.12,.1,.03,1),GOLD,{y:1.9,z:-2.0}).add(G.rb(.12,1.2,.1,.03,1),GOLD,{y:1.9,z:-2.0}).add(G.to(.85,.09,TAU,26),GOLD,{y:1.9,z:-1.92})},
// ぼうえんきょう（星つなぎ）
boenN(m){for(let i=0;i<3;i++){const a=i*TAU/3+.5;m.add(G.cy(.06,.07,1.5,7),'#a8703a',{x:Math.cos(a)*.34,y:.7,z:Math.sin(a)*.34,rx:Math.sin(a)*.42,rz:-Math.cos(a)*.42})}m.add(G.sp(.2,10,8),GOLD,{y:1.42}).add(G.cy(.34,.28,1.3,18),'#4a6ac8',{y:1.78,z:-.3,rx:-.9}).add(G.cy(.4,.4,.18,18),GOLD,{y:2.2,z:-.82,rx:-.9}).add(G.cy(.33,.33,.02,18),'#bfe8ff',{y:2.27,z:-.91,rx:-.9,e:.5}).add(G.cy(.2,.2,.5,14),'#5a7ad8',{y:1.28,z:.34,rx:-.9}).add(G.cy(.24,.24,.1,14),GOLD,{y:1.12,z:.54,rx:-.9})},
// 大トランク（はば 6）
torunkU(m){m.add(G.rb(5.8,2.5,2.2,.22,2),'#a8603a',{y:1.3}).add(G.rb(5.86,.16,2.26,.05,1),'#e0b05a',{y:1.72});for(const s of[-1,1])m.add(G.rb(.3,2.56,2.28,.06,1),'#e0b05a',{x:s*1.9,y:1.3}).add(G.rb(.5,.5,.14,.05,1),GOLD,{x:s*.9,y:1.7,z:1.12});m.add(G.to(.5,.1,PI,14),'#6a3a20',{y:2.55});for(const[x,y,c,r]of[[-.3,.85,'#7ad4f5',.2],[1.1,.9,'#ff9ac8',-.3],[2.4,1.0,'#ffe45a',.15],[-2.5,.8,'#8fe08a',-.1]])m.add(G.rb(.7,.46,.04,.02,1),c,{x,y,z:1.11,rz:r});for(const s of[-1,1])m.add(G.sp(.1,8,6),INK,{x:s*.34,y:1.32,z:1.12,sz:.4});m.add(G.to(.14,.035,PI,8),INK,{y:1.12,z:1.13})},
// 大時計の 門（はば 6）
tokeiG(m){for(const s of[-1,1])m.add(G.rb(.8,4.6,1.2,.16,2),'#8a4f28',{x:s*2.75,y:2.3}).add(G.rb(.3,3.9,.1,.05,1),'#c8843e',{x:s*2.75,y:2.2,z:.62}).add(G.co(.5,.7,4),GOLD,{x:s*2.75,y:5.0,ry:PI/4});m.add(G.rb(6.2,3.2,1.2,.2,2),'#9a5a2e',{y:4.6}).add(G.rb(3.7,.3,1.4,.1,1),'#7a4322',{x:-1.62,y:6.72,rz:.42}).add(G.rb(3.7,.3,1.4,.1,1),'#7a4322',{x:1.62,y:6.72,rz:-.42}).add(G.rb(4.6,.9,1.0,.1,1),'#9a5a2e',{y:6.3}).add(G.sp(.3,12,9),GOLD,{y:7.6}).add(G.cy(1.5,1.5,.16,34),GOLD,{y:4.6,z:.6,rx:PI/2}).add(G.cy(1.32,1.32,.18,34),'#fff8e4',{y:4.6,z:.62,rx:PI/2,e:.25});for(let i=0;i<12;i++){const a=i*TAU/12;m.add(G.rb(i%3?.07:.13,.22,.04,.02,1),INK,{x:Math.sin(a)*1.12,y:4.6+Math.cos(a)*1.12,z:.72,rz:-a})}
 m.part('hs',0,4.6,.76).add(G.rb(.15,.72,.05,.04,1),INK,{y:.3});m.part('hl',0,4.6,.82).add(G.rb(.1,1.12,.05,.03,1),'#d8403a',{y:.5}).add(G.sp(.13,10,8),GOLD,{});for(const s of[-1,1])m.part(s<0?'tL':'tR',s*2.36,0,0).add(G.rb(2.34,2.9,.3,.08,1),'#c8843e',{x:-s*1.18,y:1.5}).add(G.rb(1.8,2.3,.1,.05,1),'#e0a45a',{x:-s*1.18,y:1.5,z:.14}).add(G.sp(.1,8,6),GOLD,{x:-s*2.1,y:1.4,z:.24});m.part('fu',0,3.0,.5).add(G.cy(.04,.04,1.2,6),GOLD,{y:-.5}).add(G.cy(.34,.34,.1,20),GOLD,{y:-1.15,rx:PI/2,e:.2})},
// ブロックの 山（ドラゴンの もと）
burokuN(m){const q=mkRng(6);const C=['#ee4036','#3a8ae8','#4cb85a','#ffc93a','#ff9a3a'];for(let i=0;i<17;i++){const a=q()*TAU,r=Math.sqrt(q())*1.5,h=i>11?.62:.2,w=q()<.4?.9:.5;m.add(G.rb(w,.4,.5,.05,1),C[i%5],{x:Math.cos(a)*r,y:h,z:Math.sin(a)*r,ry:q()*6,rz:(q()-.5)*.5});for(const s of w>.6?[-.22,.22]:[0])m.add(G.cy(.13,.13,.12,10),C[i%5],{x:Math.cos(a)*r+s*.8,y:h+.26,z:Math.sin(a)*r})}m.part('me',.1,.9,.5).add(G.rb(1.0,.74,.8,.08,1),'#ee4036',{});for(const s of[-1,1])m.add(G.sp(.17,10,8),'#fff',{x:s*.24,y:.14,z:.38,sz:.5}).add(G.sp(.09,8,6),INK,{x:s*.24,y:.12,z:.46,sz:.5});m.add(G.to(.14,.035,PI,10),INK,{y:-.26,z:.42})},
// くらやみの カーテン（はば 6）
kemuG(m){for(const s of[-1,1])m.add(G.rb(.5,3.4,.6,.12,2),'#4a3a78',{x:s*2.9,y:1.7}).add(G.sp(.32,12,9),'#8a78c8',{x:s*2.9,y:3.6});const q=mkRng(12);for(let i=0;i<7;i++){m.part('p'+i,(i-3)*.8,1.5,0);for(let j=0;j<4;j++)m.add(G.sp(.62+q()*.24,12,9),['#2a2048','#352a5a','#231a3e'][(i+j)%3],{x:(q()-.5)*.3,y:-1+j*.78,z:(q()-.5)*.4})}m.part('kao',0,1.75,1.12);for(const s of[-1,1])m.add(G.sp(.2,12,9),'#c8b8ff',{x:s*.5,sz:.4,e:.6});m.add(G.to(.2,.05,PI,10),'#c8b8ff',{y:-.5,e:.5})},
// かげ絵の まく と ランプ
kageD(m){for(const s of[-1,1])m.add(G.cy(.07,.09,2.2,8),'#a8703a',{x:s*1.05,y:1.1,z:-.3});m.add(G.rb(2.2,.14,.14,.05,1),'#a8703a',{y:2.2,z:-.3}).add(G.rb(2.0,1.7,.05,.02,1),'#ffe9b0',{y:1.25,z:-.3,e:.55}).add(G.sp(.3,12,9),'#5a4468',{x:-.2,y:1.1,z:-.26,sz:.1}).add(G.sp(.2,12,9),'#5a4468',{x:-.2,y:1.55,z:-.26,sz:.1}).add(G.co(.1,.34,8),'#5a4468',{x:-.32,y:1.8,z:-.26,sz:.2}).add(G.co(.1,.34,8),'#5a4468',{x:-.08,y:1.8,z:-.26,sz:.2}).add(G.cy(.2,.26,.2,12),'#8a6ac0',{x:.5,y:.1,z:.6}).add(G.sp(.24,12,9),'#ffe27a',{x:.5,y:.42,z:.6,e:.9})},
// 金庫
kinkoN(m){m.add(G.rb(2.0,1.9,1.5,.14,2),'#5a6a8a',{y:1.05}).add(G.rb(2.1,.2,1.6,.06,1),'#46546f',{y:.1});for(const s of[-1,1])m.add(G.sp(.2,8,6),'#46546f',{x:s*.8,y:.08,z:.6});m.part('to',-.85,1.05,.74).add(G.rb(1.7,1.6,.14,.08,1),'#7a8cb0',{x:.85}).add(G.cy(.42,.42,.1,24),'#fff8e4',{x:.85,y:.1,z:.1,rx:PI/2}).add(G.cy(.24,.28,.2,18),GOLD,{x:.85,y:.1,z:.18,rx:PI/2}).add(G.rb(.06,.2,.03,.01,1),INK,{x:.85,y:.18,z:.3}).add(G.rb(.5,.1,.12,.04,1),GOLD,{x:1.35,y:-.45,z:.12});m.part('hikari',0,1.05,.6).add(G.rb(1.6,1.5,.05,.02,1),'#ffe9a0',{e:.9})},
// 数字の かくれた 絵
...Object.fromEntries([['gaku0','#ffe27a','#2a3a7a'],['gaku1','#ffd23a','#5a3a8a'],['gaku2','#ff7a3a','#8ad0f0']].map(([k,c,b],i)=>[k,m=>{for(const s of[-1,1])m.add(G.cy(.05,.06,1.5,6),'#a8703a',{x:s*.5,y:.7,z:-.1,rz:-s*.08});m.add(G.rb(1.5,1.4,.14,.07,1),GOLD,{y:1.35}).add(G.rb(1.26,1.16,.08,.03,1),b,{y:1.35,z:.06});if(i===0)m.add(G.to(.26,.1,PI*1.25,16),c,{y:1.38,z:.12,rz:-PI*.6,sz:.4,e:.5});else if(i===1)m.add(G.st(.38,.16,.05),c,{y:1.38,z:.12,e:.5});else{m.add(G.sp(.26,14,10),c,{y:1.38,z:.12,sz:.3,e:.4});for(let j=0;j<8;j++)m.add(G.rb(.07,.18,.05,.02,1),c,{x:Math.sin(j*PI/4)*.42,y:1.38+Math.cos(j*PI/4)*.42,z:.12,rz:-j*PI/4,e:.4})}}])),
// 26人で おす 大だんす（x むきに おす。はば 4）
tansuO(m){m.add(G.rb(1.2,3.0,3.7,.12,2),'#8a5a3a',{y:1.5});for(let i=0;i<3;i++)for(const s of[-1,1])m.add(G.rb(.1,.8,1.6,.05,1),'#a8714a',{x:-.6,y:.55+i*.95,z:s*.88}).add(G.sp(.09,8,6),GOLD,{x:-.7,y:.55+i*.95,z:s*.88});m.add(G.sp(.3,10,8),'#ff9ac8',{y:3.2,z:.8}).add(G.sp(.2,10,8),'#ff9ac8',{y:3.55,z:.8}).add(G.cy(.2,.26,.5,12),'#7ad4f5',{y:3.25,z:-.8})},
// かくし道の 箱
kakuY(m){m.add(G.rb(1.98,1.5,1.98,.06,1),'#b9855a',{y:.72}).add(G.rb(.36,1.51,2.0,.02,1),'#e0c08a',{y:.73}).add(G.st(.24,.1,.03),'#ffe08a',{x:.55,y:.9,z:1.0,e:.5}).add(G.st(.12,.05,.02),'#ffe08a',{x:-.6,y:.5,z:1.0,e:.5})},
// お話の 小さな 物：月ばんの 時計、流れ星
nagareY(m){m.add(G.st(.4,.18,.1),'#fff0a0',{e:1});for(let i=0;i<5;i++)m.add(G.sp(.2-.03*i,8,6),['#fff0a0','#ffd8a0','#ffc0d0','#c8b8ff','#a0c8ff'][i],{x:-.4-i*.34,y:.2+i*.17,e:.9})},
tokiN(m){m.add(G.cy(1,1,.02,40),'#5a5ab8',{e:.25}).add(G.to(1,.05,TAU,40),'#ffe45a',{rx:PI/2,e:.6});for(let i=0;i<12;i++)m.add(G.rb(.05,.02,i%3?.12:.2,.01,1),'#fff6c0',{x:Math.sin(i*PI/6)*.82,y:.02,z:Math.cos(i*PI/6)*.82,ry:i*PI/6,e:.8});m.part('hs',0,.03,0).add(G.rb(.09,.02,.5,.01,1),'#ffffff',{z:.2,e:.7});m.part('hl',0,.05,0).add(G.rb(.06,.02,.78,.01,1),'#ffb0b0',{z:.34,e:.7})},
obonN(m){m.add(G.cy(.85,.85,.08,30),'#e8f0fa',{rx:PI/2,k:.5,e:.3}).add(G.to(.84,.07,TAU,30),'#ffffff',{e:.4}).add(G.rb(.16,.9,.03,.01,1),'#fff',{x:-.2,z:.06,rz:.5,e:.8})}
});
Object.assign(WPM,{w23(m){m.add(G.cy(.05,.06,.9,10),'#8a4f28',{y:.3}).add(G.sp(.09,10,8),GOLD,{y:-.16}).add(G.cy(.2,.2,.07,22),GOLD,{y:.84,rx:PI/2,k:.4}).add(G.cy(.16,.16,.09,22),'#fff8e4',{y:.84,rx:PI/2,e:.3}).add(G.rb(.1,.62,.05,.03,1),'#d8403a',{y:1.24}).add(G.co(.11,.26,4),'#d8403a',{y:1.62,sz:.5}).add(G.rb(.09,.3,.05,.03,1),INK,{x:.16,y:.96,rz:-.9})}});
WP.w23={n:'大時計の はり',at:44,q:{gc:.1},fx:'toki',tx:'チク タク。ふると、まわりの 時間が のんびりに なる。'};WP.w14.fx='nagare';AR.a14.fx='hane';
// ---------- ゆか：V 夜空の すき間（おちない。わたれない）、d ひのきの ぶたい
Object.assign(TLD,{V(quad,x,z,M,c,r,T,rn){quad(x,z,2,2,-1.6,(c+r)%2?'#0c0e2e':'#0e1034');for(let i=0;i<2;i++)if(rn()<.55){const s=.06+rn()*.1;quad(x+rn()*1.8,z+rn()*1.8,s,s,-1.55,['#fff3b8','#c8d8ff','#ffd0e8'][rn()*3|0])}const e=(a,b)=>T(c+a,r+b)!=='V'&&T(c+a,r+b)!=='#';if(e(0,-1))M.add(G.rb(2.02,1.5,.16,.03,1),'#5a3f70',{x:x+1,y:-.78,z:z+.06}).add(G.rb(2.02,.14,.24,.05,1),'#b8925a',{x:x+1,y:-.02,z:z+.08});if(e(0,1))M.add(G.rb(2.02,.14,.24,.05,1),'#b8925a',{x:x+1,y:-.02,z:z+1.92});for(const q of[-1,1])if(e(q,0))M.add(G.rb(.24,.14,2.02,.05,1),'#b8925a',{x:x+1+q*.92,y:-.02,z:z+1}).add(G.rb(.14,1.5,2.0,.03,1),'#4e3664',{x:x+1+q*.95,y:-.78,z:z+1})},
d(quad,x,z,M,c,r,T){for(let i=0;i<4;i++)quad(x+.02,z+i*.5+.02,1.96,.46,.012,['#d8a466','#cf9a5c','#e0ae72'][(i+c+r*2)%3]);quad(x,z,2,2,0,'#a8743e');if(T(c,r+1)!=='d')quad(x,z+1.5,2,.4,.03,'#ffffff');if(T(c,r-1)!=='d')quad(x,z+.1,2,.4,.03,'#ff6a5a')}});
Object.assign(TLC,{V:'#0c0e2e',d:'#d8a466'});
// ---------- 場所の 数
const YRP=[[7.2,75.2],[7.2,74],[7.2,72.8],[13.8,72.8],[13.8,74],[13.8,75.2]]; // あかり 6つ（線で つながる 順）
const YIA=[[3.5,19.5],[10.5,19.5],[17.5,19.5]],YIB=[[3.5,24.5],[10.5,24.5],[17.5,24.5]];
const yOf=(p,i)=>[p[0]+[-.95,.95,0][i],p[1]+[.8,.8,-.95][i]];
// ぼうしの つながり [リボン, 場所, 場所]
const YBO=[[0,[4.0,28.9],yOf(YIB[0],0)],[1,[14.6,28.9],yOf(YIB[2],1)],[2,yOf(YIB[0],1),yOf(YIA[2],0)],[3,yOf(YIB[0],2),yOf(YIA[0],1)],[4,yOf(YIB[2],0),yOf(YIA[0],0)],[5,yOf(YIA[2],2),yOf(YIB[1],0)],[6,yOf(YIA[2],1),yOf(YIB[2],2)],[7,yOf(YIB[1],1),yOf(YIA[1],0)],[8,yOf(YIA[1],1),[9.5,14.4]]];
const yDe=o=>{const I=[...YIA,...YIB].find(p=>Math.hypot(p[0]-o.e.at[0],p[1]-o.e.at[1])<1.6);return I?[I[0]*2,I[1]*2]:[o.x,o.z+(o.z<40?-2.1:2.1)]}; // ぼうしから 出て 立つ 所
const ykn=()=>{if(!fl.ykn){let n=0;for(let i=0;i<3;i++)n=n*10+1+(Math.random()*9|0);fl.ykn=n;save()}return[fl.ykn/100|0,(fl.ykn/10|0)%10,fl.ykn%10]};
// ---------- 地図
kuniSet('yane',{name:'やねうらの 国',song:'w7',rows:[
'#####################',
'######,,,,,,,,,######',
'#####,,,,,,,,,,,#####',
'#####,,,,:::,,,,#####',
'#####,,,,:::,,,,#####',
'########,:::,########',
'#########FFF#########',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#......::::::.......#',
'#......:::::........#',
'#......:::::........#',
'#VVVVVVVVVVVVVVVVVVV#',
'#VVVVVVVVVVVVVVVVVVV#',
'#V...VVVV...VVVV...V#',
'#V...VVVV...VVVV...V#',
'#V...VVVV...VVVV...V#',
'#VVVVVVVVVVVVVVVVVVV#',
'#VVVVVVVVVVVVVVVVVVV#',
'#V...VVVV...VVVV...V#',
'#V...VVVV...VVVV...V#',
'#V...VVVV...VVVV...V#',
'#VVVVVVVVVVVVVVVVVVV#',
'#VVVVVVVVVVVVVVVVVVV#',
'#...:::::::::.......#',
'#...:::::::::.......#',
'#...:::::::::.......#',
'#........:::........#',
'#########QQQ#########',
'#..:::::::::::::....#',
'#..:::::::::::::....#',
'#..:::::::::::::....#',
'#..:::::::::::#######',
'#......:::....O.....#',
'#......:::....O.....#',
'#......:::....O.....#',
'#######UUU###########',
'#......:::..........#',
'#......:::..........#',
'#VVVVVVYYYVVVVVVVVVV#',
'#VVVVVVYYYVVVVVVVVVV#',
'#VVVVVVYYYVVVVVVVVVV#',
'#VVVVVVYYYVVVVVVVVVV#',
'#....:::::::........#',
'#....:::::::........#',
'#....:::::::........#',
'#.....:::...........#',
'#~~~~SSSSSSS~~~~~~~~#',
'#~~~~SSSSSSS~~~~~~~~#',
'#~~~~SSSSSSS~~~~~~~~#',
'#..:::::::::::......#',
'#..:::::::::::......#',
'#......::::::.......#',
'#########AAA#########',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#..#',
'####ddddddddddddd#k##',
'#....:::::::........#',
'#....:::::::........#',
'#########LLL#########',
'#.....:::::::.......#',
'#.....:::::::.......#',
'#.....:::::::.......#',
'#........:::........#',
'#........:::........#',
'##########:##########'],start:[10,76],camp:[3.4,14.4],exits:[{c:[[10,77]],to:'machi'}],mv0:'y1a',kowa:'dV',vr:()=>0,
gk:{L:['yL'],A:['yA'],k:['yQ','X',':','.'],S:['yS','~','=','~'],Y:['yH','V','=','V'],U:['yU'],O:['yO'],Q:['yT'],F:['yF']},
zm:[[10,142,32,153,15.4],[7,112,35,141,16.6],[1,32,41,61.6,20.5],[2,82,40,101,13]],
soto:[['mado',21,-2.4,1.35,0],['hakoY',5,2.4,1.2,.2],['hakoY',37,2.2,1.2,-.3],['hakoY',-2,20,1.3,.4],['trunk',44,30,1.6,-.4],['hakoY',-2,62,1.3,.3],['hakoY',44,70,1.3,-.4],['trunk',-1.8,90,1.6,.5],['trunk',43.8,104,1.6,-.4],['hakoY',2.6,126,1.3,.3],['trunk',3.0,118,1.5,.3],['hakoY',-2,146,1.3,.4],['hakoY',44,150,1.3,-.3]],
goal:[['z_yL','6つの あかりを ぜんぶ つけよう'],['z_yA','だるまさんに 見つからずに 進もう'],['snow','しんしん…の 音を さがそう'],['z_yS','雨もりの 川を こおらせよう'],['z_yH','ぼうえんきょうで 星を つなごう'],['uchu','キラキラ…の 光を さがそう'],['z_yU','大きな トランクを どかそう'],['z_yT','大時計の はりを 合わせよう'],['usagi','タネは ある…の 声を さがそう'],['cp_yN','まほうの ぼうしで わたろう'],['g_dragon','ばらばら…の 声を さがそう'],['z_yK','ブロックを 組み立てよう'],['dragon','ブロックドラゴンと 話そう'],['z_yF','くらやみの カーテンを はらおう']].map(q=>q[0]==='cp_yN'||q[0]==='g_dragon'?[()=>fl[q[0]],q[1]]:q)},[
 {k:'npc',id:'kan1',m:'kanban',at:[12.6,76.4],n:'立てふだ',r:.4,talk:()=>['「やねうらの 国」','いちばん 高くて、いちばん むずかしい 国です。あせらず、ゆっくり どうぞ。']},
 {k:'npc',id:'kan2',m:'kanban',at:[8.4,72.5],n:'立てふだ',r:.4,talk:()=>zf('yL')?['「あかりの とびら」','明るく して くれて、ありがとう！']:['「あかりの とびら」','あかりに さわると、線で つながった おとなりも いっしょに、ついたり 消えたり します。','6つ ぜんぶ つければ、とびらが ひらきます。']},
 {k:'npc',id:'kan3',m:'kanban',at:[12.4,69.6],n:'立てふだ',r:.4,talk:()=>zf('yA')?['「だるまの ぶたい」','りっぱな あしどり でした！']:['「だるまの ぶたい」','だるまさんが せなかを むけて いる 間だけ、進めます。','「ころんだ！」で ふりむいたら、ぴたっと 止まろう。1歩でも 動くと、はじめから。']},
 {k:'npc',id:'kan4',m:'kanban',at:[5.8,54.4],n:'立てふだ',r:.4,talk:()=>zf('yS')?['「雨もりの 川」','カチコチに こおって います。']:['「雨もりの 川」','やねの あなから 水が ながれて います。つめたーい 仲間が いれば…。']},
 {k:'npc',id:'kan5',m:'kanban',at:[5.6,47.6],n:'立てふだ',r:.4,talk:()=>['「星の 見える 所」','ぼうえんきょうで 星を 線で つなぐと、星の 橋が かかります。','同じ 線は、2回 通れません。']},
 {k:'npc',id:'kan6',m:'kanban',at:[13.4,33.2],n:'立てふだ',r:.4,talk:()=>zf('yT')?['「大時計」','ボーン、ボーン。いい 音です。']:['「大時計」','むかしの まま 止まって いる 大時計。はりを 正しい 時こくに 合わせて ください。']},
 {k:'npc',id:'kan7',m:'kanban',at:[7.4,30.6],n:'立てふだ',r:.4,talk:()=>['「まほうの ぼうし」','同じ しるしの ぼうしは、中で つながって います。','むこう岸へ 出る ぼうしは どれかな？']},
 {k:'npc',id:'kan8',m:'kanban',at:[6.6,3.6],n:'立てふだ',r:.4,talk:()=>['「この先、もやもや」','レベル 30くらいが おすすめ。……だれかの 字で「かえりたい」と 書いて ある。']},
 lost('snow',{at:[15.8,55.4],ry:-.4,cry:'しんしん…',talk:()=>['夏に かざって もらえなくて、箱に しまわれちゃったの。','…え？ いま ふらせて いいの？ うれしいな。しんしん…。'],act:'join',bye:'つめたい ことなら まかせて。川だって カチコチに しちゃうよ。'}),
 lost('uchu',{at:[15.4,41.9],ry:-.4,cry:'キラキラ…',talk:()=>['見て、まどの むこう。本物の 星だよ。','…でもね、ひとりで 見ても あんまり キラキラ しないんだ。みんなで 見ようよ！'],act:'join',bye:'重い 物は、ふわっと うかせて あげる。えんりょなく 言ってね！'}),
 lost('usagi',{at:[16.6,30.2],ry:-.4,cry:'タネは ある…',talk:()=>['きえる まじゅつを したら、だれにも 見つけて もらえなく なった。','……見つけて くれたのは、きみが はじめてだ。'],act:'join',bye:'では ごらん あれ。この 大きな ぼうしに、ピョンと とびこむのさ！'}),
 lost('dragon',{at:[15.8,10.7],ry:-.3,cry:'ギャオ♪',w:()=>!!zf('yK'),talk:()=>['ギャオ！ 組み立てて くれて ありがとう！','ばらばらの 間、ずっと 思ってたんだ。だれかと くっつきたいなあって。'],act:'join',bye:'七色の ブレスで、みんなの 道を あけるよ！'}),
 {k:'en',id:'g_dragon',at:[13.6,11.6],g:['daru','obake','ufo'],t:28,stay:1,once:'g_dragon'},
 // ---- 仕掛け
 {k:'gt',id:'yL',kd:'ranG',at:[10.5,71.5],hw:2.7,n:'あかりの とびら',md:'ranG',lh:4.4,lb:'見る',tk:o=>{const s=yrG().s;for(let i=0;i<6;i++)o.g.P['b'+i].visible=!!(o.open||s[i])}},
 ...YRP.map((p,i)=>({k:'gt',id:'yl'+i,kd:'ranp',i,at:p,n:'あかり',md:'ranpN',lb:'さわる',r:.6,lh:2.6,tp:1,op:()=>zf('yL'),tk(o){const s=o.open||yrG().s[i];o.g.P.on.visible=!!s;o.g.P.off.visible=!s},ui(){}})),
 {k:'gt',id:'yE',kd:'kagee',at:[2.6,73.6],n:'かげ絵の まく',md:'kageD',lb:'あそぶ',r:1.0,lh:2.8},
 {k:'gt',id:'yA',kd:'daru',at:[10.5,57.5],hw:2.7,n:'大だるま',md:'darumaG',lh:5,lb:'見る',tk:(o,dt)=>darT(o,dt),ui:o=>darU(o)},
 {k:'gt',id:'yQ',at:[18.5,68.5],n:'つみ上げた 箱',md:'kakuY',kd:'kaku',lb:'しらべる',ok:'箱の うらに、細長い 部屋が あった！'},
 {k:'gt',id:'yS',at:[8.5,52.5],hw:3.2,hd:1.4,n:'雨もりの 川',fr:'snow',mk:()=>m=>m.add(G.sp(.01,4,3),'#fff',{y:-3}),lh:1.0,lb:'こおらせる',no:['やねから 雨もりした 水が、ザーザー ながれて いる。とても わたれない。','水を カチコチに できる、つめたい 仲間は いないかな。'],ok:'カチーン！ 川が こおった！',wz:{s:'ふう〜〜っ。しんしん、カチーン！',H:2.0,up:(q,t,P,o,dt)=>{q.b.position.y=.5+.12*Math.sin(t*8);q.b.scale.setScalar(1.1);for(let i=0;i<2;i++)if(Math.random()<dt*50)P[i?'moku':'kira'].add({x:o.x+rnd(-7,7),y:rnd(1.5,4),z:o.z+rnd(-3,3),s:rnd(.4,.9),L:1,vy:-2.2,face:!i,vr:3})},se:()=>SE.wave(1)}},
 {k:'gt',id:'yH',kd:'hosi',at:[3.0,48.6],n:'ぼうえんきょう',md:'boenN',lb:'のぞく',r:.9,lh:3.0},
 {k:'gt',id:'yU',at:[8.5,40.5],hw:2.7,n:'大きな トランク',fr:'uchu',md:'torunkU',lh:3.6,lb:'うかせる',no:['道を ふさぐ 大トランク。中には 思い出が ぎっしり つまって いて、すごく 重い。','ふわっと うかせられる 仲間が いたら…。'],ok:'ふわ〜〜っ！ トランクが とんで いった！',wz:{s:'むじゅうりょく ビーム、ビビビーッ！',H:1.5,up:(q,t,P,o,dt)=>{q.b.position.y=.6+.15*Math.sin(t*9);for(let i=0;i<3;i++)if(Math.random()<dt*40)P[i?'tama':'hoshi'].add({x:o.x+rnd(-2.6,2.6),y:.2,z:o.z+rnd(0,1.4),s:rnd(.3,.7),L:.9,vy:rnd(2,4),face:!i})},se:()=>SE.up2()}},
 {k:'gt',id:'yT',kd:'tokei',at:[10.5,32.5],hw:2.7,n:'大時計',md:'tokeiG',lh:7.8,lb:'合わせる',tk:o=>{const P=o.g.P;if(W3.nz)return;if(o.open){const m=TT/20;P.hl.rotation.z=-m;P.hs.rotation.z=-m/12;P.fu.rotation.z=.3*Math.sin(TT*3)}else{P.hs.rotation.z=-1.31;P.hl.rotation.z=-3.7+.03*Math.sin(TT*9)*(TT%4<.5?1:0)}}},
 {k:'gt',id:'yO',at:[14.5,38.5],hd:1.8,n:'大だんす',nin:26,md:'tansuO',lh:4.0,ok:'ズズズズ…！ たんすの うらに 部屋が あった！'},
 {k:'gt',id:'yZ',kd:'kinko',at:[3.0,38.3],n:'ふるい 金庫',md:'kinkoN',lb:'あける',r:1.0,lh:2.6},
 ...[[17.8,73.2],[18.2,49.4],[3.0,41.7]].map(([x,z],i)=>({k:'gt',id:'yg'+i,kd:'gaku',i,at:[x,z],n:['月の 絵','星の 絵','お日さまの 絵'][i],md:'gaku'+i,lb:'見る',r:.6,lh:2.5,op:()=>0,ui(){}})),
 {k:'gt',id:'yK',kd:'kumi',at:[15.8,10.7],n:'ブロックの 山',md:'burokuN',lb:'組み立てる',r:1.5,lh:2.4},
 {k:'gt',id:'yF',at:[10.5,6.5],hw:2.7,n:'くらやみの カーテン',fr:'dragon',md:'kemuG',lh:4.2,lb:'はらう',no:['まっくらな もやが、カーテンみたいに たれこめて いる。さわると ひんやり さみしい。','明るい 色の 力で、ふきはらえないかな。'],ok:'七色の 光で、もやが 晴れた！',wz:{s:'ギャオ〜〜！ レインボー ブレス！',H:2.0,up:(q,t,P,o,dt)=>{q.b.rotation.x=-.2+.3*Math.min(1,t*2);const C=['kira','hoshi','heart','hi'];for(let i=0;i<4;i++)if(t>.3&&Math.random()<dt*46)P[C[i]].add({x:q.position.x+rnd(-.3,.3),y:1.3,z:q.position.z-.6,s:rnd(.6,1.1),L:.6,vx:rnd(-4,4),vy:rnd(-.6,2.4),vz:-rnd(3,6),face:1,vr:4})},se:()=>SE.rare(1)}},
 ...YBO.flatMap(([c,a,b],i)=>[['a',a,'b'],['b',b,'a']].map(([p,q,t])=>({k:'pad',id:'yp'+i+p,md:'bou'+c,at:q,to:'yp'+i+t,bo:1}))),
 // ---- 宝箱
 {k:'box',id:'yb1',at:[18.8,76.3],g:{co:600}},{k:'box',id:'yb2',at:[4.8,73.0],g:{wp:'w14'},gold:1,when:()=>zf('yE')},{k:'box',id:'yb3',at:[1.8,76.3],g:{m:{m1:14,m2:10}}},{k:'box',id:'yb4',at:[18.9,58.9],g:{ar:'a14'},gold:1},{k:'box',id:'yb5',at:[19.0,66.4],g:{du:'hanabi',n:3}},
 {k:'box',id:'yb6',at:[18.8,54.6],g:{du:'ramune',n:3}},{k:'box',id:'yb7',at:[18.8,47.7],g:{m:{m1:16,m2:12,m3:4}},gold:1},{k:'box',id:'yb8',at:[18.8,41.7],g:{co:700,m:{m2:8}}},{k:'box',id:'yb9',at:[5.3,38.0],g:{wp:'w23'},gold:1,when:()=>zf('yZ')},
 {k:'box',id:'yb10',at:[18.7,37.7],g:{get du(){return S.du.k_neji>0||fl.neji?'medal':'k_neji'},n:1},gold:1},{k:'box',id:'yb11',at:[18.7,39.3],g:{m:{m1:18,m2:14,m3:8}},gold:1},{k:'box',id:'yb12',at:[18.8,33.7],g:{du:'hachi',n:3}},{k:'box',id:'yb13',at:[18.8,28.7],g:{du:'clover',n:2}},
 {k:'box',id:'yb14',at:[3.5,18.8],g:{du:'medal',n:2},gold:1},{k:'box',id:'yb15',at:[18.7,14.6],g:{du:'melon',n:3}},{k:'box',id:'yb16',at:[18.7,7.8],g:{m:{m1:14,m2:10,m3:5}}},{k:'box',id:'yb17',at:[6.6,2.5],g:{du:'cookie',n:2}},{k:'box',id:'yb18',at:[14.4,2.5],g:{co:900}},{k:'box',id:'yb19',at:[10.5,1.9],g:{co:1000,m:{m2:12,m3:8}},gold:1,when:()=>fl.c_yane},
 // ---- てき
 {k:'en',id:'y_1',at:[16.4,76.0],g:['chiro','ufo'],t:25},{k:'en',id:'y_2',at:[3.4,70.0],g:['obake','ufo'],t:25},{k:'en',id:'y_3',at:[15.8,70.2],g:['ufo','ufo','ufo'],t:26},{k:'en',id:'y_4',at:[3.6,55.6],g:['daru'],t:26},{k:'en',id:'y_5',at:[11.6,55.4],g:['chiro','obake'],t:26},{k:'en',id:'y_6',at:[13.8,48.8],g:['obake','obake'],t:27},
 {k:'en',id:'y_7',at:[12.2,42.0],g:['ufo','ufo','chiro'],t:27},{k:'en',id:'y_8',at:[4.8,34.6],g:['daru','ufo'],t:27},{k:'en',id:'y_9',at:[15.0,34.8],g:['chiro','chiro'],t:28},{k:'en',id:'y_10',at:[11.4,30.0],g:['obake','obake','ufo'],t:28},{k:'en',id:'y_11',at:[5.6,9.2],g:['daru','daru'],t:29},{k:'en',id:'y_12',at:[10.6,12.0],g:['chiro','obake','ufo'],t:29},
 {k:'en',id:'y_13',at:[18.9,62.6],g:['daru'],t:29,oya:1,stay:1,once:'g_oya9'},{k:'en',id:'y_14',at:[16.9,38.5],g:['obake'],t:30,oya:1,stay:1,once:'g_oya10'},
 {k:'en',id:'boss',at:[10.5,2.6],g:['moya'],t:30,stay:1,once:'c_yane',big:1,h:3.7}]);
// ---------- ひらいた すがた
Object.assign(NPOSE,{
yL(o,u){const q=sm01(u);o.g.P.tL.rotation.y=1.8*q;o.g.P.tR.rotation.y=-1.8*q},
yA(o,u){const d=o.g.P.d,q=u;d.rotation.x=-2.2*Math.pow(q,1.4);d.position.set(0,.3+Math.sin(q*PI)*2.4-q*1.2,-.2-7*q);d.scale.setScalar(Math.max(.01,1-q*q*.99));d.visible=u<1},
yU(o,u){o.g.b.position.set(0,9*u*u+1.2*Math.sin(u*PI),-3*u);o.g.b.rotation.z=.4*Math.sin(u*7);o.g.b.scale.setScalar(Math.max(.01,1-.7*u));o.g.visible=u<1},
yT(o,u){const q=sm01(u);o.g.P.tL.rotation.y=1.8*q;o.g.P.tR.rotation.y=-1.8*q},
yF(o,u){for(let i=0;i<7;i++){const p=o.g.P['p'+i];p.position.set((i-3)*(.8+1.6*u),1.5+2.4*u*(1+(i%3)*.4),-2*u);p.scale.setScalar(Math.max(.01,1-u))}o.g.P.kao.visible=u<.15},
yO(o,u){o.g.b.position.z=-3.6*sm01(u);o.g.b.position.x=u>0&&u<1?.05*Math.sin(TT*50):0;o.g.visible=u<1},
yZ(o,u){o.g.P.to.rotation.y=-2.0*sm01(u);o.g.P.hikari.visible=u>.05},
yK(o,u){if(u>=1)o.r=0;o.g.visible=u<1;o.g.scale.setScalar(Math.max(.01,1-u))},
yS(){},yH(){},yE(){}
});
// ---------- あかりの パズル：さわった 所と おとなりが 入れかわる（6つの 線なら かならず とける）
const yrX=(s,i)=>s.map((v,j)=>Math.abs(i-j)<2?v^1:v),yrK=s=>{let b=null;for(let p=0;p<64;p++){let q=s,n=0;for(let i=0;i<6;i++)if(p>>i&1){q=yrX(q,i);n++}if(q.every(v=>v)&&(!b||n<b.length))b=[0,1,2,3,4,5].filter(i=>p>>i&1)}return b};
function yrG(){let k=W3.yr;if(k&&k.grp===W3.grp)return k;let s;do{s=[0,0,0,0,0,0].map(()=>Math.random()*2|0)}while(yrK(s).length<4);return W3.yr={grp:W3.grp,s,n:0}}
function ranU(){if(zf('yL')||W3.pz<140)return;const k=yrG();if(k.n<16||k.h===undefined)return;const o=ents('yl'+k.h);if(!o)return;const[a,b]=W3.scr(o.x,2.7,o.z);tx('これかも？',a,b-4*Math.abs(Math.sin(TT*4)),15,'#ffe45a',{a:'center',o:'#7a1f12',w:5})}
// ---------- だるまさんが ころんだ
const YDW='だるまさんが',YDZ=[118.6,137.6];
function darT(o,dt){let k=W3.yd;if(!k||k.grp!==W3.grp)k=W3.yd={grp:W3.grp,st:'',t:0,f:0,ry:PI};if(o.open)return;const d=o.g.P.d,P=W3.sc.pools,on=mode==='map'&&!fd&&!W3.nz&&W3.pz<YDZ[1]&&W3.pz>115;
 if(!on){if(!W3.nz){k.st='';k.ry=lerp(k.ry,W3.pz<116?PI:0,Math.min(1,dt*5));d.rotation.y=k.ry}return}
 const e=Math.min(5,k.f);if(!k.st){k.st='ko';k.t=0;k.L=2.3;k.w=.5;k.n=-1}k.t+=dt;
 if(k.st==='ko'){k.ry=lerp(k.ry,PI,Math.min(1,dt*12));const n=Math.min(6,Math.floor(k.t/k.L*6.01));if(n!==k.n&&n<6){k.n=n;if(gate('dar',60)){wood(PENT[n%5]-12,0,.12)}}if(k.t>k.L+k.w){k.st='mi';k.t=0;k.v=rnd(.9,1.7);SE.drum();SE.wsy();W3.tx={s:'ころんだ！',t:0,L:.9};k.x=W3.px;k.z=W3.pz}}
 else{k.ry=lerp(k.ry,0,Math.min(1,dt*18));const G0=.42+.07*e;if(k.t<G0){k.x=W3.px;k.z=W3.pz}else if(Math.hypot(W3.px-k.x,W3.pz-k.z)>.22&&W3.safe<=0){k.f++;k.st='';SE.no();SE.wob();for(let i=0;i<8;i++)P.hoshi.add({x:W3.px+rnd(-.6,.6),y:rnd(.8,1.8),z:W3.pz,s:.6,L:.6,vy:1.4,face:1,vr:4});if(k.f===2)toast('字が そろう 少し 前に 止まるのが コツ');else if(k.f===4)toast('だるまさんが すこし のんびりに なったよ');return modosu(21,139.4,'みつかった〜！')}
  if(k.t>G0+k.v){k.st='ko';k.t=0;k.n=-1;k.L=pick([.95,1.3,1.7,2.2])*(1+.07*e);k.w=Math.random()<.4?rnd(.35,.9):.12+.03*e}}
 d.rotation.y=k.ry;d.rotation.z=k.st==='ko'?.05*Math.sin(TT*6):0;
 if(W3.pz<YDZ[0]&&Math.abs(W3.px-21)<13){k.st='';nzPlay(2.6,(t,q)=>{d.rotation.y=0;if(t<.9){d.rotation.z=.25*Math.sin(t*16)}else{d.rotation.z=0;npose(o,clamp((t-.9)/1.3))}},[[.05,()=>{W3.tx={s:'タッチ！',t:0,L:1.1};SE.ok();SE.pop()}],[.9,()=>{SE.boom(2);nzPuff(o,22)}],[1.7,()=>SE.rare(1)]],()=>{nzOpen(o);d.visible=false;toast('だるまさん「あっぱれ！ とおって よし！」');nzNext()})}}
function darU(o){const k=W3.yd;if(o.open||!k||!k.st||mode!=='map')return;const W=W3.W,y=W3.H-SB-86,mi=k.st==='mi';rr(28,y,W-56,54,20);g.fillStyle=mi?'#e23a30':'rgba(30,20,60,.86)';g.fill();g.lineWidth=3.5;g.strokeStyle=mi?'#fff':'#ffd84a';g.stroke();if(mi)tx('うごくな！',W/2,y+36,25,'#fff',{a:'center'});else{const n=clamp(k.t/k.L)*6,z=25,w=z*1.24;for(let i=0;i<6;i++)tx(YDW[i],W/2+(i-2.5)*w,y+36,z,i<n?'#ffe45a':'rgba(255,255,255,.28)',{a:'center'})}}
// ---------- 線・こおった 川・星の 橋（地図の 絵は はじめの まま、あとから 足す）
const yaHe=(id,f,x,z)=>{const q=mkToy(id,f);q.position.set(x,0,z);W3.grp.add(q);for(const m of q.ms)m.castShadow=false;return q};
function yaMono(){let k=W3.ym;if(!k||k.grp!==W3.grp){k=W3.ym={grp:W3.grp};for(const[x,z,r,a,b]of[[21,148,5.4,'#c45a6a','#d4b296'],[7.4,141.2,2.6,'#5a9396','#c4ccd0'],[31,110.6,3.2,'#5988cb','#c4c8e5'],[8,97.4,3.0,'#c47d5f','#d4c2ba'],[33,84,2.4,'#af5caa','#d4b7de'],[17,69.6,4.6,'#b98c5f','#d4c5c5'],[33,59.4,3.0,'#b95c8b','#d4b7d6'],[31.6,21.6,4.2,'#5a9372','#c4cccb'],[7,28.4,2.6,'#c45a6a','#d4bdc0'],[21,19,2.2,'#647dd6','#c4c2e5']]){const o=yaHe('yaRag'+a+r,m=>m.add(G.cy(r,r,.03,40),a,{y:.025}).add(G.cy(r*.84,r*.84,.035,40),b,{y:.028}).add(G.cy(r*.7,r*.7,.04,40),a,{y:.031}).add(G.st(r*.4,r*.17,.02),b,{y:.05,rx:-PI/2}),x,z);for(const q of o.ms)q.receiveShadow=true}yaHe('yaSen',m=>{for(let i=0;i<5;i++){const[a,b]=YRP[i],[c,d]=YRP[i+1],X=(c-a)*2,Z=(d-b)*2,l=Math.hypot(X,Z);m.add(G.rb(X?l:.2,.06,X?.2:l,.02,1),'#ffd84a',{x:a+c-21,y:.05,z:b+d-148,e:.3})}},21,148)}
 if(!k.k&&zf('yS')){k.k=yaHe('yaKoo',m=>{const q=mkRng(4);for(let i=0;i<7;i++)for(let j=0;j<3;j++)m.add(G.rb(1.96,.12,1.96,.05,1),(i+j)&1?'#d8f2ff':'#c2e8fc',{x:(i-3)*2,y:-.02,z:(j-1)*2,e:.12});for(let i=0;i<16;i++)m.add(G.rb(.5+q()*.5,.02,.05,.01,1),'#ffffff',{x:(q()-.5)*13,y:.05,z:(q()-.5)*5,ry:q()*3,e:.4});for(const s of[-1,1])for(let i=0;i<4;i++)m.add(G.co(.2+q()*.2,.6+q()*.6,6),'#e8f8ff',{x:s*7.1,y:.2,z:-2.6+i*1.7,rz:s*.2,e:.15})},17,105)}
 if(!k.h&&zf('yH')){k.h=yaHe('yaHos',m=>{for(let i=0;i<8;i++)m.add(G.rb(5.6,.14,.92,.05,1),['#8a9af0','#a8b4ff','#c0c8ff','#9aa8f8'][i%4],{y:-.02,z:-3.5+i,e:.35}).add(G.st(.24,.11,.03),'#ffe98a',{x:(i%3-1)*1.7,y:.07,z:-3.5+i,rx:-PI/2,e:.7});for(const s of[-1,1])for(let i=0;i<5;i++)m.add(G.st(.3,.13,.08),'#ffe45a',{x:s*2.9,y:.42,z:-3.6+i*1.8,e:.8}).add(G.cy(.04,.04,.4,5),'#fff6c0',{x:s*2.9,y:.14,z:-3.6+i*1.8,e:.5})},16,90)}
 if(k.h&&Math.abs(W3.pz-90)<16&&Math.random()<.12)W3.sc.pools.kira.add({x:16+rnd(-3,3),y:rnd(.1,.8),z:90+rnd(-4,4),s:rnd(.4,.8),L:.9,vy:.5,face:1,vr:2})}
// ---------- まほうの ぼうし
function bousi(o,to){if(!has('usagi')){o.off=1;if(gate('bou',900))toast('ただの 大きな ぼうしだ。まほうが つかえる 子が いれば…');return}
 stick.on=0;stick.id=null;const x0=W3.px,z0=W3.pz,me=W3.me,[ex,ez]=yDe(to),pf=(x,z)=>{for(let i=0;i<14;i++)W3.sc.pools[['moku','kira','hoshi'][i%3]].add({x:x+rnd(-.8,.8),y:rnd(.8,2),z:z+rnd(-.5,.5),s:rnd(.6,1),L:.7,vx:rnd(-1.4,1.4),vy:rnd(.6,2.4),face:i%3>0,vr:4})};SE.pop();
 nzPlay(1.55,(t)=>{const u=clamp(t/.42),v=clamp((t-.95)/.5);if(t<.95){W3.px=lerp(x0,o.x,u);W3.pz=lerp(z0,o.z,u);me.position.set(W3.px,Math.sin(u*PI)*2.4+u*.4,W3.pz);me.b.scale.setScalar(Math.max(.01,1-Math.max(0,u-.6)*2.5));me.b.rotation.y=u*9}else{W3.px=lerp(to.x,ex,v);W3.pz=lerp(to.z,ez,v);me.position.set(W3.px,Math.sin(v*PI)*2.2+(1-v)*.4,W3.pz);me.b.scale.setScalar(Math.min(1,.1+v*1.6));me.b.rotation.y=(1-v)*-9}},
 [[.42,()=>{pf(o.x,o.z);SE.wsy();W3.trail=W3.trail.map(()=>[o.x,o.z,W3.ry])}],[.93,()=>{W3.px=to.x;W3.pz=to.z;W3.trail=W3.trail.map(()=>[to.x,to.z,0])}],[.97,()=>{pf(to.x,to.z);SE.lid();SE.up()}]],()=>{to.off=1;W3.ry=0;W3.safe=.5;W3.trail=W3.trail.map((_,i)=>{const u=Math.min(.8,i*.008);return[lerp(ex,to.x,u),lerp(ez,to.z,u),0]});if(to.e.id==='yp8b'&&!fl.cp_yN){fl.cp_yN=1;save();refresh();W3.tx={s:'わたれた！',t:0,L:1.3};SE.gold();toast('むこう岸に 出た！')}})}
Object.assign(MAPS.yane,{tick(dt){yrG();yaMono()},ui(){if(mode!=='map')return;ranU()}});
// ---------- しらべた 時
Object.assign(NKD,{
ranG(o){talk(o.e.n,['6つの 小さな あかりが ならんだ とびら。ぜんぶ ひかれば ひらきそう。','まわりの 大きな あかりを さわって みよう。'],null,miMode)},
ranp(o){const k=yrG(),i=o.e.i;if(W3.nz||zf('yL'))return;o.bo=.35;k.s=yrX(k.s,i);k.n++;if(k.s[i])SE.star(i);else SE.knob();for(let j=0;j<6;j++)if(k.s[i])W3.sc.pools.kira.add({x:o.x+rnd(-.5,.5),y:rnd(1.2,2.2),z:o.z+.3,s:.6,L:.6,vy:1,face:1,vr:3});k.h=undefined;if(k.n>=16){const L=yrK(k.s);k.h=L[0];if(k.n===16)toast('こまったら、しるしの 出た あかりを さわろう')}
 if(k.s.every(v=>v)){const d=ents('yL');nzPlay(2.8,(t)=>npose(d,clamp((t-1.1)/1.2)),[[.2,()=>{SE.gold();W3.tx={s:'ぜんぶ ついた！',t:0,L:1.5}}],[1.1,()=>{SE.quake();nzPuff(d,18)}],[2.1,()=>SE.rare(1)]],()=>{nzOpen(d);for(const q of W3.ents)if(q.e.kd==='ranp')q.open=1;toast('あかりの とびらが ひらいた！');nzNext()})}},
daru(o){talk('だるまさん',['ほっほっほ。わしの せなかに さわれたら、ここを とおして やろう。','ただし、見て いる 時に 動いたら… はじめから じゃ！'],null,miMode)},
kagee(o){miniGo('kagee',ok=>{if(ok){nzOpen(o);nzNext();toast('かげの 中から 宝箱が 出て きた！')}})},
hosi(o){miniGo('hosi',ok=>{if(ok)nzPlay(2.6,()=>{W3.cz=lerp(W3.cz,91,.03);W3.cx=lerp(W3.cx,17,.03)},[[.2,()=>SE.up()],[.6,()=>{SE.up2();for(let i=0;i<34;i++)W3.sc.pools[i%2?'kira':'hoshi'].add({x:16+rnd(-3,3),y:rnd(3,6),z:rnd(86,94),s:rnd(.6,1.2),L:1.1,vy:-4,face:1,vr:4})}],[1.4,()=>{nzOpen(o);yaMono();SE.rare(1);W3.tx={s:'星の 橋が かかった！',t:0,L:1.6}}]],()=>nzNext())})},
tokei(o){miniGo('tokei',ok=>{if(ok)nzPlay(3.4,(t)=>{const P=o.g.P;P.hl.rotation.z=-t*9;P.hs.rotation.z=-t*.75;npose(o,clamp((t-1.8)/1.2))},[[.1,()=>SE.bell()],[.8,()=>{SE.bell();W3.tx={s:'ボーン ボーン！',t:0,L:1.5}}],[1.5,()=>SE.bell()],[1.8,()=>{SE.quake();nzPuff(o,18)}],[2.8,()=>SE.rare(1)]],()=>{nzOpen(o);toast('大時計が 動き出した！ とびらが ひらいたよ');if(!fl.m_y1b)W3.mvq='y1b';nzNext()})})},
gaku(o){const i=o.e.i,n=ykn()[i];fl['yg'+i]=1;save();SE.star(i+2);talk(o.e.n,[['しずかな 夜の 月の 絵だ。','大きな 星の 絵だ。','まぶしい お日さまの 絵だ。'][i]+' すみっこに 小さく「'+n+'」と 書いて ある。','…どこかで つかう 数字かも。おぼえて おこう。'],null,miMode)},
kinko(o){miniGo('kinko',ok=>{if(ok){nzPlay(1.8,(t)=>npose(o,clamp((t-.3)/1.0)),[[.1,()=>SE.knob()],[.4,()=>SE.lid()],[1.1,()=>SE.rare(2)]],()=>{nzOpen(o);nzNext();toast('金庫が ひらいて、宝箱が 出て きた！')})}})},
kumi(o){if(!fl.g_dragon)return talk('ばらばらの ブロック',['ギャオ… たすけて… ばらばらに されちゃった…','まず、あいつらを おいはらって！'],null,miMode);miniGo('kumi',ok=>{if(ok){nzOpen(o);npose(o,1);if(!fl.m_y1c)W3.mvq='y1c';refresh();nzNext();toast('ドラゴンが できあがった！')}})}
});
// ---------- ミニゲームの ぶたい：夜の やねうら
const yaSc=(f,lt='yoru')=>{const s=mnSc((M0,g0)=>{for(let i=-9;i<9;i++)for(let j=-9;j<8;j++)g0.add(new THREE.PlaneGeometry(.98,.98).rotateX(-PI/2),(i+j)&1?'#5a5890':'#525086',{x:i+.5,z:j+.5});f(M0)});setS(s,'yane',lt);return s};
const yaNin=(n,z=2.4)=>{const m=MN;m.me=mnFr(m.sc.g,'kuma',0);m.me.position.set(-1.6,0,z);m.fr=S.fr.slice(-n).map((k,i)=>{const o=mnFr(m.sc.g,k,i);o.position.set(-.3+i*1.15,0,z-.2+.3*(i%2));return o})};
const yaHop=dt=>[MN.me,...MN.fr].forEach((o,i)=>hop(o,MN.t*7+o.ph,MN.st==='kati'?1:.25,1));
const yaKati=dt=>{const m=MN;m.w-=dt;if(m.w<0)miniEnd(1)};
const yaSita=(s,W,H,y=54,c='#fff')=>tx(s,W/2,H-SB-y,fit(s,17,W-30),c,{a:'center',o:'rgba(20,12,50,.92)',w:6});
const yaIti=(a,b,R)=>{g.beginPath();for(let i=0;i<10;i++){const q=i%2?R*.46:R,t=i*PI/5-PI/2;g[i?'lineTo':'moveTo'](a+Math.cos(t)*q,b+Math.sin(t)*q)}g.closePath()};
// ---------- 星つなぎ（一筆書き）
const YHG=[[{n:'たこ',p:[[.5,.06],[.2,.42],[.8,.42],[.5,.94]],e:[[0,1],[1,3],[3,2],[2,0],[1,2]]},{n:'さかな',p:[[.06,.5],[.42,.2],[.42,.8],[.7,.5],[.95,.24],[.95,.76]],e:[[0,1],[1,3],[3,2],[2,0],[3,4],[4,5],[5,3],[1,2]]}],
[{n:'おうち',p:[[.2,.92],[.8,.92],[.8,.42],[.2,.42],[.5,.06]],e:[[0,1],[1,2],[2,3],[3,0],[0,2],[1,3],[2,4],[3,4]]},{n:'ふうとう',p:[[.06,.24],[.94,.24],[.94,.8],[.06,.8],[.5,.5]],e:[[0,1],[1,2],[2,3],[0,4],[1,4],[2,4],[3,4]]},{n:'ちょうちょ',p:[[.5,.32],[.5,.72],[.08,.1],[.12,.62],[.92,.1],[.88,.62]],e:[[0,1],[0,2],[2,3],[3,1],[0,4],[4,5],[5,1]]}],
[{n:'お城',p:[[.2,.08],[.8,.08],[.2,.5],[.8,.5],[.2,.92],[.8,.92]],e:[[0,2],[2,4],[1,3],[3,5],[0,1],[2,3],[4,5],[0,3],[1,2]]},{n:'かんむり',p:[[.04,.3],[.3,.58],[.5,.1],[.7,.58],[.96,.3],[.86,.92],[.14,.92]],e:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[6,1],[1,3],[3,5]]},{n:'ロケット',p:[[.5,.03],[.26,.34],[.74,.34],[.26,.7],[.74,.7],[.06,.94],[.94,.94]],e:[[0,1],[0,2],[1,2],[1,3],[2,4],[3,4],[3,5],[4,6],[5,6],[1,4]]}]];
const yhD=(G0,p)=>{const u={};for(let i=1;i<p.length;i++)u[yhE(G0,p[i-1],p[i])]=1;return u},yhE=(G0,a,b)=>G0.e.findIndex(([x,y])=>x===a&&y===b||x===b&&y===a);
// のこりを ぜんぶ 通れる 道（ヒント用）
function yhS(G0,p){const u=yhD(G0,p),N=G0.e.length,R=[];const go=c=>{if(R.length+Object.keys(u).length>=N)return true;for(let i=0;i<N;i++){if(u[i]||R.some(q=>q[1]===i))continue;const[a,b]=G0.e[i];if(a!==c&&b!==c)continue;const d=a===c?b:a;R.push([d,i]);if(go(d))return true;R.pop()}return false};if(p.length)return go(p[p.length-1])?R.map(q=>q[0]):null;for(let s=0;s<G0.p.length;s++){R.length=0;if(go(s))return[s,...R.map(q=>q[0])]}return null}
function yhMk(){const m=MN;yaSc(M0=>{DECO.mado(sub(M0,0,-7,1.2,0));for(const[d,x,z,s]of[['hakoY',-5,-5,1.1],['trunk',5,-5,1.3],['tokeiB',4.4,-1.5,1],['lamp',-4.4,-1,1]])DECO[d](sub(M0,x,z,s,0));DECO.boenN(sub(M0,2.9,1.6,1.2,-.4))});yaNin(3);m.r=0;m.f=0;yhRe(1);mnSay('星を つなごう！',1.4)}
function yhRe(n){const m=MN;if(n){m.G=pick(YHG[m.r]);m.z=0}m.p=[];m.st='go';m.sh=0}
function yhXY(i){const W=W3.W,s=Math.min(W-90,W3.H*.4),[x,y]=MN.G.p[i];return[(W-s)/2+x*s,ST+100+y*s]}
function yhAdd(i){const m=MN,p=m.p,l=p[p.length-1];if(m.st!=='go'||i===l)return;if(!p.length){p.push(i);SE.star(0);return}const e=yhE(m.G,l,i);if(e<0)return;const u=yhD(m.G,p);if(u[e]){if(gate('yhn',500))SE.no();m.sh=.3;return}p.push(i);SE.star(Math.min(6,p.length-1));const n=Object.keys(u).length+1;
 if(n>=m.G.e.length){m.st='ok';m.w=1.7;SE.gold();mnSay(m.G.n+'座！',1.5);return}
 const v=yhD(m.G,p);if(!m.G.e.some((q,j)=>!v[j]&&(q[0]===i||q[1]===i))){m.st='ng';m.w=1.1;m.z++;m.f++;SE.no();mnSay('いきどまり！',.9)}}
function yhDr(x,y,mv){const m=MN;if(m.st!=='go'||m.t<.5)return;m.fx=[x,y];let b=-1,q=mv?30:40;m.G.p.forEach((_,i)=>{const[a,c]=yhXY(i),d=Math.hypot(a-x,c-y);if(d<q){q=d;b=i}});if(b>=0&&!(mv&&!m.p.length))yhAdd(b)}
function yhUp(dt){const m=MN;m.dr=yhDr;if(m.sh>0)m.sh-=dt;if(m.st==='ok'){m.w-=dt;if(m.w<0){if(++m.r>=YHG.length){m.r=2;m.st='kati';m.w=1.6;SE.win();mnSay('ぜんぶ つながった！',1.5)}else yhRe(1)}}else if(m.st==='ng'){m.w-=dt;if(m.w<0)yhRe(0)}else if(m.st==='kati')yaKati(dt);yaHop(dt);if(Math.random()<dt*4)m.P.kira.add({x:rnd(-4,4),y:rnd(2,7),z:-3,s:rnd(.3,.7),L:1.2,vy:-.3,face:1,vr:2});sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,5.2,15.5,0,5.0,0,38])}
function yhUi(W,H){const m=MN,G0=m.G,u=yhD(G0,m.p),s=Math.min(W-90,H*.4);mnHead('星座 '+(m.r+(m.st==='kati'?1:0))+'／3',W);rr((W-s)/2-34,ST+62,s+68,s+78,26);g.fillStyle='rgba(12,14,52,.82)';g.fill();g.lineWidth=3;g.strokeStyle='#6a68b0';g.stroke();g.lineCap='round';
 G0.e.forEach(([a,b],i)=>{const[x,y]=yhXY(a),[c,d]=yhXY(b);g.beginPath();g.moveTo(x,y);g.lineTo(c,d);if(u[i]){g.lineWidth=11;g.strokeStyle='rgba(255,228,90,.35)';g.stroke();g.lineWidth=5;g.strokeStyle=m.st==='ng'?'#ff9a8a':'#ffe45a';g.stroke()}else{g.lineWidth=4;g.setLineDash([4,10]);g.strokeStyle='rgba(200,206,255,.75)';g.stroke();g.setLineDash([])}});
 const l=m.p[m.p.length-1];if(m.st==='go'&&l!==undefined&&m.dn!==null&&m.dn!==undefined&&m.fx){const[a,b]=yhXY(l);g.beginPath();g.moveTo(a,b);g.lineTo(...m.fx);g.lineWidth=4;g.strokeStyle='rgba(255,228,90,.6)';g.stroke()}
 const h=m.st==='go'?(!m.p.length&&m.z>1||m.z>3)?yhS(G0,m.p):null:null;if(m.st==='go'&&m.z>3&&m.p.length&&!h)m.no=1;else m.no=0;
 G0.p.forEach((_,i)=>{const[a,b]=yhXY(i),on=m.p.includes(i),R=(i===l?19:15)+(m.st==='ok'?3*Math.sin(TT*10+i):0);if(h&&h[0]===i){g.beginPath();g.arc(a,b,27+3*Math.sin(TT*7),0,7);g.lineWidth=4;g.strokeStyle='#8ff0ff';g.stroke()}g.beginPath();g.arc(a,b,R+5,0,7);g.fillStyle=on?'rgba(255,228,90,.35)':'rgba(180,190,255,.2)';g.fill();yaIti(a,b,R);g.fillStyle=on?'#ffe45a':'#fff';g.fill();if(i===l&&m.st==='go'){g.lineWidth=3;g.strokeStyle='#ff8a3a';g.stroke()}});
 const y=ST+s+156;if(m.st==='go'){btn(W/2-138,y,130,46,'1つ もどす',()=>{SE.tap();m.p.pop()},{c:'w',z:16,off:!m.p.length});btn(W/2+8,y,130,46,'はじめから',()=>{SE.tap();if(m.p.length>1){m.z++;m.f++}yhRe(0)},{c:'w',z:16,off:!m.p.length});yaSita(m.no?'この 先は いきどまり。1つ もどそう':m.p.length?'同じ 線は 2回 通れないよ':'星から 星へ、ゆびで なぞろう',W,H,44,m.no?'#ffd0c0':'#fff')}}
// ---------- 大時計（はりを 回して 合わせる）
const yjS=t=>{t=((t%720)+720)%720;const h=Math.floor(t/60)||12,n=t%60;return h+'時'+(n?' '+n+'分':'')},yjR=(a,b,s=5)=>a+s*(Math.random()*((b-a)/s+1)|0);
const YJQ=[()=>{const a=yjR(60,715);return{a,s:[yjS(a)+'に して！']}},()=>{const t=yjR(65,700),d=yjR(35,150);return{a:t+d,s:['いま '+yjS(t)+'。',(d>59?yjM(d):d+'分')+' たつと 何時かな？']}},()=>{const a=yjR(65,700);return{a,k:1,s:['かがみに うつった 時計だよ。','ほんとうは 何時かな？']}},()=>{const t=yjR(125,700),d=yjR(25,55),e=yjR(40,95);return{a:t-d+e,s:[yjS(t)+'の '+d+'分前に 出発。',(e>59?yjM(e):e+'分')+' 歩いたら、何時に つく？']}}],yjM=d=>(d/60|0)+'時間'+(d%60?' '+d%60+'分':'');
function yjMk(){const m=MN;yaSc(M0=>{for(const[d,x,z,s]of[['hakoY',-5.2,-5,1.2],['hakoY',5.4,-5.4,1.3],['tokeiB',-4.4,-1,1],['tokeiB',4.4,-1.4,1.2],['trunk',0,-7,1.5]])DECO[d](sub(M0,x,z,s,0))});yaNin(3);m.r=0;m.f=0;m.v=0;yjRe();mnSay('はりを 合わせよう！',1.4)}
function yjRe(){const m=MN;let q;do{q=YJQ[m.r]()}while((((q.a-m.v)%720)+720)%720<30);m.q=q;m.st='go';m.ng=0;m.hd=null}
const yjC=()=>{const W=W3.W,R=Math.min(W*.36,150);return[W/2,ST+182+R,R]};
function yjDr(x,y,mv){const m=MN;if(m.st!=='go')return;const[a,b,R]=yjC(),d=Math.hypot(x-a,y-b),q=Math.atan2(x-a,b-y);if(!mv){if(d>R*1.25){m.hd=null;return}const df=(p,r)=>Math.abs(ang(p,r)),h=m.v/720*TAU,n=m.v/60*TAU;m.hd=d<R*.62&&df(q,h)<df(q,n%TAU)+.25||df(q,h)<.3&&d<R*.7?'h':'n';m.q0=q;m.vf=m.v;return}if(!m.hd||d<14)return;let e=q-m.q0;while(e>PI)e-=TAU;while(e<-PI)e+=TAU;m.q0=q;m.vf+=m.hd==='h'?e/TAU*720:e/TAU*60;const v=m.hd==='h'?Math.round((m.vf-m.v)/60)*60+m.v:Math.round(m.vf/5)*5;if(v!==m.v){m.v=v;if(gate('yjt',45))wood(76,0,.05)}}
function yjOk(){const m=MN;if(m.st!=='go'||m.t<.5)return;if((((m.v-m.q.a)%720)+720)%720===0){m.st='ok';m.w=1.3;SE.gold();mnSay(pick(['ぴったり！','せいかい！','そのとおり！']),1.1)}else{m.ng++;m.f++;SE.no();m.sh=.4;mnSay('うーん、ちがうみたい',.9)}}
function yjUp(dt){const m=MN;m.dr=yjDr;if(m.sh>0)m.sh-=dt;m.v0=m.v0===undefined?m.v:lerp(m.v0,m.v,Math.min(1,dt*18));if(m.st==='ok'){m.w-=dt;if(m.w<0){if(++m.r>=YJQ.length){m.r=YJQ.length;m.st='kati';m.w=1.6;SE.win();mnSay('大時計が 動く！',1.5)}else yjRe()}}else if(m.st==='kati'){m.v+=dt*400;yaKati(dt)}yaHop(dt);sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,5.2,15.5,0,5.0,0,38])}
function yjFa(a,b,R,v,mi,o={}){g.save();g.translate(a,b);if(mi)g.scale(-1,1);g.beginPath();g.arc(0,0,R+R*.09,0,7);g.fillStyle='#a8622a';g.fill();g.lineWidth=R*.05;g.strokeStyle='#ffd84a';g.stroke();g.beginPath();g.arc(0,0,R,0,7);g.fillStyle='#fffaf0';g.fill();for(let i=0;i<60;i++){const t=i*TAU/60,q=i%5?R*.95:R*.9;g.beginPath();g.moveTo(Math.sin(t)*q,-Math.cos(t)*q);g.lineTo(Math.sin(t)*R*.98,-Math.cos(t)*R*.98);g.lineWidth=i%5?R*.012:R*.03;g.strokeStyle='#8a5a34';g.stroke()}for(let i=1;i<13;i++){const t=i*TAU/12;tx(''+i,Math.sin(t)*R*.76,-Math.cos(t)*R*.76+R*.07,R*.2,BR,{a:'center'})}
 const H0=(t,l,w,c)=>{g.save();g.rotate(t);rr(-w/2,-l,w,l+R*.1,w/2);g.fillStyle=c;g.fill();g.restore()};if(o.h!==undefined){H0(o.h/720*TAU,R*.52,R*.11,'rgba(80,190,120,.45)');H0(o.h/60*TAU,R*.8,R*.07,'rgba(80,190,120,.45)')}H0(v/720*TAU,R*.5,R*.1,'#2c2a5a');H0(v/60*TAU,R*.8,R*.06,'#e23a30');g.beginPath();g.arc(0,0,R*.07,0,7);g.fillStyle='#ffd84a';g.fill();g.restore()}
function yjUi(W,H){const m=MN,q=m.q,[a,b,R]=yjC();mnHead('もんだい '+Math.min(4,m.r+1)+'／4',W);const kh=q.k?1:0;panel(20,ST+64,W-40,90,20);if(kh){yjFa(W-74,ST+109,35,q.a,1);q.s.forEach((s,i)=>tx(s,34,ST+99+i*28,fit(s,17,W-160),BR))}else q.s.forEach((s,i)=>tx(s,W/2,ST+(q.s.length>1?99:116)+i*28,fit(s,q.s.length>1?18:23,W-70),BR,{a:'center'}));
 const x=m.sh>0?7*Math.sin(TT*50):0;yjFa(a+x,b,R,m.v0,0,m.st==='go'&&m.ng>2?{h:q.a}:{});if(m.st==='go'){const y=b+R+30;tx(yjS(m.v),W/2,y+6,22,'#ffe45a',{a:'center',o:'rgba(20,12,50,.9)',w:6});btn(W/2-95,y+22,190,54,'これで いい！',yjOk,{c:'r',z:20});HIT.main=yjOk;yaSita(m.ng>2?'みどりの はりに 重ねて みよう':'長い はり、短い はりを ゆびで 回そう',W,H,34)}}
// ---------- かげ絵（だれの かげが 重なって いる？）
const kagK=k=>{const id='kq_'+k+'_'+(S.evo[k]||'')+'_'+(fkOf(k)||'');if(TH[id])return TH[id];const c=document.createElement('canvas');c.width=c.height=192;const q=c.getContext('2d');q.drawImage(frTh(k),0,0);q.globalCompositeOperation='source-in';q.fillStyle='#3a2448';q.fillRect(0,0,192,192);return TH[id]=c};
const YKN=[2,3,3];
function ykMk(){const m=MN;yaSc(M0=>{for(const[d,x,z,s]of[['hakoY',-5.2,-5,1.2],['trunk',5.2,-5,1.4],['lamp',-4.6,.5,1.1],['lamp',4.6,.5,1.1]])DECO[d](sub(M0,x,z,s,0))});yaNin(2,3.4);m.r=0;m.f=0;ykRe();mnSay('だれの かげかな？',1.4)}
function ykRe(){const m=MN,n=YKN[m.r],L=[...S.fr].sort(()=>Math.random()-.5).slice(0,8);m.L=L;m.n=n;m.A=[...L].sort(()=>Math.random()-.5).slice(0,n);const e=1+.16*Math.min(4,m.f);m.K=m.A.map((k,i)=>({k,x:(i-(n-1)/2)*(n>2?50:58)*e+rnd(-8,8),y:rnd(-16,16),r:rnd(-.7,.7)/e,s:rnd(.9,1.1),f:Math.random()<.5?-1:1}));m.sel=[];m.ng=0;m.st='go';m.u=0}
function ykTap(k){const m=MN;if(m.st!=='go'||m.t<.5)return;const i=m.sel.indexOf(k);SE.tap();if(i>=0){m.sel.splice(i,1);return}m.sel.push(k);if(m.sel.length===m.n){m.st='mi';m.w=.55}}
function ykUp(dt){const m=MN;m.u+=dt;if(m.st==='mi'){m.w-=dt;if(m.w<0){if(m.sel.every(k=>m.A.includes(k))){m.st='ok';m.w=1.5;SE.gold();mnSay('あたり！',1.2)}else{m.ng++;SE.no();m.ht=m.sel.filter(k=>m.A.includes(k)).length;mnSay(m.ht?m.ht+'人 あってる！':'ぜんぶ ちがう！',1);m.sel=[];if(m.ng>=3){m.st='mada';m.f++}else m.st='go'}}}else if(m.st==='ok'){m.w-=dt;if(m.w<0){if(++m.r>=3){m.st='kati';m.w=1.6;SE.win();mnSay('かげ絵 名人！',1.5)}else ykRe()}}else if(m.st==='kati')yaKati(dt);yaHop(dt);sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,5.4,16.5,0,5.2,0,38])}
function ykUi(W,H){const m=MN,w=Math.min(W-44,360),h=226,x=(W-w)/2,y=ST+70;mnHead('かげ絵 '+Math.min(3,m.r+1)+'／3',W);rr(x-7,y-7,w+14,h+14,22);g.fillStyle='#8a5a34';g.fill();rr(x,y,w,h,16);const gr=g.createRadialGradient(W/2,y+h/2,20,W/2,y+h/2,w*.62);gr.addColorStop(0,'#fff6d0');gr.addColorStop(1,'#f0b860');g.fillStyle=gr;g.fill();g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const ok=m.st==='ok'||m.st==='kati';for(const q of m.K){g.save();g.translate(W/2+q.x+3*Math.sin(TT*1.3+q.x),y+h/2+q.y+6);g.rotate(ok?0:q.r);g.scale(q.f*q.s,q.s);const s=ok?150:172;g.drawImage(ok?frTh(q.k):kagK(q.k),-s/2,-s/2,s,s);g.restore()}g.restore();
 const cw=Math.min(82,(W-46)/4),ch=cw*1.06,x0=(W-cw*4-24)/2,y0=y+h+50;tx(m.n+'人 えらぼう',W/2,y+h+36,19,'#ffe45a',{a:'center',o:'rgba(20,12,50,.92)',w:6});m.L.forEach((k,i)=>{const a=x0+(i%4)*(cw+8),b=y0+(i>>2)*(ch+10),on=m.sel.includes(k)||ok&&m.A.includes(k);rr(a,b+4,cw,ch,14);g.fillStyle='rgba(20,10,40,.4)';g.fill();rr(a,b,cw,ch,14);g.fillStyle=on?'#fff0a8':'#fffaf0';g.fill();g.lineWidth=on?5:3;g.strokeStyle=on?'#ff8a2a':'#c8a0e8';g.stroke();g.drawImage(frTh(k),a+cw/2-cw*.5,b+ch/2-cw*.48,cw,cw);if(m.st==='go')area(a-3,b-3,cw+6,ch+6,()=>ykTap(k))});
 if(m.st==='go')yaSita('あと '+(3-m.ng)+'回 まちがえると、あたらしい かげに なるよ',W,H,40);if(m.st==='mada')miniMada(m,W,H,m.r,3,'つぎは かげを すこし はなすね',ykRe)}
// ---------- ブロックの ドラゴン（かたちに ぴったり うめる）
const YBB=['....XX','...XXX','X..XX.','XXXXX.','.XXXX.','.X.XX.'],YBC=['#ee4036','#3a8ae8','#4cb85a','#ffc93a','#ff8ac0'],YBL=YBB.flatMap((r,y)=>[...r].map((c,x)=>c==='X'?[x,y]:0).filter(Boolean)),YBI={};YBL.forEach(([x,y],i)=>YBI[x+','+y]=i);
function yrBun(){for(let z=0;z<4000;z++){const F=new Set(YBL.map((_,i)=>i)),P=[];while(F.size){let b=null,bn=9;for(const i of F){const n=yrNb(i).filter(j=>F.has(j)).length+Math.random()*.5;if(n<bn){bn=n;b=i}}const q=[b];F.delete(b);while(q.length<4){const c=[...new Set(q.flatMap(yrNb))].filter(j=>F.has(j));if(!c.length)break;const j=c[Math.random()*c.length|0];q.push(j);F.delete(j)}if(q.length<4)break;P.push(q)}if(P.length===5&&P.flat().length===20){const S0=P.map(p=>yrNo(p.map(i=>YBL[i])).map(q=>q.join()).join('|'));if(new Set(S0).size>3&&S0.filter(s=>/^0,0\|1,0\|2,0\|3,0$|^0,0\|0,1\|0,2\|0,3$/.test(s)).length<2)return P}}return null}
const yrNb=i=>{const[x,y]=YBL[i];return[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>YBI[(x+a)+','+(y+b)]).filter(q=>q!==undefined)},yrNo=c=>{const a=Math.min(...c.map(q=>q[0])),b=Math.min(...c.map(q=>q[1]));return c.map(([x,y])=>[x-a,y-b]).sort((p,q)=>p[1]-q[1]||p[0]-q[0])},yrRo=c=>yrNo(c.map(([x,y])=>[-y,x]));
function ybMk(){const m=MN;yaSc(M0=>{for(const[d,x,z,s]of[['hakoY',-5.2,-5,1.2],['trunk',5.2,-5,1.4],['lamp',-4.6,.5,1.1],['lamp',4.6,.5,1.1]])DECO[d](sub(M0,x,z,s,0))});yaNin(3,3.2);m.f=0;const P=yrBun();m.K=P.map((p,i)=>{let c=yrNo(p.map(j=>YBL[j]));const a=[Math.min(...p.map(j=>YBL[j][0])),Math.min(...p.map(j=>YBL[j][1]))],A=c,n=1+(Math.random()*3|0);for(let k=0;k<n;k++)c=yrRo(c);return{i,c,A,a,p:null,o:Math.random()}});[...m.K].sort((a,b)=>a.o-b.o).forEach((k,i)=>k.s=i);m.st='go';mnSay('ドラゴンを 組み立てよう！',1.5)}
const ybG=()=>{const W=W3.W,c=Math.min(46,(W-70)/6,(W3.H*.36)/6);return[(W-c*6)/2,ST+74,c]};
function ybT(k){const[,Y,c]=ybG(),W=W3.W,s=c*.56,j=k.s,r=j<3?0:1,n=r?2:3,x=W/2+((r?j-3:j)-(n-1)/2)*(W-24)/3,y=Y+c*6+74+r*98;return[x,y,s]} // おき場の まん中
const ybWH=c=>[Math.max(...c.map(q=>q[0]))+1,Math.max(...c.map(q=>q[1]))+1];
function ybP(k){const m=MN,[X,Y,c]=ybG(),[w,h]=ybWH(k.c);if(m.hold===k)return[m.hx-w*c/2,m.hy-h*c/2-34,c];if(k.p)return[X+k.p[0]*c,Y+k.p[1]*c,c];const[x,y,s]=ybT(k);return[x-w*s/2,y-h*s/2,s]}
const ybFu=(k,p)=>{const m=MN,O=new Set(m.K.filter(q=>q!==k&&q.p).flatMap(q=>q.c.map(([x,y])=>(x+q.p[0])+','+(y+q.p[1]))));return k.c.every(([x,y])=>{const s=(x+p[0])+','+(y+p[1]);return YBI[s]!==undefined&&!O.has(s)})};
function ybDr(x,y,mv){const m=MN;if(m.st!=='go'||m.t<.4)return;if(mv){if(m.hold){m.hx=x;m.hy=y;if(Math.hypot(x-m.x0,y-m.y0)>9)m.mv=1;if(!m.mv){m.hx=m.sx;m.hy=m.sy}}return}let b=null,q=1e9;for(const k of m.K){const[a,c,s]=ybP(k);for(const[i,j]of k.c){const d=Math.hypot(a+(i+.5)*s-x,c+(j+.5)*s-y);if(d<Math.max(26,s*.7)&&d<q){q=d;b=k}}}if(!b)return;const[a,c,s]=ybP(b),[w,h]=ybWH(b.c);m.hold=b;m.mv=0;m.x0=x;m.y0=y;m.hp=b.p;b.p0=b.p;m.sx=a+w*s/2;m.sy=c+h*s/2+34;m.hx=x;m.hy=y;SE.tap()}
function ybOff(){const m=MN,k=m.hold;if(!k)return;m.hold=null;if(!m.mv){if(k.p){k.p=null;SE.drop()}else{k.c=yrRo(k.c);k.rt=.2;SE.knob()}return}const[X,Y,c]=ybG(),[w,h]=ybWH(k.c),p=[Math.round((m.hx-w*c/2-X)/c),Math.round((m.hy-h*c/2-34-Y)/c)];k.p=null;if(ybFu(k,p)){k.p=p;SE.put();if(m.K.every(q=>q.p)){m.st='kati';m.w=2.0;SE.win();mnSay('かんせい！ ギャオーー！',1.8);for(let i=0;i<26;i++)m.P[['kira','heart','hoshi'][i%3]].add({x:rnd(-3,3),y:rnd(3,8),z:rnd(-1.4,1),s:rnd(.6,1.1),L:rnd(.8,1.5),vy:rnd(.3,1.8),face:1,vr:3})}}else SE.drop()}
function ybHi(){const m=MN;if(m.st!=='go')return;const k=m.K.find(q=>!(q.p&&q.hi)&&!(q.p&&q.p[0]===q.a[0]&&q.p[1]===q.a[1]&&q.c.join()===q.A.join()));if(!k)return;m.ht=0;k.c=k.A;const M0=new Set(k.c.map(([x,y])=>(x+k.a[0])+','+(y+k.a[1])));for(const q of m.K)if(q!==k&&q.p&&q.c.some(([x,y])=>M0.has((x+q.p[0])+','+(y+q.p[1]))))q.p=null;k.p=k.a;k.hi=1;SE.star(4);if(m.K.every(q=>q.p)){m.st='kati';m.w=2;SE.win();mnSay('かんせい！ ギャオーー！',1.8)}}
function ybUp(dt){const m=MN;m.dr=ybDr;if(m.hold&&(m.dn===null||m.dn===undefined))ybOff();m.ht=(m.ht||0)+dt;for(const k of m.K)if(k.rt>0)k.rt-=dt;if(m.st==='kati')yaKati(dt);yaHop(dt);sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,5.2,15.5,0,5.0,0,38])}
function ybBl(x,y,s,c,a=1){g.globalAlpha=a;rr(x+1,y+1,s-2,s-2,s*.16);g.fillStyle=c;g.fill();g.fillStyle='rgba(0,0,0,.14)';rr(x+1,y+s*.8,s-2,s*.2-1,s*.1);g.fill();g.beginPath();g.arc(x+s/2,y+s*.47,s*.25,0,7);g.fillStyle='rgba(0,0,0,.16)';g.fill();g.beginPath();g.arc(x+s/2,y+s*.42,s*.25,0,7);g.fillStyle=c;g.fill();g.lineWidth=1.5;g.strokeStyle='rgba(255,255,255,.55)';g.stroke();g.globalAlpha=1}
function ybUi(W,H){const m=MN,[X,Y,c]=ybG(),ok=m.st==='kati';mnHead('のこり '+m.K.filter(k=>!k.p).length+'つ',W);rr(X-16,Y-12,c*6+32,c*6+24,20);g.fillStyle='rgba(20,16,56,.8)';g.fill();g.lineWidth=3;g.strokeStyle='#7a78c0';g.stroke();for(const[x,y]of YBL){rr(X+x*c+1,Y+y*c+1,c-2,c-2,c*.14);g.fillStyle='#e8e4ff';g.fill();g.lineWidth=2;g.strokeStyle='#a8a0d8';g.stroke()}
 if(!ok){rr(10,Y+c*6+24,W-20,200,22);g.fillStyle='rgba(255,246,224,.9)';g.fill();g.lineWidth=3;g.strokeStyle='#c8a06a';g.stroke()}
 const D=[...m.K].sort((a,b)=>(a===m.hold)-(b===m.hold));for(const k of D){const[x,y,s]=ybP(k),j=ok?4*Math.sin(TT*9+k.i):0;if(m.hold===k&&m.mv){const[w,h]=ybWH(k.c),p=[Math.round((m.hx-w*c/2-X)/c),Math.round((m.hy-h*c/2-34-Y)/c)];if(ybFu(k,p))for(const[a,b]of k.c){rr(X+(a+p[0])*c+2,Y+(b+p[1])*c+2,c-4,c-4,8);g.fillStyle='rgba(120,230,140,.75)';g.fill()}}for(const[a,b]of k.c)ybBl(x+a*s,y+b*s+j,s,YBC[k.i])}
 const[ex,ey]=[X+5*c,Y+.42*c];if(ok){g.beginPath();g.arc(ex+c*.0,ey+2*Math.sin(TT*9),c*.22,0,7);g.fillStyle='#fff';g.fill();g.beginPath();g.arc(ex+c*.06,ey+2*Math.sin(TT*9),c*.12,0,7);g.fillStyle=INK;g.fill()}
 if(!ok){if(m.ht>45)btn(W-128,Y+c*6+232,114,42,'ヒント',ybHi,{c:'y',z:16});yaSita('ひきずって はめる。ちょんと さわると 回る',m.ht>45?W-120:W,H,m.ht>45?26:34)}}
// ---------- 金庫（3つの 数字）
const YZN=['月','星','お日さま'];
function yzMk(){const m=MN;yaSc(M0=>{for(const[d,x,z,s]of[['hakoY',-5.2,-5,1.2],['trunk',5.2,-5,1.4]])DECO[d](sub(M0,x,z,s,0))});{const q=mkToy('gt_yZ',DECO.kinkoN);q.position.set(0,0,-1.6);q.scale.setScalar(1.9);q.P.hikari.visible=false;m.sc.g.add(q)}yaNin(3,3.0);m.v=[0,0,0];m.f=0;m.st='go';mnSay('番号は 何かな？',1.3)}
function yzOk(){const m=MN;if(m.st!=='go'||m.t<.5)return;const n=ykn();if(m.v.every((v,i)=>v===n[i])){m.st='kati';m.w=1.7;SE.win();mnSay('カチャリ！',1.5)}else{m.f++;m.sh=.4;SE.no();mnSay('ひらかない…',.9)}}
function yzUp(dt){const m=MN;if(m.sh>0)m.sh-=dt;if(m.st==='kati')yaKati(dt);yaHop(dt);sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,5.2,15.5,0,5.0,0,38])}
function yzUi(W,H){const m=MN,s=Math.min(96,(W-70)/3),y=H*.24,dx=m.sh>0?7*Math.sin(TT*50):0;mnHead('ふるい 金庫',W);panel(16,y-54,W-32,s+190,24);for(let i=0;i<3;i++){const a=W/2+(i-1)*(s+14)+dx,x=a-s/2;tx(YZN[i],a,y-22,17,BR,{a:'center'});const up=d=>()=>{if(m.st!=='go')return;m.v[i]=(m.v[i]+d+10)%10;SE.knob()};btn(x+8,y-10,s-16,38,'＋',up(1),{c:'g',z:22});rr(x,y+38,s,s*.9,16);g.fillStyle='#2c2a5a';g.fill();g.lineWidth=4;g.strokeStyle='#ffd84a';g.stroke();tx(''+m.v[i],a,y+38+s*.66,s*.6,'#fff',{a:'center'});btn(x+8,y+46+s*.9,s-16,38,'−',up(-1),{c:'g',z:22})}
 const n=ykn(),Y=y+s+158;rr(24,Y,W-48,86,18);g.fillStyle='rgba(255,250,235,.95)';g.fill();tx('クマの メモ',W/2,Y+27,15,'#a5420a',{a:'center'});const L=YZN.map((q,i)=>q+' '+(fl['yg'+i]?n[i]:'？')).join('　');tx(L,W/2,Y+62,fit(L,21,W-80),BR,{a:'center'});if(m.st==='go'){btn(W/2-95,Y+100,190,54,'あける',yzOk,{c:'r',z:20});HIT.main=yzOk;yaSita([0,1,2].every(i=>fl['yg'+i])?'メモの とおりに 合わせよう':'数字は、この 国の 3まいの 絵に かくれて いるよ',W,H,34)}}
Object.assign(MNK,{hosi:[yhMk,yhUp,yhUi],tokei:[yjMk,yjUp,yjUi],kagee:[ykMk,ykUp,ykUi],kumi:[ybMk,ybUp,ybUi],kinko:[yzMk,yzUp,yzUi]});

// ---------- ムービー
{const chy=F=>{const f=fl;fl=F;const m={...MAPS.yane,sc:null,rows:null};buildMap(m);const s=m.sc;for(const e of EV.yane)if((e.k==='gt'||e.k==='pad')&&DECO[e.md]&&e.kd!=='kaku'&&!(F.kumi&&e.id==='yK')){const g=mkToy('gt_'+e.id,DECO[e.md]);g.position.set(e.at[0]*2,0,e.at[1]*2);const o={e,g};if(NPOSE[e.id])npose(o,F['z_'+e.id]?1:0);if(e.kd==='ranp'){g.P.off.visible=false;g.P.on.visible=true}if(e.kd==='ranG')for(let i=0;i<6;i++)g.P['b'+i].visible=false;if(e.id==='yT'){g.P.hs.rotation.z=-1.31;g.P.hl.rotation.z=-3.7;s.tk=g}if(e.id==='yF')s.ku=g;s.add(g)}fl=f;return s};
 BUTAI.yan2=()=>chy({});BUTAI.yan3=()=>chy({kumi:1,z_yT:0});
 const kaoA=(L,f)=>Object.fromEntries(L.map(k=>[k,f])),kiz=(E,dt,n,B,o)=>{if(Math.random()<dt*n)E.P[pick(o||['kira','hoshi'])].add({x:rnd(B[0],B[1]),y:rnd(B[2],B[3]),z:rnd(B[4],B[5]),s:rnd(.14,.34),L:rnd(1,1.9),vy:-.5,vx:rnd(-.3,.3),face:1,vr:rnd(-3,3)})};
 // 着いた 時：まっくら → あかり → くしゃみ → くらい 声
 EIGA.y1a=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(-6),R=fl.c_yane;return{kao:{kuma:['n','o','h','k'],...kaoA(F,['o','h','s'])},cut:[
  {d:3.6,st:'yan2',so:'op1',ld:['hako'],sun:[21,150,10],in(E){E.put('ku','kuma','n',21,154,PI);F.forEach(k=>E.put(k,k,'s',21,156,PI))},up(E,t,u,dt){const q=Math.min(t,1.9);at(E.a.ku,21,154-q*1.4,PI);t<1.9?aruku(E.a.ku,t,8,.6):kaoF(E.a.ku,'o');F.forEach((k,i)=>{at(E.a[k],21+(i%2?.6:-.6)*(1+(i>>1)*.3),155.3+(i>>1)*.8-q*1.4,PI);t<1.9?aruku(E.a[k],t+i*.13,8,.6):kowai(E.a[k],t+i)})},cam:(t,u)=>mixA([19.4,.9,143,21,1.1,152,32],[22.4,1.0,144,21,1.2,151.4,30],sm01(u)),fk:[[.5,1.7,'ま、まっくら…','ku',1.7],[1.9,3.5,'だれか、手 つないで〜！',F[0]||'ku',1.6]],sd:[[.5,()=>SE.voice(64)],[1.9,()=>SE.voice(74)]]},
  {d:5.4,st:'yan2',sun:[21,130,30],in(E){for(const[x,z]of YRP){const m=maruH('#ffd890',3.4,.5);m.position.set(x*2,.05,z*2);m.scale.setScalar(.01);E.add(m);(E.mr=E.mr||[]).push(m)}},up(E,t,u,dt){E.mr.forEach((m,i)=>m.scale.setScalar(Math.max(.01,6.8*eB(clamp((t-.3-i*.16)/.3)))));kiz(E,dt,16,[4,38,2,9,70,146])},ld:['yoru'],cam:(t,u)=>mixA([21,10,164,21,0,146,40],[19,36,136,20,0,88,46],sm01(clamp((t-1.2)/4))),tx:[[1.5,3.2,R?'やねうらの 国は…':'おうちの いちばん 上…'],[3.4,5.3,R?'あかりが ともって、星が きれいです。':'星あかりの、やねうらの 国！']],sd:[[.3,()=>SE.star(0)],[.62,()=>SE.star(2)],[.94,()=>SE.star(4)],[1.2,()=>SE.up()]]},
  {d:3.6,st:'yan2',sun:[21,147,8],in(E){E.put('ku','kuma','o',21,147.4,.2);F.slice(0,5).forEach((k,i)=>E.put(k,k,'o',[19.4,22.6,18.8,23.2,21.6][i],[146.4,146.2,145.0,144.8,144.6][i],i%2?-.3:.3))},up(E,t,u,dt){const k=E.a.ku;if(t<1.5){k.b.rotation.x=-.32*sm01(t/1.4);k.b.scale.y=1+.12*sm01(t/1.4)}else{const q=clamp((t-1.5)/.18);k.b.rotation.x=.5*q*(1-clamp((t-2.0)/.5));if(t<1.6)for(let i=0;i<4;i++)E.P.moku.add({x:21+rnd(-1.6,1.6),y:rnd(.4,.9),z:148.6+rnd(0,.6),s:rnd(.4,.8),L:.8,vx:rnd(-6,6),vz:rnd(0,2),vy:rnd(.3,2.4),gr:1})}F.slice(0,5).forEach((n,i)=>{const g=E.a[n];if(t>1.55){const v=clamp((t-1.55-i*.04)/.4);g.b.rotation.x=-1.35*Math.sin(clamp(v*1.0)*PI/2)*(t>2.7?1-clamp((t-2.7)/.35):1);g.b.position.y=.5*Math.sin(v*PI)}})},cam:(t,u)=>mixA([20.4,2.0,161,21,1.35,146.6,42],[21.2,1.9,160,21,1.35,146.6,41],sm01(u)),fk:[[.2,1.4,'ほ、ほこりで… は… は…','ku',1.8],[1.5,2.7,'ハックショーン！！','ku',1.9]],sd:[[1.5,()=>{SE.boom(1);SE.voice(60)}],[1.7,()=>SE.drop()]]},
  {d:3.9,st:'yan2',tr:'pika',sun:[21,20,12],in(E){E.s0=E.S&&E.S.yan2},up(E,t,u,dt){const k=E.sc&&E.sc.ku;if(k){for(let i=0;i<7;i++)k.P['p'+i].position.y=1.5+.18*Math.sin(t*2+i*1.3);k.P.kao.position.y=1.75+.06*Math.sin(t*3)}kiz(E,dt,5,[17,25,2,5,14,18],['kira'])},cam:(t,u)=>mixA([21,3.4,31,21,2.4,12,36],[21,2.9,25.5,21,2.3,12,34],sm01(u)),tx:[[.2,2.0,'けれど、いちばん おくの くらやみから…'],[2.1,3.8,'小さな、さみしそうな 声が しました。']],sd:[[.3,()=>SE.quake()],[2.1,()=>SE.voice(52)]]}
 ]}};
 // 大時計が 鳴ると…（だれかの 思い出）
 EIGA.y1b=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(-5),D=['ken','rappa','tate','yumi','dora','nabe'],KU={};return{kao:{kuma:['o','h','n'],...kaoA(F,['o','h']),...kaoA(D,['h'])},cut:[
  {d:3.6,st:'yan2',so:'op1',ld:['yoru'],sun:[21,66,14],in(E){E.put('ku','kuma','o',21,70.6,PI);F.slice(0,4).forEach((k,i)=>E.put(k,k,'o',21+[-1.4,1.4,-2.7,2.7][i],[70.9,70.8,71.6,71.5][i],PI));E.tk=mkToy('gt_yT',DECO.tokeiG);E.tk.position.set(21,0,66);const old=E.sc?E.sc.tk:null;E.add(E.tk);E.tk.scale.setScalar(1.002)},up(E,t,u,dt){const P=E.tk.P,m=t*2.6;P.hl.rotation.z=-3.7-m*2;P.hs.rotation.z=-1.31-m*.4;P.fu.rotation.z=.34*Math.sin(t*4);E.tk.b.position.x=t%1.1<.25?.04*Math.sin(t*90):0;for(const k in E.a)E.a[k].b.rotation.x=-.25*seg(t,.1,.7);if(t%1.1<dt)for(let i=0;i<10;i++)E.P[i%2?'kira':'hoshi'].add({x:21+rnd(-2.4,2.4),y:rnd(3.4,6.4),z:67.2,s:rnd(.5,1),L:1,vy:rnd(-.5,1),vx:rnd(-1.4,1.4),face:1,vr:3})},cam:(t,u)=>mixA([18.6,1.6,79.2,21,3.3,66,54],[21,2.0,78.6,21,3.7,66,50],sm01(u)),fk:[[.3,1.3,'ボーン…','ku',4.6],[1.5,2.6,'ボーン…','ku',4.6]],sd:[[.1,()=>SE.bell()],[1.2,()=>SE.bell()],[2.3,()=>SE.bell()]]},
  {d:5.6,st:'machi',tr:'pika',so:'op3',ld:['hiru','hikaru'],sun:[15,18,12],in(E){D.forEach((k,i)=>E.put(k,k,'h',8,18,PI/2,1.05));const o=mkToy('hataY',m=>m.add(G.cy(.05,.06,3.2,7),'#a8703a',{y:1.6}).add(G.sp(.12,8,6),GOLD,{y:3.24}).add(G.rb(1.5,1.0,.06,.03,1),'#ee4036',{x:.8,y:2.6}).add(G.st(.32,.14,.04),'#ffe45a',{x:.8,y:2.6,z:.05}));E.hf=E.add(o)},up(E,t,u,dt){const x0=6.5+t*2.0;E.hf.position.set(x0+1.4,.1+.08*Math.abs(Math.sin(t*9)),18.2);E.hf.rotation.z=.05*Math.sin(t*5);D.concat(D).forEach((k,i)=>{if(i>=D.length)return;const g=E.a[k];at(g,x0-i*1.25,18+(i%2)*.5,PI/2);aruku(g,t+i*.1,10)});if(Math.random()<dt*26)E.P[pick(['kira','heart','hoshi'])].add({x:rnd(8,22),y:rnd(2,5),z:rnd(15,21),s:rnd(.2,.5),L:1.8,vy:-.9,vx:rnd(-.3,.3),face:1,vr:3})},cam:(t,u)=>mixA([11.5,1.6,30,10,1.5,18,36],[17.5,2.6,30,15.5,1.6,18,38],sm01(u)),tx:[[.3,2.6,'むかし むかし、この 家には、'],[2.8,5.4,'大きな 大きな パレードが ありました。']],sd:[[.3,()=>SE.rappa()],[2.6,()=>SE.drum()],[3.1,()=>SE.drum()]]},
  {d:4.0,st:'yan2',tr:'pika',ld:['yoru'],sun:[21,70,9],in(E){E.put('ku','kuma','o',21,71.2,0);F.slice(0,4).forEach((k,i)=>E.put(k,k,'o',21+[-1.6,1.6,-2.9,2.9][i],[71.0,70.8,70.2,70.0][i],i%2?-.3:.3))},up(E,t,u,dt){if(t>2.2){kaoF(E.a.ku,'h');tobu(E.a.ku,t,2.3,.4,.45)}F.slice(0,4).forEach((k,i)=>{furu(E.a[k],t+i,4,.05);if(t>2.4){kaoF(E.a[k],'h');tobu(E.a[k],t,2.5+i*.07,.4,.45)}});kiz(E,dt,9,[17,25,1.6,4,69,73])},cam:(t,u)=>mixA([20.4,1.7,82.6,21,1.4,70.6,37],[21.4,1.5,81.4,21,1.4,70.6,35],sm01(u)),fk:[[.2,1.9,'いまの、なに…？/だれかの 思い出？','ku',1.8],[2.2,3.8,'ぼくたちも、あんな/パレードを しよう！','ku',1.8]],sd:[[.2,()=>SE.voice(67)],[2.2,()=>SE.voice(72)]]}
 ]}};
 // ブロックの ドラゴンに 乗って
 EIGA.y1c=()=>{const F=S.fr.filter(k=>k!=='dragon'&&k!=='hajime').slice(-4),YC=['#ee4036','#3a8ae8','#4cb85a','#ffc93a','#ff9a3a'];return{kao:{kuma:['o','h'],dragon:['h','n','o'],...kaoA(F,['o','h'])},cut:[
  {d:3.4,st:'yan3',so:'op3',ld:['yane','hiru'],sun:[30,21,9],in(E){E.bl=[];for(let i=0;i<14;i++){const g=mkToy('ybk'+i%5,m=>m.add(G.rb(.62,.42,.5,.06,1),YC[i%5],{}).add(G.cy(.13,.13,.12,10),YC[i%5],{y:.26}));E.add(g);E.bl.push(g)}E.put('dr','dragon','h',30.4,21,-.3,1.9);E.put('ku','kuma','o',27.0,23.2,.7);F.slice(0,2).forEach((k,i)=>E.put(k,k,'o',[25.6,33.9][i],[22.2,23.2][i],[.7,-.6][i]))},up(E,t,u,dt){const o=clamp((t-1.75)/.25);E.a.dr.visible=t>1.75;E.a.dr.b.scale.setScalar(Math.max(.01,eB(o)));E.bl.forEach((g,i)=>{const a=i*2.4,q=sm01(clamp((t-.2-i*.07)/.6)),r=lerp(2.6+(i%3)*.7,.3+(i%3)*.22,q);g.visible=t<1.85;g.position.set(30.4+Math.cos(a+t*1.6)*r,.3+q*(.3+(i%5)*.36)+Math.sin(q*PI)*1.7,21+Math.sin(a+t*1.6)*r*.7);g.rotation.set(t*5*(1-q)+i,t*4*(1-q),0)});if(t>1.75&&t<1.85)for(let i=0;i<8;i++)E.P[i%2?'hoshi':'kira'].add({x:30.4+rnd(-1.4,1.4),y:rnd(.5,2.6),z:22,s:rnd(.6,1.2),L:1,vx:rnd(-3,3),vy:rnd(.6,3),face:1,vr:4});if(t>2.2)tobu(E.a.dr,t,2.3,.6,.5);for(const k of['ku',...F.slice(0,2)])if(t>1.9)tobu(E.a[k],t,2.0,.45,.45)},cam:(t,u)=>mixA([28.2,2.2,33.6,29.9,1.5,21,36],[30.2,1.8,32.4,30.1,1.5,21,35],sm01(u)),tx:[[.2,1.7,'カチ、カチ、カチカチカチ…']],fk:[[2.0,3.3,'ギャオーー！！','dr',2.2]],sd:[...[.3,.55,.8,1.05,1.3].map((a,i)=>[a,()=>SE.star(i)]),[1.75,()=>SE.rare(2)],[2.0,()=>SE.voice(55)]]},
  {d:5.4,st:'yan3',ld:['yoru'],sun:[21,60,26],in(E){E.put('dr','dragon','h',21,110,PI,4.2);E.put('ku','kuma','h',21,110,PI,1.1);F.forEach(k=>E.put(k,k,'h',21,110,PI,1.0))},up(E,t,u,dt){const z=112-t*13,x=21+5*Math.sin(t*.9),y=4.2+1.2*Math.sin(t*1.5),r=PI-.35*Math.cos(t*.9)*-1,b=.22*Math.sin(t*.9);at(E.a.dr,x,z,r,y);E.a.dr.b.rotation.z=b;E.a.dr.b.rotation.x=.12*Math.sin(t*3);['ku',...F].forEach((k,i)=>{const s=-.25+i*.52;at(E.a[k],x-Math.sin(r)*s+(i%2-.5)*.6*(i>0),z+s,r,y+1.62+.08*Math.abs(Math.sin(t*8+i)));E.a[k].b.rotation.z=b+.1*Math.sin(t*6+i)});const C=['kira','hoshi','heart'];for(let i=0;i<3;i++)if(Math.random()<dt*34)E.P[C[i]].add({x:x+rnd(-1,1),y:y+rnd(.4,1.6),z:z+2.6,s:rnd(.3,.65),L:1.3,vy:rnd(-.4,.4),face:1,vr:3})},cam:(t,u)=>{const z=112-t*13,x=21+5*Math.sin(t*.9);return[x+13*Math.cos(t*.3),9.0,z+12+4*Math.sin(t*.3),x,6.2,z+.2,41]},fk:[[.4,1.9,'うわあ〜！/とんでるー！','ku',1.8],[2.4,4.0,'星の 中みたい！',F[0]||'ku',1.6]],tx:[[4.1,5.3,'やねうらの 空を、ひとっとび！']],sd:[[.2,()=>SE.up()],[.4,()=>SE.voice(72)],[1.2,()=>SE.wsy()],[2.4,()=>SE.voice(77)],[3.6,()=>SE.up2()]]},
  {d:4.2,st:'yan3',tr:'pika',ld:['yoru'],sun:[21,18,11],in(E){E.put('dr','dragon','n',23.6,20.6,PI+.25,1.7);E.put('ku','kuma','n',20.2,20.2,PI);F.slice(0,3).forEach((k,i)=>E.put(k,k,'o',[18.8,21.6,19.6][i],[20.6,21.8,22.2][i],PI))},up(E,t,u,dt){const q0=E.sc&&E.sc.ku;if(q0)for(let i=0;i<7;i++)q0.P['p'+i].position.y=1.5+.18*Math.sin(t*2+i*1.3);if(t>2.2)tobu(E.a.ku,t,2.4,.4,.42);if(t>2.5){tobu(E.a.dr,t,2.6,.3,.4);F.slice(0,3).forEach((k,i)=>tobu(E.a[k],t,2.7+i*.06,.35,.4))}},cam:(t,u)=>mixA([18.8,2.6,33,20.8,1.9,14,37],[20.6,2.3,31.5,21,1.9,14,36],sm01(u)),fk:[[.3,2.0,'この おくに…/だれか いる。','ku',1.8],[2.3,4.0,'もう ひとりに しないよ。/行こう！','ku',1.8]],sd:[[.3,()=>SE.voice(66)],[2.3,()=>{SE.voice(70);SE.drum()}]]}
 ]}};
 MOV.push(['y1a','まっくら やねうら',['kuma'],['#3a3478','#141a44']],['y1b','大時計の 思い出',['ken','dora'],['#ffe0a0','#e08a4a']],['y1c','ドラゴンに 乗って',['dragon','kuma'],['#a8b4ff','#5a48a8']]);
}
