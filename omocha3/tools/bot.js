// 自動で あそぶ 人の かわり。人の ように「前に うける子、後ろに うつ子・なおす子」を おく。o で わざと かたよらせる
const {Sim}=require('../sim.js'),eco=require('../eco.js');
const ROW={u:[0,1,2],s:[1,2,0],h:[2,1,0]};
// o: slow=考える 間かく(コマ)、nosk=ひっさつを 使わない、skw=つかいおくれ、noup、only='u'/'s'/'h' の やくわりだけ、dumb=でたらめ
function play(st,team,mains,seed,o={}){const S=new Sim(st,team,{seed,mains,endless:o.endless,wseed:o.wseed});let n=0;const rr=S.r,step=1/(o.fps||20),TH=Math.round((o.slow||20)*(o.fps||20)/30),mix=team.filter(m=>o.only?TOY[m.k].ro===o.only:true),cap=S.pads.filter(p=>!p[3]).length;
 while(!S.over&&n<30*900){S.step(step);S.ev.length=0;n++;if(n%TH)continue;if(o.endless&&S.wave>=(o.maxw||60))break;
  if(!o.dumb||rr()<.4)for(const t of S.T)if(t.sleep>0){S.wake(t);break}
  if(!o.nosk)for(const g of S.G){if(S.can(g)!=='ok')continue;const E=S.live(),low=S.T.filter(t=>t.hp<t.max*.55).length,chg=S.E.some(e=>e.chg>0);let go=0;if(g.kind==='atk')go=E.length>=(S.wave>=S.waves.length?5:8)||E.some(e=>e.y>7.8);if(g.kind==='one')go=E.length>=4||E.some(e=>e.y>7.4);if(g.kind==='gd')go=chg||low>=3;if(g.kind==='hl')go=low>=3;if(g.kind==='rv')go=S.F.length>=2||S.F.length&&S.wave>=S.waves.length;if(go&&!(o.skw&&rr()<o.skw)){S.fire(g);break}}
  const danger=[0,0,0,0,0];for(const e of S.E)danger[e.c]+=e.hp/(10-Math.min(9,e.y))*(e.f.fly?.6:1);
  // サブが いない 時：メインを あぶない 列へ
  if(!team.length&&!(o.dumb&&rr()<.6)){const M=S.T.filter(t=>t.m&&!(t.mv>0));let D=danger.slice();if(!D.some(v=>v)&&S.waves[S.wave])for(const L of S.lane(S.wave))for(const c of L)D[c]+=1;M.forEach((t,j)=>{let b=t.c,bv=-1;for(let c=0;c<5;c++){let v=0;for(let q=0;q<5;q++)if(Math.abs(q-c)<=1)v+=D[q];if(c===t.c)v*=1.35;if(v>bv&&S.ok(t.row*5+c)&&(!S.at(t.row*5+c)||c===t.c)){bv=v;b=c}}if(b!==t.c)S.move(t,t.row*5+b);for(let q=0;q<5;q++)if(Math.abs(q-b)<=1)D[q]*=.15})}
  const cnt=r=>S.T.filter(t=>t.def.ro===r).length,L=[],dm=c=>danger.map((v,i)=>v*(i===c));
  if(S.T.length<cap)mix.forEach(m=>{const s=team.indexOf(m),D=TOY[m.k];if(m.lock>0)return;const cov=new Set(S.T.map(t=>t.c)).size;const w=o.only?1:cov<5?(D.ro==='h'?0.01:D.cost<100?1.3:.7):D.ro==='u'?(cnt('u')<5?1.3:.25):D.ro==='s'?(cnt('s')<cnt('u')+1?1.35:.8):(cnt('h')<1+(cnt('u')>=3)?1.1:.15);const tyw=!S.ty?1:1+.25*(st.ty.some(t=>beats(D.ty,t))?1:0)-.15*(st.ty.some(t=>beats(t,D.ty))?1:0);L.push([w*tyw*(powOf(m)**.3)/S.cost(s)*D.cost/(D.cost**.15),S.cost(s),0,s])});
  if(!o.noup&&(S.T.length>=Math.min(9,cap)||!team.length))for(const t of S.T)if(t.up<MAXUP){const c=S.upCost(t);L.push([(t.m?1:.85)*.9/(1+t.up*.5)*(t.def.ro==='h'?.6:1),c,1,t])}
  if(!L.length)continue;L.sort((a,b)=>b[0]-a[0]);let c=L[0];if(o.dumb){const A=L.filter(q=>S.bat>=q[1]);c=A[rr()*A.length|0]}if(!c||S.bat<c[1])continue;if(c[2]){S.upgrade(c[3]);continue}
  const D=TOY[team[c[3]].k];let b=-1,bv=-1e9;for(let p=0;p<15;p++){if(S.at(p)||!S.ok(p))continue;const r=p/5|0,cc=p%5,f=S.T.filter(t=>t.c===cc);let v=-ROW[D.ro].indexOf(r)*2;if(D.ro==='u')v+=(f.some(t=>t.def.ro==='u')?-5:0)+danger[cc]*.02+(cc===2?.2:0);if(f.length===0)v+=6;if(D.ro==='s')v+=-1.5*f.filter(t=>t.def.ro==='s').length+danger[cc]*.02+(S.pads[p][2]?3:0);if(D.ro==='h')v+=1-Math.abs(cc-2)*.4-3*S.T.filter(t=>t.def.ro==='h'&&Math.abs(t.c-cc)<2).length;if(o.dumb)v=rr();v+=rr()*.3;if(v>bv){bv=v;b=p}}
  if(b>=0)S.place(c[3],b)}
 return S}
module.exports={play,eco,Sim};
