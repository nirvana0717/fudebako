const {mk}=require('./play');
exports.start=async(o={})=>{const G=await mk(o.file||'/home/user/fudebako/mura2/index.html'),{E,run,tap,$,log,on}=G;await G.g.step(5);
 E('globalThis.__r=render;render=()=>{};');
 const T=Object.assign({},G);T.Q=()=>E('S.q<QUESTS.length?QUESTS[S.q].t:"おしまい"');
 T.free=()=>E('mode==="play"&&!AUTO&&!LOCK&&!talking()&&!busy()&&!VIS&&!ON("tut")&&!ON("qb")&&!ON("zkpop")&&!zkPop.q.length&&!ON("chz")&&!ON("adv")&&!ON("intro")&&!TIPQ.length&&!checkQuest.busy&&!qFlow()&&!(whenFree.n>0)');
 T.fail=m=>{console.log(log.join('\n'));console.log('✖✖ '+m,E('JSON.stringify({q:QUESTS[S.q]&&QUESTS[S.q].t,qs:S.qShown,sq:S.q,cur:CUR,busy:checkQuest.busy,talk:talking(),tut:ON("tut"),pan:$("pan").classList.contains("on"),wf:whenFree.n,tipq:TIPQ.map(x=>x.id),w:S.w,vis:!!VIS})'));console.log(G.g.errs.slice(0,6));process.exit(1)};
 T.rest=async(max=5000)=>{for(let i=0;i<8;i++)await G.g.step(1);let ok=await run(max,T.free);if(!ok)T.fail('おちつかない');await run(45,null);ok=await run(max,T.free);if(!ok)T.fail('おちつかない2')};
 T.quest=async(t)=>{await T.rest();if(T.Q()!==t)T.fail('クエストが ちがう。まっている：'+t);log.push('▶ クエスト「'+t+'」 '+E('qD0(QUESTS[S.q])'))};
 T.warp=(m,x,y)=>{E(`(()=>{if(CUR!=='${m}')goMap('${m}',[${x},${y}],1);P.x=${x}*TS;P.y=${y}*TS;unstick(P);P.kb=null})()`)};
 // 近くに 立って タップ
 T.use=async(pred,name)=>{const ok=E(`(()=>{const x0=P.x,y0=P.y;for(let r=0;r<=5;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const x=x0+dx*TS*.8,y=y0+dy*TS*.8;if(!freeAt(P,x,y))continue;P.x=x;P.y=y;for(const k of['u','d','l','r']){P.dir=k;P.ax=null;const h=findTarget();if(h&&(${pred})(h)){return h.n||h.k}}}P.x=x0;P.y=y0;return''})()`);if(!ok)T.fail('さわれない：'+name);log.push('（タップ：'+ok+'）');const c=$('cv');T.ev(c,'pointerdown',30,740);T.ev(G.w,'pointerup',30,740);T.ev(c,'pointerup',30,740);await G.g.step(3);return ok};
 T.btn=async(sel,txt)=>{const b=[...G.d.querySelectorAll(sel)].find(b=>!txt||b.textContent.includes(txt));if(!b)T.fail('ボタンがない '+sel+' '+txt);await G.g.step(20);tap(b);log.push('［'+(txt||b.textContent).trim().slice(0,20)+'］を おす');await G.g.step(3)};
 T.recipe=async(out)=>{const i=E(`RECIPES.findIndex(r=>r.out==='${out}')`);for(let k=0;k<8&&!G.d.querySelector(`[data-a="r${i}"]`);k++){const n=G.d.querySelector('[data-a="p+"]');if(!n||n.disabled)T.fail('レシピが ない '+out);tap(n);await G.g.step(18)}if(E('rsel')!==i)await T.btn(`[data-a="r${i}"]`);await T.btn('[data-a="quick1"]')};
 T.assert=(c,m)=>{log.push((c?'  ✓ ':'  ✖ ')+m);if(!c)T.bad=(T.bad||0)+1};
 T.done=()=>{console.log(log.join('\n'));console.log('エラー',G.g.errs.length,G.g.errs.slice(0,5));console.log(T.bad?'✖ だめ '+T.bad:'✓ ぜんぶ OK');process.exit()};
 T.shoot=async n=>{E('render=globalThis.__r;resize&&0;render()');const L=await T.shot(n);E('render=()=>{}');return L};return T};
