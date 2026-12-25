/* 木を かたまりに：ぽつんと 立つ木と、1マスの せまい すきまを なくす */
function smoothWood(M,W,H,ed){const inn=(x,y)=>x>=ed&&y>=ed&&x<W-ed&&y<H-ed,bl=(x,y)=>x<0||y<0||x>=W||y>=H||'TN'.includes(M[y][x])||M[y][x]==='L'||M[y][x]==='X';
 for(let it=0;it<3;it++){
  for(let y=ed;y<H-ed;y++)for(let x=ed;x<W-ed;x++){const c=M[y][x];if(c!=='T'&&c!=='N')continue;let n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if((dx||dy)&&M[y+dy]&&'T'.includes(M[y+dy][x+dx]||''))n++;
   if(c==='T'&&n<4)M[y][x]='.';if(c==='N'&&n>=1&&n<4)M[y][x]='.'}
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){if(bl(x,y))continue;
   if(bl(x-1,y)&&bl(x+1,y)){if(inn(x-1,y)&&M[y][x-1]!=='L'&&M[y][x-1]!=='X')M[y][x-1]='.';else if(inn(x+1,y)&&M[y][x+1]!=='L'&&M[y][x+1]!=='X')M[y][x+1]='.'}
   if(bl(x,y-1)&&bl(x,y+1)){if(inn(x,y-1)&&M[y-1][x]!=='L'&&M[y-1][x]!=='X')M[y-1][x]='.';else if(inn(x,y+1)&&M[y+1][x]!=='L'&&M[y+1][x]!=='X')M[y+1][x]='.'}}}}
/* 行けない すきまを うめる */
function fillReach(M,W,H,sx,sy,fill){const seen=new Set([sx+','+sy]),q=[[sx,sy]];while(q.length){const[x,y]=q.shift();for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const k=nx+','+ny;if(seen.has(k)||BLOCK.includes(M[ny][nx]))continue;seen.add(k);q.push([nx,ny])}}
 const ok=(x,y)=>seen.has(x+','+y);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=M[y][x];if(!BLOCK.includes(c)&&!ok(x,y)&&c!=='X'&&c!=='L')M[y][x]=fill;if(c==='N'&&![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>ok(x+dx,y+dy)))M[y][x]='T'}}
/* ===== それぞれの 場所の マップ（2で ぜんぶ 新しい 形） ===== */
function gmap(W,H,f){const M=[];for(let y=0;y<H;y++)M.push(Array(W).fill(f));const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c};const bx=(x0,y0,w,h,c)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)st(x,y,typeof c==='function'?c(x,y):c)};return{M,W,H,st,bx}}
/* 道を せまくする ガラクタの 山を のぞく（まわりが いつも 3マスの はばで 歩けるように） */
function tidyB(M,W,H,keep){const ps=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!BLOCK.includes(M[y][x]),w3=(x,y)=>{for(let a=0;a<3;a++)for(let b=0;b<3;b++){let ok=1;for(let i=0;i<9&&ok;i++)if(!ps(x-a+i%3,y-b+(i/3|0)))ok=0;if(ok)return 1}return 0};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(M[y][x]!=='B'||keep.some(([a,b])=>a===x&&b===y))continue;let bad=0;for(let i=0;i<25&&!bad;i++){const a=x-2+i%5,b=y-2+(i/5|0);if((a!==x||b!==y)&&ps(a,b)&&!w3(a,b))bad=1}if(bad)M[y][x]='.'}}
const DUMPB=[[2,8],[11,3],[23,8],[23,11],[23,27],[2,20]];const RORO={x:10,y:13},TSURUB=[[6,6],[30,12]];
/* ゴミすて場：3だんの つづら折り。東の 入り口 → 西 → 東 → 西の いちばん おく */
function genDump(){const{M,W,H,st,bx}=gmap(34,30,'T');
 const ground=(x,y)=>{const h=hsh(x*7+2,y*11);return h<.12?'v':h<.2?'G':h<.235?'B':'.'};
 bx(3,3,31,6,ground);bx(2,3,6,14,ground);bx(2,11,30,6,ground);bx(25,11,7,15,ground);bx(2,20,30,8,ground);
 // ゴミの 山（すこしだけ とび出す）
 for(const[x,y,w]of[[12,3,3],[20,7,3],[12,15,4],[20,11,3],[20,26,3]])bx(x,y,w,2,'T');
 // オイルの 池
 for(const[x,y,w,h]of[[15,3,4,2],[2,12,2,5],[16,15,3,2],[15,26,4,2]])bx(x,y,w,h,'L');
 // オイルの ぬかるみ（道の はしに 少しだけ。よけて 通れる）
 for(const[x,y,w,h]of[[8,7,3,2],[23,15,3,2],[29,13,3,2],[14,20,3,1],[28,26,3,2]])bx(x,y,w,h,'u');
 // ゴムチューブの 山（右の 道）
 bx(26,18,5,4,(x,y)=>hsh(x*5,y*7)<.5?'q':'.');
 // 入り口の 道
 bx(24,5,10,2,'=');
 // がれきの かべ：おくへの 道を ふさぐ（ハンマー）
 bx(19,20,1,8,(x,y)=>'O');
 for(const[a,b]of TSURUB)st(a,b,'B');bx(30,11,2,1,'T');st(31,12,'T');bx(8,12,4,3,'v');
 // ボスの 広場
 bx(3,20,9,8,'v');bx(12,21,3,2,'v');for(const[a,b]of DUMPB)st(a,b,'B');bx(32,3,2,6,'.');tidyB(M,W,H,TSURUB.concat(DUMPB));
 return{M,W,H}}
/* 地下鉄：まん中の かいだん → ホール → ホーム。左右の トンネルの 先に べつの 町 */
function genMetro(){const{M,W,H,st,bx}=gmap(36,30,'Z');const f='d';
 bx(16,0,4,4,f);bx(11,4,14,6,f); // かいさつ ホール
 bx(16,10,4,3,f);bx(3,13,30,5,f); // 中央の ホーム
 bx(0,14,3,3,f);bx(33,14,3,3,f); // 左右の トンネル
 bx(5,18,4,3,f);bx(3,21,11,7,f); // 左下：古い 機械室
 bx(27,10,4,3,f);bx(26,4,7,6,f); // 右上：シャッターの むこうの へや
 bx(3,4,6,6,f);bx(4,10,4,3,f); // 左上：そうじ室
 bx(23,18,3,3,f);bx(18,21,15,8,f); // 右下：電車の 車こ
 for(const x of[9,13,22])st(x,13,'R'); // ホームの 柱
 for(const[x,y]of[[11,4],[24,4],[3,24],[13,24]])st(x,y,'R');
 for(const[x0,y0,w,h]of[[14,16,3,1],[21,16,2,1],[4,25,3,2],[11,8,2,1],[4,5,2,1],[27,15,2,1]])bx(x0,y0,w,h,'~');
 bx(23,19,3,1,'T'); // さびた 柱（カッターで 切る）
 return{M,W,H}}
const SHUT=[[27,11],[28,11],[29,11],[30,11]],MIOP={x:29,y:7},BENCHM=null;
/* みどりの ドーム：うずまきの 生けがき。まん中に 池 */
function genDome(){const{M,W,H,st,bx}=gmap(34,34,'.');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const h=hsh(x*5+1,y*9);st(x,y,h<.13?'G':h<.24?'f':'.')}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(Math.min(x,W-1-x,y,H-1-y)<2)st(x,y,'T');
 const ring=(x0,y0,x1,y1)=>{bx(x0,y0,x1-x0+1,1,'T');bx(x0,y1,x1-x0+1,1,'T');bx(x0,y0,1,y1-y0+1,'T');bx(x1,y0,1,y1-y0+1,'T')};
 ring(6,6,27,27);ring(11,11,22,23);
 bx(6,8,1,4,'=');          // そとの わ：左上に 口
 bx(22,17,1,4,'=');        // うちの わ：右下に 口
 bx(7,8,1,4,'.');
 // オレンジの 木（上の 道）と 花だん（下の 道）
 for(const x of[9,13,19,24])st(x,2,'N');for(const x of[8,12,22,26])st(x,31,x%4?'f':'N');
 bx(2,8,4,14,(x,y)=>hsh(x*3,y*5)<.55?'G':'.'); // 草むら
 bx(12,12,10,11,(x,y)=>hsh(x,y)<.15?'f':'v');
 bx(12,12,10,5,'L');
 // 東の 入り口・北の 門
 bx(28,28,6,3,'=');bx(15,0,4,4,'=');for(let x=28;x<32;x++)for(let y=26;y<32;y++)if('Gf'.includes(M[y][x]))st(x,y,'.');
 fillReach(M,W,H,31,29,'T');return{M,W,H}}
const HANAP={x:17,y:26};
/* 水びたしの 港：島と 島を はしで つなぐ */
function genPort(){const{M,W,H,st,bx}=gmap(38,30,'L');
 bx(0,20,4,3,'p');bx(2,14,11,13,'p');      // 西の 岸（入り口）
 bx(3,3,10,8,'p');bx(5,11,4,3,'b');        // 北西：コンテナ おき場
 bx(13,5,4,4,'b');bx(17,2,9,8,'p');        // 北：倉庫の 前
 bx(19,0,4,2,'n');                          // れいとう倉庫の 入り口
 bx(13,20,5,4,'b');bx(18,14,17,13,'p');     // 東：クレーンの 広場
 bx(25,10,4,4,'b');bx(28,4,8,6,'p');bx(26,5,2,4,'b'); // 北東：つり人の さんばし
 for(const[x,y,w]of[[2,14,3],[10,18,3],[2,26,3],[3,3,3],[10,3,3],[3,10,2],[10,10,3],[23,2,3],[17,9,3],[18,26,3],[32,26,3],[18,14,3],[32,14,3],[34,4,2]])for(let i=0;i<w;i++)st(x+i,y,'T');
 for(const[x,y]of[[24,18],[30,18],[24,23],[30,23]])st(x,y,'R');
 bx(18,20,1,4,'p');
 for(const[x,y]of[[8,26],[12,14],[31,9],[35,9],[9,10]])st(x,y,'O');
 return{M,W,H}}
const KAIP={x:33,y:7};
/* れいとう タワー：下から 上へ 4かい。かいごとに 入り口が 右・左に かわる */
function genIce(){const{M,W,H,st,bx}=gmap(24,42,'T');
 bx(2,31,20,9,'n');bx(10,40,4,2,'n');  // 1かい
 bx(18,29,4,2,'n');bx(2,20,20,9,'n');  // 2かい
 bx(2,18,4,2,'n');bx(2,11,20,7,'n');   // 3かい
 bx(10,9,4,2,'n');bx(2,2,20,7,'n');    // 4かい（ボス）
 for(const x of[5,9,14])for(let y=34;y<=36;y++)st(x,y,'T');
 for(const x of[7,11,15])for(let y=23;y<=25;y++)st(x,y,'T');
 bx(8,13,8,4,'i');for(const[x,y]of[[7,14],[12,14],[18,14]])st(x,y,'R');
 bx(16,33,5,3,'i');bx(2,25,4,3,'i');
 for(const[x,y]of[[6,5],[17,5]])st(x,y,'R');
 return{M,W,H}}
const GADP={x:19,y:23};
/* こわれた 大通り：よこに 長い。南西から 入って、東の 大きな 交差点へ */
function genAve(){const{M,W,H,st,bx}=gmap(48,30,'.');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const h=hsh(x*17,y*5);st(x,y,h<.12?'v':h<.18?'G':h<.21?'B':'.')}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(Math.min(x,W-1-x,y,H-1-y)<2)st(x,y,'T');
 // ビルの かたまり
 for(const[x,y,w,h]of[[2,20,3,3],[10,20,4,3],[10,26,4,2],[2,8,4,4],[9,8,5,3],[20,7,3,5],[20,19,5,4],[17,26,4,2],[26,22,3,6],[2,2,4,3],[16,2,3,2],[27,2,3,8],[27,17,3,5]])bx(x,y,w,h,'T');
 // さびた 柱の 通り・がれき
 bx(9,2,7,4,(x,y)=>y<4||y<5&&x<13?'T':'v');bx(21,14,4,1,'v');
 for(const[x,y]of[[19,2],[19,3],[20,25],[19,25]])st(x,y,'O');
 // オイルの もれた 通り
 bx(16,15,4,2,'u');
 // 道：まん中の 大通り と たての 道
 bx(2,13,44,4,(x,y)=>M[y][x]==='u'?'u':hsh(x*3,y)<.05?'v':'=');bx(6,2,2,28,'=');bx(14,17,2,11,'=');bx(24,2,2,26,'=');
 // しんごうの かべ（東の 交差点を ふさぐ）
 bx(28,11,2,2,'T');bx(28,17,2,1,'T');bx(28,10,2,1,'T');bx(28,22,2,6,'T');
 // 大きな 交差点（ボス）
 bx(30,6,16,18,(x,y)=>(x>=36&&x<=39||y>=13&&y<=16)?'=':hsh(x,y)<.1?'v':'.');
 for(const[x,y]of[[33,9],[42,9],[33,20],[42,20]])st(x,y,'R');
 bx(30,2,16,4,(x,y)=>y<4?'L':'.');bx(36,0,4,4,'b');bx(36,4,4,3,'='); // 北の 川：ボートのりば
 bx(36,24,4,6,'=');bx(6,28,3,2,'=');
 {const L=[[2,23],[20,24],[45,23],[45,4],[5,12],[17,18]];for(const[a,b]of L)st(a,b,'B');tidyB(M,W,H,L)}
 return{M,W,H}}
/* 中央タワー：まわりを ぐるっと 回って、上から まん中へ */
function genTower(){const{M,W,H,st,bx}=gmap(34,36,'a');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<1)st(x,y,'k');else if(e<2)st(x,y,'R')}
 bx(7,8,20,18,'k');bx(9,10,16,14,'a');      // エネルギーの 川に かこまれた まん中の へや
 bx(15,5,4,5,'v');bx(12,7,10,1,'R');bx(15,7,4,1,'v'); // 上の はし
 bx(2,5,5,1,'R');bx(5,2,1,3,'a');           // 左上：カプセル室の 入り口
 for(const[x,y]of[[2,12],[6,15],[2,19],[31,11],[27,15],[31,23],[10,30],[21,30],[14,26],[25,26],[11,2],[23,2]])st(x,y,'R');
 for(const[x,y,w,h]of[[2,24,2,2],[27,24,1,2],[12,33,2,1],[28,2,4,1]])bx(x,y,w,h,'k');
 bx(15,33,4,3,'a');
 return{M,W,H}}
const OJIP={x:3,y:3};
const DM=genDump(),DK2=genMetro(),JG=genDome(),SH=genPort(),YM=genIce(),HP=genAve(),KZ=genTower();
// むかしの たこやき じはんき：ドームの 生けがき 3つと 入れかえ（下が 歩ける 所）
const KURIT=[];for(const[y0,y1,x0,x1]of[[6,8,14,20],[23,25,12,20],[27,29,9,14]]){let f=null;for(let y=y0;y<y1&&!f;y++)for(let x=x0;x<x1&&!f;x++)if(JG.M[y][x]==='T'&&'.Gf='.includes(JG.M[y+1][x]))f=[x,y];if(f){KURIT.push(f);JG.M[f[1]][f[0]]='U'}}

/* ===== とじている 門（X）。じょうけんが そろうと 道に なる ===== */
const tl=(x,y,w,h)=>{const r=[];for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++)r.push([a,b]);return r};
const GATES=[
 {map:'machi',c:'=',t:tl(27,0,4,2),on:()=>S.boss.odori},
 {map:'metro',c:'d',t:tl(0,14,2,3).concat(tl(34,14,2,3)),on:()=>coreOn('metro')},
 {map:'metro',c:'d',t:SHUT,on:()=>S.flags.shut},
 {map:'dome',c:'=',t:tl(15,0,4,2),on:()=>coreOn('reitou')},
 {map:'reitou',c:'n',t:tl(10,9,4,2),on:()=>swAll('reitou')},
 {map:'odori',c:'=',t:[[28,13],[28,14],[28,15],[28,16],[29,13],[29,14],[29,15],[29,16]],on:()=>swAll('odori')},
 {map:'odori',c:'=',t:tl(36,28,4,2),on:()=>S.boss.odori},
 {map:'tower',c:'v',t:tl(15,6,4,1),on:()=>S.flags.ojii},
];
function applyGates(){for(const g of GATES){const o=!!(S&&S.boss&&g.on());for(const[x,y]of g.t)MAPS[g.map].M[y][x]=o?g.c:'X';mmCache[g.map]=null}if(mode==='play'&&CUR)buildMM()}
// でんげんスイッチ（ぜんぶ 入れると 門が 開く）
const SWS={reitou:[[2,33],[21,21],[2,15]],odori:[[2,6],[21,27],[26,8]],tower:[[2,8],[31,19]]};
const SWN={reitou:'タワーの でんげん',odori:'信号の スイッチ',tower:'カプセルの でんげん'};
const swN=id=>SWS[id].filter((_,i)=>S.sw&&S.sw[id]&&S.sw[id][i]).length,swAll=id=>swN(id)>=SWS[id].length;
// 地下鉄に おちている ヒューズ
const FUSEP=[[5,7],[4,27],[31,17]];
// マップの 上に おく 物の かべ
function propBlock(tx,ty){if(SWS[CUR]&&SWS[CUR].some(([x,y])=>x===tx&&y===ty))return true;if(!S||!S.comp)return false;
 if(CUR==='metro'&&!S.comp.mio)return tx===MIOP.x&&ty===MIOP.y;if(CUR==='dome'&&!S.comp.hana)return tx===HANAP.x&&ty===HANAP.y;if(CUR==='minato'&&!S.comp.kai)return tx===KAIP.x&&ty===KAIP.y;
 if(CUR==='reitou'&&!S.comp.gad)return tx===GADP.x&&ty===GADP.y;if(CUR==='dump'&&!S.comp.roro)return tx===RORO.x&&ty===RORO.y;if(CUR==='tower')return tx===OJIP.x&&ty===OJIP.y;return false}

// 切れる木：ゾーンに cut が ある所だけ（マップの ふちは 切れない）
// 村の ふしぎな 木・岩（あしたの 朝には もどる）
const NICHE=[[14,3],[21,3],[10,12],[25,12],[9,20]];const CNICHE=[[0,4],[0,9],[15,6]];const NCH=()=>CUR==='shelter'?[CNICHE,'niche1']:[NICHE,'niche'];const niche1N=()=>CNICHE.filter((_,i)=>S&&S.niche1&&S.niche1[i]).length;const nicheN=()=>NICHE.filter((_,i)=>S&&S.niche&&S.niche[i]).length;
const MAGIC_T=[[22,6],[25,6],[32,4]],MAGIC_R=[[5,24],[8,26],[10,24]];
const isMagic=(L,id,x,y)=>id==='machi'&&L.some(([a,b])=>a===x&&b===y);
function applyMagic(){const M=MAPS.machi.M;for(const[x,y]of MAGIC_T)M[y][x]='T';for(const[x,y]of MAGIC_R)M[y][x]=S&&S.mrk&&S.mrk[x+','+y]?'.':'O';mmCache.machi=null}
function treeCut(id,tx,ty){if(isMagic(MAGIC_T,id,tx,ty))return'magic';const D=MAPS[id];if(Math.min(tx,D.W-1-tx,ty,D.H-1-ty)<3)return null;const z=zoneAt(id,tx,ty);return z&&z.cut||null}
function rockRegen(id){return id==='odori'}
let ROCKS=null;
function applyRk(){if(!ROCKS){ROCKS={};for(const id of['odori','dump','minato']){const D=MAPS[id],L=ROCKS[id]=[];for(let y=0;y<D.H;y++)for(let x=0;x<D.W;x++)if(D.M[y][x]==='O')L.push([x,y])}}
 for(const id in ROCKS){const st=S.m&&S.m[id];for(const[x,y]of ROCKS[id])MAPS[id].M[y][x]=st&&st.rk&&st.rk[x+','+y]?(id==='minato'?'p':'v'):'O';mmCache[id]=null}}

/* ===== マップの 一覧（場所ごとに 取れる物・いる動物を わける） ===== */
// z: ゾーン [名前, x, y, w, h]、drops: {アイテム: 数}、mobs: {動物: 数}、on: その上に おく タイル
const MAPS={
 machi:{n:'えき前の ひろば',M:MAP,W:36,H:30,spr:[SPRING],ben:[],music:1,
  zones:[
   {n:'カプセルの ビル前',x:2,y:1,w:12,h:7},
   {n:'さびた 鉄の 林',x:20,y:1,w:14,h:6,cut:'once'},
   {n:'お店通り',x:2,y:8,w:32,h:3,drops:{pipe:1,junk:2}},
   {n:'駅の せんろ',x:0,y:11,w:36,h:3},
   {n:'ゴミ山への 道',x:0,y:14,w:9,h:7,drops:{junk:1,pipe:1}},
   {n:'がれきの かど',x:2,y:21,w:10,h:8,drops:{glass:1,nuno:1}},
   {n:'こうえんの 池',x:25,y:14,w:11,h:14,drops:{glass:1,jelly:1}},
   {n:'まるい ひろば',x:9,y:14,w:16,h:12,drops:{junk:2,nuno:1,code:2}},
  ],
  labels:[['ふん水',SPRING.x+1,SPRING.y+1],['コアの 柱',PIL.x+1,PIL.y+1],['大通りへ',29,1],['カプセルの へや',CAVE.x+.5,CAVE.y+1],['ゴミすて場へ',1.5,20],['地下鉄',18,27]],
  exits:[{x:-1,y:18,w:2,h:3,to:'dump',at:[31.5,6],pin:[.6,20]},{x:17,y:26,w:2,h:.6,to:'metro',at:[18,3],pin:[18,26.4],need:()=>cntA('headlight'),no:'かいだんの 下は まっくらだ……。ヘッドライトが ないと 何も 見えない。'},{x:27,y:-1,w:4,h:2,to:'odori',at:[38,26.4],pin:[29,.6],need:()=>S.boss.odori,no:'大きな ゲートが しまっている。むこうがわから しか 開かないみたい。'},{x:CAVE.x,y:CAVE.y,w:1,h:.6,to:'shelter',at:[7.9,10.4],pin:[CAVE.x+.5,CAVE.y+.5]},{x:HOUSE.x+1,y:HOUSE.y+2.6,w:1,h:.3,to:'ie',at:[6,7.4],pin:[HOUSE.x+1.5,HOUSE.y+3],on:()=>S.built.ie}]},
 shelter:{n:'カプセルの へや',M:CV.M,W:CV.W,H:CV.H,spr:[],ben:[BENCH],music:17,cave:1,
  zones:[{n:'カプセルの へや',x:1,y:3,w:14,h:10}],
  labels:[['工作台',7,4.6],['カプセル',2.5,6],['出口',8,12.6]],
  exits:[{x:7,y:12.4,w:2,h:1,to:'machi',at:[6.5,7.4],pin:[8,12.6],need:()=>S.flags.door,no:'ドアに 太い コードが からまっていて 開かない！'}]},
 ie:{n:'電車の 家',M:IEM.M,W:IEM.W,H:IEM.H,spr:[],ben:[],music:16,cave:1,inside:1,zones:[],labels:[['出口',8,9.7]],
  exits:[{x:7,y:9.3,w:2,h:1,to:'machi',at:[HOUSE.x+1.5,HOUSE.y+3.7],pin:[8,9.6]}]},
 dump:{n:'ゴミすて場',M:DM.M,W:DM.W,H:DM.H,spr:[],ben:[],music:11,dark:1,
  zones:[
   {n:'ゴミ山の 入り口',x:20,y:2,w:14,h:8,mobs:{pyon:2},drops:{pipe:1,junk:1}},
   {n:'ガラクタ だに',x:2,y:2,w:18,h:8,mobs:{otodoke:2},drops:{junk:2,code:1}},
   {n:'オイルの 池',x:2,y:10,w:22,h:8,mobs:{slime:2,pyon:1},drops:{koke:2,junk:1}},
   {n:'ゴムチューブの 山',x:24,y:10,w:9,h:12,mobs:{slime:1},drops:{tube:4},on:'q'},
   {n:'ゴミの おく',x:2,y:20,w:14,h:9,drops2:{tekkotsu:2}},
   {n:'ふさがれた 道',x:16,y:19,w:17,h:10,mobs:{slime:1,otodoke:1},drops:{koke:1,pipe:1},rock:'regen'},
  ],
  labels:[['ひろばへ',32.8,6],['ゴミの おく',7.5,24]],
  exits:[{x:33,y:3,w:2,h:6,to:'machi',at:[1.8,20],pin:[33.4,6]}]},
 metro:{n:'まっくらな 地下鉄',M:DK2.M,W:DK2.W,H:DK2.H,spr:[],ben:[],music:13,cave:1,base:'d',
  zones:[
   {n:'かいさつ ホール',x:10,y:0,w:16,h:11,mobs:{batdrone:2},drops:{junk:1}},
   {n:'そうじ室',x:2,y:3,w:8,h:9,mobs:{tate:1},drops:{pipe:1,nuno:1}},
   {n:'シャッターの へや',x:26,y:3,w:8,h:9,drops:{ha:1}},
   {n:'中央の ホーム',x:0,y:12,w:36,h:6,mobs:{batdrone:2},drops:{junk:1,fpasta:1},nearOf:{fpasta:'~'}},
   {n:'古い 機械室',x:2,y:18,w:13,h:11,mobs:{tate:2},drops:{gear:1}},
   {n:'車この 入り口',x:20,y:18,w:8,h:3,cut:'once'},
   {n:'電車の 車こ',x:17,y:21,w:17,h:9,drops2:{tekkotsu:1,denchi:1}},
  ],
  labels:[['ひろばへ',18,.8],['ドームへ',1,16],['港へ',35,16],['車こ',25,25]],
  exits:[{x:16,y:-1,w:4,h:2,to:'machi',at:[18,25.2],pin:[18,.6]},{x:-1,y:14,w:2,h:3,to:'dome',at:[31.2,30],pin:[.6,15.5],need:()=>coreOn('metro'),no:'トンネルの 門が しまっている。電気が 来れば 開きそうだ。'},{x:35,y:14,w:2,h:3,to:'minato',at:[2.4,21.5],pin:[35.4,15.5],need:()=>coreOn('metro'),no:'トンネルの 門が しまっている。電気が 来れば 開きそうだ。'}]},
 dome:{n:'みどりの ドーム',M:JG.M,W:JG.W,H:JG.H,spr:[],ben:[],music:10,dark:1,
  zones:[
   {n:'ガラスの 入り口',x:26,y:24,w:8,h:9},
   {n:'オレンジの 道',x:6,y:1,w:22,h:5,mobs:{karasu:2},drops:{orange:1},near:'N'},
   {n:'コードの 草むら',x:1,y:1,w:5,h:26,mobs:{snake:2},drops:{code:2}},
   {n:'お花の 小道',x:1,y:29,w:25,h:4,mobs:{karasu:1},drops:{code:1}},
   {n:'東の 小道',x:28,y:1,w:5,h:23,mobs:{snake:1},drops:{nuno:1}},
   {n:'まんなかの 池',x:10,y:10,w:14,h:14,drops2:{orange:1,iroglass:1}},
   {n:'花の 回ろう',x:6,y:6,w:22,h:23,mobs:{snake:2,karasu:1},drops:{glass:1}},
  ],
  labels:[['地下鉄へ',32.5,30],['大通りへ',17,.8],['池',17,15.4]],
  exits:[{x:33,y:28,w:2,h:3,to:'metro',at:[2.4,16.5],pin:[33.4,30]},{x:15,y:-1,w:4,h:2,to:'odori',at:[7,26.6],pin:[17,.6],need:()=>coreOn('reitou'),no:'北の ゲートは しまっている。「あんごうを おくってください」と 光っている。'}]},
 minato:{n:'水びたしの 港',M:SH.M,W:SH.W,H:SH.H,spr:[],ben:[],music:12,base:'p',
  zones:[
   {n:'西の 岸',x:0,y:12,w:14,h:16,mobs:{hasami:2},drops:{glass:1,pipe:1}},
   {n:'コンテナ おき場',x:2,y:2,w:12,h:10,mobs:{hasami:2},drops:{nuno:1,junk:1}},
   {n:'れいとう倉庫の 前',x:16,y:0,w:10,h:10,mobs:{hato:1},drops:{glass:1,junk:1}},
   {n:'カイの さんばし',x:26,y:3,w:11,h:10,mobs:{hato:1},drops:{glass:1}},
   {n:'クレーンの 広場',x:18,y:13,w:18,h:15,drops2:{tekkotsu:2,tube:1}},
  ],
  labels:[['地下鉄へ',1.4,21.5],['れいとう タワー',21,1.4],['クレーンの 広場',27,20]],
  exits:[{x:-1,y:20,w:2,h:3,to:'metro',at:[33.4,16.5],pin:[.6,21.5]},{x:19,y:-1,w:4,h:2,to:'reitou',at:[12,39],pin:[21,.6]}]},
 reitou:{n:'れいとう タワー',M:YM.M,W:YM.W,H:YM.H,spr:[],ben:[],music:14,base:'n',snow:1,
  zones:[
   {n:'1かい 荷物おき場',x:1,y:31,w:22,h:11,mobs:{otodoke:2,inu:1},drops:{junk:1}},
   {n:'2かい サーバー室',x:1,y:19,w:22,h:12,mobs:{inu:3},drops:{gear:1,icecream:1},nearOf:{icecream:'T'}},
   {n:'3かい スケートの 間',x:1,y:9,w:22,h:10,mobs:{skate:2},drops:{junk:1,icecream:1},nearOf:{icecream:'T'}},
   {n:'ライオンの 間',x:1,y:1,w:22,h:8,drops2:{hiecore:1,denchi:1}},
  ],
  labels:[['港へ',12,41],['ライオンの 間',12,5]],
  exits:[{x:10,y:41,w:4,h:2,to:'minato',at:[21,2.6],pin:[12,41.4]}]},
 odori:{n:'こわれた 大通り',M:HP.M,W:HP.W,H:HP.H,spr:[],ben:[],music:2,
  zones:[
   {n:'大きな 交差点',x:30,y:5,w:17,h:19,drops2:{tekkotsu:1,gear:1}},
   {n:'川べの ボートのりば',x:30,y:0,w:17,h:5},
   {n:'さびた 柱の 通り',x:8,y:1,w:8,h:6,drops:{pipe:1},cut:'regen'},
   {n:'おとどけ通り',x:1,y:18,w:14,h:11,mobs:{otodoke:2,hato:1},drops:{junk:1}},
   {n:'オイルの もれた 道',x:15,y:11,w:6,h:7,mobs:{loader:1}},
   {n:'こわれた ビルの かげ',x:16,y:18,w:14,h:11,mobs:{loader:1},drops:{junk:1,rarechip:0},rock:'regen'},
   {n:'しんごう通り',x:16,y:1,w:14,h:10,mobs:{loader:1,hato:1},drops:{junk:1},rock:'regen'},
   {n:'西の 大通り',x:1,y:1,w:15,h:17,mobs:{loader:1,hato:1},drops:{junk:1}},
  ],
  labels:[['ドームへ',7,29],['ひろばへ',38,28.6],['中央タワーへ',38,.8]],
  exits:[{x:6,y:29,w:3,h:2,to:'dome',at:[17,2.4],pin:[7,29.4]},{x:36,y:29,w:4,h:2,to:'machi',at:[29,2.8],pin:[38,29.4],need:()=>S.boss.odori,no:'大きな ゲートが しまっている。'},{x:36,y:-1,w:4,h:2,to:'tower',at:[17,32.6],pin:[38,.6],need:()=>cntA('boat'),no:'この 先は ふかい 川だ。水に うく のりものが ないと わたれない。'}]},
 tower:{n:'中央タワー',M:KZ.M,W:KZ.W,H:KZ.H,spr:[],ben:[],music:15,base:'a',hot:1,
  zones:[
   {n:'マザーの 部屋',x:7,y:8,w:20,h:18},
   {n:'カプセル室',x:1,y:1,w:6,h:5},
   {n:'光の はし',x:12,y:1,w:10,h:7},
   {n:'南の ロビー',x:1,y:27,w:32,h:8,mobs:{welder:2,firedrone:1},drops:{junk:1}},
   {n:'西の ろう下',x:1,y:6,w:6,h:21,mobs:{welder:1,firedrone:1},drops:{junk:1}},
   {n:'東の ろう下',x:27,y:1,w:6,h:26,mobs:{welder:1,firedrone:1},drops:{junk:1}},
  ],
  labels:[['大通りへ',17,34.6],['マザーの 部屋',17,16],['カプセル室',4,3]],
  exits:[{x:15,y:35,w:4,h:2,to:'odori',at:[38,2.6],pin:[17,35.4]}]},
};
const zoneAt=(id,tx,ty)=>MAPS[id].zones.find(z=>tx>=z.x&&tx<z.x+z.w&&ty>=z.y&&ty<z.y+z.h);
const curZone=()=>zoneAt(CUR,Math.floor(P.x/TS),Math.floor((P.y-4)/TS));
function useMap(id){const D=MAPS[id];CUR=id;MAP=D.M;MW=D.W;MH=D.H}

/* マップごとの きろく（おちている物・地図の 黒い所・切った木・しげみ） */
function mapState(id){S.m=S.m||{};if(!S.m[id])S.m[id]={drops:[],fog:'0'.repeat(MAPS[id].W*MAPS[id].H),chop:{},bpick:{},ftako:0};return S.m[id]}
function syncMap(){const st=mapState(CUR);st.drops=S.drops;st.fog=S.fog;st.chop=S.chop;st.bpick=S.bpick}
function linkMap(id){useMap(id);S.map=id;const st=mapState(id);S.drops=st.drops;S.fog=st.fog;S.chop=st.chop;S.bpick=st.bpick}

/* ゾーンごとに おちている物を ふやす（朝と、はじめて 来た時） */
function zoneFree(D,z,ok){const ANY=D===MAPS.metro||D===MAPS.reitou||D===MAPS.tower;
 for(let i=0;i<60;i++){const x=z.x+Math.floor(Math.random()*z.w),y=z.y+Math.floor(Math.random()*z.h);if(x<1||y<1||x>=D.W-1||y>=D.H-1)continue;const c=D.M[y][x];
  if(!(z.on?c===z.on:ANY?!BLOCK.includes(c)&&!'kEL'.includes(c):'.fghGvup='.includes(c)))continue;if(D===MAPS.machi&&(LOTS.some(L=>inLot(L,x,y))||inR({...PIL,w:2,h:2},x,y)||inR({...SHOPP,w:2,h:2},x,y)))continue;if(D.reach&&!D.reach[y*D.W+x])continue;if(ok&&!ok(x,y))continue;if(zoneAt(Object.keys(MAPS).find(k=>MAPS[k]===D),x,y)!==z)continue;return[x,y]}
 return null}
// 行ける 場所（とじこめられた すきまを なくす・キラキラは 行ける 所だけ）
function reachStarts(id){const r=[];for(const k in MAPS)for(const e of MAPS[k].exits)if(e.to===id)r.push([Math.floor(e.at[0]),Math.floor(e.at[1])]);
 if(id==='machi')r.push([17,23]);if(id==='shelter')r.push([7,10]);if(id==='ie')r.push([6,7]);return r}
function calcReach(id){const D=MAPS[id],W=D.W,H=D.H,R=new Uint8Array(W*H),q=[];
 const pass=(x,y)=>{const c=D.M[y][x];if(!BLOCK.includes(c))return true;if('OX'.includes(c))return true;if(c==='T'&&treeCut(id,x,y))return true;return false};
 for(const[x,y]of reachStarts(id))if(x>=0&&y>=0&&x<W&&y<H&&pass(x,y)&&!R[y*W+x]){R[y*W+x]=1;q.push([x,y])}
 while(q.length){const[x,y]=q.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b;if(nx<0||ny<0||nx>=W||ny>=H||R[ny*W+nx]||!pass(nx,ny))continue;R[ny*W+nx]=1;q.push([nx,ny])}}
 D.reach=R;return{R,pass}}
function fixReach(id){const D=MAPS[id],W=D.W,H=D.H;for(let it=0;it<300;it++){const{R,pass}=calcReach(id);let lone=null;
  for(let y=1;y<H-1&&!lone;y++)for(let x=1;x<W-1;x++)if(pass(x,y)&&!R[y*W+x]&&!'LW'.includes(D.M[y][x])){lone=[x,y];break}
  if(!lone)return;
  // この すきまの 大きさ
  const seen=new Set([lone+'']),st=[lone];let cnt=0;while(st.length&&cnt<40){const[x,y]=st.pop();cnt++;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+a,ny=y+b,k=nx+','+ny;if(seen.has(k)||nx<1||ny<1||nx>=W-1||ny>=H-1||!pass(nx,ny))continue;seen.add(k);st.push([nx,ny])}}
  if(cnt<8){for(const k of seen){const[x,y]=k.split(',').map(Number);if(!'LW'.includes(D.M[y][x]))D.M[y][x]=id==='shelter'||id==='metro'?'Z':id==='minato'?'L':'T'}continue}
  // 大きい すきまは いちばん 近い 行ける 所まで 道を ほる
  let best=null,bd=1e9;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(R[y*W+x]){const d=Math.abs(x-lone[0])+Math.abs(y-lone[1]);if(d<bd){bd=d;best=[x,y]}}
  if(!best)return;let[x,y]=lone;while(x!==best[0]||y!==best[1]){if(x!==best[0])x+=Math.sign(best[0]-x);else y+=Math.sign(best[1]-y);if(!pass(x,y))D.M[y][x]=D.M[y][x]==='L'||D.M[y][x]==='W'?'u':'.'}}}
function cleanDrops(id){const D=MAPS[id];if(!D.reach)calcReach(id);const st=S.m&&S.m[id];if(!st)return;st.drops=st.drops.filter(d=>{const x=Math.floor(d.x/TS),y=Math.floor((d.y-2)/TS);return D.reach[y*D.W+x]})}
// ガラクタの 山は 1日に 4か所だけ（はじめの 日の ひろばは ぜんぶ）
function limitBushes(id){const st=mapState(id),key=Math.floor(T0()/480)+':'+(id==='machi'?(S.built.ie?'a':'o'):'');if(st.bLim===key)return;const nw=st.bLim&&st.bLim.split(':')[0]!==key.split(':')[0];st.bLim=key;st.bpick=st.bpick||{};if(nw)for(const k in st.bpick)delete st.bpick[k];
 if(id==='machi'&&!S.built.ie)return;const M=MAPS[id].M,L=[];for(let y=0;y<M.length;y++)for(let x=0;x<M[0].length;x++)if(M[y][x]==='B'&&!st.bpick[x+','+y])L.push(x+','+y);
 for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}L.slice(id==='machi'?3:4).forEach(k=>st.bpick[k]=1)}
const zDrops=(id,z)=>z.drops2&&S&&S.boss&&S.boss[id]?Object.assign({},z.drops,z.drops2):z.drops; // ボスを たおすと、ボスの いた 場所にも 出る
// いまの クエストで 作る 物の 材料で、まだ 足りない物
function qWant(){if(!S||!S.inv)return[];const L=[],mis=r=>{for(const i of new Set(r))if(cntA(i)<r.filter(j=>j===i).length)L.push(i==='cable'?'code':['ha','ita'].includes(i)?'junk':i)};
 if(QUESTS[S.q]&&QUESTS[S.q].t==='電車を 家に しよう'){for(const k in BUILD.ie.need)if(cntA(k)<BUILD.ie.need[k])L.push(k)}
 if(S.sq)for(const q of SUBQ)if(S.sq[q.id]===1&&q.take)for(const k in q.take)if(cntA(k)<q.take[k])L.push(k==='cable'?'code':['ha','ita'].includes(k)?'junk':k); // うけている たのまれごとの 物も
 for(const o in QREQ)if(QREQ[o]===S.q&&!/^f_|sandal|cable/.test(o)&&!cntA(o)&&!(S.tools&&S.tools[o]!=null)&&!(S.made&&S.made[o])){const r=RECIPES.find(r=>r.out===o);if(r)mis(r.in)}return L}
function spawnDropsFor(id,part){const W=part?qWant():[];
 const D=MAPS[id],st=mapState(id);limitBushes(id);
 for(const z of D.zones){const zd=zDrops(id,z);if(!zd)continue;
  for(const[k,n0]of Object.entries(zd)){
   const ids=k==='glass'?['glass','iroglass']:[k];
   const have=st.drops.filter(d=>ids.includes(d.id)&&zoneAt(id,Math.floor(d.x/TS),Math.floor(d.y/TS))===z).length;
   if(part===2&&!W.includes(k))continue;const n=part?Math.min(n0,have+1):n0;
   for(let i=have;i<n;i++){const nc=z.nearOf&&z.nearOf[k]||z.near,nearT=nc?(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>D.M[y+b]&&D.M[y+b][x+a]===nc):null;
    const t=zoneFree(D,z,nearT)||(z.nearOf&&z.nearOf[k]?null:zoneFree(D,z));if(!t)continue;let it=k;if(k==='glass'&&Math.random()<.12)it='iroglass';if(k==='junk'&&Math.random()<.08)it='gear';
    st.drops.push({id:it,x:t[0]*TS+8,y:t[1]*TS+10})}}}
}
function spawnDrops(){syncMap();for(const id in MAPS)if(S.m&&S.m[id])spawnDropsFor(id);linkMap(CUR)}

for(const id in MAPS)fixReach(id);
// しらべると 物が 見つかる 場所（つぎの 日に もどる）
const SRCH={};
{const n4=(M,x,y,c)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>M[y+b]&&M[y+b][x+a]===c);
 const def={metro:{n:'光る かべ',id:'lighttube',k:5,msg:'かべの 中が 光っている……。光る チューブを 見つけた！',ok:(M,x,y)=>M[y][x]==='Z'&&M[y+1][x]==='d',fl:(x,y)=>[x,y+1]},
  reitou:{n:'こおった ゆか',id:'hiecore',k:4,msg:'こおった ゆかを しらべて、ひえひえ コアを 見つけた！',ok:(M,x,y)=>M[y][x]==='i'&&n4(M,x,y,'n'),fl:(x,y)=>[x,y]},
  tower:{n:'あつい きかい',id:'hotiron',k:4,msg:'きかいの 中から、ねつ鉄を とりだした！',ok:(M,x,y)=>M[y][x]==='R'&&y>=8&&y<=31&&M[y+1][x]==='a',fl:(x,y)=>[x,y+1]}};
 for(const id in def){const Dm=MAPS[id],d=def[id],L=[];for(let y=1;y<Dm.H-1;y++)for(let x=1;x<Dm.W-1;x++)if(d.ok(Dm.M,x,y)){const[fx,fy]=d.fl(x,y);if(Dm.reach[fy*Dm.W+fx]&&!Dm.exits.some(e=>Math.abs(e.at[0]-x)<3&&Math.abs(e.at[1]-y)<3))L.push([x,y])}
  const out=[];for(let i=0;i<d.k&&L.length;i++){const p=L[Math.floor((i+.5)*L.length/d.k)];if(!out.includes(p))out.push(p)}SRCH[id]=Object.assign({},d,{L:out})}}

// カプセルの へや：工作台は 電車の 家が できるまで ここに ある
function applyCave(){const b=!!(S&&!(S.built&&S.built.ie));CV.M[BENCH.y][BENCH.x]=CV.M[BENCH.y][BENCH.x+1]=b?'K':'d';MAPS.shelter.ben=b?[BENCH]:[];mmCache.shelter=null}
// はじめの へやに おいて ある 物
function firstDrops(){const st=mapState('shelter');for(const[id,x,y]of[['denchi',12.5,4.5],['denchi',4.5,9.5],['junk',10.5,8.5],['junk',12.5,10.2],['junk',3.5,8.3],['code',10.5,4.4],['code',5.5,10.8]])st.drops.push({id,x:x*TS,y:y*TS})}
