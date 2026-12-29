// おにわの 池：はっぱを のりついで わたる（ためし用）。api={ev,go(dx,dz),wait(),settle(),map()}、ord＝のる 順番、(tx,tz)＝行き先
module.exports=(A,ord,tx,tz,mx=1600)=>{let k=0,hit=0;while(k++<mx){if(!A.map()){hit++;A.settle();continue}
 const q=JSON.parse(A.ev(`(()=>{const F=hsL(),t=W3.hs?W3.hs.t:0;return JSON.stringify([W3.px,W3.pz,cellAt(M,W3.px,W3.pz)==='u'?0:1,...F.map(f=>f(t)).flat()])})()`)),[x,z,land]=q,Q=[];for(let i=3;i<q.length;i+=2)Q.push([q[i],q[i+1]]);if(land&&Math.abs(x-tx)<2.1&&Math.abs(z-tz)<1.6)return[1,hit,k];
 let on=-1,b=1.6;ord.forEach(i=>{const d=Math.hypot(Q[i][0]-x,Q[i][1]-z);if(d<b){b=d;on=i}});const D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let g;
 if(land){if(Math.abs(tz-z)<1.9&&Math.abs(tx-x)<3||Math.sign(tz-42)===Math.sign(z-42)&&Math.abs(z-42)>4)g=[tx,tz];else{const p=Q[ord[0]];g=D(p,[x,z])<2.25?p:[Math.max(3.5,Math.min(32,p[0])),z>42?46.3:37.7]}}
 else if(on<0)g=Q[ord[0]];else{const i=ord.indexOf(on),n=ord[i+1],p=Q[on];if(n===undefined){const e=[Math.max(tx-1.6,Math.min(tx+1.6,p[0])),tz<38?37.6:tz>46?46.4:Math.max(tz-1.6,Math.min(tz+1.6,p[1]))];if(tz<38||tz>46)e[0]=p[0];g=D(p,e)<(tz<38||tz>46?2.7:1.9)?[e[0],e[1]]:p;if(D([x,z],e)<.5)g=[tx,tz]}else g=D(Q[n],p)<2.7?Q[n]:p}
 const dx=g[0]-x,dz=g[1]-z,l=Math.hypot(dx,dz);if(l>.15)A.go(dx/l,dz/l);else A.wait()}return[0,hit,k]};
