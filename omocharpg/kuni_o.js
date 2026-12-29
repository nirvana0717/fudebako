// おふろの 国：すべる 床、くもり鏡、あわの 橋、お湯を ぬく、宝の におい、ふん水、しゃぼん玉わり。
'use strict';
// ---------- 形
const awaT=(m,L)=>{for(const[x,y,z,r,c]of L)m.add(G.sp(r,12,9),c||'#ffffff',{x,y,z,e:.22,r:.15})};
Object.assign(DECO,{
// 水車の 門（はば 6）
suishaG(m){for(const s of[-1,1])m.add(G.rb(.7,2.5,.9,.12,2),'#f4fbff',{x:s*2.7,y:1.25}).add(G.rb(.86,.2,1.06,.06,1),'#7ac8ea',{x:s*2.7,y:2.5}).add(G.st(.2,.09,.03),'#ffb8d4',{x:s*2.7,y:1.6,z:.48});m.add(G.cy(.09,.09,5.2,8),SID,{y:2.05,rz:PI/2});
 m.part('to',0,0,0);for(let i=0;i<6;i++)m.add(G.rb(.62,1.5,.2,.08,1),i%2?'#ffd98a':'#ffe9b0',{x:-1.85+i*.74,y:.8});for(const y of[.4,1.2])m.add(G.rb(4.6,.18,.28,.05,1),'#e0a85a',{y});
 m.part('wa',0,2.05,.35).add(G.to(.95,.1,TAU,26),'#ff8a5a',{}).add(G.to(.95,.1,TAU,26),'#ff8a5a',{z:.5}).add(G.cy(.2,.2,.7,12),GOLD,{z:.25,rx:PI/2});for(let i=0;i<8;i++){const a=i*PI/4;m.add(G.rb(.5,.09,.62,.03,1),i%2?'#ffd06a':'#fff0c0',{x:Math.cos(a)*.86,y:Math.sin(a)*.86,z:.25,rz:a}).add(G.cy(.045,.045,.9,6),'#e87848',{x:Math.cos(a)*.45,y:Math.sin(a)*.45,z:.25,rz:a+PI/2})}},
// あわの 橋：こちらの 岸に ポンプ、水の 上に あわ
awaBasi(m){for(let i=0;i<12;i++){const c=i%3-1,r=i/3|0;m.part('a'+i,c*1.9+(r%2?.12:-.12),-.05,1.55-r*1.05);m.add(G.sp(1.12,16,10),['#ffffff','#e2f6ff','#ffeaf4'][(i+r)%3],{sy:.26,e:.2,r:.1}).add(G.sp(.2,8,6),'#ffffff',{x:.4,y:.24,z:.2,e:.4,sy:.4})}
 m.part('pon',2.55,0,2.75).add(G.cy(.42,.5,.95,18),'#ff9ac0',{y:.48}).add(G.cy(.44,.44,.16,18),'#ffffff',{y:.9}).add(G.cy(.13,.13,.5,10),'#ffffff',{y:1.15}).add(G.rb(.85,.2,.34,.08,1),'#ff6aa0',{x:-.24,y:1.44}).add(G.to(.3,.05,TAU,20),'#ffe45a',{x:-.72,y:1.75})},
// せんの くさり：じしゃくの つまみ
kusariG(m){m.add(G.cy(.62,.72,.24,20),SID,{y:.12}).add(G.cy(.14,.16,1.7,10),SIL,{y:.95}).add(G.rb(1.3,.2,.2,.06,1),'#ee4036',{y:1.8}).add(G.sp(.2,10,8),SIL,{x:-.6,y:1.8});m.part('kus',-.6,1.7,0);for(let i=0;i<9;i++)m.add(G.to(.15,.05,TAU,12),SIL,{x:-.05*i,y:-.16-i*.17,z:-.28*i,ry:i%2?1.4:.2,rx:.6});m.add(G.cy(.42,.3,.3,16),'#3a3f52',{x:-.5,y:-1.62,z:-2.9})},
// 丸い とびら（はば 6）。まん中に ハンドルの あと
barubuG(m){m.add(G.rb(6.0,.3,1.0,.1,1),'#8fb8cc',{y:2.55});for(const s of[-1,1])m.add(G.rb(.4,2.5,1.0,.1,1),'#a8cfe0',{x:s*2.85,y:1.25});
 for(const s of[-1,1]){m.part(s<0?'hL':'hR',0,0,0).add(G.rb(2.62,2.36,.5,.1,2),'#d8e8f2',{x:s*1.33,y:1.22}).add(G.rb(2.2,.16,.56,.05,1),'#7ab4d4',{x:s*1.33,y:.5}).add(G.rb(2.2,.16,.56,.05,1),'#7ab4d4',{x:s*1.33,y:1.95});for(const y of[.5,1.95])for(const q of[.4,2.2])m.add(G.sp(.09,8,6),SID,{x:s*q,y,z:.3})}
 m.part('ana',0,1.22,.32).add(G.cy(.62,.62,.12,26),'#5a7a92',{rx:PI/2}).add(G.cy(.16,.16,.3,10),SID,{z:.1,rx:PI/2});
 m.part('wa',0,1.22,.55).add(G.to(.62,.12,TAU,26),'#ff5a4a',{}).add(G.sp(.2,10,8),'#ffd23a',{});for(let i=0;i<3;i++)m.add(G.cy(.08,.08,1.2,8),'#ff7a5a',{rz:i*PI/3})},
// かがみ：くもった 面・はれた 面
kagamiO(m){m.add(G.rb(2.7,.3,.9,.12,2),'#ff9ac0',{y:.15}).add(G.rb(2.5,2.5,.24,.4,3),'#fff0c8',{y:1.6}).add(G.sp(.24,10,8),'#ffd23a',{y:2.95}).add(G.sp(.15,8,6),'#ff8ac0',{x:-1.1,y:2.75,z:.1}).add(G.sp(.15,8,6),'#ff8ac0',{x:1.1,y:2.75,z:.1});m.part('ita',0,1.6,.12).add(G.rb(2.08,2.08,.08,.3,2),'#8fd8f8',{e:.25,r:.05}).add(G.rb(.16,1.3,.02,.01,1),'#ffffff',{x:-.45,z:.05,rz:-.5,e:.6}).add(G.rb(.09,.9,.02,.01,1),'#ffffff',{x:-.12,y:-.1,z:.05,rz:-.5,e:.6});m.part('kumo',0,1.6,.17).add(G.rb(2.08,2.08,.05,.3,2),'#e8f0f4',{e:.12,r:.8});for(let i=0;i<7;i++)m.add(G.sp(.06,6,5),'#ffffff',{x:-.8+i*.27,y:-.6+((i*5)%7)*.2,z:.04,sy:1.7,e:.3})},
// しゃぼん玉の 台
shabonD(m){m.add(G.cy(1.05,.85,.62,24),'#7ad0f5',{y:.36}).add(G.to(1.02,.09,TAU,26),'#ffffff',{y:.66,rx:PI/2}).add(G.cy(.94,.94,.05,24),'#d8f6ff',{y:.64,e:.3});awaT(m,[[-.4,.74,.1,.28],[.2,.76,.35,.34],[.5,.72,-.2,.24,'#ffe4f0'],[-.1,.74,-.4,.3]]);m.add(G.cy(.07,.07,1.9,8),'#ff6aa0',{x:.55,y:1.4,z:-.1,rz:-.35});m.part('wa',.92,2.36,-.1).add(G.to(.36,.06,TAU,22),'#ffd23a',{}).add(G.sp(.3,12,9),'#c8f0ff',{e:.4,sz:.2})},
// 地めんの ×じるし（ほると あな）
batsuX(m){m.part('x').add(G.cy(.85,.95,.14,18),'#d8c08a',{y:.05});for(const s of[-1,1])m.add(G.rb(1.3,.1,.26,.04,1),'#ee4036',{y:.16,ry:s*PI/4});m.part('ana').add(G.cy(.85,.95,.1,20),'#b89a68',{y:.04}).add(G.cy(.62,.62,.03,20),'#5a4230',{y:.1})},
// ふん水を 止める バルブ
barubuV(m){m.add(G.cy(.6,.72,.26,18),SID,{y:.13}).add(G.cy(.26,.3,1.1,14),SIL,{y:.75}).add(G.cy(.2,.2,1.1,12),SIL,{x:.55,y:.7,rz:PI/2});m.part('wa',0,1.42,0).add(G.to(.52,.1,TAU,24),'#4a8fe8',{rx:PI/2}).add(G.sp(.16,10,8),'#ffd23a',{});for(let i=0;i<2;i++)m.add(G.cy(.06,.06,1.0,8),'#6aaaf5',{rx:PI/2,rz:i*PI/2})},
// あわの かべ（はば 6）。6つに きえる
awaKabe(m){const q=mkRng(33);for(let i=0;i<6;i++){m.part('p'+i,-2.5+i,0,0);for(let j=0;j<7;j++)m.add(G.sp(.36+q()*.26,12,9),['#ffffff','#eefaff','#ffe8f4','#e4f4ff'][q()*4|0],{x:(q()-.5)*.7,y:.35+(j>>1)*.52+q()*.2,z:(q()-.5)*.9,e:.2,r:.15})}m.part('kao',0,1.15,.75);for(const s of[-1,1])m.add(G.sp(.12,8,6),INK,{x:s*.32,sz:.4}).add(G.sp(.15,8,6),'#ff9ac0',{x:s*.62,y:-.2,sz:.3});m.add(G.to(.12,.04,PI,10),INK,{y:-.22,rz:PI})},
// 大きな 石けん（はば 6）
sekkenB(m){m.add(G.rb(5.5,1.7,1.7,.5,3),'#ffb0d0',{y:.9,r:.15}).add(G.rb(3.6,.9,.1,.3,2),'#ffd8e8',{y:.95,z:.83}).add(G.st(.3,.12,.03),'#ffffff',{x:-1.9,y:1.0,z:.86}).add(G.st(.3,.12,.03),'#ffffff',{x:1.9,y:1.0,z:.86});for(const s of[-1,1])m.add(G.to(.14,.045,PI,10),INK,{x:s*.5,y:1.02,z:.9,rz:PI}).add(G.sp(.17,8,6),'#ff80b0',{x:s*.95,y:.8,z:.86,sz:.3});m.add(G.to(.11,.035,PI,10),INK,{y:.78,z:.9,rz:PI});awaT(m,[[-2.5,.3,.7,.4],[-2.1,.2,1.0,.28],[2.4,.3,.8,.42],[2.0,.18,1.05,.25,'#e4f6ff'],[-.9,1.8,0,.3],[1.4,1.85,.2,.36],[0,.16,1.0,.24]])},
// おもい ふろおけの 山（x むきに おす、z はば 2）
okeY(m){for(const[y,z,c]of[[.55,-.42,'#ffd23a'],[.55,.5,'#ff9ac0'],[1.45,.05,'#7ad0f5']])m.add(G.cy(.62,.5,.86,20),c,{y,z}).add(G.to(.6,.06,TAU,20),'#ffffff',{y:y+.42,z,rx:PI/2}).add(G.to(.54,.045,TAU,20),'#ffffff',{y:y-.2,z,rx:PI/2});m.add(G.sp(.3,12,9),'#ffffff',{y:2.0,z:.05,e:.2})},
kakuO(m){for(let i=0;i<2;i++)for(let j=0;j<2;j++)m.add(G.rb(.95,1.35+((i+j)%2)*.3,.95,.1,1),(i+j)%2?'#d4ecf8':'#ffffff',{x:-.5+i,y:.67+((i+j)%2)*.15,z:-.5+j});m.add(G.st(.24,.1,.03),'#ffb03a',{y:.8,z:1.0,e:.4})},
// ふん水・水の 玉
funsui(m){m.add(G.la([[.3,0],[.34,.5],[.28,1.6],[.42,2.3],[.62,2.5],[.4,2.75],[0,2.8]],16),'#8fdcff',{e:.45,r:.05}).add(G.la([[.16,0],[.18,1.8],[.3,2.6],[0,2.86]],12),'#ffffff',{e:.7})},
nami(m){for(let i=0;i<9;i++){const x=-4.4+i*1.1;m.add(G.sp(.95,14,10),i%2?'#6fd0f5':'#5cc4ee',{x,y:.45+.12*(i%2),sy:1.15,sz:.9,e:.25,r:.1}).add(G.sp(.42,10,8),'#ffffff',{x:x+.1,y:1.35+.1*(i%3),z:-.35,e:.4}).add(G.sp(.3,9,7),'#ffffff',{x:x+.55,y:1.2,z:-.5,e:.4})}},
kobune(m){m.add(G.la([[0,0],[.9,.04],[1.3,.32],[1.48,.66],[1.36,.68],[1.16,.36],[.8,.2],[0,.18]],26),'#c98a4a',{sx:1.25,sz:.82}).add(G.to(1.42,.07,TAU,28),'#ffe0a8',{y:.67,rx:PI/2,sx:1.25,sy:.82}).add(G.cy(.07,.08,2.4,8),'#8a5228',{x:-.2,y:1.35,z:-.45}).add(G.rb(1.3,1.1,.06,.03,1),'#fff6e0',{x:.53,y:1.85,z:-.45}).add(G.st(.3,.12,.03),'#ee4036',{x:.55,y:1.85,z:-.4})}
});
Object.assign(WPM,{
w20(m){m.add(G.cy(.045,.05,1.15,10),'#ffd98a',{y:.5}).add(G.rb(.62,.14,.2,.05,2),'#4a9ae0',{y:1.1}).add(G.rb(.6,.16,.18,.03,1),'#ffffff',{y:1.24}).add(G.st(.1,.04,.02),'#ffe45a',{y:1.1,z:.11});for(const[x,y,r]of[[-.24,1.4,.12],[0,1.46,.15],[.23,1.38,.11],[.12,1.58,.08]])m.add(G.sp(r,10,8),'#f0fbff',{x,y,e:.35,r:.1})}
});
WP.w20={n:'つるっと デッキブラシ',at:14,q:{s:.05},fx:'tsuru',tx:'ゴシゴシすると、だれでも つるんと ころぶ。'};
// ---------- ゆか：z すべる 石けん、q 光る タイル、v ふん水
Object.assign(TLD,{
z(quad,x,z,M,c,r,T,rn){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,1,1,.01,(i+j)%2?'#ffd4e6':'#ffc6de');quad(x+.25+rn()*.9,z+.3+rn()*1.2,.5,.09,.02,'#ffffff');if(rn()<.4)quad(x+.3+rn(),z+.3+rn(),.16,.16,.021,'#fff0f8');const e=(a,b)=>!'zK'.includes(T(c+a,r+b));if(e(0,-1))quad(x,z,2,.12,.03,'#ffffff');if(e(0,1))quad(x,z+1.88,2,.12,.03,'#ffffff');if(e(-1,0))quad(x,z,.12,2,.03,'#ffffff');if(e(1,0))quad(x+1.88,z,.12,2,.03,'#ffffff')},
q(quad,x,z,M,c,r){quad(x,z,2,2,0,'#5a9ec0');M.add(G.rb(1.88,.12,1.88,.06,1),'#a8def5',{x:x+1,y:0,z:z+1,r:.1}).add(G.rb(1.5,.03,1.5,.01,1),'#c4ebfa',{x:x+1,y:.06,z:z+1,r:.1}).add(G.st(.2,.09,.01),'#ffffff',{x:x+1,y:.07,z:z+1,rx:-PI/2})},
v(quad,x,z,M){for(let i=0;i<2;i++)for(let j=0;j<2;j++)quad(x+i,z+j,.97,.97,0,(i+j)%2?'#b8dfee':'#a4d4e8');quad(x,z,2,2,-.01,'#ffffff');M.add(G.cy(.44,.5,.1,18),'#e4eef4',{x:x+1,y:.04,z:z+1}).add(G.cy(.3,.3,.02,14),'#4a7a94',{x:x+1,y:.1,z:z+1})}
});
Object.assign(TLC,{z:'#ffc6de',q:'#8fd4f2',v:'#6fb4d0'});
// ---------- 地図
const OZ=()=>zf('oS')?'%':'~';
kuniSet('ofuro',{name:'おふろの 国',song:'w6',rows:[
'#####################',
'######,,,,,,,,,######',
'#####,,,,,,,,,,,#####',
'#####,,,,:::,,,,#####',
'#####,,,,:::,,,,#####',
'########,:::,########',
'#########FFF#########',
'#....#T.:::::.T#....#',
'#....N..:::::..O....#',
'#....#..:::::..#....#',
'#....#P.:::::.P#....#',
'#########:::#########',
'#.P...:::::::::..T..#',
'#....::::::::::.....#',
'#T.::::::...:::::..T#',
'###:::#######:::#####',
'##vvvvvvv###zzzKzKzz#',
'##vvvvvvv###zzKKzzzz#',
'##vvvvvvv###zKzzzzzz#',
'##vvvvvvv###zKzzzzzz#',
'##vvvvvvv###zzzzKzKz#',
'##.:::::.###zzKzzzKz#',
'###GGG###############',
'#..::::..........#..#',
'#..::::......P.T.Q..#',
'#wwwwwwwwwwwwwwwwwww#',
'#wwwwwwwwwwwwwwwwwww#',
'#wwwwwwwwwwwwwwwwwww#',
'#wwwwwwwwwwwwwwwwwww#',
'#...::::::::::::....#',
'#.T.::::::::::::..T.#',
'~~~~~~~~~BBB~~~~~~~~~',
'~~~~~~~~~BBB~~~~~~~~~',
'#...::::::::::::....#',
'#...::::::::::::....#',
'#.P...:::::::...T...#',
'#....##qqqqqqq##....#',
'#....##qqqqqqq##....#',
'#....##qqqqqqq##....#',
'#....##qqqqqqq##....#',
'#....##:::::::##....#',
'#######:::::::###III#',
'#########AAA#####...#',
'#zzzKzzK#:::........#',
'#KzzzzKz.:::.....P..#',
'#zzzzzzz#:::........#',
'#zzzzzzz#:::.T....T.#',
'#zKzzzzK#:::........#',
'##########:##########'],start:[10,47],camp:[3.4,33.4],exits:[{c:[[10,48]],to:'machi'}],mv0:'o1a',kowa:'zqv',vr:()=>zf('oS')?1:0,
gk:{A:['oA'],B:['oB','~','=','~'],F:['oF'],G:['oG'],I:['oI'],N:['oN','X',':','.'],O:['oO'],Q:['oQ','X',':','.'],w:[()=>zf('oS'),'~','%',OZ]},
zm:[[0,84,17,96,15.6],[12,70,30,84,15],[2,29.6,20,45,15.4],[23.6,30.6,40,46,17]],
soto:[['jaguchi',21,.2,1.7,0],['oke',6.2,3.4,1.5,0],['shampoo',37,3.2,1.7,0],['shampoo',-1.6,18,1.5,0],['oke',43.6,26,1.5,0],['oke',-1.8,40,1.4,0],['shampoo',43.4,54,1.5,0],['shampoo',-1.8,70,1.4,0],['oke',43.8,74,1.5,0],['oke',-1.8,92,1.4,0],['shampoo',43.6,92,1.5,0]],
goal:[[()=>ahiC(),'すべる 床の おくの 宝箱を 取ろう'],['ahiru','ないて いる 子に ぼうしを とどけよう'],['z_oA','水でっぽうで 水車を 回そう'],['z_oP','くもった かがみを ふいて みよう'],['awahei','われちゃう〜！の 声を さがそう'],['z_oB','あわの 橋を かけよう'],['jishaku','じゃぐちに くっついた 子を たすけよう'],['z_oS','くさりを 引いて お湯を ぬこう'],['kaizoku','お湯の なくなった 所を 見て みよう'],['z_oH','においを たどって ハンドルを さがそう'],['z_oG','丸い とびらに ハンドルを つけよう'],['z_oV','ふん水を よけて 上の バルブへ 行こう'],['mahou','あわだらけの 子を たすけよう'],['z_oF','あわの かべを まほうで けそう']]},[
 {k:'npc',id:'kan1',m:'kanban',at:[13.2,46.6],n:'立てふだ',r:.4,talk:()=>['「おふろの 国」','ピンクの 床は 石けんで つるつる。1度 すべると、何かに ぶつかるまで 止まりません。']},
 {k:'npc',id:'kan2',m:'kanban',at:[12.9,41.4],n:'立てふだ',r:.4,talk:()=>zf('oP')?['「光る タイルの 道」','もう どこを ふんでも だいじょうぶ。']:['「光る タイルの 道」','まちがった タイルを ふむと、ボチャン！ 正しい 道は、かがみに かいて あります。','…かがみは ゆげで くもって います。']},
 {k:'npc',id:'kan3',m:'kanban',at:[13.6,30.3],n:'立てふだ',r:.4,talk:()=>zf('oS')?['「お湯は ぬけました」','むこう岸まで 歩いて 行けます。']:['「ふかい お湯。わたれません」','せんの くさりを 引くと、お湯が ぬけます。てつの くさりは とても 重いです。']},
 {k:'npc',id:'kan4',m:'kanban',at:[7.7,21.4],n:'立てふだ',r:.4,talk:()=>zf('oV')?['「ふん水 広場」','いまは 止まって います。']:['「ふん水 広場」','ブクブク いったら、すぐに ふき出します。となりへ にげよう。','上に ある バルブを 回すと 止まります。']},
 {k:'npc',id:'kan5',m:'kanban',at:[7.0,9.6],n:'立てふだ',r:.4,talk:()=>['「ぐるぐる せんたくきの 部屋」','レベル 12くらいが おすすめ。大わざは 2しゅるい あるよ。']},
 lost('ahiru',{at:[15.6,45.2],ry:-.5,cry:'グワ… ぐすん',talk:()=>S.du.k_cap?['あっ、ぼくの ぼうし！ 見つけて くれたの？','ありがとう！ これで どこへでも 行けるよ！']:['グスン… だいじな ぼうしが すべって いっちゃった…。','左の ピンクの 床の おく。ぼく、足が つるつるで 行けないの…。'],act:()=>S.du.k_cap?'join':null,bye:'およぐのも 水でっぽうも まかせて、グワッ！',take:'k_cap'}),
 lost('awahei',{at:[17.8,34.6],ry:-.4,cry:'われちゃう〜！',talk:()=>fl.g_awahei?['たすかった〜！ いがいがが 来ると、しゃぼん玉が ぜんぶ われちゃうの。']:['いがいがを あっちへ やって〜！'],act:()=>fl.g_awahei?'join':null,bye:'おれいに、大きな しゃぼん玉で 橋も つくっちゃうよ！'}),
 {k:'en',id:'g_awahei',at:[16.4,34.0],g:['toge','ahi'],t:8,stay:1,once:'g_awahei'},
 lost('jishaku',{at:[2.2,29.7],ry:.5,cry:'とれない〜',talk:()=>['じゃぐちに くっついて、もう 3日も このまま なんだ。','ひっぱって くれる？ せーのっ… スポン！'],act:'join',bye:'てつの 物なら まかせて。ぐいーん！'}),
 lost('kaizoku',{at:[10.5,26.4],ry:0,cry:'船が…',w:()=>zf('oS'),talk:()=>['お、おれの 海が… なくなった…。','…じつは、船よいが ひどくてな。歩けるなら その ほうが いい！'],act:'join',bye:'おたからの においは のがさんぞ。…クンクン、この 床の 下に 何か あるな！'}),
 lost('mahou',{at:[17.8,12.8],ry:-.4,cry:'あわわ…',talk:()=>fl.g_mahou?['ありがとう！ あわを けす まほうの つもりが、ふえちゃって…。','おくの あわの かべも、わたしが… ごめんなさい！']:['まほうを まちがえて、あわだらけ〜！'],act:()=>fl.g_mahou?'join':null,bye:'こんどこそ、あわを けして みせるよ。…たぶん！'}),
 {k:'en',id:'g_mahou',at:[16.4,12.8],g:['awa','kani','awa'],t:11,stay:1,once:'g_mahou'},
 // ---- 仕掛け
 {k:'gt',id:'oA',at:[10.5,42.5],hw:2.7,n:'水車の 門',fr:'ahiru',md:'suishaG',lh:3.6,lb:'水を かける',no:['水車が ついた 門だ。水が ないから 回らない。','水でっぽうの とくいな 子が いたら… 近くで「グワッ」って 声が するよ。'],ok:'くるくる… 門が 上がった！',wz:{s:'グワーッ！ 水でっぽう！',H:1.7,up:(q,t,P,o,dt,L)=>{q.b.rotation.x=-.12;if(t<L+.2&&Math.random()<dt*40)P.mizu.add({x:q.position.x,y:1,z:q.position.z-.4,s:.8,L:.34,vx:(o.x-q.position.x)*2.6,vz:(o.z-q.position.z)*2.2,vy:4.2,g:3});o.g.P.wa.rotation.z-=dt*Math.min(9,t*7)},se:()=>SE.water()}},
 {k:'gt',id:'oK',kd:'kagami',at:[7.9,40.25],n:'大きな かがみ',md:'kagamiO',lb:'見る',r:1.0,lh:3.4},
 {k:'gt',id:'oM',kd:'shabon',at:[2.5,37.2],n:'しゃぼん玉の 台',md:'shabonD',lb:'あそぶ',r:1.0,lh:2.9},
 {k:'gt',id:'oB',at:[10.5,32],hw:2.7,hd:.9,n:'あわの ポンプ',fr:'awahei',md:'awaBasi',lh:1.6,lb:'ふくらます',no:['あわの ポンプだ。おしても ブクッと 言うだけ。','あわ作りの 名人が いれば… 右の ほうで「われちゃう〜！」って 聞こえるよ。'],ok:'ぷくぷくぷく… あわの 橋が できた！',wz:{s:'大きく なあれ、ぷく〜〜っ！',H:1.0,up:(q,t,P)=>{q.b.scale.setScalar(1+.12*Math.abs(Math.sin(t*9)));if(Math.random()<.4)P.awaP.add({x:q.position.x+rnd(-.3,.3),y:1,z:q.position.z-.3,s:rnd(.4,1),L:.8,vz:-3,vy:.8})},se:()=>SE.bub()}},
 {k:'gt',id:'oS',at:[14.4,29.2],n:'せんの くさり',fr:'jishaku',md:'kusariG',r:.8,lh:2.4,lb:'引く',no:['大きな てつの くさりが、お湯の 中へ のびて いる。','ううーん… 重すぎて びくとも しない。てつに くっつく 子が いたら 引けるかも。'],wz:{s:'ピタッ！ ぐい〜〜ん！',H:1.5,up:(q,t)=>{q.b.rotation.x=-.3*clamp(t*2);q.b.position.x=.04*Math.sin(t*50)},se:()=>SE.quake()},af:()=>nuku()},
 ...[[4.6,27.3],[16.2,25.8],[9.4,25.6]].map(([x,z],i)=>({k:'gt',id:'oX'+i,at:[x,z],n:'あやしい 床',fr:'kaizoku',md:'batsuX',r:0,lh:1.0,lb:'ほる',when:()=>zf('oS')&&has('kaizoku'),tk:horuT,wz:{s:'ここだ！ ザック ザック！',H:1.3,up:(q,t,P,o)=>{q.b.rotation.x=.5*Math.abs(Math.sin(t*8));if(Math.random()<.5)P.moku.add({x:o.x+rnd(-.5,.5),y:.3,z:o.z,s:.6,L:.5,vy:1.6,vx:rnd(-1,1)})},se:()=>SE.punch(0)},af:horuA})),
 {k:'gt',id:'oG',kd:'barubu',at:[4.5,22.5],hw:2.7,n:'丸い とびら',md:'barubuG',lh:3.2,lb:'あける'},
 {k:'gt',id:'oV',kd:'tomeru',at:[2.6,14.4],n:'ふん水の バルブ',md:'barubuV',r:.7,lh:2.2,lb:'回す'},
 {k:'gt',id:'oF',at:[10.5,6.5],hw:2.7,n:'あわの かべ',fr:'mahou',md:'awaKabe',lh:3,lb:'まほう',no:['もこもこの あわが、道を ぎっしり ふさいで いる。さわっても ふえるだけ！','まほうの あわだ。まほうで できた 物は、まほうでしか きえない。'],ok:'ポンッ！ あわが ぜんぶ きえた！',wz:{s:'あわよ きえろ〜、ちちんぷい！',H:1.5,up:(q,t,P,o,dt,L)=>{q.b.position.y=.5*Math.sin(clamp(t/L)*PI);q.b.rotation.y=t*7;if(Math.random()<dt*50){const a=t*9+rnd(0,1);P.kira.add({x:q.position.x+Math.cos(a)*1.1,y:rnd(.5,1.9),z:q.position.z+Math.sin(a)*.8,s:.9,L:.6,face:1,vr:4})}},se:()=>SE.rare(1)}},
 {k:'gt',id:'oI',at:[18.5,41.5],hw:2.7,n:'大きな 石けん',nin:10,md:'sekkenB',lh:2.6,ok:'つるーん！ 石けんが すべって、入口への 近道が できた！',gya:o=>W3.pz>o.z,gyaL:['大きな 石けんだ。…こっちからは つるつる すべって おせない。','むこうがわからなら、みんなで おせそう。']},
 {k:'gt',id:'oN',at:[5.5,8.5],n:'かべ',md:'kakuO',kd:'kaku',lb:'しらべる',ok:'かべの むこうに 部屋が あった！'},
 {k:'gt',id:'oQ',at:[17.5,24.5],n:'かべ',md:'kakuO',kd:'kaku',lb:'しらべる',ok:'かべの むこうに 小部屋が あった！'},
 {k:'gt',id:'oO',at:[15.5,8.5],hd:.9,n:'ふろおけの 山',nin:14,md:'okeY',lh:2.9,ok:'ガラガラガラ〜！ ひみつの 部屋が あいた！'},
 // ---- 宝箱
 {k:'box',id:'ob1',at:[18.9,43.7],g:{co:120,m:{m1:4}}},{k:'box',id:'ob2',at:[3.5,45.5],g:{get du(){return ahiC()?'ame':'k_cap'},get n(){return ahiC()?3:1}},gold:1},{k:'box',id:'ob3',at:[2.5,39.7],g:{wp:'w5'},gold:1,when:()=>zf('oM')},
 {k:'box',id:'ob4',at:[1.8,35.4],g:{m:{m1:6,m2:3}}},{k:'box',id:'ob5',at:[18.6,37.0],g:{du:'hanabi',n:2}},{k:'box',id:'ob6',at:[18.9,23.8],g:{co:200,m:{m2:4,m3:1}},gold:1},{k:'box',id:'ob7',at:[1.9,25.8],g:{du:'medal',n:1},gold:1,when:()=>zf('oS')},{k:'box',id:'ob8',at:[18.9,28.2],g:{du:'ramune',n:2},when:()=>zf('oS')},
 {k:'box',id:'ob9',at:[14.6,23.6],g:{ar:'a5'},gold:1},{k:'box',id:'ob10',at:[2.6,21.4],g:{du:'cookie',n:1}},{k:'box',id:'ob11',at:[18.5,19.5],g:{wp:'w20'},gold:1},{k:'box',id:'ob12',at:[1.9,12.6],g:{m:{m1:6,m2:4}}},
 {k:'box',id:'ob13',at:[1.8,7.8],g:{co:300,m:{m2:5,m3:2}},gold:1},{k:'box',id:'ob14',at:[18.9,7.7],g:{m:{m1:8,m2:8,m3:3}},gold:1},{k:'box',id:'ob15',at:[17.0,9.9],g:{du:'melon',n:2}},
 {k:'box',id:'ob16',at:[6.6,2.5],g:{du:'hanabi',n:2}},{k:'box',id:'ob17',at:[14.4,2.5],g:{co:240,m:{m1:8,m2:5}}},{k:'box',id:'ob18',at:[10.5,1.9],g:{co:300,m:{m2:5,m3:3}},gold:1,when:()=>fl.c_ofuro},
 // ---- てき
 {k:'en',id:'o_1',at:[16.8,47.0],g:['ahi','ahi'],t:7},{k:'en',id:'o_2',at:[17.6,43.9],g:['awa'],t:7},{k:'en',id:'o_3',at:[6.0,34.0],g:['awa','awa','ahi'],t:8},{k:'en',id:'o_4',at:[10.4,34.4],g:['toge','ahi'],t:8},{k:'en',id:'o_5',at:[3.0,36.0],g:['kani'],t:8},
 {k:'en',id:'o_6',at:[17.6,38.8],g:['ahi','ahi','ahi','ahi'],t:9},{k:'en',id:'o_7',at:[7.4,29.9],g:['kani','ahi'],t:9},{k:'en',id:'o_8',at:[17.8,29.9],g:['toge','awa'],t:9},{k:'en',id:'o_9',at:[6.8,26.8],g:['awa','awa','awa'],t:9,when:()=>zf('oS')},{k:'en',id:'o_10',at:[13.6,27.4],g:['toge','kani'],t:10,when:()=>zf('oS')},
 {k:'en',id:'o_11',at:[9.4,23.8],g:['kani','awa'],t:10},{k:'en',id:'o_12',at:[13.0,24.0],g:['kani'],t:10,oya:1,stay:1,once:'g_oya3'},{k:'en',id:'o_13',at:[6.2,13.0],g:['kani','ahi','ahi'],t:10},{k:'en',id:'o_14',at:[11.0,13.2],g:['toge','toge','toge'],t:11},{k:'en',id:'o_15',at:[10.5,9.4],g:['kani','kani'],t:11},{k:'en',id:'o_16',at:[17.6,8.6],g:['toge'],t:13,oya:1,stay:1,once:'g_oya4'},
 {k:'en',id:'boss',at:[10.5,2.6],g:['sentaku'],t:12,stay:1,once:'c_ofuro',big:1,h:3.7}]);
const ahiC=()=>has('ahiru')||S.du.k_cap>0||fl.ob2&&S.ds.k_cap;
// ---------- ひらいた すがた
Object.assign(NPOSE,{
oA(o,u){o.g.P.to.position.y=2.0*sm01(u);o.g.P.to.scale.y=1-.45*sm01(u)},
oB(o,u){for(let i=0;i<12;i++){const p=o.g.P['a'+i],q=eB(clamp(u*2.2-(i/3|0)*.34));p.scale.setScalar(Math.max(.01,q));p.visible=q>.02}},
oS(o,u){const k=o.g.P.kus;k.position.z=.9*sm01(u);k.position.y=1.7+.3*sm01(u)},
oX0:(o,u)=>horuP(o,u),oX1:(o,u)=>horuP(o,u),oX2:(o,u)=>horuP(o,u),
oG(o,u){const P=o.g.P,h=!!zf('oH')&&u>0;P.wa.visible=h;P.wa.rotation.z=-u*14;const q=sm01((u-.35)/.65);P.hL.position.x=-2.45*q;P.hR.position.x=2.45*q;P.ana.visible=u<.4;if(u>=.4)P.wa.visible=false},
oF(o,u){for(let i=0;i<6;i++){const p=o.g.P['p'+i],q=clamp(u*2-Math.abs(i-2.5)*.18);p.scale.setScalar(Math.max(.01,q<.35?1+q*.7:(1-q)*1.9));p.position.y=q*1.4}o.g.P.kao.scale.setScalar(Math.max(.01,1-u*2.5));o.g.visible=u<1},
oI(o,u){o.g.b.position.z=9.5*u*u;o.g.b.rotation.y=.12*Math.sin(u*9);o.g.b.position.y=u>.86?-(u-.86)*14:0;o.g.visible=u<1},
oO(o,u){o.g.b.position.x=3.4*u;o.g.b.rotation.z=-1.5*u;o.g.b.position.y=.8*Math.sin(u*PI);o.g.b.scale.setScalar(Math.max(.01,1-u*u));o.g.visible=u<1},
oK(o,u){o.g.P.kumo.visible=u<.5},
oV(o,u){o.g.P.wa.rotation.y=u*11},
oM(o,u){o.g.P.wa.scale.setScalar(1+.1*u)}
});
const horuP=(o,u)=>{o.g.P.x.visible=u<.5;o.g.P.ana.visible=u>=.5};
// ---------- お湯を ぬく
function nuku(){const go=()=>{remap();SE.ok();toast('お湯が ぬけた！ 下に おりられるよ')};mvGo('o1b',()=>{go();mode='map'})}
// ---------- 宝の におい：近づくと 見つかる
function horuT(o){if(o.open){o.hid=0;return}const d=Math.hypot(W3.px-o.x,W3.pz-o.z),h=d>2.0;if(o.hid&&!h){SE.gold();for(let i=0;i<10;i++)W3.sc.pools.kira.add({x:o.x+rnd(-.8,.8),y:rnd(.2,1.2),z:o.z+rnd(-.5,.5),s:.9,L:.8,vy:1.2,face:1,vr:4})}o.hid=h?1:0;o.g.visible=!h}
const horuN=()=>[0,1,2].filter(i=>zf('oX'+i)).length;
function horuA(o){const n=horuN();SE.rare(1);if(n>2){fl.z_oH=1;save();talk('かいぞく兵',['かけらが 3つ、カチッと くっついた！','まわす ハンドルだ。左上の 丸い とびらに ぴったりだぞ！'],faceOf('kaizoku'),()=>{mode='map';refresh()})}else{toast('ハンドルの かけら '+n+'／3');nzNext()}}
// 画面：かいぞくの 鼻
function nioi(){if(!zf('oS')||zf('oH')||!has('kaizoku')||W3.pz<49||W3.pz>58.6||mode!=='map')return;let d=99;for(let i=0;i<3;i++){const o=ents('oX'+i);if(o&&!o.open)d=Math.min(d,Math.hypot(W3.px-o.x,W3.pz-o.z))}if(d>90)return;const p=W3.me.position,[a,b]=W3.scr(p.x+.4,2.3,p.z),i=d<2?0:d<4.6?1:d<8.5?2:3;bubble(['ここだ！！','すごく 近いぞ！','クン… におうぞ','クンクン… 遠いな'][i],a,b,1,i<2?1+.05*Math.sin(TT*12):1);const x=a-86,y=b-22;g.beginPath();g.arc(x,y,20,0,7);g.fillStyle='#fff8d8';g.fill();g.save();g.beginPath();g.arc(x,y,18,0,7);g.clip();g.drawImage(frTh('kaizoku'),x-20,y-18,40,40);g.restore();g.beginPath();g.arc(x,y,20,0,7);g.lineWidth=3;g.strokeStyle='#ffb01f';g.stroke()}
// ---------- もどされる：すきな 所へ とんで もどる
function modosu(x,z,w,ry=PI,T=1.25){const x0=W3.px,z0=W3.pz;W3.tx={s:w,t:0,L:.9};W3.sl=null;nzPlay(T,(t,dt)=>{const u=clamp(t/(T-.1));W3.px=lerp(x0,x,sm01(u));W3.pz=lerp(z0,z,sm01(u));W3.me.position.set(W3.px,Math.sin(u*PI)*3.2,W3.pz);W3.me.b.rotation.x=-u*TAU;W3.ry=ry},[[T-.12,()=>SE.drop()]],()=>{W3.px=x;W3.pz=z;W3.trail=W3.trail.map((_,i)=>[x-Math.sin(ry)*i*.03,z-Math.cos(ry)*i*.03,ry]);W3.safe=1.2})}
// ---------- 光る タイルの 道（列 7〜13、行 36〜39）
const PTH1=[[8,39],[8,38],[9,38],[10,38],[11,38],[12,38],[12,37],[12,36],[11,36],[10,36]],pthOk=(c,r)=>PTH1.some(p=>p[0]===c&&p[1]===r);
function pthT(dt){if(zf('oP')){if(W3.pz>72&&W3.pz<80&&W3.px>14&&W3.px<28&&Math.random()<dt*3)pthK(pick(PTH1),.5);return}const c=Math.floor(W3.px/2),r=Math.floor(W3.pz/2);const N=W3.pth||(W3.pth={f:0});
 if((N.f>1||N.k>TT)&&W3.pz>70&&W3.pz<86&&Math.random()<dt*16)pthK(pick(PTH1),.9);
 if(cellAt(M,W3.px,W3.pz)==='q'){const ax=W3.px-c*2,az=W3.pz-r*2;if(!pthOk(c,r)&&ax>.3&&ax<1.7&&az>.3&&az<1.7&&mode==='map'){N.f++;SE.no();SE.water();for(let i=0;i<14;i++)W3.sc.pools.mizu.add({x:W3.px+rnd(-.5,.5),y:.2,z:W3.pz+rnd(-.5,.5),s:rnd(.6,1.2),L:.7,vx:rnd(-2,2),vz:rnd(-2,2),vy:rnd(3,6),g:10});modosu(21,82.2,'ボチャン！');if(N.f===2)toast('正しい タイルが キラキラ 光って いるよ');else if(N.f===1&&!zf('oK'))toast('かがみを ふいたら 道が わかるかも');return}
  if(pthOk(c,r)&&N.c!==c+r*30){N.c=c+r*30;SE.star(PTH1.findIndex(p=>p[0]===c&&p[1]===r)%5);for(let i=0;i<5;i++)pthK([c,r],.7)}}
 else if(r===35&&c>5&&c<15&&N.c){N.c=0;fl.z_oP=1;save();SE.gold();W3.tx={s:'わたれた！',t:0,L:1.3};toast('タイルが ぜんぶ 光った。もう 落ちないよ')}}
const pthK=([c,r],s)=>W3.sc.pools.kira.add({x:c*2+rnd(.3,1.7),y:.25,z:r*2+rnd(.3,1.7),s,L:.9,vy:.9,face:1,vr:3});
// ---------- ふん水（列 2〜8、行 16〜20）
const FNP=()=>2.7+.35*Math.min(4,W3.hit|0),fnS=(c,r)=>{const T=FNP(),p=((TT/T+((c+2*r)%3)/3)%1)*T;return p<.8?[1,p/.8]:p<1.55?[2,(p-.8)/.75]:[0,0]};
function fnT(dt){const on=!zf('oV'),k=W3.fn;if(!k||k.grp!==W3.grp){const mk=(g,m)=>{const q=new THREE.InstancedMesh(g,m,35);q.frustumCulled=false;W3.grp.add(q);return q};W3.fn={grp:W3.grp,a:mk(geo('d_funsui',DECO.funsui),MAT.fn||(MAT.fn=toyMat(false,{transparent:true,opacity:.86,depthWrite:false},1)))}}
 const a=W3.fn.a;let n=0;const nr=Math.abs(W3.pz-37)<20;if(on&&nr)for(let r=16;r<21;r++)for(let c=2;c<9;c++){const[s,u]=fnS(c,r),x=c*2+1,z=r*2+1;if(s===1&&Math.random()<dt*13)W3.sc.pools.awaP.add({x:x+rnd(-.35,.35),y:.15,z:z+rnd(-.35,.35),s:rnd(.35,.7),L:.4,vy:1.3});
  if(s===2){const h=u<.18?u/.18:u>.8?(1-u)/.2:1;_o.position.set(x,0,z);_o.rotation.set(0,TT*5+c,0);_o.scale.set(1.5,Math.max(.02,h*(1+.06*Math.sin(TT*22+c))),1.5);_o.updateMatrix();a.setMatrixAt(n++,_o.matrix);if(u<.1&&Math.random()<dt*30)W3.sc.pools.mizu.add({x,y:2.2,z,s:.8,L:.6,vx:rnd(-1.5,1.5),vz:rnd(-1.5,1.5),vy:2,g:8});
   if(u>.1&&u<.85&&mode==='map'&&W3.safe<=0&&Math.hypot(W3.px-x,W3.pz-z)<1.06){W3.hit=(W3.hit|0)+1;SE.wash();if(W3.hit===3)toast('ふき出す 前に ブクブク いうよ。となりへ にげよう');modosu(9.8,43.2,'ぷしゃ〜〜！');a.count=0;return}
   if(Math.abs(W3.px-x)<6&&u<.12&&gate('fnn',240))SE.water()}}
 a.count=n;a.visible=n>0;if(n)a.instanceMatrix.needsUpdate=true}
// ---------- すべる 床
const tei=()=>{let dx=stick.on?stick.dx:0,dz=stick.on?stick.dy:0;if(keys.ArrowLeft||keys.a)dx=-1;if(keys.ArrowRight||keys.d)dx=1;if(keys.ArrowUp||keys.w)dz=-1;if(keys.ArrowDown||keys.s)dz=1;return[dx,dz,Math.hypot(dx,dz)]};
const slB=(c,r)=>SOLID.includes((M.rows[r]||'')[c]||'#')||W3.ents.some(o=>o.k==='box'&&Math.floor(o.x/2)===c&&Math.floor(o.z/2)===r);
// ここから 宝箱の となりまでの いちばん 早い 道（ヒント）
function slH(c,r){const Z=r>40?['ob2',3,45]:['ob11',18,19],K=(a,b)=>a+b*50,o=!!fl[Z[0]],p=new Map([[K(c,r),null]]),q=[[c,r]];while(q.length){const[a,b]=q.shift();if(!o&&Math.abs(a-Z[1])+Math.abs(b-Z[2])===1){let k=K(a,b),l=null;while(p.get(k)){l=p.get(k)[1];k=p.get(k)[0]}return l}for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=a,z=b;while(!slB(x+dx,z+dz)){x+=dx;z+=dz;if(M.rows[z][x]!=='z')break}if(o&&M.rows[z][x]!=='z'){let k=K(a,b),l=[dx,dz];while(p.get(k)){l=p.get(k)[1];k=p.get(k)[0]}return l}if((x!==a||z!==b)&&!p.has(K(x,z))&&M.rows[z][x]==='z'){p.set(K(x,z),[K(a,b),[dx,dz]]);q.push([x,z])}}}return null}
function suberu(dt){const s=W3.sl,c=Math.floor(W3.px/2),r=Math.floor(W3.pz/2),z=cellAt(M,W3.px,W3.pz)==='z',me=W3.me,X=c*2+1,Z=r*2+1;if(!s&&!z){if(W3.sn&&!(W3.px<17&&W3.pz>84)&&!(W3.px>23.5&&W3.pz>30&&W3.pz<46))W3.sn=0;return 0}const[dx,dz,l]=tei();
 if(!s){W3.px=lerp(W3.px,X,Math.min(1,dt*14));W3.pz=lerp(W3.pz,Z,Math.min(1,dt*14));if(l>.3){const h=Math.abs(dx)>Math.abs(dz),a=h?Math.sign(dx):0,b=h?0:Math.sign(dz);W3.ry=Math.atan2(a,b);if(!slB(c+a,r+b)){W3.sl={a,b,t:0};W3.sn=(W3.sn|0)+1;SE.bub();if(W3.sn===1)toast('つる〜っ！ 上下左右に すべるよ');if(W3.sn===24)toast('光る 矢じるしが ヒントだよ')}else if(gate('slb',420))SE.wob()}me.b.rotation.set(0,0,0);me.b.position.y=0;W3.mv=0}
 else{s.t+=dt;const v=Math.min(11.5,5+s.t*26)*dt;let x=W3.px+s.a*v,y=W3.pz+s.b*v;const pass=s.a?(x-X)*s.a>=0:(y-Z)*s.b>=0;if(z&&pass&&slB(c+s.a,r+s.b)){x=X;y=Z;W3.sl=null;SE.drop();for(let i=0;i<6;i++)W3.sc.pools.awaP.add({x:x+s.a*.7+rnd(-.3,.3),y:.3,z:y+s.b*.7+rnd(-.3,.3),s:rnd(.4,.8),L:.5,vy:1.4,vx:-s.a*2,vz:-s.b*2})}else if(!z&&(s.a?Math.abs(x-X)<.55||(x-X)*s.a>0:Math.abs(y-Z)<.55||(y-Z)*s.b>0))W3.sl=null;W3.px=s.a?x:lerp(W3.px,X,Math.min(1,dt*16));W3.pz=s.b?y:lerp(W3.pz,Z,Math.min(1,dt*16));me.b.rotation.x=-.22;me.b.rotation.z=.12*Math.sin(TT*16);me.b.position.y=.03;W3.mv=.25;if(Math.random()<dt*34)W3.sc.pools.awaP.add({x:W3.px-s.a*.4+rnd(-.3,.3),y:.15,z:W3.pz-s.b*.4+rnd(-.2,.2),s:rnd(.3,.65),L:.55,vy:.7})}
 const t=W3.trail[0];if(Math.hypot(W3.px-t[0],W3.pz-t[1])>.09){W3.trail.unshift([W3.px,W3.pz,W3.ry]);if(W3.trail.length>260)W3.trail.pop()}me.position.set(W3.px,0,W3.pz);me.rotation.y=turn(me.rotation.y,W3.ry,dt*16);return 1}
Object.assign(MAPS.ofuro,{walk:suberu,tick(dt){pthT(dt);fnT(dt)},ui(){nioi();
 if((W3.sn|0)>=24&&!W3.sl&&mode==='map'&&cellAt(M,W3.px,W3.pz)==='z'){const r=Math.floor(W3.pz/2);{const h=slH(Math.floor(W3.px/2),r);if(h){const[a,b]=W3.scr(W3.px+h[0]*1.7,.3,W3.pz+h[1]*1.7),q=1+.15*Math.sin(TT*8);g.save();g.translate(a,b);g.rotate(Math.atan2(h[1],h[0]));g.scale(q,q);g.beginPath();g.moveTo(20,0);g.lineTo(-6,-17);g.lineTo(-6,-7);g.lineTo(-20,-7);g.lineTo(-20,7);g.lineTo(-6,7);g.lineTo(-6,17);g.closePath();g.fillStyle='#ffe45a';g.fill();g.lineWidth=3;g.strokeStyle='#c8501e';g.stroke();g.restore()}}}}});
// ---------- しらべた 時
Object.assign(NKD,{
kagami(o){if(zf('oP'))return talk(o.e.n,['ピカピカの かがみだ。みんなの にこにこ顔が うつって いる。'],null,()=>{mode='map'});miniGo('fuku',ok=>{if(ok){fl.z_oK=1;npose(o,1);save();(W3.pth||(W3.pth={f:0})).k=0;toast('道を おぼえて わたろう。わすれたら また 見に 来てね')}})},
barubu(o){if(!zf('oH'))return talk(o.e.n,['重い 丸い とびらだ。まん中に、ハンドルを つける あなが ある。',zf('oS')?has('kaizoku')?'ハンドルの かけらは、お湯の ぬけた 床の どこか… あと '+(3-horuN())+'つ。':'ハンドルは どこへ 行ったんだろう。お湯の ぬけた 所に だれか いるよ。':'ハンドルは 見当たらない。'],null,()=>{mode='map'});
 nzPlay(2.5,(t,dt)=>{npose(o,clamp((t-.5)/1.8)||.001)},[[0,()=>SE.drop()],[.3,()=>SE.knob()],[.9,()=>SE.knob()],[1.2,()=>{SE.quake();nzPuff(o,24)}],[2.2,()=>SE.gold()]],()=>{nzOpen(o);toast('ゴゴゴ… 丸い とびらが ひらいた！');nzNext()})},
tomeru(o){nzPlay(1.8,(t)=>npose(o,clamp(t/1.2)),[[0,()=>SE.knob()],[.7,()=>SE.knob()],[1.3,()=>SE.gold()]],()=>{nzOpen(o);W3.hit=0;W3.tx={s:'ピタッ！',t:0,L:1.1};toast('ふん水が 止まった。もう 安全だよ');nzNext()})},
shabon(o){miniGo('shabon',ok=>{if(ok){nzOpen(o);nzNext();toast('しゃぼん玉の 中から 宝箱が 出て きた！')}})}
});
// ---------- ミニゲーム：くもった かがみを ふく
function fukuMk(){const m=MN;mnSc((M0,g0)=>{for(let i=-9;i<9;i++)for(let j=-9;j<7;j++)g0.add(new THREE.PlaneGeometry(.97,.97).rotateX(-PI/2),(i+j)&1?'#d9f2fa':'#c8eaf6',{x:i+.5,z:j+.5});for(let i=-6;i<7;i++)for(let j=0;j<6;j++)M0.add(G.rb(.96,.96,.3,.06,1),(i+j)&1?'#ffffff':'#d4eefa',{x:i,y:j+.5,z:-3.2});for(const[d,x,z,s]of[['shampoo',-3.4,-1.6,.9],['oke',3.5,-1.4,.8],['sponge',-3.6,1.4,.7]])DECO[d](sub(M0,x,z,s,0))});
 m.me=mnFr(m.sc.g,'kuma',0);m.me.position.set(-.85,0,1.1);m.me.rotation.y=PI-.4;m.fr=S.fr.slice(-3).map((k,i)=>{const o=mnFr(m.sc.g,k,i);o.position.set([.75,1.7,-1.9][i],0,[1.0,.2,.1][i]);o.rotation.y=PI+(i===2?-.4:.4);return o});m.st=zf('oK')?'miru':'fuku';m.p=0;m.cel=new Set();m.a=0;m.dr=fukuDr;if(m.st==='fuku')mnSay('ゆびで ゴシゴシ！',1.3)}
const FKW=16,FKH=14;
const fukuR=()=>{const W=W3.W,w=Math.min(340,W-50),h=w*.92;return[(W-w)/2,ST+128,w,h]};
function fukuFog(w,h){const c=document.createElement('canvas');c.width=Math.round(w*2);c.height=Math.round(h*2);const q=c.getContext('2d');q.scale(2,2);const G2=q.createLinearGradient(0,0,0,h);G2.addColorStop(0,'#f2f7f9');G2.addColorStop(1,'#d3e0e6');q.fillStyle=G2;q.fillRect(0,0,w,h);const rn=mkRng(5);for(let i=0;i<70;i++){q.beginPath();q.arc(rn()*w,rn()*h,2+rn()*7,0,7);q.fillStyle='rgba(255,255,255,'+(.25+rn()*.4)+')';q.fill()}for(let i=0;i<9;i++){const x=rn()*w,y=rn()*h*.6,l=20+rn()*60;q.fillStyle='rgba(180,205,216,.5)';q.beginPath();q.arc(x,y+l,3.4,0,7);q.fill();q.fillRect(x-1.2,y,2.4,l)}return[c,q]}
function fukuDr(x,y,mv){const m=MN;if(m.st!=='fuku'||m.out)return;const[X,Y,w,h]=fukuR();if(!m.fg)return;const q=m.fg[1],a=x-X,b=y-Y,l=mv&&m.l?m.l:[a,b];q.globalCompositeOperation='destination-out';q.lineCap='round';q.lineWidth=52;q.strokeStyle='#000';q.beginPath();q.moveTo(l[0],l[1]);q.lineTo(a+.1,b);q.stroke();q.globalCompositeOperation='source-over';const n=Math.max(1,Math.ceil(Math.hypot(a-l[0],b-l[1])/9));for(let i=0;i<=n;i++){const cx=lerp(l[0],a,i/n),cy=lerp(l[1],b,i/n);for(let j=0;j<FKW;j++)for(let k=0;k<FKH;k++)if(Math.hypot((j+.5)*w/FKW-cx,(k+.5)*h/FKH-cy)<27)m.cel.add(j+k*FKW)}m.l=[a,b];m.p=m.cel.size/(FKW*FKH);m.wp=.2;if(gate('wsy',150))SE.wsy();if(m.p>.8){m.st='miru';m.a=0;m.t2=0;SE.gold();mnSay('ピカーン！',1)}}
function fukuUp(dt){const m=MN,w=m.t;hop(m.me,w*(m.st==='fuku'&&m.wp>0?14:6),m.wp>0?.7:.25,1);m.wp=Math.max(0,(m.wp||0)-dt);m.fr.forEach((o,i)=>hop(o,w*6+o.ph,m.st==='miru'?.8:.3,1));if(m.st==='miru')m.a+=dt;if(Math.random()<dt*3)m.P.moku.add({x:rnd(-3,3),y:.4,z:rnd(-2,1),s:rnd(.5,.9),L:1.6,vy:.6,gr:.8});sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,3.4,12.5,0,2.7,-.6,36])}
function fukuUi(W,H){const m=MN,[X,Y,w,h]=fukuR();rr(X-14,Y-14,w+28,h+28,34);g.fillStyle='#fff0c8';g.fill();g.lineWidth=5;g.strokeStyle='#e8a83a';g.stroke();g.save();rr(X,Y,w,h,24);g.clip();const G2=g.createLinearGradient(0,Y,0,Y+h);G2.addColorStop(0,'#a8e4fb');G2.addColorStop(1,'#6fc4e8');g.fillStyle=G2;g.fillRect(X,Y,w,h);
 // 道の 絵：下から 上へ
 const s=Math.min((w-30)/7,(h-96)/4),x0=X+(w-s*7)/2,y0=Y+(h-s*4)/2+2,fin=m.st==='miru',n=PTH1.length,t=fin?m.a*3.2:0;tx('むこう岸',X+w/2,y0-13,14,'#245a78',{a:'center'});for(let r=0;r<4;r++)for(let c=0;c<7;c++){rr(x0+c*s+2,y0+r*s+2,s-4,s-4,7);g.fillStyle='rgba(255,255,255,.35)';g.fill()}PTH1.forEach(([c,r],i)=>{const on=!fin||t>i,x=x0+(c-7)*s,y=y0+(r-36)*s;if(!on)return;rr(x+2,y+2,s-4,s-4,7);const u=fin?clamp(1-(t-i)/2):0;g.fillStyle='#ffe45a';g.fill();g.lineWidth=2+u*3;g.strokeStyle='#e08a1a';g.stroke();tx(''+(i+1),x+s/2,y+s/2+6.5,18,'#a5420a',{a:'center'})});{const y=y0+4*s+26;tx('ここから',x0+(PTH1[0][0]-7+.5)*s,y,15,'#a5420a',{a:'center'})}
 if(m.st==='fuku'){if(!m.fg||m.fgw!==w){m.fg=fukuFog(w,h);m.fgw=w}g.drawImage(m.fg[0],X,Y,w,h)}else{g.globalAlpha=Math.max(0,.6-m.a);g.fillStyle='#fff';g.fillRect(X,Y,w,h);g.globalAlpha=1}g.restore();
 if(m.st==='fuku'){mnHead('ゴシゴシ '+Math.round(clamp(m.p/.8)*100)+'％',W);bar(X,Y+h+30,w,16,clamp(m.p/.8),'#5ab7f0');if(m.p<.03){const q=(TT*.8)%1;tx('ゆびで なぞって ふこう',W/2,Y+h+76,19,'#fff',{a:'center',o:'rgba(20,60,90,.9)',w:6});g.beginPath();g.arc(X+w*(.25+.5*q),Y+h*.5+30*Math.sin(q*9),20,0,7);g.fillStyle='rgba(255,255,255,.75)';g.fill();g.lineWidth=3;g.strokeStyle='#5ab7f0';g.stroke()}}
 else{mnHead('正しい 道',W);if(m.a>n/3.2)btn(W/2-100,Y+h+34,200,54,'おぼえた！',()=>{SE.ok();miniEnd(1)},{c:'r',z:20})}}
// ---------- ミニゲーム：しゃぼん玉わり
const SBN=14,SBC=[['あか','#ff6a7a','#ffd0d8'],['あお','#4a9af0','#cfe6ff'],['きいろ','#f5b81a','#fff0b8'],['みどり','#4cba62','#d0f5d6']];
function sbMk(){const m=MN;mnSc((M0,g0)=>{for(let i=-9;i<9;i++)for(let j=-9;j<8;j++)g0.add(new THREE.PlaneGeometry(.97,.97).rotateX(-PI/2),(i+j)&1?'#d9f2fa':'#c8eaf6',{x:i+.5,z:j+.5});M0.add(G.rb(8.4,2.2,3.2,.6,3),'#ffffff',{y:1,z:-2.6}).add(G.rb(7.6,.2,2.5,.4,2),'#7ad4f5',{y:2.06,z:-2.6,e:.2});awaT(M0,[...Array(16)].map((_,i)=>[-3.4+i*.45,2.2+.1*(i%3),-2.2-(i%4)*.35,.34+.1*(i%3),['#ffffff','#ffe8f4','#e4f6ff'][i%3]]));for(const[d,x,z,s]of[['shampoo',-4.6,-1,1],['jaguchi',2.6,-4.4,1.1],['oke',4.4,.2,.8]])DECO[d](sub(M0,x,z,s,0))});
 m.me=mnFr(m.sc.g,'kuma',0);m.me.position.set(0,0,1.7);m.fr=S.fr.slice(-6).map((k,i)=>{const o=mnFr(m.sc.g,k,i);o.position.set((i%2?1:-1)*(1.3+(i>>1)*1.05),0,1.3-(i>>1)*.5);return o});sbRe();mnSay('言われた 色を わろう！',1.5)}
function sbRe(){const m=MN;m.st='go';m.L=[];m.n=0;m.T=34;m.w=.2;m.cc=0;m.c=0;m.ch=0;m.ps=[]}
const sbK=()=>MN.f>1?3:4;
function sbTap(b){const m=MN;if(m.st!=='go'||b.d)return;b.d=.001;if(b.c===m.c){m.n++;m.cc++;SE.star(Math.min(6,m.cc%7));m.ps.push({x:b.x,y:b.y,t:0,s:m.cc>2?m.cc+'れんぞく！':'パチン！',c:'#ffe45a'});if(m.n%4===0){const o=m.c;while(m.c===o)m.c=Math.random()*sbK()|0;m.ch=.5;SE.up2()}if(m.n>=SBN){m.st='kati';m.w=1.9;SE.win();mnSay('ぜんぶ われた！',1.6);for(let i=0;i<26;i++)m.P[['kira','heart','awaP'][i%3]].add({x:rnd(-2.4,2.4),y:rnd(1,4),z:rnd(-1,1.6),s:rnd(.6,1.2),L:rnd(.8,1.5),vy:rnd(.3,1.8),face:1,vr:3})}}
 else{m.cc=0;m.n=Math.max(0,m.n-1);SE.no();m.ps.push({x:b.x,y:b.y,t:0,s:'ちがう 色！',c:'#ff9a8a'})}}
function sbUp(dt){const m=MN,W=W3.W,H=W3.H;m.ch=Math.max(0,m.ch-dt);for(const p of m.ps)p.t+=dt;m.ps=m.ps.filter(p=>p.t<.7);if(m.st==='go'){m.T-=dt;m.w-=dt;const n=m.L.filter(b=>!b.d).length;if(m.w<=0&&n<9){m.w=rnd(.34,.6);const t=m.L.some(b=>!b.d&&b.c===m.c&&b.y>ST+190),c=!t||Math.random()<.34?m.c:Math.random()*sbK()|0,r=rnd(34,42);m.L.push({x:rnd(48,W-48),y:H*.74,r,c,v:rnd(62,92)*(1-.1*Math.min(3,m.f)),w:rnd(0,6),t:0})}if(m.T<=0){m.st='mada';m.f++;SE.no()}}
 for(const b of m.L){b.t+=dt;if(b.d)b.d+=dt;else{b.y-=b.v*dt;b.x=clamp(b.x+Math.sin(TT*1.7+b.w)*18*dt,40,W-40)}}m.L=m.L.filter(b=>(b.d||0)<.22&&b.y>ST+118);if(m.st==='kati'){m.w-=dt;if(m.w<0)miniEnd(1)}
 hop(m.me,m.t*8,m.st==='kati'?1:.4,1);m.fr.forEach((o,i)=>hop(o,m.t*(m.st==='kati'?10:6)+o.ph,m.st==='kati'?1:.35,1));if(Math.random()<dt*5)m.P.awaP.add({x:rnd(-3.4,3.4),y:2.2,z:-2,s:rnd(.3,.8),L:1.6,vy:1});sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,4.6,13.5,0,2.9,-.4,36])}
function sbUi(W,H){const m=MN;mnHead('あと '+Math.max(0,SBN-m.n)+'こ',W);
 for(const b of m.L){const u=b.d?1+b.d*4:Math.min(1,b.t*4+.2),a=b.d?1-b.d/.22:1,r=b.r*u,[,c1,c2]=SBC[b.c];g.globalAlpha=a*.9;const q=g.createRadialGradient(b.x-r*.3,b.y-r*.35,r*.1,b.x,b.y,r);q.addColorStop(0,'#ffffff');q.addColorStop(.35,c2);q.addColorStop(1,c1);g.beginPath();g.arc(b.x,b.y,r,0,7);g.fillStyle=q;g.fill();g.lineWidth=2.5;g.strokeStyle='#fff';g.stroke();g.beginPath();g.arc(b.x-r*.35,b.y-r*.38,r*.17,0,7);g.fillStyle='#fff';g.fill();if(!b.d){g.fillStyle='rgba(40,20,30,.75)';for(const s of[-1,1]){g.beginPath();g.arc(b.x+s*r*.26,b.y+r*.05,r*.07,0,7);g.fill()}g.beginPath();g.arc(b.x,b.y+r*.14,r*.12,.2,PI-.2);g.lineWidth=2;g.strokeStyle='rgba(40,20,30,.75)';g.stroke()}g.globalAlpha=1}
 for(const p of m.ps){g.globalAlpha=Math.min(1,(.7-p.t)*4);tx(p.s,clamp(p.x,60,W-60),p.y-p.t*50,20,p.c,{a:'center',o:'#5a1f3a',w:6});g.globalAlpha=1}
 if(m.st==='go'){for(const b of m.L)if(!b.d)area(b.x-b.r-5,b.y-b.r-5,b.r*2+10,b.r*2+10,()=>sbTap(b));const[n,c1]=SBC[m.c],k=1+.35*m.ch,Y=ST+92;g.save();g.translate(W/2,Y);g.scale(k,k);rr(-98,-29,196,58,29);g.fillStyle='#fff';g.fill();g.lineWidth=5;g.strokeStyle=c1;g.stroke();g.beginPath();g.arc(-64,0,17,0,7);g.fillStyle=c1;g.fill();tx(n+'を わろう',14,8,20,c1==='#f5b81a'?'#b87a00':c1,{a:'center'});g.restore();bar(40,H-SB-44,W-80,12,clamp(m.T/34),m.T<8?'#ff6a4a':'#5ed07a')}
 if(m.st==='mada'){const Y=H*.36;panel(34,Y,W-68,170,24);tx('おしい！ '+m.n+'／'+SBN,W/2,Y+46,22,'#e0561c',{a:'center'});tx('つぎは ゆっくり とばすね',W/2,Y+76,14.5,BR,{a:'center',f:'b'});const f=()=>{SE.ok();sbRe()};btn(W/2-95,Y+100,190,50,'もう いちど！',f,{c:'r',z:19});HIT.main=f}}
Object.assign(MNK,{fuku:[fukuMk,fukuUp,fukuUi],shabon:[sbMk,sbUp,sbUi]});
// ---------- ムービー
{const dm=(k,s,x,y,z,ry=0)=>{const o=new THREE.Mesh(geo('d_'+k,DECO[k]),MAT.toy);o.castShadow=o.receiveShadow=true;o.scale.setScalar(s);o.position.set(x,y,z);o.rotation.y=ry;return o};
 const kiz=(E,dt,n,B,o)=>{if(Math.random()<dt*n)E.P[pick(o||['kira','hoshi','heart'])].add({x:rnd(B[0],B[1]),y:rnd(B[2],B[3]),z:rnd(B[4],B[5]),s:rnd(.14,.32),L:rnd(1,1.9),vy:-1,vx:rnd(-.4,.4),face:1,vr:rnd(-3,3)})};
 const yuge=(E,dt,n,B,s=1)=>{for(let i=0;i<2;i++)if(Math.random()<dt*n)E.P.moku.add({x:rnd(B[0],B[1]),y:rnd(B[2],B[3]),z:rnd(B[4],B[5]),s:s*rnd(.8,1.6),L:rnd(1.4,2.4),vy:rnd(.2,.7),vx:rnd(-.3,.3),gr:.7})};
 const chz=(F)=>{const f=fl;fl=F;const m={...MAPS.ofuro,sc:null,rows:null};buildMap(m);fl=f;const s=m.sc;for(const e of EV.ofuro)if(e.k==='gt'&&DECO[e.md]&&!e.when&&e.kd!=='kaku'&&!F['z_'+e.id]){const g=mkToy('gt_'+e.id,DECO[e.md]);g.position.set(e.at[0]*2,0,e.at[1]*2);if(e.id==='oB')for(let i=0;i<12;i++)g.P['a'+i].visible=false;if(e.id==='oG')g.P.wa.visible=false;s.add(g)}return s};
 BUTAI.ofu2=()=>chz({});BUTAI.ofu3=()=>chz({z_oS:1,z_oB:1,z_oA:1});
 const D6=['ken','rappa','tate','yumi','dora','nabe'],kaoA=(L,f)=>Object.fromEntries(L.map(k=>[k,f]));
 // 着いた 時
 EIGA.o1a=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(0,6),R=fl.c_ofuro;return{kao:{kuma:['n','h','o','k'],...kaoA(F,['h','o'])},cut:[
  {d:3,st:'ofu2',so:'op1',ld:['asa'],sun:[21,93,10],in(E){E.put('ku','kuma','n',21,96,PI);F.forEach((k,i)=>E.put(k,k,'h',21,97,PI))},up(E,t,u,dt){at(E.a.ku,21,97-t*1.3,PI);aruku(E.a.ku,t,10);F.forEach((k,i)=>{at(E.a[k],21+(i%2?.6:-.6),98.5+(i>>1)*.95-t*1.3,PI);aruku(E.a[k],t+i*.13,10)});yuge(E,dt,26,[16,26,.2,2.6,84,95],1.5)},cam:(t,u)=>mixA([23.2,1.0,86.6,21,1.1,95,32],[22.2,1.3,87.8,21,1.1,93.5,30],sm01(u)),fk:[[.35,1.7,'もくもくで/なんにも 見えない…','ku',1.7],...(F[0]?[[1.85,3,'あったか〜い',F[0],1.4]]:[])],sd:[[.35,()=>SE.voice(67)],[1.85,()=>SE.voice(74)]]},
  {d:5,st:'ofu2',sun:[21,72,22],in(E){E.put('ku','kuma','n',21,92,PI)},up(E,t,u,dt){aruku(E.a.ku,0);const k=1-seg(t,.4,2.2);if(k>.02)yuge(E,dt,60*k,[12,30,1,9,70,90],3);else yuge(E,dt,5,[6,36,.5,3,40,70],1.4)},cam:(t,u)=>mixA([21,3,98,21,2,86,38],[21,40,104,21,0,57,44],sm01(clamp((t-.6)/3.9))),tx:[[1.5,3.1,R?'おふろの 国は…':'ゆげの むこうは…'],[3.2,4.9,R?'前より ずっと 広く なって いました！':'大きな 大きな、おふろの 国！']],sd:[[1.7,()=>SE.up()]]},
  {d:3.6,st:'ofu2',sun:[21,46,20],in(E){},up(E,t,u,dt){yuge(E,dt,10,[4,38,.2,2,49,58],1.6);if(Math.random()<dt*14)E.P.awaP.add({x:rnd(4,38),y:rnd(.4,3),z:rnd(36,66),s:rnd(.5,1.4),L:2,vy:.8,vx:rnd(-.3,.3)})},cam:(t,u)=>mixA([8,12,76,16,0,56,40],[33,12,60,24,0,40,40],sm01(u)),tx:[[.2,3.5,R?'新しい 仕掛けも ぶくぶく ぶく…':'つるつるに、ぶくぶくに、ぷしゃー！']]},
  {d:3,st:'ofu2',tr:'pika',sun:[21,88,8],in(E){E.put('ku','kuma','h',21,88.6,.2);F.forEach((k,i)=>E.put(k,k,'h',21+[-1.3,1.3,-2.2,2.2,-.7,.7][i],87.2-(i>3?1:0),0))},up(E,t,u,dt){const k=E.a.ku;const q=seg(t,.15,.7);k.b.rotation.y=q*TAU*1.0;k.b.position.y+=.35*Math.sin(q*PI);if(t>1)tobu(k,t,1.15,.7,.5);if(t>2)tobu(k,t,2.1,.4,.4);F.forEach((q,i)=>tobu(E.a[q],t,1+i*.12,.5,.45));kiz(E,dt,20,[19,23,2.4,4,86,90],['kira','hoshi']);if(Math.random()<dt*16)E.P.awaP.add({x:rnd(18,24),y:.4,z:rnd(86,90),s:rnd(.4,1),L:1.6,vy:1.4})},cam:(t,u)=>mixA([21.8,1.0,94.8,21,1.15,88.6,30],[20.6,1.1,93.6,21,1.2,88.6,30],sm01(u)),fk:[[.1,1.05,'つる〜っ','ku',1.7],[1.15,3,'よーし、/ピカピカに いくぞ〜！','ku',1.8]],sd:[[.1,()=>SE.bub()],[1.15,()=>SE.voice(69)],[1.2,()=>SE.drum()],[2.1,()=>SE.drum()]]}
 ]}};
 // お湯が ぬける
 EIGA.o1b=()=>{const F=S.fr.filter(k=>k!=='jishaku'&&k!=='hajime').slice(-4),mz=(E,y)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(37.8,7.9).rotateX(-PI/2),mizuO||(mizuO=new THREE.MeshLambertMaterial({color:'#5cc4ee',transparent:true,opacity:.86,emissive:'#1a5a8a'})));m.position.set(21,y,54);return E.add(m)};return{kao:{kuma:['k','o','h'],jishaku:['k','h'],kaizoku:['n','o','t'],...kaoA(F,['k','h','o'])},cut:[
  {d:2.7,st:'ofu2',so:'op2',ld:['hiru'],sun:[28,58,9],in(E){E.put('ji','jishaku','k',28.4,60.4,PI);E.put('ku','kuma','k',28.4,62,PI);F.forEach((k,i)=>E.put(k,k,'k',28.4+(i%2?.7:-.7),63.3+(i>>1)*.9,PI))},up(E,t,u,dt){let i=0;for(const k in E.a){const a=E.a[k];a.b.rotation.x=.22*(.5+.5*Math.sin(t*7))*(t>.4?1:0);a.b.position.z=.16*(.5+.5*Math.sin(t*7))*(t>.4?1:0);kowai(a,t+i++)}},cam:(t,u)=>mixA([33.6,3.4,68,28,1.1,60.4,34],[32.4,2.6,66,28,1.1,60.4,32],sm01(u)),fk:[[.15,1.3,'せーのっ！','ku',1.7],[1.4,2.7,'ぐい〜〜ん！','ji',1.3]],sd:[[.15,()=>SE.voice(66)],[1.4,()=>SE.quake()],[1.9,()=>SE.quake()]]},
  {d:4.2,st:'ofu3',tr:'pika',sun:[21,54,18],yure:t=>t<.4?.08:0,in(E){E.w=mz(E,.72);E.b=E.add(dm('kobune',1.15,21,.7,53));E.put('ka','kaizoku','n',21,53,0)},up(E,t,u,dt){const q=sm01(clamp((t-.5)/3.4)),y=lerp(.72,-.2,q);E.w.position.y=y;const sp=t*2.4+q*7,R=2.6*(1-q);E.b.position.set(21+Math.cos(sp)*R,Math.max(.0,y-.02)+.06*Math.sin(t*5),54+Math.sin(sp)*R*.6);E.b.rotation.y=-sp;at(E.a.ka,E.b.position.x,E.b.position.z,-sp,E.b.position.y+.2);if(t>1.2)kaoF(E.a.ka,'o');for(let i=0;i<2;i++)if(Math.random()<dt*34){const a=rnd(0,TAU),r=rnd(.6,5)*(1-q*.6);E.P.awaP.add({x:21+Math.cos(a)*r,y:y+.15,z:54+Math.sin(a)*r*.6,s:rnd(.4,1),L:.8,vx:-Math.sin(a)*3,vz:Math.cos(a)*2})}},cam:(t,u)=>mixA([21,17,70,21,0,54,40],[22,9,65,21,.4,54,34],sm01(u)),tx:[[.5,3.9,'ゴゴゴゴ… お湯が、うずを まいて…']],fk:[[1.5,3.4,'うわわ、目が 回る〜','ka',1.4]],sd:[[0,()=>SE.boom(2)],[.4,()=>SE.wash()],[1.5,()=>SE.wash()],[2.6,()=>SE.wash()]]},
  {d:3.4,st:'ofu3',sun:[21,53,8],in(E){E.add(dm('kobune',1.15,21,-.12,52.6,.4));E.put('ka','kaizoku','o',20.6,52.8,.1).position.y=.1},up(E,t,u,dt){const a=E.a.ka;a.position.y=.1;if(t<.9)a.rotation.y=.1+Math.sin(t*7)*.7;if(t>1)kaoF(a,'t');if(t>1.2)kowai(a,t);if(Math.random()<dt*6)E.P.mizu.add({x:rnd(19,23),y:.1,z:rnd(52,55),s:.3,L:.4,vy:1,g:6})},cam:(t,u)=>mixA([22.6,2.6,63,20.9,1.1,52.8,32],[21.8,2.1,60.6,20.9,1.1,52.8,30],sm01(u)),fk:[[.9,3.3,'お、おれの 海が…/なくなった…','ka',1.7]],sd:[[.05,()=>SE.drop()],[.95,()=>SE.voice(60)]]},
  {d:2.6,st:'ofu3',sun:[24,58,9],in(E){E.put('ku','kuma','h',24,59.2,PI+.3);E.put('ji','jishaku','h',25.6,59.6,PI);F.forEach((k,i)=>E.put(k,k,'h',22.6-(i>>1)*1.1+(i%2)*4.6,60.3,PI))},up(E,t,u,dt){let i=0;for(const k in E.a){tobu(E.a[k],(t+i*.13)%.9,.1,.35,.4);i++}},cam:(t,u)=>mixA([22.2,1.2,51.4,24,1.1,59,34],[23.4,1.5,50.4,24,1.1,59,34],sm01(u)),fk:[[.15,2.5,'下に おりられる！/だれか いるよ！','ku',1.8]],sd:[[.15,()=>SE.voice(69)],[.3,()=>SE.up()]]}
 ]}};
 let mizuO=null;
 // ボスの あと：せんたく びより
 EIGA.o1c=()=>{const F=S.fr.filter(k=>k!=='hajime').slice(-6),C=['#ff8a9a','#ffd23a','#5ab7f0','#6fd07a','#ff9a4a','#b98aff'];
  const himo=E=>{const m=new Mod();for(const x of[9.4,20.6])m.add(G.cy(.08,.1,3.1,8),'#a8703a',{x,y:1.55,z:18.2}).add(G.sp(.15,8,6),'#ffd23a',{x,y:3.15,z:18.2});for(let i=0;i<16;i++){const u=(i+.5)/16,y=3.0-.32*4*u*(1-u);m.add(G.cy(.025,.025,.72,5),'#fff6e0',{x:9.4+11.2*u,y,z:18.2,rz:PI/2})}const o=new THREE.Mesh(m.one(),MAT.toy);o.castShadow=true;E.add(o);E.nu=[0,1,2,3,4,5,6].map(i=>{const q=mkToy('nuno'+i%6,m=>{const c=C[i%6];if(i%3===0)m.add(G.rb(.95,1.05,.07,.04,1),c,{y:-.55}).add(G.rb(.95,.16,.08,.02,1),'#ffffff',{y:-.8});else if(i%3===1)m.add(G.rb(.62,.8,.09,.05,1),c,{y:-.5}).add(G.rb(1.05,.3,.09,.05,1),c,{y:-.28}).add(G.st(.14,.06,.02),'#fff3a0',{y:-.5,z:.05});else m.add(G.rb(.3,.85,.12,.06,1),c,{x:-.24,y:-.45}).add(G.rb(.3,.85,.12,.06,1),c,{x:.24,y:-.45}).add(G.rb(.82,.26,.12,.05,1),c,{y:-.12})});const u=(i+.8)/7.6;q.position.set(9.4+11.2*u,2.94-.32*4*u*(1-u),18.2);q.i=i;E.add(q);return q})},kaze=(E,t)=>E.nu&&E.nu.forEach((q,i)=>{q.rotation.x=.24*Math.sin(t*3+i*.7)-.12;q.rotation.z=.05*Math.sin(t*2.3+i)});
  return{kao:{kuma:['h','n'],...kaoA(F,['h'])},cut:[
  {d:3.7,st:'machi',tr:'kuro',so:'op1',ld:['asa'],sun:[15,21,8],in(E){E.put('se','sentakuN','n',15,21,.2,.7);E.put('ku','kuma','h',12.9,21.4,.7)},up(E,t,u,dt){const a=E.a.se;a.b.rotation.z=.05*Math.sin(t*26);a.b.scale.y*=1+.05*Math.sin(t*17);tobu(E.a.ku,t%1.1,.3,.3,.4);if(Math.random()<dt*22)E.P.awaP.add({x:15+rnd(-.8,.8),y:rnd(1.6,2.2),z:21.4,s:rnd(.4,1),L:1.8,vy:1.3,vx:rnd(-.6,.6)})},cam:(t,u)=>mixA([16.6,2.2,32,14.6,1.2,21,32],[15.8,1.7,29.6,14.6,1.2,21,31],sm01(u)),tx:[[.4,3.6,'その日、町に/ゴウンゴウンと いい 音が ひびきました。']],sd:[[.3,()=>SE.wash()],[1.9,()=>SE.wash()]]},
  {d:4.1,st:'machi',sun:[15,18,10],in(E){himo(E);E.put('ku','kuma','h',15,19.8,0);F.forEach((k,i)=>E.put(k,k,'h',15+[-1.6,1.6,-3,3,-4.2,4.2][i],19.7+(i>1?.3:0),0))},up(E,t,u,dt){kaze(E,t);let i=0;for(const k in E.a){tobu(E.a[k],(t+i*.21)%1.2,.2,.3,.4);furu(E.a[k],t+i,6,.05);i++}if(Math.random()<dt*14)E.P.awaP.add({x:rnd(9,21),y:rnd(1,4),z:rnd(18,21),s:rnd(.3,.8),L:1.8,vy:.7,vx:.6});kiz(E,dt,8,[10,20,3,5,18,21],['kira'])},cam:(t,u)=>mixA([11.6,2.0,29.5,14.4,1.7,18.6,34],[18.2,2.4,29.5,15.6,1.7,18.6,34],sm01(u)),fk:[[.3,2,'ふわっふわだ〜！','ku',1.7],...(F[0]?[[2.15,4,'お日さまの においが する！',F[0],1.4]]:[])],sd:[[.3,()=>SE.voice(67)],[2.15,()=>SE.voice(74)]]},
  {d:3.1,st:'machi',sun:[15,21,8],in(E){E.put('se','sentakuN','n',15,21,-.1,.7);E.put('ts','tsumiki','h',17.2,20.6,-.5)},up(E,t,u,dt){const a=E.a.se;tobu(a,t%1.1,.2,.2,.38);furu(a,t,6,.05);tobu(E.a.ts,(t+.4)%1.1,.2,.3,.4);if(Math.random()<dt*7)E.P.heart.add({x:15+rnd(-1,1),y:rnd(1.6,2.3),z:21.5,s:.4,L:1.1,vy:1,face:1})},cam:(t,u)=>mixA([14.6,1.8,31,15.3,1.35,21,30],[14.9,1.6,29.2,15.3,1.35,21,30],sm01(u)),fk:[[.2,3,'また よごして おいで。/なんどでも あらって あげる！','se',2.3]],sd:[[.2,()=>SE.voice(58)]]},
  {d:4.4,st:'machi',sun:[15,18,14],in(E){himo(E);E.put('se','sentakuN','n',15,16.4,0,.86);E.put('ku','kuma','h',13.2,19.6,.2);F.forEach((k,i)=>E.put(k,k,'h',15+[-3.4,1.4,3.2,-1.9,4.6,-.2][i],20.2+(i%2)*.5,0))},up(E,t,u,dt){kaze(E,t);let i=0;for(const k in E.a){tobu(E.a[k],(t+i*.17)%1.15,.2,.28,.38);i++}for(let j=0;j<2;j++)if(Math.random()<dt*20)E.P.awaP.add({x:rnd(7,23),y:rnd(.5,3),z:rnd(14,23),s:rnd(.4,1.3),L:2.2,vy:1.6,vx:rnd(-.4,.4)});kiz(E,dt,12,[9,21,3,6,12,22],['heart','kira'])},cam:(t,u)=>mixA([15,3.2,30,15,1.4,18,34],[15,14,37,15,1.6,14,40],sm01(u)),tx:[[.4,2.3,'ぐるぐる まよって いた せんたくきは…'],[2.5,4.3,'今日も、きげん よく 回って います。']]}
 ]}};
 MOV.push(['o1a','ゆげの むこうへ',['kuma'],['#c8f0ff','#6fc4ee']],['o1b','お湯が ぬけた！',['kuma','kaizoku','jishaku'],['#a8d8ff','#4a90d8']],['o1c','せんたく びより',['sentakuN','kuma','ahiru'],['#ffe9b0','#7ad0f5']]);
}
