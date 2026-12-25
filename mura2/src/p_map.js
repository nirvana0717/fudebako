/* ===== えき前の ひろば（ぼうけんの きち。ロボットは 出ない） ===== */
// 左上：カプセルの ビル　まん中：せんろと こわれた 電車（＝家）　下：まるい ひろば と 地下鉄の かいだん　右：こうえんの 池　左：ゴミすて場への 道
let MW=36,MH=30,CUR='machi';const TS=16;
const hsh=(a,b)=>{let h=(a*374761393+b*668265263)>>>0;h=(h^(h>>>13))*1274126177>>>0;return((h^(h>>>16))>>>0)/4294967296};
let MAP=[];for(let y=0;y<MH;y++)MAP.push(Array(MW).fill('.'));
const set=(x,y,c)=>{if(x>=0&&y>=0&&x<MW&&y<MH)MAP[y][x]=c};
const rectS=(x0,y0,w,h,c)=>{for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)set(x,y,c)};
// まわりは こわれた ビル
for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const e=Math.min(x,MW-1-x,y,MH-1-y);if(e<2)set(x,y,'T')}
// 草と 花
for(let y=2;y<MH-2;y++)for(let x=2;x<MW-2;x++){if(MAP[y][x]!=='.')continue;const h=hsh(x*11,y*7);if(h<.08)set(x,y,'G');else if(h<.12)set(x,y,'f')}
// カプセルの ビル（左上）
rectS(3,2,8,4,'C');rectS(2,2,1,4,'T');
const CAVE={x:6,y:5};set(CAVE.x,CAVE.y,'E');for(let y=6;y<=8;y++)rectS(5,y,3,1,'p');
// さびた 鉄の 林（右上）：柱を 切ると 鉄こつ
const RANCH={x:21,y:2,w:13,h:5};
for(let y=RANCH.y;y<RANCH.y+RANCH.h;y++)for(let x=RANCH.x;x<RANCH.x+RANCH.w;x++)if(y<3||x>=33&&y<6||y<6&&x<26||x===26&&y===3)set(x,y,'T');else if(MAP[y][x]==='T')set(x,y,'.'); // 木は かたまりに。前は 広く
// 道：お店通り（よこ）・まん中の 道（たて）・北の 門
rectS(2,8,32,2,'=');rectS(17,8,2,18,'=');rectS(27,0,4,9,'=');
// せんろ（ひだりから みぎへ）
rectS(0,12,36,2,'r');rectS(17,12,2,2,'r');
// まるい ひろば
const PC=[17.5,19];
for(let y=14;y<=25;y++)for(let x=9;x<=26;x++){const d=Math.hypot(x-PC[0],(y-PC[1])*1.15);if(d<7.4)set(x,y,'p')}
// 西の 道（ゴミすて場へ）
rectS(0,18,12,3,'=');
// 地下鉄の かいだん（下）
rectS(14,26,8,3,'C');rectS(17,26,2,1,'E');rectS(16,25,4,1,'p');
// こうえんの 池（右下）
const POND={x:28,y:20.5};
for(let y=15;y<=26;y++)for(let x=24;x<=34;x++){const d=((x-POND.x)/2.8)**2+((y-POND.y)/3.2)**2;if(d<1)set(x,y,'L');else if(d<2&&MAP[y][x]!=='T')set(x,y,hsh(x,y*3)<.5?'G':hsh(x,y)<.4?'f':'.')}
// がれきの かど（左下）
const ROCKF={x:3,y:22,w:9,h:6};
for(let y=ROCKF.y;y<ROCKF.y+ROCKF.h;y++)for(let x=ROCKF.x;x<ROCKF.x+ROCKF.w;x++){if(MAP[y][x]==='T'||MAP[y][x]==='p')continue;set(x,y,x<6?'O':'v')}rectS(2,ROCKF.y,1,ROCKF.h,'T'); // がれきは 左の すみに まとめる
const FIRE={x:17,y:21},SPRING={x:12,y:17},BENCH={x:6,y:5},FIREC={x:11,y:6},HOUSE={x:8,y:11,w:5,h:3},PIL={x:17,y:16},IKESU={x:25,y:23,w:2,h:1},SHOPP={x:22,y:10},FMP={x:13,y:7};
const clearRect=(x0,y0,w,h,m,c)=>{for(let y=y0-m;y<y0+h+m;y++)for(let x=x0-m;x<x0+w+m;x++)if(MAP[y]&&MAP[y][x]&&'TGfOBv'.includes(MAP[y][x]))set(x,y,c||'.')};
// 家の 場所：こわれた 電車
const LOTS=[{id:'ie',x:HOUSE.x,y:HOUSE.y,w:5,h:3,on:()=>S.q>=Q_HOUSE}];
const lotOn=L=>S.built[L.id]||L.on();
clearRect(HOUSE.x,HOUSE.y+3,9,1,1);clearRect(SPRING.x,SPRING.y,2,2,1,'p');clearRect(SHOPP.x,SHOPP.y,2,2,1);clearRect(IKESU.x,IKESU.y,2,1,1);clearRect(FMP.x,FMP.y,1,1,1);
for(let y=SPRING.y;y<SPRING.y+2;y++)for(let x=SPRING.x;x<SPRING.x+2;x++)set(x,y,'Q');
for(const[x,y]of[[2,10],[9,6],[15,10],[24,6],[30,10],[33,15],[2,17],[8,17],[13,24],[22,24],[24,15]])set(x,y,'B'); // ガラクタの 山
const ROCK0=[];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(MAP[y][x]==='O')ROCK0.push([x,y]);
let TREE0=null;
function applyRocks(){for(const[x,y]of ROCK0)MAPS.machi.M[y][x]=S.brk&&S.brk[x+','+y]?'v':'O';
 if(!TREE0){TREE0=[];MAPS.machi.M.forEach((r,y)=>r.forEach((c,x)=>{if(c==='T')TREE0.push([x,y])}))}
 for(const[x,y]of TREE0)MAPS.machi.M[y][x]=S.dug&&S.dug[x+','+y]?'.':'T';mmCache.machi=null}
const BLOCK='TRWBCFLMYQKXOZHNJkU';
const inLot=(L,tx,ty)=>tx>=L.x&&tx<L.x+L.w&&ty>=L.y&&ty<L.y+L.h;
const inR=(R,tx,ty)=>tx>=R.x&&tx<R.x+(R.w||1)&&ty>=R.y&&ty<R.y+(R.h||1);
const block=(tx,ty)=>{if(tx<0||ty<0||tx>=MW||ty>=MH)return true;if(typeof vhBlock==='function'&&vhBlock(tx,ty))return true;const c=MAP[ty][tx];if(MAP===IEM.M&&furAt(tx,ty,1))return true;if(BLOCK.includes(c)&&!(c==='T'&&S&&S.chop&&S.chop[tx+','+ty]))return true;
 if(CUR==='ie'){const K=ieKit();return ty===K.k.y&&(tx===K.k.x||tx===K.b.x||tx===K.b.x+1)}
 if(CUR==='shelter')return tx>=1&&tx<=3&&ty>=5&&ty<=6||typeof picoOn==='function'&&picoOn()&&tx===PICOP.x&&ty===PICOP.y;
 if(typeof propBlock==='function'&&propBlock(tx,ty))return true;
 if(CUR!=='machi')return false;
 if(typeof bellOn==='function'&&tx===BELL.x&&ty===BELL.y&&bellOn())return true;
 if(inR({...PIL,w:2,h:2},tx,ty)||tx===FMP.x&&ty===FMP.y)return true;
 if(ty===SHOPP.y+1&&tx>=SHOPP.x&&tx<SHOPP.x+2)return true;
 if(S&&S.comp&&S.comp.kai&&inR(IKESU,tx,ty))return true;
 if(tx>=HOUSE.x&&tx<HOUSE.x+HOUSE.w&&ty>=HOUSE.y+1&&ty<HOUSE.y+HOUSE.h)return true;
 return false};

/* ===== カプセルの へや（ぼうけんの はじまり。倉庫も ある） ===== */
function genCave(){
 const W=16,H=13,M=[];for(let y=0;y<H;y++)M.push(Array(W).fill('d'));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<1||y<3||(e<2&&hsh(x,y*3)<.5))M[y][x]='Z'}
 for(const x of[7,8]){M[H-1][x]='d';M[H-2][x]='d'}
 M[5][6]='K';M[5][7]='K'; // 工作台
 return{M,W,H};
}
const CV=genCave();
// たくみの 家の 中（12x9）
function genIe(big){const W=big?22:16,H=big?12:10,M=[];for(let y=0;y<H;y++){const r=[];for(let x=0;x<W;x++)r.push(y<2||x===0||x===W-1||y===H-1?'J':'j');M.push(r)}M[H-1][W/2-1]='j';M[H-1][W/2]='j';return{M,W,H,big}}
let IEM=genIe(0);
const ieKit=()=>({k:{x:IEM.W-6,y:2},b:{x:IEM.W-4,y:2}});
function applyIe(){const big=!!(typeof S!=='undefined'&&S&&S.built&&S.built.ie2);if(IEM.big!==big)IEM=genIe(big);const D=MAPS.ie;D.M=IEM.M;D.W=IEM.W;D.H=IEM.H;const dx=IEM.W/2-1;Object.assign(D.exits[0],{x:dx,y:IEM.H-.7,pin:[dx+1,IEM.H-.4]});D.labels[0]=['出口',dx+1,IEM.H-.3];D.ben=typeof S!=='undefined'&&S&&S.built&&S.built.ie?[ieKit().b]:[];if(typeof mmCache!=='undefined')mmCache.ie=null}
