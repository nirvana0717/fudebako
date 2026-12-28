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
 rappa(){if(gate('rap',400))[67,72,76,79].forEach((m,i)=>au.tone({type:'square',f:N(m),d:i===3?.24:.07,r:.06,v:.04,lp:2600,t:au.now+i*.085}))},cnt(i){box(i?72+i*4:84,0,.1,.3);wood(60,0,.12)},big(){const T=au.now;[60,64,67,72,76,79,84,88,91,96,100,103].forEach((m,i)=>box(m,T+i*.055,.13,1.2));dub(.5,T);dub(.5,T+.7);for(const m of[72,76,79,84])box(m,T+.7,.09,1)},gold(){const T=au.now;[72,76,79,84,88,91,96].forEach((m,i)=>box(m,T+i*.06,.12,1.1));dub(.4,T+.42)},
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
 // のびる 音（サイレンや ブザーの ような「うー」）は 使わない。オルゴールで 短く
 upg(){[79,84,88,91,96].forEach((m,i)=>box(m,au.now+i*.055,.09,.35))},
 crack(){au.noise({d:.09,f:2600,v:.2,q:.5});dub(.3,0,170)},
 rare(r){r=Math.min(3,r);const L=[[76,79],[72,76,79,84],[72,76,79,84,88,91],[60,67,72,76,79,84,88,91,96,100,103]][r];L.forEach((m,i)=>box(m,au.now+i*.07,.15,1.3));if(r>1){dub(.35);for(const m of[72,76,79])box(m,au.now+L.length*.07,.07,.9)}if(r>2){const T=au.now+.85;for(let i=0;i<14;i++)box(PENT[i],T+i*.05,.07)}}
};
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
 gacha:{bpm:138,root:65,sc:[0,2,4,5,7,9,11],st:8,mel:'4 . 7 . 9 . 7 . | 8 . 6 . 4 . . . | 3 . 5 . 7 . 5 . | 4 . 2 . 4 . . .',ch:[0,4,3,0],kit:1,lead:'box'}
};
let songK='',songL=null;
function playSong(k){if(songK===k&&songL)return;songK=k;if(songL)songL.stop();au.newBus();const s=SONG[k];if(!s)return;const bars=s.mel.split('|').map(b=>b.trim().split(/\s+/).map(x=>x==='.'?null:+x));const step=60/s.bpm/2;const nt=d=>{const n=s.sc.length;return s.root+s.sc[((d%n)+n)%n]+12*Math.floor(d/n)};
  songL=au.loop(step,(n,T)=>{const i=n%s.st,B=n/s.st|0,b=B%bars.length,rep=B/bars.length|0,m=bars[b][i],c=s.ch[b];
    if(m!==null&&m!==undefined){const q=nt(m)+(rep%2?12:0);if(s.lead!=='wood')box(q,T,.06,1.3);if(s.lead!=='box')wood(q,T,.07)}
    if(s.st===6){if(i===0)box(nt(c)-12,T,.05,1.6);if(i===2||i===4)box(nt(c+(i===2?2:4)),T,.026,1);return}
    if(i%4===0)au.tone({type:'triangle',f:N(nt(c)-24+(i===4?7:0)),d:step*.9,r:.1,v:.14,t:T,lp:600});if(i%4===2)for(const d of[0,2,4])box(nt(c+d),T,.016,.3);
    if(s.kit>=1){if(i===0||(s.kit>2&&i===3)||(s.kit===2&&i===5))dub(.24,T,130);if(i===4)snr(.06,T);if(i%2)tick(T,.018);if(s.kit>2){if(i===4)snr(.1,T);if(i===7&&b%2)snr(.06,T)}if(s.kit===2&&(i===2||i===6))au.tone({type:'square',f:1700,d:.006,r:.02,v:.014,t:T})}})}

// 音の つぶ：n こ目までを オルゴールで 鳴らす。上に ならぶ 20この つぶも いっしょに 光る
let tubuT=[];const tubuOff=()=>{for(const t of tubuT)clearTimeout(t);tubuT=[];const e=document.querySelector('.tubu');if(e)e.remove()};
const tubuBar=n=>`<div class="tubu"><b>${n}<small>／20</small></b><p>${TUBU.map((q,i)=>`<i class="${i<n?'':'no'}" style="--y:${Math.round((79-q[0])*1.4)}px;--c:hsl(${i*18} 78% 58%)"></i>`).join('')}</p></div>`;
const tubuPlay=n=>{tubuOff();playSong('');const d=document.createElement('div');d.innerHTML=tubuBar(n);const e=d.firstChild;document.getElementById('ui').append(e);const I=e.querySelectorAll('i'),st=.3;let T=.35;TUBU.slice(0,n).forEach(([m,l],i)=>{const t=T;tubuT.push(setTimeout(()=>{box(m,0,.17,1.7);if(i%5===0||l>2)box(m-(m%12===11?16:m%12===2?19:m%12===9?12:24),0,.07,1.6);I[i].classList.remove('hit');void I[i].offsetWidth;I[i].classList.add('hit')},t*1000));T+=l*st});return T+1};
