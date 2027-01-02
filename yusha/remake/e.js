'use strict';
const D=require('./dai.js'),fs=require('fs');const[name,out,k='3',ss='2']=process.argv.slice(2);
const d=D.boot(+k,+ss);if(process.env.MM)d.c.__m=1;const info=d.ev(`BASHO.${name}()`);let C=D.read(d);C=D.ato(C,+k,info.ato||{});
if(!process.env.NOUI){const q=C.getContext('2d');q.save();q.scale(+k,+k);require('./gamen.js').draw(name,q,info,+k);q.restore()}
fs.writeFileSync(out,C.toBuffer('image/png'));console.log(name,C.width,C.height,d.ev('R.info.render.triangles+" さんかく, "+R.info.render.calls+" 回"'));process.exit(0);
