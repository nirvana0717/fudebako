// おみやげの 広場：第2章の 宝箱で 見つけた 物が ならぶ。さわると うごく
'use strict';
// 国ごとの おみやげ（DG の 名前）
const OMI={koen:['o_fune','o_donki','o_kazag','o_buran','o_siro'],shoten:['o_furin','o_taiya','o_neko','o_cho','o_gara'],yuen:['o_uma','o_cup','o_obake','o_hanabi','o_kanran']};
const omL=k=>OMI[k]||[],omN=k=>omL(k).filter(q=>S.du[q]>0).length;
const omT=n=>n+'。町の「おみやげの 広場」に かざられる';
Object.assign(DG,{
o_fune:{n:'木の葉の 船',key:1,om:1,tx:omT('水たまりの海の 思い出')},
o_donki:{n:'どんぐりの 木',key:1,om:1,tx:omT('さばくの すみで めを 出して いた')},
o_kazag:{n:'かざぐるま',key:1,om:1,tx:omT('けんけんぱの ごほうび')},
o_buran:{n:'小さな ブランコ',key:1,om:1,tx:omT('ふたりで のれる')},
o_siro:{n:'砂の お城',key:1,om:1,tx:omT('みんなで 作った いちばん 大きい お城')},
o_furin:{n:'ガラスの ふうりん',key:1,om:1,tx:omT('屋上の 風の 思い出')},
o_taiya:{n:'およぐ たいやき',key:1,om:1,tx:omT('通りを わたった ごほうび')},
o_neko:{n:'小さな まねきねこ',key:1,om:1,tx:omT('かくし部屋で 手を ふって いた')},
o_cho:{n:'お祭りの ちょうちん',key:1,om:1,tx:omT('福引き会場の あかり')},
o_gara:{n:'しゃてきの 特賞 ガラポン',key:1,om:1,tx:omT('だがし屋の だるまさんから')},
o_uma:{n:'小さな メリーゴーランド',key:1,om:1,tx:omT('ひみつの 小部屋に ねむって いた')},
o_cup:{n:'コーヒーカップ',key:1,om:1,tx:omT('池の 小島で 見つけた')},
o_obake:{n:'はずかしがりの おばけ',key:1,om:1,tx:omT('おばけやしきの 思い出')},
o_hanabi:{n:'打ち上げ花火',key:1,om:1,tx:omT('みんなの 力で 見つけた')},
o_kanran:{n:'小さな かんらんしゃ',key:1,om:1,tx:omT('夜の 遊園地の いちばん 高い 所から')}
});
Object.assign(DGM,{
tiken(m){m.add(G.rb(.92,.5,.05,.04,1),'#ffd84a',{y:.36,rz:.16}).add(G.rb(.8,.38,.06,.03,1),'#fff3b8',{y:.36,rz:.16}).add(G.st(.16,.075,.03),'#ee4036',{y:.36,z:.03,rz:.16,e:.3});for(const s of[-1,1])m.add(G.cy(.07,.07,.08,12),'#e0a020',{x:s*.45,y:.36+s*.073,rx:PI/2})},
o_fune(m){hapF(m,'#8fce4e','#d6f09a',.3,{y:.1,ry:.6});m.add(G.cy(.018,.02,.62,6),'#a8703a',{y:.42});for(let i=0;i<5;i++){const a=(i-2)*.62;m.add(G.sp(.13,8,6),i%2?'#ff8a4a':'#ff7a3a',{x:Math.sin(a)*.15,y:.52+Math.cos(a)*.13,z:.02,sz:.15,sx:.62,sy:1.25,rz:-a})}},
o_donki(m){m.add(G.cy(.26,.2,.24,16),'#e07a4a',{y:.12}).add(G.cy(.24,.24,.03,16),'#7a4c28',{y:.24}).add(G.cy(.035,.05,.42,7),'#a0764a',{y:.42});for(let i=0;i<5;i++){const a=i*TAU/5;m.add(G.sp(.16,9,7),i%2?'#8cc455':'#7eb84a',{x:Math.cos(a)*.15,y:.7+(i%2)*.06,z:Math.sin(a)*.15})}m.add(G.sp(.15,9,7),'#9ad064',{y:.84});for(const[x,y,z]of[[.2,.6,.16],[-.18,.64,.18],[.02,.72,.28]])m.add(G.sp(.05,8,6),'#c98a4a',{x,y,z,sy:1.2}).add(G.sp(.052,8,5),'#8a5c30',{x,y:y+.035,z,sy:.6})},
o_kazag(m){m.add(G.cy(.02,.025,.62,6),'#ffffff',{y:.31});for(let i=0;i<4;i++){const a=i*PI/2+.3;m.add(G.rb(.26,.13,.04,.03,1),['#ee5a4a','#ffc93a','#4a94ea','#5cc070'][i],{x:Math.cos(a)*.17,y:.62+Math.sin(a)*.17,z:.04,rz:a+.35})}m.add(G.sp(.05,8,6),'#ffffff',{y:.62,z:.08})},
o_buran(m){for(const s of[-1,1])for(const z of[-1,1])m.add(G.cy(.025,.025,.82,6),'#4a94ea',{x:s*.36,y:.4,z:z*.13,rx:-z*.3});m.add(G.cy(.028,.028,.8,6),'#ffc93a',{y:.78,rz:PI/2});for(const q of[-1,1])m.add(G.cy(.01,.01,.5,4),SIL,{x:q*.14,y:.53});m.add(G.rb(.34,.05,.16,.02,1),'#ee5a4a',{y:.27})},
o_siro(m){m.add(G.cy(.42,.46,.14,18),'#f0cf86',{y:.07,r:.95}).add(G.rb(.46,.3,.34,.04,1),'#f2d288',{y:.27,r:.95});for(const[x,z,h]of[[-.27,.1,.5],[.27,.1,.5],[0,-.1,.72]])m.add(G.cy(.1,.12,h,12),'#f2d288',{x,y:.12+h/2,z,r:.95}).add(G.co(.14,.18,12),'#ee5a4a',{x,y:.21+h,z});m.add(G.rb(.12,.18,.04,.04,1),'#a87a44',{y:.23,z:.17}).add(G.cy(.008,.008,.14,4),'#fff',{y:1.06,z:-.1}).add(G.rb(.1,.06,.01,.005,1),'#ffe45a',{x:.05,y:1.1,z:-.1})}
});
// ---------- 広場の かざり（大きい 形）
const pB=(m,f)=>f(m);
Object.assign(KATA,{
hO_fune(m){m.add(G.cy(1.5,1.6,.16,30),'#c8b084',{y:.05}).add(G.cy(1.36,1.36,.06,30),'#7fb8de',{y:.13,r:.2});m.part('fune',0,.2,0);hapF(m,'#8fce4e','#d6f09a',.62,{y:.02});m.add(G.cy(.035,.04,1.2,7),'#a8703a',{y:.62});for(let i=0;i<5;i++){const a=(i-2)*.62;m.add(G.sp(.25,9,7),i%2?'#ff8a4a':'#ff7a3a',{x:Math.sin(a)*.3,y:.88+Math.cos(a)*.25,z:.03,sz:.13,sx:.62,sy:1.25,rz:-a})}},
hO_donki(m){m.add(G.cy(.9,1.0,.18,20),'#b08050',{y:.06}).add(G.cy(.8,.8,.06,20),'#8fc05a',{y:.17});m.part('ki',0,.15,0).add(G.cy(.13,.2,1.2,9),'#a0764a',{y:.6});const q=mkRng(5);for(let i=0;i<10;i++){const a=i*TAU/7,r=i>6?.2:.5;m.add(G.sp(.4,10,8),['#8cc455','#7eb84a','#9ad064'][i%3],{x:Math.cos(a)*r,y:1.35+(i>6?.45:.1*(i%2)),z:Math.sin(a)*r})}for(let i=0;i<7;i++){const a=i*TAU/7+.3;m.add(G.sp(.1,8,6),'#c98a4a',{x:Math.cos(a)*.78,y:1.12+q()*.3,z:Math.sin(a)*.78,sy:1.2}).add(G.sp(.105,8,5),'#8a5c30',{x:Math.cos(a)*.78,y:1.24+q()*.0+.0,z:Math.sin(a)*.78,sy:.55})}},
hO_kazag(m){for(let k=0;k<3;k++){const X=(k-1)*.95,H=[1.5,2.0,1.6][k];m.part('w'+k+'b').add(G.cy(.035,.045,H,7),'#ffffff',{x:X,y:H/2});m.part('w'+k,X,H,.09);for(let i=0;i<4;i++){const a=i*PI/2;m.add(G.rb(.52,.26,.06,.05,1),[['#ee5a4a','#ffc93a','#4a94ea','#5cc070'],['#ff8ac0','#ffffff','#a06bd8','#ffe45a'],['#5ab7f0','#ff9a4a','#6fd0a0','#ff8ac0']][k][i],{x:Math.cos(a)*.33,y:Math.sin(a)*.33,rz:a+.35})}m.add(G.sp(.1,9,7),'#ffffff',{z:.06})}m.cur=m.parts[0];m.add(G.rb(2.7,.2,.6,.1,2),'#c98a4a',{y:.08})},
hO_buran(m){for(const s of[-1,1])for(const z of[-1,1])m.add(G.cy(.06,.07,2.4,8),'#4a94ea',{x:s*1.25,y:1.15,z:z*.38,rx:-z*.3});m.add(G.cy(.07,.07,2.7,8),'#ffc93a',{y:2.28,rz:PI/2});for(const s of[0,1]){const X=s?.6:-.6;m.part('i'+s,X,2.25,0);for(const q of[-1,1])m.add(G.cy(.018,.018,1.62,5),SIL,{x:q*.24,y:-.81});m.add(G.rb(.62,.09,.34,.04,1),s?'#ee5a4a':'#5cc070',{y:-1.62})}},
hO_siro(m){m.add(G.cy(1.5,1.65,.24,26),'#f0cf86',{y:.08,r:.95}).add(G.rb(1.7,1.0,1.2,.1,1),'#f2d288',{y:.7,r:.95});for(let i=0;i<4;i++)m.add(G.rb(.28,.2,1.24,.04,1),'#e9c475',{x:-.6+i*.4,y:1.26,r:.95});for(const[x,z,h,c]of[[-1,.5,1.6,'#ee5a4a'],[1,.5,1.6,'#4a94ea'],[-.7,-.5,1.9,'#5cc070'],[.7,-.5,1.9,'#ff8ac0'],[0,-.2,2.5,'#ffc93a']])m.add(G.cy(.32,.38,h,14),'#f2d288',{x,y:h/2+.1,z,r:.95}).add(G.co(.44,.6,14),c,{x,y:h+.4,z});m.add(G.rb(.4,.6,.1,.12,1),'#a87a44',{y:.5,z:.61});m.part('hata',0,3.0,-.2).add(G.cy(.02,.02,.5,5),'#ffffff',{y:.2}).add(G.rb(.36,.22,.03,.01,1),'#ee4036',{x:.19,y:.34})},
hO_kara(m){m.add(G.cy(1.0,1.1,.12,24),'#e8d8b0',{y:.05}).add(G.to(.86,.05,TAU,26),'#ffffff',{y:.12,rx:PI/2}).add(G.st(.3,.13,.02),'#d8c090',{y:.12,rx:-PI/2})},
hiroG(m){for(const s of[-1,1])m.add(G.cy(.13,.15,1.9,10),'#ffffff',{x:s*.75,y:.95}).add(G.sp(.19,10,8),s<0?'#ff8ac0':'#5ab7f0',{x:s*.75,y:1.98});m.add(G.to(.75,.11,PI,20),'#ffc93a',{y:1.55}).add(G.rb(1.3,.4,.12,.1,2),'#ee5a4a',{y:2.1,z:.02}).add(G.st(.16,.07,.04),'#ffe45a',{y:2.1,z:.1,e:.4});for(let i=0;i<7;i++){const a=PI*(i+.5)/7;m.add(G.sp(.11,8,6),['#8fd0ee','#ffb0c8','#a8e88a'][i%3],{x:Math.cos(a)*.95,y:1.55+Math.sin(a)*.95,z:0,e:.2})}}
});
// さわった 時の ことばと うごき
const OMD={
o_fune:['木の葉の 船が、小さな 水たまりで くるくる 回って いる。','いつか 本物の 海へも 行けるかな。'],
o_donki:['どんぐりの 木だ。ぽとん、と みが 1つ おちて きた。','リスが 来たら、いっしょに おやつに しよう。'],
o_kazag:['からから からから♪ 風が ふくたびに、いい 音が する。','風の 強い 日は、町じゅうに 聞こえる らしい。'],
o_buran:['きい… きい… ゆらゆら♪','じゅんばんだよ！ ひとり 10回まで！'],
o_siro:['みんなで 作った 砂の お城だ。まどから だれかが 手を ふった 気が する。','くずれないのは、ショベルカーが まい日 なおして いるから。'],
o_furin:['ちりーん… ちりりーん…♪','目を とじると、屋上の 風が ふいて くる みたい。'],
o_taiya:['たいやきが ぷかぷか およいで いる。','あんこ味の さかな…？ いや、さかなの 形の おやつ だよね？'],
o_neko:['にゃ〜ん。おいで おいで。','この 子が 来てから、町が ちょっと にぎやかに なった 気が する。'],
o_cho:['ちょうちんに あかりが ともって いる。','下で 目を とじると、お祭りの 音が 聞こえて くる。'],
o_gara:['ガラガラガラ… ポトン！','金の 玉だ！ …なんど 回しても 金の 玉しか 出ない。'],
o_uma:['オルゴールに 合わせて、もくばが くるくる 回って いる。','「つぎ、ぼくの 番！」「その つぎ、わたし！」'],
o_cup:['くるくる くるくる♪','のりすぎると 目が 回るよ。…もう おそかった みたい。'],
o_obake:['…いないいない… ばあ！','あっ、かくれちゃった。まだ ちょっと はずかしいみたい。'],
o_hanabi:['ヒュ〜〜… ポン！','いつでも 夏の 夜に なる、ふしぎな つつだ。'],
o_kanran:['小さな かんらんしゃが、のんびり 回って いる。','小さな おもちゃなら、本当に のれるよ。じゅんばんだよ！']
};
KS.hiroba={sky:'#c4e8f4',gr:['#c6e69a','#bbde8c'],pa:['#fff0c8','#ffe4ae'],ho:'#ffffff',yu:['#ffd0b0','#ffc6a2','#ffdabd'],out:'#a8d07a',mW:'#a87a4a',mG:'#bbde8c',mP:'#ffe4ae',lt:['#ffffff','#e8dca8',1.5,'#fff4d8',2.35]};
KABE.hiroba=(M,cx,cz,c,r,lo,rn)=>KABE.koen(M,cx,cz,c,r,1,rn);SAKU.hiroba=(...a)=>SAKU.koen(...a);
const HRP=[[3.4,2.9],[8.5,2.6],[13.6,2.9],[3.0,6.6],[14.0,6.6],[3.0,10.4],[14.0,10.4],[5.7,8.6],[11.3,8.6],[5.7,12.6],[11.3,12.6],[5.8,5.2],[11.2,5.2],[3.0,13.6],[14.0,13.6]];
MAPS.hiroba={k:'hiroba',name:'おみやげの 広場',song:'home',deep:1,gk:{'@':['']},th:KS.hiroba,start:[8,15],exits:[{c:[[8,16]],to:'machi'}],soto:[['kiD',-3,8,1,0],['kiD',37,10,1,1],['kiD',10,-6,1.1,2],['kiD',26,-6,1.1,0]],rows:[
'#################',
'#...............#',
'#...............#',
'#..:::::::::::..#',
'#..:.........:..#',
'#..:.........:..#',
'#..:...,,,...:..#',
'#..:..,,,,,..:..#',
'#..:..,,,,,..:..#',
'#..:..,,,,,..:..#',
'#..:...,,,...:..#',
'#..:....:....:..#',
'#..:....:....:..#',
'#..:::::::::::..#',
'#......:::......#',
'#......:::......#',
'########:########']};
{const m=MAPS.hiroba;m.src=m.rows;m.H=m.rows.length;m.W=m.rows[0].length;
 const A=Object.values(OMI).flat();
 EV.hiroba=[{k:'npc',id:'hk',m:'kanban',at:[10.2,14.6],n:'立てふだ',r:.4,talk:()=>['「おみやげの 広場」','外の 国の 金の 宝箱で 見つけた 物が、ここに ならびます。いま '+KUNI.reduce((a,k)=>a+omN(k),0)+'こ。']},
  ...A.map((k,i)=>({k:'npc',id:'h_'+k,m:'hO'+k.slice(1),at:HRP[i],n:DG[k].n,s:1,r:1.2,om:k,when:()=>S.du[k]>0,talk:()=>OMD[k]})),
  ...A.map((k,i)=>({k:'npc',id:'x_'+k,m:'hO_kara',at:HRP[i],n:'あいて いる 場所',s:1,r:.9,when:()=>!(S.du[k]>0),talk:()=>['ここには まだ なにも ない。','外の 国の どこかに、すてきな おみやげが ありそう。']})),
  {k:'npc',id:'syovN',m:'syovN',at:[8.5,8.3],n:'ショベルカー',ry:.2,s:.8,r:1.3,when:()=>fl.c_koen,talk:()=>['ギギッ♪ サビは もう ひとつも ないぜ。','夕方に なっても、ここなら だれも 帰らない。…いや、みんな ここに 帰って くるんだな。']},
  {k:'npc',id:'garaN',m:'garaN',at:[8.5,5.5],n:'ガラポン',s:.85,r:1.2,when:()=>fl.c_shoten,talk:()=>['ガラガラ♪ さあ さあ、ならんだ ならんだ！','毎日 だれかが 回しに 来て くれるんだ。もう、目が 回るほど うれしいよ！']}];
 // うごく かざり
 m.tick=dt=>{const P=W3.sc.pools;for(const o of W3.ents){const k=o.e.om;if(!k)continue;const q=o.g.P,t=TT;if(k==='o_fune'){q.fune.rotation.y=t*.5;q.fune.position.set(.35*Math.cos(-t*.5),.2+.03*Math.sin(t*2),.35*Math.sin(-t*.5));if(Math.random()<dt*2)P.mizu.add({x:o.x+rnd(-1,1),y:.15,z:o.z+rnd(-1,1),s:.3,L:.4,vy:1,g:5})}else if(k==='o_kazag')for(let i=0;i<3;i++)q['w'+i].rotation.z=-t*(3+i*.8);else if(k==='o_buran')for(const s of[0,1])q['i'+s].rotation.x=.55*Math.sin(t*2.1+s*1.6);else if(k==='o_furin')for(let i=0;i<3;i++)q['f'+i].rotation.z=.16*Math.sin(t*2.2+i*1.3);else if(k==='o_taiya'){q.ta.position.set(.5*Math.cos(t*.6),.26+.05*Math.sin(t*3),.5*Math.sin(t*.6));q.ta.rotation.y=-t*.6-PI/2+.2*Math.sin(t*5);if(Math.random()<dt*2)P.mizu.add({x:o.x+rnd(-1,1),y:.15,z:o.z+rnd(-1,1),s:.3,L:.4,vy:1,g:5})}else if(k==='o_neko')q.te.rotation.x=.4*Math.sin(t*4);else if(k==='o_cho')for(let i=0;i<3;i++)q['c'+i].rotation.z=.07*Math.sin(t*1.8+i);else if(k==='o_gara'){q.do.rotation.x=t*2.2;const w=(t%2.4)/2.4;q.tm.position.set(-.4,Math.max(.42,1.2-w*6),.75+Math.min(.5,w*2));q.tm.visible=w>.02&&w<.9}else if(k==='o_uma')q.wa.rotation.y=t*.7;else if(k==='o_cup')for(let i=0;i<3;i++)q['c'+i].rotation.y=t*(i%2?-2.2:2.2);else if(k==='o_obake'){const u=.5+.5*Math.sin(t*1.1);q.oba.position.y=.1+.25*u;q.oba.rotation.y=.5*Math.sin(t*.8);q.wt.rotation.z=.12*Math.sin(t*2)}else if(k==='o_kanran')q.wa.rotation.z=t*.4;else if(k==='o_hanabi'){if(Math.random()<dt*.5&&Math.hypot(o.x-W3.px,o.z-W3.pz)<9)yuHana(P,o.x+rnd(-.7,.7),rnd(3.2,4.4),o.z,.6)}else if(k==='o_siro')q.hata.rotation.y=.4*Math.sin(t*2);else if(k==='o_donki'){q.ki.rotation.z=.025*Math.sin(t*1.7);if(Math.random()<dt*.25)P.tama.add({x:o.x+rnd(-.7,.7),y:1.3,z:o.z+rnd(0,.7),s:1,L:.6,g:7})}}}}
// 町の 入口
EV.machi.push({k:'npc',id:'hiroG',m:'hiroG',at:[1.9,12.0],n:'おみやげの 広場',ry:.5,s:.9,r:.9,when:()=>fl.m_z1,act:()=>()=>{SE.wave(0);mode='trans';W3.gone={};fade(()=>{enter('hiroba',17,28.6,PI);S.x=17;S.z=28.6;save()},()=>{mode='map'})},talk:()=>['「おみやげの 広場」へ つづく 小道だ。']});
