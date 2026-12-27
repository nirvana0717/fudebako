// ステータス画面の 数字が、戦いの 本当の 数字と 同じか。node tools/stat.js（計算）、画面つきは node tools/stat.js ui
const p=require('path').join(__dirname,'..')+'/';const D=require(p+'data.js');Object.assign(globalThis,D);const eco=require(p+'eco.js');Object.assign(globalThis,{eco});const {Sim}=require(p+'sim.js');
let n=0,ng=0;const eq=(a,b,w)=>{n++;if(Math.abs(a-b)>1e-9*Math.max(1,Math.abs(b))){ng++;if(ng<9)console.log('ちがう',w,a,b)}};
for(const t of TOYS)for(let rk=t.r;rk<=maxRk(t.k);rk++)for(const lv of[1,2,7,12,25,50])for(const b of[1,2,6,10])for(const fav of[0,1]){const s=eco.fresh();s.toys[t.k]=Object.assign(eco.mkToy(t.k),{lv,rk,b});s.fav=fav?t.k:'x';s.party=t.main?[]:[t.k];
 const q=eco.stats(s,t.k),S=new Sim(STAGES[3],eco.team(s),{seed:1,first:1e9,mains:t.main?[{k:t.k,lv,rk,b,fav:!!fav}]:[]});let o=S.T[0];if(!t.main){eq(q.bat,S.cost(0),t.k+' でんち');S.bat=1e9;const i=S.pads.findIndex(x=>!x[2]);o=S.place(0,i)}else eq(q.bat,S.upCost(o),t.k+' でんち');
 const w=[t.k,rk,lv,b,fav].join();eq(q.atk,S.stat(o),w+' こうげき');eq(q.rg,S.rng(o),w+' はんい');eq(q.spd,1/o.def.cd,w+' はやさ');eq(q.sup,o.def.sup,w+' ひっさつ');
 // 画面に 出る 値で、レベルが 1 上がれば かならず ふえて 見える
 const f=v=>v<99.95?Math.round(v*10)/10:Math.round(v);if(!(f(eco.stats(s,t.k,{lv:lv+1}).atk)>f(q.atk))){ng++;console.log('ふえて 見えない',w)}
 S.bat=1e9;const a0=S.stat(o),r0=S.rng(o);S.upgrade(o);if(!(S.stat(o)>a0&&S.rng(o)>r0)){ng++;console.log('パワーアップで ふえない',w)}}
console.log('くらべた 数',n,'ちがい',ng);
