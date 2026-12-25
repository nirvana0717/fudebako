/* ===== ゆかや 地面の 絵 ===== */
// 文明が どれだけ もどったか（0〜7）。町の まどや ネオンが ふえていく
const civ=()=>typeof S!=='undefined'&&S&&S.boss?Object.values(S.boss).filter(Boolean).length:0;
const RUINL={};function ruinFor(tx,ty){const n=CUR==='machi'?Math.min(7,civ()):0,v=Math.floor(hsh(tx*3,ty*5)*4),k=n+'/'+v;if(!n)return RUINS[v];if(RUINL[k])return RUINL[k];
 const s=RUINS[v],c=document.createElement('canvas');c.width=s.width;c.height=s.height;const g=c.getContext('2d');g.drawImage(s,0,0);const top=[2,5,0,4][v],C=['#ffe08a','#7af0ff','#ffe08a','#ff9ad8'];
 for(let r=0;r<3;r++)for(let q=0;q<2;q++)if(hsh(v*7+r*3,q*5+1)<n/7){g.fillStyle=C[(r+q+v)%4];g.fillRect(5+q*6,top+6+r*6,3,3)}
 if(n>=4&&v===2){g.fillStyle='#ff4ad8';g.fillRect(14,8,2,9);g.fillStyle='#ffd0f4';g.fillRect(14,9,1,2);g.fillRect(14,13,1,2)}
 if(n>=6&&v===0){g.fillStyle='#00e5ff';g.fillRect(3,1,12,1)}return RUINL[k]=c}
// ゴミの 山・コンテナ・サーバー（場所ごとの「かべ」）
const JUNKP=[0,1,2].map(v=>cvs(20,22,R=>{const C=[['#7a5a4a','#a8785a','#4a6a5a'],['#5a5a72','#8a8aa8','#a85a4a'],['#6a6248','#a09468','#5a6a9a']][v];R(C[0],3,12,14,9);R(C[0],5,7,10,8);R(C[1],6,8,5,4);R(C[2],10,11,6,4);R(C[1],4,15,5,4);R('#2a2e3e',12,16,4,4);R('#8a92a8',13,17,2,2);R('#c8d0dc',7,5,3,4);R('#e8a040',v?12:5,v?6:12,3,3);R('#4a9a3a',2,19,5,2);if(v===1){R('#c84a4a',9,2,2,6);R('#c84a4a',7,2,6,1)}}));
const CONT=['#d8503a','#3a7ad0','#e8a82a','#3aa06a'].map(c=>cvs(18,22,R=>{R(c,0,1,18,20);R('rgba(255,255,255,1)',0,1,18,1);R('#1c2030',0,20,18,1);for(let i=0;i<5;i++)R('#1c203055',2+i*3,4,1,14);for(let i=0;i<5;i++){R('#00000030',3+i*3,4,1,14)}R(c,0,2,18,2);R('#8a4a22',3,14,2,4);R('#8a4a22',13,5,2,3)}));
const SERV=[0,1,2].map(v=>cvs(18,28,R=>{R('#3a4a6a',2,2,14,25);R('#5a6e96',2,2,14,2);R('#26324a',3,5,12,20);for(let i=0;i<5;i++){R('#4a5a7a',4,6+i*4,10,2);R(['#5affd8','#ff5a7a','#ffd84a'][(i+v)%3],5+((i*3+v)%4)*2,6+i*4,1,1)}R('#e8f6ff',1,1,16,3);R('#e8f6ff',2,4,2,3+v);R('#c8e8fa',13,4,2,5-v);R('#e8f6ff',1,24,6,3)}));
const wallSpr=(tx,ty)=>CUR==='dome'?JTREE:CUR==='dump'?JUNKP[Math.floor(hsh(tx,ty*3)*3)]:CUR==='minato'?CONT[Math.floor(hsh(Math.floor(tx/3)*5,ty*3)*4)]:CUR==='reitou'?SERV[Math.floor(hsh(tx*7,ty)*3)]:ruinFor(tx,ty);
const nb4=[[0,-1],[0,1],[-1,0],[1,0]],tAt=(x,y)=>MAP[y]&&MAP[y][x];
function edge(g,x,y,dx,dy,w,c){g.fillStyle=c;if(dx)g.fillRect(dx>0?x+TS-w:x,y,w,TS);else g.fillRect(x,dy>0?y+TS-w:y,TS,w)}
// ふつうの 地面：町は コンクリート、ドームは 草、ゴミすて場は 土
function grass(g,x,y,tx,ty){
 if(CUR==='dome'){g.fillStyle=(tx+ty)%2?'#4eb84a':'#48b046';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*7+i,ty*13+i);const px=x+Math.floor(h*14),py=y+Math.floor(hsh(ty+i,tx-i)*14);g.fillStyle=h>.5?'#2e8a34':'#8ae86a';g.fillRect(px,py,1,2);g.fillRect(px+1,py+1,1,1)}return}
 if(CUR==='dump'){g.fillStyle=(tx+ty)%2?'#6e6656':'#696250';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*7+i,ty*13+i);g.fillStyle=h>.6?'#8a8068':h>.25?'#565040':'#7a8a9a';g.fillRect(x+Math.floor(h*14),y+Math.floor(hsh(ty+i,tx-i)*14),2,1)}return}
 g.fillStyle=(tx+ty)%2?'#8e96a2':'#8a929e';g.fillRect(x,y,TS,TS);const n=civ();
 if(tx%3===0){g.fillStyle='#7c8490';g.fillRect(x,y,1,TS)}if(ty%3===0){g.fillStyle='#7c8490';g.fillRect(x,y,TS,1)}
 const h=hsh(tx*7,ty*13);if(h<.3-(CUR==='machi'?n*.02:0)){g.fillStyle='#646c78';let a=x+3+Math.floor(h*20),b=y+2;for(let i=0;i<6;i++){g.fillRect(a,b,1,2);a+=hsh(tx+i,ty)<.5?1:-1;b+=2}}
 if(h>.72){const px=x+Math.floor(hsh(ty,tx)*11),py=y+Math.floor(hsh(tx,ty*3)*11);g.fillStyle='#4a9a3e';g.fillRect(px,py+1,4,2);g.fillStyle='#74c85a';g.fillRect(px+1,py,1,3);g.fillRect(px+3,py,1,2)}
 if(h>.5&&h<.6){g.fillStyle='#a4acb8';g.fillRect(x+5,y+9,4,1)}
}
const plateau=grass;
function water(g,x,y,tx,ty,deep){
 if(CUR==='dump'){g.fillStyle=(tx+ty)%2?'#4a3468':'#463262';g.fillRect(x,y,TS,TS);for(let i=0;i<3;i++){const h=hsh(tx*3+i,ty*7);g.fillStyle=['#7a4aa8','#3a8a9a','#a85a9a'][i];g.fillRect(x+Math.floor(h*11),y+Math.floor(hsh(ty+i,tx)*14),4,1)}const ph=(T*.9+hsh(tx,ty)*7)%7;if(ph<1.2){const r=Math.floor(ph*2);g.fillStyle='#c08aff';g.fillRect(x+6-r,y+7-r,2+r*2,1);g.fillRect(x+6-r,y+8+r,2+r*2,1)}
  nb4.forEach(([dx,dy])=>{const n=tAt(tx+dx,ty+dy);if(n&&n!=='L')edge(g,x,y,dx,dy,2,'#2e2440')});return}
 const cl=civ()>=6;g.fillStyle=deep?(cl?'#1a86c8':'#2a6a94'):(cl?'#2aa4e0':'#3a88b0');g.fillRect(x,y,TS,TS);
 const fl=deep?T*.6:T*3;
 for(let i=0;i<3;i++){const px=x+Math.floor(hsh(tx+i,ty)*12),py=y+Math.floor(((hsh(ty,tx+i)*16)+(deep?0:fl*4))%16);const ph=(T*1.5+hsh(tx,ty+i)*6)%6;if(ph<3.5){g.fillStyle=deep?'#7ac0e0':'#c4ecff';g.fillRect(px,py,3,1)}}
 // しずんだ ビルの まど
 if(deep&&CUR!=='dome'&&hsh(tx*3+1,ty*5)<.12){g.fillStyle='rgba(20,40,70,.35)';g.fillRect(x+2,y+2,11,12);g.fillStyle='rgba(160,220,255,.25)';g.fillRect(x+4,y+4,3,3);g.fillRect(x+9,y+4,3,3);g.fillRect(x+4,y+9,3,3)}
 nb4.forEach(([dx,dy])=>{const n=tAt(tx+dx,ty+dy);if(n&&!'WLFb'.includes(n)){edge(g,x,y,dx,dy,3,'#c4cad4');edge(g,x,y,dx,dy,1,'#6a7280');if((Math.floor(T*2)+tx+ty)%3===0){g.fillStyle='#fff';if(dx)g.fillRect(dx>0?x+TS-4:x+3,y+Math.floor(hsh(tx,ty)*14),1,2);else g.fillRect(x+Math.floor(hsh(ty,tx)*14),dy>0?y+TS-4:y+3,2,1)}}});
}
function floorMetal(g,x,y,tx,ty,a,b,ln,dot){g.fillStyle=(tx+ty)%2?a:b;g.fillRect(x,y,TS,TS);g.fillStyle=ln;if(tx%2===0)g.fillRect(x,y,1,TS);if(ty%2===0)g.fillRect(x,y,TS,1);g.fillStyle=dot;if(tx%2===0&&ty%2===0){g.fillRect(x+2,y+2,1,1);g.fillRect(x+13,y+13,1,1)}if(hsh(tx*5,ty*7)>.8)g.fillRect(x+4+Math.floor(hsh(ty,tx)*6),y+7,4,1)}
function baseTile(g,c,x,y,tx,ty){
 if(c==='n'){floorMetal(g,x,y,tx,ty,'#dce8f2','#d2e0ec','#b4c8da','#ffffff');for(let i=0;i<2;i++){const h=hsh(tx*5+i,ty*3);g.fillStyle='#ffffff';g.fillRect(x+Math.floor(h*13),y+Math.floor(hsh(ty+i,tx)*14),3,1)}return 1}
 if(c==='i'){g.fillStyle='#8cd4f4';g.fillRect(x,y,TS,TS);g.fillStyle='#c8f0ff';g.fillRect(x+2+((tx*3)%8),y+3,5,1);g.fillRect(x+3+((tx*3)%8),y+4,3,1);g.fillRect(x+6,y+9+((ty*5)%4),4,1);nb4.forEach(([dx,dy])=>{const n=tAt(tx+dx,ty+dy);if(n&&n!=='i'&&n!=='R')edge(g,x,y,dx,dy,1,'#ffffff')});return 1}
 if(c==='a'){floorMetal(g,x,y,tx,ty,'#4e4a68','#494562','#35314c','#7a76a0');return 1}
 if(c==='k'){g.fillStyle='#c81a78';g.fillRect(x,y,TS,TS);for(let i=0;i<3;i++){const ph=(T*.9+hsh(tx+i,ty))%1;g.fillStyle=i%2?'#ffd0f0':'#ff5ab8';g.fillRect(x+Math.floor(ph*14),y+Math.floor(hsh(tx,ty+i)*13),5,2)}nb4.forEach(([dx,dy])=>{const n=tAt(tx+dx,ty+dy);if(n&&n!=='k'){edge(g,x,y,dx,dy,2,'#2a2440');edge(g,x,y,dx,dy,1,'#8a92a8')}});return 1}
 if(c==='~'){baseTile(g,'d',x,y,tx,ty);const Y=(a,b)=>tAt(a,b)==='~',l=Y(tx-1,ty)?0:3,r=Y(tx+1,ty)?0:3,u=Y(tx,ty-1)?0:3,d=Y(tx,ty+1)?0:3;g.fillStyle='#1c3a52';g.fillRect(x+l,y+u,TS-l-r,TS-u-d);g.fillStyle='#285a78';g.fillRect(x+l+(l?1:0),y+u+(u?1:0),TS-l-r-(l?1:0)-(r?1:0),TS-u-d-(u?1:0)-(d?1:0));g.fillStyle='#7ab8d8';if(hsh(tx,ty)>.4)g.fillRect(x+4+Math.floor(hsh(tx,ty)*6),y+6,3,1);return 1}
 if(c==='d'){floorMetal(g,x,y,tx,ty,'#5c6274','#565c6e','#454a5a','#868ea4');return 1}
 if(c==='p'){floorMetal(g,x,y,tx,ty,'#a8aeb8','#a2a8b2','#8a909c','#c8ced8');if(hsh(tx*9,ty*5)<.08){g.fillStyle='#8a4a22';g.fillRect(x+5,y+6,5,3)}return 1}
 return 0}
function drawDoor(g,x,y){g.fillStyle='#140c18';g.fillRect(x-1,y-5,TS+2,TS+5);g.fillStyle='#8a92a8';g.fillRect(x,y-4,TS,TS+4);g.fillStyle='#1c2030';g.fillRect(x+2,y-1,12,TS+1);g.fillStyle='#0a0c14';g.fillRect(x+3,y,10,TS);const on=Math.floor(T*2)%2;g.fillStyle='#ffd83a';for(let i=0;i<4;i++)g.fillRect(x+1+i*4,y-3,2,1);g.fillStyle=on?'#5affd8':'#2a8a78';g.fillRect(x+7,y-2,2,1)}
function drawTile(g,tx,ty,x,y){
 const c=MAP[ty][tx],V=CUR==='machi';const bs=MAPS[CUR].base;
 if(bs&&'nika'.includes(c)){baseTile(g,c,x,y,tx,ty);return}
 if(bs&&'TRN'.includes(c)){baseTile(g,bs,x,y,tx,ty);return}
 if(bs&&c==='E'){baseTile(g,bs,x,y,tx,ty);const L=tAt(tx-1,ty)==='E',Rr=tAt(tx+1,ty)==='E';g.fillStyle='#8a92a8';g.fillRect(x-(L?0:3),y-6,TS+(L?0:3)+(Rr?0:3),TS+6);g.fillStyle='#0a0c14';g.fillRect(x+(L?0:1),y-1,TS-(L?0:1)-(Rr?0:1),TS+1);g.fillStyle='#ffd83a';for(let i=0;i<4;i++)g.fillRect(x+i*4,y-5,2,2);if(L&&Rr){g.fillStyle=Math.floor(T*2)%2?'#00e5ff':'#0a7a9a';g.fillRect(x+2,y-3,12,1)}g.fillStyle='#4a5068';for(let i=0;i<3;i++)g.fillRect(x+(L?0:1),y+4+i*4,TS-(L?0:1)-(Rr?0:1),1);return}
 if(c==='~'){baseTile(g,'~',x,y,tx,ty);return}
 if(c==='W'){water(g,x,y,tx,ty,0);return}
 if(c==='L'){water(g,x,y,tx,ty,1);if(highWave()){const ph=T*3+tx*.6-ty*1.3,k=(Math.sin(ph)+1)/2;g.fillStyle=`rgba(255,255,255,${.25+k*.55})`;const yy=y+Math.round(4+Math.sin(ph)*5);g.fillRect(x,yy,TS,2+Math.round(k*3));if(k>.7){g.fillStyle='#fff';g.fillRect(x+((tx*5)%10),yy-2,4,2)}g.fillStyle='rgba(20,40,80,.18)';g.fillRect(x,y,TS,TS)}return}
 if(c==='b'){water(g,x,y,tx,ty,0);g.fillStyle='#140c18';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){g.fillStyle=i%2?'#7a8298':'#8e96ac';g.fillRect(x,y+i*4,TS,3)}g.fillStyle='#ffd83a';g.fillRect(x+1,y,1,TS);g.fillRect(x+14,y,1,TS);g.fillStyle='#4a5068';g.fillRect(x+7,y+1,1,2);g.fillRect(x+7,y+9,1,2);return}
 if(c==='C'||c==='s'||c==='F'){
  const top=tAt(tx,ty-1)!==undefined&&!'CsFE'.includes(tAt(tx,ty-1));
  g.fillStyle='#6a7288';g.fillRect(x,y,TS,TS);g.fillStyle='#7e88a0';g.fillRect(x,y,TS,2);g.fillStyle='#525a70';g.fillRect(x,y+TS-1,TS,1);if(tx%2)g.fillRect(x,y,1,TS);
  g.fillStyle='#9aa4bc';g.fillRect(x+3,y+4,1,1);g.fillRect(x+12,y+4,1,1);if(hsh(tx*3,ty*7)<.25){g.fillStyle='#8a4a2a';g.fillRect(x+5,y+7,3,5);g.fillRect(x+6,y+12,1,3)}
  if(top){g.fillStyle='#4a9a3a';g.fillRect(x,y,TS,2);for(let i=0;i<TS;i+=3)g.fillRect(x+i,y+2,2,1+Math.floor(hsh(tx*16+i,ty)*3))}
  return}
 grass(g,x,y,tx,ty);
 if(c==='u'){g.fillStyle=(tx+ty)%2?'#3e3850':'#3a344a';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*3+i,ty*7);g.fillStyle=h>.6?'#5a4a78':h>.3?'#2a2638':'#3a6a7a';g.fillRect(x+Math.floor(h*13),y+Math.floor(hsh(ty+i,tx)*14),3,1)}
  const ph=(T*.8+hsh(tx,ty)*7)%7;if(ph<1){const bx=x+4+Math.floor(hsh(tx,ty*3)*8),by=y+5+Math.floor(hsh(ty,tx*3)*6),r=ph<.6?1:2;g.fillStyle='#8a6ab8';g.fillRect(bx-r,by-r,r*2,r*2);g.fillStyle='#3a344a';if(r>1)g.fillRect(bx-1,by-1,2,2)}
  nb4.forEach(([dx,dy])=>{const n=tAt(tx+dx,ty+dy);if(n&&n!=='u'&&n!=='L')edge(g,x,y,dx,dy,1,'#8a7a5a')})}
 if(c==='q'){for(let i=0;i<4;i++){const px=x+1+i*4+Math.floor(hsh(tx+i,ty)*2),hh=8+Math.floor(hsh(tx,ty+i)*5);g.fillStyle='#1c2030';g.fillRect(px,y+TS-hh,3,hh);g.fillStyle='#5a6888';g.fillRect(px,y+TS-hh+1,1,hh-1);g.fillStyle='#0a0c14';g.fillRect(px,y+TS-hh,2,1)}}
 if(c==='p')baseTile(g,'p',x,y,tx,ty);
 if(c==='='){// 道：アスファルトと 白い 線
  const Hh=tAt(tx-1,ty)==='='||tAt(tx+1,ty)==='=',Vv=tAt(tx,ty-1)==='='||tAt(tx,ty+1)==='=',dm=CUR==='dome';g.fillStyle=dm?((tx+ty)%2?'#c8ccd4':'#bec2cc'):(tx+ty)%2?'#575c6a':'#535866';g.fillRect(x,y,TS,TS);for(let i=0;i<5;i++){const h=hsh(tx*3+i,ty*5);g.fillStyle=dm?(h>.5?'#a4a8b4':'#dfe2e8'):h>.5?'#454a58':'#6a707e';g.fillRect(x+Math.floor(h*15),y+Math.floor(hsh(ty+i,tx)*15),1,1)}
  if(!dm&&(CUR==='machi'||CUR==='odori')){const l=tAt(tx-1,ty)==='=',r=tAt(tx+1,ty)==='=',l2=tAt(tx-2,ty)==='=';g.fillStyle='#e8e4c8';
   if(Vv&&tx===16&&ty%2===0&&hsh(tx,ty)>.12)g.fillRect(x+TS-1,y+3,2,9);else if(Hh&&!(tx>14&&tx<19)&&(ty===8||ty===12||ty===29)&&tx%2===0&&hsh(tx,ty)>.12)g.fillRect(x+3,ty===8?y:y+7,9,2)}
  if(hsh(tx*9,ty*7)<.06){g.fillStyle='#4a9a3e';g.fillRect(x+4,y+8,5,2);g.fillStyle='#74c85a';g.fillRect(x+6,y+6,1,3)}}
 if(c==='f'||c==='g'){for(let i=0;i<3;i++){const px=x+3+i*4,py=y+4+(i%2)*5;g.fillStyle='#2e8a34';g.fillRect(px,py+2,1,3);g.fillRect(px+1,py+3,1,1);g.fillStyle=['#ff8aa8','#ffd83a','#7ae0ff'][(i+tx)%3];g.fillRect(px,py,2,2)}}
 if(c==='j'){const big=IEM.big;g.fillStyle='#d8b890';g.fillRect(x,y,TS,TS);for(let i=0;i<2;i++){g.fillStyle='#c09c70';g.fillRect(x,y+i*8+7,TS,1);g.fillStyle='#b48e62';g.fillRect(x+((tx*7+i*5)%12)+2,y+i*8,1,7)}return}
 if(c==='J'){const top=ty<2;g.fillStyle=top?'#5a6888':'#2e3850';g.fillRect(x,y,TS,TS);if(top){g.fillStyle='#6e7ea2';g.fillRect(x,y,TS,1);if(tx%2){g.fillStyle='#4a5674';g.fillRect(x,y,1,TS)}if(ty===1){g.fillStyle='#00a8c8';g.fillRect(x,y+TS-4,TS,1);g.fillStyle='#2e3850';g.fillRect(x,y+TS-3,TS,3)}if(ty===0&&(IEM.big?[3,8,13,18]:[3,12]).includes(tx)){g.fillStyle='#1c2030';g.fillRect(x+1,y+3,14,11);g.fillStyle=isNight()?'#141c48':'#8ad4f8';g.fillRect(x+2,y+4,12,9);g.fillStyle=isNight()?(civ()>2?'#ffd86a':'#3a4a7a'):'#5a6888';g.fillRect(x+3,y+8,3,5);g.fillRect(x+8,y+7,4,6);g.fillStyle='#d8f4ff';g.fillRect(x+3,y+5,3,1)}}else{g.fillStyle='#1c2438';g.fillRect(x,y,TS,2)}return}
 if(c==='d'||c==='H'){baseTile(g,'d',x,y,tx,ty);return}
 if(c==='Z'){g.fillStyle='#2e3446';g.fillRect(x,y,TS,TS);g.fillStyle='#3e465c';g.fillRect(x+1,y+1,TS-2,TS-5);g.fillStyle='#545e78';g.fillRect(x+1,y+1,TS-2,1);g.fillStyle='#1c2030';g.fillRect(x,y+TS-3,TS,3);g.fillStyle='#6a7694';g.fillRect(x+3,y+3,1,1);g.fillRect(x+12,y+3,1,1);const h=hsh(tx*3,ty*5);if(h<.2){g.fillStyle='#8a4a2a';g.fillRect(x+4,y+6,7,2)}else if(h<.34){g.fillStyle='#8a92a8';g.fillRect(x,y+7,TS,2)}
  if(tAt(tx,ty+1)&&tAt(tx,ty+1)!=='Z'){g.fillStyle='#8a92a8';g.fillRect(x,y+TS-4,TS,1);if(CUR==='metro'&&tx%3===0){g.fillStyle='#e8c83a';g.fillRect(x+4,y+4,8,4);g.fillStyle='#1c2030';g.fillRect(x+6,y+5,4,2)}}return}
 if(c==='E'){drawDoor(g,x,y);return}
 if(c==='v'){if(CUR==='dome'){floorMetal(g,x,y,tx,ty,'#d8dce4','#ced2dc','#b0b6c2','#f0f2f6');return}if(CUR==='tower'){g.fillStyle='#8e96ac';g.fillRect(x,y,TS,TS);g.fillStyle='#ffd83a';g.fillRect(x+(tx%2?14:1),y,1,TS);g.fillStyle='#5a6280';for(let i=0;i<4;i++)g.fillRect(x+3,y+1+i*4,10,1);return}
  for(let i=0;i<7;i++){const h=hsh(tx*7+i,ty*3+i);g.fillStyle=h>.6?'#646c78':h>.3?'#c4cad4':'#a8785a';g.fillRect(x+Math.floor(h*13),y+Math.floor(hsh(ty+i*3,tx)*13),2+(i%2),2)}}
 if(c==='X'){g.fillStyle='#140c18';g.fillRect(x,y+3,TS,11);if(CUR==='dome'){g.fillStyle='#2e9a5a';g.fillRect(x,y+4,TS,4);g.fillStyle='#1a6a3a';g.fillRect(x,y+9,TS,4);g.fillStyle='#8ae0a0';g.fillRect(x+3,y+5,5,1);g.fillStyle='#c8d0dc';g.fillRect(x+4,y+1,1,3);g.fillRect(x+11,y+7,1,3)}else{g.fillStyle='#a8643a';g.fillRect(x,y+4,TS,3);g.fillStyle='#7a4422';g.fillRect(x,y+7,TS,2);g.fillStyle='#a8643a';g.fillRect(x,y+10,TS,3);for(let i=0;i<4;i++){g.fillStyle=i%2?'#1c1820':'#ffd83a';g.fillRect(x+i*4,y+7,4,2)}}}
 if(c==='G'){for(let i=0;i<4;i++){const px=x+1+i*4,h=hsh(tx*4+i,ty);g.fillStyle='#3a8a34';g.fillRect(px,y+5+Math.floor(h*3),1,9);g.fillRect(px+2,y+3+Math.floor(h*4),1,11);g.fillStyle='#84d060';g.fillRect(px+1,y+7,1,6)}}
}
function drawStone(g,x,y){g.fillStyle='#8a92a8';g.fillRect(x+4,y-13,8,28)}
// ヒーター
function drawFire(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},f=Math.floor(T*6)%3;
 R('#140c18',0,1,16,15);R('#c8d0dc',1,2,14,13);R('#8a92a8',1,12,14,3);R('#2a1018',2,4,12,7);for(let i=0;i<3;i++){R('#ff5a1a',3,5+i*2,10,1);R(i===f?'#ffe08a':'#ff9a3a',4,5+i*2,8,1)}R('#5affd8',3,13,2,1);R('#ffd83a',11,13,2,1);R('#140c18',5,-1,6,2);R('#8a92a8',6,0,4,1);
 g.fillStyle='rgba(255,180,90,.35)';for(let i=0;i<3;i++)g.fillRect(x+4+i*3+Math.round(Math.sin(T*5+i)),y-4-((Math.floor(T*8)+i*2)%5),1,2)}
// 家（なおした プレハブに ソーラーパネル）
function drawAnnex(g,x,y){const w=2*TS+6,h=2*TS,R=(c,a,b,ww,hh)=>{g.fillStyle=c;g.fillRect(x+a,y+b,ww,hh)};
 R('#140c18',2,8,w-4,h-8);R('#dce4ee',3,9,w-6,h-10);R('#a8b4c6',3,h-5,w-6,3);R('#1c2030',8,14,12,9);R(isNight()?'#ffd86a':'#8ad4f8',9,15,10,7);R('#1c2030',13,15,1,7);R('#140c18',0,3,w,7);R('#3a6ac8',1,4,w-2,4);for(let i=0;i<6;i++)R('#7aa8f0',2+i*6,4,1,4)}
function drawHouse(g,x,y){const w=HOUSE.w*TS,h=HOUSE.h*TS,R=(c,a,b,ww,hh)=>{g.fillStyle=c;g.fillRect(x+a,y+b,ww,hh)},n=isNight();
 R('#140c18',2,15,w-4,h-15);R('#e8eef6',3,16,w-6,h-17);R('#b4c0d2',3,h-7,w-6,5);R('#f0743a',3,22,w-6,3);
 R('#140c18',w/2-6,h-19,12,19);R('#5a7ab0',w/2-5,h-18,10,18);R('#8ad4f8',w/2-3,h-16,6,5);R('#ffd83a',w/2+2,h-8,2,2);
 for(const a of[6,w-16]){R('#1c2030',a,27,10,9);R(n?'#ffd86a':'#8ad4f8',a+1,28,8,7);R('#1c2030',a+5,28,1,7)}
 // ソーラーパネルの やね と アンテナ
 R('#140c18',-1,4,w+2,13);R('#5a6480',0,5,w,11);for(let i=0;i<4;i++){R('#1c3a8a',2+i*12,6,10,8);R('#3a6ad8',2+i*12,6,10,3);R('#8ab4ff',3+i*12,7,3,1);R('#1c2a5a',6+i*12,6,1,8)}
 R('#140c18',w-9,-7,3,12);R('#c8d0dc',w-8,-6,1,11);R('#c8d0dc',w-12,-6,9,1);R(Math.floor(T*2)%2?'#ff4a4a':'#8a2a2a',w-8,-9,1,2);
}

// 家具の 絵（へやの 中）
function drawFur(g,id,x,y,ghost){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},al=ghost?.55:1,glow=(c,a,...r)=>{g.globalAlpha=al*a;R(c,...r);g.globalAlpha=al};
 if(ghost)g.globalAlpha=.55;
 if(id==='f_carpet'){R('#c83a98',1,2,30,28);R('#ff8ad0',2,3,28,26);R('#ffd0ec',4,5,24,22);R('#ff8ad0',6,7,20,18);R('#fff0fa',12,12,8,8);R('#ff4ab0',14,14,4,4)}
 if(id==='f_bed'){R('#140c18',0,-4,16,36);R('#8a92a8',1,-3,14,34);R('#c8d0dc',2,0,12,29);R('#ffffff',3,1,10,6);R('#3a7ad8',2,11,12,18);R('#6aa8ff',2,11,12,2);R('#ffd83a',6,18,4,4);R('#00e5ff',3,-2,10,1)}
 if(id==='f_tsukue'){R('#140c18',0,-6,32,8);R('#c8d0dc',1,-5,30,4);R('#8a92a8',1,-1,30,2);R('#140c18',2,1,4,14);R('#8a92a8',3,1,2,13);R('#140c18',26,1,4,14);R('#8a92a8',27,1,2,13);R('#1c2a44',19,-11,9,7);R('#5affd8',20,-10,7,4)}
 if(id==='f_glass'){R('#140c18',1,4,14,10);R('#8a92a8',2,5,12,8);R('#140c18',3,-6,10,11);R('#a8ecff',4,-5,8,9);R('#ffffff',5,-4,2,5);R('#5ac0e8',9,-3,2,6);R('#ff9ad8',6,1,3,3)}
 if(id==='f_isu'){R('#140c18',3,-8,10,10);R('#3a7ad8',4,-7,8,8);R('#7ab0ff',4,-7,8,2);R('#140c18',2,2,12,4);R('#c8d0dc',3,3,10,2);R('#140c18',7,6,2,7);R('#140c18',3,13,10,2)}
 if(id==='f_tana'){R('#140c18',0,-16,32,32);R('#8a92a8',1,-15,30,30);R('#3a4258',3,-13,26,10);R('#3a4258',3,0,26,11);R('#ff5a5a',5,-11,3,8);R('#ffd83a',9,-10,3,7);R('#5ac88a',13,-12,3,9);R('#00e5ff',21,-9,6,5);R('#f0743a',6,4,6,7);R('#ff8ad0',18,5,7,6)}
 if(id==='f_kazari'){R('#140c18',1,6,14,8);R('#4a5068',2,7,12,6);for(let i=0;i<5;i++){R('#8a6a10',3+i%2,4-i*3,9,3);R('#ffd83a',3+i%2,3-i*3,9,3);R('#fff4b0',4+i%2,3-i*3,3,1)}if(Math.floor(T*3)%2)R('#fff',10,-9,2,2)}
 if(id==='f_lamp'){R('#140c18',5,2,6,12);R('#8a92a8',7,0,2,12);R('#8a92a8',4,12,8,2);R('#140c18',3,-9,10,10);R('#fff0a0',4,-8,8,8);R('#ffffff',5,-7,3,3);glow('#ffe680',.18,-6,-16,28,28)}
 if(id==='f_tv'){R('#140c18',0,-14,16,14);R('#1c2a44',1,-13,14,11);const f=Math.floor(T*1.2)%3;R(['#3a8ad8','#ff8ad0','#5ac88a'][f],2,-12,12,9);R('#fff4d8',5+f,-9,4,5);R('#140c18',6+f,-8,1,1);R('#140c18',7+f+1,-8,1,1);R('#8a92a8',5,0,6,2)}
 if(id==='f_mushi'){R('#140c18',3,-3,10,16);R('#c8f0ff',4,-2,8,13);R('#8a92a8',4,-4,8,3);R('#8a92a8',4,10,8,2);for(let i=0;i<3;i++){const a=T*2+i*2.1;g.globalAlpha=al*(.5+.5*Math.sin(a*1.7));R('#8ae03a',6+Math.round(Math.sin(a)*2)+i,3+Math.round(Math.cos(a)*3),2,2)}g.globalAlpha=al;glow('#c8ff8a',.1,-5,-10,26,28)}
 if(id==='f_window'){R('#140c18',0,-14,16,24);R('#c8d0dc',1,-13,14,22);const C=['#ff6ab0','#ffd83a','#6ae0ff','#8ae06a','#c88aff','#ff9a4a'];for(let i=0;i<6;i++)R(C[i],2+(i%2)*6,-12+Math.floor(i/2)*7,6,6)}
 if(id==='f_blind'){R('#140c18',0,-14,16,22);R('#ffe9b0',1,-13,14,20);for(let i=0;i<7;i++)R(i%2?'#6a7694':'#8a96b4',1,-13+i*3,14,2);R('#c8d0dc',13,-12,1,20)}
 if(id==='f_heart'){const b=Math.round((Math.sin(T*3)+1));R('#140c18',2,6,12,8);R('#4a5068',3,7,10,6);R('#c81a78',2,-6,5,5);R('#c81a78',9,-6,5,5);R('#c81a78',2,-3,12,4);R('#c81a78',4,1,8,2);R('#c81a78',6,3,4,2);R('#ff6ab8',3,-5,3,3);R('#ff6ab8',4,-2,8,2);glow('#ff6ab8',.12+.04*b,-6,-14,28,28)}
 if(id==='f_hikari'){const f=(Math.sin(T*3)+1)/2;R('#140c18',0,-13,16,20);R('#1c2a44',1,-12,14,18);R('#ff4ad8',2,-11,12,1);R('#ff4ad8',2,4,12,1);R('#ff4ad8',2,-11,1,16);R('#ff4ad8',13,-11,1,16);R('#00e5ff',5,-8,2,9);R('#00e5ff',9,-8,2,9);R('#00e5ff',5,-4,6,2);glow('#ff8aee',.1+.06*f,-8,-20,32,34)}
 if(id==='f_fridge'){R('#140c18',1,-14,14,29);R('#e8f2fa',2,-13,12,27);R('#b0c8dc',2,-3,12,1);R('#8a92a8',12,-10,1,5);R('#8a92a8',12,0,1,7);R('#5ac8f0',4,-11,3,2);R('#ff6a6a',4,2,2,2);R('#ffd83a',7,5,2,2)}
 if(id==='f_stove'){const f=Math.floor(T*7)%3;R('#140c18',0,-14,32,30);R('#5a6480',1,-13,30,28);R('#7e88a8',2,-12,28,3);R('#140c18',5,-6,22,18);R('#2a0a18',6,-5,20,16);R('#c83a1a',8,4,16,7);R('#ff7a1a',10,1-f,12,8);R('#ffd83a',13,3-f,6,5);R('#8a92a8',5,0,22,1);R('#8a92a8',5,6,22,1);R('#5affd8',25,-11,3,1);glow('#ff9a3a',.14,-8,-20,48,40)}
 if(ghost)g.globalAlpha=1}
