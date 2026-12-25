/* ===== ドット絵 ===== */
const PAL={k:'#140c18',w:'#ffffff',s:'#f4c69c',S:'#d8966a',h:'#4a2a14',H:'#7a4a28',b:'#ec2a2a',B:'#8a1a1a',c:'#c08850',C:'#8a5a2e',f:'#5a3a1e',m:'#b0403a',
 g:'#46c236',G:'#23861f',l:'#a8f05a',d:'#17601a',t:'#8a5a2e',T:'#5e3a1c',r:'#a0a4b0',R:'#6a6e7e',q:'#d4d8e0',y:'#ffd83a',Y:'#c8a030',o:'#ff7a1a',p:'#ff8aa8',
 n:'#eee4cc',N:'#c8b090',x:'#4a3424',X:'#6e5038',e:'#f4ecd8',a:'#a8643a',A:'#e8c890',u:'#2a72c8',v:'#d84a2a'};
Object.assign(PAL,{O:'#2e2240',P:'#8a78b0',z:'#3fbf86',Z:'#a8f0cf',j:'#d8c070',J:'#9a7a3a',i:'#4f9a3a',I:'#2a6a1a',E:'#e05a4a',U:'#8ac8f4',V:'#5a3a1e',
 1:'#00e5ff',2:'#0a7a9a',3:'#ff4ad8',4:'#1c2a44',5:'#3a4e74',6:'#b8f6ff',7:'#8a4a22',8:'#c8783a',9:'#b8ff5a'});
function spr(rows,flip){
 const w=Math.max(...rows.map(r=>r.length)),h=rows.length,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[x];if(ch==='.'||ch===' ')continue;g.fillStyle=PAL[ch]||'#f0f';g.fillRect(flip?w-1-x:x,y,1,1)}});
 return c;
}

// 四角で 描いて、まわりに ふちを つける 絵（右むき・左むきの 2まい）
function cvs(w,h,fn,flip){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');fn((col,x,y,ww,hh)=>{g.fillStyle=col;g.fillRect(flip?w-x-ww:x,y,ww,hh)},g);
 const im=g.getImageData(0,0,w,h),d=im.data,A=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>200,o=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!A(x,y)&&(A(x-1,y)||A(x+1,y)||A(x,y-1)||A(x,y+1)))o.push([x,y]);g.fillStyle='#140c18';for(const[x,y]of o)g.fillRect(x,y,1,1);return c}
const both=(w,h,fn)=>[cvs(w,h,fn),cvs(w,h,fn,1)];
const HEAD_D=['................','.....kkkkkk.....','....khhhhhhk....','...khhHhhHhhk...','...khhhhhhhhk...','...khsssssshk...','...kssksskssk...','...kssssssssk...','....kssmmssk....'];
const HEAD_U=['................','.....kkkkkk.....','....khhhhhhk....','...khhHhhHhhk...','...khhhhhhhhk...','...khhhhhhhhk...','...khhhHhhhhk...','...kshhhhhhsk...','....kshhhhsk....'];
const BODY=['...kCccwwcccCk..','..kcCccyycccCck.','..kssCcyyccCssk.','...kkCCCCCCCkk..'];
const LEG_A=['....kssk.kssk...','....kffk.kffk...','.....kk...kk....'];
const LEG_B=['...kssk...kssk..','...kffk...kffk..','....kk.....kk...'];
const LEG_C=['.....kssskk.....','.....kfffk......','......kkk.......'];
const SIDE=['................','....kkkkkk......','...khhhhhhk.....','..khhhhHhhhk....','..khhhhhhhhhk...','..khhhsssssk....','..khhsssskssk...','..khsssssssssk..','...khsssssmsk...','....kCccccck....','...kCcccssck....','...kCcccccsk....','...kCCCCCCk.....'];
const SLEG_A=['...kssk.ksk.....','...kffk.kfk.....','....kk...k......'];
const SLEG_B=['.....kssk.......','.....kffk.......','......kk........'];

// そうびで 見た目を かえる
const ARMC={'':{c:'#f0743a',C:'#a84420'},suit1:{c:'#9a5a34',C:'#5a3018',y:'#00e5ff'},suit2:{c:'#ff9a2a',C:'#c85a10',y:'#ffffff'},suit3:{c:'#8a92a8',C:'#4a5068',y:'#ff4a4a'},suit4:{c:'#c8f4ff',C:'#6ab0d8',y:'#ff4ad8'}},FTC={'':'#e8ecf4',sandal:'#d8b060',spike:'#3a9a3a',jetshoes:'#e0503a',heatboots:'#4a8ae0'},TKC={};
function tkFor(arm,ft){const key=(arm||'')+'|'+(ft||'');if(TKC[key])return TKC[key];const o=Object.assign({},ARMC[arm]||ARMC[''],{f:FTC[ft||'']||PAL.f});
 const B=BODY,SD=SIDE;
 return TKC[key]={d:[sprC([...HEAD_D,...B,...LEG_A],0,o),sprC([...HEAD_D,...B,...LEG_B],0,o)],u:[sprC([...HEAD_U,...B,...LEG_A],0,o),sprC([...HEAD_U,...B,...LEG_B],0,o)],r:[sprC([...SD,...SLEG_A],0,o),sprC([...SD,...SLEG_B],0,o)],l:[sprC([...SD,...SLEG_A],1,o),sprC([...SD,...SLEG_B],1,o)]}}
// 色を かえて 描く
function sprC(rows,flip,over){const o={};for(const k in over){o[k]=PAL[k];PAL[k]=over[k]}const c=spr(rows,flip);for(const k in o)PAL[k]=o[k];return c}
const TK=tkFor('','');
const ACCC={starbadge:'#ffd83a',oldnecklace:'#3ac88a',sunstone:'#ff7a1a',pendant:'#f4b8c8',properabadge:'#8a78b0',jetbadge:'#ff5a2a'};
// こわれた ビル（T）：まどと さびた 鉄こつ。町と 大通りの かべに なる
function ruin(v,o){o=o||{};const B=o.B||['#59607a','#6a5a62','#4e6a70','#7a6a5a'][v],D=o.D||['#3e4458','#4a3e46','#364a50','#574a3e'][v],L=o.L||['#7d86a4','#8f7d86','#6f929a','#a08e7a'][v],top=[2,5,0,4][v];
 return cvs(18,30,(R)=>{R(D,1,top+2,16,28-top);R(B,2,top+3,14,26-top);R(L,2,top+3,2,26-top);
  R(B,2+v*2,top,5,4);R(L,2+v*2,top,1,4);if(v%2)R('#a8643a',13,top-1<0?0:top-1,1,5);
  for(let r=0;r<3;r++)for(let c=0;c<2;c++){const lit=(v*3+r*2+c)%7===0;R('#1c2030',5+c*6,top+6+r*6,4,4);R(lit?'#ffd86a':(r+c+v)%3?'#2e4a6a':'#1c2030',5+c*6,top+6+r*6,3,3);if(!lit&&(r+c)%2)R('#7aa8c8',5+c*6,top+6+r*6,1,1)}
  R('#4a9a3a',2,26,4+v,3);R('#6ac04a',3,25,2+v%2,2);R(D,10,27,3,2);R(D,8,top+4,1,5);R(D,9,top+8,1,3)})}
const RUINS=[0,1,2,3].map(v=>ruin(v)),TREE=RUINS[0];
const TREE_ROWS=['......kkkk......','....kkGGGGkk....','...kGGgggGGGk...','..kGgglggggGGk..','..kGglllgggGGk..','.kGgggllggggGGk.','.kGggggggggGGGk.','.kGGgglgggggGGk.','kGGgggllggggGGGk','kGGggglggggGGGGk','kGGGgggggggGGGGk','.kGGGGgggGGGGGk.','..kkGGGGGGGGkk..','....kkkkkkkk....','......kttk......','......ktTk......','......ktTk......','.....kttTTk.....','.....kkkkkk.....'];
const ROCK=spr(['................','.....kkkk.......','...kkrqqrkk.k...','..krrqqrrrrkak..','.krrqqrrRRRrak..','.krrrr5555rRRk..','krrRrr5115rRRRk.','krRRrr5555RRRRk.','.kRRRRRRRRRRRk..','..kkkkkkkkkkk...'].map(r=>r.replace(/k/g,'R')/* 取れない がれきは ふちどりなし */));
// ガラクタの 山（しらべると ぬのや コードが 出る）
const BUSH=spr(['................','......kkk..k....','...kk88r8kkak...','..k788rr55k1k...','.k77b8r5115ukk..','.k7bbyrr55uuU8k.','kr5yyn77bnnuu88k','kR55nnn7bbn77r5k','.kR5R77R55RR7Rk.','..kkkkkkkkkkkk..']);
const otoR=f=>(R)=>{R('#e8a040',1,3,8,6);R('#c87a20',1,7,8,2);R('#fff',2,4,3,2);R('#e84a4a',3,4,1,2);R('#d8e0ec',7,1,4,6);R('#1c2a44',8,2,3,3);R('#00e5ff',9,3,1+f,1);R('#8a92a8',8,0,1,1);R('#2a2e3e',2+f,9,2,2);R('#2a2e3e',7-f,9,2,2);R('#8a92a8',2+f,9,1,1)};
const RAB=[cvs(12,12,otoR(0)),cvs(12,12,otoR(1))],RABL=[cvs(12,12,otoR(0),1),cvs(12,12,otoR(1),1)];
const BIRD_R=['.......kk...','......kBBk..','.....kaaak..','.....ka1aok.','..kkkaaaakoo','.kaAaaaAAk..','kaaAAAAAAk..','.kaaaaAAk...','..kkkkkk....','....kk.k....','....o..o....'];
const BIRD=[0,1].map(f=>sprC(BIRD_R,f,{a:'#aab6cc',A:'#66748e',B:'#e84a4a'}));
const BOAR=both(20,14,R=>{R('#2a2e3e',2,10,12,3);for(let i=0;i<4;i++)R('#8a92a8',3+i*3,11,1,1);R('#f0b020',2,4,10,6);R('#c88410',2,8,10,2);R('#2a3a54',7,1,5,5);R('#ff4a4a',9,3,2,2);R('#8a5a10',3,2,2,3);R('#c8d0dc',13,2,2,9);R('#e8ecf4',15,9,4,2);R('#e8ecf4',15,5,3,1)});
const ICONS={
 stick:spr(['..........kk','.........kak','........kak.','.......kak..','......kak...','..k..kak....','.kak.ak.....','..kkak......','...kak......','..kak.......','.kak........','.kk.........']),
 stone:spr(['............','....kkkk....','..kkqqrrkk..','.kqqrrrrrRk.','.kqrrrrrrRk.','krrrrrrrRRRk','kRrrrrrRRRRk','.kRRRRRRRRk.','..kkkkkkkk..']),
 spear:spr(['..........kk','.........kqk','........kqRk','.......kqRk.','......kaRk..','.....kak....','....kak.....','...kak......','..kak.......','.kak........','kak.........','kk..........']),
};

// 仲間の 女の子（色を かえて 長い かみに）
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
const MONK=[0,1].map(f=>cvs(14,15,R=>{R('#7ad83a',6,0,2,2);R('#8a92a8',6,2,2,1);R('#f4f8ff',2,3,10,7);R('#c4d0e4',2,8,10,2);R('#1c2a44',3,4,8,4);R('#5affd8',4,5,2,2);R('#5affd8',8,5,2,2);R('#5affd8',6,7,2,1);R('#ff9a3a',3,10,8,3);R('#d86a1a',3,12,8,1);R('#c4d0e4',f?0:1,f?8:10,2,2);R('#c4d0e4',f?11:12,f?10:8,2,2);R('#2a2e3e',4,13,2,1);R('#2a2e3e',8,13,2,1)}));
const HEBI_R=['............','.......kkk..','......kgggk.','.....kgkgwk.','.kk..kggggbb','kggk.kgggk..','kgGgkkggk...','.kgGgggGk...','..kgGgGgk...','...kkkkk....'];
const HEBI=[0,1].map(f=>sprC(HEBI_R,f,{g:'#4a5068',G:'#ff9a2a',w:'#ffe04a',b:'#ff4a4a'}));
const OUMU=[0,1].map(f=>sprC(BIRD_R,f,{a:'#3a3450',A:'#1e1a2e',B:'#ff4ad8',o:'#a0a8bc','1':'#ff4a4a'}));
// むかしの たこやき じはんき（ドームに 3つ）
function drawKuriTree(g,x,y,picked){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 R('#140c18',-2,-15,20,31);R('#d83a3a',-1,-14,18,29);R('#a82424',-1,12,18,3);R('#f05a4a',-1,-14,2,26);R('#fff4d8',1,-12,14,6);R('#d83a3a',3,-11,2,2);R('#d83a3a',7,-11,2,2);R('#d83a3a',11,-11,2,2);R('#8a4a22',3,-9,10,2);
 R('#1c2a44',1,-4,10,8);for(let i=0;i<3;i++){R('#c8783a',2+i*3,-3,2,2);R('#c8783a',2+i*3,1,2,2)}R('#ffd83a',13,-3,2,2);R('#8a92a8',13,1,2,3);R('#2a1018',2,7,12,4);
 if(!picked){R('#ffe9a8',4,8,8,3);R('#c8783a',5,8,2,2);R('#c8783a',8,8,2,2);if(Math.floor(T*3)%2)R('#fff6a0',-1,-14,18,1)}else R('#5a6a8a',1,-12,14,6);
 R('#4a9a3a',-3,12,4,4);R('#6ac04a',15,13,4,3)}
// オレンジの 木
function drawPalm(g,x,y,picked){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 R('#140c18',6,2,5,14);R('#8a5a34',7,2,3,13);R('#140c18',1,-14,14,18);R('#140c18',-2,-10,20,12);R('#2a8a3a',2,-13,12,16);R('#2a8a3a',-1,-9,18,10);R('#46b44a',2,-12,8,6);R('#46b44a',0,-7,5,4);R('#1a5e2a',6,-1,9,3);R('#8ae05a',4,-11,3,1);R('#8ae05a',10,-9,2,1);
 if(!picked)for(const[a,b]of[[1,-5],[7,-9],[12,-5],[7,-3]]){R('#8a3a08',a-1,b-1,5,5);R('#ff9a2a',a,b,3,3);R('#ffd88a',a,b,1,1)}}
function drawStall(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)}; // x,y 左上（2x2）
 R('#140c18',1,14,30,16);R('#4a5a80',2,15,28,14);R('#2e3a58',2,20,28,2);R('#00e5ff',4,24,24,1);
 R('#8a92a8',3,2,2,14);R('#8a92a8',27,2,2,14);R('#140c18',-1,-1,34,8);for(let i=0;i<8;i++)R(i%2?'#ff4ad8':'#fff4fa',i*4,0,4,6);
 R('#140c18',7,-7,18,6);R('#1c2a44',8,-6,16,4);R(Math.floor(T*2)%2?'#5affd8':'#2a9a8a',10,-5,12,2);
 R('#ff9a2a',5,16,4,3);R('#e84a4a',12,16,3,3);R('#c8d0dc',18,16,4,3);R('#8ac8f0',24,16,3,3)}

// ===== ボスの 絵 =====
const BULL=both(44,32,(R,g)=>{R('#2a2e3e',3,23,28,8);R('#4a5068',4,24,26,6);for(let i=0;i<5;i++){R('#1c2030',6+i*5,25,3,4);R('#8a92a8',7+i*5,26,1,2)}
  R('#f0b020',3,11,26,13);R('#ffd860',3,11,26,3);R('#b87808',3,21,26,3);for(let i=0;i<4;i++){R('#1c2030',5+i*5,17,3,4);R('#f0b020',6+i*5,17,1,4)}
  R('#8a5a10',5,4,3,8);R('#6a6e7e',5,2,3,3);R('#c88410',18,5,13,14);R('#f0b020',18,5,13,3);R('#1c2a44',21,9,9,5);R('#ff3a3a',23,10,3,3);R('#ff3a3a',28,10,2,3);R('#fff',24,10,1,1);
  R('#e8ecf4',28,1,3,5);R('#e8ecf4',30,-0,3,3);R('#e8ecf4',17,1,3,4);R('#c8d0dc',34,9,4,20);R('#8a92a8',34,24,4,5);R('#e8ecf4',38,26,5,4);R('#e8ecf4',37,10,2,16);R('#6a6e7e',30,17,5,3)});
const gabuF=open=>(R,g)=>{const G='#2e9a4a',D='#1a6a34',L='#7ae06a';R(D,14,26,18,8);R(G,16,24,14,8);R(L,18,25,3,2);R(D,6,29,10,4);R(G,30,29,12,4);R(G,20,16,6,12);R(D,24,16,2,12);R('#8a92a8',19,19,8,2);
  if(open){R('#c83a78',10,0,28,4);R(G,8,0,30,8);R(D,8,0,30,2);R('#ff6ab0',11,6,26,3);R(G,8,15,30,6);R(D,8,19,30,2);R('#ff6ab0',11,13,26,3);R('#5a1038',12,9,24,4);for(let i=0;i<7;i++){R('#fff8e0',11+i*4,8,2,3);R('#fff8e0',13+i*4,12,2,3)}R('#ffe04a',26,2,4,4);R('#140c18',28,3,2,2)}
  else{R(G,8,5,30,14);R(D,8,16,30,3);R(L,11,6,12,2);R('#5a1038',9,12,30,1);for(let i=0;i<7;i++)R('#fff8e0',11+i*4,11+(i%2),2,2);R('#ffe04a',26,7,4,4);R('#140c18',28,8,2,2);R('#ff6ab0',12,8,3,3);R('#ff6ab0',18,6,2,2)}
  R('#ff8ac0',3,20,5,5);R('#ffe04a',5,22,1,1);R('#8a92a8',38,24,3,5)};
const WANI=both(46,36,gabuF(0)),WANIO=both(46,36,gabuF(1));
const GAMA=both(50,40,(R)=>{const P='#8a6ab0',D='#54407a',L='#b89ad8';R('#2a2e3e',4,33,14,6);R('#2a2e3e',31,33,14,6);R('#8a92a8',8,35,4,2);R('#8a92a8',35,35,4,2);
  R(P,3,10,44,24);R(D,3,28,44,6);R(L,5,11,36,3);R('#5a8a3a',4,6,16,5);R('#7a5a3a',9,3,8,4);R('#c8d0dc',18,5,5,6);R('#e8a040',24,7,6,4);
  R('#140c18',9,17,32,12);R('#3a1a4a',11,19,28,8);R('#8a92a8',8,16,34,2);R('#8a92a8',8,28,34,2);for(let i=0;i<7;i++){R('#c8d0dc',10+i*4,18,2,3);R('#c8d0dc',12+i*4,25,2,3)}
  R('#f4f8ff',30,4,10,8);R('#ff3a8a',34,6,5,4);R('#fff',35,6,2,1);R('#f4f8ff',42,9,5,6);R('#ff3a8a',44,11,3,3)});
const KANIB=both(56,42,(R)=>{const Y='#f08a1a',D='#b0560a',L='#ffc05a';for(let i=0;i<3;i++){R('#4a5068',6+i*6,34,3,7);R('#4a5068',35+i*6,34,3,7);R('#8a92a8',5+i*6,39,5,2);R('#8a92a8',34+i*6,39,5,2)}
  R(Y,10,18,36,16);R(D,10,30,36,4);R(L,12,19,32,3);R('#1c2a44',17,22,22,7);R('#ff3a3a',21,24,4,3);R('#ff3a3a',31,24,4,3);R('#ffd83a',20,31,16,2);for(let i=0;i<4;i++)R('#1c2030',21+i*4,31,2,2);
  for(const s of[0,1]){const X=(a,w)=>s?56-a-w:a;R('#8a92a8',X(6,4),8,4,14);R('#6a6e7e',X(6,8),18,8,4);R(Y,X(1,14),3,14,6);R(L,X(2,12),3,12,2);R('#c8d0dc',X(1,4),9,4,8);R('#c8d0dc',X(11,4),9,4,8);R('#e8ecf4',X(3,3),15,3,3);R('#e8ecf4',X(10,3),15,3,3)}
  R('#6a6e7e',26,6,4,12);R('#ffd83a',24,4,8,4);R('#ff3a3a',26,2,4,3)});
const METROB=both(64,30,(R)=>{R('rgba(140,250,255,.55)',0,8,10,3);R('rgba(140,250,255,.55)',0,16,8,3);R('#5a5a8a',6,4,52,20);R('#8a8ac0',6,4,52,4);R('#3a3a64',6,20,52,4);R('#7af0e0',6,14,52,2);
  for(let i=0;i<5;i++){R('#1a1a38',10+i*8,8,6,5);R('#a0fff0',11+i*8,9,2,2);if(i%2)R('#a0fff0',14+i*8,10,1,3)}R('#1a1a38',49,6,10,9);R('#ff4ad8',51,8,3,4);R('#ff4ad8',56,8,3,4);R('#fffbd0',56,17,4,3);R('#fffbd0',49,17,3,3);
  for(let i=0;i<6;i++)R('#e8ecf4',46+i*2,21+(i%2),1,3);for(let i=0;i<4;i++){R('#2a2e3e',9+i*12,24,7,4);R('#ff9a3a',11+i*12,25,3,2)}R('#c8c8f0',30,1,8,3)});
const LIONB=both(66,52,(R)=>{const W='#e4f2fc',B='#8ab8dc',D='#4a7aa8',I='#5af0ff';for(const x of[10,18,38,46]){R(D,x,38,6,12);R(B,x,38,3,12);R('#f4f8ff',x-1,48,9,3)}
  R(B,6,20,40,20);R(W,6,20,40,7);R(D,6,36,40,4);R(I,12,29,20,2);R(I,16,33,10,1);R(D,1,14,3,14);R(B,2,12,4,5);R(I,0,9,6,5);
  R('#3ac8f0',34,2,28,32);R('#a8f4ff',36,0,6,8);R('#a8f4ff',46,0,5,5);R('#a8f4ff',56,2,6,6);R('#a8f4ff',32,12,5,6);R('#a8f4ff',32,24,5,7);R('#a8f4ff',38,33,6,5);
  R(W,42,9,20,18);R(B,42,23,20,4);R('#1c2a44',46,13,6,4);R('#1c2a44',56,13,6,4);R('#ff3a6a',48,14,3,2);R('#ff3a6a',58,14,3,2);R('#1c2a44',55,19,6,3);R('#c8d0dc',50,25,14,5);R('#f4f8ff',52,26,2,6);R('#f4f8ff',60,26,2,6);R(D,44,8,4,3);R(D,56,7,4,3)});
const MOTHERB=both(64,56,(R,g)=>{R('#2a2e4a',6,44,52,11);R('#4a5080',8,45,48,4);for(let i=0;i<8;i++)R(i%2?'#ff4ad8':'#00e5ff',10+i*6,51,3,2);
  R('#5a6090',14,10,36,36);R('#7a82b8',16,8,32,38);R('#3a4070',16,40,32,6);R('#1a1a38',19,12,26,24);R('#5a1a5a',21,14,22,20);R('#ff3a9a',25,17,14,14);R('#ff9ad0',28,19,8,9);R('#fff',30,21,4,5);R('#1a1a38',31,20,2,7);
  for(const s of[0,1]){const X=(a,w)=>s?64-a-w:a;R('#4a5080',X(1,8),16,8,24);R('#7a82b8',X(2,3),17,3,22);R('#00e5ff',X(6,2),20,2,4);R('#00e5ff',X(6,2),28,2,4);R('#8a92a8',X(8,7),24,7,3);R('#c8d0dc',X(18,3),2,3,7);R('#ff4ad8',X(18,3),0,3,3)}
  R('#c8d0dc',28,3,8,6);R('#ffd83a',30,1,4,3);for(let i=0;i<5;i++)R('#7af0e0',22+i*4,37,2,2)});
const PYON=both(14,13,R=>{R('#5ac8a0',2,5,10,5);R('#2e8a6a',2,9,10,2);R('#f4f8ff',2,2,4,4);R('#f4f8ff',8,2,4,4);R('#1c2a44',4,3,2,2);R('#1c2a44',10,3,2,2);R('#8a92a8',1,10,3,2);R('#8a92a8',10,10,3,2);R('#ff9a3a',5,7,5,1)}),KAERU=PYON;
const DOKU=both(14,12,R=>{R('#6a2a9a',2,5,10,6);R('#8a4ac8',3,3,8,7);R('#c88aff',4,4,3,2);R('#6a2a9a',1,9,12,2);R('#fff04a',5,6,2,2);R('#fff04a',9,6,2,2);R('#b070f0',11,2,2,2);R('#b070f0',1,4,1,2)});

// 切れる木（明るい 黄みどり＋みきに 切れ目）・こわせる 大岩（茶色＋ひび）
// 切れる 鉄の 柱（黄色と 黒の しるし つき）
const TREEC=cvs(16,30,R=>{R('#6a3a22',5,2,6,26);R('#a8643a',5,2,2,26);R('#8a4a2a',7,2,2,26);R('#6a3a22',2,1,12,3);R('#c8783a',2,1,12,1);R('#5a3020',3,26,10,3);for(let i=0;i<3;i++){R(i%2?'#1c1820':'#ffd83a',5,14+i*3,6,3)}R('#ffb040',11,8,3,1);R('#ffe08a',13,7,1,3);R('#4a9a3a',2,27,3,2)});
const JTREEC=TREEC;
const BOULDERC=(()=>{const c=sprC(BOULDER_ROWS,0,{q:'#e8c8a0',r:'#b8866a',R:'#7a5a4a'}),x=c.getContext('2d');x.fillStyle='#ffd83a';x.fillRect(4,10,3,1);x.fillRect(5,9,1,3);x.fillStyle='#5a3418';[[8,3],[9,4],[9,5],[10,6],[10,7],[11,8],[6,6],[7,7],[13,5],[14,6]].forEach(([a,b])=>x.fillRect(a,b,1,1));return c})();

// ===== 4〜7章の 生き物 =====
const KANI=both(16,13,R=>{R('#4a90d8',4,5,8,5);R('#2a5a9a',4,9,8,2);R('#8ac8ff',5,5,6,1);R('#1c2a44',5,6,6,2);R('#ff4a4a',6,6,1,2);R('#ff4a4a',9,6,1,2);R('#c8d0dc',1,2,3,4);R('#c8d0dc',12,2,3,4);R('#140c18',2,1,1,3);R('#140c18',13,1,1,3);R('#8a92a8',2,6,2,2);R('#8a92a8',12,6,2,2);R('#4a5068',4,11,2,1);R('#4a5068',10,11,2,1)});
const BAT=both(18,11,R=>{R('#8a92a8',1,2,6,1);R('#8a92a8',11,2,6,1);R('#4a5068',4,3,1,2);R('#4a5068',13,3,1,2);R('#5a4a8a',4,4,10,4);R('#3a2e64',5,7,8,2);R('#ff4a4a',6,5,2,2);R('#ff4a4a',10,5,2,2);R('#e8ecf4',7,9,1,1);R('#e8ecf4',10,9,1,1)});
const TOK=both(18,14,R=>{R('#c8502a',4,4,8,7);R('#8a2e14',4,9,8,3);R('#ffb040',5,4,6,1);R('#1c2030',8,2,6,5);R('#ffe04a',10,4,3,2);R('#8a92a8',12,8,4,2);R('#7af0ff',16,7,1,2);R('#fff',16,9,1,1);R('#6a6e7e',1,4,3,6);R('#2a2e3e',3,12,3,1);R('#2a2e3e',9,12,3,1)});
const WOLF=both(20,14,R=>{R('#d8e4f0',4,5,11,4);R('#8aa4c0',4,8,11,2);R('#d8e4f0',12,2,6,5);R('#8aa4c0',12,1,2,2);R('#ff3a4a',15,3,2,1);R('#4a5a74',17,5,2,2);R('#00e5ff',6,6,5,1);R('#4a5a74',5,10,2,3);R('#4a5a74',12,10,2,3);R('#8aa4c0',1,3,3,2);R('#8aa4c0',3,4,2,2)});
const BOV={h:'#1e2a4a',H:'#34486e',c:'#4aa0d8',C:'#2a6aa0',b:'#3a9a3a',B:'#1e6a22'};
const BOY={
 d:[sprC([...HEAD_D,...BODY,...LEG_A],0,BOV),sprC([...HEAD_D,...BODY,...LEG_B],0,BOV)],
 u:[sprC([...HEAD_U,...BODY,...LEG_A],0,BOV),sprC([...HEAD_U,...BODY,...LEG_B],0,BOV)],
 r:[sprC([...SIDE,...SLEG_A],0,BOV),sprC([...SIDE,...SLEG_B],0,BOV)],
 l:[sprC([...SIDE,...SLEG_A],1,BOV),sprC([...SIDE,...SLEG_B],1,BOV)],
};

const BOSS2={crane:{s:KANIB,w:56,h:42},metrobot:{s:METROB,w:64,h:30,fly:1},lion:{s:LIONB,w:66,h:52},mother:{s:MOTHERB,w:64,h:56}};
const YUKI=both(18,14,R=>{R('#f4f8ff',5,3,8,6);R('#a8d0f0',5,7,8,2);R('#1c2a44',8,4,5,2);R('#5affff',9,4,1,2);R('#5affff',12,4,1,2);R('#e84a4a',4,8,10,1);R('#e84a4a',2,8,3,2);R('#8a92a8',6,10,2,1);R('#8a92a8',11,10,2,1);R('#c8d0dc',4,11,11,1);R('#c8d0dc',14,10,2,1);R('#8a92a8',13,6,3,1)});
const HINO=both(16,14,R=>{R('#e83a1a',4,4,8,5);R('#ff8a3a',4,4,8,2);R('#1c2030',9,5,4,2);R('#ffe04a',11,5,2,2);R('#8a92a8',1,2,14,1);R('#4a5068',7,2,2,2);R('#ffb030',5,9,2,2);R('#ffe04a',5,10,1,2);R('#ffb030',9,9,2,2);R('#8a92a8',12,8,3,1)});
const IWAK=both(18,14,R=>{R('#8a92a8',5,3,8,8);R('#5a6070',5,9,8,3);R('#1c2a44',7,4,6,2);R('#ff9a2a',8,4,1,2);R('#ff9a2a',11,4,1,2);R('#3a6ab0',12,3,4,9);R('#6aa0e8',12,3,1,9);R('#ffd83a',13,6,2,2);R('#2a2e3e',5,12,3,1);R('#2a2e3e',10,12,3,1)});
const HOTA_R=['..k..k..','...kk...','.kkxxkk.','kwkxxkwk','.kkllkk.','..kllk..','...kk...'],OWL_R=['..kk....kk..','.kxxkkkkxxk.','.kxwkxxkwxk.','.kxkkyykkxk.','..kxxkkxxk..','.kxXxxxxXxk.','kxXXxxxxXXxk','.kxXxxxxXxk.','..kxxxxxxk..','...kykkyk...'];
const HOTA=[spr(HOTA_R),spr(HOTA_R,1)],OWL=[0,1].map(f=>sprC(OWL_R,f,{x:'#6a7490',X:'#3e465c',w:'#00e5ff',y:'#ffb030'}));
const SPR2={hikarimushi:{s:HOTA,w:8,h:7,fly:1,glow:1},owl:{s:OWL,w:12,h:10},skate:{s:YUKI,w:18,h:14},firedrone:{s:HINO,w:16,h:14,fly:1},tate:{s:IWAK,w:18,h:14},hasami:{s:KANI,w:16,h:13},batdrone:{s:BAT,w:18,h:11,fly:1},inu:{s:WOLF,w:20,h:14},welder:{s:TOK,w:18,h:14}};

const VPAL=[{h:'#e0e0e0',H:'#b0b0b0',c:'#8a6a3a',C:'#6a4a22'},{h:'#6a2a1a',H:'#8a3a22',c:'#d84a6a',C:'#a8304a'},{h:'#2a1a0a',H:'#4a2a12',c:'#f0c020',C:'#c09010'},{h:'#1a1a1a',H:'#3a3a3a',c:'#5aa04a',C:'#3a7a2a'},{h:'#4a2a14',H:'#6a3a1a',c:'#7a5ac8',C:'#5a3aa0'},{h:'#3a2a1a',H:'#5a4028',c:'#3a8ac8',C:'#2a6aa0'},{h:'#f0f0f0',H:'#c8c8c8',c:'#c87a3a',C:'#a05a22'}];
const VILL=VPAL.map(o=>({d:[sprC([...HEAD_D,...BODY,...LEG_A],0,o),sprC([...HEAD_D,...BODY,...LEG_B],0,o)],u:[sprC([...HEAD_U,...BODY,...LEG_A],0,o),sprC([...HEAD_U,...BODY,...LEG_B],0,o)],r:[sprC([...SIDE,...SLEG_A],0,o),sprC([...SIDE,...SLEG_B],0,o)],l:[sprC([...SIDE,...SLEG_A],1,o),sprC([...SIDE,...SLEG_B],1,o)]}));

/* ===== 2の 仲間・ひろばの 人 ===== */
const set4=(w,h,D,U,R)=>({d:[cvs(w,h,r=>D(r,0)),cvs(w,h,r=>D(r,1))],u:[cvs(w,h,r=>U(r,0)),cvs(w,h,r=>U(r,1))],r:[cvs(w,h,r=>R(r,0)),cvs(w,h,r=>R(r,1))],l:[cvs(w,h,r=>R(r,0),1),cvs(w,h,r=>R(r,1),1)]});
// ピコ：まるい 小さな ロボット
const PICO=set4(14,16,(R,f)=>{R('#f4f8ff',3,3,8,1);R('#f4f8ff',2,4,10,6);R('#c4d2e8',2,8,10,2);R('#1c2a44',3,5,8,3);R('#5affd8',4,5+f%1,2,2);R('#5affd8',8,5,2,2);R('#ff8ab0',3,8,1,1);R('#ff8ab0',10,8,1,1);R('#e8eef8',4,10,6,3);R('#ff6a9a',6,11,2,1);R('#8a92a8',4+f,13,2,2);R('#8a92a8',8-f,13,2,2);R('#8a92a8',7,1,1,2);R('#ffd83a',6,0,2,1)},
 (R,f)=>{R('#f4f8ff',3,3,8,1);R('#f4f8ff',2,4,10,6);R('#c4d2e8',2,8,10,2);R('#8a92a8',5,5,4,2);R('#e8eef8',4,10,6,3);R('#8a92a8',4+f,13,2,2);R('#8a92a8',8-f,13,2,2);R('#8a92a8',7,1,1,2);R('#ffd83a',6,0,2,1)},
 (R,f)=>{R('#f4f8ff',3,3,8,1);R('#f4f8ff',2,4,10,6);R('#c4d2e8',2,8,10,2);R('#1c2a44',7,5,5,3);R('#5affd8',9,5,2,2);R('#ff8ab0',9,8,1,1);R('#e8eef8',4,10,6,3);R('#8a92a8',4+f*2,13,2,2);R('#8a92a8',8-f*2,13,2,2);R('#8a92a8',6,1,1,2);R('#ffd83a',5,0,2,1)});
const PICOZ=cvs(14,16,R=>{R('#a8b0c0',3,5,8,1);R('#a8b0c0',2,6,10,6);R('#7a8498',2,10,10,2);R('#1c2030',3,7,8,3);R('#4a5a74',4,8,2,1);R('#4a5a74',8,8,2,1);R('#98a2b4',4,12,6,3);R('#6a7288',7,3,1,2)});
// ロロ：はいたつロボ（オレンジの はこを せおう）
const RORO_S=set4(18,18,(R,f)=>{R('#c87a20',2,2,14,5);R('#ffb84a',3,2,12,2);R('#fff',8,2,2,5);R('#ff9a3a',3,6,12,8);R('#d8701a',3,11,12,3);R('#fff4d8',5,7,8,4);R('#1c2030',6,8,2,2);R('#1c2030',10,8,2,2);R('#ff6a6a',8,10,2,1);R('#2a2e3e',3+f,14,4,3);R('#2a2e3e',11-f,14,4,3);R('#8a92a8',4+f,15,2,1);R('#8a92a8',12-f,15,2,1)},
 (R,f)=>{R('#e8a040',2,1,14,11);R('#ffc86a',2,1,14,2);R('#fff',8,1,2,11);R('#c87a20',2,10,14,2);R('#d8701a',3,12,12,2);R('#2a2e3e',3+f,14,4,3);R('#2a2e3e',11-f,14,4,3)},
 (R,f)=>{R('#e8a040',1,1,8,10);R('#ffc86a',1,1,8,2);R('#fff',1,5,8,1);R('#ff9a3a',7,5,9,9);R('#d8701a',7,11,9,3);R('#fff4d8',11,7,5,4);R('#1c2030',13,8,2,2);R('#2a2e3e',4+f,14,4,3);R('#2a2e3e',11-f,14,4,3);R('#8a92a8',5+f,15,2,1);R('#8a92a8',12-f,15,2,1)});
// ガド：大きな たてロボ
const GADS=set4(24,24,(R,f)=>{R('#6a7694',5,3,14,9);R('#8a98ba',5,3,14,2);R('#1c2a44',7,6,10,3);R('#ffd06a',8,6,2,2);R('#ffd06a',14,6,2,2);R('#4a5674',4,12,16,8);R('#6a7694',5,12,14,3);R('#3a6ab0',1,10,5,11);R('#6aa0e8',1,10,2,11);R('#ffd83a',3,14,2,2);R('#8a98ba',19,12,3,6);R('#2a2e3e',6+f,20,4,3);R('#2a2e3e',14-f,20,4,3);R('#ff9a9a',11,15,2,2)},
 (R,f)=>{R('#6a7694',5,3,14,9);R('#8a98ba',5,3,14,2);R('#4a5674',4,12,16,8);R('#3e4660',7,13,10,5);R('#5affd8',11,15,2,1);R('#3a6ab0',18,10,5,11);R('#8a98ba',2,12,3,6);R('#2a2e3e',6+f,20,4,3);R('#2a2e3e',14-f,20,4,3)},
 (R,f)=>{R('#6a7694',5,3,12,9);R('#8a98ba',5,3,12,2);R('#1c2a44',11,6,7,3);R('#ffd06a',14,6,2,2);R('#4a5674',5,12,12,8);R('#6a7694',6,12,10,3);R('#3a6ab0',17,9,5,12);R('#6aa0e8',17,9,2,12);R('#ffd83a',19,14,2,2);R('#2a2e3e',5+f*2,20,4,3);R('#2a2e3e',12-f*2,20,4,3)});
const mk4=(o,dec)=>{const H=[...HEAD_D],hd=hair(H,5,11),hu=hair([...HEAD_U],5,11),A=(rows,m)=>{const c=sprC(rows,m,o);if(dec){const g=c.getContext('2d');dec(g,m,rows)}return c};
 return{d:[A([...hd,...BODY,...LEG_A],0),A([...hd,...BODY,...LEG_B],0)],u:[A([...hu,...BODY,...LEG_A],0),A([...hu,...BODY,...LEG_B],0)],r:[A([...SIDE,...SLEG_A],0),A([...SIDE,...SLEG_B],0)],l:[A([...SIDE,...SLEG_A],1),A([...SIDE,...SLEG_B],1)]}};
// ミオ：オレンジの かみ、黄色い ヘルメット／ハナ：みどりの 服、花の かざり
const MIOS=mk4({c:'#3a7ad8',C:'#2a549a',h:'#c8602a',H:'#e88a4a',b:'#8a5a2a',B:'#5a3a1a'},g=>{g.fillStyle='#ffd83a';g.fillRect(4,0,8,1);g.fillRect(3,1,10,3);g.fillStyle='#c89a1a';g.fillRect(3,4,10,1);g.fillStyle='#fff';g.fillRect(5,1,2,1)});
const HANAS=mk4({c:'#5ac86a',C:'#2e8a44',h:'#5a3a6a',H:'#8a5aa0',b:'#a86a4a',B:'#7a4a2a'},g=>{g.fillStyle='#ff8ad0';g.fillRect(10,1,3,3);g.fillStyle='#ffd83a';g.fillRect(11,2,1,1)});
// はかせ（おじいちゃん）
const OJIS=mk4({c:'#f4f4fa',C:'#b8bccb',h:'#e8e8f0',H:'#ffffff',b:'#6a5a8a',B:'#4a3a6a'},(g,m,r)=>{});
