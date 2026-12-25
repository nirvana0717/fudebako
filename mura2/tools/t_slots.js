// きろくの 切りかえで まざらないか：進んだ きろく→タイトル→べつの きろく が、開き直した 時と 同じか
const {start}=require('./lib');const fs=require('fs');(async()=>{const L=d=>fs.readdirSync(d).sort().map(f=>fs.readFileSync(d+'/'+f,'utf8'));const A=L('/tmp/sd_dome'),B=L('/tmp/sd_minato');let bad=0;
const SN=`(()=>{const h=s=>{let a=0;for(let i=0;i<s.length;i++)a=(a*31+s.charCodeAt(i))|0;return a};const m={};for(const k in MAPS)m[k]=h(MAPS[k].M.map(r=>Array.isArray(r)?r.join(''):r).join('/'));return JSON.stringify({m,ie:MAPS.ie.W,q:S.q,inv:S.inv,vd:VDEF.map(v=>[v.hx,v.hy]),comp:Object.keys(S.comp),robo:S.robo,gm:S.gm,cur:CUR,boss:S.boss,rb:RB.hp,need:MAPS.machi.exits.map(e=>!e.need||!!e.need())})})()`;
for(const[i,j]of[[53,0],[53,10],[45,3],[20,40],[0,53],[33,50]]){
 const X=await start({file:process.env.F});X.E(`localStorage.setItem(KEY0,${JSON.stringify(A[i])});localStorage.setItem(KEY0+'-s2',${JSON.stringify(B[j])});setSlot(1);startGame(false)`);await X.rest(9000);X.E("mtab='set';openMenu()");await X.g.step(22);
 const b=[...X.d.querySelectorAll('#pbody button')].find(b=>/おわる/.test(b.textContent));X.tap(b);await X.g.step(20);const b2=[...X.d.querySelectorAll('#pbody button')].find(b=>/タイトル|おわる|はい/.test(b.textContent)&&!/いいえ/.test(b.textContent));if(X.E("mode")!=='title'&&b2){X.tap(b2);await X.g.step(20)}
 if(X.E('mode')!=='title'){console.log('タイトルに もどれない',X.E('mode'),X.$('pbody').textContent.slice(0,80));bad++;continue}
 X.tap(X.d.querySelector('#slots [data-s="2"]'));await X.g.step(5);const s1=X.E("localStorage.getItem(KEY0)");await X.g.step(400);if(X.E("localStorage.getItem(KEY0)")!==s1||JSON.parse(X.E("localStorage.getItem(KEY0+'-s2')")).q!==JSON.parse(B[j]).q){bad++;console.log('✖ タイトルで きろくが かわった',i,j)}
 X.$('bCont').click();await X.g.step(3);const a=X.E(SN);
 const Y=await start({file:process.env.F});Y.E(`localStorage.setItem(KEY0,${JSON.stringify(A[i])});localStorage.setItem(KEY0+'-s2',${JSON.stringify(B[j])});setSlot(2);startGame(false)`);await Y.g.step(3);const c=Y.E(SN);
 if(a!==c){bad++;const p=JSON.parse(a),r=JSON.parse(c);for(const k in p)if(JSON.stringify(p[k])!==JSON.stringify(r[k]))console.log('✖ ちがう',i,'→',j,k,JSON.stringify(p[k]).slice(0,260),'／',JSON.stringify(r[k]).slice(0,260))}
 // はじめから（きろく3）も
 X.E('save()');await X.rest(9000).catch(()=>{});if(X.g.errs.length){bad++;console.log(X.g.errs.slice(0,2))}
 const q1=JSON.parse(X.E("localStorage.getItem(KEY0)")).q;if(q1!==JSON.parse(s1).q){bad++;console.log('✖ きろく1が かわった')}console.log(i,'→',j,'見た')}
console.log(bad?'✖ '+bad:'✓ ぜんぶ OK');process.exit()})().catch(e=>{console.log(e);process.exit(1)})
