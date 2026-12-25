/* ===== ひろば ぼうえいせん（ぼうえい ベルで はじまる。コアの 柱を まもる） ===== */
// たおれても・やられても なくなる 物は ない。おなかは はじめる 前の ようすに もどる（S.dfh）
let DF={on:0};const BELL={x:20,y:18};const bellOn=()=>!!(S&&coreOn('metro'));
const DFL=[
 {m:7,k:['slime','batdrone']},{m:9,k:['slime','batdrone','tate']},{m:11,k:['snake','tate','batdrone']},{m:13,k:['hasami','snake','tate']},{m:15,k:['inu','hasami','skate']},{m:17,k:['loader','inu','skate']},{m:20,k:['firedrone','loader','welder']}];
const DFP=[{coin:10,sheet:2},{coin:12,rarechip:1},{coin:14,soukou:1,rarechip:1},{coin:16,dou:1,rarechip:1},{coin:18,hagane:1,rarechip:1},{coin:20,gold:1,rarechip:1},{coin:30,rarechip:4}];
const dfMax=()=>{const n=coreN();return n>=7?7:Math.max(1,n-1)};
const DFGATE=[{n:'西',at:[2.6,19.9]},{n:'北',at:[28,2.4]},{n:'東',at:[33,9]},{n:'南',at:[18,25.7]}];
// 柱までの 道（どの マスからも、つぎに すすむ マスが わかる）
function dfFlow(){const F=new Int16Array(MW*MH).fill(-1),q=[];for(let y=PIL.y-1;y<=PIL.y+2;y++)for(let x=PIL.x-1;x<=PIL.x+2;x++)if(!block(x,y)){F[y*MW+x]=0;q.push([x,y])}for(let i=0;i<q.length;i++){const[x,y]=q[i];for(const[a,b]of nb4){const X=x+a,Y=y+b;if(X<0||Y<0||X>=MW||Y>=MH||F[Y*MW+X]>=0||block(X,Y))continue;F[Y*MW+X]=F[y*MW+x]+1;q.push([X,Y])}}return F}
function dfStart(lv){if(DF.on||CUR!=='machi')return;closePanel();S.dfh=[S.hp,S.mz];S.hp=S.hpMax;S.mz=Math.max(60,S.mz);MOBS=[];EB=[];S.sp=Math.max(S.sp||0,40);const G=gunNow();if(G)P.am=G.mag;P.rlT=0;
 DF={on:1,lv,w:0,t:1.2,hp:100,q:[],F:dfFlow(),g:[],kl:0,T0:T};VILLS.length=0;P.x=(PIL.x+1)*TS;P.y=(PIL.y+3.4)*TS;P.ok=null;unstick(P);if(roHere()){RB.ko=0;RB.hp=roMax();RB.x=P.x+14;RB.y=P.y+4;unstick(RB)}
 sfx('adv');SHAKE=.3;monoNow('ジリリリリ！ ロボットが 来るぞ。コアの 柱を まもろう！');dfBar()}
function dfWave(){DF.w++;const L=DFL[DF.lv-1],n=4+Math.ceil(DF.lv*.5)+DF.w,G=DFGATE.slice().sort(()=>Math.random()-.5).slice(0,Math.min(DF.w,3));DF.g=G;DF.q=[];for(let i=0;i<n;i++)DF.q.push({k:L.k[Math.floor(Math.random()*L.k.length)],t:i*(1.75-DF.w*.15),g:G[i%G.length]});if(DF.w===3)DF.q.push({k:L.k[L.k.length-1],big:1,t:n*1.3+1,g:G[0]});DF.wt=0;
 sfx('qnew');FX.push({k:'num',x:P.x,y:P.y-44,t:2,v:`ウェーブ ${DF.w} / 3`,good:1});monoNow(DF.w===3?'さいごの ウェーブ！ 大きい リーダーが いるぞ！':G.map(g=>g.n).join('と ')+'から 来るぞ！')}
function dfSpawn(q){const D=MDEF[q.k],[a,b]=q.g.at,m={k:q.k,x:a*TS+(Math.random()*10-5),y:b*TS,vx:0,vy:0,t:1,f:1,hp:Math.round(D.hp*(q.big?3:1)*[1,.9,.7,.66,.58,.56,.6][DF.lv-1]),hurt:0,cd:0,df:1,angry:1,howl:1};if(q.big){m.big=1;m.hpM=m.hp}MOBS.push(m);unstick(m);FX.push({k:'poof',x:m.x,y:m.y-6,t:.5})}
// ふつうは 柱へ むかう。近くに たくみが いたら おそってくる（true なら いつもの うごきは しない）
function dfAI(m,D,d,dt){if(!DF.on)return false;const px=(PIL.x+1)*TS,py=(PIL.y+2)*TS,dp=Math.hypot(m.x-px,(m.y-py)*1.1);
 if(d<(m.big?52:40)&&dp>30)return false;
 if(dp<30){m.vx=m.vy=0;m.f=px>m.x?1:-1;m.pc=(m.pc??.5)-dt;if(m.pc<=0){m.pc=1.25;const n=(m.big?6:2)+Math.ceil(DF.lv*.2);DF.hp=Math.max(0,DF.hp-n);DF.ht=T;SHAKE=Math.max(SHAKE,.1);sfx('chop');FX.push({k:'burst',x:px+(m.x>px?13:-13),y:py-14,t:.22});FX.push({k:'num',x:px,y:py-46,t:.8,v:'-'+n,bad:1})}return true}
 let tx=Math.floor(m.x/TS),ty=Math.floor((m.y-2)/TS),v=DF.F[ty*MW+tx];let bx=null;if(v>0)for(const[a,b]of nb4){const w=DF.F[(ty+b)*MW+tx+a];if(w>=0&&w<v){v=w;bx=[tx+a,ty+b]}}
 const gx=bx?bx[0]*TS+8:px,gy=bx?bx[1]*TS+11:py,l=Math.hypot(gx-m.x,gy-m.y)||1,s=Math.min(46,D.spd*1.05)*(m.big?.75:1);m.vx=(gx-m.x)/l*s;m.vy=(gy-m.y)/l*s;move(m,m.vx*dt,m.vy*dt);unstick(m);if(Math.abs(m.vx)>4)m.f=m.vx>0?1:-1;return true}
function dfBar(){const b=$('boss');b.classList.add('on');b.querySelector('b').textContent=`コアの 柱　ウェーブ ${Math.max(1,DF.w)}/3　のこり ${DF.q.length+MOBS.filter(m=>m.df).length}`;$('bbar').style.width=DF.hp+'%'}
function dfTick(dt){if(!DF.on)return;if(CUR!=='machi'){dfEnd(-1);return}dfBar();if(talking()||busy())return;S.mz=Math.max(S.mz,40);FIGHT_T=Math.max(FIGHT_T,T-1);
 if(DF.hp<=0){dfEnd(0);return}
 if(DF.t>0){DF.t-=dt;if(DF.t<=0)dfWave();return}
 DF.wt+=dt;while(DF.q.length&&DF.q[0].t<=DF.wt)dfSpawn(DF.q.shift());
 if(!DF.q.length&&!MOBS.some(m=>m.df)){if(DF.w>=3){dfEnd(1);return}DF.t=3;const h=Math.round(S.hpMax*.25);S.hp=Math.min(S.hpMax,S.hp+h);DF.hp=Math.min(100,DF.hp+8);sfx('win');monoNow('よし！ つぎが 来る 前に、じゅんびだ！')}}
// ok 1:まもった 0:やられた -1:とちゅうで やめた
function dfEnd(ok){const D=DF;DF={on:0};MOBS=MOBS.filter(m=>!m.df);EB=[];BURST=0;$('boss').classList.remove('on');if(S.dfh){S.hp=Math.max(1,Math.min(S.hpMax,S.dfh[0]));S.mz=S.dfh[1];delete S.dfh}S.poison=0;P.kb=null;P.stunT=0;villInit.done=0;if(ok<0){save();return}
 if(!ok){sfx('lose');save();whenFree(()=>say([['たくみ',D.hp<=0?'ああっ、柱が 止まっちゃった……。でも、ミオが なおして くれたみたいだ。':'うう……。いちど 休もう。'],['たくみ',`つぎは もっと 強く なってから 来よう。（めやす：レベル ${DFL[D.lv-1].m}）`]],()=>save()));return}
 S.df=S.df||{s:{},d:0,c:0};const M=S.df,st=D.hp>=85?3:D.hp>=50?2:1,o=M.s[D.lv]||0,got=[],add=(k,n)=>{const e=got.find(g=>g[0]===k);if(e)e[1]+=n;else got.push([k,n])};
 if(!o)for(const k in DFP[D.lv-1])add(k,DFP[D.lv-1][k]);if(st===3&&o<3)add('rarechip',1);if(M.d!==S.day){M.d=S.day;M.c=0}if(M.c<3){M.c++;add('coin',3+D.lv)}M.s[D.lv]=Math.max(o,st);
 let ex='';if(!S.flags.dfAll&&DFL.every((_,i)=>M.s[i+1])){S.flags.dfAll=1;ex='ぜんぶの レベルを まもりきった！ ロボの 色「にじ色」が えらべるように なったよ！'}
 for(const[k,n]of got)giveC(k,n);save();sfx('qclear');P.poseEnd=performance.now()+1600;
 setTimeout(()=>whenFree(()=>panel('ひろばを まもった！',`<div class="dfr"><div class="dst">${[1,2,3].map(i=>`<span class="${i<=st?'':'no'}">★</span>`).join('')}</div><p>レベル ${D.lv}　柱の のこり ${D.hp}%</p>${ex?`<p class="qok">${ex}</p>`:''}<div class="gt">${got.map(([k,n])=>`<span><img src="${iconURL(k)}" alt="">${nm(k)}×${n}</span>`).join('')}</div></div>`,()=>{})),700)}
function openBell(){const M=S.df||{s:{}},mx=dfMax();if(!(DF.sel>=1&&DF.sel<=mx))DF.sel=Math.min(mx,(DFL.findIndex((_,i)=>!M.s[i+1])+1)||mx);S.flags.bell=1;
 const draw=()=>{panel('ぼうえい ベル',`<p class="pp sm">ベルを 鳴らすと、ロボットが ひろばに 来る。<br>3つの ウェーブが おわるまで、コアの 柱を まもろう！</p><div class="dfl">${DFL.map((L,i)=>{const op=i<mx,s=M.s[i+1]||0;return`<button data-a="${op?'L'+(i+1):'nop'}" class="${op?'':'lk'} ${DF.sel===i+1?'on':''}"><b>${op?'レベル '+(i+1):'？'}</b><small>${op?'★'.repeat(s)+'☆'.repeat(3-s):'コアが もどると'}</small></button>`}).join('')}</div><p class="pp sm">めやす：レベル ${DFL[DF.sel-1].m}（いま ${(S.str||0)+1}）　まけても なくなる 物は ないよ</p><button class="big" data-a="go" ${gunNow()?'':'disabled'}>${gunNow()?'ベルを 鳴らす！':'ガンを もって 来よう'}</button>`,a=>{if(a==='go'){dfStart(DF.sel);return}if(a&&a[0]==='L'){DF.sel=+a.slice(1);sfx('tap');draw()}})};draw()}
function drawBell(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x+a),Math.round(y+b),w,h)},sw=DF.on?Math.round(Math.sin(T*24)*2):0;R('rgba(20,30,40,.35)',0,12,17,4);R('#140c18',1,-14,3,28);R('#140c18',12,-14,3,28);R('#8a5a3a',2,-13,1,26);R('#8a5a3a',13,-13,1,26);R('#140c18',-1,-17,18,5);R('#c84a3a',0,-16,16,3);R('#140c18',4+sw,-11,9,11);R('#ffd23a',5+sw,-10,7,8);R('#fff4a0',5+sw,-10,2,7);R('#c0841a',4+sw,-3,9,2);R('#8a5a10',7+sw,-1,3,3);if(!S.flags.bell&&!DF.on)evMark(g,x+8,y-20)}
