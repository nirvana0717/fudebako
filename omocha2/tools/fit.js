// どの 子が どの ステージに 向くか（おすすめパーティの もと）。同じ 強さに そろえて 1しゅるいずつ 遊び、半分 勝てる 体力ばいりつを はかる。
// node tools/fit.js run <分け番> <分ける数> <たね> > 出力 ／ node tools/fit.js sum 出力… ＝ data.js の FIT に 入れる 文字
const {ST,play,care}=require('./styles.js');const eco=require('../eco.js');const SB=TOYS.filter(t=>!t.main).map(t=>t.k),MN=TOYS.filter(t=>t.main).map(t=>t.k);
if(process.argv[2]==='run'){const a=+process.argv[3],n=+process.argv[4],g=+process.argv[5]||1;let z=g*77+5;eco.setRand(()=>(z=(z*1664525+1013904223)>>>0)/4294967296);const s=eco.fresh();let c=0;
 const mg=(st,T,M,sd)=>{let lo=Math.log(.03),hi=Math.log(80);for(let q=0;q<8;q++){const m=(lo+hi)/2,w=play(Object.assign({},st,{h:st.h*Math.exp(m)}),T,M,sd+q,ST.futsu,{}).over==='win',d=(hi-lo)*.35;if(w)lo+=d;else hi-=d}return Math.exp((lo+hi)/2)};
 for(let i=0;i<45;i++){care(s,ST.futsu);if(i>2&&(!process.env.ONLY||process.env.ONLY.split(',').includes(''+i))){const L=eco.team(s),lv=Math.round(L.reduce((x,m)=>x+m.lv,0)/(L.length||1))||4,M=eco.mains(s,i),st=STAGES[i];
   for(const k of SB)if(c++%n===a){const m={k,lv,rk:TOY[k].r,b:1};console.log(i,k,(mg(st,[m],M,g*999+i*31)/powOf(m)).toFixed(4))}
   const ld=M[0].k;for(const k of MN)if(k!==ld&&k!==AWAY[i]&&c++%n===a){const m={k,lv,rk:Math.max(TOY[k].r,M[0].rk),b:1},q={k:'kendama',lv,rk:1,b:1};console.log(i,k,(mg(st,[q],[M[0],m],g*999+i*31)/rkMul(k,m.rk)).toFixed(4))}}
  eco.reward(s,i,true,3,20+i,1)}}
else{const o={};for(const f of process.argv.slice(3))for(const l of require('fs').readFileSync(f,'utf8').trim().split('\n')){const[i,k,v]=l.split(' ');((o[k]=o[k]||{})[i]=o[k][i]||[]).push(Math.log(+v))}
 const m=(k,i)=>o[k]&&o[k][i]?o[k][i].reduce((a,b)=>a+b,0)/o[k][i].length:null;const F={};for(const G of[SB,MN])for(let i=0;i<45;i++){const v=G.map(k=>m(k,i)),w=v.filter(x=>x!==null),av=w.reduce((a,b)=>a+b,0)/w.length;G.forEach((k,j)=>{F[k]=(F[k]||'')+(v[j]===null?'i':Math.max(8,Math.min(+process.env.TOP||24,Math.round((v[j]-av)/Math.log(1.18))+18)).toString(36))})}
 console.log('const FIT={'+Object.entries(F).map(([k,v])=>k+":'"+v+"'").join(',')+'};')}
