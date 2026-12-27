// 「おすすめの 組」と「まとめて 育てる」だけで 45まで：node tools/reco.js <reco|val|futsu> <たね> [half|all]。all＝使っていない 子も ふくめた 全員。val＝レア度と レベルの 高い 5人を まとめて 育てる
const {ST,play,care}=require('./styles.js');const eco=require('../eco.js');const how=process.argv[2]||'reco',g=+process.argv[3]||1,half=process.argv[4]==='half',ALL=process.argv[4]==='all';
let z=g*77+5;eco.setRand(()=>(z=(z*1664525+1013904223)>>>0)/4294967296);const s=eco.fresh(),o=[];let T=0;
for(let i=0;i<45;i++){let l=0,ok=0,S;while(!ok&&l<15){
  if(how==='futsu')care(s,ST.futsu);else{while(s.ticket)eco.ticket(s);if(s.st[GACHA_AT])while(eco.canPull(s,10))eco.buy(s,10);for(const k in eco.SNACK)while(s[k]>0&&eco.snack(s,s.fav,k));
   const pk=()=>{if(how==='reco'){const r=eco.best(s,i);s.party=r.party;s.pick=r.pick}else{const v=k=>s.toys[k].rk*10+s.toys[k].lv*.1,O=Object.keys(s.toys);s.party=O.filter(k=>!TOY[k].main).sort((a,b)=>v(b)-v(a)).slice(0,5);s.pick=O.filter(k=>TOY[k].main).sort((a,b)=>v(b)-v(a))[0]}};pk();
   const ks=()=>ALL?[...new Set([...eco.lineup(s,i),s.pick,...s.party,...Object.keys(s.toys)])]:[...new Set([...eco.lineup(s,i),s.pick,...s.party])];for(let q=0;q<9;q++){let a=0;for(const k of ks())if(eco.rankUp(s,k))a=1;if(eco.grow(s,ks(),half).use)a=1;if(!a)break}pk()}
  S=play(eco.stage(s,i),eco.team(s),eco.mains(s,i),g*1000+i*20+l,ST.futsu,{});ok=S.over==='win';if(!ok)l++;T+=S.t;eco.reward(s,i,ok,ok?S.stars:0,S.coins,S.wave/S.waves.length)}o.push(l);if(!ok)break}
console.log(how,g,o.map((l,i)=>(i%5?'':'|')+(l||'·')).join(''),'まけ',o.reduce((a,b)=>a+b,0),(T/60|0)+'分',s.party.join());
