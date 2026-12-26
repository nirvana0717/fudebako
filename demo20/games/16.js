// 16. ドドーン！はなびダヌキ：浮世絵の 夜空に 花火を あげて、つぎつぎ れんさ させる。
'use strict';
DEFS[16]=()=>{
const F='Edo',INK='#15172e',P0='#0b1a3e',P1='#17366f',P2='#3a6a9c',P3='#8fb0b4',PA='#f1e2c2',VE='#db452a',OC='#ecae34',GR='#5b8a63',PK='#eba890',WT='#fff6e0';
const hs=(a,b=0)=>{const v=Math.sin(a*127.1+b*311.7+4.7)*43758.5453;return v-Math.floor(v)};
const ol=(g,lw=2.4,c=INK)=>{g.lineWidth=lw;g.strokeStyle=c;g.lineJoin=g.lineCap='round';g.stroke()};
const fo=(g,c,lw=2.4,lc=INK)=>{g.fillStyle=c;g.fill();if(lw)ol(g,lw,lc)};
// たて書き
const vtext=(g,s,x,y,sz,col,line,lw,sp=1.02)=>{[...s].forEach((c,i)=>{g.save();g.translate(x,y+i*sz*sp);if(c==='ー'){const p=()=>{g.beginPath();g.moveTo(-sz*.1,-sz*.4);g.quadraticCurveTo(sz*.13,-sz*.36,sz*.12,0);g.quadraticCurveTo(sz*.12,sz*.3,-sz*.02,sz*.42);g.quadraticCurveTo(-sz*.06,sz*.1,-sz*.1,-sz*.4);g.closePath()};p();if(line){g.lineJoin='round';g.lineWidth=lw;g.strokeStyle=line;g.stroke()}g.fillStyle=col;g.fill()}else if(line)otext(g,c,0,0,sz,F,col,line,lw);else text(g,c,0,0,sz,F,col);g.restore()})};
/* ---------- 先に かく 絵 ---------- */
let A=null;
const glow=c=>sprite(128,128,g=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,c+'cc');q.addColorStop(.35,c+'55');q.addColorStop(1,c+'00');g.fillStyle=q;g.fillRect(0,0,128,128)},1);
const art=()=>A||(A={
 // 木の はんの 目
 wood:sprite(260,260,g=>{const R=rng(8);for(let i=0;i<70;i++){const y=R()*260,a=R()*3;g.strokeStyle=R()<.5?'rgba(255,240,205,.055)':'rgba(8,14,40,.075)';g.lineWidth=.6+R()*1.3;g.beginPath();for(let x=0;x<=260;x+=20)g[x?'lineTo':'moveTo'](x,y+Math.sin(x/260*TAU+a)*2.5+Math.sin(x/130*TAU+a*2)*1.4);g.stroke()}for(let i=0;i<900;i++){g.fillStyle=R()<.5?'rgba(255,240,205,.07)':'rgba(8,14,40,.08)';g.fillRect(R()*260,R()*260,1+R()*2.4,1)}},1.4),
 gl:{[VE]:glow(VE),[OC]:glow(OC),[WT]:glow(WT),[P3]:glow('#9fd0d8'),[GR]:glow('#8fd09a'),[PK]:glow(PK)}});
// すやり霞（よこに たなびく 雲）
const kasumi=(g,x,y,w,c)=>{g.fillStyle=c;for(const[dx,dy,l,h]of[[0,0,w,17],[w*.2,-15,w*.55,15],[w*.34,15,w*.8,14]]){rr(g,x+dx,y+dy,l,h,h/2);g.fill()}};
const skyArt=H=>sprite(390,H*1.0+900,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h-H*.3);q.addColorStop(0,'#050a20');q.addColorStop(.42,P0);q.addColorStop(.66,P1);q.addColorStop(.86,P2);q.addColorStop(.97,'#a9b9a6');q.addColorStop(1,'#e8c79a');g.fillStyle=q;g.fillRect(0,0,w,h);const R=rng(3);for(let i=0;i<190;i++){const y=R()*h*.72;circ(g,R()*390,y,.6+R()*1.1);g.fillStyle=`rgba(255,240,205,${.3+R()*.55})`;g.fill()}},1.5);
// 遠くの 町
const townArt=sprite.bind(null,400,92,g=>{const R=rng(21);g.fillStyle='#223a66';poly(g,[[0,70],[60,34],[104,50],[170,16],[236,52],[292,38],[400,72],[400,92],[0,92]]);g.fill();let x=-6;while(x<400){const w=26+R()*26,h=16+R()*16;g.fillStyle='#142347';g.beginPath();g.moveTo(x-5,92-h);g.quadraticCurveTo(x+w/2,92-h-15,x+w+5,92-h);g.lineTo(x+w,92);g.lineTo(x,92);g.fill();if(R()<.75){g.fillStyle='#f0b64c';g.fillRect(x+w*.3,92-h*.62,w*.38,h*.3);g.fillStyle='#142347';g.fillRect(x+w*.47,92-h*.62,1.6,h*.3)}x+=w+3}g.fillStyle='#0f1c3c';for(const px of[36,322]){for(let k=0;k<4;k++){poly(g,[[px-22+k*4,58-k*13],[px,48-k*13],[px+22-k*4,58-k*13]]);g.fill();g.fillRect(px-11+k*2,56-k*13,22-k*4,13)}g.fillRect(px-1,0,2,16)}},2);
/* ---------- 役者 ---------- */
// タヌキの 花火し。足もとが 原点。o:{t,arm,mouth,eye,look,duck}
function tanu(g,o){const t=o.t,b=Math.sin(t*5)*1.4,m=o.mouth||0,F1='#8a5a38',F2='#f0dab0',HP='#24539a';
  g.save();g.translate(0,b*.3);
  // しっぽ
  g.save();g.translate(34,-20);g.rotate(.5+Math.sin(t*4)*.18);g.beginPath();g.moveTo(-8,4);g.bezierCurveTo(4,-34,46,-40,42,-8);g.bezierCurveTo(40,16,8,18,-8,4);fo(g,F1);g.save();g.clip();g.fillStyle='#4a2c22';g.fillRect(12,-44,9,70);g.fillRect(28,-44,16,70);g.restore();g.restore();
  for(const s of[-1,1]){ell(g,s*17,-4,14,7);fo(g,'#4a2c22')}
  // はら
  g.beginPath();g.moveTo(-30,-10);g.bezierCurveTo(-46,-62,-24,-72,0,-72);g.bezierCurveTo(24,-72,46,-62,30,-10);g.quadraticCurveTo(0,4,-30,-10);fo(g,F1);ell(g,0,-31,21,24);g.fillStyle=F2;g.fill();ol(g,1.6,'#6d452c');circ(g,0,-26,2);g.fillStyle='#6d452c';g.fill();
  // はっぴ
  for(const s of[-1,1]){g.save();g.scale(s,1);g.beginPath();g.moveTo(6,-72);g.bezierCurveTo(30,-74,46,-54,38,-14);g.lineTo(20,-10);g.bezierCurveTo(24,-40,18,-60,6,-72);fo(g,HP);g.save();g.clip();g.strokeStyle=WT;g.lineWidth=2.2;for(let i=0;i<3;i++){g.beginPath();g.arc(20+i*11,-8,7,Math.PI,TAU);g.stroke()}g.restore();g.beginPath();g.moveTo(5,-73);g.bezierCurveTo(20,-58,26,-38,21,-10);g.lineTo(15,-11);g.bezierCurveTo(20,-38,12,-56,0,-68);fo(g,VE,1.6);g.restore()}
  // うで
  const arm=(s,a,h)=>{g.save();g.translate(s*31,-56);g.rotate(s*a);g.beginPath();g.moveTo(-9,-3);g.lineTo(-13,27);g.lineTo(13,27);g.lineTo(9,-3);g.closePath();fo(g,HP);ell(g,0,33,8.5,9);fo(g,F1);if(h){g.save();g.translate(0,36);g.rotate(-s*a+(h===2?.2:-.25));g.beginPath();g.moveTo(-2.4,8);g.lineTo(2.4,8);g.lineTo(2,-44);g.lineTo(-2,-44);g.closePath();fo(g,'#c89a58',1.6);const f=1+Math.sin(t*23)*.16;g.translate(0,-46);g.scale(f,f);g.beginPath();g.moveTo(-8,4);g.quadraticCurveTo(-11,-10,1,-24);g.quadraticCurveTo(3,-12,9,-8);g.quadraticCurveTo(10,4,0,7);g.closePath();fo(g,VE,1.6);g.beginPath();g.moveTo(-4,3);g.quadraticCurveTo(-5,-5,1,-12);g.quadraticCurveTo(5,-3,3,4);g.fillStyle=OC;g.fill();g.restore()}g.restore()};
  arm(-1,o.arm2===undefined?.35:o.arm2,0);
  // 頭
  g.save();g.translate(0,-88+b*.5);g.rotate((o.look||0)*.12);
  for(const s of[-1,1]){g.beginPath();g.ellipse(s*27,-24,11,13,s*.5,0,TAU);fo(g,F1);g.beginPath();g.ellipse(s*27,-23,5.4,7,s*.5,0,TAU);g.fillStyle='#4a2c22';g.fill()}
  g.beginPath();g.moveTo(-44,6);g.bezierCurveTo(-46,-36,-22,-38,0,-38);g.bezierCurveTo(22,-38,46,-36,44,6);g.bezierCurveTo(38,28,16,27,0,27);g.bezierCurveTo(-16,27,-38,28,-44,6);fo(g,F1,2.8);
  g.save();g.clip();g.fillStyle=F2;ell(g,0,17,26,17);g.fill();for(const s of[-1,1]){g.beginPath();g.ellipse(s*20,-1,17,10.5,s*.55,0,TAU);g.fillStyle='#432820';g.fill()}g.restore();
  // はちまき
  g.beginPath();g.moveTo(-41,-14);g.quadraticCurveTo(0,-33,41,-14);g.lineTo(38,-24);g.quadraticCurveTo(0,-44,-38,-24);g.closePath();fo(g,WT,2);g.fillStyle=VE;circ(g,0,-31,5);g.fill();g.save();g.translate(39,-19);for(const a of[-.5,.2]){g.save();g.rotate(a+Math.sin(t*6+a)*.15);g.beginPath();g.moveTo(0,-4);g.lineTo(19,-8);g.lineTo(18,3);g.lineTo(0,4);g.closePath();fo(g,WT,1.8);g.restore()}circ(g,0,0,5);fo(g,WT,1.8);g.restore();
  for(const s of[-1,1]){if(o.eye==='sm'){g.beginPath();g.arc(s*16,1,6,Math.PI*1.1,Math.PI*1.9);ol(g,3,WT)}else if(o.eye==='x'){g.beginPath();g.moveTo(s*10,-5);g.lineTo(s*20,0);g.lineTo(s*10,5);ol(g,3,WT)}else{circ(g,s*16,0,6.6);g.fillStyle=WT;g.fill();circ(g,s*16+(o.look||0)*2.2,-1.6+(o.up?-1.5:0),3.7);g.fillStyle=INK;g.fill();circ(g,s*16+1.4+(o.look||0)*2.2,-3.2+(o.up?-1.5:0),1.2);g.fillStyle='#fff';g.fill()}}
  g.beginPath();g.ellipse(0,8,6.4,4.6,0,0,TAU);g.fillStyle=INK;g.fill();
  if(m>.1){g.beginPath();g.moveTo(-10,15);g.quadraticCurveTo(0,18,10,15);g.quadraticCurveTo(9,15+13*m,0,15+13*m);g.quadraticCurveTo(-9,15+13*m,-10,15);fo(g,'#8e2018',1.8)}else{g.beginPath();g.moveTo(-8,15);g.quadraticCurveTo(-4,20,0,14);g.quadraticCurveTo(4,20,8,15);ol(g,2)}
  for(const s of[-1,1]){ell(g,s*31,11,5.5,3.6);g.fillStyle='rgba(219,69,42,.6)';g.fill()}
  g.restore();arm(1,o.arm===undefined?-1.9:o.arm,o.fire===0?0:1);g.restore()}
// ちょうちん
const cho=(g,x,y,s,on,t,ch)=>{g.save();g.translate(x,y);g.rotate(Math.sin(t*2+x)*.08);g.scale(s,s);if(on)g.drawImage(art().gl[OC],-34,-30,68,68);rr(g,-10,-2,20,26,8);fo(g,on?'#ff8a3c':'#3f4d74',2);g.save();g.clip();if(on){g.fillStyle='rgba(255,236,170,.75)';ell(g,0,12,6,10);g.fill()}g.strokeStyle='rgba(21,23,46,.4)';g.lineWidth=1.2;for(let i=0;i<4;i++){g.beginPath();g.moveTo(-11,4+i*5.4);g.lineTo(11,4+i*5.4);g.stroke()}g.restore();for(const q of[-4,23]){rr(g,-6,q,12,4,1.5);fo(g,INK,0)}if(ch)text(g,ch,0,12,13,F,on?VE:'#8a94b4');g.restore()};
// 花火の 玉（紙の かさで ふわふわ のぼる）
const KD=[{c:VE,c2:OC,n:26,k:'kiku'},{c:P3,c2:WT,n:22,k:'bo'},{c:OC,c2:OC,n:24,k:'ya'},{c:PK,c2:WT,n:28,k:'wa'},{c:GR,c2:OC,n:24,k:'bo'},{c:OC,c2:VE,n:46,k:'fig'}];
const ball=(g,b,t)=>{const k=KD[b.k],s=b.k===5?1.42:1;g.save();g.translate(b.x,b.y);g.rotate(Math.sin(t*1.8+b.p)*.14);g.scale(s,s);g.strokeStyle='rgba(241,226,194,.75)';g.lineWidth=1.2;g.beginPath();for(const x of[-17,0,17]){g.moveTo(x*.98,-29);g.lineTo(0,-10)}g.stroke();
  g.beginPath();g.moveTo(-20,-28);g.quadraticCurveTo(-16,-47,0,-49);g.quadraticCurveTo(16,-47,20,-28);g.quadraticCurveTo(13,-33,7,-28);g.quadraticCurveTo(0,-33,-7,-28);g.quadraticCurveTo(-13,-33,-20,-28);fo(g,b.k%2?PA:k.c,2);g.beginPath();g.moveTo(-7,-28);g.quadraticCurveTo(-6,-42,0,-49);g.quadraticCurveTo(6,-42,7,-28);g.quadraticCurveTo(0,-33,-7,-28);g.fillStyle=b.k%2?k.c:PA;g.fill();
  circ(g,0,2,14.5);fo(g,'#e7cf9c',2.4);g.save();g.clip();g.fillStyle=k.c===OC?VE:k.c;g.fillRect(-16,-3,32,10);g.fillStyle=INK;g.fillRect(-16,-4,32,1.6);g.fillRect(-16,6.4,32,1.6);g.restore();if(b.k===5){g.fillStyle=WT;poly(g,Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.6:6.4;return[Math.cos(a)*r,2+Math.sin(a)*r]}));g.fill()}else{circ(g,0,2,3.4);g.fillStyle=WT;g.fill()}
  circ(g,-5,-6,2.6);g.fillStyle='rgba(255,255,255,.75)';g.fill();g.restore()};
/* 形の 花火：点を ならべる */
const pts=(f,n)=>Array.from({length:n},(_,i)=>f(i/n));
const FIG=[
 // さかな
 [...pts(u=>[Math.cos(u*TAU)*.8-.12,Math.sin(u*TAU)*.46],26),...pts(u=>[.66+u*.38,-u*.42],5),...pts(u=>[.66+u*.38,u*.42],5),...pts(u=>[1.04-Math.sin(u*Math.PI)*.16,-.42+u*.84],6),[-.52,-.1],[-.5,-.06],...pts(u=>[-.18-Math.cos(u*3-1.5)*.1+.1,-.24+u*.5],5)],
 // ねこ
 [...pts(u=>{const a=u*TAU;return[Math.cos(a)*.8,Math.sin(a)*.62+.1]},28),...pts(u=>[-.74+u*.16,-.12-u*.66],5),...pts(u=>[-.58+u*.3,-.78+u*.34],5),...pts(u=>[.74-u*.16,-.12-u*.66],5),...pts(u=>[.58-u*.3,-.78+u*.34],5),[-.3,0],[-.3,.06],[.3,0],[.3,.06],[0,.22],[-.1,.32],[.1,.32]],
 // ハート
 [...pts(u=>{const a=u*TAU;return[Math.pow(Math.sin(a),3)*.95,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17]},34),...pts(u=>{const a=u*TAU;return[Math.pow(Math.sin(a),3)*.5,-(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/32]},16)]];
// さいごの タヌキの 顔
const TF=[...pts(u=>{const a=u*TAU;return[Math.cos(a)*.98,Math.sin(a)*.74+.08,0]},70),...[-1,1].flatMap(s=>[...pts(u=>{const a=-.4+u*3.9;return[s*(.64+Math.cos(a)*.24),-.62+Math.sin(-a)*.26,0]},16),...pts(u=>{const a=u*TAU;return[s*(.4+Math.cos(a)*.26-Math.sin(a)*.06),.02+Math.sin(a)*.2+Math.cos(a)*.1,1]},20),...pts(u=>{const a=u*TAU;return[s*.36+Math.cos(a)*.08,.0+Math.sin(a)*.09,2]},9),...pts(u=>[s*u*.2,.46+Math.sin(u*Math.PI)*.11,1],7)]),...pts(u=>{const a=u*TAU;return[Math.cos(a)*.12,.29+Math.sin(a)*.08,1]},12)];

const def={id:'hanabi',bg:P0,quit:{bg:'rgba(241,226,194,.9)',fg:INK},
 thumb(g,w,h,t){const a=art(),q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,P0);q.addColorStop(.55,P1);q.addColorStop(.85,P2);q.addColorStop(1,'#e8c79a');g.fillStyle=q;g.fillRect(0,0,w,h);
  [[w*.3,h*.36,0,0],[w*.62,h*.24,2,.9],[w*.55,h*.62,1,1.7]].forEach(([x,y,k,o])=>{const u=((t*.6+o)%2.3);if(u<1.7)burst(g,{x,y,k,t:u,R:Math.min(76,h*.34),s:k+3},1)});
  kasumi(g,-30,h*.8,150,'rgba(241,226,194,.3)');g.fillStyle='#142347';g.fillRect(0,h-13,w,13);g.save();g.translate(w-150,h+4);const s=Math.min(1,h/215);g.scale(s,s);tanu(g,{t,arm:-2.3,mouth:1,look:-1,up:1});g.restore();
  const cw=74,ch=Math.min(h-20,206);rr(g,w-cw-10,10,cw,ch,5);fo(g,VE,2.5);rr(g,w-cw-6,14,cw-8,ch-8,3);ol(g,1.4,PA);const z=(ch-26)/6.1;vtext(g,'ドドーン！',w-29,24+z/2,z*1.02,WT);vtext(g,'はなびダヌキ',w-62,20+z/2,z*.97,'#ffd98a');pat(g,a.wood,w,h)}
};
const pat=(g,c,w,h)=>{g.save();g.scale(.72,.72);g.fillStyle=g.createPattern(c,'repeat');g.fillRect(0,0,w/.72,h/.72);g.restore()};
// 花火を 1つ かく（1色ずつ まとめて せんを ひく）
function burst(g,b,q=1){const k=KD[b.k],T=b.k===2?2.3:b.k===5?2:1.6,u=b.t/T;if(u>=1)return;const R=b.R,R0=rng(b.s*77+3),fade=clamp((1-u)*2.6);
  const gl=art().gl[k.c],gr=R*(1.5+u);g.globalAlpha=q*fade*.8*(1-u*.5);g.drawImage(gl,b.x-gr,b.y-gr,gr*2,gr*2);
  const ez=t=>1-Math.exp(-3.4*Math.max(0,t)),gv=k.k==='ya'?62:26,tl=k.k==='ya'?.42:k.k==='kiku'?.2:.1;
  const P=(i,t)=>{const s=S[i],e=ez(t);return[b.x+s[0]*e*R,b.y+s[1]*e*R+gv*t*t]};const S=[];
  if(k.k==='fig'){for(const p of FIG[b.s%3])S.push([p[0]*1.05,p[1]*1.05])}else for(let i=0;i<k.n;i++){const a=i/k.n*TAU+R0()*.1,l=k.k==='wa'?1.12:k.k==='ya'?.7+R0()*.55:(i%3?1.18:.74)+R0()*.16;S.push([Math.cos(a)*l,Math.sin(a)*l])}
  g.lineCap='round';g.globalAlpha=q*fade;
  for(const[lw,c]of[[5.4*(1-u)+1.6,k.c],[2.1*(1-u)+.6,WT]]){g.strokeStyle=c;g.lineWidth=lw;g.beginPath();for(let i=0;i<S.length;i++){const a=P(i,b.t),m=P(i,b.t-tl*.5),z=P(i,b.t-tl);g.moveTo(z[0],z[1]);g.lineTo(m[0],m[1]);g.lineTo(a[0],a[1])}g.stroke()}
  g.fillStyle=k.c2;g.beginPath();const hr=(k.k==='bo'||k.k==='wa'?5.6:3.6)*(1-u*.6);for(let i=0;i<S.length;i++){const a=P(i,b.t);if(k.k==='ya'&&i%2)continue;g.moveTo(a[0]+hr,a[1]);g.arc(a[0],a[1],hr,0,TAU)}g.fill();
  if(b.t<.12){g.fillStyle=WT;circ(g,b.x,b.y,R*.34*(1-b.t/.12)+5);g.fill()}g.globalAlpha=1}
// かみなりぐもの おに
function oni(g,o){const t=o.t,h=o.hp,B='#46557e',B2='#6f82a6';g.save();g.translate(Math.sin(t*37)*o.hit*7,Math.sin(t*1.3)*7);const s=.72+h*.28;g.scale(s,s);
  // たいこの わ
  for(let i=0;i<7;i++){const a=Math.PI+(i+.5)/7*Math.PI,x=Math.cos(a)*162,y=Math.sin(a)*104+16;g.save();g.translate(x,y);g.rotate(a+Math.PI/2);ell(g,0,0,18,14);fo(g,VE,2.4);ell(g,0,-3,14,9);fo(g,PA,1.6);g.beginPath();g.arc(-3,-3,3,0,Math.PI);g.arc(3,-3,3,Math.PI,TAU);ol(g,1.8,INK);g.restore()}
  const C=[[-128,28,34],[-86,-8,44],[-34,-34,48],[30,-36,50],[86,-10,45],[130,28,34],[86,44,36],[30,54,42],[-32,54,42],[-88,44,38]];
  g.fillStyle=INK;for(const[x,y,r]of C){circ(g,x,y+Math.sin(t*2+x)*3,r+3);g.fill()}g.fillStyle=B;for(const[x,y,r]of C){circ(g,x,y+Math.sin(t*2+x)*3,r);g.fill()}g.fillRect(-100,-14,200,70);
  g.strokeStyle=B2;g.lineWidth=4;g.lineCap='round';for(const[x,y,r]of C){if(Math.abs(x)<40)continue;const yy=y+Math.sin(t*2+x)*3;g.beginPath();for(let i=0;i<=16;i++){const a=i/16*5+x,q=r*.72*(1-i/19);g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,yy+Math.sin(a)*q)}g.stroke()}
  // つの・顔
  for(const s2 of[-1,1]){g.beginPath();g.moveTo(s2*24,-58);g.quadraticCurveTo(s2*34,-86,s2*58,-98);g.quadraticCurveTo(s2*60,-70,s2*48,-50);g.closePath();fo(g,OC,2.6)}
  ell(g,0,10,66,56);fo(g,h>.5?'#c9503a':h>.22?'#b4708c':'#6d90b8',3);
  for(const q of[-1,1]){g.save();g.scale(q,1);if(h>.22||o.hit<.1){circ(g,25,-6,14.5);fo(g,WT,2.4);circ(g,24-(o.lx||0)*3*q,-4,h>.5?5:3.6);g.fillStyle=INK;g.fill();g.beginPath();if(h>.5){g.moveTo(4,-14);g.quadraticCurveTo(24,-32,46,-34);g.lineTo(44,-22);g.quadraticCurveTo(24,-22,4,-14)}else{g.moveTo(8,-28);g.quadraticCurveTo(26,-34,46,-18);g.lineTo(42,-14);g.quadraticCurveTo(26,-24,8,-28)}fo(g,INK,1)}else{g.beginPath();g.moveTo(16,-14);g.lineTo(34,-5);g.lineTo(16,4);ol(g,4)}g.restore()}
  ell(g,0,12,10,7);fo(g,'rgba(21,23,46,.18)',2);
  g.beginPath();if(h>.5){g.moveTo(-34,30);g.quadraticCurveTo(0,20,34,30);g.quadraticCurveTo(26,52,0,52);g.quadraticCurveTo(-26,52,-34,30)}else g.ellipse(0,40,20,11+Math.sin(t*16)*3,0,0,TAU);fo(g,'#5b1420',2.6);g.fillStyle=WT;for(const q of[-1,1]){poly(g,[[q*24,h>.5?27:36],[q*14,h>.5?25:33],[q*18,h>.5?42:44]]);fo(g,WT,1.6)}g.restore()}

def.create=H0=>{
  let H=H0,t=0,mode='title',mt=0,rd=0,shots=0,got=0,sum=0,chain=0,best=0,chT=9,lit=0,sh=0,msg='',msgT=9,sub='',arm=0,mou=0,cool=0,cy=0,fuse=0,hold=false,flash=0,cheer=0,hp=1,hit=0,rain=0,moon=0,spawnT=0,bang=0,ez=0,lostN=0,wind=0,bolt=null,boltT=6,left=0,gave=0,idle=0,yell='',yT=9,sky=skyArt(H0),lamp=0;
  const a=art(),town=townArt(),B=[],X=[],S=[],V=[],R=rng(17);
  const RD=[{need:17,shots:3,max:15,sz:1},{need:34,shots:3,max:23,sz:1.08},{need:32,shots:3,max:22,sz:1.1},{need:37,shots:4,max:25,sz:1.1},{need:40,shots:5,max:25,sz:1.12}],s0=shell.load();if(s0){rd=clamp(s0.st|0,0,4);sum=s0.s|0;best=s0.b|0;lostN=s0.l|0}
  const nd=()=>Math.ceil(RD[rd].need*Math.max(.5,1-ez*.13));
  const hz=()=>H*.715;
  const go=m=>{mode=m;mt=0};
  const say=(s,s2='')=>{msg=s;sub=s2;msgT=0};
  /* 曲：祭りばやし */
  const PEN=[62,64,67,69,71,74,76,79,81,83,86,88],ML=[7,0,8,7,5,0,4,5,7,0,7,8,9,0,8,0,7,0,8,7,5,4,3,0,4,5,4,3,2,0,0,0,9,0,10,9,8,0,7,8,9,0,9,8,7,0,5,0,4,0,5,7,8,7,5,0,4,3,4,5,7,0,0,0];
  const taiko=(T,v=.5,f=105)=>{au.tone({f,to:f*.42,sl:.16,d:.05,r:.3,pl:1,v,t:T,rev:.12});au.noise({t:T,d:.05,f:900,v:v*.3})};
  const shami=(f,T,v=.11,p=0)=>{au.tone({type:'sawtooth',f,t:T,d:.01,r:.2,pl:1,v,lp:3200,lpt:700,pan:p});au.noise({t:T,d:.02,f:3500,v:v*.5,pan:p})};
  const fue=(f,T,d,v=.055)=>{au.tone({type:'sine',f,t:T,d,r:.06,a:.02,v:v*1.5,vib:f*.012,vr:6,rev:.35,pan:.25});au.tone({type:'triangle',f:f*2,t:T,d,r:.05,a:.02,v:v*.35,rev:.3,pan:.25})};
  const mus=au.loop(.118,(k,T)=>{if(mode==='rise'||mode==='bigb'||(mode==='end'&&mt<1.2))return;const s=k%16,qu=mode==='title'||mode==='fuse';if([0,6,8,12].includes(s))taiko(T,s?.26:.42);if([3,10,11,14].includes(s))au.noise({t:T,d:.03,f:1900,q:6,v:.12,pan:-.3});if(s%4===2)au.tone({type:'square',f:2093,t:T,d:.01,r:.12,pl:1,v:.018,pan:.5});
    if(k%2===0){const m=ML[(k>>1)%64];if(m)fue(mtof(PEN[m]+12),T,ML[((k>>1)+1)%64]?.17:.34,qu?.035:.055)}if(!qu&&[0,3,4,7,8,11,12,14].includes(s)){const r=[38,38,43,38,45,43,38,45][(k>>4)%8];shami(mtof(r+(s%8===3?12:s%8===7?7:0)),T,.13,-.35)}});
  const boom=(big,p,n)=>{au.tone({f:big?74:128,to:big?24:40,sl:big?.7:.25,d:big?.35:.08,r:big?1.4:.34,pl:1,v:big?.9:.34,rev:.5});au.noise({d:big?1.6:.35,f:big?500:1100,to:big?90:260,v:big?.7:.24,q:.5,rev:.6,pan:p});for(let i=0;i<(big?26:4);i++)au.noise({t:au.now+.22+Math.random()*(big?2.2:.55),d:.02,f:rnd(3000,8000),v:big?.09:.05,q:3,pan:rnd(-.8,.8)});if(!big){const i=Math.min(11,n>>1);shami(mtof(PEN[i]+(n>21?12:0)+12),au.now,.13,p)}};
  const pop=(x,y,k,Rr,by)=>{X.push({x,y,k,t:0,R:Rr*(k===5?1.42:1),s:R()*999|0,ig:0});lit=Math.min(1,lit+.42);sh=Math.min(9,sh+(k===5?4:1.6));if(by){chain++;chT=0;got++;sum++;best=Math.max(best,chain);if(chain>=(rd===4?10:18)&&!gave&&mode==='play'){gave=1;shots++;later(()=>{if(mode==='play')say('おまけの 1発！','')},700)}}boom(0,(x-195)/220,chain);cheer=Math.min(1,cheer+.12);
    if(rd===4&&mode==='play'){hp=Math.max(0,hp-(y<H*.5?.026:.011)*(1+ez*.25));hit=1}
    if(by&&(chain===5||chain===10||chain===15||chain===20||chain===30)){yell=chain>=30?'日本一！':chain>=20?'かぎや〜！':chain>=15?'たまや〜！':chain>=10?'おみごと！':'いいぞ！';yT=0}};
  const add=(init)=>{const k=R()<(rd?.1:.06)?5:R()*5|0,top=rd===4?H*.36:92;B.push({x:38+R()*314,y:init?top+R()*(hz()-90-top):hz()-26,k,p:R()*9,wet:rd===3&&R()<.27?1:0,v:(13+R()*13)*(1+rd*.07),ty:init?1e4:(rd===4?H*.4:120)+R()*(hz()-250-(rd===4?H*.3:0)),on:0,b:-1,a:init?0:1})};
  const shoot=(x,y)=>{if(cool>0||shots<=0)return;shots--;cool=.45;chain=0;gave=0;y=clamp(y,70,hz()-60);S.push({x0:195,y0:H-196,x:clamp(x,24,366),y,t:0,T:.34});arm=1;mou=1;idle=0;taiko(0,.5,150);au.tone({f:500,to:1500,sl:.32,d:.3,r:.05,v:.06,vib:20,vr:30})};
  const start=r=>{rd=r;hp=1;bolt=null;boltT=6;B.length=0;S.length=0;shots=RD[r].shots+Math.min(2,ez>>1);if(r)shell.save({st:r,s:sum,b:best,l:lostN});got=0;chain=0;go('intro');say(['星玉を さかせろ！','もっと 大れんさ！','風の 夜','しめり玉に ちゅうい！','かみなりぐもを ふきとばせ！'][r],['さわった 所で 花火が ひらくよ','ちかくの 玉が つぎつぎ ひらく','玉が ながされるよ','青い 玉は れんさを とめる','くもの 近くで さかせよう'][r]);for(let i=0;i<8;i++)taiko(au.now+.1+i*.09,.2+i*.05,95+i*5);while(B.length<RD[r].max)add(r===0||r>0&&B.length<RD[r].max*.6)};
  const BST={font:F,fg:INK,bg:PA,ac:VE,acfg:WT,r:5,line:INK,lw:2.4},endB=endButtons(BST),rb=retryButtons(BST,()=>{ez++;sum=Math.max(0,sum-got);start(rd)});const stars=()=>lostN===0&&best>=16?3:lostN<=2?2:1;
  const bigP=()=>[195,H*.36];
  return{
   resize(h){H=h;sky=skyArt(h)},stop(){mus.stop()},
   dbg:{B,X,get mode(){return mode},get rd(){return rd},get shots(){return shots},get got(){return got},get hp(){return hp},get best(){return best},get sum(){return sum},get lostN(){return lostN},nd,get cool(){return cool},get mt(){return mt},get S(){return S}},
   down(x,y){if(mode==='title'){if(mt>.4){au.tone({type:'square',f:2093,d:.02,r:.4,pl:1,v:.05});start(rd)}return}if(mode==='lose'){if(mt>.9)rb.hit(x,y);return}if(mode==='end'){if(mt>2.6)endB.hit(x,y);return}hold=true;if(mode==='play'||(mode==='intro'&&mt>.5)){if(mode==='intro')go('play');shoot(x,y)}},
   move(){},up(){hold=false},
   update(dt){t+=dt;mt+=dt;msgT+=dt;chT+=dt;yT+=dt;mus.update();lit*=Math.exp(-dt*2.2);sh*=Math.exp(-dt*7);cool=Math.max(0,cool-dt);arm=Math.max(0,arm-dt*2.6);mou=Math.max(0,mou-dt*1.7);cheer=Math.max(0,cheer-dt*.35);hit=Math.max(0,hit-dt*4);flash=Math.max(0,flash-dt*1.3);bang+=dt;
    rain=lerp(rain,rd===4&&(mode==='play'||mode==='intro')?1:0,1-Math.exp(-dt*2));moon=lerp(moon,mode==='fuse'||mode==='rise'||mode==='bigb'||mode==='end'?1:0,1-Math.exp(-dt*1.2));
    // 玉
    if(mode!=='rise'&&mode!=='bigb')for(let i=B.length;i--;){const b=B[i];b.y-=(b.v+(b.y>b.ty?Math.min(330,(b.y-b.ty)*2.2):0))*dt;b.x+=(Math.sin(t*.9+b.p)*7+wind)*dt;if(wind){if(b.x>412)b.x=-20;if(b.x<-22)b.x=410}b.a=Math.max(0,(b.a||0)-dt*1.6);if(b.b>=0){b.b-=dt;if(b.b<0){B.splice(i,1);if(b.wet){au.noise({d:.25,f:5200,to:1800,v:.16,q:1});X.push({x:b.x,y:b.y,k:1,t:.9,R:24,s:3})}else pop(b.x,b.y,b.k,52*RD[rd].sz,1)}}else if(b.y<(rd===4?H*.31:52))B.splice(i,1)}
    wind=rd===2&&(mode==='play'||mode==='intro')?Math.sin(t*.45)*62:0;
    if(rd===4&&mode==='play'&&hp>0){boltT-=dt;if(boltT<0){boltT=Math.max(5,7+ez-(1-hp)*2);const v=B.filter(b=>b.b<0);if(v.length>9){const b=v[R()*v.length|0];bolt={x:b.x,t:0,s:R()*99|0};for(let i=B.length;i--;)if(B[i].b<0&&Math.abs(B[i].x-b.x)<34)B.splice(i,1);sh=9;lit=1;au.noise({d:.7,f:1800,to:120,v:.5,q:.4,rev:.4});taiko(0,.6,80)}}}if(bolt&&(bolt.t+=dt)>.4)bolt=null;
    // うちあげ
    for(let i=S.length;i--;){const s=S[i];s.t+=dt;if(s.t>=s.T){S.splice(i,1);pop(s.x,s.y,0,66,0);X[X.length-1].R=74}}
    for(let i=X.length;i--;){const x=X[i];x.t+=dt;if(x.t<.5&&mode!=='end'){const r=x.R*(x.k===5?1.05:1.22)*(1-Math.exp(-6*x.t));for(const b of B)if(b.b<0&&hyp(b.x-x.x,b.y-x.y)<r+13)b.b=.07+Math.random()*.09}if(x.t>2.4)X.splice(i,1)}
    if(mode==='intro'&&mt>2.1)go('play');
    if(mode==='play'){const q=RD[rd];spawnT-=dt;if(B.length<q.max&&spawnT<0){spawnT=.22;add(0)}idle+=dt;
      const busy=S.length||B.some(b=>b.b>=0)||X.some(x=>x.t<.6);
      if(!busy){const ok=rd===4?hp<=0:got>=nd();if(ok&&mt>1){if(rd<4){go('clear');left+=shots;ez=0;say(got>=nd()*1.6?'おみごと！':'いいねえ！','');cheer=1;taiko(0,.6)}else{go('blow');say('はれた！','');hit=3;cheer=1;for(const b of B)b.b=Math.random()*.7;au.noise({d:1.2,f:300,to:3000,v:.4,q:.4,rev:.5})}}else if(shots<=0&&chT>.9){lostN++;go('lose');cheer=0;[62,60,57,55].forEach((m,i)=>shami(mtof(m),au.now+.15+i*.2,.16))}}}
    if(mode==='clear'&&mt>1.5)start(rd+1);
    if(mode==='blow'&&mt>2.3){B.length=0;go('fuse');fuse=0;hold=false;say('さいごは 三尺玉！','でっかい 1発を うちあげろ')}
    if(mode==='fuse'){if(hold||mt>9){fuse+=dt/1.5;if(Math.random()<dt*30)au.noise({d:.03,f:rnd(4000,8000),v:.08,q:2})}if(fuse>=1){go('rise');sh=14;arm=1;au.tone({f:90,to:30,sl:.3,d:.2,r:.6,pl:1,v:.8,rev:.4});au.noise({d:.8,f:700,to:200,v:.5,rev:.4});au.tone({type:'sine',f:420,to:1900,sl:2.5,d:2.5,r:.2,v:.08,vib:26,vr:9,rev:.5})}}
    if(mode==='rise'){cy=smooth(mt/2.6)*760;if(mt>3.15){go('bigb');flash=1;sh=22;cheer=1;bang=0;boom(1,0,0);later(()=>mode!=='title'&&boom(1,-.5,0),420)}}
    if(mode==='bigb'){lit=Math.max(lit,1-mt*.16);cy=760*(1-smooth((mt-1.7)/2.2));if(mt>1.9&&V.length<16&&Math.random()<dt*7){V.push({x:30+Math.random()*330,t:0});X.push({x:40+Math.random()*310,y:90+Math.random()*(H*.4),k:Math.random()*6|0,t:0,R:rnd(54,96),s:Math.random()*999|0});boom(0,rnd(-.6,.6),Math.random()*14|0)}if(mt>4.3){go('end');shell.finish(stars());say('日本一！','')}}
    if(mode==='end'&&mt<40&&Math.random()<dt*(mt<4?3.2:1.1)){const k=Math.random()*6|0;X.push({x:40+Math.random()*310,y:80+Math.random()*(H*.3),k,t:0,R:rnd(50,90),s:Math.random()*999|0});lit=Math.min(1,lit+.5);if(mt<6||Math.random()<.4)boom(0,rnd(-.6,.6),Math.random()*12|0)}
   },
   draw(g,H){const h0=hz(),L=clamp(lit);
    g.save();if(sh>.3)g.translate(rnd(-1,1)*sh,rnd(-1,1)*sh);
    // 空
    const sy=-(900-cy*.55)*1+(H*0);g.drawImage(sky,0,sy-0,390,H+900);g.fillStyle=`rgba(120,160,235,${L*.17})`;g.fillRect(0,0,390,H);
    if(moon>.02){const my=H*.13+cy*.35;g.globalAlpha=moon*clamp(1-cy/900+.2);g.drawImage(a.gl[WT],300-88,my-88,176,176);circ(g,300,my,34);g.fillStyle='#ffeec2';g.fill();g.globalAlpha=1}
    g.save();g.translate(0,cy);
    kasumi(g,-60+Math.sin(t*.1)*20,h0-190,210,'rgba(241,226,194,.16)');kasumi(g,240-Math.sin(t*.13)*20,h0-262,230,'rgba(241,226,194,.13)');
    if(cy>30){for(let i=0;i<7;i++)kasumi(g,(i%2?170:-90)+Math.sin(t*.2+i)*16,-60-i*105,230,`rgba(241,226,194,${.34-i*.02})`)}
    g.drawImage(town,-5,h0-88,400,92);
    // さいごの 花火
    if(mode==='bigb'||mode==='end'){const u=bang;if(u<4.6&&mode==='bigb'){const[bx]=bigP(),by=H*.4-760,e=1-Math.exp(-3*u),f=clamp((3.6-u)*.9),Rr=172;g.globalAlpha=f;g.drawImage(a.gl[OC],bx-330,by-330,660,660);
       g.lineCap='round';for(let c=0;c<3;c++){const col=[OC,VE,WT][c];for(const[lw,cc,al]of[[10,col,.95],[4.4,WT,1]]){g.globalAlpha=f*al;g.strokeStyle=cc;g.lineWidth=lw;g.beginPath();for(const p of TF)if(p[2]===c){const x=bx+p[0]*Rr*e,y=by+p[1]*Rr*e+u*u*7,e2=1-Math.exp(-3*Math.max(0,u-.16));g.moveTo(bx+p[0]*Rr*e2,by+p[1]*Rr*e2+u*u*6);g.lineTo(x,y+.1)}g.stroke()}}
       // しだれ
       g.strokeStyle='#ffcf6a';for(let k=0;k<2;k++){g.lineWidth=k?1.4:3.2;g.globalAlpha=f*(k?.95:.45);g.beginPath();for(let i=0;i<64;i++){const an=i/64*TAU,l=(1.25+hs(i)*.55)*Rr,P=v=>{const q=1-Math.exp(-2.2*Math.max(0,v));return[bx+Math.cos(an)*l*q,by+Math.sin(an)*l*q+52*v*v]};const A1=P(u),A2=P(u-.22),A3=P(u-.48);g.moveTo(...A3);g.quadraticCurveTo(A2[0],A2[1],A1[0],A1[1])}g.stroke()}
       g.globalAlpha=1}}
    if(wind){g.strokeStyle=`rgba(241,226,194,${Math.abs(wind)/62*.4})`;g.lineWidth=1.8;g.lineCap='round';g.beginPath();for(let i=0;i<11;i++){const x=((hs(i)*560+t*wind*4.5)%560+560)%560-80,y=80+hs(i,2)*(h0-190),l=(40+hs(i,3)*50)*Math.sign(wind);g.moveTo(x,y);g.quadraticCurveTo(x+l*.5,y-7,x+l,y)}g.stroke()}
    if(bolt){const u=bolt.t/.4;for(const[w,c]of[[13,OC],[5,WT]]){g.globalAlpha=1-u;g.strokeStyle=c;g.lineWidth=w;g.lineJoin='miter';g.beginPath();g.moveTo(195+(bolt.x-195)*.4,H*.26);for(let i=1;i<=6;i++)g.lineTo(lerp(195+(bolt.x-195)*.4,bolt.x,Math.min(1,i/3))+(i<6?(i%2?20:-20):0),lerp(H*.26,h0-20,i/6));g.stroke()}g.globalAlpha=1}
    for(const b of B){g.globalAlpha=1-b.a;ball(g,b,t);if(b.wet){g.save();g.translate(b.x,b.y+2);circ(g,0,0,17);fo(g,'#5f8fc8',2.4);g.beginPath();g.moveTo(0,-11);g.bezierCurveTo(11,1,8,10,0,10);g.bezierCurveTo(-8,10,-11,1,0,-11);fo(g,'#cfe6f6',1.8);circ(g,-2.6,3,2);g.fillStyle='#fff';g.fill();g.restore()}if(b.b>=0){g.globalAlpha=.8;g.drawImage(a.gl[WT],b.x-26,b.y-24,52,52)}}g.globalAlpha=1;
    if((rd===4&&(mode==='intro'||mode==='play'||mode==='lose'))||mode==='blow'){const k=mode==='intro'?eOut(mt/1.1):1,u=mode==='blow'?mt/1.6:0;g.save();g.globalAlpha=1-clamp(u*1.2);g.translate(195+u*u*300,H*.185-(1-k)*300-u*u*140);g.rotate(u*2);g.scale(1-u*.5,1-u*.5);oni(g,{t,hp:mode==='blow'?.1:hp,hit:mode==='blow'?1:hit,lx:Math.sin(t)});g.restore()}
    for(const x of X)burst(g,x);
    // あがる 玉
    for(const s of S){const u=eOut(s.t/s.T),x=lerp(s.x0,s.x,u),y=lerp(s.y0,s.y,u),u2=eOut(Math.max(0,s.t-.12)/s.T);g.lineCap='round';g.strokeStyle=OC;g.lineWidth=6;g.beginPath();g.moveTo(lerp(s.x0,s.x,u2),lerp(s.y0,s.y,u2));g.lineTo(x,y);g.stroke();g.strokeStyle=WT;g.lineWidth=2.4;g.stroke();g.drawImage(a.gl[OC],x-24,y-24,48,48)}
    if(mode==='rise'){const y=lerp(H-150,H*.4-760,smooth(mt/2.7));const q=clamp((3-mt)*4);g.globalAlpha=q;for(let i=0;i<34;i++){const yy=y+i*9,sx=195+Math.sin(t*9-i*.42)*(3+i*.35);circ(g,sx,yy,5.4*(1-i/34)+.6);g.fillStyle=i%3?OC:WT;g.fill()}g.drawImage(a.gl[OC],155,y-40,80,80);circ(g,195,y,16);fo(g,VE,2.6);g.globalAlpha=1}
    /* 川 */
    const q=g.createLinearGradient(0,h0,0,H);q.addColorStop(0,'#5d86a0');q.addColorStop(.16,P2);q.addColorStop(.6,P1);q.addColorStop(1,P0);g.fillStyle=q;g.fillRect(-20,h0,430,H-h0+60);
    // うつる 光
    g.lineCap='round';for(const x of X){const u=x.t/1.7;if(u>1)continue;const al=(1-u)*.75;g.strokeStyle=KD[x.k].c;for(let i=0;i<6;i++){const y=h0+9+i*(H-h0)*.13,w=x.R*(.55-i*.05)*(1-Math.exp(-5*x.t));g.globalAlpha=al*(1-i*.13);g.lineWidth=5-i*.4;const o=Math.sin(t*6+i*1.7+x.x)*7;g.beginPath();g.moveTo(x.x-w+o,y);g.lineTo(x.x+w+o,y);g.stroke()}}
    if(mode==='bigb'||mode==='end'){const al=clamp(1-(bang-1)*.12)*.8;g.strokeStyle='#ffd27a';g.lineWidth=3.4;for(let i=0;i<11;i++){g.globalAlpha=al*(.5+.5*Math.sin(t*5+i*2));const y=h0+8+i*(H-h0)*.085,w=110-i*5;g.beginPath();g.moveTo(195-w+Math.sin(t*3+i)*12,y);g.lineTo(195+w+Math.sin(t*3+i*2)*12,y);g.stroke()}}g.globalAlpha=1;
    // 波の すじ
    g.lineWidth=1.8;for(let r=0;r<9;r++){const y=h0+14+r*r*1.9+r*7;g.strokeStyle=r%2?'rgba(241,226,194,.32)':'rgba(11,26,62,.5)';g.beginPath();for(let i=0;i<8;i++){const x=((i*62+r*27+t*(7+r*2)*(r%2?1:-1))%480+480)%480-45,w=16+r*2.4;g.moveTo(x-w,y);g.quadraticCurveTo(x-w*.4,y-3-r*.7,x,y);g.quadraticCurveTo(x+w*.4,y+2+r*.4,x+w,y)}g.stroke()}
    /* 橋と 人 */
    const dy=x=>h0+4-Math.sin(clamp((x+30)/450)*Math.PI)*36;
    g.fillStyle='#0f1c3c';for(let i=0;i<7;i++){const x=12+i*61;g.fillRect(x-4,dy(x)+8,7,h0+34-dy(x));g.fillRect(x-10,dy(x)+22,20,4)}
    const crowd=(n,off,s,j)=>{for(let i=0;i<n;i++){const x=(i+.5)*(400/n)-5+off+hs(i,j)*8,ch=cheer+.12,y=dy(x)-Math.abs(Math.sin(t*(6+hs(i,j)*3)+i*2))*9*ch,up=hs(i,j+3)<cheer*1.15,c=[VE,'#3b6fa8',OC,GR,PK,'#7a5a94'][hs(i,j+7)*6|0];g.save();g.translate(x,y);g.scale(s,s);if(up){g.strokeStyle='#e9c49c';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-6,-15);g.lineTo(-10,-33);g.moveTo(6,-15);g.lineTo(10,-34);g.stroke()}g.beginPath();g.moveTo(-9,4);g.quadraticCurveTo(-10,-18,0,-18);g.quadraticCurveTo(10,-18,9,4);g.closePath();fo(g,c,1.6);if(rain>.4&&hs(i,j+5)<.6){g.beginPath();g.moveTo(-17,-30);g.quadraticCurveTo(0,-52,17,-30);g.closePath();fo(g,[VE,PA,GR][i%3],1.6);g.beginPath();g.moveTo(0,-41);g.lineTo(-6,-30);g.moveTo(0,-41);g.lineTo(6,-30);ol(g,1)}circ(g,0,-23,6.6);fo(g,'#e9c49c',1.4);g.beginPath();g.arc(0,-24.5,6.9,Math.PI*.95,Math.PI*2.05);g.fillStyle=INK;g.fill();ell(g,hs(i,j)*6-3,-32,3.6,2.8);g.fill();g.restore()}};
    crowd(21,8,.86,1);crowd(17,0,1.05,9);
    g.beginPath();for(let x=-10;x<=400;x+=20)g[x<0?'moveTo':'lineTo'](x,dy(x)-6);for(let x=400;x>=-10;x-=20)g.lineTo(x,dy(x)+12);g.closePath();fo(g,'#8a4a2c',2.4);g.strokeStyle='#c9834c';g.lineWidth=2;g.beginPath();for(let x=-10;x<=400;x+=20)g[x<0?'moveTo':'lineTo'](x,dy(x)-1);g.stroke();
    for(let i=0;i<9;i++){const x=i*48+3;rr(g,x-3,dy(x)-17,6,18,2);fo(g,'#a85a34',1.6)}g.strokeStyle=INK;g.lineWidth=5;g.beginPath();for(let x=-10;x<=400;x+=20)g[x<0?'moveTo':'lineTo'](x,dy(x)-14);g.stroke();g.strokeStyle='#a85a34';g.lineWidth=2.6;g.stroke();
    g.fillStyle=`rgba(11,20,54,${.42*(1-L)})`;g.fillRect(-20,h0-46,430,H);
    for(const x of[24,122,268,366])cho(g,x,dy(x)-52,.72,1,t);
    // 小ぶね
    for(const[bx,by,s,d]of[[56,h0+58,.7,1],[338,h0+72,.8,-1]]){g.save();g.translate(bx+Math.sin(t*.5+bx)*9,by+Math.sin(t*1.4+bx)*2);g.scale(s*d,s);g.beginPath();g.moveTo(-52,-6);g.quadraticCurveTo(0,10,58,-16);g.quadraticCurveTo(48,16,0,16);g.quadraticCurveTo(-42,16,-52,-6);fo(g,'#7a4028',2.4);rr(g,-26,-32,44,8,3);fo(g,'#c89a58',2);g.fillStyle='#ffce74';g.fillRect(-20,-24,32,20);g.fillStyle=INK;for(const x of[-21,-5,11])g.fillRect(x,-25,2.4,24);circ(g,-12,-14,4.4);g.fill();circ(g,4,-13,4.4);g.fill();g.restore();cho(g,bx+40*s*d,by-34*s,.55,1,t)}
    /* タヌキの ふね */
    {const by=H-62+Math.sin(t*1.5)*3,big=mode==='fuse'||mode==='rise'||mode==='bigb'||mode==='end',k=big?mode==='fuse'?eOut(mt*1.6):1:0;g.save();g.translate(195,by);g.rotate(Math.sin(t*1.1)*.018);
     g.beginPath();g.moveTo(-158,-22);g.quadraticCurveTo(-60,2,0,2);g.quadraticCurveTo(90,2,172,-34);g.quadraticCurveTo(150,34,60,38);g.lineTo(-80,38);g.quadraticCurveTo(-138,32,-158,-22);
     g.save();g.clip();g.fillStyle='#9c5a34';g.fillRect(-170,-50,350,120);g.fillStyle='#7a4028';g.fillRect(-170,14,350,60);g.restore();ol(g,3);g.strokeStyle='rgba(21,23,46,.5)';g.lineWidth=1.6;for(const y of[8,20]){g.beginPath();g.moveTo(-140,y);g.quadraticCurveTo(0,y+14,150,y-8);g.stroke()}
     // つつ
     if(k>0){g.save();g.translate(0,18*(1-k));g.scale(1,k);rr(g,-34,-92,68,98,6);fo(g,'#a8743c',3);g.save();g.clip();g.fillStyle='rgba(21,23,46,.22)';g.fillRect(12,-94,30,110);g.restore();for(const y of[-80,-46,-12]){rr(g,-38,y,76,10,4);fo(g,PA,2.2);g.strokeStyle='#b08a52';g.lineWidth=1.4;for(let i=0;i<9;i++){g.beginPath();g.moveTo(-32+i*8,y+1);g.lineTo(-28+i*8,y+9);g.stroke()}}text(g,'日本一',0,-61,18,F,INK);if(mode==='fuse'){circ(g,0,-100,31);fo(g,VE,3);g.fillStyle=PA;g.fillRect(-29,-106,58,11);circ(g,0,-100,9);fo(g,OC,2)}g.restore();
       if(mode==='fuse'){const px=u=>[lerp(-86,-36,u),-8-Math.sin(u*Math.PI*1.5)*22];g.strokeStyle=INK;g.lineWidth=5;g.beginPath();for(let i=0;i<=14;i++){const p=px(i/14);g[i?'lineTo':'moveTo'](...p)}g.stroke();g.strokeStyle='#d8b070';g.lineWidth=2.4;g.stroke();if(fuse>0){const p=px(clamp(fuse));g.drawImage(a.gl[OC],p[0]-28,p[1]-28,56,56);g.strokeStyle=WT;g.lineWidth=2.4;g.beginPath();for(let i=0;i<9;i++){const an=rnd(TAU),l=rnd(8,20);g.moveTo(p[0],p[1]);g.lineTo(p[0]+Math.cos(an)*l,p[1]+Math.sin(an)*l)}g.stroke()}}}
     else for(const[i,x]of[[0,-22],[1,0],[2,22]]){rr(g,x-9,-58-(i===1?12:0),18,62+(i===1?12:0),3);fo(g,'#a8743c',2.4);for(const y of[-48,-24]){rr(g,x-10.5,y-(i===1?8:0),21,5,2);fo(g,PA,1.6)}}
     // のこりの 玉
     if(mode==='play'||mode==='intro')for(let i=0;i<shots;i++){const x=-128+i*25;circ(g,x,-20+i*3,11);fo(g,'#e7cf9c',2.2);g.fillStyle=VE;g.fillRect(x-10,-23+i*3,20,6)}
     const tx=big?96:84;g.save();g.translate(tx,-4+(mode==='bigb'||mode==='end'?-Math.abs(Math.sin(t*6))*9:0));g.scale(-1.02,1.02);const hap=mode==='end'||mode==='bigb'||mode==='clear'||mode==='blow'||cheer>.75;tanu(g,{t,arm:hap?-2.5:mode==='fuse'?.6-.2*Math.sin(t*9):-1.5-arm*1.1,arm2:hap?2.4:.35,mouth:hap?1:mou,eye:hap?'sm':mode==='rise'&&mt<.7||mode==='lose'?'x':0,look:mode==='play'?0:.6,up:mode!=='fuse'});g.restore();g.restore()}
    g.restore();
    // 雨（広重ふうの ほそい線）
    if(rain>.03){g.strokeStyle=`rgba(200,214,226,${.34*rain})`;g.lineWidth=1.1;g.beginPath();for(let i=0;i<54;i++){const l=120+hs(i)*150,x=hs(i,2)*470,y=((hs(i,3)*1000+t*1500*(.8+hs(i,4)*.4))%(H+300))-200;g.moveTo(x,y);g.lineTo(x-l*.16,y+l)}g.stroke();g.fillStyle=`rgba(11,20,54,${.16*rain})`;g.fillRect(-20,-20,430,H+40)}
    g.restore();
    if(flash>0){g.fillStyle=`rgba(255,244,214,${eIn(flash)*.96})`;g.fillRect(0,0,390,H)}
    pat(g,a.wood,390,H);
    /* 文字 */
    if(mode==='title'){const u=eBack(mt*1.8);for(let i=0;i<3;i++){const p=(t*.55+i*.8)%2.4;burst(g,{x:[104,206,92][i],y:[H*.2,H*.12,H*.42][i],k:[0,2,1][i],t:p,R:[96,70,72][i],s:i+4+((t*.55+i*.8)/2.4|0)*7})}
      const cw=116,ch=Math.min(486,H*.56),x=390-cw-20;g.save();g.translate(0,-(1-u)*60);rr(g,x+4,30,cw,ch,6);g.fillStyle='rgba(11,20,54,.5)';g.fill();rr(g,x,24,cw,ch,6);fo(g,VE,3.4);rr(g,x+6,30,cw-12,ch-12,4);ol(g,2,PA);const z=(ch-52)/6.15;vtext(g,'ドドーン！',x+cw-31,48+z/2,z*1.04,WT,INK,6);vtext(g,'はなびダヌキ',x+33,44+z/2,z*.94,'#ffd98a',INK,5);g.restore();
      const y=H-258;rr(g,36,y,318,74,5);fo(g,PA,3);rr(g,41,y+5,308,64,3);ol(g,1.2,'#a8743c');lines(g,'さわった 所で 花火が ひらくよ\nまわりの 玉も つぎつぎ ひらく！',195,y+24,17,27,F,INK);if((t*1.5%1)<.7)otext(g,rd?`だい${rd+1}夜から`:'さわって スタート',195,H-22,21,F,WT,INK,6)}
    if(mode==='play'||mode==='intro'||mode==='clear'){g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.moveTo(50,12);g.quadraticCurveTo(215,30,390,10);g.stroke();const k=rd===4?1-hp:clamp(got/nd());for(let i=0;i<10;i++){const x=66+i*33.6;cho(g,x,15+Math.sin((x-50)/340*Math.PI)*8,.86,k*10>i+.001&&k>0,t,'まつりだぞわっしょい'[i])}
      if(mode!=='intro')otext(g,`だい${rd+1}夜`,195,59,17,F,WT,INK,5);
      if(chT<1.1&&chain>1){const z=Math.min(92,34+chain*2.4),kk=1+.35*Math.max(0,1-chT*7);g.save();g.translate(195,h0-88);g.rotate(-.05);g.scale(kk,kk);g.globalAlpha=clamp((1.1-chT)*4);otext(g,''+chain,-10,0,z,F,chain>14?VE:OC,INK,9,'center');const w=(chain>9?z*.62:z*.36);otext(g,'れんさ',w+4,z*.2,19,F,WT,INK,6,'left');g.restore()}}
    if(yT<1.3&&mode==='play'){const k=eBack(yT*5);g.save();g.globalAlpha=clamp((1.3-yT)*4);g.translate(195,h0-152);g.rotate(.03);g.scale(k,k);otext(g,yell,0,0,38,F,WT,VE,9);g.restore()}
    if(mode==='fuse'){const y=H*.44;if(mt>.9){const w=(t*2%1)<.5?1:1.05;g.save();g.translate(195,y);g.scale(w,w);otext(g,fuse>0?'はなさないで！':'おして 火を つけろ！',0,0,29,F,fuse>0?OC:WT,INK,8);g.restore();rr(g,85,y+30,220,16,4);fo(g,P0,2.6);if(fuse>.03){rr(g,88,y+33,214*clamp(fuse),10,3);g.fillStyle=VE;g.fill()}}}
    if(msgT<1.9&&msg&&mode!=='title'&&mode!=='end'&&mode!=='lose'){const k=eBack(msgT*4.5),al=clamp((1.9-msgT)*4);g.save();g.globalAlpha=al;g.translate(195,mode==='fuse'?H*.3:rd===4&&mode!=='clear'?H*.42:H*.29);g.scale(k,k);const n=[...msg].length,z=Math.min(46,330/n);const w=Math.min(362,n*z+44),hh=sub?z+58:z+30;g.fillStyle='rgba(11,20,54,.45)';rr(g,-w/2+4,-hh/2+5,w,hh,5);g.fill();rr(g,-w/2,-hh/2,w,hh,5);fo(g,PA,3);rr(g,-w/2+5,-hh/2+5,w-10,hh-10,3);ol(g,1.4,VE);text(g,msg,0,sub?-12:1,z,F,VE);if(sub)text(g,sub,0,hh/2-23,16,F,INK);g.restore()}
    if(mode==='lose'&&mt>.3){const k=eBack((mt-.3)*2),y=H*.36;g.fillStyle=`rgba(11,20,54,${.45*clamp(mt*2)})`;g.fillRect(0,0,390,H);g.save();g.translate(0,(1-k)*-300);rr(g,30,y+5,334,232,6);g.fillStyle='rgba(11,20,54,.5)';g.fill();rr(g,28,y,334,232,6);fo(g,PA,3.4);rr(g,34,y+6,322,220,4);ol(g,1.6,VE);text(g,'玉ぎれ…',195,y+42,34,F,VE);text(g,rd===4?'もう すこしで はれそう！':`あと ${Math.max(1,nd()-got)}つ さかせたら クリア`,195,y+82,17,F,INK);rb.draw(g,y+106);g.restore()}
    if(mode==='end'&&mt>1.4){const k=eBack((mt-1.4)*1.8),y=H-330;g.save();g.translate(0,(1-k)*360);g.save();g.translate(300,y+8);g.scale(-1.05,1.05);tanu(g,{t,arm:-2.5,arm2:2.4,mouth:1,eye:'sm'});g.restore();rr(g,28,y+5,338,312,6);g.fillStyle='rgba(11,20,54,.5)';g.fill();rr(g,26,y,338,312,6);fo(g,PA,3.4);rr(g,32,y+6,326,300,4);ol(g,1.6,VE);text(g,'日本一の 花火！',195,y+36,28,F,VE);text(g,'さかせた 花火',112,y+74,14,F,INK);text(g,'さいだい れんさ',278,y+74,14,F,INK);text(g,''+sum,112,y+102,32,F,P1);text(g,''+best,278,y+102,32,F,P1);const s=stars();for(let i=0;i<3;i++)cho(g,150+i*45,y+126,1.25,i<s,t,'大日本'[i]);endB.draw(g,y+174);g.restore()}
   }};
};
return def;
};
