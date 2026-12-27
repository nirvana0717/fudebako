// 1ステージの 手ごたえ：node tools/onecal.js h a [回数]
const {Sim}=require('../sim.js');const LV={tsumiki:6,ahiru:6,bikkuri:6,kendama:6,robo:5,shabon:6,roketto:6},mem=k=>({k,lv:LV[k],rk:TOY[k].r,b:1});
const SUB=['bikkuri','kendama','robo','shabon','roketto'];
// くせの ちがう 遊び方：iv=見る 間かく、pow=パワーアップの タイミング、sk=ひっさつ、dodge=もどれ、only=この 子だけ
const B={ふつう:{iv:.8,pow:3,sk:1,dodge:.6},のんびり:{iv:2.2,pow:5,sk:.5,dodge:.2},でたらめ:{iv:2,rnd:1,sk:.3,dodge:0},上手:{iv:.4,pow:3,sk:1,dodge:1},よぶだけ:{iv:.8,pow:99,sk:1,dodge:.5},強くだけ:{iv:.8,pow:0,sk:1,dodge:.5},ひっさつなし:{iv:.8,pow:3,sk:0,dodge:.5},うつだけ:{iv:.8,pow:3,sk:1,dodge:.5,only:[1,4]},うけるだけ:{iv:.8,pow:3,sk:1,dodge:.5,only:[0,2]},なにもしない:{iv:999}};
const run=(st,b,seed)=>{const S=new Sim(st,SUB.map(mem),{seed,ty:1,mains:['tsumiki','ahiru'].map(mem)}),r=mkRng(seed*77+5);let nx=0;const dg=new Map();while(!S.over&&S.t<600){S.step(1/30);S.ev.length=0;S.hl.length=0;if(S.t<nx)continue;nx=S.t+(b.iv||1);const pc=S.pcost(),ids=(b.only||[0,1,2,3,4]);
  const ch=S.E.find(e=>e.chg>0);if(ch){if(!dg.has(ch.un))dg.set(ch.un,r()<b.dodge);if(dg.get(ch.un)&&!S.back)S.turn(true)}else if(S.back)S.turn(false);
  if(b.rnd){if(r()<.2)S.power();else S.call(r()*5|0)}else if(b.iv<99){const want=pc&&S.calls>=b.pow*(S.pw+1);if(want){if(S.bat>=pc)S.power()}else{const tank=S.T.filter(t=>t.def.ro==='u').length,L=ids.slice().sort((x,y)=>S.count(x)-S.count(y)||S.cost(x)-S.cost(y));if(tank<2&&!b.only)L.sort((x,y)=>(TOY[SUB[y]].ro==='u')-(TOY[SUB[x]].ro==='u'));if(S.bat>=S.cost(L[0]))S.call(L[0])||S.call(L[1])}}
  for(const g of S.G)if(S.can(g)==='ok'&&(S.E.length>5||S.E.some(e=>e.f.boss))&&r()<b.sk*(b.iv<1?.6:1)){S.fire(g);break}}return S};
if(require.main===module){const[h,a,N=20]=process.argv.slice(2).map(Number);const st=Object.assign({i:4},ONE_ST);if(h)st.h=h;if(a)st.a=a;for(const n in B){let w=0,l=0,t=0,f=0,c=0,p=0,lw=0;for(let i=1;i<=N;i++){const S=run(st,B[n],i);if(S.over==='win'){w++;l+=S.life}else lw+=S.wave;t+=S.t;f+=S.falls;c+=S.calls;p+=S.pw}console.log(n.padEnd(7,'　'),Math.round(w/N*100)+'%','のこり',w?(l/w).toFixed(1):'-','びょう',t/N|0,'たおれた',(f/N).toFixed(1),'よんだ',(c/N).toFixed(1),'強',(p/N).toFixed(1),'まけた なみ',N>w?(lw/(N-w)).toFixed(1):'-')}}
module.exports={run,B};
