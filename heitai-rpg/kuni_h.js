// 本だなの 国：なぞなぞの 文字の ゆか、色まぜ、はかり、ドミノと かけっこ、すごろく、あみだの リボン、えあわせ、まちがいさがし。
'use strict';
// ---------- 形
const honM=(m,x,y,z,w,h,d,c,o={})=>{m.add(G.rb(w,h,d,.05,1),c,{x,y,z,...o});return m};
// ねかせた 本（ひょうしと ページ）
const honN=(m,x,y,z,w,h,d,c,ry=0)=>m.add(G.rb(w,h,d,.04,1),c,{x,y,z,ry}).add(G.rb(w*.94,h*.66,d*.98,.02,1),'#fffaf0',{x:x+Math.cos(ry)*.05,y,z:z-Math.sin(ry)*.05+Math.cos(ry)*.03,ry});
const HC=['#d85a4a','#4a8fe8','#4cab55','#f0b03a','#a06bd8','#ff8ac0','#3fb0a8'];
const NUC=['#f0403a','#ff9a2a','#4cb85a','#9a5ad8','#8a5a34'],NUG='#d8d4cc',NUK=[1,5,6,3,7],INC=['#f0403a','#3a7ae8','#ffd42a','#d8f4ff'],IRC={1:'#f0403a',2:'#3a7ae8',4:'#ffd42a',3:'#9a5ad8',5:'#ff9a2a',6:'#4cb85a',7:'#8a5a34'};
const nurie=i=>m=>{for(const s of[-1,1])m.add(G.cy(.05,.06,1.9,6),'#b87a40',{x:s*.55,y:.9,z:-.12,rz:-s*.1});m.add(G.cy(.05,.05,1.5,6),'#a8703a',{y:.8,z:-.5,rx:.35}).add(G.rb(1.7,1.5,.12,.06,1),'#e0a85a',{y:1.35}).add(G.rb(1.46,1.26,.06,.03,1),'#fffdf6',{y:1.35,z:.06});
 const E=[(q,c)=>{q.add(G.sp(.42,14,11),c,{y:-.02,sy:1.1,sz:.25}).add(G.co(.3,.2,7),c===NUG?'#c4c0b8':'#4cab55',{y:.42,rx:PI,sz:.3})},(q,c)=>{q.add(G.sp(.45,16,12),c,{sz:.25}).add(G.sp(.14,8,6),c===NUG?'#c4c0b8':'#4cab55',{x:.12,y:.45,sy:.5,sz:.25})},(q,c)=>{q.add(G.sp(.46,12,9),c,{sx:.62,sy:1.1,sz:.22,rz:-.5}).add(G.cy(.03,.03,.6,5),c===NUG?'#c4c0b8':'#2f8a44',{x:-.12,y:-.16,z:.1,rz:-.5})},(q,c)=>{for(const[x,y]of[[-.26,.2],[0,.22],[.26,.2],[-.13,-.02],[.13,-.02],[0,-.25]])q.add(G.sp(.16,10,8),c,{x,y,sz:.4})},(q,c)=>{q.add(G.sp(.36,14,11),c,{y:-.04,sz:.3});for(const s of[-1,1])q.add(G.sp(.15,9,7),c,{x:s*.29,y:.27,sz:.35})}][i];
 for(const[k,c]of[['g',NUG],['c',NUC[i]]]){m.part(k,0,1.35,.12);E(m,c);for(const s of[-1,1])m.add(G.sp(.045,6,5),k==='g'?'#a8a49c':INK,{x:s*.11,y:.02,z:.12});m.add(G.to(.06,.018,PI,8),k==='g'?'#a8a49c':INK,{y:-.05,z:.12,rz:PI})}};
const inkP=c=>m=>{m.add(G.la([[0,.02],[.62,.02],[.74,.12],[.74,.7],[.46,.92],[.46,1.06],[.56,1.1],[.56,1.18],[.4,1.18],[.4,1.0],[0,1.0]],22),'#f4fbff').add(G.cy(.745,.745,.46,22,1),c,{y:.4}).add(G.cy(.39,.39,.05,20),c,{y:1.08,e:.2}).add(G.sp(.12,8,6),c,{x:.6,y:1.0,z:.2,sy:1.6});for(const s of[-1,1])m.add(G.sp(.06,7,5),INK,{x:s*.17,y:.46,z:.74,sz:.5});m.add(G.to(.07,.02,PI,8),INK,{y:.36,z:.745,rz:PI})};
Object.assign(DECO,{
// 大きな クルミ（はば 6）。まっ二つに われる
kurumiG(m){for(const s of[-1,1]){m.part(s<0?'hL':'hR',0,1.35,0).add(G.hs(1.5,24),'#c08a52',{rz:-s*PI/2,sx:1,sy:1.7,sz:.86}).add(G.cy(1.44,1.44,.06,24),'#e8c890',{x:s*.03,rz:PI/2,sx:.86});for(let i=0;i<4;i++)m.add(G.to(.55+i*.26,.05,PI*1.2,14),'#a8703e',{x:s*(1.7-i*.34),y:.1,rz:0,ry:PI/2,rx:i})
 m.add(G.sp(.62,9,7),'#f0d8a4',{x:s*.32,y:.1,z:0,sx:.6})}
 m.part('kao',0,1.35,1.28);for(const s of[-1,1])m.add(G.sp(.13,8,6),INK,{x:s*.5,sz:.4}).add(G.rb(.36,.08,.07,.03,1),'#7a4f28',{x:s*.5,y:.26,rz:s*.28}).add(G.sp(.17,8,6),'#ff9a7a',{x:s*.86,y:-.18,z:-.06,sz:.3});m.add(G.rb(.4,.06,.06,.02,1),INK,{y:-.24});m.part('to',0,0,0);for(const s of[-1,1])m.add(G.sp(.4,9,7),'#a8703e',{x:s*2.8,y:.25,sy:.8})},
// えあわせの つくえ
awaseD(m){m.add(G.cy(1.0,1.0,.12,24),'#e0a85a',{y:.62}).add(G.cy(.12,.16,.6,8),'#a8703a',{y:.3}).add(G.cy(.5,.55,.08,16),'#a8703a',{y:.04});[[-.45,-.3],[0,-.38],[.45,-.26],[-.38,.28],[.08,.24],[.52,.34]].forEach(([x,z],i)=>{m.add(G.rb(.36,.04,.46,.02,1),i%3===1?'#fffdf6':'#5a6ae0',{x,y:.72,z,ry:(i-2)*.12});m.add(G.st(.1,.045,.02),i%3===1?'#ff7a9a':'#ffe45a',{x,y:.75,z,rx:-PI/2})})},
// まちがいさがしの 本（虫めがねつき）
sagasiD(m){for(const s of[-1,1])m.add(G.rb(.95,.1,1.2,.04,1),'#fffdf6',{x:s*.48,y:.74,rz:s*.14}).add(G.rb(.98,.05,1.26,.02,1),'#4a8fe8',{x:s*.48,y:.67,rz:s*.14}).add(G.sp(.2,10,8),s<0?'#ff7a7a':'#ff9ad0',{x:s*.46,y:.84,z:.1,sy:.3}).add(G.rb(.5,.02,.06,.01,1),'#c8c4b8',{x:s*.46,y:.83,z:-.35,rz:s*.14});m.add(G.rb(.9,.6,.8,.1,2),'#c98a4a',{y:.32}).add(G.to(.36,.06,TAU,22),GOLD,{x:.75,y:1.35,z:.3}).add(G.cy(.33,.33,.03,20),'#c8f0ff',{x:.75,y:1.35,z:.3,rx:PI/2,e:.3}).add(G.cy(.06,.07,.6,8),'#a8703a',{x:.75,y:.75,z:.3})},
ink0:inkP(INC[0]),ink1:inkP(INC[1]),ink2:inkP(INC[2]),
ink3(m){m.add(G.la([[0,.02],[.6,.02],[.78,.9],[.84,.9],[.84,.98],[.72,.98],[.66,.8],[0,.8]],22),'#8ad0f0').add(G.cy(.7,.7,.04,20),'#e8fbff',{y:.84,e:.3}).add(G.to(.74,.03,PI,18),'#e0e8f0',{y:.95});for(const s of[-1,1])m.add(G.sp(.06,7,5),INK,{x:s*.17,y:.5,z:.7,sz:.5});m.add(G.to(.07,.02,PI,8),INK,{y:.4,z:.7,rz:PI})},
nuri0:nurie(0),nuri1:nurie(1),nuri2:nurie(2),nuri3:nurie(3),nuri4:nurie(4),
// 白黒の にじの 門（はば 6）
nijiG(m){for(const s of[-1,1])m.add(G.rb(.6,2.2,.6,.12,2),'#fffaf0',{x:s*2.85,y:1.1}).add(G.sp(.36,12,9),'#ffd84a',{x:s*2.85,y:2.4});['#ff6a7a','#ff9f4a','#ffe45a','#6fd07a','#5ab7f0','#a08aff'].forEach((c,i)=>{const g=['#8c8c8c','#a4a4a4','#c4c4c4','#9c9c9c','#848484','#b0b0b0'][i];m.part('g'+i,0,2.0,0).add(G.to(2.85-i*.2,.12,PI,30),g,{sy:.72});m.part('c'+i,0,2.0,0).add(G.to(2.85-i*.2,.125,PI,30),c,{sy:.72,e:.35})});
 for(const s of[-1,1]){m.part(s<0?'mL':'mR',s*2.55,0,0);for(let i=0;i<5;i++)m.add(G.cy(.28,.28,2.5,10),i%2?'#c8c4bc':'#dcd8d0',{x:-s*(.26+i*.5),y:1.3,sz:.6})}},
// おもり
omoriN(m){m.add(G.la([[0,.02],[.5,.02],[.62,.16],[.5,.86],[.3,.96],[0,.96]],20),'#7a8ab0',{k:.2}).add(G.to(.18,.06,TAU,14),'#98a8cc',{y:1.08}).add(G.cy(.34,.34,.05,18),'#fffdf6',{y:.5,z:.44,rx:PI/2-.18})},
// はかりの 門（はば 6）
hakariH(m){for(const s of[-1,1])m.add(G.rb(.5,3.5,.6,.12,2),'#4a7ac8',{x:s*2.85,y:1.75}).add(G.rb(.62,.3,.72,.08,1),'#ffd84a',{x:s*2.85,y:3.5});m.add(G.rb(5.6,.4,.6,.12,2),'#4a7ac8',{y:3.45}).add(G.cy(.34,.34,.2,18),'#fffdf6',{y:3.45,z:.36,rx:PI/2});m.part('hari',0,3.45,.5).add(G.co(.06,.5,6),'#ee4036',{y:.16});
 m.part('to',0,0,0).add(G.rb(5.2,2.6,.3,.1,1),'#e8d8b8',{y:1.35,z:-.1});for(let i=0;i<4;i++)m.add(G.rb(1.1,2.2,.08,.05,1),HC[i],{x:-1.86+i*1.24,y:1.35,z:.08}).add(G.sp(.09,8,6),GOLD,{x:-1.5+i*1.24,y:1.3,z:.16});
 m.part('bo',0,2.9,1.5).add(G.rb(5.0,.16,.18,.06,1),GOLD,{}).add(G.sp(.24,10,8),'#ee4036',{});for(const s of[-1,1]){m.part(s<0?'sL':'sR',s*2.3,2.9,1.5);for(const q of[-1,1])m.add(G.cy(.02,.02,1.5,4),'#fff0b0',{x:q*.4,y:-.75,rz:q*.5});m.add(G.la([[0,-1.62],[.7,-1.56],[.95,-1.38],[.98,-1.38],[.72,-1.66],[0,-1.72]],22),'#ffe08a')}
 m.part('fu',-2.3,1.3,1.5).add(G.sp(.62,14,10),'#c98a5a',{y:.45,sy:.95}).add(G.co(.3,.4,8),'#c98a5a',{y:1.05}).add(G.to(.2,.06,TAU,12),'#ffe45a',{y:.95,rx:PI/2}).add(G.cy(.36,.36,.05,18),'#fffdf6',{y:.45,z:.57,rx:PI/2})},
// ドミノの はじめの 1まい と ベル
domiS(m){m.add(G.cy(.9,1.0,.2,22),'#5a6ae0',{y:.1}).add(G.cy(.8,.8,.06,22),'#fffdf6',{y:.22});m.part('ita',0,.24,0).add(G.rb(.9,1.5,.24,.06,1),'#fffdf6',{y:.76});for(const[x,y,c]of[[-.2,1.15,'#ee4036'],[.2,1.15,'#ee4036'],[0,.76,'#ee4036'],[-.2,.38,'#3a7ae8'],[.2,.38,'#3a7ae8']])m.add(G.sp(.1,8,6),c,{x,y,z:.13,sz:.3});m.add(G.rb(.8,.05,.26,.02,1),'#c8c4b8',{y:.6})},
domiN(m){m.add(G.rb(.16,1.0,.6,.05,1),'#fffdf6',{y:.5}).add(G.rb(.17,.05,.5,.02,1),'#8a94c8',{y:.5}).add(G.sp(.07,6,5),'#ee4036',{x:.08,y:.74,sx:.3}).add(G.sp(.07,6,5),'#3a7ae8',{x:.08,y:.25,sx:.3}).add(G.sp(.07,6,5),'#ee4036',{x:-.08,y:.74,sx:.3}).add(G.sp(.07,6,5),'#3a7ae8',{x:-.08,y:.25,sx:.3})},
// 本の 門（はば 6）。ドミノが とどくと しまる
domoG(m){for(const s of[-1,1])m.add(G.rb(.5,2.9,.7,.1,2),'#7a5ac8',{x:s*2.85,y:1.45}).add(G.sp(.32,12,9),'#ffd84a',{x:s*2.85,y:3.05});m.add(G.rb(5.6,.4,.7,.12,2),'#7a5ac8',{y:3.0}).add(G.la([[0,.42],[.12,.4],[.2,.2],[.34,.06],[.36,0],[0,0]],18),GOLD,{y:3.2,z:.1,s:1.3});
 for(const s of[-1,1]){m.part(s<0?'tL':'tR',s*2.6,0,0).add(G.rb(2.58,2.6,.34,.08,1),s<0?'#d85a4a':'#3f8fd8',{x:-s*1.3,y:1.35}).add(G.rb(2.3,.16,.38,.03,1),'#ffe45a',{x:-s*1.3,y:2.2}).add(G.rb(2.3,.16,.38,.03,1),'#ffe45a',{x:-s*1.3,y:.5}).add(G.st(.4,.17,.05),'#fff6d8',{x:-s*1.3,y:1.35,z:.18})}},
// すごろくの 台
sugoD(m){m.add(G.rb(1.9,.14,1.5,.06,1),'#e0a85a',{y:.6}).add(G.cy(.14,.2,.6,8),'#a8703a',{y:.3});for(let i=0;i<8;i++){const a=i*TAU/8;m.add(G.rb(.34,.05,.3,.03,1),['#ff8a8a','#8ac8ff','#ffe08a','#a8e0a0'][i%4],{x:Math.cos(a)*.68,z:Math.sin(a)*.5,y:.7})}m.part('sai',0,1.25,0).add(G.rb(.56,.56,.56,.1,2),'#ffffff',{}).add(G.sp(.09,8,6),'#ee4036',{y:.28,sy:.3});for(const[x,y]of[[-.13,.13],[.13,-.13]])m.add(G.sp(.055,7,5),INK,{x,y,z:.28,sz:.3});for(const[y,z]of[[-.14,.14],[0,0],[.14,-.14]])m.add(G.sp(.055,7,5),INK,{x:.28,y,z,sx:.3})},
// 本の 山（はば 6）。6つに とびちる
honY(m){const q=mkRng(31);for(let i=0;i<6;i++){m.part('p'+i,-2.5+i,0,0);const n=4+(i%3?1:2)-(i===0||i===5?2:0);for(let j=0;j<n;j++)honN(m,(q()-.5)*.24,.22+j*.42,(q()-.5)*.3,1.3,.38,1.5,HC[(i*2+j*3)%7],(q()-.5)*.7)}
 m.part('kao',0,1.3,1.0);for(const s of[-1,1])m.add(G.to(.12,.04,PI,10),INK,{x:s*.36,rz:PI}).add(G.sp(.14,8,6),'#ff9ab0',{x:s*.66,y:-.14,sz:.3});m.add(G.sp(.08,7,5),INK,{y:-.16,sz:.4})},
// 本だな（x むきに おす。はば 4）
tanaO(m){m.add(G.rb(1.1,2.7,3.7,.1,1),'#b87a40',{y:1.35});for(const y of[.35,1.2,2.05])for(let i=0;i<8;i++)m.add(G.rb(.2,.62-(i*3%4)*.05,.36,.03,1),HC[(i*3+(y*10|0))%7],{x:-.55,y:y+.3,z:-1.5+i*.43});m.add(G.sp(.24,10,8),'#ffb84a',{y:2.9})},
// かくし道の 本だな
kakuH(m){m.add(G.rb(2.02,1.75,2.02,.08,1),'#a8703a',{y:.82});for(const y of[.2,.95])for(let i=0;i<6;i++)m.add(G.rb(.26,.56-(i*5%3)*.06,.1,.02,1),HC[(i*2+(y>0.5?3:0))%7],{x:-.78+i*.31,y:y+.26,z:1.0});m.add(G.rb(1.9,.08,.14,.02,1),'#8a5a2c',{y:.88,z:1.0}).add(G.st(.2,.09,.03),'#ffe45a',{y:1.5,z:1.05,e:.5})},
// あみだの 玉・ゴールの 箱・ほしの 門
tamaA(m){m.add(G.sp(.62,20,14),'#ee5a4a',{y:.62}).add(G.to(.62,.07,TAU,26),'#ffe9a0',{y:.62,rx:PI/2}).add(G.st(.24,.1,.05),'#ffe45a',{y:.75,z:.56,rx:-.2,e:.3})},
goalS(m){m.add(G.cy(.95,1.05,.3,20),'#ffd84a',{y:.15}).add(G.st(.7,.3,.16),'#ffe45a',{y:1.15,e:.6}).add(G.cy(.06,.06,.5,6),GOLD,{y:.5})},
goalX(m){m.add(G.cy(.85,.95,.24,20),'#a8a0b8',{y:.12});for(const s of[-1,1])m.add(G.rb(.2,1.2,.14,.05,1),'#8a80a0',{y:.8,rz:s*PI/4})},
hosiG(m){for(const s of[-1,1])m.add(G.rb(.6,3.0,.8,.14,2),'#5a4aa8',{x:s*2.85,y:1.5}).add(G.st(.4,.17,.1),'#ffe45a',{x:s*2.85,y:3.4,e:.5});m.add(G.rb(5.6,.46,.8,.14,2),'#5a4aa8',{y:3.05});for(const s of[-1,1])m.part(s<0?'tL':'tR',s*2.6,0,0).add(G.rb(2.58,2.6,.3,.08,1),'#8a78d8',{x:-s*1.3,y:1.35}).add(G.rb(2.2,2.2,.1,.05,1),'#a898f0',{x:-s*1.3,y:1.35,z:.14});for(let i=0;i<2;i++)m.part('ho'+i,(i-.5)*1.5,1.6,.3).add(G.st(.42,.18,.08),'#6a5ab8',{});for(let i=0;i<2;i++)m.part('hi'+i,(i-.5)*1.5,1.6,.34).add(G.st(.46,.2,.1),'#ffe45a',{e:.9})},
// とび出す 絵本（しろの 所が のびる）
popN(m){for(const s of[-1,1])m.add(G.rb(1.7,.12,2.3,.05,1),'#d85a4a',{x:s*.86,y:.06}).add(G.rb(1.58,.14,2.14,.05,1),'#fffaf0',{x:s*.82,y:.14});m.part('siro',0,.2,0).add(G.rb(1.5,.9,.7,.04,1),'#ffd6e4',{y:.45});for(const s of[-1,1])m.add(G.cy(.28,.28,1.5,12),'#fff4dc',{x:s*.78,y:.75}).add(G.co(.36,.6,12),s<0?'#4a8fe8':'#ff7aa8',{x:s*.78,y:1.8}).add(G.cy(.02,.02,.4,4),'#fff',{x:s*.78,y:2.25}).add(G.rb(.24,.14,.03,.01,1),'#ffe45a',{x:s*.78+.13,y:2.36});m.add(G.cy(.34,.34,1.3,14),'#ffe9a0',{y:1.4}).add(G.co(.46,.75,14),'#a06bd8',{y:2.4}).add(G.st(.2,.09,.05),'#ffe45a',{y:2.95,e:.6}).add(G.hs(.24,12),'#8a5a34',{y:.0,z:.36,sy:1.8,sz:.2});for(const[x,y]of[[-.42,.62],[.42,.62]])m.add(G.sp(.1,8,6),'#8ac8ff',{x,y,z:.36,sz:.3})},
// やぶれた 絵本（左と 右）
yabuN(m){for(const s of[-1,1]){m.part(s<0?'l':'r',0,0,0).add(G.rb(1.3,1.8,.14,.05,1),'#4a8fe8',{x:s*.66,y:.9}).add(G.rb(1.2,1.66,.18,.04,1),'#fffaf0',{x:s*.62,y:.9}).add(G.st(.3,.13,.05),s<0?'#ffe45a':'#ff9ac8',{x:s*.66,y:1.1,z:.1}).add(G.rb(.7,.06,.02,.01,1),'#c8c4b8',{x:s*.66,y:.6,z:.1}).add(G.rb(.5,.06,.02,.01,1),'#c8c4b8',{x:s*.6,y:.42,z:.1})}m.part('h',0,0,0);for(const y of[.4,.9,1.4])m.add(G.rb(.4,.07,.08,.03,1),'#c8d0dc',{y,z:.12,k:.5,e:.15})},
// かぎつきの 日記
nikkiH(m){m.add(G.rb(1.7,2.1,.62,.1,2),'#ff7ab0',{y:1.1,rx:-.12}).add(G.rb(1.56,1.94,.5,.04,1),'#fffaf0',{x:.1,y:1.1,z:-.02,rx:-.12}).add(G.rb(.5,.62,.2,.08,1),GOLD,{x:.62,y:1.1,z:.32,k:.3}).add(G.sp(.09,8,6),INK,{x:.62,y:1.16,z:.44}).add(G.rb(.07,.18,.04,.01,1),INK,{x:.62,y:1.04,z:.44}).add(G.st(.3,.13,.05),'#ffe45a',{x:-.2,y:1.4,z:.32,e:.3});for(const s2 of[-1,1])m.add(G.sp(.07,7,5),INK,{x:-.2+s2*.22,y:.9,z:.34,sz:.5});m.add(G.sp(.06,7,5),INK,{x:-.2,y:.74,z:.36,sz:.5})},
// 本の ほうりゅう 道具：じょうぎ・本の しるし・すみ
jougiN(m){m.add(G.rb(.62,.08,6.6,.03,1),'#ffe08a',{e:.25});for(let i=0;i<22;i++)m.add(G.rb(i%5?.16:.3,.02,.05,.01,1),'#c8622a',{x:.2-(i%5?0:.07),y:.05,z:-3.1+i*.295})},
yomuN(m){m.add(G.to(.5,.07,TAU,24),'#ff5a6a',{e:.7}).add(G.to(.26,.05,TAU,18),'#ff5a6a',{e:.7});for(let i=0;i<4;i++)m.add(G.rb(.08,.3,.06,.02,1),'#ffe45a',{x:Math.cos(i*PI/2)*.62,y:Math.sin(i*PI/2)*.62,rz:i*PI/2+PI/2,e:.7})},
sumiN(m){const q=mkRng(5);m.add(G.sp(.5,14,9),'#2c2a5a',{sy:.12});for(let i=0;i<9;i++){const a=i*TAU/9;m.add(G.sp(.12+q()*.12,8,6),'#2c2a5a',{x:Math.cos(a)*(.5+q()*.2),z:Math.sin(a)*(.5+q()*.2),sy:.3})}}
});
Object.assign(WPM,{w22(m){m.add(G.cy(.05,.065,1.0,10),'#c8483a',{y:.42}).add(G.cy(.085,.085,.16,12),GOLD,{y:.9,k:.4}).add(G.la([[0,.0],[.1,.02],[.17,.16],[.13,.34],[0,.62]],16),'#fff6e0',{y:.96}).add(G.la([[0,.0],[.15,-.02],[.12,.16],[0,.42]],16),'#2c2a5a',{y:1.18,r:.1}).add(G.sp(.05,7,5),'#ffe45a',{y:-.1})}});
WP.w22={n:'すみの 大ふで',at:34,q:{c:.06},fx:'sumi',tx:'まっ黒な すみが、ビシャッと とびちる。'};WP.w11.fx='massu';AR.a11.fx='yomu';
// ---------- ゆか：m 文字の ページ（字は べつに のせる）
Object.assign(TLD,{m(quad,x,z,M,c,r,T){quad(x,z,2,2,0,'#f3e9cf');if(T(c-1,r)!=='m')quad(x-.08,z,.2,2,.03,'#c8a878');if(T(c+1,r)!=='m')quad(x+1.88,z,.2,2,.03,'#c8a878')}});
Object.assign(TLC,{m:'#fff6d8'});
// ---------- 場所の 数
const HOW=[4,7,9,12,15,18],HOG=35,HOX=[[8.2,39.6],[9.0,40.9],[10.0,39.6],[15.1,39.6],[16.1,40.9],[16.9,39.6]]; // おもりと、ふくろの 重さ（こたえは 4・7・9・15 だけ）
const AMX=i=>21+(i-2)*4.5,AMS=29.4,AMG=17.2; // あみだの たての 線、玉と ゴールの z
const HZM=[0,1].map(q=>[[4,98,28,124,21],[2,86,40,98,15.6],[10,76.5,40,84,20.5],[2,58,40,75,14.5],...(q?[]:[[2,14,40,32,22]])]);
// ---------- 地図
kuniSet('hon',{name:'本だなの 国',song:'w3',rows:[
'#####################',
'######,,,,,,,,,######',
'#####,,,,,,,,,,,#####',
'#####,,,,:::,,,,#####',
'#####,,,,:::,,,,#####',
'########,:::,########',
'#########JJJ#########',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#..:::::::::::::::..#',
'#.....:::::::::.....#',
'#.....:::::::::.....#',
'######GGG############',
'#...:::::::.....#...#',
'#...:::::::.....O...#',
'#.T.:::::::.....#...#',
'#~~~~~~YYY~~~~~~~~~~#',
'#~..~~~YYY~~~~~~~..~#',
'#~..~~~YYY~~~~~~~..~#',
'#~~~~~~YYY~~~~~~~~~~#',
'#....:::::::........#',
'#....:::::::........#',
'#....::::::::.......#',
'###########DDD#######',
'#..:::::::::::::::::#',
'#..:::::::::::::::::#',
'################::::#',
'#:::::::::::::::::::#',
'#:::::::::::::::::::#',
'#::::################',
'#::::::::::::::.....#',
'#::::::::::::::.....#',
'#...........:::.....#',
'###########RRR#######',
'#..........::::.....#',
'#.....:::::::::.....#',
'#.....::::::::......#',
'#.....::::::........#',
'########CCC##########',
'#.......::::........#',
'#..::::::::::::::...#',
'#..::..........::...#',
'#..::..........::...#',
'#..::::::::::::::...#',
'#....:::::..........#',
'###mmmmmmmmmm########',
'###mmmmmmmmmm#####..#',
'###mmmmmmmmmm#####..#',
'###mmmmmmmmmm#####..#',
'###mmmmmmmmmm#####..#',
'###mmmmmmmmmm#####..#',
'###mmmmmmmmmm#####..#',
'###mmmmmmmmmm#####..#',
'###mmmmmmmmmm#####..#',
'#...:::::::......#..#',
'#...:::::::......Q..#',
'#...:::::::......#..#',
'######AAA############',
'#....:::............#',
'#....:::::::::......#',
'#....:::::::........#',
'#........:::........#',
'#...P....:::....P...#',
'#........:::........#',
'##########:##########'],start:[10,68],camp:[3.4,16.0],exits:[{c:[[10,69]],to:'machi'}],mv0:'h1a',kowa:'mY',vr:()=>0,
gk:{A:['hA'],C:['hC'],R:['hR'],D:[()=>zf('hD')||!!(W3.dm&&W3.dm.grp===W3.grp&&W3.dm.on),'X',':',':'],Y:['hY','~','=','~'],G:['hK'],J:['hM'],Q:['hQ','X',':','.'],O:['hO']},
get zm(){return HZM[zf('hM')?1:0]},
soto:[['hontate',5,-1.6,1.3,0],['hontate',36,-1.4,1.3,0],['lampB',12,.8,1.3,0],['pentate',30,.4,1.4,0],['hontate',-1.8,20,1.3,1.4],['pentate',43.8,26,1.8,0],['hontate',44,44,1.3,-1.4],['pentate',-1.8,54,1.7,0],['hontate',-1.8,76,1.3,1.5],['lampB',43.8,80,1.6,0],['pentate',2,108,1.7,0],['hontate',31,103,1.2,0],['pentate',31,109,1.2,0],['hontate',31,115,1.2,.1],['pentate',43.8,120,1.7,0],['hontate',-1.8,132,1.3,1.4]],
goal:[['kuru','カチッ…の 音を さがそう'],['z_hA','大きな クルミを わろう'],['z_hW','なぞなぞの 答えの 字を ふんで すすもう'],['z_hS','まちがいさがしの 本を よもう'],[()=>S.du.k_kagi>0||fl.aki_hon,'出て きた 宝箱を あけよう'],[()=>fl.aki_hon,'ひみつの 日記を ひらこう'],['crayon','日記の 中の 子と 話そう'],['z_hC','白黒の 絵に 色を ぬろう'],['robo','ピピッ…の 音を さがそう'],['z_hR','はかりを つりあわせよう'],['z_hD','ドミノと かけっこ しよう'],['dice','コロコロ…の 音を さがそう'],['z_hY','すごろくで 橋を かけよう'],['kikansha','ポッポ…の 音を さがそう'],['z_hK','本の 山を どかそう'],['z_hM','あみだの リボンを たどろう']]},[
 {k:'npc',id:'kan1',m:'kanban',at:[12.6,67.0],n:'立てふだ',r:.4,talk:()=>['「本だなの 国」','ここの 仕掛けは 頭を つかいます。まちがえても、何度でも やりなおせます。']},
 {k:'npc',id:'kan2',m:'kanban',at:[12.0,60.6],n:'立てふだ',r:.4,talk:()=>zf('hW')?['「なぞなぞの ページ」','ぜんぶ よめました。よく できました！']:['「なぞなぞの ページ」','もんだいの 答えを、1字ずつ じゅんばんに ふんで すすもう。','ちがう 字を ふむと、ページが めくれて ふりだしに もどります。']},
 {k:'npc',id:'kan3',m:'kanban',at:[12.4,49.2],n:'立てふだ',r:.4,talk:()=>zf('hC')?['「いろの アトリエ」','すてきな 絵を ありがとう！']:['「いろの アトリエ」','インクは まぜると ちがう 色に なります。赤と 黄色なら みかん色。','まちがえたら、バケツの 水で あらいましょう。']},
 {k:'npc',id:'kan4',m:'kanban',at:[18.0,36.6],n:'立てふだ',r:.4,talk:()=>zf('hD')?['「ドミノ どおり」','かけっこの チャンピオン、おめでとう！']:['「ドミノ どおり」','ドミノを たおすと、おくの 本の 門が ひらきます。','さいごの ドミノが ベルを ならすと、門は しまります。その 前に くぐろう！']},
 {k:'npc',id:'kan5',m:'kanban',at:[14.0,25.6],n:'立てふだ',r:.4,talk:()=>['「すごろくの 橋」','ゴールまで すすむと、インクの 川に 橋が かかります。']},
 {k:'npc',id:'kan6',m:'kanban',at:[14.4,16.2],n:'立てふだ',r:.4,talk:()=>zf('hM')?['「あみだの リボン」','星の 門が ひらきました。']:['「あみだの リボン」','赤い 玉を おすと、リボンの 上を コロコロ すすみます。','横の リボンに 来たら、かならず まがります。星まで つづくのは どれ？']},
 {k:'npc',id:'kan7',m:'kanban',at:[6.6,3.6],n:'立てふだ',r:.4,talk:()=>['「カチカチワニの 池」','レベル 24くらいが おすすめ。2回 つづけて くる 大わざも あるよ。']},
 lost('kuru',{at:[16.6,64.2],ry:-.4,cry:'カチッ…',talk:()=>['わしは 絵本の 王さまの 家来… だった はずなんじゃが。','本を とじられて、外に はみ出して しまった。たのむ、家来に して くれ！'],act:'join',bye:'かたい 物なら なんでも ガリッと いくぞ！'}),
 lost('crayon',{at:[17.4,45.0],ry:-.3,cry:'出られた〜！',w:()=>!!fl.aki_hon,talk:()=>['日記に 絵を かいて いたら、とじこめられちゃった！','赤が わるい！','青でしょ！','みどりは とめたもん！'],act:'join',bye:'おれいに、白黒の 絵を いっしょに ぬろうよ！'}),
 lost('robo',{at:[2.4,41.9],ry:.5,cry:'ピピッ…',talk:()=>fl.g_robo?['テキ、ゼロ。……アナタタチハ、ナカマ、デスカ？','「ナカマ」ノ 意味ヲ、勉強 シタイ デス。']:['ピピッ。カコマレテ イマス。タスケテ クダサイ。'],act:()=>fl.g_robo?'join':null,bye:'ナカマ、トウロク 完了。……ウレシイ、デス！ ハカリノ 計算ハ、マカセテ クダサイ。'}),
 {k:'en',id:'g_robo',at:[4.1,41.4],g:['kage','pachi','pachi'],t:21,stay:1,once:'g_robo'},
 {k:'sw',id:'kagiana',md:'nikkiH',at:[17.4,47.4],n:'ひみつの 日記',fl:'aki_hon',need:'k_kagi',no:['かぎが かかった 日記だ。中から 小さな 声が する…。「だして〜！」'],L:['かぎが ぴったり はまった！','カチャリ。'],af:'日記が ひらいた！ 中に だれか いるよ'},
 lost('dice',{at:[17.0,26.6],ry:-.4,cry:'コロコロ…',talk:()=>['すごろくの とちゅうで「1回 休み」に 止まっちゃった。','…もう 100回くらい 休んだよ。そろそろ ふって いい？'],act:'join',bye:'コロコロ… 6！ やったー、いっしょに 行ける！'}),
 lost('kikansha',{at:[13.6,18.7],ry:-.5,cry:'ポッポ…',talk:()=>fl.g_kikansha?['シュ〜… 助かりました。線路が とぎれて、立ち往生でした。','みなさんの 行列… まるで 列車ですね。つながっても いいですか？']:['ポッポ… わるい きしに 通せんぼされて います！'],act:()=>fl.g_kikansha?'join':null,bye:'しゅっぱつ しんこう！ 本の 山も はねとばします！'}),
 {k:'en',id:'g_kikansha',at:[12.1,19.4],g:['kage','pachi','kage'],t:23,stay:1,once:'g_kikansha'},
 // ---- 仕掛け
 {k:'gt',id:'hA',at:[7.5,62.5],hw:2.7,n:'大きな クルミ',fr:'kuru',md:'kurumiG',lh:3.6,lb:'わる',no:['カッチカチの 大きな クルミが、道に はまって いる。','かじっても おしても びくとも しない。クルミを わるのが 仕事の 人、いないかな。'],ok:'パッカーン！ クルミが まっ二つに われた！',wz:{s:'わしに まかせい！ ガリッ！',H:1.7,up:(q,t,P,o,dt,L)=>{const u=clamp(t/L);q.b.position.y=u<.7?0:Math.sin((u-.7)/.3*PI)*1.2;q.b.scale.y=u<.7?1-.12*Math.abs(Math.sin(t*14)):1.1;q.b.rotation.x=u>.85?.5:0},se:()=>SE.drum()}},
 {k:'gt',id:'hE',kd:'awase',at:[2.8,64.4],n:'えあわせの つくえ',md:'awaseD',lb:'あそぶ',r:1.05,lh:2.0},
 {k:'gt',id:'hS',kd:'sagasi',at:[2.6,49.0],n:'まちがいさがしの 本',md:'sagasiD',lb:'よむ',r:1.0,lh:2.4},
 ...[5.8,8.3,10.8,13.3].map((x,i)=>({k:'gt',id:'hi'+i,kd:'ink',i,at:[x,47.0],n:i<3?['赤','青','黄色'][i]+'の インク':'バケツの 水',md:'ink'+i,lb:i<3?'つける':'あらう',r:.75,lh:2.0,tp:1,op:()=>zf('hC'),ui(){}})),
 ...[2.0,4.2,6.4,13.0,15.2].map((x,i)=>({k:'gt',id:'hn'+i,kd:'nuri',i,at:[x,44.5],n:['イチゴ','みかん','はっぱ','ブドウ','クマ'][i]+'の 絵',md:'nuri'+i,lb:'ぬる',r:.7,lh:2.7,tp:1})),
 {k:'gt',id:'hC',kd:'nijiG',at:[9.5,43.5],hw:2.7,n:'白黒の にじの 門',md:'nijiG',lh:3.9,lb:'見る'},
 ...HOX.map(([x,z],i)=>({k:'gt',id:'ho'+i,kd:'omori',i,at:[x,z],n:HOW[i]+'の おもり',md:'omoriN',get lb(){return tbS()[i]?'おろす':'のせる'},r:.6,lh:2.0,tp:1,op:()=>zf('hR'),ui(o){if(!o.open)omoriU(o,i)}})),
 {k:'gt',id:'hR',kd:'hakari',at:[12.5,38.5],hw:2.7,n:'はかりの 門',md:'hakariH',lh:4.4,lb:'しらべる',tk:(o,dt)=>tbT(o,dt),ui:o=>hakariU(o)},
 {k:'gt',id:'hd0',kd:'domi',at:[13.0,37.1],n:'ドミノの 1まい目',md:'domiS',lb:'たおす',r:.95,lh:2.6,op:()=>zf('hD')},
 {k:'gt',id:'hD',kd:'domoG',at:[12.5,28.5],hw:2.7,n:'本の 門',md:'domoG',lh:4.0,lb:'見る'},
 {k:'gt',id:'hY',kd:'sugo',at:[11.4,25.4],n:'すごろくの 台',md:'sugoD',lb:'あそぶ',r:1.0,lh:2.4},
 {k:'gt',id:'hK',at:[7.5,17.5],hw:2.7,n:'本の 山',fr:'kikansha',md:'honY',lh:3.6,lb:'つっこむ',no:['読みかけの 本が 山もりだ。ぬいても ぬいても くずれて くる。','列車みたいな いきおいで つっこめば… 近くで「ポッポ…」って 聞こえるよ。'],ok:'ポッポー！ 本の 山が ふきとんだ！',wz:{s:'出発 しんこう！ ポッポー！',H:1.7,up:(q,t,P,o,dt,L)=>{const u=clamp(t/L);q.position.z=u<.55?lerp(o.z+1.5,o.z+3.4,u/.55):lerp(o.z+3.4,o.z-.4,Math.pow((u-.55)/.45,2));q.b.position.x=.03*Math.sin(t*60);if(Math.random()<dt*30)P.moku.add({x:q.position.x,y:1.9,z:q.position.z,s:rnd(.6,1),L:.8,vy:1.8,gr:1})},se:()=>SE.wsy()}},
 {k:'gt',id:'hQ',at:[17.5,60.5],n:'本だな',md:'kakuH',kd:'kaku',lb:'しらべる',ok:'本だなの うらに、長い ろうかが あった！'},
 {k:'gt',id:'hO',at:[16.5,19.5],hd:1.8,n:'本だな',nin:22,md:'tanaO',lh:3.5,ok:'ズズズズ…！ 本だなの うらに 部屋が あった！'},
 {k:'gt',id:'hM',kd:'hosiG',at:[10.5,6.5],hw:2.7,n:'星の 門',md:'hosiG',lh:4.4,lb:'見る',tk:o=>hosiT(o)},
 ...[0,1,2,3,4].map(i=>({k:'gt',id:'ha'+i,kd:'tama',i,at:[AMX(i)/2,AMS/2],n:'赤い 玉',md:'tamaA',lb:'ころがす',r:.62,lh:2.0,tp:1,op:()=>zf('hM'),tk:(o,dt)=>tamaT(o,dt),ui(){}})),
 {k:'pad',id:'hp1',at:[2.5,25.6],to:'hp2'},{k:'pad',id:'hp2',at:[2.5,23.5],to:'hp1'},{k:'pad',id:'hp3',at:[17.7,20.4],to:'hp4'},{k:'pad',id:'hp4',at:[17.5,22.5],to:'hp3'},
 // ---- 宝箱
 {k:'box',id:'hb1',at:[18.8,68.2],g:{co:400}},{k:'box',id:'hb2',at:[4.9,63.7],g:{wp:'w11'},gold:1,when:()=>zf('hE')},{k:'box',id:'hb3',at:[1.8,60.2],g:{m:{m1:12,m2:8}}},{k:'box',id:'hb4',at:[18.9,51.8],g:{wp:'w22'},gold:1},{k:'box',id:'hb5',at:[18.9,58.8],g:{du:'hanabi',n:3}},
 {k:'box',id:'hb6',at:[4.7,49.0],g:{get du(){return S.du.k_kagi>0||fl.aki_hon?'melon':'k_kagi'},get n(){return S.du.k_kagi>0||fl.aki_hon?2:1}},gold:1,when:()=>zf('hS')},{k:'box',id:'hb7',at:[18.9,44.6],g:{m:{m1:14,m2:10,m3:3}},gold:1},{k:'box',id:'hb8',at:[18.9,42.2],g:{du:'ramune',n:3}},
 {k:'box',id:'hb9',at:[18.9,35.6],g:{co:500,m:{m2:6}}},{k:'box',id:'hb10',at:[1.8,30.4],g:{du:'hachi',n:3}},{k:'box',id:'hb11',at:[3.2,22.5],g:{ar:'a11'},gold:1},{k:'box',id:'hb12',at:[18.9,18.6],g:{m:{m1:16,m2:12,m3:6}},gold:1},{k:'box',id:'hb13',at:[18.4,23.4],g:{du:'medal',n:1},gold:1},
 {k:'box',id:'hb14',at:[14.9,20.4],g:{du:'tape',n:2}},{k:'box',id:'hb15',at:[18.8,16.2],g:{du:'clover',n:1}},{k:'box',id:'hb16',at:[6.6,2.5],g:{du:'cookie',n:1}},{k:'box',id:'hb17',at:[14.4,2.5],g:{co:600,m:{m1:12,m2:8}}},{k:'box',id:'hb18',at:[10.5,1.9],g:{co:700,m:{m2:10,m3:5}},gold:1,when:()=>fl.c_hon},
 // ---- てき
 {k:'en',id:'h_1',at:[14.6,67.4],g:['pachi','pachi','pachi'],t:19},{k:'en',id:'h_2',at:[6.4,67.2],g:['keshi','pachi'],t:19},{k:'en',id:'h_3',at:[11.0,63.8],g:['keshi','keshi'],t:19},{k:'en',id:'h_4',at:[3.4,60.6],g:['kata'],t:20},{k:'en',id:'h_13',at:[18.9,55.4],g:['kata'],t:22,oya:1,stay:1,once:'g_oya7'},
 {k:'en',id:'h_5',at:[15.8,49.0],g:['pachi','keshi','pachi'],t:20},{k:'en',id:'h_6',at:[8.0,49.2],g:['kata','pachi'],t:20},{k:'en',id:'h_7',at:[17.8,41.8],g:['keshi','kata'],t:21},{k:'en',id:'h_8',at:[6.6,41.8],g:['keshi','pachi','pachi'],t:21},
 {k:'en',id:'h_9',at:[4.2,26.8],g:['kage','keshi'],t:22},{k:'en',id:'h_10',at:[8.6,26.6],g:['kata','keshi'],t:22},{k:'en',id:'h_11',at:[3.4,19.2],g:['kage','kage'],t:22},{k:'en',id:'h_12',at:[7.6,19.6],g:['kata','kage'],t:23},{k:'en',id:'h_14',at:[16.6,16.0],g:['kage'],t:24,oya:1,stay:1,once:'g_oya8'},
 {k:'en',id:'boss',at:[10.5,2.6],g:['wani'],t:24,stay:1,once:'c_hon',big:1,h:3.4}]);
// ---------- ひらいた すがた
Object.assign(NPOSE,{
hA(o,u){const P=o.g.P,q=sm01(clamp(u*1.2)),y=Math.sin(clamp(u*1.2)*PI)*.9;P.hL.position.set(-2.9*q,1.35+y-.75*q,-.4*q);P.hR.position.set(2.9*q,1.35+y-.75*q,-.4*q);P.hL.rotation.set(0,.5*q,.5*q);P.hR.rotation.set(0,-.5*q,-.5*q);const s=1-.42*q;P.hL.scale.setScalar(s);P.hR.scale.setScalar(s);P.kao.visible=u<.02;P.to.visible=u<.3},
hC(o,u){const P=o.g.P,n=clamp(u*1.6)*6;for(let i=0;i<6;i++){P['g'+i].visible=i>=n;P['c'+i].visible=i<n}const q=sm01(clamp((u-.4)/.6));P.mL.scale.x=P.mR.scale.x=1-.86*q},
hR(o,u){o.g.P.to.position.y=2.7*sm01(u)*1.0;o.g.P.to.scale.y=1-.82*sm01(u)},
hD(o,u){const q=sm01(u);o.g.P.tL.rotation.y=1.8*q;o.g.P.tR.rotation.y=-1.8*q},
hM(o,u){const q=sm01(u);o.g.P.tL.rotation.y=1.8*q;o.g.P.tR.rotation.y=-1.8*q;for(const k of['ho0','ho1','hi0','hi1'])o.g.P[k].position.y=1.6+2.4*q},
hK(o,u){for(let i=0;i<6;i++){const p=o.g.P['p'+i],s=i-2.5;p.position.set(s+s*2.4*u,Math.sin(u*PI)*(2.8+(i%3)*.9)-u*.8,-(1+(i%2)*2)*u*2);p.rotation.set(-u*(3+i),s*u,u*s*2);p.scale.setScalar(Math.max(.01,1-u*u))}o.g.P.kao.visible=u<.05;o.g.visible=u<1},
hO(o,u){o.g.b.position.z=-3.5*sm01(u);o.g.b.position.x=u>0&&u<1?.05*Math.sin(TT*50):0;o.g.visible=u<1},
hY(){},hE(){},hS(){}
});
for(let i=0;i<5;i++)NPOSE['hn'+i]=(o,u)=>{o.g.P.g.visible=u<.5;o.g.P.c.visible=u>=.5};
// ---------- なぞなぞの 文字の ゆか：5つの 字から 1つ、7だん
const MJ={x:6,z:118,w:4,d:18/7,n:7},MJQ=[[['本を 読む 時、ページに はさむ 物は？','しおり'],['紙を チョキチョキ 切る 物は？','はさみ'],['絵が いっぱいの 本は？','えほん'],['水で といて、絵に 色を ぬる 物は？','えのぐ']],[['けずると とがって、書くと ちびる 物は？','えんぴつ'],['まちがえた 字を 消して くれる 物は？','けしごむ'],['えんぴつたちの おうちは？','ふでばこ'],['おると、ツルに なる 紙は？','おりがみ']]],
MJS=[...new Set('しおりはさみえほんのぐぴつけごむふでばこがあいうかきくすせそたちてとなにぬねひへまめもやゆよられるろわ')];
let MJM=null;
function mjAt(){if(MJM)return MJM;const c=document.createElement('canvas');c.width=512;c.height=512;const q=c.getContext('2d');q.font='62px Pop,"Hiragino Maru Gothic ProN",sans-serif';q.textAlign='center';q.lineJoin='round';MJS.forEach((s,i)=>{const x=(i%8)*64+32,y=(i>>3)*64+54;q.fillStyle='#fff';q.font='54px Pop,"Hiragino Maru Gothic ProN",sans-serif';q.fillText(s,x,y-3)});const d=q.getImageData(0,0,512,512).data,t=new THREE.DataTexture(new Uint8Array(d.buffer.slice(0)),512,512,THREE.RGBAFormat);t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearFilter;t.needsUpdate=true;return MJM=new THREE.MeshBasicMaterial({map:t,transparent:true,vertexColors:true,depthWrite:false})}
// もんだいを えらび、まわりの 字を まぜる
function mjNew(k){const Q=[0,1].map(i=>{let q;do{q=pick(MJQ[i])}while(k&&k.Q&&k.Q[i]===q&&MJQ[i].length>1&&!k.f);return q}),W=[...Q[0][1],...Q[1][1]],all=MJQ.flat().map(q=>q[1]).join('');const R=W.map((w,r)=>{const L=[w];while(L.length<5){const s=Math.random()<.75?pick([...all]):pick(MJS);if(!L.includes(s))L.push(s)}for(let i=4;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}return L});return{Q,W,R}}
function mjMk(k){if(k.g){W3.grp.remove(k.g);k.g.traverse(o=>o.geometry&&o.geometry.dispose())}const g=new THREE.Group(),P=[],C=[],I=[],P2=[],U=[],C2=[],I2=[];for(let r=0;r<7;r++)for(let c=0;c<5;c++){const x=MJ.x+c*MJ.w,z=MJ.z-(r+1)*MJ.d,a=.1,i=P.length/3;P.push(x+a,.03,z+a,x+MJ.w-a,.03,z+a,x+MJ.w-a,.03,z+MJ.d-a,x+a,.03,z+MJ.d-a);for(let j=0;j<4;j++)C.push(1,1,1);I.push(i,i+2,i+1,i,i+3,i+2);const q=MJS.indexOf(k.R[r][c]),u=(q%8)/8,v=(q>>3)/8,X=x+MJ.w/2,Z=z+MJ.d/2,h=1.14,n=P2.length/3;P2.push(X-h,.05,Z-h,X+h,.05,Z-h,X+h,.05,Z+h,X-h,.05,Z+h);U.push(u,v,u+1/8,v,u+1/8,v+1/8,u,v+1/8);for(let j=0;j<4;j++)C2.push(.26,.2,.36,1);I2.push(n,n+2,n+1,n,n+3,n+2)}
 const A=new THREE.BufferGeometry();A.setAttribute('position',new THREE.Float32BufferAttribute(P,3));A.setAttribute('color',new THREE.Float32BufferAttribute(C,3));A.setIndex(I);const N=new Float32Array(P.length);for(let i=1;i<N.length;i+=3)N[i]=1;A.setAttribute('normal',new THREE.BufferAttribute(N,3));const m=new THREE.Mesh(A,MAT.gn);m.receiveShadow=true;const B=new THREE.BufferGeometry();B.setAttribute('position',new THREE.Float32BufferAttribute(P2,3));B.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));B.setAttribute('color',new THREE.Float32BufferAttribute(C2,4));B.setIndex(I2);const l=new THREE.Mesh(B,mjAt());l.renderOrder=1;g.add(m,l);W3.grp.add(g);k.g=g;k.cA=A.attributes.color;mjCo(k)}
// 色：まだ＝クリームと 水色の だんだら、正しく ふんだ 字＝みどり、とおった だん＝うすく
function mjCo(k){const c=new THREE.Color();for(let r=0;r<7;r++)for(let q=0;q<5;q++){const ok=k.R[r][q]===k.W[r],h=k.hi===r&&ok&&TT%1<.6;c.set(r<k.p?ok?'#8fe08a':'#e6dfcc':h?'#ffe45a':r<3?(q&1?'#fffaf0':'#fff0cc'):(q&1?'#eef6ff':'#dcecff'));for(let j=0;j<4;j++)k.cA.setXYZ((r*5+q)*4+j,c.r,c.g,c.b)}k.cA.needsUpdate=true}
const mjP=(x,z)=>x<MJ.x||x>=MJ.x+20||z>=MJ.z||z<MJ.z-18?null:[Math.floor((MJ.z-z)/MJ.d),Math.floor((x-MJ.x)/MJ.w)];
function mjT(dt){let k=W3.mj;if(!k||k.grp!==W3.grp){const o=k;k=W3.mj={...mjNew(o),grp:W3.grp,p:zf('hW')?7:zf('hW1')?3:0,f:0,g:null}}const nr=Math.abs(W3.pz-109)<26;if(!nr){if(k.g)k.g.visible=false;return}if(!k.g)mjMk(k);k.g.visible=true;if(zf('hW'))return;if(k.hi!==undefined&&(TT*2|0)!==k.hq){k.hq=TT*2|0;mjCo(k)}
 if(mode!=='map'||fd)return;const q=mjP(W3.px,W3.pz);if(!q||W3.safe>0&&q[0]>=k.p)return;const[r,c]=q;if(r<k.p)return;const ok=r===k.p&&k.R[r][c]===k.W[r],X=MJ.x+c*MJ.w+2,Z=MJ.z-(r+.5)*MJ.d;
 if(ok){k.p++;k.hi=undefined;SE.star(Math.min(6,r));for(let i=0;i<9;i++)W3.sc.pools[i%2?'kira':'hoshi'].add({x:X+rnd(-1.6,1.6),y:.3,z:Z+rnd(-1,1),s:rnd(.6,1),L:.7,vy:rnd(1.4,2.6),face:1,vr:4});if(k.p===3){fl.z_hW1=1;save();SE.gold();W3.tx={s:'「'+k.Q[0][1]+'」 せいかい！',t:0,L:1.3};k.f=0}else if(k.p===7){fl.z_hW=1;save();SE.rare(1);W3.tx={s:'「'+k.Q[1][1]+'」 せいかい！',t:0,L:1.5};toast('なぞなぞの ページを よみきった！');refresh()}mjCo(k)}
 else{k.f++;SE.no();SE.wsy();for(let i=0;i<10;i++)W3.sc.pools.moku.add({x:X+rnd(-1.8,1.8),y:.3,z:Z+rnd(-1,1),s:rnd(.7,1.2),L:.5,vy:rnd(1,2)});k.p=zf('hW1')?3:0;if(k.f>2)k.hi=k.p;if(k.f===3)toast('はじめの 字を 光らせて おくね');mjCo(k);modosu(16,zf('hW1')?MJ.z-3*MJ.d+1.0:119.6,'パタン！')}}
function mjU(){const k=W3.mj;if(!k||zf('hW')||W3.pz>124||W3.pz<98||W3.px>28)return;const a=k.p<3?0:1,[s,w]=k.Q[a],n=k.p-(a?3:0),W=W3.W,y=W3.H-SB-176,L=wrap(s,17,W-90);panel(22,y,W-44,L.length*24+72,20);L.forEach((l,i)=>tx(l,W/2,y+32+i*24,17,BR,{a:'center'}));const b=44,x0=W/2-(w.length*(b+8)-8)/2,Y=y+22+L.length*24;for(let i=0;i<w.length;i++){rr(x0+i*(b+8),Y,b,38,9);g.fillStyle=i<n?'#8fe08a':i===n?'#fff0a0':'#f0e6cc';g.fill();g.lineWidth=2.5;g.strokeStyle=i===n?'#e0861a':'#c8a878';g.stroke();if(i<n)tx(w[i],x0+i*(b+8)+b/2,Y+28,24,BR,{a:'center'})}}
// ---------- 色まぜ
const irG=()=>W3.ir&&W3.ir.grp===W3.grp?W3.ir:(W3.ir={grp:W3.grp,m:0,ng:0}),IRN={1:'赤',2:'青',4:'黄色',3:'むらさき',5:'みかん色',6:'みどり',7:'茶色'};
function irT(dt){const k=irG();if(!k.b){k.b=new THREE.Mesh(geo('irB',m=>m.add(G.sp(.36,14,11),'#ffffff',{sy:1.1}).add(G.co(.22,.34,10),'#ffffff',{y:.42})),new THREE.MeshLambertMaterial({color:'#fff',emissive:'#222'}));k.b.castShadow=true;W3.grp.add(k.b)}k.b.visible=k.m>0&&mode!=='talk';if(k.m){k.b.position.set(W3.px+.75,2.0+.1*Math.sin(TT*4),W3.pz);k.b.material.color.set(IRC[k.m]);if(Math.random()<dt*3)W3.sc.pools.tama.add({x:W3.px+.75,y:1.7,z:W3.pz,s:.3,L:.4,vy:-1})}}
function irU(){const k=W3.ir;if(!k||!k.m||mode!=='map')return;const[a,b]=W3.scr(W3.px+.75,2.75,W3.pz);tx(IRN[k.m],a,b,16,'#fff',{a:'center',o:'#43270f',w:5})}
// ---------- はかり
const tbG=()=>W3.tb&&W3.tb.grp===W3.grp?W3.tb:(W3.tb={grp:W3.grp,s:W3.tb?W3.tb.s:[0,0,0,0,0,0],a:0,ok:0,t:0}),tbS=()=>tbG().s,tbN=()=>HOW.reduce((a,w,i)=>a+(tbS()[i]?w:0),0);
function tbT(o,dt){const k=tbG(),P=o.g.P,on=o.open;if(on&&!k.fin){k.fin=1;k.s=HOW.map(w=>[4,7,9,15].includes(w)?1:0)}const n=tbN(),q=clamp((n-HOG)/22,-1,1)*.3;k.v=((k.v||0)+(q-k.a)*dt*26)*Math.pow(.03,dt);k.a+=k.v*dt*3;const y=2.3*Math.sin(k.a);P.bo.rotation.z=-k.a;P.sL.position.y=P.sL.y0+y;P.fu.position.y=P.fu.y0+y;P.sR.position.y=P.sR.y0-y;P.hari.rotation.z=-k.a*3;
 let j=0;HOW.forEach((w,i)=>{const e=ents('ho'+i);if(!e)return;const b=e.g.b,f=k.s[i],a=j;if(f)j++;const X=f?o.x+2.3+((a%3)-1)*.5-e.x:0,Z=f?o.z+1.5+((a/3|0)-.5)*.5-e.z:0,Y=f?1.32-y+(a>2?.1:0):0,s=f?.5:1,u=Math.min(1,dt*8);b.position.x=lerp(b.position.x,X,u);b.position.z=lerp(b.position.z,Z,u);b.position.y=lerp(b.position.y,Y,u);b.scale.setScalar(lerp(b.scale.x,s,u))});
 if(!on&&n===HOG&&mode==='map'&&!W3.nz){k.t+=dt;if(k.t>.9){k.t=0;nzPlay(2.6,(t)=>npose(o,clamp((t-1)/1.3)),[[0,()=>{SE.gold();W3.tx={s:'つりあった！',t:0,L:1.5}}],[1,()=>{SE.quake();nzPuff(o,18)}],[2,()=>SE.rare(1)]],()=>{nzOpen(o);for(const q of W3.ents)if(q.e.kd==='omori')q.open=1;toast('ピコーン！ はかりの 門が ひらいた！');nzNext()})}}else k.t=0;if(Math.abs(W3.pz-79)<9&&!on&&mode==='map')k.ht=(k.ht||0)+dt}
function omoriU(o,i){if(Math.abs(W3.pz-79)>13)return;const f=tbS()[i],b=o.g.b.position,[x,y]=W3.scr(o.x+b.x,b.y+(f?.36:.62),o.z+b.z+.4);tx(''+HOW[i],x,y+(f?5:7),f?15:22,'#3a4a78',{a:'center',o:'#fff',w:4});if(f&&!o.open){const[a,c]=W3.scr(o.x,.1,o.z);g.beginPath();g.ellipse(a,c,22,13,0,0,7);g.lineWidth=2.5;g.setLineDash([5,5]);g.strokeStyle='rgba(90,110,170,.7)';g.stroke();g.setLineDash([]);tx(''+HOW[i],a,c+5,14,'rgba(90,110,170,.9)',{a:'center'})}}
function hakariU(o){if(o.open||Math.abs(W3.pz-79)>13)return;const k=tbG(),P=o.g.P,[a,b]=W3.scr(o.x-2.3,P.fu.position.y+.5,o.z+2.1);tx(''+HOG,a,b+8,24,'#a5420a',{a:'center',o:'#fff',w:5});const[c,d]=W3.scr(o.x+2.3,P.sR.position.y-1.95,o.z+2.1);if(has('robo')){const n=tbN();rr(c-24,d-13,48,26,13);g.fillStyle=n===HOG?'#8fe08a':n>HOG?'#ff9a8a':'#fff';g.fill();g.lineWidth=2.5;g.strokeStyle=BR;g.stroke();tx(''+n,c,d+7,18,BR,{a:'center'});if(k.ht>50&&n<HOG&&Math.abs(W3.pz-79)<9){const i=[4,7,9,15].findIndex(w=>!tbS()[HOW.indexOf(w)]),e=i>=0&&ents('ho'+HOW.indexOf([4,7,9,15][i]));if(e){const[x,y]=W3.scr(e.x,1.9,e.z);tx('これかも？',x,y-3*Math.abs(Math.sin(TT*4)),14,'#ffe45a',{a:'center',o:'#7a1f12',w:5})}}}
 else{const[x,y]=W3.scr(o.x,4.4,o.z),R=21,Y=y-14-2.5*Math.sin(TT*3);g.beginPath();g.arc(x,Y,R,0,7);g.fillStyle='#fff';g.fill();g.lineWidth=3;g.strokeStyle='#c39a63';g.stroke();g.save();g.beginPath();g.arc(x,Y,R-2,0,7);g.clip();g.drawImage(kage('robo'),x-R,Y-R+2,R*2,R*2);g.restore();tx('？',x+R-3,Y-R+13,20,'#fff',{a:'center',o:'#7a1f12',w:5})}}
// ---------- ドミノと かけっこ
const DMP=[[24,71.1],[9.3,71.1],[9.3,66.9],[32.9,66.9],[32.9,61.1],[25,61.1],[25,58.7]],DML=(()=>{let s=0;const L=[0];for(let i=1;i<DMP.length;i++)L.push(s+=Math.hypot(DMP[i][0]-DMP[i-1][0],DMP[i][1]-DMP[i-1][1]));return L})(),DMT=DML[DML.length-1],DMN=Math.floor(DMT/.92),dmV=()=>4.35*(1-.055*Math.min(6,W3.dmf|0));
const dmAt=s=>{let i=1;while(i<DMP.length-1&&s>DML[i])i++;const a=DMP[i-1],b=DMP[i],l=DML[i]-DML[i-1],u=(s-DML[i-1])/l;return[lerp(a[0],b[0],u),lerp(a[1],b[1],u),Math.atan2(-(b[1]-a[1]),b[0]-a[0])]};
const dmS=(x,z)=>{let b=1e9,r=0;for(let s=0;s<=DMT;s+=1.2){const[a,c]=dmAt(s),d=Math.hypot(a-x,c-z);if(d<b-.01){b=d;r=s}}return r};
const DMQ=[new THREE.Matrix4(),new THREE.Matrix4()];
function dmT(dt){let k=W3.dm;if(!k||k.grp!==W3.grp){k=W3.dm={grp:W3.grp,on:0,s:-1,o:zf('hD')?1:0,fin:zf('hD')}}const o=ents('hD');if(!o)return;const to=k.on||zf('hD')?1:0;if(k.o!==to){k.o=to?Math.min(1,k.o+dt*1.6):Math.max(0,k.o-dt*6);npose(o,k.o)}
 const nr=W3.pz<92&&W3.pz>38;if(!k.im){if(!nr)return;k.im=new THREE.InstancedMesh(geo('domiN',DECO.domiN),MAT.toy,DMN);k.im.castShadow=k.im.receiveShadow=true;k.im.frustumCulled=false;W3.grp.add(k.im);k.dr=1}k.im.visible=nr;if(!nr)return;
 const st=ents('hd0');if(k.on&&mode==='map'){k.w-=dt;if(k.w<=0){k.s+=dmV()*dt;k.dr=1;const i=Math.floor(k.s/.92);if(i!==k.i){k.i=i;if(gate('dom',70))wood(60+[0,4,7,12][i%4],0,.05)}}
   const inG=W3.px>21&&W3.px<29&&W3.pz<58.2;if(inG&&W3.pz<57){k.on=0;k.fin=1;nzOpen(o);SE.win();W3.tx={s:'くぐりぬけた！',t:0,L:1.5};toast('ドミノより 早く ゴール！ 門は ずっと ひらいた まま');if(st)st.open=1;refresh();for(let i=0;i<20;i++)W3.sc.pools[i%2?'kira':'hoshi'].add({x:W3.px+rnd(-2,2),y:rnd(.5,2.5),z:W3.pz+rnd(-1,1),s:rnd(.7,1.2),L:1,vy:1.4,face:1,vr:3})}
   else if(k.s>=DMT){k.on=0;W3.dmf=(W3.dmf|0)+1;M.rows=rowsOf(M);SE.bell();SE.boom(1);W3.tx={s:'チリーン！ ガシャン！',t:0,L:1.3};nzPuff(o,16);nzPlay(1.3,()=>{},[],()=>{fade(()=>{W3.px=28.2;W3.pz=75.2;W3.ry=-PI/2;W3.trail=W3.trail.map((_,i)=>[28.2+i*.05,75.2,-PI/2]);step0();k.s=-1;k.dr=1},()=>{mode='map';toast(W3.dmf===1?'もう いちど！ まがり角は 内がわを 走ろう':W3.dmf===3?'ドミノが すこし ゆっくりに なったよ':'もう いちど！')})})}}
 if(st){const u=k.s>0||k.fin?1:0;st.g.P.ita.rotation.z=lerp(st.g.P.ita.rotation.z,u?1.2:0,Math.min(1,dt*9))}
 if(k.dr){k.dr=0;const[A,B]=DMQ;for(let i=0;i<DMN;i++){const[x,z,r]=dmAt(i*.92+.3),u=k.fin?1:clamp((k.s-i*.92)/.8);A.makeRotationY(r);A.setPosition(x,.02,z);B.makeRotationZ(-1.2*u*u);A.multiply(B);k.im.setMatrixAt(i,A)}k.im.instanceMatrix.needsUpdate=true}}
function dmU(){const k=W3.dm;if(!k||!k.on)return;const W=W3.W,y=W3.H-SB-54,x0=46,w=W-92,a=clamp(k.s/DMT),b=clamp(dmS(W3.px,W3.pz)/DMT);rr(x0-20,y-9,w+40,18,9);g.fillStyle='rgba(40,24,60,.75)';g.fill();rr(x0,y-4,w,8,4);g.fillStyle='#fff0d0';g.fill();for(const[u,s,c]of[[a,'ドミノ','#ee4036'],[b,'クマ','#a8622a']]){const x=x0+u*w;g.beginPath();g.arc(x,y,11,0,7);g.fillStyle=c;g.fill();g.lineWidth=3;g.strokeStyle='#fff';g.stroke();tx(s,x,y+(s==='クマ'?-18:30),14,'#fff',{a:'center',o:c,w:5})}}
// ---------- あみだの リボン
function amNew(k){const r=k.r,n=(r?13:9)-2*Math.min(2,k.f/3|0);let L,s0,tr;for(let z=0;z<200;z++){L=[];let c=-1;for(let i=0;i<n;i++){let q;do{q=Math.random()*4|0}while(q===c);c=q;L.push([q,AMS-2.4-(AMS-AMG-3.8)*i/(n-1)])}s0=Math.random()*5|0;tr=amTr(L,s0);if(tr.n>=(r?5:3)&&tr.c!==s0)break}k.L=L;k.gl=tr.c;
 if(k.g){W3.grp.remove(k.g);k.bg.dispose()}const g=k.g=new THREE.Group(),m=new Mod();for(let i=0;i<5;i++){m.add(G.bx(.8,.05,AMS-AMG),'#fffaf0',{x:AMX(i),y:.03,z:(AMS+AMG)/2}).add(G.bx(.54,.05,AMS-AMG),'#ff8ab8',{x:AMX(i),y:.045,z:(AMS+AMG)/2})}for(const[c,z]of L)m.add(G.bx(4.5,.05,.8),'#fffaf0',{x:AMX(c)+2.25,y:.035,z}).add(G.bx(4.6,.05,.54),'#ff8ab8',{x:AMX(c)+2.25,y:.05,z});k.bg=m.one();const o=new THREE.Mesh(k.bg,MAT.toy);o.receiveShadow=true;g.add(o);for(let i=0;i<5;i++){const q=mkToy(i===k.gl?'goalS':'goalX',DECO[i===k.gl?'goalS':'goalX']);q.position.set(AMX(i),0,AMG-.9);q.scale.setScalar(i===k.gl?1.1:.95);g.add(q);if(i===k.gl)k.st=q}W3.grp.add(g)}
// 線を たどる：とおる 点、まがった 数、さいごの 列
function amTr(L,s){let c=s,n=0;const P=[[AMX(c),AMS]];for(const[q,z]of L)if(q===c||q===c-1){P.push([AMX(c),z]);c=q===c?c+1:c-1;P.push([AMX(c),z]);n++}P.push([AMX(c),AMG]);return{P,n,c}}
function amT(dt){let k=W3.am;if(!k||k.grp!==W3.grp)k=W3.am={grp:W3.grp,r:zf('hM1')?1:0,f:0};const nr=W3.pz<46&&!zf('hM');if(!nr){if(k.g)k.g.visible=false;return}if(!k.g)amNew(k);k.g.visible=true;k.st.b.rotation.y=.4*Math.sin(TT*2);k.st.b.position.y=.1*Math.abs(Math.sin(TT*3));if(Math.random()<dt*5)W3.sc.pools.kira.add({x:k.st.position.x+rnd(-.8,.8),y:rnd(.5,2),z:k.st.position.z,s:rnd(.5,.9),L:.8,vy:.6,face:1,vr:3})}
const hosiT=o=>{if(o.open)return;const r=zf('hM1')?1:0;o.g.P.hi0.visible=r>0;o.g.P.hi1.visible=false};
const tamaT=(o,dt)=>{const k=W3.am;if(o.open){o.g.visible=false;return}if(k&&k.run===o.e.i)return;o.g.b.position.set(0,.05*Math.abs(Math.sin(TT*3+o.e.i)),0);o.g.b.rotation.set(0,0,0)};
// ---------- まいコマ・画面
Object.assign(MAPS.hon,{tick(dt){mjT(dt);irT(dt);dmT(dt);amT(dt)},ui(){if(mode!=='map')return;mjU();irU();dmU()}});
// ---------- しらべた 時
const miMode=()=>{mode='map'},ROB=['robo'];
Object.assign(NKD,{
awase(o){miniGo('awase',ok=>{if(ok){nzOpen(o);nzNext();toast('えあわせ できた！ 宝箱が 出て きた')}})},
sagasi(o){miniGo('sagasi',ok=>{if(ok){nzOpen(o);nzNext();toast('ページの 間から 宝箱が 出て きた！')}})},
sugo(o){if(!has('dice'))return talk(o.e.n,['すごろくの 台だ。でも、サイコロが ない。','近くで「コロコロ…」って 音が したよ。'],null,miMode);miniGo('sugo',ok=>{if(ok)nzPlay(2.2,(t)=>{W3.cz=lerp(W3.cz,46,.02)},[[0,()=>SE.up()],[.5,()=>{SE.quake();for(let i=0;i<26;i++)W3.sc.pools.moku.add({x:17+rnd(-3,3),y:.2,z:rnd(42,50),s:rnd(.7,1.3),L:.8,vy:rnd(.5,2)})}],[1.2,()=>{nzOpen(o);M.sc&&honHasi();SE.gold();W3.tx={s:'橋が かかった！',t:0,L:1.4}}]],()=>nzNext())})},
ink(o){const i=o.e.i,k=irG();if(!has('crayon'))return talk(o.e.n,i<3?['インクが 入って いる。でも、ぬる 子が いない。','色を ぬるのが すきな 子、どこかに いないかな。']:['きれいな 水が 入って いる。'],null,miMode);o.bo=.35;SE.bub();if(i===3){if(!k.m)return;k.m=0;SE.water();toast('きれいに あらった！')}else{if(k.m>>i&1){toast('もう '+IRN[1<<i]+'は まぜて あるよ');return}k.m|=1<<i;for(let q=0;q<8;q++)W3.sc.pools.tama.add({x:o.x+rnd(-.3,.3),y:1.2,z:o.z,s:.5,L:.5,vx:rnd(-1.6,1.6),vy:rnd(1.6,3),g:9})}},
nuri(o){const k=irG(),i=o.e.i,n=['イチゴ','みかん','はっぱ','ブドウ','クマ'][i];if(!has('crayon'))return talk(o.e.n,['まだ 白黒の 絵だ。色が ついたら すてきなのに。'],null,miMode);if(!k.m)return talk('クレヨン',[['「'+n+'」の 絵だよ。なに色に する？','インクの つぼで 色を つけて きて！'][0],'インクの つぼで 色を つけて きて！'],faceOf('crayon'),miMode);
 if(k.m===NUK[i]){k.m=0;k.ng=0;SE.gold();nzOpen(o);o.bo=.4;npose(o,1);nzPuff(o,14);const L=[0,1,2,3,4].filter(q=>zf('hn'+q)).length;if(L<5){W3.tx={s:pick(['ぴったり！','きれい！','すてき！']),t:0,L:.9};toast('絵が '+L+'まい できた！ あと '+(5-L)+'まい');return nzNext()}
  const d=ents('hC');return nzPlay(3.2,(t,dt)=>{npose(d,clamp((t-.7)/1.9));if(t>.7&&Math.random()<dt*30)W3.sc.pools[pick(['kira','heart','hoshi'])].add({x:d.x+rnd(-3,3),y:rnd(1,4),z:d.z+rnd(0,1),s:rnd(.7,1.2),L:1,vy:.8,face:1,vr:3})},[[.1,()=>{W3.tx={s:'ぜんぶ ぬれた！',t:0,L:1.3}}],[.7,()=>SE.up()],[1.6,()=>SE.up2()],[2.4,()=>SE.rare(2)]],()=>{nzOpen(d);toast('にじの 門に 色が もどった！');if(!fl.m_h1b)W3.mvq='h1b';nzNext()})}
 k.ng++;SE.no();o.sh=.35;const c=[['赤'],['赤','黄色'],['青','黄色'],['赤','青'],['赤','青','黄色']][i];toast(k.ng>2?n+'は、'+c.join('と ')+(c.length>1?'を まぜた 色だよ':'だけの 色だよ'):'うーん、'+n+'の 色と ちがうみたい')},
nijiG(o){talk(o.e.n,['白黒の にじが かかった 門だ。ひらかない。','まわりの 5まいの 絵に 正しい 色が つけば、にじも 色を 思い出すかも。'],null,miMode)},
omori(o){const i=o.e.i,s=tbS();if(!has('robo'))return talk(o.e.n,['「'+HOW[i]+'」と 書いて ある。ずっしり 重い。','はかりの でんげんが 入って いない。きかいに くわしい 子が いたら…。'],null,miMode);s[i]^=1;tbG().ht=Math.max(0,(tbG().ht||0)-4);if(s[i])SE.put();else SE.drop()},
hakari(o){talk(o.e.n,has('robo')?['左の お皿に、'+HOG+'の ふくろが のって いる。','左と 右が 同じ 重さに なれば、門が ひらく。おもりを えらんで のせよう。']:['大きな はかりの 門だ。でんげんが 切れて いる。','近くで「ピピッ…」って 音が しなかった？'],null,miMode)},
domi(o){const k=W3.dm;if(k.on||k.s>0)return;nzPlay(1.1,(t)=>{W3.me.b.rotation.x=.3*Math.sin(clamp(t/.6)*PI)},[[0,()=>{W3.tx={s:'よーい…',t:0,L:.9};SE.drum()}],[.9,()=>{SE.wsy();W3.tx={s:'ドン！',t:0,L:.7}}]],()=>{k.on=1;k.s=0;k.w=.9;k.i=0;M.rows=rowsOf(M);W3.safe=0})},
domoG(o){talk(o.e.n,['大きな 本の 門だ。上に ベルが ついて いる。','ドミノの 1まい目を たおすと、少しの 間だけ ひらくみたい。'],null,miMode)},
hosiG(o){talk(o.e.n,['星が 2つ ついた 門だ。','赤い 玉を 星の 台まで ころがすと、あかりが つく。2つ つけば ひらきそう。'],null,miMode)},
tama(o){const k=W3.am;if(!k||!k.L||W3.nz)return;const T=amTr(k.L,o.e.i),P=T.P,D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const L=D[D.length-1],V=8.5,tt=L/V+.5,ok=T.c===k.gl,b=o.g.b;k.run=o.e.i;let q0=0;
 nzPlay(tt+(ok?1.4:1.1),(t,dt)=>{const s=Math.min(L,Math.max(0,t-.3)*V);let i=1;while(i<D.length-1&&s>D[i])i++;const u=(s-D[i-1])/(D[i]-D[i-1]||1),x=lerp(P[i-1][0],P[i][0],u),z=lerp(P[i-1][1],P[i][1],u);b.position.set(x-o.x,.05,z-o.z);b.rotation.x=-s*1.5;if(i!==q0&&s<L){q0=i;SE.star(Math.min(6,i>>1))}if(Math.random()<dt*20)W3.sc.pools.kira.add({x,y:.4,z:z+.3,s:.5,L:.5,face:1});if(t>tt&&!ok){b.position.y=.05+Math.abs(Math.sin((t-tt)*6))*.8;b.rotation.z+=dt*8}},
 [[.1,()=>SE.up()],[tt,()=>{if(ok){SE.gold();W3.tx={s:k.r?'星が 2つ！':'星に とどいた！',t:0,L:1.3};for(let i=0;i<20;i++)W3.sc.pools[i%2?'hoshi':'kira'].add({x:P[P.length-1][0]+rnd(-1.5,1.5),y:rnd(.5,2.5),z:AMG+rnd(-1,1),s:rnd(.7,1.3),L:1,vy:1.6,face:1,vr:4})}else{SE.no();W3.tx={s:'ざんねん！',t:0,L:1}}}]],
 ()=>{k.run=-1;if(ok){if(!k.r){k.r=1;k.f=0;fl.z_hM1=1;save();amNew(k);toast('星が 1つ ついた！ つぎは もっと 長い リボン')}else{const d=ents('hM');nzPlay(2,(t)=>npose(d,clamp((t-.5)/1.2)),[[.1,()=>{d.g.P.hi1.visible=true;SE.star(6)}],[.5,()=>{SE.quake();nzPuff(d,18)}],[1.4,()=>SE.rare(2)]],()=>{nzOpen(d);for(const q of W3.ents)if(q.e.kd==='tama')q.open=1;toast('星の 門が ひらいた！');nzNext()})}}else{k.f++;amNew(k);toast(k.f%3===0?'リボンを すこし へらしたよ。ゆびで たどって みよう':'リボンが かわった！ もう いちど たどろう')}})}
});
// すごろくの 橋：とけた あとは 地図に 木の 橋を 足す（地図の 絵は はじめの まま）
function honHasi(){if(!zf('hY')||W3.hb===W3.grp)return;W3.hb=W3.grp;const m=new Mod();for(let i=0;i<8;i++)m.add(G.rb(5.7,.16,.9,.05,1),['#ff9a9a','#ffd98a','#a8dcff','#b8e8a8'][i%4],{x:0,y:-.02,z:-3.5+i}).add(G.st(.2,.09,.03),'#ffffff',{x:0,y:.07,z:-3.5+i,rx:-PI/2});for(const s of[-1,1])m.add(G.rb(.2,.3,8,.06,1),'#b87a40',{x:s*2.9,y:.05});const o=new THREE.Mesh(m.one(),MAT.toy);o.receiveShadow=true;o.position.set(17,0,46);W3.grp.add(o)}
{const t0=MAPS.hon.tick;MAPS.hon.tick=dt=>{t0(dt);honHasi()}}
// ---------- ミニゲームの ぶたい：図書室
const honSc=f=>mnSc((M0,g0)=>{for(let i=-9;i<9;i++)for(let j=-9;j<8;j++)g0.add(new THREE.PlaneGeometry(.98,.98).rotateX(-PI/2),(i+j)&1?'#d9a96c':'#cf9d60',{x:i+.5,z:j+.5});f(M0,mkRng(8))});
// ---------- えあわせ（8くみ。はじめに 少しだけ 見せる）
const awL=()=>12+3*Math.min(4,MN.f);
function awMk(){const m=MN;honSc((M0)=>{for(let i=-3;i<4;i++)DECO.hontate(sub(M0,i*3.6,-5.5,1.5,0))});m.me=mnFr(m.sc.g,'kuma',0);m.me.position.set(-1.2,0,2.6);m.fr=S.fr.slice(-3).map((k,i)=>{const o=mnFr(m.sc.g,k,i);o.position.set(.1+i*1.1,0,2.3+.3*(i%2));return o});awRe();mnSay('よく 見て おぼえて！',1.6)}
function awRe(){const m=MN,P=[...S.fr].sort(()=>Math.random()-.5).slice(0,6).map(k=>['f',k]);for(const k of['pachi','keshi','kata','kuki','nezu','awa'])if(P.length<8)P.push(['e',k]);m.K=[...P,...P].map(p=>({p,u:0,on:0,ok:0,r:Math.random()})).sort((a,b)=>a.r-b.r);m.ng=0;m.n=0;m.st='miru';m.w=2.4+.5*Math.min(3,m.f);m.sel=[];for(const c of m.K)c.on=1}
function awTap(i){const m=MN,c=m.K[i];if(m.st!=='go'||c.on||c.ok||m.sel.length>1)return;c.on=1;m.sel.push(c);SE.tap();if(m.sel.length===2){const[a,b]=m.sel;if(a.p[1]===b.p[1]){m.w=.35;m.hit=1}else{m.w=.85;m.hit=0}}}
function awUp(dt){const m=MN;for(const c of m.K){c.u=lerp(c.u,c.on||c.ok?1:0,Math.min(1,dt*14));if(c.pt>0)c.pt-=dt}if(m.st==='miru'){m.w-=dt;if(m.w<0){m.st='go';for(const c of m.K)c.on=0;SE.wsy()}}
 else if(m.st==='go'&&m.sel.length===2){m.w-=dt;if(m.w<0){const[a,b]=m.sel;m.sel=[];if(m.hit){a.ok=b.ok=1;a.pt=b.pt=.4;m.n++;SE.star(Math.min(6,m.n-1));if(m.n>=8){m.st='kati';m.w=1.9;SE.win();mnSay('ぜんぶ そろった！',1.6)}}else{a.on=b.on=0;m.ng++;SE.drop();if(m.ng>=awL()){m.st='mada';m.f++;SE.no()}}}}
 else if(m.st==='kati'){m.w-=dt;if(m.w<0)miniEnd(1)}[m.me,...m.fr].forEach((o,i)=>hop(o,m.t*7+o.ph,m.st==='kati'?1:.3,1));sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,3.2,12.5,0,3.3,0,38])}
function awUi(W,H){const m=MN,cw=Math.min(84,(W-50)/4),ch=cw*1.16,x0=(W-cw*4-24)/2,y0=ST+92;mnHead('のこり '+(8-m.n)+'くみ',W);m.K.forEach((c,i)=>{const x=x0+(i%4)*(cw+8),y=y0+(i>>2)*(ch+9),u=Math.abs(c.u*2-1),f=c.u>.5,s=1+(c.pt>0?.14*Math.sin(c.pt/.4*PI):0);g.save();g.translate(x+cw/2,y+ch/2);g.scale(Math.max(.04,u)*s,s);rr(-cw/2,-ch/2+3,cw,ch,12);g.fillStyle='rgba(60,30,0,.3)';g.fill();rr(-cw/2,-ch/2,cw,ch,12);g.fillStyle=f?c.ok?'#e8ffd8':'#fffaf0':'#5a6ae0';g.fill();g.lineWidth=3;g.strokeStyle=f?c.ok?'#6fc060':'#e2b06c':'#ffffff';g.stroke();if(f){const t=c.p[0]==='f'?frTh(c.p[1]):enTh(c.p[1]),q=cw*.98;g.drawImage(t,-q/2,-q/2+2,q,q)}else{tx('★',0,12,34,'#ffe45a',{a:'center'})}g.restore();if(m.st==='go'&&!c.on&&!c.ok)area(x-3,y-3,cw+6,ch+6,()=>awTap(i))});
 const y1=y0+4*(ch+9)+22,l=awL()-m.ng;if(m.st!=='mada')tx(m.st==='miru'?'場所を おぼえよう！':'あと '+l+'回 まちがえても だいじょうぶ',W/2,y1,17,l<4&&m.st==='go'?'#ffd0c0':'#fff',{a:'center',o:'rgba(67,39,15,.9)',w:6});if(m.st==='mada')miniMada(m,W,H,m.n,8,'つぎは 長めに 見せるね',awRe)}
// ---------- まちがいさがし（上と 下の たなを 見くらべる。3つ → 4つ）
const SGP=[v=>m=>{m.add(G.sp(.55,18,13),v?'#3a7ae8':'#ee4036',{y:.55}).add(G.to(.55,.09,TAU,26),'#fff6e0',{y:.55,rx:.4}).add(G.st(.2,.09,.04),'#ffe45a',{y:.62,z:.54})},
v=>m=>{const C=v?['#4a8fe8','#f0b03a','#d85a4a']:['#d85a4a','#4a8fe8','#f0b03a'];C.forEach((c,i)=>honN(m,(i-1)*.04,.2+i*.38,0,1.2,.34,.8,c,(i-1)*.12))},
v=>m=>{m.add(G.rb(.95,.95,.8,.08,1),'#ffb84a',{y:.48});if(v)m.add(G.sp(.18,10,8),'#fff6e0',{x:-.12,y:.56,z:.4,sz:.3}).add(G.sp(.18,10,8),'#fff6e0',{x:.12,y:.56,z:.4,sz:.3}).add(G.co(.27,.36,4),'#fff6e0',{y:.36,z:.4,rx:PI,sz:.3});else m.add(G.st(.32,.14,.05),'#fff6e0',{y:.5,z:.4})},
v=>m=>{m.add(G.cy(.58,.58,.26,26),'#5fc0b0',{y:.66,rx:PI/2}).add(G.cy(.48,.48,.28,26),'#fffdf6',{y:.66,rx:PI/2}).add(G.rb(.06,.36,.04,.02,1),INK,{y:.82,z:.17}).add(G.rb(.06,.28,.04,.02,1),'#ee4036',{x:v?-.12:.12,y:.66,z:.17,rz:PI/2});for(const s of[-1,1])m.add(G.cy(.06,.05,.2,6),'#4a9a8c',{x:s*.34,y:.08,rz:s*.3}).add(G.sp(.16,9,7),'#ffd23a',{x:s*.36,y:1.22,sy:.8})},
v=>m=>{m.add(G.cy(.42,.38,.75,18),'#7a8af0',{y:.38}).add(G.to(.42,.05,TAU,20),'#ffffff',{y:.76,rx:PI/2});(v?[[-.18,'#ee4036',.12],[.18,'#4cab55',-.1]]:[[-.2,'#ee4036',.14],[0,'#ffc21f',0],[.2,'#4cab55',-.12]]).forEach(([x,c,r])=>m.add(G.cy(.09,.09,.9,6),c,{x,y:.95,rz:r}).add(G.co(.09,.2,6),'#f7dfb4',{x:x-Math.sin(r)*.5,y:1.48,rz:r}))},
v=>m=>{m.add(G.cy(.44,.36,.85,22),'#ffffff',{y:.44}).add(G.cy(.4,.4,.04,20),'#8a5228',{y:.84}).add(G.to(.22,.07,TAU,16),'#ffffff',{x:v?-.5:.5,y:.46}).add(G.sp(.12,8,6),'#ff7a9a',{y:.46,z:.4,sz:.3})},
v=>m=>{m.add(G.cy(.42,.32,.55,18),'#d8774a',{y:.28}).add(G.cy(.04,.05,.6,6),'#4c9a50',{y:.8});for(let i=0;i<6;i++){const a=i*TAU/6;m.add(G.sp(.17,10,8),v?'#ffd23a':'#ff8ac0',{x:Math.cos(a)*.26,y:1.2+Math.sin(a)*.26,z:.05,sz:.4})}m.add(G.sp(.15,10,8),v?'#c8622a':'#ffe45a',{y:1.2,z:.1,sz:.5}).add(G.sp(.2,8,6),'#5fb45a',{x:.2,y:.72,sy:.4})},
v=>m=>{m.add(G.rb(.56,.56,.56,.06,1),'#ee5a4a',{x:-.3,y:.28}).add(G.rb(.56,.56,.56,.06,1),'#4a8fe8',{x:.32,y:.28}).add(G.rb(.56,.56,.56,.06,1),'#ffc93a',{y:.86});if(v)m.add(G.cy(.24,.24,.4,16),'#5fc070',{y:1.35});else m.add(G.co(.34,.46,4),'#5fc070',{y:1.36,ry:PI/4})},
v=>m=>{FACE='h';const q={add(ge,c,o={}){m.add(ge,c,o);return q}};MD('taiko')(m);FACE='n';if(v){m.part('rb',0,.98,.16);for(const s of[-1,1])m.add(G.sp(.12,10,8),'#ff5a9a',{x:s*.13,sx:1.2,sz:.5,rz:s*.4});m.add(G.sp(.06,8,6),'#ffe45a',{z:.04})}},
v=>m=>{const s=v?-1:1;m.add(G.sp(.44,16,12),'#ffd836',{y:.4,sy:.85,sx:1.2}).add(G.sp(.3,14,11),'#ffd836',{x:s*.28,y:.95}).add(G.co(.12,.28,8),'#ff8a2a',{x:s*.64,y:.92,rz:-s*PI/2}).add(G.sp(.05,7,5),INK,{x:s*.42,y:1.02,z:.24}).add(G.co(.16,.3,8),'#ffd836',{x:-s*.55,y:.6,rz:s*.9})},
v=>m=>{m.add(G.cy(.4,.46,.16,18),'#a8703a',{y:.08}).add(G.cy(.035,.035,1.4,6),'#fff3d0',{y:.8}).add(G.sp(.07,8,6),GOLD,{y:1.52}).add(G.rb(.66,.44,.05,.02,1),'#ee4036',{x:v?-.36:.36,y:1.24}).add(G.st(.14,.06,.02),'#fff3a0',{x:v?-.36:.36,y:1.24,z:.03})},
v=>m=>{m.add(G.rb(1.2,.7,.5,.06,1),'#ffd23a',{y:.36});(v?['#ee4036','#4cab55','#3a7ae8','#ff8ac0']:['#ee4036','#3a7ae8','#4cab55','#ff8ac0']).forEach((c,i)=>m.add(G.cy(.11,.11,.55,8),c,{x:-.4+i*.27,y:.8}).add(G.co(.1,.18,8),c,{x:-.4+i*.27,y:1.16}))}];
const SGX=i=>(i%4-1.5)*1.62,SGY=(p,i)=>(p?0:5.35)+((i>>2)?0:2.25);
function sgMk(){const m=MN;mnSc((M0,g0)=>{g0.add(new THREE.PlaneGeometry(40,40),'#8a5a34',{z:-1.4,y:5});for(const p of[0,1]){const y0=p?0:5.35;M0.add(G.rb(7.1,4.75,.2,.1,1),p?'#e8f4ff':'#fff4dc',{y:y0+2.25,z:-1.05});for(const y of[0,2.25,4.55])M0.add(G.rb(7.3,.2,1.9,.05,1),'#b87a40',{y:y0+y-.1,z:-.2});for(const s of[-1,1])M0.add(G.rb(.24,4.8,1.9,.05,1),'#a8703a',{x:s*3.6,y:y0+2.22,z:-.2})}});m.r=0;sgRe();mnSay('まちがいを さがそう！',1.5)}
function sgRe(){const m=MN;for(const o of m.O||[])for(const q of o.g)m.sc.g.remove(q);const L=SGP.map((_,i)=>[i,Math.random()]).sort((a,b)=>a[1]-b[1]).slice(0,8).map(q=>q[0]),n=m.r?4:3,D=[...Array(8).keys()].sort(()=>Math.random()-.5).slice(0,n);m.O=L.map((k,i)=>{const d=D.includes(i),v=Math.random()<.5?1:0,gs=[0,1].map(p=>{const w=d&&p?1-v:v,q=mkToy('sg'+k+'_'+w,SGP[k](w));q.scale.setScalar(k===8?1.55:1.08);q.position.set(SGX(i),SGY(p,i),0);m.sc.g.add(q);return q});return{i,d,g:gs,ok:0}});m.n=0;m.N=n;m.ng=0;m.st='go';m.ps=[]}
function sgTap(i,p){const m=MN,o=m.O[i];if(m.st!=='go'||o.ok||m.t<.6)return;if(o.d){o.ok=.001;m.n++;SE.star(m.n+1);for(let j=0;j<10;j++)m.P[j%2?'kira':'hoshi'].add({x:SGX(i)+rnd(-.6,.6),y:SGY(j%2,i)+rnd(.3,1.4),z:.8,s:.6,L:.7,vy:1.2,face:1,vr:4});if(m.n>=m.N){if(m.r){m.st='kati';m.w=1.9;SE.win();mnSay('ぜんぶ 見つけた！',1.6)}else{m.st='tugi';m.w=1.5;SE.gold();mnSay('いいぞ！ もう 1まい！',1.3)}}}else{m.ng++;SE.no();m.ps.push({i,p,t:0});if(m.ng>=4){m.st='mada';m.f++}}}
function sgUp(dt){const m=MN;for(const q of m.ps)q.t+=dt;m.ps=m.ps.filter(q=>q.t<.8);if(m.st==='tugi'){m.w-=dt;if(m.w<0){m.r=1;sgRe()}}else if(m.st==='kati'){m.w-=dt;if(m.w<0)miniEnd(1)}for(const o of m.O){if(o.ok)o.ok+=dt;for(const q of o.g)q.b.position.y=o.ok?Math.abs(Math.sin(o.ok*6))*.18:0}sunR(m.sc,9);sunTo(m.sc,0,2);mnCam([0,5.4,22.5,0,5.2,0,40])}
function sgUi(W,H){const m=MN;mnHead('まちがい '+m.n+'／'+m.N,W);for(const p of[0,1]){const[a,b]=W3.scr(-3.5,(p?0:5.35)+4.42,.9);rr(a+2,b-4,34,24,12);g.fillStyle=p?'#3a7ae8':'#ee7a2a';g.fill();tx(p?'下':'上',a+19,b+14,15,'#fff',{a:'center'})}for(const o of m.O)for(const p of[0,1]){const[a,b]=W3.scr(SGX(o.i),SGY(p,o.i)+.75,.4),R=Math.abs(W3.scr(1,0,0)[0]-W3.scr(0,0,0)[0])*.8;if(m.st==='go'&&!o.ok)area(a-R,b-R*1.2,R*2,R*2.3,()=>sgTap(o.i,p));if(o.ok){const u=Math.min(1,o.ok*5);g.beginPath();g.arc(a,b,R*(1.3-.3*u),0,TAU*u);g.lineWidth=6;g.strokeStyle='#fff';g.stroke();g.lineWidth=4;g.strokeStyle='#ee3a4a';g.stroke()}}
 for(const q of m.ps){const[a,b]=W3.scr(SGX(q.i),SGY(q.p,q.i)+.75,.4);g.globalAlpha=Math.min(1,(.8-q.t)*3);tx('×',a,b+22,60,'#3a7ae8',{a:'center',o:'#fff',w:8});g.globalAlpha=1}
 if(m.st==='go'){const l=4-m.ng;tx('上と 下で ちがう 物を タップ！',W/2,H-SB-54,17,'#fff',{a:'center',o:'rgba(67,39,15,.9)',w:6});tx('あと '+l+'回 まちがえると やりなおし',W/2,H-SB-30,13.5,l<2?'#ffb0a0':'#ffe9c0',{a:'center',o:'rgba(67,39,15,.9)',w:5})}
 if(m.st==='mada')miniMada(m,W,H,m.n,m.N,'新しい たなで もう いちど',sgRe)}
// ---------- すごろく（サイコロ 2つから 1つ えらぶ。5回で ゴール）
const SUG=18,SUS={3:2,5:-3,7:-7,9:3,11:-4,13:-3,16:-6,17:-5},suT=()=>5+Math.min(4,MN.f),suX=i=>{const r=i/4|0,c=r%2?3-i%4:i%4;return[(c-1.5)*1.42,3.3-r*1.62]};
function suMk(){const m=MN;mnSc((M0,g0)=>{g0.add(new THREE.PlaneGeometry(40,40).rotateX(-PI/2),'#2f3f8f',{y:-.3}).add(new THREE.PlaneGeometry(6.6,9.4).rotateX(-PI/2),'#f3e2b8',{y:.02,z:0});M0.add(G.rb(6.9,.3,9.7,.12,1),'#b87a40',{y:-.16});for(let i=0;i<=SUG;i++){const[x,z]=suX(i),s=SUS[i];M0.add(G.rb(1.24,.14,1.36,.06,1),i===0?'#ffffff':i===SUG?'#ffd84a':s>0?'#8ac8ff':s<0?'#ff9a9a':i%2?'#fff8ea':'#ffe9c0',{x,y:.08,z});if(i<SUG){const[a,b]=suX(i+1);M0.add(G.rb(a===x?.2:.3,.05,a===x?.4:.2,.02,1),'#c8883a',{x:(x+a)/2,y:.05,z:(z+b)/2})}if(i===SUG)M0.add(G.cy(.04,.04,1.6,6),'#fff3d0',{x:x+.35,y:.9,z:z-.3}).add(G.rb(.6,.4,.05,.02,1),'#ee4036',{x:x+.66,y:1.5,z:z-.3})}for(const[d,x,z,s]of[['pentate',-4.4,-4.6,1],['keshiB',4.4,-3.6,1],['enpitsu',4.5,3,1],['lampB',-4.5,2.4,.9]])if(DECO[d])DECO[d](sub(M0,x,z,s,0))});m.me=mnFr(m.sc.g,'kuma',0);m.di=mnFr(m.sc.g,'dice',1);m.me.scale.multiplyScalar(.62);m.di.scale.multiplyScalar(.6);suRe();mnSay('ゴールを めざそう！',1.4)}
function suRe(){const m=MN;m.st='go';m.p=0;m.x=[...suX(0)];m.n=0;m.d=null;m.q=[]}
function suRoll(){const m=MN;if(m.st!=='go'||m.t<.5)return;m.st='koro';m.w=.75;SE.wsy();m.d=[1,1]}
function suPick(i){const m=MN;if(m.st!=='sel')return;SE.ok();m.st='move';m.n++;m.i=i;m.q=[];const a=m.p,b=Math.min(SUG,a+m.d[i]);for(let k=a+1;k<=b;k++)m.q.push(k);m.sp=SUS[b]||0;m.to=b;m.w=0}
function suUp(dt){const m=MN;if(m.st==='koro'){m.w-=dt;if((m.w*20|0)!==m.kq){m.kq=m.w*20|0;m.d=[1+Math.random()*6|0,1+Math.random()*6|0];if(gate('sai',60))SE.tap()}if(m.w<0){m.st='sel';SE.put()}}
 else if(m.st==='move'){m.w-=dt;if(m.w<=0){if(m.q.length){m.fr=[...suX(m.p)];m.p=m.q.shift();m.w=.24;SE.star(Math.min(6,m.p%7))}else if(m.sp){const s=m.sp;m.sp=0;m.w=.7;mnSay(s>0?s+'つ すすむ！':-s>=m.p?'ふりだしへ もどる…':-s+'つ もどる…',.9);s>0?SE.up():SE.no();const b=clamp(m.p+s,0,SUG),d=s>0?1:-1;for(let k=m.p+d;d>0?k<=b:k>=b;k+=d)m.q.push(k)}else if(m.p>=SUG){m.st='kati';m.w=1.9;SE.win();mnSay('ゴール！',1.6)}else if(m.n>=suT()){m.st='mada';m.f++;SE.no()}else m.st='go'}}
 else if(m.st==='kati'){m.w-=dt;if(m.w<0)miniEnd(1);if(Math.random()<dt*24)m.P[pick(['kira','heart','hoshi'])].add({x:m.x[0]+rnd(-1.4,1.4),y:rnd(.5,2.4),z:m.x[1]+rnd(-.6,.8),s:.6,L:.9,vy:1,face:1,vr:3})}
 const[tx0,tz]=suX(m.p),u=Math.min(1,dt*13);m.x[0]=lerp(m.x[0],tx0,u);m.x[1]=lerp(m.x[1],tz,u);const d=Math.hypot(m.x[0]-tx0,m.x[1]-tz);m.me.position.set(m.x[0]-.22,.15+Math.min(.5,d)*.9,m.x[1]+.1);m.di.position.set(m.x[0]+.34,.15+Math.min(.5,d)*.7,m.x[1]-.12);hop(m.me,m.t*8,m.st==='kati'?1:.3,1);hop(m.di,m.t*8+1,m.st==='kati'?1:.3,1);sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,19.4,11.6,0,0,1.7,34])}
const suSai=(x,y,s,n,on)=>{rr(x,y+5,s,s,16);g.fillStyle='rgba(40,20,60,.4)';g.fill();rr(x,y,s,s,16);g.fillStyle='#fff';g.fill();g.lineWidth=on?4.5:3;g.strokeStyle=on?'#ffb01f':'#c8b8a0';g.stroke();const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];for(const[a,b]of P){g.beginPath();g.arc(x+s/2+a*s*.25,y+s/2+b*s*.25,n===1?s*.14:s*.085,0,7);g.fillStyle=n===1?'#ee4036':INK;g.fill()}};
function suUi(W,H){const m=MN,y=H-SB-128;mnHead('あと '+(suT()-m.n)+'回',W);for(let i=0;i<=SUG;i++){const[x,z]=suX(i),[a,b]=W3.scr(x,.16,z+.36),s=SUS[i];const T=i===0?'スタート':i===SUG?'ゴール':s?(s>0?s+'つ すすむ':-s>=i?'ふりだし':-s+'つ もどる'):''+i;tx(T,a,b+4,s||i===0||i===SUG?11.5:15,s>0?'#1a5a9a':s<0?'#a5201a':BR,{a:'center'})}
 if(m.st==='sel'||m.st==='move'){const q=m.st==='sel'?m.d.map(d=>Math.min(SUG,m.p+d)):[];q.forEach((k,j)=>{const[x,z]=suX(k),[a,b]=W3.scr(x,.16,z);g.beginPath();g.ellipse(a,b,27+2*Math.sin(TT*7),20,0,0,7);g.lineWidth=4;g.strokeStyle=j?'#a06bd8':'#ff8a2a';g.stroke()})}
 if(m.st==='go'){btn(W/2-110,y+8,220,62,'サイコロを ふる',suRoll,{c:'r',z:21});HIT.main=suRoll}else if(m.st==='koro'||m.st==='sel'||m.st==='move'){const s=78;for(const i of[0,1]){const x=W/2+(i?18:-18-s);if(m.st==='move'&&m.i!==i)continue;suSai(x,y,s,m.d[i],m.st==='sel');if(m.st==='sel'){rr(x-3,y-3,s+6,s+6,19);g.lineWidth=4;g.strokeStyle=i?'#a06bd8':'#ff8a2a';g.stroke();area(x-14,y-14,s+28,s+34,()=>suPick(i))}}if(m.st==='sel')tx('どっちで すすむ？',W/2,y-20,19,'#ffe45a',{a:'center',o:'rgba(40,20,80,.9)',w:6})}
 if(m.st==='mada')miniMada(m,W,H,m.p,SUG,'つぎは 1回 おおく ふれるよ',suRe)}
Object.assign(MNK,{awase:[awMk,awUp,awUi],sagasi:[sgMk,sgUp,sgUi],sugo:[suMk,suUp,suUi]});
// ---------- ムービー
{const chz=F=>{const f=fl;fl=F;const m={...MAPS.hon,sc:null,rows:null};buildMap(m);const s=m.sc;for(const e of EV.hon)if(e.k==='gt'&&DECO[e.md]&&e.kd!=='kaku'){const g=mkToy('gt_'+e.id,DECO[e.md]),o={e,g};g.position.set(e.at[0]*2,0,e.at[1]*2);if(e.id==='hC')npose(o,F.z_hC?1:0);else if(e.kd==='nuri')npose(o,F.z_hC?1:0);else if(e.id==='hM'||e.id==='hD'||e.id==='hR')npose(o,0);if(e.id==='hM')g.P.hi0.visible=g.P.hi1.visible=false;s.add(g)}
  const im=new THREE.InstancedMesh(geo('domiN',DECO.domiN),MAT.toy,DMN),A=new THREE.Matrix4();for(let i=0;i<DMN;i++){const[x,z,r]=dmAt(i*.92+.3);A.makeRotationY(r);A.setPosition(x,.02,z);im.setMatrixAt(i,A)}im.castShadow=true;s.add(im);
  const g0=W3.grp;W3.grp=new THREE.Group();const k={...mjNew(null),p:0};W3.grp=s;mjMk(k);W3.grp=g0;fl=f;return s};
 BUTAI.hon2=()=>chz({});
 const kaoA=(L,f)=>Object.fromEntries(L.map(k=>[k,f])),kiz=(E,dt,n,B,o)=>{if(Math.random()<dt*n)E.P[pick(o||['kira','hoshi','heart'])].add({x:rnd(B[0],B[1]),y:rnd(B[2],B[3]),z:rnd(B[4],B[5]),s:rnd(.14,.32),L:rnd(1,1.9),vy:-1,vx:rnd(-.4,.4),face:1,vr:rnd(-3,3)})};
 const HRC=['#ff6a7a','#ff9f4a','#ffe45a','#6fd07a','#5ab7f0','#a08aff'];
 // 着いた 時
 EIGA.h1a=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(-6),R=fl.c_hon;return{kao:{kuma:['n','o','h'],...kaoA(F,['o','h'])},cut:[
  {d:3.4,st:'hon2',so:'op1',ld:['hiru'],sun:[21,132,10],in(E){E.put('ku','kuma','n',21,136,PI);F.forEach((k,i)=>E.put(k,k,'o',21,138,PI))},up(E,t,u,dt){const q=Math.min(t,1.7);at(E.a.ku,21,136.6-q*1.5,PI);t<1.7?aruku(E.a.ku,t,10):(kaoF(E.a.ku,'o'),E.a.ku.b.rotation.x=-.2*seg(t,1.7,2.1),tobu(E.a.ku,t,1.8,.3,.4));F.forEach((k,i)=>{at(E.a[k],21+(i%2?.65:-.65)*(1+(i>>1)*.35),138+(i>>1)*.8-q*1.5,PI);t<1.7?aruku(E.a[k],t+i*.13,10):(E.a[k].b.rotation.x=-.2*seg(t,1.75+i*.05,2.2),tobu(E.a[k],t,1.9+i*.07,.3,.4))});kiz(E,dt,8,[16,26,1.4,4,126,134],['kira'])},cam:(t,u)=>mixA([19,.7,124.5,21,1.3,134,33],[22.8,.8,126.2,21,1.5,133.6,31],sm01(u)),fk:[[1.8,3.3,'うわあ…/本が ビルみたい！','ku',1.75]],sd:[[1.8,()=>SE.voice(71)]]},
  {d:5.2,st:'hon2',sun:[17,108,24],in(E){},up(E,t,u,dt){kiz(E,dt,12,[4,36,3,9,80,122],['kira','hoshi'])},cam:(t,u)=>mixA([21,2.6,134,20,2,118,40],[17,34,112,18,0,72,46],sm01(clamp((t-.4)/4.3))),tx:[[.7,2.7,R?'本だなの 国は…':'本と 本の すき間の むこうは…'],[2.9,5.1,R?'新しい ページで いっぱいに なって いました！':'絵本が いっぱいの、本だなの 国！']],sd:[[1.0,()=>SE.up()]]},
  {d:3.8,st:'hon2',sun:[20,68,20],in(E){},up(E,t,u,dt){kiz(E,dt,8,[6,34,1,5,56,76],['kira'])},cam:(t,u)=>mixA([8,9,79,10,0,69,40],[32,9.5,74,22,0,62,40],sm01(u)),tx:[[.2,3.7,'なぞなぞの ページに、ドミノ どおり…/頭を つかう 仕掛けが 待って います。']]},
  {d:3.7,st:'hon2',tr:'pika',sun:[21,131,8],in(E){E.put('ku','kuma','h',20.3,131.8,.2);F.slice(0,4).forEach((k,i)=>E.put(k,k,'h',[18.2,24.3,17.3,25.3][i],[130.4,130.6,129.2,129.4][i],i%2?-.4:.4));const o=mkToy('popN',DECO.popN);o.position.set(22.3,0,130.2);o.scale.setScalar(.6);E.bk=E.add(o)},up(E,t,u,dt){const q=t<.7?0:eB(clamp((t-.7)/.5));E.bk.P.siro.scale.set(1,Math.max(.01,q),1);if(t>.7&&t<.8)for(let i=0;i<5;i++)E.P.hoshi.add({x:22.3+rnd(-.9,.9),y:rnd(.5,1.9),z:130.8,s:rnd(.3,.6),L:.9,vy:rnd(.6,1.6),face:1,vr:4});tobu(E.a.ku,t,.85,.6,.5);tobu(E.a.ku,t,2.1,.5,.45);F.slice(0,4).forEach((k,i)=>{tobu(E.a[k],t,.9+i*.06,.5,.5);tobu(E.a[k],t,2.15+i*.07,.45,.45)});if(t>.8)kiz(E,dt,14,[18,25,2,4.4,129,132])},cam:(t,u)=>mixA([21.6,1.5,142.4,21.3,1.45,130.5,38],[21.0,1.3,141,21.3,1.45,130.5,37],sm01(u)),fk:[[.9,1.95,'とび出したー！','ku',1.75],[2.1,3.6,'さあ、つぎの ページへ！','ku',1.75]],sd:[[.7,()=>{SE.lid();SE.rare(1)}],[.9,()=>SE.voice(73)],[2.1,()=>SE.voice(69)],[2.2,()=>SE.drum()]]}
 ]}};
 // にじの すべり台
 EIGA.h1b=()=>{const F=S.fr.filter(k=>k!=='crayon'&&k!=='hajime').slice(-4),NS=30,RR=5.6,arc=u=>{const a=PI*(1-u);return[Math.cos(a)*RR,Math.sin(a)*RR*.92,a]},
  niji=E=>{E.nj=[];for(let i=0;i<NS;i++){const g=mkToy('njs'+i,m=>{const a=PI*(1-(i+.5)/NS);HRC.forEach((c,j)=>{const r=RR+.55-j*.22;m.add(G.rb(.62*r/RR,.24,1.5,.03,1),c,{x:Math.cos(a)*r,y:Math.sin(a)*r*.92,rz:a+PI/2,e:.45})})});E.add(g);E.nj.push(g)}};
  return{kao:{kuma:['o','h','n'],crayon:['n','h'],...kaoA(F,['o','h'])},cut:[
  {d:3.0,st:'f_hon',so:'op3',ld:['hiru'],sun:[0,1,9],in(E){E.put('cr','crayon','n',-.2,1.4,.2,1.7);E.put('ku','kuma','o',2.2,.6,-.6);F.forEach((k,i)=>E.put(k,k,'o',[-2.4,-3.2,3.3,-1.7][i],[.4,1.5,1.8,-.8][i],i%2?.5:.3))},up(E,t,u,dt){furu(E.a.cr,t,8,.1);tobu(E.a.cr,t,.5,.4,.4);tobu(E.a.cr,t,1.5,.8,.5);F.forEach((k,i)=>furu(E.a[k],t+i,4,.05))},cam:(t,u)=>mixA([-1.5,1.6,12.5,.1,1.3,0,33],[1.0,1.5,11.4,.1,1.3,0,31],sm01(u)),fk:[[.3,1.4,'白黒は、もう おしまい！','cr',1.5],[1.5,2.95,'大きな にじ、かいちゃうよ〜！','cr',1.6]],sd:[[.3,()=>SE.voice(76)],[1.5,()=>{SE.voice(79);SE.up()}]]},
  {d:4.6,st:'f_hon',sun:[0,-2,14],in(E){niji(E);E.nj.forEach(g=>g.visible=false);E.put('cr','crayon','h',-5,0,PI/2,1.7);E.put('ku','kuma','o',0,3.4,PI);F.forEach((k,i)=>E.put(k,k,'o',[-1.3,1.3,-2.5,2.5][i],[3.8,3.7,4.4,4.3][i],PI))},up(E,t,u,dt){const v=sm01(clamp((t-.4)/3.3)),[x,y,a]=arc(v);E.nj.forEach((g,i)=>{g.visible=i/NS<v});E.a.cr.position.set(x,y+.75,0);E.a.cr.rotation.set(0,PI/2,0);E.a.cr.b.rotation.x=a-PI/2+0;for(let i=0;i<2;i++)if(v>0&&v<1&&Math.random()<dt*40)E.P[pick(['kira','hoshi','heart'])].add({x:x+rnd(-.4,.4),y:y+rnd(0,.6),z:rnd(-.6,.6),s:rnd(.4,.8),L:.9,vy:rnd(-1,.6),face:1,vr:4});F.concat('ku').forEach((k,i)=>{const g=E.a[k];g.b.rotation.x=-.25*seg(t,.5,1.4);if(t>3.6)tobu(g,t,3.7+i*.06,.5,.45)})},cam:(t,u)=>mixA([-2.4,1.3,19.5,-1.4,3.0,0,40],[.6,1.2,20.5,0,3.4,0,42],sm01(u)),tx:[[.4,2.4,'きゅっ、きゅっ、きゅーーっ！'],[2.8,4.5,'空に 大きな にじが かかりました。']],sd:[[.4,()=>SE.up()],[1.6,()=>SE.up2()],[3.6,()=>SE.gold()]]},
  {d:3.6,st:'f_hon',tr:'pika',sun:[0,0,14],in(E){niji(E);E.put('ku','kuma','h',0,0,PI/2);E.put('cr','crayon','h',0,0,PI/2,1.5);F.forEach(k=>E.put(k,k,'h',0,0,PI/2))},up(E,t,u,dt){['ku','cr',...F].forEach((k,i)=>{const v=clamp(.38+Math.pow(Math.max(0,t-i*.24)/3.3,1.5)*.6,0,.985),[x,y,a]=arc(v),g=E.a[k];g.visible=true;g.position.set(x+Math.cos(a)*.45,y+Math.sin(a)*.6,(i%2?.25:-.25));g.rotation.set(0,PI/2,0);g.b.rotation.x=(PI/2-a)*.85;g.b.position.y=.04*Math.sin(t*20+i);if(Math.random()<dt*9)E.P[pick(['kira','heart'])].add({x,y:y+.3,z:rnd(-.5,.5),s:.4,L:.6,face:1,vy:.3})})},cam:(t,u)=>{const v=clamp(.38+Math.pow(t/3.3,1.5)*.6,0,.985),[x,y]=arc(v);return[x+1.2,y*.7+1.6,15,x-.6,y*.8+.5,0,37]},fk:[[.3,1.6,'わーい！/すべり台だ〜！','ku',1.7],[1.8,3.3,'ひゃっほーい！','cr',1.2]],sd:[[.3,()=>SE.voice(72)],[.5,()=>SE.wsy()],[1.8,()=>SE.voice(79)]]},
  {d:2.9,st:'f_hon',sun:[1,1,9],in(E){niji(E);E.nj.forEach(g=>g.position.set(-3.8,0,-3));E.put('ku','kuma','h',1.05,1.6,-.1);E.put('cr','crayon','h',-1.05,2.0,.2,1.5);F.forEach((k,i)=>E.put(k,k,'h',[-2.0,3.0,-3.0,.5][i],[1.1,1.0,2.2,.2][i],i%2?-.3:.3))},up(E,t,u,dt){let i=0;for(const k in E.a){tobu(E.a[k],(t+i*.13)%.95,.15,.42,.42);i++}kiz(E,dt,18,[-4,4,2,4.6,0,3])},cam:(t,u)=>mixA([.8,1.7,14.2,0,1.8,0,37],[-.4,1.6,13.4,0,1.8,0,37],sm01(u)),fk:[[.4,2.8,'また みんなで かこうね！','cr',1.5]],sd:[[.4,()=>SE.voice(78)],[.6,()=>SE.gold()]]}
 ]}};
 // ボスの あと：絵本の お医者さん
 EIGA.h1c=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(-6),yab=(E,x,z,s=1)=>{const o=mkToy('yabuN',DECO.yabuN);o.position.set(x,0,z);o.scale.setScalar(s);o.P.h.visible=false;return E.add(o)};return{kao:{waniN:['n'],kuma:['o','s','h'],...kaoA(F,['s','h'])},cut:[
  {d:3.8,st:'machi',tr:'kuro',so:'op2',ld:['asa'],sun:[15,18,10],in(E){E.put('ku','kuma','s',15,19.4,.1);E.bk=yab(E,15,18,.95);F.forEach((k,i)=>E.put(k,k,'s',[13.1,16.9,12,18,13.9,16.2][i],[18.6,18.5,19.6,19.5,16.9,16.9][i],i%2?-.4:.4))},up(E,t,u,dt){const q=.28+.03*Math.sin(t*5);E.bk.P.l.rotation.z=q;E.bk.P.r.rotation.z=-q;E.bk.P.l.position.x=-.35;E.bk.P.r.position.x=.35;furu(E.a.ku,t,6,.06);F.forEach((k,i)=>furu(E.a[k],t+i,4,.05))},cam:(t,u)=>mixA([13.6,1.9,30.6,15,1.3,18.6,32],[15.8,1.7,29.4,15,1.3,18.6,31],sm01(u)),tx:[[.3,2.0,'ある 日の ことです。']],fk:[[1.0,3.6,'たいへん！ 大すきな 絵本が、/まっ二つに なっちゃった…','ku',1.75]],sd:[[1.0,()=>SE.voice(62)]]},
  {d:3.6,st:'machi',sun:[15,18,10],in(E){E.put('wa','waniN','n',11,20,PI/2,1.25);E.bk=yab(E,15.6,18.6,.95);E.put('ku','kuma','o',18.2,19.2,-1.2)},up(E,t,u,dt){const a=E.a.wa,x=lerp(8.5,13.2,sm01(clamp(t/1.5)));at(a,x,19.2,PI/2-.35);if(t<1.5)aruku(a,t,10);else{tobu(a,t,1.75,.35,.4);a.b.rotation.x=-.1*seg(t,1.6,1.9);a.b.position.x+=.03*Math.sin(t*50)*seg(t,2.3,3.3)}E.bk.P.l.rotation.z=.28;E.bk.P.r.rotation.z=-.28;E.bk.P.l.position.x=-.35;E.bk.P.r.position.x=.35;if(t<1.5&&Math.random()<dt*10)E.P.moku.add({x:x-1,y:.1,z:19.4,s:.6,L:.4,vy:.5})},cam:(t,u)=>mixA([12.6,1.9,29.6,13.2,1.5,18.8,54],[13.4,1.7,29.2,13.7,1.5,18.8,52],sm01(u)),fk:[[.5,1.6,'カチカチカチカチ…','wa',2.4],[1.8,3.5,'その 本、/おれに まかせろ！','wa',2.5]],sd:[[.2,()=>SE.drum()],[1.8,()=>SE.voice(57)]]},
  {d:3.0,st:'machi',tr:'pika',sun:[15,18,9],in(E){E.put('wa','waniN','n',13.0,18.4,PI/2-.2,1.25);E.bk=yab(E,15.4,18.6,.95);E.put('ku','kuma','o',17.8,19.2,-1.0)},up(E,t,u,dt){const a=E.a.wa,B=E.bk,q=sm01(clamp((t-.2)/.5));B.P.l.rotation.z=.28*(1-q);B.P.r.rotation.z=-.28*(1-q);B.P.l.position.x=-.35*(1-q);B.P.r.position.x=.35*(1-q);for(const[c,i]of[[.9,0],[1.3,1],[1.7,2]]){const v=clamp((t-c+.18)/.18),w=clamp((t-c)/.16);if(v>0&&w<1){a.b.rotation.x=.28*(v-w);a.b.position.z+=.5*(v-w)}if(Math.abs(t-c)<dt)for(let k=0;k<7;k++)E.P.hoshi.add({x:15.4+rnd(-.3,.3),y:.5+i*.45,z:18.9,s:rnd(.3,.6),L:.5,vx:rnd(-2,2),vy:rnd(0,2),face:1,vr:5})}B.P.h.visible=t>.9;B.P.h.scale.y=t>1.7?1:t>1.3?.7:.35;if(t>2)B.b.position.y=.25*Math.abs(Math.sin((t-2)*6))},cam:(t,u)=>mixA([14.6,1.6,29.6,14.1,1.35,18.6,47],[14.9,1.4,29.2,14.3,1.3,18.6,44],sm01(u)),fk:[[.85,2.0,'カチッ！ カチッ！/カチーン！','wa',2.4]],sd:[[.9,()=>SE.knob()],[1.3,()=>SE.knob()],[1.7,()=>{SE.knob();SE.gold()}]]},
  {d:4.8,st:'machi',so:'op3',ld:['yoru'],sun:[15,18,12],in(E){E.put('wa','waniN','n',15,16.9,0,1.35);const o=mkToy('popN',DECO.popN);o.position.set(15,0,20.4);o.scale.setScalar(.46);E.bk=E.add(o);const m=maruH('#ffd890',5.2,.6);m.position.set(15,.04,18.6);E.add(m);E.put('ku','kuma','h',13.3,19.9,2.2);F.forEach((k,i)=>E.put(k,k,'h',[17.1,12.7,17.5,13.2,16.9,12.4][i],[19.6,18.4,18.2,22.0,22.0,20.8][i],[-2.2,1.4,-1.4,2.6,-2.6,2.1][i]))},up(E,t,u,dt){E.bk.P.siro.scale.y=Math.max(.01,eB(clamp((t-.5)/.6)));E.a.wa.b.rotation.z=.05*Math.sin(t*2.4);let i=0;for(const k in E.a){if(k!=='wa')tobu(E.a[k],(t+i*.31)%1.7,.2,.16,.4);i++}if(t>.6)for(let j=0;j<2;j++)if(Math.random()<dt*12)E.P[pick(['kira','hoshi'])].add({x:15+rnd(-1,1),y:rnd(.6,1.3),z:20.4+rnd(-.4,.4),s:rnd(.25,.5),L:1.6,vy:rnd(.5,1.1),face:1,vr:3})},cam:(t,u)=>mixA([13.2,3.6,31.4,15,1.7,18.4,34],[15.6,4.6,32.6,15,1.8,18,35],sm01(u)),tx:[[.3,2.2,'その 夜は、みんなで 読み聞かせ。'],[2.6,4.7,'絵本の お医者さん、大かつやくです。']],fk:[[1.0,2.5,'むかし むかし… カチッ','wa',2.6]],sd:[[.5,()=>SE.lid()],[1.0,()=>SE.voice(56)],[2.6,()=>SE.sleep&&SE.star(3)]]}
 ]}};
 MOV.push(['h1a','本が ビルみたい！',['kuma'],['#fff0c8','#e0a86a']],['h1b','にじの すべり台',['crayon','kuma'],['#ffd8ec','#8fc0ff']],['h1c','絵本の お医者さん',['waniN','kuma'],['#e8e0ff','#8f86e0']]);
}
