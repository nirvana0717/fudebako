// 音：こうか音と 曲。ぜんぶ その場で 作る
'use strict';
const koto=(m,T,v=.13,r=1)=>{au.tone({type:'triangle',f:mtof(m)*1.012,to:mtof(m),sl:.05,d:.02,r:1.0*r,pl:1,v,t:T,rev:.45});au.tone({type:'sawtooth',f:mtof(m),d:.01,r:.2*r,pl:1,v:v*.32,lp:3400,t:T})};
const taiko=(v=.6,T=0,f=150)=>{au.tone({f,to:f*.35,sl:.16,d:.12,r:.5,pl:1,v,t:T||au.now,rev:.3});au.noise({t:T||au.now,d:.06,f:300,v:v*.4,ft:'lowpass'})};
const shaku=(m,T,d,v=.07)=>{au.tone({type:'sine',f:mtof(m)*.965,to:mtof(m),sl:.12,d,a:.09,r:.3,v,vib:6,vr:5,t:T,rev:1});au.tone({type:'triangle',f:mtof(m),d,a:.12,r:.25,v:v*.4,t:T,rev:.8});au.noise({t:T,d:d+.2,f:mtof(m)*2,q:3,v:v*.6,a:.08,rev:.4})};
const steel=(v=.25)=>{for(const f of[2100,3170,4230,5480])au.tone({type:'sine',f:f*rnd(.98,1.02),d:.01,r:.7,pl:1,v:v*.3,rev:.6});au.noise({d:.09,f:6500,v,q:.8})};
const PEN=[60,62,64,67,69,72,74,76,79,81,84,86,88,91,93,96];
const SE={lastK:0,
 wipe(){au.noise({d:.5,f:700,to:2600,v:.2,q:.6})},
 tap(){koto(76,au.now,.09,.4)},ok(){koto(72,au.now,.12,.6);koto(79,au.now+.07,.12,.6)},no(){au.tone({type:'triangle',f:180,to:130,d:.12,v:.16})},
 swish(){au.noise({d:.15,f:900,to:5600,v:.2,q:1.3})},
 hit(){au.noise({d:.05,f:3600,v:.22,q:.7});au.tone({type:'triangle',f:320,to:120,d:.05,r:.06,v:.2})},
 kill(n){const T=au.now;if(!T||T-this.lastK<.03)return;this.lastK=T;koto(PEN[Math.min(15,n%16)],T,.11,.5);au.noise({d:.1,f:1400,to:400,v:.2,q:.6});taiko(.22,T,210)},
 crit(){steel(.12)},clang(){steel(.2);au.tone({type:'square',f:900,to:700,d:.05,v:.05})},
 hurt(){taiko(.7);au.noise({d:.22,f:700,to:200,v:.35,q:.6})},boom(){taiko(.8,0,110);au.noise({d:.5,f:500,to:80,v:.5,q:.5,rev:.4})},
 coin(){const T=au.now;if(!T||T-(this.lc||0)<.04)return;this.lc=T;au.tone({type:'sine',f:1568,d:.03,r:.16,pl:1,v:.05});au.tone({type:'sine',f:2093,d:.03,r:.2,pl:1,v:.05,t:T+.05})},
 lv(){[60,64,67,72,76,79,84].forEach((m,i)=>koto(m,au.now+i*.06,.15));taiko(.6)},
 mik(){steel(.3);koto(88,au.now,.14)},heal(){[72,76,81].forEach((m,i)=>koto(m,au.now+i*.07,.08))},
 bolt(){au.noise({d:.22,f:3200,to:500,v:.3,q:.5});au.tone({type:'sawtooth',f:700,to:90,d:.14,v:.08})},
 ogi(){taiko(.9,0,120);au.noise({d:.9,f:300,to:6000,v:.35,q:.6,rev:.6});au.tone({f:55,d:1.1,a:.05,r:.6,v:.25})},
 slash(){au.noise({d:.24,f:1200,to:7000,v:.35,q:1});steel(.16)},
 stamp(){taiko(.7);koto(69,au.now,.15);koto(76,au.now+.1,.15)},
 drop(){au.tone({type:'sine',f:900,to:300,sl:.18,d:.16,r:.2,v:.16,rev:.6})},
 rare(r){const L=[[72,76],[72,76,79],[69,72,76,81,84],[60,64,67,72,76,79,84,88,91]][r];L.forEach((m,i)=>koto(m,au.now+i*.075,.14));if(r>1)taiko(.7);if(r>2){steel(.3);shaku(84,au.now+.6,1.2,.06)}}
};
// 曲：度数の ならび（. は 休み）。8分音ぷ 32こで ひとまわり
const deg=(s,k)=>s.trim().split(/\s+/).map(x=>x==='.'?null:+x);
const SONG={
 home:{bpm:92,root:62,sc:[0,2,4,7,9],mel:'4 . 5 . 7 . 5 4 . . 2 . 4 . . . 2 . 4 . 5 . 4 2 . . 1 . 0 . . .',bas:[0,0,3,2],dr:0,lead:'shaku'},
 0:{bpm:138,root:62,sc:[0,2,4,7,9],mel:'5 . 7 8 7 5 4 . 5 7 5 4 2 . 4 . 5 . 7 8 9 8 7 5 7 . 5 4 5 . . .',bas:[0,3,4,0],dr:2},
 1:{bpm:128,root:60,sc:[0,2,3,7,8],mel:'5 5 . 7 . 5 4 . 5 5 . 8 . 7 5 . 4 4 . 5 . 4 2 . 3 . 4 . 5 . . .',bas:[0,0,3,4],dr:2,tick:1},
 2:{bpm:132,root:64,sc:[0,2,4,7,9],mel:'7 . . 5 4 . 5 . 7 . 9 . 8 . 7 . 5 . . 4 2 . 4 . 5 . 7 . 5 . . .',bas:[0,2,3,0],dr:1},
 3:{bpm:146,root:57,sc:[0,1,5,7,8],mel:'5 7 8 . 7 5 . 4 5 . 7 . 5 4 2 . 5 7 8 . 10 8 . 7 8 7 5 4 5 . . .',bas:[0,1,0,3],dr:3},
 4:{bpm:126,root:59,sc:[0,2,3,7,10],mel:'9 . . 8 . 7 . 5 7 . . . 5 . 4 . 5 . . 7 . 8 . 7 5 . 4 . 5 . . .',bas:[0,4,3,2],dr:1},
 5:{bpm:152,root:57,sc:[0,2,3,7,8],mel:'5 . 5 7 8 . 7 . 5 . 5 7 9 8 7 . 8 . 8 9 10 . 8 . 7 8 7 5 4 . 5 .',bas:[0,0,4,3],dr:3},
 duel:{bpm:116,root:57,sc:[0,1,5,7,8],mel:'. . . . 5 . . . . . . . 7 . 5 . . . . . 4 . . . . . 2 . 4 . . .',bas:[0,0,1,0],dr:4},
 talk:{bpm:76,root:62,sc:[0,2,4,7,9],mel:'4 . . . 5 . . . 7 . . 5 4 . . . 2 . . . 4 . . . 5 . . . . . . .',bas:[0,3,2,3],dr:0,lead:'shaku'},
 end:{bpm:104,root:62,sc:[0,2,4,7,9],mel:'5 . 7 . 9 . 10 9 7 . 5 . 7 . . . 5 . 7 . 9 . 12 . 10 9 7 . 5 . . .',bas:[0,3,4,0],dr:1}
};
function playSong(k){const s=SONG[k],mel=deg(s.mel),step=60/s.bpm/2;const N=d=>{const n=s.sc.length;return s.root+s.sc[((d%n)+n)%n]+12*Math.floor(d/n)};let vol=1;
  const L=au.loop(step,(n,T)=>{const i=n%32,bar=n/32|0,b=i>>3,q=i%8;const m=mel[i];
    if(m!==null&&!(bar%4===3&&i>15&&s.dr>1)){if(s.lead==='shaku'&&(i%4===0))shaku(N(m)+0,T,step*3,.05);else koto(N(m)+(bar%4===2?12:0),T,.085,.7)}
    const bd=s.bas[b];if(s.dr){if(q===0||q===3||(s.dr>1&&q===6))au.tone({type:'triangle',f:mtof(N(bd)-24),d:step*.8,r:.12,v:.15,t:T,lp:700})}else if(q===0)koto(N(bd)-12,T,.08,1.4);if(!s.dr&&q===4)koto(N(bd+2),T,.05,1.2);
    if(s.dr===4){if(q===0)taiko(.32,T);if(i===20||i===23)taiko(.18,T);return}
    if(s.dr){if(q===0)taiko(.3,T);if(q===4)taiko(.2,T,220);if(s.dr>1&&(q===3||q===6))taiko(.13,T,190);if(s.dr>2&&q%2===1)au.noise({t:T,d:.04,f:6000,v:.035,ft:'highpass'})}
    if(s.tick&&q%2===0)au.tone({type:'square',f:q%4?1500:1900,d:.008,r:.02,v:.018,t:T})});
  return L}
