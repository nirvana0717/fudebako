// 自動で あそぶ：node tools/bot.js [回数]。人の ように「前に うける子、後ろに うつ子・なおす子」を おく。style で わざと かたよらせる
const {Sim}=require('../sim.js'),eco=require('../eco.js');
const ROW={u:[0,1,2],s:[1,2,0],h:[2,1,0]};
// o: slow=考える 間かく(コマ)、nosk=ひっさつを 使わない、noup、one=k の 1種類だけ、only='u'/'s'/'h' の やくわりだけ、back=前の だんを あける、sup=守り・回ふく・ふっかつの 子だけ
function play(st,team,mains,seed,o={}){const S=new Sim(st,team,{seed,mains});let n=0;const rr=S.r,ok=(m)=>{const D=TOY[m.k];return o.one?m.k===o.one:o.only?D.ro===o.only:o.sup?['gd','hl','rv'].includes(D.sk):true};
 const mix=team.filter(ok);
 while(!S.over&&n<30*700){S.step(1/30);S.ev.length=0;n++;if(n%(o.slow||15))continue;
  if(!o.nosk)for(const g of S.G){if(S.can(g)!=='ok')continue;const E=S.live(),low=S.T.filter(t=>t.hp<t.max*.55).length,chg=S.E.some(e=>e.chg>0);let go=0;if(g.kind==='atk')go=E.length>=(S.wave>=S.waves.length?5:8)||E.some(e=>e.y>8);if(g.kind==='one')go=E.length>=4||E.some(e=>e.y>7.4);if(g.kind==='gd')go=chg||low>=3;if(g.kind==='hl')go=low>=3;if(g.kind==='rv')go=S.F.length>=2||S.F.length&&S.wave>=S.waves.length;if(go&&!(o.skw&&rr()<o.skw)){S.fire(g);break}}
  // いま いちばん ほしい もの
  const cnt=r=>S.T.filter(t=>t.def.ro===r).length,L=[];const danger=[0,0,0,0,0];for(const e of S.E)danger[e.p]+=e.hp/(10-Math.min(9,e.y))*(e.f.fly?.6:1);
  if(S.T.length<15&&!(o.max&&S.T.length>=o.max))mix.forEach(m=>{const s=team.indexOf(m),D=TOY[m.k];if(m.lock>0)return;const cov=new Set(S.T.map(t=>t.c)).size;const w=o.one||o.only||o.sup?1:cov<5?(D.ro==='h'?0.01:D.cost<100?1.3:.6):D.ro==='u'?(cnt('u')<5?1.3:.25):D.ro==='s'?(cnt('s')<cnt('u')+1?1.35:.8):(cnt('h')<1+(cnt('u')>=3)?1.1:.15);const tyw=o.noty?1:1+.25*(st.ty.some(t=>beats(D.ty,t))?1:0)-.15*(st.ty.some(t=>beats(t,D.ty))?1:0);L.push([w*tyw/S.cost(s)*D.cost/(D.cost**.15),S.cost(s),0,s])});
  if(!o.noup&&S.T.length>=Math.min(9,o.max||9))for(const t of S.T)if(t.up<MAXUP){const c=S.upCost(t);L.push([(t.m?1:.85)*.9/(1+t.up*.5)*(t.def.ro==='h'?.6:1),c,1,t])}
  if(!L.length)continue;L.sort((a,b)=>b[0]-a[0]);let c=L[0];if(o.dumb){const A=L.filter(q=>S.bat>=q[1]);c=A[rr()*A.length|0]}if(!c||S.bat<c[1])continue;if(c[2]){S.upgrade(c[3]);continue}
  const D=TOY[team[c[3]].k];let b=-1,bv=-1e9;for(let p=0;p<15;p++){if(S.at(p))continue;const r=p/5|0,cc=p%5;if(o.back&&r===0)continue;const f=S.T.filter(t=>t.c===cc);let v=-ROW[D.ro].indexOf(r)*2;if(D.ro==='u')v+=(f.some(t=>t.def.ro==='u')?-5:0)+danger[cc]*.02+(cc===2?.2:0);if(f.length===0)v+=6;if(D.ro==='s')v+=-1.5*f.filter(t=>t.def.ro==='s').length+danger[cc]*.02;if(D.ro==='h')v+=1-Math.abs(cc-2)*.4-3*S.T.filter(t=>t.def.ro==='h'&&Math.abs(t.c-cc)<2).length;if(o.dumb)v=rr();v+=rr()*.3;if(v>bv){bv=v;b=p}}
  if(b>=0)S.place(c[3],b)}
 return S}
const setup=(o={})=>{const s=eco.fresh();if(o.party)s.party=o.party;if(o.pick)s.pick=o.pick;if(o.lv)for(const k in s.toys)s.toys[k].lv=Math.min(eco.cap(s.toys[k]),s.toys[k].lv+o.lv);return s};
module.exports={play,setup,eco};
if(require.main===module){const N=+process.argv[2]||40;const run=(nm,su,o,i)=>{let w=0,l=0,f=0,t=0,rv=0,sk=0;for(let g=0;g<N;g++){const s=setup(su),S=play(STAGES[i],eco.team(s),eco.mains(s),g*37+i+1,o);w+=S.over==='win';l+=S.life;f+=S.falls;rv+=S.revs;t+=S.t;sk+=S.G.reduce((a,g)=>a+(g.used||0),0)}return`${(w/N*100|0)}%/${(l/N).toFixed(1)}/倒${(f/N).toFixed(1)}/${t/N|0}s/技${(sk/N).toFixed(1)}`};
 const T=[['ふつう',{},{slow:20}],['ゆっくり',{},{slow:45,skw:.7}],['でたらめ',{},{dumb:1,slow:30,skw:.6}],['Lv+2',{lv:2},{slow:20}]];
 if(process.argv[3]&&process.argv[3][0]==='x'){T.length=0;for(const t of TOYS.filter(t=>!t.main))T.push(['だけ:'+t.k,{party:[t.k]},{one:t.k,slow:20}]);T.push(['うつだけ',{party:['kendama','hikouki','roketto']},{only:'s',slow:20}],['うけるだけ',{party:['bikkuri','robo','king']},{only:'u',slow:20}],['治すだけ',{party:['shabon','usagi']},{only:'h',slow:20}],['守回復活だけ',{party:['robo','shabon','usagi']},{sup:1,slow:20}],['治す子なし',{party:['bikkuri','robo','kendama','hikouki','roketto']},{slow:20}],['前をあける',{},{back:1,slow:20}],['技なし',{},{nosk:1,slow:20}],['強化なし',{},{noup:1,slow:20}])}
 if(process.argv[3]&&process.argv[3][0]==='x'&&process.argv[4])for(let i=T.length;i--;)if(i%4!==+process.argv[4])T.splice(i,1);
 for(const[nm,su,o]of T)console.log(nm.padEnd(10,'　'),STAGES.map((_,i)=>run(nm,su,o,i)).join('  '))}
