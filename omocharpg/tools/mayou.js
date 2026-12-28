// どの国でも、立てる場所から 出口・ボス前まで もどれるか（とじこめ さがし）
const H=require('./h.js');const h=H({k:1,w:402,h:874});
for(const k of ['machi','daidokoro','ofuro','niwa','hon','yane'])for(const op of [0,1]){console.log(k,op,h.ev(`(()=>{S.fl.start=1;S.fr=[];S.fl['aki_${k}']=${op};S.fl['sen_${k}']=${op};const m=MAPS['${k}'];enter('${k}',m.start[0]*2+1,m.start[1]*2-1,PI);const G=.5,K=(i,j)=>i*1000+j;
const E=[];for(let i=0;i<m.W*4;i++)for(let j=0;j<m.H*4;j++)if(!blocked(i*G,j*G,.42))E.push([i,j]);
const go=(s)=>{const p=new Set([K(...s)]),q=[s];for(let h=0;h<q.length;h++){const[i,j]=q[h];for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=K(i+a,j+b);if(p.has(n)||blocked((i+a)*G,(j+b)*G,.42))continue;p.add(n);q.push([i+a,j+b])}for(const o of W3.ents)if(o.k==='pad'&&Math.hypot(o.x-i*G,o.z-j*G)<.7){const t=W3.ents.find(q=>q.e.id===o.e.to),n=K(Math.round(t.x/G),Math.round(t.z/G));if(!p.has(n)){p.add(n);q.push([Math.round(t.x/G),Math.round(t.z/G)])}}}return p};
const p=go([Math.round(W3.px/G),Math.round(W3.pz/G)]);const bad=W3.ents.filter(o=>o.k!=='pad'&&!E.some(([i,j])=>p.has(K(i,j))&&Math.hypot(i*G-o.x,j*G-o.z)<(o.r||0)+1.4)).map(o=>o.e.id);return '行ける '+p.size+'/'+E.length+' とどかない: '+bad.join(',')})()`))}
