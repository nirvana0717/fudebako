function grass(g,x,y,tx,ty){
 g.fillStyle=(tx+ty)%2?'#5cc83e':'#57c23a';g.fillRect(x,y,TS,TS);
 for(let i=0;i<4;i++){const h=hsh(tx*7+i,ty*13+i);const px=x+Math.floor(h*14),py=y+Math.floor(hsh(ty+i,tx-i)*14);g.fillStyle=h>.5?'#3a9a2a':'#9cf064';g.fillRect(px,py,1,2);g.fillRect(px+1,py+1,1,1)}
}
function plateau(g,x,y,tx,ty){
 g.fillStyle=(tx+ty)%2?'#7ad24a':'#74cc46';g.fillRect(x,y,TS,TS);
 for(let i=0;i<4;i++){const h=hsh(tx*5+i,ty*9+i);const px=x+Math.floor(h*14),py=y+Math.floor(hsh(ty+i,tx+i)*14);g.fillStyle=h>.5?'#4aa830':'#b4f878';g.fillRect(px,py,1,2)}
}
function water(g,x,y,tx,ty,deep){
 if(CUR==='dump'){g.fillStyle=(tx+ty)%2?'#3a4a2a':'#364628';g.fillRect(x,y,TS,TS);for(let i=0;i<2;i++){const h=hsh(tx*3+i,ty*7);g.fillStyle='#4e6236';g.fillRect(x+Math.floor(h*12),y+Math.floor(hsh(ty+i,tx)*14),4,1)}const ph=(T*.9+hsh(tx,ty)*7)%7;if(ph<1.2){const r=Math.floor(ph*2);g.fillStyle='#8aa060';g.fillRect(x+6-r,y+7-r,2+r*2,1);g.fillRect(x+6-r,y+8+r,2+r*2,1)}
  [[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{const n=MAP[ty+dy]&&MAP[ty+dy][tx+dx];if(n&&n!=='L'){g.fillStyle='#4a3a20';if(dx)g.fillRect(dx>0?x+TS-2:x,y,2,TS);else g.fillRect(x,dy>0?y+TS-2:y,TS,2)}});return}
 g.fillStyle=deep?'#1f6fd0':'#2a8ae8';g.fillRect(x,y,TS,TS);
 const fl=deep?T*.6:T*3;
 for(let i=0;i<3;i++){const px=x+Math.floor(hsh(tx+i,ty)*12),py=y+Math.floor(((hsh(ty,tx+i)*16)+(deep?0:fl*4))%16);const ph=(T*1.5+hsh(tx,ty+i)*6)%6;if(ph<3.5){g.fillStyle=deep?'#7ab8f0':'#c4ecff';g.fillRect(px,py,3,1)}}
 // きし
 const sides=[[0,-1],[0,1],[-1,0],[1,0]];
 sides.forEach(([dx,dy])=>{const n=MAP[ty+dy]&&MAP[ty+dy][tx+dx];if(n&&!'WLFb'.includes(n)){g.fillStyle='#f0e0a8';if(dx)g.fillRect(dx>0?x+TS-2:x,y,2,TS);else g.fillRect(x,dy>0?y+TS-2:y,TS,2);g.fillStyle='#ffffff';if((Math.floor(T*2)+tx+ty)%3===0){if(dx)g.fillRect(dx>0?x+TS-3:x+2,y+Math.floor(hsh(tx,ty)*14),1,2);else g.fillRect(x+Math.floor(hsh(ty,tx)*14),dy>0?y+TS-3:y+2,2,1)}}});
}
function baseTile(g,c,x,y,tx,ty){
 if(c==='n'){g.fillStyle=(tx+ty)%2?'#eef4fa':'#e4ecf4';g.fillRect(x,y,TS,TS);for(let i=0;i<3;i++){const h=hsh(tx*5+i,ty*3);g.fillStyle=h>.5?'#c8d8ea':'#ffffff';g.fillRect(x+Math.floor(h*14),y+Math.floor(hsh(ty+i,tx)*14),2,1)}return 1}
 if(c==='i'){g.fillStyle='#a8d8f0';g.fillRect(x,y,TS,TS);g.fillStyle='#d8f0ff';g.fillRect(x+2+((tx*3)%8),y+3,5,1);g.fillRect(x+6,y+9+((ty*5)%4),4,1);return 1}
 if(c==='a'){g.fillStyle=(tx+ty)%2?'#5e4e4a':'#584846';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*7+i,ty*5);g.fillStyle=h>.5?'#3e322e':'#7a6662';g.fillRect(x+Math.floor(h*14),y+Math.floor(hsh(ty+i,tx)*14),2,1)}return 1}
 if(c==='k'){g.fillStyle='#c8361a';g.fillRect(x,y,TS,TS);for(let i=0;i<3;i++){const ph=(T*.7+hsh(tx+i,ty))%1;g.fillStyle=i%2?'#ffb030':'#ff7a1a';g.fillRect(x+Math.floor(hsh(tx,ty+i)*12),y+Math.floor(ph*14),4,2)}g.fillStyle='#7a1a0a';for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){const n=MAP[ty+dy]&&MAP[ty+dy][tx+dx];if(n&&n!=='k'){if(dx)g.fillRect(dx>0?x+TS-1:x,y,1,TS);else g.fillRect(x,dy>0?y+TS-1:y,TS,1)}}return 1}
 if(c==='~'){g.fillStyle='#4a3a34';g.fillRect(x,y,TS,TS);const Y=(a,b)=>MAP[b]&&MAP[b][a]==='~',l=Y(tx-1,ty)?0:3,r=Y(tx+1,ty)?0:3,u=Y(tx,ty-1)?0:3,d=Y(tx,ty+1)?0:3;g.fillStyle='#22364a';g.fillRect(x+l,y+u,TS-l-r,TS-u-d);g.fillStyle='#2e4a62';g.fillRect(x+l+(l?1:0),y+u+(u?1:0),TS-l-r-(l?1:0)-(r?1:0),TS-u-d-(u?1:0)-(d?1:0));g.fillStyle='#6a90b0';if(hsh(tx,ty)>.4)g.fillRect(x+4+Math.floor(hsh(tx,ty)*6),y+6,3,1);if(hsh(ty,tx)>.5)g.fillRect(x+8,y+10,2,1);return 1}
 if(c==='d'){g.fillStyle='#4a3a34';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*5+i,ty*7);g.fillStyle=h>.5?'#5a4a40':'#3a2c28';g.fillRect(x+Math.floor(h*14),y+Math.floor(hsh(ty+i,tx)*14),2,1)}return 1}
 if(c==='p'){g.fillStyle='#f4dca0';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){g.fillStyle='#d8b878';g.fillRect(x+Math.floor(hsh(tx+i,ty)*15),y+Math.floor(hsh(ty,tx+i)*15),1,1)}return 1}
 return 0}
function drawTile(g,tx,ty,x,y){
 const c=MAP[ty][tx],V=CUR==='machi';const bs=MAPS[CUR].base;
 if(bs&&'nika'.includes(c)){baseTile(g,c,x,y,tx,ty);return}
 if(bs&&'TRNE'.includes(c)&&c!=='E'){baseTile(g,bs,x,y,tx,ty);return}
 if(bs&&c==='E'&&(MAP[ty][tx-1]==='E'||MAP[ty][tx+1]==='E')){baseTile(g,bs,x,y,tx,ty);const L=MAP[ty][tx-1]==='E',Rr=MAP[ty][tx+1]==='E';g.fillStyle='#6a5a52';g.fillRect(x-(L?0:4),y-6,TS+(L?0:4)+(Rr?0:4),TS+6);g.fillStyle='#140c18';g.fillRect(x+(L?0:4),y+(L&&Rr?0:4),TS-(L?0:4)-(Rr?0:4),TS-(L&&Rr?0:4));if(!L){g.beginPath();g.ellipse(x+12,y+8,8,8,0,Math.PI,Math.PI*1.5);g.lineTo(x+12,y+8);g.fill()}if(!Rr){g.beginPath();g.ellipse(x+4,y+8,8,8,0,Math.PI*1.5,Math.PI*2);g.lineTo(x+4,y+8);g.fill()}return}
 if(bs&&c==='E'){baseTile(g,bs,x,y,tx,ty);g.fillStyle='#6a5a52';g.fillRect(x-4,y-6,TS+8,TS+6);g.fillStyle='#140c18';g.beginPath();g.ellipse(x+8,y+13,7,10,0,Math.PI,0);g.fill();g.fillRect(x+1,y+12,14,4);return}
 if(c==='~'){baseTile(g,'~',x,y,tx,ty);return}
 if(c==='W'){water(g,x,y,tx,ty,0);return}
 if(c==='L'){water(g,x,y,tx,ty,1);if(highWave()){const ph=T*3+tx*.6-ty*1.3,k=(Math.sin(ph)+1)/2;g.fillStyle=`rgba(255,255,255,${.25+k*.55})`;const yy=y+Math.round(4+Math.sin(ph)*5);g.fillRect(x,yy,TS,2+Math.round(k*3));if(k>.7){g.fillStyle='#fff';g.fillRect(x+((tx*5)%10),yy-2,4,2)}g.fillStyle='rgba(20,40,80,.18)';g.fillRect(x,y,TS,TS)}return}
 if(c==='b'){water(g,x,y,tx,ty,0);for(let i=0;i<4;i++){g.fillStyle='#1a1420';g.fillRect(x,y+i*4,TS,4);g.fillStyle=i%2?'#a86a34':'#c07e40';g.fillRect(x,y+i*4,TS,3)}g.fillStyle='#6e4422';g.fillRect(x+2,y,1,TS);g.fillRect(x+13,y,1,TS);return}
 if(c==='C'||c==='s'||c==='F'){
  const top=MAP[ty-1]&&MAP[ty-1][tx]!=='C'&&MAP[ty-1][tx]!=='s'&&MAP[ty-1][tx]!=='F';
  g.fillStyle='#8a6a52';g.fillRect(x,y,TS,TS);
  for(let i=0;i<4;i++){g.fillStyle=i%2?'#6e523e':'#a08068';g.fillRect(x,y+i*4+2,TS,1)}
  for(let i=0;i<3;i++){const h=hsh(tx*13+i,ty*3);g.fillStyle='#4e382a';g.fillRect(x+Math.floor(h*15),y+Math.floor(hsh(i,tx+ty)*10),1,4)}
  if(top){g.fillStyle='#46a82c';g.fillRect(x,y,TS,3);for(let i=0;i<TS;i+=3){g.fillRect(x+i,y+3,2,1+Math.floor(hsh(tx*16+i,ty)*3))}}
  if(c==='s'){for(let i=0;i<4;i++){g.fillStyle='#1a1420';g.fillRect(x+1,y+i*4+3,TS-2,1);g.fillStyle='#c8b8a0';g.fillRect(x+1,y+i*4,TS-2,3)}}
  if(c==='F'){g.fillStyle='#2a8ae8';g.fillRect(x+1,y,TS-2,TS);for(let i=0;i<6;i++){const sx=x+1+i*2.4|0,sy=y+Math.floor((T*60+hsh(tx*7+i,1)*16)%16);g.fillStyle='#e8f6ff';g.fillRect(sx,sy,1,4);g.fillStyle='#9cd4ff';g.fillRect(sx+1,(sy+7)%16+y,1,3)}}
  if(V&&ty===CLIFF+CH-1){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,y+TS-2,TS,2)}
  return}
 if(c==='h'||c==='M'||c==='g'||(V&&ty<CLIFF&&'TRB='.includes(c)))plateau(g,x,y,tx,ty);else grass(g,x,y,tx,ty);
 if(c==='u'){g.fillStyle=(tx+ty)%2?'#6a5a32':'#665630';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*3+i,ty*7);g.fillStyle=h>.5?'#7e6c3e':'#4e4224';g.fillRect(x+Math.floor(h*13),y+Math.floor(hsh(ty+i,tx)*14),3,1)}
  const ph=(T*.8+hsh(tx,ty)*7)%7;if(ph<1){const bx=x+4+Math.floor(hsh(tx,ty*3)*8),by=y+5+Math.floor(hsh(ty,tx*3)*6),r=ph<.6?1:2;g.fillStyle='#9a8a5a';g.fillRect(bx-r,by-r,r*2,r*2);g.fillStyle='#665630';if(r>1)g.fillRect(bx-1,by-1,2,2)}
  for(const[dx,dy]of[[0,-1],[0,1],[-1,0],[1,0]]){const n=MAP[ty+dy]&&MAP[ty+dy][tx+dx];if(n&&n!=='u'&&n!=='L'){g.fillStyle='#4a6a2a';if(dx)g.fillRect(dx>0?x+TS-1:x,y,1,TS);else g.fillRect(x,dy>0?y+TS-1:y,TS,1)}}}
 if(c==='q'){for(let i=0;i<4;i++){const px=x+1+i*4+Math.floor(hsh(tx+i,ty)*2),hh=9+Math.floor(hsh(tx,ty+i)*4),sw=Math.round(Math.sin(T*2+tx+i)*.6);g.fillStyle='#4a8a2a';g.fillRect(px+sw,y+TS-hh,1,hh);g.fillStyle='#8a6a3a';g.fillRect(px+sw,y+TS-hh-3,2,4)}}
 if(c==='p'){g.fillStyle='#f4dca0';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){g.fillStyle='#d8b878';g.fillRect(x+Math.floor(hsh(tx+i,ty)*15),y+Math.floor(hsh(ty,tx+i)*15),1,1)}}
 if(c==='='){g.fillStyle='#e0b066';g.fillRect(x,y,TS,TS);for(let i=0;i<5;i++){const h=hsh(tx*3+i,ty*5);g.fillStyle=h>.5?'#b8823e':'#f4d498';g.fillRect(x+Math.floor(h*15),y+Math.floor(hsh(ty+i,tx)*15),1,1)}}
 if(c==='f'||c==='g'){for(let i=0;i<3;i++){const px=x+3+i*4,py=y+4+(i%2)*5;g.fillStyle=(c==='g'?['#c8a0ff','#ffffff','#ffd83a']:['#ff8aa8','#ffd83a','#ffffff'])[i];g.fillRect(px,py,2,2);g.fillStyle='#23861f';g.fillRect(px,py+2,1,2)}}
 if(c==='r'){for(let i=0;i<4;i++){const px=x+2+i*4;g.fillStyle='#3a7a2a';g.fillRect(px,y+3,1,12);g.fillStyle='#8a5a2e';g.fillRect(px,y+2,2,4)}}
 if(c==='j'){g.fillStyle='#b8844a';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){g.fillStyle='#9a6a36';g.fillRect(x,y+i*4+3,TS,1);g.fillStyle='#8a5a2e';g.fillRect(x+((tx*7+i*5)%12)+2,y+i*4,1,3)}return}
 if(c==='J'){const top=ty<2;g.fillStyle=top?'#8a5a32':'#4a2e18';g.fillRect(x,y,TS,TS);if(top){for(let i=0;i<4;i++){g.fillStyle='#6e4422';g.fillRect(x,y+i*4+3,TS,1)}if(ty===1){g.fillStyle='#3a2210';g.fillRect(x,y+TS-3,TS,3)}if(ty===0&&(IEM.big?[3,8,13,18]:[3,12]).includes(tx)){g.fillStyle='#2a1a0a';g.fillRect(x+2,y+3,12,11);g.fillStyle=isNight()?'#1a2050':'#8ac8f4';g.fillRect(x+3,y+4,10,9);g.fillStyle='#2a1a0a';g.fillRect(x+7,y+4,2,9);g.fillRect(x+3,y+8,10,1)}}else{g.fillStyle='#3a2210';g.fillRect(x,y,TS,2)}return}
 if(c==='d'||c==='Z'||c==='H'){g.fillStyle='#4a3a34';g.fillRect(x,y,TS,TS);for(let i=0;i<4;i++){const h=hsh(tx*5+i,ty*7);g.fillStyle=h>.5?'#5a4a40':'#3a2c28';g.fillRect(x+Math.floor(h*14),y+Math.floor(hsh(ty+i,tx)*14),2,1)}
  if(c==='Z'){g.fillStyle='#2a1e1c';g.fillRect(x,y,TS,TS);g.fillStyle='#5e4a40';g.fillRect(x,y+TS-3,TS,3);for(let i=0;i<3;i++){g.fillStyle='#3e302a';g.fillRect(x+Math.floor(hsh(tx,ty+i)*12),y+2+i*4,4,2)}}

  return}
 if(c==='E'){grass(g,x,y,tx,ty);g.fillStyle='#8a6a52';g.fillRect(x,y,TS,TS);g.fillStyle='#140c18';g.beginPath();g.ellipse(x+8,y+13,7,10,0,Math.PI,0);g.fill();g.fillRect(x+1,y+12,14,4);return}
 if(c==='v'){g.fillStyle='#b8ac98';g.fillRect(x,y,TS,TS);for(let i=0;i<7;i++){const h=hsh(tx*7+i,ty*3+i);g.fillStyle=h>.6?'#8a8070':h>.3?'#d8d0c0':'#9c9484';g.fillRect(x+Math.floor(h*14),y+Math.floor(hsh(ty+i*3,tx)*14),2,1+(i%2))}}
 if(c==='X'){g.fillStyle='#1a1420';g.fillRect(x,y+5,TS,9);g.fillStyle='#8a5a2e';g.fillRect(x,y+6,TS,7);g.fillStyle='#a86a34';g.fillRect(x,y+7,TS,2);g.fillStyle='#c8a070';g.fillRect(x+12,y+6,3,7);g.fillStyle='#5e3a1c';g.fillRect(x+13,y+8,1,3)}
 if(c==='G'){for(let i=0;i<4;i++){const px=x+1+i*4,h=hsh(tx*4+i,ty);g.fillStyle='#2f9a26';g.fillRect(px,y+5+Math.floor(h*3),1,9);g.fillRect(px+2,y+3+Math.floor(h*4),1,11);g.fillStyle='#7ad24a';g.fillRect(px+1,y+7,1,6)}}
 // がけの 下の かげ
 if(V&&ty===CLIFF+CH){g.fillStyle='rgba(0,30,0,.22)';g.fillRect(x,y,TS,4)}
}
// 大きな 木と 巨石
function drawBigTree(g,x,y){
 // x,y は 根もとの 左上
 g.fillStyle='#1a1420';g.fillRect(x+16,y-6,18,22);g.fillStyle='#7a4a24';g.fillRect(x+17,y-6,16,22);
 g.fillStyle='#5e3a1c';g.fillRect(x+21,y-4,2,18);g.fillRect(x+27,y-2,2,16);
 g.fillStyle='#7a4a24';g.fillRect(x+10,y+12,8,4);g.fillRect(x+32,y+12,9,4);
 const blobs=[[24,-30,22],[10,-20,14],[38,-20,14],[16,-40,13],[32,-42,14],[24,-50,11]];
 blobs.forEach(([bx2,by2,r])=>{g.fillStyle='#1a1420';g.beginPath();g.arc(x+bx2,y+by2,r+1,0,7);g.fill()});
 blobs.forEach(([bx2,by2,r])=>{g.fillStyle='#23861f';g.beginPath();g.arc(x+bx2,y+by2,r,0,7);g.fill()});
 blobs.forEach(([bx2,by2,r])=>{g.fillStyle='#46c236';g.beginPath();g.arc(x+bx2-2,y+by2-2,r-4,0,7);g.fill()});
 blobs.forEach(([bx2,by2,r])=>{g.fillStyle='#a8f05a';g.fillRect(x+bx2-r*.5|0,y+by2-r*.5|0,3,2);g.fillRect(x+bx2-r*.2|0,y+by2-r*.7|0,2,1)});
 for(let i=0;i<5;i++){g.fillStyle='#ff8aa8';g.fillRect(x+8+i*9,y-28+(i%3)*9,2,2)}
}
function drawStone(g,x,y){
 g.fillStyle='#1a1420';g.fillRect(x+3,y-14,10,30);g.fillStyle='#9aa0ac';g.fillRect(x+4,y-13,8,28);
 g.fillStyle='#c4cad4';g.fillRect(x+4,y-13,3,28);g.fillStyle='#6a6e7e';g.fillRect(x+10,y-13,2,28);
 g.fillStyle='#1a1420';g.fillRect(x+5,y-15,6,1);
 g.fillStyle='#46a82c';g.fillRect(x+4,y+12,8,3);g.fillStyle='#8a6a52';g.fillRect(x+6,y-6,3,1);g.fillRect(x+7,y-4,1,3);
}
function drawFire(g,x,y){
 g.fillStyle='#6a6e7e';for(let i=0;i<5;i++)g.fillRect(x+1+i*3,y+12,2,2);
 g.fillStyle='#8a5a2e';g.fillRect(x+3,y+10,10,2);
 const f=Math.floor(T*10)%3;
 const fl=[['.....oo.....','....oyyo....','...oyyyyo...','..oyywwyyo..','..oyywwyyo..','...ooyyoo...'],['....o..o....','....oyyo....','...oyyyyo...','..oyywwyyo..','..oyyywyyo..','...ooyyoo...'],['......o.....','...o.oyo....','...oyyyyo...','..oyywwyyo..','..oyywwyyo..','...ooooo....']][f];
 fl.forEach((r,j)=>{for(let i=0;i<r.length;i++){const ch=r[i];if(ch==='.')continue;g.fillStyle=ch==='o'?'#f05a1a':ch==='y'?'#ffc030':'#fff6c0';g.fillRect(x+2+i,y+4+j,1,1)}});
}
function drawAnnex(g,x,y){const w=2*TS+6,h=2*TS;
 g.fillStyle='#1a1420';g.fillRect(x+2,y+12,w-4,h-12);g.fillStyle='#8a5a2e';g.fillRect(x+3,y+13,w-6,h-14);for(let i=0;i<4;i++){g.fillStyle='#6e4422';g.fillRect(x+3,y+16+i*4,w-6,1)}
 g.fillStyle='#2a1a0a';g.fillRect(x+9,y+16,10,8);g.fillStyle=isNight()?'#e8c060':'#8ac8f4';g.fillRect(x+10,y+17,8,6);g.fillStyle='#2a1a0a';g.fillRect(x+13,y+17,2,6);
 for(let r=0;r<14;r++){g.fillStyle='#1a1420';g.fillRect(x-1,y+r,w+2,1);g.fillStyle=r%4===0?'#a8843a':'#d8b050';g.fillRect(x,y+r,w,1)}}
function drawHouse(g,x,y){
 const w=HOUSE.w*TS,h=HOUSE.h*TS;
 // かべ
 g.fillStyle='#1a1420';g.fillRect(x+3,y+20,w-6,h-20);
 g.fillStyle='#8a5a2e';g.fillRect(x+4,y+21,w-8,h-22);
 for(let i=0;i<5;i++){g.fillStyle='#6e4422';g.fillRect(x+4,y+24+i*5,w-8,1)}
 g.fillStyle='#1a1420';g.fillRect(x+w/2-5,y+h-14,10,14);g.fillStyle='#3a2414';g.fillRect(x+w/2-4,y+h-13,8,13);
 // やね
 for(let r=0;r<24;r++){const half=4+r;g.fillStyle='#1a1420';g.fillRect(x+w/2-half-1,y+r,half*2+2,1);g.fillStyle=r%4===0?'#a8843a':'#d8b050';g.fillRect(x+w/2-half,y+r,half*2,1)}
 g.fillStyle='#1a1420';g.fillRect(x+w/2-29,y+24,58,1);
 for(let i=0;i<8;i++){g.fillStyle='#b08c3a';g.fillRect(x+w/2-24+i*7,y+18,1,5)}
}

// 家具の 絵（へやの 中）
function drawFur(g,id,x,y,ghost){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 if(ghost)g.globalAlpha=.55;
 if(id==='f_carpet'){R('#5a3a1e',2,3,28,26);R('#c89a6a',3,4,26,24);R('#a8784a',6,8,4,3);R('#a8784a',20,12,4,3);R('#a8784a',10,20,4,3);R('#e0b888',14,6,6,2)}
 if(id==='f_bed'){R('#140c18',0,-4,16,36);R('#8a5a2e',1,-3,14,34);R('#e8d890',2,0,12,29);R('#f4ecd8',3,1,10,6);R('#c86a4a',2,14,12,15);R('#a8503a',2,14,12,2);R('#6e4422',1,30,14,2)}
 if(id==='f_tsukue'){R('#140c18',0,-6,32,8);R('#c08850',1,-5,30,4);R('#8a5a2e',1,-1,30,2);R('#140c18',2,1,4,14);R('#8a5a2e',3,1,2,13);R('#140c18',26,1,4,14);R('#8a5a2e',27,1,2,13)}
 if(id==='f_glass'){R('#140c18',1,4,14,10);R('#8a5a2e',2,5,12,8);R('#140c18',3,-4,10,9);R('#f0d0c0',4,-3,8,7);R('#d89a8a',6,-2,1,5);R('#d89a8a',9,-2,1,5);R('#f8e8d8',2,6,4,3);R('#e8b0a0',10,6,4,3)}
 if(id==='f_isu'){R('#140c18',3,-8,10,10);R('#a8643a',4,-7,8,8);R('#140c18',2,2,12,4);R('#c08850',3,3,10,2);R('#140c18',3,6,2,9);R('#140c18',11,6,2,9)}
 if(id==='f_tana'){R('#140c18',0,-16,32,32);R('#8a5a2e',1,-15,30,30);R('#5e3a1c',3,-13,26,10);R('#5e3a1c',3,0,26,11);R('#a0a4b0',6,-9,4,6);R('#eee4cc',14,-10,5,7);R('#d8c070',6,4,6,7);R('#4f9a3a',18,5,5,6)}
 if(id==='f_kazari'){R('#140c18',1,4,14,10);R('#6e4422',2,5,12,8);R('#140c18',3,-6,10,11);R('#a0a4b0',4,-5,8,9);R('#d4d8e0',5,-4,3,3);R('#6a6e7e',8,0,3,3);if(Math.floor(T*3)%2)R('#ffd83a',7,-9,2,2)}
 if(id==='f_lamp'){const f=Math.floor(T*8)%3;R('#140c18',3,0,10,14);R('#a0a4b0',4,1,8,12);R('#6a6e7e',4,9,8,4);R('#ff7a1a',6,-6-f,4,6+f);R('#ffd83a',7,-4-f,2,4);g.globalAlpha=(ghost?.55:1)*.18;R('#ffd83a',-6,-12,28,26);g.globalAlpha=ghost?.55:1}
 if(id==='f_tv'){R('#140c18',0,-14,16,4);R('#8a5a2e',1,-13,14,2);R('#140c18',1,-10,14,18);R('#c89a6a',2,-9,12,16);R('#a8784a',4,-6,3,2);R('#a8784a',9,-2,3,2);R('#e0b888',5,1,4,2)}
 if(id==='f_mushi'){R('#140c18',3,-2,10,14);R('#d4d8e0',4,-1,8,12);R('#8a5a2e',4,-3,8,2);for(let i=0;i<3;i++){const a=T*2+i*2.1;g.globalAlpha=(ghost?.55:1)*(.5+.5*Math.sin(a*1.7));R('#a8f05a',6+Math.round(Math.sin(a)*2)+i,3+Math.round(Math.cos(a)*3),2,2)}g.globalAlpha=ghost?.55:1}
 if(id==='f_window'){R('#140c18',1,4,14,10);R('#8a5a2e',2,5,12,8);R('#140c18',2,-5,12,10);R('#f8c8d0',3,-4,10,8);R('#e890a8',5,-3,2,6);R('#e890a8',9,-3,2,6);R('#fff0f4',4,-4,2,2);R('#f8c8d0',2,6,4,3);R('#f0a8b8',10,6,4,3)}
 if(id==='f_blind'){R('#140c18',0,-14,16,3);R('#8a5a2e',1,-13,14,1);R('#140c18',1,-11,14,20);for(let i=0;i<7;i++)R(i%2?'#c8b070':'#e0cc88',2+i*2,-10,2,18);R('#8a6a3a',2,-4,12,1);R('#8a6a3a',2,3,12,1)}
 if(id==='f_heart'){const f=Math.floor(T*6)%3;R('#140c18',1,4,14,10);R('#6a6e7e',2,5,12,8);R('#140c18',3,-6,10,11);R('#c83a1a',4,-5,8,9);R('#ff7a1a',5,-4,6,6);R('#ffd83a',7,-3-f%2,2,3);g.globalAlpha=(ghost?.55:1)*.16;R('#ff7a1a',-6,-14,28,28);g.globalAlpha=ghost?.55:1}
 if(id==='f_hikari'){const f=(Math.sin(T*3)+1)/2;R('#140c18',3,1,10,13);R('#a0a4b0',4,2,8,11);R('#6a6e7e',4,9,8,4);R('#140c18',4,-7,8,9);R('#5ad8c8',5,-6,6,7);R('#c8fff0',6,-5,2,3);R('#2a9a9a',8,-2,3,3);g.globalAlpha=(ghost?.55:1)*(.14+.08*f);R('#8affee',-8,-16,32,30);g.globalAlpha=ghost?.55:1}
 if(id==='f_fridge'){R('#140c18',1,4,14,10);R('#8a5a2e',2,5,12,8);R('#140c18',3,-8,10,13);R('#b8e0f8',4,-7,8,11);R('#ffffff',5,-6,2,5);R('#7ab0d8',9,-4,2,6);R('#140c18',6,-11,4,4);R('#e0f4ff',7,-10,2,2)}
 if(id==='f_stove'){const f=Math.floor(T*7)%3;R('#140c18',0,-14,32,30);R('#4a3424',1,-13,30,28);R('#6e5038',2,-12,28,3);R('#6e5038',2,-6,4,20);R('#6e5038',26,-6,4,20);R('#140c18',6,-6,20,20);R('#2a1810',7,-5,18,18);R('#c83a1a',9,4,14,7);R('#ff7a1a',10,1-f,12,8);R('#ffd83a',13,3-f,6,5);R('#ff7a1a',4,-10,2,2);R('#ff7a1a',22,-11,3,2);g.globalAlpha=(ghost?.55:1)*.14;R('#ff9a3a',-8,-20,48,40);g.globalAlpha=ghost?.55:1}
 if(ghost)g.globalAlpha=1}
