// かたよった 遊び方で 1から 45まで：どこで 何回 負けるか、つまるか。node tools/styles.js <遊び方> [回数] [おわり]
const {Sim}=require('../sim.js');const eco=require('../eco.js');
const ST={
 futsu:{},heta:{r:.5,slow:2.2},                       // ふつうの 人（まよう・ときどき ひっさつを わすれる）、下手
 hitori:{grow:['tsumiki']},                           // ツミキだけ 育てる
 nashi:{grow:[]},                                     // レベルを 1回も 上げない
 nogacha:{gacha:0},                                   // ガチャは チケットだけ
 noup:{up:0},nosub:{sub:0},nosup:{sup:0},             // 戦いで パワーアップしない・サブを おかない・ひっさつを うたない
 isogi:{call:1},                                      // つぎの なみを すぐ よぶ
 jimen:{only:['kikansha','koma']},                    // 空に 当たらない サブだけ
 one:{party:1},                                       // サブは 1しゅるい
 norank:{rank:0},                                     // レア度を 上げない
 waru:{pad:'bad'},                                    // わるい 台に おく
 nani:{up:0,sub:0,sup:0}                              // 何も しない
};
const mk=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
function play(st,team,mains,seed,o,wide){const S=new Sim(st,team,{seed,mains});const R=mk(seed*31+7);let n=0,wait=1;const air=wide.air||(wide.air={});
 const dt=1/30,rt=o.slow||1.1;while(!S.over&&n<30*900){S.step(dt);for(const e of S.ev)if(e.k==='leak')air[e.e.k]=(air[e.e.k]||0)+1;S.ev.length=0;n++;wait-=dt;if(wait>0)continue;wait=rt*(.5+R());
  if(o.call&&S.next>0&&S.wave<S.waves.length&&S.T.length>2)S.callWave();
  for(const t of S.T){if(t.sleep>0&&R()<.7)S.wake(t)}
  if(o.sup!==0){const t=S.T.find(t=>t.sup>=1);if(t&&S.E.length>3&&R()<.75){S.fire(t);continue}}
  const free=S.pads.map((_,i)=>i).filter(i=>!S.T.some(t=>t.pad===i)),A=[];
  if(o.sub!==0&&free.length)team.forEach((m,i)=>{if(S.bat>=S.cost(i))A.push([0,i])});
  if(o.up!==0)for(const t of S.T)if(t.up<MAXUP&&S.bat>=S.upCost(t))A.push([1,t]);
  if(!A.length)continue;const c=A[R()*A.length|0];if(c[0]){S.upgrade(c[1]);continue}
  const rg=Math.min(TOY[team[c[1]].k].rg,3.4),v=free.map(i=>{const[x,y]=S.pads[i];let q=0;for(const p of S.paths)for(let k=0;k<p.pts.length;k+=3)if(Math.hypot(p.pts[k][0]-x,p.pts[k][1]-y)<rg)q++;return[q*(1+(R()-.5)*(o.r||.25)*2),i]}).sort((a,b)=>o.pad==='bad'?a[0]-b[0]:b[0]-a[0]);S.place(c[1],v[0][1])}
 return S}
function care(s,o){const own=()=>Object.keys(s.toys);while(s.ticket)eco.ticket(s);if(o.gacha!==0&&s.st[GACHA_AT])while(eco.canPull(s,10))eco.buy(s,10);
 const val=k=>s.toys[k].rk*10+s.toys[k].lv*.1,sub=own().filter(k=>!TOY[k].main).sort((a,b)=>val(b)-val(a));let P=o.only?sub.filter(k=>o.only.includes(k)):sub;if(!P.length)P=sub.slice(0,1);s.party=P.slice(0,o.party||PARTY);
 const mn=own().filter(k=>TOY[k].main).sort((a,b)=>val(b)-val(a));s.pick=mn[0];const T=o.grow?own().filter(k=>o.grow.includes(k)):[...new Set([...s.party,...mn])];
 for(;;){let a=0;if(o.rank!==0)for(const k of T)if(eco.rankUp(s,k))a=1;const L=T.filter(k=>s.toys[k].lv<eco.cap(s.toys[k])).sort((a,b)=>s.toys[a].lv-s.toys[b].lv);if(L.length&&eco.lvUp(s,L[0]))a=1;if(!a)break}
 for(const i in eco.SNACK)while(s[i]>0&&eco.snack(s,s.fav,i));}
function run(name,g,to=45){const o=ST[name],s=eco.fresh(),r=mk(g*77+5);eco.setRand(r);const out=[];for(let i=0;i<to;i++){let l=0,ok=0,S,w={};while(!ok&&l<15){care(s,o);S=play(eco.stage(s,i),eco.team(s),eco.mains(s,i),g*1000+i*20+l,o,w);ok=S.over==='win';if(!ok)l++;eco.reward(s,i,ok,ok?S.stars:0,S.coins,S.wave/S.waves.length)}out.push({i,l,ok,life:S.life,t:S.t,air:w.air});if(!ok)break}return{s,out}}
module.exports={run,ST,play,care};
if(require.main===module){const nm=process.argv[2],N=+process.argv[3]||3,to=+process.argv[4]||45,A=[];for(let g=1;g<=N;g++)A.push(run(nm,g,to));
 console.log(nm.padEnd(8),Array.from({length:to},(_,i)=>{const q=A.map(a=>a.out[i]).filter(Boolean);if(!q.length)return'';const l=q.reduce((a,b)=>a+b.l,0)/q.length;return(i%5?'':' |'+(i/5+1)+':')+(q.some(x=>!x.ok)?'×':l?l.toFixed(1):'·')}).join(' '),' 分',A.map(a=>a.out.reduce((x,y)=>x+y.t,0)/60|0).join(),'ガチャ',A.map(a=>a.s.pulls).join())}
