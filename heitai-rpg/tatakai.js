// 戦いの 計算（見た目と べつ。ev に できごとを ためて、見た目が 読む）
'use strict';
const GUARD=1.9,GCD=4.6,HCD=6.2,OEN=3.4,RUN=1.3,TAPC=.55;
// てきの うごき → こたえの 組。sora 空へ（近くの こうげきは とどかない）、kata かたまる（きかない）、koma こまらせる（みんなが のろのろ）
const UGK={sora:{a:'n',t:5.4},kata:{a:'t',t:5.4},koma:{a:'o',t:5.4}};
// 合体わざ：行列の 人数（クマも）で 形が かわる。s＝みんなの 何秒ぶんか
const GATT=[{k:'taiko',n:'どんどん だいこ',m:1,s:5.2,h:.95,t:1.5},{k:'tama',n:'ころがり玉',m:5,s:5.6,h:1.15,t:2},{k:'tou',n:'おもちゃタワー',m:10,s:6.2,h:1.55,t:2.3},{k:'robo',n:'でっかい おもちゃロボ',m:20,s:7,h:1.75,t:2.7}];
const gattOf=n=>GATT.filter(q=>n>=q.m).pop();
class Tatakai{
 // o={g:てき, t:だんかい, fr:仲間, hp, mx, G:そうび, du:道具, first:1 先手／-1 うしろから}
 constructor(o){this.o=o;this.G=o.G;this.T=TI[o.t];this.t=0;this.ev=[];this.hp=o.hp;this.mx=o.mx;this.over='';this.hc=0;this.oen=0;this.ug=null;this.ugT=o.g.some(k=>EN[k].boss)?6.5:2.1+Math.random()*1.1;this.ugN=0;this.qs=[];this.gat=null;this.guard=0;this.gcd=0;this.runT=0;this.du=o.du;this.du2=DMAX;this.n=0;this.boss=o.g.some(k=>EN[k].boss);this.cos=0;this.tap=0;this.foc=null;this.buf=0;this.bufm=1;this.hon=0;this.tape=0;this.li=this.G.li;this.sh=[];
  const L=['kuma',...o.fr],P=this.P={dm:1,cr:0,gr:0,co:0,slow:1,sp:0,all:0,duck:0};
  for(const k of L){const p=FD(k).p;for(const q in p)if(q==='dm'||q==='slow')P[q]*=p[q];else P[q]=(P[q]||0)+p[q]}P.dm=Math.max(.62,P.dm);P.slow=Math.max(.72,P.slow);
  this.gauge=o.gz===undefined?30:o.gz;this.pw=pow(this.G)/10*(1+P.all);this.df=dfn(this.G)/10;this.sc=o.t;
  this.W=L.length>12?4.1:3.5;this.al=[];
  const row=(Q,z,w)=>{const m=w||7;for(let r=0;r*m<Q.length;r++){const q=Q.slice(r*m,r*m+m);q.forEach((k,i)=>{const u=i-(q.length-1)/2,x=u*Math.min(1.25,this.W*1.5/q.length);this.addAl(k,x+(r%2?.3:0),z+r*.72+Math.abs(u)*.1)})}};
  const nn=o.fr.filter(k=>FD(k).ro==='n'),ff=o.fr.filter(k=>FD(k).ro!=='n');row(nn,1.2);this.addAl('kuma',0,o.fr.length?2.05+Math.max(0,Math.ceil(nn.length/7)-1)*.6:1.9);row(ff,2.75+Math.max(0,Math.ceil(nn.length/7)-1)*.35);
  const N=this.al.filter(a=>a.d.ro==='n');N.forEach((a,i)=>a.th=N.length>1?-1.35+2.7*i/(N.length-1):0);
  this.K={t:[],m:[],n:[],o:[]};for(const a of this.al)this.K[KM[a.k]].push(a);this.kf={t:1+.03*(this.K.t.length-1),n:1+.03*this.K.n.length,m:1-.03*this.K.m.length,o:1+.06*this.K.o.length};this.dps=this.al.reduce((s,a)=>s+a.d.atk/a.d.iv,0);
  this.fw=this.G.wf;this.fa=this.G.af;this.fn=this.fw?fxN(this.fw,this.G.wu):0;this.fq=this.fa?fxN(this.fa,this.G.au):0;this.aw=this.fa==='awa'?this.fq:0;this.kT=0;this.jT=3.4;this.zT=2.6;this.uT=1.2;this.bT=.5;
  if(this.fw==='bun'){const L=this.al.filter(a=>a.d.ro!=='h'&&a.k!=='kuma').sort((a,b)=>dpsOf(b.d)-dpsOf(a.d)).slice(0,this.fn),C=L.length?L:[this.al.find(a=>a.k==='kuma')],Q=[];for(const a of C){this.addAl(a.k,clamp(a.x+(a.x<=0?-.62:.62),-this.W,this.W),a.z+.34);const c=this.al[this.al.length-1];c.cl=1;c.ch=0;c.th=a.th?-a.th*.8:.7;c.d={...a.d,atk:a.d.atk*.55,w:{}};Q.push(c)}this.ev.push({k:'bun',L:Q})}
  this.df0=defBase(S.lv,0)/10;this.nA=L.length;this.en=[];o.g.forEach((k,i)=>this.addEn(k,(i-(o.g.length-1)/2)*Math.min(1.7,this.W*1.9/o.g.length),-2.1-(i%2)*.75,o.first>0?2.2:0));if(!this.boss)this.kobun(o.fr.length);if(o.oya){const e=this.en[0];e.hp*=1.9;e.mx=e.hp;e.atk*=1.2;e.oya=1;e.ex*=1.6;e.co*=2}}
 // 子分：なかまが ふえると、小さい てきも ぞろぞろ（元気と こうげきは 親から 分ける）
 kobun(n){const E=[...this.en],m=Math.min(n<7?1:n<13?2:3,Math.floor((13-E.length)/E.length));if(m)for(const e of E){const H=e.mx,A=e.atk;for(let j=0;j<m;j++){const q=this.addEn(e.k,clamp(e.x+(j-(m-1)/2)*.85+(m===1?.6:0),-3.4,3.4),e.z+(j%2?.95:.7),e.st);q.mini=1;q.hp=q.mx=H*.17;q.atk=A*.2;q.B=[];q.big=0;q.r*=.62;q.ex=q.co=0;q.cd=.8+Math.random()*1.6}e.hp=e.mx=H*(1-.08*m);e.atk=A*(1-.17*m)}}
 addAl(k,x,z){const d=FD(k);this.al.push({k,d,al:1,x,z,hx:x,hz:z,cd:.3+Math.random()*.7,st:this.o.first<0?1.2:0,r:d.big&&k!=='kuma'?.42:.36,ry:PI,at:0,wc:Math.random()*3|0,ch:d.w.k==='start'?1:0})}
 addEn(k,x,z,st=0){const d=EN[k],T=this.T,ad=this.boss&&!d.boss?.55:1;const B=d.bigs||(d.big?[d.big]:[]);const hp=d.hp*T.D*ad*(d.boss?KH[T.c]:this.boss?1:KZ[T.c]*(T.t<2?.95:1)),K=this.boss?KB[T.c]:KN[T.c]*(1+Math.max(0,T.t-27)*.15);const e={k,d,K,x,z:d.boss?-2.5:z,hp,mx:hp,atk:d.atk*T.H*T.F*K,cd:1+Math.random(),st,r:.42*d.s/1.35*(d.boss?2.5:1),B,bi:0,big:B.length?B[0].e*(.5+Math.random()*.35):0,cast:0,c:null,ry:0,at:0,id:this.n++,pop:0,ex:d.boss?LVX(T.lv)*1.1:exOf(T.t)*d.hp/12*ad,co:d.boss?coOf(T.t)*4.5:coOf(T.t)*d.hp/12*ad};this.en.push(e);return e}
 near(u,L){let b=null,q=1e9;for(const e of L)if(!e.dead){const d=Math.hypot(e.x-u.x,e.z-u.z)-(e.r||0)-(e===this.foc?2.2:0);if(d<q){q=d;b=e}}return[b,b===this.foc&&b?q+2.2:q]}
 // 画面に 出す 数と 計算を いっしょに する：いまの こうげき・まもり（10で わる 前）
 atk(){return 10*this.pw*(this.hon>0?1.35:1)*(this.buf>0?this.bufm:1)}
 def(){return 10*this.df/this.P.dm/this.kf.m/(this.guard>0?.3:1)/(this.fa==='mawaru'?1-this.fq:1)}
 // とくべつな 装備の 力：D＝隊の 1びょうぶんの ばい
 tk(e,n,k){if(e.dead||this.over)return;n*=this.boss?1+this.G.bo:1;e.hp-=n;this.ev.push(k?{k,e,n:Math.max(1,Math.round(n))}:{k:'hit',n:Math.max(1,Math.round(n)),e,a:this.al[0],cr:1,sub:1});if(e.hp<=0)this.die(e)}
 inaz(e,a){if(this.fw!=='kami'||this.kT>0||e.dead)return;this.kT=1.15;const O=this.en.filter(q=>!q.dead&&q!==e).sort((p,q)=>Math.hypot(p.x-e.x,p.z-e.z)-Math.hypot(q.x-e.x,q.z-e.z)).slice(0,3),L=[e,...O];this.ev.push({k:'kami',L:[a,...L]});const n=this.dps*this.atk()/10*this.fn*(O.length?.3:.62);for(const q of L){this.tk(q,n*(q===e&&O.length?.7:1));if(this.over)return}}
 // つるっと ころばせる
 tsuru(e){if(this.fw!=='tsuru'||this.kT>0||e.dead)return;const c=this.en.find(q=>!q.dead&&q.cast>0&&!q.d.boss)||e;this.kT=c.d.boss?2.4:1.7;if(!c.d.boss&&c.cast>0){c.cast=0;if(c.B.length)c.big=c.B[c.bi].e*.8}c.st=Math.max(c.st,c.d.boss?.35:1.25);c.tsu=.7;this.ev.push({k:'tsuru',e:c});this.tk(c,this.dps*this.atk()/10*this.fn)}
 fxStep(dt){this.kT-=dt;const D=this.dps*this.atk()/10,E=this.en.filter(e=>!e.dead);if(this.ug&&this.ug.k==='sora')return;if(!E.length)return;
  if(this.fw==='hi'){this.bT-=dt;const t=this.bT<=0;if(t)this.bT=.5;const B=E.filter(e=>e.br>0);for(const e of B){e.br-=dt;if(t){this.tk(e,D*.5*this.fn*(B.length>1?1.9/B.length:1),'burn');if(this.over)return}}}
  else if(this.fw==='jishin'){this.jT-=dt;if(this.jT<=0){this.jT=5.4;this.ev.push({k:'jishin'});for(const e of E){if(!e.d.boss&&e.cast>0){e.cast=0;if(e.B.length)e.big=e.B[e.bi].e*.8}e.st=Math.max(e.st,e.d.boss?.3:1);this.tk(e,D*this.fn*(E.length>1?Math.max(.25,1.7/E.length):1)*.72);if(this.over)return}}}
  else if(this.fw==='koori'){this.zT-=dt;if(this.zT<=0){const e=E.find(e=>e.cast>0&&!e.d.boss)||this.foc&&!this.foc.dead&&this.foc||[...E].sort((a,b)=>b.hp-a.hp)[0];this.zT=4.6;const s=this.fn*(e.d.boss?.42:1.25);if(!e.d.boss&&e.cast>0){e.cast=0;e.big=e.B[e.bi].e}e.st=Math.max(e.st,s);this.ev.push({k:'koori',e,s});this.tk(e,D*.62);if(this.over)return}}
  else if(this.fw==='nami'){this.jT-=dt;if(this.jT<=0){this.jT=5;this.ev.push({k:'nami'});for(const e of E){if(!e.d.boss)e.z=Math.max(-4.4,e.z-1.5);e.st=Math.max(e.st,e.d.boss?.2:.7);this.tk(e,D*this.fn*(E.length>1?Math.max(.25,1.7/E.length):1)*.66);if(this.over)return}}}
  else if(this.fw==='tuta'){this.jT-=dt;if(this.jT<=0){this.jT=5.2;const u=this.G.wu|0,L=[...E].sort((a,b)=>(b.cast>0)-(a.cast>0)||b.z-a.z).slice(0,2+(u/4|0));for(const e of L){const s=this.fn*(e.d.boss?.4:1);if(!e.d.boss&&e.cast>0){e.cast=0;e.big=e.B[e.bi].e*.8}e.st=Math.max(e.st,s);this.ev.push({k:'tuta',e,s});this.tk(e,D*1.15/L.length);if(this.over)return}}}
  else if(this.fw==='hati'){this.jT-=dt;if(this.jT<=0){this.jT=1.5;const n=2+((this.G.wu|0)/5|0),F=this.foc&&!this.foc.dead?this.foc:[...E].sort((a,b)=>a.hp-b.hp)[0];for(let i=0;i<n;i++){const e=i?E[Math.random()*E.length|0]:F;this.ev.push({k:'hati',e,i});this.qs.push({t:.42+i*.09,f:()=>{const t=e.dead?this.en.find(q=>!q.dead):e;if(t)this.tk(t,D*this.fn/n)}})}}}
  else if(this.fw==='massu'){this.jT-=dt;if(this.jT<=0){this.jT=4.4;const c=[...E].sort((a,b)=>E.filter(q=>Math.abs(q.x-b.x)<.9).length-E.filter(q=>Math.abs(q.x-a.x)<.9).length||b.hp-a.hp)[0],L=E.filter(q=>q===c||Math.abs(q.x-c.x)<.75+q.r*.5);this.ev.push({k:'massu',x:c.x});for(const e of L){if(!e.d.boss&&e.cast>0){e.cast=0;e.big=e.B[e.bi].e*.8}e.st=Math.max(e.st,e.d.boss?.2:.6);this.tk(e,D*this.fn*(L.length>1?Math.max(.3,1.8/L.length):1));if(this.over)return}}}
  else if(this.fw==='sumi'){this.jT-=dt;if(this.jT<=0){this.jT=5;const u=this.G.wu|0,L=[...E].sort((a,b)=>b.d.boss-a.d.boss||b.z-a.z).slice(0,3+(u/4|0));L.forEach((e,i)=>{e.sm=3.4;this.ev.push({k:'sumi',e,i})});for(const e of L){this.tk(e,D*this.fn/L.length);if(this.over)return}}}
  else if(this.fw==='nagare'){this.jT-=dt;if(this.jT<=0){this.jT=5;const n=4+((this.G.wu|0)/4|0),F=this.foc&&!this.foc.dead?this.foc:E.find(e=>e.d.boss)||E[0];for(let i=0;i<n;i++){const e=i%2?E[Math.random()*E.length|0]:F;this.ev.push({k:'nagare',e,i});this.qs.push({t:.5+i*.13,f:()=>{const t=e.dead?this.en.find(q=>!q.dead):e;if(t){this.tk(t,D*this.fn/n);this.gauge=Math.min(100,this.gauge+.8)}}})}}}
  else if(this.fw==='toki'){this.tkT=Math.max(0,(this.tkT||0)-dt);this.jT-=dt;if(this.jT<=0){this.jT=8;this.tkT=this.fn;this.ev.push({k:'toki',s:this.fn});for(const e of E){this.tk(e,D*.9/E.length);if(this.over)return}}}
  if(this.fa==='hane')this.hnT=Math.max(0,(this.hnT||0)-dt);
  for(const e of E){if(e.sm>0)e.sm-=dt;if(e.yo>0)e.yo-=dt}
  if(this.fa==='yomu'){this.uT-=dt;if(this.uT<=0){this.uT=6;const e=this.foc&&!this.foc.dead?this.foc:[...E].sort((a,b)=>b.hp-a.hp)[0];e.yo=4.6;this.ev.push({k:'yomu',e})}}
  if(this.fa==='kabe')this.kbT=Math.max(0,(this.kbT||0)-dt);
  if(this.fa==='poka'){this.uT-=dt;if(this.uT<=0){this.uT=2.6;if(this.hp<this.mx){const n=Math.max(1,Math.round(this.mx*this.fq));this.hp=Math.min(this.mx,this.hp+n);this.ev.push({k:'poka',n})}}}
  if(this.fa==='mawaru'){this.uT-=dt;if(this.uT<=0){this.uT=1.1;const e=[...E].sort((a,b)=>b.z-a.z)[0];if(e.z>-1.8||e.d.boss){this.ev.push({k:'kuru',e});this.tk(e,D*.1)}}}}
 hurt(n,e){const rr0=.92+Math.random()*.16,n0=n*rr0/this.df0;n*=10/this.def()*rr0*(e.sm>0?.68:1);if(this.aw>0&&n>this.mx*.035){this.aw--;this.ev.push({k:'awa',x:e.x,z:e.z});return}if(this.fa==='kabe'&&!(this.kbT>0)&&n>this.mx*.07){this.kbT=this.fq;n*=.12;this.ev.push({k:'kabe',x:e.x,z:e.z})}if(this.fa==='hane'&&!(this.hnT>0)&&n>this.mx*.05){this.hnT=7;n*=.6;const o=e.o&&!e.o.dead?e.o:this.en.find(q=>!q.dead);this.ev.push({k:'hane',x:e.x,z:e.z,e:o});if(o)this.qs.push({t:.22,f:()=>{if(!o.dead)this.tk(o,this.dps*this.atk()/10*this.fq)}})}this.hp-=n;this.ev.push({k:'hurt',cut:Math.max(0,Math.round(n0-n)),n:Math.max(1,Math.round(n)),x:e.x,z:e.z,g:this.guard>0});
  if(this.hp<=0&&!this.over){if(this.li>0){this.hp=Math.round(this.mx*this.li);this.li=0;this.ev.push({k:'li'});return}this.hp=0;this.over='lose';this.ev.push({k:'lose'})}}
 // m＝ばい。sub＝わざの まきぞえ
 hit(a,e,m=1,sub=0,wn){if(e.dead||this.over)return;const d=a.d,wk=e.d.wk&&(d.t===e.d.wk||a.k===e.d.wk||d.b===e.d.wk),cr=Math.random()<.04+this.G.c+this.P.cr+(m===-1?1:0);if(m===-1)m=1.25;
  let n=(d.atk*(d.atk<5&&d.ro==='h'?1:1))*this.atk()/10*m*(sub===2?1:d.ro==='n'?this.kf.t:this.kf.n)*this.ugM(a,sub)*(wk?1.6+this.G.wk:1)*(cr?1.8:1)*(e.st>0?1.25:1)*(e.yo>0?1+this.fq:1)*(e.d.hd&&!wk&&d.t!=='nabe'?.8:1)*(this.boss?1+this.G.bo:1)*(.9+Math.random()*.2);if(this.raku&&!e.d.boss&&n<e.hp)n=e.hp;
  e.hp-=n;if(!sub)this.gauge=Math.min(100,this.gauge+.2+1.3/this.al.length);this.ev.push({k:'hit',n:Math.max(1,Math.round(n)),e,a,wk,cr,sub,wn});if(!sub&&this.fw){if(this.fw==='hi'&&Math.random()<.3)e.br=2.6;else if(this.fw==='kami'&&a.k==='kuma'&&e.hp>0)this.inaz(e,a);else if(this.fw==='tsuru'&&e.hp>0&&Math.random()<.4)this.tsuru(e);if(this.over)return}if(e.hp<=0){if(!e.dead)this.die(e)}
  else if(e.d.boss){const u=e.hp/e.mx;if(u<.62&&!e.p1){e.p1=1;const n=this.al.length>10?3:2;for(let i=0;i<n;i++)this.addEn(e.d.ad,-2.7+5.4*i/(n-1),-1.2);this.ev.push({k:'msg',tx:e.d.adt})}if(u<.3&&!e.p2){e.p2=1;this.ev.push({k:'msg',tx:'もう ちょっとだ！ はげしく なるぞ！'})}}}
 // てきの うごきの 間：とどかない・きかない
 ugM(a,sub){const u=this.ug;return!u?1:u.k==='sora'?(a.d.ro==='n'?.25:1):u.k==='kata'?.35:1}
 waza(a,e){const w=a.d.w;if(!w.ev)return this.hit(a,e);a.wc++;if(a.wc<w.ev-(this.G.wz>0&&w.ev>1&&Math.random()<this.G.wz*1.5?1:0))return this.hit(a,e);a.wc=0;const L=this.en.filter(q=>!q.dead);
  if(w.k==='area'){this.ev.push({k:'area',a,x:e.x,z:e.z,r:w.r,w});for(const q of L){const d=Math.hypot(q.x-e.x,q.z-e.z);if(q===e||d<w.r+q.r*.6)this.hit(a,q,w.m*(q===e?1:.7),q!==e)}}
  else if(w.k==='stun'){this.hit(a,e,1.1);if(!e.dead&&!e.d.boss){if(e.cast>0&&Math.random()<.5){e.cast=0;e.big=e.B[e.bi].e}e.st=Math.max(e.st,w.s*(a.d.t==='nabe'?.8:1));this.ev.push({k:'stun',a,e,w})}}
  else if(w.k==='line'){this.ev.push({k:'line',a,e,w});const dx=e.x-a.x,dz=e.z-a.z,l=Math.hypot(dx,dz)||1;for(const q of L){const px=q.x-a.x,pz=q.z-a.z,s=(px*dx+pz*dz)/l,o=Math.abs(px*dz-pz*dx)/l;if(q===e||s>-.3&&o<.55+q.r)this.hit(a,q,w.m*(q===e?1:.8),q!==e)}}
  else if(w.k==='crit'){this.ev.push({k:'crit',a,e,w});this.hit(a,e,-1)}
  else if(w.k==='pull'){this.ev.push({k:'pull',a,e,w});this.hit(a,e,1.1);for(const q of L)if(!q.dead&&!q.d.boss&&q!==e){const dx=e.x-q.x,dz=e.z-q.z,l=Math.hypot(dx,dz)||1;q.x+=dx/l*Math.max(0,l-1);q.z+=dz/l*Math.max(0,l-1);q.st=Math.max(q.st,.5)}}
  else if(w.k==='dice'){const n=1+(Math.random()*6|0);this.ev.push({k:'dice',a,n});this.hit(a,e,[0,.4,.7,.9,1.1,1.4,2.6][n]);if(n===6)this.cos+=coOf(this.T.t)*.04}
  else this.hit(a,e)}
 die(e){e.dead=1;e.hp=0;this.cos+=e.co;if(!e.mini)(this.kl=this.kl||[]).push(e.k);this.exs=(this.exs||0)+e.ex;if(this.foc===e)this.foc=null;this.ev.push({k:'die',e});if(e.d.boss)for(const q of this.en)if(!q.dead)this.die(q);if(!this.en.some(q=>!q.dead)&&!this.over){this.over='win';this.ev.push({k:'win'})}}
 // 指で てきを さす：クマが とびかかり、みんなも そこを ねらう
 tapAt(x,z){if(this.over||this.runT>0||this.guard>0)return false;let b=null,q=2.1;for(const e of this.en)if(!e.dead){const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<q){q=d;b=e}}if(b)this.foc=b;const a=this.al.find(a=>a.k==='kuma');if(a.st>0||this.tap>0)return!!b;const e=b||this.near(a,this.en)[0];if(!e)return false;this.tap=TAPC;const dx=a.x-e.x,dz=a.z-e.z,l=Math.hypot(dx,dz)||1,R=e.r+.55;a.x=e.x+dx/l*R;a.z=e.z+dz/l*R;a.at=.32;a.ry=Math.atan2(-dx,-dz);a.cd=Math.max(a.cd,.4);this.ev.push({k:'tap',e,a});this.hit(a,e,.8);this.gauge=Math.min(100,this.gauge+.8);return true}
 cmd(c){if(this.over||this.runT>0)return false;
  if(this.gat)return false;if(c==='gat')return this.gattai();if(c==='t'||c==='n'||c==='o')return this.gorei(c);if(c==='m')c='guard';
  if(c==='guard'){if(this.gcd>0)return false;this.guard=GUARD*(1+this.G.gs)*(1+.03*this.K.m.length);this.gcd=GCD*(1-Math.min(.5,this.G.gc));this.ev.push({k:'guard'});return true}
  if(c==='run'){this.runT=RUN;this.ev.push({k:'run'});return true}}
 // 号令：組が いっせいに 動く。てきの うごきに 合うと「ぴったり！」
 gorei(c){const L=this.K[c].filter(a=>a.al);if(this.hc>0||!L.length)return false;this.hc=HCD;const E=this.en.filter(e=>!e.dead),u=this.ug,pit=!!u&&UGK[u.k].a===c,x=pit?1.7:1;this.ev.push({k:'gorei',g:c,pit,L});
  if(pit)this.toku(1);else if(u)this.ev.push({k:'hazure',u:u.k,g:c});if(!E.length)return true;
  if(c==='t'){const k0=L.find(a=>a.k==='kuma')||L[0],e=this.foc&&!this.foc.dead?this.foc:this.near(k0,E)[0];L.forEach((a,i)=>{const q=L.length>1?-1.1+2.2*i/(L.length-1):0,R=e.r+.6;a.x=clamp(e.x+Math.sin(q)*R*1.1,-this.W,this.W);a.z=e.z+Math.cos(q)*R;a.at=.32;a.st=0;a.ry=Math.atan2(e.x-a.x,e.z-a.z);const m=(a.d.w.k==='start'?3.2:2.2)/a.d.iv*x;this.qs.push({t:.16+i*.045,f:()=>{const F=this.en.filter(q=>!q.dead);if(!F.length)return;const T=e.dead?this.near(a,F)[0]:e,O=F.filter(q=>q!==T&&Math.hypot(q.x-T.x,q.z-T.z)<3.2);this.hit(a,T,m*(O.length?.72:1),1);for(const q of O)this.hit(a,q,m*.5/O.length+m*.06,1)}})})}
  else if(c==='n'){const F=[...E].sort((a,b)=>(b.d.fly?9:0)-(a.d.fly?9:0)||a.z-b.z);L.forEach((a,i)=>{a.st=0;a.at=.35;for(let j=0;j<2;j++){const e=F[(i+j)%F.length],l=Math.hypot(e.x-a.x,e.z-a.z);a.ry=Math.atan2(e.x-a.x,e.z-a.z);this.qs.push({t:j*.2+i*.05,f:()=>{if(!e.dead)this.ev.push({k:'shot',a,e})}},{t:j*.2+i*.05+l/9,f:()=>{const T=e.dead?this.en.find(q=>!q.dead):e;if(T)this.hit(a,T,1.25/a.d.iv*x*(T.d.fly?1.4:1),1)}})}})}
  else{const n=Math.round(this.mx*(.05+.015*L.length)*(pit?1.4:1)*this.kf.o);this.hp=Math.min(this.mx,this.hp+n);this.oen=OEN*(pit?1.4:1);for(const a of this.al)a.st=0;for(const a of L)a.at=.35;this.gauge=Math.min(100,this.gauge+4);this.ev.push({k:'healB',n})}
  return true}
 // うごきを くずす：てきは 目が 回る
 toku(ok){const u=this.ug;this.ug=null;this.ugT=this.boss?9+Math.random()*4:5+Math.random()*2;if(ok){for(const e of this.en)if(!e.dead)e.st=Math.max(e.st,u.k==='koma'?(e.d.boss?.6:1.2):e.d.boss?1.7:2.6);this.gauge=Math.min(100,this.gauge+(this.boss?16:14));this.ev.push({k:'toku',u:u.k})}}
 // えらんだ 合体わざ（o.gt）。なければ いちばん 強い 物
 gtw(){return GATT.find(q=>q.k===this.o.gt&&this.nA>=q.m)||gattOf(this.nA)}
 gattai(){if(this.gauge<100||this.gat||this.over)return false;this.gauge=0;this.gtN=(this.gtN||0)+1;const g=this.gtw();this.gat={...g,t:0,T:g.t,done:0};this.qs=[];this.sh=[];this.en.forEach((e,i)=>{if(!e.dead&&!e.d.boss)e.z=Math.min(e.z,-1.5-(i%3)*.55)});this.ev.push({k:'gat',g});return true}
 gatHit(){const E=this.en.filter(e=>!e.dead),S0=this.dps*this.atk()/10*this.gat.s;if(this.ug)this.toku(1);this.ev.push({k:'gatd',g:this.gat});for(const e of E){const n=S0*(e.d.boss?(E.length>1?.85:1):E.length<2?1:Math.max(.42,1.45/E.length))*(this.boss?1+this.G.bo:1)*(.95+Math.random()*.1);e.hp-=n;if(!e.d.boss){e.cast=0;if(e.B.length)e.big=e.B[e.bi].e}e.st=Math.max(e.st,e.d.boss?1.3:2.2);this.ev.push({k:'hit',n:Math.round(n),e,a:this.al[0],cr:1,sub:1,gat:1});if(e.hp<=0)this.die(e);if(this.over)return}}
 use(k){if(this.over||this.runT>0||this.du2<1||!(this.du[k]>0))return false;const E=this.en.filter(e=>!e.dead);
  if(k==='ame'||k==='melon'){if(this.hp>=this.mx)return false;const n=Math.round(k==='ame'?this.mx*.45:this.mx-this.hp);this.hp=Math.min(this.mx,this.hp+n);this.ev.push({k:'healB',n})}
  else if(k==='ramune')this.gauge=100;else if(k==='kosho')for(const e of E){e.st=Math.max(e.st,e.d.boss?2:3.4);if(e.cast>0){e.cast=0;e.big=e.B[e.bi].e*.6}}
  else if(k==='hanabi'){for(const e of E){const n=this.T.D*(E.length>2?2.2:3.2)*this.pw/(powBase(this.T.lv,TW[this.T.t])/10);e.hp-=n;this.ev.push({k:'hit',n:Math.round(n),e,a:this.al[0],cr:1});if(e.hp<=0)this.die(e)}}
  else if(k==='hachi')this.hon=12;else if(k==='tape')this.tape=1;
  this.du[k]--;this.du2--;this.ev.push({k:'use',i:k});return true}
 // 大わざが 当たる
 boom(e){const b=e.c,T=this.T;e.at=.4;const all=b.k==='all'||b.k==='ren',R=all?99:(b.R||1.75),W=b.W||.95;const inn=a=>all||(b.k==='sen'?Math.abs(a.x-e.tx)<W+.25:Math.hypot(a.x-e.tx,a.z-e.tz)<R);const L=this.al.filter(inn),duck=e.d.hot&&this.P.duck;
  if(this.tape){this.tape=0;this.ev.push({k:'big',e,b,ok:1,R});this.ev.push({k:'tapeok',e});e.st=Math.max(e.st,1.4)}
  else{const ok=this.guard>0;this.ev.push({k:'big',e,b,ok,duck,R});if(L.length)this.hurt(b.d*T.H*T.F*e.K*(e.p2?1.08:1)*(duck?.62:1)*(all?1:.6+.4*L.length/this.al.length)*(ok?.75:1),{x:all?0:e.tx,z:all?1.5:e.tz,o:e});
   if(ok){if(!(b.k==='ren'&&e.rn>0)){e.st=e.d.boss?2.4:2.6;this.gauge=Math.min(100,this.gauge+(e.d.boss?40:30))}this.ev.push({k:'nice',e});if(this.fa==='heart'&&this.hp>0){const n=Math.round(this.mx*this.fq);this.hp=Math.min(this.mx,this.hp+n);this.ev.push({k:'heart'},{k:'healB',n})}if(this.G.cu>0){const n=this.pw*this.al.reduce((a,q)=>a+q.d.atk,0)*this.G.cu;e.hp-=n;this.ev.push({k:'hit',n:Math.round(n),e,a:this.al[0],cr:1});if(e.hp<=0)this.die(e)}}
   else for(const a of L)a.st=Math.max(a.st,b.k==='nemu'?2.8:all?1.4:1.9)}
  if(b.k==='don'&&!e.d.boss){e.x=e.tx;e.z=e.tz-.4}if(b.k==='sen'&&!e.d.boss)e.z=clamp(e.z>0?-2.5:2.6,-4,3)}
 step(dt){this.t+=dt;if(this.over)return;
  if(this.gat){const g=this.gat;g.t+=dt;if(!g.done&&g.t>=g.h){g.done=1;this.gatHit();if(this.over)return}if(g.t>=g.T){this.gat=null;for(const a of this.al){a.st=0;a.x=a.hx;a.z=a.hz}}return}
  for(const k of['oen','hc','guard','gcd','tap','buf','hon'])this[k]=Math.max(0,this[k]-dt);this.gauge=Math.min(100,this.gauge+dt*2.7*(1+this.G.gr+this.P.gr));
  if(this.runT>0){this.runT-=dt;for(const a of this.al){a.z+=dt*4.5;a.ry=0;a.mv=1}if(this.runT<=0){this.over='run';this.ev.push({k:'ran'})}return}
  if(this.fw||this.fa){this.fxStep(dt);if(this.over)return}
  for(const q of this.qs.splice(0)){q.t-=dt;if(q.t<=0)q.f();else this.qs.push(q);if(this.over)return}
  if(this.ug){this.ug.t-=dt;if(this.ug.t<=0){const u=this.ug;this.toku(0);this.ev.push({k:'ugend',u:u.k});if(u.k==='sora'){const e=u.e.dead?this.en.find(e=>!e.dead):u.e;if(e){e.at=.4;this.hurt(this.T.H*this.T.F*e.K*(this.boss?.13:.085),this.al[0]);if(this.over)return}}}}
  else if(!this.en.some(e=>!e.dead&&(e.cast>0||e.rn>0))&&this.runT<=0){this.ugT-=dt;if(this.ugT<=0){const C=[];for(const e of this.en)if(!e.dead&&!e.mini&&e.st<=0&&!(this.boss&&!e.d.boss))for(const u of e.d.ug||[])if(this.K[UGK[u[0]].a].length)C.push([e,u]);const L=C.filter(c=>c[1][0]!==this.ugP);const p=(L.length?L:C)[Math.random()*(L.length||C.length)|0];if(p){this.ugP=p[1][0];this.ug={k:p[1][0],e:p[0],tx:p[1][1],t:UGK[p[1][0]].t};this.ugN++;this.hc=0;this.ev.push({k:'ug',u:this.ug})}else this.ugT=1.5}}
  const ko=this.ug&&this.ug.k==='koma',so=this.ug&&this.ug.k==='sora',fast=(this.oen>0?1.35:1)*(ko?.45:1),sp0=1+this.G.s+this.P.sp;
  for(const a of this.al){a.mv=0;a.at=Math.max(0,a.at-dt);if(a.st>0){a.st-=dt;continue}a.cd-=dt*fast*sp0;const d=a.d;
   if(this.guard>0){const dx=a.hx*.8-a.x,dz=a.hz-a.z,q=Math.hypot(dx,dz);if(q>.15){const v=Math.min(q,6*dt);a.x+=dx/q*v;a.z+=dz/q*v;a.mv=1}a.ry=PI;continue}
   if(d.ro==='h'){a.ry=PI;const dx=a.hx-a.x,dz=a.hz-a.z,q=Math.hypot(dx,dz);if(q>.1){const v=Math.min(q,d.sp*dt);a.x+=dx/q*v;a.z+=dz/q*v;a.mv=1}if(a.cd<=0){a.cd=d.iv;a.at=.35;a.wc++;const w=d.w;
     if(d.heal){const n=Math.max(1,Math.round(d.heal*(1+.12*(S.lv-1))*this.kf.o));if(this.hp<this.mx){this.hp=Math.min(this.mx,this.hp+n);this.ev.push({k:'heal',n,a})}else this.gauge=Math.min(100,this.gauge+2.5)}
     if(w.k==='buff'){this.buf=w.s;this.bufm=w.m;this.ev.push({k:'buff',a})}
     if(w.k==='guardup'&&a.wc%w.ev===0){this.guard=Math.max(this.guard,.9);this.ev.push({k:'guardup',a})}
     if(w.k==='magic'&&a.wc%w.ev===0){const r=Math.random();this.ev.push({k:'magic',a,r:r*4|0});if(r<.25)for(const e of this.en){if(!e.dead)e.st=Math.max(e.st,e.d.boss?.8:2)}else if(r<.5)this.gauge=Math.min(100,this.gauge+35);else if(r<.75)this.hp=Math.min(this.mx,this.hp+this.mx*.12);else this.cos+=coOf(this.T.t)*.12}}continue}
   const[e,q0]=this.near(a,this.en);if(!e)continue;let q=q0;const rg=d.ro==='f'?d.rg:.55;let dx=e.x-a.x,dz=e.z-a.z,l=Math.hypot(dx,dz)||1;a.ry=Math.atan2(dx,dz);if(e.d.boss&&d.ro==='n'){const R=e.r+.5+(a.th?Math.abs(Math.sin(a.th*7))*.5:0),X=e.x+Math.sin(a.th)*R*1.15,Z=e.z+Math.cos(a.th)*R;dx=X-a.x;dz=Z-a.z;l=Math.hypot(dx,dz)||1;q=l<.45?0:l+rg-.02}
   if(q>rg){const v=d.sp*fast*(a.ch?1.5:1)*dt;a.x+=dx/l*Math.min(v,q-rg+.02);a.z+=dz/l*Math.min(v,q-rg+.02);a.mv=1}
   else if(a.cd<=0){a.cd=d.iv*(.9+Math.random()*.2);a.at=.32;if(d.ro==='f'){this.ev.push({k:'shot',a,e});this.sh.push({a,e,t:l/9})}else this.sh.push({a,e,t:.14})}}
  for(const s of this.sh.splice(0)){s.t-=dt;if(s.t<=0){if(s.a.ch){s.a.ch=0;this.ev.push({k:'line',a:s.a,e:s.e,w:s.a.d.w});this.hit(s.a,s.e,s.a.d.w.m)}else this.waza(s.a,s.e)}else this.sh.push(s);if(this.over)return}
  const dt0=dt;if(this.fw==='toki'&&this.tkT>0)dt=dt0*(this.boss?.55:.4);for(const e of this.en){if(e.dead)continue;e.pop+=dt0;e.mv=0;e.at=Math.max(0,e.at-dt);if(e.rn>0){e.rn-=dt;if(e.rn<=0){this.boom(e);if(this.over)return}continue}if(e.st>0){e.st-=dt;continue}
   if(e.cast>0){e.cast-=dt;if(e.cast<=0){if(e.c.k==='ren')e.rn=.85;this.boom(e);if(this.over)return}continue}
   if(so)continue;
   if(e.B.length&&!this.ug){e.big-=dt*(e.p2?1.35:1);if(e.big<=0&&!this.en.some(q=>q!==e&&!q.dead&&(q.cast>0||q.rn>0))){const b=e.B[e.bi];e.bi=(e.bi+1)%e.B.length;if(e.B.length>2&&Math.random()<.3)e.bi=(e.bi+1)%e.B.length;e.big=e.B[e.bi].e;e.c=b;e.cast=e.ct=b.t;const L=this.al,a=e.d.boss?L[Math.random()*L.length|0]:this.near(e,L)[0];e.tx=a.x;e.tz=a.z;this.ev.push({k:'cast',e,b});continue}}
   e.cd-=dt*this.P.slow;const[a,q]=this.near(e,this.al);const rg=e.d.boss?3.6:e.d.rg||.5+e.r*.3,dx=a.x-e.x,dz=a.z-e.z,l=Math.hypot(dx,dz)||1;e.ry=e.d.boss?0:Math.atan2(dx,dz);
   if(q>rg&&e.d.sp){const v=Math.min(e.d.sp*dt,q-rg+.02);e.x+=dx/l*v;e.z+=dz/l*v;e.mv=1}else if(e.cd<=0){e.cd=e.d.iv*(.85+Math.random()*.3);e.at=.32;this.ev.push({k:'eatk',e,a});this.hurt(e.atk,a);if(this.over)return}}dt=dt0;
  const U=[...this.al,...this.en.filter(e=>!e.dead)],sq=this.al.length>14?.72:.92;for(let i=0;i<U.length;i++)for(let j=i+1;j<U.length;j++){const a=U[i],b=U[j],dx=b.x-a.x||.01,dz=b.z-a.z||.01,d=Math.hypot(dx,dz),m=(a.r+b.r)*sq;if(d<m){const k=(m-d)/2*Math.min(1,dt*12)/d,wa=a.d.boss?0:b.d.boss?2:1,wb=b.d.boss?0:a.d.boss?2:1;a.x-=dx*k*wa;a.z-=dz*k*wa;b.x+=dx*k*wb;b.z+=dz*k*wb}}
  for(const u of U){u.z=clamp(u.z,-4.6,3.9);const w=u.z>1.8?this.W*.82:this.W;u.x=clamp(u.x,-w,w)}}
}
