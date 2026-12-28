// 指で 広げる・動かす：本物の 指2本の できごと（CDP）で ためす。node tools/pinch.js [高さ] [ステージ番号]
const start=require('./h.js');const H=+process.argv[2]||874,I=+(process.argv[3]||4);let bad=0;const ok=(n,c,x='')=>{if(!c)bad++;console.log(c?'ok ':'だめ',n,x)};
(async()=>{const h=await start({w:402,h:H,dpr:2});await h.ready();const c=await h.cx.newCDPSession(h.p);const T=(t,L)=>c.send('Input.dispatchTouchEvent',{type:t,touchPoints:L.map(([x,y],i)=>({x,y,id:i}))});
 const Z=()=>h.ev('({...V.zm,u:V.unit,h:hold&&hold.k,zb:!!document.querySelector("#zb")})');
 await h.ev(`S.flag.tut=S.flag.mv=S.flag.pl=1;for(let j=0;j<8;j++)S.st[j]=3;for(const k of['kendama','hikouki','bikkuri','shabon'])eco.give(S,k);S.party=['kendama','hikouki','bikkuri','shabon'];start(${I})`);await h.wait(1300);
 ok('お知らせ',I!==4||await h.ev(`[...document.querySelectorAll('.toast')].some(e=>/広げる/.test(e.textContent))`));await h.shot('pz0');
 const pinch=async(a,b,A,B)=>{await T('touchStart',[a]);await T('touchStart',[a,b]);for(let i=1;i<=8;i++){const k=i/8,m=(p,q)=>[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k];await T('touchMove',[m(a,A),m(b,B)]);await h.wait(16)}await T('touchEnd',[B]);await T('touchEnd',[])};
 const g0=await h.ev('V.ground(200,400,0)');await pinch([180,400],[220,400],[110,400],[290,400]);let z=await Z();const g1=await h.ev('V.ground(200,400,0)');ok('広がる',z.z>1.5&&z.zb,JSON.stringify(z));ok('指の 間が ずれない',Math.hypot(g0[0]-g1[0],g0[1]-g1[1])<.4,g0.concat(g1).map(v=>v.toFixed(2)).join());await h.wait(500);await h.shot('pz1');
 // 1本で 動かす
 const e=await h.ev(`(()=>{for(let y=200;y<600;y+=12)for(let x=60;x<350;x+=12)if(padAt(x,y,V.unit*.6)<0&&toyAt(x,y)<0)return[x,y]})()`);const z0=await Z();await T('touchStart',[e]);for(let i=1;i<=8;i++){await T('touchMove',[[e[0]+i*8,e[1]+i*9]]);await h.wait(16)}await T('touchEnd',[]);z=await Z();ok('動く',Math.abs(z.x-z0.x)+Math.abs(z.y-z0.y)>15,`${z0.x|0},${z0.y|0} → ${z.x|0},${z.y|0}`);ok('何も 持って いない',!z.h);
 // 広げた まま カードで おく
 await h.ev('sim.bat=9999;paused=false');await h.p.touchscreen.tap(45,H-90);await h.wait(120);const n0=await h.ev('sim.T.length');ok('カードを 持つ',(await Z()).h==='slot');
 const e2=await h.ev(`(()=>{for(let y=200;y<600;y+=12)for(let x=60;x<350;x+=12)if(padAt(x,y)<0&&toyAt(x,y)<0)return[x,y]})()`);if(e2){await T('touchStart',[e2]);for(let i=1;i<=6;i++){await T('touchMove',[[e2[0]-i*7,e2[1]-i*5]]);await h.wait(16)}await T('touchEnd',[]);ok('動かしても 持った まま',(await Z()).h==='slot')}
 const p=await h.ev(`(()=>{for(let i=0;i<V.pads.length;i++){if(sim.T.some(t=>t.pad===i))continue;const p=V.px(V.pads[i][0],.2,V.pads[i][1]);if(p[0]>30&&p[0]<370&&p[1]>130&&p[1]<620)return[...p,i]}})()`);await h.p.touchscreen.tap(p[0],p[1]);await h.wait(200);ok('広げた 所に おける',await h.ev(`sim.T.some(t=>t.pad===${p[2]})`),(await h.ev('sim.T.length'))+'／'+n0);await h.ev('hold=null;mark()');
 // なかまを さわりながら 広げても、動かしたり 強くしたり しない
 const t=await h.ev(`(()=>{const t=sim.T[sim.T.length-1];const p=V.px(t.x,.55,t.y);return[p[0],p[1],t.up,t.pad]})()`);await pinch([t[0],t[1]],[t[0]>200?t[0]-60:t[0]+60,t[1]],[t[0],t[1]+20],[t[0]>200?t[0]-30:t[0]+30,t[1]]);ok('なかまに さわって ちぢめる',await h.ev(`(()=>{const t=sim.T[sim.T.length-1];return t.up===${t[2]}&&t.pad===${t[3]}&&!hold})()`));
 z=await Z();if(z.z===1){await pinch([180,400],[220,400],[110,400],[290,400])}await h.wait(300);await h.p.touchscreen.tap(60,76);await h.wait(1500);z=await Z();ok('ぜんぶ 見る で もどる',z.z===1&&!z.zb,JSON.stringify(z));
 await pinch([180,400],[220,400],[20,400],[380,400]);z=await Z();ok('広げすぎない',z.u<=97,z.u.toFixed(0));await pinch([20,400],[380,400],[190,400],[210,400]);z=await Z();ok('ちぢめると ぜんぶ',z.z===1&&!z.zb);
 // 台の 大きさ（ぜんぶ 見えて いる 時）
 const q=await h.ev(`(()=>{const P=V.pads.map(p=>V.px(p[0],.2,p[1]));let m=1e9;for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)m=Math.min(m,Math.hypot(P[i][0]-P[j][0],P[i][1]-P[j][1]));return{unit:V.unit,near:m,x0:Math.min(...P.map(p=>p[0])),x1:Math.max(...P.map(p=>p[0])),y0:Math.min(...P.map(p=>p[1])),y1:Math.max(...P.map(p=>p[1]))}})()`);console.log(JSON.stringify(q));
 console.log('だめ',bad);await h.end()})();
