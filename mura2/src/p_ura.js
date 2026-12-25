
/* ===== 裏技モード（テストプレイ用） ===== */
const URA=(()=>{try{return Object.assign({on:0,spd:1},JSON.parse(localStorage.getItem('mura2_ura')||'{}'))}catch(e){return{on:0,spd:1}}})();
URA.skip=null;
function uraSave(){localStorage.setItem('mura2_ura',JSON.stringify({on:URA.on,spd:URA.spd}))}
// 3回 タップで ナレーションを スキップ
(()=>{let ts=[];document.addEventListener('pointerdown',()=>{if(!URA.on||!URA.skip)return;const n=performance.now();ts=ts.filter(t=>n-t<900);ts.push(n);if(ts.length>=3){ts=[];const f=URA.skip;URA.skip=null;f()}},true)})();
function uraMenu(){let o=document.getElementById('ura');if(!o){o=document.createElement('div');o.id='ura';document.body.appendChild(o)}
 const b=(a,t,on)=>`<button data-u="${a}" class="${on?'on':''}">${t}</button>`;
 o.innerHTML=`<div class="uw"><h3>うら わざ モード</h3><p>テストプレイ用</p>
 <div class="ur"><span>うらわざ</span>${b('on1','ON',URA.on)}${b('on0','OFF',!URA.on)}</div>
 <div class="ur"><span>歩く 速さ</span>${b('s1','ふつう',URA.spd==1)}${b('s2','2ばい',URA.spd==2)}${b('s3','3ばい',URA.spd==3)}</div>
 <ul><li>オープニングや ぼうけんの ナレーションは、すばやく 3回 タップで スキップ</li><li>メニュー →「もちもの」→「ずかんで 見る」で えらんだ アイテムを ゲット できる</li></ul>
 ${b('x','とじる',0)}</div>`;o.classList.add('on');
 o.onclick=e=>{const a=e.target.dataset&&e.target.dataset.u;if(!a)return;if(a==='x'){o.classList.remove('on');return}if(a==='on1')URA.on=1;if(a==='on0')URA.on=0;if(a[0]==='s')URA.spd=+a[1];uraSave();uraMenu();uraBadge()}}
function uraBadge(){const l=document.querySelector('#title .logo');if(!l)return;let s=document.getElementById('urab');if(!s){s=document.createElement('div');s.id='urab';l.appendChild(s)}s.textContent=URA.on?`うらわざ ON（${URA.spd==1?'ふつう':URA.spd+'ばい'}）`:'';s.style.display=URA.on?'block':'none'}
document.addEventListener('DOMContentLoaded',()=>{});
setTimeout(()=>{const l=document.querySelector('#title .logo');if(!l)return;let c=0,t0=0;l.addEventListener('pointerdown',()=>{const n=performance.now();if(n-t0>1500)c=0;t0=n;c++;if(c>=5){c=0;uraMenu()}});uraBadge()},0);
