// 指の 確かめ：タップで話す・なぞって歩く・2本の 指で 大きさ。 xvfb-run -a node tools/yubi.js
const H=require('./h.js');const h=H({k:1,w:402,h:874}),ev=h.ev;let ok=0,ng=0;const T=(n,c)=>{c?ok++:ng++;console.log(c?'○':'×だめ',n)};
const st=(n=1,s=1/60)=>{for(let i=0;i<n;i++)ev(`koma(${s})`)},m=()=>ev('mode');
ev(`S.fl.start=1;S.fl.w1=1;S.fr=['ken','tate','yumi'];S.hp=maxHp();ov=null;fd=null;enter('daidokoro',17,47,PI);mode='map';0`);st(60);
const D=(x,y,i=1)=>ev(`down(${x},${y},${i})`),M=(x,y,i=1)=>ev(`move(${x},${y},${i})`),U=(i=1)=>ev(`up(${i})`);
// なにも ない 所
const p0=ev('[W3.px,W3.pz]+""');D(200,600);st(4);U();st(10);T('何もない所のタップで動かない',ev('[W3.px,W3.pz]+""')===p0&&m()==='map');
// 近くの 立てふだ
ev(`{const o=W3.ents.find(o=>o.e.id==='kan1');W3.px=o.x;W3.pz=o.z+1.3;W3.ry=PI;W3.safe=99;step0()};0`);st(30);
D(60,300);st(4);U();st(2);T('どこでもタップで読む',m()==='talk');
for(let i=0;i<12&&m()==='talk';i++){st(12);D(330,200,2);st(3);U(2)}T('どこでもタップで話が進んで終わる',m()==='map');
D(330,200,3);st(3);U(3);st(5);T('終わりの連打で始めなおさない',m()==='map');st(45);D(330,200,3);st(3);U(3);st(2);T('少し待てば、また話せる',m()==='talk');
while(m()==='talk'){st(20);D(330,200);st(2);U()}st(60);
// 短い なぞり
ev(`W3.px=17;W3.pz=44;W3.safe=99;step0();0`);st(5);let a=ev('W3.px');D(200,600);for(let i=1;i<=6;i++){M(200+i*4,600);st(1)}U();st(5);T('短いなぞりは歩く（話さない）',m()==='map'&&ev('W3.px')>a);
ev(`{const o=W3.ents.find(o=>o.e.id==='kan1');W3.px=o.x+1.25;W3.pz=o.z+.2;W3.ry=-PI/2;step0()};0`);st(5);D(200,600);M(204,604);st(3);M(205,602);U();st(2);T('6ドットのゆれはタップ',m()==='talk');while(m()==='talk'){st(20);D(330,200);st(2);U()}st(60);
D(200,600);st(40);U();st(3);T('長おしは話さない',m()==='map');
// 2本指
const v0=ev('vw()');a=ev('[W3.px,W3.pz]+""');D(150,500,1);st(2);D(250,500,2);for(let i=1;i<=20;i++){M(150+i*2,500,1);M(250-i*2,500,2);st(1)}T('つまむと引きになる '+v0+'→'+ev('vw()').toFixed(1),ev('vw()')>v0);U(1);M(300,700,2);st(10);U(2);st(20);T('つまんでも歩かない・話さない',ev('[W3.px,W3.pz]+""')===a&&m()==='map');
D(180,500,1);st(1);D(220,500,2);for(let i=1;i<=40;i++){M(180-i*4,500,1);M(220+i*4,500,2);st(1)}U(2);U(1);T('広げると大きくなる '+ev('vw()').toFixed(1),ev('vw()')<v0);T('大きさがのこる',JSON.parse(h.ls['omocha-rpg-trial1']).vw===ev('S.vw'));
// 歩いて いる ときの 2本目
D(200,600,1);M(200,640,1);st(40);const v1=ev('vw()');D(300,300,2);M(320,300,2);st(5);T('歩いている間の2本目で大きさが変わらない',ev('vw()')===v1&&ev('stick.on'));U(2);U(1);
// メニュー
st(30);D(377,30);st(3);U();T('メニューボタン',m()==='menu');
console.log('○',ok,'×',ng);
