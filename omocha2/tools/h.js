// 本物の Chromium で 動かす 土台。W=作業場所（npm に playwright-core と @sparticuz/chromium）
const W=process.env.W||'/home/user/work';const {chromium}=require(W+'/node_modules/playwright-core');const http=require('http'),fs=require('fs'),path=require('path');const D=path.join(__dirname,'..');
// 画面の 中で 自動で おいて 強くする（1回分）
const AUTO=`(()=>{if(tut){tut=null;tipOff()}for(const t of sim.T){sim.wake(t);if(t.sup>=1&&sim.E.length>4)sim.fire(t)}const up=sim.T.filter(t=>t.up<3).sort((a,b)=>b.m-a.m||sim.upCost(a)-sim.upCost(b)),n=sim.T.length,sb=n-sim.T.filter(t=>t.m).length;if(sim.team.length&&n<sim.pads.length&&sb<=sim.T.reduce((a,t)=>a+t.up,0)){const i=sim.team.map((_,i)=>i).sort((a,b)=>sim.cost(a)/TOY[sim.team[a].k].cost-sim.cost(b)/TOY[sim.team[b].k].cost)[0];if(sim.bat>=sim.cost(i))sim.place(i,bestPad(i))}else if(up[0])sim.upgrade(up[0])})()`;
module.exports=async(o={})=>{const srv=http.createServer((q,r)=>{const f=path.join(D,q.url==='/'?'index.html':decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':{'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2'}[path.extname(f)]||'application/octet-stream'});r.end(b||'')})}).listen(0);
 const br=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']});
 const cx=await br.newContext({viewport:{width:o.w||402,height:o.h||760},deviceScaleFactor:o.dpr||1,hasTouch:true,isMobile:true});const p=await cx.newPage();const er=[];p.on('pageerror',e=>er.push(e.stack||e.message));p.on('console',m=>['error','warning'].includes(m.type())&&!/deprecated|GPU stall|swiftshader|GL Driver/i.test(m.text())&&er.push(m.text().slice(0,900)));p.on('requestfailed',r=>er.push('NG '+r.url()));
 const url='http://127.0.0.1:'+srv.address().port+'/';fs.mkdirSync('/tmp/s',{recursive:true});await p.goto(url);
 const tapp=p.touchscreen.tap.bind(p.touchscreen);const rest=()=>p.waitForFunction("!document.querySelector('#ui.hold')&&!(typeof oT!=='undefined'&&performance.now()<oT)",null,{timeout:4000,polling:30}).catch(()=>0);if(!o.raw)p.touchscreen.tap=async(...a)=>{await rest();return tapp(...a)};
 const ev=s=>p.evaluate(s),shot=n=>p.screenshot({path:`/tmp/s/${n}.png`}),wait=t=>p.waitForTimeout(t);
 return{p,cx,br,er,ev,shot,wait,url,ready:()=>p.waitForFunction('mode==="title"',null,{timeout:60000}),end:async()=>{console.log('errors',er.length,er.slice(0,6).join('\n'));await br.close();srv.close()}}};

module.exports.AUTO=AUTO;
