// テスト用の 絵の 土台：ブラウザ（Safari）なら 投げる まちがいを、画面なしでも 投げる。半径マイナス、数でない グラデーション、大きさ 0の 絵、へんな 色
module.exports=(createCanvas)=>{const p=Object.getPrototypeOf(createCanvas(4,4).getContext('2d')),R={E:[]};if(p.__kibi)return p.__kibi;p.__kibi=R;const bad=m=>{const e=new Error('絵 '+m);if(R.E.length<200)R.E.push(m+' '+String(e.stack).split('\n').filter(l=>/\.js:/.test(l)&&!/ebann/.test(l)).slice(0,3).map(l=>(l.match(/([\w-]+\.js:\d+:\d+)/)||[])[1]).join('<'));throw e};
 const pre=(k,f)=>{const o=p[k];if(typeof o!=='function')throw Error('ebann '+k);p[k]=function(...a){f(a);return o.apply(this,a)}};const fin=(k,a)=>{for(const v of a)if(!Number.isFinite(+v))bad(k+' 数でない '+a.join())};
 pre('arc',a=>{if(a[2]<0)bad('arc 半径 '+a[2])});pre('ellipse',a=>{if(a[2]<0||a[3]<0)bad('ellipse 半径 '+a[2]+','+a[3])});pre('arcTo',a=>{if(a[4]<0)bad('arcTo 半径 '+a[4])});
 pre('createLinearGradient',a=>fin('グラデーション',a.slice(0,4)));pre('createRadialGradient',a=>{fin('グラデーション',a.slice(0,6));if(a[2]<0||a[5]<0)bad('グラデーション 半径 '+a.join())});
 pre('drawImage',a=>{const i=a[0];if(!i||!(typeof i==='object')||i.width===undefined)bad('drawImage 絵が ない '+i);if(!(i.width>0&&i.height>0))bad('drawImage 大きさ 0')});pre('getImageData',a=>{fin('getImageData',a);if(!(a[2]|0)||!(a[3]|0))bad('getImageData 0')});
 const cg=['createLinearGradient','createRadialGradient'];for(const k of cg){const o=p[k];p[k]=function(...a){const G=o.apply(this,a),s=G.addColorStop.bind(G);G.addColorStop=(q,c)=>{if(!(q>=0&&q<=1))bad('addColorStop '+q);if(typeof c!=='string'||/undefined|NaN/.test(c))bad('色 '+c);return s(q,c)};return G}}
 return R};
