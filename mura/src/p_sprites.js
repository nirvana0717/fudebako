/* ===== ドット絵 ===== */
const PAL={k:'#140c18',w:'#ffffff',s:'#f4c69c',S:'#d8966a',h:'#4a2a14',H:'#7a4a28',b:'#ec2a2a',B:'#8a1a1a',c:'#c08850',C:'#8a5a2e',f:'#5a3a1e',m:'#b0403a',
 g:'#46c236',G:'#23861f',l:'#a8f05a',d:'#17601a',t:'#8a5a2e',T:'#5e3a1c',r:'#a0a4b0',R:'#6a6e7e',q:'#d4d8e0',y:'#ffd83a',Y:'#c8a030',o:'#ff7a1a',p:'#ff8aa8',
 n:'#eee4cc',N:'#c8b090',x:'#4a3424',X:'#6e5038',e:'#f4ecd8',a:'#a8643a',A:'#e8c890',u:'#2a72c8',v:'#d84a2a'};
function spr(rows,flip){
 const w=Math.max(...rows.map(r=>r.length)),h=rows.length,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[x];if(ch==='.'||ch===' ')continue;g.fillStyle=PAL[ch]||'#f0f';g.fillRect(flip?w-1-x:x,y,1,1)}});
 return c;
}
const HEAD_D=['................','.....kkkkkk.....','....khhhhhhk....','...khhHhhHhhk...','...khhhhhhhhk...','...khsssssshk...','...kssksskssk...','...kssssssssk...','....kssmmssk....'];
const HEAD_U=['................','.....kkkkkk.....','....khhhhhhk....','...khhHhhHhhk...','...khhhhhhhhk...','...khhhhhhhhk...','...khhhHhhhhk...','...kshhhhhhsk...','....kshhhhsk....'];
const BODY=['...kCcccccccCk..','..ksCcccccccCsk.','..kssCcccccCssk.','...kkCCCCCCCkk..'];
const LEG_A=['....kssk.kssk...','....kffk.kffk...','.....kk...kk....'];
const LEG_B=['...kssk...kssk..','...kffk...kffk..','....kk.....kk...'];
const LEG_C=['.....kssskk.....','.....kfffk......','......kkk.......'];
const SIDE=['................','....kkkkkk......','...khhhhhhk.....','..khhhhHhhhk....','..khhhhhhhhhk...','..khhhsssssk....','..khhsssskssk...','..khsssssssssk..','...khsssssmsk...','....kCccccck....','...kCcccssck....','...kCcccccsk....','...kCCCCCCk.....'];
const SLEG_A=['...kssk.ksk.....','...kffk.kfk.....','....kk...k......'];
const SLEG_B=['.....kssk.......','.....kffk.......','......kk........'];
const TK={
 d:[spr([...HEAD_D,...BODY,...LEG_A]),spr([...HEAD_D,...BODY,...LEG_B])],
 u:[spr([...HEAD_U,...BODY,...LEG_A]),spr([...HEAD_U,...BODY,...LEG_B])],
 r:[spr([...SIDE,...SLEG_A]),spr([...SIDE,...SLEG_B])],
 l:[spr([...SIDE,...SLEG_A],1),spr([...SIDE,...SLEG_B],1)],
};
// そうびで 見た目を かえる
const ARMC={kegawa:{c:'#7a4a26',C:'#4a2810',n:'#e8cc98'},yukifuku:{c:'#f4f6ff',C:'#9aaac8'},iwayoroi:{c:'#a09a8a',C:'#5e584a'},shirofuku:{c:'#ffffff',C:'#c0cce0'}},FTC={'':'#d8966a',waraji:'#d8b060',wanikutsu:'#3a9a3a',tobikutsu:'#e0503a',urokokutsu:'#c8301e'},TKC={};
function tkFor(arm,ft){const key=(arm||'')+'|'+(ft||'');if(TKC[key])return TKC[key];const o=Object.assign({},ARMC[arm]||{},{f:FTC[ft||'']||PAL.f});
 const fur=arm==='kegawa',B=fur?BODY.map((r,i)=>i===1?r.replace('cccc','cncc'):i===2?r.replace('ccc','cnc'):r):BODY,SD=fur?SIDE.map((r,i)=>i===10?r.replace('ccc','cnc'):r):SIDE;
 return TKC[key]={d:[sprC([...HEAD_D,...B,...LEG_A],0,o),sprC([...HEAD_D,...B,...LEG_B],0,o)],u:[sprC([...HEAD_U,...B,...LEG_A],0,o),sprC([...HEAD_U,...B,...LEG_B],0,o)],r:[sprC([...SD,...SLEG_A],0,o),sprC([...SD,...SLEG_B],0,o)],l:[sprC([...SD,...SLEG_A],1,o),sprC([...SD,...SLEG_B],1,o)]}}
const ACCC={hoshikazari:'#ffd83a',hisuikubi:'#3ac88a',taiyouishi:'#ff7a1a',kaikubi:'#f4b8c8',hanekazari:'#8a78b0',hinokazari:'#ff5a2a'};
const TREE_ROWS=['......kkkk......','....kkGGGGkk....','...kGGgggGGGk...','..kGgglggggGGk..','..kGglllgggGGk..','.kGgggllggggGGk.','.kGggggggggGGGk.','.kGGgglgggggGGk.','kGGgglllggggGGGk','kGGggglggggGGGGk','kGGGgggggggGGGGk','.kGGGGgggGGGGGk.','..kkGGGGGGGGkk..','....kkkkkkkk....','......kttk......','......ktTk......','......ktTk......','.....kttTTk.....','.....kkkkkk.....'];const TREE=spr(TREE_ROWS);
const ROCK=spr(['................','....kkkkkk......','..kkqqqrrrkk....','.kqqqrrrrrrRk...','.kqrrrrrrrRRRk..','kqrrrrrrrrRRRk..','krrrrrrrrRRRRRk.','kRrrrrrrRRRRRRk.','.kRRRRRRRRRRRk..','..kkkkkkkkkkk...']);
const BUSH=spr(['................','.....kkkkk......','...kkGgggGkk....','..kGggbggggGk...','.kGgglggggbGGk..','.kGggggbgggGGk..','kGGgbggggglGGGk.','kGGggglgggbGGGk.','.kGGGGggGGGGGk..','..kkkkkkkkkkk...']);
const RAB=[spr(['........kk..','.......knk..','.......knk..','....kkkknnk.','...knnnnnknk','..knnnnnnnnk','.knnnnnnnNk.','.knNNnnNNk..','..kk.kk.kk..']),spr(['........kk..','.......knk..','.......knk..','....kkkknnk.','...knnnnnknk','..knnnnnnnnk','.knnnnnnnNk.','..kNNnnNNk..','...kk..kk...'])];
const RABL=RAB.map((s,i)=>spr(i?['........kk..','.......knk..','.......knk..','....kkkknnk.','...knnnnnknk','..knnnnnnnnk','.knnnnnnnNk.','..kNNnnNNk..','...kk..kk...']:['........kk..','.......knk..','.......knk..','....kkkknnk.','...knnnnnknk','..knnnnnnnnk','.knnnnnnnNk.','.knNNnnNNk..','..kk.kk.kk..'],1));
const BIRD_R=['.......kk...','......kbbk..','.....kaaak..','.....kakaok.','..kkkaaaakoo','.kaaaaaAAk..','kaaaaaAAAk..','.kaaaaAAk...','..kkkkkk....','....kk.k....','....o..o....'];
const BIRD=[spr(BIRD_R),spr(BIRD_R,1)];
const BOAR_R=['................','..kkkkkkkkk.....','.kxXXXXXXXXkk.k.','kxXXXXXXXXXXXkxk','kXXXXXXXXXXXXkXk','kXXXXXXXXXXkXXXk','kXXXXXXXXXXXXXxxk','.kXXXXXXXXXXXXeek','..kXkkXkkkXkXkkk.','..kXk.kXk.kXk...','..kk..kk..kk....'];
const BOAR=[spr(BOAR_R),spr(BOAR_R,1)];
const ICONS={
 stick:spr(['..........kk','.........kak','........kak.','.......kak..','......kak...','..k..kak....','.kak.ak.....','..kkak......','...kak......','..kak.......','.kak........','.kk.........']),
 stone:spr(['............','....kkkk....','..kkqqrrkk..','.kqqrrrrrRk.','.kqrrrrrrRk.','krrrrrrrRRRk','kRrrrrrRRRRk','.kRRRRRRRRk.','..kkkkkkkk..']),
 spear:spr(['..........kk','.........kqk','........kqRk','.......kqRk.','......kaRk..','.....kak....','....kak.....','...kak......','..kak.......','.kak........','kak.........','kk..........']),
};

// 仲間の 女の子（色を かえて 長い かみに）
function sprC(rows,flip,over){const o={};for(const k in over){o[k]=PAL[k];PAL[k]=over[k]}const c=spr(rows,flip);for(const k in o)PAL[k]=o[k];return c}
const GOV={c:'#f08aa0',C:'#b0506a',h:'#3a1e10',H:'#6a3a1e'};
const hair=(rows,a,b)=>rows.map((r,i)=>i>=a&&i<=b?r.slice(0,2)+'h'+r.slice(3,13)+'h'+r.slice(14):r);
const GHEAD_D=hair(HEAD_D.map((r,i)=>i===4?'...khhhhhhpk...':r),5,8),GHEAD_U=hair(HEAD_U.map((r,i)=>i===4?'...khhhhhhhhk...':r),5,8);
const GBODY=hair(BODY,0,1);
const GSIDE=SIDE.map((r,i)=>i===4?'..khhhhhhhpk....':r.replace(/b/g,'h'));
const GIRL={
 d:[sprC([...GHEAD_D,...GBODY,...LEG_A],0,GOV),sprC([...GHEAD_D,...GBODY,...LEG_B],0,GOV)],
 u:[sprC([...GHEAD_U,...GBODY,...LEG_A],0,GOV),sprC([...GHEAD_U,...GBODY,...LEG_B],0,GOV)],
 r:[sprC([...GSIDE,...SLEG_A],0,GOV),sprC([...GSIDE,...SLEG_B],0,GOV)],
 l:[sprC([...GSIDE,...SLEG_A],1,GOV),sprC([...GSIDE,...SLEG_B],1,GOV)],
};
const BOULDER_ROWS=['......kkkkkk........','....kkqqqqrrkk......','...kqqqrrrrrrRkk....','..kqqrrrrrrrrRRRk...','.kqrrrrrrRrrrrRRRk..','.kqrrrrrRRrrrrRRRRk.','kqrrrrrrrrrrrrRRRRk.','krrrRrrrrrrrrRRRRRRk','krrrRRrrrrrrRRRRRRRk','kRrrrrrrrrrRRRRRRRRk','kRRrrrrrrRRRRRRRRRk.','.kRRRRRRRRRRRRRRRRk.','..kkkRRRRRRRRRRkkk..','.....kkkkkkkkkk.....'];const BOULDER=spr(BOULDER_ROWS);

// ジャングルの 生き物
const JTREE=sprC(['......kkkk......','....kkGGGGkk....','...kGGgggGGGk...','..kGgglggggGGk..','..kGglllgggGGk..','.kGgggllggggGGk.','.kGggggggggGGGk.','.kGGgglgggggGGk.','kGGgglllggggGGGk','kGGggglggggGGGGk','kGGGgggggggGGGGk','.kGGGGgggGGGGGk.','..kkGGGGGGGGkk..','....kkkkkkkk....','......kttk......','......ktTk......','......ktTk......','.....kttTTk.....','.....kkkkkk.....'],0,{G:'#145a24',g:'#1f7a34',l:'#4ab04a'});
const MONK_R=['...kkkkk....','..kCCCCCk...','.kCssssCCk..','kCskwskwsCk.','kCsssssssCk.','.kCsskkssk..','..kCCCCCk...','.kCCssCCCk..','kCkCssCCkCkk','.k.kCCCCk.kC','...kCk.kCk.C','...kk...kk.k'];
const MONK=[spr(MONK_R),spr(MONK_R,1)];
const HEBI_R=['............','.......kkk..','......kgggk.','.....kgkgwk.','.kk..kggggbb','kggk.kgggk..','kgGgkkggk...','.kgGgggGk...','..kgGgGgk...','...kkkkk....'];
const HEBI=[sprC(HEBI_R,0,{g:'#4ac83a',G:'#2a7a22'}),sprC(HEBI_R,1,{g:'#4ac83a',G:'#2a7a22'})];
const OUMU=[sprC(BIRD_R,0,{a:'#e83a2a',A:'#2a8ae8',o:'#ffd83a',b:'#ffd83a'}),sprC(BIRD_R,1,{a:'#e83a2a',A:'#2a8ae8',o:'#ffd83a',b:'#ffd83a'})];
function drawKuriTree(g,x,y,picked){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 R('#1a1420',5,-2,7,18);R('#7a5430',6,-2,5,18);R('#5a3a1e',8,2,1,12);
 R('#1a1420',-5,-22,27,22);R('#1a1420',-2,-25,21,28);R('#3a7a22',-4,-21,25,20);R('#3a7a22',-1,-24,19,26);R('#4f9a2e',0,-22,12,8);R('#2a5a18',4,-8,14,5);
 if(!picked)for(const[a,b]of[[1,-17],[12,-19],[6,-11],[15,-10],[-1,-8]]){R('#1a1420',a-1,b-1,6,6);R('#c8b040',a,b,4,4);R('#8a5a2e',a+1,b+1,2,2)}}
function drawPalm(g,x,y,picked){
 g.fillStyle='#1a1420';g.fillRect(x+6,y-14,5,30);g.fillStyle='#a87a4a';g.fillRect(x+7,y-14,3,30);g.fillStyle='#7a5430';for(let i=0;i<6;i++)g.fillRect(x+7,y-12+i*5,3,1);
 const L=[[-10,-2],[10,-2],[-8,-8],[8,-8],[0,-10]];
 for(const[dx,dy]of L){g.fillStyle='#1a1420';for(let i=0;i<9;i++)g.fillRect(x+8+Math.round(dx*i/8)-1,y-16+Math.round(dy*i/8+i*i*.05)-1,4,4);}
 for(const[dx,dy]of L){for(let i=0;i<9;i++){g.fillStyle=i%2?'#2a9a2a':'#3ab83a';g.fillRect(x+8+Math.round(dx*i/8),y-16+Math.round(dy*i/8+i*i*.05),3,2)}}
 if(!picked){g.fillStyle='#1a1420';g.fillRect(x+4,y-13,9,7);g.fillStyle='#ffd83a';g.fillRect(x+5,y-12,7,5);g.fillStyle='#e8a820';g.fillRect(x+5,y-9,7,1);g.fillRect(x+8,y-12,1,5)}
}
function drawStall(g,x,y){ // x,y 左上（2x2）
 g.fillStyle='#1a1420';g.fillRect(x+1,y+14,30,16);g.fillStyle='#a86a34';g.fillRect(x+2,y+15,28,14);g.fillStyle='#7a4a24';g.fillRect(x+2,y+20,28,2);
 g.fillStyle='#5a3a1e';g.fillRect(x+3,y+2,2,14);g.fillRect(x+27,y+2,2,14);
 g.fillStyle='#1a1420';g.fillRect(x-1,y-1,34,8);for(let i=0;i<8;i++){g.fillStyle=i%2?'#3ab83a':'#2a9a2a';g.fillRect(x+i*4,y,4,6)}g.fillStyle='#ffd83a';g.fillRect(x+5,y+16,4,3);g.fillStyle='#e05a2a';g.fillRect(x+12,y+16,3,3);g.fillStyle='#c8c8d8';g.fillRect(x+18,y+16,4,3);g.fillStyle='#8ac8f0';g.fillRect(x+24,y+16,3,3);
}

const WANI_R=['.......k.k.k.k..........','....kkkGkGkGkGkkk.......','..kkGGGGGGGGGGGGGkkkkk..','.kGGggggggggggggGGGGwkk.','kGGgggggggggggggggggGGGk','kkkGGgggggggggggggwkwkwk','k..kkGGGGGGGGGGGGkkkkkk.','....kGk..kGk..kGk..kGk..','....kk...kk...kk...kk...'];
const WANI_O=['.......k.k.k.k......kk..','....kkkGkGkGkGkkk..kGGk.','..kkGGGGGGGGGGGGGkkGGwk.','.kGGggggggggggggGGGGkkkk','kGGggggggggggggggggkwbbb','kkkGGgggggggggggggkbbbbb','k..kkGGGGGGGGGGGGGkwkwkk','....kGk..kGk..kGk..kGk..','....kk...kk...kk...kk...'];
const WANI=[sprC(WANI_R,0,{g:'#5aa83a',G:'#2a6a22'}),sprC(WANI_R,1,{g:'#5aa83a',G:'#2a6a22'})],WANIO=[sprC(WANI_O,0,{g:'#5aa83a',G:'#2a6a22'}),sprC(WANI_O,1,{g:'#5aa83a',G:'#2a6a22'})];

const KAERU_R=['............','..kk...kk...','.kwbk.kwbk..','.kggkkkggk..','kggggggggggk','kgGgggggGggk','.kggwwwwggk.','kgkkkkkkkgk.','kk.......kk.'];
const GAMA=[sprC(KAERU_R,0,{g:'#9a8a42',G:'#5a4a1e',w:'#ffd83a',b:'#140c18'}),sprC(KAERU_R,1,{g:'#9a8a42',G:'#5a4a1e',w:'#ffd83a',b:'#140c18'})];
const KAERU=[sprC(KAERU_R,0,{g:'#5ac83a',G:'#2a7a22'}),sprC(KAERU_R,1,{g:'#5ac83a',G:'#2a7a22'})],DOKU=[sprC(KAERU_R,0,{g:'#9a4ac8',G:'#ffd83a'}),sprC(KAERU_R,1,{g:'#9a4ac8',G:'#ffd83a'})];

// 切れる木（明るい 黄みどり＋みきに 切れ目）・こわせる 大岩（茶色＋ひび）
const TREEC=(()=>{const c=sprC(TREE_ROWS,0,{G:'#5aa82a',g:'#a8e04a',l:'#e0f878'}),x=c.getContext('2d');x.fillStyle='#ffb040';x.fillRect(7,15,3,1);x.fillRect(8,16,2,1);return c})();
const JTREEC=TREEC;
const BOULDERC=(()=>{const c=sprC(BOULDER_ROWS,0,{q:'#f0c890',r:'#d09858',R:'#9a6a38'}),x=c.getContext('2d');x.fillStyle='#5a3418';[[8,3],[9,4],[9,5],[10,6],[10,7],[11,8],[6,6],[7,7],[13,5],[14,6]].forEach(([a,b])=>x.fillRect(a,b,1,1));return c})();

// ===== 4〜7章の 生き物 =====
const KANI_R=['..kk........kk..','.kbbk......kbbk.','.kbBk......kBbk.','..kbk.kkkk.kbk..','...kkkbbbbkkk...','..kbbbwkkwbbbk..','.kbbbbbbbbbbbbk.','.kBbbbbbbbbbbBk.','..kBBBBBBBBBBk..','.k.k.k....k.k.k.','k.k.k......k.k.k'];
const BAT_R=['k..............k','kk....k..k....kk','kxk...kxxk...kxk','kxxk.kxxxxk.kxxk','kxxxkxxbbxxkxxxk','.kxxxxxxxxxxxxk.','..kxk.kxxk.kxk..','...k...kk...k...'];
const MAM_R=['......kkkkkkkk......','....kkhhhhhhhhkk....','...khhHhhhhhHhhhk...','..khhhhhhhhhhhhhhk..','.khhhhhhhhhhhhhhhhk.','.khhkwkhhhhhhhhhhhk.','khhhhkkhhhhhhhhhhhhk','kehhhhhhhhhhhhhhhhhk','keehhhhhhhhhhhhhhhhk','k.eehhkhhhhhhhhhhhhk','.k.eekhhhhhhhhhhhhk.','.kh.kkhhhkkkkhhhhhk.','.khk.khhk....khhhk..','.khk.khhk....khhk...','.kkk.kkkk....kkkk...'];
const TOK_R=['..........kkkk....','.........kvvvvk...','........kvvwkvvk..','..kk...kvvvvvvvvk.','.kook.kvvvvvvvvvvk','kook.kvvvvvvvvkkk.','kok.kvvvyyyyvvk...','.k.kvvvvvvvvvvk...','...kvk.kvk.kvk....','...kk..kk..kk.....'];
const WOLF_R=['...........kk.','..........krrk','.k.......krwkr','krk.kkkkkrrrrk','.krkrrrrrrrrk.','..krrrrrrrrk..','..krRrrrrRrk..','..kRk.kk.kRk..','..kk..kk..kk..'];
const KANI=[spr(KANI_R),spr(KANI_R,1)],BAT=[spr(BAT_R),spr(BAT_R,1)],MAM=[sprC(MAM_R,1,{h:'#7a4a28',H:'#5a321a',e:'#fff4d8'}),sprC(MAM_R,0,{h:'#7a4a28',H:'#5a321a',e:'#fff4d8'})],TOK=[spr(TOK_R),spr(TOK_R,1)],WOLF=[spr(WOLF_R),spr(WOLF_R,1)];
const BOV={h:'#1e2a4a',H:'#34486e',c:'#4aa0d8',C:'#2a6aa0',b:'#3a9a3a',B:'#1e6a22'};
const BOY={
 d:[sprC([...HEAD_D,...BODY,...LEG_A],0,BOV),sprC([...HEAD_D,...BODY,...LEG_B],0,BOV)],
 u:[sprC([...HEAD_U,...BODY,...LEG_A],0,BOV),sprC([...HEAD_U,...BODY,...LEG_B],0,BOV)],
 r:[sprC([...SIDE,...SLEG_A],0,BOV),sprC([...SIDE,...SLEG_B],0,BOV)],
 l:[sprC([...SIDE,...SLEG_A],1,BOV),sprC([...SIDE,...SLEG_B],1,BOV)],
};

const BOSS2={kani:{s:KANI,w:48,h:33},okoumori:{s:BAT,w:48,h:24,fly:1},mammoth:{s:MAM,w:60,h:45},tokage:{s:TOK,w:54,h:30}};
const YUKI=[sprC(WOLF_R,0,{r:'#eef2fa',R:'#8a9ab8'}),sprC(WOLF_R,1,{r:'#eef2fa',R:'#8a9ab8'})],HINO=[sprC(BIRD_R,0,{a:'#ec4a1a',A:'#ffb030',b:'#ffe060'}),sprC(BIRD_R,1,{a:'#ec4a1a',A:'#ffb030',b:'#ffe060'})],IWAK=[sprC(KANI_R,0,{b:'#8a8a94',B:'#55555e'}),sprC(KANI_R,1,{b:'#8a8a94',B:'#55555e'})];
const HOTA_R=['..k..k..','...kk...','.kkxxkk.','kwkxxkwk','.kkllkk.','..kllk..','...kk...'],OWL_R=['..kk....kk..','.kxxkkkkxxk.','.kxwkxxkwxk.','.kxkkyykkxk.','..kxxkkxxk..','.kxXxxxxXxk.','kxXXxxxxXXxk','.kxXxxxxXxk.','..kxxxxxxk..','...kykkyk...'];
const HOTA=[spr(HOTA_R),spr(HOTA_R,1)],OWL=[spr(OWL_R),spr(OWL_R,1)];
const SPR2={hotaru:{s:HOTA,w:8,h:7,fly:1,glow:1},fukurou:{s:OWL,w:12,h:10},yukihyou:{s:YUKI,w:18,h:12},hinotori:{s:HINO,w:14,h:13,fly:1},iwagani:{s:IWAK,w:15,h:11},kogani:{s:KANI,w:14,h:10},koumori:{s:BAT,w:16,h:8,fly:1},ookami:{s:WOLF,w:18,h:12},hitokage:{s:TOK,w:16,h:9}};

const VPAL=[{h:'#e0e0e0',H:'#b0b0b0',c:'#8a6a3a',C:'#6a4a22'},{h:'#6a2a1a',H:'#8a3a22',c:'#d84a6a',C:'#a8304a'},{h:'#2a1a0a',H:'#4a2a12',c:'#f0c020',C:'#c09010'},{h:'#1a1a1a',H:'#3a3a3a',c:'#5aa04a',C:'#3a7a2a'},{h:'#4a2a14',H:'#6a3a1a',c:'#7a5ac8',C:'#5a3aa0'},{h:'#3a2a1a',H:'#5a4028',c:'#3a8ac8',C:'#2a6aa0'},{h:'#f0f0f0',H:'#c8c8c8',c:'#c87a3a',C:'#a05a22'}];
const VILL=VPAL.map(o=>({d:[sprC([...HEAD_D,...BODY,...LEG_A],0,o),sprC([...HEAD_D,...BODY,...LEG_B],0,o)],u:[sprC([...HEAD_U,...BODY,...LEG_A],0,o),sprC([...HEAD_U,...BODY,...LEG_B],0,o)],r:[sprC([...SIDE,...SLEG_A],0,o),sprC([...SIDE,...SLEG_B],0,o)],l:[sprC([...SIDE,...SLEG_A],1,o),sprC([...SIDE,...SLEG_B],1,o)]}));
