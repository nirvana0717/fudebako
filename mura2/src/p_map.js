/* ===== 町の マップ（水べの あんぜんな 町あと。ロボットは 出ない） ===== */
// 上：大通りへの 道　真ん中：家と 広場　右：畑（さいしょは がれきだらけ）　左：さびた 柱　下：水　左上：シェルター
let MW=34,MH=30,CUR='machi';const TS=16;
const hsh=(a,b)=>{let h=(a*374761393+b*668265263)>>>0;h=(h^(h>>>13))*1274126177>>>0;return((h^(h>>>16))>>>0)/4294967296};
const CLIFF=-99,CH=0,rx=()=>-99;
let MAP=[];for(let y=0;y<MH;y++)MAP.push(Array(MW).fill('.'));
const set=(x,y,c)=>{if(x>=0&&y>=0&&x<MW&&y<MH)MAP[y][x]=c};
const beachY=x=>22+Math.round(Math.sin(x/3.2)*.8);
// まわりは 森（下は 海）
for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const e=Math.min(x,MW-1-x,y);if(y<beachY(x)&&(e<2||(e<3&&hsh(x*5,y*7)<.45)))set(x,y,'T')}
// 海と すなはま
for(let x=0;x<MW;x++){const b=beachY(x);for(let y=b;y<MH;y++)set(x,y,y<b+3?'p':'L')}
// 左上の 岩山と シェルター
for(let y=1;y<=6;y++)for(let x=2;x<=10;x++){const d=((x-6)/4.6)**2+((y-3.2)/3.4)**2;if(d<1)set(x,y,'C')}
const CAVE={x:6,y:6};set(CAVE.x,CAVE.y,'E');set(CAVE.x,CAVE.y+1,'.');set(CAVE.x,CAVE.y+2,'.');
// 左：森（のちのち 切る）
const RANCH={x:2,y:9,w:8,h:11};
for(let y=RANCH.y;y<RANCH.y+RANCH.h;y++)for(let x=RANCH.x;x<RANCH.x+RANCH.w;x++)if(y<beachY(x)-1&&hsh(x*3,y*11)<.39)set(x,y,'T');
// 右：畑に なる 岩だらけの 土地（ハンマーで こわす）
const ROCKF={x:24,y:8,w:8,h:12};
for(let y=ROCKF.y;y<ROCKF.y+ROCKF.h;y++)for(let x=ROCKF.x;x<ROCKF.x+ROCKF.w;x++){if(MAP[y][x]==='T'||y>=beachY(x)-1)continue;set(x,y,hsh(x*7,y*5)<.36?'O':'.')}
const HATA={x:26,y:13},KURA={x:29,y:12,w:2,h:2},IKESU={x:22,y:18,w:2,h:1};for(let y=IKESU.y+1;y<=IKESU.y+2;y++)for(let x=IKESU.x-1;x<=IKESU.x+IKESU.w;x++)if('BTGf'.includes(MAP[y]&&MAP[y][x]))MAP[y][x]='.';for(let y=HATA.y;y<HATA.y+2;y++)for(let x=HATA.x;x<HATA.x+3;x++)set(x,y,'O');
// 草と 花
for(let y=2;y<MH;y++)for(let x=2;x<MW-2;x++){if(MAP[y][x]!=='.')continue;const h=hsh(x*11,y*7);if(h<.07)set(x,y,'G');else if(h<.13)set(x,y,'f')}
const FIRE={x:16,y:14},SPRING={x:12,y:4},BENCH={x:6,y:5},FIREC={x:11,y:6},HOUSE={x:12,y:9,w:3,h:3},BIGTREE={x:6,y:15};
const clear=(cx,cy,r)=>{for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if(MAP[y]&&MAP[y][x]&&'TGfO'.includes(MAP[y][x])&&Math.hypot(x-cx,y-cy)<=r)set(x,y,'.')};
clear(16,14,4);
for(let y=0;y<=16;y++){set(16,y,'=');set(17,y,'=')}for(let x=7;x<=23;x++)for(const y of[7,8])set(x,y,'=');for(let y=8;y<=20;y++)for(const x of[22])if(MAP[y][x]!=='O')set(x,y,'=')
// 家の 場所：たくみの 家と、仲間の 家（仲間が 自分で たてる）
const LOTS=[
 {id:'ie',x:HOUSE.x,y:HOUSE.y,w:3,h:3,on:()=>S.q>=Q_HOUSE},
 {id:'ie_g1',x:19,y:9,w:3,h:3,on:()=>false,ck:'g1'},
 {id:'ie_g2',x:11,y:16,w:3,h:3,on:()=>false,ck:'g2'},
 {id:'ie_b1',x:19,y:16,w:3,h:3,on:()=>false,ck:'b1'},
 {id:'ie_b2',x:15,y:18,w:3,h:3,on:()=>false,ck:'b2'},
 {id:'hatake',x:HATA.x,y:HATA.y,w:3,h:2,on:()=>S.q>=Q_FARM&&hataClear()},
];
const lotOn=L=>S.built[L.id]||L.on();
const clearRect=(x0,y0,w,h,m)=>{for(let y=y0-m;y<y0+h+m;y++)for(let x=x0-m;x<x0+w+m;x++)if(MAP[y]&&MAP[y][x]&&'TGfOB'.includes(MAP[y][x]))set(x,y,'.')};
for(const L of LOTS)if(L.id!=='hatake')clearRect(L.x,L.y,L.w,L.h,L.id==='ie'?1:0);
clearRect(FIRE.x,FIRE.y,1,1,1);clearRect(SPRING.x,SPRING.y,2,2,1);
for(let y=SPRING.y;y<SPRING.y+2;y++)for(let x=SPRING.x;x<SPRING.x+2;x++)set(x,y,'Q');

for(const[x,y]of[[10,13],[13,20]])set(x,y,'B'); // しげみは 少しだけ
const PIER_X=26;for(let x=PIER_X;x<=PIER_X+1;x++)for(let y=beachY(x)+1;y<MH;y++)if('LW'.includes(MAP[y][x]))set(x,y,'b');
const ROCK0=[];for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(MAP[y][x]==='O')ROCK0.push([x,y]);
let TREE0=null;
function applyRocks(){for(const[x,y]of ROCK0)MAPS.machi.M[y][x]=S.brk&&S.brk[x+','+y]?'.':'O';
 if(!TREE0){TREE0=[];MAPS.machi.M.forEach((r,y)=>r.forEach((c,x)=>{if(c==='T')TREE0.push([x,y])}))}
 for(const[x,y]of TREE0)MAPS.machi.M[y][x]=S.dug&&S.dug[x+','+y]?'.':'T';mmCache.machi=null}
const hataClear=()=>{for(let y=HATA.y;y<HATA.y+2;y++)for(let x=HATA.x;x<HATA.x+3;x++)if(MAPS.machi.M[y][x]==='O')return false;return true};
const SHOPP={x:23,y:19};
let OOISHI=null;const WRECK={x:4,y:0}; // 大きな 平たい石の 場所（あとで きめる）
const BLOCK='TRWBCFLMYQKXOZHNJkU';
const inLot=(L,tx,ty)=>tx>=L.x&&tx<L.x+L.w&&ty>=L.y&&ty<L.y+L.h;
const block=(tx,ty)=>{if(tx<0||ty<0||tx>=MW||ty>=MH)return true;if(typeof vhBlock==='function'&&vhBlock(tx,ty))return true;const c=MAP[ty][tx];if(MAP===IEM.M&&furAt(tx,ty,1))return true;if(BLOCK.includes(c)&&!(c==='T'&&S&&S.chop&&S.chop[tx+','+ty]))return true;if(MAP===MAPS.machi.M&&S&&S.built&&S.built.ie_b1&&S.comp&&S.comp.b1&&tx>=IKESU.x&&tx<IKESU.x+IKESU.w&&ty===IKESU.y)return true;if(MAP===MAPS.machi.M&&S&&S.built&&S.built.hatake&&tx>=KURA.x&&tx<KURA.x+KURA.w&&ty>=KURA.y&&ty<KURA.y+KURA.h)return true;
 if(CUR==='ie'){const K=ieKit();return ty===K.k.y&&(tx===K.k.x||tx===K.b.x||tx===K.b.x+1)}
 if(CUR==='shelter')return tx===FIREC.x&&ty===FIREC.y;
 if(CUR!=='machi')return false;
 if(S&&S.flags.saru&&ty===SHOPP.y+1&&tx>=SHOPP.x&&tx<SHOPP.x+2)return true;
 if(S)for(const L of LOTS)if(L.id.startsWith('ie')&&S.built[L.id]&&tx>=L.x&&tx<L.x+L.w&&ty>=L.y+1&&ty<L.y+L.h)return true;
 return false};

/* ===== 町の シェルター（きろくと 倉庫） ===== */
function genCave(){
 const W=16,H=13,M=[];for(let y=0;y<H;y++)M.push(Array(W).fill('d'));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<1||y<3||(e<2&&hsh(x,y*3)<.5))M[y][x]='Z'}
 for(const x of[7,8]){M[H-1][x]='d';M[H-2][x]='d'}
 M[5][6]='K';M[5][7]='K'; // 作業台

 return{M,W,H};
}
const CV=genCave();
// たくみの 家の 中（12x9）
function genIe(big){const W=big?22:16,H=big?12:10,M=[];for(let y=0;y<H;y++){const r=[];for(let x=0;x<W;x++)r.push(y<2||x===0||x===W-1||y===H-1?'J':'j');M.push(r)}M[H-1][W/2-1]='j';M[H-1][W/2]='j';return{M,W,H,big}}
let IEM=genIe(0);
const ieKit=()=>({k:{x:IEM.W-6,y:2},b:{x:IEM.W-4,y:2}});
function applyIe(){const big=!!(typeof S!=='undefined'&&S&&S.built&&S.built.ie2);if(IEM.big!==big)IEM=genIe(big);const D=MAPS.ie;D.M=IEM.M;D.W=IEM.W;D.H=IEM.H;const dx=IEM.W/2-1;Object.assign(D.exits[0],{x:dx,y:IEM.H-.7,pin:[dx+1,IEM.H-.4]});D.labels[0]=['出口',dx+1,IEM.H-.3];D.ben=typeof S!=='undefined'&&S&&S.built&&S.built.ie?[ieKit().b]:[];if(typeof mmCache!=='undefined')mmCache.ie=null}
