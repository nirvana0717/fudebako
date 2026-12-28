// 指の 確かめ：タップで話す・なぞって歩く・2本の 指で 大きさ。 xvfb-run -a node tools/yubi.js
const H=require('./h.js');const h=H({k:1,w:402,h:874}),ev=h.ev;let ok=0,ng=0;const T=(n,c)=>{c?ok++:ng++;console.log(c?'○':'×だめ',n)};
const st=(n=1,s=1/60)=>{for(let i=0;i<n;i++)ev(`koma(${s})`)},m=()=>ev('mode');
ev(`S.fl.start=1;S.fl.w1=1;fl.m_k1a=2;S.fr=['ken','tate','yumi'];S.hp=maxHp();ov=null;fd=null;enter('daidokoro',17,79,PI);mode='map';0`);st(60);
const D=(x,y,i=1)=>ev(`down(${x},${y},${i})`),M=(x,y,i=1)=>ev(`move(${x},${y},${i})`),U=(i=1)=>ev(`up(${i})`);
// なにも ない 所
const p0=ev('[W3.px,W3.pz]+""');D(200,600);st(4);U();st(10);T('何もない所のタップでノートが開く',m()==='menu'&&ev('[W3.px,W3.pz]+""')===p0);D(200,500,2);st(2);U(2);T('開いた すぐの 2回目の タップは きかない',m()==='menu'&&!ev('ov.fr'));st(15);D(369,40,2);st(2);U(2);T('右上の ×で とじる',m()==='map');D(369,300,2);st(3);U(2);st(3);T('とじた すぐの 連打で 開きなおさない',m()==='map');st(60);
// 近くの 立てふだ
ev(`{const o=W3.ents.find(o=>o.e.id==='kan1');W3.px=o.x;W3.pz=o.z+1.3;W3.ry=PI;W3.safe=99;step0()};0`);st(30);
D(60,300);st(4);U();st(2);T('どこでもタップで読む',m()==='talk');
for(let i=0;i<12&&m()==='talk';i++){st(12);D(330,200,2);st(3);U(2)}T('どこでもタップで話が進んで終わる',m()==='map');
D(330,200,3);st(3);U(3);st(5);T('終わりの連打で始めなおさない',m()==='map');st(45);D(330,200,3);st(3);U(3);st(2);T('少し待てば、また話せる',m()==='talk');
while(m()==='talk'){st(20);D(330,200);st(2);U()}st(60);
// 短い なぞり
ev(`W3.px=17;W3.pz=79;W3.safe=99;step0();0`);st(5);let a=ev('W3.px');D(200,600);for(let i=1;i<=6;i++){M(200+i*4,600);st(1)}U();st(5);T('短いなぞりは歩く（話さない）',m()==='map'&&ev('W3.px')>a);
ev(`{const o=W3.ents.find(o=>o.e.id==='kan1');W3.px=o.x+1.25;W3.pz=o.z+.2;W3.ry=-PI/2;step0()};0`);st(5);D(200,600);M(204,604);st(3);M(205,602);U();st(2);T('6ドットのゆれはタップ',m()==='talk');while(m()==='talk'){st(20);D(330,200);st(2);U()}st(60);
D(200,600);st(40);U();st(3);T('長おしは話さない',m()==='map');
// 2本指
const v0=ev('vw()');a=ev('[W3.px,W3.pz]+""');D(150,500,1);st(2);D(250,500,2);for(let i=1;i<=20;i++){M(150+i*2,500,1);M(250-i*2,500,2);st(1)}T('つまむと引きになる '+v0+'→'+ev('vw()').toFixed(1),ev('vw()')>v0);U(1);M(300,700,2);st(10);U(2);st(20);T('つまんでも歩かない・話さない',ev('[W3.px,W3.pz]+""')===a&&m()==='map');
D(180,500,1);st(1);D(220,500,2);for(let i=1;i<=40;i++){M(180-i*4,500,1);M(220+i*4,500,2);st(1)}U(2);U(1);T('広げると大きくなる '+ev('vw()').toFixed(1),ev('vw()')<v0);T('大きさがのこる',JSON.parse(h.ls['omocha-rpg-trial1']).vw===ev('S.vw'));
// 歩いて いる ときの 2本目
D(200,600,1);M(200,640,1);st(40);const v1=ev('vw()');D(300,300,2);M(320,300,2);st(5);T('歩いている間の2本目で大きさが変わらない',ev('vw()')===v1&&ev('stick.on'));U(2);U(1);
// からタップで まちがって 開かない
const home=()=>{ev(`if(mode==='menu'){ov=null;mode='map'};W3.px=17;W3.pz=79;W3.safe=99;step0();0`);st(90)};
home();D(200,600);for(let i=1;i<=20;i++){M(200,600+i*4);st(1)}U();st(3);D(210,600);st(3);U();st(3);T('歩いて はなした すぐの ちょんは 開かない',m()==='map');st(60);D(210,600);st(3);U();st(3);T('止まって 少し 待てば 開く',m()==='menu');
home();D(150,500,1);st(1);D(250,500,2);for(let i=1;i<=9;i++){M(150+i*2,500,1);M(250-i*2,500,2);st(1)}U(2);st(1);U(1);st(4);T('つまんで はなしても 開かない',m()==='map');D(200,500);st(2);U();st(3);T('つまんだ すぐの ちょんも 開かない',m()==='map');
home();D(150,500,1);st(1);D(250,500,2);st(2);U(1);U(2);st(3);T('2本で ちょんは 開かない',m()==='map');
home();D(200,600);st(2);for(let i=1;i<=5;i++){M(200+i*3,600);st(1)}U();st(3);T('少し なぞった だけでは 開かない',m()==='map');
home();D(200,600);st(40);U();st(3);T('長おしでは 開かない',m()==='map');
home();ev(`up(1,1);down(200,600,1);up(1,1);0`);st(3);T('とちゅうで 取り消された 指では 開かない',m()==='map');
home();ev(`talk('ためし',['ひとこと。'],null,()=>{mode='map'});0`);for(let i=0;i<40;i++){D(200+i%3,500);st(2);U();st(5)}T('話の 終わりの 連打で 開かない',m()==='map');st(80);D(200,500);st(2);U();st(2);T('そのあと 待てば 開く',m()==='menu');
home();ev(`S.lv=30;S.hp=maxHp();W3.safe=0;encount({e:{id:'yubi',g:['nezu'],t:1},k:'en',r:1,x:0,z:0},0);0`);let op=0,seen=0,af=0;for(let i=0;i<700;i++){D(200+i%5,520);st(2);U();st(5);if(m()==='battle')seen=1;if(seen&&m()==='result')ev('ov.t>1&&HIT.main&&front();0');if(m()==='menu')op=1;if(seen&&m()==='map'&&++af>30)break}T('戦いの あとの 連打で 開かない',seen&&!op&&m()==='map');
home();ev(`S.fl.w1=9;S.fr=['ken','rappa','tate','yumi'];S.lv=5;S.hp=maxHp();encount({e:{id:'yubi2',g:['nezu','nezu'],t:5},k:'en',r:1,x:0,z:0},0);0`);st(170);ev('for(const e of B.en){e.hp*=50;e.mx*=50}B.ug=null;B.ugT=0;B.foc=null;0');for(let i=0;i<60&&!ev('!!B.ug');i++)st();st(12);{const q=JSON.parse(ev(`(()=>{const e=B.en.find(e=>!e.dead&&!e.mini);e.x=0;e.z=-1.4;B.tap=0;return JSON.stringify(W3.scr(e.x,.6,e.z))})()`));T('真ん中の お知らせが 出ている',ev('!!B.an&&B.an.t<B.an.C'));const c0=ev('B.t9');D(q[0],q[1]);U();T('お知らせの 上からでも てきに さわれる '+q.map(v=>v|0),ev('B.t9')>c0&&ev('!!B.foc'));st(70);T('お知らせは 上に うつる',ev('!B.ug||!!B.an&&B.an.t>B.an.C+.2'))}ev(`mode='map';backMap();ov=null;0`);st(5);
home();D(330,20);st(3);U();T('ボタンの 角の ほうでも 開く',m()==='menu');st(30);D(70,h.H-40);st(3);U();T('下の もどるで とじる',m()==='map');home();
// メニュー
st(60);D(377,30);st(3);U();T('メニューボタン',m()==='menu');
console.log('○',ok,'×',ng);
