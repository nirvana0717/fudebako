// 入れない 出口：ほんとうに 歩いて 入ろうとして、もどされた あと、歩いて はなれられるか（全部の 地図・全部の 出口）
const {start}=require('./lib'),{mid}=require('./mid');(async()=>{const T=await start({file:process.env.F}),{E,log,run}=T;await mid(T,'これからも 町づくり',{});
E("if(typeof inExit==='undefined')globalThis.inExit=(x,y,m)=>MAPS[CUR].exits.some(e=>(!e.on||e.on())&&x/TS>=e.x-m&&x/TS<e.x+e.w+m&&(y-2)/TS>=e.y-.4-m&&(y-2)/TS<e.y+e.h+.4+m);globalThis.zz=1;spawnMob=()=>{}");
E(`globalThis.reach=(sx,sy)=>{const R=new Uint8Array(MW*MH),q=[[sx,sy]];R[sy*MW+sx]=1;let n=0;while(q.length){const[x,y]=q.shift();n++;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+a,Y=y+b;if(X<0||Y<0||X>=MW||Y>=MH||R[Y*MW+X]||block(X,Y)||inExit(X*TS+8,Y*TS+12,0))continue;R[Y*MW+X]=1;q.push([X,Y])}}return n}`);
for(const m of E('Object.keys(MAPS)').filter(m=>m!=='ie')){const n=E(`MAPS['${m}'].exits.length`);for(let i=0;i<n;i++){
 const e=E(`(()=>{const e=MAPS['${m}'].exits[${i}];return[e.to,e.x,e.y,e.w,e.h]})()`);
 // 4つの 向きから 入ってみる ＋ 出口の まん中から はじめる（はまった きろく）
 let dl='',dirs=0,bad='';for(const[dn,dx,dy]of[['上から',0,1],['下から',0,-1],['左から',1,0],['右から',-1,0],['中から',0,0]]){
  E(`goMap('${m}',null,1);MOBS=[];(()=>{const e=MAPS['${m}'].exits[${i}];e.need0=e.need;e.need=()=>false;if(!e.no)e.no='テスト'})()`);
  const cx=e[1]+e[3]/2,cy=e[2]+e[4]/2;const p=dx||dy?E(`(()=>{const e=MAPS[CUR].exits[${i}];for(let j=0;j<3;j++)for(let k=0;k<e.w;k++){const x=Math.floor(${dx>0?'e.x-1.01+.5-j':dx<0?'e.x+e.w+.5+j':'e.x+k'}),y=Math.floor(${dy>0?'e.y-1.41+.5-j':dy<0?'e.y+e.h+.9+j':'e.y+e.h/2'});if(x>=0&&y>=0&&x<MW&&y<MH&&!block(x,y)&&!inExit(x*TS+8,y*TS+12,0))return[x*TS+8,y*TS+12]}return null})()`):[cx*16,(cy)*16+2];
  if(!p){E(`MAPS['${m}'].exits[${i}].need=MAPS['${m}'].exits[${i}].need0`);continue}
  E(`checkExit.ok=null;P.x=${p[0]};P.y=${p[1]};P.kb=null;P.x=Math.max(6,Math.min(MW*TS-6,P.x));P.y=Math.max(6,Math.min(MH*TS-3,P.y));if(block(Math.floor(P.x/TS),Math.floor(P.y/TS)))unstick(P)`);
  const saw=await run(400,()=>{if(E('talking()'))return true;E(`update.x=1;P.kb=null;(()=>{const v=1.2;move(P,${dx}*v,${dy}*v)})()`);return false},{idle:1});
  if(!saw){if(dx||dy)bad+=' '+dn+':会話なし'+E('[P.x/16,P.y/16].map(v=>v.toFixed(1))+""');else bad+=' 中:会話なし';}
  dirs++;dl+=dn+' ';const ok=await run(900,()=>!E('talking()'));await run(40,null);const st=E(`[talking(),inExit(P.x,P.y,0),freeAt(P,P.x,P.y),reach(Math.floor(P.x/TS),Math.floor((P.y-2)/TS)),P.x/16,P.y/16]`);
  if(saw&&(!ok||st[0]||st[1]||!st[2]||st[3]<60))bad+=' '+dn+':'+JSON.stringify(st.map(v=>typeof v==='number'?+v.toFixed(1):v));
  E(`MAPS['${m}'].exits[${i}].need=MAPS['${m}'].exits[${i}].need0`);if(E('CUR')!==m)bad+=' '+dn+'→うつった'}
 T.assert(!bad,m+' → '+e[0]+'（'+dl+'）'+bad)}}
T.log.splice(0,T.log.length,...T.log.filter(l=>/[✓✖]/.test(l)));T.done()})().catch(e=>{console.log(e);process.exit(1)})
