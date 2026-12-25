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
const TSURUB=[[8,3],[4,17]];
/* ===== 大通りの マップ（こわれた ビルが ならぶ） ===== */
function genHarappa(){
 const W=34,H=40,M=[];for(let y=0;y<H;y++)M.push(Array(W).fill('.'));
 const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c},bld=(x,y,w,h)=>{for(let b=y;b<y+h;b++)for(let a=x;a<x+w;a++)st(a,b,'T')};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(Math.min(x,W-1-x,y,H-1-y)<2)st(x,y,'T');
 // 水路（まっすぐ 西から 東へ）
 for(let x=0;x<W;x++)for(const y of[20,21])st(x,y,'W');
 // ガラクタ山（北西）：ビルの あいだに ガラクタ
 for(let y=2;y<=18;y++)for(let x=2;x<=13;x++){const h=hsh(x*17,y*5);if(M[y][x]==='.')st(x,y,h<.2?'B':h<.32?'G':h<.4?'v':'.')}
 bld(2,5,3,2);bld(9,6,3,2);bld(2,13,2,3);bld(8,14,4,2);bld(11,10,2,2);
 // あばれロボの 広場（北東）：さびた 柱と がれき
 for(let y=6;y<=18;y++)for(let x=20;x<=31;x++){const h=hsh(x*3+1,y*13);if(M[y][x]==='.')st(x,y,h<.05?'R':h<.19&&x>21&&x<31?'T':h<.27?'G':h<.36?'v':'.')}
 // おとどけ通り（南西）：ビルと 草
 for(let y=23;y<=37;y++)for(let x=2;x<=13;x++){const h=hsh(x*9+3,y*7);if(M[y][x]==='.')st(x,y,h<.22?'G':h<.27?'B':h<.36?'f':'.')}
 bld(3,24,3,2);bld(9,25,3,2);bld(3,31,3,2);bld(9,32,3,2);bld(4,36,2,2);
 // がれき通り（南東）
 for(let y=23;y<=37;y++)for(let x=20;x<=31;x++){const h=hsh(x*5+2,y*11);if(M[y][x]==='.')st(x,y,h<.1?'R':h<.2&&x>21&&x<31&&y<37?'O':'v')}
 bld(22,24,2,2);bld(28,24,3,2);bld(23,33,3,2);
 // 大きな 交差点（北）：まわりは がれきの かこい
 for(let y=1;y<=6;y++)for(let x=11;x<=22;x++){const e=(x===11||x===22||y===1||y===6);st(x,y,e?'R':'=')}
 for(let x=15;x<=18;x++){st(x,6,'=');st(x,7,'=')}
 for(let x=15;x<=18;x++){st(x,0,'X');st(x,1,'T')} // 北は たおれた 鉄こつで 通れない
 // 道
 for(const y of[12,29])for(let x=2;x<W-2;x++)if(!'WO'.includes(M[y][x]))st(x,y,'=');
 for(let y=7;y<H;y++)for(const x of[15,16,17,18]){if((x===15||x===18)&&y<H-1&&M[y][x]!=='W'){if(hsh(x,y)<.8)st(x,y,'=');continue}if(x===16||x===17)st(x,y,M[y][x]==='W'?'b':'=')}
 for(const x of[6,26])for(const y of[20,21])st(x,y,'b');for(const x of[6,26])for(const y of[19,22])st(x,y,'.');
 const spr={x:19,y:24},ben={x:12,y:23};
 // わなの 場所（北西の ガラクタ山）
 const trap={x:5,y:9};for(let y=trap.y-1;y<=trap.y+1;y++)for(let x=trap.x-1;x<=trap.x+2;x++)st(x,y,'.');for(let x=5;x<=15;x++)if('TR'.includes(M[10][x]))st(x,10,'.');
 for(const[a,b]of TSURUB){st(a,b,'B');for(const[dx,dy]of[[1,0],[-1,0],[0,1]])if(!'=W'.includes(M[b+dy][a+dx]))st(a+dx,b+dy,'.')}
 fillReach(M,W,H,16,H-3,'B');
 return{M,W,H,spr,ben,trap};
}

/* ===== みどりの ドーム（大きな 温室。花だんが ならぶ） ===== */
function genJungle(){
 const W=30,H=34,M=[];for(let y=0;y<H;y++)M.push(Array(W).fill('.'));
 const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(Math.min(x,W-1-x,y,H-1-y)<2)st(x,y,'T');
 // 花だん（木の れつ）。あいだは 2マス いじょう
 let k=0;for(let y=3;y<=29;y+=4)for(const[x,w]of[[3,4],[9,3],[17,3],[22,5]]){k++;const a=x+(hsh(k,3)<.5?0:1),ww=w-(hsh(k,9)<.4?1:0);for(let b=0;b<2;b++)for(let i=0;i<ww;i++)st(a+i,y+b,'T');
  if(hsh(k,21)<(x>=17&&y>=20?.95:.25))st(a+Math.floor(ww/2),y+1,'N');if(x>=17&&y>=20)st(a,y+1,'N')}
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++)if(M[y][x]==='.'){const h=hsh(x*5+1,y*9);st(x,y,h<(x<13&&y<14?.24:.08)?'G':h<(x>=17&&y<14?.4:.16)?'f':'.')}
 // 大きな 花だんの 池（北）
 for(let y=1;y<=8;y++)for(let x=8;x<=21;x++)st(x,y,x>=10&&x<=19&&y>=2&&y<=6?'L':'.');for(const[x,y]of[[10,2],[19,2],[10,6],[19,6]])st(x,y,'f');
 // 西の 出口（ボスを たおすまで つたで ふさがっている）
 for(const y of[15,16]){for(let x=3;x<=10;x++)st(x,y,'=');for(let x=0;x<=2;x++)st(x,y,'X')}
 // まんなかの 広場
 for(let y=13;y<=19;y++)for(let x=10;x<=19;x++)st(x,y,(x===10||x===19||y===13||y===19)?(hsh(x,y)<.5?'f':'.'):'v');
 for(let y=9;y<H;y++)for(const x of[14,15])st(x,y,'=');for(const y of[24])for(let x=2;x<W-2;x++)if(!'TN'.includes(M[y][x]))st(x,y,'=');
 const spr={x:18,y:13},ben={x:10,y:14},saru={x:17,y:17};
 for(let y=saru.y-1;y<=saru.y+1;y++)for(let x=saru.x-1;x<=saru.x+1;x++)st(x,y,'v');
 fillReach(M,W,H,14,H-3,'T');
 return{M,W,H,spr,ben,saru};
}
const JG=genJungle();
// くりの 木：ジャングルの 木 3本と 入れかえ（下が 歩ける 所）
const KURIT=[];for(const[y0,y1,x0,x1]of[[7,13,3,13],[17,24,3,13],[19,30,16,27]]){let f=null;for(let y=y0;y<y1&&!f;y++)for(let x=x0;x<x1&&!f;x++)if(JG.M[y][x]==='T'&&'.Gf='.includes(JG.M[y+1][x])&&JG.M[y][x-1]!=='U'&&JG.M[y][x+1]!=='U')f=[x,y];if(f){KURIT.push(f);JG.M[f[1]][f[0]]='U'}}
/* ===== ゴミすて場 ===== */
function genNuma(){
 const W=30,H=32,M=[];for(let y=0;y<H;y++)M.push(Array(W).fill('.'));
 const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<2||(e<3&&hsh(x*3,y*9)<.5))st(x,y,'T')}
 // オイルの ぬかるみと ゴミの 山（ななめに ならぶ）
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){if(M[y][x]!=='.')continue;const h=hsh(x*7+2,y*11),n=Math.sin((x-y)*.42)+Math.cos((x+y)*.31)*.8;if((x+y*2)%11<2&&h<.75&&(y<11||y>20))st(x,y,'T');else if(n>.1)st(x,y,'u');else if(h<.14)st(x,y,'v');else if(h<.22)st(x,y,'G')}
 const pool=(x0,y0,w,h)=>{for(let y=y0-1;y<=y0+h;y++)for(let x=x0-1;x<=x0+w;x++){if(x<2||y<2||x>=W-2||y>=H-2)continue;const e=x<x0||y<y0||x>=x0+w||y>=y0+h;st(x,y,e?'u':'L')}};
 pool(5,4,4,3);pool(10,7,3,2);pool(5,22,5,3);pool(19,25,4,3);
 // ゴムチューブの 山（北東）
 for(let y=3;y<=11;y++)for(let x=17;x<=27;x++)if(M[y][x]!=='T')st(x,y,hsh(x*5,y*7)<.5?'q':'.');
 // 道（東の 入り口から 西の おくへ）
 for(let x=3;x<W;x++)for(const y of[15,16])st(x,y,hsh(x*5+1,y*3)<.3?'u':'=');
 for(let y=12;y<=19;y++)for(let x=2;x<=8;x++)st(x,y,(y===12||y===19)&&hsh(x,y)<.5?'u':'v');
 return{M,W,H};
}
const NM=genNuma();
/* ===== 4〜7章の マップ ===== */
function gmap(W,H,f){const M=[];for(let y=0;y<H;y++)M.push(Array(W).fill(f));const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c};return{M,W,H,st}}
function genShima(){const{M,W,H,st}=gmap(30,28,'L');
 // コンクリートの 岸：四角い 港に 水が 入りこんでいる
 for(let y=1;y<=24;y++)for(let x=2;x<=27;x++)st(x,y,'p');
 for(const[x0,y0,w,h]of[[2,1,2,3],[26,13,2,5],[11,22,3,3],[19,22,4,3],[2,15,3,2],[26,1,2,2]])for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)st(x,y,'L');
 // コンテナの れつ
 for(const[x,y,w]of[[4,5,3],[4,8,4],[4,11,3],[8,14,3],[18,12,3],[22,14,3],[17,18,3],[9,18,3],[23,19,3]])for(let i=0;i<w;i++)st(x+i,y,'T');
 for(let y=6;y<=12;y++)for(let x=20;x<=27;x++)if(M[y][x]==='p'&&hsh(x*5+3,y*9)<.2)st(x,y,'R');
 for(let y=3;y<=10;y++)for(let x=9;x<=19;x++)st(x,y,'p');
 for(let y=1;y<=2;y++)for(let x=20;x<=24;x++)st(x,y,'C');st(20,3,'C');st(24,3,'C');for(let x=21;x<=23;x++)st(x,3,'E');for(let y=4;y<=6;y++)for(let x=19;x<=25;x++)st(x,y,'p');
 for(let y=H-6;y<H;y++)for(const x of[15,16])st(x,y,y>24?'b':'p');
 for(let y=19;y<=22;y++)for(let x=4;x<=8;x++)st(x,y,'p');
 return{M,W,H}}
function genDokutsu2(){const{M,W,H,st}=gmap(32,24,'Z');const room=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)st(x,y,'d')};
 room(2,15,9,21);room(9,17,14,18);room(13,12,22,20);room(16,7,17,12);room(3,3,10,10);room(10,7,19,8);room(19,2,29,9);room(28,0,29,2);room(5,21,6,23);
 // ホームの 柱：きまった あいだで ならぶ（まわりが ぜんぶ ゆかの 所だけ）
 for(let y=2;y<H-1;y++)for(let x=1;x<W-1;x++)if((x+2)%4===0&&y%4===1&&!(y>=4&&x>18)){let ok=1;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(M[y+dy][x+dx]!=='d')ok=0;if(ok)st(x,y,'R')}
 // 水たまり（じめっと した どうくつ）
 for(const[x0,y0,w,h]of[[7,8,3,1],[3,3,2,2],[20,3,2,2],[14,18,3,2],[15,14,2,1],[7,19,2,2],[20,14,2,3],[12,7,2,1]])for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(M[y][x]==='d')st(x,y,'~');
 for(const[x,y]of[[5,22],[6,22],[5,23],[6,23],[28,0],[29,0],[28,1],[29,1],[24,5],[25,5],[6,4],[7,4]])st(x,y,'d');
 return{M,W,H}}
function genYama(){const{M,W,H,st}=gmap(30,30,'n');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(Math.min(x,W-1-x,y,H-1-y)<2)st(x,y,'T');
 // サーバーの たな（たてに ならぶ）
 for(const x of[4,7,10])for(let y=11;y<=22;y++)if((y+x)%6!==0&&(y+x)%6!==1)st(x,y,'T');
 // こおった 広間
 for(let y=13;y<=20;y++)for(let x=18;x<=26;x++)if(!((x===18||x===26)&&(y===13||y===20)))st(x,y,'i');for(const[x,y]of[[20,15],[24,15],[20,18],[24,18]])st(x,y,'R');
 for(const[x,y]of[[17,11],[27,11],[17,22],[27,22],[22,23]])st(x,y,'R');
 for(let y=0;y<H;y++)for(const x of[14,15])if(y<2||y>H-3||(y>9&&y<12)||y>24)st(x,y,'n');
 for(let x=2;x<=27;x++)if(x<13||x>16)st(x,10,'T');for(const x of[5,6,23,24])st(x,10,'n');
 return{M,W,H}}
function genKazan(){const{M,W,H,st}=gmap(30,30,'a');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<1)st(x,y,'k');else if(e<2)st(x,y,'R')}
 for(let x=2;x<W-2;x++)for(const y of[14,15])st(x,y,'k');for(let y=14;y<=15;y++)for(const x of[14,15])st(x,y,'v');
 for(const[x0,y0,w,h]of[[4,19,3,3],[23,19,3,3],[8,3,2,2],[20,3,2,2],[9,24,2,2],[19,24,2,2]])for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)st(x,y,'k');
 // きかいの はこ（きまった あいだで ならぶ）
 for(let y=18;y<=25;y+=3)for(const x of[11,18,8,21,3,26])if(M[y][x]==='a')st(x,y,'R');
 for(let y=0;y<H;y++)for(const x of[14,15])if(y>H-3)st(x,y,'a');
 return{M,W,H}}
const SH=genShima(),DK2=genDokutsu2(),YM=genYama(),KZ=genKazan();
const BOYP={x:6,y:20};

// 切れる木：ゾーンに cut が ある所だけ（マップの ふちは 切れない）
// 村の ふしぎな 木・岩（あしたの 朝には もどる）
const NICHE=[[6,2],[24,1],[14,6],[19,11],[5,14]];const CNICHE=[[0,3],[0,9],[15,6]];const NCH=()=>CUR==='shelter'?[CNICHE,'niche1']:[NICHE,'niche'];const niche1N=()=>CNICHE.filter((_,i)=>S&&S.niche1&&S.niche1[i]).length;const nicheN=()=>NICHE.filter((_,i)=>S&&S.niche&&S.niche[i]).length;
const MAGIC_T=[[19,3],[23,3],[27,3]],MAGIC_R=[[25,7],[27,6],[29,7]];
const isMagic=(L,id,x,y)=>id==='machi'&&L.some(([a,b])=>a===x&&b===y);
function applyMagic(){const M=MAPS.machi.M;for(const[x,y]of MAGIC_T)M[y][x]='T';for(const[x,y]of MAGIC_R)M[y][x]=S&&S.mrk&&S.mrk[x+','+y]?'.':'O';mmCache.machi=null}
function treeCut(id,tx,ty){if(isMagic(MAGIC_T,id,tx,ty))return'magic';const D=MAPS[id];if(Math.min(tx,D.W-1-tx,ty,D.H-1-ty)<3)return null;const z=zoneAt(id,tx,ty);return z&&z.cut||null}
function rockRegen(id){return id!=='machi'}
let HROCK0=null;
function applyRk(){if(!HROCK0){HROCK0=[];for(let y=0;y<HP.H;y++)for(let x=0;x<HP.W;x++)if(HP.M[y][x]==='O')HROCK0.push([x,y])}for(const[x,y]of HROCK0){const st=S.m&&S.m.odori,k=x+','+y;HP.M[y][x]=st&&st.rk&&st.rk[k]?'v':'O'}mmCache.odori=null}
function closeGates(){for(let x=15;x<=18;x++){HP.M[0][x]='X';HP.M[1][x]='T'}for(const y of[15,16])for(let x=0;x<=2;x++)JG.M[y][x]='X';mmCache.odori=mmCache.dome=null}
function openWest(){if(!S||!S.boss||!S.boss.dome)return;for(const y of[15,16])for(let x=0;x<=2;x++)JG.M[y][x]='=';mmCache.dome=null}
// 原っぱの 北の 丸太：きょだいイノシシを たおすと くずれて 道が できる
function openNorth(){if(!S||!S.boss||!S.boss.odori)return;for(let x=15;x<=18;x++){HP.M[0][x]='=';HP.M[1][x]='='}mmCache.odori=null}

/* ===== マップの 一覧（場所ごとに 取れる物・いる動物を わける） ===== */
// z: ゾーン [名前, x, y, w, h]、drops: {アイテム: 数}、mobs: {動物: 数}、on: その上に おく タイル
const HP=genHarappa();
const MAPS={
 machi:{n:'水べの 町',M:MAP,W:34,H:30,spr:[SPRING],ben:[],music:1,
  zones:[
   {n:'シェルターの 前',x:2,y:1,w:9,h:6},
   {n:'さびた 柱の 通り',x:2,y:7,w:8,h:14,cut:'once'},
   {n:'がれきの 空き地',x:23,y:7,w:10,h:14},
   {n:'水べ',x:0,y:21,w:34,h:4,drops:{glass:2,pipe:2,junk:2},on:'p'},
   {n:'水の 上',x:0,y:25,w:34,h:5},
   {n:'町の 広場',x:10,y:1,w:13,h:20,drops:{pipe:4,junk:4,jelly:2},opn:1},
  ],
  labels:[['ポンプ',SPRING.x+1,SPRING.y+1],['大通りへ',16.9,1],['シェルター',CAVE.x+.5,CAVE.y+1],['水',17,27]],
  exits:[{x:16,y:-1,w:2,h:2,to:'odori',at:[16.9,37.4],pin:[16.9,0.6]},{x:CAVE.x,y:CAVE.y,w:1,h:.6,to:'shelter',at:[7.9,10.4],pin:[CAVE.x+.5,CAVE.y+.5]},{x:HOUSE.x+1,y:HOUSE.y+2.6,w:1,h:.3,to:'ie',at:[6,7.4],pin:[HOUSE.x+1.5,HOUSE.y+3],on:()=>S.built.ie},{x:PIER_X,y:MH-1.6,w:2,h:2,to:'minato',at:[15.5,SH.H-3],pin:[PIER_X+1,MH-1.2],need:()=>cnt('boat'),no:'水が ふかくて わたれない……。ボートが あれば……。'}]},
 shelter:{n:'シェルター',M:CV.M,W:CV.W,H:CV.H,spr:[],ben:[BENCH],music:17,cave:1,
  zones:[{n:'きろくの かべ',x:1,y:3,w:14,h:2},{n:'シェルターの おく',x:1,y:5,w:14,h:8}],
  labels:[['きろく',8,2.2],['工作台',7,4.6],['ヒーター',11.5,7.9],['出口',8,12.6]],
  exits:[{x:7,y:12.4,w:2,h:1,to:'machi',at:[6.5,8],pin:[8,12.6]}]},
 ie:{n:'たくみの 家',M:IEM.M,W:IEM.W,H:IEM.H,spr:[],ben:[],music:16,cave:1,inside:1,zones:[],labels:[['出口',8,9.7]],
  exits:[{x:7,y:9.3,w:2,h:1,to:'machi',at:[13.5,12.9],pin:[8,9.6]}]},
 odori:{n:'こわれた 大通り',chizu:[27,25],M:HP.M,W:HP.W,H:HP.H,spr:[],ben:[],music:2,trap:HP.trap,
  zones:[
   {n:'大きな 交差点',x:11,y:0,w:12,h:8},
   {n:'ガラクタ山',x:0,y:2,w:14,h:17,drops:{pipe:4},near:'B'},
   {n:'あばれロボの 広場',x:19,y:5,w:15,h:14,mobs:{loader:2},cut:'regen'},
   {n:'水路',x:0,y:18,w:34,h:5,mobs:{hato:1}},
   {n:'おとどけ通り',x:0,y:23,w:15,h:17,mobs:{otodoke:3}},
   {n:'がれき通り',x:20,y:23,w:14,h:17,drops:{junk:5},on:'v',rock:'regen'},
   {n:'大通り',x:14,y:8,w:6,h:32},
  ],
  labels:[['町へ',16.5,39],['北の 道',16.5,0.6]],
  exits:[{x:15,y:39,w:4,h:2,to:'machi',at:[16.9,2.8],pin:[16.5,39.4]},{x:15,y:-1,w:4,h:2,to:'dome',at:[14.9,JG.H-2.8],pin:[16.5,0.6],need:()=>S.boss.odori,no:'たおれた 鉄こつで ふさがっていて 通れない。'}]},
 dome:{n:'みどりの ドーム',M:JG.M,W:JG.W,H:JG.H,spr:[],ben:[],music:10,dark:1,
  zones:[
   {n:'大きな 花だん',x:8,y:0,w:14,h:8},
   {n:'コードの 草むら',x:0,y:2,w:13,h:12,mobs:{snake:2}},
   {n:'カラスの 花畑',x:17,y:2,w:13,h:12,mobs:{karasu:2}},
   {n:'ドームの 広場',x:10,y:13,w:10,h:7},
   {n:'つるの 温室',x:0,y:20,w:13,h:14,drops:{code:3},near:'T'},
   {n:'オレンジの 林',x:17,y:20,w:13,h:14,drops:{orange:2},near:'N'},
   {n:'ドームの 道',x:13,y:8,w:4,h:26},
  ],
  labels:[['大通りへ',14.5,JG.H-.6],['花だん',14.5,3.8],['ゴミすて場へ',1.2,15]],
  exits:[{x:13,y:JG.H-1,w:4,h:2,to:'odori',at:[16.9,2.8],pin:[14.5,JG.H-.6]},{x:-1,y:15,w:2,h:2,to:'dump',at:[NM.W-2.8,16],pin:[0.6,16],need:()=>S.boss.dome,no:'はがねの つたが からまっていて 通れない。'}]},
 dump:{n:'ゴミすて場',M:NM.M,W:NM.W,H:NM.H,spr:[],ben:[],music:11,dark:1,
  zones:[
   {n:'池の まわり',x:2,y:2,w:13,h:11,mobs:{pyon:3},drops:{koke:1}},
   {n:'ゴムチューブの 山',x:16,y:2,w:12,h:11,drops:{tube:3},on:'q'},
   {n:'ゴミの おく',x:0,y:12,w:9,h:8},
   {n:'オイルの ぬま',x:2,y:19,w:13,h:11,mobs:{slime:2}},
   {n:'ぬかるみ',x:16,y:19,w:12,h:11,mobs:{},drops:{koke:2}},
   {n:'ゴミすて場の 道',x:9,y:13,w:21,h:6},
  ],
  labels:[['ドームへ',NM.W-1.2,15],['ゴミの おく',4.5,12.6]],
  exits:[{x:NM.W-1,y:15,w:2,h:2,to:'dome',at:[2.8,16],pin:[NM.W-.6,16]}]},

 minato:{n:'水びたしの 港',M:SH.M,W:SH.W,H:SH.H,spr:[],ben:[],music:12,base:'p',
  zones:[
   {n:'港の 岸べ',x:2,y:17,w:26,h:9,mobs:{hasami:3},drops:{glass:3,pipe:1}},
   {n:'コンテナの 通り',x:2,y:2,w:12,h:15,drops:{pipe:2,nuno:2}},
   {n:'がれき場',x:20,y:5,w:8,h:8,drops:{junk:3,ha:1}},
   {n:'クレーンの 広場',x:9,y:3,w:11,h:7},
  ],
  labels:[['町へ',15.5,SH.H-1.2],['地下鉄',22.5,3.2]],
  exits:[{x:15,y:SH.H-1,w:2,h:2,to:'machi',at:[PIER_X+1,beachY(PIER_X)+.8],pin:[15.5,SH.H-.6]},{x:21,y:3.2,w:3,h:.6,to:'metro',at:[5.5,20.5],pin:[22.5,3.6],need:()=>cnt('headlight'),no:'まっくらで 何も 見えない……。ヘッドライトが ほしい。'}]},
 metro:{n:'まっくらな 地下鉄',M:DK2.M,W:DK2.W,H:DK2.H,spr:[],ben:[],music:13,cave:1,base:'d',
  zones:[
   {n:'地下鉄の 入り口',x:2,y:15,w:8,h:9},
   {n:'コウモリの ホーム',x:11,y:11,w:12,h:10,mobs:{batdrone:4},drops:{junk:2,fpasta:2},nearOf:{fpasta:'~'}},
   {n:'古い ホーム',x:2,y:2,w:9,h:9,mobs:{tate:3},drops:{ha:1,fpasta:1},nearOf:{fpasta:'~'}},
   {n:'電車の 車こ',x:19,y:0,w:12,h:10},
   {n:'せんろの 道',x:10,y:6,w:9,h:4},
  ],
  labels:[['港へ',5.5,22.8],['こおりの タワーへ',28.5,.6]],
  exits:[{x:5,y:23,w:2,h:2,to:'minato',at:[22.5,4.8],pin:[5.5,23.4]},{x:28,y:-1,w:2,h:2,to:'reitou',at:[14.9,YM.H-2.8],pin:[28.5,.6],need:()=>S.boss.metro,no:'大きな シャッターが しまっている……。'}]},
 reitou:{n:'こおりの タワー',M:YM.M,W:YM.W,H:YM.H,spr:[],ben:[],music:14,base:'n',snow:1,
  zones:[
   {n:'タワーの 入り口',x:2,y:24,w:26,h:6,mobs:{otodoke:2},drops:{pipe:2}},
   {n:'サーバー室',x:2,y:10,w:12,h:14,mobs:{inu:3},drops:{pipe:2,gear:1,icecream:2},nearOf:{icecream:'T'}},
   {n:'こおった 広間',x:16,y:10,w:12,h:14,mobs:{otodoke:1,skate:2},drops:{junk:2}},
   {n:'ライオンの 間',x:4,y:0,w:22,h:10},
   {n:'こおりの ろう下',x:13,y:10,w:4,h:14},
  ],
  labels:[['地下鉄へ',14.9,YM.H-1.2],['中央タワーへ',14.9,.6]],
  exits:[{x:14,y:YM.H-1,w:2,h:2,to:'metro',at:[28.5,2.2],pin:[14.9,YM.H-.6]},{x:14,y:-1,w:2,h:2,to:'tower',at:[14.9,KZ.H-2.8],pin:[14.9,.6],need:()=>S.boss.reitou,no:'ふぶきが 強くて 先に 進めない……。'}]},
 tower:{n:'中央タワー',M:KZ.M,W:KZ.W,H:KZ.H,spr:[],ben:[],music:15,base:'a',hot:1,
  zones:[
   {n:'タワーの 1かい',x:2,y:16,w:26,h:12,mobs:{welder:3,firedrone:2},drops:{junk:3}},
   {n:'エネルギーの 川',x:2,y:13,w:26,h:3},
   {n:'マザーの 部屋',x:4,y:0,w:22,h:13},
  ],
  labels:[['こおりの タワーへ',14.9,KZ.H-1.2]],
  exits:[{x:14,y:KZ.H-1,w:2,h:2,to:'reitou',at:[14.9,2.2],pin:[14.9,KZ.H-.6]}]},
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
  if(!(z.on?c===z.on:ANY?!BLOCK.includes(c)&&!'kEL'.includes(c):'.fghGvup='.includes(c)))continue;if(D===MAPS.machi&&LOTS.some(L=>inLot(L,x,y)))continue;if(D.reach&&!D.reach[y*D.W+x])continue;if(ok&&!ok(x,y))continue;if(zoneAt(Object.keys(MAPS).find(k=>MAPS[k]===D),x,y)!==z)continue;return[x,y]}
 return null}
// 行ける 場所（とじこめられた すきまを なくす・キラキラは 行ける 所だけ）
function reachStarts(id){const D=MAPS[id],r=[];for(const e of D.exits||[])r.push([Math.floor(e.at[0]),Math.floor(e.at[1])]);
 if(id==='machi')r.push([16,16]);if(id==='shelter')r.push([7,10]);if(id==='ie')r.push([6,7]);return r}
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
  if(cnt<8){for(const k of seen){const[x,y]=k.split(',').map(Number);if(!'LW'.includes(D.M[y][x]))D.M[y][x]=id==='shelter'?'Z':'T'}continue}
  // 大きい すきまは いちばん 近い 行ける 所まで 道を ほる
  let best=null,bd=1e9;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(R[y*W+x]){const d=Math.abs(x-lone[0])+Math.abs(y-lone[1]);if(d<bd){bd=d;best=[x,y]}}
  if(!best)return;let[x,y]=lone;while(x!==best[0]||y!==best[1]){if(x!==best[0])x+=Math.sign(best[0]-x);else y+=Math.sign(best[1]-y);if(!pass(x,y))D.M[y][x]=D.M[y][x]==='L'||D.M[y][x]==='W'?'u':'.'}}}
function cleanDrops(id){const D=MAPS[id];if(!D.reach)calcReach(id);const st=S.m&&S.m[id];if(!st)return;st.drops=st.drops.filter(d=>{const x=Math.floor(d.x/TS),y=Math.floor((d.y-2)/TS);return D.reach[y*D.W+x]})}
// しげみは 1日に 3か所だけ（オープニング中の 村は ぜんぶ、そのあとの 村は なし）
function limitBushes(id){const st=mapState(id),key=Math.floor(T0()/480)+':'+(id==='machi'?(S.q>=Q_HUNT?'a':'o'):'');if(st.bLim===key)return;const nw=st.bLim&&st.bLim.split(':')[0]!==key.split(':')[0];st.bLim=key;st.bpick=st.bpick||{};if(nw)for(const k in st.bpick)delete st.bpick[k];
 if(id==='machi'&&S.q<Q_HUNT)return;const M=MAPS[id].M,L=[];for(let y=0;y<M.length;y++)for(let x=0;x<M[0].length;x++)if(M[y][x]==='B'&&!st.bpick[x+','+y])L.push(x+','+y);
 const keep=id==='machi'?0:4;for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}L.slice(keep).forEach(k=>st.bpick[k]=1)}
function spawnDropsFor(id){
 const D=MAPS[id],st=mapState(id);limitBushes(id);
 for(const z of D.zones){if(!z.drops)continue;
  if(z.opn&&S.q>=Q_HUNT){for(let i=st.drops.length-1;i>=0;i--){const d=st.drops[i];if(zoneAt(id,Math.floor(d.x/TS),Math.floor(d.y/TS))===z&&['pipe','junk','gear','jelly'].includes(d.id))st.drops.splice(i,1)}continue}
  for(const[k,n]of Object.entries(z.drops)){
   const ids=k==='glass'?['glass','iroglass']:[k];
   const have=st.drops.filter(d=>ids.includes(d.id)&&zoneAt(id,Math.floor(d.x/TS),Math.floor(d.y/TS))===z).length;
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
  reitou:{n:'こおった ゆか',id:'hiecore',k:3,msg:'こおった ゆかを しらべて、ひえひえ コアを 見つけた！',ok:(M,x,y)=>M[y][x]==='i'&&n4(M,x,y,'n'),fl:(x,y)=>[x,y]},
  tower:{n:'あつい きかい',id:'hotiron',k:4,msg:'きかいの 中から、ねつ鉄を とりだした！',ok:(M,x,y)=>M[y][x]==='R'&&y>=17&&y<=26&&M[y+1][x]==='a',fl:(x,y)=>[x,y+1]}};
 for(const id in def){const Dm=MAPS[id],d=def[id],L=[];for(let y=1;y<Dm.H-1;y++)for(let x=1;x<Dm.W-1;x++)if(d.ok(Dm.M,x,y)){const[fx,fy]=d.fl(x,y);if(Dm.reach[fy*Dm.W+fx]&&!Dm.exits.some(e=>Math.abs(e.at[0]-x)<3&&Math.abs(e.at[1]-y)<3))L.push([x,y])}
  const out=[];for(let i=0;i<d.k&&L.length;i++){const p=L[Math.floor((i+.5)*L.length/d.k)];if(!out.includes(p))out.push(p)}SRCH[id]=Object.assign({},d,{L:out})}}

// どうくつ：作業台は できるまで ない
function applyCave(){const b=!!(S&&S.built&&S.built.bench&&!S.built.ie);CV.M[BENCH.y][BENCH.x]=CV.M[BENCH.y][BENCH.x+1]=b?'K':'d';MAPS.shelter.ben=b?[BENCH]:[];mmCache.shelter=null}
// 船の かけら（板・木ぎれ）を はまべに おく
function ensureOoishi(){ensureWreck()}
function ensureWreck(){const D=MAPS.machi,st=mapState('machi');const spots=[];for(let x=3;x<D.W-3;x++){const y=beachY(x);if(D.M[y]&&D.M[y][x]==='p'&&D.reach&&D.reach[y*D.W+x])spots.push([x,y])}
 const pk=(i)=>spots[Math.floor(spots.length*(.12+i*.11))%spots.length];let i=0;
 const put=(id,n)=>{const have=cntA(id)+st.drops.filter(d=>d.id===id).length;for(let k=have;k<n;k++){const s2=pk(i++);if(s2)st.drops.push({id,x:s2[0]*TS+8,y:s2[1]*TS+10})}};
 if(!S.built.bench)put('door',3);if(!S.built.takibi)put('denchi',4);if(S.q>=QI('古い じしゃく')&&!S.flags.wave&&!S.flags.boroGot)put('oldmag',1)}
function ensureOoishiOld(){const D=MAPS.machi;if(!OOISHI){let best=null,bd=1e9;for(let y=1;y<D.H-1;y++)for(let x=1;x<D.W-1;x++){if(D.M[y][x]!=='.'||!D.reach||!D.reach[y*D.W+x])continue;if(LOTS.some(L=>inLot(L,x,y)))continue;const d=Math.hypot(x-9,y-22);if(d<bd){bd=d;best=[x,y]}}OOISHI=best||[10,20]}
 if(S.built.bench||cntA('ooishi'))return;const st=mapState('machi');if(st.drops.some(d=>d.id==='ooishi'))return;st.drops.push({id:'ooishi',x:OOISHI[0]*TS+8,y:OOISHI[1]*TS+10})}

// 村の 北の 丸太（ひとばん ねるまで とおれない）
function applyMuraGate(){const o=!!(S&&S.flags&&(S.flags.wave||S.q>=QI('食べ物を さがそう')));for(let x=15;x<=18;x++){MAPS.machi.M[0][x]=o?'=':'X';MAPS.machi.M[1][x]=o?'=':'X'}mmCache.machi=null}
