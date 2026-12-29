// 新しい 版が 出たら 知らせて、ひと押しで 入れかえる（公開ページだけ。読めない 時は なにも しない）
'use strict';
const ATA={v:'',t:-1e9,go:0,f:[]};
const atOk=()=>typeof location!=='undefined'&&typeof fetch==='function'&&/(^|\.)github\.io$/.test(location.hostname||'');
const atSin=(a,b)=>{const p=a.split('.'),q=b.split('.');for(let i=0;i<Math.max(p.length,q.length);i++){const d=(+p[i]||0)-(+q[i]||0);if(d)return d>0}return false};
// k 1：すぐ（起動・画面に もどった 時・エラー）。町に 入った 時は 1分に 1回まで
function atMiru(k){const n=performance.now();if(!atOk()||ATA.go||n-ATA.t<(k?3000:60000))return;ATA.t=n;ATA.go=1;fetch('ban.txt?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(s=>{s=(''+s).trim();if(/^\d{1,3}(\.\d{1,3}){1,2}$/.test(s)&&atSin(s,VER)){ATA.v=s;for(const f of ATA.f.splice(0))f()}}).catch(()=>{}).then(()=>{ATA.go=0})}
// 開きなおす。住所は 同じ（きろくも 同じ）。古い 控えが 出ない ように しるしだけ かえる
function atHiraku(){try{const u=new URL(location.href);u.searchParams.set('r',(ATA.v||VER)+'-'+Date.now().toString(36));location.replace(u.href)}catch(e){location.reload()}}
function atIku(){if(M&&mode==='map'&&!fd){S.x=W3.px;S.z=W3.pz}if(mode!=='title')save();atHiraku()}
// 地図と はじめの 画面だけに 小さく 出す
function atUi(W,H){if(!ATA.v||fd||mode!=='map'&&mode!=='title')return;const w=196,x=(W-w)/2,y=mode==='title'?ST+10:H-SB-64;btn(x,y,w,48,'',()=>{SE.ok();atIku()},{c:'g',r:16});tx('あたらしい ゲームが とどいたよ',W/2,y+19,11.5,'#fff',{a:'center',f:'b'});tx('おして いれかえる',W/2,y+38,15.5,'#fff',{a:'center'})}
