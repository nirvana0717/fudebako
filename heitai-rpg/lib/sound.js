// 音と 曲。ぜんぶ その場で 作る。オルゴール・もっきん・おもちゃの たいこ
'use strict';
const N=mtof;const gt={};const gate=(k,ms)=>{const t=performance.now();if(!au.now||t-(gt[k]||0)<ms)return false;gt[k]=t;return true};
const box=(m,T=0,v=.1,r=1.1)=>{T=T||au.now;au.tone({type:'sine',f:N(m),d:.01,r,pl:1,v,t:T,rev:.5});au.tone({type:'sine',f:N(m)*3.01,d:.005,r:r*.35,pl:1,v:v*.35,t:T,rev:.3});au.tone({type:'sine',f:N(m)*6.2,d:.003,r:.07,pl:1,v:v*.22,t:T})}; // オルゴール
const wood=(m,T=0,v=.14)=>{T=T||au.now;au.tone({type:'triangle',f:N(m),d:.01,r:.22,pl:1,v,t:T,rev:.15});au.tone({type:'sine',f:N(m)*4,d:.003,r:.05,pl:1,v:v*.5,t:T})}; // もっきん
const tick=(T,v=.05,f=5200)=>au.noise({t:T||au.now,d:.03,f,v,ft:'highpass'});
const dub=(v=.4,T=0,f=140)=>{T=T||au.now;au.tone({f,to:f*.4,sl:.1,d:.07,r:.22,pl:1,v,t:T});au.noise({t:T,d:.03,f:900,v:v*.25})};
const snr=(v=.16,T=0)=>au.noise({t:T||au.now,d:.11,f:2300,v,q:.6});
const PENT=[72,74,76,79,81,84,86,88,91,93,96,98,100,103];
const SE={
 tap(){wood(84,0,.13)},voice(m){au.tone({type:m<52?'triangle':'sine',f:N(m+(rnd(5)|0)-2),d:.03,r:.05,v:m<52?.13:.075,rev:.1});au.tone({type:'triangle',f:N(m+12),d:.01,r:.03,v:.02})},ok(){wood(79);wood(84,au.now+.07);wood(88,au.now+.14)},no(){au.tone({type:'triangle',f:190,to:140,d:.1,v:.15})},
 put(){dub(.5);wood(67,0,.2);au.noise({d:.05,f:1300,v:.25})},pop(){if(!gate('pop',50))return;au.tone({type:'sine',f:420,to:950,sl:.06,d:.05,r:.05,v:.16})},
 up(){[76,81,85,88].forEach((m,i)=>box(m,au.now+i*.055,.11,.6))},
 wsy(){const T=au.now,k=(this.wk=1-(this.wk||0));au.tone({type:'triangle',f:N(k?67:72),to:N(k?72:67),sl:.09,d:.1,r:.07,v:.09,t:T});au.tone({type:'triangle',f:N(k?64:69),d:.09,r:.07,v:.05,t:T})},
 lid(){if(gate('lid',300)){wood(55,0,.2);wood(67,au.now+.07,.14)}},dokan(r){if(!gate('dkn',90))return;dub(Math.min(.95,.55+r*.2),0,95);au.noise({d:.55,f:900,to:55,v:Math.min(.6,.34+r*.12),q:.4,rev:.35});au.noise({d:.05,f:2600,v:.22,q:.7})},
 evo(r){[0,4,7,12,...(r>1?[16,19,24]:[])].forEach((m,i)=>au.tone({type:'triangle',f:mtof(64+m),t:au.now+.05+i*.055,d:.09,r:.14,v:.1,rev:.3}))},pon(){au.tone({f:320,to:980,sl:.07,d:.07,r:.06,v:.13});au.noise({d:.07,f:1500,v:.09,q:.6})},
 rappa(){if(gate('rap',400))[67,72,76,79].forEach((m,i)=>au.tone({type:'square',f:N(m),d:i===3?.24:.07,r:.06,v:.04,lp:2600,t:au.now+i*.085}))},cnt(i){box(i?72+i*4:84,0,.1,.3);wood(60,0,.12)},gold(){const T=au.now;[72,76,79,84,88,91,96].forEach((m,i)=>box(m,T+i*.06,.12,1.1));dub(.4,T+.42)},
 up2(){if(gate('up2',60)){box(88,0,.08,.4);box(95,au.now+.05,.08,.5)}},
 atk(k){const T=au.now;if(!T)return;if(k==='tsumiki'){if(gate('a1',70))wood(rnd(62,66)|0,0,.07)}else if(k==='kuruma'){if(gate('a2',150)){au.tone({type:'sawtooth',f:140,to:300,sl:.3,d:.28,r:.1,v:.05,lp:900})}}else if(k==='hikouki'){if(gate('a3',150))au.noise({d:.18,f:1600,to:4200,v:.07,q:1.5})}else if(k==='roketto'){if(gate('a4',150))au.noise({d:.4,f:500,to:2400,v:.12,q:.8})}else if(k==='biidama'){if(gate('a5',100)){dub(.35,0,220);box(91,0,.06,.3)}}else if(k==='kikansha'){if(gate('a6',400)){[0,.16].forEach(d=>{for(const m of[74,78,81])au.tone({type:'square',f:N(m),d:.1,r:.06,v:.025,t:T+d,lp:2600})})}}else if(k==='mokkin'){if(gate('a7',90))wood(PENT[rnd(6)|0],0,.1)}else if(k==='planet'){if(gate('a8',200))box(96,0,.06)}},
 hit(){if(gate('hit',45))au.noise({d:.035,f:rnd(2600,3800),v:.07,q:.9})},water(){if(gate('wt',110))au.noise({d:.14,f:1100,to:2600,v:.07,q:.9})},
 drum(){if(gate('dr',90)){dub(.42,0,170);au.noise({d:.05,f:700,v:.12})}},quake(){if(gate('qk',150)){dub(.8,0,90);au.noise({d:.4,f:240,to:60,v:.4,q:.5})}},
 punch(b){if(!gate('pn',80))return;au.tone({type:'sine',f:260,to:900,sl:.1,d:.09,r:.03,v:.1});au.noise({t:au.now+.09,d:.09,f:900,to:300,v:b?.6:.3,q:.6});dub(b?.8:.4,au.now+.09,150)},
 boom(r){if(!gate('bm',70))return;dub(Math.min(.7,.32+r*.15),0,110);au.noise({d:.3,f:700,to:90,v:Math.min(.45,.2+r*.12),q:.5,rev:.2})},
 ray(){if(!gate('ry',90))return;[0,1,2].forEach(i=>au.tone({type:'sine',f:1400+i*420,to:2600+i*500,sl:.12,d:.08,r:.12,v:.035,t:au.now+i*.025,rev:.4}))},
 bub(){if(gate('bu',90))au.tone({type:'sine',f:300,to:720,sl:.12,d:.1,r:.05,v:.11})},bell(){if(gate('bl',330))box(PENT[rnd(9)|0],0,.045,.8)},
 flame(){if(gate('fl',120))au.noise({d:.2,f:650,to:320,v:.09,q:.5,ft:'lowpass'})},dragon(){if(gate('dg',300)){au.noise({d:.8,f:300,to:1500,v:.3,q:.5});au.tone({type:'sawtooth',f:90,to:60,d:.5,v:.08,lp:500})}},
 beam(){if(gate('be',90)){au.tone({type:'sawtooth',f:rnd(300,330),d:.08,r:.04,v:.035,lp:2200});au.tone({type:'square',f:1240,d:.06,r:.04,v:.012})}},
 sleep(){[79,76,72].forEach((m,i)=>box(m,au.now+i*.12,.09,.6))},roar(){if(gate('rr',500)){au.tone({type:'sawtooth',f:120,to:70,d:.5,v:.12,lp:600,vib:14,vr:18});au.noise({d:.5,f:300,v:.18,q:.6})}},
 die(n){if(!gate('die',38))return;wood(PENT[Math.min(13,(n%14))],0,.1);au.noise({d:.07,f:1500,to:500,v:.09,q:.7})},
 bossdie(){dub(.9,0,80);au.noise({d:1,f:900,to:60,v:.5,q:.4,rev:.5});[72,76,79,84,88,91,96].forEach((m,i)=>box(m,au.now+.25+i*.08,.13))},
 leak(){au.tone({type:'triangle',f:330,to:110,d:.4,v:.25});dub(.6,0,100)},
 wave(b){if(b){[52,51,52,51].forEach((m,i)=>au.tone({type:'sawtooth',f:N(m),d:.2,r:.1,v:.09,lp:900,t:au.now+i*.24}));dub(.8,0,80)}else{[67,72].forEach((m,i)=>au.tone({type:'square',f:N(m),d:.11,r:.06,v:.035,lp:2000,t:au.now+i*.13}));dub(.4)}},
 super(r){const T=au.now;au.noise({d:.5,f:400,to:7000,v:.25,q:.8});[60,67,72,76,79,84,88,91].slice(0,5+r).forEach((m,i)=>box(m,T+i*.045,.13));dub(.8,T,100)},
 wash(){au.noise({d:1.3,f:400,to:1800,v:.4,q:.4,a:.3})},stop(){[96,91,88,84,79].forEach((m,i)=>box(m,au.now+i*.1,.1,1.4))},
 coin(){if(gate('cn',45)){au.tone({type:'sine',f:1568,d:.02,r:.12,pl:1,v:.06});au.tone({type:'sine',f:2093,d:.02,r:.2,pl:1,v:.06,t:au.now+.045})}},
 star(i){box(79+i*5,0,.18,1.2);dub(.4);tick(0,.1)},win(){[72,76,79,84,79,84,88,91].forEach((m,i)=>box(m,au.now+i*.11,.14,1.2));dub(.5);dub(.5,au.now+.44)},lose(){[72,71,69,64,60].forEach((m,i)=>box(m,au.now+i*.24,.13,1.4))},
 knob(){for(let i=0;i<7;i++)au.noise({t:au.now+i*.075,d:.03,f:1700,v:.22,q:2})},drop(){wood(76,0,.13);wood(81,au.now+.07,.09)},wob(){wood(55,0,.12);tick(0,.06,2500)},
 // 組の お知らせ：見なくても 分かる ように 楽器を かえる。どれも 0.5秒より 短く、のばさない
 // とつげき＝太鼓 ドンドンドン、まもり＝ラッパ パッパラー、ねらい＝笛 ピピッ、おうえん＝鈴と タンバリン シャンシャン
 an(k){const T=au.now;if(!T||!gate('an',200))return;
  if(k==='t')[0,.13,.26].forEach((d,i)=>{const t=T+d,v=[.8,.8,1][i];au.tone({f:165,to:80,sl:.09,d:.05,r:.16,pl:1,v:.62*v,t});au.tone({type:'triangle',f:520,to:260,sl:.06,d:.03,r:.1,pl:1,v:.7*v,t});au.noise({t,d:.05,f:1100,v:.42*v,q:.7})});
  else if(k==='m')[[72,0,.055],[72,.11,.055],[79,.22,.17]].forEach(([m,d,l])=>{const t=T+d;for(const[q,v]of[[0,.066],[-12,.04],[-5,.024]])au.tone({type:'square',f:N(m+q),d:l,r:.05,a:.008,v,lp:3000,lpt:1900,t,rev:.12});au.tone({type:'triangle',f:N(m),d:l,r:.05,a:.008,v:.1,t})});
  else if(k==='n')[[2050,0,.05],[2500,.12,.085]].forEach(([f,d,l])=>{const t=T+d;au.tone({type:'sine',f:f*.9,to:f,sl:.02,d:l,r:.035,a:.006,v:.15,vib:70,vr:32,t});au.tone({type:'triangle',f:f/2,d:l,r:.03,v:.05,t});au.noise({t,d:l+.03,f,v:.07,q:5})});
  else if(k==='o')[[0,1],[.11,.5],[.2,1]].forEach(([d,v])=>{const t=T+d;au.noise({t,d:.1,f:6200,v:.34*v,ft:'highpass'});au.noise({t,d:.04,f:2600,v:.2*v,q:1});for(const f of[3520,4699,5920])au.tone({type:'sine',f,d:.004,r:.15,pl:1,v:.075*v,t});au.tone({type:'sine',f:N(v>.9?91:88),d:.006,r:.16,pl:1,v:.11*v,t})})},
 // 敵と 出会った 時：f しゅるい（0 ふつう ジャジャン！、1 先手 しめしめ、-1 うしろから ひゃっ！、2 ボス ドコドン・ダダーン）。長さは DEAI
 deai(f){const T=au.now;if(!T)return;
  if(f===2){[0,.12,.24].forEach((d,i)=>{dub(.6,T+d,105);au.tone({type:'triangle',f:300,to:170,sl:.07,d:.03,r:.1,pl:1,v:.34+.05*i,t:T+d})});for(const[d,l,m]of[[.4,.09,[55,50,43]],[.56,.36,[58,51,46]]]){brs(m,T+d,l,.15);brs([m[0]+12],T+d,l,.05);dub(.8,T+d,95);au.noise({t:T+d,d:.09,f:1500,v:.26,q:.6})}}
  else if(f===1){[[64,0],[67,.1],[64,.2],[67,.3]].forEach(([m,d])=>wood(m,T+d,.17));[79,84,88].forEach((m,i)=>box(m,T+.43+i*.055,.12,.4))}
  else if(f===-1){au.tone({type:'triangle',f:620,to:1700,sl:.1,d:.11,r:.05,v:.2,t:T});au.tone({type:'sine',f:1240,to:3000,sl:.1,d:.1,r:.05,v:.05,t:T});[83,77,80,74,77,71].forEach((m,i)=>wood(m,T+.2+i*.052,.17));dub(.5,T+.53,150)}
  else{brs([67,63,60],T,.06,.1);brs([72,66,63,57],T+.15,.22,.12);for(const[d,v]of[[0,.6],[.15,1]]){dub(.5*v,T+d,150);au.noise({t:T+d,d:.08,f:2100,v:.26*v,q:.6});au.noise({t:T+d,d:.12*v,f:6400,v:.12*v,ft:'highpass'})}}},
 // 10連で 1こ ずつ 開く 音。だんだん 高く、小さめ
 kap(i){box(PENT[i%10],0,.075,.35);wood(PENT[i%10]-12,0,.05)},
 // のびる 音（サイレンや ブザーの ような「うー」）は 使わない。オルゴールで 短く
 upg(){[79,84,88,91,96].forEach((m,i)=>box(m,au.now+i*.055,.09,.35))},
 crack(){au.noise({d:.09,f:2600,v:.2,q:.5});dub(.3,0,170)},
 rare(r){r=Math.min(3,r);const L=[[76,79],[72,76,79,84],[72,76,79,84,88,91],[60,67,72,76,79,84,88,91,96,100,103]][r];L.forEach((m,i)=>box(m,au.now+i*.07,.15,1.3));if(r>1){dub(.35);for(const m of[72,76,79])box(m,au.now+L.length*.07,.07,.9)}if(r>2){const T=au.now+.85;for(let i=0;i<14;i++)box(PENT[i],T+i*.05,.07)}}
};
const DEAI={0:.46,1:.66,'-1':.6,2:1.02};
// 曲：度数（. は 休み）。st は 1小せつの 8分音ぷの 数
const SONG={
 home:{bpm:84,root:60,sc:[0,2,4,5,7,9,11],st:6,mel:'4 . 7 9 . 7 | 4 . 3 2 . . | 1 . 4 3 . 1 | 2 . . . . . | 4 . 7 9 . 11 | 10 . 9 7 . . | 5 4 3 1 . 6 | 7 . . . . .',ch:[0,3,1,0,0,5,3,4],kit:0,lead:'box'},
 talk:{bpm:76,root:60,sc:[0,2,4,5,7,9,11],st:6,mel:'2 . 4 5 . 4 | 2 . 1 0 . . | 3 . 5 7 . 5 | 4 . . . . . | 5 . 7 9 . 7 | 6 . 4 2 . . | 3 4 5 4 . 1 | 0 . . . . .',ch:[0,5,3,0,3,4,3,0],kit:0,lead:'box'},
 past:{bpm:70,root:65,sc:[0,2,4,5,7,9,11],st:6,mel:'4 . . 7 . . | 6 . 4 . . . | 5 . . 9 . . | 7 . . . . . | 4 . . 7 . 9 | 8 . 6 . 4 . | 5 . 4 . 1 . | 0 . . . . .',ch:[0,2,3,0,5,4,3,0],kit:0,lead:'box'},
 w0:{bpm:126,root:60,sc:[0,2,4,5,7,9,11],st:8,mel:'7 . 4 . 7 8 9 . | 8 7 6 . 4 . . . | 5 . 3 . 5 6 7 . | 6 5 4 . 2 . . . | 7 . 4 . 7 8 9 . | 11 . 9 . 8 7 . . | 5 7 9 7 6 4 6 8 | 7 . 7 7 7 . . .',ch:[0,4,3,4,0,5,3,0],kit:1,lead:'wood'},
 w1:{bpm:118,root:62,sc:[0,2,3,5,7,9,10],st:8,mel:'4 . 4 6 . 4 7 . | 6 4 3 . 2 . 3 . | 4 . 4 6 . 7 9 . | 8 . 7 6 7 . . . | 9 . 9 7 . 9 11 . | 9 7 6 . 4 . 6 . | 3 4 6 4 3 2 1 . | 0 . 4 . 7 . . .',ch:[0,3,0,4,2,0,3,0],kit:2,lead:'wood'},
 w2:{bpm:122,root:55,sc:[0,2,4,5,7,9,10],st:8,mel:'7 . 9 7 5 . 4 . | 5 . 7 . 4 . . . | 3 4 5 . 7 . 5 . | 4 . 2 . 1 . . . | 7 . 9 7 5 . 4 . | 5 7 9 . 11 . . . | 10 . 9 . 7 5 4 5 | 7 . . 4 7 . . .',ch:[0,3,6,4,0,5,3,0],kit:1,lead:'wood'},
 w3:{bpm:112,root:64,sc:[0,2,4,7,9],st:8,mel:'5 . . 4 . . 2 . | 3 . 4 . 5 . . . | 7 . . 5 . . 4 . | 3 . 2 . 3 . . . | 5 . . 4 . . 2 . | 3 . 5 . 8 . . . | 7 . 5 . 4 . 3 . | 5 . . . 5 . . .',ch:[0,2,3,1,0,2,3,0],kit:2,lead:'box'},
 w4:{bpm:130,root:57,sc:[0,2,3,5,7,8,10],st:8,mel:'7 . 7 . 8 7 5 . | 4 . 5 . 7 . . . | 7 . 7 . 9 8 7 . | 5 . 4 . 2 . . . | 3 . 4 5 . 7 5 . | 4 5 7 . 9 . . . | 8 . 7 5 4 . 2 . | 0 . 4 . 7 . . .',ch:[0,5,3,4,5,2,3,0],kit:2,lead:'both'},
 w5:{bpm:138,root:62,sc:[0,2,4,5,7,9,11],st:8,mel:'4 . 7 . 9 . 11 . | 9 7 . 9 7 . 4 . | 5 . 7 . 9 . 7 5 | 4 . . 2 4 . . . | 4 . 7 . 9 . 11 . | 12 . 11 9 11 . 9 . | 7 9 11 9 7 5 4 2 | 7 . 4 . 7 . . .',ch:[0,5,3,4,0,3,4,0],kit:3,lead:'both'},
 w6:{bpm:116,root:65,sc:[0,2,4,5,7,9,11],st:8,mel:'4 . 6 7 . 6 4 . | 2 . 4 . 5 . . . | 4 . 6 7 . 9 7 . | 6 . 4 . 2 . . . | 5 . 7 9 . 7 5 . | 4 . 6 . 7 . . . | 3 4 5 . 6 7 8 . | 7 . 4 . 7 . . .',ch:[0,3,0,4,3,0,4,0],kit:2,lead:'wood'},
 w7:{bpm:124,root:60,sc:[0,2,3,5,7,8,11],st:8,mel:'7 . . 7 6 . 7 . | 4 . . . 2 . 4 . | 5 . . 5 4 . 5 . | 2 . . . 1 . 2 . | 7 . . 7 6 . 7 . | 9 . . . 7 . 9 . | 8 . 7 . 5 . 4 . | 6 . 8 . 7 . . .',ch:[0,0,3,4,0,5,3,4],kit:1,lead:'both'},
 w8:{bpm:142,root:64,sc:[0,2,4,5,7,9,11],st:8,mel:'2 . 4 . 7 . 9 . | 8 . 7 . 4 . . . | 3 . 5 . 7 . 10 . | 9 . . 7 9 . . . | 11 . 9 . 7 . 4 . | 5 . 7 . 9 . . . | 10 9 7 5 6 . 8 . | 7 . 9 . 11 . . .',ch:[0,5,3,4,0,3,4,0],kit:3,lead:'both'},
 boss:{bpm:148,root:57,sc:[0,2,3,5,7,8,11],st:8,mel:'7 . 7 6 7 . 4 . | 5 . 5 4 5 . 2 . | 3 4 5 7 6 . 4 . | 7 . . . 9 8 7 6 | 7 . 7 6 7 . 11 . | 12 . 11 9 7 . 5 . | 3 5 7 5 4 6 8 6 | 7 . 7 . 7 . . .',ch:[0,3,1,4,0,5,3,0],kit:3,lead:'both'},
 // 勝った あとの 結果の 画面。みじかくて 明るい（自分たちの 節）
 kachi:{bpm:132,root:60,sc:[0,2,4,5,7,9,11],st:8,mel:'4 . 5 . 7 . 5 4 | 5 . 8 . 7 . . . | 3 . 4 . 6 . 4 3 | 4 . 2 . 4 . . . | 4 . 5 . 7 . 9 . | 10 . 9 7 8 . . . | 6 . 8 6 5 . 4 . | 7 . 4 . 7 . . .',ch:[0,3,1,0,0,3,4,0],kit:1,lead:'both'},
 // 負けた あとの 画面。やさしく「また がんばろう」
 mata:{bpm:96,root:65,sc:[0,2,4,5,7,9,11],st:6,mel:'2 . 4 5 . 4 | 2 . 4 7 . . | 5 . 4 3 . 1 | 2 . . . . . | 2 . 4 5 . 7 | 9 . 7 5 . . | 4 3 2 3 . 1 | 0 . . 4 . .',ch:[0,3,4,0,0,5,4,0],kit:0,lead:'box'},
 gacha:{bpm:138,root:65,sc:[0,2,4,5,7,9,11],st:8,mel:'4 . 7 . 9 . 7 . | 8 . 6 . 4 . . . | 3 . 5 . 7 . 5 . | 4 . 2 . 4 . . .',ch:[0,4,3,0],kit:1,lead:'box'}
};
let songK='',songL=null;
const songF=s=>{const bars=s.mel.split('|').map(b=>b.trim().split(/\s+/).map(x=>x==='.'?null:+x));const step=60/s.bpm/2;const nt=d=>{const n=s.sc.length;return s.root+s.sc[((d%n)+n)%n]+12*Math.floor(d/n)};
  return[step,(n,T)=>{const i=n%s.st,B=n/s.st|0,b=B%bars.length,rep=B/bars.length|0,m=bars[b][i],c=s.ch[b];
    if(m!==null&&m!==undefined){const q=nt(m)+(rep%2?12:0);if(s.lead!=='wood')box(q,T,.06,1.3);if(s.lead!=='box')wood(q,T,.07)}
    if(s.st===6){if(i===0)box(nt(c)-12,T,.05,1.6);if(i===2||i===4)box(nt(c+(i===2?2:4)),T,.026,1);return}
    if(i%4===0)au.tone({type:'triangle',f:N(nt(c)-24+(i===4?7:0)),d:step*.9,r:.1,v:.14,t:T,lp:600});if(i%4===2)for(const d of[0,2,4])box(nt(c+d),T,.016,.3);
    if(s.kit>=1){if(i===0||(s.kit>2&&i===3)||(s.kit===2&&i===5))dub(.24,T,130);if(i===4)snr(.06,T);if(i%2)tick(T,.018);if(s.kit>2){if(i===4)snr(.1,T);if(i===7&&b%2)snr(.06,T)}if(s.kit===2&&(i===2||i===6))au.tone({type:'square',f:1700,d:.006,r:.02,v:.014,t:T})}}]};
// w：はじまるまで まつ 秒（出会いの 音と 重ならない ように）
function playSong(k,w=0){if(songK===k&&songL)return;songK=k;if(songL)songL.stop();au.newBus();const s=SONG[k];if(!s)return;const[st,f]=songF(s);songL=au.loop(st,f,w>0&&au.now?au.now+w:0)}
// ---- 戦いに 勝った 時：ファンファーレ「パンパカパーン！」の あと、そのまま 結果の 曲へ。負けた 時も 同じ しかけ。曲として 鳴らすので、早く とじれば いっしょに 止まる
const brs=(L,T,d,v)=>L.forEach((m,i)=>{const w=v*(i?.62:1);au.tone({type:'sawtooth',f:N(m),d,r:.09,a:.012,v:w*.55,lp:2600,lpt:1500,t:T,rev:.18});au.tone({type:'square',f:N(m),d,r:.08,a:.01,v:w*.4,lp:2200,t:T});au.tone({type:'triangle',f:N(m),d,r:.09,a:.01,v:w,t:T})});
// [時こく, 長さ, 音（上から）]
const FAN=[[0,.12,[72,67,64]],[.18,.05,[76,72,67]],[.27,.05,[74,71,67]],[.36,.4,[79,76,72]],[.84,.06,[77,74,71]],[.93,.06,[79,74,71]],[1.02,.46,[84,79,76]]];
const FANB=[[0,.12,[72,67,64]],[.18,.05,[76,72,67]],[.27,.05,[74,71,67]],[.36,.4,[79,76,72]],[.84,.06,[77,72,69]],[.93,.06,[79,76,72]],[1.02,.34,[81,77,72]],[1.44,.06,[79,74,71]],[1.53,.06,[81,77,74]],[1.62,.07,[83,79,74]],[1.76,.18,[84,79,76]],[2.0,.07,[88,84,79]],[2.11,.07,[86,83,79]],[2.22,.72,[91,88,84]]];
const fanf=(T,boss)=>{const L=boss?FANB:FAN,E=L[L.length-1][0];for(const[t,d,m]of L)brs(m,T+t,d,boss?.1:.085);
 for(const t of boss?[0,.18,.27,.36,1.02,1.76,E]:[0,.18,.27,.36,E]){dub(t===E?.62:.42,T+t,t===E?125:155);au.noise({t:T+t,d:.05,f:1200,v:t===E?.2:.12,q:.7})}
 for(let i=0;i<(boss?7:5);i++)snr(.05+.018*i,T+E-(boss?.84:.42)+i*(boss?.12:.084));au.noise({t:T+E,d:boss?.6:.38,f:5200,v:boss?.09:.07,ft:'highpass'});
 (boss?[84,88,91,96,100,103]:[84,91,96]).forEach((m,i)=>box(m,T+E+.1+i*.06,.075,.9))};
// 負け：パッパラ〜… ぷすん（ポテッ）
const pusun=T=>{for(const[t,d,m]of[[0,.07,70],[.15,.07,70]])brs([m,m-4],T+t,d,.075);
 for(const[q,v]of[[0,.075],[-4,.045]])au.tone({type:'triangle',f:N(68+q),to:N(61+q),sl:.36,d:.3,r:.07,a:.012,v:v*1.3,vib:7,vr:11,t:T+.3}),au.tone({type:'sawtooth',f:N(68+q),to:N(61+q),sl:.36,d:.3,r:.07,a:.012,v:v*.5,lp:2000,lpt:700,vib:7,vr:11,t:T+.3});
 au.noise({t:T+.86,d:.13,f:1500,to:420,v:.26,q:.9});au.tone({type:'sine',f:330,to:150,sl:.1,d:.07,r:.05,v:.16,t:T+.86});wood(55,T+1.12,.17);wood(50,T+1.22,.12)};
let kaH=0;const kaHold=sec=>{kaH=au.now?au.now+sec:0}; // レベルアップの 音の 間だけ 結果の 曲を まつ
// k：1 勝ち、2 ボスに 勝ち、0 負け
function playEnd(k){const boss=k===2;songK=k?'kachi':'mata';if(songL)songL.stop();au.newBus(boss?.75:.12);kaH=0;const[st,f]=songF(SONG[songK]),w=boss?.75:.1,F0=Math.ceil((boss?3.15:k?1.65:1.55)/st);songL=au.loop(st,(n,T)=>{if(n===0){au.ch=2;au.gn=SETR.end;k?fanf(T,boss):pusun(T);au.ch=0;au.gn=1}if(n>=F0&&T>=kaH)f(n-F0,T)},au.now?au.now+w:0)}
// ---- 効果音の 大きさを そろえる：SETR ばいりつ、SEDK 曲を 下げる 秒。SE の 中で 鳴った 音は ぜんぶ 効果音の 道へ
const SETR={end:.95,hit:1.8,drum:1.6,boom:1.35,knob:2,wob:1.6,no:1.5,coin:1.5,sleep:1,voice:.9,gold:.85,rare:.8,win:.9,up:.9,pop:.85,bossdie:.9,ant:.9,anm:.8,ann:.75,deai0:.85,'deai-1':.75},SEDK={an:.5,rare:1.1,win:1.1,gold:.8,bossdie:1.3,rappa:.45,deai:.6};
for(const k in SE)if(typeof SE[k]==='function'){const f=SE[k];SE[k]=(...a)=>{const c=au.ch,g=au.gn;au.ch=1;au.gn=SETR[k+a[0]]||SETR[k]||1;try{return f.apply(SE,a)}finally{au.ch=c;au.gn=g;if(SEDK[k])au.duck(SEDK[k])}}}
