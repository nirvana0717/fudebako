// おにわの 国：さくを とぶ、イチゴひろい、見はりバチ、光の かがみ、はっぱの わたし、アリの 行列、モグラ、豆の 木。
'use strict';
// かがみの 場所（列, 行）。朝つゆ → 1つずつ → つぼみ。答えは 1とおり
const NKM=[[10,27],[5,31],[5,27],[12,29],[14,29],[12,31],[10,31]],NKT=[14,27];
// ---------- 形
const kusaT=(m,q,x,z,h,c)=>m.add(G.co(.09,h,4),c,{x,y:h/2-.02,z,rz:(q()-.5)*.35,rx:(q()-.5)*.3});
Object.assign(DECO,{
// さくの 門（はば 6）
sakuN(m){for(const s of[-1,1])m.add(G.rb(.5,2.3,.5,.1,2),'#ffffff',{x:s*2.85,y:1.15}).add(G.sp(.34,12,9),'#ff7a9a',{x:s*2.85,y:2.5});
 for(const s of[-1,1]){m.part(s<0?'tL':'tR',s*2.6,0,0);for(let i=0;i<4;i++)m.add(G.rb(.5,1.5+(i%2)*.16,.18,.07,1),i%2?'#fff8ea':'#ffffff',{x:-s*(.32+i*.63),y:.85});for(const y of[.45,1.2])m.add(G.rb(2.5,.17,.12,.04,1),'#e6d6b8',{x:-s*1.3,y,z:-.12});m.add(G.st(.2,.09,.03),'#ffd23a',{x:-s*2.2,y:.95,z:.14})}
 m.part('kan',0,.95,.22).add(G.rb(1.3,.2,.16,.06,1),'#c98a4a',{}).add(G.sp(.13,8,6),GOLD,{x:.5,z:.08})},
// とおせんぼの カラス 3わ
karasuG(m){for(const s of[-1,1])m.add(G.cy(.16,.2,1.5,10),'#a8703a',{x:s*2.8,y:.75}).add(G.sp(.2,9,7),'#c98a4a',{x:s*2.8,y:1.5});m.part('bou',0,0,0).add(G.cy(.11,.11,5.6,9),'#b87a40',{y:1.0,rz:PI/2}).add(G.cy(.1,.1,5.6,9),'#a8703a',{y:.45,rz:PI/2});
 for(let i=0;i<3;i++){m.part('k'+i,(i-1)*1.75,1.12,0);const c='#4a4668';m.add(G.sp(.5,16,12),c,{y:.5,sy:1.05}).add(G.sp(.28,10,8),'#6a6490',{y:.36,z:.3,sz:.6}).add(G.co(.14,.36,8),'#ffb52e',{y:.56,z:.56,rx:PI/2}).add(G.co(.22,.5,6),c,{y:.34,z:-.55,rx:-2.1});for(const s of[-1,1])m.add(G.sp(.13,10,8),'#ffffff',{x:s*.19,y:.7,z:.38,sz:.5,e:.1}).add(G.sp(.06,7,5),INK,{x:s*.17,y:.7,z:.46,sz:.5}).add(G.sp(.3,10,8),'#3a3658',{x:s*.46,y:.46,z:-.05,sx:.35,sy:1.1}).add(G.cy(.03,.03,.2,5),'#ffb52e',{x:s*.13,y:.0});m.add(G.co(.09,.2,5),c,{y:1.08,z:.1,rx:.4})}},
// おちばの 山（はば 6）。8つに ちる
happaN(m){const q=mkRng(21),C=['#f0a43a','#e8743a','#f5c84a','#c9582e','#d9b04a'];for(let i=0;i<8;i++){m.part('p'+i,-2.6+i*.74,0,(i%2)*.4-.2);for(let j=0;j<9;j++)m.add(G.sp(.36+q()*.2,8,5),C[q()*5|0],{x:(q()-.5)*.9,y:.16+q()*1.35*(1-Math.abs(i-3.5)*.12),z:(q()-.5)*.8,sy:.2,rx:(q()-.5)*1.6,rz:(q()-.5)*1.6,ry:q()*6})}
 m.part('kao',0,1.0,.75);for(const s of[-1,1])m.add(G.sp(.12,8,6),INK,{x:s*.34,sz:.4}).add(G.sp(.15,8,6),'#ff8a7a',{x:s*.64,y:-.18,sz:.3});m.add(G.to(.11,.04,PI,10),INK,{y:-.2,rz:PI})},
// アリの 行列（はば 6）
ariN(m){for(let i=0;i<9;i++){m.part('a'+i,-2.6+i*.65,0,(i%2)*.7-.35);const c=i%3?'#5a2f28':'#6f3a30';m.add(G.sp(.24,10,8),c,{x:-.24,y:.3}).add(G.sp(.15,9,7),c,{y:.3}).add(G.sp(.21,10,8),c,{x:.22,y:.4});for(const s of[-1,1]){m.add(G.cy(.015,.015,.22,4),INK,{x:.28,y:.62,z:s*.08,rx:s*.4}).add(G.sp(.045,6,5),'#ffffff',{x:.38,y:.45,z:s*.09});for(const x of[-.2,0,.16])m.add(G.cy(.02,.02,.32,4),INK,{x,y:.14,z:s*.18,rx:s*.7})}if(i%2)m.add(G.rb(.34,.24,.3,.05,1),['#8ed068','#ffb0c8','#ffe08a','#a8d8ff'][(i>>1)%4],{y:.66}).add(G.sp(.09,6,5),'#ffffff',{y:.8,sy:.5})}},
// 大きな 岩（はば 6）。6つに くだける
iwaN(m){const q=mkRng(9);for(let i=0;i<6;i++){m.part('p'+i,-2.5+i,0,0);const h=2.3-Math.abs(i-2.5)*.38;m.add(G.sp(.86,9,7),['#aaa4b8','#b8b2c6','#9c96ac'][i%3],{y:h*.42,sy:h*.62,ry:q()*4}).add(G.sp(.5,8,6),'#c4bed2',{x:(q()-.5)*.6,y:h*.75,z:.35,sy:.8}).add(G.sp(.24,7,5),'#7fc06a',{x:(q()-.5)*.6,y:h*.92,sy:.35})}
 m.part('kao',0,1.15,.95);for(const s of[-1,1])m.add(G.rb(.34,.09,.08,.03,1),INK,{x:s*.36,rz:s*.12}).add(G.sp(.15,8,6),'#ff9ab0',{x:s*.7,y:-.22,sz:.3});m.add(G.sp(.1,8,6),INK,{y:-.3,sz:.4,sx:1.4})},
// かたい 土の かべ（はば 6）
tutiN(m){m.part('tu',0,0,0).add(G.rb(6,2.3,1.5,.4,3),'#a8683c',{y:1.0}).add(G.rb(6.1,.42,1.6,.2,2),'#74c55f',{y:2.15});const q=mkRng(14);for(let i=0;i<12;i++)m.add(G.sp(.12+q()*.14,7,5),['#c98a58','#8a5230','#d8b088'][i%3],{x:-2.6+q()*5.2,y:.3+q()*1.4,z:.74,sz:.5});for(let i=0;i<5;i++)m.add(G.co(.08,.3,4),'#5fae58',{x:-2.4+i*1.2,y:2.45});m.add(G.to(.72,.09,TAU,26),'#8a5230',{y:1.05,z:.78}).add(G.to(.4,.07,TAU,20),'#8a5230',{y:1.05,z:.8}).add(G.sp(.13,8,6),'#8a5230',{y:1.05,z:.8});
 m.part('ana',0,0,0);for(const s of[-1,1])m.add(G.rb(.5,1.6,1.5,.2,2),'#a8683c',{x:s*2.85,y:.6}).add(G.rb(.56,.3,1.56,.12,2),'#74c55f',{x:s*2.85,y:1.45});for(let i=0;i<7;i++)m.add(G.sp(.2+q()*.14,8,6),'#b87848',{x:(i%2?1:-1)*(2.2+q()*.4),y:.1,z:(q()-.5)*2.2})},
// かがみの 台。光が はねかえる
kagN(m){m.add(G.cy(.55,.68,.22,20),'#ffffff',{y:.11}).add(G.cy(.44,.44,.1,20),'#ffb0cc',{y:.26}).add(G.cy(.09,.11,.6,8),GOLD,{y:.55});m.part('men',0,1.05,0).add(G.cy(.72,.72,.12,28),GOLD,{rx:PI/2,k:.3}).add(G.cy(.6,.6,.15,28),'#c8f0ff',{rx:PI/2,e:.35,r:.05}).add(G.rb(.12,.7,.17,.02,1),'#ffffff',{x:-.18,rz:-.5,e:.6}).add(G.sp(.12,8,6),'#ff7a9a',{y:.78}).add(G.cy(.06,.06,.3,7),GOLD,{y:-.72})},
// 光の もと：朝つゆの しずく
tuyuN(m){m.add(G.cy(.1,.14,1.0,8),'#4c9a50',{y:.5});for(const s of[-1,1])m.add(G.sp(.42,9,7),'#5fb45a',{x:s*.36,y:.42,sy:.3,sz:.6,rz:s*.4});m.add(G.sp(.7,12,9),'#7fd07a',{y:1.0,sy:.16});m.part('tu',0,1.42,0).add(G.sp(.46,18,14),'#d8f6ff',{e:.55,r:.05}).add(G.sp(.13,8,6),'#ffffff',{x:-.16,y:.18,z:.32,e:1}).add(G.sp(.26,12,9),'#fff3a0',{e:.9,z:.12})},
// 大きな つぼみ
tubomiN(m){m.add(G.cy(.9,1.1,.3,22),'#8a5a38',{y:.12}).add(G.cy(.2,.26,.7,10),'#4c9a50',{y:.5});for(let i=0;i<5;i++)m.add(G.sp(.72,10,8),i%2?'#5fb45a':'#4fa552',{x:Math.cos(i*TAU/5+.3)*.95,z:Math.sin(i*TAU/5+.3)*.95,y:.42,sy:.26,ry:-i*TAU/5-.3});
 for(let i=0;i<6;i++){const a=i*TAU/6;m.part('h'+i,0,.85,0);m.add(G.sp(.62,14,12),i%2?'#ff9ac0':'#ffb8d4',{x:Math.sin(a)*.42,z:Math.cos(a)*.42,y:.78,sy:1.55,sx:.95,sz:.95})}
 m.part('naka',0,1.1,0).add(G.cy(.55,.45,.2,18),'#ffd23a',{e:.2}).add(G.sp(.3,10,8),'#ffb52e',{y:.1,sy:.5});
 m.part('kao',0,1.75,1.08);for(const s of[-1,1])m.add(G.to(.11,.035,PI,10),INK,{x:s*.25,rz:PI}).add(G.sp(.11,8,6),'#ff6a96',{x:s*.46,y:-.12,sz:.3});m.add(G.sp(.06,7,5),INK,{y:-.14,sz:.4})},
// はすの はっぱ
hasu(m){m.add(G.cy(1.42,1.3,.14,30),'#4cab55',{y:.02}).add(G.cy(1.28,1.28,.05,30),'#6cc868',{y:.09});for(let i=0;i<7;i++){const a=i*TAU/7;m.add(G.rb(1.05,.03,.07,.01,1),'#4cab55',{x:Math.cos(a)*.6,z:-Math.sin(a)*.6,y:.12,ry:a})}m.add(G.sp(.13,8,6),'#8fe07a',{y:.12,sy:.5})},
hasuH(m){DECO.hasu(m);for(let i=0;i<7;i++)m.add(G.sp(.24,9,7),i%2?'#ff9ac8':'#ffc4dc',{x:.85+Math.cos(i*TAU/7)*.2,z:-.65+Math.sin(i*TAU/7)*.2,y:.3,sy:1.2,sx:.6,sz:.6});m.add(G.sp(.13,8,6),'#ffd23a',{x:.85,z:-.65,y:.38})},
// カエル（かんばんの 上の 子）
kaeruN(m){m.add(G.sp(.42,14,11),'#6fd07a',{y:.36,sy:.85}).add(G.sp(.3,12,9),'#e8f8c8',{y:.3,z:.18,sy:.8});for(const s of[-1,1])m.add(G.sp(.17,10,8),'#6fd07a',{x:s*.2,y:.72,z:.1}).add(G.sp(.11,9,7),'#ffffff',{x:s*.2,y:.75,z:.2,sz:.6}).add(G.sp(.06,7,5),INK,{x:s*.19,y:.75,z:.27,sz:.5}).add(G.sp(.17,9,7),'#5abf66',{x:s*.4,y:.14,z:.08,sy:.6,sz:1.3}).add(G.sp(.08,7,5),'#ff9ab0',{x:s*.3,y:.46,z:.32,sz:.3});m.add(G.to(.16,.03,PI,12),INK,{y:.5,z:.38,rz:PI})},
// 豆の うえ木ばち
mameN(m){m.add(G.la([[0,.03],[.7,.03],[.95,1.0],[1.05,1.0],[1.05,1.28],[.88,1.28],[.86,1.12],[0,1.12]],26),'#d8774a').add(G.cy(.87,.87,.06,24),'#6a4228',{y:1.12}).add(G.st(.24,.1,.03),'#ffe9a0',{y:.6,z:.86});m.part('me',0,1.14,0).add(G.cy(.06,.08,.34,7),'#5fb45a',{y:.15});for(const s of[-1,1])m.add(G.sp(.2,9,7),'#7fd07a',{x:s*.18,y:.36,sy:.45,rz:s*.4});
 m.part('tu',0,1.1,0);for(let i=0;i<26;i++){const a=i*.62,y=i*.17;m.add(G.sp(.17-.003*i,8,6),i%2?'#4cab55':'#5fc06a',{x:Math.cos(a)*.3,z:Math.sin(a)*.3,y});if(i%4===2)m.add(G.sp(.36,9,7),'#7fd07a',{x:Math.cos(a)*.62,z:Math.sin(a)*.62,y,sy:.3,ry:-a});if(i%6===4)m.add(G.sp(.18,9,7),'#ffb0d0',{x:Math.cos(a+2)*.45,z:Math.sin(a+2)*.45,y})}},
// イチゴの かご
itigoD(m){m.add(G.cy(.9,.7,.62,22),'#d9a05a',{y:.34}).add(G.to(.9,.09,TAU,26),'#b87a40',{y:.66,rx:PI/2}).add(G.to(.8,.06,TAU,26),'#b87a40',{y:.28,rx:PI/2}).add(G.to(.72,.07,PI,20),'#b87a40',{y:.68});for(const[x,z,y]of[[-.36,.12,.72],[.05,.32,.74],[.4,.02,.72],[-.05,-.3,.72],[.08,.05,.92]])m.add(G.sp(.27,12,10),'#f23b4a',{x,y,z,sy:1.15}).add(G.co(.17,.14,6),'#4cab55',{x,y:y+.28,z,rx:PI});for(let i=0;i<8;i++)m.add(G.sp(.03,5,4),'#ffe9a0',{x:-.45+i*.13,y:.72+(i%3)*.07,z:.42})},
itigo(m){m.add(G.sp(.42,16,12),'#f23b4a',{sy:1.12}).add(G.sp(.26,12,9),'#f23b4a',{y:-.3}).add(G.co(.3,.2,7),'#4cab55',{y:.46,rx:PI}).add(G.cy(.04,.04,.2,5),'#4c9a50',{y:.6});for(let i=0;i<9;i++){const a=i*2.4;m.add(G.sp(.035,5,4),'#ffe9a0',{x:Math.sin(a)*.4,z:Math.cos(a)*.4,y:-.15+(i%4)*.13})}for(const s of[-1,1])m.add(G.sp(.055,7,5),INK,{x:s*.13,y:.04,z:.4,sz:.5});m.add(G.to(.05,.02,PI,8),INK,{y:-.05,z:.41,rz:PI})},
itigoK(m){m.add(G.sp(.46,16,12),'#ffd23a',{sy:1.12,e:.4}).add(G.sp(.28,12,9),'#ffc21f',{y:-.32,e:.4}).add(G.co(.32,.2,7),'#4cab55',{y:.5,rx:PI});for(const s of[-1,1])m.add(G.sp(.06,7,5),INK,{x:s*.14,y:.04,z:.44,sz:.5});m.add(G.to(.06,.02,PI,8),INK,{y:-.06,z:.45,rz:PI}).add(G.st(.16,.07,.03),'#ffffff',{x:.3,y:.36,z:.3,e:1})},
igaN(m){m.add(G.sp(.36,12,9),'#a8622a');const q=mkRng(3);for(let i=0;i<26;i++){const a=q()*TAU,b=Math.acos(2*q()-1);m.add(G.co(.05,.26,5),'#c98a4a',{x:Math.sin(b)*Math.cos(a)*.42,y:Math.cos(b)*.42,z:Math.sin(b)*Math.sin(a)*.42,rx:Math.sin(b)*Math.sin(a)*1.6+(Math.cos(b)<0?PI:0)*0,rz:-Math.sin(b)*Math.cos(a)*1.6})}for(const s of[-1,1])m.add(G.sp(.05,6,5),INK,{x:s*.12,y:.03,z:.36}).add(G.rb(.14,.035,.03,.01,1),INK,{x:s*.13,y:.14,z:.36,rz:s*.5})},
// モグラたたきの 台
moguD(m){for(const[x,z,s]of[[-.55,.2,1],[.5,.35,.85],[0,-.45,.95]])m.add(G.sp(.62*s,12,8),'#a8683c',{x,z,y:.05,sy:.5}).add(G.cy(.3*s,.3*s,.04,16),'#4a2e1c',{x,z,y:.33*s});m.add(G.cy(.06,.06,1.5,7),'#c98a4a',{x:.9,y:.8,z:-.3,rz:-.3}).add(G.cy(.26,.26,.62,16),'#ee4036',{x:1.12,y:1.5,z:-.3,rx:PI/2}).add(G.cy(.28,.28,.1,16),GOLD,{x:1.12,y:1.5,z:.02,rx:PI/2}).add(G.cy(.28,.28,.1,16),GOLD,{x:1.12,y:1.5,z:-.6,rx:PI/2})},
anaN(m){m.add(G.to(.62,.2,TAU,24),'#b87848',{y:.06,rx:PI/2,sz:.7}).add(G.cy(.58,.58,.04,24),'#4a2e1c',{y:.05})},
// おばけカボチャ（はば 4）
kaboN(m){for(let i=0;i<9;i++){const a=i*TAU/9;m.add(G.sp(.86,12,10),i%2?'#ff9a3a':'#f5862a',{x:Math.cos(a)*.86,z:Math.sin(a)*.7,y:1.0,sy:1.12})}m.add(G.cy(.16,.24,.6,8),'#5fae58',{y:2.05,rz:.2}).add(G.sp(.42,9,7),'#7fd07a',{x:.5,y:2.0,sy:.25});for(const s of[-1,1])m.add(G.to(.15,.05,PI,10),INK,{x:s*.42,y:1.2,z:1.44}).add(G.sp(.17,8,6),'#ff6a4a',{x:s*.8,y:.95,z:1.3,sz:.3});m.add(G.to(.13,.045,PI,10),INK,{y:1.0,z:1.5,rz:PI})},
// うえ木ばちの 山（x むきに おす）
hatiY(m){for(const[y,z,s]of[[0,-.5,.72],[0,.5,.72],[.82,0,.72]])m.add(G.la([[0,.03],[.55,.03],[.78,1.0],[.86,1.0],[.86,1.25],[.7,1.25],[.68,1.1],[0,1.1]].map(p=>[p[0]*s,p[1]*s]),20),y?'#e08a58':'#cf6f44',{y,z}).add(G.st(.16,.07,.03),'#ffe9a0',{y:y+.4,z,x:.5,ry:PI/2});m.add(G.sp(.2,9,7),'#ff9ac8',{y:1.95}).add(G.cy(.04,.04,.4,5),'#4c9a50',{y:1.75})},
kakuN(m){const h=1.7;m.add(G.rb(2.02,h,2.02,.35,2),'#4c9a50',{y:h/2-.05});for(let i=0;i<5;i++)m.add(G.sp(.14,6,4),['#ffffff','#ffe45a','#ff9ac8'][i%3],{x:-.75+i*.38,y:.5+(i%3)*.35,z:1.0});m.add(G.st(.26,.11,.03),'#ffb03a',{y:1.0,z:1.04,e:.4})},
// ちょうちょ・かさ・とんで くる ハチ・つる・れんがの かべ
choN(m){m.add(G.sp(.07,8,6),INK,{sz:2.4});for(const s of[-1,1]){m.part(s<0?'hL':'hR',0,0,0).add(G.sp(.26,10,8),'#ffd23a',{x:s*.27,z:-.08,sy:.12,sz:1.1}).add(G.sp(.18,10,8),'#ff9a4a',{x:s*.22,z:.22,sy:.12}).add(G.sp(.07,6,5),'#ffffff',{x:s*.32,y:.03,z:-.1,sy:.3})}},
kasa(c){return m=>{m.add(G.hs(.95,20),c,{sy:.72,y:0});for(let i=0;i<8;i++)m.add(G.sp(.12,7,5),'#ffffff',{x:Math.cos(i*TAU/8)*.92,z:Math.sin(i*TAU/8)*.92,y:.02,sy:.5});m.add(G.cy(.03,.03,1.2,6),'#ffffff',{y:-.2}).add(G.sp(.08,7,5),GOLD,{y:.72})}},
bunN(m){m.add(G.sp(.2,10,8),'#ffd23a',{sz:1.35}).add(G.to(.18,.045,TAU,14),INK,{z:.04}).add(G.to(.15,.045,TAU,14),INK,{z:-.14}).add(G.co(.05,.14,6),INK,{z:-.32,rx:-PI/2});for(const s of[-1,1])m.add(G.sp(.15,8,6),'#e8f8ff',{x:s*.16,y:.18,sy:.2,sz:1.3,rz:s*.5,e:.3}).add(G.sp(.04,6,5),INK,{x:s*.08,y:.04,z:.24})},
turuN(m){for(let i=0;i<30;i++){const a=i*.5,y=i*.036,r=.52+.05*Math.sin(i);m.add(G.sp(.085,7,5),i%2?'#4cab55':'#5fc06a',{x:Math.cos(a)*r,z:Math.sin(a)*r,y});if(i%5===2)m.add(G.sp(.17,8,6),'#8fe07a',{x:Math.cos(a)*(r+.14),z:Math.sin(a)*(r+.14),y,sy:.3})}m.add(G.co(.2,.2,10),'#8a7aff',{x:.5,y:.95,z:.3,rx:PI*.8}).add(G.co(.16,.17,10),'#ff8ac0',{x:-.5,y:.6,z:.35,rx:PI*.8})},
rengaK(m){for(let r=0;r<4;r++)for(let c=0;c<8;c++){if(r%2&&c===7)continue;m.add(G.rb(.98,.42,.5,.06,1),['#d0694a','#bf5a3e','#dc7a58'][(r*3+c*2)%3],{x:-3.5+c+(r%2?.5:0),y:.22+r*.46})}m.add(G.st(.42,.18,.05),'#ffe45a',{y:1.0,z:.3,e:.4})}
});
Object.assign(WPM,{
w21(m){m.add(G.cy(.04,.045,.95,10),'#8a5228',{y:.4}).add(G.sp(.2,16,12),'#f0b03a',{y:.98,sy:1.1}).add(G.to(.18,.025,TAU,22),'#d98f1a',{y:.92,rx:PI/2}).add(G.to(.195,.025,TAU,22),'#d98f1a',{y:1.01,rx:PI/2}).add(G.to(.13,.02,TAU,20),'#d98f1a',{y:1.12,rx:PI/2}).add(G.sp(.06,8,6),'#5a3018',{y:.96,z:.18,sz:.4});for(const[x,y,z]of[[.25,1.14,.1],[-.26,.9,.1]])m.add(G.sp(.055,8,6),'#ffd23a',{x,y,z,sx:1.3}).add(G.sp(.035,6,5),'#e8f8ff',{x,y:y+.055,z,e:.4})}
});
KATA.kaeruN=DECO.kaeruN;
WP.w21={n:'みつばちの つえ',at:24,q:{c:.05},fx:'hati',tx:'あまい かおりに、ハチたちが よって くる。'};WP.w8.fx='tuta';AR.a8.fx='kabe';
// ---------- ゆか：u 池、e 見はりの しばふ、g 高い 草
Object.assign(TLD,{
u(quad,x,z,M,c,r,T,rn){const th=KS.niwa,e=(a,b)=>T(c+a,r+b)!=='u';for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,-.16,th.wa[(i+j+c)%3?0:1]);for(let i=0;i<2;i++)if(rn()<.5)quad(x+rn()*1.3,z+rn()*1.8,.5,.07,-.15,th.wk);if(e(0,-1))quad(x,z,2,.2,.02,'#c9a46a');if(e(0,1))quad(x,z+1.8,2,.2,.02,'#c9a46a');if(e(-1,0))quad(x,z,.2,2,.02,'#c9a46a');if(e(1,0))quad(x+1.8,z,.2,2,.02,'#c9a46a')},
e(quad,x,z,M,c,r,T,rn){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,0,(i+j)%2?'#b4ea96':'#a8e28a');if(rn()<.3)quad(x+.3+rn()*1.2,z+.3+rn()*1.2,.14,.14,.012,'#ffffff')},
g(quad,x,z,M,c,r,T,rn){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,0,(i+j)%2?'#4f9e4c':'#478f45');for(let i=0;i<13;i++)kusaT(M,rn,x+.15+rn()*1.7,z+.1+rn()*1.8,.55+rn()*.45,['#5fc06a','#4cab55','#7fd07a'][i%3])}
});
Object.assign(TLC,{u:'#4fb4dc',e:'#b4ea96',g:'#3f8f48'});
// ---------- 地図
kuniSet('niwa',{name:'おにわの 国',song:'w5',rows:[
'#####################',
'######,,,,,,,,,######',
'#####,,,,,,,,,,,#####',
'#####,,,,:::,,,,#####',
'#####,,,,:::,,,,#####',
'########,:::,########',
'#########JJJ#########',
'#....#P.:::::.P#....#',
'#....N..:::::..O....#',
'#....#..:::::..#....#',
'#....#T.:::::.T#....#',
'#########GGG#########',
'#.P...:::::::..#....#',
'#.....:::::::..Q....#',
'#.T...:::::::..#....#',
'#########DDD#########',
'#.T...:::::::...P..T#',
'#....:::::::........#',
'#...::::::..........#',
'#uuuuuuuuuuuuuuuu#II#',
'#u..uuuuuuuuuu..u#..#',
'#u..uuuuuuuuuu..u#..#',
'#uuuuuuuuuuuuuuuu#..#',
'#....:::::.......#..#',
'#.P..:::::....T..#..#',
'#######LLL########..#',
'#......:::.......#..#',
'#......:::.......#..#',
'#......:::.......#..#',
'#......:::.......#..#',
'#......:::.......#..#',
'#......:::.......#..#',
'#......:::.......#..#',
'#......:::.......#..#',
'#######FFF########..#',
'#....:::::.......#..#',
'#eeeeeeeeeeeeeeee#..#',
'#eegggeeegggeeggg#..#',
'#eeeeeeeeeeeeeeee#..#',
'#ggeeegggeeegggee#..#',
'#eeeeeeeeeeeeeeee#..#',
'#....:::::.......#..#',
'#######AAA########..#',
'#....:::::::........#',
'#.T..:::::::.....T..#',
'#.......:::.........#',
'#...P...:::.....P...#',
'#........:::........#',
'##########:##########'],start:[10,47],camp:[14.4,17.3],exits:[{c:[[10,48]],to:'machi'}],mv0:'n1a',kowa:'ueg',vr:()=>0,
gk:{A:['nA'],F:['nF'],L:['nL'],D:['nD'],G:['nG'],J:['nJ'],I:['nI'],N:['nN','X',':','.'],Q:['nQ','X',':','.'],O:['nO']},
zm:[[0,71,34,84,15.4],[0,50.5,34,67.5,17.4],[0,36.5,34,47.5,15.4]],
soto:[['fensu',8,-.6,1.3,0],['fensu',33,-.8,1.3,0],['himawari',37,2.4,1.3,0],['himawari',5,3,1.1,0],['hachi',-1.8,16,1.7,0],['hachi',43.8,26,1.7,0],['himawari',-1.6,34,1.2,0],['himawari',43.8,44,1.2,0],['hachi',-1.8,54,1.6,0],['himawari',43.6,66,1.2,0],['himawari',-1.6,74,1.2,0],['hachi',43.8,86,1.7,0],['himawari',-1.6,92,1.2,0]],
goal:[['kiba','ポニー〜！の 声を さがそう'],['z_nA','さくを ジャンプで こえよう'],['z_nB','草に かくれて、見はりの ハチの 前を 通ろう'],['kaiju','ガ、ガオ〜の 声を さがそう'],['z_nF','カラスを おどろかせよう'],['z_nK','かがみを 回して、つぼみに 光を とどけよう'],['heli','さいた 花の 所へ 行こう'],['z_nL','おちばの 山を ふきとばそう'],['z_nP','はっぱに のって、池を わたろう'],['buriki','ギギギ…の 音を さがそう'],[()=>zf('nD')||S.du.k_ari>0,'池の 左の 島へ 行って みよう'],['z_nD','アリの たいちょうに 角ざとうを あげよう'],['z_nG','大きな 岩を パンチで くだこう'],['koma','目が 回る〜の 声を さがそう'],['z_nJ','土の かべに あなを あけよう']]},[
 {k:'npc',id:'kan1',m:'kanban',at:[13.0,46.4],n:'立てふだ',r:.4,talk:()=>['「おにわの 国」','おくへ 行くほど、てきも 仕掛けも 手ごわいよ。おひるねと おやつを わすれずに。']},
 {k:'npc',id:'kan2',m:'kanban',at:[11.4,41.6],n:'立てふだ',r:.4,talk:()=>zf('nB')?['「見はりバチの しばふ」','ハチは お花の みつを あつめに 行きました。']:['「見はりバチの しばふ」','黄色い 光に 入ると、見つかって おいかえされます。','高い 草の 中なら 見つかりません。通りすぎてから、ささっと すすもう。']},
 {k:'npc',id:'kan3',m:'kanban',at:[6.2,33.2],n:'立てふだ',r:.4,talk:()=>zf('nK')?['「光の 庭」','朝つゆの 光で、大きな 花が さきました。']:['「光の 庭」','朝つゆの 光を、ねむって いる つぼみに とどけて ください。','かがみを さわると、くるっと むきが かわります。']},
 {k:'npc',id:'kan4',m:'kanban',at:[11.2,23.6],n:'立てふだ',r:.4,talk:()=>zf('nP')?['「はっぱの わたし」','はっぱが ならんで います。どうぞ お通り ください。']:['「はっぱの わたし」','はっぱは ゆっくり うごきます。近くに 来たら のりうつろう。','左の 島には 白い 物、右の 島には すごい 物が あるらしい。']},
 {k:'npc',id:'kan5',m:'kanban',at:[7.2,9.9],n:'立てふだ',r:.4,talk:()=>['「水やり 広場」','レベル 18くらいが おすすめ。大わざの 形を よく 見て！']},
 {k:'npc',id:'kaeru',m:'kaeruN',at:[4.2,23.7],n:'カエル',r:.45,ry:.4,talk:()=>zf('nP')?['ケロッ！ はっぱを ならべて おいたよ。','右の 島は、くるくる 回る はっぱから 行けるケロ。']:['ケロケロ。はっぱの まん中に のるのが コツだケロ。','おちても だいじょうぶ。岸まで おしもどして あげるケロ！']},
 lost('kiba',{at:[15.6,45.2],ry:-.5,cry:'ポニー〜！',talk:()=>['ポニーが 草を 食べはじめて、ぜんぜん うごかないんだ。','あっ、行列が 楽しそうで ついて いく 気に なったみたい！'],act:'join',bye:'ヒヒーン！ 高い さくも、ぴょんと とびこえて みせるよ！'}),
 lost('kaiju',{at:[2.6,35.5],ry:.5,cry:'ガ、ガオ〜…',talk:()=>fl.g_kaiju?['ガオー！ …って 言ったら、もっと よって きちゃって…。','えっ、ぼくの ガオー、こわかった？ ほんと！？']:['ガ、ガオ〜…。モグラが ぜんぜん こわがって くれない〜！'],act:()=>fl.g_kaiju?'join':null,bye:'ガオー！ カラスだって おどろかせちゃうぞ。…たぶんね！'}),
 {k:'en',id:'g_kaiju',at:[4.3,35.4],g:['mogu','hachi','hachi'],t:14,stay:1,once:'g_kaiju'},
 lost('heli',{at:[13.45,28.45],ry:-.3,cry:'出られた〜！',w:()=>zf('nK'),talk:()=>['花の 中で おひるね したら、つぼみに なっちゃって…。3日も まっくらだったの。','光を とどけて くれて ありがとう。おれいに、空へ つれて いって あげる！'],act:'join',bye:'しっかり つかまってね。バラバラバラ〜！',mv:'n1b'}),
 lost('buriki',{at:[2.2,17.2],ry:.5,cry:'ギギギ…',talk:()=>fl.g_buriki?['ギギ… どろが… 関節に… つまって…','ゴシゴシ… おお！ うごく！ うごきマス！']:['ギギ… どろんこが… じゃまで… うごけマセン…'],act:()=>fl.g_buriki?'join':null,bye:'重い パンチで、岩でも なんでも くだきマス！'}),
 {k:'en',id:'g_buriki',at:[3.8,16.9],g:['doro','doro','mogu'],t:15,stay:1,once:'g_buriki'},
 lost('koma',{at:[13.0,9.2],ry:-.4,cry:'目が 回る〜',talk:()=>fl.g_koma?['くるくる… あれ？ ハチが いない？','止まり方を わすれて、ずっと 回って いたの〜。いっしょに 回ろう！']:['くるくるくる… ハチに ぶつかる〜！'],act:()=>fl.g_koma?'join':null,bye:'ぐるぐる 回れば、かたい 土にも あなが あくよ！'}),
 {k:'en',id:'g_koma',at:[11.6,8.8],g:['hachi','hachi','hachi','hachi'],t:17,stay:1,once:'g_koma'},
 {k:'npc',id:'ariT',m:'ariK',at:[13.2,16.3],n:'アリの たいちょう',r:.4,ry:-.4,when:()=>!zf('nD'),talk:()=>S.du.k_ari?['そ、その 白くて 四角い ものは… 角ざとう！！','行列の 前へ もって きて くれ！ みなの者、おやつの 時間だ〜！']:['ただいま アリの 大行列が 引っこし中だ。通れないぞ。','白くて 四角くて あまい ものが あれば… 池の 左の 島に おちて いたらしいが、アリは およげんのだ。']},
 // ---- 仕掛け
 {k:'gt',id:'nA',at:[8.5,42.5],hw:2.7,n:'高い さくの 門',fr:'kiba',md:'sakuN',lh:3.2,lb:'とびこえる',no:['かんぬきが、むこうがわに ついて いる。','だれか ジャンプの とくいな 子が いたら… 右の ほうで「ポニー〜！」って 聞こえるよ。'],ok:'カチャッ！ さくの 門が ひらいた！',wz:{s:'ヒヒーン！ 大ジャンプ！',H:1.7,up:(q,t,P,o,dt,L)=>{const u=clamp(t/L);q.b.position.y=2.7*Math.sin(u*PI);q.b.rotation.x=-.5+u;q.position.z=lerp(o.z+1.5*Math.sign(q.position.z-o.z||1),o.z-1.6,u);if(Math.random()<.4)P.moku.add({x:q.position.x,y:q.b.position.y,z:q.position.z+.4,s:.5,L:.4})},se:()=>SE.up()}},
 {k:'gt',id:'nC',kd:'itigo',at:[3.2,45.3],n:'イチゴの かご',md:'itigoD',lb:'あそぶ',r:1.0,lh:2.2},
 {k:'gt',id:'nF',at:[8.5,34.5],hw:2.7,n:'とおせんぼの カラス',fr:'kaiju',md:'karasuG',lh:3.4,lb:'ガオー！',no:['カラスが 3わ、ならんで とおせんぼ。「カー！（通さないよ）」','こわい 声で おどろかせたら… だれか、ガオーって 言える 子は いないかな。'],ok:'カー カー！ カラスが にげて いった！',wz:{s:'すうぅ… ガオーーーッ！！',H:1.7,up:(q,t,P,o,dt,L)=>{q.b.scale.setScalar(1+.28*Math.sin(clamp(t/L)*PI));q.b.position.x=t>.4?.05*Math.sin(t*60):0;if(t>.4&&Math.random()<dt*26)P.wa.add({x:q.position.x,y:1.3,z:q.position.z-.4,L:.5,s:.6,gr:3,vz:-3,face:1})},se:()=>SE.roar()}},
 {k:'gt',id:'nK',kd:'tubomi',at:[14.5,27.5],n:'大きな つぼみ',md:'tubomiN',lb:'しらべる',r:1.25,lh:3.8},
 {k:'gt',id:'nKs',kd:'tuyu',at:[1.5,31.5],n:'朝つゆの しずく',md:'tuyuN',lb:'見る',r:.6,lh:2.6,op:()=>0,tk:(o,dt)=>nkTk(o,dt),ui(){}},
 ...NKM.map(([c,r],i)=>({k:'gt',id:'nk'+i,kd:'kag',i,at:[c+.5,r+.5],n:'かがみ',md:'kagN',lb:'回す',r:.62,lh:2.2,tp:1,op:()=>zf('nK'),tk:kagTk,ui(){}})),
 {k:'gt',id:'nL',at:[8.5,25.5],hw:2.7,n:'おちばの 山',fr:'heli',md:'happaN',lh:2.8,lb:'ふきとばす',no:['おちばが 山もりだ。どけても どけても もどって くる。','強い 風が ふいたら… プロペラの ついた 子が いれば いいのに。'],ok:'ビュオー！ おちばが ぜんぶ とんで いった！',wz:{s:'フルパワー！ バラバラバラ！',H:1.8,up:(q,t,P,o,dt)=>{q.b.position.y+=.9*Math.min(1,t*2);anim(q,'heli');for(let i=0;i<2;i++)if(Math.random()<dt*40)P.moku.add({x:q.position.x+rnd(-2.4,2.4),y:rnd(.3,1.6),z:q.position.z-.5,s:rnd(.4,.9),L:.5,vz:-rnd(6,10)})},se:()=>SE.wsy()}},
 {k:'gt',id:'nM',kd:'mogu',at:[16.4,17.0],n:'モグラの はらっぱ',md:'moguD',lb:'あそぶ',r:1.1,lh:2.6},
 {k:'gt',id:'nD',kd:'ari',at:[10.5,15.5],hw:2.7,n:'アリの 大行列',md:'ariN',lh:1.9,lb:'見る'},
 {k:'gt',id:'nE',at:[3.0,13.0],n:'豆の うえ木ばち',fr:'ahiru',md:'mameN',r:1.05,lh:2.6,lb:'水を あげる',no:['小さな 豆の めが 出て いる。土が カラカラだ。','水でっぽうの 子が いたら、すぐ のびるのに。'],ok:'にょきにょき！ 豆の つるが 空の 宝箱を ひっかけて きた！',wz:{s:'たっぷり どうぞ、グワ〜ッ！',H:1.7,up:(q,t,P,o,dt,L)=>{q.b.rotation.x=-.12;if(t<L+.2&&Math.random()<dt*40)P.mizu.add({x:q.position.x,y:1,z:q.position.z,s:.8,L:.4,vx:(o.x-q.position.x)*2.4,vz:(o.z-q.position.z)*2.4,vy:4.4,g:6})},se:()=>SE.water()}},
 {k:'gt',id:'nG',at:[10.5,11.5],hw:2.7,n:'大きな 岩',fr:'buriki',md:'iwaN',lh:3.2,lb:'くだく',no:['大きな 岩が 道を ふさいで いる。「ごごご…（ねむい）」','ものすごく 重い パンチなら… どこかで ギギギって 音が したよ。'],ok:'ドッカーン！ 岩が くだけちった！',wz:{s:'重い パンチ、いきマス！',H:1.6,up:(q,t,P,o,dt,L)=>{const u=clamp(t/L);q.b.rotation.x=u<.75?-.5*u/.75:-.5+1.3*(u-.75)/.25;q.b.position.z=u>.75?-.5*(u-.75)/.25:0;q.b.position.x=u<.75?.03*Math.sin(t*50):0},se:()=>SE.drum()}},
 {k:'gt',id:'nJ',at:[10.5,6.5],hw:2.7,n:'土の かべ',fr:'koma',md:'tutiN',lh:3.4,lb:'あなを あける',no:['カチカチの 土の かべだ。まん中に ぐるぐる もようが かいて ある。','ぐるぐる… 回るのが とくいな 子なら、あなを あけられるかも。'],ok:'ギュルルル！ 土の かべに 大あなが あいた！',wz:{s:'ぐるぐる ドリル〜！',H:1.9,up:(q,t,P,o,dt,L)=>{const u=clamp(t/L);q.b.rotation.y=t*30;q.b.position.y=.35;q.position.z=lerp(o.z+1.5,o.z+.7,u);for(let i=0;i<2;i++)if(Math.random()<dt*40)P[i?'moku':'tama'].add({x:q.position.x+rnd(-.5,.5),y:rnd(.4,1.4),z:o.z+.8,s:rnd(.4,.8),L:.5,vx:rnd(-4,4),vy:rnd(1,4),vz:rnd(1,3),g:9})},se:()=>SE.quake()}},
 {k:'gt',id:'nI',at:[19,19.5],hw:1.7,n:'おばけカボチャ',nin:16,md:'kaboN',lh:3.0,ok:'ゴロゴロゴロ〜！ 入口への 近道が できた！',gya:o=>W3.pz>o.z,gyaL:['大きな カボチャが つまって いる。こっちからは びくとも しない。','むこうがわからなら、みんなで おせそう。']},
 {k:'gt',id:'nN',at:[5.5,8.5],n:'いけがき',md:'kakuN',kd:'kaku',lb:'しらべる',ok:'いけがきの むこうに 部屋が あった！'},
 {k:'gt',id:'nQ',at:[15.5,13.5],n:'いけがき',md:'kakuN',kd:'kaku',lb:'しらべる',ok:'いけがきの むこうに 小部屋が あった！'},
 {k:'gt',id:'nO',at:[15.5,8.5],hd:.9,n:'うえ木ばちの 山',nin:18,md:'hatiY',lh:2.9,ok:'ガラガラガラ〜！ ひみつの 部屋が あいた！'},
 // ---- 宝箱
 {k:'box',id:'nb1',at:[18.9,43.7],g:{co:240,m:{m1:6}}},{k:'box',id:'nb2',at:[5.0,45.6],g:{wp:'w8'},gold:1,when:()=>zf('nC')},{k:'box',id:'nb3',at:[15.9,38.5],g:{du:'hachi',n:2}},{k:'box',id:'nb4',at:[1.6,38.5],g:{m:{m1:8,m2:5}}},
 {k:'box',id:'nb5',at:[1.8,27.0],g:{du:'melon',n:2}},{k:'box',id:'nb6',at:[15.9,32.8],g:{co:300,m:{m2:5,m3:1}}},{k:'box',id:'nb7',at:[3.0,20.8],g:{get du(){return S.du.k_ari>0||zf('nD')?'ame':'k_ari'},get n(){return S.du.k_ari>0||zf('nD')?3:1}},gold:1},{k:'box',id:'nb8',at:[15.0,20.8],g:{wp:'w21'},gold:1},
 {k:'box',id:'nb9',at:[18.6,17.0],g:{ar:'a8'},gold:1,when:()=>zf('nM')},{k:'box',id:'nb10',at:[1.7,23.5],g:{du:'hanabi',n:2}},{k:'box',id:'nb11',at:[4.8,13.0],g:{du:'medal',n:1},gold:1,when:()=>zf('nE')},{k:'box',id:'nb12',at:[18.8,13.4],g:{m:{m1:10,m2:8,m3:3}},gold:1},
 {k:'box',id:'nb13',at:[1.8,7.8],g:{co:450,m:{m2:6,m3:2}},gold:1},{k:'box',id:'nb14',at:[18.9,7.7],g:{m:{m1:12,m2:10,m3:5}},gold:1},{k:'box',id:'nb15',at:[1.8,9.9],g:{du:'clover',n:1}},{k:'box',id:'nb16',at:[17.0,9.9],g:{du:'tape',n:2}},
 {k:'box',id:'nb17',at:[6.6,2.5],g:{du:'cookie',n:1}},{k:'box',id:'nb18',at:[14.4,2.5],g:{co:360,m:{m1:10,m2:6}}},{k:'box',id:'nb19',at:[10.5,1.9],g:{co:450,m:{m2:8,m3:4}},gold:1,when:()=>fl.c_niwa},{k:'box',id:'nb20',at:[18.9,30],g:{du:'ramune',n:2}},
 // ---- てき
 {k:'en',id:'n_1',at:[14.4,46.6],g:['hachi','hachi'],t:13},{k:'en',id:'n_2',at:[6.4,46.4],g:['hachi','hachi','hachi'],t:13},{k:'en',id:'n_3',at:[17.0,43.6],g:['mogu','hachi'],t:13},{k:'en',id:'n_4',at:[3.0,43.7],g:['dango','hachi'],t:14},
 {k:'en',id:'n_5',at:[13.4,35.3],g:['doro','hachi'],t:14},{k:'en',id:'n_6',at:[4.0,29.6],g:['mogu','mogu'],t:14},{k:'en',id:'n_7',at:[12.8,33.0],g:['dango','hachi'],t:14},{k:'en',id:'n_8',at:[13.4,23.8],g:['doro','doro'],t:15},
 {k:'en',id:'n_9',at:[8.6,17.2],g:['dango','hachi','hachi'],t:15},{k:'en',id:'n_10',at:[12.6,18.0],g:['mogu','mogu','hachi'],t:15},{k:'en',id:'n_11',at:[7.0,13.4],g:['doro','mogu','mogu'],t:16},{k:'en',id:'n_12',at:[12.6,13.2],g:['dango','doro'],t:16},
 {k:'en',id:'n_13',at:[17.4,12.8],g:['dango'],t:17,oya:1,stay:1,once:'g_oya5'},{k:'en',id:'n_14',at:[8.4,9.6],g:['dango','dango'],t:17},{k:'en',id:'n_15',at:[17.6,8.4],g:['mogu'],t:19,oya:1,stay:1,once:'g_oya6'},{k:'en',id:'n_16',at:[3.4,8.8],g:['doro','doro','doro'],t:17},
 {k:'en',id:'boss',at:[10.5,2.6],g:['zou'],t:18,stay:1,once:'c_niwa',big:1,h:3.6}]);
// ---------- ひらいた すがた
Object.assign(NPOSE,{
nA(o,u){const q=sm01(u),P=o.g.P;P.tL.rotation.y=1.75*q;P.tR.rotation.y=-1.75*q;P.kan.visible=u<.12;P.kan.position.y=.95+u*6},
nF(o,u){const b=o.g.P.bou;b.rotation.z=1.5*sm01((u-.5)*2);b.position.x=-2.8*(1-Math.cos(b.rotation.z))*1;b.position.y=2.7*Math.sin(b.rotation.z)-.4*sm01((u-.5)*2);b.scale.x=1-.55*sm01((u-.5)*2);for(let i=0;i<3;i++){const k=o.g.P['k'+i],q=clamp(u*1.25-i*.08);k.position.set((i-1)*1.75+(i-1)*4*q,1.12+9*q*q+.3*Math.sin(q*30),-3*q);k.rotation.z=.35*Math.sin(q*40);k.visible=q<1}},
nL(o,u){for(let i=0;i<8;i++){const p=o.g.P['p'+i];p.position.set(-2.6+i*.74+(i-3.5)*1.6*u,Math.sin(u*PI)*(2.4+(i%3)*.8),(i%2)*.4-.2-(4+i%3*2)*u);p.rotation.set(u*(6+i),u*5,u*i);p.scale.setScalar(Math.max(.01,1-u*u))}o.g.P.kao.visible=u<.05;o.g.visible=u<1},
nD(o,u){for(let i=0;i<9;i++){const p=o.g.P['a'+i],q=clamp(u*1.5-(8-i)*.05);p.position.x=-2.6+i*.65+9*q*q;p.position.y=Math.abs(Math.sin(q*26))*.16;p.scale.setScalar(Math.max(.01,q>.75?1-(q-.75)*4:1))}o.g.visible=u<1},
nG(o,u){for(let i=0;i<6;i++){const p=o.g.P['p'+i],s=i-2.5;p.position.set(s+s*2*u,Math.sin(u*PI)*(2.4+(i%3)*.8)-u*.8,-(1+(i%2)*2)*u*1.8);p.rotation.set(-u*(4+i),s*u,u*s*2);p.scale.setScalar(Math.max(.01,1-u*u))}o.g.P.kao.visible=u<.05;o.g.visible=u<1},
nJ(o,u){const P=o.g.P;P.tu.visible=u<.7;P.tu.scale.set(1+.05*u,Math.max(.01,1-1.3*u),1);P.tu.position.x=u>0&&u<.7?.07*Math.sin(TT*60):0;P.ana.visible=u>=.55},
nI(o,u){o.g.b.position.z=11*u*u;o.g.b.rotation.x=u*u*9;o.g.b.position.y=u>.86?-(u-.86)*16:Math.abs(Math.sin(u*14))*.3;o.g.visible=u<1},
nO(o,u){o.g.b.position.x=3.4*u;o.g.b.rotation.z=-1.5*u;o.g.b.position.y=.8*Math.sin(u*PI);o.g.b.scale.setScalar(Math.max(.01,1-u*u));o.g.visible=u<1},
nE(o,u){const P=o.g.P,q=eB(u);P.me.visible=u<.2;P.tu.visible=u>0;P.tu.scale.set(.4+.6*q,Math.max(.01,q),.4+.6*q)},
nK(o,u){const q=eB(clamp(u*1.15));for(let i=0;i<6;i++){const a=i*TAU/6,p=o.g.P['h'+i];p.rotation.set(Math.cos(a)*1.12*q,0,-Math.sin(a)*1.12*q)}o.g.P.kao.visible=u<.15;o.g.P.naka.scale.setScalar(.6+.7*q)},
nC(){},nM(){}
});
// ---------- 光の かがみ。s 0 ／ 、1 ＼
const NKS0=[0,0,1,0,1,1,0]; // はじめの むき（ほとんど はんたい）
const nkG=()=>W3.nk&&W3.nk.grp===W3.grp?W3.nk:(W3.nk={grp:W3.grp,s:W3.nk?W3.nk.s:[...NKS0],n:-1,L:[]});
function nkTr(s){let c=1,r=31,a=1,b=0;const P=[[c,r]],U=[];for(let n=0;n<90;n++){c+=a;r+=b;if(c===NKT[0]&&r===NKT[1]){P.push([c,r]);return{P,U,ok:1}}const i=NKM.findIndex(m=>m[0]===c&&m[1]===r);if(i>=0){P.push([c,r]);U.push(i);[a,b]=s[i]?[b,a]:[-b,-a];continue}if('#X'.includes((M.rows[r]||'')[c]||'#')){P.push([c-a*.5,r-b*.5]);break}}return{P,U,ok:0}}
// 答え（ぜんぶ ためす）
const nkAns=()=>{for(let q=0;q<128;q++){const s=NKM.map((_,i)=>q>>i&1);if(nkTr(s).ok)return s}};
function kagTk(o,dt){const k=nkG(),i=o.e.i,on=zf('nK');if(on&&!k.a)k.s=k.a=nkAns();const to=k.s[i]?-PI/4:PI/4;if(o.an0===undefined)o.an0=to;o.an0=lerp(o.an0,o.to===undefined?to:o.to,Math.min(1,dt*9));o.g.P.men.rotation.y=o.an0}
const HIKB={};
function nkTk(o,dt){const k=nkG();o.g.P.tu.position.y=1.42+.06*Math.sin(TT*2.4);if(Math.abs(W3.pz-60)>26){for(const m of k.L)m.visible=false;return}const T=nkTr(k.s);if(!HIKB.g){HIKB.g=new THREE.BoxGeometry(1,1,1);HIKB.a=new THREE.MeshBasicMaterial({color:'#fff0a0',transparent:true,opacity:.85,depthWrite:false});HIKB.b=new THREE.MeshBasicMaterial({color:'#ffe45a',transparent:true,opacity:.32,depthWrite:false,blending:THREE.AdditiveBlending})}
 const P=T.P;while(k.L.length<(P.length-1)*2){const j=k.L.length%2,m=new THREE.Mesh(HIKB.g,j?HIKB.b:HIKB.a);W3.grp.add(m);k.L.push(m)}k.L.forEach((m,q)=>{const i=q>>1,on=i<P.length-1;m.visible=on;if(!on)return;const[a,b]=P[i],[c,d]=P[i+1],h=b===d,l=Math.abs(h?c-a:d-b)*2,w=(q%2?.62:.2)*(1+.12*Math.sin(TT*7+i));m.position.set(a+c+1,1.12,b+d+1);m.scale.set(h?l:w,w,h?w:l)});
 if(Math.random()<dt*16){const i=Math.random()*(P.length-1)|0,u=Math.random();W3.sc.pools.kira.add({x:lerp(P[i][0],P[i+1][0],u)*2+1,y:1.1+rnd(-.2,.3),z:lerp(P[i][1],P[i+1][1],u)*2+1,s:rnd(.4,.8),L:.7,vy:.4,face:1,vr:3})}
 if(mode==='map'&&W3.pz<68&&W3.pz>51)k.ht=(k.ht||0)+dt;if(k.n!==T.U.length){k.ht=0;if(k.n>=0&&T.U.length>k.n)SE.star(Math.min(6,T.U.length-1));k.n=T.U.length}
 if(T.ok&&!zf('nK')&&!W3.nz&&mode==='map'){const b=ents('nK');nzPlay(3.4,(t,d)=>{b.g.b.scale.setScalar(t<1.2?1+.05*Math.sin(t*26)*t:1);npose(b,clamp((t-1.2)/1.3));W3.ry=turn(W3.ry,Math.atan2(b.x-W3.px,b.z-W3.pz),d*6);W3.me.rotation.y=W3.ry;if(Math.random()<d*(t<1.2?20:34))W3.sc.pools[pick(['kira','hoshi','heart'])].add({x:b.x+rnd(-1.8,1.8),y:rnd(.6,3),z:b.z+rnd(-1,1.4),s:rnd(.7,1.3),L:1,vy:1.4,face:1,vr:3})},[[0,()=>SE.up()],[.5,()=>{W3.tx={s:'光が とどいた！',t:0,L:1.5}}],[1.2,()=>{SE.gold();nzPuff(b,24)}],[2.0,()=>SE.rare(2)]],()=>{nzOpen(b);for(const q of W3.ents)if(q.e.kd==='kag')q.open=1;toast('大きな 花が ひらいた！ 中に だれか いるよ');nzNext()})}}
// ---------- 見はりの ハチ：黄色い 光に 入ると おいかえされる
const NBZ=[[81,4,30,3.3,0],[77,4,30,3.9,.55],[73,4,30,3.6,.25]],nbR=()=>4.7-.3*Math.min(4,W3.hit|0),nbA=.44;
function nbPo(i,t){const[z,a,b,v,p]=NBZ[i],w=1-.06*Math.min(5,W3.hit|0),L=(b-a)/v/w,T0=L+.7,q=(t+p*2*T0)%(2*T0),k=q>=T0,u=Math.min(1,(q-(k?T0:0))/L),x=k?lerp(b,a,u):lerp(a,b,u),e=clamp((q-(k?T0:0)-L)/.7),d=k?-1:1;return{x,z,ry:(d>0?PI/2:-PI/2)+(d>0?-1:1)*PI*sm01(e)}} // 端では 手前を 見ながら ふりむく
// いま t びょう後に、そこが 見えるか
const nbSee=(x,z,t=0)=>'e'.includes(cellAt(M,x,z))&&[0,1,2].some(i=>{const p=nbPo(i,(W3.nbt||0)+t),dx=x-p.x,dz=z-p.z,l=Math.hypot(dx,dz);return l<.9||l<nbR()&&ang(Math.atan2(dx,dz),p.ry)<nbA});
function nbT(dt){const on=!zf('nB');let k=W3.nb;if(!on){if(k&&k.grp===W3.grp&&k.L[0].visible){k.w=(k.w||0)+dt;k.L.forEach((g,i)=>{g.position.y=k.w*3;g.position.x+=dt*4*(i-1);g.kon.visible=false;g.visible=k.w<2.5})}return}
 if(Math.abs(W3.pz-77)>22){if(k&&k.grp===W3.grp)for(const g of k.L)g.visible=false;return}
 if(!k||k.grp!==W3.grp){k=W3.nb={grp:W3.grp,L:NBZ.map(()=>{const g=mkToy('e_hachi',MD('hachi'));g.scale.setScalar(2.1);W3.grp.add(g);const n=18,P=[0,0,0],C=[1,1,1,.75],I=[];for(let i=0;i<=n;i++){const a=-nbA+2*nbA*i/n;P.push(Math.sin(a),0,Math.cos(a));C.push(1,1,1,.12);if(i)I.push(0,i,i+1)}const q=new THREE.BufferGeometry();q.setAttribute('position',new THREE.Float32BufferAttribute(P,3));q.setAttribute('color',new THREE.Float32BufferAttribute(C,4));q.setIndex(I);const m=new THREE.Mesh(q,MAT.kon||(MAT.kon=new THREE.MeshBasicMaterial({vertexColors:true,color:'#ffd21f',transparent:true,opacity:.8,depthWrite:false,side:THREE.DoubleSide})));m.position.y=.06;m.renderOrder=2;W3.grp.add(m);g.kon=m;return g})}}
 if(mode==='map')W3.nbt=(W3.nbt||0)+dt;k.L.forEach((g,i)=>{const p=nbPo(i,W3.nbt||0);g.visible=g.kon.visible=true;g.position.set(p.x,.35+.12*Math.sin(TT*5+i),p.z);g.rotation.y=p.ry;g.b.rotation.z=.12*Math.sin(TT*30+i);g.kon.position.set(p.x,.06,p.z);g.kon.rotation.y=p.ry;g.kon.scale.setScalar(nbR())});
 if(mode!=='map')return;const z=W3.pz;if(z<72&&z>70&&W3.nbi){fl.z_nB=1;save();SE.gold();W3.tx={s:'すりぬけた！',t:0,L:1.3};toast('ハチは あきらめて、お花の ほうへ とんで いった');refresh();return}
 W3.nbi=z>71.9&&z<82?1:z>82?0:W3.nbi;if(W3.safe<=0&&nbSee(W3.px,W3.pz)){W3.hit=(W3.hit|0)+1;SE.wob();SE.no();if(W3.hit===1)toast('高い 草の 中なら 見つからないよ');else if(W3.hit===3)toast('ハチが すこし ゆっくりに なったよ');for(let i=0;i<8;i++)W3.sc.pools.hoshi.add({x:W3.px+rnd(-.6,.6),y:rnd(.8,1.8),z:W3.pz,s:.6,L:.6,vy:1.4,face:1,vr:4});modosu(17,83.4,'みつかった〜！')}}
// ---------- はっぱの わたし
const sinH=(a,b,z,v,p)=>t=>[(a+b)/2+(b-a)/2*Math.sin(2*v/(b-a)*t+p),z],kuru=t=>[25.2+1.9*Math.cos(1.25*t),42+1.9*Math.sin(1.25*t)];
const HSA=[sinH(12,22,44.5,2.5,0),sinH(8.8,22,42,2.7,2),sinH(12.5,21.5,39.5,2.5,4),kuru],HSB=[()=>[17,44.5],()=>[17,42],()=>[17,39.5],kuru,sinH(8.8,14.5,42,1.8,0),sinH(19.5,21.9,42,1.2,0)];
const hsL=()=>zf('nP')?HSB:HSA,hsR=1.56;
function hsT(dt){let k=W3.hs;if(!k||k.grp!==W3.grp){k=W3.hs={grp:W3.grp,t:rnd(0,20),L:[],sho:W3.pz<40?[17,36.6]:[17,47.4]}}const F=hsL();while(k.L.length<F.length){const g=mkToy('hasu'+(k.L.length%3===2?'H':''),DECO[k.L.length%3===2?'hasuH':'hasu']);W3.grp.add(g);k.L.push(g)}
 const nr=Math.abs(W3.pz-42)<22;for(const g of k.L)g.visible=nr;if(!nr)return;const run=mode==='map'&&!fd;let on=null;if(run){const t0=k.t;let q=hsR;F.forEach((f,i)=>{const[x,z]=f(t0),d=Math.hypot(W3.px-x,W3.pz-z);if(d<q){q=d;on=i}});k.t+=dt;if(on!==null&&cellAt(M,W3.px,W3.pz)==='u'){const a=F[on](t0),b=F[on](k.t),dx=b[0]-a[0],dz=b[1]-a[1];W3.px+=dx;W3.pz+=dz;W3.me.position.x+=dx;W3.me.position.z+=dz;const t=W3.trail[0];if(Math.hypot(W3.px-t[0],W3.pz-t[1])>.09)W3.trail.unshift([W3.px,W3.pz,W3.ry]),W3.trail.length>260&&W3.trail.pop()}}
 F.forEach((f,i)=>{const[x,z]=f(k.t),g=k.L[i],o=i===on&&cellAt(M,W3.px,W3.pz)==='u';g.position.set(x,-.13+.02*Math.sin(TT*2+i)-(o?.05:0),z);g.rotation.y=i===3?k.t*1.25:Math.sin(k.t*.6+i)*.4;if(Math.random()<dt*1.5)W3.sc.pools.mizu.add({x:x+rnd(-1.4,1.4),y:-.1,z:z+1.2,s:.35,L:.4,vy:.8,g:3})});
 // 水の 上の 仲間は すいすい およぐ
 for(const f of W3.fol){const p=f.g.position;if(cellAt(M,p.x,p.z)==='u'&&!F.some(q=>{const[x,z]=q(k.t);return Math.hypot(p.x-x,p.z-z)<1.35})){f.g.b.position.y-=.34;f.g.b.rotation.x=.25;if(Math.random()<dt*2)W3.sc.pools.mizu.add({x:p.x+rnd(-.3,.3),y:0,z:p.z+.2,s:.4,L:.35,vy:1.2,g:5})}else f.g.b.rotation.x=0}
 if(!run)return;const c=cellAt(M,W3.px,W3.pz);if(c!=='u'){if(W3.pz>46)k.sho=[17,47.4];else if(W3.pz<38&&W3.px<35){k.sho=[17,36.6];if(!zf('nP')&&k.nor===0){fl.z_nP=1;save();SE.gold();W3.tx={s:'わたれた！',t:0,L:1.3};toast('カエルが はっぱを ならべて、橋に して くれた');k.L[0]&&nzPuff({x:17,z:42,hw:0,hd:0},14)}}k.nor=W3.pz<38?1:0;return}k.nor=0;k.oc=on===null?(k.oc||0)+dt:0;
 if(k.oc>.16&&W3.safe<=0){k.oc=0;k.f=(k.f|0)+1;SE.water();SE.drop();for(let i=0;i<16;i++)W3.sc.pools.mizu.add({x:W3.px+rnd(-.6,.6),y:.1,z:W3.pz+rnd(-.5,.5),s:rnd(.6,1.3),L:.7,vx:rnd(-2,2),vz:rnd(-2,2),vy:rnd(3,6),g:10});if(k.f===2)toast('はっぱが 近くに 来てから、まっすぐ のろう');modosu(...k.sho,'ドボーン！')}}
Object.assign(MAPS.niwa,{tick(dt){nbT(dt);hsT(dt)},ui(){if(mode!=='map')return;const h=W3.hs;if(!zf('nK')&&nkG().ht>25&&W3.pz>50.5&&W3.pz<68&&W3.px<35){const n=nkTr(nkG().s).U;for(const i of n.slice(-1)){const o=ents('nk'+i);if(!o)continue;const[a,b]=W3.scr(o.x,2.35,o.z);tx('まわす',a,b-6-3*Math.abs(Math.sin(TT*4)),15,'#ffe45a',{a:'center',o:'#7a1f12',w:5})}}
 if(!zf('nB')&&W3.pz>71&&W3.pz<84&&W3.px<35&&'g'===cellAt(M,W3.px,W3.pz)){const p=W3.me.position,[a,b]=W3.scr(p.x,2.2,p.z);bubble('しーっ…',a,b,1)}}});
// ---------- しらべた 時
Object.assign(NKD,{
kag(o){const k=nkG();k.s[o.e.i]^=1;SE.knob();o.bo=.3;for(let i=0;i<4;i++)W3.sc.pools.kira.add({x:o.x+rnd(-.6,.6),y:rnd(1,1.8),z:o.z+.3,s:.6,L:.6,vy:.8,face:1,vr:3})},
tuyu(o){talk(o.e.n,zf('nK')?['朝つゆが キラキラ 光って いる。']:['お日さまを あつめて 光る、大きな しずくだ。','かがみに 当てて、右上の つぼみまで 光を つなごう。'],null,()=>{mode='map'})},
tubomi(o){talk(o.e.n,['すやすや… 大きな つぼみは ねむって いる。','中から 小さく「バラバラ…」と 聞こえる。光が 当たれば 目を さますかも。'],null,()=>{mode='map'})},
ari(o){if(!(S.du.k_ari>0))return talk(o.e.n,['せっせ せっせ。アリたちが 引っこしで、道を ふさいで いる。','なにか あまい 物が あれば、おやつの 時間に なりそうだ。'],null,()=>{mode='map'});
 delete S.du.k_ari;fl.aki_niwa=1;S.ds.k_ari=1;nzPlay(3.2,(t,dt)=>{npose(o,clamp((t-.9)/2.1)||.001);if(t<.9)for(let i=0;i<9;i++)o.g.P['a'+i].position.y=Math.abs(Math.sin(t*14+i))*.35},[[0,()=>{SE.up();W3.tx={s:'角ざとうだ〜！',t:0,L:1.2}}],[.9,()=>SE.drum()],[1.4,()=>SE.drum()],[1.9,()=>SE.drum()],[2.6,()=>SE.gold()]],()=>{nzOpen(o);toast('おやつの 時間！ アリの 行列が 道を あけて くれた');nzNext()})},
itigo(o){miniGo('itigo',ok=>{if(ok){nzOpen(o);nzNext();toast('かごの 中から 宝箱が 出て きた！')}})},
mogu(o){miniGo('mogu',ok=>{if(ok){nzOpen(o);nzNext();toast('モグラが 宝箱を ほり出して くれた！')}})}
});
// ---------- ミニゲーム：イチゴひろい（かごを ゆびで うごかす）
const ITN=16,ITT=34;
const niwaSc=f=>mnSc((M0,g0)=>{const q=mkRng(6);for(let i=-9;i<9;i++)for(let j=-9;j<8;j++)g0.add(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),(i+j)&1?'#7fcf6a':'#74c55f',{x:i+.5,z:j+.5});for(let i=0;i<60;i++)kusaT(M0,q,q()*14-7,q()*9-6,.2+q()*.25,'#4cab55');f(M0,q)});
function itMk(){const m=MN;niwaSc((M0,q)=>{for(let i=-3;i<4;i++)M0.add(G.sp(1.5,14,10),['#4c9a50','#57a85a','#438d49'][(i+9)%3],{x:i*1.5,y:5.6+(i%2)*.35,z:-2.6,sy:1.1});for(let i=-3;i<4;i++)M0.add(G.cy(.14,.2,5,8),'#a8703a',{x:i*1.6+.3,y:2.4,z:-3.1});for(let i=0;i<13;i++){const x=-4+i*.66,y=4.7+q()*1.3;M0.add(G.sp(.26,10,8),'#f23b4a',{x,y,z:-1.3,sy:1.15}).add(G.co(.18,.12,6),'#8fe07a',{x,y:y+.28,z:-1.3,rx:PI})}for(const[d,x,z,s]of[['tulip',-3.9,-.4,1],['tulip',4,-.8,1.1],['hachi',-3.4,-2,.8],['ishi',3.6,1.2,.6]])DECO[d](sub(M0,x,z,s,0))});
 m.me=mnFr(m.sc.g,'kuma',0);m.kg=mkToy('itigoD',DECO.itigoD);m.kg.scale.setScalar(.9);m.sc.g.add(m.kg);m.fr=S.fr.slice(-4).map((k,i)=>{const o=mnFr(m.sc.g,k,i);o.position.set((i%2?1:-1)*(2.6+(i>>1)*.7),0,-.9-(i>>1)*.6);return o});m.x=m.tx0=0;m.dr=x=>{if(m.st==='go'){const a=W3.scr(-1,1.5,.6)[0],b=W3.scr(1,1.5,.6)[0];m.tx0=clamp((x-a)/(b-a)*2-1,-2.5,2.5)}else m.tp=[x]};itRe();mnSay('かごで キャッチ！',1.4)}
function itRe(){const m=MN;for(const q of m.L||[])m.sc.g.remove(q.g);m.st='go';m.L=[];m.n=0;m.T=ITT;m.w=.9;m.ps=[];m.dz=0;m.c=0}
function itUp(dt){const m=MN;m.x=lerp(m.x,m.tx0,Math.min(1,dt*13));m.dz=Math.max(0,m.dz-dt);for(const p of m.ps)p.t+=dt;m.ps=m.ps.filter(p=>p.t<.7);
 if(m.st==='go'){m.T-=dt;m.w-=dt;if(m.w<=0){m.w=rnd(.62,.92)-.012*Math.min(16,m.n);const r=Math.random(),k=r<.1?'itigoK':r<.1+.2-.03*Math.min(4,m.f)&&m.T<ITT-4?'igaN':'itigo',g=mkToy(k,DECO[k]);g.scale.setScalar(1.1);let x;do{x=rnd(-2.4,2.4)}while(Math.abs(x-(m.lx||9))<.5||Math.abs(x-(m.lx||0))>2.9);m.lx=x;m.sc.g.add(g);m.L.push({g,k,x,y:5.2,v:rnd(2.5,3.1)*(1-.05*Math.min(4,m.f)),t:0})}if(m.T<=0){m.st='mada';m.f++;SE.no()}}
 for(const q of m.L){q.t+=dt;q.y-=q.v*dt*(q.t<.35?.2:1);q.g.position.set(q.x+(q.t<.35?.05*Math.sin(q.t*60):0),q.y,.6);q.g.rotation.y+=dt*2;if(m.st==='go'&&q.y<1.75&&q.y>1.05&&Math.abs(q.x-m.x)<1.0){q.d=1;if(q.k==='igaN'){m.n=Math.max(0,m.n-2);m.c=0;m.dz=.5;SE.punch(1);m.ps.push({x:q.x,t:0,s:'いたっ！',c:'#ff9a8a'})}else{const v=q.k==='itigoK'?3:1;m.n+=v;m.c++;SE.star(Math.min(6,m.c%7));m.ps.push({x:q.x,t:0,s:v>1?'ラッキー +3':m.c%5===0?m.c+'れんぞく！':'キャッチ！',c:'#ffe45a'})}for(let i=0;i<7;i++)m.P[q.k==='igaN'?'hoshi':pick(['kira','heart'])].add({x:q.x+rnd(-.5,.5),y:1.7,z:.9,s:.6,L:.6,vy:rnd(1,2.4),vx:rnd(-1,1),face:1,vr:4});if(m.n>=ITN){m.st='kati';m.w=1.9;SE.win();mnSay('かごが いっぱい！',1.6)}}else if(q.y<.3){q.d=1;m.c=0;if(q.k!=='igaN')for(let i=0;i<4;i++)m.P.moku.add({x:q.x+rnd(-.3,.3),y:.2,z:.6,s:.5,L:.4,vy:.6})}}
 m.L=m.L.filter(q=>{if(q.d)m.sc.g.remove(q.g);return!q.d});if(m.st==='kati'){m.w-=dt;if(m.w<0)miniEnd(1);if(Math.random()<dt*20)m.P[pick(['kira','heart'])].add({x:rnd(-2.5,2.5),y:rnd(1,4),z:rnd(0,1.4),s:rnd(.6,1.1),L:1,vy:1,face:1,vr:3})}
 const v=Math.abs(m.tx0-m.x);m.me.position.set(m.x,0,.5);hop(m.me,m.t*(v>.1?16:7),m.st==='kati'?1:v>.1?.9:.35,1);if(m.dz>0)m.me.b.rotation.z=.25*Math.sin(m.t*30);m.kg.position.set(m.x,1.32+m.me.b.position.y,.55);m.kg.rotation.z=m.me.b.rotation.z*.6;if(m.me.P.armR){m.me.P.armR.rotation.x=-2.7;m.me.P.armL&&(m.me.P.armL.rotation.x=-2.7)}m.fr.forEach((o,i)=>hop(o,m.t*7+o.ph,m.st==='kati'?1:.4,1));sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,4.6,13.2,0,2.95,-.4,37])}
function itUi(W,H){const m=MN;mnHead('イチゴ '+Math.min(ITN,m.n)+'／'+ITN,W);for(const p of m.ps){const[a,b]=W3.scr(p.x,2.4+p.t*1.2,.6);g.globalAlpha=Math.min(1,(.7-p.t)*4);tx(p.s,clamp(a,70,W-70),b,20,p.c,{a:'center',o:'#5a1f1a',w:6});g.globalAlpha=1}
 if(m.st==='go'){bar(40,H-SB-44,W-80,12,clamp(m.T/ITT),m.T<8?'#ff6a4a':'#5ed07a');if(m.T>ITT-6)tx('ゆびで 左右に うごかそう',W/2,H-SB-70,18,'#fff',{a:'center',o:'rgba(40,70,20,.9)',w:6})}
 if(m.st==='mada')miniMada(m,W,H,m.n,ITN,'つぎは いがいがを へらすね',itRe)}
const miniMada=(m,W,H,a,b,s,f0)=>{const Y=H*.36;panel(34,Y,W-68,170,24);tx('おしい！ '+a+'／'+b,W/2,Y+46,22,'#e0561c',{a:'center'});tx(s,W/2,Y+76,14.5,BR,{a:'center',f:'b'});const f=()=>{SE.ok();f0()};btn(W/2-95,Y+100,190,50,'もう いちど！',f,{c:'r',z:19});HIT.main=f};
// ---------- ミニゲーム：モグラたたき（仲間は たたかない）
const MGN=16,MGT=34,MGP=[...Array(9)].map((_,i)=>[(i%3-1)*1.75,(i/3|0)*1.75-1.5]);
function mgMk(){const m=MN;niwaSc((M0,q)=>{M0.add(G.rb(6.4,.3,6.0,.5,2),'#b87848',{y:-.08,z:.2});for(const[x,z]of MGP)DECO.anaN(sub(M0,x,z,1,0));for(const[d,x,z,s]of[['himawari',-3.6,-4.2,.8],['himawari',3.6,-4.4,.9],['tulip',-1.4,-4,1],['tulip',1.2,-4.1,.9],['fensu',0,-5.2,1.1]])DECO[d](sub(M0,x,z,s,0))});
 m.ho=MGP.map(([x,z],i)=>{const a=mkEn('mogu'),b=mnFr(m.sc.g,S.fr[i%S.fr.length]||'kuma',i);a.scale.setScalar(1.35);m.sc.g.add(a);a.position.set(x,-2,z);b.position.set(x,-2,z);b.scale.multiplyScalar(.95);return{x,z,a,b,t:0,k:0,h:0}});m.me=mnFr(m.sc.g,'kuma',0);m.me.position.set(0,0,3.9);m.me.rotation.y=PI;mgRe();mnSay('モグラを たたこう！',1.4)}
function mgRe(){const m=MN;m.st='go';m.n=0;m.T=MGT;m.w=.8;m.ps=[];m.c=0;for(const o of m.ho){o.k=0;o.h=0;o.t=0}}
const mgL=()=>1.25+.14*Math.min(4,MN.f);
function mgTap(o){const m=MN;if(m.st!=='go'||!o.k||o.h||o.t<.08)return;o.h=.001;if(o.k===1){m.n++;m.c++;SE.punch(0);SE.star(Math.min(6,m.c%7));m.ps.push({o,t:0,s:m.c%5===0?m.c+'れんぞく！':pick(['ポカッ！','いてっ！','ナイス！']),c:'#ffe45a'});if(m.n>=MGN){m.st='kati';m.w=2;SE.win();mnSay('モグラ まいった！',1.7)}}else{m.n=Math.max(0,m.n-2);m.c=0;SE.no();m.ps.push({o,t:0,s:'ぼくだよ〜！',c:'#ff9a8a'})}m.me.sw=.25;for(let i=0;i<7;i++)m.P[o.k===1?'hoshi':'moku'].add({x:o.x+rnd(-.5,.5),y:1.2,z:o.z+.3,s:.6,L:.5,vy:rnd(1,2.6),vx:rnd(-2,2),face:1,vr:4})}
function mgUp(dt){const m=MN;for(const p of m.ps)p.t+=dt;m.ps=m.ps.filter(p=>p.t<.7);if(m.st==='go'){m.T-=dt;m.w-=dt;if(m.w<=0){m.w=rnd(.46,.72)-.01*Math.min(12,m.n);const F=m.ho.filter(o=>!o.k);if(F.length>4){const o=pick(F);o.k=Math.random()<.22&&S.fr.length?2:1;o.t=0;o.h=0;SE.pop()}}if(m.T<=0){m.st='mada';m.f++;SE.no()}}else if(m.st==='kati'){m.w-=dt;if(m.w<0)miniEnd(1)}
 const L=mgL();for(const o of m.ho){if(o.k){o.t+=dt;if(o.h)o.h+=dt;if(o.t>L||o.h>.42||m.st==='mada'){o.k=0}}const u=o.k?Math.min(clamp(o.t/.14),clamp((L-o.t)/.16)):0,y=o.h?lerp(0,-1.6,clamp((o.h-.1)/.3)):lerp(-1.6,0,eB(u)*1);const kt=m.st==='kati';o.a.position.y=o.k===1?y:-3;o.b.position.y=kt?Math.abs(Math.sin(m.t*8+o.x))*.6:o.k===2?y:-3;o.a.visible=o.k===1;o.b.visible=o.k===2||kt;const q=o.k===1?o.a:o.b;q.b.scale.y=o.h?.7:1+.04*Math.sin(m.t*12);if(!o.h)q.b.rotation.z=.08*Math.sin(m.t*9+o.x)}
 m.me.sw=Math.max(0,(m.me.sw||0)-dt);hop(m.me,m.t*8,m.st==='kati'?1:.35,1);if(m.me.P.armR)m.me.P.armR.rotation.x=-2.4+m.me.sw*9;sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,11.6,12,0,.4,.1,35])}
function mgUi(W,H){const m=MN;mnHead('モグラ '+m.n+'／'+MGN,W);if(m.st==='go'){for(const o of m.ho){if(!o.k||o.h)continue;const[a,b]=W3.scr(o.x,.7,o.z);area(a-52,b-58,104,108,()=>mgTap(o))}bar(40,H-SB-44,W-80,12,clamp(m.T/MGT),m.T<8?'#ff6a4a':'#5ed07a');if(m.T>MGT-6)tx('仲間は たたいちゃ ダメだよ',W/2,H-SB-70,18,'#fff',{a:'center',o:'rgba(40,70,20,.9)',w:6})}
 for(const p of m.ps){const[a,b]=W3.scr(p.o.x,1.9+p.t*1.2,p.o.z);g.globalAlpha=Math.min(1,(.7-p.t)*4);tx(p.s,clamp(a,70,W-70),b,20,p.c,{a:'center',o:'#5a1f1a',w:6});g.globalAlpha=1}
 if(m.st==='mada')miniMada(m,W,H,m.n,MGN,'つぎは ゆっくり 顔を 出すね',mgRe)}
Object.assign(MNK,{itigo:[itMk,itUp,itUi],mogu:[mgMk,mgUp,mgUi]});
// ---------- ムービー
{const dm=(k,s,x,y,z,ry=0)=>{const o=new THREE.Mesh(geo('d_'+k,DECO[k]),MAT.toy);o.castShadow=o.receiveShadow=true;o.scale.setScalar(s);o.position.set(x,y,z);o.rotation.y=ry;return o};
 const kiz=(E,dt,n,B,o)=>{if(Math.random()<dt*n)E.P[pick(o||['kira','hoshi','heart'])].add({x:rnd(B[0],B[1]),y:rnd(B[2],B[3]),z:rnd(B[4],B[5]),s:rnd(.14,.32),L:rnd(1,1.9),vy:-1,vx:rnd(-.4,.4),face:1,vr:rnd(-3,3)})};
 const chz=F=>{const f=fl;fl=F;const m={...MAPS.niwa,sc:null,rows:null};buildMap(m);const s=m.sc;for(const e of EV.niwa)if(e.k==='gt'&&DECO[e.md]&&e.kd!=='kaku'&&!F['z_'+e.id]){const g=mkToy('gt_'+e.id,DECO[e.md]),o={e,g};g.position.set(e.at[0]*2,0,e.at[1]*2);if(e.id==='nE')npose(o,0);if(e.kd==='kag')g.P.men.rotation.y=PI/4;s.add(g);if(e.id==='nK')npose(o,F.z_nKo?1:0)}for(const[x,z]of[[15,44.5],[19,42],[14,39.5],[24,42.6],[27,41]])s.add(dm(x===19?'hasuH':'hasu',1,x,-.12,z));fl=f;return s};
 BUTAI.niw2=()=>chz({});BUTAI.niw3=()=>chz({z_nA:1,z_nF:1,z_nKo:1});
 const kaoA=(L,f)=>Object.fromEntries(L.map(k=>[k,f])),cho=(E,x,y,z,s=1.2)=>{const g=mkToy('choN',DECO.choN);g.scale.setScalar(s);g.position.set(x,y,z);E.add(g);return g},pata=(g,t)=>{g.P.hL.rotation.z=.9*Math.sin(t*22);g.P.hR.rotation.z=-.9*Math.sin(t*22)};
 // 着いた 時
 EIGA.n1a=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(0,6),R=fl.c_niwa;return{kao:{kuma:['n','h','o','k'],...kaoA(F,['h','o'])},cut:[
  {d:3.1,st:'niw2',so:'op1',ld:['asa'],sun:[21,93,10],in(E){E.put('ku','kuma','n',21,97,PI);F.forEach((k,i)=>E.put(k,k,'h',21,99,PI));E.c1=cho(E,20,1.6,90,.8)},up(E,t,u,dt){at(E.a.ku,21,97.4-t*1.4,PI);aruku(E.a.ku,t,10);F.forEach((k,i)=>{at(E.a[k],21+(i%2?.6:-.6),98.9+(i>>1)*.95-t*1.4,PI);aruku(E.a[k],t+i*.13,10)});pata(E.c1,t);E.c1.position.set(22.4+Math.sin(t*1.7)*.9,2.1+.25*Math.sin(t*3),92.4-t*.5);E.c1.rotation.y=PI+Math.cos(t*1.7);kiz(E,dt,8,[17,25,1.4,3.4,86,95],['heart','kira'])},cam:(t,u)=>mixA([19.2,.8,86.2,21,1.15,95,34],[22.6,1.1,87.2,21,1.1,93.6,30],sm01(u)),fk:[[.35,1.7,'お日さま、/ぽっかぽか〜','ku',1.7],...(F[0]?[[1.85,3.1,'お花の いい におい！',F[0],1.4]]:[])],sd:[[.35,()=>SE.voice(67)],[1.85,()=>SE.voice(74)]]},
  {d:5.2,st:'niw2',sun:[17,70,24],in(E){E.put('ku','kuma','n',21,92,PI);E.cs=[0,1,2].map(i=>cho(E,14+i*5,3+i,72-i*8,1.6))},up(E,t,u,dt){aruku(E.a.ku,0);E.cs.forEach((g,i)=>{pata(g,t+i);g.position.set(12+i*6+Math.sin(t*.9+i*2)*3,3+i*.8+.5*Math.sin(t*2+i),76-i*9-t*1.2);g.rotation.y=PI+.6*Math.cos(t*.9+i*2)});kiz(E,dt,14,[4,34,2,8,50,84],['heart','kira'])},cam:(t,u)=>mixA([21,3,98,21,2,86,38],[19,38,106,19,0,62,44],sm01(clamp((t-.5)/4.1))),tx:[[1.0,2.9,R?'おにわの 国は…':'高い いけがきの むこうは…'],[3.1,5.1,R?'お花と いっしょに、大きく 育って いました！':'お日さま いっぱいの、おにわの 国！']],sd:[[1.3,()=>SE.up()]]},
  {d:3.4,st:'niw2',sun:[17,42,20],in(E){},up(E,t,u,dt){if(Math.random()<dt*12)E.P.mizu.add({x:rnd(4,32),y:0,z:rnd(38,46),s:rnd(.3,.7),L:.6,vy:2,g:6});kiz(E,dt,10,[4,32,1,5,30,48],['kira'])},cam:(t,u)=>mixA([6,9,60,14,0,43,40],[29,10,50,18,0,30,40],sm01(u)),tx:[[.2,3.3,R?'新しい 仕掛けも、にょきにょき！':'見はりの ハチに、アリの 行列、/ゆらゆら はっぱの 池…']]},
  {d:3.4,st:'niw2',tr:'pika',sun:[21,88,8],in(E){E.put('ku','kuma','n',21,88.6,.2);F.forEach((k,i)=>E.put(k,k,'h',21+[-1.3,1.3,-2.2,2.2,-.7,.7][i],87.2-(i>3?1:0),0));E.c1=cho(E,22.4,2.4,89.4,.62)},up(E,t,u,dt){const k=E.a.ku,g=E.c1;pata(g,t<.9?t:t*.5);const q=seg(t,0,.8);if(t<1.75)g.position.set(lerp(22.6,21.0,q),lerp(2.6,1.26,q)+.15*Math.sin(q*PI),lerp(90,89.5,q));else g.position.set(21.1+(t-1.75)*2.6,1.3+(t-1.75)*2.4,89.4);g.rotation.y=PI;if(t>.7&&t<1.7){kaoF(k,'k');k.b.rotation.x=-.28*seg(t,.9,1.65);k.b.position.x=.03*Math.sin(t*50)*seg(t,.9,1.6)}else if(t>=1.7){kaoF(k,'h');k.b.rotation.x=.4*(1-seg(t,1.75,2.1));tobu(k,t,1.75,.4,.4);tobu(k,t,2.6,.5,.45)}F.forEach((q,i)=>{if(t>1.7)tobu(E.a[q],t,1.75+i*.05,.55,.45);if(t>2.4)tobu(E.a[q],t,2.55+i*.08,.45,.45)});if(t>1.7&&t<1.8)for(let i=0;i<6;i++)E.P.moku.add({x:21+rnd(-.3,.3),y:.95,z:89.7,s:rnd(.2,.42),L:.5,vz:rnd(2,5),vx:rnd(-2,2),vy:rnd(0,1)})},cam:(t,u)=>mixA([21.7,1.25,94,21,1.2,88.6,28],[20.7,1.3,92.6,21,1.2,88.6,30],sm01(u)),fk:[[1.0,1.7,'は… は…','ku',1.75],[1.72,2.45,'はっくしょーん！','ku',1.75],[2.5,3.4,'さあ、しゅっぱーつ！','ku',1.75]],sd:[[1.0,()=>SE.voice(64)],[1.72,()=>{SE.punch(0);SE.voice(76)}],[2.5,()=>SE.voice(69)],[2.55,()=>SE.drum()]]}
 ]}};
 // 空の おさんぽ
 EIGA.n1b=()=>{const F=S.fr.filter(k=>k!=='heli'&&k!=='hajime').slice(-5),nor=(E,x,y,z,ry,t)=>{const h=E.a.he,k=E.a.ku;if(!E.br||E.br.parent!==E.g){E.br=E.add(mkToy('burN',m=>{for(const s of[-1,1])m.add(G.cy(.025,.025,2.4,5),'#fff6e0',{x:s*.62,y:1.2,rz:s*.06});m.add(G.rb(1.5,.12,.6,.05,1),'#ee4036',{}).add(G.st(.14,.06,.03),'#ffe45a',{z:.31})}));if(h.P.body)h.P.body.visible=false;if(k.P.hata)k.P.hata.visible=false}E.br.visible=1;E.br.position.set(x,y-1.62,z);E.br.rotation.set(0,ry,0);E.br.b.rotation.z=.05*Math.sin(t*2.1);at(h,x,z,ry,y);anim(h,'heli');h.b.rotation.z=.08*Math.sin(t*2.6);h.b.rotation.x=.12;at(k,x-.0*Math.sin(ry),z,ry,y-1.62);k.b.rotation.x=.1*Math.sin(t*2.6+1);k.b.rotation.z=.05*Math.sin(t*2.1);};return{kao:{kuma:['o','h','n'],heli:['h','n'],...kaoA(F,['o','h'])},cut:[
  {d:3.4,st:'niw3',so:'op3',ld:['hiru'],sun:[17,57,9],in(E){E.put('he','heli','h',17,57,PI);E.put('ku','kuma','o',17,57,.5);F.forEach((k,i)=>E.put(k,k,'o',14.6+i*1.2,54.9-(i%2)*.7,0))},up(E,t,u,dt){const y=lerp(1.75,6.4,sm01(clamp((t-.7)/2.6)));nor(E,17,y,57-t*.1,.35,t);if(t<1.4)for(let i=0;i<2;i++)if(Math.random()<dt*24){const a=rnd(0,TAU);E.P.moku.add({x:17+Math.cos(a)*.8,y:.2,z:57+Math.sin(a)*.8,s:.6,L:.6,vx:Math.cos(a)*4,vz:Math.sin(a)*4})}F.forEach((k,i)=>{const g=E.a[k];g.b.rotation.x=-.22*seg(t,.9,2);if(t>1.4)tobu(g,(t+i*.1)%.9,.1,.3,.4)})},cam:(t,u)=>mixA([18.8,1.7,66.4,17,1.7,57,32],[19.6,1.2,66,17,5.0,57,34],sm01(clamp((t-.6)/2.6))),fk:[[.15,1.2,'しっかり つかまってね！','he',1.1],[1.5,3.3,'わ、わ、うかんだ〜！','ku',.4]],sd:[[.15,()=>SE.voice(76)],[.8,()=>SE.up()],[1.5,()=>SE.voice(70)]]},
  {d:5.4,st:'niw3',tr:'pika',sun:[18,50,22],in(E){E.put('he','heli','h',20,60,PI);E.put('ku','kuma','h',20,60,PI);E.km=[[12,10,40,1.5],[27,12,30,1.2],[8,11,24,1.3],[31,9,48,1]].map(([x,y,z,s])=>{const o=dm('kumo',s,x,y,z);o.castShadow=false;return E.add(o)});E.cs=[0,1].map(i=>cho(E,0,0,0,1.5))},up(E,t,u,dt){const x=18+3.2*Math.sin(t*.8),z=64-t*6.2,y=12+.4*Math.sin(t*1.7);nor(E,x,y,z,PI+.3*Math.cos(t*.8),t);E.km.forEach((o,i)=>o.position.x+=dt*(.5+.2*i));E.cs.forEach((g,i)=>{pata(g,t+i);g.position.set(x+(i?1.7:-1.8)+.3*Math.sin(t*3+i),y-.6+.4*Math.sin(t*2.4+i),z+.6);g.rotation.y=PI})},cam:(t,u)=>{const x=18+3.2*Math.sin(t*.8),z=64-t*6.2;return mixA([x+2.6,15.6,z+10,x*.7+5,9.6,z-2,40],[x-2.4,17,z+9,x*.7+5,8.4,z-4,42],sm01(u))},tx:[[.3,2.6,'ひゅ〜ん！ 空の おさんぽです。'],[2.8,5.2,'池も、アリさんの 行列も、/まめつぶ みたい！']],sd:[[.1,()=>SE.up2()],[1.6,()=>SE.voice(72)]]},
  {d:3.3,st:'niw3',sun:[18,30,12],in(E){E.put('he','heli','h',18,30,0);E.put('ku','kuma','h',18,30,0);E.km=[[13,11,24,1.6],[24,12.4,22,1.4],[18,9,18,2]].map(([x,y,z,s])=>{const o=dm('kumo',s,x,y,z);o.castShadow=false;return E.add(o)})},up(E,t,u,dt){nor(E,18,12+.25*Math.sin(t*2),30,.15*Math.sin(t),t);E.km.forEach((o,i)=>{o.position.x-=dt*(1.4+.4*i)});kiz(E,dt,12,[15,21,11,14,28,32],['kira','hoshi'])},cam:(t,u)=>mixA([20.4,11.1,39.6,18,11.9,30,33],[16.8,11.5,38.6,18,12,30,31],sm01(u)),fk:[[.2,1.5,'高い 所って きもち いいね！','ku',.35],[1.65,3.2,'でしょ？ また いつでも/つれて いって あげる！','he',.95]],sd:[[.2,()=>SE.voice(68)],[1.65,()=>SE.voice(76)]]},
  {d:2.6,st:'niw3',sun:[17,57,8],in(E){E.put('he','heli','h',17,57,0);E.put('ku','kuma','h',17,57,0);F.forEach((k,i)=>E.put(k,k,'h',14.6+i*1.2,54.8-(i%2)*.7,0))},up(E,t,u,dt){const q=sm01(clamp(t/.9)),y=lerp(4.6,1.62,q);if(t<1){nor(E,17,y,57.2,0,t)}else{E.br.visible=false;E.a.ku.P.hata.visible=true;at(E.a.he,18.5,56.4,-.2,.5+.08*Math.sin(t*4));anim(E.a.he,'heli');at(E.a.ku,17,57.4,0);tobu(E.a.ku,t,1.05,.35,.35);tobu(E.a.ku,t,1.7,.5,.45);if(t<1.1)for(let i=0;i<2;i++)E.P.moku.add({x:17+rnd(-.6,.6),y:.15,z:57.6,s:.6,L:.5,vx:rnd(-2,2),vy:.6})}F.forEach((k,i)=>{if(t>1)tobu(E.a[k],t,1.1+i*.1,.5,.45)});if(t>1)kiz(E,dt,16,[13,21,2,4,54,58])},cam:(t,u)=>mixA([16,1.7,65.5,17,2.2,57,32],[17.6,1.4,64.9,17.2,1.25,57,32],sm01(clamp(t/1.1))),fk:[[1.15,2.6,'ただいま〜！/たのしかった！','ku',1.75]],sd:[[1.0,()=>SE.drop()],[1.15,()=>SE.voice(69)]]}
 ]}};
 // ボスの あと：雨の 日の おむかえ
 EIGA.n1c=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(-6),C=['#ff8a9a','#ffd23a','#5ab7f0','#6fd07a','#ff9a4a','#b98aff'],
  kasa=(g,i,s=1)=>{const o=new THREE.Mesh(geo('kasa'+i%6,DECO.kasa(C[i%6])),MAT.toy);o.castShadow=true;o.scale.setScalar(s/g.s0);o.position.set(.12,1.72/g.s0,.05);g.b.add(o);return o},
  ame=(E,dt,B,n=60)=>{for(let i=0;i<3;i++)if(Math.random()<dt*n)E.P.mizu.add({x:rnd(B[0],B[1]),y:B[2],z:rnd(B[3],B[4]),s:.24,L:B[2]/13,vy:-13})},
  niji=E=>{const m=new Mod();['#ff6a7a','#ff9f4a','#ffe45a','#6fd07a','#5ab7f0','#a08aff'].forEach((c,i)=>m.add(G.to(9.4-i*.55,.29,PI,44),c,{e:.55}));const q=new THREE.Mesh(m.one(),MAT.nj||(MAT.nj=toyMat(false,{transparent:true,opacity:.85},1)));return E.add(q)};
  return{kao:{zouN:['n'],zouS:['n'],kuma:['h','n'],...kaoA(F,['h'])},cut:[
  {d:3.9,st:'f_niwa',tr:'kuro',so:'op2',ld:['yoru'],kage:.45,sun:[0,0,8],in(E){E.put('zo','zouS','n',0,-.4,.25,1.0)},up(E,t,u,dt){const a=E.a.zo;a.b.rotation.x=-.1*seg(t,1.2,2.2);a.b.scale.y=1-.05*seg(t,1.2,2.2)+.015*Math.sin(t*3);ame(E,dt,[-5,5,7,-4,5],90);if(Math.random()<dt*20)E.P.wa.add({x:rnd(-4,4),y:.06,z:rnd(-2,4),L:.4,s:.25,gr:1.6})},cam:(t,u)=>mixA([1.6,2.0,10.6,0,1.35,-.4,32],[.8,1.7,9.2,0,1.3,-.4,30],sm01(u)),tx:[[.4,1.9,'つぎの 雨の 日の ことです。'],[2.1,3.8,'ゾウの じょうろは、空を 見て いました。']],fk:[[1.2,3.7,'きょうも、/ひとりかなあ…','zo',2.7]],sd:[[1.2,()=>SE.voice(58)]]},
  {d:3.6,st:'f_niwa',sun:[0,4,9],kage:.25,ld:['asa'],in(E){E.put('ku','kuma','h',0,6,PI);kasa(E.a.ku,1);F.forEach((k,i)=>{E.put(k,k,'h',0,7,PI);kasa(E.a[k],i+2)})},up(E,t,u,dt){const z=6.4-t*1.5;at(E.a.ku,0,z,PI);aruku(E.a.ku,t,11);F.forEach((k,i)=>{at(E.a[k],(i%2?1:-1)*(.95+(i>>1)*.35),z+1.0+(i>>1)*1.05,PI);aruku(E.a[k],t+i*.17,11)});ame(E,dt,[-5,5,7,-4,8],80);if(Math.random()<dt*20)E.P.wa.add({x:rnd(-4,4),y:.06,z:rnd(-3,7),L:.4,s:.25,gr:1.6})},cam:(t,u)=>{const z=6.4-t*1.5;return[lerp(-1.6,1.2,sm01(u)),1.5,z-6.6,0,1.35,z,36]},fk:[[.35,1.8,'おーーい！','ku',2.6],[1.9,3.5,'むかえに 来たよ〜！','ku',2.6]],sd:[[.35,()=>SE.voice(72)],[1.9,()=>SE.voice(69)]]},
  {d:3.8,st:'f_niwa',sun:[0,0,8],ld:['asa'],in(E){E.put('zo','zouN','n',0,-.6,.1,1.0);const k=new THREE.Mesh(geo('kasa0',DECO.kasa(C[0])),MAT.toy);k.castShadow=true;k.scale.setScalar(2.1);k.position.set(.3,3.7,-.4);E.kk=E.add(k);E.put('ku','kuma','h',1.25,2.0,-.3);F.forEach((q,i)=>{E.put(q,q,'h',[-2.0,2.5,-2.9,-2.5,3.2,-1.3][i],[1.2,.6,0,2.4,1.9,2.7][i],i%2?-.5:.5);kasa(E.a[q],i+2,.9)})},up(E,t,u,dt){const a=E.a.zo;tobu(a,t,.5,.3,.45);tobu(a,t,1.3,.4,.45);furu(a,t,7,.04);E.kk.position.y=3.7+a.b.position.y;E.kk.rotation.z=.08*Math.sin(t*3);tobu(E.a.ku,(t+.2)%1.1,.2,.3,.4);F.forEach((k,i)=>tobu(E.a[k],(t+i*.15)%1.1,.2,.25,.4));ame(E,dt,[-5,5,7,1,6],40);if(Math.random()<dt*12)E.P.heart.add({x:rnd(-1.6,1.6),y:rnd(1.8,3),z:rnd(.4,1.4),s:rnd(.4,.8),L:1.3,vy:1.1,face:1,vr:rnd(-2,2)})},cam:(t,u)=>mixA([-1.8,2.6,15.4,0,2.1,0,36],[1.2,2.3,14.4,0,2.1,0,35],sm01(u)),fk:[[.4,3.6,'むかえに 来て…/くれたの！？ パオ〜ン！','zo',2.9]],sd:[[.4,()=>SE.voice(60)],[.6,()=>SE.up()]]},
  {d:4.6,st:'machi',tr:'pika',so:'op1',ld:['asa'],sun:[15,17,14],in(E){const n=niji(E);n.position.set(15,-.4,2);E.nj=n;E.put('zo','zouN','n',12.4,17.4,.7,.95);E.put('ku','kuma','h',15.6,20,0);F.forEach((k,i)=>E.put(k,k,'h',[14.2,17.2,18.6,13.4,19.6,16.4][i],[20.6,20.2,19.4,21.4,20.6,21.4][i],0))},up(E,t,u,dt){E.nj.scale.setScalar(.3+.7*eB(clamp(t/1.1)));const a=E.a.zo;a.b.rotation.x=-.12+.08*Math.sin(t*5);if(t>.2)for(let i=0;i<3;i++)if(Math.random()<dt*46){const v=rnd(2.4,4.6);E.P.mizu.add({x:13.6,y:1.75,z:19.0,s:rnd(.5,.9),L:.95,vx:v*.62+rnd(-.5,.5),vz:v*.5,vy:rnd(3,4.6),g:7})}let i=0;for(const k in E.a)if(k!=='zo'){tobu(E.a[k],(t+i*.19)%1.15,.2,.32,.4);i++}kiz(E,dt,16,[10,21,3,6,14,22],['kira','heart'])},cam:(t,u)=>mixA([15.4,2.0,31,15.2,2.6,17,36],[15,6.4,36,15,3.4,14,40],sm01(u)),tx:[[.4,2.3,'ゾウの じょうろが 水を まくと…'],[2.5,4.5,'町に、大きな にじが かかります。']],sd:[[.2,()=>SE.water()],[.5,()=>SE.up()],[2.4,()=>SE.gold()]]}
 ]}};
 MOV.push(['n1a','お日さまの お庭',['kuma'],['#d8f6a8','#7ac860']],['n1b','空の おさんぽ',['kuma','heli'],['#c8ecff','#6fb8f0']],['n1c','雨の 日の おむかえ',['zouN','kuma','kiba'],['#ffe0ec','#8fb4f0']]);
}
