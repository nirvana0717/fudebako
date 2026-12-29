// 画面の 用意と 指の うけとり
'use strict';
// まもり：1コマだけの エラーは そのまま つづける。つづいた 時だけ 止めて、町から つづけられる ように
const ERR={n:0,stop:0,back:-1e9,e:''};
function mamoru(dt,ovc){if(ERR.stop)return;try{koma(dt);ERR.n=0}catch(e){ERR.n++;console.error(e);ERR.e=basho(e);if(ovc)ovc.width=ovc.width; // 絵の じょうたいを もとに もどす
  if(ERR.n>=15)tomaru()}}
const basho=e=>{let m='';try{m=[mode,ov&&ov.tab!==undefined?'たな'+ov.tab+(ov.sl!==undefined?'-'+ov.sl:''):'',S&&S.map,MN&&MN.k,EG&&EG.k,B&&B.src&&B.src.e&&B.src.e.id,S&&S.tai].filter(q=>q).join(' ')}catch(_){}const st=String(e&&e.stack||'').match(/([\w-]+\.js)[^\s:)]*:(\d+):(\d+)/);return VER+' / '+m+' / '+String(e&&e.message||e).slice(0,140)+(st?' / '+st[1]+':'+st[2]+':'+st[3]:'')};
// いまの 場面を 全部 やめて、きろくは そのままで 町へ
function machiHe(){const L=[()=>{if(MN)miniKesu()},()=>{MN=null},()=>{if(EG)eigaEnd()},()=>{EG=null},()=>{if(GTY.on)GTY.leave()}];for(const f of L)try{f()}catch(_){}
 B=null;ov=null;fd=null;later=[];toastQ=[];stick.on=0;stick.id=null;stick.mv=0;for(const k of['nz','jmp','hako','sl','kb','mvq','mvg','mvb','tx'])W3[k]=0;W3.gone={};W3.cam.fov=30;W3.cam.updateProjectionMatrix();enter('machi',TOWN[0],TOWN[1],PI);S.map='machi';[S.x,S.z]=TOWN;mode='map';save()}
function tomaru(){ERR.stop=1;const w=document.getElementById('wait');if(!w)return;const again=performance.now()-ERR.back<8000;w.textContent='';const d=document.createElement('div');d.style.cssText='padding:0 24px';const p=(s,c)=>{const q=document.createElement('p');q.textContent=s;q.style.cssText=c||'margin:0 0 14px;line-height:1.7';d.appendChild(q)};
 p(again?'まだ うまく うごきません。':'うまく うごかなく なりました。きろくは のこって います。');const b=document.createElement('button');b.type='button';b.textContent=again?'ひらきなおす':'町から つづける';b.style.cssText='font:inherit;font-size:20px;color:#fff;background:#ee4036;border:0;border-radius:18px;padding:14px 30px;margin:4px 0 20px';
 const at=()=>{if(ATA.v)b.textContent='あたらしく して つづける'};at();ATA.f.push(at);atMiru(1);
 b.addEventListener('pointerup',e=>{e.stopPropagation();if(atOk()){if(!again)try{machiHe()}catch(_){S.map='machi';[S.x,S.z]=TOWN;save()}return atHiraku()}if(again)return location.reload();try{machiHe();ERR.n=0;ERR.stop=0;ERR.back=performance.now();w.style.display='none'}catch(_){location.reload()}});d.appendChild(b);p('また 出たら、この 画面の 写真を 見せて ください。','margin:0 0 6px;font-size:13px');p(ERR.e,'margin:0;font:12px/1.5 ui-monospace,monospace;overflow-wrap:anywhere;opacity:.75');w.appendChild(d);w.style.display='grid'}
function boot(){const box=document.getElementById('hako'),cv=document.getElementById('cv'),ovc=document.getElementById('ov');load();au.muted=!!S.mu;vlv();g=ovc.getContext('2d');
 const fit=()=>{W3.W=box.clientWidth||402;W3.H=box.clientHeight||874;if(W3.R)W3.size();P2.k=Math.min(window.devicePixelRatio||1,3);ovc.width=Math.round(W3.W*P2.k);ovc.height=Math.round(W3.H*P2.k)};fit();W3.init(cv);fit();window.addEventListener('resize',fit);
 M=null;enter('machi',15,17.4,0,1);playSong('');mode='title';W3.band=null;
 const xy=e=>{const r=box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 box.addEventListener('pointerdown',e=>{e.preventDefault();down(...xy(e),e.pointerId)});window.addEventListener('pointermove',e=>move(...xy(e),e.pointerId));window.addEventListener('pointerup',e=>{if(au.ctx)au.init();up(e.pointerId)});window.addEventListener('pointercancel',e=>up(e.pointerId,1));
 for(const n of['touchstart','touchmove','gesturestart','contextmenu','dblclick'])box.addEventListener(n,e=>e.preventDefault(),{passive:false});
 window.addEventListener('keydown',e=>{keys[e.key]=1;if((e.key===' '||e.key==='Enter')&&!e.repeat){au.init();front();e.preventDefault()}});window.addEventListener('keyup',e=>{keys[e.key]=0});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){if(M&&mode==='map'){S.x=W3.px;S.z=W3.pz}if(mode!=='title')save();au.ctx&&au.ctx.suspend&&au.ctx.suspend()}else{if(au.ctx&&au.ctx.resume)au.ctx.resume();atMiru(1)}});window.addEventListener('pageshow',()=>atMiru(1));atMiru(1);
 let last=0,slow=0,n=0;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;mamoru(dt,ovc);
  // 重い 時は 細かさを 下げる
  if(!document.hidden&&t>3000){n++;if(dt>.026)slow++;if(n>=120){if(slow>70&&W3.q>.55){W3.q-=.2;W3.size();if(W3.q<.75)W3.R.shadowMap.type=THREE.BasicShadowMap}n=slow=0}}
  requestAnimationFrame(loop)};const w=document.getElementById('wait');if(w)w.style.display='none';requestAnimationFrame(loop)}
if(typeof window!=='undefined'&&!window.__test){const start=()=>{if(start.d)return;start.d=1;setTimeout(boot,30)};Promise.all(['Pop','Body'].map(f=>document.fonts.load('20px '+f,'あ1').catch(()=>0))).then(start);setTimeout(start,5000)}
