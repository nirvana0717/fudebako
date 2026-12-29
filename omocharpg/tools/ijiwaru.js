// いじわる：でたらめに さわる・きろくを 読みなおす・こわれた きろく。 xvfb-run -a node tools/ijiwaru.js [たね] [koen だけ なら k]
const H=require('./h.js');let s=+(process.argv[2]||1)*7919;const R=()=>(s=(s*16807)%2147483647)/2147483647;let er=0;
const run=(ls,sec,set)=>{const h=H({w:390,h:[690,760,874][(R()*3)|0],ls});h.ev(`{const r=W3.R.render.bind(W3.R);W3.R.render=(a,b)=>{if(a!==W3.sc&&a!==BS)r(a,b)}}${set||''};0`);const see={};try{for(let i=0;i<sec*15;i++){const q=R();if(q<.012&&h.ev('mode')==='map'&&h.ev('!fd'))h.ev(`openM(pick(['mise','gacha','kuni','camp','menu'].concat(fl.end?['omoi']:[])))`);else if(q<.07)h.tap(R()*h.W,R()*h.H);else if(q<(['map'].includes(h.ev('mode'))?.075:.2))h.ev(`{const b=mode==='menu'&&Math.random()<.5?HIT.find(q=>q.w===112):HIT[Math.floor(Math.random()*HIT.length)];HIT=[...HIT];if(b&&!(ov&&ov.rs)){const m=HIT;HIT=[];b.f()}else front()}`);else if(q<.22)h.ev(`up(1);down(${R()*h.W},${h.H*(.4+R()*.4)},1)`);else if(q<.5)h.ev(`move(${R()*h.W},${R()*h.H},1)`);h.ev('koma(1/15)');see[h.ev('mode')]=1;
  if(i%40===0){const b=h.ev(`[S.hp,S.co,S.ex,W3.px,W3.pz].every(Number.isFinite)&&S.hp>0&&S.co>=0&&Object.values(S.du).every(q=>q>=0)&&!(mode==='map'&&solidAt(W3.px,W3.pz))`);if(!b){er++;console.log('へん',h.ev(`JSON.stringify([S,W3.px,W3.pz,mode])`).slice(0,300));break}}}}catch(e){er++;console.log('エラー',e.stack.split('\n').slice(0,4).join(' / '))}
 const lv=h.ev('S.lv');const h2=H({ls:h.ls});if(h2.ev('S.lv')!==lv){er++;console.log('きろくが ちがう',lv,h2.ev('S.lv'))}console.log(Object.keys(see).join(' '),'Lv',lv,'人',h.ev('S.fr.length'))};
const V=o=>({'omocha-rpg-trial1':JSON.stringify({v:2,fl:{start:1,w1:5},...o})});
const A5={c_daidokoro:1,c_ofuro:1,sen_ofuro:1,start:1,w1:5};
const N=['ken','rappa','tate','yumi','dora','nabe','awahei','ahiru','jishaku','kaizoku','mahou','kiba','kaiju','heli','buriki','koma','kuru','dice','robo','crayon','kikansha','uchu','usagi','snow','dragon'];
const KO=process.argv[3]==='k';if(!KO){run({},150,"S.fl.start=1;mode='map';enter('daidokoro',21,80,PI)");run({'omocha-rpg-trial1':'{こわれた'},20);
run({'omocha-rpg-trial1':JSON.stringify({v:1,lv:9,co:5000,map:'daidokoro',x:15,z:12,fr:['ken','nai','nabe','ahiru'],it:{xx:2,cook:9},eq:['cook','xx',null],fl:{start:1,w1:1}})},60);
run(V({lv:12,co:4000,map:'ofuro',x:17,z:47,fr:['ken','nai','nabe','ahiru','ken','rappa','yumi','mahou'],du:{ame:4,medal:3,xx:3,kosho:2,hanabi:2},ds:{ame:1},evo:{ken:'kishi',tate:'oodate',yumi:'xx'},it:{xx:2,cook:9},eq:['w99','a3','ohkan','xx',null],wp:['w0','w4'],fl:{start:1,w1:5,c_daidokoro:1,sen_ofuro:1}}),150);
run(V({lv:'x',ex:null,co:-5,hp:NaN,map:'nai',fr:'x',it:null,eq:3,du:[1],fl:{start:1}}),40);
run(V({lv:14,co:9000,fr:['ken','rappa','tate','yumi','dora','nabe'],du:{medal:9},fl:{start:1,c_daidokoro:1,c_ofuro:1}}),120);
run(V({lv:16,co:3000,map:'niwa',x:12,z:28,fr:N.slice(0,11),du:{ame:4,k_ari:1,hachi:3,tape:2,ramune:2},fl:A5}),120);
run(V({lv:22,co:3000,map:'hon',x:5,z:27,fr:N.slice(0,16),du:{ame:4,k_kagi:1},fl:{...A5,c_niwa:1,aki_niwa:1}}),120);
run(V({lv:28,co:9000,map:'yane',x:17,z:10,fr:N.slice(0,21),du:{melon:4,k_neji:1},fl:{...A5,c_niwa:1,c_hon:1,aki_yane:1}}),120);
run(V({lv:33,co:9000,map:'machi',x:15,z:17,fr:[...N,'hajime'],du:{melon:4,k_neji:1},wp:['w15'],eq:['w15','a14',null,null,null],fl:{...A5,c_niwa:1,c_hon:1,c_yane:1,end:1}}),120,"openM('omoi')");
run(V({lv:33,co:9000,map:'machi',x:15,z:17,fr:N,fl:{...A5,c_niwa:1,c_hon:1,c_yane:1}}),70,"parade()");
// 新しい 国の 中で：あちこちに 立たせて、仕掛けや ミニゲームも でたらめに
for(const[k,n,L]of[['ofuro',6,[[21,90],[6,88],[21,82],[29,30.4],[9,43]]],['niwa',6,[[17,88],[17,75],[17,56],[17,47],[17,36],[21,18]]],['hon',6,[[21,132],[16,120],[19,92],[25,80],[26,74],[17,52],[21,31]]],['yane',6,[[21,148],[21,134],[17,112],[17,97],[21,70],[21,59],[21,12]]]])for(const[x,z]of L)run(V({mg:9,lv:15,co:900,map:k,x,z,fr:N.slice(0,k==='ofuro'?11:k==='niwa'?16:k==='hon'?21:k==='yane'?25:N.length),du:{ame:4},fl:{...A5,c_ofuro:k==='ofuro'?0:1,m_o1a:2,m_n1a:2,m_h1a:2,m_y1a:2,c_hon:k==='yane'?1:0,c_niwa:k==='niwa'?0:1}}),50,`for(const e of EV['${k}'])if(e.k==='gt'&&R0()<.5)fl['z_'+e.id]=1;M.rows=rowsOf(M);if(mode==='title')mode='map'`.replace('R0','Math.random'));
}
// 第2章：公園と 広場
if(KO||!process.argv[3])for(const[k,x,z,L]of[['koen',17,100],['koen',15,90],['koen',15,66],['koen',17,64.6],['koen',21,60],['koen',21,38],['koen',21,28],['koen',5,20],['koen',21,14],['hiroba',17,20],['machi',5.8,24.8],['machi',15,20]])run(V({mg:9,lv:33,co:4000,map:k,x,z,fr:[...N,'hajime'],du:{melon:3,ame:4,o_fune:1,o_donki:1},fl:{...A5,c_ofuro:1,c_niwa:1,c_hon:1,c_yane:1,end:1,m_o1a:2,m_n1a:2,m_h1a:2,m_y1a:2,m_e1:2,m_z1:2,m_p1a:2,m_b_all:2}}),45,`for(const e of EV.koen)if(e.k==='gt'&&Math.random()<.5)fl['z_'+e.id]=1;M.rows=rowsOf(M);if(mode==='title')mode='map'`);
console.log('だめ',er);
