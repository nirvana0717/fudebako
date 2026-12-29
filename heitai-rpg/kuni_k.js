// 公園の 国（第2章）：なわとびの 門、水たまりの海と 木の葉の 船、シーソー、すべり台の 山、砂場の さばく、けんけんぱ。
'use strict';
Object.assign(KS,{koen:{sky:'#c4e8f4',gr:['#d6e8a2','#cce094'],pa:['#f7a48e','#f29680','#fab39e'],ho:'#fff6ea',yu:['#8fd0ee','#82c6e8','#9ddaf4','#78bee4'],wa:['#7fb4d8','#8cc0e2'],wk:'#d8f0ff',ed:'#b9a074',ha:['#e0b070','#d29f5c'],out:'#c2d886',mW:'#a87a4a',mG:'#cce094',mP:'#f7a48e',mA:'#6fb0dc',lt:['#ffffff','#e8dca8',1.5,'#fff4d8',2.35]}});
Object.assign(KI,{koen:'tanpo'});Object.assign(OM,{koen:['booru',1.05,0]});Object.assign(OK,{koen:['matubo',1.1]});
// ---------- 形
const TIRE=['#ee5a4a','#4a94ea','#ffc93a','#5cc070','#ffffff','#ff8ac0'];
KABE.koen=(M,cx,cz,c,r,lo)=>{const k=(c*5+r*3)%6;if(lo||(c+r)%3===0){const R=lo?.62:.86,h=lo?.05:.45;M.add(G.to(R,.3,PI,16),TIRE[k],{x:cx,y:h,z:cz,r:.85}).add(G.to(R,.12,PI,14),'#fff6e4',{x:cx,y:h,z:cz+.24,r:.8});if(!lo)M.add(G.rb(1.9,.6,1.6,.2,2),'#b98a58',{x:cx,y:.22,z:cz-.1})}
 else for(let i=0;i<2;i++)for(let j=0;j<2;j++){const h=1.1+((c*3+r*5+i*2+j*3)%4)*.28;M.add(G.cy(.5,.52,h,10),['#a87446','#b5804e','#9c6a3e'][(i+j+c)%3],{x:cx-.5+i,y:h/2-.05,z:cz-.5+j}).add(G.cy(.42,.42,.04,10),'#f0d2a0',{x:cx-.5+i,y:h-.04,z:cz-.5+j}).add(G.cy(.2,.2,.05,8),'#d8b078',{x:cx-.5+i,y:h-.035,z:cz-.5+j})}};
const kusaK=(M,x,z,rn,s=1)=>{for(let i=0;i<3;i++)M.add(G.co(.05*s,.34*s,4),['#8fc05a','#7fb44e','#a0cc68'][i],{x:x+(i-1)*.1*s,y:.15*s,z:z+(rn()-.5)*.12,rz:(1-i)*.35})};
SAKU.koen=(M,x,z,n,rn)=>{for(let i=0;i<n;i++){const X=x+.2+rn()*1.6,Z=z+.2+rn()*1.6,q=rn();if(q<.6)kusaK(M,X,Z,rn);else if(q<.86){for(let j=0;j<3;j++)M.add(G.sp(.1,7,5),'#6fbf62',{x:X+Math.cos(j*2.1)*.1,y:.06,z:Z+Math.sin(j*2.1)*.1,sy:.4})}else M.add(G.cy(.02,.02,.16,4),'#6fae48',{x:X,y:.08,z:Z}).add(G.sp(.09,7,5),'#ffd23a',{x:X,y:.17,z:Z,sy:.6,e:.1})}};
const hapF=(m,c,d,s=1,o={})=>{const X=o.x||0,Y=o.y||0,Z=o.z||0,R=o.ry||0,P=(x,z)=>[X+x*Math.cos(R)+z*Math.sin(R),Z-x*Math.sin(R)+z*Math.cos(R)];const n=9;for(let i=0;i<n;i++){const u=(i+.5)/n,w=Math.sin(Math.pow(u,.8)*PI)*.86*s,z=(u-.5)*2.9*s,[x1,z1]=P(0,z);m.add(G.rb(w*2,.09,2.9*s/n*1.14,.04,1),c,{x:x1,y:Y+.42*s*Math.pow(Math.abs(u-.5)*2,2.2),z:z1,ry:R,rx:-(u-.5)*.55*Math.cos(0)});for(const q of[-1,1]){const[x2,z2]=P(q*w*.93,z);m.add(G.sp(.15*s,7,5),c,{x:x2,y:Y+.42*s*Math.pow(Math.abs(u-.5)*2,2.2)+.1,z:z2,sz:1.5,ry:R})}}const[a,b]=P(0,0);m.add(G.rb(.07,.05,2.5*s,.02,1),d,{x:a,y:Y+.08,z:b,ry:R})};
Object.assign(DECO,{
tanpo(m){m.add(G.cy(.05,.07,1.7,7),'#8fc05a',{y:.85,rz:.04});const q=mkRng(8);m.add(G.sp(.52,14,10),'#ffffff',{y:1.95,e:.18,r:.9});for(let i=0;i<26;i++){const a=q()*TAU,b=q()*2-1,r=Math.sqrt(1-b*b);m.add(G.sp(.09,5,4),'#fffdf4',{x:Math.cos(a)*r*.56,y:1.95+b*.56,z:Math.sin(a)*r*.56,e:.35})}for(let i=0;i<5;i++){const a=i*TAU/5+.3;m.add(G.rb(.2,.05,.8,.04,1),i%2?'#8fc05a':'#7fb44e',{x:Math.cos(a)*.42,y:.1,z:Math.sin(a)*.42,ry:-a+PI/2,rx:.12})}},
booru(m){m.add(G.sp(.95,24,18),'#ee5a4a',{y:.92,k:.15,r:.4}).add(G.to(.955,.09,TAU,32),'#ffffff',{y:.92,rz:.5,rx:PI/2}).add(G.st(.34,.15,.05),'#ffe45a',{y:1.45,z:.72,rx:-.7,e:.2})},
matubo(m){const q=mkRng(4);for(let i=0;i<7;i++){const y=.12+i*.15,r=.6*Math.sin((i+1.6)/8.6*PI),n=8-(i>4?2:0);for(let j=0;j<n;j++){const a=j*TAU/n+i*.4;m.add(G.sp(.17,7,5),['#a06a3c','#8f5c32','#b07a48'][(i+j)%3],{x:Math.cos(a)*r,y,z:Math.sin(a)*r,sy:.55})}}m.add(G.sp(.45,10,8),'#7a4c28',{y:.55,sy:1.1})},
// 外の けしき
burankoD(m){for(const s of[-1,1])for(const z of[-1,1])m.add(G.cy(.13,.15,7.2,10),'#4a94ea',{x:s*3.4,y:3.4,z:z*1.1,rx:-z*.3});m.add(G.cy(.14,.14,7.2,10),'#ffc93a',{y:6.8,rz:PI/2});for(const s of[-1,1]){for(const q of[-1,1])m.add(G.cy(.04,.04,5,6),SIL,{x:s*1.6+q*.55,y:4.3});m.add(G.rb(1.5,.16,.6,.06,1),s>0?'#ee5a4a':'#5cc070',{x:s*1.6,y:1.8})}},
jungleD(m){const C=['#ee5a4a','#ffc93a','#4a94ea','#5cc070'];for(let i=0;i<4;i++)for(let j=0;j<3;j++){m.add(G.cy(.09,.09,4.4-j*.0,8),C[(i+j)%4],{x:-2.1+i*1.4,y:2.2,z:-1.4+j*1.4})}for(let y=0;y<3;y++){for(let j=0;j<3;j++)m.add(G.cy(.08,.08,4.4,8),C[(y+j+1)%4],{y:1.4+y*1.45,z:-1.4+j*1.4,rz:PI/2});for(let i=0;i<4;i++)m.add(G.cy(.08,.08,3,8),C[(y+i+2)%4],{x:-2.1+i*1.4,y:1.4+y*1.45,rx:PI/2})}},
kiD(m){m.add(G.la([[2.2,0],[1.5,.6],[1.2,2],[1.15,6],[1.3,8]],16),'#a0764a',{r:.9});const q=mkRng(3);for(let i=0;i<14;i++){const a=i*2.4,r=1+q()*2.4;m.add(G.sp(1.5+q()*.7,10,8),['#8cc455','#7eb84a','#9ad064'][i%3],{x:Math.cos(a)*r,y:8+q()*2.4,z:Math.sin(a)*r})}},
benchiD(m){for(const s of[-1,1])m.add(G.rb(.3,1.7,1.8,.08,1),'#6a7a8a',{x:s*2.6,y:.85});for(let i=0;i<4;i++)m.add(G.rb(6.6,.2,.46,.06,1),'#c98a4a',{y:1.8,z:-.75+i*.52});for(let i=0;i<3;i++)m.add(G.rb(6.6,.5,.18,.06,1),'#c98a4a',{y:2.4+i*.62,z:-1.1-i*.1})},
// なわとびの 門（はば 6）：つえに 顔の ある ふたり
nawaG(m){for(const s of[-1,1]){m.part(s<0?'hL':'hR',s*2.45,0,0).add(G.cy(.34,.3,1.5,16),s<0?'#ff8ac0':'#5ab7f0',{y:.95}).add(G.sp(.35,14,10),s<0?'#ff8ac0':'#5ab7f0',{y:1.7,sy:.8}).add(G.cy(.36,.36,.16,16),'#ffffff',{y:.55}).add(G.cy(.36,.36,.16,16),'#ffffff',{y:1.45}).add(G.sp(.2,9,7),'#ffc93a',{x:-.2,y:.1,z:.1,sy:.6,sz:1.3}).add(G.sp(.2,9,7),'#ffc93a',{x:.2,y:.1,z:.1,sy:.6,sz:1.3});for(const q of[-1,1])m.add(G.sp(.055,8,6),INK,{x:q*.12,y:1.08,z:.31,sz:.4}).add(G.sp(.06,7,5),'#ff9ac0',{x:q*.21,y:.96,z:.27,sz:.4});m.add(G.to(.06,.02,PI,8),INK,{y:1.0,z:.325,rz:PI})}
 m.part('nawa',0,1.3,0);for(let i=0;i<15;i++){const u=(i-7)/7,y=-1.12*(1-u*u);m.add(G.sp(.13,8,6),i%2?'#ffe45a':'#ff9a4a',{x:u*2.1,y,sx:1.4})}},
// 木の葉の 船
haFune(m){hapF(m,'#8fce4e','#d6f09a',1,{y:.05});m.add(G.cy(.05,.07,.7,6),'#7aa83a',{y:.62,z:1.6,rx:.9});m.part('ho',0,.1,-.35).add(G.cy(.05,.06,2.1,8),'#a8703a',{y:1.05});for(let i=0;i<5;i++){const a=(i-2)*.62;m.add(G.sp(.42,9,7),i%2?'#ff8a4a':'#ff7a3a',{x:Math.sin(a)*.5,y:1.45+Math.cos(a)*.42,z:.03,sz:.12,sx:.62,sy:1.25,rz:-a})}m.add(G.sp(.36,10,8),'#ff8a4a',{y:1.4,z:.04,sz:.14}).add(G.st(.13,.06,.03),'#fff3a0',{y:1.42,z:.12,e:.4})},
haKo(m){hapF(m,'#a4d860','#e0f4a8',.46,{y:.03})},
kui(m){for(let i=0;i<3;i++)m.add(G.cy(.16,.18,.8+i*.18,9),'#b08050',{x:-.32+i*.32,y:.35,z:(i%2)*.14}).add(G.cy(.13,.13,.03,9),'#f0d2a0',{x:-.32+i*.32,y:.76+i*.09,z:(i%2)*.14});m.add(G.to(.26,.05,TAU,14),'#fff0c8',{y:.42,rx:PI/2,sx:1.7})},
// シーソー（よこ長 はば 6）
sisoG(m){m.add(G.cy(.42,.62,.9,14),'#4a94ea',{y:.42}).add(G.cy(.18,.18,1.5,10),'#ffffff',{y:.95,rx:PI/2});m.part('ita',0,1.02,0).add(G.rb(6.2,.2,1.1,.08,2),'#ffc93a',{}).add(G.rb(5.6,.06,.5,.02,1),'#ffe9a0',{y:.11});for(const s of[-1,1])m.add(G.rb(.9,.1,1.0,.04,1),s<0?'#ee5a4a':'#5cc070',{x:s*2.55,y:.13}).add(G.to(.3,.06,PI,14),'#ffffff',{x:s*1.95,y:.12,rx:0,ry:PI/2})},
// すべり台の 山（はば 18、おく 10）
suberiY(m){const C=['#ffd6c4','#ffc9b4','#ffe2d2'];m.add(G.la([[8.8,0],[8.2,.5],[6.6,1.9],[4.6,3.4],[3.1,4.3],[2.4,4.5],[0,4.5]],34),C[0],{sz:.58,r:.95});const q=mkRng(21);for(let i=0;i<34;i++){const a=q()*TAU,u=.25+q()*.6,R=8.8-6.0*u,y=.2+u*4.1;if(Math.abs(Math.sin(a))>.86&&Math.sin(a)>0)continue;m.add(G.sp(.34+q()*.2,9,7),['#b8c4cc','#a4b2bc','#d4dce0','#ffe9a8'][i%4],{x:Math.cos(a)*R,y,z:Math.sin(a)*R*.58,sy:.6})}
 for(let i=0;i<7;i++)m.add(G.rb(2.6,.7,.95,.1,1),i%2?'#8fd0ee':'#6fbfe6',{y:.3+i*.62,z:5.1-i*.55});for(const s of[-1,1]){for(let i=0;i<4;i++)m.add(G.cy(.08,.08,1.3,7),'#ee5a4a',{x:s*1.5,y:1.0+i*1.24,z:5.0-i*1.1});m.add(G.cy(.09,.09,5.9,7),'#ee5a4a',{x:s*1.5,y:3.4,z:3.35,rx:-.85})}
 m.add(G.cy(2.2,2.3,.3,24),'#fff6ea',{y:4.5,sz:.7});for(const x of[-1.8,1.8])for(const z of[-.9,.9])m.add(G.cy(.09,.09,2.0,8),'#ffffff',{x,y:5.5,z});m.add(G.co(2.9,1.3,4),'#ee5a4a',{y:7.0,ry:PI/4,sz:.75}).add(G.sp(.2,10,8),'#ffe45a',{y:7.75,e:.3}).add(G.cy(.03,.03,.9,5),'#ffffff',{y:8.2}).add(G.rb(.6,.36,.03,.01,1),'#4a94ea',{x:.3,y:8.45});
 for(const s of[-1,1])m.add(G.rb(.24,.5,6.4,.1,1),'#4a94ea',{x:s*1.15,y:2.6,z:-2.7,rx:-.72});m.add(G.rb(2.2,.14,6.4,.05,1),SIL,{y:2.4,z:-2.7,rx:-.72,k:.3})},
hasigoP(m){m.add(G.cy(.95,1.05,.16,24),'#fff6ea',{y:.06}).add(G.cy(.78,.78,.06,22),'#8fd0ee',{y:.15}).add(G.st(.34,.15,.03),'#ffe45a',{y:.2,rx:-PI/2,e:.4})},
// すなの 山の しるし・あな
sunaX(m){m.part('x').add(G.co(.95,.62,14),'#f2d288',{y:.28,r:.95}).add(G.co(.5,.36,10),'#ecc878',{x:.7,y:.16,z:.2,r:.95}).add(G.sp(.09,6,5),'#ffffff',{x:-.3,y:.5,z:.42,e:.3});m.part('ana').add(G.to(.72,.22,TAU,18),'#ecc878',{y:.06,rx:PI/2,r:.95}).add(G.cy(.66,.66,.03,18),'#c89a54',{y:.05})},
// すなの お城の 門（はば 6）
siroG(m){m.part('yama').add(G.sp(1.5,16,10),'#f0cf86',{y:.0,sx:1.95,sy:.95,sz:.7,r:.95}).add(G.sp(.7,12,8),'#e9c475',{x:-1.7,y:.2,z:.4,r:.95}).add(G.sp(.6,12,8),'#e9c475',{x:1.6,y:.2,z:.5,r:.95});for(const s of[-1,1])m.add(G.sp(.12,8,6),INK,{x:s*.32,y:.86,z:.84,sz:.4,rx:-.3});m.add(G.cy(.1,.1,.03,12),INK,{y:.62,z:1.0,rx:PI/2-.2});
 for(const s of[-1,1]){m.part(s<0?'tL':'tR',s*2.35,0,0).add(G.cy(.62,.72,2.3,18),'#f2d288',{y:1.1,r:.95}).add(G.co(.8,.9,18),'#ee5a4a',{y:2.75}).add(G.cy(.025,.025,.6,5),'#ffffff',{y:3.4}).add(G.rb(.4,.24,.02,.01,1),'#ffe45a',{x:.2,y:3.55}).add(G.rb(.26,.42,.06,.1,1),'#a87a44',{y:1.3,z:.63});for(let i=0;i<8;i++)m.add(G.rb(.2,.22,.2,.03,1),'#e9c475',{x:Math.cos(i*TAU/8)*.6,y:2.3,z:Math.sin(i*TAU/8)*.6,ry:-i*TAU/8})}
 m.part('ue',0,0,0).add(G.rb(3.9,.7,.8,.1,1),'#f2d288',{y:2.05,r:.95});for(let i=0;i<5;i++)m.add(G.rb(.42,.34,.8,.05,1),'#e9c475',{x:-1.6+i*.8,y:2.52,r:.95});m.add(G.st(.2,.09,.04),'#ffb0c8',{y:2.05,z:.42})},
// けんけんぱの 石
kenD(m){for(const[x,z,c]of[[0,.9,'#ff8a9a'],[0,.1,'#ffd23a'],[-.42,-.7,'#6fd0a0'],[.42,-.7,'#6fd0a0']])m.add(G.cy(.4,.44,.1,20),'#ffffff',{x,y:.04,z}).add(G.to(.32,.05,TAU,20),c,{x,y:.1,z,rx:PI/2});m.add(G.cy(.05,.05,1.6,8),'#a8703a',{y:.8,z:-1.4}).add(G.rb(1.1,.6,.1,.08,2),'#ffffff',{y:1.65,z:-1.4}).add(G.st(.18,.08,.03),'#ff8a4a',{y:1.65,z:-1.32,e:.3})},
iwaK(m){m.add(G.sp(1.0,12,9),'#b8c0c4',{y:.6,z:-.5,sy:.85,r:.95}).add(G.sp(.95,12,9),'#a8b2b8',{y:.55,z:.55,sy:.8,r:.95}).add(G.sp(.6,10,8),'#c8d0d2',{y:1.35,z:0,r:.95}).add(G.st(.2,.09,.03),'#ffe45a',{x:-.96,y:.8,z:.2,ry:-PI/2,e:.3})},
taruB3(m){for(const x of[-1.95,0,1.95]){m.part('t'+Math.round(x+2),x,0,0);for(const s of[-1,1])m.add(G.to(.66,.3,TAU,18),TIRE[(Math.round(x)+4+(s>0?1:0))%4],{x:s*.0,y:.9,z:s*.42,r:.85});m.add(G.to(.66,.3,TAU,18),TIRE[(Math.round(x)+6)%4],{y:2.0,r:.85})}},
padK(m){m.add(G.cy(.72,.8,.14,22),'#ffffff',{y:.06}).add(G.cy(.6,.6,.06,20),'#ffc93a',{y:.14}).add(G.st(.27,.12,.03),'#ee5a4a',{y:.19,rx:-PI/2,e:.3})},
kakuP(m){m.add(G.to(.7,.32,PI,16),'#ffffff',{y:.1,r:.85}).add(G.to(.7,.13,PI,14),'#ffe45a',{y:.1,z:.26,r:.8}).add(G.rb(1.8,.8,1.5,.2,2),'#b98a58',{y:.3,z:-.1}).add(G.st(.22,.1,.03),'#ffb03a',{y:.75,z:.7,e:.4})},
taruB(m){for(const s of[-1,1])m.add(G.to(.78,.34,TAU,20),s<0?'#ee5a4a':'#4a94ea',{y:.95,z:s*.52,ry:0,r:.85});m.add(G.to(.78,.34,TAU,20),'#ffc93a',{y:2.05,z:0,r:.85})},
simaH(m){m.add(G.cy(.03,.03,2.0,6),'#fff6e4',{y:1}).add(G.rb(.8,.46,.03,.01,1),'#ee5a4a',{x:.42,y:1.7}).add(G.st(.13,.06,.02),'#ffe45a',{x:.42,y:1.7,z:.03,e:.3})}
});
// ---------- てき
const kaoT=(m,x,y,z,s=1,c='#7a48c8')=>{for(const q of[-1,1])m.add(G.sp(.055*s,8,6),INK,{x:x+q*.1*s,y,z,sz:.4}).add(G.sp(.018*s,5,4),'#ffffff',{x:x+q*.1*s-.012,y:y+.02*s,z:z+.025*s,e:.8}).add(G.rb(.13*s,.035*s,.03,.01),c,{x:x+q*.105*s,y:y+.1*s,z:z+.005,rz:q*.45})};
Object.assign(KATA,{
hatoT(m){const a='#a8b8d4',b='#8494b8';m.add(G.sp(.3,16,12),a,{y:.34,sz:1.2,sy:.95}).add(G.sp(.2,14,10),a,{y:.62,z:.12}).add(G.to(.15,.07,TAU,16),'#6fc0a0',{y:.5,z:.1,rx:PI/2+.3,k:.3}).add(G.to(.17,.05,TAU,16),'#b07ad0',{y:.43,z:.09,rx:PI/2+.3,k:.3}).add(G.co(.05,.14,7),'#ff9a3a',{y:.6,z:.36,rx:PI/2}).add(G.sp(.035,6,5),'#ffffff',{y:.655,z:.32});for(const s of[-1,1])m.add(G.sp(.2,10,8),b,{x:s*.26,y:.38,z:-.05,sx:.35,sz:1.35,rx:.15}).add(G.rb(.05,.035,.26,.015,1),'#5a6888',{x:s*.33,y:.36,z:-.14,rx:.15}).add(G.sp(.05,7,5),'#ff8a5a',{x:s*.1,y:.05,z:.06,sy:.5,sz:1.5});m.add(G.rb(.24,.05,.26,.02,1),b,{y:.36,z:-.42,rx:.3});kaoT(m,0,.66,.3,.95,'#5a48a8')},
sunaD(m){const a='#f0d08a',b='#e4bf72';m.add(G.sp(.32,16,12),a,{y:.28,r:.95}).add(G.sp(.24,14,10),a,{y:.66,r:.95}).add(G.cy(.2,.15,.2,14),'#ee5a4a',{y:.92}).add(G.to(.2,.025,TAU,16),'#ffffff',{y:.83,rx:PI/2});for(const s of[-1,1])m.add(G.cy(.025,.03,.4,6),'#a8703a',{x:s*.42,y:.42,rz:-s*1.1}).add(G.sp(.05,7,5),'#a8703a',{x:s*.58,y:.5});for(let i=0;i<3;i++)m.add(G.sp(.04,7,5),['#6fd0a0','#ff9ac0','#8fd0ee'][i],{y:.42-i*.1,z:.3+.015*i});m.add(G.rb(.14,.05,.03,.02,1),'#8a5a2a',{y:.58,z:.235});kaoT(m,0,.68,.215,1,'#a04a28');m.add(G.sp(.12,8,6),b,{x:-.3,y:.06,z:.2,sy:.5}).add(G.sp(.1,8,6),b,{x:.32,y:.05,z:.14,sy:.5})},
donguT(m){m.add(G.sp(.28,16,12),'#c98a4a',{y:.34,sy:1.15,k:.2,r:.45}).add(G.co(.07,.12,8),'#a86e34',{y:.04,rx:PI}).add(G.sp(.3,16,9),'#8a5c30',{y:.56,sy:.62});for(let i=0;i<10;i++)m.add(G.sp(.07,6,5),'#9c6c3a',{x:Math.cos(i*TAU/10)*.26,y:.56,z:Math.sin(i*TAU/10)*.26,sy:.7});m.add(G.cy(.03,.04,.16,6),'#6a4420',{y:.8,rz:.2});for(const s of[-1,1])m.add(G.sp(.07,8,6),'#a86e34',{x:s*.29,y:.3,z:.06}).add(G.sp(.08,8,6),'#7a4c26',{x:s*.12,y:.05,z:.1,sy:.6,sz:1.3});kaoT(m,0,.36,.265,1.05,'#7a2a1a')},
amenT(m){m.add(G.sp(.16,12,9),'#4a5a8a',{y:.42,sz:2.0,sx:.85}).add(G.sp(.15,12,9),'#5a6ca0',{y:.46,z:.32});for(const s of[-1,1]){for(const[z,l,q]of[[.12,.62,.55],[-.05,.75,0],[-.24,.7,-.55]])m.add(G.cy(.018,.018,l,5),'#38466e',{x:s*l*.42,y:.46-.02,z:z+q*.22,rz:s*1.15,ry:-s*q}).add(G.cy(.016,.016,.4,5),'#38466e',{x:s*l*.84,y:.22,z:z+q*.5,rz:-s*.25}).add(G.sp(.06,8,6),'#a8e0ff',{x:s*(l*.84+.05),y:.03,z:z+q*.5,sy:.3,e:.3});m.add(G.sp(.09,9,7),'#ffffff',{x:s*.11,y:.55,z:.4,e:.1}).add(G.sp(.05,8,6),INK,{x:s*.12,y:.55,z:.475,sz:.5}).add(G.cy(.01,.01,.24,4),'#38466e',{x:s*.07,y:.68,z:.42,rz:-s*.5,rx:.4}).add(G.rb(.12,.03,.03,.01,1),'#c04a5a',{x:s*.11,y:.65,z:.44,rz:s*.4})}m.add(G.rb(.02,.02,.5,.01,1),'#8fb0ff',{y:.58,z:-.08})},
// ボス：サビサビ ショベル
syovA(m,ok){const Y=ok?'#ffc628':'#c9a04a',D=ok?'#f0a81a':'#a8803a',R='#a85a34',K='#4a4a5a';for(const s of[-1,1]){m.add(G.rb(.52,.52,2.0,.24,3),K,{x:s*.68,y:.28});for(let i=0;i<4;i++)m.add(G.cy(.17,.17,.56,12),ok?'#8a90a8':'#7a6a62',{x:s*.68,y:.28,z:-.66+i*.44,rz:PI/2});for(let i=0;i<6;i++)m.add(G.rb(.54,.05,.1,.02,1),'#6a6a7a',{x:s*.68,y:.55,z:-.75+i*.3})}
 m.add(G.cy(.6,.66,.2,20),'#5a5a6a',{y:.62}).add(G.rb(1.62,.86,1.6,.2,3),Y,{y:1.12,z:-.12}).add(G.rb(1.66,.16,1.64,.06,1),D,{y:.8,z:-.12}).add(G.rb(.92,.9,.96,.16,3),Y,{x:-.3,y:1.86,z:.08}).add(G.rb(1.04,.12,1.08,.05,1),D,{x:-.3,y:2.33,z:.08}).add(G.rb(.74,.52,.06,.08,2),'#cdeeff',{x:-.3,y:1.92,z:.56,e:.15}).add(G.cy(.07,.07,.5,8),'#6a6a7a',{x:.55,y:1.75,z:-.5}).add(G.cy(.1,.08,.12,8),'#6a6a7a',{x:.55,y:2.0,z:-.5});
 m.part('ude',.52,1.35,.62).add(G.rb(.24,1.5,.26,.08,2),D,{y:.62,z:.2,rx:.32}).add(G.sp(.18,10,8),'#6a6a7a',{y:1.3,z:.44}).add(G.rb(.2,1.2,.22,.08,2),Y,{y:.92,z:.86,rx:-.95-.35}).add(G.sp(.14,10,8),'#6a6a7a',{y:.6,z:1.24}).add(G.rb(.62,.44,.4,.12,2),D,{y:.34,z:1.28,rx:.3});for(let i=0;i<4;i++)m.add(G.co(.06,.18,5),'#e8e4dc',{x:-.24+i*.16,y:.08,z:1.4,rx:PI-.3});m.part('body2');
 if(ok){for(const s of[-1,1])m.add(G.to(.085,.028,PI,10),INK,{x:-.3+s*.18,y:1.9,z:.6}).add(G.sp(.08,8,6),'#ff9ac0',{x:-.3+s*.32,y:1.8,z:.58,sz:.4});m.add(G.to(.1,.03,PI,10),'#8a2a3a',{x:-.3,y:1.8,z:.6,rz:PI}).add(G.st(.15,.07,.03),'#ffffff',{x:.45,y:1.15,z:.7,e:.4})}
 else{for(const s of[-1,1])m.add(G.sp(.1,9,7),'#ffffff',{x:-.3+s*.17,y:1.93,z:.58,sz:.4,e:.2}).add(G.sp(.055,8,6),INK,{x:-.3+s*.15,y:1.91,z:.625,sz:.4}).add(G.rb(.24,.07,.05,.02,1),'#5a3a2a',{x:-.3+s*.18,y:2.08,z:.6,rz:s*.4});m.add(G.to(.1,.03,PI,10),'#5a2a1a',{x:-.3,y:1.72,z:.6});const q=mkRng(9);for(let i=0;i<15;i++){const a=q(),b=q();m.add(G.sp(.1+q()*.13,7,5),i%2?R:'#8a4a2c',{x:-.8+a*1.6,y:.85+b*.6,z:.69,sz:.14,sy:.7});if(i<8)m.add(G.sp(.1+q()*.1,7,5),R,{x:(i%2?1:-1)*.82,y:.85+q()*.6,z:-.7+q()*1.2,sx:.14})}m.add(G.sp(.3,10,7),'#f0d08a',{x:.35,y:1.55,z:-.4,sy:.35,r:.95}).add(G.sp(.22,9,6),'#f0d08a',{x:-.55,y:2.4,z:-.1,sy:.35,r:.95}).add(G.co(.05,.3,4),'#8fc05a',{x:.4,y:1.72,z:-.4,rz:.2}).add(G.co(.05,.26,4),'#8fc05a',{x:.48,y:1.7,z:-.36,rz:-.3})}},
syov(m){KATA.syovA(m,0)},syovN(m){KATA.syovA(m,1)}
});
Object.assign(EN,{
hato:{n:'まんまる ハト',src:'hatoT',s:1.5,hp:4.4,atk:.034,iv:1.2,sp:4.2,wk:'yumi',fly:1,c:5,ug:[['sora','ばさばさ 空へ にげた！']],tx:'おべんとうの パンくずを、自分の 物だと 思って いる。'},
sunad:{n:'すなだるま',src:'sunaD',s:1.4,hp:8.5,atk:.042,iv:1.7,sp:2.3,wk:'mizu',hd:1,c:5,big:{k:'don',t:1.6,e:6.4,d:.2,n:'すなを かためて いる'},ug:[['kata','カチカチに かたまった！']],tx:'夕方に なると くずされちゃうので、いつも あせって いる。'},
dongu:{n:'ころころ どんぐり',src:'donguT',s:1.5,hp:5.6,atk:.038,iv:1.3,sp:3.8,wk:'nabe',c:5,big:{k:'sen',t:1.5,e:6.2,d:.19,n:'ころがる かまえだ'},ug:[['koma','まわりじゅうを ころがって 目が 回る！']],tx:'池に はまるのだけは ぜったいに いや。'},
amen:{n:'すいすい アメンボ',src:'amenT',s:1.6,hp:4.6,atk:.036,iv:1.0,sp:4.6,wk:'heli',c:5,ug:[['sora','ぴょーんと 高く はねた！']],tx:'水たまりは ぜんぶ じぶんの スケートリンク。'},
syov:{n:'サビサビ ショベル',src:'syov',s:1.36,hp:62,atk:.054,iv:1.6,sp:0,wk:'mizu',hd:1,boss:1,c:5,ad:'sunad',adt:'ショベルが すなだるまを ほり出した！',bigs:[{k:'don',t:1.3,e:4.8,d:.25,R:2.1,n:'大きな うでを ふりあげた'},{k:'sen',t:1.6,e:5.4,d:.24,W:1.3,n:'まっすぐ つっこんで くるぞ'},{k:'all',t:2,e:6.6,d:.36,n:'すなを 山ほど すくった'}],ug:[['koma','すなあらしを おこした！'],['kata','うでで 体を かくした！']],tx:'夕方の 砂場に わすれられて、雨の 日も ずっと まって いた。'}
});
for(const k of['hato','sunad','dongu','amen','syov'])EN[k].k=k;
KZN.push('hato','sunad','dongu','amen','syov');
BOSS.koen={n:'サビサビ ショベル',a:['ギギ… ギギギ… だれだ… おれの 砂場に 入って きたのは…','どうせ また 夕方に なったら、おいて いくんだろう！ ギギギーッ！'],b:['ギギ… また 来たのか… どうせ また おいて いくんだろう！'],m:'syovN',e:[['syovN','ギ… サビが… ぜんぶ とれた…。'],['syovN','あの日は「また あしたね」って 言って くれたんだ。でも、雨が ふって… それきりさ。'],['buriki','サビには あぶらデス。…どうぞ、わたしの 分デス。'],['syovN','…すべすべだ！ もう いちど… もう いちどだけ、だれかと 山を 作りたかったんだ。'],['kuma','じゃあ、いま 作ろうよ！ みんなで、いちばん 大きいのを！']]};
WHO.syovN='ショベルカー';
BSET.koen=[['burankoD',-3.6,-12.6,.85,0],['jungleD',4.2,-12.2,.9,.15],['tanpo',-4.9,-7.2,1.1,0],['tanpo',4.9,-7.4,1.2,1],['booru',-2.6,-8.2,1.05,.3],['matubo',2.8,-7.8,1.1,1],['tanpo',-5.8,-2.4,1,2],['matubo',5.7,-2.0,.9,2],['booru',6,2.4,.8,1],['tanpo',-5.9,3.2,.9,1]];
RUG.koen=['#4a94ea','#fff6e4','#ffd98a','#ee5a4a'];
KUTI.koen=['お外って 広〜い！','風が 気もち いいね','ブランコ のりたい！','どんぐり、ひろっちゃった','空が 高いなあ'];
MOY.koen=(P,r)=>{if(r(4))P.moku.add({x:rnd(-6,2),y:rnd(1,4),z:rnd(-11,2),s:rnd(.12,.24),L:3,vx:rnd(.7,1.5),vy:rnd(-.1,.25)});if(r(1.4))P.heart.add({x:rnd(-5,5),y:3.6,z:rnd(-9,3),s:rnd(.2,.34),L:2.6,vy:-1.1,vx:rnd(.4,1),face:1,vr:rnd(-3,3)})};
// ---------- ゆか：o 水たまり、y 砂
Object.assign(TLD,{
o(quad,x,z,M,c,r,T,rn){const W=q=>q==='o',e=(a,b)=>!W(T(c+a,r+b));for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,-.18,(i+j+c+(r>>1))%3?'#7fb8de':'#8cc4e6');if((c*7+r*5)%11===0){for(const[a,b,s]of[[0,0,1.1],[.8,.1,.8],[-.8,.15,.7]])M.add(G.cy(s,s,.012,16),'#eef8ff',{x:x+1+a,y:-.165,z:z+1+b,sz:.55,r:.2})}else if(rn()<.4)quad(x+rn()*1.2,z+rn()*1.8,.6,.06,-.16,'#d8f0ff');
 const E='#c8b084',D='#a88f60';if(e(0,-1)){quad(x-.02,z,2.04,.3,.012,E);quad(x,z+.3,2,.12,-.1,D)}if(e(0,1))quad(x-.02,z+1.78,2.04,.24,.012,E);if(e(-1,0))quad(x,z,.24,2,.012,E);if(e(1,0))quad(x+1.76,z,.24,2,.012,E)},
y(quad,x,z,M,c,r,T,rn){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,0,(i+j)%2?'#f6dc9c':'#f3d692');for(let i=0;i<2;i++){const a=x+rn()*.9,b=z+.2+i*.95+rn()*.3;quad(a,b,.9,.06,.008,'#e8c67c');quad(a+.25,b+.12,.7,.05,.008,'#fbe8b4')}if(rn()<.06)M.add(G.hs(.13,9),['#ffb8c8','#ffffff','#ffd0a0'][rn()*3|0],{x:x+rn()*1.6+.2,y:0,z:z+rn()*1.6+.2,sy:.5});const e=(a,b)=>!'yKAX'.includes(T(c+a,r+b));if(T(c,r+1)==='.')quad(x,z+1.8,2,.2,.01,'#ead9a0')}
});
Object.assign(TLC,{o:'#7fb8de',y:'#f3d692'});
// ---------- 地図
// じしゃくで さがす 所（3つ）
const KSX=[[4.3,18.0],[16.6,16.4],[8.4,12.2]];
kuniSet('koen',{name:'公園の 国',song:'w9',rows:[
'#####################',
'######yyyyyyyyy######',
'#####yyyyyyyyyyy#####',
'#####yyyyyyyyyyy#####',
'#####yyyyyyyyyyy#####',
'########yyyyy########',
'#########AAA#########',
'#....#yyyyyyyyy#....#',
'#....NyyyyyyyyyO....#',
'#....#yyyyyyyyy#....#',
'######yyyyyyyyy######',
'#yyyyyyyyyyyyyyyyyyy#',
'#yyyyyyyyyyyyyyyyyyy#',
'#yyyyyyyyyyyyyyyyyyy#',
'#yyyyyyyyyyyyyyyyyyy#',
'#yyyyyyyyyyyyyyKyyyy#',
'#yyyKyyyyyyyyyyyyyyy#',
'#yyyyyyyyyyyyyyyyyyy#',
'#yyyyyyyyyyyyyyyyyyy#',
'#yyyyyyyyyyyyyyyyyyy#',
'###yyyyyyyyyyyyyyy###',
'######HHHHHHHHH######',
'######HHHHHHHHH######',
'######HHHHHHHHH######',
'######HHHHHHHHH######',
'######HHHHHHHHH######',
'#...,,,,,,,,,,,,,...#',
'#.T.,,,,,,,,,,,,,.P.#',
'#...,,,,,,,,,,,,,...#',
'#...,,,,,,,,,,,,,...#',
'#################III#',
'#...:::::::::...#...#',
'#.P.:::::::::.T.#...#',
'#...:::::::::...#...#',
'#ooooooooooooooo#...#',
'#ooo..oooooooooo#...#',
'#ooo..oooooooKoo#.P.#',
'#ooooooooooooooo#...#',
'#oooooooo...oooo#...#',
'#ooKooooo...oooo#...#',
'#ooooooooooooooo#...#',
'#o..ooooooooKKoo#.T.#',
'#o..oooooooooooo#...#',
'#ooooooooooooooo#...#',
'#...:::::::::...#...#',
'#.T.:::::::::...#...#',
'#...:::::::::...#...#',
'#######BBB#######...#',
'#...:::::::::.......#',
'#.T.:::::::::..######',
'#...:::::::::..Q....#',
'#...:::::::::..######',
'#.P.:::::::::....T..#',
'##########:##########'],start:[10,52],camp:[2.4,28.2],exits:[{c:[[10,53]],to:'machi'}],mv0:'p1a',kowa:'o',
gk:{A:['kA'],B:['kB'],I:['kI'],N:['kN','X',':','.'],O:['kO'],Q:['kQ','X',':','.']},
zm:[[0,63,33,93,15.4],[0,20,42,41,14.2],[0,50,42,60.5,15.2]],
soto:[['suberiY',21,47,1.0,0],['burankoD',21,-2.6,1.3,0],['jungleD',-2.6,9,1.5,.3],['jungleD',44.6,6,1.4,-.3],['kiD',-3,34,1.1,0],['kiD',45.4,40,1.1,1],['tanpo',-1.4,54,1.5,0],['benchiD',46,62,1.3,-PI/2],['kiD',-3.4,74,1.0,2],['tanpo',43.6,80,1.6,1],['burankoD',46.4,92,1.0,PI/2],['tanpo',-1.4,96,1.4,2],['booru',44,104,1.7,.4],['matubo',3.2,43.2,1.0,0],['tanpo',38.6,43.4,1.1,1],['tanpo',9.6,45,1.0,2],['tanpo',32.6,46,1.0,.4]],
goal:[['z_kB','なわとびの ふたりと あそぼう'],['z_kF','かいぞく兵と、木の葉を 船に しよう'],['z_kU','船で むこう岸へ わたろう'],['z_kW','シーソーで かべを こえよう'],['z_kS','すべり台の 山を こえよう'],['z_kD','砂に うもれた どうぐを 3つ さがそう'],['z_kA','どうぐを つかって、砂の お城を 作ろう']]},[
 {k:'npc',id:'kan1',m:'kanban',at:[12.9,51.6],n:'立てふだ',r:.4,talk:()=>['「公園の 国」','おもちゃの みなさんへ。ここは 家の 外です。空が とても 高いので、見上げすぎて ころばないように。']},
 {k:'npc',id:'kan2',m:'kanban',at:[13.4,45.8],n:'立てふだ',r:.4,talk:()=>['「水たまりの海」','ゆびで なぞった ほうへ 船が すすみます。岸に むかって すすむと、おりられます。','上から おちて くる しずくに ちゅうい。まるい かげが 見えたら よけよう！']},
 {k:'npc',id:'kan3',m:'kanban',at:[13.6,28.9],n:'立てふだ',r:.4,talk:()=>['「すべり台の 山」','上から すべると、砂場の さばくに つきます。帰りも のぼれるから だいじょうぶ。']},
 {k:'npc',id:'kan4',m:'kanban',at:[8.4,18.9],n:'立てふだ',r:.4,talk:()=>['「砂場の さばく」','夕方に なると、わすれ物が 砂に うもれます。','てつの 物なら、じしゃくで 見つかる かも。']},
 {k:'npc',id:'kan5',m:'kanban',at:[7.2,9.4],n:'立てふだ',r:.4,talk:()=>['「砂場の いちばん おく」','レベル 35くらいが おすすめ。ギギギ… という 音が したら、心の じゅんびを。']},
 // ---- 仕掛け
 {k:'gt',id:'kB',kd:'nawa',at:[8.5,47.5],hw:2.7,n:'なわとびの ふたり',md:'nawaG',lh:2.9,lb:'あそぶ'},
 {k:'gt',id:'kF',at:[7.4,44.7],n:'大きな 木の葉',fr:'kaizoku',md:'haFune',r:.9,lh:1.9,lb:'船に する',when:()=>!zf('kF'),no:['大きな 木の葉だ。水に うきそう。'],wz:{s:'ヨーソロー！ ほを はれ〜！',H:1.9,up:(q,t,P,o,dt,L)=>{q.b.position.y=Math.abs(Math.sin(t*7))*.35;npose(o,clamp((t-.3)/(L-.2))*.999||.001);if(Math.random()<dt*20)P.kira.add({x:o.x+rnd(-1,1),y:rnd(.6,2.4),z:o.z+rnd(-.6,.6),s:.7,L:.6,vy:.6,face:1,vr:3})},se:()=>SE.up()},af:()=>{toast('木の葉の 船が できた！ のって みよう');fuNew(1);refresh()}},
 {k:'gt',id:'kFu',kd:'noru',at:[7.4,43.4],n:'木の葉の 船',mk:()=>DECO.haFune,r:0,lh:2.5,lb:'のる',when:()=>zf('kF'),op:()=>0,tk:fuTk},
 {k:'gt',id:'kW',kd:'siso',at:[8.5,31.15],n:'シーソー',md:'sisoG',r:1.0,lh:2.2,lb:'あそぶ'},
 {k:'pad',id:'kw1',md:'padK',at:[6.4,31.6],to:'kw2',when:()=>zf('kW')},{k:'pad',id:'kw2',md:'padK',at:[6.4,28.8],to:'kw1',when:()=>zf('kW')},
 {k:'gt',id:'kS',kd:'suberi',at:[10.5,26.5],n:'すべり台の 山',md:'hasigoP',r:0,lh:1.3,lb:'のぼる',when:()=>!zf('kS')},
 {k:'pad',id:'ks1',md:'hasigoP',at:[10.5,26.5],to:'ks2',when:()=>zf('kS'),jf:suberJ},{k:'pad',id:'ks2',md:'hasigoP',at:[10.5,20.0],to:'ks1',when:()=>zf('kS'),jf:suberJ},
 {k:'gt',id:'kI',at:[18.5,30.5],hw:2.7,n:'つまれた タイヤ',nin:10,md:'taruB3',lh:3.2,ok:'ゴロゴロゴロ〜！ 入口への 近道が できた！',gya:o=>W3.pz>o.z,gyaL:['大きな タイヤが つまれて いる。…こっちからは おせない。','むこうがわからなら、みんなで ころがせそう。']},
 ...KSX.map(([x,z],i)=>({k:'gt',id:'kX'+i,at:[x,z],n:'あやしい 砂の 山',fr:'jishaku',md:'sunaX',r:0,lh:1.2,lb:'ほる',tk:sunaTk,wz:{s:'ピピピッ！ ここだー！',H:1.3,up:(q,t,P,o)=>{q.b.rotation.x=.5*Math.abs(Math.sin(t*8));if(Math.random()<.5)P.tama.add({x:o.x+rnd(-.5,.5),y:.3,z:o.z,s:.6,L:.5,vy:2.4,vx:rnd(-1,1),g:7})},se:()=>SE.punch(0)},af:sunaA})),
 {k:'gt',id:'kA',kd:'siro',at:[10.5,6.5],hw:2.7,n:'砂の 山',md:'siroG',lh:3.0,lb:'作る'},
 {k:'gt',id:'kN',at:[5.5,8.5],n:'かべ',md:'kakuP',kd:'kaku',lb:'しらべる',ok:'かべの むこうに 小部屋が あった！'},
 {k:'gt',id:'kQ',at:[15.5,50.5],n:'かべ',md:'kakuP',kd:'kaku',lb:'しらべる',ok:'タイヤの うらに すきまが あった！'},
 {k:'gt',id:'kO',at:[15.5,8.5],hd:.9,n:'大きな 石',nin:26,md:'iwaK',lh:2.6,ok:'26人 みんなの 力で、大岩が うごいた！'},
 {k:'gt',id:'kP',kd:'kenpa',at:[2.4,8.3],n:'けんけんぱ',md:'kenD',r:.8,lh:2.6,lb:'あそぶ'},
 // ---- 宝箱
 {k:'box',id:'pb1',at:[18.6,48.5],g:{ti:1}},{k:'box',id:'pb2',at:[18.8,50.5],g:{du:'cookie',n:2}},{k:'box',id:'pb3',at:[18.5,41.0],g:{m:{m1:12,m2:8}}},
 {k:'box',id:'pb4',at:[4.95,35.7],g:{du:'o_fune',n:1},gold:1},{k:'box',id:'pb5',at:[10.5,38.6],g:{ti:2},gold:1},{k:'box',id:'pb6',at:[2.95,41.7],g:{co:600,m:{m3:4}}},
 {k:'box',id:'pb7',at:[2.2,32.0],g:{du:'melon',n:2}},{k:'box',id:'pb8',at:[18.5,28.0],g:{co:500,m:{m1:10,m2:6}}},
 {k:'box',id:'pb9',at:[1.9,12.0],g:{du:'o_donki',n:1},gold:1},{k:'box',id:'pb10',at:[18.8,11.9],g:{ti:1}},{k:'box',id:'pb11',at:[18.4,18.6],g:{du:'hachi',n:2}},
 {k:'box',id:'pb12',at:[1.6,7.6],g:{du:'o_kazag',n:1},gold:1,when:()=>zf('kP')},{k:'box',id:'pb13',at:[18.4,7.7],g:{du:'o_buran',n:1},gold:1},{k:'box',id:'pb14',at:[17.4,9.3],g:{ti:3},gold:1},
 {k:'box',id:'pb15',at:[6.6,2.4],g:{du:'cookie',n:2}},{k:'box',id:'pb16',at:[14.4,2.4],g:{co:900,m:{m2:10,m3:5}}},{k:'box',id:'pb17',at:[10.5,1.9],g:{du:'o_siro',n:1},gold:1,when:()=>fl.c_koen},
 // ---- てき
 {k:'en',id:'p_1',at:[5.0,50.4],g:['hato','hato'],t:32},{k:'en',id:'p_2',at:[10.8,48.8],g:['dongu','dongu'],t:32},{k:'en',id:'p_3',at:[18.4,44.6],g:['dongu','hato'],t:32},{k:'en',id:'p_4',at:[18.6,34.4],g:['hato','hato','hato'],t:33},
 {k:'en',id:'p_5',at:[11.4,45.4],g:['amen','hato'],t:32},{k:'en',id:'p_6',at:[6,40.4],g:['amen','amen'],t:32,stay:1,umi:0},{k:'en',id:'p_7',at:[10,36.6],g:['amen','amen','amen'],t:33,stay:1,umi:1},{k:'en',id:'p_8',at:[12.6,42.4],g:['amen','amen'],t:32,stay:1,umi:2},
 {k:'en',id:'p_9',at:[10.6,32.4],g:['dongu','amen'],t:33},{k:'en',id:'p_10',at:[6.4,27.4],g:['dongu','dongu','hato'],t:33},{k:'en',id:'p_11',at:[15.0,28.0],g:['hato','dongu'],t:33},
 {k:'en',id:'p_12',at:[6.4,17.6],g:['sunad','dongu'],t:34},{k:'en',id:'p_13',at:[14.6,18.0],g:['sunad'],t:33},{k:'en',id:'p_14',at:[10.4,14.6],g:['hato','hato','sunad'],t:34},{k:'en',id:'p_15',at:[3.6,13.2],g:['sunad','sunad'],t:34},{k:'en',id:'p_16',at:[17.0,13.6],g:['sunad'],t:35,oya:1,stay:1,once:'g_oya11'},
 {k:'en',id:'p_17',at:[10.5,9.0],g:['sunad','dongu','hato'],t:35},{k:'en',id:'p_18',at:[17.6,8.9],g:['dongu'],t:36,oya:1,stay:1,once:'g_oya12'},
 {k:'en',id:'boss',at:[10.5,2.7],g:['syov'],t:35,stay:1,once:'c_koen',big:1,h:3.8}]);
// ---------- ひらいた すがた
Object.assign(NPOSE,{
kB(o,u){const P=o.g.P,q=sm01(u);P.hL.position.x=-2.45-.35*q;P.hR.position.x=2.45+.35*q;P.nawa.visible=u<.5;P.nawa.scale.setScalar(Math.max(.01,1-u*2))},
kF(o,u){o.g.P.ho.scale.setScalar(Math.max(.01,eB(u)));o.g.P.ho.rotation.y=(1-u)*4},
kFu(o){o.g.P.ho.scale.setScalar(1)},
kW(o,u){o.g.P.ita.rotation.z=.2*(1-u)},
kI(o,u){['t0','t2','t4'].forEach((k,i)=>{const p=o.g.P[k];if(!p)return;p.position.z=(8+i*2)*u*u;p.position.y=Math.abs(Math.sin(u*7+i))*.5*(1-u);p.rotation.x=u*7;p.scale.setScalar(Math.max(.01,1-u*u))});o.g.visible=u<1},
kO(o,u){o.g.b.position.x=3.0*sm01(u);o.g.b.rotation.z=-1.4*sm01(u);o.g.b.scale.setScalar(Math.max(.01,1-u*u));o.g.visible=u<1},
kA(o,u){const P=o.g.P,a=clamp(1-u*1.6);P.yama.scale.setScalar(Math.max(.01,a));P.yama.visible=a>.02;[P.tL,P.tR].forEach((p,i)=>{const q=eB(clamp(u*2.2-.5-i*.35));p.scale.set(1,Math.max(.01,q),1);p.visible=q>.02});const q=eB(clamp(u*3-2));P.ue.position.y=2.4*(1-q);P.ue.visible=u>.68;P.ue.scale.setScalar(Math.max(.01,q))}
});
for(const i of[0,1,2])NPOSE['kX'+i]=(o,u)=>{o.g.P.x.visible=u<.5;o.g.P.ana.visible=u>=.5};
if(!SE.pi)SE.pi=i=>au.tone({type:'square',f:[1175,1397,1760,2093][i]||1175,d:.04,r:.05,a:.004,v:.045,lp:4200});
// ---------- 木の葉の 船
const FUQ=[...Array(28)].map((_,i)=>((i>>1)+1)*.08*(i&1?-1:1)),FUM=78,FUP=[[15,69.3],[15,86.6]],FUR=.82; // まん中の 線、北と 南の つなぎ場
const isO=(x,z)=>cellAt(M,x,z)==='o',fuB=(x,z)=>{for(let i=0;i<8;i++){const a=i*TAU/8;if(!isO(x+Math.cos(a)*FUR,z+Math.sin(a)*FUR))return 1}return 0};
function fuNew(p){if(!zf('kF'))return W3.fu=null;let[x,z]=FUP[p];if(W3.px<32&&W3.pz>68&&W3.pz<88){let b=1e9;for(let i=2;i<31;i+=.5)for(let j=69;j<88;j+=.5){const d=Math.hypot(i-W3.px,j-W3.pz);if(d<b&&!fuB(i,j)){b=d;x=i;z=j}}}
 const o=ents('kFu');return W3.fu={grp:W3.grp,x,z,vx:0,vz:0,ry:PI,on:0,sp:0,t:0,D:[],w:2}}
// 仲間の 小さな 木の葉
function fuHa(){let k=W3.fuh;if(!k||k.grp!==W3.grp){const m=new THREE.InstancedMesh(geo('d_haKo',DECO.haKo),MAT.toy,30);m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;W3.grp.add(m);k=W3.fuh={grp:W3.grp,m}}const f=W3.fu;let n=0;if(W3.px<34&&W3.pz>56&&W3.pz<100)for(const q of W3.fol){const p=q.g.position;if(!isO(p.x,p.z))continue;const on=f&&f.on&&Math.hypot(p.x-f.x,p.z-f.z)<1.25,y=.07*Math.sin(TT*2.6+q.ph);if(on){q.g.b.position.y+=.24+fuY();continue}q.g.b.position.y=.06+y+.3*q.g.b.position.y;_o.position.set(p.x,-.14+y,p.z);_o.rotation.set(0,q.g.rotation.y,.06*Math.sin(TT*2+q.ph));_o.scale.setScalar(1);_o.updateMatrix();if(n<30)k.m.setMatrixAt(n++,_o.matrix)}k.m.count=n;k.m.visible=n>0;if(n)k.m.instanceMatrix.needsUpdate=true}
const fuY=()=>.05*Math.sin(TT*2.2);
// のる・おりる
const fuTobi=(x0,z0,x1,z1,y0,y1,end)=>nzPlay(.62,t=>{const u=clamp(t/.55);W3.px=lerp(x0,x1,u);W3.pz=lerp(z0,z1,u);W3.me.position.set(W3.px,lerp(y0,y1,u)+Math.sin(u*PI)*1.3,W3.pz);W3.ry=Math.atan2(x1-x0,z1-z0);W3.me.rotation.y=W3.ry;const q=W3.trail[0];if(Math.hypot(W3.px-q[0],W3.pz-q[1])>.09){W3.trail.unshift([W3.px,W3.pz,W3.ry]);if(W3.trail.length>260)W3.trail.pop()}},[[0,()=>SE.pop()]],end);
function fuNori(){const f=W3.fu;fuTobi(W3.px,W3.pz,f.x,f.z,0,.3,()=>{f.on=1;f.vx=f.vz=0;f.w=2.4;SE.water();playSong('w9u');for(let i=0;i<8;i++)W3.sc.pools.mizu.add({x:f.x+rnd(-1,1),y:.1,z:f.z+rnd(-1,1),s:.7,L:.5,vy:rnd(1,3),vx:rnd(-1.5,1.5),g:8});if(!fl.fu1){fl.fu1=1;toast('ゆびで なぞった ほうへ すすむよ')}})}
function fuOri(x,z){const f=W3.fu,n=z<69;f.on=0;f.vx=f.vz=0;f.ld=0;fuTobi(f.x,f.z,x,z,.3,0,()=>{SE.drop();playSong('w9');if(z<68&&!zf('kU')){fl.z_kU=1;save();SE.gold();W3.tx={s:'むこう岸に ついた！',t:0,L:1.5};toast('船は いつでも のれるよ')}})}
Object.assign(NKD,{noru(){fuNori()}});
function fuTk(o,dt){const f=W3.fu;if(!f||f.grp!==W3.grp)return;o.x=f.x;o.z=f.z;o.hid=f.on?1:0;const y=-.1+fuY();o.g.position.set(f.x,y,f.z);o.g.rotation.y=f.ry+PI;o.g.b.rotation.z=.05*Math.sin(TT*1.9)+(f.ro||0);o.g.b.rotation.x=.03*Math.sin(TT*2.3);o.g.P.ho.rotation.y=.18*Math.sin(TT*1.3)}
// 船を こぐ（walk の かわり）
function fuW(dt){const f=W3.fu;if(!f||f.grp!==W3.grp||!f.on)return 0;const[dx,dz,l]=tei(),me=W3.me;f.sp=Math.max(0,f.sp-dt);if(l>.15&&!f.sp){const k=Math.min(1,l)/l;f.vx+=dx*k*13*dt;f.vz+=dz*k*13*dt;const a=Math.atan2(dx,dz);f.ry=turn(f.ry,a,dt*4.5)}if(f.sp)f.ry+=dt*9*f.sp;const dr=Math.exp(-dt*1.9);f.vx*=dr;f.vz*=dr;const v=Math.hypot(f.vx,f.vz),mx=6.4;if(v>mx){f.vx*=mx/v;f.vz*=mx/v}
 let hit=0,ny=0;const nx=f.x+f.vx*dt;
 // かどに あたったら、おす 強さの 小さい ほうへ すべって 回りこむ
 if(!fuB(nx,f.z))f.x=nx;else{hit=1;f.vx*=-.25;if(Math.abs(dx)>.3)for(const q of FUQ)if((Math.abs(dx)>=Math.abs(dz)||q*dz>0)&&!fuB(f.x+Math.sign(dx)*.3,f.z+q)){const s=Math.sign(q);if(!fuB(f.x,f.z+s*dt*2.8)){f.z+=s*dt*2.8;ny=1;if(f.vz*s<0)f.vz=0}break}}
 const nz=f.z+(ny?0:f.vz*dt);if(!fuB(f.x,nz))f.z=nz;else{hit=1;f.vz*=-.25;if(Math.abs(dz)>.3)for(const q of FUQ)if((Math.abs(dz)>Math.abs(dx)||q*dx>0)&&!fuB(f.x+q,f.z+Math.sign(dz)*.3)){const s=Math.sign(q);if(!fuB(f.x+s*dt*2.8,f.z)){f.x+=s*dt*2.8;if(f.vx*s<0)f.vx=0}break}}
 f.ro=lerp(f.ro||0,clamp(-f.vx*.03,-.14,.14),Math.min(1,dt*4));
 if(l>.4){const ux=dx/l,uz=dz/l;let g0=null;for(const s of(f.ld||0)>.4?[0,.7,-.7,1.3,-1.3]:[0]){for(const q of[1.5,1.8,2.1]){const x=f.x+ux*q-uz*s,z=f.z+uz*q+ux*s;if(!isO(x,z)&&!blocked(x,z,.36)){g0=[x,z];break}}if(g0)break}if(hit)f.ld=(f.ld||0)+dt;if(g0&&hit){if(f.ld>.16)return fuOri(g0[0]+ux*.25*(blocked(g0[0]+ux*.25,g0[1]+uz*.25,.4)?0:1),g0[1]+uz*.25*(blocked(g0[0]+ux*.25,g0[1]+uz*.25,.4)?0:1)),1}else if(!hit)f.ld=0}
 W3.px=f.x;W3.pz=f.z;W3.ry=f.ry;W3.mv=0;const t=W3.trail[0];if(Math.hypot(W3.px-t[0],W3.pz-t[1])>.09){W3.trail.unshift([W3.px,W3.pz,W3.ry]);if(W3.trail.length>260)W3.trail.pop()}
 me.position.set(f.x+Math.sin(f.ry)*.35,.16+fuY(),f.z+Math.cos(f.ry)*.35);me.rotation.y=f.ry;hop(me,TT*3,.15,1);if(v>1&&Math.random()<dt*v*4)W3.sc.pools.mizu.add({x:f.x-Math.sin(f.ry)*1.3+rnd(-.5,.5),y:-.05,z:f.z-Math.cos(f.ry)*1.3+rnd(-.3,.3),s:rnd(.3,.6),L:.5,vy:rnd(.6,1.6),g:5});return 1}
// 木の しずく：まるい かげ → バシャッ → 波の わ
const SZ={};
function fuShi(dt){const f=W3.fu;if(!f)return;if(!SZ.g){SZ.g=new THREE.CircleGeometry(1,26).rotateX(-PI/2);SZ.r=new THREE.RingGeometry(.86,1,36).rotateX(-PI/2);SZ.m=new THREE.MeshBasicMaterial({color:'#1f4a78',transparent:true,opacity:.4,depthWrite:false});SZ.d=geo('sizukuD',m=>m.add(G.sp(.42,14,10),'#9fe0ff',{e:.3,r:.05}).add(G.co(.3,.6,12),'#9fe0ff',{y:.5,e:.3}).add(G.sp(.1,7,5),'#ffffff',{x:-.15,y:.1,z:.32,e:.6}))}
 if(f.on&&mode==='map'){f.w-=dt;if(f.w<=0){const as=Math.min(5,f.ht|0);f.w=rnd(.75,1.25)+as*.16;const a=rnd(0,TAU),r=Math.random()<.35?rnd(0,1.4):rnd(1.6,6.4),x=f.x+f.vx*.8+Math.cos(a)*r,z=f.z+f.vz*.8+Math.sin(a)*r;if(isO(x,z)&&f.D.length<7){const q={x,z,t:0,T:1.35,a:new THREE.Mesh(SZ.g,SZ.m),b:new THREE.Mesh(SZ.d,MAT.toy),c:new THREE.Mesh(SZ.r,new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8,depthWrite:false}))};q.b.castShadow=false;for(const o of[q.a,q.b,q.c]){o.position.set(x,-.13,z);W3.grp.add(o)}q.c.visible=false;f.D.push(q)}}}
 for(const q of f.D){q.t+=dt;const u=q.t/q.T;if(u<1){q.a.scale.setScalar(.25+.75*u);q.b.position.y=u<.55?14:14*(1-(u-.55)/.45);q.b.visible=u>.5}else{if(!q.p){q.p=1;q.a.visible=q.b.visible=false;q.c.visible=true;if(gate('szk',140))SE.water();for(let i=0;i<9;i++)W3.sc.pools.mizu.add({x:q.x+rnd(-.3,.3),y:0,z:q.z+rnd(-.3,.3),s:rnd(.5,1),L:.6,vx:rnd(-2,2),vz:rnd(-2,2),vy:rnd(2,5),g:10})}
   const w=q.t-q.T,R=.6+4.4*w;q.c.scale.setScalar(R);q.c.material.opacity=Math.max(0,.8-w*.85);if(f.on&&mode==='map'&&!q.h){const dx=f.x-q.x,dz=f.z-q.z,d=Math.hypot(dx,dz)||.01;if(d<R+.5&&d>R-1.2){q.h=1;const k=Math.max(0,1-d/4.6);if(d<1.25){f.sp=.75;f.ht=(f.ht|0)+1;SE.wash();W3.tx={s:'バシャーン！',t:0,L:.8};if(f.ht===2)toast('まるい かげが 見えたら、はなれよう')}f.vx+=dx/d*6.5*k;f.vz+=dz/d*6.5*k}}
   if(w>.95){for(const o of[q.a,q.b,q.c])W3.grp.remove(o);q.c.material.dispose();q.x2=1}}}
 f.D=f.D.filter(q=>!q.x2)}
// 水の 上の アメンボ
const UMI=[t=>[17+11*Math.sin(t*.42),81],t=>[17+11*Math.sin(t*.5+2),75],t=>[13,75.5+5.5*Math.sin(t*.62+1)]];
function umiT(dt){W3.umt=(W3.umt||0)+(mode==='map'?dt:0);for(const o of W3.ents){if(o.e.umi===undefined)continue;const F=UMI[o.e.umi],[x,z]=F(W3.umt),[x2,z2]=F(W3.umt+.05);o.x=x;o.z=z;o.ry=turn(o.ry,Math.atan2(x2-x,z2-z),dt*6);o.g.position.set(x,-.12,z);o.g.rotation.y=o.ry;if(Math.random()<dt*3)W3.sc.pools.mizu.add({x:x+rnd(-.5,.5),y:-.1,z:z+rnd(-.4,.4),s:.35,L:.35,vy:.8,g:3})}}
function fuT(dt){if(zf('kF')&&(!W3.fu||W3.fu.grp!==W3.grp))fuNew(W3.pz<FUM?0:1);const f=W3.fu;if(f&&f.grp===W3.grp&&!f.on&&!W3.nz&&(W3.pz<66||W3.pz>90||W3.px>32)){const p=W3.pz<FUM?0:1,[x,z]=FUP[p];if((f.z<FUM?0:1)!==p&&Math.hypot(W3.px-f.x,W3.pz-f.z)>17){f.x=x;f.z=z;f.ry=PI}}
 if(W3.pz>52&&W3.pz<104){fuShi(dt);umiT(dt)}fuHa()}
// ---------- すべり台の 山：高さ
const suY=z=>z>52.6||z<40.8?0:z>48.8?4.6*(52.6-z)/3.8:z>45.4?4.6:4.6*(z-40.8)/4.6;
function sbrT(){for(const q of W3.fol){const p=q.g.position;if(Math.abs(p.x-21)<2.4&&p.z<52.6&&p.z>40.8)q.g.b.position.y+=suY(p.z)}}
function suberJ(o,to){const up=o.e.id==='ks1',z0=W3.pz,x0=W3.px,z1=to.z;o.off=1;to.off=1;nzPlay(up?2.5:2.7,(t,dt)=>{const A=1.45,u=t<A?t/A:1,Zt=up?48.6:46;let z;if(t<A)z=lerp(z0,Zt,u);else z=lerp(Zt,z1,sm01((t-A)/(up?.95:1.15)));W3.px=lerp(x0,21,Math.min(1,u*3));W3.pz=z;const y=suY(z);W3.me.position.set(W3.px,y,z);W3.ry=up?PI:0;W3.me.rotation.y=W3.ry;const b=W3.me.b;if(t<A){b.position.y=Math.abs(Math.sin(t*11))*.22;b.rotation.x=.12}else{b.position.y=0;b.rotation.x=-.45*(1-clamp((t-A-.8)*4))}const q=W3.trail[0];if(Math.hypot(W3.px-q[0],z-q[1])>.09){W3.trail.unshift([W3.px,z,W3.ry]);if(W3.trail.length>260)W3.trail.pop()}if(t>A&&Math.random()<dt*30)W3.sc.pools.kira.add({x:W3.px+rnd(-.6,.6),y:y+.3,z:z+(up?.6:-.6),s:.6,L:.5,face:1,vr:4})},[[0,()=>SE.up()],[1.45,()=>{SE.wsy();W3.tx={s:'すーーいっ！',t:0,L:.9}}],[up?2.35:2.55,()=>SE.drop()]],()=>{W3.px=to.x;W3.pz=to.z;W3.me.position.set(to.x,0,to.z);W3.safe=1.2})}
// ---------- 砂の 中の どうぐ
const KDN=['スコップ','バケツ','くまで'],sunN=()=>[0,1,2].filter(i=>zf('kX'+i)).length;
function sunaTk(o){if(o.open){o.hid=0;return}const d=Math.hypot(W3.px-o.x,W3.pz-o.z),h=d>2.0;if(o.hid&&!h){SE.gold();for(let i=0;i<10;i++)W3.sc.pools.kira.add({x:o.x+rnd(-.8,.8),y:rnd(.2,1.2),z:o.z+rnd(-.5,.5),s:.9,L:.8,vy:1.2,face:1,vr:4})}o.hid=h?1:0;o.g.visible=!h}
function sunaA(o){const n=sunN(),i=+o.e.id[2];SE.rare(1);if(n>2){fl.z_kD=1;save();talk('つりじしゃく',[KDN[i]+'だ！ これで 3つ そろったね！','スコップ、バケツ、くまで…。わかった、砂の お城を 作る どうぐだ！'],faceOf('jishaku'),()=>{mode='map';refresh()})}else{toast(KDN[i]+'を 見つけた！ '+n+'／3');nzNext()}}
// じしゃくの 音：近いほど 速く「ピピピ」
function sunaUi(){if(!zf('kS')||zf('kD')||mode!=='map'||W3.pz>41||W3.pz<21)return;let d=99;for(let i=0;i<3;i++){const o=ents('kX'+i);if(o&&!o.open)d=Math.min(d,Math.hypot(W3.px-o.x,W3.pz-o.z))}if(d>90)return;const i=d<2?3:d<5?2:d<10?1:0,T=[1.5,.8,.38,.16][i];if(TT>(W3.piT||0)){W3.piT=TT+T;W3.piP=TT;SE.pi(i)}const p=W3.me.position,[a,b]=W3.scr(p.x+.4,2.3,p.z),u=1+.12*Math.max(0,1-(TT-W3.piP)*6);bubble(['ピッ………','ピッ… ピッ…','ピピピピ！ 近い！','ピピーッ！ ここだ！'][i],a,b,1,u);const x=a-92,y=b-22;g.beginPath();g.arc(x,y,20,0,7);g.fillStyle='#fff8d8';g.fill();g.save();g.beginPath();g.arc(x,y,18,0,7);g.clip();g.drawImage(frTh('jishaku'),x-20,y-18,40,40);g.restore();g.beginPath();g.arc(x,y,20,0,7);g.lineWidth=3;g.strokeStyle=['#8fb8e0','#ffd23a','#ff9a3a','#ee4036'][i];g.stroke()}
Object.assign(MAPS.koen,{walk:fuW,tick(dt){fuT(dt);sbrT();const b=ents('kB');if(b&&!b.open&&Math.abs(W3.pz-95)<18){b.g.P.nawa.rotation.x=TT*3.4;for(const[k,q]of[['hL',0],['hR',1]])b.g.P[k].position.y=.12*Math.abs(Math.sin(TT*3.4+q))}
 if(mode==='map'&&!fl.m_p1b&&W3.pz<94&&W3.pz>87&&W3.px<32&&!W3.mvq)W3.mvq='p1b'},ui(){sunaUi()},naosu(s){if(cellAt(MAPS.koen,s.x,s.z)==='o'){s.x=15;s.z=s.z<FUM?66.4:90.2}}});
// ---------- しらべた 時
const kStand=(x,z,ry)=>{W3.px=x;W3.pz=z;W3.ry=ry;W3.trail=W3.trail.map((_,i)=>[x-Math.sin(ry)*i*.03,z-Math.cos(ry)*i*.03,ry]);W3.me.position.set(x,0,z);S.x=x;S.z=z;W3.safe=1.4;camTo(1)};
Object.assign(NKD,{
nawa(o){talk('なわとびの ふたり',['ぐるんぐるん♪ ここを とおるなら、いっしょに とんで いってよ！','さいごに とんで もらったの、いつだっけ…。みんなで なん回 とべるかな？'],null,()=>miniGo('nawa',ok=>{if(ok){nzPlay(1.4,t=>npose(o,clamp(t/1.1)),[[0,()=>SE.gold()]],()=>{nzOpen(o);toast('「たのしかったー！ また とびに 来てね！」');nzNext()})}}))},
siso(o){talk('ブリキ兵',['この シーソー、つりあえば 橋に なりマス。','わたしは とても 重いデス。軽い 子と うまく くみあわせて クダサイ。'],faceOf('buriki'),()=>miniGo('siso',ok=>{if(ok){nzOpen(o);npose(o,1);nzNext();SE.gold();const p=ents('kw1');toast('シーソーの よこの 台から、かべを とびこえられるよ')}}))},
suberi(){miniGo('suberi',ok=>{if(ok){fl.z_kS=1;M.rows=rowsOf(M);refresh();for(const k of['ks1','ks2']){const p=ents(k);if(p)p.off=1}kStand(21,39.4,PI);save();SE.gold();toast('すべり台は、いつでも のぼって すべれるよ')}})},
siro(o){if(!zf('kD'))return talk(o.e.n,['大きな 砂の 山が 道を ふさいで いる。',sunN()?'お城づくりの どうぐは いま '+sunN()+'つ。あと '+(3-sunN())+'つ さがそう。':'どうぐが あれば、すてきな お城に できそうだ。砂場の さばくに うもれて いるかも。'],null,()=>{mode='map'});
 const L=[{g:W3.me,k:'kuma'},...W3.fol];nzPlay(5.0,(t,dt)=>{L.forEach((f,i)=>{const n=L.length,a=-1.25+2.5*(i%9)/8,r=2.6+(i/9|0)*.95;nzGo(f,o.x+Math.sin(a)*r*1.25,o.z+1.2+Math.cos(a)*r*.8,clamp((t-i*.012)/.7),Math.atan2(-Math.sin(a),-1));if(t>.8&&t<4.1){f.g.b.rotation.x=.3*Math.abs(Math.sin(t*9+i));f.g.b.position.y=.08*Math.abs(Math.sin(t*9+i))}else if(t>=4.1)f.g.b.position.y=Math.abs(Math.sin((t-4.1)*8+i))*.5});npose(o,clamp((t-1)/3.0)||.001);if(t>.8&&t<4&&Math.random()<dt*50)W3.sc.pools[Math.random()<.6?'tama':'moku'].add({x:o.x+rnd(-3,3),y:rnd(.2,1.6),z:o.z+rnd(0,1.6),s:rnd(.4,.9),L:.6,vy:rnd(1,3),vx:rnd(-2,2),g:7})},
 [[.7,()=>{W3.tx={s:'せーの…！',t:0,L:.9};SE.drum()}],[1.1,()=>SE.punch(0)],[1.7,()=>SE.punch(0)],[2.3,()=>{SE.quake();W3.tx={s:'ペタ ペタ！',t:0,L:.9}}],[3.1,()=>SE.up()],[4.1,()=>{SE.win();W3.tx={s:'お城が できた！',t:0,L:1.4};nzPuff(o,26)}]],()=>{nzOpen(o);W3.me.hold=0;toast('りっぱな 門だ。おくから「ギギギ…」と 聞こえる');nzNext()})},
kenpa(o){miniGo('kenpa',ok=>{if(ok){nzOpen(o);nzNext();toast('石の うらから 宝箱が 出て きた！')}})}
});

// ---------- ミニゲームの ぶたい
const kouSc=(f,suna)=>mnSc((M0,g0)=>{const q=mkRng(8);for(let i=-9;i<9;i++)for(let j=-9;j<16;j++)g0.add(new THREE.PlaneGeometry(1,1).rotateX(-PI/2),suna?((i+j)&1?'#f6dc9c':'#f3d692'):Math.abs(i+.5)<4?((i+j)&1?'#f7a48e':'#f29680'):((i+j)&1?'#d6e8a2':'#cce094'),{x:i+.5,z:j+.5});f(M0,q);for(let i=0;i<9;i++)M0.add(G.to(.62,.3,PI,16),TIRE[i%6],{x:-5.6+i*1.4,y:.05,z:-5.4,r:.85}).add(G.to(.62,.12,PI,14),'#fff6e4',{x:-5.6+i*1.4,y:.05,z:-5.16,r:.8});for(const[d,x,z,s,r]of[['burankoD',-4.6,-9,.9,0],['jungleD',4.6,-8.6,.85,.2],['tanpo',-4.7,-3.6,.95,0],['tanpo',4.8,-3.2,1.05,1]])DECO[d](sub(M0,x,z,s,r))});
const kPs=m=>{for(const p of m.ps){const[a,b]=W3.scr(p.x,(p.y||2.4)+p.t*1.2,p.z||.6);g.globalAlpha=Math.min(1,(.8-p.t)*4);tx(p.s,clamp(a,76,W3.W-76),b,p.k||22,p.c||'#ffe45a',{a:'center',o:'#5a1f1a',w:6});g.globalAlpha=1}},kPt=(m,dt)=>{for(const p of m.ps)p.t+=dt;m.ps=m.ps.filter(p=>p.t<.8)};
const kIwai=(m,dt)=>{if(Math.random()<dt*22)m.P[pick(['kira','heart','hoshi'])].add({x:rnd(-3,3),y:rnd(1,4.4),z:rnd(-.5,1.6),s:rnd(.6,1.1),L:1,vy:1,face:1,vr:3})};
// ---------- 1 なわとび：みんなで とぶ
const NWN=15,NWW=n=>n<5?3.5:n<10?4.5:[3.6,5.4,3.6,5.4,4.6][(n-10)%5];
function nwMk(){const m=MN;kouSc(()=>{});m.hd=[-1,1].map(s=>{const o=mkToy('nawaH'+s,q=>{const c=s<0?'#ff8ac0':'#5ab7f0';q.add(G.cy(.42,.36,1.8,18),c,{y:1.1}).add(G.sp(.43,16,11),c,{y:2.0,sy:.8}).add(G.cy(.44,.44,.18,18),'#ffffff',{y:.6}).add(G.cy(.44,.44,.18,18),'#ffffff',{y:1.72}).add(G.sp(.22,9,7),'#ffc93a',{x:-.22,y:.12,z:.12,sy:.6,sz:1.3}).add(G.sp(.22,9,7),'#ffc93a',{x:.22,y:.12,z:.12,sy:.6,sz:1.3});for(const k of[-1,1])q.add(G.sp(.065,8,6),INK,{x:k*.15,y:1.22,z:.38,sz:.4}).add(G.sp(.075,7,5),'#ff9ac0',{x:k*.26,y:1.08,z:.33,sz:.4});q.add(G.to(.08,.026,PI,8),INK,{y:1.12,z:.4,rz:PI})});o.position.set(s*2.75,0,-.2);o.rotation.y=-s*.35;m.sc.g.add(o);return o});
 m.rp=Array.from({length:23},(_,i)=>{const o=new THREE.Mesh(geo('nawaP'+i%2,q=>q.add(G.sp(.12,8,6),i%2?'#ffe45a':'#ff9a4a',{sx:1.5})),MAT.toy);o.castShadow=true;m.sc.g.add(o);return o});
 const F=S.fr.slice(0,1).concat(S.fr.slice(-7).filter(k=>k!==S.fr[0])).filter(k=>!['kikansha','kiba'].includes(k)).slice(0,6);m.L=[mnFr(m.sc.g,'kuma',0),...F.map((k,i)=>mnFr(m.sc.g,k,i+1))];m.L.forEach((o,i)=>{const c=i?((i-1)%2?1:-1)*(1+((i-1)>>1))*.62:0;o.position.set(c,0,i?-.28+.1*(i%2):.32);o.lag=i*.018});m.n=0;m.ph=-PI;m.st='go';m.j=-1;m.ps=[];m.w=0;mnSay('リズムに のって タップ！',1.5)}
function nwTap(){const m=MN;if(m.st!=='go'||m.t<.6||m.j>=0)return;m.j=0;SE.pop()}
const nwH=t=>t<0||t>.6?0:1.35*4*(t/.6)*(1-t/.6);
function nwUp(dt){const m=MN;kPt(m,dt);if(m.j>=0){m.j+=dt;if(m.j>.6+.12)m.j=-1}
 if(m.st==='go'){const p0=m.ph,w=NWW(m.n)*(1-.07*Math.min(4,m.f));m.ph+=w*dt;const k0=Math.floor(p0/TAU),k1=Math.floor(m.ph/TAU);if(Math.floor((p0+1.3)/TAU)!==Math.floor((m.ph+1.3)/TAU))SE.wsy();
  if(k0!==k1){if(m.t<2.2&&m.n===0&&m.j<0){SE.tap()}else if(nwH(m.j)>.34){m.n++;SE.drum();SE.star(Math.min(6,(m.n-1)%5));m.ps.push({x:0,y:3.1,t:0,k:30,s:m.n+'！'});for(let i=0;i<6;i++)m.P.kira.add({x:rnd(-2.2,2.2),y:rnd(.2,.8),z:.4,s:.6,L:.5,vy:1.4,face:1,vr:3});if(m.n>=NWN){m.st='kati';m.w=2.2;SE.win();mnSay('とべた とべた！',1.8)}else if(m.n===5)mnSay('はやく なるよ！',1.1);else if(m.n===10)mnSay('はやい・おそい！',1.2)}
   else{m.f++;m.st='miss';m.w=1.5;SE.no();SE.wob();m.n=Math.floor(m.n/5)*5;m.ps.push({x:0,y:2.8,t:0,k:26,s:'ひっかかった〜！',c:'#ff9a8a'})}}}
 else if(m.st==='miss'){m.w-=dt;m.ph=lerp(m.ph,Math.round(m.ph/TAU)*TAU,Math.min(1,dt*12));if(m.w<0){m.st='go';m.ph=-PI*1.3;m.j=-1;mnSay(m.n?m.n+'から もう 1回！':'もう 1回！',.9)}}
 else{m.w-=dt;m.ph+=dt*4;kIwai(m,dt);if(m.w<0)miniEnd(1)}
 m.rp.forEach((o,i)=>{const u=(i-11)/11,r=1.62*(1-u*u)+.06,a=m.ph;o.position.set(u*2.5,Math.max(.09,1.62-r*Math.cos(a)),-.1+r*Math.sin(a));o.rotation.z=-u*.8*Math.cos(a)});
 m.hd.forEach((o,i)=>{o.b.position.y=.1*Math.abs(Math.sin(m.ph+i));o.b.rotation.z=.05*Math.sin(m.ph)});
 m.L.forEach((o,i)=>{if(m.st==='kati'){hop(o,m.t*9+o.ph,1,1);o.b.position.y=Math.abs(Math.sin(m.t*6+i))*.8;return}const h=m.j<0?0:nwH(m.j-o.lag);hop(o,m.t*5+o.ph,h?0:.2,1);o.b.position.y+=h/o.scale.y;if(m.st==='miss')o.b.rotation.z=.3*Math.sin(m.t*18+i)});sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,4.6,19.4,0,1.5,-.4,36])}
function nwUi(W,H){const m=MN;mnHead('とんだ '+m.n+'／'+NWN,W);kPs(m);for(let i=0;i<3;i++){const x=W/2-46+i*46,on=m.n>=(i+1)*5;g.beginPath();g.arc(x,ST+92,14,0,7);g.fillStyle=on?'#ffc93a':'rgba(255,255,255,.6)';g.fill();g.lineWidth=3;g.strokeStyle=on?'#c8701a':'rgba(120,80,40,.5)';g.stroke();tx(''+(i+1)*5,x,ST+97.5,13,on?'#8a3a08':BR,{a:'center'})}
 if(m.st==='go'){mnTap(nwTap);const a=((m.ph%TAU)+TAU)%TAU,u=1-(a>PI?(a-PI)/PI:0);tx('なわが 足もとに 来る 前に タップ！',W/2,H-SB-46,17,'#fff',{a:'center',o:'rgba(90,40,20,.9)',w:6});if(m.n<5||m.f>1){const[x,y]=W3.scr(0,.1,.6);g.beginPath();g.ellipse(x,y+26,46+90*u,14+26*u,0,0,7);g.lineWidth=4;g.strokeStyle=a>TAU-1.25?'#ffe45a':'rgba(255,255,255,.7)';g.stroke();if(a>TAU-1.25&&m.j<0)tx('いま！',x,y+74,26,'#ffe45a',{a:'center',o:'#a51f1a',w:7})}}}
// ---------- 2 シーソー：重さを そろえる
const SSO=[['awahei',1],['yumi',2],['ken',3],['nabe',4],['jishaku',5],['buriki',6]],SSQ=[[[2,9],[2,5]],[[3,8],[3,14]],[[4,13],[4,16]]];
function ssMk(){const m=MN;kouSc(()=>{});m.ba=mkToy('sisoB',q=>q.add(G.cy(.5,.8,1.3,18),'#4a94ea',{y:.62}).add(G.cy(.22,.22,1.9,12),'#ffffff',{y:1.32,rx:PI/2}));m.sc.g.add(m.ba);m.it=mkToy('sisoI',q=>{q.add(G.rb(5.6,.22,1.3,.09,2),'#ffc93a',{}).add(G.rb(5.1,.07,.6,.02,1),'#ffe9a0',{y:.12});for(const s of[-1,1])q.add(G.rb(2.0,.1,1.2,.05,1),s<0?'#ee5a4a':'#5cc070',{x:s*1.7,y:.13})});m.it.position.y=1.42;m.sc.g.add(m.it);m.L=SSO.map(([k,w],i)=>{const o=mnFr(m.sc.g,k,i);o.k=k;o.w=w;o.hx=(i%3-1)*1.7-.12;o.hz=i<3?1.9:5.0;o.on=0;o.u=0;return o});m.me=mnFr(m.sc.g,'kuma',0);m.me.position.set(0,0,-1.9);m.R=0;m.tl=0;m.ps=[];ssNew();mnSay('重さを そろえよう！',1.5)}
function ssNew(){const m=MN,q=pick(SSQ[m.R]);m.N=q[0];m.W=q[1];m.sel=[];m.st='go';m.no=0;if(m.om)m.sc.g.remove(m.om);const n=m.W;m.om=mkToy('omori_'+n,o=>{o.add(G.la([[.62,0],[.68,.12],[.5,.8],[.3,.92],[0,.95]],22),'#7a88a8',{k:.25}).add(G.to(.2,.06,TAU,16),'#5a6688',{y:1.08}).add(G.cy(.34,.36,.04,20),'#ffffff',{y:.42,z:.5,rx:PI/2-.22})});m.om.scale.setScalar(.9+.03*n);m.sc.g.add(m.om)}
const ssS=()=>MN.sel.reduce((a,o)=>a+o.w,0);
function ssTap(o){const m=MN;if(m.st!=='go')return;if(o.on){m.sel=m.sel.filter(q=>q!==o);o.on=0;SE.drop()}else{if(m.sel.length>=m.N){m.no=.5;SE.no();return}m.sel.push(o);o.on=1;SE.pop();if(m.sel.length===m.N){const d=ssS()-m.W;if(!d){m.st='ok';m.w=1.3;SE.gold();m.ps.push({x:0,y:4,t:0,k:32,s:'ぴったり！'});for(let i=0;i<18;i++)m.P.kira.add({x:rnd(-3.4,3.4),y:rnd(1.4,3),z:.6,s:.9,L:.8,vy:1.2,face:1,vr:3})}else{m.f++;SE.wob();m.ps.push({x:2,y:3.8,t:-.3,k:24,s:d>0?'重すぎた〜':'軽すぎた〜',c:'#ffb0a0'})}}}}
function ssUp(dt){const m=MN;kPt(m,dt);m.no=Math.max(0,m.no-dt);const d=ssS()-m.W,T=m.st==='go'||m.st==='ok'?clamp(d*.045,-.24,.24):0;m.vt=(m.vt||0)+((T-m.tl)*60-(m.vt||0)*7)*dt;m.tl+=m.vt*dt;m.it.rotation.z=-m.tl;const P=(x,z=0)=>[x*Math.cos(m.tl)+.14*Math.sin(m.tl),1.42+.14-x*Math.sin(m.tl),z];{const[a,b]=P(-1.75);m.om.position.set(a,b,0);m.om.rotation.z=-m.tl}
 if(m.st==='ok'){m.w-=dt;if(m.w<0){m.R++;if(m.R>=SSQ.length){m.st='kati';m.w=2.6;SE.win();mnSay('つりあった！',1.5)}else{for(const o of m.L)o.on=0;ssNew();mnSay('つぎは '+m.N+'人で！',1)}}}else if(m.st==='kati'){m.w-=dt;kIwai(m,dt);if(m.w<0)miniEnd(1)}
 m.L.forEach((o,i)=>{o.u=lerp(o.u,o.on?1:0,Math.min(1,dt*9));const j=m.sel.indexOf(o),n=m.N,x=o.on?1.7+(j-(n-1)/2)*Math.min(.72,2.1/n):o.sx||1.7;if(o.on)o.sx=x;const[a,b,c]=P(x);o.position.set(lerp(o.hx,a,o.u),lerp(0,b,o.u)+Math.sin(o.u*PI)*1.2,lerp(o.hz,c+.05,o.u));o.rotation.z=-m.tl*o.u;hop(o,m.t*6+o.ph,m.st==='kati'?1:.3,1)});hop(m.me,m.t*7,m.st==='kati'?1:.35,1);sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,8.4,20.2,0,1.5,1.4,34])}
function ssUi(W,H){const m=MN;mnHead((m.R<3?m.R+1:3)+'／3 もんめ',W);kPs(m);{const p=m.om.position,[a,b]=W3.scr(p.x,p.y+.44,.55);tx(''+m.W,a,b+8,26,'#3a3a6a',{a:'center',o:'#fff',w:5})}
 const Y=ST+92;rr(W/2-118,Y-24,236,48,24);g.fillStyle=m.no?'#ffe0d8':'#fff';g.fill();g.lineWidth=4;g.strokeStyle='#5cc070';g.stroke();tx('右に '+m.N+'人 のせて '+m.W+' に しよう',W/2,Y+6,fit('右に '+m.N+'人 のせて '+m.W+' に しよう',17,214),BR,{a:'center'});
 if(m.st==='go'||m.st==='ok')for(const o of m.L){const[a,b]=W3.scr(o.position.x+(o.on?0:.62),o.position.y+(o.on?1.9:.1),o.position.z+(o.on?0:.5)),y=o.on?b-6:b;g.beginPath();g.arc(clamp(a,24,W-24),y,15,0,7);g.fillStyle=o.on?'#ffe45a':'#fff';g.fill();g.lineWidth=3;g.strokeStyle=o.on?'#d98a0a':'#8a94b8';g.stroke();tx(''+o.w,clamp(a,24,W-24),y+6.5,18,o.on?'#8a3a08':BR,{a:'center'});const[p,q]=W3.scr(o.position.x,o.position.y+.7,o.position.z);if(m.st==='go')area(p-(o.on?28:54),q-46,o.on?56:108,o.on?80:102,()=>ssTap(o))}
 if(m.st==='go'){if(m.f>1){const s='右は いま '+ssS();rr(W/2-70,Y+34,140,30,15);g.fillStyle='#ffe45a';g.fill();tx(s,W/2,Y+55,16,'#8a3a08',{a:'center'})}tx('下の 子を タップ',W/2,H-SB-34,16,'#fff',{a:'center',o:'rgba(90,40,20,.9)',w:6})}}
// ---------- 3 すべり台：キラキラを あつめて すべりおりる
const SRN=()=>38-3*Math.min(4,MN.f),SRV=12.5,SRL=350,srX=s=>5.2*Math.sin(s*.021)+3.2*Math.sin(s*.047+1),srY=s=>1.5*Math.sin(s*.033);
function srMk(){const m=MN;const s=newScene({sky:'#8fd0f0',lt:LTS.hiru});s.geos=[];setS(s,'hiru');s.g=new THREE.Group();s.add(s.g);m.P=mkPools(s);m.sc=s;
 m.sg=Array.from({length:30},(_,i)=>{const o=new THREE.Mesh(geo('srS'+i%2,q=>{q.add(G.rb(5.7,.24,3.1,.05,1),i%2?'#dfe8f0':'#cfdbe6',{y:-.12,k:.25,r:.35});for(const k of[-1,1])q.add(G.rb(.5,.62,3.12,.16,2),i%2?'#4a94ea':'#ffc93a',{x:k*2.95,y:.2})}),MAT.toy);o.receiveShadow=true;s.g.add(o);return o});
 m.kd=Array.from({length:14},(_,i)=>{const k=['tanpo','matubo','booru','tanpo'][i%4],o=new THREE.Mesh(geo('d_'+k,DECO[k]),MAT.toy);s.g.add(o);o.sd=i%2?1:-1;o.s0=1.2+(i%3)*.5;return o});
 m.gr=new THREE.Mesh(new THREE.PlaneGeometry(130,130).rotateX(-PI/2),MAT.srG||(MAT.srG=new THREE.MeshLambertMaterial({color:'#cce094'})));s.g.add(m.gr);
 m.me=mnFr(s.g,'kuma',0);m.fr=S.fr.filter(k=>!['kikansha','kiba'].includes(k)).slice(-5).map((k,i)=>mnFr(s.g,k,i+1));srRe();mnSay('キラキラを あつめよう！',1.6)}
function srRe(){const m=MN;for(const q of m.it||[])s2rm(m,q);m.st='go';m.d=0;m.v=4;m.x=m.tx0=0;m.n=0;m.dz=0;m.ps=[];m.it=[];m.h=[];m.c=0;m.jy=0;m.jv=0;const R=Math.random;let s=34,L=0;while(s<SRL-26){const r=R();if(r<.62){const a=clamp(L+(R()*2-1)*2.4,-1.9,1.9),b=clamp(a+(R()*2-1)*1.8,-1.9,1.9),n=3+(R()*3|0);for(let i=0;i<n;i++)m.it.push({k:'k',s:s+i*3,x:lerp(a,b,i/(n-1))});L=b;if(R()<.75-.12*Math.min(4,m.f)){const e=clamp(a>0?a-2.6:a+2.6,-1.9,1.9);m.it.push({k:'x',s:s+3+R()*4,x:e})}s+=n*3+7}else if(r<.86-.06*Math.min(3,m.f)){const h=R()*2-1>0?1:-1;for(const q of[-1.9,0,1.9])if(q!==h*1.9)m.it.push({k:'x',s,x:q});m.it.push({k:'b',s:s+.5,x:h*1.9});L=h*1.9;s+=13}else{m.it.push({k:'j',s,x:0});for(let i=0;i<4;i++)m.it.push({k:'k',s:s+4+i*2.6,x:0,y:1.5+1.3*Math.sin((i+1)/5*PI)});L=0;s+=22}}
 m.dr=x=>{if(m.st==='go'){const a=W3.scr(srX(m.d)-1,.6,0)[0],b=W3.scr(srX(m.d)+1,.6,0)[0];m.tx0=clamp((x-a)/(b-a)*2-1,-2.15,2.15)}else m.tp=[x]}}
const s2rm=(m,q)=>{if(q.g){m.sc.g.remove(q.g);q.g=0}};
const SRM={k:['srK',q=>q.add(G.st(.36,.16,.1),'#ffe45a',{y:.7,e:.7})],b:['srB',q=>q.add(G.st(.56,.25,.16),'#ff8ac0',{y:.9,e:.6}).add(G.st(.3,.13,.2),'#fff3a0',{y:.9,e:.7})],x:['matubo2',q=>DECO.matubo(q)],j:['srJ',q=>q.add(G.rb(5.2,.5,1.5,.12,2),'#ff9a4a',{y:.16,rx:.32}).add(G.st(.34,.15,.04),'#ffffff',{x:-1.3,y:.52,z:.12,rx:-1.2,e:.3}).add(G.st(.34,.15,.04),'#ffffff',{x:1.3,y:.52,z:.12,rx:-1.2,e:.3})]};
function srUp(dt){const m=MN;kPt(m,dt);m.dz=Math.max(0,m.dz-dt);const go=m.st==='go';if(go&&m.t>1){m.v=lerp(m.v,m.dz?5:SRV*(1-.05*Math.min(4,m.f))*(1+.22*m.d/SRL),Math.min(1,dt*1.6))}else if(!go)m.v=lerp(m.v,m.st==='kati'?3:0,Math.min(1,dt*2));if(m.t>1)m.d+=m.v*dt;const x0=m.x;m.x=lerp(m.x,m.tx0,Math.min(1,dt*9));m.h.unshift([m.d,m.x,m.jy]);if(m.h.length>90)m.h.pop();
 if(m.jy>0||m.jv>0){m.jv-=17*dt;m.jy=Math.max(0,m.jy+m.jv*dt);if(m.jy===0){m.jv=0;SE.drop()}}
 const D=m.d,X=s=>srX(s),Y=s=>srY(s);
 m.sg.forEach((o,i)=>{const s=(Math.floor(D/3)-3+i)*3;const k=((s/3|0)%30+30)%30,q=m.sg[k];q.visible=s<SRL+6;q.position.set(X(s),Y(s),-(s-D));q.rotation.y=-Math.atan2(X(s+1.5)-X(s-1.5),3)*-1*-1;q.rotation.x=Math.atan2(Y(s+1.5)-Y(s-1.5),3)});
 m.kd.forEach((o,i)=>{let s=i*13;while(s<D-10)s+=182;const sd=o.sd;o.position.set(X(s)+sd*(6.4+(i%3)*1.9),Y(s)-1.2,-(s-D));o.scale.setScalar(o.s0)});m.gr.position.set(0,-2.6,-40);
 for(const q of m.it){const z=-(q.s-D);if(z<-62||z>9){if(z>9)s2rm(m,q);continue}if(!q.g){q.g=mkToy(...SRM[q.k]);m.sc.g.add(q.g);if(q.k==='x')q.g.scale.setScalar(.95)}q.g.position.set(X(q.s)+q.x,Y(q.s)+(q.y||0),z);if(q.k==='k'||q.k==='b')q.g.rotation.y=m.t*3+q.s;if(q.dn){q.g.visible=false;continue}
  if(go&&z>-.9&&z<.7){const dx=Math.abs(q.x-m.x);if(q.k==='j'){if(m.jy<.1){q.dn=0;q.jd=1;if(!m.jm||m.jm!==q){m.jm=q;m.jv=7.4;m.jy=.02;SE.up();m.ps.push({x:X(D)+m.x,y:2.4,t:0,s:'ピョーン！',c:'#ffd0a0'})}}}
   else if(q.k==='x'){if(dx<.95&&m.jy<.9&&!m.dz){q.dn=1;m.dz=.9;m.v=3;m.c=0;m.n=Math.max(0,m.n-2);SE.punch(1);m.ps.push({x:X(D)+m.x,y:2.2,t:0,s:'ゴチン！ −2',c:'#ff9a8a'});for(let i=0;i<9;i++)m.P.hoshi.add({x:X(D)+m.x+rnd(-.6,.6),y:rnd(.4,1.6),z:.3,s:.6,L:.6,vy:rnd(1,2.6),vx:rnd(-2,2),face:1,vr:4})}}
   else if(dx<1.05&&Math.abs((q.y||0)-m.jy)<1.7){q.dn=1;const v=q.k==='b'?3:1;m.n+=v;m.c++;SE.star(Math.min(6,m.c%7));if(v>1||m.c%5===0)m.ps.push({x:X(D)+m.x,y:2.3,t:0,s:v>1?'ラッキー +3':m.c+'れんぞく！'});for(let i=0;i<5;i++)m.P.kira.add({x:X(D)+q.x+rnd(-.4,.4),y:rnd(.5,1.4),z:.2,s:.6,L:.5,vy:rnd(.5,2),vx:rnd(-1,1),face:1,vr:4})}}}
 if(go&&D>=SRL-6){if(m.n>=SRN()){m.st='kati';m.w=2.3;SE.win();mnSay('砂場に とうちゃく！',1.7);for(let i=0;i<26;i++)m.P.tama.add({x:X(D)+rnd(-2,2),y:.4,z:rnd(-3,0),s:rnd(.8,1.6),L:.9,vy:rnd(3,6),vx:rnd(-3,3),g:9})}else{m.st='mada';m.f++;SE.no()}}
 if(m.st==='kati'){m.w-=dt;if(m.w<0)miniEnd(1)}
 const put=(o,s,x,y,i)=>{const b=o.b;o.position.set(X(s)+x,Y(s)+y+.02,-(s-D));o.rotation.y=PI+(srX(s)-srX(s+2))*.4;hop(o,m.t*7+i,m.st==='kati'?1:.12,1);b.rotation.x=-.34;b.rotation.z=(i?0:clamp((x0-m.x)*4,-.35,.35))+(m.dz&&!i?Math.sin(m.t*22)*.4:0)};put(m.me,D,m.x,m.jy,0);m.fr.forEach((o,i)=>{const s=D-(i+1)*1.25,h=m.h.find(q=>q[0]<=s)||m.h[m.h.length-1];put(o,s,h[1],h[2],i+1)});if(m.v>8&&Math.random()<dt*20)m.P.kira.add({x:X(D)+m.x+rnd(-.5,.5),y:.2,z:.6,s:.4,L:.4,vz:3,face:1});
 const cx=X(D+3)*.35+X(D)*.65+m.x*.55;sunR(m.sc,9);sunTo(m.sc,X(D),-3);mnCam([cx,6.6+Y(D),9.6,X(D+9)*.4+X(D)*.6+m.x*.42,.6+Y(D+5),-6.5,42])}
function srUi(W,H){const m=MN;mnHead('キラキラ '+m.n+'／'+SRN(),W);kPs(m);if(m.st==='go'){const u=clamp(m.d/(SRL-6)),x0=44,w=W-88,y=H-SB-40;bar(x0,y,w,12,u,'#5ed07a');g.drawImage(kumaTh(),x0+w*u-17,y-22,34,34);if(m.d<70)tx('ゆびで 左右に うごかそう',W/2,ST+190,20,'#fff',{a:'center',o:'rgba(40,70,20,.9)',w:7})}
 if(m.st==='mada')miniMada(m,W,H,m.n,SRN(),'つぎは まつぼっくりを へらすね',srRe)}
// ---------- 4 けんけんぱ：道を おぼえて とぶ
const KPL=[5,7,9];
function kpMk(){const m=MN;kouSc(()=>{},1);m.me=mnFr(m.sc.g,'kuma',0);m.fr=S.fr.slice(-4).map((k,i)=>{const o=mnFr(m.sc.g,k,i+1);o.position.set((i%2?1:-1)*(3.0+(i>>1)*.7),0,.6-(i>>1)*1.1);return o});m.wa=[];m.ps=[];m.R=0;kpNr();mnSay('道を おぼえよう！',1.4)}
function kpNr(){const m=MN,n=KPL[m.R];m.S=[];while(m.S.length<n){const k=m.S.length,a=Math.random()<.48?2:1;if(k>2&&m.S[k-1]===a&&m.S[k-2]===a&&m.S[k-3]===a)continue;m.S.push(a)}for(const o of m.wa)m.sc.g.remove(o);m.wa=[];const dz=Math.min(1.05,7.2/n);m.S.forEach((a,i)=>{for(const q of a>1?[-1,1]:[0]){const o=mkToy('kenW'+(a>1?2:1),r=>r.add(G.cy(.44,.48,.1,22),'#ffffff',{y:.05}).add(G.to(.34,.07,TAU,22),a>1?'#4a94ea':'#ff7a8a',{y:.11,rx:PI/2}));o.position.set(q*.62,0,2.2-i*dz);o.i=i;m.sc.g.add(o);m.wa.push(o)}});m.dz=dz;kpMi()}
function kpMi(){const m=MN;m.st='miru';m.w=1.5+m.S.length*.34+.8*Math.min(4,m.f);m.i=0;m.j=0;m.z=3.9;m.z1=3.9}
function kpTap(a){const m=MN;if(m.st!=='go'||m.j>0)return;m.z=m.me.position.z;m.z1=2.2-m.i*m.dz;m.j=.26;if(m.S[m.i]===a){m.i++;SE.star((m.i-1)%7);m.ok=1;m.ps.push({x:0,y:2.2,z:m.z1,t:.2,k:24,s:a>1?'パ！':'ケン！'});if(m.i>=m.S.length){m.st='maru';m.w=1.3;SE.gold();mnSay('できた！',.9)}}else{m.ok=0;m.f++;m.st='miss';m.w=1.4;SE.no();SE.wob();m.ps.push({x:0,y:2.2,z:m.z1,t:-.2,k:26,s:'おっとっと〜！',c:'#ff9a8a'})}}
function kpUp(dt){const m=MN;kPt(m,dt);if(m.st!=='kati')m.w-=dt;if(m.st==='miru'&&m.w<0){m.st='go';SE.wash();for(let i=0;i<40;i++)m.P.tama.add({x:rnd(-3,3),y:rnd(.1,1.2),z:rnd(-4,3),s:rnd(.4,1),L:rnd(.5,1),vx:rnd(3,7),vy:rnd(0,1)});mnSay('風で きえちゃった！',.9)}
 else if(m.st==='miss'&&m.w<0){kpMi();mnSay('もう 1回 見て みよう',1)}else if(m.st==='maru'&&m.w<0){m.R++;if(m.R>=KPL.length){m.st='kati';m.w=2;SE.win();mnSay('けんけんぱ 名人！',1.6)}else{kpNr();mnSay('つぎは '+KPL[m.R]+'つ！',1)}}else if(m.st==='kati'){m.w-=dt;kIwai(m,dt);if(m.w<0)miniEnd(1)}
 const vis=o=>m.st==='miru'||m.st==='maru'||m.st==='kati'||m.st==='miss'||o.i<m.i;for(const o of m.wa){const k=vis(o)?1:0;o.v=lerp(o.v===undefined?1:o.v,k,Math.min(1,dt*9));o.scale.setScalar(Math.max(.01,o.v));o.visible=o.v>.03;o.position.y=o.i===m.i-1&&m.st!=='miru'?.02+.03*Math.sin(m.t*12):0}
 m.j=Math.max(0,m.j-dt);const u=1-m.j/.26,z=m.j>0?lerp(m.z,m.z1,u):m.st==='miru'?3.9:m.z1;if(m.st==='miru')m.z1=3.9;m.me.position.set(0,m.j>0?Math.sin(u*PI)*.7:0,z);m.me.rotation.y=PI;hop(m.me,m.t*7,m.st==='kati'?1:.2,1);if(m.st==='miss')m.me.b.rotation.z=.35*Math.sin(m.t*16);m.fr.forEach((o,i)=>hop(o,m.t*7+o.ph,m.st==='kati'?1:.4,1));sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,13.6,11.6,0,0,-.4,36])}
function kpUi(W,H){const m=MN;mnHead((Math.min(3,m.R+1))+'／3 回',W);kPs(m);if(m.st==='miru'){bar(60,ST+86,W-120,12,clamp(m.w/(1.5+m.S.length*.34+.8*Math.min(4,m.f))),'#ffc93a');tx('ピンク 1つ＝ケン　青 2つ＝パ',W/2,H-SB-60,19,'#fff',{a:'center',o:'rgba(90,40,20,.9)',w:6})}
 if(m.st==='go'||m.st==='miss'){const y=H-SB-128,w=(W-54)/2;btn(18,y,w,86,'ケン',()=>kpTap(1),{c:'r',z:30,r:26});btn(36+w,y,w,86,'パ',()=>kpTap(2),{c:'u',z:30,r:26});tx('あと '+(m.S.length-m.i),W/2,y-22,22,'#fff',{a:'center',o:'rgba(90,40,20,.9)',w:7});HIT.main=()=>kpTap(m.S[m.i])}}
Object.assign(MNK,{nawa:[nwMk,nwUp,nwUi],siso:[ssMk,ssUp,ssUi],suberi:[srMk,srUp,srUi],kenpa:[kpMk,kpUp,kpUi]});

// ---------- ムービー
SORA.yuu=['#f08a5a','#ffe0a0'];LTS.yuu=['#ffd8b0','#c87858',1.25,'#ffb060',2.3];SORA.yohi=['#2a2f6a','#f0a070'];LTS.yohi=['#a8a0e0','#5a4878',1.1,'#ffb890',1.0];
{const kaoA=(L,f)=>Object.fromEntries(L.map(k=>[k,f])),dm=(k,s,x,y,z,ry=0)=>{const o=new THREE.Mesh(geo('d_'+k,DECO[k]),MAT.toy);o.castShadow=o.receiveShadow=true;o.scale.setScalar(s);o.position.set(x,y,z);o.rotation.y=ry;return o},
 kiz=(E,dt,n,B,o)=>{if(Math.random()<dt*n)E.P[pick(o||['kira','hoshi','heart'])].add({x:rnd(B[0],B[1]),y:rnd(B[2],B[3]),z:rnd(B[4],B[5]),s:rnd(.14,.32),L:rnd(1,1.9),vy:-1,vx:rnd(-.4,.4),face:1,vr:rnd(-3,3)})},
 chz=(F,um)=>{const f=fl;fl=F;const m={...MAPS.koen,sc:null,rows:null};if(um)m.src=m.src.map((r,i)=>i>32&&i<43?r.replace('K','o'):r);buildMap(m);const s=m.sc;for(const e of EV.koen)if(e.k==='gt'&&DECO[e.md]&&e.kd!=='kaku'&&!F['z_'+e.id]&&e.id!=='kFu'){const g=mkToy('gt_'+e.id,DECO[e.md]),o={e,g};g.position.set(e.at[0]*2,0,e.at[1]*2);if(e.id==='kB')npose(o,0);if(e.id==='kF')g.P.ho.visible=false;s.add(g)}fl=f;return s},
 // とおくの はらだいこ
 pon=(E,t,L,x=.76,y=.36)=>{for(const[b,s]of L)if(t>b&&t<b+.75){const u=(t-b)/.75;g.globalAlpha=Math.min(1,(1-u)*2.4);tx(s,W3.W*x+18*Math.sin(b*9),W3.H*y-u*34,26*eB(Math.min(1,u*6)),'#fff0b8',{a:'center',o:'#7a4a2a',w:7});g.globalAlpha=1}},
 dai=(E,t,a,b)=>{if(t<a||t>b)return;const u=eB(clamp((t-a)*2.4)),W=W3.W,y=W3.H*.33;g.save();g.globalAlpha=Math.min(1,(b-t)*3);g.translate(W/2,y);g.scale(u,u);tx('第2章',0,-34,30,'#ffe45a',{a:'center',o:'#8a3a18',w:9});tx('家の 外へ',0,18,52,'#fff',{a:'center',o:'#c8502a',w:13});g.restore()},
 PO=()=>{SE.drum();setTimeout(()=>SE.tap(),160)};
 // 人の くつ：足もとだけ 見える
 const kutuM=m=>{for(const s of[-1,1]){m.part(s<0?'aL':'aR',s*1.5,0,0).add(G.rb(1.9,.5,4.3,.24,3),'#ffffff',{y:.26,z:.5}).add(G.sp(1,18,12),'#ee5a4a',{y:.72,z:1.5,sx:.92,sy:.78,sz:1.15}).add(G.rb(1.75,1.3,2.5,.5,4),'#ee5a4a',{y:1.05,z:-.35}).add(G.cy(.8,.86,2.0,18),'#fff6e4',{y:2.4,z:-.6}).add(G.cy(.84,.84,.24,18),'#4a94ea',{y:3.0,z:-.6}).add(G.cy(.72,.78,9,16),'#ffd9b8',{y:7.6,z:-.6});for(let i=0;i<3;i++)m.add(G.rb(1.1,.14,.2,.06,1),'#ffffff',{y:1.5+i*.12,z:1.15-i*.42,rx:-.5});m.add(G.st(.34,.15,.05),'#ffe45a',{x:s*.9,y:1.1,z:-.4,ry:s*PI/2})}};
 BUTAI.f_koen=()=>mkField('koen');BUTAI.kou1=()=>chz({});BUTAI.kou2=()=>chz({z_kA:1,z_kB:1});BUTAI.kou3=()=>chz({z_kB:1,z_kF:1},1);
 // 第2章の はじまり
 EIGA.z1=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(0,8),A=S.fr.filter(k=>k!=='hajime').slice(0,14),X=i=>15+(i%2?1:-1)*(1.7+(i>>1)*.95),
  tobM=m=>{m.add(G.rb(16,14,.5,.05,1),'#ffe6c4',{x:-10.6,y:7}).add(G.rb(16,14,.5,.05,1),'#ffe6c4',{x:10.6,y:7}).add(G.rb(6,5,.5,.05,1),'#ffe6c4',{y:11.5}).add(G.rb(.5,9.2,.7,.1,2),'#b0713a',{x:-2.7,y:4.6}).add(G.rb(.5,9.2,.7,.1,2),'#b0713a',{x:2.7,y:4.6}).add(G.rb(5.9,.5,.7,.1,2),'#b0713a',{y:9.2});m.part('men',-2.4,0,0).add(G.rb(4.8,9,.3,.1,2),'#5aa8d8',{x:2.4,y:4.5}).add(G.rb(3.6,3,.36,.1,2),'#8cc8ea',{x:2.4,y:6.7}).add(G.rb(3.6,3,.36,.1,2),'#8cc8ea',{x:2.4,y:2.4}).add(G.sp(.26,14,10),'#ffd23a',{x:4.3,y:4.5,z:.36})};
  return{kao:{kuma:['n','o','h','k'],hajime:['n','o','s','h'],tsumiki:['n','o','h'],...kaoA(A,['h','n','o'])},cut:[
  {d:4.4,st:'machi',so:'op2',ld:['yohi'],kage:.4,sun:[15,19,12],in(E){E.put('ku','kuma','n',15.8,19,0);E.put('ha','hajime','n',14.2,19,0);E.put('ts','tsumiki','n',15,21,0);F.forEach((k,i)=>E.put(k,k,'h',X(i),17.4-(i>>1)*.3,0))},up(E,t,u,dt){for(const k in E.a)E.a[k].b.scale.y*=1+.02*Math.sin(t*2.4+E.a[k].bk*3);furu(E.a.ku,t,2,.03);kiz(E,dt,5,[9,21,1,5,14,22],['kira'])},cam:(t,u)=>mixA([15,6.6,38,15,2.6,17,36],[15.2,3.0,32.6,15,1.7,18.6,34],sm01(u)),tx:[[.5,2.4,'大パレードが おわって、/町が しずかに なった ころ…'],[2.7,4.3,'とおくから、小さな 音が/聞こえて きました。']],ue(E,t){pon(E,t,[[2.9,'ポン…'],[3.55,'ポン…']],.72,.34)},sd:[[2.9,PO],[3.55,PO]]},
  {d:5.4,st:'machi',ld:['yohi'],kage:.3,sun:[15,19,7],in(E){E.put('ku','kuma','o',15.85,19,-.25);E.put('ha','hajime','o',14.25,19,.25)},up(E,t,u,dt){const h=E.a.ha,k=E.a.ku;tobu(h,t,.5,.35,.4);if(t>1.2)kaoF(k,'n');if(t>2.6)kaoF(h,'s');h.b.rotation.x=t>2.6?.1:0;k.b.rotation.z=.12*seg(t,1.2,1.6);if(t<2.4)kowai(h,t)},cam:(t,u)=>mixA([15.4,2.2,32,15.05,1.6,19,31],[14.8,2.0,30,14.95,1.55,19,30],sm01(u)),fk:[[.55,2.4,'こ… この 音は…！','ha',1.9],[2.6,5.3,'コダマの はらだいこだ！/むかしの わしの あいぼう…','ha',1.9]],ue(E,t){pon(E,t,[[.1,'ポン！'],[1.5,'ポポン…']],.2,.3)},sd:[[.1,PO],[.55,()=>SE.voice(57)],[1.5,PO],[1.65,PO],[2.6,()=>SE.voice(53)]]},
  {d:4.6,st:'f_yane',tr:'pika',ld:['yane','yoru'],kage:.6,sun:[0,0,8],in(E){E.put('ha','hajime','s',-.2,1.2,PI);E.ma=E.add(maruH('#ffe0a0',1.3,.35));E.ma.position.set(-.2,.05,1.2);E.hi=[];for(let i=0;i<16;i++){const o=maruH(['#ffd890','#ffb0c8','#a8e0ff'][i%3],rnd(.3,.7),.6);o.rotation.x=0;o.position.set(-14+i*1.9,1.4+(i*7%5)*.55,-26);E.add(o);E.hi.push(o)}},up(E,t,u,dt){E.hi.forEach((o,i)=>o.material.opacity=.55);kiz(E,dt,5,[-3,3,1.5,5,-5,1],['kira'])},cam:(t,u)=>mixA([1.5,1.9,9.6,-.1,1.7,-3,34],[.5,1.6,7.8,-.1,1.9,-4,34],sm01(u)),tx:[[.2,2.3,'たぬきの コダマは、ずっと まえ、/家の 外で まいごに なりました。'],[2.5,4.5,'今も どこかで、ひとりきり/太鼓を たたいて いるのです。']],ue(E,t){pon(E,t,[[1.2,'ポン…'],[2.9,'ポン…'],[3.6,'ポン…']],.68,.3)},sd:[[1.2,PO],[2.9,PO],[3.6,PO]]},
  {d:4.6,st:'machi',so:'op3',ld:['hiru'],sun:[15,19,11],in(E){E.put('ha','hajime','s',13.7,19.4,.3);E.put('ku','kuma','k',15.7,20,0);E.put('ts','tsumiki','n',17.4,19.2,-.2);A.forEach((k,i)=>E.put(k,k,'n',15+((i%7)-3)*1.15,17.2-(i/7|0)*1.2,0))},up(E,t,u,dt){const k=E.a.ku;tobu(k,t,.25,.5,.45);if(k.P.armR)k.P.armR.rotation.x=-2.3*seg(t,.3,.7);if(t>2.4){for(const q in E.a){kaoF(E.a[q],'h');tobu(E.a[q],(t+E.a[q].bk*.1)%.72,.1,.5,.42)}kiz(E,dt,30,[10,20,3,6,15,22])}},cam:(t,u)=>mixA([15.6,1.8,32.4,15.2,1.8,19.4,34],[15,3.4,34.4,15,1.9,18.4,38],sm01(clamp((t-1.6)/1.4))),fk:[[.35,2.3,'まだ まいごが いたんだ！/むかえに 行こう！','ku',1.8],[2.6,4.5,'おおーーっ！！','ku',2.4]],sd:[[.35,()=>SE.voice(70)],[2.5,()=>SE.up2()],[2.6,()=>SE.voice(74)],[2.7,()=>SE.voice(66)]]},
  {d:6.4,st:'f_koen',tr:'maru',so:'op3',ld:['asa'],sun:[0,-3,12],in(E){E.tb=E.add(mkToy('tobM',tobM));E.tb.position.set(0,0,-6.4);E.hk=E.add(maruH('#fff6d0',9,.9));E.hk.rotation.x=0;E.hk.position.set(0,4.4,-9);E.yu=E.add(maruH('#fff0b8',4.4,.55));E.yu.position.set(0,.06,-3.4);const K=['kuma','hajime',...A.slice(0,8)];K.forEach((k,i)=>{E.put('p'+i,k,'h',0,0,PI)});E.nn=K.length},up(E,t,u,dt){const q=sm01(clamp((t-.4)/1.6));E.tb.P.men.rotation.y=1.9*q;E.hk.scale.setScalar(.01+18*q);E.yu.scale.setScalar(.01+9*q);for(let i=0;i<E.nn;i++){const o=E.a['p'+i],z=3.2+(i>>1)*1.15-Math.max(0,t-1.3)*1.9;at(o,i%2?.75:-.75,z,PI);if(t>1.3)aruku(o,t+i*.13,12);else tobu(o,(t+i*.07)%.7,.1,.25,.35);o.visible=z>-7.4}if(q>.3)kiz(E,dt,30,[-2.4,2.4,1,6,-6,0],['kira','hoshi'])},cam:(t,u)=>mixA([1.8,1.6,13.6,0,2.4,-4,36],[0,3.6,12.4,0,2.6,-6,38],sm01(u)),tx:[[4.7,6.3,'みんなの はじめての、/家の 外への 大ぼうけん！']],ue(E,t){dai(E,t,2.3,6.3)},sd:[[.4,()=>SE.lid()],[1.3,()=>SE.drum()],[1.75,()=>SE.drum()],[2.2,()=>SE.rare(2)]]}
 ]}};
 // 公園に つく：人が とおると、ぴたっ
 EIGA.p1a=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(0,6);return{kao:{kuma:['n','h','o','k'],...kaoA(F,['h','o','n'])},cut:[
  {d:1.9,st:'kou1',so:'op1',ld:['hiru'],sun:[21,102,8],in(E){E.put('ku','kuma','o',21,103,0);F.forEach((k,i)=>E.put(k,k,'o',21,102,0))},up(E,t,u,dt){const z=102+t*.9;at(E.a.ku,21,z,0);aruku(E.a.ku,t,10);F.forEach((k,i)=>{at(E.a[k],21+(i%2?1:-1)*(1+(i>>1)*.2),z-1-(i>>1)*1,0);aruku(E.a[k],t+i*.13,10)})},cam:(t,u)=>mixA([21.6,1.2,117,21,1.6,103,32],[21.2,1.2,115.4,21,1.7,103,32],sm01(u)),fk:[[.3,1.85,'まぶし〜い！','ku',1.8]],sd:[[.3,()=>SE.voice(70)]]},
  {d:3.9,st:'kou1',sun:[21,94,16],in(E){E.put('ku','kuma','o',21,100,PI);F.forEach((k,i)=>E.put(k,k,'h',21,101,PI))},up(E,t,u,dt){tobu(E.a.ku,(t+.1)%.9,.1,.55,.45);F.forEach((k,i)=>{at(E.a[k],21+(i%2?1:-1)*(1.1+(i>>1)*1),101+(i>>1)*.3,PI);tobu(E.a[k],(t+i*.13)%.9,.1,.42,.42)});kiz(E,dt,12,[14,28,2,7,80,100],['kira','heart'])},cam:(t,u)=>mixA([21,2.4,111,21,2.6,99,36],[21,12.5,121,21,2.4,80,44],sm01(clamp((t-.3)/3))),tx:[[1.0,3.8,'そこは、空が どこまでも 高い、/公園の 国でした。']],sd:[[.2,()=>SE.up2()],[1.0,()=>SE.up()]]},
  {d:3.6,st:'kou1',sun:[21,52,22],in(E){},up(E,t,u,dt){kiz(E,dt,12,[4,38,2,8,30,60],['kira'])},cam:(t,u)=>mixA([4,8,84,20,1,70,42],[34,13,66,20,2,40,44],sm01(u)),tx:[[.2,3.5,'大きな 水たまりに、すべり台の 山。/その むこうは、砂場の さばく…']]},
  {d:4.2,st:'kou1',tr:'pika',sun:[21,97,10],yure:t=>[.5,1.25,2.0].some(b=>t>b&&t<b+.14)?.09:0,in(E){E.put('ku','kuma','n',21,98.6,.1);F.forEach((k,i)=>E.put(k,k,'n',21+[-1.2,1.2,-2.1,2.1,-.6,.6][i],97.4-(i>3?1:0),0));E.kt=E.add(mkToy('kutuM',kutuM));E.kt.rotation.y=PI/2},up(E,t,u,dt){E.kt.position.set(12+t*5.2,0,93.4);for(const[k,o]of[['aL',0],['aR',.75]]){const a=((t+o)%1.5)/1.5,p=E.kt.P[k];p.position.y=a<.5?1.5*Math.sin(a*2*PI):0;p.position.z=(a<.5?lerp(-1.95,1.95,sm01(a*2)):lerp(1.95,-1.95,(a-.5)*2))}for(const q in E.a){const g=E.a[q];if(t<3.1){kaoF(g,t<.35?'n':'o');if(t>.35)g.b.rotation.x=.0;g.b.rotation.z=q==='ku'?.22*seg(t,.3,.5):.14*seg(t,.3,.5)*(E.a[q].bk>1.5?1:-1)}else{kaoF(g,'h');tobu(g,t,3.15+g.bk*.05,.45,.4)}}},cam:(t,u)=>mixA([21.8,2.0,116,21,3.4,95,38],[20.6,2.0,114.6,21,3.2,95,38],sm01(u)),fk:[[.42,2.6,'(人だ！ うごいちゃ ダメ！)','ku',1.75],[3.15,4.1,'ふう〜〜！','ku',1.75]],sd:[[.5,()=>SE.punch(1)],[1.25,()=>SE.punch(1)],[2.0,()=>SE.punch(1)],[3.15,()=>SE.voice(72)]]},
  {d:3.6,st:'kou1',sun:[21,97,9],in(E){E.put('ku','kuma','o',21,98.6,.2);F.forEach((k,i)=>E.put(k,k,'h',21+[-1.3,1.3,-2.2,2.2,-.7,.7][i],97.2-(i>3?1:0),0))},up(E,t,u,dt){const k=E.a.ku;if(t>1.4){kaoF(k,'h');k.rotation.y=lerp(.2,PI,seg(t,1.4,1.7));tobu(k,t,1.7,.45,.42);if(k.P.armR)k.P.armR.rotation.x=-2.2*seg(t,1.5,1.8)}F.forEach((q,i)=>{if(t>2)tobu(E.a[q],t,2.1+i*.06,.45,.42)})},cam:(t,u)=>mixA([21.8,1.8,111.6,21,1.9,98.4,31],[20.4,2.0,112.4,21,2.0,98.4,33],sm01(u)),fk:[[.5,1.4,'あっ、聞こえた！','ku',1.75],[1.6,3.5,'音は、公園の おくの ほうだ！/しゅっぱーつ！','ku',1.8]],ue(E,t){pon(E,t,[[.15,'ポン…'],[.7,'ポン…']],.78,.3)},sd:[[.15,PO],[.5,()=>SE.voice(72)],[.7,PO],[1.6,()=>SE.voice(69)],[2.1,()=>SE.drum()]]}
 ]}};
 // うみだー！
 EIGA.p1b=()=>{const F=S.fr.filter(k=>k!=='kaizoku'&&k!=='hajime'&&k!=='ken').slice(0,5);return{kao:{kuma:['h','o','n'],ken:['n','h'],kaizoku:['h','k'],...kaoA(F,['h','o'])},cut:[
  {d:4.2,st:'kou3',so:'op3',ld:['hiru'],sun:[15,88,10],in(E){E.put('ku','kuma','o',15,93,PI);F.forEach((k,i)=>E.put(k,k,'o',15,95,PI))},up(E,t,u,dt){const z=Math.max(88.6,94.4-t*3.6),w=z>88.7;at(E.a.ku,15,z,PI);w?aruku(E.a.ku,t,17):(kaoF(E.a.ku,'h'),tobu(E.a.ku,(t-1.6)%.7,.05,.6,.45));F.forEach((k,i)=>{const q=Math.max(90+(i>>1)*.9,96+(i>>1)-t*3.4);at(E.a[k],15+(i%2?1:-1)*(1.2+(i>>1)*.5),q,PI);q>90+(i>>1)*.9+.05?aruku(E.a[k],t+i*.1,16):(kaoF(E.a[k],'h'),tobu(E.a[k],(t+i*.13)%.72,.08,.45,.42))});if(t>1.6)kiz(E,dt,22,[8,22,2,6,78,90],['kira','hoshi']);if(Math.random()<dt*9)E.P.wa.add({x:rnd(4,28),y:.05,z:rnd(68,85),L:1,s:.3,gr:1.4})},cam:(t,u)=>mixA([15.6,1.7,106,15,1.8,90,34],[15,7.8,107,15,1.6,78,42],sm01(clamp((t-1.1)/2.4))),fk:[[1.65,4.1,'うみだーーーーっ！！','ku',2.0]],sd:[[1.65,()=>{SE.voice(74);SE.wash()}],[1.9,()=>SE.voice(70)],[2.2,()=>SE.up2()]]},
  {d:3.9,st:'kou3',sun:[15,89,7],in(E){E.put('ku','kuma','h',14.3,89.4,.35);E.put('kn','ken','n',16.1,89.5,-.5);F.slice(0,3).forEach((k,i)=>E.put(k,k,'h',[12.7,18.1,15.4][i],[88.0,88.0,87.2][i],PI))},up(E,t,u,dt){const k=E.a.ku;if(t<1.9)tobu(k,t%.6,.05,.3,.4);else kaoF(k,'o');if(t>2.2){k.b.rotation.z=.12;kowai(k,t*.4)}if(E.a.kn.P.armR)E.a.kn.P.armR.rotation.x=-1.1*seg(t,.4,.7);for(const q of F.slice(0,3))tobu(E.a[q],(t+E.a[q].bk)%.9,.1,.35,.4);if(Math.random()<dt*6)E.P.wa.add({x:rnd(8,22),y:.05,z:rnd(78,86),L:1,s:.3,gr:1.4})},cam:(t,u)=>mixA([15,2.0,102.6,15.2,1.75,89.2,31],[15.4,1.9,100.6,15.2,1.7,89.2,30],sm01(u)),fk:[[.35,2.0,'えっと…/これ、水たまり だよね？','kn',1.55],[2.15,3.85,'しーっ！ うみ なの！','ku',1.8]],sd:[[.35,()=>SE.voice(65)],[2.15,()=>SE.voice(76)]]},
  {d:4.2,st:'kou3',tr:'pika',sun:[15,88,8],in(E){E.l=E.add(mkToy('gt_kF',DECO.haFune));E.l.P.ho.visible=false;E.put('kz','kaizoku','h',16.8,89.6,PI-.4);E.put('ku','kuma','h',14.9,90.2,PI);F.slice(0,3).forEach((k,i)=>E.put(k,k,'h',[12.9,18.9,11.9][i],[89.4,89.2,90.4][i],PI))},up(E,t,u,dt){const q=sm01(clamp(t/1.9));E.l.position.set(lerp(9,15,q),.05+.05*Math.sin(t*3),lerp(79,85.4,q));E.l.rotation.y=-.9+q*.9+.1*Math.sin(t*2);if(t>1.8){const k=E.a.kz;kaoF(k,'k');tobu(k,t,1.95,.5,.45);tobu(k,t,2.8,.4,.42)}if(Math.random()<dt*10)E.P.wa.add({x:E.l.position.x+rnd(-1,1),y:.05,z:E.l.position.z+rnd(-1,1),L:.9,s:.3,gr:1.5});for(const q of F.slice(0,3))if(t>2.4)tobu(E.a[q],(t+E.a[q].bk)%.8,.1,.4,.42)},cam:(t,u)=>mixA([13.6,3.4,106,15,1.6,86,33],[16.6,3.6,104.6,15.6,1.5,86,33],sm01(u)),tx:[[.2,1.7,'そこへ、ゆらゆらと/ながれて きたのは…']],fk:[[1.95,4.1,'ヨーソロー！/こいつは りっぱな 船に なるぜ！','kz',1.6]],sd:[[.3,()=>SE.water()],[1.95,()=>SE.voice(60)],[2.8,()=>SE.up()]]}
 ]}};
 // ボスの あと：夕やけの 砂場
 EIGA.p1c=()=>{const F=S.fr.filter(k=>k!=='buriki'&&k!=='hajime').slice(-6);const osiro=(E,x,z)=>{const q=E.add(mkToy('siroM',m=>{m.add(G.sp(1.9,20,12),'#f0cf86',{y:0,sy:.6,r:.95}).add(G.cy(.9,1.1,1.7,20),'#f6da98',{y:1.6,r:.95}).add(G.co(1.1,1.1,20),'#ee5a4a',{y:3.0}).add(G.cy(.03,.03,.8,5),'#ffffff',{y:3.9}).add(G.rb(.55,.34,.03,.01,1),'#ffe45a',{x:.28,y:4.1});for(const s of[-1,1])m.add(G.cy(.5,.6,1.4,16),'#f2d288',{x:s*1.35,y:1.1,z:.3,r:.95}).add(G.co(.64,.75,16),'#4a94ea',{x:s*1.35,y:2.15,z:.3});m.add(G.rb(.6,.8,.1,.2,3),'#a87a44',{y:1.2,z:1.02}).add(G.st(.16,.07,.05),'#ffb0c8',{y:2.0,z:.95})}));q.position.set(x,0,z);return q};
  return{kao:{syovN:['n'],kuma:['h','n','o'],buriki:['h','n'],...kaoA(F,['h','o'])},cut:[
  {d:4.6,st:'kou2',tr:'kuro',so:'op2',ld:['yuu'],sun:[21,6,10],in(E){E.put('sy','syovN','n',21,4.6,.25,1.15);E.put('bu','buriki','h',18.4,6.6,.9);E.put('ku','kuma','n',23.8,6.8,-.6);F.slice(0,4).forEach((k,i)=>E.put(k,k,'h',[17,25.4,19.4,22.8][i],[8.6,8.8,9.4,9.6][i],PI+(i%2?-.2:.2)))},up(E,t,u,dt){const b=E.a.bu;b.b.position.x=.14*Math.sin(t*9);b.b.rotation.z=.08*Math.sin(t*9);aruku(E.a.ku,t,8,.4);E.a.ku.b.position.x+=.1*Math.sin(t*8+1);if(Math.random()<dt*22)E.P.awaP?E.P.awaP.add({x:rnd(19.4,22.6),y:rnd(.6,2.8),z:rnd(5.6,6.6),s:rnd(.2,.5),L:.9,vy:.8}):E.P.kira.add({x:rnd(19.4,22.6),y:rnd(.6,2.8),z:rnd(5.8,6.6),s:rnd(.4,.8),L:.7,vy:.5,face:1,vr:3})},cam:(t,u)=>mixA([19.4,3.2,26,21,2.1,5,33],[22.4,2.9,24.4,21,2.1,5,32],sm01(u)),tx:[[.3,2.2,'夕やけの 砂場で、みんなは/ショベルカーを みがきました。']],fk:[[2.4,4.5,'くすぐったいな…！/ああ、うでが かるい！','sy',3.4]],sd:[[.6,()=>SE.wash&&SE.wash()],[2.4,()=>SE.voice(50)]]},
  {d:4.8,st:'kou2',so:'op3',ld:['yuu'],sun:[21,7,10],in(E){E.put('sy','syovN','n',18.4,5.0,.75,1.15);E.s=osiro(E,22,7);E.put('ku','kuma','h',24.6,8.4,-.9);F.forEach((k,i)=>E.put(k,k,'h',[19.2,20.6,23.6,25.6,24.8,18][i],[9.2,10,10,6.8,4.8,8][i],Math.atan2(22-[19.2,20.6,23.6,25.6,24.8,18][i],7-[9.2,10,10,6.8,4.8,8][i])))},up(E,t,u,dt){const q=clamp(t/3);E.s.scale.set(.4+.75*eB(clamp(q*1.3)),Math.max(.05,1.15*eB(q)),.4+.75*eB(clamp(q*1.3)));if(t<3)for(let i=0;i<2;i++)if(Math.random()<dt*36)E.P.tama.add({x:22+rnd(-1.6,1.6),y:rnd(.1,2),z:7+rnd(0,1.6),s:rnd(.4,.9),L:.6,vy:rnd(1,3),vx:rnd(-2,2),g:8});const sy=E.a.sy;sy.b.rotation.x=.08*Math.sin(t*6);let i=0;for(const k in E.a)if(k!=='sy'){t<3?aruku(E.a[k],t+i*.2,13,.8):tobu(E.a[k],(t+i*.08)%.75,.08,.55,.45);i++}if(t>3)kiz(E,dt,40,[16,27,3,7,3,11],['kira','hosi5','heart','kirap'])},cam:(t,u)=>mixA([24,2.8,27.4,21.7,2.4,7,35],[20,4.4,29.4,21.7,2.5,7,36],sm01(u)),tx:[[.3,2.8,'ぺたぺた、ざっくざく…'],[3.1,4.7,'大きな 大きな お城の かんせい！']],sd:[[.3,()=>SE.drop()],[1.1,()=>SE.drop()],[1.9,()=>SE.drop()],[3.0,()=>SE.rare(2)]]},
  {d:5.4,st:'kou2',so:'op2',ld:['yohi'],kage:.25,sun:[21,7,10],in(E){E.put('sy','syovN','n',18.8,6.6,.3,1.15);E.put('ku','kuma','n',21.6,8.6,0);F.slice(0,5).forEach((k,i)=>E.put(k,k,'h',[23.2,24.6,22.6,25.4,20.6][i],[8,7,6.4,8.6,7][i],0));osiro(E,22.4,3.6)},up(E,t,u,dt){const k=E.a.ku;if(t>1.2){kaoF(k,'o');k.rotation.y=.9*seg(t,1.2,1.5);tobu(k,t,1.25,.3,.4)}if(t>3.5){kaoF(k,'h');tobu(k,t,3.6,.5,.45);F.slice(0,5).forEach((q,i)=>tobu(E.a[q],t,3.7+i*.05,.45,.42))}E.a.sy.b.rotation.z=.03*Math.sin(t*2)},cam:(t,u)=>mixA([21,2.8,28.6,21.4,2.4,7,33],[21.4,2.5,26.4,21.4,2.3,7,32],sm01(u)),fk:[[1.4,3.3,'音が うごいてる…/こんどは あっち、商店街だ！','ku',1.8],[3.5,5.3,'また あした！/…こんどは、おれが 言う番だな。','sy',3.4]],ue(E,t){pon(E,t,[[.4,'ポン…'],[.95,'ポポン…']],.8,.32)},sd:[[.4,PO],[.95,PO],[1.4,()=>SE.voice(68)],[3.5,()=>SE.voice(50)],[4.4,()=>SE.gold()]]}
 ]}};
 MOV.push(['z1','家の 外へ',['hajime','kuma'],['#ffe6b0','#f0925a']],['p1a','はじめての 公園',['kuma'],['#c8f0ff','#7ac8f0']],['p1b','うみだー！',['kuma','kaizoku'],['#a8e0ff','#4a94d8']],['p1c','夕やけの 砂場',['syovN','buriki'],['#ffd8a0','#ee8a5a']]);
}
// ---------- 第2章の ガチャ：公園の 物（家の 外へ 出る ころから）
Object.assign(IT,{
mugi:{n:'むぎわら ぼうし',sl:0,r:1,g:5,h:.1,rc:.04},suito:{n:'つめたい 水とう',sl:2,r:1,g:5,rc:.16},kazag:{n:'まわる かざぐるま',sl:1,r:2,g:5,s:.15},bento:{n:'みんなの おべんとう',sl:2,r:2,g:5,h:.12,gs:.15},wata:{n:'わたげの かさ',sl:1,r:3,g:5,s:.12,li:.3},
t_enso:{n:'えんそく隊',sl:4,r:4,g:5,h:.1,ex:.2}});
Object.assign(KISE,{
mugi(m){m.add(G.cy(.36,.37,.035,22),'#f0c860',{y:.02,r:.95}).add(G.sp(.21,14,9),'#f6d678',{y:.05,sy:.85,r:.95}).add(G.cy(.215,.222,.07,20),'#ee4036',{y:.07});for(let i=0;i<3;i++)m.add(G.to(.25+i*.05,.008,TAU,22),'#d8a840',{y:.042,rx:PI/2});for(const s of[-1,1])m.add(G.rb(.05,.16,.02,.01,1),'#ee4036',{x:s*.05-.18,y:.0,z:-.16,rz:s*.4})},
kazag(m){m.add(G.cy(.022,.022,.8,7),'#fff6e4',{x:.1,y:.55,z:-.3,rz:-.18});for(let i=0;i<4;i++){const a=i*PI/2+.3;m.add(G.co(.11,.24,3),['#ff5a6e','#5ac8f0','#ffd23a','#6fd07a'][i],{x:.17+Math.cos(a)*.15,y:.95+Math.sin(a)*.15,z:-.32,rz:a-PI/2+.5,sz:.35})}m.add(G.sp(.05,8,6),'#ffffff',{x:.17,y:.95,z:-.27,e:.3})},
wata(m){m.add(G.cy(.02,.02,.9,7),'#8cbf5a',{x:-.08,y:.62,z:-.3,rz:.1}).add(G.sp(.09,9,7),'#c89a5a',{x:-.125,y:1.07,z:-.3});const q=mkRng(4);for(let i=0;i<26;i++){const u=q()*TAU,v=q()*1.35,x=Math.sin(v)*Math.cos(u),z=Math.sin(v)*Math.sin(u),y=Math.cos(v);m.add(G.sp(.055,6,5),'#ffffff',{x:-.125+x*.3,y:1.05+y*.26,z:-.3+z*.3,e:.3})}}
});
Object.assign(MOTI,{
suito(m){m.add(G.cy(.15,.16,.42,16),'#4a94ea',{y:.24}).add(G.cy(.155,.155,.09,16),'#ffffff',{y:.3}).add(G.st(.06,.026,.02),'#ffe45a',{y:.3,z:.16,e:.4}).add(G.cy(.12,.14,.12,14),'#ffd23a',{y:.5}).add(G.to(.24,.022,PI*1.1,18),'#ee4036',{y:.42,rz:-.15})},
bento(m){m.add(G.rb(.62,.2,.44,.06,2),'#ee4036',{y:.12}).add(G.rb(.55,.05,.37,.03,1),'#fffdf4',{y:.22});m.add(G.sp(.09,9,7),'#ffffff',{x:-.16,y:.27,z:.02,sy:.8}).add(G.rb(.06,.06,.02,.01,1),INK,{x:-.16,y:.26,z:.1}).add(G.sp(.045,8,6),'#ff5a4a',{x:-.02,y:.27,z:.09}).add(G.rb(.12,.06,.1,.03,1),'#ffd84a',{x:.02,y:.26,z:-.06}).add(G.sp(.055,8,6),'#5cb84a',{x:.12,y:.27,z:.08}).add(G.ca(.03,.09),'#e8683a',{x:.19,y:.27,z:-.05,rz:PI/2,ry:.6});for(const s of[-1,1])m.add(G.co(.012,.04,4),'#e8683a',{x:.19+s*.05,y:.3,z:-.02})}
});
TAIS.t_enso={n:'えんそく隊',tx:'おべんとう 持って、みんなで おでかけ',c:v=>['#ffd23a','#ff7a6a','#6fc8f0'][v%3],j:v=>['#5ab7f0','#ffffff','#7ad080'][v%3],say:['おやつは 何が いい？','バナナは おやつに 入る？','手を つないで いこう！','おべんとう まだかな〜','歩くの だ〜いすき！'],
 hat(m,v){const c=['#ffd23a','#ffd23a','#ff7a6a','#ffffff','#6fc8f0'][v%5];if(v%4===3){m.add(G.cy(.36,.37,.03,20),'#f0c860',{y:-.03,r:.95}).add(G.sp(.22,12,8),'#f6d678',{y:-.01,sy:.8,r:.95}).add(G.cy(.222,.23,.055,18),TAIC[v%6],{y:.02})}else m.add(new THREE.SphereGeometry(.25,14,8,0,TAU,0,PI*.5),c,{y:-.09,z:-.01,sy:.9}).add(G.cy(.33,.36,.035,20),c,{y:-.085,z:.0}).add(G.to(.25,.018,TAU,20),'#ffffff',{y:-.055,rx:PI/2}).add(G.sp(.03,7,5),'#ffffff',{y:.14})},
 sen(m,v){const c=['#ee4036','#4a94ea','#5cc070','#ff9a4a','#b98aff'][v%5];m.add(G.rb(.34,.36,.17,.07,2),c,{y:-.18,z:-.27}).add(G.rb(.24,.15,.07,.04,1),'#fff3d8',{y:-.25,z:-.36}).add(G.sp(.026,6,5),GOLD,{y:-.18,z:-.4,e:.3}).add(G.rb(.35,.07,.12,.03,1),'#fff3d8',{y:-.02,z:-.27});for(const s of[-1,1])m.add(G.rb(.05,.3,.03,.01,1),c,{x:s*.11,y:-.13,z:.13});if(v%2)m.add(G.cy(.06,.065,.17,10),'#8fd8ff',{x:.25,y:-.24,z:-.08}).add(G.cy(.045,.05,.05,10),'#ffffff',{x:.25,y:-.13,z:-.08})}};
TAIL.splice(TAIL.indexOf('t_matu'),0,'t_enso');
