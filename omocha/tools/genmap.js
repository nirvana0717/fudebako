// 地図の 案を 作る：node tools/genmap.js <たね> <1本道|2=上から2本|3=とちゅうの あな> <みじかい> <ながい>
const [,,seed,kind,lo,hi]=process.argv.map(Number);let s=seed*7919+13;const r=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};for(let i=0;i<9;i++)r();
const K=(x,y)=>x+','+y;function walk(sx){const c=[[sx,-1]],cells=[[sx,-1]];const used=new Set([K(sx,-1)]);let[x,y]=[sx,-1],dir=[0,1];
 for(let g=0;g<40;g++){const n=1+(r()*5|0)+(cells.length<2?1:0);const st=[];let X=x,Y=y,ok=true;for(let i=0;i<n;i++){X+=dir[0];Y+=dir[1];if(X<0||X>6||Y<0||Y>8){ok=i>=2;X-=dir[0];Y-=dir[1];break}const pr=[X-dir[0],Y-dir[1]];const bad=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>{const k=K(X+a,Y+b);return used.has(k)&&k!==K(...pr)&&!st.some(q=>K(...q)===k)});if(used.has(K(X,Y))||bad){ok=i>=2;X-=dir[0];Y-=dir[1];break}st.push([X,Y])}
  if(!st.length||(!ok&&st.length<2))return null;for(const q of st){used.add(K(...q));cells.push(q)}x=X;y=Y;c.push([x,y]);
  if(x===3&&y>=6&&dir[0]!==0||x===3&&y===8){c.push([3,10]);for(let q=y+1;q<=10;q++){if(used.has(K(3,q)))return null;cells.push([3,q])}return{c,cells}}
  if(dir[0]===0)dir=[r()<.5?1:-1,0];else dir=r()<.86?[0,1]:[0,-1]}return null}
const col=c=>{const o=[c[0]];for(let i=1;i<c.length-1;i++){const[a,b,d]=[o[o.length-1],c[i],c[i+1]];if((a[0]===b[0]&&b[0]===d[0])||(a[1]===b[1]&&b[1]===d[1]))continue;o.push(b)}o.push(c[c.length-1]);return o};
for(let t=0;t<200000;t++){const m=walk(r()*7|0);if(!m||m.cells.length<lo||m.cells.length>hi)continue;const P=[col(m.c)];let all=new Set(m.cells.map(q=>K(...q)));
 if(kind>1){let ok=false;for(let k=0;k<60&&!ok;k++){const sx=r()*7|0,sy=kind===2?-1:2+(r()*4|0);if(all.has(K(sx,sy))||kind===2&&Math.abs(sx-m.c[0][0])<3)continue;const cs=[[sx,sy]];let[x,y]=[sx,sy],hit=-1,d=[0,1],B=[[sx,sy]],steps=0;while(steps++<16){x+=d[0];y+=d[1];if(x<0||x>6||y>8)break;const i=m.cells.findIndex(q=>q[0]===x&&q[1]===y);if(i>=0){hit=i;break}B.push([x,y]);if(r()<.3&&steps>1){d=d[0]?[0,1]:[x<3?1:-1,0];cs.push([x,y])}}
   if(hit<0||hit>m.cells.length-6||B.length<3)continue;const near=B.slice(0,-1).some(([a,b])=>[[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>all.has(K(a+u,b+v))));if(near)continue;cs.push(m.cells[hit]);const rest=m.c.filter((q,i)=>m.cells.findIndex(z=>K(...z)===K(...q))>hit);let c2=[...cs,...rest];P.push(col(c2));B.forEach(q=>all.add(K(...q)));ok=true}if(!ok)continue}
 const L=[];for(let y=0;y<10;y++)for(let x=0;x<7;x++){if(all.has(K(x,y)))continue;let n=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(all.has(K(x+a,y+b)))n+=a&&b?.6:1;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>all.has(K(x+a,y+b))))L.push([n+r()*1.6,x,y])}
 L.sort((a,b)=>b[0]-a[0]);const pads=new Set(L.slice(0,15).map(q=>K(q[1],q[2])));if(pads.size<12)continue;
 const M=[];for(let y=0;y<10;y++){let q='';for(let x=0;x<7;x++)q+=all.has(K(x,y))?'#':pads.has(K(x,y))?'o':'.';M.push(q)}
 console.log(JSON.stringify({p:P,m:M}));break}
