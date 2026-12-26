// 14. らくがきワン：夜の 黒板。形を かくと 本物に なって、らくがき犬を たすける。
'use strict';
DEFS[14]=()=>{
const F='Chalk',BD='#23473a',WH='#f6f4ea',YE='#ffe27a',PI='#ff9fb8',CY='#8fdcf0',GR='#a6e39a',OR='#ffb27a',PU='#cdb4ff',COLS=[YE,PI,CY,GR,OR];
let fr=0;const hs=(a,b=0)=>{const v=Math.sin(a*127.1+b*311.7+1.3)*43758.5453;return v-Math.floor(v)};
const J=(i,s,k=1.5)=>(hs(i+s*13.7,fr%4+s)-.5)*2*k;
/* チョークの 線：毎秒 7回 ふるえる */
function sk(g,p,col=WH,lw=4,closed=0,sd=1,am=1.5){if(p.length<2)return;g.strokeStyle=col;g.lineCap='round';g.lineJoin='round';for(let q=0;q<2;q++){g.lineWidth=q?lw*.55:lw;g.globalAlpha*=q?1/.8:.8;g.beginPath();for(let i=0;i<p.length;i++){const x=p[i][0]+J(i,sd+q*7,am)+q*1.1,y=p[i][1]+J(i+50,sd+q*7,am)-q*.8;g[i?'lineTo':'moveTo'](x,y)}if(closed)g.closePath();g.stroke()}}
const path=(g,p)=>{g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.closePath()};
// ななめの 線で ぬる
const fill=(g,p,col,al=.55,sp=6,ang=-.7)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}const R=hyp(c-a,d-b)/2+6;g.save();path(g,p);g.clip();g.translate((a+c)/2,(b+d)/2);g.rotate(ang);g.beginPath();let k=0;for(let y=-R;y<R;y+=sp,k++){g.moveTo(-R,y+J(k,3,1));g.lineTo(R,y+J(k,5,1))}g.lineWidth=sp*.8;g.strokeStyle=col;const o=g.globalAlpha;g.globalAlpha=o*al;g.stroke();g.globalAlpha=o;g.restore()};
const board=(g,p)=>{path(g,p);g.fillStyle=BD;g.fill()};
const C=(x,y,a,b=a,n=18,r=0)=>{const p=[];for(let i=0;i<n;i++){const q=i/n*TAU+r;p.push([x+Math.cos(q)*a,y+Math.sin(q)*b])}return p};
const arc=(x,y,r,a,b,n=10,ry=r)=>{const p=[];for(let i=0;i<=n;i++){const q=lerp(a,b,i/n);p.push([x+Math.cos(q)*r,y+Math.sin(q)*ry])}return p};
const dot=(g,x,y,r,c)=>{circ(g,x+J(x,2,.6),y+J(y,3,.6),r);g.fillStyle=c;g.fill()};
const tx=(g,s,x,y,sz,c=WH,al='center')=>{text(g,s,x+J(1,sz,.7),y+J(2,sz,.7),sz,F,c,al);g.lineWidth=sz*.035;g.strokeStyle=c;g.strokeText(s,x,y)};
let S=null;const spr=()=>S||(S={
 bd:sprite(390,880,g=>{const R=rng(9);g.fillStyle=BD;g.fillRect(0,0,390,880);for(let i=0;i<46;i++){const x=R()*390,y=R()*880,r=40+R()*120,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(220,240,225,.055)');q.addColorStop(1,'rgba(220,240,225,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}for(let i=0;i<16;i++){g.save();g.translate(R()*390,R()*880);g.rotate((R()-.5)*.9);g.fillStyle='rgba(230,245,235,.022)';g.fillRect(-150,-18,300,36);for(let k=0;k<7;k++){g.fillStyle='rgba(230,245,235,.03)';g.fillRect(-150,-18+R()*36,300,1.4)}g.restore()}
   // きのうの 字の 消しのこり
   g.lineCap='round';g.globalAlpha=.15;const w=(q,x,y,z,r=0)=>{g.save();g.translate(x,y);g.rotate(r);text(g,q,0,0,z,F,WH);g.restore()};w('3 + 5 = 8',92,212,34,-.05);w('12 - 7 = 5',286,300,28,.04);w('あしたの もちもの',150,392,22,-.03);w('たいそうぎ ふでばこ',172,424,18,-.03);w('大きな 木',300,470,26,.06);w('やま かわ そら',108,700,24,.03);w('100てん！',286,742,28,-.08);g.lineWidth=3;g.strokeStyle=WH;for(const[x,y,q]of[[330,392,20],[46,300,15],[60,770,18]]){g.beginPath();for(let i=0;i<=10;i++){const a=i/10*TAU-1.57,z=i%2?q*.45:q;g[i?'lineTo':'moveTo'](x+Math.cos(a)*z,y+Math.sin(a)*z)}g.stroke()}g.beginPath();for(let a=0;a<17;a+=.3)g[a?'lineTo':'moveTo'](210+Math.cos(a)*a*1.7,300+Math.sin(a)*a*1.7);g.stroke();g.globalAlpha=1;for(let i=0;i<9;i++){g.save();g.translate(R()*390,160+R()*620);g.rotate((R()-.5)*.6);g.fillStyle='rgba(38,76,62,.32)';g.fillRect(-90,-14,180,28);g.restore()}},1.5),
 grain:sprite(256,256,g=>{const R=rng(3);for(let i=0;i<7000;i++){g.fillStyle=`rgba(0,0,0,${.25+R()*.6})`;const s=.6+R()*1.7;g.fillRect(R()*256,R()*256,s,s)}for(let i=0;i<500;i++){g.fillStyle=`rgba(0,0,0,${R()*.3})`;g.fillRect(R()*256,R()*256,2+R()*9,1)}},1)});
/* 形を 見わける：0まる 1さんかく 2せん 3ギザギザ */
function judge(raw){let L=0;for(let i=1;i<raw.length;i++)L+=hyp(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]);if(L<46)return-1;const n=48,p=[raw[0]];let acc=0,st=L/(n-1);let a=raw[0];for(let i=1;i<raw.length;){const b=raw[i],d=hyp(b[0]-a[0],b[1]-a[1]);if(acc+d>=st&&d>0){const k=(st-acc)/d;a=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];p.push(a);acc=0}else{acc+=d;a=b;i++}}
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of p){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}const dg=hyp(x1-x0,y1-y0),m=p.length,gap=hyp(p[0][0]-p[m-1][0],p[0][1]-p[m-1][1]);let turn=0;for(let i=4;i<m-4;i+=4){const u=Math.atan2(p[i][1]-p[i-4][1],p[i][0]-p[i-4][0]),v=Math.atan2(p[i+4][1]-p[i][1],p[i+4][0]-p[i][0]);turn+=angd(u,v)}
  const fat=Math.min(x1-x0,y1-y0)/Math.max(x1-x0,y1-y0,1);const rdp=(a,b)=>{let w=0,k=-1;const[ax,ay]=p[a],[bx,by]=p[b],l=hyp(bx-ax,by-ay)||1;for(let i=a+1;i<b;i++){const d=l<8?hyp(p[i][0]-ax,p[i][1]-ay):Math.abs((bx-ax)*(ay-p[i][1])-(ax-p[i][0])*(by-ay))/l;if(d>w){w=d;k=i}}return w>dg*.11?[...rdp(a,k),k,...rdp(k,b)]:[]};
  if((gap<dg*.38||Math.abs(turn)>5.2)&&fat>.28){let A=0,P=0;for(let i=0;i<m;i++){const q=p[(i+1)%m];A+=p[i][0]*q[1]-q[0]*p[i][1];P+=hyp(q[0]-p[i][0],q[1]-p[i][1])}const c=4*Math.PI*Math.abs(A/2)/(P*P);if(Math.abs(turn)>2.6||c>.35)return c>.7||Math.abs(turn)>8?0:1}
  const v=rdp(0,m-1).length;return v>=2?3:v===1&&fat>.4?1:2}
// かいた 線を 大きさ1に そろえる
const norm=raw=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y]of raw){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}const s=1/Math.max(x1-x0,y1-y0,1),cx=(x0+x1)/2,cy=(y0+y1)/2,st=Math.max(1,raw.length/60),p=[];for(let i=0;i<raw.length;i+=st){const q=raw[i|0];p.push([(q[0]-cx)*s,(q[1]-cy)*s])}p.push([(raw[raw.length-1][0]-cx)*s,(raw[raw.length-1][1]-cy)*s]);return{p,cx,cy,sz:1/s,w:(x1-x0)*s,h:(y1-y0)*s,flip:raw[0][0]>raw[raw.length-1][0]}};
const put=(n,x,y,s,r=0)=>{const c=Math.cos(r),q=Math.sin(r);return n.p.map(([a,b])=>[x+(a*c-b*q)*s,y+(a*q+b*c)*s])};
/* ワン太。足もとが 原点 */
function wan(g,x,y,s,o={}){const t=o.t,w=o.walk||0,b=o.belly||0,f=o.face||'',er=o.er||0;g.save();g.translate(x,y);g.rotate(o.rot||0);g.scale(s,s);const st=Math.sin(t*15)*w,by=-34-Math.abs(Math.cos(t*15))*4*w+(w?0:Math.sin(t*3)*1.2);
  // 足
  [[-24,1],[-12,-1],[14,1],[26,-1]].forEach(([q,d],i)=>sk(g,[[q,by+10],[q+st*d*7,by+24],[q+st*d*13,0-Math.max(0,st*d)*7],[q+st*d*13+7,0-Math.max(0,st*d)*7]],WH,4,0,i+3,1));
  // しっぽ
  if(!er)sk(g,arc(-46-b*12,by-12,12,1.3,-2.6+Math.sin(t*(f==='sad'?2:16))*.5,9),WH,4,0,8,1);else sk(g,[[-36,by-8],[-41,by-12]],'rgba(246,244,234,.5)',4,0,8,1);
  // からだ
  const bd=[[-36,by-14],[-20,by-19],[10,by-18],[34,by-14],[37,by+4],[30,by+16+b*13],[0,by+17+b*24],[-30,by+15+b*13],[-39,by+2]];board(g,bd);if(b>.2)fill(g,C(-2,by+10+b*8,18+b*8,10+b*7),PI,.4,5);sk(g,bd,WH,4,1,2,1.2);fill(g,C(-14,by-5,11,8),OR,.8,4);
  // 頭
  g.save();g.translate(40,by-34);g.rotate((o.nod||0)+Math.sin(t*3)*.04);const hd=C(0,0,29,26,14,.2);board(g,hd);sk(g,hd,WH,4,1,4,1.4);
  const ea=Math.sin(t*(w?15:3))*.15*(w?1.6:.5)+(f==='o'?-.9:0);for(const e of[[-17,-17,-1],[14,-20,1]]){g.save();g.translate(e[0],e[1]);g.rotate(ea*e[2]);const p=[[0,0],[e[2]*13-3,-5],[e[2]*18,20],[e[2]*7,24]];board(g,p);fill(g,p,OR,.85,4);sk(g,p,WH,3.6,1,e[2]+6,1);g.restore()}
  // 顔
  if(f==='happy'){sk(g,arc(-3,-4,6,Math.PI*1.1,Math.PI*1.9,5),WH,3.4,0,11,.6);sk(g,arc(15,-5,6,Math.PI*1.1,Math.PI*1.9,5),WH,3.4,0,12,.6)}else if(f==='o'){for(const q of[-3,15]){sk(g,C(q,-5,7,8,9),WH,2.6,1,q,.6);dot(g,q+1,-5,2.4,WH)}}else{dot(g,-2,-5,f==='sad'?3:4,WH);dot(g,15,-6,f==='sad'?3:4,WH);if(f==='sad'){sk(g,[[-9,-13],[1,-17]],WH,2.6,0,13,.5);sk(g,[[11,-18],[21,-14]],WH,2.6,0,14,.5)}if(f==='mad'){sk(g,[[-9,-17],[2,-11]],WH,3,0,13,.5);sk(g,[[11,-12],[22,-18]],WH,3,0,14,.5)}}
  fill(g,C(-12,5,6,4),PI,.9,3);fill(g,C(24,3,5,4),PI,.9,3);dot(g,9,2,4.6,WH);
  if(f==='eat'){const m=C(9,13,7+Math.sin(t*22)*3,6+Math.sin(t*22)*3,9);fill(g,m,PI,.9,3);sk(g,m,WH,2.8,1,15,.6)}else if(f==='o')sk(g,C(9,14,4,5,8),WH,2.8,1,15,.5);else if(f==='sad')sk(g,arc(9,18,7,Math.PI*1.15,Math.PI*1.85,6),WH,2.8,0,15,.5);else{sk(g,[[0,9],[4,14],[9,10],[14,14],[19,8]],WH,3,0,15,.6);if(f==='happy'){const m=arc(9,12,6,0,Math.PI,6,9);fill(g,m,PI,1,3);sk(g,m,WH,2.4,0,16,.5)}}
  g.restore();
  sk(g,[[22,by-20],[30,by-10],[42,by-7]],YE,5,0,17,.8);dot(g,36,by-3,4,YE);g.restore()}
// チョークの くも
const cloud=(g,x,y,s,f,t,c=CY)=>{g.save();g.translate(x,y);g.scale(s,s);const p=[];for(const[a,b,r,u,v]of[[-46,8,22,2.2,4.4],[-16,-14,28,3.4,5.4],[22,-10,25,4.1,6],[50,10,20,4.8,7.4]])p.push(...arc(a,b,r,u,v,6));p.push([40,28],[0,31],[-40,29]);board(g,p);fill(g,p,c,.4,7);sk(g,p,WH,4,1,21,1.4);if(f==='cry'){for(const q of[-14,14]){sk(g,arc(q,0,6,.2,Math.PI-.2,5),WH,3.4,0,q+30,.6);sk(g,[[q,8],[q-1,19]],CY,3.6,0,q+31,1.4)}const m=C(0,14,8,6,9);fill(g,m,PI,.9,3);sk(g,m,WH,3,1,33,.7)}else if(f==='o'){for(const q of[-14,14]){sk(g,C(q,0,6,7,8),WH,3,1,q+30,.6);dot(g,q,0,2.4,WH)}sk(g,C(0,15,4,5,7),WH,3,1,33,.5)}g.restore()};
/* けしけし（黒板けし） */
function keshi(g,x,y,s,o){const t=o.t;g.save();g.translate(x,y);g.rotate((o.rot||0)+Math.sin(t*9)*.06);g.scale(s,s);const top=[[-62,-58],[62,-58],[64,-12],[-64,-12]],fe=[[-64,-12],[64,-12],[60,30],[-60,30]];board(g,top);board(g,fe);fill(g,top,o.ok?GR:'#6a8fe0',.9,5);sk(g,top,WH,4.5,1,41,1.5);fill(g,fe,o.ok?WH:'#b9b9ae',.9,4,1.2);sk(g,fe,WH,4,1,42,1.5);sk(g,arc(0,-58,34,Math.PI,TAU,8,24),WH,6,0,43,1.4);
  if(o.ok){for(const q of[-18,18])sk(g,arc(q,-34,8,Math.PI*1.1,Math.PI*1.9,5),WH,4,0,q+44,.6);sk(g,arc(0,-28,9,.2,Math.PI-.2,6),WH,3.6,0,46,.6);for(const q of[-36,36])fill(g,C(q,-26,7,5),PI,1,3)}else{for(const q of[-18,18]){const e=C(q,-34,11,o.dz?4:11,9);board(g,e);sk(g,e,WH,3.4,1,q+44,.8);dot(g,q-4,-33,4.4,WH);sk(g,[[q-Math.sign(q)*12,-44],[q+Math.sign(q)*13,-54]],WH,5,0,q+45,.8)}const m=[[-26,-2],[-14,8],[-4,-1],[7,9],[17,-1],[28,6]];sk(g,m,'#23473a',5,0,46,1);sk(g,m,WH,3.4,0,46,1)}
  for(const q of[-1,1])sk(g,[[q*30,30],[q*30+Math.sin(t*16+q)*9,48],[q*30+Math.sin(t*16+q)*9+10,48]],WH,5,0,q+48,1);g.restore()}
const tree=(g,x,y,s,c)=>{const p=C(x,y-62*s,30*s,34*s,12,.3);sk(g,[[x-5*s,y],[x-4*s,y-32*s]],WH,3.4,0,x,1);sk(g,[[x+5*s,y],[x+4*s,y-32*s]],WH,3.4,0,x+1,1);board(g,p);fill(g,p,c,.55,7);sk(g,p,c,3.6,1,x+2,1.6)};
const flowr=(g,x,y,c)=>{sk(g,[[x,y],[x+1,y-16]],GR,3,0,x,.8);for(let i=0;i<5;i++)dot(g,x+1+Math.cos(i*1.26)*5.5,y-21+Math.sin(i*1.26)*5.5,3.6,c);dot(g,x+1,y-21,2.6,YE)};
const icon=(g,k,x,y,r,c)=>{if(k===0)sk(g,C(x,y,r,r,14),c,4,1,k+60,1);else if(k===1)sk(g,[[x,y-r],[x+r*1.05,y+r*.8],[x-r*1.05,y+r*.8]],c,4,1,61,1);else if(k===2)sk(g,[[x-r*1.1,y+3],[x,y-1],[x+r*1.1,y-2]],c,4.4,0,62,1);else sk(g,[[x-r*1.15,y+r*.6],[x-r*.55,y-r*.6],[x,y+r*.6],[x+r*.55,y-r*.6],[x+r*1.15,y+r*.6]],c,4,0,63,1)};
// チョークの こな おばけ
const FC=[YE,PI,CY,GR];
function ghost(g,f,t){const k=f.q[Math.min(f.n,f.q.length-1)],c=FC[k],b=Math.sin(t*9+f.s)*4,big=f.q.length>1?1.25:1;g.save();g.translate(f.x,f.y+b+(f.kb>0?-f.kb*14:0));g.rotate(f.kb*.4+Math.sin(t*5+f.s)*.07);g.scale(big,big);const p=[...arc(0,-24,23,Math.PI,TAU,9,25)];for(let i=0;i<=6;i++)p.push([23-i*46/6,(i%2?-7:3)+Math.sin(t*12+i)*2]);board(g,p);fill(g,p,c,.55,6);sk(g,p,WH,3.8,1,f.s+3,1.3);
  if(f.fly)for(const s of[-1,1])sk(g,[[s*22,-26],[s*36,-40+Math.sin(t*22)*9],[s*40,-24+Math.sin(t*22)*9],[s*23,-17]],WH,3.4,0,f.s+s,1);
  for(const s of[-9,7]){if(f.kb>0){sk(g,[[s-4,-32],[s+4,-25]],WH,3,0,s+30,.5);sk(g,[[s+4,-32],[s-4,-25]],WH,3,0,s+31,.5)}else{dot(g,s-2,-28,4.4,WH);sk(g,[[s-9,s<0?-40:-36],[s+4,s<0?-36:-40]],WH,3,0,s+32,.5)}}sk(g,C(-2,-14,6,5,8),WH,3,1,33,.6);
  if(f.q.length>1)sk(g,[[-15,-50],[-17,-66],[-7,-57],[0,-70],[7,-57],[17,-66],[15,-50]],YE,4,1,34,1);g.restore();
  const m=f.q.length-f.n;for(let i=0;i<m;i++){const x=f.x+(i-(m-1)/2)*46,y=f.y-82*big+b*.5,q=C(x,y,21,21,14);path(g,q);g.fillStyle='#17342a';g.fill();sk(g,q,i?'rgba(246,244,234,.4)':WH,2.6,1,f.s+40+i,.9);g.save();if(i)g.globalAlpha*=.6;icon(g,f.q[f.n+i],x,y,11,FC[f.q[f.n+i]]);g.restore()}}
// [でる 時, 形…, とぶ]
const WV=[[[.6,[0]],[3.6,[1]],[6.6,[2]],[9.6,[3]],[12.4,[0]],[13.1,[0]],[15.8,[2]],[18,[1]],[18.7,[1]],[19.4,[1]]],
 [[.6,[2]],[1.4,[3],1],[4.4,[0]],[5.1,[0],1],[7.8,[1,0]],[11,[3]],[11.7,[3]],[12.4,[3],1],[14.8,[0,2]],[17.8,[2],1],[18.5,[1]],[21,[3,1]],[22,[2]],[25,[0]],[25.6,[0],1],[26.2,[0]],[26.8,[0]]]];
const NAME=[['ふうせんだ！','ヨットだ！','はしだ！','ワニだ！'],['ドーナツだ！','おにぎりだ！','ながーい ソーセージ！','カミナリで ポップコーン！'],['お日さまだ！','かさだ！','にじだ！','ビリビリ！ ヒツジになった！']];

const def={id:'rakugaki',bg:BD,quit:{bg:'rgba(246,244,234,.22)',fg:WH},
 thumb(g,w,h,t){fr=(t*7)|0;const s=spr();g.drawImage(s.bd,0,0,390,880);g.save();const k=Math.min(1,h/250);sk(g,[[0,h-30],[w*.3,h-33],[w*.7,h-29],[w,h-32]],WH,3.6,0,1);const q=(t*.5)%1;sk(g,C(w*.79,h*.42,24*k+4,24*k+4,20).slice(0,Math.max(2,(Math.min(1,q*1.6)*21)|0)),YE,5,q>.62?1:0,2);if(q>.62)for(let i=0;i<8;i++){const a=i/8*TAU+t;sk(g,[[w*.79+Math.cos(a)*(34*k+4),h*.42+Math.sin(a)*(34*k+4)],[w*.79+Math.cos(a)*(44*k+6),h*.42+Math.sin(a)*(44*k+6)]],YE,4,0,i+5,1)}
  wan(g,w*.36,h-32,.98*k+.1,{t,walk:0,face:q>.62?'happy':''});g.restore();tx(g,'かいたら ほんとう！',w/2,22,16.5,PI);tx(g,'らくがきワン',w/2,47,26,WH);g.save();g.globalCompositeOperation='source-atop';g.restore()}
};
def.create=H0=>{
  let H=H0,t=0,mode='title',mt=0,sc=0,kind=-1,ob=null,raw=null,col=0,wx=96,wy=0,face='',belly=0,rot=0,walk=0,sh=0,msg='',msgT=9,msgC=YE,off=0,er=0,hp=8,kx=520,kh=0,kr=0,used=[0,0,0,0],idle=0,lay=null,smear=[],shots=[],dn=0,bad=0,bell=0,hh=0,pl=0,life=4,lost=0,ez=0,foes=[],wi=0,bt=0,wk=0,ouch=0,sum=0;const s0=shell.load();if(s0){pl=clamp(s0.st|0,0,5);lost=s0.p|0}
  const HP=10,spd=()=>Math.pow(.87,Math.min(6,ez)),SC=()=>pl===5?3:pl>>1;
  const s=spr(),dust=[],arts=[];const GY=()=>H*.665;
  const go=m=>{mode=m;mt=0},say=(q,c=YE)=>{msg=q;msgT=0;msgC=c};
  /* 曲：おもちゃの ピアノと 木ぎょ */
  const ME=[72,0,76,0,79,0,76,0,77,0,74,0,71,0,67,0,72,74,76,0,79,0,84,0,83,81,79,0,0,0,0,0,81,0,77,0,72,0,77,0,79,0,76,0,72,0,76,0,74,76,77,0,74,0,71,0,72,0,67,0,72,0,0,0],BS=[48,52,43,47,48,52,43,43,53,57,48,52,50,43,48,48];
  const toy=(m,T,v=.1,p=0)=>{const f=mtof(m);au.tone({f,t:T,d:.02,r:.42,pl:1,v,pan:p,rev:.2});au.tone({f:f*2.76,t:T,d:.01,r:.12,pl:1,v:v*.35,pan:p});au.tone({type:'triangle',f:f*5.4,t:T,d:.005,r:.04,pl:1,v:v*.25})};
  const mus=au.loop(()=>mode==='boss'?.105:.15,(k,T)=>{const q=k%4,b=(k>>2)%16,bs=mode==='boss';if(mode==='win'||mode==='bell')return;if(q===0)toy(BS[b]+(bs?-3:0),T,.1,-.3);if(q===2){toy(BS[b]+7,T,.045,-.3);toy(BS[b]+12,T,.045,-.2)}if(k%8===4||(bs&&q===2))au.tone({f:820,to:700,t:T,d:.015,r:.05,pl:1,v:.12,pan:.4});if(k%8===0||bs&&q===0)au.tone({f:560,to:500,t:T,d:.015,r:.06,pl:1,v:.14,pan:.4});
    const m=ME[k%64];if(m&&!(mode==='title'&&(k>>5)%2))toy(m+(bs?(m%12===4||m%12===9||m%12===11?-1:0)-3+3:0)+(bs?0:0),T,.11,.2)});
  const pf=(x,y,n,c,v=160)=>{for(let i=0;i<n;i++){const a=rnd(TAU),q=rnd(v*.2,v);dust.push({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,c,r:rnd(1.4,4.6),l:rnd(.4,1.1)})}if(dust.length>200)dust.splice(0,dust.length-200)};
  const chime=n=>[0,4,7,12].slice(0,n).forEach((q,i)=>toy(72+q,au.now+i*.07,.14));
  const ask=()=>{go('ask');idle=0;kind=-1;ob=null;face=['sad','sad','sad'][sc]};
  const scratch=v=>au.noise({d:.05,f:rnd(3200,5200),v,q:2.4});
  const finish=()=>{const r=raw;raw=null;if(!r||r.length<4)return;const k=judge(r);if(k<0)return;const n=norm(r);n.c=COLS[col++%COLS.length];n.k=k;if(mode!=='ask')n.c=FC[k];
    if(mode==='ask'){kind=k;ob=n;used[k]=1;arts.push(n);go('act');say(NAME[sc][k],n.c);chime(4);dn=0;pf(n.cx,n.cy,16,n.c)}
    else if(mode==='fight'||mode==='boss'&&hp>0){used[k]=1;const tg=foes.filter(f=>f.q[f.n+f.pn]===k&&f.x<392),sh1=f=>shots.push({n,k,f,x:n.cx,y:n.cy,t:0,s:clamp(n.sz,50,120)});for(const f of tg){f.pn++;sh1(f)}const hb=mode==='boss'&&wk===k&&mt>1;if(hb)sh1(null);
      if(!tg.length&&!hb){say('ちがう 形だ',WH);pf(n.cx,n.cy,14,n.c,120);au.tone({f:200,to:120,d:.06,r:.14,v:.2});return}if(arts.length<9&&!arts.some(a=>a.k===k&&arts.length>5))arts.push(n);if(tg.length>1)say(tg.length+'ひき いっぺんに！',n.c);au.tone({type:'triangle',f:300,to:900,sl:.15,d:.12,r:.1,v:.13})}};
  const BST={font:F,fg:WH,ac:YE,acfg:'#23473a',shape:(g,x,y,w,h,m)=>{const p=[[x+3,y+2],[x+w/2,y-1],[x+w-2,y+3],[x+w,y+h/2],[x+w-3,y+h-1],[x+w/2,y+h+2],[x+2,y+h-2],[x-1,y+h/2]];if(m){path(g,p);g.fillStyle=YE;g.fill()}else sk(g,p,WH,3.4,1,70,1)}},endB=endButtons(BST),rb=retryButtons(BST,()=>{ez++;sc=SC();belly=0;enter()});
  const stars=()=>lost<=2?3:lost<=7?2:1;
  const enter=()=>{foes=[];shots=[];raw=null;wi=0;bt=0;off=0;er=0;life=4+Math.min(2,ez>>1);if(pl)shell.save({st:pl,p:lost});if(pl===5){go('boss');hp=HP;wk=rnd(4)|0;sum=5;say('ケシケシだ！',PI);sh=10;kx=470;au.tone({type:'sawtooth',f:80,to:60,d:.6,r:.2,v:.2,lp:500,vib:10,vr:14})}else if(pl%2){go('fight');say('こなおばけだ！',PI)}else ask()};
  const hurt=()=>{life--;lost++;ouch=1;sh=13;er=1;say('いたっ！',CY);au.noise({d:.35,f:900,v:.3,q:.6});pf(wx+30,wy-40,24,WH,220);if(life<=0){go('lose');shots=[];raw=null;[67,64,60,55].forEach((m,i)=>toy(m,au.now+.15+i*.22,.16))}};
  const spawn=(q,fly,x)=>foes.push({x:x||430,y:0,q,n:0,pn:0,fly:fly?1:0,s:foes.length*7%23,kb:0,t:0});
  const foeUp=(dt,y)=>{for(const f of foes){f.t+=dt;f.kb=Math.max(0,f.kb-dt*3);f.x+=(f.kb>0?70:-(pl===1?37:44)*spd())*dt;f.y=f.fly?lerp(y-200,y-46,clamp((330-f.x)/200)):y-4;if(f.x<wx+44&&!f.pn&&mode!=='lose'){f.dead=1;hurt()}}foes=foes.filter(f=>!f.dead)};
  const field=(g,p,o)=>{const y=GY(),A=v=>v+o;sk(g,[[A(-10),y],[A(120),y+2],[A(260),y-1],[A(400),y+1]],WH,4.4,0,1);if(p===1){for(let i=0;i<6;i++)sk(g,[[A(20+i*66),y-2],[A(20+i*66),y-34],[A(27+i*66),y-42],[A(34+i*66),y-34],[A(34+i*66),y-2]],'rgba(246,244,234,.5)',3,0,i,.8);sk(g,[[A(-5),y-20],[A(395),y-19]],'rgba(246,244,234,.4)',3,0,9);const x=A(80),h=y-250;sk(g,C(x,h,26,26,16),YE,4,1,11);for(let i=0;i<8;i++){const a=i/8*TAU+t*.4;sk(g,[[x+Math.cos(a)*34,h+Math.sin(a)*34],[x+Math.cos(a)*44,h+Math.sin(a)*44]],YE,3.6,0,i+12)}}else{for(const[x,h,c]of[[70,90,PU],[210,130,CY],[340,80,PU]]){g.globalAlpha=.55;sk(g,arc(A(x),y,96,Math.PI,TAU,10,h),c,3.4,0,x);g.globalAlpha=1}for(const[x,c]of[[24,PI],[366,OR]]){sk(g,[[A(x)-5,y],[A(x)-4,y-18]],WH,3,0,x);sk(g,[[A(x)+5,y],[A(x)+4,y-18]],WH,3,0,x+1);const q=arc(A(x),y-18,20,Math.PI,TAU,7,18);board(g,q);fill(g,q,c,.8,5);sk(g,q,c,3.4,1,x+2)}}flowr(g,A(180),y,PI);flowr(g,A(300),y,CY)};
  const place=(g,p,o)=>{if(p<5)p%2?field(g,p,o):scene(g,p/2,o)};
  const once=(k,f)=>{if(!(dn&k)){dn|=k;f()}};
  /* 1つ1つの 場めん。x0：場めんの ずれ */
  const scene=(g,i,x0)=>{const y=GY(),act=mode==='act'&&i===sc,T=act?mt:0,k=act?kind:-1,A=v=>v+x0;g.save();
    if(i===0){sk(g,[[A(-10),y],[A(60),y-2],[A(146),y+1],[A(152),y+30],[A(158),y+96]],WH,4.4,0,1);sk(g,[[A(400),y],[A(350),y+2],[A(322),y],[A(317),y+34],[A(310),y+96]],WH,4.4,0,2);for(let r=0;r<4;r++){const p=[];for(let j=0;j<=12;j++)p.push([A(160+j*12.4),y+34+r*17+Math.sin(j*1.1+t*3+r)*4]);sk(g,p,CY,3.4,0,r+3,.8)}tree(g,A(30),y,.9,GR);tree(g,A(368),y,1.1,GR);flowr(g,A(120),y,PI);{const f=(t*.35)%1,fx=A(180+f*110),fy=y+44-Math.sin(f*Math.PI)*58;if(f<.98){const p=C(fx,fy,13,8,10);sk(g,p,OR,3,1,9,.7);sk(g,[[fx-12,fy],[fx-21,fy-7],[fx-21,fy+7]],OR,3,1,10,.7);dot(g,fx+6,fy-2,1.8,WH)}}
      if(k===2){const u=eBack(T*2),p=put(ob,lerp(ob.cx,235,u),lerp(ob.cy,y+2,u),lerp(ob.sz,184/Math.max(.3,ob.w),u),0).map(q=>[q[0],lerp(q[1],y+2+Math.sin((q[0]-145)/184*Math.PI)*9,u)]);sk(g,p,ob.c,9,0,11);for(let j=0;j<6;j++){const bx=160+j*30;if(u>.8){sk(g,[[bx,y+3+Math.sin((bx-145)/184*Math.PI)*9],[bx,y-22]],ob.c,3,0,j+12,.8)}}if(u>.8)sk(g,[[148,y-20],[235,y-14],[322,y-20]],ob.c,3,0,19)}
      if(k===3){const u=eOut(T*1.6),q=clamp((T-.9)/1.7),cx2=lerp(200,270,q),cy2=y+22+Math.sin(t*4)*3;const p=put(ob,lerp(ob.cx,cx2,u),lerp(ob.cy,cy2-4,u),lerp(ob.sz,130,u));if(u>.6){const b=[[cx2-104,cy2+16],[cx2-60,cy2+2],[cx2+56,cy2+2],[cx2+72,cy2-14],[cx2+92,cy2-8],[cx2+128,cy2+8],[cx2+128,cy2+18],[cx2+60,cy2+28],[cx2-50,cy2+28]];board(g,b);fill(g,b,GR,.7,6);sk(g,b,GR,4,1,22);dot(g,cx2+80,cy2-9,4,WH);sk(g,[[cx2+72,cy2+14],[cx2+128,cy2+13]],WH,3,0,23)}sk(g,p,ob.c,5,0,24)}
      if(k===1){const u=eOut(T*1.6),q=smooth((T-.9)/1.8),bx=lerp(190,286,q),by=y+30+Math.sin(t*4)*4;if(u>.5){const b=[[bx-48,by-8],[bx+48,by-8],[bx+32,by+20],[bx-32,by+20]];board(g,b);fill(g,b,OR,.7,6);sk(g,b,OR,4,1,22);sk(g,[[bx+8,by-8],[bx+8,by-130]],WH,4,0,23)}const p=put(ob,lerp(ob.cx,bx+12,u),lerp(ob.cy,by-84,u),lerp(ob.sz,86,u));fill(g,p,ob.c,.5,6);sk(g,p,ob.c,5,1,24)}
      if(k===0){const u=eOut(T*1.6),p=put(ob,lerp(ob.cx,wx+30,u),lerp(ob.cy,wy-190,u),lerp(ob.sz,92,u));fill(g,p,ob.c,.55,6);sk(g,p,ob.c,5,1,24);if(u>.7){sk(g,[[wx+30,wy-144],[wx+26+Math.sin(t*5)*4,wy-110],[wx+14,wy-62]],WH,3,0,25);sk(g,arc(wx+14,wy-206,12,3.4,4.8,5),WH,3.4,0,26,.6)}}}
    if(i===1){sk(g,[[A(-10),y],[A(120),y+2],[A(260),y-1],[A(400),y+1]],WH,4.4,0,1);flowr(g,A(20),y,CY);flowr(g,A(368),y,PI);tree(g,A(338),y,1.25,GR);if(k<0&&!x0){const b=C(236,y-168,66,42,16);sk(g,b,WH,3.4,1,31);dot(g,168,y-124,5,WH);dot(g,154,y-110,3,WH);sk(g,[[205,y-150],[212,y-138],[260,y-138],[267,y-150]],WH,3.4,1,32);tx(g,'？',236,y-172,34,YE)}
      const px=250,py=y-14;if(k>=0&&k<3){const u=eOut(T*1.7),e=clamp((T-1.05)/1.5),vis=1-e,fx=lerp(ob.cx,px,u),fy=lerp(ob.cy,py-(k===2?12:36),u),sz=lerp(ob.sz,[82,82,150][k],u),p=put(ob,fx,fy,sz);sk(g,[[px-60,y-9],[px-48,y-2],[px+48,y-2],[px+60,y-9]],CY,4,0,33);g.save();if(e>0){g.beginPath();g.rect(px-90+e*180,0,400,H);g.clip()}if(vis>0){if(k===0){const q=put(ob,fx,fy,sz*.34);fill(g,p,OR,.8,5);board(g,q);sk(g,q,ob.c,4,1,35);for(let j=0;j<9&&u>.8;j++){const a=j*.7;sk(g,[[fx+Math.cos(a)*27-3,fy+Math.sin(a)*27],[fx+Math.cos(a)*27+3,fy+Math.sin(a)*27+3]],COLS[j%5],3.6,0,j,.4)}}else if(k===1){fill(g,p,WH,.8,5);if(u>.8){const n=[[fx-15,fy+6],[fx+15,fy+6],[fx+15,fy+36],[fx-15,fy+36]];board(g,n);fill(g,n,'#7d8f88',.9,4);sk(g,n,WH,3,1,36);dot(g,fx-9,fy-4,3,'#23473a');dot(g,fx+9,fy-4,3,'#23473a')}}else{sk(g,p,'#ff8d6a',24,0,34);for(let j=0;j<5;j++)if(u>.8)sk(g,arc(fx-56+j*28,fy-2,7,3.6,5.2,3),YE,3,0,j,.5)}if(k<2)sk(g,p,ob.c,5,1,34);else sk(g,p.map(q=>[q[0],q[1]-7]),PI,3,0,37)}g.restore()}
      if(k===3){const u=eOut(T*2.2);if(T<1.1){const co=C(px,y-40,20,36,14);fill(g,co,YE,.9,5);sk(g,co,YE,4,1,38);sk(g,[[px-14,y],[px-28,y-44]],GR,5,0,39);sk(g,[[px+14,y],[px+28,y-44]],GR,5,0,40)}if(T<.95){const p=put(ob,lerp(ob.cx,px,u),lerp(ob.cy,y-210,u),lerp(ob.sz,150,u),lerp(0,1.35*(ob.w>ob.h?1:0),u));sk(g,p,T>.5&&(t*30|0)%2?WH:ob.c,8,0,41,3)}if(T>1.05){for(let j=0;j<34;j++){const a=-Math.PI*hs(j,1),v=120+hs(j,2)*230,q=T-1.05,yy=Math.min(y-6-hs(j,4)*16,y-40+Math.sin(a)*v*q*1.5+300*q*q),gone=T>1.7+hs(j,5)*.8;if(gone)continue;const xx=px+Math.cos(a)*v*q*.9;sk(g,C(xx,yy,8,7,6,j),j%3?WH:YE,4,1,j,1.2)}}}}
    if(i===2){sk(g,[[A(-10),y+1],[A(130),y-1],[A(280),y+2],[A(400),y]],WH,4.4,0,1);tree(g,A(330),y,1,GR);flowr(g,A(30),y,YE);const gone=k===0?smooth((T-.7)/1.2):k===2?smooth((T-.6)/1.2):0,cxx=A(150)+gone*330,sheep=k===3&&T>1.15;const dry=k>=0&&k!==1&&T>1;
      if(!sheep)cloud(g,cxx,y-262+(k===3&&T>.6?J(1,9,7):0),1.35,k===3&&T>.4||gone>.1?'o':'cry',t,CY);if(!dry)for(let j=0;j<26;j++){const q=(t*1.5+hs(j,1))%1,rx=cxx-80+hs(j,2)*160,ry=y-218+q*216,um=k===1&&T>.6&&Math.abs(rx-wx-16)<66;if(um&&ry>y-140){if(ry<y-126)sk(g,[[rx,y-146],[rx+(rx>wx+16?12:-12),y-158]],CY,2.6,0,j,.5);continue}sk(g,[[rx,ry],[rx-3,ry+13]],CY,3,0,j,.4)}for(let j=0;j<3;j++)if(!dry)sk(g,C(A(90)+j*60,y+16,20+j*4,5,10),CY,2.6,1,j+44,.8);
      if(k===0){const u=eOut(T*1.6),p=put(ob,lerp(ob.cx,96,u),lerp(ob.cy,y-300,u),lerp(ob.sz,100,u));fill(g,p,YE,.75,6);sk(g,p,ob.c,5,1,50);if(u>.8){for(let j=0;j<10;j++){const a=j/10*TAU+t*.7,r=66+Math.sin(t*6+j)*5;sk(g,[[96+Math.cos(a)*r,y-300+Math.sin(a)*r],[96+Math.cos(a)*(r+18),y-300+Math.sin(a)*(r+18)]],YE,5,0,j)}for(const q of[-15,15])sk(g,arc(96+q,y-306,6,Math.PI*1.1,Math.PI*1.9,4),'#23473a',4,0,q+20,.5);sk(g,arc(96,y-296,13,.2,Math.PI-.2,6),'#23473a',4,0,52,.5)}}
      if(k===1){const u=eOut(T*1.8),p=put(ob,lerp(ob.cx,wx+16,u),lerp(ob.cy,wy-150,u),lerp(ob.sz,118,u)).map(q=>[q[0],lerp(q[1],wy-150+(q[1]-wy+150)*.8,u)]);if(u>.6)sk(g,[[wx+16,wy-120],[wx+16,wy-56],[wx+20,wy-48],[wx+27,wy-52]],WH,4,0,53);board(g,p);fill(g,p,ob.c,.7,7);sk(g,p,ob.c,5,1,54)}
      if(k===2){const u=eOut(T*1.3);for(let j=0;j<5;j++){const r=196-j*15,p=ob.p.map(q=>{const w=(q[0]/Math.max(.2,ob.w)+.5),a=Math.PI+clamp(w)*Math.PI;return[lerp(ob.cx+q[0]*ob.sz,195+Math.cos(a)*r,u),lerp(ob.cy+q[1]*ob.sz+j*5,y-20+Math.sin(a)*r*1.18,u)]});sk(g,p,[PI,OR,YE,GR,CY][j],10,0,j+55)}}
      if(k===3){const u=eOut(T*2.4);if(T<.95){const p=put(ob,lerp(ob.cx,150,u),lerp(ob.cy,y-350,u),lerp(ob.sz,130,u),ob.w>ob.h?1.3:0);sk(g,p,(t*30|0)%2?WH:YE,8,0,41,3)}if(sheep){const q=T-1.15,sy=Math.min(y-40,y-262+q*q*700),sx=150+Math.max(0,q-.6)*140;const hop=sy>=y-41?Math.abs(Math.sin(t*8))*14:0;g.save();g.translate(0,-hop);for(const l of[-24,-8,14,28])sk(g,[[sx+l,sy+20],[sx+l,sy+40]],WH,4,0,l,.8);cloud(g,sx,sy,.86,'',t,WH);const hd=C(sx+52,sy-10,17,15,12);board(g,hd);fill(g,hd,PU,.7,4);sk(g,hd,WH,3.6,1,56);dot(g,sx+48,sy-12,2.4,WH);dot(g,sx+59,sy-12,2.4,WH);g.restore();if(q>.55&&q<1.6)tx(g,'メェ〜',sx+80,sy-60,24,WH)}}}
    g.restore()};
  return{
   resize(h){H=h;lay=null},stop(){mus.stop()},
   dbg:{get mode(){return mode},get sc(){return sc},get kind(){return kind},get hp(){return hp},get pl(){return pl},get life(){return life},get lost(){return lost},get foes(){return foes},get wk(){return wk},get mt(){return mt},judge,used,get arts(){return arts.length}},
   down(x,y){if(mode==='title'){if(mt>.4){say('');if(pl){wx0=wx;sc=SC();go('walk')}else go('in')}return}if(mode==='lose'){if(mt>1)rb.hit(x,y);return}if(mode==='end'){if(mt>1)endB.hit(x,y);return}if(mode==='ask'||mode==='boss'||mode==='fight'){raw=[[x,y]]}},
   move(x,y){if(!raw)return;const l=raw[raw.length-1],d=hyp(x-l[0],y-l[1]);if(d<3)return;raw.push([x,y]);if(Math.random()<.6)scratch(clamp(d/60,.03,.14));if(Math.random()<.5)dust.push({x,y,vx:rnd(-20,20),vy:rnd(10,60),c:COLS[col%5],r:rnd(1,2.4),l:.7})},
   up(){finish()},
   update(dt){t+=dt;mt+=dt;msgT+=dt;fr=(t*7)|0;mus.update();sh*=Math.exp(-dt*7);const y=GY();for(const p of dust){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=130*dt;p.vx*=1-dt*2;p.l-=dt}for(let i=dust.length;i--;)if(dust[i].l<=0)dust.splice(i,1);
    walk=0;rot=0;let gy=y;
    if(mode==='title'){wx=lerp(-60,150,eOut(mt*.7));walk=mt<1.2?1:0;face=mt>1.2?'happy':'';gy=H*.56}
    ouch=Math.max(0,ouch-dt);if(mode==='lose'){face='sad';kx+=dt*14}
    if(mode==='in'){off=lerp(390,0,smooth(mt/1.2));wx=lerp(150,96,smooth(mt/1.2));gy=lerp(H*.56,y,smooth(mt/1));walk=1;face='';if(mt>1.2)ask()}
    if(mode==='ask'){idle+=dt;off=0;if(sc===0)wx=lerp(wx,88,dt*4);if(sc===1&&Math.random()<dt*.8&&idle>.5){au.tone({type:'sawtooth',f:70,to:50,d:.3,r:.1,v:.1,lp:300,vib:14,vr:18})}}
    if(mode==='act'){const T=mt,k=kind;face=T<.6?'o':'happy';
     if(sc===0){if(k===2){const q=clamp((T-.7)/1.9);wx=lerp(88,340,q);walk=q>0&&q<1?1:0;gy=y+(wx>145&&wx<325?Math.sin((wx-145)/184*Math.PI)*9+Math.abs(Math.sin(t*15))*-3:0)}
      if(k===0){const q=smooth((T-.8)/2);wx=lerp(88,340,q);gy=y-Math.sin(q*Math.PI)*120;rot=Math.sin(t*5)*.12*Math.sin(q*Math.PI)}
      if(k===1){const q=smooth((T-.9)/1.8);if(T<.9)gy=y-Math.sin(clamp((T-.5)/.4)*Math.PI)*50;wx=T<.9?lerp(88,184,clamp((T-.5)/.4)):T>2.7?lerp(280,340,clamp((T-2.7)/.35)):lerp(184,280,q);if(T>=.9&&T<=2.7){gy=y+24+Math.sin(t*4)*4;rot=Math.sin(t*4)*.06}else if(T>2.7)gy=y-Math.sin(clamp((T-2.7)/.35)*Math.PI)*46}
      if(k===3){if(T<.9){wx=lerp(88,190,clamp((T-.5)/.4));gy=y-Math.sin(clamp((T-.5)/.4)*Math.PI)*56}else if(T<2.6){wx=lerp(190,260,(T-.9)/1.7);gy=y+20+Math.sin(t*4)*3;face='o'}else{wx=lerp(260,342,clamp((T-2.6)/.4));gy=y-Math.sin(clamp((T-2.6)/.4)*Math.PI)*60}}
      if(T>3.15)next()}
     else if(sc===1){const e=k===3?clamp((T-1.6)/1.1):clamp((T-1.05)/1.5);if(k===3){if(T>.45)once(1,()=>{sh=14;au.noise({d:.5,f:2600,to:200,v:.5,q:.4,rev:.4});au.noise({d:.05,f:7000,v:.4,ft:'highpass'})});if(T>1.05)once(2,()=>{for(let i=0;i<14;i++)au.tone({f:rnd(500,1100),t:au.now+i*.045,d:.01,r:.05,pl:1,v:.12});pf(250,y-40,30,WH,300);sh=8})}
      if(e>0&&e<1){face='eat';wx=lerp(150,k===2?250:215,e);walk=.4;if(Math.random()<dt*14)au.noise({d:.05,f:rnd(900,1800),v:.16,q:1.4});if(Math.random()<dt*16)pf(wx+58,y-50,2,OR,90)}else if(e<=0)wx=lerp(wx,k===2?140:150,dt*5);belly=e;if(e>=1){once(4,()=>{au.tone({type:'sawtooth',f:150,to:90,d:.35,r:.1,v:.16,vib:20,vr:22,lp:700});say('ゲップ！',PI)});face='happy'}if(T>3.5)next()}
     else{if(k===3){if(T>.4)once(1,()=>{sh=14;au.noise({d:.5,f:2600,to:200,v:.5,q:.4,rev:.4})});if(T>1.15)once(2,()=>{pf(150,y-262,34,WH,260);au.tone({type:'sine',f:300,to:900,sl:.1,d:.1,r:.2,v:.2})})}if(k===0&&T>.8)once(1,()=>chime(4));if(k===2&&T>.5)once(1,()=>[72,74,76,79,81,84].forEach((m,i)=>toy(m,au.now+i*.06,.12)));belly=Math.max(0,1-T*.5);if(T>1.4){walk=k===1?1:0;if(k===1)wx=lerp(96,200,(T-1.4)/1.8);else gy=y-Math.abs(Math.sin(t*9))*16}if(T>3.3)next()}}
    if(mode==='walk'){const q=smooth(mt/1.35);off=lerp(390,0,q);wx=lerp(wx0,96,q);walk=1;face='';belly=pl===3||pl===4?1:0;if(mt>1.35)enter()}
    if(mode==='fight'){belly=Math.max(0,belly-dt*.7);bt+=dt*spd();const W=WV[pl>>1];while(wi<W.length&&bt>W[wi][0]){spawn(W[wi][1],W[wi][2]);wi++}wx=lerp(wx,82+Math.sin(t*1.7)*6,dt*4);face=ouch>.3?'o':foes.some(f=>f.x<220)?'o':'mad';foeUp(dt,y);if(mode==='fight'&&wi>=W.length&&!foes.length&&!shots.length){go('clear');say('やったー！');chime(4);er=0}}
    if(mode==='clear'){face='happy';gy=y-Math.abs(Math.sin(t*9))*18;if(mt>1.3)next()}
    if(mode==='boss'){belly=Math.max(0,belly-dt);kh=Math.max(0,kh-dt*3);bad=Math.max(0,bad-dt);if(hp>0){face=kx<230?'o':'mad';const tgt=mt<1.2?316:150;if(ouch>.3)face='o';if(kh<=.3)kx+=(mt<1.2?-190:-(23+(HP-hp)*1.7)*spd())*dt;kx=Math.max(tgt-10,kx);if(Math.random()<dt*7&&mt>.6){au.noise({d:.16,f:700,to:1300,v:.1,q:.8});pf(kx-40,y-6,2,WH,80)}if(kx<176){kx=300;kh=1;hurt()}
      if(mode==='boss'){if(hp<=7&&mt>2){sum-=dt*spd();if(sum<=0){sum=hp<=3?4.4:6;spawn([rnd(4)|0],hp<=4&&Math.random()<.5,kx-74)}}foeUp(dt,y)}
      wx=lerp(wx,82+Math.sin(t*1.7)*8,dt*4);walk=kx<240?.8:0}}
    if(mode==='boss'||mode==='fight'){
      for(const q of shots){q.t+=dt;const d=q.k===3?.42:.5;if(q.t>d&&!q.h){q.h=1;if(q.f){const f=q.f;f.n++;f.pn--;f.kb=.7;if(f.n>=f.q.length){f.dead=1;foes=foes.filter(e=>e!==f);pf(f.x,f.y-24,34,q.n.c,330);toy(79+rnd(5)|0,au.now,.18)}else pf(f.x,f.y-24,14,q.n.c,200);au.noise({d:.22,f:[500,700,2400,3000][q.k],v:.34,q:.6});sh=Math.max(sh,6);continue}
         hp--;wk=(wk+1+(rnd(3)|0))%4;kh=1;kx=Math.min(330,kx+34);sh=13;pf(kx,y-50,26,q.n.c,300);say(['ゴーン！','ドカーン！','ペシーン！','バリバリ！'][q.k],q.n.c);if(q.k===0){au.tone({f:220,to:90,sl:.2,d:.1,r:.4,pl:1,v:.5});toy(60,au.now,.2)}else if(q.k===1){au.noise({d:.5,f:500,v:.5,ft:'lowpass'})}else if(q.k===2){au.noise({d:.1,f:2400,v:.6,q:.7})}else au.noise({d:.4,f:3000,to:300,v:.45,q:.4});
         if(hp<=0){go('win');for(const f of foes)pf(f.x,f.y-24,24,WH,300);foes=[];kr=0;say('ボフッ！',WH);pf(kx,y-30,120,WH,420);au.noise({d:1.2,f:500,v:.5,ft:'lowpass',rev:.4});sh=22}}}
      shots=shots.filter(q=>!q.h)}
    if(mode==='win'){shots=[];face='happy';gy=y-Math.abs(Math.sin(t*9))*18;er=mt<.8?er:0;kx=lerp(kx,275,dt*3);if(mt>1.4)once(8,()=>{chime(4)});if(mt>2.6){go('bell');[76,72,74,67,0,67,74,76,72].forEach((m,i)=>m&&au.tone({f:mtof(m),t:au.now+.1+i*.42,d:.1,r:1.2,pl:1,v:.16,rev:.6}))}}
    if(mode==='bell'){face='happy';if(mt>1.5){go('end');shell.finish(stars())}}
    if(mode==='end'){face='happy';wx=lerp(wx,72,dt*3)}
    wy=gy;
   },
   draw(g,H){const y=GY();g.drawImage(s.bd,0,0,390,880);g.save();if(sh>.3)g.translate(rnd(-1,1)*sh*.7,rnd(-1,1)*sh*.7);
    const k=Math.min(2,Math.max(1.3,view.s*view.dpr));if(!lay||lay.k!==k){lay=mkCanvas(390*k,H*k);lay.k=k}const L=lay.getContext('2d');L.setTransform(1,0,0,1,0,0);L.globalCompositeOperation='source-over';L.globalAlpha=1;L.clearRect(0,0,lay.width,lay.height);L.setTransform(k,0,0,k,0,0);
    // 日直
    [...'日直ワン太'].forEach((c,i)=>tx(L,c,370,(mode==='title'?H*.36:70)+i*22+(i>1?8:0),16.5,i>1?YE:WH));
    if(mode==='title'){const gy=H*.56,sy0=Math.max(gy-190,H*.1+146);sk(L,[[0,gy],[130,gy+2],[280,gy-2],[390,gy+1]],WH,4.4,0,1);tree(L,322,gy,1.3,GR);flowr(L,60,gy,PI);flowr(L,250,gy,CY);
      tx(L,'かいたら ほんとう！',180,H*.1,27,PI);tx(L,'らくがきワン',184,H*.1+58,55,WH);sk(L,[[34,H*.1+92],[120,H*.1+95],[220,H*.1+91],[334,H*.1+95]],YE,5,0,2);{const u=(mt*.4)%1.3,c=C(258,sy0,30,30,22);sk(L,c.slice(0,Math.max(2,(Math.min(1,u*1.5)*23)|0)),YE,5,u>.67?1:0,3);if(u>.67)for(let i=0;i<9;i++){const a=i/9*TAU+t;sk(L,[[258+Math.cos(a)*42,sy0+Math.sin(a)*42],[258+Math.cos(a)*54,sy0+Math.sin(a)*54]],YE,4,0,i+5)}}
      wan(L,wx,wy,1.25,{t,walk,face});lines(L,'夜の 教室で、らくがき犬の\nワン太が 目を さました。',195,H*.56+44,19,30,F,WH);tx(L,'ワン太が こまったら 形を かいてね',195,H*.56+112,19,YE);for(let i=0;i<4;i++)icon(L,i,84+i*74,H*.56+160,19,COLS[i]);if((t*1.6%1)<.7)tx(L,pl?'さわって つづきから':'さわって スタート',195,H-34,21,WH)}
    else{
      if(mode==='walk'){if(pl)place(L,pl-1,off-390);place(L,pl,off)}else place(L,pl,mode==='in'?off:0);
      if(mode==='in'){const q=off-390;L.globalAlpha=1-smooth(mt/.7);sk(L,[[q,H*.56],[q+390,H*.56]],WH,4.4,0,1);L.globalAlpha=1}
      if(sc>2){const o=mode==='walk'?off:0,ex=mode==='boss'?kx+30:mode==='walk'?999:lerp(kx,999,smooth((mt-.6)/1)),R=Math.min(400,ex);if(mode!=='end'){sk(L,[[-5+o,y],[80+o,y+2],[Math.max(90,(R+80)/2)+o,y-1],[Math.max(100,R)+o,y+1]],WH,4.4,0,1);if(R>330){tree(L,346+o,y,1.1,PI)}flowr(L,26+o,y,YE);for(let i=0;i<7;i++){const sx=40+i*52,sy=96+hs(i,6)*110;if(sx<R)sk(L,[[sx-5,sy],[sx+5,sy]],YE,3,0,i),sk(L,[[sx,sy-5],[sx,sy+5]],YE,3,0,i+9)}}}
      if((mode==='boss'||mode==='win'||mode==='bell'||mode==='lose'&&pl===5)){const ok=mode!=='boss'&&mode!=='lose';keshi(L,kx+(kh>0?J(1,8,8*kh):0),y-48+(ok&&mt<1.2?-Math.sin(clamp(mt/1.2)*Math.PI)*90:0),ok&&mt>.6||mode==='bell'?lerp(1,.72,smooth(mode==='bell'?1:(mt-.6)*2)):1,{t,rot:kh*.35+(ok&&mt<1.2&&mode==='win'?mt*5.2:0),dz:kh>.3,ok:mode==='bell'||ok&&mt>.6})}
      for(const f of foes)ghost(L,f,t);if(mode==='boss'&&hp>0&&mt>1){const x=Math.min(kx,340),yy=y-186,q=C(x,yy,33,33,18);path(L,q);L.fillStyle='#17342a';L.fill();sk(L,q,WH,4,1,130);icon(L,wk,x,yy,18,FC[wk]);for(const[a,b]of[[kx+8,y-142],[kx+4,y-132]])dot(L,a,b,4,WH)}
      if(mode!=='end'){L.globalAlpha=mode==='lose'?.45:1;wan(L,wx,wy,1.2,{t,walk,face,belly,rot,er});L.globalAlpha=1}
      for(const q of shots){const u=clamp(q.t/(q.k===3?.42:.5)),n=q.n,ex=q.f?q.f.x:kx,ey=q.f?q.f.y-24:y-56;if(q.k===3){const p=put(n,lerp(q.x,ex,eOut(u*1.6)),lerp(q.y,ey-174,eOut(u*1.6))+(u>.6?(u-.6)*430:0),lerp(q.s,150,u),n.w>n.h?1.35*u:0);sk(L,p,(t*30|0)%2?WH:n.c,8,0,80,3)}else{const x=lerp(q.x,ex,eIn(u)*.6+u*.4),yy=lerp(q.y,ey,u)-Math.sin(u*Math.PI)*50,r=q.k===0?u*9:q.k===2?u*7:Math.atan2(ey-q.y,ex-q.x)*u+1.2*u,p=put(n,x,yy,q.s,r);if(q.k<2){fill(L,p,n.c,.6,6);if(q.k===0)for(let j=0;j<3;j++)dot(L,x+Math.cos(r+j*.8)*q.s*.2,yy+Math.sin(r+j*.8)*q.s*.2,4,'#23473a')}sk(L,p,n.c,q.k===2?11:5,q.k<2?1:0,81);if(q.k===1)for(let j=0;j<3;j++)sk(L,[[x-q.s*.4,yy+j*8-8],[x-q.s*.4-30-hs(j,fr)*26,yy+j*10-12]],j%2?OR:YE,5,0,j)}}
      if(raw)sk(L,raw,COLS[col%5],6.5,0,90,.9);
      if(mode==='ask'||mode==='fight'||mode==='boss'&&hp>0){const by=H-(H>740?104:88);if(!raw&&(mode==='ask'||(mode==='boss'?mt<9:bt<8))){tx(L,mode!=='ask'?'あたまの 上の 形を かこう！':['川が あって わたれない！','おなかが すいた！','雨で びしょびしょ！'][sc],195,mode!=='ask'?64:H*.13,mode!=='ask'?23:26,mode!=='ask'?YE:WH);if(mode==='ask')tx(L,'ゆびで 形を かいて たすけよう',195,H*.13+36,18,YE)}
        for(let i=0;i<4;i++){const x=66+i*86;icon(L,i,x,by,15,mode==='ask'?COLS[i]:FC[i]);text(L,['まる','さんかく','まっすぐ','ギザギザ'][i],x,by+32,13.5,F,WH)}
        if(mode==='ask'&&idle>1.2&&!raw){const q=(idle*.55)%1.4,kk=(idle*.55/1.4|0)%4,p=kk===0?C(200,H*.38,44,44,26,-1.5):kk===1?[[200,H*.33],[222,H*.38],[245,H*.43],[200,H*.43],[155,H*.43],[178,H*.38],[200,H*.33]]:kk===2?[[140,H*.38],[180,H*.38],[220,H*.38],[260,H*.38]]:[[130,H*.41],[165,H*.35],[200,H*.41],[235,H*.35],[270,H*.41]];if(kk===0)p.push(p[0]);const m=Math.min(1,q)*(p.length-1),a=p.slice(0,(m|0)+1),z=p[Math.min(p.length-1,(m|0)+1)],l=p[m|0];a.push([lerp(l[0],z[0],m%1),lerp(l[1],z[1],m%1)]);L.globalAlpha=.55*clamp((1.4-q)*4);sk(L,a,COLS[kk],5,0,95);const e=a[a.length-1];dot(L,e[0],e[1],9,WH);L.globalAlpha=1}}
      if(mode==='boss'&&hp>0){for(let i=0;i<HP;i++){sk(L,[[262+i*13-121,90],[262+i*13-117,100]],i<hp?PI:'rgba(246,244,234,.25)',6,0,i,.6)}}
      if(mode==='fight'||mode==='boss'||mode==='clear'){const n=Math.max(4,life);for(let i=0;i<n;i++){const x=366-i*27,y=30,on=i<life;const q=[[x,y-4],[x+5,y-9],[x+10,y-6],[x+9,y+1],[x,y+10],[x-9,y+1],[x-10,y-6],[x-5,y-9]];L.globalAlpha=on?1:.3;if(on)fill(L,q,PI,.95,4);sk(L,q,on?PI:WH,3,1,i+140,.7);L.globalAlpha=1}if(mode==='fight')tx(L,'のこり '+(WV[pl>>1].length-wi+foes.length),96,31,19,WH,'left')}
      if(mode==='lose'){const a=clamp(mt*2);tx(L,'けされちゃった…',195,H*.2,38,CY);tx(L,pl===5?'ケシケシが まっている':'もういちど かいて みよう',195,H*.2+50,20,WH);L.globalAlpha=1}
      if(msg&&msgT<2&&mode!=='end'&&mode!=='lose'){const q=eBack(msgT*4);L.save();L.globalAlpha=clamp((2-msgT)*4);L.translate(195,mode==='boss'||mode==='win'||mode==='fight'||mode==='clear'?H*.215:H*.15);L.scale(q,q);L.rotate(-.04);tx(L,msg,0,0,Math.min(40,345/msg.length*1.02),msgC);L.restore()}
      if(mode==='bell'){tx(L,'キーン コーン カーン コーン',195,H*.2,25,YE)}
      if(mode==='end'){
        // 花まると、かいた 絵
        const cy2=H*.2+14,u=clamp(mt/1.1);const sp=[];for(let a=0;a<=TAU*2.4*Math.min(1,u*1.5);a+=.3)sp.push([195+Math.cos(a-1.5)*(8+a*4),cy2+Math.sin(a-1.5)*(8+a*4)]);sk(L,sp,PI,7,0,99,1.6);if(u>.66){const n=((u-.66)/.34*9)|0;for(let i=0;i<n;i++){const a=i/9*TAU;sk(L,arc(195+Math.cos(a)*80,cy2+Math.sin(a)*80,29,a-1.9,a+1.9,8),PI,7,0,i+100,1.4)}}if(u>=1)tx(L,'たいへん よく かけました',195,H*.2+148,24,YE);
        const n=Math.min(arts.length,9);for(let i=0;i<n;i++){const a=arts[i],r=Math.min(56,330/n*.8),x=195+(i-(n-1)/2)*Math.min(64,338/n),yy=H*.2+202+Math.sin(t*4+i)*4,ap=eBack((mt-1-i*.09)*3);if(ap<=0)continue;const p=put(a,x,yy,r*ap,Math.sin(t*2+i)*.08);if(a.k<2)fill(L,p,a.c,.5,5);sk(L,p,a.c,4,a.k<2?1:0,i+120,1);if(a.k<2){dot(L,x-r*.1,yy+(a.k?r*.1:0),2.4,WH);dot(L,x+r*.1,yy+(a.k?r*.1:0),2.4,WH)}}
        const gy=H-178;sk(L,[[0,gy],[200,gy+2],[390,gy-1]],WH,4,0,1);wan(L,96,gy-Math.abs(Math.sin(t*6))*8,.86,{t,face:'happy'});keshi(L,290,gy-36-Math.abs(Math.sin(t*6+1.5))*8,.68,{t,ok:1});tx(L,'ともだちに なった！',195,gy-104,15,WH);}}
    L.setTransform(k,0,0,k,0,0);for(const p of dust){L.globalAlpha=clamp(p.l*2);circ(L,p.x,p.y,p.r);L.fillStyle=p.c;L.fill()}L.globalAlpha=1;
    // ざらざら
    L.globalCompositeOperation='destination-out';L.fillStyle=L.createPattern(s.grain,'repeat');L.globalAlpha=.62;L.fillRect(0,0,390,H);L.globalAlpha=1;L.globalCompositeOperation='source-over';
    // けした あと
    if(sc>2&&(mode==='boss'||mode==='lose')&&(mt>.4||mode==='lose')){g.fillStyle='rgba(225,240,230,.085)';for(let i=0;i<5;i++){const yy=y-150+i*46,x=kx+30+Math.sin(i*2+t*.6)*8;g.fillRect(x,yy,400,40)}g.fillStyle='rgba(225,240,230,.05)';for(let i=0;i<9;i++)g.fillRect(kx+26,y-150+i*25,400,3)}
    g.drawImage(lay,0,0,390,H);if(mode==='end'&&mt>.9)endB.draw(g,H-152,clamp((mt-.9)*3));if(mode==='lose'&&mt>.4){g.fillStyle='rgba(225,240,230,.07)';for(let i=0;i<4;i++)g.fillRect(20+i*9,H*.3+i*34,350,30);rb.draw(g,H*.2+90)}g.restore();
    // チョークの 受けざら
    if(mode!=='title'&&mode!=='end'){g.fillStyle='#8a5a34';g.fillRect(0,H-26,390,26);g.fillStyle='#b07a48';g.fillRect(0,H-26,390,6);for(let i=0;i<5;i++){rr(g,60+i*58,H-33,36,10,4);g.fillStyle=COLS[i];g.fill()}}
    if(mode==='bell'){const q=smooth(mt/1.5);g.fillStyle=`rgba(255,240,190,${q*.22})`;g.fillRect(0,0,390,H)}
   }};
  function next(){wx0=wx;pl++;sc=SC();ez=0;ob=null;kind=-1;go('walk')}
};
let wx0=340;
return def;
};
