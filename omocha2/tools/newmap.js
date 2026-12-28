// 新しい マップと 前の マップの 手ごたえを くらべる：その時の チームで、体力を 何ばいに すると 半分 負けるか（よゆう）と、戦いの 長さ
// node tools/newmap.js <前の data.js> <たね 何こ> [ステージ番号…]
const {play,run}=require('./bot.js');const OLD=require(require('path').resolve(process.argv[2])).MAPS,N=+process.argv[3]||6,I=(process.argv[4]||'2,3,4').split(',').map(Number),NEW=MAPS.slice();
const mid=(st,team,mains,sd,dumb)=>{let lo=Math.log(.1),hi=Math.log(30);for(let q=0;q<9;q++){const m=(lo+hi)/2,w=play(st,team,sd+q,{mains,hard:Math.exp(m),dumb}).over==='win',d=(hi-lo)*.35;if(w)lo+=d;else hi-=d}return(lo+hi)/2};
const R={};for(let g=0;g<N;g++)run(g+ +(process.env.G0||0),'all',{fast:1,to:Math.max(...I)+1,cb:(st,team,_,mains)=>{if(!I.includes(st.i))return;for(const[n,M]of[['old',OLD],['new',NEW]])for(const dumb of[0,1]){const s={...st,map:M[st.i]};const r=R[st.i+n+dumb]=R[st.i+n+dumb]||{m:[],t:[]};r.m.push(mid(s,team,mains,g*99+7,dumb));const p=play(s,team,g*31+1,{mains,dumb});r.t.push(p.t)}}});
const av=a=>a.reduce((x,y)=>x+y,0)/a.length;for(const i of I)console.log(STAGES[i].id,['old0','new0','old1','new1'].map(k=>{const r=R[i+k];return k+' よゆう '+Math.exp(av(r.m)).toFixed(2)+' 長さ '+av(r.t).toFixed(0)+'秒'}).join(' ｜ '));
