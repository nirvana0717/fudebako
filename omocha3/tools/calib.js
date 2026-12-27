// 手ごたえ合わせ：node tools/calib.js はじめ おわり [とばし]  … 体力 h と こうげき a を さがして 1行ずつ 出す。育ちぐあいは「ふつうに 進めた 人」6通り
const {play,eco}=require('./bot.js');const A=+process.argv[2],B=+process.argv[3],ST=+process.argv[4]||1;
const mk=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const SV=[];for(let g=0;g<6;g++){eco.setRand(mk(g*7919+11));const s=eco.fresh(),L=[];for(let i=0;i<45;i++){eco.auto(s,'all',i);L.push(JSON.stringify(s));eco.reward(s,i,true,2,15,1)}SV.push(L)}
const setup=(i,g)=>{const s=JSON.parse(SV[g%6][i]);return[eco.team(s),eco.mains(s,i)]};
const run=(st,i,n,q)=>{let w=0,f=0,l=0;for(let g=0;g<n;g++){const[t,m]=setup(i,g),S=play(st,t,m,g*37+i+1,q);w+=S.over==='win';f+=S.falls;l+=S.life}return{w:w/n,f:f/n,l:l/n}};
const SLOW={slow:45,skw:.7},NORM={slow:20},DUMB={dumb:1,slow:30,skw:.6};
module.exports={run,setup,SLOW,NORM,DUMB,eco,play,SV};
if(require.main===module)for(let i=A;i<=B;i+=ST){const s0=STAGES[i],G=[0,1,2,3,4,5].map(g=>{const[t,m]=setup(i,g),L=[...t,...m].map(powOf);return L.reduce((a,b)=>a+b)/L.length}).reduce((a,b)=>a+b)/6;
 const ok=r=>i<3?r.l>9:r.w>tl,tl=(i<3?.98:i<5?.95:.9-.27*(i-5)/39)-(s0.boss&&i>5?.05:0)+(i%5===0&&i?.03:0),tf=i<3?.3:i<5?1.5:2.5+3*(i-5)/39;
 let a=G*(i<3?.8:2),h=1;for(let z=0;z<3;z++){let lo=.2*G,hi=14*G;for(let k=0;k<7;k++){h=Math.sqrt(lo*hi);ok(run(Object.assign({},s0,{h,a}),i,z>1?48:24,SLOW))?lo=h:hi=h}h=Math.sqrt(lo*hi);if(z===2)break;const f=run(Object.assign({},s0,{h,a}),i,24,NORM).f;a*=Math.max(.7,Math.min(1.4,Math.sqrt((tf+.7)/(f+.7))));a=Math.max(G*(i<3?.6:.9),Math.min(G*4,a))}
 const r=v=>+v.toPrecision(3),st=Object.assign({},s0,{h:r(h),a:r(a)}),N=run(st,i,36,NORM),L=run(st,i,36,SLOW),D=run(st,i,36,DUMB);
 console.log(`${i} [${r(h)},${r(a)}] G${G.toFixed(1)} h/G${(h/G).toFixed(2)} a/G${(a/G).toFixed(2)} 普${N.w*100|0}(${N.l.toFixed(1)},倒${N.f.toFixed(1)}) 遅${L.w*100|0}(${L.l.toFixed(1)},倒${L.f.toFixed(1)}) でた${D.w*100|0} 目標${tl.toFixed(2)}`)}
