// 4まいを 1まいに ならべる。 node narabe.js 出す先 絵1 絵2 絵3 絵4
const{loadImage,createCanvas}=require('./kaku.js'),fs=require('fs');const[,,out,...L]=process.argv,N=['1 ぼうけん','2 たたかい','3 出会い','4 おもちゃばこの 町'],C=['#ff8f7a','#9b6ee6','#5ab0f0','#5fc070'];
(async()=>{const w=560,h=Math.round(w*874/402),m=44,t=92,c=createCanvas(w*2+m*3,(h+t)*2+m*2),g=c.getContext('2d');g.fillStyle='#fff4d9';g.fillRect(0,0,c.width,c.height);
 for(let i=0;i<4;i++){const x=m+(i%2)*(w+m),y=m*.6+(i>>1)*(h+t+m*.4),im=await loadImage(L[i]);g.font='38px Pop';const q=g.measureText(N[i]).width+56;g.fillStyle=C[i];g.beginPath();g.roundRect(x+(w-q)/2,y+6,q,64,32);g.fill();g.fillStyle='#fff';g.textAlign='center';g.fillText(N[i],x+w/2,y+52);
  g.save();g.shadowColor='rgba(90,50,10,.35)';g.shadowBlur=22;g.shadowOffsetY=8;g.beginPath();g.roundRect(x,y+t-8,w,h,58);g.fillStyle='#000';g.fill();g.restore();g.save();g.beginPath();g.roundRect(x,y+t-8,w,h,58);g.clip();g.drawImage(im,x,y+t-8,w,h);g.restore()}
 fs.writeFileSync(out,c.toBuffer('image/jpeg',92))})();
