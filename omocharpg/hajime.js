// 画面の 用意と 指の うけとり
'use strict';
function boot(){const box=document.getElementById('hako'),cv=document.getElementById('cv'),ovc=document.getElementById('ov');load();au.muted=!!S.mu;vlv();g=ovc.getContext('2d');
 const fit=()=>{W3.W=box.clientWidth||402;W3.H=box.clientHeight||874;if(W3.R)W3.size();P2.k=Math.min(window.devicePixelRatio||1,3);ovc.width=Math.round(W3.W*P2.k);ovc.height=Math.round(W3.H*P2.k)};fit();W3.init(cv);fit();window.addEventListener('resize',fit);
 M=null;enter('machi',15,17.4,0,1);playSong('');mode='title';W3.band=null;
 const xy=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 box.addEventListener('pointerdown',e=>{e.preventDefault();down(...xy(e),e.pointerId)});window.addEventListener('pointermove',e=>move(...xy(e),e.pointerId));window.addEventListener('pointerup',e=>{if(au.ctx)au.init();up(e.pointerId)});window.addEventListener('pointercancel',e=>up(e.pointerId,1));
 for(const n of['touchstart','touchmove','gesturestart','contextmenu','dblclick'])box.addEventListener(n,e=>e.preventDefault(),{passive:false});
 window.addEventListener('keydown',e=>{keys[e.key]=1;if((e.key===' '||e.key==='Enter')&&!e.repeat){au.init();front();e.preventDefault()}});window.addEventListener('keyup',e=>{keys[e.key]=0});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(M&&mode==='map'){S.x=W3.px;S.z=W3.pz}if(mode!=='title')save();au.ctx&&au.ctx.suspend&&au.ctx.suspend()}else if(au.ctx&&au.ctx.resume)au.ctx.resume()});
 let last=0,slow=0,n=0;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;try{koma(dt)}catch(e){console.error(e);if(!boot.e){boot.e=1;const w=document.getElementById('wait');if(w){w.style.display='grid';w.textContent='うまく うごきませんでした。ひらきなおして ください。'}}}
  // 重い 時は 細かさを 下げる
  if(!document.hidden&&t>3000){n++;if(dt>.026)slow++;if(n>=120){if(slow>70&&W3.q>.55){W3.q-=.2;W3.size();if(W3.q<.75)W3.R.shadowMap.type=THREE.BasicShadowMap}n=slow=0}}
  requestAnimationFrame(loop)};const w=document.getElementById('wait');if(w)w.style.display='none';requestAnimationFrame(loop)}
if(typeof window!=='undefined'&&!window.__test){const start=()=>{if(start.d)return;start.d=1;setTimeout(boot,30)};Promise.all(['Pop','Body'].map(f=>document.fonts.load('20px '+f,'あ1').catch(()=>0))).then(start);setTimeout(start,5000)}
