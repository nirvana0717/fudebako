/* ===== ゆかや 地面の 絵 ===== */
// 文明が どれだけ もどったか（0〜7）。町の まどや ネオンが ふえていく
const civ=()=>typeof coreN==='function'?coreN():0;
const RUINL={};function ruinFor(tx,ty){const n=CUR==='machi'?Math.min(7,civ()):0,v=Math.floor(hsh(tx*3,ty*5)*4),k=n+'/'+v;if(!n)return RUINS[v];if(RUINL[k])return RUINL[k];
 const s=RUINS[v],c=document.createElement('canvas');c.width=s.width;c.height=s.height;const g=c.getContext('2d');g.drawImage(s,0,0);const top=[2,5,0,4][v],C=['#ffe08a','#7af0ff','#ffe08a','#ff9ad8'];
 for(let r=0;r<3;r++)for(let q=0;q<2;q++)if(hsh(v*7+r*3,q*5+1)<n/7){g.fillStyle=C[(r+q+v)%4];g.fillRect(5+q*6,top+6+r*6,3,3)}
 if(n>=4&&v===2){g.fillStyle='#ff4ad8';g.fillRect(14,8,2,9);g.fillStyle='#ffd0f4';g.fillRect(14,9,1,2);g.fillRect(14,13,1,2)}
 if(n>=6&&v===0){g.fillStyle='#00e5ff';g.fillRect(3,1,12,1)}return RUINL[k]=c}
// ゴミの 山・コンテナ・サーバー（場所ごとの「かべ」）
const JUNKP=[0,1,2].map(v=>cvs(20,22,R=>{const C=[['#7a5a4a','#a8785a','#4a6a5a'],['#5a5a72','#8a8aa8','#a85a4a'],['#6a6248','#a09468','#5a6a9a']][v];R(C[0],3,12,14,9);R(C[0],5,7,10,8);R(C[1],6,8,5,4);R(C[2],10,11,6,4);R(C[1],4,15,5,4);R('#2a2e3e',12,16,4,4);R('#8a92a8',13,17,2,2);R('#c8d0dc',7,5,3,4);R('#e8a040',v?12:5,v?6:12,3,3);R('#4a9a3a',2,19,5,2);if(v===1){R('#c84a4a',9,2,2,6);R('#c84a4a',7,2,6,1)}}));
// ゴミの 山：中は しずかな 色、手前だけ 少し 明るく（てき・拾える物・道が 目立つように）
function drawJunk(g,tx,ty,x,y){const W=(a,b)=>b<0||b>=MH||a<0||a>=MW||MAP[b][a]==='T',u=W(tx,ty-1),d=W(tx,ty+1),l=W(tx-1,ty),r=W(tx+1,ty),R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},h=k=>hsh(tx*7+k*3,ty*13+k),t=u?0:-5;
 R('#4b5562',0,u?0:-2,16,u?16:18);if(!u){const a=1+Math.floor(h(1)*3),b=12-Math.floor(h(2)*3);R('#1d222b',a-1,t-1,b+2,4);R('#4b5562',a,t,b,4);R('#1d222b',0,-3,a,1);R('#1d222b',a+b,-3,16-a-b,1);R('#7b8797',a,t,b,1)}
 for(let k=3;k<6;k++){const a=Math.floor(h(k)*10),b=1+Math.floor(h(k+4)*(d?11:6)),w=3+Math.floor(h(k+8)*4);R(h(k+12)>.5?'#566170':'#424b57',a,b,Math.min(w,16-a),2)}
 const q=h(30);if(q<.36){const a=1+Math.floor(h(31)*5),b=1+Math.floor(h(32)*(d?6:1));// うもれている ガラクタ（しずかな 色）
  if(q<.12){R('#2b323c',a+1,b,7,9);R('#2b323c',a,b+1,9,7);R('#65727f',a+2,b+1,5,1);R('#5a6673',a+3,b+3,3,3);R('#2b323c',a+4,b+4,1,1)}// タイヤ
  else if(q<.22){R('#2b323c',a,b,10,8);R('#6b5d56',a+1,b+1,8,6);R('#7d6e65',a+1,b+1,8,1);R('#4e443f',a+1,b+4,8,1)}// さびた はこ
  else if(q<.29){R('#2b323c',a,b+2,10,4);R('#74818f',a,b+3,10,1);R('#5a6673',a,b+4,10,1);R('#74818f',a+7,b+1,2,6)}// パイプ
  else{R('#2b323c',a,b,9,8);R('#525c69',a+1,b+1,7,6);R('#33475a',a+2,b+2,5,3);R('#5f7d8c',a+2,b+2,2,1)}}// 古い モニター
 if(!d){R('#38404c',0,9,16,7);R('#2b313b',0,14,16,1);R('#171b22',0,15,16,1);const v=Math.floor(h(20)*4),a=2+Math.floor(h(21)*6);R(['#6a5a50','#50666a','#5c5a70','#68644e'][v],a,10,5,3);R('#5f6b7b',a+6>13?1:a+6,11,3,2)}
 if(!l)R('#1d222b',0,u?0:-2,1,u?16:18);if(!r)R('#1d222b',15,u?0:-2,1,u?16:18)}
const CONT=['#d8503a','#3a7ad0','#e8a82a','#3aa06a'].map(c=>cvs(18,22,R=>{R(c,0,1,18,20);R('rgba(255,255,255,1)',0,1,18,1);R('#1c2030',0,20,18,1);for(let i=0;i<5;i++)R('#1c203055',2+i*3,4,1,14);for(let i=0;i<5;i++){R('#00000030',3+i*3,4,1,14)}R(c,0,2,18,2);R('#8a4a22',3,14,2,4);R('#8a4a22',13,5,2,3)}));
const SERV=[0,1,2].map(v=>cvs(18,28,R=>{R('#3a4a6a',2,2,14,25);R('#5a6e96',2,2,14,2);R('#26324a',3,5,12,20);for(let i=0;i<5;i++){R('#4a5a7a',4,6+i*4,10,2);R(['#5affd8','#ff5a7a','#ffd84a'][(i+v)%3],5+((i*3+v)%4)*2,6+i*4,1,1)}R('#e8f6ff',1,1,16,3);R('#e8f6ff',2,4,2,3+v);R('#c8e8fa',13,4,2,5-v);R('#e8f6ff',1,24,6,3)}));
const wallSpr=(tx,ty)=>CUR==='dome'?JTREE:CUR==='dump'?JUNKP[Math.floor(hsh(tx,ty*3)*3)]:CUR==='minato'?CONT[Math.floor(hsh(Math.floor(tx/3)*5,ty*3)*4)]:CUR==='reitou'?SERV[Math.floor(hsh(tx*7,ty)*3)]:ruinFor(tx,ty);
const nb4=[[0,-1],[0,1],[-1,0],[1,0]],tAt=(x,y)=>MAP[y]&&MAP[y][x];
function edge(g,x,y,dx,dy,w,c){g.fillStyle=c;if(dx)g.fillRect(dx>0?x+TS-w:x,y,w,TS);else g.fillRect(x,dy>0?y+TS-w:y,TS,w)}
// ふつうの 地面：町は コンクリート、ドームは 草、ゴミすて場は 土
const GCOL=[0,1,2,3,4,5,6,7].map(n=>{const m=(a,b)=>{const p=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return'#'+[0,1,2].map(i=>Math.round(p(a,i)+(p(b,i)-p(a,i))*n/7).toString(16).padStart(2,'0')).join('')};return[m('#8e96a2','#c8c4b4'),m('#8a929e','#c0bcac'),m('#7c8490','#aca894')]});
const PCOL=[0,1,2,3,4,5,6,7].map(n=>{const m=(a,b)=>{const p=(s,i)=>parseInt(s.slice(1+i*2,3+i*2),16);return'#'+[0,1,2].map(i=>Math.round(p(a,i)+(p(b,i)-p(a,i))*n/7).toString(16).padStart(2,'0')).join('')};return[m('#a8aeb8','#ecdcc0'),m('#a2a8b2','#e4d2b4'),m('#8a909c','#c4aa88'),m('#c8ced8','#fff6e0')]});
const greenAt=(tx,ty)=>CUR==='machi'&&coreOn('dome')&&hsh(Math.floor(tx/2)*7+1,Math.floor(ty/2)*11)<.24+civ()*.05;
function grass(g,x,y,tx,ty){
 if(CUR==='dome'){g.fillStyle=(tx+ty)%2?'#4eb84a':'#48b046';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*7+i,ty*13+i);const px=x+Math.floor(h*14),py=y+Math.floor(hsh(ty+i,tx-i)*14);g.fillStyle=h>.5?'#2e8a34':'#8ae86a';g.fillRect(px,py,1,2);g.fillRect(px+1,py+1,1,1)}return}
 if(CUR==='dump'){g.fillStyle=(tx+ty)%2?'#6e6656':'#696250';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*7+i,ty*13+i);g.fillStyle=h>.6?'#7a725e':'#5e5747';g.fillRect(x+Math.floor(h*14),y+Math.floor(hsh(ty+i,tx-i)*14),2,1)}return}
 const n=civ(),GC=GCOL[CUR==='machi'?Math.min(7,n):0];
 if(greenAt(tx,ty)){g.fillStyle=(tx+ty)%2?'#6cbc5a':'#66b454';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*7+i,ty*13+i),px=x+Math.floor(h*14),py=y+Math.floor(hsh(ty+i,tx-i)*14);g.fillStyle=h>.5?'#3e9440':'#9ae47a';g.fillRect(px,py,1,2);g.fillRect(px+1,py+1,1,1)}
  if(hsh(tx*9,ty*4)<.3){const px=x+3+Math.floor(hsh(tx,ty*9)*8),py=y+4+Math.floor(hsh(ty,tx*9)*7),c=['#ff8ab8','#fff','#ffd83a','#c09aff'][(tx+ty*3)%4];g.fillStyle=c;g.fillRect(px-1,py,3,1);g.fillRect(px,py-1,1,3);g.fillStyle='#ffb03a';g.fillRect(px,py,1,1);g.fillStyle='#2e8a34';g.fillRect(px,py+2,1,2)}
  nb4.forEach(([a,b])=>{if(!greenAt(tx+a,ty+b)||!'.fGvBT'.includes(tAt(tx+a,ty+b)||'.'))edge(g,x,y,a,b,1,'#4a9a48')});return}
 g.fillStyle=(tx+ty)%2?GC[0]:GC[1];g.fillRect(x,y,TS,TS);
 if(tx%3===0){g.fillStyle=GC[2];g.fillRect(x,y,1,TS)}if(ty%3===0){g.fillStyle=GC[2];g.fillRect(x,y,TS,1)}
 const h=hsh(tx*7,ty*13);if(h<.3-(CUR==='machi'?n*.045:0)){g.fillStyle='#646c78';let a=x+3+Math.floor(h*20),b=y+2;for(let i=0;i<6;i++){g.fillRect(a,b,1,2);a+=hsh(tx+i,ty)<.5?1:-1;b+=2}}
 if(h>.72){const px=x+Math.floor(hsh(ty,tx)*11),py=y+Math.floor(hsh(tx,ty*3)*11);g.fillStyle='#4a9a3e';g.fillRect(px,py+1,4,2);g.fillStyle='#74c85a';g.fillRect(px+1,py,1,3);g.fillRect(px+3,py,1,2)}
 if(h>.5&&h<.6){g.fillStyle='#a4acb8';g.fillRect(x+5,y+9,4,1)}
}
const plateau=grass;
function water(g,x,y,tx,ty,deep){
 if(CUR==='dump'){g.fillStyle=(tx+ty)%2?'#4a3468':'#463262';g.fillRect(x,y,TS,TS);for(let i=0;i<3;i++){const h=hsh(tx*3+i,ty*7);g.fillStyle=['#7a4aa8','#3a8a9a','#a85a9a'][i];g.fillRect(x+Math.floor(h*11),y+Math.floor(hsh(ty+i,tx)*14),4,1)}const ph=(T*.9+hsh(tx,ty)*7)%7;if(ph<1.2){const r=Math.floor(ph*2);g.fillStyle='#c08aff';g.fillRect(x+6-r,y+7-r,2+r*2,1);g.fillRect(x+6-r,y+8+r,2+r*2,1)}
  nb4.forEach(([dx,dy])=>{const n=tAt(tx+dx,ty+dy);if(n&&n!=='L')edge(g,x,y,dx,dy,2,'#2e2440')});return}
 const cl=CUR==='machi'||CUR==='dome'||CUR==='minato'?coreOn('minato')||CUR==='dome'&&S.boss.dome:civ()>=6;g.fillStyle=deep?(cl?'#1a86c8':'#2a6a94'):(cl?'#2aa4e0':'#3a88b0');g.fillRect(x,y,TS,TS);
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
 if(c==='p'){const PCL=CUR==='machi'?PCOL[Math.min(7,civ())]:PCOL[0];floorMetal(g,x,y,tx,ty,PCL[0],PCL[1],PCL[2],PCL[3]);if((CUR!=='machi'||civ()<3)&&hsh(tx*9,ty*5)<.08){g.fillStyle='#8a4a22';g.fillRect(x+5,y+6,5,3)}return 1}
 return 0}
function drawDoor(g,x,y){g.fillStyle='#140c18';g.fillRect(x-1,y-5,TS+2,TS+5);g.fillStyle='#8a92a8';g.fillRect(x,y-4,TS,TS+4);g.fillStyle='#1c2030';g.fillRect(x+2,y-1,12,TS+1);g.fillStyle='#0a0c14';g.fillRect(x+3,y,10,TS);const on=Math.floor(T*2)%2;g.fillStyle='#ffd83a';for(let i=0;i<4;i++)g.fillRect(x+1+i*4,y-3,2,1);g.fillStyle=on?'#5affd8':'#2a8a78';g.fillRect(x+7,y-2,2,1)}
function drawTile(g,tx,ty,x,y){
 const c=MAP[ty][tx],V=CUR==='machi';const bs=MAPS[CUR].base;
 if(bs&&'nika'.includes(c)){baseTile(g,c,x,y,tx,ty);return}
 if(bs&&'TRN'.includes(c)){baseTile(g,bs,x,y,tx,ty);return}
 if(bs&&c==='E'){baseTile(g,bs,x,y,tx,ty);const L=tAt(tx-1,ty)==='E',Rr=tAt(tx+1,ty)==='E';g.fillStyle='#8a92a8';g.fillRect(x-(L?0:3),y-6,TS+(L?0:3)+(Rr?0:3),TS+6);g.fillStyle='#0a0c14';g.fillRect(x+(L?0:1),y-1,TS-(L?0:1)-(Rr?0:1),TS+1);g.fillStyle='#ffd83a';for(let i=0;i<4;i++)g.fillRect(x+i*4,y-5,2,2);if(L&&Rr){g.fillStyle=Math.floor(T*2)%2?'#00e5ff':'#0a7a9a';g.fillRect(x+2,y-3,12,1)}g.fillStyle='#4a5068';for(let i=0;i<3;i++)g.fillRect(x+(L?0:1),y+4+i*4,TS-(L?0:1)-(Rr?0:1),1);return}
 if(c==='~'){baseTile(g,'~',x,y,tx,ty);return}
 if(c==='W'){water(g,x,y,tx,ty,0);return}
 if(c==='L'){water(g,x,y,tx,ty,1);return}
 if(c==='b'){water(g,x,y,tx,ty,0);g.fillStyle='#140c18';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){g.fillStyle=i%2?'#7a8298':'#8e96ac';g.fillRect(x,y+i*4,TS,3)}g.fillStyle='#ffd83a';nb4.forEach(([a,b])=>{if('LW'.includes(tAt(tx+a,ty+b)||'-')){if(a)g.fillRect(a<0?x+1:x+14,y,1,TS);else g.fillRect(x,b<0?y+1:y+14,TS,1)}});g.fillStyle='#4a5068';g.fillRect(x+7,y+1,1,2);g.fillRect(x+7,y+9,1,2);return}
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
 if(c==='r'){g.fillStyle='#7a7468';g.fillRect(x,y,TS,TS);for(let i=0;i<5;i++){const h=hsh(tx*5+i,ty*3);g.fillStyle=h>.5?'#948c7e':'#625c52';g.fillRect(x+Math.floor(h*14),y+Math.floor(hsh(ty+i,tx)*14),2,1)}
  const o=tAt(tx,ty-1)!=='r',b=tAt(tx,ty+1)!=='r';g.fillStyle='#5a3a26';g.fillRect(x+3,o?y+5:y,4,b?10:TS);g.fillRect(x+11,o?y+5:y,4,b?10:TS);if(o||b){const ry=o?y+8:y+7;g.fillStyle='#3a3e4c';g.fillRect(x,ry+2,TS,1);g.fillStyle=coreOn('metro')?'#e8eef6':'#a86a48';g.fillRect(x,ry,TS,2)}}
 if(c==='='){// 道：アスファルトと 白い 線
  const Hh=tAt(tx-1,ty)==='='||tAt(tx+1,ty)==='=',Vv=tAt(tx,ty-1)==='='||tAt(tx,ty+1)==='=',dm=CUR==='dome';g.fillStyle=dm?((tx+ty)%2?'#c8ccd4':'#bec2cc'):(tx+ty)%2?'#575c6a':'#535866';g.fillRect(x,y,TS,TS);for(let i=0;i<5;i++){const h=hsh(tx*3+i,ty*5);g.fillStyle=dm?(h>.5?'#a4a8b4':'#dfe2e8'):h>.5?'#454a58':'#6a707e';g.fillRect(x+Math.floor(h*15),y+Math.floor(hsh(ty+i,tx)*15),1,1)}
  if(!dm){const e=(a,b)=>tAt(a,b)==='=',run=(dx,dy)=>{let n=0,a=tx-dx,b=ty-dy;while(e(a,b)&&n<9){n++;a-=dx;b-=dy}return n},l=run(1,0),u=run(0,1),rr=run(-1,0),d=run(0,-1);g.fillStyle='#e8e4c8';if(hsh(tx,ty)>.1){if(l+rr>=8&&u+d<=4&&u===Math.floor((u+d)/2)&&tx%2===0)g.fillRect(x+3,(u+d)%2?y+14:y+7,9,2);else if(u+d>=8&&l+rr<=4&&l===Math.floor((l+rr)/2)&&ty%2===0)g.fillRect((l+rr)%2?x+14:x+7,y+3,2,9)}}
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
 if(c==='X'){const R=(cc,a,b,w,h)=>{g.fillStyle=cc;g.fillRect(x+a,y+b,w,h)};R('#140c18',0,-4,TS,TS+4);
  if(CUR==='odori'&&tx>=20&&ty>4){R('#c8d0dc',1,-3,14,17);R('#ff5a5a',2,-2,12,3);R('#ff5a5a',2,5,12,3);R('#ff5a5a',2,12,12,2);if(Math.floor(T*2)%2)R('#ffd0d0',6,-2,4,2)}
  else if(CUR==='tower'){R('#1c1a2c',0,0,TS,TS);R(Math.floor(T*3+tx)%2?'#4a2a6a':'#2a1a4a',2,3,12,10)}
  else{R('#6a7288',1,-3,14,18);R('#8a94ac',1,-3,14,2);for(let i=0;i<4;i++)R(i%2?'#1c1820':'#ffd83a',i*4,4,4,3);R('#4a5068',7,8,2,7);R('#ff4a4a',7,-1,2,2)}}
 if(c==='G'){for(let i=0;i<4;i++){const px=x+1+i*4,h=hsh(tx*4+i,ty);g.fillStyle='#3a8a34';g.fillRect(px,y+5+Math.floor(h*3),1,9);g.fillRect(px+2,y+3+Math.floor(h*4),1,11);g.fillStyle='#84d060';g.fillRect(px+1,y+7,1,6)}}
}
function drawStone(g,x,y){g.fillStyle='#8a92a8';g.fillRect(x+4,y-13,8,28)}
// ヒーター
function drawFire(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},f=Math.floor(T*6)%3;
 R('#140c18',0,1,16,15);R('#c8d0dc',1,2,14,13);R('#8a92a8',1,12,14,3);R('#2a1018',2,4,12,7);for(let i=0;i<3;i++){R('#ff5a1a',3,5+i*2,10,1);R(i===f?'#ffe08a':'#ff9a3a',4,5+i*2,8,1)}R('#5affd8',3,13,2,1);R('#ffd83a',11,13,2,1);R('#140c18',5,-1,6,2);R('#8a92a8',6,0,4,1);
 g.fillStyle='rgba(255,180,90,.35)';for(let i=0;i<3;i++)g.fillRect(x+4+i*3+Math.round(Math.sin(T*5+i)),y-4-((Math.floor(T*8)+i*2)%5),1,2)}
// 家（なおした プレハブに ソーラーパネル）
function drawCar(g,x,y,w,o){const R=(c,a,b,ww,hh)=>{g.fillStyle=c;g.fillRect(x+a,y+b,ww,hh)},n=isNight();
 R('rgba(20,30,40,.35)',0,44,w+2,6);R('#140c18',0,4,w,42);R(o.b,1,5,w-2,34);R(o.t,1,5,w-2,4);R(o.s,1,29,w-2,4);R('#3a4058',1,39,w-2,5);R('#140c18',0,0,w,5);R(o.r,1,1,w-2,3);
 for(let a=6;a<w-10;a+=22){R('#140c18',a,42,9,5);R('#6a7288',a+2,43,5,3)}
 for(const a of o.win){R('#1c2030',a,12,13,12);if(o.on){R(n?'#ffd86a':'#8ad4f8',a+1,13,11,10);R(n?'#fff0b0':'#d8f4ff',a+2,14,3,3);R(o.cur,a+1,13,2,9);R(o.cur,a+10,13,2,9)}else{R('#3a4a5a',a+1,13,11,10);R('#5a6a7a',a+3,14,1,6);R('#5a6a7a',a+4,18,4,1)}}
 if(!o.on){for(let i=0;i<9;i++){const h=hsh(i*7,3);R('#8a4a2a',3+Math.floor(h*(w-10)),7+Math.floor(hsh(i,9)*28),4,2)}R('#4a9a3a',4,2,9,3);R('#74c85a',6,0,3,3);R('#4a9a3a',w-18,3,8,2)}}
function drawHouse(g,x,y){const on=!!S.built.ie,w=HOUSE.w*TS,R=(c,a,b,ww,hh)=>{g.fillStyle=c;g.fillRect(x+a,y+b,ww,hh)},n=isNight();
 drawCar(g,x,y,w,{on,win:[36,52],cur:'#ff8a5a',b:on?'#fff0d0':'#a8a090',t:on?'#ffffff':'#c0b8a8',s:on?'#ff7a3a':'#8a6a52',r:on?'#c8d0dc':'#7a7a80'});
 R('#140c18',17,11,14,34);R(on?'#ff9a5a':'#6a6258',18,12,12,32);R(on?(n?'#ffd86a':'#8ad4f8'):'#3a4a5a',20,14,8,9);R('#140c18',23,24,1,20);R(on?'#c8d0dc':'#7a7a80',14,46,20,3);
 R('#1c2030',2,12,10,12);R(on?(n?'#ffd86a':'#8ad4f8'):'#3a4a5a',3,13,8,10);R(on?'#fff4a0':'#6a6a60',2,34,4,3);R('#1c2030',68,12,10,12);R(on?(n?'#ffd86a':'#8ad4f8'):'#3a4a5a',69,13,8,10);R(on?'#fff4a0':'#6a6a60',74,34,4,3);
 if(on){R('#140c18',38,-9,2,10);R('#c8d0dc',34,-10,10,1);R('#3a8a34',52,-3,12,4);R('#ff8aa8',54,-5,2,2);R('#ffd83a',59,-5,2,2);R('#1c2a6a',34,30,14,2)}}
// 2両目：駅前の ひろばに ふえた 住まい
function drawAnnex(g,x,y){drawCar(g,x,y,3*TS-2,{on:1,win:[5,28],cur:'#5ac88a',b:'#e0f4e8',t:'#ffffff',s:'#3aa06a',r:'#c8d0dc'});g.fillStyle='#4a5068';g.fillRect(x-4,y+36,5,3)}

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
 if(id==='f_robo'){R('#140c18',2,-8,12,22);R('#c8d0dc',3,-7,10,9);R('#1c2a44',4,-5,8,4);R(Math.floor(T*1.5)%3?'#5affd8':'#1c2a44',5,-4,2,2);R(Math.floor(T*1.5)%3?'#5affd8':'#1c2a44',9,-4,2,2);R('#ff7a3a',3,3,10,7);R('#ffd83a',6,5,4,3);R('#8a92a8',4,11,3,2);R('#8a92a8',9,11,3,2);R('#ff4a4a',7,-11,2,3)}
 if(id==='f_plant'){R('#140c18',3,3,10,11);R('#c87a4a',4,4,8,9);R('#e89a6a',4,4,8,2);const w=Math.round(Math.sin(T*1.5));R('#2e8a34',7,-6,2,10);R('#3aa84a',2+w,-9,6,6);R('#6ad05a',8+w,-12,6,7);R('#3aa84a',5+w,-14,5,5);R('#ff9a3a',4+w,-7,2,2);R('#ff9a3a',11+w,-9,2,2)}
 if(id==='f_poster'){R('#140c18',0,-14,16,20);R('#8ad4f8',1,-13,14,18);R('#ffd83a',10,-12,3,3);R('#fff',3,-11,4,2);R('#7a8ab0',3,-6,7,5);R('#fff',5,-7,3,2);R('#3a8ad8',1,-1,14,6);R('#c4ecff',3,1,4,1);R('#c4ecff',9,3,4,1)}
 if(ghost)g.globalAlpha=1}
