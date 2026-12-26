// 手ごたえ合わせ：その時の チームで 半分 負ける 体力ばいりつ（よゆう）を ステージごとに 出す。node tools/calib.js [all|m] [たね]
const {play,run}=require('./bot.js');const mode=process.argv[2]||'all',g=+process.argv[3]||0;const out=[];
run(g,mode,{fast:1,cb:(st,team,_,mains)=>{let lo=.12,hi=40;for(let q=0;q<6;q++){const m=Math.sqrt(lo*hi);let w=0;for(let z=0;z<2;z++)w+=play(st,team,g*99+z*7+st.i,{mains,hard:m,dumb:z===1}).over==='win';if(w===2)lo=m;else if(w===0)hi=m;else{lo=hi=m;break}}out[st.i]=+Math.sqrt(lo*hi).toFixed(3)}});console.log(JSON.stringify(out));
