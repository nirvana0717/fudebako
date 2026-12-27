// 難しさの 山と 谷：その時の チームで、ふつうの 人が 半分 勝てる 体力ばいりつ（大きいほど 楽）。node tools/margin.js <たね> <何番目> <何人で 分けるか>
const {ST,play,care}=require('./styles.js');const eco=require('../eco.js');const g=+process.argv[2]||1,a=+process.argv[3]||0,n=+process.argv[4]||1,sty=process.argv[5]||'futsu';
let z=g*77+5;eco.setRand(()=>(z=(z*1664525+1013904223)>>>0)/4294967296);const s=eco.fresh(),o={};
for(let i=0;i<45;i++){care(s,ST[sty]);if(i%n===a){const T=eco.team(s),M=eco.mains(s,i),st=STAGES[i];let lo=Math.log(.2),hi=Math.log(16);for(let q=0;q<9;q++){const m=(lo+hi)/2,w=play(Object.assign({},st,{h:st.h*Math.exp(m)}),T,M,g*999+i*31+q,ST[sty],{}).over==='win',d=(hi-lo)*.3;if(w)lo+=d;else hi-=d}o[i]=+Math.exp((lo+hi)/2).toFixed(2)}eco.reward(s,i,true,3,20+i,1)}
console.log(JSON.stringify(o));
