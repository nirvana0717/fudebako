// マップだけを 文字の 色で 描いて、出口・人・ボスまで 歩けるかを しらべる
const fs=require('fs');const SRC='/home/user/fudebako/mura2/src/';const{createCanvas}=require('@napi-rs/canvas');
const code=`let mode='x',S=null;const mmCache={};function buildMM(){};function T0(){return 0};const cnt=()=>1,cntA=()=>1,QI=()=>0,Q_HOUSE=0,WARM=[];const coreOn=()=>false,furAt=()=>null;`+fs.readFileSync(SRC+'p_map.js','utf8')+fs.readFileSync(SRC+'p_world.js','utf8')+`;return{MAPS,BLOCK,calcReach,GATES,BP:typeof BPOS!=='undefined'?BPOS:null,PTS:{machi:[SPRING,PIL,SHOPP,FMP,HOUSE,IKESU],dump:[RORO],metro:[MIOP,...FUSEP.map(([x,y])=>({x,y}))],dome:[HANAP],minato:[KAIP],reitou:[GADP,...SWS.reitou.map(([x,y])=>({x,y}))],odori:SWS.odori.map(([x,y])=>({x,y})),tower:[OJIP,...SWS.tower.map(([x,y])=>({x,y}))]},KURIT,SRCH,NICHE}`;
const R=new Function(code)();const C={T:'#334',R:'#889',L:'#26c',W:'#38c','=':'#666','.':'#9a9',p:'#bbb',v:'#aa9',G:'#5b5',f:'#d8a',B:'#a4c',O:'#c84',X:'#f33',b:'#fd3',C:'#557',E:'#fff',r:'#853',u:'#537',q:'#58a',N:'#f90',U:'#e22',Q:'#0ff',Z:'#111',d:'#778','~':'#268',n:'#def',i:'#8df',a:'#546',k:'#f0a',K:'#ccc'};
const ids=(process.argv[2]||'machi,dump,metro,dome,minato,reitou,odori,tower').split(',');
for(const id of ids){const D=R.MAPS[id],k=12,c=createCanvas(D.W*k,D.H*k),g=c.getContext('2d');R.calcReach(id);
 for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++){g.fillStyle=C[D.M[y][x]]||'#f0f';g.fillRect(x*k,y*k,k,k);if(!D.reach[y*D.W+x]&&!R.BLOCK.includes(D.M[y][x])){g.fillStyle='#f00';g.fillRect(x*k+4,y*k+4,4,4)}}
 for(const p of R.PTS[id]||[]){g.fillStyle='#ff0';g.fillRect(p.x*k+2,p.y*k+2,8,8);let ok=0;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)if(Math.abs(dx)+Math.abs(dy)<=2&&D.reach[(p.y+dy)*D.W+p.x+dx])ok=1;if(!ok)console.log(id,'届かない',p)}
 for(const e of D.exits){g.strokeStyle='#0f0';g.strokeRect(e.x*k,e.y*k,e.w*k,e.h*k);const E=R.MAPS[e.to],ax=Math.floor(e.at[0]),ay=Math.floor(e.at[1]);if(!E.M[ay]||R.BLOCK.includes(E.M[ay][ax]))console.log(id,'→',e.to,'着地が かべ',e.at,E.M[ay]&&E.M[ay][ax])}
 fs.writeFileSync('/tmp/v_'+id+'.png',c.toBuffer('image/png'))}
console.log('KURIT',R.KURIT,'SRCH',Object.keys(R.SRCH).map(k=>k+R.SRCH[k].L.length))
