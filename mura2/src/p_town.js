/* ===== 町が 元気に なっていく（コアが もどるたびに ひろばの 見た目が かわる） ===== */
// 電気：街灯　みどり：草と 花（p_tiles の grass）　3つ：かざりの 明かり　電波：大きな モニター　車：道を 走る 車　さいご：花びら
const LAMPS=[[11.4,15.2],[25.6,14.9],[12.6,24.8],[24.6,24.4],[5.6,10.9],[21,7.8],[31.6,10.9],[13.2,10.8],[29,7.8],[6.4,18.8]];
const TMON={x:7.2,y:1.9};
function drawLamp(g,x,y,on,i){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x+a),Math.round(y+b),w,h)};R('rgba(20,30,40,.35)',-4,-1,9,3);R('#140c18',-2,-27,4,27);R('#5a6480',-1,-26,2,25);R('#3e4660',-3,-3,6,3);
 if(on){const f=.8+.2*Math.sin(T*3+i);g.globalAlpha=.16*f;g.fillStyle='#ffe88a';g.beginPath();g.arc(Math.round(x),Math.round(y-29),11,0,7);g.fill();g.globalAlpha=1;R('#140c18',-4,-34,8,8);R('#ffe88a',-3,-33,6,6);R('#fffbe0',-2,-32,3,3)}else{const t=i%3===0?2:0;R('#140c18',-4+t,-33+t,8,7);R('#5a6272',-3+t,-32+t,6,5);R('#3a4050',-1+t,-31+t,3,3)}R('#8a94ac',-5,-35,10,2)}
const CARC=[['#e8483a','#a82a24'],['#4a9aff','#2a62c8'],['#ffc83a','#c0841a'],['#f4f8ff','#a8b4cc']];
let TCAR=[];
function townCar(g,c,x,y){const R=(k,a,b,w,h)=>{g.fillStyle=k;g.fillRect(Math.round(x+(c.v>0?a:-a-w)),Math.round(y+b),w,h)},C=CARC[c.c],b=c.bus,L=b?21:12,bob=c.st?0:Math.floor(T*10+c.x)%2;R('rgba(20,30,40,.35)',-L,-2,L*2,4);R('#140c18',-L,-(b?22:9)-bob,L*2,b?20:8);R(C[0],-L+1,-(b?21:8)-bob,L*2-2,b?18:6);R(C[1],-L+1,-5-bob,L*2-2,2);
 if(b){R('#fff',-L+1,-21-bob,L*2-2,3);for(let i=0;i<4;i++)R('#bfeaff',-L+4+i*8,-16-bob,6,6);R('#ffe88a',L-3,-7-bob,2,3)}else{R('#140c18',-8,-15-bob,15,7);R(C[0],-7,-14-bob,13,2);R('#bfeaff',-6,-12-bob,5,4);R('#bfeaff',1,-12-bob,5,4);R('#ffe88a',L-3,-7-bob,2,2)}
 for(const a of[-L+3,L-8]){R('#140c18',a,-4,6,6);R('#8a92a8',a+2,-2,2,2)}}
const townFolk=()=>[P,...compHere(),...VILLS,...(roHere()?[RB]:[])];
function townTick(dt){if(CUR!=='machi'||!coreOn('odori')||DF.on){TCAR.length=0;return}
 townTick.n=(townTick.n??2)-dt;if(townTick.n<=0&&TCAR.length<3){townTick.n=4+Math.random()*6;const l=Math.random()<.5;if(!TCAR.some(c=>(c.v>0)===l&&(l?c.x<60:c.x>MW*TS-60)))TCAR.push({v:l?1:-1,x:l?-24:MW*TS+24,y:l?8*TS+14:9*TS+14,c:Math.floor(Math.random()*4),bus:Math.random()<.35,w:0})}
 for(const c of TCAR){const fr=q=>Math.abs(q.y-c.y+2)<13&&(q.x-c.x)*c.v>0&&(q.x-c.x)*c.v<(c.bus?40:30),st=townFolk().some(fr)||TCAR.some(o=>o!==c&&o.v===c.v&&(o.x-c.x)*c.v>0&&(o.x-c.x)*c.v<56);if(st&&!c.st&&fr(P))FX.push({k:'num',x:c.x,y:c.y-20,t:.9,v:'プップー',good:2});c.st=st;c.sp=(c.sp||46)+((st?0:46)-(c.sp||0))*Math.min(1,dt*7);if(!st)c.x+=c.v*Math.max(8,c.sp)*dt}
 TCAR=TCAR.filter(c=>c.x>-40&&c.x<MW*TS+40)}
function townDraw(g,ox,oy,L){const e=coreOn('dump'),n=civ();
 LAMPS.forEach(([a,b],i)=>L.push({y:b*TS+1,f:()=>drawLamp(g,a*TS+ox,b*TS+oy,e,i)}));
 for(const c of TCAR)L.push({y:c.y,f:()=>townCar(g,c,c.x+ox,c.y+oy)});
 // 大きな モニター
 L.push({y:6*TS+.5,f:()=>{const x=Math.round(TMON.x*TS+ox),y=Math.round(TMON.y*TS+oy),R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};R('#140c18',-1,-1,48,30);R('#5a6480',0,0,46,28);if(!coreOn('reitou')){R('#1c2030',2,2,42,24);R('#2e3448',4,4,14,2);R('#3a4258',26,8,1,9);R('#3a4258',22,14,9,1);return}
  const k=Math.floor(T/3)%4;R(['#1a3a8a','#8a2a6a','#1a6a4a','#8a5a1a'][k],2,2,42,24);if(k===0){R('#5affd8',12,8,5,7);R('#5affd8',29,8,5,7);R('#5affd8',15,19,16,2);R('#5affd8',13,17,2,2);R('#5affd8',31,17,2,2)}if(k===1){R('#ff8ac0',15,8,6,5);R('#ff8ac0',25,8,6,5);R('#ff8ac0',14,11,18,4);R('#ff8ac0',17,15,12,3);R('#ff8ac0',20,18,6,3)}if(k===2){R('#ffe88a',16,8,2,11);R('#ffe88a',28,8,2,11);R('#ffe88a',16,7,14,3);R('#ffe88a',12,17,6,4);R('#ffe88a',24,17,6,4)}if(k===3){R('#fff',10,12,20,8);R('#ffd83a',30,14,6,6);R('#1c2030',13,19,4,4);R('#1c2030',28,19,4,4)}R('rgba(255,255,255,.18)',2,2+Math.floor(T*12)%23,42,1)}});
 // かざりの 明かり
 if(n>=3){const A=[(PIL.x+1)*TS+ox,PIL.y*TS+oy-36],C=['#ffe04a','#ff7ab8','#6ae0ff','#8aff9a'];L.push({y:1e6,f:()=>{for(let i=0;i<4;i++){if(i>n-2)break;const B=[LAMPS[i][0]*TS+ox,LAMPS[i][1]*TS+oy-32],m=Math.ceil(Math.hypot(B[0]-A[0],B[1]-A[1])),pt=u=>[Math.round(A[0]+(B[0]-A[0])*u),Math.round(A[1]+(B[1]-A[1])*u+Math.sin(u*3.14)*15)];g.fillStyle='#2a2438';for(let k=0;k<=m;k++){const[x,y]=pt(k/m);g.fillRect(x,y,1,1)}for(let k=5,q=0;k<m-3;k+=9,q++){const[x,y]=pt(k/m),on=(Math.floor(T*2)+q+i)%5!==0;g.fillStyle='#2a2438';g.fillRect(x-2,y,5,5);g.fillStyle=on?C[(q+i)%4]:'#8a8494';g.fillRect(x-1,y+1,3,3);if(on){g.fillStyle='#fff';g.fillRect(x-1,y+1,1,1)}}}}})}
 // 花びら
 if(coreOn('tower'))L.push({y:1e6+1,f:()=>{for(let i=0;i<14;i++){const sp=9+hsh(i,2)*9,y=(T*sp+hsh(i,5)*BH)%(BH+10)-5,x=((hsh(i,9)*BW+Math.sin(T*.8+i)*14+T*5)%(BW+10))-5;g.fillStyle=i%3?'#ffc0dc':'#fff0f6';g.fillRect(Math.round(x),Math.round(y),2,i%2?2:1)}}})}
