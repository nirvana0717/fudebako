// パンケーキの ぼうし（ガチャ）と、ガチャ券の 絵
'use strict';
Object.assign(KISE,{panke(m){for(let i=0;i<3;i++){const r=.27-i*.025,y=.05+i*.085;m.add(G.la([[0,-.045],[r-.03,-.045],[r,-.01],[r,.015],[r-.03,.045],[0,.045]],20),'#e9a94e',{y,x:i%2?.012:-.012}).add(G.cy(r-.035,r-.035,.008,18),'#c47a2c',{y:y+.045})}m.add(G.sp(.15,12,8),'#d98a1f',{y:.3,sy:.16,r:.1}).add(G.sp(.04,8,6),'#d98a1f',{x:.2,y:.2,z:.13,sy:1.9,r:.1}).add(G.rb(.12,.06,.12,.02),'#fff0a0',{y:.34,ry:.4,e:.1}).add(G.sp(.05,8,6),'#e8323a',{x:.1,y:.35,z:.06,r:.2})}});
IT.panke={n:'パンケーキの ぼうし',sl:0,r:3,g:1,a:.08,h:.08};
const tikI=(x,y,s=1)=>{g.save();g.translate(x,y);g.rotate(-.12);g.scale(s,s);rr(-15,-9.5,30,19,4);g.fillStyle='#ffd84a';g.fill();g.lineWidth=2;g.strokeStyle='#d98a0a';g.stroke();for(const q of[-1,1]){g.beginPath();g.arc(q*15,0,3.6,0,7);g.fillStyle='#fff6e4';g.fill()}g.restore();star5(x,y,6.2*s,'#ee4036')};
