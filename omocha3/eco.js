// レベルと きろく（お試し版）。node でも 動く
'use strict';
if(typeof module!=='undefined'&&typeof TOYS==='undefined')Object.assign(globalThis,require('./data.js'));
const ITEM={},SNACK={},MAXBOND=0;
const eco=(()=>{
  const LV0={1:5,2:4,3:3};
  const mk=k=>({lv:TOY[k].main?6:LV0[TOY[k].r],rk:TOY[k].r,mr:TOY[k].r,b:1,bp:0});
  const START=['bikkuri','kendama','roketto','shabon','usagi'];
  const fresh=()=>{const toys={};for(const t of TOYS)toys[t.k]=mk(t.k);return{v:1,coin:0,neji:120,toys,party:START.slice(),pick:'taiko',fav:'tsumiki',st:{},seen:{},read:{},kills:0,flag:{},bell:{},mute:0,ls:null}};
  const lineup=s=>['tsumiki',s.pick];
  const fix=s=>{for(const t of TOYS)if(!s.toys[t.k])s.toys[t.k]=mk(t.k);if(!TOY[s.pick]||!TOY[s.pick].main||s.pick==='tsumiki')s.pick='taiko';s.party=s.party.filter(k=>TOY[k]&&!TOY[k].main);if(!s.party.length)s.party=START.slice();return s};
  const reward=(s,i,win,stars,got,prog)=>{s.ls=win?null:{i,n:s.ls&&s.ls.i===i?s.ls.n+1:1};const o=s.st[i]||0,first=win&&!o;let neji=got;if(win){neji+=30+i*10;if(first)neji+=90+i*25;neji+=Math.max(0,stars-o)*15;s.st[i]=Math.max(o,stars)}else neji+=Math.round((30+i*12)*prog);neji=Math.round(neji);s.neji+=neji;return{neji,first}};
  const aid=(s,i)=>s.ls&&s.ls.i===i?Math.min(6,Math.max(0,s.ls.n-1)):0;
  const stage=(s,i)=>{const n=aid(s,i),q=STAGES[i];return n?Object.assign({},q,{h:q.h*Math.pow(.9,n),a:q.a*Math.pow(.92,n),bat:q.bat+25*n,aid:n}):q};
  const cap=t=>LVCAP[t.rk];
  const lvUp=(s,k)=>{const t=s.toys[k];if(!t||t.lv>=cap(t))return false;const c=lvCost(t.lv);if(s.neji<c)return false;s.neji-=c;t.lv++;return true};
  const mem=(s,k)=>({k,lv:s.toys[k].lv,rk:s.toys[k].rk});
  const stats=(s,k,o)=>{const m=Object.assign(mem(s,k),o),d=TOY[k];return{hp:hpOf(m),df:dfOf(m),atk:d.dmg*powOf(m),hl:hlOf(m),spd:1/d.cd,sup:d.sup,bat:d.main?Math.round(d.cost*UPC[1]/5)*5:d.cost,cap:LVCAP[m.rk]}};
  const team=s=>s.party.map(k=>mem(s,k)),mains=s=>lineup(s).map(k=>mem(s,k));
  return{fresh,fix,lineup,reward,aid,stage,cap,lvUp,stats,team,mains,canRank:()=>false}})();
if(typeof module!=='undefined')module.exports=eco;
