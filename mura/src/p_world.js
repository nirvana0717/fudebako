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
/* ===== 原っぱの マップ（村より コンパクト） ===== */
function genHarappa(){
 const W=34,H=40,M=[];for(let y=0;y<H;y++)M.push(Array(W).fill('.'));
 const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c};
 // まわりは 森
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<2||(e<3&&hsh(x*7,y*3)<.5))st(x,y,'T')}
 // 小川（西から 東へ）
 const sy=x=>20+Math.round(Math.sin(x/4)*1.2);
 for(let x=0;x<W;x++){st(x,sy(x),'W');st(x,sy(x)+1,'W')}
 // しげみの おく（北西）
 for(let y=3;y<=17;y++)for(let x=2;x<=13;x++){const h=hsh(x*13,y*5);if(M[y][x]!=='.')continue;st(x,y,h<.3?'B':h<.42?'G':'.')}
 // イノシシの あれ地（北東）
 for(let y=6;y<=17;y++)for(let x=20;x<=31;x++){const h=hsh(x*3,y*11);if(M[y][x]!=='.')continue;st(x,y,h<.06?'R':h<.2&&x>20&&x<31?'T':h<.32?'G':'.')}
 // うさぎの すみか（南西）：たかい 草
 for(let y=24;y<=37;y++)for(let x=2;x<=13;x++){const h=hsh(x*9,y*7);if(M[y][x]!=='.')continue;st(x,y,h<.38?'G':h<.44?'B':h<.52?'f':'.')}
 // 石の おか（南東）：じゃりと 岩
 for(let y=24;y<=37;y++)for(let x=21;x<=31;x++){const h=hsh(x*5,y*13);if(M[y][x]!=='.')continue;st(x,y,h<.11?'R':h<.2&&x>21&&x<31&&y<37?'O':'v')}
 // ぬしの ねどこ（北）：岩の かこい
 for(let y=1;y<=6;y++)for(let x=11;x<=22;x++){const d=((x-16.5)/5.6)**2+((y-3.6)/2.9)**2;if(d<1)st(x,y,'.');else if(d<1.5)st(x,y,'R')}
 for(let x=15;x<=18;x++){st(x,6,'.');st(x,7,'.')}
 for(let x=15;x<=18;x++){st(x,0,'X');st(x,1,'T')} // 北は たおれた 木で 通れない
 // 道（南の 入り口から ねどこへ）
 for(let y=7;y<H;y++)for(const x of[16,17]){st(x,y,M[y][x]==='W'?'b':'=')}
 // わき水・作業台
 const spr={x:19,y:24},ben={x:12,y:23};
 for(let y=spr.y-1;y<spr.y+3;y++)for(let x=spr.x-1;x<spr.x+3;x++)if(M[y][x]!=='='&&M[y][x]!=='W'&&M[y][x]!=='b')st(x,y,'.');
 for(let y=ben.y-1;y<ben.y+2;y++)for(let x=ben.x-1;x<ben.x+3;x++)if(M[y][x]!=='='&&M[y][x]!=='W')st(x,y,'.');
// わき水と 作業台は 村だけ
 // わなの 場所（北西の しげみ）
 const trap={x:5,y:9};for(let y=trap.y-1;y<=trap.y+1;y++)for(let x=trap.x-1;x<=trap.x+1;x++)st(x,y,'.');
 for(let x=trap.x+1;x<=15;x++)if(M[trap.y+1][x]==='T')st(x,trap.y+1,'.');
 for(const[a,b]of TSURUB){st(a,b,'B');for(const[dx,dy]of[[1,0],[-1,0],[0,1]])if(M[b+dy][a+dx]!=='='&&M[b+dy][a+dx]!=='W')st(a+dx,b+dy,'.')}
 fillReach(M,W,H,16,H-3,'B');
 return{M,W,H,spr,ben,trap};
}

/* ===== ジャングル ===== */
function genJungle(){
 const W=30,H=34,M=[];for(let y=0;y<H;y++)M.push(Array(W).fill('.'));
 const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<2||(e<3&&hsh(x*5,y*7)<.6))st(x,y,'T')}
 // みつりん：木の かたまり（あいだは 2マス いじょう あける）と バナナ（しげみは なし）
 for(let cy=4;cy<H-5;cy+=5)for(let cx=4;cx<W-5;cx+=5){const h=hsh(cx*7,cy*11),h2=hsh(cx*3,cy*5);const ox=cx+(h<.5?0:1),oy=cy+(h2<.5?0:1),w=2+(h>.35?1:0),hh=2+(h2>.4?1:0);
  for(let y=oy;y<oy+hh;y++)for(let x=ox;x<ox+w;x++)if(M[y]&&M[y][x]==='.')st(x,y,'T')}
 for(let y=3;y<H-3;y++)for(let x=3;x<W-3;x++){if(M[y][x]!=='.')continue;let ok=1;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(M[y+dy][x+dx]!=='.')ok=0;if(ok&&hsh(x*13,y*17)<(x>=17&&y>=20?.3:.1))st(x,y,'N')}
 for(let y=3;y<13;y++)for(let x=3;x<13;x++)if(M[y][x]==='.'&&hsh(x*5,y*9)<.25)st(x,y,'G');
 // ぬしの 池（北）
 for(let y=1;y<=7;y++)for(let x=9;x<=20;x++){const d=((x-14.5)/4.8)**2+((y-3.8)/2.4)**2;if(d<1)st(x,y,'L');else if(d<1.6)st(x,y,'.')}
 // 西の 道（ぬま地へ：ぬしを たおすまで つたで ふさがっている）
 for(const y of[15,16]){for(let x=3;x<=10;x++)st(x,y,'=');for(let x=0;x<=2;x++)st(x,y,'X')}
 // まんなかの ひろば
 for(let y=13;y<=19;y++)for(let x=10;x<=19;x++)st(x,y,hsh(x,y)<.15?'G':'.');
 // 道
 for(let y=7;y<H;y++)for(const x of[14,15])st(x,y,'=');
 const spr={x:18,y:13},ben={x:10,y:14},saru={x:17,y:17};
 for(let y=saru.y-1;y<=saru.y+1;y++)for(let x=saru.x-1;x<=saru.x+1;x++)st(x,y,'.');
 for(let y=13;y<=17;y++)for(let x=2;x<=4;x++)if(M[y][x]==='T'&&y>=14)st(x,y,'.');
 fillReach(M,W,H,14,H-3,'T');
 return{M,W,H,spr,ben,saru};
}
const JG=genJungle();
// くりの 木：ジャングルの 木 3本と 入れかえ（下が 歩ける 所）
const KURIT=[];for(const[y0,y1,x0,x1]of[[7,13,3,13],[17,24,3,13],[22,30,16,27]]){let f=null;for(let y=y0;y<y1&&!f;y++)for(let x=x0;x<x1&&!f;x++)if(JG.M[y][x]==='T'&&JG.M[y+1][x]==='.'&&JG.M[y][x-1]!=='U'&&JG.M[y][x+1]!=='U')f=[x,y];if(f){KURIT.push(f);JG.M[f[1]][f[0]]='U'}}
/* ===== ぬま地 ===== */
function genNuma(){
 const W=30,H=32,M=[];for(let y=0;y<H;y++)M.push(Array(W).fill('.'));
 const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c};
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<2||(e<3&&hsh(x*9,y*5)<.55))st(x,y,'T')}
 // ぬかるみ（あちこち）
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++){if(M[y][x]!=='.')continue;const h=hsh(x*7,y*11),n=Math.sin(x*.5)+Math.cos(y*.45)+Math.sin((x+y)*.3)*.6;if(n>-.2||h>.62)st(x,y,'u');else if(h<.07)st(x,y,'T');else if(h<.16)st(x,y,'G')}
 // カエルの 池（北西）・どくガエルの ぬま（南西）
 const pond=(cx,cy,rx,ry)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<1)st(x,y,'L');else if(d<1.7&&M[y][x]!=='T')st(x,y,'u')}};
 pond(8,7,3.4,2.2);pond(8,24,3.2,2);pond(21,26,2.6,1.6);
 // あしの しげみ（北東）
 for(let y=3;y<=12;y++)for(let x=17;x<=27;x++){if(M[y][x]==='T')continue;st(x,y,hsh(x*3,y*7)<.55?'q':'.')}
 // 道（東の 入り口から 西の おくへ）
 for(let x=3;x<W;x++)for(const y of[15,16]){st(x,y,M[y][x]==='L'||hsh(x*5,y*3)<.4?'u':'=')}
 for(let y=12;y<=19;y++)for(let x=2;x<=8;x++)st(x,y,(y===12||y===19)&&hsh(x,y)<.5?'u':'.');
 return{M,W,H};
}
const NM=genNuma();
/* ===== 4〜7章の マップ ===== */
function gmap(W,H,f){const M=[];for(let y=0;y<H;y++)M.push(Array(W).fill(f));const st=(x,y,c)=>{if(x>=0&&y>=0&&x<W&&y<H)M[y][x]=c};return{M,W,H,st}}
function genShima(){const{M,W,H,st}=gmap(30,28,'L');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=((x-15)/13.2)**2+((y-13.5)/12.4)**2+hsh(x*3,y*5)*.12;if(d<1)st(x,y,'p')}
 for(let y=3;y<=16;y++)for(let x=2;x<=13;x++)if(M[y][x]==='p'&&hsh(x*7,y*3)<.22)st(x,y,'N');
 for(let y=2;y<=10;y++)for(let x=17;x<=27;x++)if(M[y][x]==='p'&&hsh(x*5,y*9)<.25)st(x,y,'R');
 for(let y=9;y<=16;y++)for(let x=10;x<=19;x++)if(M[y][x]!=='L')st(x,y,'p');
 for(let y=1;y<=2;y++)for(let x=20;x<=24;x++)st(x,y,'C');st(20,3,'C');st(24,3,'C');for(let x=21;x<=23;x++)st(x,3,'E');for(let y=4;y<=6;y++)for(let x=19;x<=25;x++)st(x,y,'p');
 for(let y=H-6;y<H;y++)for(const x of[15,16])st(x,y,M[y][x]==='L'?'b':'p');
 for(let y=19;y<=22;y++)for(let x=4;x<=8;x++)st(x,y,'p');
 return{M,W,H}}
function genDokutsu2(){const{M,W,H,st}=gmap(32,24,'Z');const room=(x0,y0,x1,y1)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)st(x,y,'d')};
 room(2,15,9,21);room(9,17,14,18);room(13,12,22,20);room(16,7,17,12);room(3,3,10,10);room(10,7,19,8);room(19,2,29,9);room(28,0,29,2);room(5,21,6,23);
 // 岩は ばらばらに：まわり 8マスが ぜんぶ ゆかの 所だけ、となりに 岩を ならべない
 {const open=(x,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const c=M[y+dy]&&M[y+dy][x+dx];if(c!=='d')return false}return true};for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(open(x,y)&&hsh(x*13+5,y*17+3)<.07)st(x,y,'R')}
 // 水たまり（じめっと した どうくつ）
 for(const[x0,y0,w,h]of[[4,5,2,2],[5,7,2,1],[23,6,3,2],[16,14,2,2],[17,16,2,1],[4,17,2,3],[20,18,3,2],[13,8,2,1]])for(let y=y0;y<y0+h;y++)for(let x=x0;x<x0+w;x++)if(M[y][x]==='d')st(x,y,'~');
 for(const[x,y]of[[5,22],[6,22],[5,23],[6,23],[28,0],[29,0],[28,1],[29,1],[24,5],[25,5],[6,4],[7,4]])st(x,y,'d');
 return{M,W,H}}
function genYama(){const{M,W,H,st}=gmap(30,30,'n');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<2||(e<3&&hsh(x*9,y*5)<.5))st(x,y,'T')}
 for(let y=10;y<=24;y++)for(let x=2;x<=12;x++)if(hsh(x*7,y*13)<.2)st(x,y,'T');
 const pond=(cx,cy,rx,ry)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<1)st(x,y,'i')};pond(22,17,4,3);
 for(let y=12;y<=24;y++)for(let x=17;x<=27;x++)if(M[y][x]==='n'&&hsh(x*3,y*11)<.08)st(x,y,'R');
 for(let y=2;y<=9;y++)for(let x=6;x<=23;x++)if(M[y][x]==='T')st(x,y,'n');
 for(let y=0;y<H;y++)for(const x of[14,15])if(y<2||y>H-3||(y>9&&y<12)||y>24)st(x,y,'n');
 return{M,W,H}}
function genKazan(){const{M,W,H,st}=gmap(30,30,'a');
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=Math.min(x,W-1-x,y,H-1-y);if(e<2)st(x,y,hsh(x,y)<.5?'k':'R');else if(e<3&&hsh(x*9,y*5)<.45)st(x,y,'R')}
 for(let x=2;x<W-2;x++)for(const y of[14,15])st(x,y,'k');for(let y=14;y<=15;y++)for(const x of[14,15])st(x,y,'v');
 const pool=(cx,cy,rx,ry)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(((x-cx)/rx)**2+((y-cy)/ry)**2<1)st(x,y,'k')};pool(6,22,2.5,2);pool(23,21,2.2,1.6);pool(9,4,1.6,1.2);pool(21,4,1.6,1.2);
 for(let y=17;y<=26;y++)for(let x=3;x<=26;x++)if(M[y][x]==='a'&&hsh(x*5,y*7)<.07)st(x,y,'R');
 for(let y=0;y<H;y++)for(const x of[14,15])if(y>H-3)st(x,y,'a');
 return{M,W,H}}
const SH=genShima(),DK2=genDokutsu2(),YM=genYama(),KZ=genKazan();
const BOYP={x:6,y:20};

// 切れる木：ゾーンに cut が ある所だけ（マップの ふちは 切れない）
// 村の ふしぎな 木・岩（あしたの 朝には もどる）
const NICHE=[[6,2],[24,1],[14,6],[19,11],[5,14]];const CNICHE=[[0,3],[0,9],[15,6]];const NCH=()=>CUR==='dokutsu'?[CNICHE,'niche1']:[NICHE,'niche'];const niche1N=()=>CNICHE.filter((_,i)=>S&&S.niche1&&S.niche1[i]).length;const nicheN=()=>NICHE.filter((_,i)=>S&&S.niche&&S.niche[i]).length;
const MAGIC_T=[[19,3],[23,3],[27,3]],MAGIC_R=[[25,7],[27,6],[29,7]];
const isMagic=(L,id,x,y)=>id==='mura'&&L.some(([a,b])=>a===x&&b===y);
function applyMagic(){const M=MAPS.mura.M;for(const[x,y]of MAGIC_T)M[y][x]='T';for(const[x,y]of MAGIC_R)M[y][x]=S&&S.mrk&&S.mrk[x+','+y]?'.':'O';mmCache.mura=null}
function treeCut(id,tx,ty){if(isMagic(MAGIC_T,id,tx,ty))return'magic';const D=MAPS[id];if(Math.min(tx,D.W-1-tx,ty,D.H-1-ty)<3)return null;const z=zoneAt(id,tx,ty);return z&&z.cut||null}
function rockRegen(id){return id!=='mura'}
let HROCK0=null;
function applyRk(){if(!HROCK0){HROCK0=[];for(let y=0;y<HP.H;y++)for(let x=0;x<HP.W;x++)if(HP.M[y][x]==='O')HROCK0.push([x,y])}for(const[x,y]of HROCK0){const st=S.m&&S.m.harappa,k=x+','+y;HP.M[y][x]=st&&st.rk&&st.rk[k]?'v':'O'}mmCache.harappa=null}
function closeGates(){for(let x=15;x<=18;x++){HP.M[0][x]='X';HP.M[1][x]='T'}for(const y of[15,16])for(let x=0;x<=2;x++)JG.M[y][x]='X';mmCache.harappa=mmCache.jungle=null}
function openWest(){if(!S||!S.boss||!S.boss.jungle)return;for(const y of[15,16])for(let x=0;x<=2;x++)JG.M[y][x]='=';mmCache.jungle=null}
// 原っぱの 北の 丸太：きょだいイノシシを たおすと くずれて 道が できる
function openNorth(){if(!S||!S.boss||!S.boss.harappa)return;for(let x=15;x<=18;x++){HP.M[0][x]='=';HP.M[1][x]='='}mmCache.harappa=null}

/* ===== マップの 一覧（場所ごとに 取れる物・いる動物を わける） ===== */
// z: ゾーン [名前, x, y, w, h]、drops: {アイテム: 数}、mobs: {動物: 数}、on: その上に おく タイル
const HP=genHarappa();
const MAPS={
 mura:{n:'海辺の 村',M:MAP,W:34,H:30,spr:[SPRING],ben:[],music:1,
  zones:[
   {n:'大きな どうくつ',x:2,y:1,w:9,h:6},
   {n:'西の 森',x:2,y:7,w:8,h:14,cut:'once'},
   {n:'岩だらけの 土地',x:23,y:7,w:10,h:14},
   {n:'すなはま',x:0,y:21,w:34,h:4,drops:{kai:2,bou:2,ishi:2},on:'p'},
   {n:'海',x:0,y:25,w:34,h:5},
   {n:'村の ひろば',x:10,y:1,w:13,h:20,drops:{bou:4,ishi:4,kinomi:2},opn:1},
  ],
  labels:[['わき水',SPRING.x+1,SPRING.y+1],['原っぱへ',16.9,1],['どうくつ',CAVE.x+.5,CAVE.y+1],['海',17,27]],
  exits:[{x:16,y:-1,w:2,h:2,to:'harappa',at:[16.9,37.4],pin:[16.9,0.6]},{x:CAVE.x,y:CAVE.y,w:1,h:.6,to:'dokutsu',at:[7.9,10.4],pin:[CAVE.x+.5,CAVE.y+.5]},{x:HOUSE.x+1,y:HOUSE.y+2.6,w:1,h:.3,to:'ie',at:[6,7.4],pin:[HOUSE.x+1.5,HOUSE.y+3],on:()=>S.built.ie},{x:PIER_X,y:MH-1.6,w:2,h:2,to:'umibe',at:[15.5,SH.H-3],pin:[PIER_X+1,MH-1.2],need:()=>cnt('ikada'),no:'海が ふかくて わたれない……。いかだが あれば……。'}]},
 dokutsu:{n:'大きな どうくつ',M:CV.M,W:CV.W,H:CV.H,spr:[],ben:[BENCH],music:17,cave:1,
  zones:[{n:'かべ画の かべ',x:1,y:3,w:14,h:2},{n:'どうくつの おく',x:1,y:5,w:14,h:8}],
  labels:[['かべ画',8,2.2],['作業台',7,4.6],['たき火',11.5,7.9],['出口',8,12.6]],
  exits:[{x:7,y:12.4,w:2,h:1,to:'mura',at:[6.5,8],pin:[8,12.6]}]},
 ie:{n:'たくみの 家',M:IEM.M,W:IEM.W,H:IEM.H,spr:[],ben:[],music:16,cave:1,inside:1,zones:[],labels:[['出口',8,9.7]],
  exits:[{x:7,y:9.3,w:2,h:1,to:'mura',at:[13.5,12.9],pin:[8,9.6]}]},
 harappa:{n:'原っぱ',chizu:[27,25],M:HP.M,W:HP.W,H:HP.H,spr:[],ben:[],music:2,trap:HP.trap,
  zones:[
   {n:'ぬしの ねどこ',x:11,y:0,w:12,h:8},
   {n:'しげみの おく',x:0,y:2,w:14,h:17,drops:{bou:4},near:'B'},
   {n:'イノシシの あれ地',x:19,y:5,w:15,h:14,mobs:{boar:2},cut:'regen'},
   {n:'小川',x:0,y:18,w:34,h:5,mobs:{bird:1}},
   {n:'うさぎの すみか',x:0,y:23,w:15,h:17,mobs:{rab:3}},
   {n:'石の おか',x:20,y:23,w:14,h:17,drops:{ishi:5},on:'v',rock:'regen'},
   {n:'原っぱの 道',x:14,y:8,w:6,h:32},
  ],
  labels:[['村へ',16.5,39],['北の 道',16.5,0.6]],
  exits:[{x:15,y:39,w:4,h:2,to:'mura',at:[16.9,2.8],pin:[16.5,39.4]},{x:15,y:-1,w:4,h:2,to:'jungle',at:[14.9,JG.H-2.8],pin:[16.5,0.6],need:()=>S.boss.harappa,no:'丸太で ふさがっていて 通れない。'}]},
 jungle:{n:'ジャングル',M:JG.M,W:JG.W,H:JG.H,spr:[],ben:[],music:10,dark:1,
  zones:[
   {n:'ぬしの 池',x:8,y:0,w:14,h:8},
   {n:'ヘビの くさむら',x:0,y:2,w:13,h:12,mobs:{hebi:2}},
   {n:'オウムの 木',x:17,y:2,w:13,h:12,mobs:{oumu:2}},
   {n:'ジャングルの ひろば',x:10,y:13,w:10,h:7},
   {n:'つるの しげみ',x:0,y:20,w:13,h:14,drops:{tsuru:3},near:'T'},
   {n:'バナナの 林',x:17,y:20,w:13,h:14,drops:{banana:2},near:'N'},
   {n:'ジャングルの 道',x:13,y:8,w:4,h:26},
  ],
  labels:[['原っぱへ',14.5,JG.H-.6],['池',14.5,3.8],['ぬま地へ',1.2,15]],
  exits:[{x:13,y:JG.H-1,w:4,h:2,to:'harappa',at:[16.9,2.8],pin:[14.5,JG.H-.6]},{x:-1,y:15,w:2,h:2,to:'numa',at:[NM.W-2.8,16],pin:[0.6,16],need:()=>S.boss.jungle,no:'太い つたが からまっていて 通れない。'}]},
 numa:{n:'ぬま地',M:NM.M,W:NM.W,H:NM.H,spr:[],ben:[],music:11,dark:1,
  zones:[
   {n:'カエルの 池',x:2,y:2,w:13,h:11,mobs:{kaeru:3},drops:{yomogi:1}},
   {n:'あしの しげみ',x:16,y:2,w:12,h:11,drops:{ashi:3},on:'q'},
   {n:'ぬまの おく',x:0,y:12,w:9,h:8},
   {n:'どくガエルの ぬま',x:2,y:19,w:13,h:11,mobs:{doku:2}},
   {n:'ぬかるみ',x:16,y:19,w:12,h:11,mobs:{},drops:{yomogi:2}},
   {n:'ぬま地の 道',x:9,y:13,w:21,h:6},
  ],
  labels:[['ジャングルへ',NM.W-1.2,15],['ぬまの おく',4.5,12.6]],
  exits:[{x:NM.W-1,y:15,w:2,h:2,to:'jungle',at:[2.8,16],pin:[NM.W-.6,16]}]},

 umibe:{n:'小島',M:SH.M,W:SH.W,H:SH.H,spr:[],ben:[],music:12,base:'p',
  zones:[
   {n:'しまの はまべ',x:2,y:17,w:26,h:9,mobs:{kogani:3},drops:{kai:3,bou:1}},
   {n:'やしの 林',x:2,y:2,w:12,h:15,drops:{bou:2,kusa:2}},
   {n:'岩場',x:20,y:5,w:8,h:8,drops:{ishi:3,togari:1}},
   {n:'カニの すみか',x:9,y:3,w:11,h:7},
  ],
  labels:[['村へ',15.5,SH.H-1.2],['どうくつ',22.5,3.2]],
  exits:[{x:15,y:SH.H-1,w:2,h:2,to:'mura',at:[PIER_X+1,beachY(PIER_X)+.8],pin:[15.5,SH.H-.6]},{x:21,y:3.2,w:3,h:.6,to:'dokutsu2',at:[5.5,20.5],pin:[22.5,3.6],need:()=>cnt('taimatsu'),no:'まっくらで 何も 見えない……。たいまつが ほしい。'}]},
 dokutsu2:{n:'くらい どうくつ',M:DK2.M,W:DK2.W,H:DK2.H,spr:[],ben:[],music:13,cave:1,base:'d',
  zones:[
   {n:'どうくつの 入り口',x:2,y:15,w:8,h:9},
   {n:'コウモリの 間',x:11,y:11,w:12,h:10,mobs:{koumori:4},drops:{ishi:2,dkinoko:2},nearOf:{dkinoko:'~'}},
   {n:'むかしの かべ',x:2,y:2,w:9,h:9,mobs:{iwagani:3},drops:{togari:1,dkinoko:1},nearOf:{dkinoko:'~'}},
   {n:'くらやみの おく',x:19,y:0,w:12,h:10},
   {n:'どうくつの 道',x:10,y:6,w:9,h:4},
  ],
  labels:[['小島へ',5.5,22.8],['雪の 山へ',28.5,.6]],
  exits:[{x:5,y:23,w:2,h:2,to:'umibe',at:[22.5,4.8],pin:[5.5,23.4]},{x:28,y:-1,w:2,h:2,to:'yama',at:[14.9,YM.H-2.8],pin:[28.5,.6],need:()=>S.boss.dokutsu2,no:'大きな 岩が ふさいでいる……。'}]},
 yama:{n:'雪の 山',M:YM.M,W:YM.W,H:YM.H,spr:[],ben:[],music:14,base:'n',snow:1,
  zones:[
   {n:'山の ふもと',x:2,y:24,w:26,h:6,mobs:{rab:2},drops:{bou:2}},
   {n:'オオカミの 林',x:2,y:10,w:12,h:14,mobs:{ookami:3},drops:{bou:2,maru:1,yukinomi:2},nearOf:{yukinomi:'T'}},
   {n:'こおった 池',x:16,y:10,w:12,h:14,mobs:{rab:1,yukihyou:2},drops:{ishi:2}},
   {n:'マンモスの 雪原',x:4,y:0,w:22,h:10},
   {n:'山道',x:13,y:10,w:4,h:14},
  ],
  labels:[['どうくつへ',14.9,YM.H-1.2],['火山へ',14.9,.6]],
  exits:[{x:14,y:YM.H-1,w:2,h:2,to:'dokutsu2',at:[28.5,2.2],pin:[14.9,YM.H-.6]},{x:14,y:-1,w:2,h:2,to:'kazan',at:[14.9,KZ.H-2.8],pin:[14.9,.6],need:()=>S.boss.yama,no:'ふぶきで 先が 見えない……。'}]},
 kazan:{n:'火山',M:KZ.M,W:KZ.W,H:KZ.H,spr:[],ben:[],music:15,base:'a',hot:1,
  zones:[
   {n:'火山の ふもと',x:2,y:16,w:26,h:12,mobs:{hitokage:3,hinotori:2},drops:{ishi:3}},
   {n:'よう岩の 川',x:2,y:13,w:26,h:3},
   {n:'火口',x:4,y:0,w:22,h:13},
  ],
  labels:[['雪の 山へ',14.9,KZ.H-1.2]],
  exits:[{x:14,y:KZ.H-1,w:2,h:2,to:'yama',at:[14.9,2.2],pin:[14.9,KZ.H-.6]}]},
};
const zoneAt=(id,tx,ty)=>MAPS[id].zones.find(z=>tx>=z.x&&tx<z.x+z.w&&ty>=z.y&&ty<z.y+z.h);
const curZone=()=>zoneAt(CUR,Math.floor(P.x/TS),Math.floor((P.y-4)/TS));
function useMap(id){const D=MAPS[id];CUR=id;MAP=D.M;MW=D.W;MH=D.H}

/* マップごとの きろく（おちている物・地図の 黒い所・切った木・しげみ） */
function mapState(id){S.m=S.m||{};if(!S.m[id])S.m[id]={drops:[],fog:'0'.repeat(MAPS[id].W*MAPS[id].H),chop:{},bpick:{},kuri:0};return S.m[id]}
function syncMap(){const st=mapState(CUR);st.drops=S.drops;st.fog=S.fog;st.chop=S.chop;st.bpick=S.bpick}
function linkMap(id){useMap(id);S.map=id;const st=mapState(id);S.drops=st.drops;S.fog=st.fog;S.chop=st.chop;S.bpick=st.bpick}

/* ゾーンごとに おちている物を ふやす（朝と、はじめて 来た時） */
function zoneFree(D,z,ok){const ANY=D===MAPS.dokutsu2||D===MAPS.yama||D===MAPS.kazan;
 for(let i=0;i<60;i++){const x=z.x+Math.floor(Math.random()*z.w),y=z.y+Math.floor(Math.random()*z.h);if(x<1||y<1||x>=D.W-1||y>=D.H-1)continue;const c=D.M[y][x];
  if(!(z.on?c===z.on:ANY?!BLOCK.includes(c)&&!'kEL'.includes(c):'.fghGvup='.includes(c)))continue;if(D===MAPS.mura&&LOTS.some(L=>inLot(L,x,y)))continue;if(D.reach&&!D.reach[y*D.W+x])continue;if(ok&&!ok(x,y))continue;if(zoneAt(Object.keys(MAPS).find(k=>MAPS[k]===D),x,y)!==z)continue;return[x,y]}
 return null}
// 行ける 場所（とじこめられた すきまを なくす・キラキラは 行ける 所だけ）
function reachStarts(id){const D=MAPS[id],r=[];for(const e of D.exits||[])r.push([Math.floor(e.at[0]),Math.floor(e.at[1])]);
 if(id==='mura')r.push([16,16]);if(id==='dokutsu')r.push([7,10]);if(id==='ie')r.push([6,7]);return r}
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
  if(cnt<8){for(const k of seen){const[x,y]=k.split(',').map(Number);if(!'LW'.includes(D.M[y][x]))D.M[y][x]=id==='dokutsu'?'Z':'T'}continue}
  // 大きい すきまは いちばん 近い 行ける 所まで 道を ほる
  let best=null,bd=1e9;for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(R[y*W+x]){const d=Math.abs(x-lone[0])+Math.abs(y-lone[1]);if(d<bd){bd=d;best=[x,y]}}
  if(!best)return;let[x,y]=lone;while(x!==best[0]||y!==best[1]){if(x!==best[0])x+=Math.sign(best[0]-x);else y+=Math.sign(best[1]-y);if(!pass(x,y))D.M[y][x]=D.M[y][x]==='L'||D.M[y][x]==='W'?'u':'.'}}}
function cleanDrops(id){const D=MAPS[id];if(!D.reach)calcReach(id);const st=S.m&&S.m[id];if(!st)return;st.drops=st.drops.filter(d=>{const x=Math.floor(d.x/TS),y=Math.floor((d.y-2)/TS);return D.reach[y*D.W+x]})}
// しげみは 1日に 3か所だけ（オープニング中の 村は ぜんぶ、そのあとの 村は なし）
function limitBushes(id){const st=mapState(id),key=Math.floor(T0()/480)+':'+(id==='mura'?(S.q>=Q_HUNT?'a':'o'):'');if(st.bLim===key)return;const nw=st.bLim&&st.bLim.split(':')[0]!==key.split(':')[0];st.bLim=key;st.bpick=st.bpick||{};if(nw)for(const k in st.bpick)delete st.bpick[k];
 if(id==='mura'&&S.q<Q_HUNT)return;const M=MAPS[id].M,L=[],R=MAPS[id].reach,W=M[0].length,by=(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>M[y+b]&&M[y+b][x+a]&&!BLOCK.includes(M[y+b][x+a])&&(!R||R[(y+b)*W+x+a]));for(let y=0;y<M.length;y++)for(let x=0;x<W;x++)if(M[y][x]==='B'&&!st.bpick[x+','+y]){if(by(x,y))L.push(x+','+y);else st.bpick[x+','+y]=1}
 const keep=id==='mura'?0:4;for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}L.slice(keep).forEach(k=>st.bpick[k]=1)}
function spawnDropsFor(id){
 const D=MAPS[id],st=mapState(id);limitBushes(id);
 for(const z of D.zones){if(!z.drops)continue;
  if(z.opn&&S.q>=Q_HUNT){for(let i=st.drops.length-1;i>=0;i--){const d=st.drops[i];if(zoneAt(id,Math.floor(d.x/TS),Math.floor(d.y/TS))===z&&['bou','ishi','maru','kinomi'].includes(d.id))st.drops.splice(i,1)}continue}
  for(const[k,n]of Object.entries(z.drops)){
   const ids=k==='kai'?['kai','sakuragai']:[k];
   const have=st.drops.filter(d=>ids.includes(d.id)&&zoneAt(id,Math.floor(d.x/TS),Math.floor(d.y/TS))===z).length;
   for(let i=have;i<n;i++){const nc=z.nearOf&&z.nearOf[k]||z.near,nearT=nc?(x,y)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>D.M[y+b]&&D.M[y+b][x+a]===nc):null;
    const t=zoneFree(D,z,nearT)||(z.nearOf&&z.nearOf[k]?null:zoneFree(D,z));if(!t)continue;let it=k;if(k==='kai'&&Math.random()<.12)it='sakuragai';if(k==='ishi'&&Math.random()<.08)it='maru';
    st.drops.push({id:it,x:t[0]*TS+8,y:t[1]*TS+10})}}}
}
function spawnDrops(){syncMap();for(const id in MAPS)if(S.m&&S.m[id])spawnDropsFor(id);linkMap(CUR)}

for(const id in MAPS)fixReach(id);
// しらべると 物が 見つかる 場所（つぎの 日に もどる）
const SRCH={};
{const n4=(M,x,y,c)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>M[y+b]&&M[y+b][x+a]===c);
 const def={dokutsu2:{n:'光る 岩',id:'hikari',k:5,msg:'かべの 岩が 光っている……。光る 石を 見つけた！',ok:(M,x,y)=>M[y][x]==='Z'&&M[y+1][x]==='d',fl:(x,y)=>[x,y+1]},
  yama:{n:'こおった 池',id:'kori',k:3,msg:'こおった 池を たたいて、こおりを とった！',ok:(M,x,y)=>M[y][x]==='i'&&n4(M,x,y,'n'),fl:(x,y)=>[x,y]},
  kazan:{n:'よう岩の 岩',id:'yougan',k:4,msg:'岩の すきまから、よう岩石を ほりだした！',ok:(M,x,y)=>M[y][x]==='R'&&y>=17&&y<=26&&M[y+1][x]==='a',fl:(x,y)=>[x,y+1]}};
 for(const id in def){const Dm=MAPS[id],d=def[id],L=[];for(let y=1;y<Dm.H-1;y++)for(let x=1;x<Dm.W-1;x++)if(d.ok(Dm.M,x,y)){const[fx,fy]=d.fl(x,y);if(Dm.reach[fy*Dm.W+fx]&&!Dm.exits.some(e=>Math.abs(e.at[0]-x)<3&&Math.abs(e.at[1]-y)<3))L.push([x,y])}
  const out=[];for(let i=0;i<d.k&&L.length;i++){const p=L[Math.floor((i+.5)*L.length/d.k)];if(!out.includes(p))out.push(p)}SRCH[id]=Object.assign({},d,{L:out})}}

// どうくつ：作業台は できるまで ない
function applyCave(){const b=!!(S&&S.built&&S.built.bench&&!S.built.ie);CV.M[BENCH.y][BENCH.x]=CV.M[BENCH.y][BENCH.x+1]=b?'K':'d';MAPS.dokutsu.ben=b?[BENCH]:[];mmCache.dokutsu=null}
// 船の かけら（板・木ぎれ）を はまべに おく
function ensureOoishi(){ensureWreck()}
function ensureWreck(){const D=MAPS.mura,st=mapState('mura');const spots=[];for(let x=3;x<D.W-3;x++){const y=beachY(x);if(D.M[y]&&D.M[y][x]==='p'&&D.reach&&D.reach[y*D.W+x])spots.push([x,y])}
 const pk=(i)=>spots[Math.floor(spots.length*(.12+i*.11))%spots.length];let i=0;
 const put=(id,n)=>{const have=cntA(id)+st.drops.filter(d=>d.id===id).length;for(let k=have;k<n;k++){const s2=pk(i++);if(s2)st.drops.push({id,x:s2[0]*TS+8,y:s2[1]*TS+10})}};
 if(!S.built.bench)put('funaita',3);if(!S.built.takibi)put('kigire',4);if(S.q>=QI('ぼろい つりざお')&&!S.flags.wave&&!S.flags.boroGot)put('borozao',1)}
function ensureOoishiOld(){const D=MAPS.mura;if(!OOISHI){let best=null,bd=1e9;for(let y=1;y<D.H-1;y++)for(let x=1;x<D.W-1;x++){if(D.M[y][x]!=='.'||!D.reach||!D.reach[y*D.W+x])continue;if(LOTS.some(L=>inLot(L,x,y)))continue;const d=Math.hypot(x-9,y-22);if(d<bd){bd=d;best=[x,y]}}OOISHI=best||[10,20]}
 if(S.built.bench||cntA('ooishi'))return;const st=mapState('mura');if(st.drops.some(d=>d.id==='ooishi'))return;st.drops.push({id:'ooishi',x:OOISHI[0]*TS+8,y:OOISHI[1]*TS+10})}

// 村の 北の 丸太（ひとばん ねるまで とおれない）
function applyMuraGate(){const o=!!(S&&S.flags&&(S.flags.wave||S.q>=QI('食べ物を さがそう')));for(let x=15;x<=18;x++){MAPS.mura.M[0][x]=o?'=':'X';MAPS.mura.M[1][x]=o?'=':'X'}mmCache.mura=null}
