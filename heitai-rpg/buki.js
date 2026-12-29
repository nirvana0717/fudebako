// 仲間 1人に 1つずつの 武器と たて：表・形・戦いの 力・見た目・ぜんいん そろった ムービー
'use strict';
// at こうげき、df まもり、fx 目に 見える 力
const BK={
kuma:{n:'星の ばち',at:4,fx:'minna',tx:'オルゴールの 曲に 合わせて、星が 光る ばち。'},
ken:{n:'いなずまの けん',at:3,fx:'kami',tx:'バターナイフを ひと振りすると、ビリビリッ！'},
rappa:{n:'ぽかぽか ラッパ',at:2,fx:'poka',tx:'ふくと、ココアの ゆげが ふわ〜っと 出る。'},
tate:{n:'くるくる コースター',df:3,fx:'mawaru',tx:'みんなの まわりを くるくる 回って くれる。'},
yumi:{n:'つるの 弓',at:2,fx:'tuta',tx:'朝顔の つるを ぴーんと 張った 弓。'},
dora:{n:'ドスンの のばしぼう',at:2,fx:'jishin',tx:'たいこを たたくと、地面まで ゆれる。'},
nabe:{n:'ほかほか なべつかみ',df:3,fx:'heart',tx:'さわると、心まで あったかく なる。'},
ahiru:{n:'シャワーの ムチ',at:3,fx:'nami',tx:'ぐるんと 回すと、大きな なみが 来る。'},
awahei:{n:'あわだて器の つえ',at:2,fx:'awa',tx:'まぜれば まぜるほど、あわが 大きく なる。'},
jishaku:{n:'ぎんの おぼん',df:5,fx:'hane',tx:'ピタッと くっついて、どんな こうげきも はねかえす。'},
kaizoku:{n:'つるっと デッキブラシ',at:3,fx:'tsuru',tx:'船の ゆかを みがく ブラシ。てきも つるん！'},
mahou:{n:'ながれ星の つえ',at:3,fx:'nagare',tx:'ねがいごとを 3回 言うと、星が ふる。'},
kiba:{n:'じょうぎの やり',at:3,fx:'massu',tx:'ポニーと いっしょに、まっすぐ つきすすむ。'},
kaiju:{n:'ほのおの フライパン',at:3,fx:'hi',tx:'ガオーッと ふくと、いつでも アツアツ。'},
heli:{n:'みつばちの はた',at:3,fx:'hati',tx:'空で ふると、ハチたちが いっしょに とんで くれる。'},
buriki:{n:'れんがの たて',df:6,fx:'kabe',tx:'ずっしり 重い。ブリキ兵には ちょうど いい。'},
koma:{n:'うつしみの スプーン',at:3,fx:'bun',tx:'のぞくと、もう ひとりの コマが 回って いる。'},
kuru:{n:'図かんの たて',df:7,fx:'yomu',tx:'ぶあつくて ためになる。てきの ことも のって いる。'},
crayon:{n:'すみの 大ふで',at:3,fx:'sumi',tx:'3人で もつ 大きな ふで。まっ黒な すみが とぶ。'},
robo:{n:'ピカピカ 電とう',at:3,fx:'hika',tx:'スイッチ、オン。まっくらな 所も こわくない。'},
dice:{n:'コロコロ コップ',at:3,fx:'koro',tx:'ふると、大きな サイコロが とび出して くる。'},
kikansha:{n:'しゅっぱつの はた',at:3,fx:'ressha',tx:'ピーッ！ この はたを ふると、れっしゃが 走る。'},
uchu:{n:'わくせいの つえ',at:3,fx:'wakusei',tx:'本物の 星を 1つ、かりて きた。'},
usagi:{n:'大時計の はり',at:3,fx:'toki',tx:'チク タク。ふると、時間が のんびりに なる。'},
snow:{n:'カチコチ アイス',at:3,fx:'koori',tx:'夏でも とけない ふしぎな アイス。'},
dragon:{n:'にじの ツノぶえ',at:4,fx:'niji',tx:'ふくと、七色の いきが もっと 大きく なる。'},
hajime:{n:'金の ばち',at:4,fx:'minna',tx:'みんなの 足音が きこえて くる ばち。'}
};
// 目に 見える 力 [名前, せつめい]
const FXT={kami:['いなずま','いなずまが、てきから てきへ とびうつる'],poka:['ぽかぽか','ゆげに つつまれて、みんなの 元気が 少しずつ もどる'],mawaru:['くるくる まもり','コースターが みんなの まわりを 回って、ダメージを へらす'],tuta:['つるで しばる','つるが のびて、てきを ぐるぐる まきに する'],jishin:['大じしん','地面が ゆれて、てき ぜんぶが ひっくりかえる'],heart:['ほかほか','心が あったまって、みんなの 元気が ぐんと もどる'],
nami:['大なみ','大きな なみが ザバーンと おしよせて、てきを おしもどす'],awa:['大きな あわ','大きな あわが、こうげきを なん回か はじいて くれる'],hane:['はねかえす','つぎの 大きな こうげきを うけとめて、てきに はねかえす'],tsuru:['つるつる ころばせ','てきが つるんと すべって ころぶ'],nagare:['ながれ星','星が ふりそそぐ。当たると 合体わざも 早く たまる'],
massu:['まっすぐ づき','長い じょうぎが、1れつの てきを まとめて ズバッ！'],hi:['火を まとう','みんなが ほのおを まとって、当てた てきが もえる'],hati:['ハチの 応えん','ハチたちが とんで いって、チクッと さす'],kabe:['れんがの かべ','つぎの 大きな こうげきを、かべが うけとめる'],bun:['くるくる 分身','コマが 3つに ふえて、てきの 中を かけまわる'],
yomu:['弱点を 見やぶる','てきの 弱点を 見つける。そこを ねらうと 大ダメージ'],sumi:['すみ とばし','すみを あびた てきは、こうげきが 弱く なる'],hika:['まぶしい 光','大きな 光が、てき ぜんぶを ピカーッと てらす'],koro:['大サイコロ','大きな サイコロが 3つ ふって くる。6が 出ると 大ダメージ'],ressha:['大れっしゃ','れっしゃが 走って きて、てきを まとめて はねとばす'],
wakusei:['わくせい おとし','大きな わくせいが、ドーンと おちて くる'],toki:['時間 ゆっくり','てき みんなの うごきが、しばらく おそく なる'],koori:['カチコチ','てきを 氷に とじこめて、動けなく する'],niji:['にじの いき','七色の 光が、てき みんなを つつむ'],minna:['みんなで ドン！','たいこの 合図で、みんなが いっせいに とびかかる']};
const BKL=['kuma',...FALL,'hajime'],bkM=()=>has('hajime')?BKL:BKL.slice(0,-1);
const bkOn=f=>!!(S&&S.bk&&S.bk[f])&&(f==='kuma'||S.fr.includes(f)),bkN=()=>bkM().filter(f=>S.bk[f]).length,bkAll=()=>BKL.slice(0,-1).every(bkOn);
const bkUp=f=>BK[f].df?'まもり +'+BK[f].df:'こうげき +'+BK[f].at,bkNa=f=>f==='kuma'?FR.kuma.n:FD0(f).n;
// もらう：持ち主が いれば すぐ もつ。まだの 子の 物は「だれかの 武器」
function bkGet(f){if(S.bk[f])return give({m:{m2:5,m3:1}});const h=f==='kuma'||has(f),q=BK[f].df?'d':'p',a=tuyo()[q];S.bk[f]=1;const r={bk:f,ic:'b_'+f,h1:h?0:1};bkAto(f,h);r.s=h?[BK[f].n,(BK[f].df?'まもり ':'こうげき ')+a+' → '+tuyo()[q]]:[BK[f].n,'だれのだろう？ 出会えたら わたして あげよう'];return r}
function bkAto(f,h){if(!h)return;wear();if(W3.fol)mkFol();if(bkAll()&&!fl.m_b_all)W3.mvb='b_all'}
// 出会った 時：あずかって いた 物を わたす
function bkWatasu(f){const q=BK[f].df?'d':'p';delete S.bk[f];const a=tuyo()[q];S.bk[f]=1;bkAto(f,1);save();SE.rare(2);return{t:0,bk:f,ic:'b_'+f,wt:1,h:FR[f].n+'に わたした！',s:[BK[f].n,(BK[f].df?'まもり ':'こうげき ')+a+' → '+tuyo()[q]]}}
// ---------- 形：下の はしを にぎる。上へ のびる。たては まん中が まん中
const NIJI=['#ee4036','#ff9a2a','#ffe45a','#45c070','#4a94ff','#a06bd8'];
const BKM={
kuma(m){m.add(G.cy(.032,.042,.66,10),'#8a5ae0',{y:.32}).add(G.to(.045,.018,TAU,12),GOLD,{y:.12,rx:PI/2}).add(G.to(.045,.018,TAU,12),GOLD,{y:.5,rx:PI/2}).add(G.st(.19,.085,.1),'#ffe45a',{y:.76,z:-.04,e:.8}).add(G.sp(.05,8,6),'#fff6d0',{y:0})},
ken(m){m.add(G.cy(.045,.05,.26,10),'#8a4a22',{y:.08}).add(G.sp(.06,8,6),GOLD,{y:-.06}).add(G.rb(.34,.07,.11,.03,1),GOLD,{y:.23,e:.2}).add(G.rb(.2,.78,.06,.09,3),'#f4f9ff',{y:.66,e:.3,k:.3}).add(G.bx(.055,.2,.075),'#ffd21f',{x:.025,y:.85,rz:-.5,e:.9}).add(G.bx(.15,.05,.075),'#ffd21f',{x:0,y:.73,rz:.15,e:.9}).add(G.bx(.055,.22,.075),'#ffd21f',{x:-.02,y:.59,rz:-.5,e:.9})},
rappa(m){m.add(G.cy(.03,.045,.55,10),'#a8602a',{y:.27}).add(G.la([[.04,0],[.07,.12],[.16,.24],[.3,.32],[.27,.31],[.03,.12]],20),'#c87a3a',{y:.52}).add(G.to(.29,.025,TAU,22),GOLD,{y:.84,rx:PI/2,e:.3}).add(G.to(.1,.028,TAU,14),GOLD,{y:.32,x:.1,e:.2});for(const[x,y,r]of[[0,.98,.12],[.13,1.1,.09],[-.12,1.14,.08]])m.add(G.sp(r,10,8),'#fff6f0',{x,y,e:.4})},
tate:ARM.a2,
yumi(m){for(let i=0;i<13;i++){const a=-1.15+i*2.3/12;m.add(G.sp(.055,8,6),i%2?'#4cab55':'#62c46c',{x:Math.cos(a)*.42-.12,y:.42+Math.sin(a)*.55})}m.add(G.cy(.011,.011,1.0,5),'#fff6e0',{x:.05,y:.42}).add(G.rb(.09,.22,.1,.04,1),'#8a5228',{x:.3,y:.42});for(const[y,s]of[[.75,1],[.12,-1],[.92,1]])m.add(G.sp(.11,8,6),'#7fd07a',{x:.24,y,sz:.3,sy:.7,rz:s*.5});m.add(G.co(.12,.14,12),'#a87af0',{x:.2,y:.9,z:.06,rx:-1.2,e:.25}).add(G.sp(.04,6,5),'#fff3a0',{x:.2,y:.9,z:.13,e:.6})},
dora:WPM.w18,nabe:ARM.a17,ahiru:WPM.w5,
awahei(m){m.add(G.cy(.045,.055,.42,10),'#ff8ac0',{y:.18}).add(G.cy(.06,.05,.08,10),SIL,{y:.42,k:.4});for(let i=0;i<4;i++)m.add(G.to(.17,.016,TAU,20),SIL,{y:.68,ry:i*PI/4,sy:1.5,k:.4});for(const[x,y,z,r]of[[0,.88,0,.2],[.17,.78,.06,.13],[-.16,.8,.05,.14],[.04,1.06,.04,.12],[0,.7,.13,.1]])m.add(G.sp(r,12,9),'#ffffff',{x,y,z,e:.4});m.add(G.sp(.06,8,6),'#c8f4ff',{x:.2,y:1.0,e:.5})},
jishaku:ARM.a14,kaizoku:WPM.w20,
mahou(m){m.add(G.cy(.03,.04,.72,10),'#5a4ae0',{y:.34}).add(G.to(.045,.02,TAU,12),GOLD,{y:.66,rx:PI/2}).add(G.st(.26,.12,.12),'#ffe45a',{y:.93,z:-.05,e:.7});['#ff8ac0','#8fdcff','#b8f0a0'].forEach((c,i)=>m.add(G.co(.06,.42,8),c,{x:-.2-.05*i,y:.86-.14*i,rz:1.25,sz:.6,e:.4}))},
kiba:WPM.w11,kaiju:WPM.w16,heli:WPM.w21,buriki:ARM.a8,koma:WPM.w17,kuru:ARM.a11,crayon:WPM.w22,
robo(m){m.add(G.cy(.11,.11,.52,14),'#4a94ff',{y:.24}).add(G.cy(.115,.115,.05,14),'#ffffff',{y:.12}).add(G.cy(.2,.12,.18,16),'#3a4a78',{y:.58}).add(G.to(.2,.035,TAU,20),GOLD,{y:.68,rx:PI/2,e:.2}).add(G.sp(.185,14,10),'#fff6b8',{y:.67,sy:.45,e:1}).add(G.rb(.09,.13,.06,.03,1),'#ff5a4a',{y:.36,z:.1}).add(G.cy(.06,.06,.05,10),INK,{y:-.04})},
dice(m){m.add(G.la([[0,0],[.17,0],[.22,.44],[.25,.46],[.25,.5],[.2,.5],[.16,.1],[0,.1]],20),'#d8433a',{y:0}).add(G.to(.235,.03,TAU,22),GOLD,{y:.48,rx:PI/2,e:.2}).add(G.st(.1,.045,.03),'#ffe45a',{y:.25,z:.2,e:.5}).add(G.rb(.24,.24,.24,.05,2),'#ffffff',{x:.04,y:.62,ry:.5,rx:.4,rz:.2}).add(G.rb(.19,.19,.19,.04,2),'#fff0d8',{x:-.1,y:.84,ry:-.4,rx:.6});for(const[x,y,z]of[[.06,.66,.13],[-.07,.86,.1],[-.13,.9,.08]])m.add(G.sp(.032,7,5),'#e8382f',{x,y,z})},
kikansha(m){m.add(G.cy(.026,.03,1.05,8),'#fff3d0',{y:.5}).add(G.sp(.06,9,7),GOLD,{y:1.05,e:.2});for(let i=0;i<4;i++)m.add(G.rb(.14,.42,.04,.015,1),i%2?'#fff6e0':'#35b05c',{x:.1+i*.135,y:.8+.03*Math.sin(i*1.6),z:.03*Math.cos(i*1.6),ry:(i%2?1:-1)*.2});m.add(G.sp(.09,10,8),'#ffe45a',{x:.3,y:.8,z:.03,sz:.4,e:.4})},
uchu(m){m.add(G.cy(.03,.035,.66,10),'#e8eef8',{y:.32,k:.4}).add(G.cy(.07,.04,.08,10),'#5a6ae0',{y:.64}).add(G.sp(.22,18,14),'#ff9a5a',{y:.9,e:.3}).add(G.to(.2,.03,TAU,24),'#ffd08a',{y:.95,rx:PI/2,e:.2}).add(G.to(.34,.03,TAU,30),'#8fe0ff',{y:.9,rx:PI/2-.4,ry:.25,e:.6}).add(G.sp(.05,8,6),'#ffe45a',{x:.33,y:1.08,e:.8})},
usagi:WPM.w23,snow:WPM.w19,
dragon(m){for(let i=0;i<6;i++){const a=i*.2;m.add(G.cy(.07+i*.03,.045+i*.03,.17,14),NIJI[i],{x:.02+i*i*.016,y:.08+i*.155,rz:-a*.5,e:.25})}m.add(G.to(.25,.035,TAU,22),GOLD,{x:.5,y:.94,rx:PI/2,ry:.0,rz:-.5,e:.3}).add(G.sp(.05,8,6),GOLD,{y:-.02})},
hajime:WPM.w15};
// もとの 持ち物（じぶんの 武器を もったら はずす）
const NUGU={ken:o=>o.x===.22,yumi:o=>o.x===.17,mahou:o=>o.x===.25&&o.z===.14,rappa:o=>o.y===.46&&o.z>=.3,kishi:o=>o.x===.24,yuusha:o=>o.x===.25,tate:o=>o.z>=.27&&o.y===.3,oodate:o=>o.z>=.3,kaizoku:o=>o.x>=.24&&o.x<.38&&o.z>.1,awahei:o=>o.x===.24,nabe:o=>o.x===.27||o.x===-.06,kuru:o=>o.x===.27,daimahou:o=>o.x===.28,kiba:o=>o.x===.25,shiki:o=>o.x===.27&&o.z===.2||o.x===.36,tenshi:o=>o.y===.46&&o.z>=.3,uchu:o=>o.x===.14&&o.z>.3,ninja:o=>false,yuki:o=>false};
// もつ 所：[x,y,z, rx,ry,rz, 大きさ]
const MOT={_w:[.27,.16,.2,.5,0,-.28,.78],_d:[-.04,.32,.34,0,0,0,.8],rappa:[0,.44,.2,1.35,0,0,.62],tenshi:[0,.44,.22,1.35,0,0,.62],yumi:[.2,.06,.3,0,-1.2,0,.8],teppo:[.3,.0,.12,0,-1.2,-.1,.7],ninja:[.3,.0,.12,0,-1.2,-.1,.7],oodate:[0,.42,.36,0,0,0,1.25],toride:[-.3,.3,.42,0,-.3,0,.72],kiba:[.27,.42,.15,1.15,0,-.12,1.05],
 dora:[.33,.2,.2,.4,0,-.5,.66],taiho:[.36,.2,.1,.3,0,-.4,.66],roke:[-.33,.16,.2,.4,0,.35,.66],buriki:[-.34,.32,.28,0,-.25,0,.8],kuru:[-.16,.3,.33,0,-.2,0,.72],yuki:[-.28,.16,.2,.5,0,.3,.7],uchu:[.28,.16,.24,.5,0,-.3,.78],
 ahiru:[.36,.14,.18,.3,0,-.5,.62],jishaku:[0,.3,.28,0,0,0,.72],kaiju:[.42,.2,.26,.3,0,-.45,.72],heli:[.36,.1,.2,.15,0,-.5,.68],koma:[.4,.2,.16,.2,0,-.6,.62],robo:[.44,.3,.24,1.25,0,-.15,.7],crayon:[.44,.02,.16,.2,0,-.35,.78],dice:[.42,.1,.16,.15,0,-.35,.66],kikansha:[.36,.24,.05,0,0,-.18,.75],snow:[.42,.06,.18,.2,0,-.4,.66],usagi:[.36,.14,.18,.3,0,-.4,.68],dragon:[.52,.3,.3,.45,0,-.3,.75],hajime:[.46,.2,.22,.3,0,-.4,.8]};
function motsu(g0,k,m){const q=MOT[m]||MOT[k]||(BK[k].df?MOT._d:MOT._w),o=new THREE.Mesh(geo('bk_'+k,BKM[k]),MAT.toy);o.castShadow=true;o.position.set(q[0],q[1],q[2]);o.rotation.set(q[3],q[4],q[5]);o.scale.setScalar(q[6]);o.bk=1;g0.b.add(o);g0.ms.push(o);g0.bko=o;return g0}
// ---------- 戦いの 力。1人ずつ じゅんばんに、その 子の とくいわざに のせて 出す
const BKP=.7,MAMO=['kabe','hane','awa','mawaru'],NAOS=['heart','poka'];
Object.assign(Tatakai.prototype,{
bkD(){return this.dps*this.atk()/10*BKP},
bkStep(dt){const E=this.en.filter(e=>!e.dead),D=this.bkD();for(const k of['mwT','kbA','hnA','hiT','tkT'])if(this[k]>0&&(k!=='hnA'))this[k]=Math.max(0,this[k]-dt);if(this.hnA>0&&(this.hnL-=dt)<=0)this.hnA=0;if(this.awT2>0&&(this.awT2-=dt)<=0)this.aw=0;
 for(const e of E){if(e.sm>0)e.sm-=dt;if(e.yo>0)e.yo-=dt}
 {this.bT-=dt;const t=this.bT<=0;if(t)this.bT=.5;const B0=E.filter(e=>e.br>0);for(const e of B0){e.br-=dt;if(t){this.tk(e,D*.2*(B0.length>1?1.5/B0.length:1),'burn');if(this.over)return}}}
 if(this.poT>0){const a=Math.ceil(this.poT);this.poT-=dt;if(Math.ceil(this.poT)<a&&this.hp<this.mx){const n=Math.max(1,Math.round(this.mx*.025*this.kf.o));this.hp=Math.min(this.mx,this.hp+n);this.ev.push({k:'poka',n})}}
 if(this.mwT>0){this.muT=(this.muT||0)-dt;if(this.muT<=0){this.muT=1;const e=[...E].sort((a,b)=>b.z-a.z)[0];if(e){this.ev.push({k:'kuru',e});this.tk(e,D*.12);if(this.over)return}}}
 // 大きな お知らせが 出た すぐは まつ（わざの 名前が かくれるから）
 const c=E.some(e=>e.cast>0),nt=(c?1:0)+(this.ug?2:0);if(nt!==this.bkN0){if(nt>(this.bkN0||0))this.bkW=Math.max(this.bkW,1.15);this.bkN0=nt}
 if(!this.bl.length||!E.length||this.ug&&this.ug.k==='sora'||(this.bkW-=dt)>0)return;let b=null,s=1e9;for(const a of this.bl){if(a.st>0)continue;const f=BK[a.k].fx,m=MAMO.includes(f),v=(S.bu[a.k]||0)+Math.random()*.8+(m?c?-3:.3:0)+(NAOS.includes(f)&&this.hp>this.mx*.9?2.5:0);if(v<s){s=v;b=a}}if(!b)return;
 this.bkW=Math.max(1.55,3.4-.075*this.bl.length);S.bu[b.k]=(S.bu[b.k]||0)+1;b.at=.32;const f=BK[b.k].fx;this.ev.push({k:'bk',a:b,f});this.ba=b;this.sen(b,f,E,D);this.ba=null},
// L の みんなに 合わせて tot（隊の 秒ぶん）
bkA(L,tot){for(const e of L){this.tk(e,tot*(L.length>1?Math.max(.24,1.55/L.length):1));if(this.over)return 1}return 0},
bkKo(e,s,b){if(!e.d.boss&&e.cast>0){e.cast=0;if(e.B.length)e.big=e.B[e.bi].e*.8}e.st=Math.max(e.st,e.d.boss?b:s)},
bkAt(t,f){const a=this.ba;this.qs.push({t,f:()=>{this.ba=a;f();this.ba=null}})},
sen(a,f,E,D){const V=o=>this.ev.push(o),F=this.foc&&!this.foc.dead?this.foc:E.find(e=>e.d.boss)||[...E].sort((p,q)=>q.hp-p.hp)[0],live=e=>e.dead?this.en.find(q=>!q.dead):e;
 if(f==='kami'){const L=[F,...E.filter(q=>q!==F).sort((p,q)=>Math.hypot(p.x-F.x,p.z-F.z)-Math.hypot(q.x-F.x,q.z-F.z)).slice(0,4)];V({k:'kami',L:[a,...L]});this.bkA(L,D*1.35)}
 else if(f==='jishin'){V({k:'jishin'});for(const e of E)this.bkKo(e,1,.3);this.bkA(E,D*1.2)}
 else if(f==='koori'){const e=E.find(e=>e.cast>0&&!e.d.boss)||F,s=e.d.boss?.6:2.2;this.bkKo(e,2.2,.6);V({k:'koori',e,s});this.tk(e,D*1.15)}
 else if(f==='nami'){V({k:'nami'});for(const e of E){if(!e.d.boss)e.z=Math.max(-4.4,e.z-1.5);this.bkKo(e,.7,.2)}this.bkA(E,D*1.2)}
 else if(f==='tuta'){const L=[...E].sort((p,q)=>(q.cast>0)-(p.cast>0)||q.z-p.z).slice(0,3);for(const e of L){const s=e.d.boss?.6:1.9;this.bkKo(e,s,s);V({k:'tuta',e,s})}this.bkA(L,D*1.15)}
 else if(f==='tsuru'){const L=[...E].sort((p,q)=>(q.cast>0)-(p.cast>0)||q.z-p.z).slice(0,3);for(const e of L){this.bkKo(e,1.25,.35);e.tsu=.7;V({k:'tsuru',e})}this.bkA(L,D*1.2)}
 else if(f==='hati')for(let i=0;i<5;i++){const e=i%2?E[Math.random()*E.length|0]:F;V({k:'hati',e,i,a});this.bkAt(.42+i*.09,()=>{const t=live(e);if(t)this.tk(t,D*1.35/5)})}
 else if(f==='massu'){const n=x=>E.filter(q=>Math.abs(q.x-x)<.9).length,c=[...E].sort((p,q)=>n(q.x)-n(p.x)||q.hp-p.hp)[0],L=E.filter(q=>q===c||Math.abs(q.x-c.x)<.75+q.r*.5);V({k:'massu',x:c.x});for(const e of L)this.bkKo(e,.6,.2);this.bkA(L,D*1.35)}
 else if(f==='sumi'){const L=[...E].sort((p,q)=>(q.d.boss||0)-(p.d.boss||0)||q.z-p.z).slice(0,4);L.forEach((e,i)=>{e.sm=4;V({k:'sumi',e,i})});this.bkA(L,D*1.05)}
 else if(f==='nagare')for(let i=0;i<7;i++){const e=i%2?E[Math.random()*E.length|0]:F;V({k:'nagare',e,i});this.bkAt(.5+i*.11,()=>{const t=live(e);if(t){this.tk(t,D*1.2/7);this.gauge=Math.min(100,this.gauge+1)}})}
 else if(f==='toki'){this.tkT=3.4;V({k:'toki',s:3.4});this.bkA(E,D*.8)}
 else if(f==='hi'){this.hiT=4;for(const e of[F,...E.filter(e=>e!==F).slice(0,3)])e.br=2.6;V({k:'bkv',f,a})}
 else if(f==='yomu'){F.yo=5;V({k:'yomu',e:F});this.tk(F,D*.5)}
 else if(f==='mawaru'){this.mwT=5;V({k:'bkv',f,a})}
 else if(f==='awa'){this.aw=4;this.awT2=9;V({k:'bkv',f,a})}
 else if(f==='kabe'){this.kbA=9;V({k:'bkv',f,a})}
 else if(f==='hane'){this.hnA=1;this.hnL=9;V({k:'bkv',f,a})}
 else if(f==='heart'){const n=Math.round(this.mx*.11*this.kf.o);this.hp=Math.min(this.mx,this.hp+n);V({k:'heart'});V({k:'healB',n})}
 else if(f==='poka'){this.poT=5;V({k:'bkv',f,a})}
 else if(f==='bun'){const L=[...E].sort((p,q)=>q.z-p.z);V({k:'bkv',f,a,L:[0,1,2].map(i=>L[i%L.length])});this.bkAt(.45,()=>{const L=this.en.filter(e=>!e.dead);this.bkA(L,D*1.35)})}
 else if(f==='hika'){V({k:'bkv',f,a});this.bkAt(.3,()=>{const L=this.en.filter(e=>!e.dead);for(const e of L)this.bkKo(e,.6,.2);this.bkA(L,D*1.25)})}
 else if(f==='koro'){const n=[0,0,0].map(()=>1+(Math.random()*6|0));V({k:'bkv',f,a,n,L:[0,1,2].map(i=>E[i%E.length])});n.forEach((q,i)=>this.bkAt(.5+i*.16,()=>{const t=live(E[i%E.length]);if(t)this.tk(t,D*[0,.2,.28,.38,.46,.55,.95][q])}))}
 else if(f==='ressha'){V({k:'bkv',f,a,z:F.z});this.bkAt(.45,()=>{const L=this.en.filter(e=>!e.dead);for(const e of L)this.bkKo(e,.8,.25);this.bkA(L,D*1.35)})}
 else if(f==='wakusei'){V({k:'bkv',f,a,e:F});this.bkAt(.6,()=>{const t=live(F);if(!t)return;this.bkKo(t,1.2,.35);const L=this.en.filter(q=>!q.dead&&(q===t||Math.hypot(q.x-t.x,q.z-t.z)<2.6));this.bkA(L,D*1.4)})}
 else if(f==='niji'){V({k:'bkv',f,a});this.bkAt(.35,()=>this.bkA(this.en.filter(e=>!e.dead),D*1.4))}
 else{V({k:'bkv',f:'minna',a});this.gauge=Math.min(100,this.gauge+6);this.bkAt(.3,()=>this.bkA(this.en.filter(e=>!e.dead),D*1.4))}}
});
// ---------- 見た目
let BKV=[];
const bkAdd=(g0,L,up,w=0,end)=>{g0.visible=false;B.gp.add(g0);BKV.push({g:g0,t:-w,L,up,end})};
function bkStep(dt){for(const q of BKV){q.t+=dt;if(q.t<0)continue;const u=Math.min(1,q.t/q.L);q.g.visible=u<1;q.up(q.g,u,dt);if(u>=1){B.gp.remove(q.g);q.d=1;if(q.end)q.end()}}BKV=BKV.filter(q=>!q.d)}
const bkBig=(s,c)=>{if(TT-(B.jsT||-9)>1.4&&(B.jsT=TT))B.fxm={s,t:0,c}};
const TRAIN=m=>{for(const[i,c]of[[0,'#ee4036'],[1,'#ffc93a'],[2,'#4a94ff']]){const x=-1.9-i*1.75;m.add(G.rb(1.45,.95,1,.14,2),c,{x,y:.72}).add(G.rb(1.55,.14,1.1,.05,1),'#fff6e0',{x,y:1.24});for(const q of[-.4,.4])m.add(G.rb(.4,.4,1.04,.06,1),'#dff4ff',{x:x+q,y:.86,e:.3}).add(G.cy(.24,.24,1.12,14),INK,{x:x+q*1.1,y:.24,rx:PI/2}).add(G.cy(.12,.12,1.16,10),GOLD,{x:x+q*1.1,y:.24,rx:PI/2})}};
function bkView(v){const P=BS.pools,a=v.a;if(v.k==='bk'){B.ms={a,t:0,on:1};msGo(a,'');const m=B.ms;m.bk=1;m.tx='「'+BK[a.k].n+'」の 力！';m.w=FXT[v.f][0];return}
 const f=v.f,x0=a.g.position.x,z0=a.g.position.z;
 if(f==='hi'){SE.boom(0);bkBig('メラメラ〜！','#ffb04a');for(let i=0;i<34;i++)P.hi.add({x:rnd(-3.4,3.4),y:rnd(.1,.6),z:rnd(-3,3),s:rnd(.8,1.5),L:rnd(.4,.8),vy:rnd(1.4,2.6)})}
 else if(f==='mawaru'){SE.up();bkBig('くるくる〜！','#ffe0a8');efRing(0,1.8,4.4,'#ffd08a',.7)}
 else if(f==='awa'){SE.bub();B.awT=.5;bkBig('ぷく〜っ！','#d8f6ff');for(let i=0;i<20;i++)P.awaP.add({x:rnd(-3.4,3.4),y:rnd(.3,1.6),z:rnd(.4,3.2),s:rnd(.5,1.2),L:rnd(.7,1.2),vy:1})}
 else if(f==='kabe'){SE.put();SE.boom(0);B.kbv=1.05;bkBig('ドーン！','#ffd0a0')}
 else if(f==='hane'){SE.star(4);B.hnv=.7;B.hnx=x0;bkBig('キリッ！','#ffffff')}
 else if(f==='poka'){SE.up2();bkBig('ぽかぽか〜','#ffd8b8');for(let i=0;i<20;i++)P.moku.add({x:rnd(-3,3),y:.3,z:rnd(.6,3.2),s:rnd(.6,1.1),L:rnd(.9,1.4),vy:1,gr:.8});onpuTo(a,6,1)}
 else if(f==='bun'){SE.up();bkBig('分身！','#bfe0ff');v.L.forEach((e,i)=>{const q=mkMd('koma');q.scale.setScalar(q.s0*1.15);const X=e.x+(i-1)*.7,Z=e.z+.2;bkAdd(q,.95,(g0,u,dt)=>{const w=Math.min(1,u*1.9),r=u<.52?0:(u-.52)*3.6,an=i*2.1+u*16;g0.position.set(lerp(x0,X,sm01(w))+Math.cos(an)*r,Math.sin(w*PI)*.9,lerp(z0,Z,sm01(w))+Math.sin(an)*r*.8);g0.rotation.y=u*46;g0.scale.setScalar(q.s0*1.15*(u>.88?Math.max(.01,(1-u)/.12):1));if(Math.random()<dt*26)P.kira.add({x:g0.position.x,y:.5,z:g0.position.z,s:.8,L:.35,face:1,vr:5})},i*.05)});setTimeout2(.45,()=>SE.punch(1))}
 else if(f==='hika'){SE.ray();bkBig('ピカーッ！','#fff3a0');B.pika=.3;const m=new THREE.Mesh(efGeo('hikaC'),new THREE.MeshBasicMaterial({color:'#fff2a0',transparent:true,opacity:.55,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));m.renderOrder=3;bkAdd(m,.8,(o,u)=>{o.position.set(x0,1,z0);o.rotation.set(.1,PI+lerp(-.75,.75,sm01(u)),0);o.material.opacity=.6*(u<.12?u/.12:u>.8?(1-u)/.2:1)},0,()=>m.material.dispose());for(let i=0;i<20;i++)P.kira.add({x:rnd(-3.6,3.6),y:rnd(.3,1.8),z:rnd(-3.6,-.6),s:rnd(.8,1.5),L:rnd(.4,.8),face:1,vr:rnd(-6,6)})}
 else if(f==='koro'){SE.drum();bkBig('コロコロ… ドン！','#ffffff');v.L.forEach((e,i)=>{const q=mkMd('dice'),X=e.x+(i-1)*.8,Z=e.z,s=q.s0*1.9;q.scale.setScalar(s);bkAdd(q,1.15,(g0,u)=>{const w=clamp(u/.43);g0.position.set(lerp(X+1.6,X,w),6.2*(1-w*w)+(u>.43&&u<.62?.5*Math.sin((u-.43)/.19*PI):0),Z);g0.rotation.set(w<1?u*20:0,w<1?u*14:.2,0);g0.scale.setScalar(s*(u>.88?Math.max(.01,(1-u)/.12):1))},i*.16);setTimeout2(.5+i*.16,()=>{if(!B)return;SE.boom(1);B.sk=Math.max(B.sk,.3);efRing(X,Z,2,'#ffffff');B.num.push({x:X,y:1.9,z:Z,n:v.n[i]+(v.n[i]===6?'！！':''),t:0,c:v.n[i]===6?'#ffe45a':'#fff',b:1})})})}
 else if(f==='ressha'){SE.rappa();SE.wave(0);bkBig('ポッポーッ！','#ffd0a0');const q=mkMd('kikansha');q.scale.setScalar(1);q.rotation.y=0;const gg=new THREE.Group(),w=new THREE.Mesh(geo('trainW',TRAIN),MAT.toy);w.castShadow=true;q.scale.setScalar(q.s0*1.35);q.rotation.y=PI/2;gg.add(q);w.position.x=.3;gg.add(w);const Z=clamp(v.z,-3,.2);bkAdd(gg,1.15,(g0,u,dt)=>{g0.position.set(lerp(-6,12.5,u),.06*Math.abs(Math.sin(u*50)),Z);if(Math.random()<dt*40)P.moku.add({x:g0.position.x+.3,y:1.7,z:Z,s:rnd(.7,1.2),L:.6,vy:1.4,gr:.8})});B.sk=Math.max(B.sk,.3)}
 else if(f==='wakusei'){SE.up2();bkBig('ドッスーン！','#8fe0ff');const e=v.e,q=new THREE.Mesh(geo('wakuP',m=>m.add(G.sp(1,24,18),'#ff9a5a',{e:.25}).add(G.to(.93,.12,TAU,30),'#ffd08a',{y:.32,rx:PI/2,e:.2}).add(G.to(.95,.1,TAU,30),'#e8703a',{y:-.28,rx:PI/2,e:.2}).add(G.to(1.55,.11,TAU,40),'#8fe0ff',{rx:PI/2-.35,e:.6})),MAT.toy);q.castShadow=true;const R=e.d.boss?1.2:.95;bkAdd(q,1.05,(o,u)=>{const w=clamp(u/.57);o.position.set(e.x+2.2*(1-w),(e.d.boss?1.6:.9)+7*(1-w*w),e.z-1.2*(1-w));o.rotation.set(.3,u*7,.2);o.scale.setScalar(R*(u>.82?Math.max(.01,(1-u)/.18):1))});setTimeout2(.6,()=>{if(!B)return;SE.boom(2);B.sk=.5;efRing(e.x,e.z,3.4,'#8fe0ff',.7);bara('moku',e.x,e.z,12);bara('hosi5',e.x,e.z,8)})}
 else if(f==='niji'){SE.ray();bkBig('ギャオーッ！','#ffb8e8');NIJI.forEach((c,i)=>{const m=new THREE.Mesh(efGeo('nijiO'),efM(c));m.renderOrder=3;const X=(i-2.5)*1.25;bkAdd(m,.95,(o,u)=>{const k=Math.min(1,u*2.6),L=Math.hypot(X-x0,-4-z0);o.position.set(lerp(x0,X,k/2),.55+.12*Math.sin(u*18+i),lerp(z0,-4,k/2));o.rotation.y=Math.atan2(X-x0,-4-z0);const w=.42*(u>.7?(1-u)/.3:1);o.scale.set(Math.max(.01,w),Math.max(.01,w),Math.max(.01,L*k));o.material.opacity=.8},i*.02)});for(let i=0;i<26;i++)P[pick(['kira','hosi5','heart'])].add({x:rnd(-3.6,3.6),y:rnd(.3,2),z:rnd(-3.6,-.6),s:rnd(.6,1.1),L:rnd(.5,1),vy:.8,face:1,vr:rnd(-4,4)})}
 else if(f==='minna'){SE.drum();SE.boom(1);bkBig('ドドーン！','#ffe45a');for(const q of B.al)if(!q.cl&&q.st<=0)q.jp=.62;for(let i=0;i<3;i++)setTimeout2(i*.13,()=>{if(B)efRing(x0,z0,5.4,['#ffe45a','#ff8a5a','#fff6d0'][i],.6)});B.sk=Math.max(B.sk,.35);setTimeout2(.3,()=>{if(!B)return;SE.punch(1);for(let i=0;i<20;i++)P[pick(['hosi5','hoshi','kira'])].add({x:rnd(-3.4,3.4),y:rnd(.3,1.4),z:rnd(-3.4,-.6),s:rnd(.7,1.3),L:.6,vy:rnd(1,3),g:5,face:1,vr:rnd(-6,6)})})}}
EFG.ghikaC=new THREE.ConeGeometry(1.7,7,24,1,true).translate(0,-3.5,0).rotateX(-PI/2);EFG.gnijiO=new THREE.CylinderGeometry(1,.45,1,12,1,true).rotateX(PI/2);
// ---------- ぜんいん そろった ムービー
MOV.push(['b_all','みんなの 武器が そろった！',['ken','kuma','yumi'],['#ffe9a8','#f39a1a']]);
EIGA.b_all=()=>{const L=FALL.filter(has),X=15,Z=19.2,pos=i=>{const r=i/9|0,n=Math.min(9,L.length-r*9),c=i%9;return[X+(c-(n-1)/2)*.98+(r%2?.3:0),Z-1.2-r*1.35]};
 const oku=E=>{const add=(k,g)=>{g.scale.setScalar(g.s0*(k==='kuma'?1:.95));g.f0=g.f1='h';g.bk=0;E.g.add(g);E.a[k]=g;return g};add('kuma',mkKuma('h'));L.forEach(k=>add(k,mkFr(k)))},nar=(E,t,h)=>{at(E.a.kuma,X,Z+.6,0);L.forEach((k,i)=>{const[x,z]=pos(i);at(E.a[k],x,z,0);if(h)tobu(E.a[k],(t+(i%5)*.07)%.8,.08,.4,h);else furu(E.a[k],t+i,5,.05)})},kiz=(E,dt,n)=>{if(Math.random()<dt*n)E.P[pick(['kira','hosi5','heart','kirap'])].add({x:rnd(X-4.5,X+4.5),y:rnd(3,7),z:rnd(Z-4,Z+3),s:rnd(.16,.36),L:rnd(1,1.9),vy:-1,vx:rnd(-.4,.4),face:1,vr:rnd(-3,3)})};
 return{kao:{},cut:[
 {d:2.8,st:'machi',so:'op3',ld:['hiru'],sun:[X,Z,10],in:oku,up(E,t){nar(E,t);tobu(E.a.kuma,t,.3,.5,.45);tobu(E.a.kuma,t,1.5,.5,.45)},cam:(t,u)=>mixA([X+.9,1.7,Z+6.4,X,1.15,Z,32],[X,1.8,Z+7.6,X,1.25,Z,32],sm01(u)),fk:[[.3,2.7,'みんなの 武器が、/ぜんぶ そろったよ！','kuma',1.9]],sd:[[.3,()=>SE.voice(68)],[.4,()=>SE.rappa()]]},
 {d:4.6,st:'machi',sun:[X,Z,12],in:oku,up(E,t,u,dt){nar(E,t);kiz(E,dt,8)},cam:(t,u)=>{const x=lerp(X-3.6,X+3.6,sm01(u));return[x+.5,2.4,Z+5.6,x,.95,Z-1.9,33]},tx:[[.4,4.3,'1人に 1つ。/じぶんだけの 大じな 武器。']],sd:[[.4,()=>SE.star(2)],[1.8,()=>SE.star(4)],[3.2,()=>SE.star(6)]]},
 {d:4.4,st:'machi',tr:'pika',ld:['hiru','hikaru'],sun:[X,Z,13],in:oku,up(E,t,u,dt){nar(E,t,.5);tobu(E.a.kuma,t%.8,.08,.45,.6);kiz(E,dt,40)},cam:(t,u)=>mixA([X+.6,5.6,Z+11.5,X,1.2,Z-1.4,36],[X-.3,6.2,Z+13.4,X,1.7,Z-1.4,36],sm01(u)),
  ue(E,t){const W=W3.W,u=eB(clamp(t*3.4)),v=eB(clamp((t-.28)*3.4)),y=ST+112;g.save();g.translate(W/2,y);g.scale(u,u);rr(-96,-20,192,38,19);g.fillStyle='#ee4036';g.fill();g.lineWidth=3;g.strokeStyle='#ffe08a';g.stroke();tx('武器 26／26',0,7,19,'#fff',{a:'center',o:'#8a1a12',w:5});g.restore();g.save();g.translate(W/2,y+60);g.scale(v,v);tx('みんな そろった！',0,0,fit('みんな そろった！',40,W-36),'#ffe45a',{a:'center',o:'#a02a18',w:12});g.restore()},tx:[[.5,4.3,'これで、もっと 強く なれるね！']],sd:[[.05,()=>SE.rare(3)],[.5,()=>SE.drum()]]}]}};
