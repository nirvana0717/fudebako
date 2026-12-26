const h=require('./h');(async()=>{for(const sz of [[402,874],[402,700]]){let t0=Date.now();const b=h.boot(sz,{gl:sz});b.step(1);console.log('boot',Date.now()-t0);b.step(40);t0=Date.now();b.step(30);console.log('menu ms',(Date.now()-t0)/30);b.shot('menu'+sz[1]);
if(sz[1]===874){for(let i=0;i<5;i++){t0=Date.now();b.open(i);console.log('open',i,Date.now()-t0)}b.open(3);b.step(1);console.log('calls',b.ev('stage.r.info.render.calls'),b.ev('stage.r.info.render.triangles'));
// ×で もどる・フェード・えらぶ
b.step(3);b.down(26,26);b.up(26,26);b.step(30);console.log('back',b.ev('curDef===null'));b.tap(100,200);b.step(30);console.log('sel',b.ev('curDef&&curDef.id'));console.log('mem',b.ev('stage.r.info.memory.geometries'),b.ev('stage.r.info.memory.textures'));for(let i=0;i<4;i++){b.open(0);b.step(2);b.open(3);b.step(2);b.open(2)}console.log('mem',b.ev('stage.r.info.memory.geometries'),b.ev('stage.r.info.memory.textures'),b.w.errs)}}
await h.sheet(['menu874','menu700'],'menus',2,430)})();
