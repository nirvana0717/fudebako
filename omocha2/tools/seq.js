// ガチャ・変身・戦いで、同じ 音が 続けて 鳴りすぎないか（1.3までは 開いた カプセルが 毎コマ「drop」を 鳴らし「うー」と 聞こえた）。node tools/seq.js
require('./h.js')({w:402,h:874,dpr:1}).then(async h=>{const{p,ev,wait}=h;await h.ready();
 await ev(`window.__stop=1;__n=0;__se=[];for(const k in SE)if(typeof SE[k]==='function'){const f=SE[k];SE[k]=(...a)=>{__se.push([__n,k]);return f.apply(SE,a)}}
 S.flag.open=S.flag.tut=S.flag.mv=S.flag.pl=S.flag.v11=1;for(let i=0;i<8;i++)S.st[i]=3;S.toys.robo=eco.mkToy('robo',25);S.kake=500;S.party=['robo'];
 window.sum=()=>{const c={},m={};for(const[t,k]of __se){c[k]=(c[k]||0)+1;m[k]=Math.max(m[k]||0,__se.filter(q=>q[1]===k&&q[0]>=t&&q[0]<t+.5).length)}__se.length=0;return Object.keys(c).map(k=>k+' '+c[k]+'回（半びょうに '+m[k]+'）').join('、')};go('home')`);
 const run=s=>ev(`(()=>{let n=${s}*60;while(n-->0){__n+=1/60;Gx.update(1/60,1)}})()`);
 for(const n of[1,10]){for(const r of[0,1,2,3]){await ev(`if(mode!=='gacha')go('gacha');__se.length=0;Gx.play(Array.from({length:${n}},(_,i)=>i===0&&${r}>=2?{k:${r}===2?'robo':'planet',r:${r}}:${r}===1?{k:'kendama',r:1}:{k:'neji',r:0,item:1}),()=>{Gx.over=1})`);let q=0;while(!(await ev('Gx.over||Gx.mode==="idle"'))&&q++<50)await run(.8);console.log(n+'回 レア度'+r,(q*.8).toFixed(1)+'秒',await ev('sum()'));await ev('Gx.over=0')}}
 await h.end()}).catch(e=>{console.log(String(e).slice(0,500));process.exit(1)});
