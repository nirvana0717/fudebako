// 場面（bamen.js）を ならべて、Blender に わたす データを 出す。 node dasu.js 出す先 場面 [コマ数 びょう]
'use strict';
const fs=require('fs'),K=require('./katachi.js'),T=K.THREE;
const [out,name,fr='1',sec='3',t0='0']=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const B=require('./bamen.js');const N=+fr,frames=[],meshes={},order=[];let P=[];
const mesh=(id,f)=>{if(!meshes[id]){const g=f();meshes[id]=g;order.push(id)}return id};
const kami=[];let cam=null,fumi=[];
for(let i=0;i<N;i++){const t=+t0+i/N*+sec,o=[];const R=B[name]({t,sec:+sec,mesh,put:(id,m)=>o.push([id,m.elements.map(v=>+v.toFixed(5))])});frames.push({o,cam:R.cam,li:R.li||{}});
  const C=new T.PerspectiveCamera(R.cam.fov,402/874,.1,300);C.position.set(...R.cam.p);C.lookAt(...R.cam.l);C.updateMatrixWorld();C.updateProjectionMatrix();
  fumi.push([...(R.say||[]),...(R.num||[]).map(([p,tx])=>({p,tx,num:1}))].map(s=>{const v=new T.Vector3(...s.p).project(C);return Object.assign({},s,{x:(v.x+1)/2*402,y:(1-v.y)/2*874})}));}
const bufs=[],idx={};let off=0;for(const id of order){const g=meshes[id],e={};for(const[k,a]of[['p',g.attributes.position.array],['n',g.attributes.normal.array],['c',g.attributes.color.array],['m',g.attributes.aM.array],['i',new Uint32Array(g.index.array)]]){const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);e[k]=[off,a.length];bufs.push(b);off+=b.length}idx[id]=e}
fs.writeFileSync(out+'/mesh.bin',Buffer.concat(bufs));fs.writeFileSync(out+'/scene.json',JSON.stringify({idx,frames}));fs.writeFileSync(out+'/fumi.json',JSON.stringify(fumi));console.log(name,'かたち',order.length,'もの',frames[0].o.length,'MB',(off/1e6).toFixed(1));
