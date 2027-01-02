// 字・ボタン（canvas 2D）。おもちゃシリーズの 画面の 部品と 同じ 作り
'use strict';
const W=402,H=874,INK='#43270f',NV='rgba(24,18,54,.86)';let g,K=3;
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
const T=(s,x,y,z,c,f='Pop',a='left',o)=>{g.font=`${z}px ${f}`;g.textAlign=a;g.textBaseline='alphabetic';if(o){g.lineJoin='round';g.lineWidth=o[1];g.strokeStyle=o[0];g.strokeText(s,x,y)}g.fillStyle=c;g.fillText(s,x,y)};
const tw=(s,z,f='Pop')=>{g.font=`${z}px ${f}`;return g.measureText(s).width};
const sh=(b,y,c='rgba(30,12,40,.38)')=>{g.shadowColor=c;g.shadowBlur=b*K;g.shadowOffsetY=y*K},ns=()=>{g.shadowColor='rgba(0,0,0,0)';g.shadowBlur=0;g.shadowOffsetY=0};
const star=(x,y,r,c)=>{g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.46:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fillStyle=c;g.fill()};
const coin=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle='#ffc928';g.fill();g.lineWidth=1.6;g.strokeStyle='#d98f0a';g.stroke();star(x,y+.3,r*.58,'#fff3b0')};
const chip=(x,y,s,ic,z=15,h=34)=>{const w=tw(s,z)+(ic?36:24);rr(x,y,w,h,h/2);g.fillStyle=NV;g.fill();if(ic)ic(x+18,y+h/2);T(s,x+(ic?30:12),y+h/2+z*.37,z,'#fff');return x+w+6};
const panel=(x,y,w,h,r=20,c='#fff6e0',e='#e2b06c')=>{sh(12,4);rr(x,y,w,h,r);g.fillStyle=c;g.fill();ns();rr(x+1.5,y+1.5,w-3,h-3,r-1.5);g.lineWidth=3;g.strokeStyle=e;g.stroke()};
const btn=(x,y,w,h,c,d,r=20)=>{sh(8,5);rr(x,y+5,w,h,r);g.fillStyle=d;g.fill();ns();rr(x,y,w,h,r);const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,c[0]);q.addColorStop(1,c[1]);g.fillStyle=q;g.fill();g.save();rr(x,y,w,h,r);g.clip();rr(x+4,y+3,w-8,h*.36,r*.7);g.fillStyle='rgba(255,255,255,.22)';g.fill();g.restore()};
const bar=(x,y,w,h,u,c)=>{rr(x,y,w,h,h/2);g.fillStyle='#4a3326';g.fill();g.save();rr(x+1.6,y+1.6,w-3.2,h-3.2,h/2);g.clip();g.fillStyle=c;g.fillRect(x,y,w*u,h);g.fillStyle='rgba(255,255,255,.32)';g.fillRect(x,y,w*u,h*.42);g.restore()};
// しるし
const IC={
 ken(x,y,s,c='#fff'){g.save();g.translate(x,y);g.rotate(Math.PI/4);g.fillStyle=c;g.beginPath();g.moveTo(-s*.15,s*.3);g.lineTo(-s*.15,-s*.7);g.lineTo(0,-s*.98);g.lineTo(s*.15,-s*.7);g.lineTo(s*.15,s*.3);g.fill();g.fillStyle='#ffd23a';rr(-s*.44,s*.28,s*.88,s*.18,s*.09);g.fill();g.fillStyle='#8a4f28';rr(-s*.1,s*.44,s*.2,s*.42,s*.08);g.fill();g.restore()},
 tate(x,y,s){const p=q=>{g.beginPath();g.moveTo(x,y-s*q);g.quadraticCurveTo(x+s*.5*q,y-s*.7*q,x+s*.78*q,y-s*.7*q);g.quadraticCurveTo(x+s*.85*q,y+s*.5*q,x,y+s*q);g.quadraticCurveTo(x-s*.85*q,y+s*.5*q,x-s*.78*q,y-s*.7*q);g.quadraticCurveTo(x-s*.5*q,y-s*.7*q,x,y-s*q);g.closePath()};p(1);g.fillStyle='#fff';g.fill();p(.76);g.fillStyle='#2f7be8';g.fill();star(x,y-s*.04,s*.4,'#ffd23a')},
 tue(x,y,s){g.save();g.translate(x,y);g.rotate(.5);g.fillStyle='#e9b67a';rr(-s*.08,-s*.3,s*.16,s*1.25,s*.08);g.fill();star(0,-s*.45,s*.58,'#ffe45a');g.restore();star(x-s*.75,y+s*.1,s*.2,'#fff');star(x+s*.2,y+s*.7,s*.16,'#fff')},
 inori(x,y,s){g.fillStyle='#fff';rr(x-s*.2,y-s*.8,s*.4,s*1.6,s*.12);g.fill();rr(x-s*.8,y-s*.2,s*1.6,s*.4,s*.12);g.fill()},
 ono(x,y,s){g.save();g.translate(x,y);g.rotate(.5);g.fillStyle='#e9b67a';rr(-s*.09,-s*.9,s*.18,s*1.85,s*.08);g.fill();g.fillStyle='#fff';for(const q of[-1,1]){g.beginPath();g.moveTo(q*s*.1,-s*.72);g.quadraticCurveTo(q*s*.55,-s*.8,q*s*.78,-s*.98);g.quadraticCurveTo(q*s*.98,-s*.45,q*s*.78,s*.08);g.quadraticCurveTo(q*s*.55,-s*.12,q*s*.1,-s*.2);g.fill()}g.restore()},
 fuku(x,y,s){g.fillStyle='#fff';rr(x-s*.3,y-s*.95,s*.6,s*.3,s*.1);g.fill();g.beginPath();g.moveTo(x-s*.22,y-s*.7);g.lineTo(x+s*.22,y-s*.7);g.lineTo(x+s*.22,y-s*.4);g.quadraticCurveTo(x+s*.8,y-s*.1,x+s*.75,y+s*.45);g.quadraticCurveTo(x+s*.7,y+s*.9,x,y+s*.9);g.quadraticCurveTo(x-s*.7,y+s*.9,x-s*.75,y+s*.45);g.quadraticCurveTo(x-s*.8,y-s*.1,x-s*.22,y-s*.4);g.fill();g.beginPath();g.moveTo(x-s*.6,y+s*.15);g.lineTo(x+s*.6,y+s*.15);g.quadraticCurveTo(x+s*.66,y+s*.75,x,y+s*.75);g.quadraticCurveTo(x-s*.66,y+s*.75,x-s*.6,y+s*.15);g.fillStyle='#3cc07a';g.fill()},
 hasi(x,y,s){g.strokeStyle='#fff';g.fillStyle='#fff';g.lineCap='round';g.lineJoin='round';g.lineWidth=s*.25;g.beginPath();g.arc(x+s*.32,y-s*.72,s*.23,0,7);g.fill();const L=(...p)=>{g.beginPath();g.moveTo(x+p[0]*s,y+p[1]*s);for(let i=2;i<p.length;i+=2)g.lineTo(x+p[i]*s,y+p[i+1]*s);g.stroke()};L(.12,-.35,-.08,.18);L(-.08,.18,.32,.42,.18,.88);L(-.08,.18,-.32,.55,-.78,.52);L(.12,-.35,.45,-.1,.72,-.25);L(.12,-.35,-.3,-.35,-.45,-.02);g.lineWidth=s*.13;L(-1.15,-.4,-.75,-.4);L(-1.25,-.05,-.85,-.05)},
 menu(x,y){g.fillStyle='#fff';for(const d of[-6.5,0,6.5]){rr(x-10,y+d-1.8,20,3.6,1.8);g.fill()}},
 hata(x,y,s=12,c='#ff6a5a'){g.fillStyle='#fff3d0';g.fillRect(x-s*.5,y-s*.7,s*.16,s*1.5);g.beginPath();g.moveTo(x-s*.34,y-s*.66);g.lineTo(x+s*.62,y-s*.28);g.lineTo(x-s*.34,y+s*.16);g.closePath();g.fillStyle=c;g.fill()}};
const Y=54;
// 題名の ロゴ
const logo=(s,y,z)=>{g.save();sh(10,4,'rgba(20,10,60,.55)');T(s,W/2,y,z,'#fff','Pop','center',['#3a2a8a',z*.26]);ns();const q=g.createLinearGradient(0,y-z*.8,0,y+z*.1);q.addColorStop(0,'#fffbe0');q.addColorStop(.55,'#ffe45a');q.addColorStop(1,'#ffb02e');T(s,W/2,y,z,q,'Pop','center',['#3a2a8a',z*.16]);g.restore()};
const ROLE={yusha:['勇者','ツミキ','#e8483f',IC.ken],shinkan:['神官','メロディ','#2fae9c',IC.inori],mahou:['魔法使い','ラビ','#7a4fe0',IC.tue],kishi:['重騎士','ドン','#2f63d0',IC.tate],senshi:['獣人の戦士','ガオーン','#ee8a2a',IC.ono]};
const nafuda=(k,x,y)=>{const[r,n,c,ic]=ROLE[k],z=14,w=Math.max(tw(r,z)+34,tw(n,19)+30),h=52;x-=w/2;y-=h/2;sh(8,3);rr(x,y,w,h,15);g.fillStyle='#fff6e0';g.fill();ns();g.save();rr(x,y,w,h,15);g.clip();g.fillStyle=c;g.fillRect(x,y,w,22);g.restore();ic(x+15,y+11.5,7.5);T(r,x+27+(w-34-tw(r,z))/2,y+16.3,z,'#fff');T(n,x+w/2,y+43,19,INK,'Pop','center');rr(x+1,y+1,w-2,h-2,14);g.lineWidth=2.4;g.strokeStyle=c;g.stroke()};
const UI={nakama(o){logo('ほしのしるし',112,46);for(const[k,x,y]of o.na)nafuda(k,x,y)}};
// ふき出し
const say=(s,X,Yy,o={})=>{const z=o.z||13.5,w=tw(s,z,'Body')+24,h=z*2.1;let cx=Math.max(w/2+7,Math.min(W-w/2-7,X+(o.dx||0)));const y=Yy-h-9+(o.dy||0),x=cx-w/2,tx=Math.max(x+16,Math.min(x+w-16,X));sh(6,2);rr(x,y,w,h,h/2);g.fillStyle='#fff';g.fill();ns();g.lineWidth=2.4;g.strokeStyle=INK;g.stroke();g.beginPath();g.moveTo(tx-6,y+h-1.6);g.lineTo(X,y+h+8);g.lineTo(tx+6,y+h-1.6);g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(tx-6,y+h-.2);g.lineTo(X,y+h+8);g.lineTo(tx+6,y+h-.2);g.lineWidth=2.2;g.lineJoin='round';g.stroke();T(s,cx,y+h/2+z*.36,z,INK,'Body','center')};
const heart=(x,y,s,c)=>{g.beginPath();g.moveTo(x,y+s*.8);g.bezierCurveTo(x-s*1.3,y,x-s*.8,y-s*.9,x,y-s*.25);g.bezierCurveTo(x+s*.8,y-s*.9,x+s*1.3,y,x,y+s*.8);g.fillStyle=c;g.fill()};
// 歩く 時の 上の 帯
const ue=(basho,mokuteki,hp,mp,gold)=>{chip(10,Y+4,basho,(x,y)=>IC.hata(x,y),15.5,36);rr(338,Y+2,54,54,17);g.fillStyle=NV;g.fill();IC.menu(365,Y+23);T('メニュー',365,Y+47,10.5,'#fff','Pop','center');
 rr(10,Y+46,166,48,16);g.fillStyle=NV;g.fill();const row=(n,v,mx,y,c)=>{T(n,22,y+4.6,12.5,c);bar(50,y-5,74,10,v/mx,c);T(''+v,166,y+5,14,'#fff','Pop','right')};row('HP',hp[0],hp[1],Y+60,'#6fe08a');row('MP',mp[0],mp[1],Y+80,'#6fc4ff');
 chip(182,Y+46,''+gold,(x,y)=>coin(x,y,9),15,32);
 const w=tw(mokuteki,14,'Body')+44;panel(10,Y+101,w,34,17);star(28,Y+118,8.5,'#ffb01f');T(mokuteki,41,Y+123,14,INK,'Body')};
UI.machi=o=>{ue('ほしみの 町','町の 人に 話を 聞こう',[30,30],[5,5],50);say('いらっしゃい、旅の 人！',o.mahou[0],o.mahou[1],{dx:-20})};
UI.soto=o=>{ue('ほしふり草原','山の 洞窟へ 行こう',[62,62],[17,17],128)};
// 次の うごきの しるし（ふき出し）
const kamae=(X,Yy,ic,c,s,side=0)=>{const ls=s.split('|'),z=12.5,w=Math.max(...ls.map(q=>tw(q,z,'Body')))+50,h=ls.length*16+14,x=Math.max(6,Math.min(W-w-6,X-w/2+side)),y=Yy-h-8;sh(6,2);rr(x,y,w,h,14);g.fillStyle='#fff';g.fill();ns();g.lineWidth=2.6;g.strokeStyle=c;g.stroke();g.beginPath();g.moveTo(X-7,y+h-1);g.lineTo(X,y+h+8);g.lineTo(X+7,y+h-1);g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(X-7,y+h);g.lineTo(X,y+h+8);g.lineTo(X+7,y+h);g.stroke();
 g.beginPath();g.arc(x+21,y+h/2,13,0,7);g.fillStyle=c;g.fill();if(ic==='!')T('！',x+21,y+h/2+7,19,'#fff','Pop','center');else if(ic==='s')star(x+21,y+h/2+.5,9,'#fff');else heart(x+21,y+h/2+.5,7.5,'#fff');ls.forEach((q,i)=>T(q,x+40,y+19.5+i*16,z,INK,'Body'))};
const na=(s,x,y)=>{const w=tw(s,13)+20;rr(x-w/2,y,w,23,11.5);g.fillStyle=NV;g.fill();T(s,x,y+16.3,13,'#fff','Pop','center')};
const kao={yusha:'#ffe2a0',shinkan:'#d8f4ee'};
UI.tatakai=o=>{
 na('いわとげ',o.t0[0],o.t0[1]);na('くさもこ',o.k0[0],o.k0[1]);na('かぜとんび',o.b0[0],o.b0[1]);
 kamae(o.toge[0],o.toge[1],'s','#8a7ae0','とげを|たてた！');kamae(o.kusa[0],o.kusa[1],'h','#3cb060','ひかりを|あつめている');kamae(o.tobi[0],o.tobi[1],'!','#ee4a3a','空高く まいあがった！');
 // 下の 台
 const y0=541;sh(14,-3);rr(0,y0,W,H-y0+30,26);g.fillStyle='#fff3da';g.fill();ns();rr(1.5,y0+1.5,W-3,H-y0+30,25);g.lineWidth=3;g.strokeStyle='#e2b06c';g.stroke();
 const C2=[['yusha','ツミキ','勇者',62,62,17,17,1],['shinkan','メロディ','神官',41,48,28,32,0]];
 C2.forEach(([k,n,r,hp,hm,mp,mm,on],i)=>{const x=12+i*192,y=y0+12,w=186,h=82;sh(5,2);rr(x,y,w,h,16);g.fillStyle=on?'#fffdf4':'#f6e4c2';g.fill();ns();g.lineWidth=on?3.4:2;g.strokeStyle=on?'#ffb52e':'#dcb882';g.stroke();
  rr(x+8,y+7,37,37,11);g.fillStyle=ROLE[k][2];g.fill();ROLE[k][3](x+26.5,y+25.5,12);T(n,x+55,y+23,16,INK);T(r,x+55,y+40,12,'#96693c','Body');
  const B=(l,v,m,yy,c,q)=>{T(l,x+10,yy+4.5,11,c);bar(x+32,yy-5,w-32-46,10,v/m,q);T(''+v,x+w-10,yy+5,13.5,INK,'Pop','right')};B('HP',hp,hm,y+55,'#2f9a4a','#5ed07a');B('MP',mp,mm,y+70.5,'#2f7bd0','#5ab4ff')});
 T('ツミキは どうする？',W/2,y0+114,15,'#8a5228','Body','center');
 const b=(x,y,w,h,s,c,d,ic,z=20,iz=17)=>{btn(x,y,w,h,c,d);const t=tw(s,z),tt=t+iz*2+8,x0=x+(w-tt)/2;ic(x0+iz,y+h/2,iz);T(s,x0+iz*2+8,y+h/2+z*.37,z,'#fff','Pop','left',[d,3.6])};
 const yb=y0+123;
 b(12,yb,378,55,'たたかう',['#ff6a52','#ea3c34'],'#a8211c',IC.ken,25,20);
 b(12,yb+66,184,50,'まほう',['#9a70f4','#7448dc'],'#4c2aa4',IC.tue);b(206,yb+66,184,50,'ぼうぎょ',['#56a0f8','#2f78e4'],'#1c4fa4',IC.tate);
 const d2=yb+127;b(12,d2,184,44,'どうぐ',['#48c888','#28a868'],'#157a46',IC.fuku,17,13);b(206,d2,184,44,'にげる',['#b0a294','#8f8072'],'#64574c',IC.hasi,17,13)};
exports.draw=(n,q,o,k)=>{g=q;K=k;if(UI[n])UI[n](o)};
