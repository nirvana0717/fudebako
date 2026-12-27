// 絵を 作る ための 土台：おもちゃの 兵隊の 形（../lib）を Node で 読み、三角の データに する。画面には 使わない
'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm');
const L=path.join(__dirname,'..','lib'),H=path.join(__dirname,'..','..','heitai');
const c={console,Math,performance:{now:()=>0},self:{},document:{createElementNS:()=>({}),createElement:()=>({style:{},getContext:()=>null})},V:{ci:0},S:{toys:{}},localStorage:{},setTimeout};c.window=c;c.globalThis=c;
vm.createContext(c);
vm.runInContext(fs.readFileSync(path.join(H,'three.min.js'),'utf8'),c);c.THREE=c.THREE||c.self.THREE;
const rd=f=>fs.readFileSync(path.join(L,f),'utf8').replace("'use strict';",'');
vm.runInContext(rd('data.js')+'\n'+rd('models.js')+'\n'+`
// アップに たえる ように、角を なめらかに
{const T=THREE;G.sp=(r,a=18,b=13)=>new T.SphereGeometry(r,Math.max(a,26),Math.max(b,18));G.hs=(r,a=18)=>new T.SphereGeometry(r,28,12,0,TAU,0,PI/2);
G.cy=(a,b,h,s=20)=>new T.CylinderGeometry(a,b,h,s<7&&s>2&&h>.3&&Math.max(a,b)>.1?s:Math.max(s,28));G.co=(r,h,s=18)=>new T.ConeGeometry(r,h,s<6?s:Math.max(s,26));G.to=(R,r,arc=TAU,s=20)=>new T.TorusGeometry(R,r,14,Math.max(s,34),arc);G.ca=(r,l)=>new T.CapsuleGeometry(r,l,8,20);
const rb=G.rb;G.rb=(w,h,d,r=.05,s=3)=>rb(w,h,d,r,Math.max(s,4));G.bx=(w,h,d)=>rb(w,h,d,Math.min(w,h,d)*.22,2)}
`+rd('forms.js')+'\n'+rd('heitai.js')+'\n;Object.assign(globalThis,{G,Mod,MODELS,FM,FMM,SMD,TOY,TAU,PI,clamp,lerp,mkRng,GOLD,INK,WHT,RED,flag,merlon,LOCO,setF:f=>FACE=f,setNOB:n=>NOB=n,flagOn,bad,feye})',c);
c.setNOB(1);
module.exports=c;
