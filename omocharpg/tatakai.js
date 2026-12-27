// 戦いの 計算（見た目と べつ。ev に できごとを ためて、見た目が 読む）
'use strict';
const RUSH=3.6,GUARD=1.9,GCD=4.6,RUN=1.3;
class Tatakai{
 constructor(o){ // o={g:てきの名前[], lv, fr, hp, mx, atk, gear, ame, first:1 先手 / -1 うしろから}
  this.o=o;this.t=0;this.ev=[];this.hp=o.hp;this.mx=o.mx;this.over='';this.rush=0;this.guard=0;this.gcd=0;this.runT=0;this.gauge=45;this.ame=o.ame;this.am2=2;this.n=0;this.boss=o.g.some(k=>EN[k].boss);this.exs=0;this.cos=0;
  const nn=o.fr.filter(k=>FR[k].ro==='n'),ff=o.fr.filter(k=>FR[k].ro!=='n');
  this.al=[];const line=(L,z)=>L.forEach((k,i)=>{const x=(i-(L.length-1)/2)*Math.min(1.25,5.6/Math.max(1,L.length));this.al.push({k,d:FR[k],al:1,x,z:z+Math.abs(i-(L.length-1)/2)*.12,hx:x,hz:z,cd:.3+Math.random()*.7,st:o.first<0?1.2:0,r:.38,ry:PI,at:0})});line(nn,1.3);line(ff,2.65);nn.forEach((k,i)=>{this.al[i].th=nn.length>1?-1.3+2.6*i/(nn.length-1):0});
  this.en=[];o.g.forEach((k,i)=>this.addEn(k,(i-(o.g.length-1)/2)*1.7,-2.1-(i%2)*.7,o.first>0?2.2:0))}
 addEn(k,x,z,st=0){const d=EN[k],m=enMul(this.o.lv);const e={k,d,x,z:d.boss?-2.4:z,hp:d.hp*m,mx:d.hp*m,atk:d.atk*m,cd:1+Math.random(),st,r:.42*d.s/1.35*(d.boss?2.6:1),big:d.big?d.big.e*(.55+Math.random()*.35):0,cast:0,ry:0,at:0,id:this.n++,pop:0};this.en.push(e);return e}
 near(u,L){let b=null,q=1e9;for(const e of L)if(!e.dead){const d=Math.hypot(e.x-u.x,e.z-u.z)-(e.r||0);if(d<q){q=d;b=e}}return[b,q]}
 hurt(n,e){const k=(this.guard>0?.3:1)*(this.rush>0?1.2:1);n*=k*(.92+Math.random()*.16);this.hp-=n;this.ev.push({k:'hurt',n:Math.round(n),x:e.x,z:e.z,g:this.guard>0});if(this.hp<=0&&!this.over){this.hp=0;this.over='lose';for(const b of this.en)if(!b.dead&&b.d.boss)this.exs+=Math.round(b.d.ex*.6*(1-b.hp/b.mx));this.ev.push({k:'lose'})}}
 hit(a,e){if(e.dead)return;const wk=e.d.wk&&(a.d.t===e.d.wk||a.k===e.d.wk),cr=Math.random()<.05+this.o.gear.c;let n=a.d.atk*this.o.atk*(wk?1.6:1)*(cr?1.8:1)*(this.rush>0?1.3:1)*(e.st>0?1.25:1)*(.9+Math.random()*.2);e.hp-=n;this.gauge=Math.min(100,this.gauge+.9);this.ev.push({k:'hit',n:Math.round(n),e,a,wk,cr});if(e.hp<=0)this.die(e);
  else if(e.d.boss){const u=e.hp/e.mx;if(u<.62&&!e.p1){e.p1=1;this.addEn('satou',-2.6,-1.2);this.addEn('satou',2.6,-1.2);this.ev.push({k:'msg',tx:'ポットが さとうを よんだ！'})}if(u<.3&&!e.p2){e.p2=1;this.ev.push({k:'msg',tx:'ポットは もっと ぷんぷん！'})}}}
 die(e){e.dead=1;e.hp=0;this.exs+=Math.round(e.d.ex*enMul(this.o.lv));this.cos+=Math.round(e.d.co*(1+.1*this.o.lv));this.ev.push({k:'die',e});if(e.d.boss)for(const q of this.en)if(!q.dead)this.die(q);if(!this.en.some(q=>!q.dead)&&!this.over){this.over='win';this.ev.push({k:'win'})}}
 cmd(c){if(this.over||this.runT>0)return false;
  if(c==='rush'){if(this.gauge<100||this.rush>0)return false;this.gauge=0;this.rush=RUSH;this.ev.push({k:'rush'});return true}
  if(c==='guard'){if(this.gcd>0)return false;this.guard=GUARD;this.gcd=GCD;this.ev.push({k:'guard'});return true}
  if(c==='run'){this.runT=RUN;this.ev.push({k:'run'});return true}
  if(c==='ame'){if(this.ame<1||this.am2<1||this.hp>=this.mx)return false;this.ame--;this.am2--;const n=Math.round(this.mx*.45);this.hp=Math.min(this.mx,this.hp+n);this.ev.push({k:'ame',n});return true}}
 step(dt){this.t+=dt;if(this.over)return;for(const k of['rush','guard','gcd'])this[k]=Math.max(0,this[k]-dt);this.gauge=Math.min(100,this.gauge+dt*4.6);
  if(this.runT>0){this.runT-=dt;for(const a of this.al){a.z+=dt*4.5;a.ry=0;a.mv=1}if(this.runT<=0){this.over='run';this.ev.push({k:'ran'})}return}
  const fast=this.rush>0?1.8:1,sp0=(1+this.o.gear.s);
  for(const a of this.al){a.mv=0;a.at=Math.max(0,a.at-dt);if(a.st>0){a.st-=dt;continue}a.cd-=dt*fast*sp0;const d=a.d;
   if(this.guard>0){const dx=a.hx*.8-a.x,dz=a.hz-a.z,q=Math.hypot(dx,dz);if(q>.15){const v=Math.min(q,6*dt);a.x+=dx/q*v;a.z+=dz/q*v;a.mv=1}a.ry=PI;continue}
   if(d.ro==='h'){a.ry=PI;const dx=a.hx-a.x,dz=a.hz-a.z,q=Math.hypot(dx,dz);if(q>.1){const v=Math.min(q,d.sp*dt);a.x+=dx/q*v;a.z+=dz/q*v;a.mv=1}if(a.cd<=0){a.cd=d.iv;a.at=.35;const n=Math.round(d.heal*(1+.13*(S.lv-1)));if(this.hp<this.mx){this.hp=Math.min(this.mx,this.hp+n);this.ev.push({k:'heal',n,a})}else this.gauge=Math.min(100,this.gauge+3)}continue}
   const[e,q0]=this.near(a,this.en);if(!e)continue;let q=q0;const rg=d.ro==='f'?(this.rush>0?3.4:d.rg):.55;let dx=e.x-a.x,dz=e.z-a.z,l=Math.hypot(dx,dz)||1;a.ry=Math.atan2(dx,dz);if(e.d.boss&&d.ro==='n'){const R=e.r+.5,X=e.x+Math.sin(a.th)*R*1.15,Z=e.z+Math.cos(a.th)*R;dx=X-a.x;dz=Z-a.z;l=Math.hypot(dx,dz)||1;q=l<.35?0:l+rg-.02}
   if(q>rg){const v=d.sp*fast*sp0*dt;a.x+=dx/l*Math.min(v,q-rg+.02);a.z+=dz/l*Math.min(v,q-rg+.02);a.mv=1}
   else if(a.cd<=0){a.cd=d.iv*(.9+Math.random()*.2);a.at=.32;if(d.ro==='f'){this.ev.push({k:'shot',a,e});(this.sh=this.sh||[]).push({a,e,t:l/9})}else(this.sh=this.sh||[]).push({a,e,t:.14})}}
  if(this.sh)for(const s of this.sh.splice(0)){s.t-=dt;if(s.t<=0)this.hit(s.a,s.e);else this.sh.push(s);if(this.over)return}
  for(const e of this.en){if(e.dead)continue;e.pop+=dt;e.mv=0;e.at=Math.max(0,e.at-dt);if(e.st>0){e.st-=dt;continue}const b=e.d.big;
   if(e.cast>0){e.cast-=dt;if(e.cast<=0){e.at=.4;const duck=this.al.some(a=>a.k==='ahiru'),all=b.k==='yuge',R=all?99:1.75,L=this.al.filter(a=>Math.hypot(a.x-e.tx,a.z-e.tz)<R);const ok=this.guard>0;this.ev.push({k:'big',e,ok,duck:all&&duck,R});if(L.length)this.hurt(b.d*enMul(this.o.lv)*(all&&duck?.62:1)*(ok?.75:1),{x:all?0:e.tx,z:all?1.5:e.tz});if(ok){e.st=2.6;this.gauge=Math.min(100,this.gauge+45);this.ev.push({k:'nice',e})}else for(const a of L)a.st=Math.max(a.st,all?1.5:1.9);if(!all){e.x=e.tx;e.z=e.tz-.4}if(this.over)return}continue}
   if(b){e.big-=dt*(e.p2?1.35:1);if(e.big<=0&&!this.en.some(q=>q!==e&&!q.dead&&q.cast>0)){e.big=b.e;e.cast=b.t;const[a]=this.near(e,this.al);e.tx=a.x;e.tz=a.z;this.ev.push({k:'cast',e});continue}}
   e.cd-=dt;const[a,q]=this.near(e,this.al);const rg=e.d.boss?3.4:.5+e.r*.3,dx=a.x-e.x,dz=a.z-e.z,l=Math.hypot(dx,dz)||1;e.ry=e.d.boss?0:Math.atan2(dx,dz);
   if(q>rg&&e.d.sp){const v=Math.min(e.d.sp*dt,q-rg+.02);e.x+=dx/l*v;e.z+=dz/l*v;e.mv=1}else if(e.cd<=0){e.cd=e.d.iv*(.85+Math.random()*.3);e.at=.32;this.ev.push({k:'eatk',e,a});this.hurt(e.atk,a);if(this.over)return}}
  const U=[...this.al,...this.en.filter(e=>!e.dead)];for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){const a=U[i],b=U[j],dx=b.x-a.x||.01,dz=b.z-a.z||.01,d=Math.hypot(dx,dz),m=(a.r+b.r)*.92;if(d<m){const k=(m-d)/2*Math.min(1,dt*12)/d,wa=a.d.boss?0:b.d.boss?2:1,wb=b.d.boss?0:a.d.boss?2:1;a.x-=dx*k*wa;a.z-=dz*k*wa;b.x+=dx*k*wb;b.z+=dz*k*wb}}
  for(const u of U){u.x=clamp(u.x,-3.5,3.5);u.z=clamp(u.z,-4.6,3.7)}}
}
