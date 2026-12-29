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
 omoi(){if(gate('omo',300)){dub(.62,0,88);au.tone({type:'triangle',f:300,to:110,sl:.07,d:.05,r:.1,pl:1,v:.2});au.noise({d:.09,f:800,to:200,v:.16,q:.6})}},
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
 // 組の お知らせ：見なくても 分かる ように 楽器を かえる。1秒くらい。音を のばさず、数と リズムで 長くする
 // とつげき＝太鼓 どんどんどんどん、どん！、まもり＝ラッパ パッパラッパー！、ねらい＝笛 ピッピッ、ピピピッ！、おうえん＝鈴と タンバリン シャンシャンシャン、シャンシャン！
 an(k){const T=au.now;if(!T||!gate('an',200))return;
  if(k==='t')[[0,.8],[.14,.8],[.28,.85],[.42,.9],[.66,1.25]].forEach(([d,v])=>{const t=T+d;au.tone({f:175,to:80,sl:.09,d:.05,r:.16,pl:1,v:.55*v,t});au.tone({type:'triangle',f:560,to:270,sl:.06,d:.03,r:.11,pl:1,v:.74*v,t});au.noise({t,d:.05,f:1200,v:.46*v,q:.7});if(v>1){au.noise({t,d:.16,f:6000,v:.1,ft:'highpass'});au.tone({type:'triangle',f:840,to:420,sl:.05,d:.03,r:.09,pl:1,v:.4,t})}});
  else if(k==='m')[[84,0,.07],[84,.19,.06],[79,.31,.06],[84,.43,.09],[88,.62,.24]].forEach(([m,d,l])=>{const t=T+d;for(const[q,v]of[[0,.06],[-12,.045],[-5,.03]])au.tone({type:'square',f:N(m+q)*.95,to:N(m+q),sl:.02,d:l,r:.05,a:.007,v,lp:5200,lpt:3000,t,rev:.12});au.tone({type:'triangle',f:N(m),d:l,r:.05,a:.007,v:.1,t})});
  else if(k==='n')[[2050,0,.055],[2050,.16,.055],[2050,.42,.04],[2300,.52,.04],[2600,.62,.12]].forEach(([f,d,l])=>{const t=T+d;au.tone({type:'sine',f:f*.9,to:f,sl:.02,d:l,r:.035,a:.006,v:.15,vib:70,vr:32,t});au.tone({type:'triangle',f:f/2,d:l,r:.03,v:.05,t});au.noise({t,d:l+.03,f,v:.07,q:5})});
  else if(k==='o')[[0,1],[.1,.5],[.2,.9],[.3,.5],[.4,1],[.6,.9],[.7,.5],[.8,1.1]].forEach(([d,v])=>{const t=T+d;au.noise({t,d:.09,f:6200,v:.33*v,ft:'highpass'});au.noise({t,d:.04,f:2600,v:.2*v,q:1});for(const f of[3520,4699,5920])au.tone({type:'sine',f,d:.004,r:.14,pl:1,v:.07*v,t});if(v>.8)au.tone({type:'sine',f:N(d<.5?88:93),d:.006,r:.18,pl:1,v:.12*v,t})})},
 // 敵と 出会った 時：f しゅるい（0 ふつう、1 先手 しめしめ、-1 うしろから ひゃっ！、2 ボス）。さいごの 太鼓が、つぎの 戦いの 曲の あたまに ちょうど つながる（長さ DEAI、拍は 曲と 同じ）
 deai(f){const T=au.now;if(!T)return;const e=f===2?60/156/2:60/132/2,hit=(t,v,f0=150)=>{dub(.5*v,T+t,f0);au.tone({type:'triangle',f:430,to:210,sl:.06,d:.03,r:.09,pl:1,v:.26*v,t:T+t});au.noise({t:T+t,d:.06,f:1900,v:.16*v,q:.6})};
  if(f===2){for(const[d,v]of[[0,1.1],[2,1.1],[4,.7],[4.5,.7],[5,1.2]])hit(d*e,v,100);for(const[d,l,m]of[[5,.1,[57,52,45]],[6,.34,[60,53,45]],[8,.1,[59,52,44]]]){brs(m,T+d*e,l,.14);brs([m[0]+12],T+d*e,l,.045)}hit(6*e,1.2,90);for(let i=0;i<4;i++)hit((8+i*.5)*e,.6+.17*i,125)}
  else if(f===1){[[64,0],[67,.6],[64,1.2],[67,1.8]].forEach(([m,d])=>wood(m,T+d*e,.17));[76,81,84,88].forEach((m,i)=>box(m,T+(2.8+i*.32)*e,.12,.4));hit(4.5*e,.7);hit(5*e,.8);hit(5.5*e,1)}
  else if(f===-1){au.tone({type:'triangle',f:620,to:1700,sl:.1,d:.11,r:.05,v:.2,t:T});au.tone({type:'sine',f:1240,to:3000,sl:.1,d:.1,r:.05,v:.05,t:T});[83,77,81,74,79,72,76,69].forEach((m,i)=>wood(m,T+(1.1+i*.29)*e,.17));dub(.5,T+3.5*e,150);brs([64,57],T+4*e,.06,.07);brs([64,57],T+4.5*e,.06,.07);hit(5*e,.8);hit(5.5*e,1)}
  else{brs([69,64,60],T,.07,.11);hit(0,.9);brs([72,66,63,57],T+e,.26,.12);hit(e,1.25);au.noise({t:T+e,d:.22,f:6000,v:.1,ft:'highpass'});for(const[m,d]of[[64,3],[64,3.5],[67,4]])brs([m,m-5],T+d*e,.07,.075);hit(3*e,.7);hit(3.5*e,.7);hit(4*e,.8);hit(5*e,.9);hit(5.5*e,1)}},
 // 合体わざ：ためる（形ごとに ちがう。h 当たるまでの 秒）→ gatd ドーン！ と キラキラ
 gat(k,h=1.5){const T=au.now;if(!T)return;const kn=(t,v,f=170)=>{dub(.42*v,T+t,f);au.tone({type:'triangle',f:480,to:240,sl:.05,d:.02,r:.08,pl:1,v:.24*v,t:T+t})};
  if(k==='taiko'){let t=0,d=.17;while(t<h-.1){kn(t,.5+.6*t/h);t+=d;d=Math.max(.06,d*.86)}}
  else if(k==='tama'){let t=0,i=0,d=.15;while(t<h-.08){wood([57,60,64,60][i%4]+(t/h*12|0),T+t,.15);if(i%4===0)kn(t,.6);t+=d;d=Math.max(.055,d*.92);i++}}
  else if(k==='tou'){const n=8;for(let i=0;i<n;i++){const t=i*(h-.35)/n;wood([60,62,64,67,69,72,74,76][i],T+t,.18);box([72,74,76,79,81,84,86,88][i],T+t,.07,.3);if(i%2===0)kn(t,.6)}}
  else if(k==='mikosi'){const s=Math.max(.36,(h-.4)/5);for(let t=0,i=0;t<h-.3;t+=s,i++){kn(t,.8,140);kn(t+s*.5,.5,200);wood(i%2?76:72,T+t+s*.25,.12);wood(79,T+t+s*.75,.09);brs(i%2?[72,69,67]:[67,69,72],T+t,s*.24,.045)}}
  else if(k==='ryu'){const N=[60,64,67,72,76,79,84,88,91,96],d=(h-.5)/N.length;N.forEach((m,i)=>{box(m,T+i*d,.08,.5);box(m+12,T+i*d+d*.5,.045,.35);if(i%2===0)kn(i*d,.5+.05*i,150)});au.noise({t:T+.1,d:h-.5,f:500,to:4200,v:.09,q:1.2});brs([60,67,72,76],T+h*.45,.3,.05);brs([64,71,76,79],T+h*.7,.24,.055)}
  else{for(let i=0;i<4;i++){const t=[.2,.5,.85,1.12][i];kn(t,1,120);au.noise({t:T+t,d:.1,f:2900,v:.14,q:3});au.tone({type:'square',f:i%2?196:165,d:.05,r:.04,v:.05,lp:1500,t:T+t})}}
  [60,64,67,72].forEach((m,i)=>brs([m,m-5],T+h-.42+i*.1,.06,.06+.012*i))},
 gatd(k){const T=au.now;if(!T)return;const r={taiko:0,tama:1,tou:2,robo:3,mikosi:3,ryu:3}[k]||0;dub(.95,T,95);au.tone({type:'triangle',f:360,to:120,sl:.12,d:.08,r:.16,pl:1,v:.5,t:T});au.noise({t:T,d:.4,f:900,to:110,v:.45,q:.5});au.noise({t:T,d:.5,f:5200,v:.13,ft:'highpass'});brs([79,76,72,67],T+.02,.2,.085);
  [84,88,91,96,100,96,103,108].slice(0,5+r).forEach((m,i)=>box(m,T+.24+i*.085,.1,.7));brs([72,67],T+.36,.06,.06);brs([76,72],T+.5,.06,.06);brs([84,79,76],T+.64,.2,.075);dub(.5,T+.64,140)},
 // 号令：お知らせの 楽器に 合わせて 1秒くらい。t とつげき、n ねらい、o おうえん
 gorei(g){const T=au.now;if(!T)return;const kn=(t,v)=>{dub(.45*v,T+t,150);au.tone({type:'triangle',f:480,to:240,sl:.05,d:.03,r:.09,pl:1,v:.28*v,t:T+t})};
  if(g==='t'){[[67,0],[67,.1],[72,.2]].forEach(([m,d])=>brs([m,m-5],T+d,.06,.075));for(let i=0;i<7;i++)kn(.3+i*.075,.55+.05*i);kn(.86,1.3);au.noise({t:T+.86,d:.25,f:4800,v:.12,ft:'highpass'})}
  else if(g==='n'){[72,76,79].forEach((m,i)=>wood(m,T+i*.07,.15));for(let i=0;i<4;i++){const t=T+.26+i*.13;au.noise({t,d:.12,f:1500,to:5200,v:.22,q:1.6});au.tone({type:'sine',f:700,to:1900,sl:.09,d:.08,r:.03,v:.06,t});wood(88+i*2,t+.1,.12)}box(96,T+.86,.1,.5)}
  else{[76,79,84,79,84,88].forEach((m,i)=>{box(m,T+[0,.13,.26,.45,.58,.71][i],.12,.6);au.noise({t:T+[0,.13,.26,.45,.58,.71][i],d:.08,f:6200,v:.14,ft:'highpass'})});for(const d of[0,.26,.45,.71])kn(d,.6)}},
 // まもれー！：たてを かまえて カキーン、しっかり
 mamo(){const T=au.now;if(!T)return;dub(.7,T,130);au.noise({t:T,d:.12,f:1200,to:400,v:.3,q:.6});for(const[f,v]of[[1480,.1],[2217,.07],[3320,.05]])au.tone({type:'sine',f,d:.01,r:.5,pl:1,v,t:T+.07});[[60,.2],[64,.3],[67,.4]].forEach(([m,d])=>brs([m,m-5],T+d,m===67?.18:.06,.075));dub(.5,T+.4,140)},
 // ひとりの わざ（名前が 出る 時。仲間が 多いと つぎつぎ 出るので、2.4秒に 1回まで。お知らせの すぐ あとは 鳴らさない）：ためる シュッ、ドン、キラリ。k しゅるい
 waza(k){const T=au.now;if(!T||T-abT<1.2||!gate('wz',2400))return;au.noise({t:T,d:.16,f:500,to:2600,v:.12,q:1.4});au.tone({type:'triangle',f:300,to:640,sl:.15,d:.14,r:.03,v:.07,t:T});
  const t=T+.2;if(k==='stun'){dub(.4,t,170);for(const f of[1180,1770])au.tone({type:'sine',f,d:.01,r:.3,pl:1,v:.07,t})}else if(k==='line'){for(let i=0;i<5;i++)au.tone({type:'square',f:900+i*160,to:600+i*160,sl:.04,d:.03,r:.02,v:.028,lp:3500,t:t+i*.045});dub(.35,t,150)}else if(k==='buff'){[72,76,79].forEach((m,i)=>wood(m,t+i*.07,.13))}else{dub(.5,t,140);au.noise({t,d:.2,f:1100,to:240,v:.2,q:.6})}
  [91,96,100].forEach((m,i)=>box(m,t+.2+i*.075,.065,.4))},
 // 10連で 1こ ずつ 開く 音。だんだん 高く、小さめ
 kap(i){box(PENT[i%10],0,.075,.35);wood(PENT[i%10]-12,0,.05)},
 // のびる 音（サイレンや ブザーの ような「うー」）は 使わない。オルゴールで 短く
 upg(){[79,84,88,91,96].forEach((m,i)=>box(m,au.now+i*.055,.09,.35))},
 crack(){au.noise({d:.09,f:2600,v:.2,q:.5});dub(.3,0,170)},
 // レベルアップ：おもちゃの 楽隊「パッパカパッパ、パーン！」。はずむ リズムで 上がって、シンバルと キラキラ。1.3秒
 lvup(){const T=au.now;if(!T)return;const u=.088;for(const[k,d,m]of[[0,.06,[79,76,72]],[2,.05,[76,72,67]],[3,.045,[77,74,71]],[4,.06,[79,76,72]],[6,.06,[81,77,72]],[8,.27,[84,79,76]]])brs(m,T+k*u,d,.08);
  for(const[k,v]of[[0,1],[2,.6],[3,.6],[4,1],[6,.9],[7,.55],[7.5,.7]])snr(.085*v,T+k*u);for(const k of[0,4,8])dub(k===8?.5:.32,T+k*u,k===8?125:155);
  au.noise({t:T+8*u,d:.42,f:5600,v:.085,ft:'highpass'});[72,76,79].forEach(m=>wood(m+12,T+8*u,.05));[88,91,96,100,103].forEach((m,i)=>box(m,T+9.6*u+i*.055,.085,.7))},
 rare(r){r=Math.min(3,r);const L=[[76,79],[72,76,79,84],[72,76,79,84,88,91],[60,67,72,76,79,84,88,91,96,100,103]][r];L.forEach((m,i)=>box(m,au.now+i*.07,.15,1.3));if(r>1){dub(.35);for(const m of[72,76,79])box(m,au.now+L.length*.07,.07,.9)}if(r>2){const T=au.now+.85;for(let i=0;i<14;i++)box(PENT[i],T+i*.05,.07)}}
};
// 出会いの 音の 長さ＝8分音ぷ 6こ（ボスは 10こ）
const DEAI={0:6*60/132/2,1:6*60/132/2,'-1':6*60/132/2,2:10*60/156/2};
// ---- 曲。編成（楽器・太鼓の 型・ばんそう）を 曲ごとに かえる
// bt 1小せつの 16分音ぷの 数（4拍子 16、6/8 12）。g ぜんたいの 大きさ。fm くり返しの 順（A・B）
// 1つの 部分 {ld 主役の 楽器, up 何音 上げるか, m2 主役と いっしょに 鳴る 楽器, mel ふし（8分音ぷ ずつ。_ のばす、a/b 16分 2つ、. 休み）, ch 和音, dr 太鼓（16分）, ba 低い 音, bi 楽器, co ばんそう, ci 楽器}
// 太鼓：D 大だいこ d 中だいこ s 小だいこ x 小さく s h カチ w 木の 音 k 手びょうし t すず C シンバル
const SONG={
 // 戦い：おもちゃの 楽隊。太鼓が どんどん、ラッパが ぷーぷー
 w4:{bpm:132,root:57,sc:[0,2,3,5,7,9,10],bt:16,g:.66,fm:'AABA',
  A:{ld:'rap',h3:1,mel:'. . . . 4 4 7 _ | . . . . 4 4 8 _ | 7 . 5 . 4 . 2 . | 4 _ . 4 4 . . . | . . . . 4 4 7 _ | . . . . 7 7 9 _ | 8 . 7 . 5 . 6 . | 7 _ . 7 7 . . .',ch:[0,4,3,4,0,0,6,0],
   dr:['D.D.D.D.s.x.s.xx','D.D.D.D.s.x.s.xx','D.x.s.x.D.D.s.x.','D.D.s...D.D.s.xx','D.D.D.D.s.x.s.xx','D.D.D.D.s.x.s.xx','D.x.s.x.D.D.s.x.','D.D.s.s.dddds.s.'],ba:'r.......f.......',bi:'tub',co:'',ci:'tro'},
  B:{ld:'pic',up:12,m2:'wood',mel:'7 8 9 8 7 . 4 . | 5 6 7 6 5 . 2 . | 3 4 5 4 3 . 5 . | 4 . 4 4 4 . . . | 7 8 9 8 7 . 9 . | 10 9 8 7 8 . 5 . | 6 . 8 . 6 . 8 . | 9 . 8 . 7 . . .',ch:[0,3,3,4,0,1,6,0],
   dr:['D..xs.x.D.D.s.x.','D..xs.x.D.D.s.x.','D..xs.x.D.D.s.x.','D.D.D.D.s.s.s...','D..xs.x.D.D.s.x.','D..xs.x.D.D.s.x.','D..xs.x.D.D.s.x.','D.D.D.D.s.d.sdss'],ba:'r...f...r...f...',bi:'tub',co:'..p...p...p...p.',ci:'tro'}},
 // ボス：同じ 楽隊で もっと 速く、太鼓も 重く
 boss:{bpm:156,root:57,sc:[0,2,3,5,7,8,11],bt:16,g:.7,fm:'AABA',
  A:{ld:'rap',h3:1,m2:'rapL',mel:'7 7 . 7 6 _ . . | 7 7 . 7 8 _ . . | 9 . 8 . 7 . 6 . | 4 _ . 4 4 . . . | 7 7 . 7 6 _ . . | 7 7 . 7 10 _ . . | 9 . 8 . 6 . 8 . | 7 _ . 7 7 . . .',ch:[0,4,5,4,0,3,4,0],
   dr:['E.D.D.x.E..DD.s.','E.D.D.x.E..DD.s.','E.x.s.D.E.x.s.D.','E.E.s.x.ddddE.s.','E.D.D.x.E..DD.s.','E.D.D.x.E..DD.s.','E.x.s.D.E.x.s.D.','E.E.s.ssddddEEE.'],ba:'r...r...r...f...',bi:'tub',co:'',ci:'tro'},
  B:{ld:'rapL',m2:'wood',mel:'0 . 0 2 . 2 4 . | 3 . 3 5 . 5 4 . | 0 . 0 2 . 2 7 . | 6 . 4 . 6 . 8 . | 7 . 9 . 7 . 4 . | 5 . 7 . 5 . 2 . | 3 4 5 7 6 4 6 8 | 7 . 7 . 7 . . .',ch:[0,3,0,4,0,5,3,0],
   dr:['E..DE..DE.D.s.x.','E..DE..DE.D.s.x.','E..DE..DE.D.s.x.','E.E.E.E.s.s.ssss','E.D.s.D.E.D.s.x.','E.D.s.D.E.D.s.x.','E.D.s.D.E.D.s.x.','E.E.E.E.ddddEEE.'],ba:'r..r..r.r...f...',bi:'tub',co:'....p.......p.p.',ci:'tro'}},
 // 勝った あと：おどりたく なる ポルカ
 kachi:{bpm:140,root:60,sc:[0,2,4,5,7,9,11],bt:16,g:.82,fm:'AB',
  A:{ld:'rap',h3:1,m2:'box',mel:'7 . 4 5 . 4 2 . | 4 . 2 3 . 2 0 . | 1 . 3 5 . 3 1 . | 4 . 4 . 4/5 6 4 . | 7 . 4 5 . 4 2 . | 4 . 7 9 . 7 8 . | 8 . 6 5 . 6 8 . | 7 . 7 . 7 . . .',ch:[0,0,1,4,0,0,4,0],
   dr:['D.t.k.t.D.t.k.t.','D.t.k.t.D.t.k.t.','D.t.k.t.D.t.k.t.','D.t.k.t.D.D.k.ss','D.t.k.t.D.t.k.t.','D.t.k.t.D.t.k.t.','D.t.k.t.D.t.k.t.','D.D.k.k.k...ddss'],ba:'r.......f.......',bi:'tub',co:'....p.......p...',ci:'tro'},
  B:{ld:'pic',up:12,m2:'box',mel:'9 . 9 10 9 . 7 . | 8 . 8 9 8 . 6 . | 7 . 7 8 7 . 5 . | 4 . 5 . 6 . . . | 9 . 9 10 9 . 7 . | 10 . 10 11 10 . 8 . | 11 9 10 8 9 7 8 6 | 7 . 7 . 7 . . .',ch:[0,4,5,4,0,1,4,0],
   dr:['D.t.k.t.D.t.k.tt','D.t.k.t.D.t.k.tt','D.t.k.t.D.t.k.tt','D.t.k.t.k.k.k...','D.t.k.t.D.t.k.tt','D.t.k.t.D.t.k.tt','D.t.k.t.D.t.k.tt','D.D.k.k.k...ddss'],ba:'r.......f.......',bi:'tub',co:'..p...p...p...p.',ci:'tro'}},
 // 負けた あと：やさしく「また がんばろう」
 mata:{bpm:96,root:65,sc:[0,2,4,5,7,9,11],bt:12,g:1,fm:'A',
  A:{ld:'box',mel:'2 . 4 5 . 4 | 2 . 4 7 . . | 5 . 4 3 . 1 | 2 . . . . . | 2 . 4 5 . 7 | 9 . 7 5 . . | 4 3 2 3 . 1 | 0 . . 4 . .',ch:[0,3,4,0,0,5,4,0],dr:[''],ba:'r...........',bi:'boxL',co:'....p...p...',ci:'har'}},
 // 町：オルゴールの 三拍子
 home:{bpm:80,root:60,sc:[0,2,4,5,7,9,11],bt:12,g:.9,fm:'AAB',
  A:{ld:'box',mel:'4 . 7 9 . 7 | 4 . 3 2 . . | 1 . 4 3 . 1 | 2 . . . . . | 4 . 7 9 . 11 | 10 . 9 7 . . | 5 4 3 1 . 6 | 7 . . . . .',ch:[0,3,1,0,0,5,3,4],dr:[''],ba:'r...........',bi:'boxL',co:'....p...p...',ci:'har'},
  B:{ld:'box',m2:'har',mel:'7 . 9 11 . 9 | 8 . 7 5 . . | 6 . 8 10 . 8 | 7 . . 4 . . | 5 . 7 9 . 7 | 4 . 5 7 . . | 3 . 5 4 . 1 | 0 . . . . .',ch:[0,3,4,0,3,0,4,0],dr:[''],ba:'r.....f.....',bi:'boxL',co:'..p...p...p.',ci:'har'}},
 // ガチャ：おもちゃシリーズと 同じ ふし
 gacha:{bpm:138,root:65,sc:[0,2,4,5,7,9,11],bt:16,g:.8,fm:'A',
  A:{ld:'box',mel:'4 . 7 . 9 . 7 . | 8 . 6 . 4 . . . | 3 . 5 . 7 . 5 . | 4 . 2 . 4 . . . | 11 . 14 . 16 . 14 . | 15 . 13 . 11 . . . | 10 . 12 . 14 . 12 . | 11 . 9 . 11 . . .',ch:[0,4,3,0,0,4,3,0],dr:['w...h...w.w.h...'],ba:'r.......f.......',bi:'piz',co:'....p.......p...',ci:'har'}},
 // 台所：もっきんと スプーン。トコトコ
 w2:{bpm:104,root:55,sc:[0,2,4,5,7,9,10],bt:16,g:1.32,fm:'AAB',
  A:{ld:'wood',up:12,mel:'7 . 9 7 5 . 4 . | 5 . 7 . 4 . . . | 3 4 5 . 7 . 5 . | 4 . 2 . 1 . . . | 7 . 9 7 5 . 4 . | 5 7 9 . 11 . . . | 10 . 9 . 7 5 4 5 | 7 . . 4 7 . . .',ch:[0,3,6,4,0,5,3,0],dr:['w...h...w.w.h...','w...h...w.w.h.hh'],ba:'r.......f.......',bi:'piz',co:'....p.......p...',ci:'piz'},
  B:{ld:'har',up:12,m2:'wood',mel:'4 . 5 6 7 . . . | 6 . 5 4 5 . . . | 3 . 4 5 6 . 4 . | 5 . . . 4 . . . | 4 . 5 6 7 . 9 . | 8 . 7 6 7 . . . | 5 . 7 . 6 . 4 . | 7 . 4 . 7 . . .',ch:[0,3,6,3,0,4,3,0],dr:['w..ww...w..wh...'],ba:'r...f...r...f...',bi:'piz',co:'..p...p...p...p.',ci:'piz'}},
 // おふろ：ぷくぷく ゆらゆら
 w6:{bpm:72,root:65,sc:[0,2,4,5,7,9,11],bt:12,g:.81,fm:'AAB',
  A:{ld:'mar',mel:'4 . 6 7 . 6 | 4 . 2 5 . . | 4 . 6 7 . 9 | 7 . 6 4 . . | 5 . 7 9 . 7 | 4 . 6 7 . . | 3 4 5 6 7 8 | 7 . . 4 . .',ch:[0,3,0,4,3,0,4,0],dr:['b.......b...','......b.....'],ba:'r.....f.....',bi:'mar',co:'..p.p...p.p.',ci:'har'},
  B:{ld:'har',up:12,m2:'mar',mel:'9 . . 8 . 7 | 8 . . 6 . . | 7 . . 6 . 5 | 6 . . 4 . . | 5 . 6 7 . 9 | 8 . 7 6 . . | 5 . 4 3 . 1 | 0 . . . . .',ch:[0,4,5,4,3,4,1,0],dr:['b..b....b...'],ba:'r.....f.....',bi:'mar',co:'..p.p...p.p.',ci:'har'}},
 // 庭：口ぶえで おさんぽ
 w5:{bpm:112,root:62,sc:[0,2,4,5,7,9,11],bt:16,g:.75,fm:'AAB',
  A:{ld:'pic',up:12,mel:'4 . 7 . 9 . 11 . | 9 7 . 9 7 . 4 . | 5 . 7 . 9 . 7 5 | 4 . . 2 4 . . . | 4 . 7 . 9 . 11 . | 12 . 11 9 11 . 9 . | 7 9 11 9 7 5 4 2 | 7 . 4 . 7 . . .',ch:[0,5,3,4,0,3,4,0],dr:['t...t.t.t...t.t.'],ba:'r.......f.......',bi:'piz',co:'..p.p.p...p.p...',ci:'har'},
  B:{ld:'box',m2:'har',mel:'7 . 6 7 8 . 4 . | 7 . 6 7 9 . . . | 8 . 7 8 9 . 5 . | 8 . . . 6 . . . | 7 . 6 7 8 . 9 . | 10 . 9 8 9 . 7 . | 8 . 6 . 4 . 6 . | 7 . . . . . . .',ch:[0,5,1,4,0,3,4,0],dr:['t.......t.t.....'],ba:'r.......f.......',bi:'piz',co:'....p.......p...',ci:'har'}},
 // 本だな：ひそひそ。時計が チクタク
 w3:{bpm:88,root:64,sc:[0,2,4,7,9],bt:16,g:1.62,fm:'AAB',
  A:{ld:'piz',up:12,mel:'5 . . 4 . . 2 . | 3 . 4 . 5 . . . | 7 . . 5 . . 4 . | 3 . 2 . 3 . . . | 5 . . 4 . . 2 . | 3 . 5 . 8 . . . | 7 . 5 . 4 . 3 . | 5 . . . 5 . . .',ch:[0,2,3,1,0,2,3,0],dr:['h.......w.......'],ba:'r...............',bi:'har',co:'........p.......',ci:'boxL'},
  B:{ld:'har',up:12,m2:'boxL',mel:'5 . 7 . 8 . . . | 7 . 5 . 4 . . . | 5 . 7 . 9 . 8 . | 7 . . . . . . . | 5 . 7 . 8 . . . | 10 . 8 . 7 . . . | 5 . 4 . 3 . 2 . | 0 . . . . . . .',ch:[0,3,2,3,0,2,3,0],dr:['h.......w.....w.'],ba:'r.......f.......',bi:'piz',co:'',ci:'har'}},
 // 屋根うら：夜。ぽつり ぽつり
 w7:{bpm:80,root:60,sc:[0,2,3,5,7,8,11],bt:16,g:1.25,fm:'AAB',
  A:{ld:'cel',up:12,mel:'7 . . 7 6 . 7 . | 4 . . . 2 . 4 . | 5 . . 5 4 . 5 . | 2 . . . 1 . 2 . | 7 . . 7 6 . 7 . | 9 . . . 7 . 9 . | 8 . 7 . 5 . 4 . | 6 . 8 . 7 . . .',ch:[0,0,3,4,0,5,3,4],dr:['e..e............'],ba:'r...............',bi:'boxL',co:'........p.......',ci:'har'},
  B:{ld:'har',up:12,m2:'cel',mel:'0 . 2 . 4 . . . | 5 . 4 . 2 . . . | 3 . 5 . 7 . 5 . | 6 . . . 4 . . . | 7 . 6 . 7 . 9 . | 8 . 7 . 5 . . . | 4 . 5 . 4 . 1 . | 0 . . . . . . .',ch:[0,3,3,4,0,3,4,0],dr:['e..e....h...h...'],ba:'r.......f.......',bi:'boxL',co:'....p.......p...',ci:'piz'}},
 // 公園：スキップ。口ぶえみたいな ピッコロと、手びょうし
 w9:{bpm:120,root:65,sc:[0,2,4,5,7,9,11],bt:16,g:.74,fm:'AABA',
  A:{ld:'pic',up:12,m2:'box',mel:'4 . 4 5 4 . 2 . | 4 . 7 . 9 . 7 . | 5 . 5 7 5 . 4 . | 2 . 4 . 2 . . . | 4 . 4 5 4 . 2 . | 4 . 7 . 11 . 9 . | 8 . 7 5 4 . 6 . | 7 . 7 . 7 . . .',ch:[0,0,3,4,0,5,4,0],dr:['D.t.k.t.D.tDk.t.','D.t.k.t.D.t.k.kt'],ba:'r.....r.f.......',bi:'tub',co:'..p...p...p...p.',ci:'piz'},
  B:{ld:'mar',up:12,m2:'har',mel:'9 . 7 . 5 . 7 . | 9 . 10 . 9 . . . | 8 . 6 . 4 . 6 . | 8 . 9 . 8 . . . | 7 . 5 . 3 . 5 . | 7 . 9 . 11 . 9 . | 8 . 9 8 6 . 4 . | 6 . . . 8 . . .',ch:[3,3,4,4,3,0,1,4],dr:['D.t.w.t.D.t.w.t.'],ba:'r.......f.......',bi:'tub',co:'..p.p.....p.p...',ci:'har'}},
 // 商店街：にぎやかに スキップ
 w10:{bpm:132,root:67,sc:[0,2,4,5,7,9,11],bt:16,g:.72,fm:'AABA',
  A:{ld:'mar',up:12,m2:'pic',mel:'7 . 5 4 2 . 4 . | 5 . 4 2 0 . . . | 1 . 2 4 5 . 7 . | 6 . 5 4 4 . . . | 7 . 5 4 2 . 4 . | 5 . 7 9 7 . . . | 8 . 7 5 6 . 4 . | 7 . 7 . 7 . . .',ch:[0,5,1,4,0,3,4,0],dr:['D.t.k.tkD.t.k.t.','D.t.k.t.D.tDk.kt'],ba:'r...f...r...f...',bi:'tub',co:'..p...p...p.p...',ci:'box'},
  B:{ld:'tro',up:12,m2:'mar',mel:'9 . 9 10 9 . 7 . | 8 . 7 . 5 . . . | 7 . 7 8 7 . 5 . | 6 . 5 . 4 . . . | 5 . 7 . 9 . 7 . | 8 . 6 . 4 . . . | 5 4 5 6 7 8 9 10 | 11 . 8 . 11 . . .',ch:[0,1,5,4,5,4,3,4],dr:['D.t.w.t.D.t.w.tw'],ba:'r.......f...r...',bi:'tub',co:'..p.p.....p.p...',ci:'piz'}},
 // 夜の 遊園地：オルゴールの ワルツ。メリーゴーランドが まわる
 w11:{bpm:92,root:63,sc:[0,2,4,5,7,9,11],bt:12,g:.92,fm:'AABA',
  A:{ld:'box',up:12,m2:'har',mel:'4 . 5 4 . 2 | 7 _ . 4 . . | 5 . 7 5 . 3 | 8 _ . 5 . . | 9 . 8 7 . 5 | 7 . 5 4 . 2 | 3 . 4 5 . 6 | 7 _ . 7 . .',ch:[0,0,3,3,5,0,1,4],dr:['D..k.kt..k.k','D..k.kt..k.t'],ba:'r.....f.....',bi:'tub',co:'..p.p...p.p.',ci:'boxL'},
  B:{ld:'pic',up:12,m2:'box',mel:'9 . 9 11 . 9 | 7 . 9 7 _ . | 8 . 8 9 . 8 | 5 . 7 5 _ . | 7 . 8 9 . 10 | 11 . 9 7 . 5 | 6 . 8 6 . 4 | 7 _ . . . .',ch:[5,0,1,3,3,0,4,0],dr:['D..k.kt..k.k','D..k.kt.tk.t'],ba:'r.....f.....',bi:'tub',co:'..p.p...p.p.',ci:'har'}},
 // 水たまりの海：ゆらゆら 舟うた（6/8）
 w9u:{bpm:66,root:62,sc:[0,2,4,5,7,9,11],bt:12,g:.95,fm:'AAB',
  A:{ld:'pic',up:12,m2:'boxL',mel:'4 . 5 7 . 9 | 8 . 7 5 . 4 | 5 . 7 9 . 7 | 8 _ . . . . | 4 . 5 7 . 9 | 11 . 9 7 . 5 | 4 . 5 4 . 2 | 0 _ . . . .',ch:[0,4,3,4,0,3,4,0],dr:['D..t..k..t..'],ba:'r.....f.....',bi:'tub',co:'..p.p...p.p.',ci:'har'},
  B:{ld:'har',up:12,m2:'pic',mel:'9 . 9 10 . 9 | 7 . 7 9 . 7 | 8 . 8 9 . 8 | 6 . . 4 . . | 9 . 9 10 . 11 | 12 . 11 9 . 7 | 8 . 6 5 . 6 | 7 _ . . . .',ch:[3,0,4,4,3,5,4,0],dr:['D..t..k..t.t'],ba:'r.....f.....',bi:'tub',co:'..p.p...p.p.',ci:'boxL'}},
 // 大パレード：楽隊 ぜんいん
 w8:{bpm:126,root:60,sc:[0,2,4,5,7,9,11],bt:16,g:.7,fm:'AABA',
  A:{ld:'rap',h3:1,m2:'box',mel:'4 . 2 4 7 _ . 4 | 8 . 7 . 5 _ . . | 3 . 5 . 8 _ . 5 | 6 . 8 . 4 _ . . | 7 . 7 6 5 . 5 . | 4 . 4 3 2 . 4 . | 3 . 5 . 4 . 6 . | 7 _ . 7 7 . . .',ch:[0,3,1,4,5,0,4,0],
   dr:['D.D.s.x.D.D.s.xx','D.D.s.x.D.D.s.xx','D.D.s.x.D.D.s.xx','D.D.D.D.s.x.s.ss','D.D.s.x.D.D.s.xx','D.D.s.x.D.D.s.xx','D.D.s.x.D.D.s.xx','D.D.s.s.dddds.C.'],ba:'r...f...r...f...',bi:'tub',co:'..p...p...p...p.',ci:'tro'},
  B:{ld:'pic',up:12,m2:'box',mel:'7 . 9 8 7 . 4 . | 5 . 7 6 5 . . . | 6 . 8 7 6 . 4 . | 7 . 6 5 4 . . . | 7 . 9 8 7 . 11 . | 10 . 9 8 9 . 7 . | 8 7 6 5 4 5 6 8 | 7 . 7 . 7 . . .',ch:[0,3,4,0,0,3,4,0],
   dr:['D.t.s.t.D.t.s.t.','D.t.s.t.D.t.s.t.','D.t.s.t.D.t.s.t.','D.t.s.t.D.D.s.ss','D.t.s.t.D.t.s.t.','D.t.s.t.D.t.s.t.','D.t.s.t.D.t.s.t.','D.D.D.D.ssddssC.'],ba:'r...f...r...f...',bi:'tub',co:'..p...p...p...p.',ci:'tro'}},
 // オープニング。1 町の 朝（大パレードの ふしを 口ぶえで）、2 夜（同じ ふしを オルゴールで ゆっくり）、3 出発（ラッパの 行進曲から、大パレードの ふしへ）
 op1:{bpm:126,root:60,sc:[0,2,4,5,7,9,11],bt:16,g:.72,fm:'A',
  A:{ld:'pic',up:12,m2:'box',mel:'4 . 2 4 7 _ . 4 | 8 . 7 . 5 _ . . | 3 . 5 . 8 _ . 5 | 6 . 8 . 4 _ . . | 7 . 7 6 5 . 5 . | 4 . 4 3 2 . 4 . | 3 . 5 . 4 . 6 . | 7 _ . 7 7 . . .',ch:[0,3,1,4,5,0,4,0],dr:['D.t.s.t.D.t.s.t.','D.t.s.t.D.t.s.tt','D.t.s.t.D.t.s.t.','D.t.s.t.D.D.s.ss'],ba:'r...f...r...f...',bi:'tub',co:'..p...p...p...p.',ci:'har'}},
 op2:{bpm:72,root:60,sc:[0,2,4,5,7,9,11],bt:12,g:1.05,fm:'AB',
  A:{ld:'box',mel:'4 . 2 4 7 . | . . . 4 . . | 8 . 7 5 . . | . . . . . . | 3 . 5 8 . 5 | 6 . . 4 . . | 2 . 4 5 . 4 | 2 . . . . .',ch:[5,5,3,3,1,4,3,0],dr:[''],ba:'r...........',bi:'boxL',co:'....p...p...',ci:'har'},
  B:{ld:'cel',mel:'5 . 4 2 . . | 4 . . . . . | 5 . 6 7 . . | 6 . . 4 . . | 7 . 6 4 . . | 5 . . . . . | 4 . 3 4 . 6 | 7 . . . . .',ch:[3,0,3,4,5,3,4,0],dr:[''],ba:'r...........',bi:'boxL',co:'..p.p...p...',ci:'har'}},
 op3:{bpm:132,root:60,sc:[0,2,4,5,7,9,11],bt:16,g:.68,fm:'AB',
  A:{ld:'rap',h3:1,mel:'. . . . . . 4/4 4 | 7 _ . 4 7 . 8 . | 9 _ . 9 8 . 7 . | 8 . 5 . 5 _ . . | 5 . 5/6 7 8 . 7 . | 9 . 7 . 4 _ . . | 5 . 6 . 7 . 8 . | 9 _ 8 7 8 . 8/8 8',ch:[0,0,5,3,3,0,1,4],
   dr:['................','D.D.s.x.D.D.s.xx','D.D.s.x.D.D.s.xx','D.D.s.x.D.D.s.ss','D.D.s.x.D.D.s.xx','D.D.s.x.D.D.s.xx','D.D.s.x.D.D.s.xx','D.D.s.s.ddddsCss'],ba:'r...f...r...f...',bi:'tub',co:'..p...p...p...p.',ci:'tro'},
  B:{ld:'rap',h3:1,m2:'box',mel:'4 . 2 4 7 _ . 4 | 8 . 7 . 5 _ . . | 3 . 5 . 8 _ . 5 | 6 . 8 . 4 _ . . | 7 . 7 6 5 . 5 . | 4 . 4 3 2 . 4 . | 3 . 5 . 4 . 6 . | 7 _ . 7 7 . . .',ch:[0,3,1,4,5,0,4,0],
   dr:['D.D.s.t.D.D.s.tt','D.D.s.t.D.D.s.tt','D.D.s.t.D.D.s.tt','D.D.D.D.s.t.s.ss','D.D.s.t.D.D.s.tt','D.D.s.t.D.D.s.tt','D.D.s.t.D.D.s.tt','D.D.s.s.dddds.C.'],ba:'r...f...r...f...',bi:'tub',co:'..p...p...p...p.',ci:'tro'}}
};
// 楽器。(高さ, 時こく, 大きさ, 長さ秒)。のばしても 0.36秒まで（うー と 鳴らさない）
const INS={
 box:(m,T,v)=>box(m,T,.058*v,1.2),boxL:(m,T,v)=>box(m,T,.05*v,1.4),
 wood:(m,T,v)=>wood(m,T,.075*v),
 // ラッパ：ぷっ と 口を 切って 短く。戦いの お知らせの ラッパより 低くて まるい
 rap:(m,T,v,L)=>{const f=N(m),d=Math.min(.3,L*.62);au.tone({type:'square',f:f*.93,to:f,sl:.028,d,r:.05,a:.01,v:.028*v,lp:Math.min(2600,f*4.5),lpt:Math.min(1700,f*3),t:T});au.tone({type:'triangle',f:f*.93,to:f,sl:.028,d,r:.05,a:.01,v:.05*v,t:T})},
 rapL:(m,T,v,L)=>{const f=N(m-12),d=Math.min(.24,L*.6);au.tone({type:'sawtooth',f:f*.95,to:f,sl:.025,d,r:.05,a:.01,v:.05*v,lp:1100,t:T})},
 tro:(m,T,v)=>au.tone({type:'square',f:N(m),d:.055,r:.05,a:.008,v:.015*v,lp:1300,t:T}),
 tub:(m,T,v)=>au.tone({type:'triangle',f:N(m-12)*.96,to:N(m-12),sl:.03,d:.12,r:.09,a:.01,v:.13*v,lp:700,t:T}),
 pic:(m,T,v,L)=>au.tone({type:'sine',f:N(m)*.97,to:N(m),sl:.02,d:Math.min(.22,L*.6),r:.06,a:.012,v:.046*v,rev:.2,t:T}),
 har:(m,T,v)=>au.tone({type:'triangle',f:N(m),d:.01,r:.5,pl:1,v:.05*v,t:T,rev:.25}),
 piz:(m,T,v)=>au.tone({type:'triangle',f:N(m),d:.01,r:.2,pl:1,v:.085*v,t:T,rev:.1}),
 mar:(m,T,v)=>{au.tone({type:'sine',f:N(m),d:.01,r:.6,pl:1,v:.085*v,t:T,rev:.3});au.tone({type:'sine',f:N(m)*4,d:.004,r:.08,pl:1,v:.02*v,t:T})},
 cel:(m,T,v)=>{au.tone({type:'sine',f:N(m),d:.01,r:1.3,pl:1,v:.05*v,t:T,rev:.6});au.tone({type:'sine',f:N(m)*2.76,d:.005,r:.25,pl:1,v:.012*v,t:T})}
};
const DRM={
 D:(T,v)=>{au.tone({f:135,to:54,sl:.1,d:.06,r:.16,pl:1,v:.3*v,t:T});au.tone({type:'triangle',f:470,to:215,sl:.05,d:.03,r:.1,pl:1,v:.21*v,t:T});au.noise({t:T,d:.05,f:900,v:.13*v,q:.8})},
 E:(T,v)=>{au.tone({f:112,to:42,sl:.12,d:.08,r:.2,pl:1,v:.38*v,t:T});au.tone({type:'triangle',f:400,to:170,sl:.06,d:.04,r:.12,pl:1,v:.27*v,t:T});au.noise({t:T,d:.06,f:760,v:.16*v,q:.8})},
 e:(T,v)=>au.tone({f:90,to:52,sl:.1,d:.06,r:.16,pl:1,v:.16*v,t:T}),
 d:(T,v)=>au.tone({type:'triangle',f:520,to:290,sl:.07,d:.03,r:.1,pl:1,v:.17*v,t:T}),
 s:(T,v)=>au.noise({t:T,d:.1,f:2300,v:.13*v,q:.6}),x:(T,v)=>au.noise({t:T,d:.04,f:2600,v:.06*v,q:.7}),
 h:(T,v)=>au.noise({t:T,d:.03,f:5200,v:.03*v,ft:'highpass'}),t:(T,v)=>au.noise({t:T,d:.07,f:7000,v:.036*v,ft:'highpass'}),
 k:(T,v)=>{au.noise({t:T,d:.07,f:1500,v:.12*v,q:1.2});au.noise({t:T+.012,d:.05,f:1900,v:.08*v,q:1.2})},
 w:(T,v)=>au.tone({type:'triangle',f:1040,d:.004,r:.05,pl:1,v:.05*v,t:T}),b:(T,v)=>au.tone({type:'sine',f:420,to:820,sl:.07,d:.05,r:.05,v:.03*v,t:T}),
 C:(T,v)=>au.noise({t:T,d:.4,f:5200,v:.06*v,ft:'highpass'})
};
let songK='',songL=null;
const songP=s=>{for(const q of new Set(s.fm)){const p=s[q];if(p.nt)continue;p.nt=p.mel.split('|').map(b=>{const o=[],L=b.trim().split(/\s+/);L.forEach((x,i)=>{if(x==='.'||x==='_')return;let l=1;while(L[i+l]==='_')l++;const c=x.split('/');c.forEach((y,j)=>o.push([i*2+j,+y,c.length>1?1:l*2]))});return o})}};
const songF=s=>{songP(s);const st=60/s.bpm/4,nt=d=>{const n=s.sc.length;return s.root+s.sc[((d%n)+n)%n]+12*Math.floor(d/n)},G=s.g;
 return[st,(n,T)=>{const i=n%s.bt,B=n/s.bt|0,P=s[s.fm[(B>>3)%s.fm.length]],b=B%8,c=P.ch[b%P.ch.length],up=P.up||0;
  for(const[p,d,l]of P.nt[b%P.nt.length])if(p===i){const L=l*st,m=nt(d)+up;INS[P.ld](m,T,G,L);if(P.h3)INS[P.ld](nt(d-2)+up,T,G*.5,L);if(P.m2)INS[P.m2](m,T,G*.55,L)}
  const D=P.dr[b%P.dr.length][i];if(D&&D!=='.')DRM[D](T,G*(i%4?.85:1));
  const q=P.ba[i];if(q&&q!=='.')INS[P.bi](nt(q==='f'?c+4:c)-(q==='f'?12:0)-(s.root>62?12:0),T,G*.9);
  if(P.co&&P.co[i]==='p')for(const d of[0,2,4])INS[P.ci](nt(c+d),T,G*.55)}]};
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
let kaH=0;const kaHold=sec=>{const T=au.now;kaH=T?T+sec:0;if(T&&au.bus)for(const o of[au.bus,au.send]){o.gain.cancelScheduledValues(T);o.gain.setTargetAtTime(0,T,.02);o.gain.setTargetAtTime(1,kaH-.04,.006)}}; // レベルアップの 音の 間だけ 結果の 曲を まつ
// k：1 勝ち、2 ボスに 勝ち、0 負け
function playEnd(k){const boss=k===2;au.cut();songK=k?'kachi':'mata';if(songL)songL.stop();au.newBus(boss?.75:.12);kaH=0;const[st,f]=songF(SONG[songK]),w=boss?.75:.1,L0=Math.ceil((boss?3.15:k?1.65:1.55)/st);let F0=L0;songL=au.loop(st,(n,T)=>{if(n===0){au.ch=2;au.gn=SETR.end;k?fanf(T,boss):pusun(T);au.ch=0;au.gn=1}if(n<F0)return;if(T<kaH){F0=n+1;return}f(n-F0,T)},au.now?au.now+w:0,.25)}
// ---- 効果音の 大きさを そろえる：SETR ばいりつ（数は 計算で 合わせた。前と 今の 間）。SE の 中で 鳴った 音は ぜんぶ 効果音の 道へ
let abT=-9; // さいごの お知らせ・号令の 時こく
const SETR={tap:1.17,ok:1.05,no:1.35,drop:1.09,coin:1.48,voice:1.15,up:.9,lid:1.18,knob:1.88,kap:1.37,sleep:1,wave0:.97,wave:1.45,wob:1.67,up2:1.11,hit:1.76,drum:1.13,punch:1,die:1.17,pop:.92,boom0:1.08,boom1:.84,boom2:.71,wazaarea:.99,wazastun:.82,wazaline:.92,wazabuff:.91,ant:1.11,anm:1.03,ann:.83,ano:1.15,goreit:.67,gorein:.99,goreio:.82,mamo:.63,deai0:.36,deai1:1.12,'deai-1':.65,deai2:.5,gattaiko:1.14,gattama:1.04,gattou:1.17,gatrobo:1.23,gatdtaiko:.89,gatdrobo:.83,gold:.85,lvup:.7,rare1:.83,rare2:.78,rare3:.75,win:.79,bossdie:.92,end:.79,rappa:1.42},
 // 3＝お知らせの 道：つぎの 音が 来たら 前の 音を 止める（かさなって にごらない ように）
 SECH={an:3,gat:3,deai:3};
for(const k in SE)if(typeof SE[k]==='function'){const f=SE[k];SE[k]=(...a)=>{const c=au.ch,g=au.gn;au.ch=SECH[k]||1;if(au.ch===3||k==='gorei'||k==='mamo'||k==='gatd'){au.cut();abT=au.now}au.gn=SETR[k+a[0]]||SETR[k]||1;try{return f.apply(SE,a)}catch(e){au.miss('SE.'+k+'('+a.join()+') '+(e&&e.message))}finally{au.ch=c;au.gn=g}}}
