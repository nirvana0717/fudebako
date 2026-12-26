// 入り口の 絵 pics.webp を 作る：タイトル画面から 主人公を 切りぬいて 5×4こ ならべる（1こ 264×356）
const h=require('./h'),N=require('@napi-rs/canvas'),fs=require('fs');
// [左, 上, はば]（画面の はばを 280 と した 時）
const C=[[82,200,110],[70,205,185],[42,222,218],[108,30,130],[88,180,120],[30,165,220],[14,168,200],[58,228,150],[62,232,160],[45,170,190],[10,190,190],[38,140,200],[52,160,175],[40,140,165],[73,270,130],null,[40,170,200],[65,160,190],[52,160,170],[5,215,165]];
(async()=>{const S=[1206,2622],b=h.boot([402,874,3],{gl:S,noPre:1});b.ev('Math.min=(o=>(...a)=>a.length===2&&a[0]===3&&a[1]===2?3:o(...a))(Math.min)');await b.run(3);
 const out=N.createCanvas(264*5,356*4),g=out.getContext('2d');
 for(let i=0;i<20;i++){await b.open(i);b.ev('resize()');b.fast(45);
  let c=C[i];if(i===15){ // タヌキが よろこぶ 所（1回目の 花火の あと）
   c=[118,418,138];b.tap(200,500);const d=b.g.dbg;let w=0,n=0,was=0;while(n++<3000&&!(was&&d.mode!=='play')){w-=1/30;if(d.mode==='play'){was=1;if(w<0&&d.cool<=0&&d.B.length){b.tap(d.B[0].x,d.B[0].y,1);w=1.5}}b.fast(1)}b.fast(20)}
  b.step(2);b.shot('hi'+i);const m=await N.loadImage('/tmp/s/hi'+i+'.png'),k=m.width/280;g.drawImage(m,c[0]*k,c[1]*k,c[2]*k,c[2]*k*356/264,(i%5)*264,(i/5|0)*356,264,356)}
 fs.writeFileSync(__dirname+'/../pics.webp',out.toBuffer('image/webp',82));fs.writeFileSync('/tmp/s/pics.png',out.toBuffer('image/png'))})();
