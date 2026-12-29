// 町の「星見の ぼうえんきょう」：やねうらの 星つなぎ（一筆書き）を、いつでも 遊べる。4つの 段、絵は 段ごとに 5つ。1回で 3つ つなぐ
'use strict';
// 線：[星, 星, 種類]。種類 1＝やじるしの 向きだけ、2＝2回 通る。a は やじるしに する 線の 番号（向きは 線の 書いた 順）
const HL=(p,s,o={})=>{const e=s.split(' ').map(q=>{const[a,b]=q.split('-').map(Number);return[a,b,0]});for(const i of o.a||[])e[i][2]=1;for(const i of o.w||[])e[i][2]=2;return{n:o.n,p,e}};
const HD=[
 {n:'いちばん星',c:'#45b05c',tx:'はじめての 星つなぎ',go:{co:50,m:{m1:5}},G:[
  HL([[.5,.04],[.98,.4],[.8,.96],[.2,.96],[.02,.4]],'0-2 2-4 4-1 1-3 3-0',{n:'ひとでぼし'}),
  HL([[.5,.97],[.2,.45],[.8,.45],[.26,.2],[.5,.04],[.74,.2]],'0-1 0-2 1-2 1-3 3-4 4-5 5-2',{n:'アイス'}),
  HL([[.02,.72],[.98,.72],[.76,.96],[.24,.96],[.5,.72],[.5,.04],[.12,.52],[.86,.52]],'4-0 0-3 3-2 2-1 1-4 4-6 6-5 5-7 7-4 5-4',{n:'ヨット'}),
  HL([[.5,.06],[.04,.5],[.96,.5],[.5,.5],[.5,.84],[.26,.94]],'0-1 1-3 3-2 2-0 0-3 3-4 4-5',{n:'かさ'}),
  HL([[.5,.04],[.1,.26],[.02,.56],[.34,.6],[.66,.6],[.98,.56],[.9,.26],[.28,.96],[.72,.96]],'3-2 2-1 1-0 0-6 6-5 5-4 4-3 3-7 7-8 8-4',{n:'きのこ'})]},
 {n:'星空',c:'#f39a1a',tx:'線が ふえて、道も ふえるよ',go:{co:100,m:{m2:4}},G:[
  HL([[.06,.05],[.34,.26],[.66,.26],[.94,.05],[.98,.56],[.72,.94],[.28,.94],[.02,.56],[.5,.62]],'0-1 1-2 2-3 3-4 4-5 5-6 6-7 7-0 7-8 8-4 7-1 2-4',{n:'ねこ'}),
  HL([[.02,.74],[.03,.52],[.26,.48],[.36,.2],[.7,.2],[.8,.48],[.97,.53],[.98,.74],[.2,.74],[.3,.95],[.4,.74],[.6,.74],[.7,.95],[.8,.74]],'0-1 1-2 2-3 3-4 4-5 5-6 6-7 7-13 13-12 12-11 11-10 10-9 9-8 8-0 2-5',{n:'くるま'}),
  HL([[.55,.1],[.92,.03],[.84,.27],[.28,.54],[.04,.73],[.28,.95],[.5,.75],[.76,.52],[.6,.36],[.78,.95],[.97,.73]],'3-4 4-5 5-6 6-3 3-0 0-1 1-2 2-0 0-8 8-7 7-10 10-9 9-7',{n:'さくらんぼ'}),
  HL([[.5,.02],[.38,.28],[.62,.28],[.02,.62],[.98,.62],[.4,.56],[.6,.56],[.24,.97],[.76,.97],[.5,.8]],'0-1 0-2 1-2 1-3 3-5 5-1 2-4 4-6 6-2 5-6 5-9 6-9 9-7 9-8 7-8',{n:'ひこうき'}),
  HL([[.02,.32],[.2,.2],[.34,.04],[.52,.2],[.46,.44],[.97,.38],[.88,.76],[.56,.94],[.22,.84],[.2,.5],[.66,.64]],'0-1 1-2 2-3 3-4 4-5 5-6 6-7 7-8 8-9 9-0 4-10 10-7',{n:'あひる'})]},
 {n:'天の川',c:'#4a7ae8',tx:'やじるしの 線は、その 向きにだけ',go:{co:150,m:{m3:3}},G:[
  HL([[.28,.38],[.58,.6],[.48,.95],[.1,.95],[.02,.6],[.96,.04],[.98,.32],[.68,.36]],'0-5 5-7 7-6 6-1 0-2 0-3 1-3 1-4 2-4 0-1 1-2 2-3 3-4 4-0',{n:'ながれ星',a:[0,1,10]}),
  HL([[.5,.18],[.82,.3],[.96,.58],[.82,.84],[.5,.96],[.18,.84],[.04,.58],[.18,.3],[.5,.58],[.14,.05],[.86,.05]],'0-1 1-2 2-3 3-4 4-5 5-6 6-7 7-0 8-0 8-2 7-9 9-0 0-10 10-1 7-1',{n:'めざまし時計',a:[8,10,12]}),
  HL([[.02,.25],[.34,.25],[.66,.25],[.98,.25],[.85,.62],[.5,.92],[.15,.62]],'0-1 1-2 2-3 3-4 4-5 5-6 6-0 1-6 1-5 2-5 2-4',{n:'すいか',a:[1,5,8]}),
  HL([[.5,.02],[.3,.16],[.7,.16],[.5,.31],[.22,.44],[.78,.44],[.24,.8],[.76,.8],[.5,.97],[.02,.66],[.98,.66]],'0-1 0-2 1-3 2-3 1-4 2-5 3-4 3-5 4-9 9-6 4-6 5-10 10-7 5-7 6-8 7-8 6-7',{n:'ペンギン',a:[0,8,11,16]}),
  HL([[.02,.2],[.02,.78],[.27,.5],[.5,.26],[.73,.5],[.5,.74],[.98,.2],[.98,.78]],'2-0 0-1 1-2 2-3 3-4 4-5 5-2 4-6 6-7 7-4 3-5',{n:'キャンディ',a:[1,8,10]})]},
 {n:'大ぎんが',c:'#8a4fe0',tx:'金の 太い 線は、2回 通ろう',go:{co:200,m:{m3:6}},G:[
  HL([[.3,.03],[.7,.03],[.7,.23],[.3,.23],[.2,.4],[.8,.4],[.72,.72],[.28,.72],[.02,.6],[.98,.6],[.28,.97],[.72,.97]],'0-1 1-2 2-3 3-0 3-4 2-5 4-5 5-6 6-7 7-4 4-8 8-7 5-9 9-6 7-10 6-11 10-11 3-5 2-4',{n:'ロボット',a:[0,10,15],w:[6]}),
  HL([[.03,.07],[.42,.07],[.42,.37],[.68,.37],[.66,.09],[.92,.09],[.9,.37],[.98,.72],[.03,.72],[.34,.72],[.66,.72],[.18,.95],[.5,.95],[.82,.95]],'0-1 1-2 2-3 3-4 4-5 5-6 3-6 6-7 7-10 10-9 9-8 8-0 8-11 11-9 9-12 12-10 10-13 13-7 8-2 3-7',{n:'きかんしゃ',a:[3,12,16],w:[2]}),
  HL([[.1,.05],[.9,.05],[.31,.17],[.69,.17],[.97,.5],[.76,.93],[.24,.93],[.03,.5],[.5,.47],[.33,.69],[.67,.69]],'2-3 3-4 4-5 5-6 6-7 7-2 2-0 0-7 3-1 1-4 8-9 9-10 10-8 8-2 8-3 9-6 10-5 9-7 10-4',{n:'くま',a:[6,9,11],w:[3]}),
  HL([[.02,.08],[.33,.05],[.18,.3],[.34,.5],[.56,.38],[.92,.42],[.98,.68],[.76,.92],[.36,.92],[.1,.62],[.6,.1],[.88,.1],[.64,.66]],'2-0 0-1 1-2 2-9 9-8 8-7 7-6 6-5 5-4 4-3 3-2 4-10 10-11 11-5 4-12 12-5 3-9 8-12 12-7',{n:'くじら',a:[1,12,15],w:[5]}),
  HL([[.02,.2],[.2,.04],[.35,.2],[.5,.42],[.74,.5],[.98,.24],[.88,.68],[.8,.96],[.57,.76],[.34,.96],[.24,.64],[.19,.36],[.54,.17],[.72,.27]],'0-1 1-2 2-3 3-4 4-5 5-6 6-7 7-8 8-9 9-10 10-11 11-0 2-12 12-3 3-13 13-4 2-11 10-3 8-3 8-4 4-6',{n:'きょうりゅう',a:[4,12,20],w:[10]})]}];
// 今 いる 星 c と、のこりの 回数 r（線ごと）で、ぜんぶ 通れる 道を さがす
const hsNo=(G0,p)=>{const r=G0.e.map(q=>q[2]===2?2:1);for(let i=1;i<p.length;i++)r[hsE(G0,p[i-1],p[i])]--;return r},hsE=(G0,a,b)=>G0.e.findIndex(q=>q[0]===a&&q[1]===b||q[1]===a&&q[0]===b),hsOk=(q,a)=>q[0]===a||q[2]!==1&&q[1]===a;
function hsS(G0,p){const r=hsNo(G0,p),R=[],bad=new Set();let n=r.reduce((a,b)=>a+b,0);const go=c=>{if(!n)return true;const K=c+':'+r.join('');if(bad.has(K))return false;for(let i=0;i<r.length;i++)if(r[i]>0&&hsOk(G0.e[i],c)){const q=G0.e[i],d=q[0]===c?q[1]:q[0];r[i]--;n--;R.push(d);if(go(d))return true;R.pop();r[i]++;n++}bad.add(K);return false};if(p.length)return go(p[p.length-1])?R:null;for(let s=0;s<G0.p.length;s++){R.length=0;if(go(s))return[s,...R]}return null}

// ---------- きろく：fl.hb_段＝星（1〜3）、fl.hz_段＝見つけた 絵（ビット）、fl.ht_段＝メダルを もらった、fl.hgk＝ぜんぶの 絵の ごほうび
const hsSt=i=>fl['hb_'+i]|0,hsOn=i=>i===0||hsSt(i-1)>0,hsHas=(l,i)=>(fl['hz_'+l]|0)>>i&1,hsN=l=>HD[l].G.reduce((a,_,i)=>a+hsHas(l,i),0),hsAll=()=>HD.every((d,l)=>hsN(l)>=d.G.length);
let HSL=0;
Object.assign(KATA,{hosimi(m){const K=m.kin;m.add(G.cy(1.12,1.24,.22,28),'#3a4a9a',{y:.11}).add(G.cy(1.13,1.13,.07,28),K?'#ffd23a':'#8fa8ff',{y:.23});for(let i=0;i<5;i++){const a=i*TAU/5+.3;m.add(G.st(.13,.06,.03),K?'#fff6c0':'#ffe45a',{x:Math.cos(a)*.86,y:.28,z:Math.sin(a)*.86,rx:-PI/2,e:.5})}DECO.boenN(m);if(K)m.add(G.st(.34,.15,.08),'#ffd23a',{y:2.95,z:-1.0,e:.6})},hosimiG(m){m.kin=1;KATA.hosimi(m)}});
const hsOpen=()=>{if(!fl.hsm){fl.hsm=1;save();return talk('プラネタリウム',['やねうらの 星を 見て きたんだね！ 町でも 星つなぎが できるように、ぼうえんきょうを 立てたよ。','空には まだまだ 絵が かくれて いる。ぜんぶ 見つけて みてね！'],faceOf('planet'),()=>openM('hosimi'))}openM('hosimi')};
// 町に できた ことを 1回だけ 知らせる
const hsOsi=()=>{if(fl.z_yH&&!fl.hsn){fl.hsn=1;toast('町に 星見の ぼうえんきょうが できたよ！')}};
const hsPlay=i=>{HSL=i;SE.ok();mode='trans';fade(()=>{miniGo('hosiB',()=>{refresh();openM('hosimi')})},()=>{mode='mini'})};
const hsGo=D=>'コイン '+D.go.co+(D.go.m?'、'+Object.keys(D.go.m).map(k=>DG[k].n+' '+D.go.m[k]).join('、'):'');
// 小さな 星座の 絵
const hsMi=(G0,x,y,s,on)=>{rr(x,y,s,s,8);g.fillStyle=on?'#1a1c5a':'#d8c8a4';g.fill();if(!on){tx('？',x+s/2,y+s/2+7,19,'#fff8e4',{a:'center'});return}const q=i=>[x+5+G0.p[i][0]*(s-10),y+5+G0.p[i][1]*(s-10)];g.lineWidth=1.4;g.strokeStyle='#ffe45a';g.lineCap='round';g.beginPath();for(const[a,b]of G0.e){g.moveTo(...q(a));g.lineTo(...q(b))}g.stroke();g.fillStyle='#fff';for(let i=0;i<G0.p.length;i++){const[a,b]=q(i);g.beginPath();g.arc(a,b,1.7,0,7);g.fill()}};
function uiHosimi(){const W=W3.W,[y0,y1]=sheet('星見の ぼうえんきょう'),nt='1つの 段の 絵を ぜんぶ 見つけると、しんかの メダル！';tx(nt,W/2,y0+6,fit(nt,13,W-50,'b'),LB,{a:'center',f:'b'});const h=Math.min(156,(y1-y0-20)/4);HD.forEach((D,l)=>{const Y=y0+18+l*h,s=hsSt(l),on=hsOn(l),fu=hsN(l)>=D.G.length;rr(18,Y+3,W-36,h-10,18);g.fillStyle=on?'#fff':'#ecdcbc';g.fill();g.lineWidth=2.5;g.strokeStyle=fu?'#ffc21f':'#e2b06c';g.stroke();rr(26,Y+13,8,h-30,4);g.fillStyle=on?D.c:'#cbb486';g.fill();
  tx(D.n,44,Y+31,fit(D.n,19,120),on?BR:LB);if(on){for(let j=0;j<3;j++)star5(W-170+j*21,Y+24,9,j<s?'#ffb01f':'#e6d6b4');const k=Math.min(44,(W-172)/5-5);D.G.forEach((q,i)=>hsMi(q,44+i*(k+5),Y+40,k,hsHas(l,i)));const t=!s?'はじめての ごほうび：'+hsGo(D):D.tx;tx(t,44,Y+h-16,fit(t,11.5,W-76,'b'),!s?'#c8501f':LB,{f:'b'});btn(W-108,Y+40,78,42,'のぞく',()=>hsPlay(l),{c:'u',z:16,r:15});g.globalAlpha=fl['ht_'+l]?1:.38;tikI(W-46,Y+24,.72);g.globalAlpha=1}
  else{const t='「'+HD[l-1].n+'」を クリアすると ひらくよ';tx(t,44,Y+57,fit(t,12.5,W-90,'b'),LB,{f:'b'})}})}
// ---------- あそぶ
MNK.hosiB=[()=>hsMk(),d=>hsUp(d),(a,b)=>hsUi(a,b)];
// 出す 絵：まだ 見つけて いない 絵を 先に。1回で 3つ
const hsPick=()=>{const D=HD[HSL],A=D.G.map((_,i)=>i),sh=L=>{for(let i=L.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[L[i],L[j]]=[L[j],L[i]]}return L};return[...sh(A.filter(i=>!hsHas(HSL,i))),...sh(A.filter(i=>hsHas(HSL,i)))].slice(0,3).sort((a,b)=>a-b)};
function hsMk(){const m=MN;yaSc(M0=>{for(const[d,x,z,s]of[['hakoY',-5.2,-5,1.1],['lamp',-4.4,-1,1],['lamp',4.6,-1.4,1]])DECO[d](sub(M0,x,z,s,0));KATA.hosimi(sub(M0,2.9,1.2,1.1,-.4));for(let i=0;i<26;i++){const a=i*2.4;M0.add(G.st(.13+.05*(i%3),.06,.03),['#fff6c0','#bcd0ff','#ffd0e8'][i%3],{x:Math.cos(a)*(2+i*.24),y:5+(i*1.7)%5.5,z:-8.4,e:.9})}});yaNin(3);m.cb0=m.cb;hsRe();mnSay('星を つなごう！',1.4)}
function hsRe(){const m=MN;m.L=hsPick();m.r=0;m.f=0;m.nw=[];m.sr=undefined;hsNx(1)}
function hsNx(n){const m=MN;if(n){m.G=HD[HSL].G[m.L[m.r]];m.z=0}m.p=[];m.st='go';m.sh=0;hsHi()}
// ヒント：2回 しくじると はじめの 星、4回で つぎの 星も 光る
function hsHi(){const m=MN,on=!m.p.length&&m.z>1||m.z>3;m.h=on?hsS(m.G,m.p):null;m.no=m.z>3&&m.p.length>0&&!m.h?1:0}
function hsXY(i){const W=W3.W,w=Math.min(W-70,360),h=W3.H*.44,[x,y]=MN.G.p[i];return[(W-w)/2+x*w,ST+98+y*h]}
function hsAdd(i){const m=MN,G0=m.G,p=m.p,l=p[p.length-1];if(m.st!=='go'||i===l)return;if(!p.length){p.push(i);SE.star(0);hsHi();return}const e=hsE(G0,l,i);if(e<0)return;const r=hsNo(G0,p);if(r[e]<1||!hsOk(G0.e[e],l)){if(gate('yhn',500)){SE.no();m.ms=[r[e]<1?'その 線は もう 通ったよ':'やじるしの 向きに 通ってね',1.4]}m.sh=.3;return}p.push(i);SE.star(Math.min(6,p.length-1));r[e]--;
 if(!r.some(q=>q>0)){m.st='ok';m.w=1.8;m.ms=null;const k=m.L[m.r];if(!hsHas(HSL,k)){fl['hz_'+HSL]=fl['hz_'+HSL]|1<<k;m.nw.push(k);save()}SE.gold();for(let i=0;i<22;i++)m.P[i%2?'kira':'hosi5'in m.P?'hosi5':'kira'].add({x:rnd(-4,4),y:rnd(1,7),z:rnd(-2,1),s:rnd(.5,1),L:rnd(.7,1.4),vy:rnd(-.4,.8),face:1,vr:3});return}
 if(!G0.e.some((q,j)=>r[j]>0&&hsOk(q,i))){m.st='ng';m.w=1.1;m.z++;m.f++;SE.no();mnSay('いきどまり！',.9)}else hsHi()}
function hsDr(x,y,mv){const m=MN;if(m.st!=='go'||m.t<.5)return;m.fx=[x,y];let b=-1,q=mv?28:38;m.G.p.forEach((_,i)=>{const[a,c]=hsXY(i),d=Math.hypot(a-x,c-y);if(d<q){q=d;b=i}});if(b>=0&&!(mv&&!m.p.length))hsAdd(b)}
function hsOwari(){const m=MN,D=HD[HSL],o=hsSt(HSL);m.sr=m.f<2?3:m.f<5?2:1;m.first=o<1;m.up=m.sr>o;fl['hb_'+HSL]=Math.max(o,m.sr);m.go2=[];if(m.first){S.co+=D.go.co;for(const k in D.go.m||{}){S.du[k]=(S.du[k]||0)+D.go.m[k];S.ds[k]=1}}else{m.co=2*(HSL+1)*m.sr;S.co+=m.co}
 if(hsN(HSL)>=D.G.length&&!fl['ht_'+HSL]){fl['ht_'+HSL]=1;S.du.medal=(S.du.medal||0)+1;S.ds.medal=1;m.go2.push('絵が そろった！ '+DG.medal.n+' 1つ')}if(hsAll()&&!fl.hgk){fl.hgk=1;S.du.medal=(S.du.medal||0)+1;S.ds.medal=1;m.go2.push('ぜんぶの 絵！ '+DG.medal.n+' 1つ','ぼうえんきょうが 金色に なった！')}
 save();m.st='kati';m.re=0;SE.win();if(m.go2.length)SE.rare(m.go2.length>1?3:2)}
function hsUp(dt){const m=MN;m.dr=hsDr;if(m.sh>0)m.sh-=dt;if(m.ms&&(m.ms[1]-=dt)<=0)m.ms=null;if(m.st==='ok'){m.w-=dt;if(m.w<0){if(++m.r>=m.L.length)hsOwari();else hsNx(1)}}else if(m.st==='ng'){m.w-=dt;if(m.w<0)hsNx(0)}else if(m.st==='kati')m.re+=dt;yaHop(dt);if(Math.random()<dt*(m.st==='kati'?16:4))m.P.kira.add({x:rnd(-4,4),y:rnd(2,7),z:-3,s:rnd(.3,.7),L:1.2,vy:-.3,face:1,vr:2});sunR(m.sc,8);sunTo(m.sc,0,0);mnCam([0,5.2,15.5,0,5.0,0,38])}
function hsUi(W,H){const m=MN,G0=m.G,D=HD[HSL],r=hsNo(G0,m.p),w=Math.min(W-70,360),h=H*.44,kt=m.st==='kati';
 if(!kt){mnHead(D.n+'  '+(m.r+1)+'／'+m.L.length,W);rr((W-w)/2-28,ST+64,w+56,h+68,26);g.fillStyle='rgba(12,14,52,.86)';g.fill();g.lineWidth=3;g.strokeStyle='#6a68b0';g.stroke();g.lineCap='round';
 const ln=(x,y,c,d,q,s,ds)=>{g.beginPath();g.moveTo(x,y);g.lineTo(c,d);g.lineWidth=q;g.strokeStyle=s;if(ds)g.setLineDash(ds);g.stroke();if(ds)g.setLineDash([])};
 G0.e.forEach(([a,b,t],i)=>{const[x,y]=hsXY(a),[c,d]=hsXY(b),n=t===2?2:1,u=n-r[i];if(t===2){if(r[i]>1){ln(x,y,c,d,13,'#c8922a');ln(x,y,c,d,6,'#2a2050')}else if(r[i])ln(x,y,c,d,13,'rgba(255,228,90,.3)'),ln(x,y,c,d,4,'#ffc94a',[4,10])}else if(!u)ln(x,y,c,d,4,t?'rgba(143,240,255,.85)':'rgba(200,206,255,.75)',t?null:[4,10]);
  if(!r[i]){ln(x,y,c,d,t===2?15:11,'rgba(255,228,90,.35)');ln(x,y,c,d,t===2?8:5,m.st==='ng'?'#ff9a8a':'#ffe45a')}
  if(t===1){const l=Math.hypot(c-x,d-y),X=(x+c)/2,Y=(y+d)/2,p=(c-x)/l,q=(d-y)/l;g.beginPath();g.moveTo(X+p*12,Y+q*12);g.lineTo(X-p*8-q*10,Y-q*8+p*10);g.lineTo(X-p*8+q*10,Y-q*8-p*10);g.closePath();g.fillStyle=u?'#ffe45a':'#8ff0ff';g.fill();g.lineWidth=2;g.strokeStyle='#14163c';g.stroke()}
  if(t===2&&r[i]){const X=(x+c)/2,Y=(y+d)/2;g.beginPath();g.arc(X,Y,11,0,7);g.fillStyle='#ffc94a';g.fill();g.lineWidth=2;g.strokeStyle='#14163c';g.stroke();tx(''+r[i],X,Y+5.5,15,'#4a2a08',{a:'center'})}});
 const l=m.p[m.p.length-1];if(m.st==='go'&&l!==undefined&&m.dn!==null&&m.dn!==undefined&&m.fx){const[a,b]=hsXY(l);ln(a,b,...m.fx,4,'rgba(255,228,90,.6)')}
 G0.p.forEach((_,i)=>{const[a,b]=hsXY(i),on=m.p.includes(i),R=(i===l?18:14)+(m.st==='ok'?3*Math.sin(TT*10+i):0);if(m.st==='go'&&m.h&&m.h[0]===i){g.beginPath();g.arc(a,b,25+3*Math.sin(TT*7),0,7);g.lineWidth=4;g.strokeStyle='#8ff0ff';g.stroke()}g.beginPath();g.arc(a,b,R+4,0,7);g.fillStyle=on?'rgba(255,228,90,.35)':'rgba(180,190,255,.2)';g.fill();yaIti(a,b,R);g.fillStyle=on?'#ffe45a':'#fff';g.fill();if(i===l&&m.st==='go'){g.lineWidth=3;g.strokeStyle='#ff8a3a';g.stroke()}});
 const y=ST+h+144;if(m.st==='go'){btn(W/2-138,y,130,46,'1つ もどす',()=>{SE.tap();m.p.pop();hsHi()},{c:'w',z:16,off:!m.p.length});btn(W/2+8,y,130,46,'はじめから',()=>{SE.tap();if(m.p.length>1){m.z++;m.f++}hsNx(0)},{c:'w',z:16,off:!m.p.length});const s=m.ms?m.ms[0]:m.no?'この 先は いきどまり。1つ もどそう':m.h?'光って いる 星が ヒントだよ':m.p.length?HSL>2?'2の 線は 2回 通ろう':HSL>1?'やじるしは 向きが きまって いるよ':'同じ 線は 2回 通れないよ':'星から 星へ、ゆびで なぞろう';yaSita(s,W,H,44,m.ms||m.no?'#ffd0c0':'#fff')}else if(m.st==='ok'){const v=eB(clamp((1.8-m.w)*5));g.save();g.translate(W/2,y+30);g.scale(Math.max(.01,v),Math.max(.01,v));tx(G0.n+'座！',0,8,fit(G0.n+'座！',34,W-60),'#ffe45a',{a:'center',o:'#a51f1a',w:9});g.restore()}return}
 if(m.re>.35&&!m.out){const u=eB(clamp((m.re-.35)*3.4)),n=m.go2.length,ph=330+n*34,Y=H*.5-ph/2+30;area(0,0,W,H,()=>{});g.save();g.translate(W/2,Y+ph/2);g.scale(u,u);g.translate(-W/2,-Y-ph/2);panel(22,Y,W-44,ph,24);ribbon('ぜんぶ つながった！',Y-20,22);
  for(let i=0;i<3;i++){const v=i<m.sr?eB(clamp((m.re-.7-i*.25)*5)):0;star5(W/2+(i-1)*58,Y+58,24,'#ecdcbc');if(v>0)star5(W/2+(i-1)*58,Y+58,24*v,'#ffb01f')}
  const k=54,x0=W/2-(m.L.length*(k+10)-10)/2;m.L.forEach((q,i)=>{hsMi(D.G[q],x0+i*(k+10),Y+92,k,1);if(m.nw.includes(q)){rr(x0+i*(k+10)+k-26,Y+86,34,17,8);g.fillStyle='#ee4036';g.fill();tx('NEW',x0+i*(k+10)+k-9,Y+98.5,10.5,'#fff',{a:'center'})}});
  const t='見つけた 絵  '+hsN(HSL)+'／'+D.G.length+(m.f?'   やりなおし '+m.f+'回':'   やりなおし なし！');tx(t,W/2,Y+168,fit(t,14,W-70,'b'),BR,{a:'center',f:'b'});const s=m.first?'はじめての ごほうび！  '+hsGo(D):'コイン ＋'+m.co;rr(40,Y+180,W-80,32,16);g.fillStyle=m.first?'#ffe9a8':'#fff';g.fill();tx(s,W/2,Y+201,fit(s,14,W-104),m.first?'#e0561c':'#c88a00',{a:'center'});
  m.go2.forEach((s,i)=>{const y=Y+216+i*34;rr(40,y,W-80,30,15);g.fillStyle='#ee4036';g.fill();tx(s,W/2,y+20.5,fit(s,15,W-104),'#fff',{a:'center'})});
  const y2=Y+ph-108,w=(W-44-40)/2;btn(36,y2,w,48,'もう いちど',()=>{if(m.re>.8){SE.ok();hsRe()}},{c:'w',z:17});btn(36+w+12,y2,w,48,'もどる',()=>{if(m.re>.8){SE.tap();miniEnd(1)}},{c:'y',z:17});if(HSL<3)btn(36,y2+54,W-72,46,'「'+HD[HSL+1].n+'」に いどむ',()=>{if(m.re>.8&&!m.out){SE.ok();m.out=1;const cb=m.cb0;fade(()=>{miniKesu();HSL++;miniGo('hosiB',cb)},()=>{mode='mini'})}},{c:'u',z:17,on:m.first});g.restore()}}
