// かたよった 遊び方で 勝てるか：node tools/bots.js ステージ,ステージ [回数]。％（のこりの 月・たおれた 数）
const {run,setup,SLOW,NORM,DUMB,eco,play,SV}=require('./calib.js');const L=process.argv[2].split(',').map(Number),N=+process.argv[3]||18;
// f(きろく, ステージ) で 組を かえる
const go=(i,q,f)=>{let w=0,l=0,d=0;for(let g=0;g<N;g++){const s=JSON.parse(SV[g%6][i]);f&&f(s,i);const S=play(STAGES[i],eco.team(s),eco.mains(s,i),g*37+i+1,q);w+=S.over==='win';l+=S.life;d+=S.falls}return`${w/N*100|0}(${(l/N).toFixed(0)},${(d/N).toFixed(0)})`};
const sub=(s,p)=>{const K=Object.keys(s.toys).filter(k=>!TOY[k].main&&p(k)).sort((a,b)=>eco.val(s,b)-eco.val(s,a));s.party=K.slice(0,5);if(!s.party.length)s.party=[Object.keys(s.toys).find(k=>!TOY[k].main)]};
const best1=(s,r)=>{const k=Object.keys(s.toys).filter(k=>!TOY[k].main&&TOY[k].ro===r).sort((a,b)=>eco.val(s,b)-eco.val(s,a))[0];if(k)s.party=[k]};
const T=[['普',NORM],['遅',SLOW],['うつだけ',NORM,s=>sub(s,k=>TOY[k].ro==='s')],['うけるだけ',NORM,s=>sub(s,k=>TOY[k].ro==='u')],['なおすなし',NORM,s=>sub(s,k=>TOY[k].ro!=='h')],['うつ1人',NORM,s=>best1(s,'s')],['うける1人',NORM,s=>best1(s,'u')],['にがて組',NORM,(s,i)=>sub(s,k=>!STAGES[i].ty.some(q=>beats(TOY[k].ty,q)))],['技なし',Object.assign({nosk:1},NORM)],['強化なし',Object.assign({noup:1},NORM)],['Lvなし',NORM,s=>{for(const k in s.toys){s.toys[k].lv=Math.max(1,Math.round(s.toys[k].lv*.7))}}],
 // お気に入り：同じ ネジで 1人（ツミキ／サブ）だけ 高く 育てる
 ['お気に(ツ)',NORM,s=>{const t=s.toys;s.fav='tsumiki';s.pick='tsumiki';for(const k in t)t[k].lv=Math.max(1,Math.round(t[k].lv*.8));t.tsumiki.lv=Math.min(eco.cap(t.tsumiki),Math.round(t.tsumiki.lv*1.9))}]];
for(const i of L)console.log(i,T.map(([n,q,f])=>n+go(i,q,f)).join(' '));
