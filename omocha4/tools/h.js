// 本物の Chromium で 動かす 土台。W=作業場所（npm に playwright-core と @sparticuz/chromium）
const W=process.env.W||'/home/user/work';const {chromium}=require(W+'/node_modules/playwright-core');const http=require('http'),fs=require('fs'),path=require('path');const D=path.join(__dirname,'..');
// 画面の 中で 自動で おいて 強くする（1回分）
const AUTO=`(()=>{if(tut){tut=null;tipOff()}for(const t of sim.T)sim.wake(t);for(const g of sim.G)if(sim.can(g)==='ok'&&(sim.E.length>5||g.kind==='hl'||g.kind==='rv')){sim.fire(g);break}const up=sim.T.filter(t=>t.up<4).sort((a,b)=>sim.upCost(a)-sim.upCost(b)),n=sim.T.length;if(sim.team.length&&sim.free()&&n<=6+sim.T.reduce((a,t)=>a+t.up,0)){const L=sim.team.map((_,i)=>i).filter(i=>!(sim.team[i].lock>0)).sort((a,b)=>sim.count(a)-sim.count(b)||sim.cost(a)-sim.cost(b)),i=L[0];if(i!==undefined&&sim.bat>=sim.cost(i))sim.place(i,bestPad(i))}else if(up[0])sim.upgrade(up[0])})()`;
module.exports=async(o={})=>{const srv=http.createServer((q,r)=>{const f=path.join(D,q.url==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'}[path.extname(f)]||'application/octet-stream'});r.end(b||'')})}).listen(0);
 const br=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
 const cx=await br.newContext({viewport:{width:o.w||402,height:o.h||760},deviceScaleFactor:o.dpr||1,hasTouch:true,isMobile:true});const p=await cx.newPage();const er=[];p.on('pageerror',e=>er.push(e.stack||e.message));p.on('console',m=>['error','warning'].includes(m.type())&&!/deprecated|GPU stall|swiftshader|GL Driver/i.test(m.text())&&er.push(m.text().slice(0,900)));p.on('requestfailed',r=>er.push('NG '+r.url()));
 const url='http://127.0.0.1:'+srv.address().port+'/';fs.mkdirSync('/tmp/s',{recursive:true});await p.goto(url);
 const ev=s=>p.evaluate(s),shot=n=>p.screenshot({path:`/tmp/s/${n}.png`}),wait=t=>p.waitForTimeout(t);
 return{p,cx,br,er,ev,shot,wait,url,ready:()=>p.waitForFunction('mode==="title"',null,{timeout:60000}),end:async()=>{console.log('errors',er.length,er.slice(0,6).join('\n'));await br.close();srv.close()}}};

module.exports.AUTO=AUTO;
