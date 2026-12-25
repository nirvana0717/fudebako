/* ===== 描く ===== */
const BUSH0=spr(['................','................','................','.......kk.......','.....kkRRk......','....kRR5RRkk....','..kkR55R55RRkk..','.kR5RRR5RR55RRk.','.kRR55RRRRRR5Rk.','..kkkkkkkkkkkk..'].map(r=>r.replace(/k/g,'r'))); // とりおわった 山：ふちどりなしで めだたなく
const STUMP=cvs(16,10,R=>{R('#5a3020',3,5,10,4);R('#a8643a',4,3,8,3);R('#c8d0dc',5,3,6,1);R('#6ac04a',2,7,3,2)});
const SIGN=cvs(14,15,R=>{R('#8a92a8',6,9,2,5);R('#1c2a44',1,1,12,8);R('#00e5ff',2,2,10,1);R('#5affd8',3,4,7,1);R('#5affd8',3,6,5,1)});
function sh(g,x,y,w){g.fillStyle='rgba(20,40,10,.35)';g.fillRect(x-w/2+1,y-1,w-2,1);g.fillRect(x-w/2,y,w,2);g.fillRect(x-w/2+1,y+2,w-2,1)}
function drawSpring(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},on=coreOn('minato'),ph=Math.floor(T*6)%4;// ひろばの ふん水
 R('rgba(20,30,40,.3)',0,28,34,4);R('#140c18',-2,8,36,22);R(on?'#e8eef6':'#9aa2b0',-1,9,34,20);R(on?'#ffffff':'#b4bcc8',-1,9,34,3);R('#6a7288',-1,26,34,3);R(on?'#2aa4e0':'#4a7a90',3,13,26,12);R(on?'#7ad8ff':'#7aa0b0',4,14,24,2);if(!on){R('#4a9a3a',2,24,6,3);R('#646c78',22,9,4,5);R('#74c85a',28,8,4,3)}
 R('#140c18',12,-4,8,20);R(on?'#c8d0dc':'#8a92a0',13,-3,6,18);R('#140c18',9,2,14,4);R(on?'#e8eef6':'#9aa2b0',10,3,12,2);
 if(on){R('#e8f8ff',15,-14-(ph%2),2,12);for(let i=0;i<3;i++){const k=(ph+i)%4;R('#a8ecff',12-i*4,-10+i*6+k,2,3);R('#a8ecff',18+i*4,-10+i*6+k,2,3)}R('#ffffff',6+ph*4,18,4,1)}else{R('#bfe8ff',20,5+((Math.floor(T*14))%9),1,3);R('#e8f8ff',18,17,5,1)}}
function drawBench(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 R('rgba(20,30,40,.35)',2,13,28,3);R('#140c18',0,1,32,14);R('#4a5674',1,2,30,12);R('#8a98ba',1,2,30,4);R('#00e5ff',3,10,26,1);R('#2e3850',1,12,30,2);R('#140c18',11,-9,11,11);R('#1c2a44',12,-8,9,8);R('#5affd8',13,-7,5,1);R('#5affd8',13,-5,7,1);R(Math.floor(T*2)%2?'#ff4ad8':'#8a2a78',13,-3,3,1);
 g.drawImage(ICS.gear,x,y-7);g.drawImage(ICS.pipe,x+20,y-9)}
function lotOutline(g,L,ox,oy){const x=L.x*TS+ox,y=L.y*TS+oy,w=L.w*TS,h=L.h*TS;g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<w;i+=4){g.fillRect(x+i,y,2,1);g.fillRect(x+i,y+h-1,2,1)}for(let i=0;i<h;i+=4){g.fillRect(x,y+i,1,2);g.fillRect(x+w-1,y+i,1,2)}}
function drawKamado(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};// キッチン
 R('#140c18',-1,-1,18,17);R('#e8eef6',0,0,16,15);R('#b4c0d2',0,12,16,3);R('#1c2030',1,1,14,5);const f=Math.floor(T*4)%2;R(f?'#ff7a3a':'#ff5a2a',2,2,5,3);R('#ffb060',3,3,3,1);R('#4a5068',9,2,5,3);R('#8a92a8',3,8,10,4);R('#ffe9a8',4,9,8,2);R('#5affd8',2,13,2,1);R('#ffd83a',12,13,2,1);R('#140c18',8,-5,7,6);R('#c8d0dc',9,-4,5,4);
 if(Math.floor(T*2)%2){g.fillStyle='rgba(230,240,255,.5)';g.fillRect(x+10+Math.round(Math.sin(T*3)),y-9-Math.floor(T*6)%4,3,2)}}
function drawFirePit(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};R('#140c18',0,4,16,12);R('#5a6480',1,5,14,10);R('#1c2030',3,7,10,5);R('#4a5068',4,8,8,1);R('#4a5068',4,10,8,1)}

// 地図の 上の 外がわ：上の はしの 絵を くりかえして、だんだん 暗く
function outTop(g,ox,oy,u0,u1){for(let r=Math.ceil(oy/TS);r>=1;r--){const y=oy-r*TS;for(let tx=u0;tx<u1;tx++){const x=tx*TS+ox,c=MAP[0][tx];if(c==='T'){if(CUR==='dump')drawJunk(g,tx,-r,x,y);else{const w=wallSpr(tx,r);g.fillStyle='#20242e';g.fillRect(x,y,TS,TS);g.drawImage(w,x-(w.width>16?1:0),y+TS-w.height+2)}}else drawTile(g,tx,0,x,y)}}
 for(let r=Math.ceil(oy/TS);r>=1;r--){g.fillStyle=`rgba(10,12,22,${Math.min(.86,.38+r*.12)})`;g.fillRect(0,oy-r*TS,BW,TS)}}
let OX=0,OY=0;
let bookSpr=null;
function render(){
 const g=bx;g.imageSmoothingEnabled=false;
 const camX=Math.round(Math.max(0,Math.min(MW*TS-BW,P.x-BW/2))),camY=Math.round(Math.min(Math.max(0,Math.min(MH*TS-BH+20,P.y-BH*.55)),P.y-BH*.42)); // 地図の 上の はしでも、上の 表示に かくれない
 let ox=MW*TS<BW?Math.floor((BW-MW*TS)/2):-camX,oy=MH*TS<BH?Math.floor((BH-MH*TS)/2):-camY;if(MH*TS<BH&&MH*TS>BH*.7)oy=Math.max(oy,Math.round(BH*.42-P.y));if(SHAKE>0){const a=Math.ceil(SHAKE*12);ox+=Math.round((Math.random()*2-1)*a);oy+=Math.round((Math.random()*2-1)*a)};OX=ox;OY=oy;
 {const py=P.y+oy;const low=render.low?py<BH*.46:py<BH*.32;if(low!==render.low){render.low=low;$('game').classList.toggle('hudlow',low)}}
 g.fillStyle=MAPS[CUR].cave?'#10131c':CUR==='dome'?'#123a1c':CUR==='minato'||CUR==='machi'?'#1c2a3a':'#20242e';g.fillRect(0,0,BW,BH);const V=CUR==='machi';
 const t0=Math.max(0,Math.floor(-oy/TS)-1),t1=Math.min(MH,Math.ceil((BH-oy)/TS)+3),u0=Math.max(0,Math.floor(-ox/TS)-1),u1=Math.min(MW,Math.ceil((BW-ox)/TS)+1);
 for(let ty=t0;ty<t1;ty++)for(let tx=u0;tx<u1;tx++){const c=MAP[ty][tx];const x=tx*TS+ox,y=ty*TS+oy;if(c==='Q'||c==='K'){grass(g,x,y,tx,ty);continue}drawTile(g,tx,ty,x,y)}
 if(oy>0&&MH*TS>BH*.7)outTop(g,ox,oy,u0,u1);
 if(MAPS[CUR].dark){g.fillStyle=CUR==='dome'?'rgba(0,40,20,.12)':'rgba(40,20,60,.16)';g.fillRect(0,0,BW,BH)}
 // 畑・わき水・作業台
 for(const q of MAPS[CUR].spr)drawSpring(g,q.x*TS+ox,q.y*TS+oy);
 if(V)for(const L of LOTS)if(!S.built[L.id]&&S.q>=Q_HOUSE)lotOutline(g,L,ox,oy);
 // おちている物
 for(const d of S.drops){if(!needOk(d.id))continue;const x=Math.round(d.x+ox),y=Math.round(d.y+oy);if(x<-10||y<-10||x>BW+10||y>BH+10)continue;sh(g,x,y,6);const s=ICS[d.id]||ICS.junk;g.drawImage(s,x-6,y-s.height+1+Math.round(Math.sin(T*3+d.x)*.6))}
 const L=[];
 for(let ty=t0;ty<t1;ty++)for(let tx=u0;tx<u1;tx++){const c=MAP[ty][tx];
  if(c==='M')L.push({y:ty*TS+TS,f:()=>drawStone(g,tx*TS+ox,ty*TS+oy)});
  if(c==='N')L.push({y:ty*TS+TS,f:()=>drawPalm(g,tx*TS+ox,ty*TS+oy,S.bpick[tx+','+ty]||S.banD&&S.banD[CUR+':'+tx+','+ty]===S.day)});
  if(c==='U')L.push({y:ty*TS+TS,f:()=>drawKuriTree(g,tx*TS+ox,ty*TS+oy,S.kuriD&&S.kuriD[tx+','+ty]===S.day)});
  if('TRBO'.includes(c))L.push({y:ty*TS+TS,f:()=>{const x=tx*TS+ox,y=ty*TS+oy,key=tx+','+ty;
   if(c==='O'){g.drawImage(BOULDERC,x-2+(brkHits[key]?Math.round(Math.sin(T*40)):0),y+TS-BOULDER.height+1);if(cnt('hammer')&&isMagic(MAGIC_R,CUR,tx,ty))magicSpark(g,x+8,y+TS-BOULDER.height+4,tx)}else if(c==='T'){if(S.chop[key]&&treeCut(CUR,tx,ty)==='magic'){g.fillStyle='#2a7a22';g.fillRect(x+7,y+9,2,6);g.fillStyle='#8ad83a';g.fillRect(x+4,y+8,4,3);g.fillRect(x+9,y+6,4,3);}else if(S.chop[key])g.drawImage(STUMP,x,y+TS-STUMP.height);else if(CUR==='dump'&&!treeCut(CUR,tx,ty))drawJunk(g,tx,ty,x,y);else{const sh2=chopHits[key]?Math.round(Math.sin(T*40)):0;{const cu=treeCut(CUR,tx,ty),TR=cu?TREEC:wallSpr(tx,ty);g.drawImage(TR,x+sh2-(TR.width>16?1:0),y+TS-TR.height+2);if(cu==='magic'&&cnt('cutter'))magicSpark(g,x+8,y+TS-TR.height+8,tx)}}}
   else if(c==='R')g.drawImage(ROCK,x,y+TS-ROCK.height);else g.drawImage(S.bpick[key]?BUSH0:BUSH,x,y+TS-BUSH.height)}})}
 if(CUR==='metro'||CUR==='shelter'){const[NL,nk]=NCH();NL.forEach(([nx,ny],i)=>L.push({y:(ny+1)*TS-2,f:()=>{const x=nx*TS+ox,y=ny*TS+oy,on=S[nk]&&S[nk][i];g.fillStyle='#120c10';g.fillRect(x+3,y+5,10,10);g.fillStyle='#2a2028';g.fillRect(x+4,y+6,8,9);g.fillStyle='#5a4a52';g.fillRect(x+2,y+14,12,2);if(on){const f=Math.floor(T*8+i)%3;g.fillStyle='#8a92a8';g.fillRect(x+7,y+8,2,5);g.fillRect(x+5,y+13,6,1);g.fillStyle=f?'#ffe680':'#fff4b0';g.fillRect(x+5,y+3,6,6);g.fillStyle='#fff';g.fillRect(x+6,y+4,2,2)}else if(Math.floor(T*1.5+i)%3===0){g.fillStyle='rgba(255,230,140,.7)';g.fillRect(x+7,y+9,2,2)}}}));}
 for(const q of MAPS[CUR].ben)L.push({y:(q.y+1)*TS,f:()=>drawBench(g,q.x*TS+ox,q.y*TS+oy)});
 if(V)L.push({y:(PIL.y+2)*TS,f:()=>drawPil(g,PIL.x*TS+ox,PIL.y*TS+oy)});
 if(V)L.push({y:(FMP.y+1)*TS,f:()=>drawFM(g,FMP.x*TS+ox,FMP.y*TS+oy)});
 if(V&&S.comp.kai)L.push({y:(IKESU.y+1)*TS,f:()=>{const x=IKESU.x*TS+ox,y=IKESU.y*TS+oy,w=IKESU.w*TS,R=(c,a,b,ww,hh)=>{g.fillStyle=c;g.fillRect(x+a,y+b,ww,hh)};R('#140c18',0,-6,w,TS+6);R('#3a7ad8',1,-5,w-2,TS+4);R('#7ab0ff',1,-5,w-2,3);R('#2a5aa8',1,8,w-2,6);const n=Object.values(S.ikesu||{}).reduce((a,b)=>a+b,0);for(let i=0;i<Math.min(n,4);i++){R('#ffffff',3+i*7,-9,6,6);R('#ff8a3a',5+i*7,-7,2,2)}R('#ffd83a',w/2-3,3,6,4)}});
 if(V){for(const Lh of LOTS){L.push({y:(Lh.y+Lh.h)*TS,f:()=>{if(S.built.ie2)drawAnnex(g,(Lh.x+Lh.w)*TS+4+ox,Lh.y*TS+oy);drawHouse(g,Lh.x*TS+ox,Lh.y*TS+oy)}});
  if(!S.built[Lh.id]&&S.q>=Q_HOUSE)L.push({y:(Lh.y+Lh.h)*TS+1,f:()=>g.drawImage(SIGN,(Lh.x+3)*TS+ox,(Lh.y+Lh.h)*TS-13+oy)})}}
 drawEvs(g,ox,oy,L);
 for(const m of MOBS)if(MDEF[m.k]&&MDEF[m.k].boss&&['crouch','raise','rise','tail'].includes(m.st))L.push({y:m.y+200,f:()=>{const x=Math.round(m.x+ox),y=Math.round(m.y+oy)-(m.k==='lion'?68:m.k==='mother'?72:m.k==='baku'?56:m.k==='gabu'?50:56),b=Math.floor(T*12)%2;g.fillStyle='#140c18';g.fillRect(x-3,y-1,7,12);g.fillRect(x-3,y+12,7,5);g.fillStyle=b?'#ff4a3a':'#ec2a2a';g.fillRect(x-1,y,3,9);g.fillRect(x-1,y+13,3,3)}});
 for(const m of MOBS)L.push({y:m.y,f:function F(){if(m.big&&!F.z){F.z=1;const X=Math.round(m.x+ox),Y=Math.round(m.y+oy);g.save();g.translate(X,Y);g.scale(1.8,1.8);g.translate(-X,-Y);F();g.restore();F.z=0;const w=30;g.fillStyle='#140c18';g.fillRect(X-w/2-1,Y+2,w+2,5);g.fillStyle='#ff6a3a';g.fillRect(X-w/2,Y+3,Math.max(0,Math.round(w*m.hp/m.hpM)),3);return}const x=Math.round(m.x+ox),y=Math.round(m.y+oy);if(x<-20||x>BW+20||y<-20||y>BH+30)return;const moving=m.vx||m.vy,fr=moving?Math.floor(T*8)%2:0;
  if(m.hurt>0&&Math.floor(T*30)%2)return;
  if(m.k==='baku'){const fi=m.f>0?0:1,R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(a),Math.round(b),w,h)},hh=Math.round(m.h||0);
   for(const b of m.bul){const bx=b.x+ox,by=b.y+oy;R('#5a2a7a',bx-3,by-3,6,6);R('#b06ae8',bx-2,by-2,4,4);R('#f0d0ff',bx-1,by-2,1,1)}
   const sq=m.st==='crouch'?4:m.st==='stun'?2:0,w0=GAMA[0].width,h0=GAMA[0].height-sq;
   g.fillStyle='rgba(20,30,10,.4)';const sr=m.st==='air'?Math.max(8,20-hh/5):20;g.fillRect(x-sr,y-2,sr*2,4);
   if(m.st==='air'&&hh>20){R('#ec2a2a',x-1,y-12,3,6)}
   g.drawImage(GAMA[fi],x-w0/2-(sq),y-h0-hh,w0+sq*2,h0);
   if(m.sl){if(Math.floor(T*1.5)%2){g.fillStyle='#fff';g.font='bold 9px monospace';g.fillText('z',x+18,y-h0-4)}return}
   if(m.st==='tongue'||m.st==='tongue0'){const tl=m.tl||0;g.strokeStyle='#c8d0dc';g.lineWidth=4;g.beginPath();g.moveTo(x,y-10);g.lineTo(x+m.dx*tl,y-10+m.dy*tl);g.stroke();R('#ff7a90',x+m.dx*tl-3,y-10+m.dy*tl-3,6,6);if(m.st==='tongue0')R('#ec2a2a',x-1,y-h0-14,3,7)}
   if(m.st==='spit'){for(let i=0;i<3;i++)R('#b06ae8',x-6+i*5+Math.sin(T*20+i)*1,y-h0-4-i*2,3,3)}
   if(m.st==='stun'){g.fillStyle='#ffd83a';for(let k=0;k<3;k++){const a=T*5+k*2.1;g.fillRect(Math.round(x+Math.cos(a)*14),Math.round(y-h0-6+Math.sin(a)*3),2,2)}}
   return}
  if(m.k==='gabu'){const fi=m.f>0?0:1,R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(a),Math.round(b),w,h)};
   if(m.st==='dive'||m.sl){const r=Math.floor(T*2)%3;R('#a8e4ff',x-10-r,y-1,6+r*2,1);R('#a8e4ff',x+5,y-1+((Math.floor(T*2)+1)%2),5,1);R('#1a6a34',x-9,y-5,18,5);R('#2e9a4a',x-7,y-7,14,4);R('#ff8ac0',x-11,y-6,3,3);R('#ff8ac0',x+9,y-5,3,3);R('#ffd83a',x-5,y-4,2,2);R('#ffd83a',x+3,y-4,2,2);R('#140c18',x-5+(m.f>0?1:0),y-4,1,2);R('#140c18',x+3+(m.f>0?1:0),y-4,1,2);if(m.sl&&Math.floor(T)%4===0)R('#fff',x+8,y-9,1,1);return}
   if(m.st==='rise'){for(let i=0;i<5;i++){const a=T*8+i*1.3;R('#d8f4ff',x+Math.cos(a)*12,y-2+Math.sin(a)*3,2,2)}R('#2a6a22',x-8,y-8,16,6);R('#ffd83a',x-5,y-7,2,2);R('#ffd83a',x+3,y-7,2,2);R('#ec2a2a',x-1,y-26,3,7);R('#ec2a2a',x-1,y-17,3,2);return}
   const open=m.st==='lunge'||m.st==='rise',s2=(open?WANIO:WANI)[fi],sx=m.st==='tail'?Math.round(Math.sin(T*40)*2):0;
   g.fillStyle='rgba(20,40,10,.35)';g.fillRect(x-18,y-2,36,4);g.drawImage(s2,x-Math.round(s2.width/2)+sx,y-s2.height+2);
   if(m.st==='tail'){R('#ec2a2a',x-1,y-48,3,7);R('#ec2a2a',x-1,y-39,3,2)}
   if(m.st==='stun'){g.fillStyle='#ffd83a';for(let k=0;k<3;k++){const a=T*5+k*2.1;g.fillRect(Math.round(x+Math.cos(a)*12),Math.round(y-40+Math.sin(a)*3),2,2)}}
   return}
  if(BOSS2[m.k]){const B=BOSS2[m.k],R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(a),Math.round(b),w,h)},hh=Math.round(m.h||0);
   if(m.bul)for(const b of m.bul){const bx=b.x+ox,by=b.y+oy;if(b.fire){R('#c8361a',bx-3,by-3,6,6);R('#ffb030',bx-2,by-2,4,4);R('#fff8c0',bx-1,by-1,2,2)}else{R('#a8e4ff',bx-3,by-3,6,6);R('#ffffff',bx-1,by-2,2,2)}}
   const sx=['raise','dive0','spit0','rush0','sweep0','bub0','wind'].includes(m.st)?Math.round(Math.sin(T*50)*1.5):0;
   g.fillStyle='rgba(20,20,30,.35)';const sr=B.w/2-4;g.fillRect(x-sr,y-2,sr*2,4);
   const img=B.s[m.f>0?0:1];const fl=B.fly&&!m.sl?Math.sin(T*10)*2:0;g.drawImage(img,x-B.w/2+sx,y-B.h-hh+fl,B.w,B.h);
   if(m.sl){if(Math.floor(T*1.5)%2){g.fillStyle='#fff';g.font='bold 9px monospace';g.fillText('Zzz',x+B.w/2-6,y-B.h-4)}return}
   if(sx){R('#ec2a2a',x-1,y-B.h-hh-14,3,7);R('#ec2a2a',x-1,y-B.h-hh-5,3,2)}
   if(['stuck','tired','stun'].includes(m.st)){g.fillStyle='#ffd83a';for(let k=0;k<3;k++){const a=T*5+k*2.1;g.fillRect(Math.round(x+Math.cos(a)*14),Math.round(y-B.h-hh-4+Math.sin(a)*3),2,2)}}
   if(m.st==='sweep'){g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=3;g.beginPath();g.arc(x,y-10,46,0,6.3);g.stroke()}
   return}
  if(m.st){const s2=BULL[m.f>0?0:1],sx=m.st==='wind'?Math.round(Math.sin(T*50)*1.5):0;g.fillStyle='rgba(20,30,40,.35)';g.fillRect(x-18,y-2,36,4);g.drawImage(s2,x-Math.round(s2.width/2)+sx,y-s2.height+1);if(!m.sl&&Math.floor(T*6)%2){g.fillStyle='rgba(90,90,110,.6)';g.fillRect(x+(m.f>0?-17:13),y-s2.height-3-Math.floor(T*8)%4,4,3)}
   if(m.sl){g.fillStyle='#fff';g.font='bold 8px monospace';g.fillText('Zzz',x+12,y-34-Math.floor(T*2)%3)}
   if(m.st==='wind'){g.fillStyle='#ec2a2a';g.fillRect(x-1,y-46,3,7);g.fillRect(x-1,y-37,3,2)}
   if(m.st==='stun'){g.fillStyle='#ffd83a';for(let k=0;k<3;k++){const a=T*5+k*2.1;g.fillRect(Math.round(x+Math.cos(a)*10),Math.round(y-36+Math.sin(a)*3),2,2)}}
   return}
  if(m.k==='otodoke'){const s=(m.f>0?RAB:RABL)[fr];sh(g,x,y,8);g.drawImage(s,x-6,y-s.height+(moving&&fr?-1:0))}
  else if(m.k==='snake'){const s=HEBI[m.f>0?0:1];sh(g,x,y,9);g.drawImage(s,x-6,y-s.height+(fr?-1:0));if(m.angry||Math.hypot(P.x-m.x,P.y-m.y)<70){g.fillStyle='#ec2a2a';g.fillRect(x-1,y-16,2,4);g.fillRect(x-1,y-11,2,1)}}
  else if(m.k==='pyon'||m.k==='slime'){const s=(m.k==='slime'?DOKU:KAERU)[m.f>0?0:1],hop=moving?Math.abs(Math.sin(T*10))*4:0;sh(g,x,y,7);g.drawImage(s,x-6,y-s.height-Math.round(hop));if(m.k==='slime'&&(m.angry||Math.hypot(P.x-m.x,P.y-m.y)<70)){g.fillStyle='#ec2a2a';g.fillRect(x-1,y-16,2,4);g.fillRect(x-1,y-11,2,1)}}
  else if(m.k==='karasu'){const s=OUMU[m.f>0?0:1];sh(g,x,y,7);g.drawImage(s,x-6,y-s.height+(fr?-1:0))}
  else if(SPR2[m.k]){const Q=SPR2[m.k],s=Q.s[m.f>0?0:1],fly=Q.fly?8+Math.sin(T*8+m.x)*3:0;if(Q.glow){g.globalAlpha=.25+.2*Math.sin(T*5+m.x);g.fillStyle='#d8ff6a';g.beginPath();g.arc(x,y-Q.h/2-fly,9,0,7);g.fill();g.globalAlpha=1}else sh(g,x,y,7);g.drawImage(s,x-Q.w/2,y-Q.h-fly,Q.w,Q.h);drawShield(g,m,x,y);if(!MDEF[m.k].flee&&(m.angry||Math.hypot(P.x-m.x,P.y-m.y)<70)){g.fillStyle='#ec2a2a';g.fillRect(x-1,y-Q.h-fly-8,2,4);g.fillRect(x-1,y-Q.h-fly-3,2,1)}}
  else if(m.k==='hato'){const s=BIRD[m.f>0?0:1];sh(g,x,y,7);g.drawImage(s,x-6,y-s.height+(fr?-1:0))}
  else{const s=BOAR[m.f>0?0:1];sh(g,x,y,13);g.drawImage(s,x-8,y-s.height+(fr?-1:0));if(m.angry||Math.hypot(P.x-m.x,P.y-m.y)<70){g.fillStyle='#ec2a2a';g.fillRect(x-1,y-18,2,4);g.fillRect(x-1,y-13,2,1)}}}});
 if(VIS&&!VIS.real){const c=VIS.c;L.push({y:c.y,f:()=>{const x=Math.round(c.x+ox),y=Math.round(c.y+oy),fr=c.mv?Math.floor(T*8)%2:0,s2=(CDEF[c.k]||CDEF.pico).spr()[c.dir||'d'][fr];sh(g,x,y,10);g.drawImage(s2,x-Math.round(s2.width/2),y-s2.height+(fr?-1:0))}})}
 roboDraw(g,ox,oy,L);
 for(const c of compHere())L.push({y:c.y,f:()=>{const x=Math.round(c.x+ox),y=Math.round(c.y+oy),fr=c.mv?Math.floor(T*8)%2:0,s2=(CDEF[c.k]||CDEF.pico).spr()[c.dir||'d'][fr];sh(g,x,y,c.k==='gad'?16:c.k==='pico'?8:10);g.drawImage(s2,x-Math.round(s2.width/2),y-s2.height+(fr?-1:0));sqMark(g,c.k,x,y-s2.height);if(c.sl&&['mio','hana','kai'].includes(c.k))zzz(g,x+4,y-s2.height+2,7)}});
 function zzz(g,x,y,k){const t=(T*.8+k*.37)%1;g.globalAlpha=1-t;g.fillStyle='#fff';g.strokeStyle='#2a2040';g.lineWidth=2;g.font='bold 9px monospace';const s=['z','Z'];for(let j=0;j<2;j++){const tt=(t+j*.5)%1;g.globalAlpha=1-tt;const xx=x+tt*8+j*3,yy=y-tt*12;g.strokeText(s[j],xx,yy);g.fillText(s[j],xx,yy)}g.globalAlpha=1}
 if(himiOn())L.push({y:HIMI.y*TS+1,f:()=>{const x=HIMI.x*TS+ox,y=HIMI.y*TS+oy;g.fillStyle='rgba(255,230,120,'+(.35+Math.sin(T*4)*.2)+')';g.fillRect(x+2,y+4,12,9);g.fillStyle='#fff6a0';for(let k=0;k<3;k++){const a=T*3+k*2.1;g.fillRect(Math.round(x+8+Math.cos(a)*7),Math.round(y+8+Math.sin(a)*4)-2,2,2)}}});
 if(CUR==='machi')L.push({y:(KAO.y+1)*TS,f:()=>{const x=KAO.x*TS+ox,y=KAO.y*TS+oy+2;drawKao(g,x,y);sqMark(g,'kao',x+8,y-12)}});
 if(CUR==='machi'&&S.vh)for(const i in S.vh){const[hx,hy]=S.vh[i];L.push({y:(hy+2)*TS,f:()=>drawVH(g,+i,hx*TS+ox,hy*TS+oy-2)})}
 if(hideOn())L.push({y:S.hide.y*TS+14,f:()=>{const x=S.hide.x*TS+8+ox,y=S.hide.y*TS+14+oy,s2=VILL[2].d[0],near=Math.hypot(P.x-S.hide.x*TS-8,P.y-S.hide.y*TS-14)<56;g.drawImage(s2,x-6,y-Math.round(s2.height*.8)+4,Math.round(s2.width*.8),Math.round(s2.height*.8));g.drawImage(BUSH,x-BUSH.width/2,y-BUSH.height+3);if(near&&Math.floor(T*3)%2){g.fillStyle='#ffd83a';g.font='bold 9px monospace';g.fillText('…？',x-6,y-20)}}});
 for(const v of VILLS)L.push({y:v.y,f:()=>{const x=Math.round(v.x+ox),y=Math.round(v.y+oy),fr=v.mv?Math.floor(T*6)%2:0,s2=VILL[v.i][v.dir][fr];sh(g,x,y,10);if(v.i===2){g.drawImage(s2,x-6,y-Math.round(s2.height*.8),Math.round(s2.width*.8),Math.round(s2.height*.8))}else g.drawImage(s2,x-8,y-s2.height);if(!(S.flags.vt&&S.flags.vt[v.i])&&Math.floor(T*2)%2){g.fillStyle='#ffd83a';g.font='bold 10px monospace';g.fillText('！',x-4,y-s2.height-3)}sqMark(g,'v'+v.i,x,y-s2.height-(S.flags.vt&&S.flags.vt[v.i]?0:10));if(v.sl)zzz(g,x+4,y-s2.height+2,v.i)}});
 if(V)L.push({y:(SHOPP.y+2)*TS,f:()=>{drawStall(g,SHOPP.x*TS+ox,SHOPP.y*TS+oy);const son=coreOn('dump'),s=MONK[son&&Math.floor(T*2)%2?0:1];if(!son)g.globalAlpha=.6;g.drawImage(s,SHOPP.x*TS+ox+10,SHOPP.y*TS+oy+5+(son?Math.floor(T*3)%2:2));g.globalAlpha=1;if(!son){g.fillStyle='rgba(20,24,40,.5)';g.fillRect(SHOPP.x*TS+ox,SHOPP.y*TS+oy-8,32,38)}else if(!S.flags.shop)evMark(g,SHOPP.x*TS+ox+16,SHOPP.y*TS+oy-8);else sqMark(g,'saru',SHOPP.x*TS+ox+16,SHOPP.y*TS+oy+4)}});
 if(V)townDraw(g,ox,oy,L);if(V&&bellOn())L.push({y:(BELL.y+1)*TS-1,f:()=>drawBell(g,BELL.x*TS+ox,BELL.y*TS+oy)});
 L.push({y:P.y,f:()=>drawPlayer(g,ox,oy-(gtOn()?39:0))});
 for(const k of SPARK)L.push({y:1e9,f:()=>{g.fillStyle=k.t>.6?'#fff6a0':'#ff9a30';g.fillRect(Math.round(k.x+ox),Math.round(k.y+oy),1,1)}});
 if(CUR==='ie'&&S.built.ie){const K=ieKit();L.push({y:(K.k.y+1)*TS-.5,f:()=>drawKamado(g,K.k.x*TS+ox,K.k.y*TS+oy)})}
 if(CUR==='ie'){for(const f of S.fur||[])if(FUR[f.id].walk&&!(PLACE&&PLACE.from===f))drawFur(g,f.id,f.x*TS+ox,f.y*TS+oy);for(const f of S.fur||[])if(!FUR[f.id].walk&&!(PLACE&&PLACE.from===f))L.push({y:(f.y+FUR[f.id].h)*TS-1,f:()=>drawFur(g,f.id,f.x*TS+ox,f.y*TS+oy)});
  if(PLACE){const sp=placeSpot(),d=FUR[PLACE.id];g.fillStyle=sp.ok?'rgba(120,255,120,.35)':'rgba(255,80,80,.35)';g.fillRect(sp.tx*TS+ox,sp.ty*TS+oy,d.w*TS,d.h*TS);L.push({y:9999,f:()=>drawFur(g,PLACE.id,sp.tx*TS+ox,sp.ty*TS+oy,1)})}}
 if(CUR==='shelter')caveDeco(g,ox,oy,L);
 L.sort((a,b)=>a.y-b.y);L.forEach(o=>o.f());
 if(MOBS.some(m=>Math.hypot(m.x-P.x,m.y-P.y)<(m.st?110:64)))FIGHT_T=Math.max(FIGHT_T,T-1.5);
 if(S){const fight=T-(S.hurtT||-9)<3||MOBS.some(m=>['bull','gabu','baku'].includes(m.k)&&m.hp>0&&Math.hypot(m.x-P.x,m.y-P.y)<220),rh=S.hp/S.hpMax,low=rh<.3||S.mz<30;if(!S.flags.gvx){S.flags.gvx=1;S.gv=1}const on=S.gv!==0||low||fight||performance.now()-(tire.t||-9e9)<2500;render.ga=Math.max(0,Math.min(1,(render.ga||0)+(on?.15:-.08)));
  const gb=$('gbox');gb.classList.toggle('on',render.ga>.5||on);{const bo=$('boss');gb.style.marginTop=bo.classList.contains('on')?(bo.offsetHeight+6)+'px':'0'}gb.classList.toggle('low',low);
  $('gbo').style.width=Math.max(0,rh*100)+'%';$('gbm').style.width=Math.max(0,S.mz)+'%';$('gbon').textContent=Math.round(rh*100);$('gbmn').textContent=Math.round(S.mz);$('gblv').textContent=lv()>=LVMAX?LVMAX+' MAX':lv();$('gbx').style.width=(lv()>=LVMAX?100:Math.min(100,(S.hx||0)/hNext()*100))+'%';
  $('gbo').parentNode.parentNode.classList.toggle('lw',rh<.3);$('gbm').parentNode.parentNode.classList.toggle('lw',S.mz<30)}
 {const c=chizuPos();if(c){const x=Math.round(c[0]+ox),y=Math.round(c[1]+oy);g.fillStyle='#5a5a5a';g.fillRect(x-6,y-3,12,7);g.fillStyle='#8a8070';g.fillRect(x-5,y-2,10,5);g.fillStyle='#3a3028';g.fillRect(x-3,y-2,2,1);g.fillRect(x+1,y,3,1);g.fillRect(x-1,y+1,2,1);const st=[[-8,-1],[-6,-5],[-1,-6],[4,-5],[7,-1],[5,4],[-1,5],[-6,4]];for(const[dx,dy]of st){g.fillStyle='#2a2a2a';g.fillRect(x+dx-1,y+dy-1,4,3);g.fillStyle='#9a9a92';g.fillRect(x+dx-1,y+dy-1,3,2)}g.fillStyle='#5a3418';g.fillRect(x-4,y-1,6,2);g.fillRect(x,y+1,5,1)}}
 drawSparkles(g,ox,oy,t0,t1,u0,u1);
 {const tg=updAB.t;if(tg&&!talking()&&!busy()){const x=Math.round(tg.x+ox),y=Math.round(tg.ry+oy-4+Math.sin(T*6)*1.5);g.fillStyle='#140c18';g.fillRect(x-4,y-5,9,2);g.fillRect(x-3,y-3,7,2);g.fillRect(x-2,y-1,5,2);g.fillRect(x-1,y+1,3,1);g.fillStyle='#7aea5a';g.fillRect(x-3,y-4,7,1);g.fillRect(x-2,y-2,5,1);g.fillRect(x-1,y,3,1)}}
 drawEB(g,ox,oy);for(const s of SHOTS){if(s.gun){drawShot(g,s,ox,oy);continue}if(s.beam){const l=Math.hypot(s.vx,s.vy)||1;for(let i=3;i>=0;i--){g.fillStyle=i?'#5affd8':'#fff';g.fillRect(Math.round(s.x+ox-s.vx/l*i*2-1),Math.round(s.y+oy-s.vy/l*i*2-1),2,2)}continue}const sp=ICS[s.id];if(s.boom){g.save();g.translate(Math.round(s.x+ox),Math.round(s.y+oy));g.rotate(T*18);g.drawImage(sp,-6,-6);g.restore()}else g.drawImage(sp,Math.round(s.x+ox)-6,Math.round(s.y+oy)-6)}
 // こうか
 drawGunHud(g,ox,oy);drawSwing(g,ox,oy);
 for(const f of FX){const x=Math.round(f.x+ox),y=Math.round(f.y+oy);
  if(f.k==='book'){const im=bookSpr||(bookSpr=spr(PXI.book));const up=Math.min(1,(1.2-f.t)*6),yy=y-Math.round(up*6)-(f.t<.3?Math.round((.3-f.t)*20):0);g.globalAlpha=Math.min(1,f.t*4);g.drawImage(im,x-Math.floor(im.width/2),yy-im.height);if(Math.floor(T*8)%2)g.fillStyle='#fff6a0',g.fillRect(x+6,yy-im.height-2,1,1),g.fillRect(x-7,yy-im.height+1,1,1);g.globalAlpha=1}
  else if(f.k==='say'){const cx=Math.round(f.c.x+ox),cy=Math.round(f.c.y+oy)-30;g.font='bold 8px monospace';const w=Math.ceil(g.measureText(f.v).width)+8;g.fillStyle='#5a3418';g.fillRect(cx-w/2-1,cy-10,w+2,13);g.fillStyle='#fffdf4';g.fillRect(cx-w/2,cy-9,w,11);g.fillRect(cx-1,cy+2,3,2);g.fillStyle='#5a3418';g.fillRect(cx,cy+4,1,1);g.textAlign='center';g.fillStyle='#c8503a';g.fillText(f.v,cx,cy-1)}
  else if(f.k==='num'){g.font='bold 8px monospace';g.textAlign='center';g.fillStyle='#140c18';g.fillText(f.v,x+1,y-(1-f.t)*10+1);g.fillStyle=f.bad?'#ff4a4a':f.good===1?'#ffb03a':f.good===2?'#6ad0ff':f.good===3?'#c86aff':'#fff';g.fillText(f.v,x,y-(1-f.t)*10)}
  else if(f.k==='burst'){const r=Math.round((1-f.t/.22)*7)+2;g.fillStyle='#fff6a0';for(let i=0;i<8;i++){const a=i*.785+.39;g.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r),2,2)}g.fillStyle='#ffffff';g.fillRect(x-2,y-2,5,5)}
  else if(f.k==='poof'||f.k==='dust'){g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<8;i++){const a=i*.785,r=(1-f.t)*(f.k==='dust'?30:14);g.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y+Math.sin(a)*r*.6),2,2)}}
  else if(f.k==='water'){g.fillStyle='#a8e4ff';for(let i=0;i<6;i++){const a=i*1.05,r=(1-f.t)*10;g.fillRect(Math.round(x+Math.cos(a)*r),Math.round(y-Math.abs(Math.sin(a))*r-(1-f.t)*6),1,2)}}
  else if(f.k==='leaf'){g.fillStyle='#46c236';for(let i=0;i<5;i++)g.fillRect(x-6+i*3,Math.round(y+(1-f.t)*20+(i%2)*3),2,1)}}
 // 雲の かげ
 g.fillStyle='rgba(20,40,60,.08)';for(let i=0;i<3;i++){const cx2=((T*6+i*260)%(MW*TS+200))-100+ox,cy2=(i*17*TS)%(MH*TS)+oy;for(let k=-3;k<=3;k++){const w=48-Math.abs(k)*10;g.fillRect(Math.round(cx2-w),Math.round(cy2+k*6),w*2,6)}}
 // 雨
 const cave=MAPS[CUR].cave;
 if(S.rain&&!cave){g.fillStyle='rgba(30,40,70,.18)';g.fillRect(0,0,BW,BH);g.fillStyle='rgba(200,220,255,.6)';for(let i=0;i<60;i++){const x=Math.floor((hsh(i,1)*BW+T*40)%BW),y=Math.floor((hsh(1,i)*BH+T*220)%BH);g.fillRect(x,y,1,4)}}
 if(MAPS[CUR].snow){g.fillStyle='rgba(200,220,255,.12)';g.fillRect(0,0,BW,BH);g.fillStyle='#ffffff';for(let i=0;i<50;i++){const x=Math.floor((hsh(i,3)*BW+Math.sin(T+i)*12+T*12)%BW),y=Math.floor((hsh(3,i)*BH+T*30)%BH);g.fillRect(x,y,2,2)}}
 if(MAPS[CUR].hot){g.fillStyle='rgba(255,80,20,.1)';g.fillRect(0,0,BW,BH);for(let i=0;i<24;i++){const x=Math.floor(hsh(i,5)*BW+Math.sin(T*2+i)*6),y=Math.floor(BH-((hsh(5,i)*BH+T*25)%BH));g.fillStyle=i%2?'#ffb030':'#ff7a1a';g.fillRect(x,y,2,2)}}
 // 夕方・夜
 const h=S.time/60;let dk=0;if(h>=17&&h<19)dk=(h-17)/2*.7;else if(h>=19||h<4.5)dk=.74;else if(h<6)dk=.74*(6-h)/1.5;
 if(cave)dk=MAPS[CUR].inside?(dk>0?.35:0):.5;if(CUR==='metro')dk=.9-.13*nicheN();if(CUR==='shelter')dk=Math.max(.08,dk-.13*niche1N());

 if(dk>0){
  if(!render.lay||render.lay.width!==BW||render.lay.height!==BH){render.lay=document.createElement('canvas');render.lay.width=BW;render.lay.height=BH}
  const q=render.lay.getContext('2d');q.globalCompositeOperation='source-over';q.clearRect(0,0,BW,BH);q.fillStyle=`rgba(8,10,40,${dk})`;q.fillRect(0,0,BW,BH);q.globalCompositeOperation='destination-out';
  const lights=[[P.x+ox,P.y+oy-8,CUR==='metro'?(cntA('headlight')?70+Math.sin(T*9)*3:18)+(cnt('lighttube')?24:0):26]];if(CUR==='machi'&&coreOn('dump')){for(const[a,b]of LAMPS)lights.push([a*TS+ox,b*TS+oy-18,46]);for(const c of TCAR)lights.push([c.x+c.v*18+ox,c.y+oy-6,26]);if(coreN()>=3)for(let i=0;i<Math.min(4,coreN()-1);i++)for(const u of[.3,.65])lights.push([((PIL.x+1)*(1-u)+LAMPS[i][0]*u)*TS+ox,(PIL.y*(1-u)+LAMPS[i][1]*u)*TS+oy-14,30])}if(CUR==='metro'){for(const[a,b]of SRCH.metro.L)if(!srchUsed(a,b))lights.push([a*TS+8+ox,b*TS+10+oy,16+Math.sin(T*3+a)*2]);FUSEP.forEach(([x,y],i)=>{if(fuseOn(i))lights.push([x*TS+8+ox,y*TS+8+oy,26+Math.sin(T*4+i)*3])});if(!S.comp.mio)lights.push([29*TS+ox,11*TS+oy,34]);if(coreOn('metro'))for(let k=2;k<36;k+=6)lights.push([k*TS+8+ox,14*TS+oy,40]);NICHE.forEach(([x,y],i)=>{if(S.niche&&S.niche[i])lights.push([x*TS+8+ox,y*TS+12+oy,64+Math.sin(T*7+i)*3])})}if(CUR==='tower')for(let ty=0;ty<MAP.length;ty+=2)for(let tx=0;tx<MAP[0].length;tx+=2)if(MAP[ty][tx]==='k')lights.push([tx*TS+8+ox,ty*TS+8+oy,22]);if(CUR==='ie')for(const f of S.fur||[]){const r=FURL[f.id];if(r)lights.push([f.x*TS+(FUR[f.id].w*TS)/2+ox,f.y*TS+4+oy,r+Math.sin(T*6+f.x)*2])}if(CUR==='ie'&&S.built.ie){const K=ieKit();lights.push([K.k.x*TS+8+ox,K.k.y*TS+11+oy,46+Math.sin(T*9)*3])}if(CUR==='shelter'){CNICHE.forEach(([x,y],i)=>{if(S.niche1&&S.niche1[i])lights.push([x*TS+8+ox,y*TS+12+oy,60+Math.sin(T*7+i)*3])})}if(CUR==='shelter')lights.push([4.5*TS+ox,2.6*TS+oy,44+Math.sin(T*9)*2],[11.5*TS+ox,2.6*TS+oy,44+Math.sin(T*8+1)*2],[8*TS+ox,2*TS+oy,56],[3.5*TS+ox,6*TS+oy,30]);if(CUR==='machi'){const n=coreN();if(S.built.ie)lights.push([(HOUSE.x+2.5)*TS+ox,(HOUSE.y+2)*TS+oy,46]);if(n){lights.push([(PIL.x+1)*TS+ox,PIL.y*TS+oy,50+n*8],[(SHOPP.x+1)*TS+ox,(SHOPP.y+1)*TS+oy,40],[(FMP.x+.5)*TS+ox,FMP.y*TS+oy,30],[(KAO.x+.5)*TS+ox,KAO.y*TS+oy,30]);[[10,9],[27,9],[11,20],[25,20]].forEach(([a,b],i)=>{if(i<n)lights.push([a*TS+ox,b*TS+oy,44])})}}if(CUR==='tower'&&!S.flags.ojii)lights.push([(OJIP.x+.5)*TS+ox,OJIP.y*TS+oy,34]);
  for(const[lx,ly,lr]of lights)for(let k=3;k>=1;k--){q.fillStyle='rgba(0,0,0,.34)';q.beginPath();q.arc(Math.round(lx),Math.round(ly),Math.round(lr*k/3),0,6.3);q.fill()}
  g.drawImage(render.lay,0,0);
 }
 if(!cave){// 夕やけ（午後から だんだん オレンジ）と 朝やけ
  if(h>=14&&h<19.5){const k=h<17.5?(h-14)/3.5:1-(h-17.5)/2;g.globalCompositeOperation='overlay';g.fillStyle=`rgba(255,${Math.round(150-k*50)},30,${.55*k})`;g.fillRect(0,0,BW,BH);g.globalCompositeOperation='source-over'}
  if(h>=4.5&&h<7.5){const k=h<6?(h-4.5)/1.5:1-(h-6)/1.5;g.globalCompositeOperation='overlay';g.fillStyle=`rgba(255,150,190,${.35*k})`;g.fillRect(0,0,BW,BH);g.globalCompositeOperation='source-over'}}
 twFlush(g);
 cx.imageSmoothingEnabled=false;cx.filter='saturate(1.12) contrast(1.06)';cx.drawImage(buf,0,0,BW*PS,BH*PS);cx.filter='none';
 // ミニマップ
 if(Math.floor(T*10)%2===0||!render.mm){render.mm=1;drawMap(mmx,mmc.width,mmc.height,false)}
 if($('bigmap').classList.contains('on')){const bm=$('bmc');drawMap(bm.getContext('2d'),bm.width,bm.height,true)}
}
function magicSpark(g,cx,cy,s){for(let i=0;i<3;i++){const a=T*1.6+i*2.1+s,r=7+Math.sin(T*3+i)*2,x=Math.round(cx+Math.cos(a)*r),y=Math.round(cy+Math.sin(a)*r*.7),on=(Math.sin(T*5+i*2+s)+1)/2;g.fillStyle=on>.5?'#fff6a0':'#c8a0ff';g.fillRect(x,y,1,1);if(on>.8){g.fillRect(x-1,y,3,1);g.fillRect(x,y-1,1,3)}}}
function drawSwing(g,ox,oy){if(!(P.swing&&T-P.swing.t0<.32))return;const x=Math.round(P.x+ox),y=Math.round(P.y+oy);const k=(T-P.swing.t0)/.32,ic=ICS[P.swing.k],fa={r:0,d:Math.PI/2,l:Math.PI,u:-Math.PI/2}[P.dir]||0,cx=x,cy=y-8;
  const tool=(ang,dist)=>{g.save();g.translate(cx,cy);g.rotate(ang);g.translate(dist,0);g.rotate(Math.PI/4);g.drawImage(ic,-6,-6);g.restore()};
  if(P.swing.k==='cutter'){// よこに ブンッ
   const sw=-1.3+Math.min(1,k/.7)*2.6,ang=fa+(P.dir==='l'?-sw:sw);tool(ang,9);
   if(k<.8){g.globalAlpha=.6*(1-k);g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();const a1=fa-1.3,a2=ang;g.arc(cx,cy,15,Math.min(a1,a2),Math.max(a1,a2));g.stroke();g.globalAlpha=1}}
  else{// たてに ドン！
   const up=k<.5,t2=up?0:Math.min(1,(k-.5)/.18),ang=-Math.PI/2+(fa+Math.PI/2)*t2,dist=up?8+k*6:11;tool(P.dir==='u'?-Math.PI/2:ang,dist);
   if(!up&&t2>=1){g.fillStyle='#ffe35a';const ix=cx+Math.cos(fa)*16,iy=cy+Math.sin(fa)*16;for(let i=0;i<4;i++){const a=i*1.57+.78;g.fillRect(Math.round(ix+Math.cos(a)*(4+k*6)),Math.round(iy+Math.sin(a)*(4+k*6)),2,2)}}}
}
function drawPlayer(g,ox,oy){
 const x=Math.round(P.x+ox),y=Math.round(P.y+oy),fr=P.mv>0?Math.floor(P.mv*8)%2:0,TKS=(typeof tkFor==='function'&&S)?tkFor(S.arm,S.ft):TK,s=TKS[P.dir][fr];
 if(S.sick>T0()){g.fillStyle='#7ab04a';for(let i=0;i<5;i++){const a=T*4+i*1.25,r=3+i*.9;g.fillRect(Math.round(x+Math.cos(a)*r)-1,Math.round(y-30+Math.sin(a)*r*.6)-1,2,2)}}if(P.glowT>T){const k=P.glowT-T,r=10+(1.6-k)*14;g.strokeStyle='rgba(255,230,90,'+Math.min(1,k)+')';g.lineWidth=2;g.beginPath();g.ellipse(x,y-6,r,r*.6,0,0,7);g.stroke();g.fillStyle='#fff6a0';for(let i=0;i<6;i++){const a=T*5+i*1.05;g.fillRect(Math.round(x+Math.cos(a)*12),Math.round(y-10+Math.sin(a)*8-(1.6-k)*10),2,2)}g.globalAlpha=.35+.25*Math.sin(T*20);g.fillStyle='#ffe85a';g.fillRect(x-7,y-20,14,20);g.globalAlpha=1}
 if(P.inv>0&&Math.floor(T*20)%2)return;
 sh(g,x,y,10);
 const thr=P.atk>0?Math.sin((.3-P.atk)/.3*Math.PI)*7:0;
 if(P.swing&&T-P.swing.t0<.32){g.drawImage(s,x-8,y-s.height);return}
 if(P.atk>0)P.wT=T;const wsp=S.w&&ICS[S.w]&&T-(P.wT??-9)<3?ICS[S.w]:null;
 const acc=()=>{const a=S.acc;if(!a)return;const top=y-s.height+(fr?-1:0);
  if(a==='barrier'){g.fillStyle='#140c18';if(P.dir==='u'){g.fillRect(x-5,top+9,10,7);g.fillStyle='#00a8d8';g.fillRect(x-4,top+10,8,5);g.fillStyle='#a8f4ff';g.fillRect(x-2,top+11,4,3)}else if(P.dir==='r'||P.dir==='l'){const bx=P.dir==='r'?x-8:x+5;g.fillRect(bx,top+9,3,6);g.fillStyle='#00a8d8';g.fillRect(bx+(P.dir==='r'?0:1),top+10,2,4)}return}
  const cl=ACCC[a];if(!cl||P.dir==='u')return;const nx=P.dir==='d'?x-1:P.dir==='r'?x:x-2;g.fillStyle='#140c18';g.fillRect(nx-1,top+9,4,3);g.fillStyle=cl;g.fillRect(nx,top+9,2,2)};
 const weap=()=>{if(!wsp)return;g.save();if(IT[S.w][3].gun){const a=P.dir==='r'?0:P.dir==='l'?Math.PI:P.dir==='u'?-Math.PI/2:Math.PI/2;g.translate(x+(P.dir==='r'?5:P.dir==='l'?-5:P.dir==='u'?4:-4),y-(P.dir==='u'?11:7));if(P.dir==='l'){g.scale(-1,1)}else g.rotate(a);g.drawImage(wsp,-5+(P.atk>0?-2:0),-5);if(P.atk>.1){g.fillStyle='#fff6c0';g.fillRect(7,-4,4,4)}g.restore();return}
  if(P.dir==='r'){g.translate(x+3+thr,y-8);g.rotate(Math.PI/4)}else if(P.dir==='l'){g.translate(x-3-thr,y-8);g.rotate(-Math.PI*3/4)}
  else if(P.dir==='u'){g.translate(x+5,y-10-thr);g.rotate(-Math.PI/4)}else{g.translate(x-5,y-6+thr);g.rotate(Math.PI*3/4)}
  g.drawImage(wsp,-6,-6);g.restore()};
 if(P.poseEnd&&performance.now()<P.poseEnd){const k=(P.poseEnd-performance.now())/1000,dirs=['d','r','u','l'],sp=k>.7?TKS[dirs[Math.floor(T*14)%4]][0]:TKS.d[0],jy=k>.7?Math.round(-Math.abs(Math.sin((1.6-k)*7))*6):0;g.drawImage(sp,x-8,y-sp.height+jy);if(k<=.7){g.save();g.translate(x+7,y-sp.height+4);g.rotate(-Math.PI/4);g.fillStyle='#e8b07a';g.fillRect(-1,-6,3,7);g.restore();g.fillStyle='#ffe35a';for(let i=0;i<5;i++){const a=i*1.256+T*3;g.fillRect(Math.round(x+Math.cos(a)*14),Math.round(y-12+Math.sin(a)*10),2,2)}}return}
 if(P.kb||P.stunT>0){g.save();g.translate(x,y-8);g.rotate(P.kb?(T*16)%6.28:(P.kb===null&&P.stunT>0?.3*Math.sin(T*20):0));g.drawImage(s,-8,-s.height+8);g.restore();if(P.stunT>0){g.fillStyle='#ffd83a';for(let k=0;k<3;k++){const a=T*6+k*2.1;g.fillRect(Math.round(x+Math.cos(a)*7),Math.round(y-s.height-2+Math.sin(a)*2),2,2)}}return}
 if(P.dir==='u')weap();
if(P.dir!=='u'&&S.acc==='barrier')acc();
 g.drawImage(s,x-8,y-s.height+(fr?-1:0));if(P.dir==='u'||S.acc!=='barrier')acc();if(S.poison>0&&Math.floor(T*4)%2){g.globalAlpha=.35;g.fillStyle='#9a4ac8';g.fillRect(x-6,y-s.height+2,12,s.height-2);g.globalAlpha=1}
 if(P.dir!=='u')weap();
 if(fishing.on){const bx2=fishing.bx+ox,by2=fishing.by+oy-26+Math.sin(T*4)*2;g.fillStyle='rgba(122,240,255,.25)';g.beginPath();g.moveTo(x,y-18);g.lineTo(bx2-7,by2);g.lineTo(bx2+7,by2);g.fill();drawDrone(g,Math.round(bx2),Math.round(by2),fishing.fish)}
}

/* ===== ドローン キャッチ ミニゲーム ===== */
// 1) とんでくる ドローンが まんなかの わに 入ったら タップ 2) ゲージを 合わせて 荷物を ひっぱる
const RAREF=['fsteak','fcake'],MIDF=['framen','fcurry'];
function drawDrone(g,x,y,f){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},go=RAREF.includes(f),w=Math.floor(T*20)%2;
 R('#140c18',-6,-3,12,6);R(go?'#ffd83a':'#c8d0dc',-5,-2,10,4);R(go?'#fff4b0':'#ffffff',-5,-2,10,1);R('#1c2a44',-2,-1,4,2);R('#00e5ff',-1,-1,2,1);R('#8a92a8',w?-10:-8,-5,w?7:3,1);R('#8a92a8',w?3:5,-5,w?7:3,1);R('#4a5068',-7,-4,1,3);R('#4a5068',6,-4,1,3);
 R('#140c18',-4,4,8,7);R(FISHCOL[f][0],-3,5,6,5);R(FISHCOL[f][1],-1,5,2,5)}
function fishing(c){
 if(fishing.on)return;const SEA=CUR==='machi'||CUR==='minato'||CUR==='dome';const pool=CUR==='minato'?[['fonigiri',35],['fcurry',30],['fcake',35]]:SEA?[['fonigiri',60],['fcurry',30],['fcake',10]]:CUR==='dump'?[['fudon',55],['framen',30],['fsteak',15]]:[['fhamburg',100]];
 let v=Math.random()*100,f='fudon';for(const[k,w]of pool){v-=w;if(v<=0){f=k;break}}
 const[dx,dy]=DIRV[P.dir];
 Object.assign(fishing,{on:1,st:0,fish:f,kind:SEA?'umi':CUR==='dump'?'ike':'sheet',T0:T,t:.7+Math.random()*1.3,bx:P.x+dx*28,by:P.y+dy*28-4,ph:-1.3,ps:0,miss:0,am:0,
  dv:RAREF.includes(f)?1.55:MIDF.includes(f)?1.2:.95,mx:RAREF.includes(f)?5:6,zr:RAREF.includes(f)?.2:.25});
 sfx('swing');$('fish').classList.add('on');$('fmsg').textContent='ドローンが 来るのを まとう……';fishDraw();$('fgauge').style.visibility='hidden';$('game').classList.add('busy');
}
const fishX=F=>F.st===1?Math.sin(F.ph)*F.amp:F.x0||0; // -1〜1
function fishTick(dt){
 if(!fishing.on)return;const F=fishing;fishDraw();
 if(F.st===0&&!S.flags.ftut0&&T-F.T0>.4){S.flags.ftut0=1;tutorial([{el:()=>$('fcv'),t:'ドローン キャッチの はじまり！<br>もうすぐ、荷物を もった ドローンが とんで くるよ。'}]);return}
 if(F.st===0){F.t-=dt;if(F.t<=0){F.st=1;F.ph=-Math.PI/2;F.amp=1.15;F.n=0;sfx('bite');$('fmsg').innerHTML='わに 入ったら タップ！';if(!S.flags.ftut1){S.flags.ftut1=1;F.dv*=.75;tutorial([{el:()=>$('fcv'),fx:'tap',fpos:()=>ctrOf($('fcv')),t:'ドローンが 来た！<br>まんなかの 丸い わに 入った 時に、画面を タップ！'}])}}}
 else if(F.st===1){const p=F.ph;F.ph+=dt*F.dv*1.5;if(Math.floor((p+Math.PI/2)/Math.PI)!==Math.floor((F.ph+Math.PI/2)/Math.PI)){F.n++;if(F.n>=F.mx)endFish(false,'ドローンは とんで いっちゃった……')}}
 else if(F.st===2){F.pos+=F.dir*dt*F.spd;if(F.pos>1||F.pos<0){F.dir*=-1;F.pos=Math.max(0,Math.min(1,F.pos))}
  F.zp+=Math.sin(T*F.wob)*dt*.25;F.zp=Math.max(F.zw/2,Math.min(1-F.zw/2,F.zp));F.pull=(F.pull||0)+((F.hits/F.need)-(F.pull||0))*Math.min(1,dt*6);
  $('fmark').style.left=(F.pos*100)+'%';$('fzone').style.left=((F.zp-F.zw/2)*100)+'%';$('fzone').style.width=(F.zw*100)+'%'}
}
// キャッチの まど（空と ビルと ドローン）
function fishDraw(){
 const F=fishing;if(!F.on)return;const c=$('fcv'),g=c.getContext('2d'),W=160,H=120,t=T-F.T0;g.imageSmoothingEnabled=false;
 const sky={umi:['#8ad0f4','#b8e4fa','#e4f6ff'],ike:['#9a88c8','#c0a8dc','#ecd8f0'],sheet:['#f4b088','#f8cca0','#fce8c8']}[F.kind];
 for(let i=0;i<3;i++){g.fillStyle=sky[i];g.fillRect(0,i*28,W,30)}g.fillStyle=sky[2];g.fillRect(0,84,W,36);
 g.fillStyle='#ffffff';for(let i=0;i<3;i++){const x=(i*70+t*5)%210-40;g.fillRect(Math.round(x),10+i*13,26,4);g.fillRect(Math.round(x)+5,7+i*13,14,4)}
 for(let i=0;i<12;i++){const h=16+Math.floor(hsh(i,F.kind.length)*30);g.fillStyle=i%2?'#6a7a98':'#5a6888';g.fillRect(i*14-3,98-h,13,h);g.fillStyle='#8a9aba';g.fillRect(i*14-3,98-h,13,1);for(let k=0;k<h/7-1;k++){g.fillStyle=hsh(i,k)<.2?'#ffe08a':'#46546e';g.fillRect(i*14,101-h+k*7,3,3);g.fillRect(i*14+5,101-h+k*7,3,3)}}
 g.fillStyle=F.kind==='ike'?'#5a3a80':'#2a80b0';g.fillRect(0,98,W,22);g.fillStyle=F.kind==='ike'?'#8a5ab8':'#6ac0e8';for(let i=0;i<9;i++)g.fillRect((i*23+Math.floor(t*8))%170-6,101+(i*5)%17,8,1);
 const cx=80,cy=44,X=fishX(F),dy=F.st===2?(F.pull||0)*34:0,sx=F.st===2?Math.sin(t*24)*1.5:0,x=Math.round(cx+X*72+sx),y=Math.round(cy+dy+Math.sin(t*5)*2);
 // じしゃく
 const act=F.st===2||F.fl>0;if(F.fl>0)F.fl-=.02;
 if(act){g.globalAlpha=.35+.15*Math.sin(t*20);g.fillStyle='#7af0ff';g.beginPath();g.moveTo(cx-7,100);g.lineTo(cx+7,100);g.lineTo((F.st===2?x:cx)+15,y);g.lineTo((F.st===2?x:cx)-15,y);g.fill();g.globalAlpha=1}
 // まんなかの わ
 if(F.st<2){const r=Math.round(F.zr*72)+Math.round(Math.sin(t*6)),in1=F.st===1&&Math.abs(X)<=F.zr;g.strokeStyle='#140c18';g.lineWidth=4;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();g.strokeStyle=in1?'#ffe04a':'#ff4a5a';g.lineWidth=2;g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();g.fillStyle=in1?'#ffe04a':'#ff4a5a';g.fillRect(cx-r-5,cy-1,6,2);g.fillRect(cx+r-1,cy-1,6,2);g.fillRect(cx-1,cy-r-5,2,6);g.fillRect(cx-1,cy+r-1,2,6)}
 // ドローン（2ばいの 大きさ）
 if(F.st>=1){g.save();g.translate(x,y);g.scale(2,2);drawDrone(g,0,0,F.fish);g.restore()}
 g.save();g.translate(cx,104);g.scale(2,2);const M=(cl,a,b,w,h)=>{g.fillStyle=cl;g.fillRect(a,b,w,h)};M('#140c18',-6,-7,12,14);M('#e83a3a',-5,-3,10,9);M('#140c18',-2,-7,4,8);M('#c8d0dc',-5,-6,3,3);M('#c8d0dc',2,-6,3,3);M('#ff8a7a',-5,-3,1,7);M('#8a92a8',-1,6,2,4);g.restore();
 if(F.st===2&&Math.floor(t*10)%2){g.fillStyle='#fff';for(let i=0;i<5;i++)g.fillRect(Math.round(cx-12+hsh(i,Math.floor(t*10))*24),Math.round(y+18+hsh(Math.floor(t*10),i)*(76-y)),2,2)}
}
function fishTap(){
 const F=fishing;if(!F.on)return;
 if(F.st===0){$('fmsg').textContent='まだ 来ていないよ……';sfx('tap');return}
 if(F.st===1){if(Math.abs(fishX(F))>F.zr){F.miss++;F.fl=.3;sfx('ng');if(F.miss>=2)endFish(false,'あ〜っ、ドローンに にげられた……');else $('fmsg').textContent='はずれ！ あと 1回 ねらえるよ';return}
  F.x0=fishX(F);F.st=2;F.miss=0;F.hits=0;F.pull=0;const ra=RAREF.includes(F.fish);F.need=ra?3:MIDF.includes(F.fish)?2:1;F.pos=0;F.dir=1;F.spd=ra?1.6:1.2;F.zw=(ra?.2:.28)*(cnt('magnet')?1:.9);F.zp=.5;F.wob=2+Math.random()*2;
  $('fgauge').style.visibility='visible';$('fmsg').textContent=`くっついた！ 赤い ところで タップ！（${F.need}回）`;sfx('pick');if(!S.flags.ftut2){S.flags.ftut2=1;setTimeout(()=>tutorial([{el:()=>$('fgauge'),fx:'tap',fpos:()=>ctrOf($('fzone')),t:'荷物が くっついた！<br>白い 線が 赤い ところに 来た 時に タップ！'},{el:()=>$('fgauge'),t:'うまく タップできると 荷物が 近づく。<br>2回 はずすと はなれちゃうよ。'}]),60)}return}
 if(F.st===2){if(Math.abs(F.pos-F.zp)<=F.zw/2){F.hits++;sfx('pick');if(F.hits>=F.need){endFish(true)}else{$('fmsg').textContent=`いいぞ！ あと ${F.need-F.hits}回！`;F.spd*=1.15}}
  else{F.miss=(F.miss||0)+1;sfx('ng');if(F.miss>=2)endFish(false,'荷物が はなれて しまった……');else $('fmsg').textContent='おしい！ もう1回！'}}
}
function endFish(ok,msg){
 const F=fishing;F.on=0;tire(2);$('fish').classList.remove('on');$('game').classList.remove('busy');F.miss=0;
 if(ok){S.flags.fc=(S.flags.fc||0)+1;S.flags.dfc=(S.flags.dfc||0)+1;const nw=!S.seen[F.fish];give(F.fish,1,1);if(nw){seaFishNew(F.fish);const FS=['fudon','fsteak','framen','fhamburg','fonigiri','fcurry','fcake'];setTimeout(()=>toast('キャッチした 荷物 '+FS.filter(k=>S.seen[k]).length+' / 7'),1500)}sfx('quest');say([['たくみ',`やったー！ ${nm(F.fish)}を キャッチした！`+(F.fish==='fsteak'||F.fish==='fcake'?' 大当たりだ！':'')]]);checkQuest();save()}
 else say([['たくみ',msg]]);
}
// つりの 間は 画面の どこを タップしても OK
document.addEventListener('pointerdown',e=>{if(!$('fish').classList.contains('on')||ON('tut'))return;e.stopPropagation();e.preventDefault();fishTap()},true);

/* ===== 入力 ===== */
const K={};let joy=null;
addEventListener('keydown',e=>{K[e.key]=1;if(mode!=='play')return;if(e.key===' '){e.preventDefault();if(fishing.on)fishTap();else actBtn()}if(e.key==='f')quickUse();if(e.key==='m'&&!talking()&&!busy()&&!ON('tut')&&!ON('fade')&&!sceneStop()&&!checkQuest.busy)menuOpen()});
addEventListener('keyup',e=>K[e.key]=0);
cv.addEventListener('pointerdown',e=>{if(mode!=='play')return;audio();if(talking()){next();return}if(busy())return;joy={id:e.pointerId,sx:e.clientX,sy:e.clientY,dx:0,dy:0,t:performance.now(),mv:0}});
addEventListener('pointermove',e=>{if(joy&&e.pointerId===joy.id){joy.dx=e.clientX-joy.sx;joy.dy=e.clientY-joy.sy;joy.mv=Math.max(joy.mv,Math.hypot(joy.dx,joy.dy))}});
addEventListener('pointerup',e=>{if(joy&&e.pointerId===joy.id){const tap=joy.mv<12&&performance.now()-joy.t<350,sx=joy.sx,sy=joy.sy;joy=null;if(tap&&PLACE){doPlace();return}if(tap){if(tapMe(sx,sy)){S.gv=!S.gv;sfx('tap')}else actBtn()}}});
addEventListener('pointercancel',()=>joy=null);
$('ab').addEventListener('pointerdown',e=>{e.stopPropagation();audio();actBtn()});
$('plb').addEventListener('pointerdown',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;audio();if(b.dataset.a==='ok')doPlace();else{endPlace();sfx('tap')}});
$('tbn').addEventListener('pointerdown',e=>{e.stopPropagation();audio();quickUse()});

/* ===== 効果音 ===== */
function sfx(n){
 if(!AC||S&&S.snd===0)return;const t=AC.currentTime;
 const v=(f,d,ins,vol,dt)=>voice(t+(dt||0),f,d,ins,vol);
 switch(n){
  case'tap':drum(t,'c');break;
  case'pick':v(880,.06,'pluck',.12);v(1320,.08,'pluck',.1,.05);break;
  case'craft':drum(t,'c');drum(t+.12,'c');v(660,.1,'pluck',.12,.2);v(990,.16,'pluck',.12,.28);break;
  case'build':drum(t,'T');drum(t+.18,'T');drum(t+.36,'t');v(523,.2,'flute',.1,.4);v(784,.3,'flute',.1,.55);break;
  case'adv':{duck(5);const T0=[0,.22,.44,.66,.77,.88];T0.forEach((d,i)=>{drum(t+d,i>3?'t':'T')});const ml=[[587,1],[659,1.2],[740,1.4],[880,1.6],[740,2.0],[880,2.2],[988,2.4],[1175,2.8]];ml.forEach(([f,d],i)=>{v(f,i===7?1.4:.22,'flute',.16,d);v(f/2,i===7?1.4:.22,'pluck',.07,d)});[1,1.6,2.0,2.4].forEach(d=>{drum(t+d,'T');drum(t+d+.2,'c')});[[294,440,587],[392,494,587],[440,554,659],[587,740,880]].forEach((ch,i)=>ch.forEach(f=>v(f,i===3?1.6:.38,'string',.05,1+i*.6)));drum(t+2.8,'T');drum(t+2.8,'s');break}
  case'qclear':{duck(3.6);const L=(f,d,len,big)=>{v(f,len,'reed',big?.24:.2,d);v(f,len,'flute',.14,d);v(f/2,len,'pluck',.12,d);drum(t+d,big?'T':'t')};
   // たっ たらっ たっ たっ たー！
   L(784,0,.16);L(784,.24,.1);L(880,.36,.1);L(988,.48,.16);L(784,.72,.16);L(1047,.96,1.3,1);
   [[523,659,784],[523,659,784],[587,740,880],[659,784,988]].forEach((ch,i)=>ch.forEach(f=>v(f/2,.2,'string',.08,i*.24)));
   [523,659,784,1047].forEach(f=>{v(f,1.3,'string',.1,.96);v(f/2,1.3,'reed',.08,.96)});v(262,1.3,'bass',.3,.96);
   drum(t+.96,'s');drum(t+.96,'k');drum(t+1.2,'c');drum(t+1.44,'T');drum(t+1.68,'T');drum(t+1.92,'s');v(2093,1,'flute',.08,1.2);break}
  case'qnew':{duck(3.2);const L=(f,d,len,big)=>{v(f,len,'reed',big?.24:.2,d);v(f,len,'flute',.13,d);v(f/2,len,'pluck',.12,d);drum(t+d,big?'T':'t')};
   // たらった たったー！
   L(587,0,.1);L(659,.12,.1);L(784,.24,.2);L(659,.48,.12);L(784,.6,.12);L(988,.72,1.1,1);
   [392,494,587,784].forEach(f=>v(f,1.1,'string',.1,.72));v(196,1.1,'bass',.3,.72);drum(t+.72,'s');drum(t+.72,'k');drum(t+1,'c');drum(t+1.24,'T');drum(t+1.48,'T');break}
  case'fanfare':{duck(2.6);const N=[[523,0],[523,.12],[523,.24],[659,.36],[784,.6],[659,.84],[784,.96],[1047,1.1]];N.forEach(([f,d])=>{v(f,.22,'flute',.12,d);v(f/2,.22,'pluck',.08,d)});[0,.24,.6,.96,1.1].forEach(d=>drum(t+d,'T'));drum(t+1.1,'c');v(1568,.5,'flute',.08,1.1);break}
  case'piro':v(1319,.07,'pluck',.12);v(1760,.07,'pluck',.12,.07);v(2093,.14,'flute',.09,.14);v(2637,.18,'flute',.06,.22);break;
  case'quest':[523,659,784,1047].forEach((f,i)=>v(f,.18,'flute',.1,i*.09));break;
  case'ng':v(220,.18,'reed',.1);break;
  case'swing':{if(active<16){active++;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf();f.type='bandpass';f.frequency.setValueAtTime(800,t);f.frequency.exponentialRampToValueAtTime(3000,t+.12);g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.14);s.connect(f);f.connect(g);g.connect(MG);s.start(t);s.stop(t+.15);s.onended=()=>active--}}break;
  case'hit':drum(t,'s');drum(t,'t');drum(t,'T');v(160,.09,'reed',.16);v(90,.12,'reed',.14,.01);break;
  case'chop':drum(t,'c');drum(t,'t');break;
  case'ouch':drum(t,'T');v(300,.2,'reed',.12);break;
  case'win':v(784,.08,'pluck',.1);v(1047,.12,'pluck',.1,.07);break;
  case'eat':v(400,.06,'pluck',.12);v(500,.06,'pluck',.12,.1);v(600,.08,'pluck',.12,.2);break;
  case'water':v(900,.08,'flute',.08);v(1200,.08,'flute',.06,.08);v(700,.12,'flute',.06,.16);break;
  case'cook':drum(t,'c');drum(t+.05,'c');drum(t+.1,'c');v(660,.2,'pluck',.1,.2);break;
  case'sleep':[392,330,262].forEach((f,i)=>v(f,.4,'flute',.08,i*.3));break;
  case'lose':[440,392,349,330].forEach((f,i)=>v(f,.35,'flute',.1,i*.25));break;
  case'gun1':drum(t,'c');v(1400,.05,'square',.07);v(700,.06,'square',.05,.04);break;
  case'gun2':v(1800,.05,'square',.06);v(1200,.06,'square',.06,.04);v(700,.1,'square',.05,.08);break;
  case'gun3':drum(t,'t');v(320,.2,'reed',.1);v(1600,.08,'square',.06);v(2100,.14,'flute',.06,.05);break;
  case'bite':drum(t,'t');v(1200,.1,'pluck',.12);break;
 }
}

/* ===== 画面サイズ ===== */
function resize(){
 const r=cv.getBoundingClientRect(),dpr=Math.min(3,devicePixelRatio||1);if(!r.width||!r.height)return;
 cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);
 PS=Math.max(2,Math.round(cv.width/ZMS[CFG.zm||0]));BW=Math.ceil(cv.width/PS);BH=Math.ceil(cv.height/PS);buf.width=BW;buf.height=BH;
 const bm=$('bmc'),br=bm.getBoundingClientRect();bm.width=Math.round(br.width*dpr)||300;bm.height=Math.round(br.height*dpr)||400;
}
addEventListener('resize',resize);if(window.ResizeObserver)new ResizeObserver(()=>resize()).observe(cv);
$('ctl').addEventListener('pointerdown',e=>{if(mode==='play'&&talking())next()});

/* ===== タイトル ===== */
let mode='title';
function show(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));$('game').classList.toggle('playing',id===null);mode=id===null?'play':id}
function slotInfo(n){try{const d=JSON.parse(localStorage.getItem(n===1?KEY0:KEY0+'-s'+n));if(!d)return'まだ ない';return d.tag?String(d.tag).replace(/[<>&]/g,''):`${d.day||1}日め`}catch(e){return'まだ ない'}}
function drawSlots(){$('slots').innerHTML=[1,2,3].map(n=>`<button data-s="${n}" class="${SLOT===n?'on':''}">きろく${n}<small>${slotInfo(n)}</small></button>`).join('');$('bCont').style.display=load()?'block':'none'}
$('slots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setSlot(+b.dataset.s);drawSlots()});
function toTitle(){show('title');drawSlots();if(AC)play(0)}
// 音の ロックを はずす（iPhone は さわった時に しか 音を 出せない）
function unlock(){audio();if(!AC)return;if(AC.state!=='running')AC.resume().catch(()=>{});
 if(!unlock.done){unlock.done=1;try{const b=AC.createBuffer(1,1,22050),s=AC.createBufferSource();s.buffer=b;s.connect(AC.destination);s.start(0)}catch(e){}}
 if(mode==='title'&&playing<0&&!$('mroom').classList.contains('on'))play(0)}
for(const ev of['pointerdown','touchend','click','keydown'])addEventListener(ev,unlock,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AC&&AC.state!=='running')AC.resume().catch(()=>{})});
function cfgDraw(){$('czm').innerHTML=ZMN.map((t,i)=>`<button data-v="${i}" class="${(CFG.zm||0)===i?'on':''}">${t}</button>`).join('');$('cvol').innerHTML=['なし','小','中','大'].map((t,i)=>`<button data-v="${i}" class="${CFG.vol===i?'on':''}">${t}</button>`).join('');$('ctsp').innerHTML=['ゆっくり','ふつう','はやい'].map((t,i)=>`<button data-v="${i}" class="${CFG.tsp===i?'on':''}">${t}</button>`).join('')}
function cfgSave(){try{localStorage.setItem('mura2_cfg',JSON.stringify(CFG))}catch(e){}}
$('bCfg').addEventListener('click',()=>{cfgDraw();$('cfgp').classList.add('on')});
$('cvol').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;CFG.vol=+b.dataset.v;audio();if(MG)MG.gain.value=VOLS[CFG.vol];cfgSave();cfgDraw();sfx&&sfx('tap')});
$('czm').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;CFG.zm=+b.dataset.v;cfgSave();cfgDraw();resize()});
$('ctsp').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;CFG.tsp=+b.dataset.v;cfgSave();cfgDraw()});
$('cfClose').addEventListener('click',()=>$('cfgp').classList.remove('on'));
function musRoom(){const L=$('mlist'),sc=L.scrollTop;L.innerHTML=TUNES.map((t,i)=>`<button data-i="${i}" class="${playing===i?'on':''}"><b>${playing===i?'■':'▶'}</b><span>${t.n}</span></button>`).join('');L.scrollTop=sc;$('mroom').classList.add('on')}
$('bMus').addEventListener('click',()=>{audio();musRoom()});
$('mlist').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;play(+b.dataset.i);musRoom()});
$('mClose').addEventListener('click',()=>{$('mroom').classList.remove('on');if(playing!==0)play(0)});
function startGame(fresh){
 audio();S=fresh?defS():load()||defS();
 // 前の きろくの とちゅうの ようすを のこさない
 RB={x:0,y:0,dir:'d',mv:0,cd:0,ko:0,hp:null};TCAR=[];DF={on:0};EB=[];BURST=0;FX.length=SHOTS.length=SPARK.length=0;RCH=null;P.ok=null;P.inv=0;P.atk=0;P.cd=0;FIGHT_T=-9;HM=null;PLACE=null;cusSel=null;isel=esel=eqSel=null;save.k=KEY;checkQuest.busy=0;
 if(!S.m||!S.m.machi){S.m={machi:{drops:S.drops||[],fog:S.fog||'0'.repeat(MAPS.machi.W*MAPS.machi.H),chop:S.chop||{},bpick:S.bpick||{},seen:1}};S.map='machi'}
 for(const k in S.comp)if(S.comp[k])S.comp[k].trail=[];P.trail=[];
 for(const id in MAPS){calcReach(id);cleanDrops(id)}
 applyCave();applyIe();ieFix();linkMap(S.map||'machi');fixTools();applyRocks();applyRk();applyMagic();applyGates();P.kb=null;P.stunT=0;
 if(fresh){spawnDropsFor('machi');firstDrops();mapState('shelter').seen=1;linkMap('shelter');P.x=2.6*TS;P.y=7.7*TS;P.dir='d';applyRocks();if(!S.flags.intro){checkQuest.busy=1;setTimeout(()=>playIntro(wakeScene),50)}}else if(S.pos){P.x=S.pos[0];P.y=S.pos[1];unstick(P)}
 zoneBanner.z=null;initMobs();buildMM();reveal();show(null);resize();updHUD();bgmTo(mapTune());
 S.qShown=fresh?-1:S.qShown;if(!fresh&&S.qShown===S.q){toast('つづきから')}
 if(!fresh)resumeFix();
 if(!checkQuest.busy)setTimeout(checkQuest,fresh?600:100);
 save();
}
$('bNew').onclick=()=>{audio();if(load()){panelConfirm()}else startGame(true)};
function panelConfirm(){show('title');$('confS').textContent='きろく'+SLOT+'の データ';$('conf').classList.add('on')}
$('cYes').onclick=()=>{$('conf').classList.remove('on');startGame(true)};
$('cNo').onclick=()=>{$('conf').classList.remove('on')};
$('bCont').onclick=()=>startGame(false);
$('bUpd').onclick=async()=>{try{const r=await navigator.serviceWorker?.getRegistration();if(r)await r.update()}catch(e){}location.replace(location.pathname+'?v='+Date.now())};
$('vno').textContent='バージョン '+VER;
function titleBg(){// 夕方の こわれた 町。ビルの 上に ひかる まど
 const g=bx;g.imageSmoothingEnabled=false;
 const sky=['#1c1e48','#3a2c66','#7a3f80','#c8607a','#f49a6a','#ffd08a'],hz=Math.floor(BH*.62);
 for(let i=0;i<hz;i++){const v=i/hz*5,k=Math.floor(v);g.fillStyle=sky[Math.min(5,(v-k)>((i%2)?.35:.65)?k+1:k)];g.fillRect(0,i,BW,1)}
 for(let i=0;i<26;i++)if((Math.floor(T*2)+i)%7){g.fillStyle='#fff';g.fillRect((i*53)%BW,(i*31)%Math.floor(BH*.26),1,1)}
 g.fillStyle='#ffe9b0';g.beginPath();g.arc(BW*.72,hz-16,15,0,6.3);g.fill();
 for(let i=0;i<Math.ceil(BW/13)+1;i++){const h=26+Math.floor(hsh(i,2)*54);g.fillStyle='#6a4a78';g.fillRect(i*13-4,hz-h,12,h);if(hsh(i,8)<.4)g.fillRect(i*13+2,hz-h-7,2,7)}
 for(let i=0;i<Math.ceil(BW/19)+1;i++){const h=18+Math.floor(hsh(i,5)*44),x=i*19-6;g.fillStyle='#38305a';g.fillRect(x,hz-h,17,h+4);g.fillRect(x+4,hz-h-4,6,4);for(let r=0;r<h/8;r++)for(let c=0;c<3;c++){const v=hsh(i*7+c,r*3);g.fillStyle=v<.16&&(Math.floor(T*.7+i)%5)?'#ffd86a':'#241e40';g.fillRect(x+2+c*5,hz-h+4+r*8,3,4)}}
 // 中央タワー
 {const x=Math.floor(BW*.24);g.fillStyle='#241e40';g.fillRect(x-5,hz-104,10,104);g.fillRect(x-9,hz-84,18,8);g.fillRect(x-1,hz-120,2,16);g.fillStyle=Math.floor(T*1.5)%2?'#ff4a6a':'#8a2a4a';g.fillRect(x-2,hz-122,4,4);g.fillRect(x-7,hz-81,14,2)}
 g.fillStyle='#4a4e64';g.fillRect(0,hz,BW,BH);g.fillStyle='#585c74';g.fillRect(0,hz,BW,3);for(let i=0;i<9;i++){g.fillStyle='#e8e4c8';g.fillRect(((i*34-Math.floor(T*0))%(BW+30))-10,hz+Math.floor((BH-hz)*.5),16,2)}
 for(let i=0;i<22;i++){g.fillStyle=i%2?'#3e8a48':'#5aac54';g.fillRect((i*41)%BW,hz+3+(i*17)%Math.max(8,BH-hz-12),4,2)}
 const y=hz+Math.floor((BH-hz)*.34),fr=Math.floor(T*6)%2,wx=(T*14)%(BW+60)-30;g.drawImage(RAB[fr],Math.round(BW-wx),y-14);drawDrone(g,Math.round((T*22)%(BW+80)-40),Math.floor(BH*.4+Math.sin(T*2)*4),'fcake');
 g.drawImage(TK.d[0],Math.round(BW*.5)-8,y);
 cx.imageSmoothingEnabled=false;cx.drawImage(buf,0,0,BW*PS,BH*PS);
}


/* ===== ふきだしを たくみの 頭の 上に ===== */
// 話している 人の 場所
function spPos(n){if(n==='たくみ')return{x:P.x,y:P.y,h:24,me:1};
 if(!S.comp)return null;const c=Object.values(S.comp).find(c=>c&&c.name===n);if(c){if(VIS&&VIS.c&&VIS.c.name===n&&VIS.ph!=='come')return{x:VIS.c.x,y:VIS.c.y,h:24};if(compHere().includes(c))return{x:c.x,y:c.y,h:c.k==='pico'||c.k==='roro'?18:24};return null}
 if(n==='ウルル'&&CUR==='machi')return{x:SHOPP.x*TS+16,y:SHOPP.y*TS+22,h:20};
 if(n==='ゲーム マシン'&&CUR==='machi')return{x:KAO.x*TS+8,y:KAO.y*TS+12,h:28};
 {const N={dome:['ハナ',HANAP],minato:['カイ',KAIP],reitou:['こおった ロボット',GADP],dump:['ゴミの 中の 声',RORO]}[CUR];if(N&&N[0]===n)return{x:N[1].x*TS+8,y:N[1].y*TS+14,h:24}}
 if(n==='ミオ'&&CUR==='metro')return S.flags.shut?{x:MIOP.x*TS+8,y:MIOP.y*TS+14,h:24}:{x:29*TS,y:11.6*TS,h:14};
 if(n==='はかせ'&&CUR==='tower')return{x:OJIP.x*TS+8,y:OJIP.y*TS+14,h:26};
 {const v=VILLS.find(v=>VDEF[v.i].n===n);if(v)return{x:v.x,y:v.y,h:24}}
 return null}
function tapMe(cx,cy){const r=cv.getBoundingClientRect(),s=PS/(cv.width/r.width),px=(P.x+OX)*s+r.left,py=(P.y-8+OY)*s+r.top;return Math.hypot(cx-px,cy-py)<14*s}
function posAbn(){const a=$('abn'),h=updAB.t;if(!h||a.style.display==='none')return;const r=cv.getBoundingClientRect(),gr=$('game').getBoundingClientRect(),s=PS/(cv.width/r.width);
 const tx=h.tx!=null&&h.rw==null?(h.tx+.5)*TS:h.x,ty=h.ry!=null?h.ry:h.tx!=null?h.ty*TS-4:h.y-12;a.style.left=((tx+OX)*s+r.left-gr.left)+'px';a.style.top=((ty+OY)*s+r.top-gr.top-6)+'px'}
function posDlg(){
 const d=$('dlg');if(!d.classList.contains('on'))return;
 const sp=spPos($('dwho').textContent);d.classList.toggle('npc',!!sp&&!sp.me);
 const r=cv.getBoundingClientRect(),gr=$('game').getBoundingClientRect(),k=cv.width/r.width,s=PS/k,W=r.width,H=gr.height,oy0=r.top-gr.top;
 const onS=sp&&(sp.x+OX)*s>-10&&(sp.x+OX)*s<W+10&&(sp.y+OY)*s>-10&&(sp.y+OY)*s<r.height+10;
 if(!onS){d.classList.remove('me','npc');d.style.left=d.style.right=d.style.top='';d.style.bottom='';d.style.width='';d.classList.remove('below');return}
 d.classList.add('me');
 const px=(sp.x+OX)*s+(r.left-gr.left),head=(sp.y-sp.h+OY)*s+oy0,foot=(sp.y+2+OY)*s+oy0;
 const w=Math.min(W-20,340),left=Math.max(10,Math.min(W-10-w,px-w/2)),h=d.offsetHeight;
 d.style.width=w+'px';d.style.left=left+'px';d.style.right='auto';
 const key=(typeof li!=='undefined'?li:0)+'|'+$('dtx').textContent.length*0+'|'+(lines&&lines[li]?lines[li][1]:'');
 if(posDlg.key!==key){posDlg.key=key;posDlg.below=head-Math.max(h,130)-14<12}
 const below=posDlg.below;
 d.classList.toggle('below',below);
 if(below){d.style.top=(foot+(d.classList.contains('think')?40:16))+'px';d.style.bottom='auto'}else{d.style.top='auto';d.style.bottom=(H-head+14)+'px'}
 d.style.setProperty('--tx',Math.max(22,Math.min(w-22,px-left))+'px');avoidTL(d,gr)}
function avoidTL(d,gr){const dr=d.getBoundingClientRect();let ob=0,orr=0;for(const id of ['gbox','ilog']){const e=$(id);if(id==='gbox'&&!e.classList.contains('on'))continue;const q=e.getBoundingClientRect();if(q.height<2)continue;ob=Math.max(ob,q.bottom-gr.top);orr=Math.max(orr,q.right-gr.left)}
 if(ob&&dr.top-gr.top<ob+6&&dr.left-gr.left<orr){d.style.top=(ob+8)+'px';d.style.bottom='auto';d.classList.remove('below')}}

/* ===== ループ ===== */
let last=performance.now();
function loop(now){const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;if(MINI.on){miniTick(dt);requestAnimationFrame(loop);return}
 if(mode==='play'&&S){const tz=document.getElementById('tut'),ez=document.getElementById('end'),qz=document.getElementById('qbar');if(!(tz&&tz.classList.contains('on'))&&!(ez&&ez.classList.contains('on'))&&!(qz&&qz.classList.contains('on'))){update(dt);fishTick(dt)}else{joy=null;P.ax=null;T+=0}render();posDlg();posMono();hudPos();posAbn()}else{T+=dt;titleBg()}
 requestAnimationFrame(loop)}
resize();toTitle();requestAnimationFrame(loop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});addEventListener('pagehide',()=>save());setInterval(()=>{if(S&&!document.hidden&&!$('title').classList.contains('on')&&!AUTO&&!talking())save()},10000); // お試しページが 新しく なって 開き直しても、10びょう前から つづけられる
window.claude?.hot?.snapshot?.(()=>({s:S}));
if('serviceWorker' in navigator&&location.protocol==='https:'&&/github\.io$/.test(location.hostname)){navigator.serviceWorker.register('sw.js').catch(()=>{})}
/* ===== オープニング：むかしの 村の ゆめ → カプセルで 目が さめる ===== */
const OBODY=['...kCcccccccCk..','..ksCcccccccCsk.','..kssCcccccCssk.','...kkCCCCCCCkk..'];
function playIntro(cb){const o=$('intro'),c=$('icv'),g=c.getContext('2d'),tx=$('itx');o.classList.add('on');audio();if(AC){playing=-1;play(9)}const t0=performance.now();let done=0,lastT=-1;g.imageSmoothingEnabled=false;
 const caps=[[0,'火山は しずかに なり、村は きょうも にぎやか。'],[3.6,'「これからも、みんなで 村を 大きく していこう！」'],[7,'…………。'],[8.6,'……ピッ……ピッ……ピッ……'],[11,'「……たくみ。おきて ください。」'],[13.4,'プシューッ……！']];
 const old=o2=>['d'].map(()=>[sprC([...HEAD_D,...OBODY,...LEG_A],0,o2),sprC([...HEAD_D,...OBODY,...LEG_B],0,o2)])[0];
 const V=[{c:'#8a6a3a',C:'#6a4a22',h:'#e0e0e0'},{c:'#d84a6a',C:'#a8304a'},{c:'#c08850',C:'#8a5a2e',h:'#3a1e10'},{c:'#c08850',C:'#8a5a2e'},{c:'#4aa0d8',C:'#2a6aa0',h:'#1e2a4a'},{c:'#5aa04a',C:'#3a7a2a',h:'#1a1a1a'},{c:'#f0c020',C:'#c09010',h:'#2a1a0a'}].map(old);
 const fin=()=>{if(done)return;done=1;bgmTo(mapTune());o.classList.remove('on');o.onpointerdown=null;URA.skip=null;cb&&cb()};URA.skip=fin;
 o.onpointerdown=null;const R=(cl,x,y,w,h)=>{g.fillStyle=cl;g.fillRect(Math.round(x),Math.round(y),w,h)};
 const step=()=>{if(done)return;const t=(performance.now()-t0)/1000;if(t>16){fin();return}
  for(const[a,b]of caps)if(t>=a&&lastT<a){tx.textContent=b;if(a===7&&AC){playing=-1;sfx('piro')}if(a===8.6||a===11){sfx('tap');setTimeout(()=>sfx('tap'),700)}if(a===13.4)sfx('quest')}lastT=t;
  if(t<8.4){// むかしの 村：火の まわりで おどる
   R('#141a40',0,0,160,200);for(let i=0;i<30;i++)if((Math.floor(t*2)+i)%6)R('#fff8c0',(i*47)%160,(i*29)%80,1,1);
   g.fillStyle='#2a2448';g.beginPath();g.moveTo(20,120);g.lineTo(66,50);g.lineTo(84,50);g.lineTo(130,120);g.fill();R('#3a3058',66,50,18,3);R('rgba(200,200,220,.3)',70+Math.sin(t)*3,38,9,8);
   R('#1e4a26',0,112,160,8);R('#3a7a34',0,118,160,82);for(let i=0;i<40;i++)R('#54963e',(i*37)%160,122+(i*19)%76,2,1);
   for(const hx of[8,112]){R('#5a3a1e',hx,96,40,26);for(let k=0;k<16;k++)R(k%3?'#c89a4a':'#a87a34',hx-4+k,96-k,48-k*2,1);R('#2a1810',hx+14,106,12,16)}
   const f=Math.floor(t*10)%3;g.globalAlpha=.25;g.fillStyle='#ffb040';g.beginPath();g.arc(80,150,44+f*2,0,7);g.fill();g.globalAlpha=1;R('#6a4424',68,160,24,5);R('#ff6a1a',71,140-f*2,18,22+f*2);R('#ffb030',74,145-f,12,16+f);R('#fff0a0',77,150,6,10);
   V.forEach((s,k)=>{const j=(Math.floor(t*4)+k)%2,a=k*22+4;g.drawImage(s[j],a,176-(j?4:0)+(k%2)*4)});
   const w=t<5.8?0:Math.min(1,(t-5.8)/2);if(w){g.fillStyle=`rgba(255,255,255,${w})`;g.fillRect(0,0,160,200)}}
  else{// カプセルの 中
   const w=Math.max(0,1-(t-8.4)/1.4),op=Math.max(0,Math.min(1,(t-13.4)/1.6));R('#0a1420',0,0,160,200);
   R('#2a3a54',20,20,120,170);R('#122436',28,28,104,154);for(let i=0;i<9;i++)R(i%2?'#1a3048':'#16283e',28,28+i*17,104,9);
   R('#c8d0dc',56,60,48,16);R('#ffffff',58,62,44,5);g.save();g.translate(80,104);g.scale(3,3);const s=TK.d[0];g.drawImage(s,-8,-14);g.restore();if(t<12.4){R('#f4c69c',68,80,8,5);R('#f4c69c',84,80,8,5);R('#4a2a14',69,83,6,1);R('#4a2a14',85,83,6,1)}
   g.fillStyle='rgba(120,220,255,.22)';g.fillRect(28,28,104,154*(1-op));R('rgba(255,255,255,.35)',36,34,6,Math.max(0,110-op*160));R('rgba(255,255,255,.2)',46,34,3,Math.max(0,90-op*140));
   const b=Math.floor(t*1.4)%2;R(b?'#5affd8':'#1a6a5a',36,186,14,3);R(b?'#1a6a5a':'#5affd8',56,186,8,3);R('#ff4ad8',112,186,12,3);
   if(op>0)for(let i=0;i<16;i++){g.globalAlpha=(1-op)*.8;R('#e8f8ff',10+(i*31)%140+Math.sin(t*5+i)*4,180-op*110-(i*13)%50,8,5);g.globalAlpha=1}
   if(w){g.fillStyle=`rgba(255,255,255,${w})`;g.fillRect(0,0,160,200)}if(t>15){g.fillStyle=`rgba(0,0,0,${Math.min(1,t-15)})`;g.fillRect(0,0,160,200)}}
  requestAnimationFrame(step)};requestAnimationFrame(step)}
function wakeScene(){S.flags.intro=1;S.rain=0;S.time=7*60;const fd=$('fade');fd.classList.add('on');checkQuest.busy=1;
 goMap('shelter',[2.6,7.7],1);P.dir='d';setTimeout(()=>{fd.classList.remove('on');FX.push({k:'dust',x:P.x,y:P.y-6,t:1});setTimeout(()=>{checkQuest.busy=0;checkQuest();save()},500)},500)}

/* ===== ものがたりの 人や きかいの 絵 ===== */
function evMark(g,x,y){const b=Math.floor(T*3)%2;g.fillStyle='#1a1420';g.fillRect(x-2,y-8-b,5,8);g.fillRect(x-2,y+1,5,4);g.fillStyle='#ffd83a';g.fillRect(x-1,y-7-b,3,6);g.fillRect(x-1,y+2,3,2)}
function drawSw(g,x,y,on){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};R('rgba(20,30,40,.35)',0,13,16,3);R('#140c18',1,-9,14,23);R('#6a7694',2,-8,12,21);R('#8a98ba',2,-8,12,2);R('#1c2030',4,-4,8,9);R('#140c18',6,on?-7:0,4,7);R(on?'#5affd8':'#ff5a5a',7,on?-6:1,2,5);R(on?'#5affd8':'#ff5a5a',4,8,8,2);if(!on&&Math.floor(T*3)%2)R('#ffd0d0',4,8,3,2)}
function drawEvs(g,ox,oy,L){const at=(x,y,f)=>L.push({y:(y+1)*TS-1,f:()=>f(x*TS+ox,y*TS+oy)});
 if(CUR==='shelter'){if(picoOn())at(PICOP.x,PICOP.y,(x,y)=>{sh(g,x+8,y+13,10);g.drawImage(PICOZ,x+1,y-2);evMark(g,x+8,y-10)});
  if(!S.flags.door)L.push({y:12.9*TS,f:()=>{const x=7*TS+ox,y=11*TS+oy;g.fillStyle='#140c18';g.fillRect(x-2,y+6,36,24);g.fillStyle='#8a92a8';g.fillRect(x,y+8,15,22);g.fillRect(x+17,y+8,15,22);g.fillStyle='#ffd83a';for(let i=0;i<8;i++)g.fillRect(x+i*4,y+8,2,2);g.strokeStyle='#2a3a8a';g.lineWidth=2;g.beginPath();g.moveTo(x-2,y+12);g.bezierCurveTo(x+12,y+30,x+18,y+6,x+34,y+22);g.stroke();g.strokeStyle='#c83a3a';g.beginPath();g.moveTo(x-2,y+26);g.bezierCurveTo(x+10,y+6,x+22,y+34,x+34,y+12);g.stroke()}})}
 if(CUR==='dump'&&!S.comp.roro)at(RORO.x,RORO.y,(x,y)=>{const j=Math.floor(T*6)%5===0?1:0;g.drawImage(JUNKP[1],x-2+j,y-5);if(evOn('roro')){g.fillStyle='#ff9a3a';g.fillRect(x+5,y-6-j,7,4);g.fillStyle='#1c2030';g.fillRect(x+6,y-5-j,2,2);g.fillRect(x+9,y-5-j,2,2);evMark(g,x+8,y-14)}});
 if(CUR==='metro'){FUSEP.forEach(([a,b],i)=>{if(fuseOn(i))at(a,b,(x,y)=>{g.drawImage(ICS.fuse,x+2,y+2);g.fillStyle='rgba(90,220,255,'+(.25+.2*Math.sin(T*5+i))+')';g.beginPath();g.arc(x+8,y+8,10,0,7);g.fill();twinkle(g,x+11,y+3,i*.4)})});
  if(!S.comp.mio){if(S.flags.shut)at(MIOP.x,MIOP.y,(x,y)=>{const s=MIOS.d[Math.floor(T*2)%2];sh(g,x+8,y+14,10);g.drawImage(s,x,y+14-s.height);evMark(g,x+8,y-14)});else L.push({y:13*TS,f:()=>{const x=27*TS+ox,y=11*TS+oy;for(let i=0;i<4;i++){g.fillStyle=i%2?'#8a92a8':'#a8b0c4';g.fillRect(x,y-6+i*5,64,5)}g.fillStyle='#140c18';g.fillRect(x+66,y-2,9,14);g.fillStyle='#c8a02a';g.fillRect(x+67,y-1,7,12);for(let i=0;i<3;i++){g.fillStyle='#1c2030';g.fillRect(x+69,y+i*4,3,3)}evMark(g,x+32,y-14)}})}}
 const npc=(k,p,spr,on)=>{if(!S.comp[k]&&evOn(k))at(p.x,p.y,(x,y)=>{const s=spr.d[Math.floor(T*2)%2];sh(g,x+8,y+14,10);g.drawImage(s,x+8-Math.round(s.width/2),y+14-s.height);if(on)on(x,y);evMark(g,x+8,y+4-s.height)})};
 if(CUR==='dome')npc('hana',HANAP,HANAS);if(CUR==='minato')npc('kai',KAIP,BOY);
 if(CUR==='reitou'&&!S.comp.gad)at(GADP.x,GADP.y,(x,y)=>{g.drawImage(GADS.d[0],x-4,y-10);g.fillStyle='rgba(150,220,255,.55)';g.fillRect(x-6,y-13,28,28);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x-4,y-11,3,20);g.fillRect(x+1,y-11,2,10);g.fillStyle='#5ab0ff';g.fillRect(x+5,y-1+Math.floor(T*2)%4,1,2);if(evOn('gad'))evMark(g,x+8,y-22)});
 if(CUR==='tower')at(OJIP.x,OJIP.y,(x,y)=>{const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};R('#140c18',-6,-20,28,36);R('#c8d0dc',-5,-19,26,34);R('#1c2a44',-2,-16,20,26);if(!S.flags.ojii){g.drawImage(OJIS.d[0],x,y-14);R('rgba(120,220,255,.4)',-2,-16,20,26);R('rgba(255,255,255,.6)',0,-14,2,18);evMark(g,x+8,y-28)}else R('#0a1424',-2,-16,20,26);R(S.flags.ojii?'#5affd8':'#ff5a5a',-3,12,8,2)});
 if(SWS[CUR])SWS[CUR].forEach(([a,b],i)=>at(a,b,(x,y)=>drawSw(g,x,y,!!(S.sw&&S.sw[CUR]&&S.sw[CUR][i]))));
}
window.__m={renderGun,renderRobo,roMake,get EB(){return EB},dex:DEX,cntA,lookPil,openFM,openDoor,wakePico,talkVill,openShop,openBox,say,get VIS(){return VIS},eatItem,fishing,treeCut,RECIPES,pact:a=>panel.fn(a),update,LOTS,BENCH,SPRING,FIRE,applyRocks,zoneAt,goMap,MAPS,get CUR(){return CUR},compHere,joinComp,talkComp,bossDown,spawnDrops,morning,curZone,freeAt,unstick,hurtMob,findTarget,actBtn,doHit,get S(){return S},P,MOBS:()=>MOBS,startGame,attack,throwStone,openBench,craft,get slots(){return slots},set slots(v){slots=v},checkQuest,QUESTS,fishing,fishTap,sleep,LOTS,openLot,openFire,give,get OX(){return OX},get OY(){return OY},get PS(){return PS},get active(){return active},next,talking};

// とれる 物の 場所を キラキラ
const FURL={f_lamp:40,f_heart:48,f_mushi:34,f_hikari:58,f_stove:66};
const srchUsed=(x,y)=>S.srchD&&S.srchD[CUR+':'+x+','+y]===S.day;
// きまり：キラキラは「いま 手に 入る 物」だけ。きえている 時間は 作らない（夜や くらい 所でも 見えるように、さいごに まとめて かく）
// いま 歩いて 行ける マス（かべや がれきの むこうの 物には、行けるように なるまで キラキラを 出さない）
let RCH=null;function reachNow(){const k=CUR+Object.keys(S.chop||{}).length+'/'+Object.keys(S.m[CUR]&&S.m[CUR].rk||{}).length;if(RCH&&RCH.k===k&&T-RCH.t<.8&&T>=RCH.t)return RCH.a;const a=new Uint8Array(MW*MH),s=[Math.floor(P.x/TS),Math.floor((P.y-2)/TS)];if(s[0]<0||s[1]<0||s[0]>=MW||s[1]>=MH)return RCH?RCH.a:a;const q=[s[1]*MW+s[0]];a[q[0]]=1;for(let i=0;i<q.length;i++){const x=q[i]%MW,y=(q[i]/MW)|0;for(let d=0;d<4;d++){const X=x+(d===0)-(d===1),Y=y+(d===2)-(d===3);if(X<0||Y<0||X>=MW||Y>=MH)continue;const n=Y*MW+X;if(a[n]||block(X,Y))continue;a[n]=1;q.push(n)}}RCH={k,t:T,a};return a}
const canTile=(tx,ty)=>{const a=reachNow(),g=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH&&a[y*MW+x];return !!(g(tx,ty)||g(tx+1,ty)||g(tx-1,ty)||g(tx,ty+1)||g(tx,ty-1))};
const canDrop=(x,y)=>{const a=reachNow(),tx=Math.floor(x/TS),ty=Math.floor(y/TS);for(let b=ty-1;b<=ty+1;b++)for(let c=tx-1;c<=tx+1;c++){if(b<0||c<0||c>=MW||b>=MH||!a[b*MW+c])continue;const px=Math.max(c*TS+5,Math.min(c*TS+11,x)),py=Math.max(b*TS+4,Math.min(b*TS+15,y));if(Math.hypot(px-x,py-y)<9.5)return true}return false};
let TWQ=[];function twinkle(g,x,y,ph){TWQ.push([x,y,ph])}
function twFlush(g){const q=TWQ;TWQ=[];for(const[a,b,c]of q)twDraw(g,a,b,c)}
function twDraw(g,x,y,ph){const k=.5+.5*Math.sin((T*1.1+ph)*4.2),r=Math.round(2+k*2);x=Math.round(x);y=Math.round(y);
 g.fillStyle='rgba(255,240,120,.9)';g.fillRect(x-r,y,r*2+1,1);g.fillRect(x,y-r,1,r*2+1);if(k>.6){g.fillRect(x-1,y-1,1,1);g.fillRect(x+1,y-1,1,1);g.fillRect(x-1,y+1,1,1);g.fillRect(x+1,y+1,1,1)}g.fillStyle='#ffffff';g.fillRect(x,y,1,1)}
function drawSparkles(g,ox,oy,t0,t1,u0,u1){
 {const c=relicOn()&&chizuPos();if(c){twinkle(g,c[0]+ox+5,c[1]+oy-12,.3);twinkle(g,c[0]+ox-6,c[1]+oy-4,1.1)}}
 for(const d of S.drops)if(canDrop(d.x,d.y))twinkle(g,d.x+ox+3,d.y+oy-9,(d.x*.37+d.y*.11)%2);
 for(const f of fishPts()){const cx=f.x*TS+8+ox,cy=f.y*TS+9+oy,dx=Math.round(Math.sin(T*1.3+f.x)*7);g.fillStyle='rgba(10,20,40,.45)';g.fillRect(cx-6+dx,cy-1,12,4);g.fillRect(cx-3+dx,cy-3,6,8);for(let k=0;k<2;k++){const r=((T*.8+k*.5)%1);g.globalAlpha=(1-r)*.8;g.strokeStyle='#7af0ff';g.lineWidth=1;g.beginPath();g.ellipse(cx+dx,cy+1,4+r*8,2+r*4,0,0,Math.PI*2);g.stroke()}g.globalAlpha=1;drawDrone(g,cx+dx,cy-30+Math.round(Math.sin(T*3+f.y)*2),'fonigiri');{const px=f.lx*TS+(f.lx<f.x?12:f.lx>f.x?3:12)+ox,py=f.ly*TS+(f.ly<f.y?6:2)+oy;g.fillStyle='#140c18';g.fillRect(px-1,py-1,4,12);g.fillStyle='#8a92a8';g.fillRect(px,py,2,10);g.fillStyle='#140c18';g.fillRect(px+2,py-2,9,8);g.fillStyle='#00e5ff';g.fillRect(px+3,py-1,7,6);g.fillStyle='#fff';g.fillRect(px+5,py,3,3)}}
 for(let ty=t0;ty<t1;ty++)for(let tx=u0;tx<u1;tx++){const c=MAP[ty][tx];if(!'NBOT'.includes(c)||!canTile(tx,ty))continue;if(c==='N'&&!S.bpick[tx+','+ty]&&!(S.banD&&S.banD[CUR+':'+tx+','+ty]===S.day))twinkle(g,tx*TS+ox+9,ty*TS+oy-10,(tx*.5+ty*.9)%2.2);if(c==='B'&&!S.bpick[tx+','+ty])twinkle(g,tx*TS+ox+11,ty*TS+oy+3,(tx*.7+ty*.3)%2.2);
  // 柱・がれきは、こわせる どうぐを もっている 時だけ
  if(c==='O'&&cnt('hammer'))twinkle(g,tx*TS+ox+12,ty*TS+oy+2,(tx*.7+ty*.3)%2.2);if(c==='T'){const cu=treeCut(CUR,tx,ty),ch=S.chop[tx+','+ty];if(cu&&!ch&&cnt('cutter')||cu==='once'&&ch&&CUR==='machi'&&cnt('shovel'))twinkle(g,tx*TS+ox+12,ty*TS+oy+(ch?4:-6),(tx*.7+ty*.3)%2.2)}}
 if(SRCH[CUR])for(const[a,b]of SRCH[CUR].L){const x=a*TS+ox,y=b*TS+oy,u=srchUsed(a,b);
  if(CUR==='metro'){g.fillStyle='#140c18';g.fillRect(x+4,y+6,9,8);g.fillStyle=u?'#4a4e5e':'#5ad8c8';g.fillRect(x+5,y+8,3,5);g.fillRect(x+9,y+7,3,6);g.fillStyle=u?'#5a5e6e':'#c8fff0';g.fillRect(x+6,y+9,1,2);g.fillRect(x+10,y+8,1,2)}
  else if(CUR==='reitou'&&!u){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x+3,y+5,4,1);g.fillRect(x+9,y+10,3,1);g.fillStyle='#7ab0d8';g.fillRect(x+5,y+8,5,1);g.fillRect(x+7,y+6,1,5)}
  else if(CUR==='tower'&&!u){g.fillStyle=Math.floor(T*4+a)%2?'#ff7a1a':'#ffd83a';g.fillRect(x+6,y+9,3,2);g.fillRect(x+10,y+6,2,2)}
  if(!u&&canTile(a,b))twinkle(g,x+8,y+3,(a*.41+b*.17)%2)}
 if(CUR==='dome')for(const[a,b]of KURIT)if(!(S.kuriD&&S.kuriD[a+','+b]===S.day)&&canTile(a,b))twinkle(g,a*TS+ox+8,b*TS+oy-16,(a*.3)%2);
}
document.addEventListener('pointerdown',e=>{if(mode==='play'&&$('chz').classList.contains('on')){e.stopPropagation();e.preventDefault();chzTap();return}if(mode==='play'&&$('zkpop').classList.contains('on')){e.stopPropagation();e.preventDefault();audio();zkTap();window.__swal=performance.now();return}},true);
// ずかんの おしらせを タップした 時、下の ボタンまで おされないように する
['click','pointerup'].forEach(ev=>document.addEventListener(ev,e=>{if(window.__swal&&performance.now()-window.__swal<450){e.stopPropagation();e.preventDefault()}},true));
document.addEventListener('pointerdown',e=>{const q=$('qbar');if(q&&q.classList.contains('on')&&!e.target.closest('#qbar,#tbn,#eqb,#tut'))q.classList.remove('on')},true);
