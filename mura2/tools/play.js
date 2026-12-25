// 子どもと 同じように タップして 遊ぶ ための 道具
const S0=require('./shim'),SH=require('./shoot');const fs=require('fs');
exports.mk=async(file)=>{const g=S0.boot(file);const w=g.w,d=w.document,$=id=>d.getElementById(id);const log=[];let shots=0;
 const ev=(el,t,x,y)=>{const e=new w.MouseEvent(t,{bubbles:true,cancelable:true,clientX:x??90,clientY:y??820});el.dispatchEvent(e)};
 const tap=el=>{const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;ev(el,'pointerdown',x,y);ev(el,'pointerup',x,y);ev(el,'click',x,y)};
 let lastTut='',lastDlg='';const on=id=>$(id)&&$(id).classList.contains('on');
 const both=()=>{const A=['tut','zkpop','chz','qb','dlg','adv'].filter(on);if(on('tut')&&A.length>1||on('zkpop')&&on('dlg')||on('qb')&&on('dlg'))return A.join('+');return''};
 const api={g,w,d,$,log,tap,ev,on,E:s=>g.ev(s),meas:()=>SH.measure(g),
  // 会話・説明・おしらせを 1つずつ すすめる
  async run(max,until,opt={}){for(let i=0;i<max;i++){await g.step(1);const b=both();if(b&&log.at(-1)!=='かさなり '+b)log.push('かさなり '+b);if(until&&until())return true;if(opt.idle)continue;
    if(on('tut')){const o=$('tut'),t=o.querySelector('.tt').textContent;if(t!==lastTut){lastTut=t;log.push('【説明】'+t);if(opt.onTut)await opt.onTut(t);await g.step(18)}if(o.onpointerdown){const h=o.querySelector('.hl'),st=h.style;const x=h.style.display==='none'?200:parseFloat(st.left)+parseFloat(st.width)/2,y=h.style.display==='none'?400:parseFloat(st.top)+parseFloat(st.height)/2;ev(o,'pointerdown',x,y)}continue}
    if(on('chz')||on('zkpop')){if(i%12===0){ev(d,'pointerdown')}continue}
    if($('adv').classList.contains('on')){if(i%30===0){const o=$('adv');if(o.onpointerdown)o.onpointerdown(new w.MouseEvent('pointerdown'))}continue}
    if(on('dlg')){const t=g.ev('lines[li]&&lines[li][0]+"「"+lines[li][1]+"」"');if(t&&t!==lastDlg){lastDlg=t;log.push(t)}if(i%4===0)ev($('dlg'),'pointerdown');continue}}
   return false},
  async shot(name){await SH.measure(g);SH.save(g,name);const{render}=await import('./paint.mjs');const r=await render(name);const L=[...r];log.push('📷 '+name+(L.length?' '+JSON.stringify(L):''));return L}};
 return api};
