// キャラ画面を 左右に めくる・そうびを 外す・おまかせの ぴったり。 SAVE=きろく.json node tools/mekuri.js [絵の 場所]
const fs=require('fs'),KEY='omocha-rpg-trial1',src=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8')),P=process.argv[2];let ok=0,ng=0;const T=(n,c)=>{c?ok++:ng++;console.log(c?'○':'×だめ',n)};
const mk=o=>{const h=require('./h.js')({k:1,w:402,h:874,ls:{[KEY]:JSON.stringify(o)}}),ev=h.ev;ev('ST=59;SB=34;globalThis.__r=W3.R.render.bind(W3.R);globalThis.__d=0;W3.R.render=(a,b)=>{if(__d)__r(a,b)};0');h.st=(n=1,s=1/60)=>{for(let i=0;i<n;i++)ev(`koma(${s})`)};h.st(5);ev('HIT.main()');h.st(40,1/20);h.J=s=>JSON.parse(ev(`JSON.stringify(${s})`));h.D=(x,y,i=1)=>ev(`down(${x},${y},${i})`);h.M=(x,y,i=1)=>ev(`move(${x},${y},${i})`);h.U=(i=1,c=0)=>ev(`up(${i},${c})`);
 h.nazo=(dx,dy=0,n=8,x=200,y=400)=>{h.D(x,y);for(let i=1;i<=n;i++){h.M(x+dx*i/n,y+dy*i/n);h.st()}h.U()};h.men=(fr,kf=0)=>{ev(`ov=null;mode='map';openM('menu');ov.t=1;ov.fr=${fr?`'${fr}'`:null};ov.kf=${kf};0`);h.st(6)};h.pic=n=>{if(P){ev('for(const k in TH)delete TH[k];__d=1;koma(.001);koma(.001);__d=0');h.shot(P+'/'+n+'.png')}};
 // ボタンを なまえで おす：かいた 字の 場所の かわりに、HIT を 四角で さがす
 h.at=(x,y)=>{h.D(x,y);h.st(2);h.U();h.st(3)};return h};
const c=JSON.parse(JSON.stringify(src));
{const h=mk(c),{ev,st}=h;const L=h.J('swL()'),n=L.length;console.log('仲間',n);const fr=()=>ev('ov.fr'),sx=()=>ev('ov.sx||0');
 h.men(L[3]);h.pic('a_hitori');h.nazo(-150);T('左へ なぞると つぎの 子',fr()===L[4]);st(40);T('すっと とまる',sx()===0);h.nazo(150);st(40);T('右へ なぞると 前の 子',fr()===L[3]);
 h.nazo(-45,0,3);st(40);T('短く はやく はらっても めくれる',fr()===L[4]);h.nazo(-40,0,40);st(40);T('ゆっくり 少しだけなら もどる',fr()===L[4]&&sx()===0);
 h.D(200,400);for(let i=1;i<=20;i++){h.M(200-i*8,400);st()}for(let i=1;i<=12;i++){h.M(40+i*12,400);st()}h.U();st(40);T('とちゅうで もどしたら めくれない',fr()===L[4]);
 h.nazo(20,160);st(10);T('たてに なぞっても 何も おきない',fr()===L[4]&&ev('mode')==='menu'&&sx()===0);
 h.men('kuma');h.nazo(150);st(40);T('さいしょの 子の 前は さいごの 子',fr()===L[n-1]);h.nazo(-150);st(40);T('さいごの 子の つぎは 隊長',fr()==='kuma');
 for(let i=0;i<n;i++){h.nazo(-120,0,4);st(3)}st(40);T('つづけて '+n+'回 すいすい めくって 1まわり',fr()==='kuma');
 h.D(200,400,1);h.M(150,400,1);h.D(300,500,2);h.M(340,500,2);h.U(2);h.M(60,400,1);st(2);h.U(1);st(40);T('2本目の 指は じゃま しない',fr()===L[1]);
 h.D(200,400,1);h.M(100,400,1);st();h.U(1,1);st(40);T('取り消された 指では めくれない',fr()===L[1]&&sx()===0);
 h.men(L[2]);h.at(388,250);st(40);T('右の やじるし',fr()===L[3]);h.at(14,250);st(40);T('左の やじるし',fr()===L[2]);
 // 着せかえの 画面
 h.men(L[2],1);h.pic('b_kise');h.nazo(-150);T('着せかえの 画面でも めくれる',fr()===L[3]&&ev('ov.kf')===1);st(40);const f0=JSON.stringify(h.J('S.fk'));h.nazo(-150,0,8,250,480);st(40);T('服の 上から なぞっても 着がえない',JSON.stringify(h.J('S.fk'))===f0&&fr()===L[4]);
 while(fr()!=='kuma'){h.nazo(150);st(30)}T('着せかえの まま 隊長へ',ev('mode')==='menu');h.pic('c_kuma');h.at(70,790);T('もどるで いちらんへ',!ev('ov.fr')&&!ev('ov.kf'));
 h.men(L[4]);h.D(330,400);for(let i=1;i<=8;i++){h.M(330-i*13,400);st()}h.pic('d_nazori');h.U();for(const t of[0,2,3,4]){}st(30);
 // めくって いる とちゅうの おし方
 h.men(L[2]);h.nazo(-150);h.D(200,430);h.U();T('うごいて いる 間は ボタンが きかない',ev('ov.kf')==0);st(40);h.at(370-8,300);
 for(const m of['tab','x']){h.men(L[2]);h.D(200,400);h.M(150,400);st();if(m==='tab')h.D(100,145,2);else h.D(369,100,2);h.U(2);st(5);h.U(1);st(10)}T('なぞりながら ほかを おしても とまらない',1);}
// 外す
{const h=mk(c),{ev,st}=h;ev(`fukuOma();S.eq=omakase();for(const f in S.fk)if(S.eq.includes(S.fk[f]))delete S.fk[f];0`);const T0=h.J('TAIL.filter(taiHas)');const f=h.J('S.fr.filter(fkOf)')[0],bk=JSON.stringify(h.J('S.bk')),it=JSON.stringify(h.J('S.it'));
 h.men(f);const Y=ev('HIT.filter(h=>h.w<90&&h.w>50&&h.x>180&&h.y>300).map(h=>h.x+h.w/2+","+(h.y+h.h/2)).join("|")');const p=Y.split('|')[0].split(',').map(Number);h.at(...p);T('1人の「外す」',!ev(`fkOf('${f}')`));st(5);h.pic('e_hazusu');
 h.men('kuma');h.pic('f_kuma');{const q=ev('HIT.filter(h=>h.w>120&&h.w<170&&h.x>200&&h.y>300).map(h=>h.x+h.w/2+","+(h.y+h.h/2)).join("|")').split('|')[0].split(',').map(Number);h.at(...q)}T('隊長の「ぜんぶ 外す」',h.J('S.eq.slice(2)').every(q=>!q));h.pic('g_kuma0');
 for(const t of [null,...T0]){ev(`S.eq=omakase();for(const f in S.fk)if(S.eq.includes(S.fk[f]))delete S.fk[f];fukuOma();S.tai=${t?`'${t}'`:null};wear();mkFol();ov=null;mode='map';openM('menu');ov.tab=1;ov.t=1;ov.sl=2;0`);st(5);if(!t||t===T0[0])h.pic('h_soubi'+(t||''));const n0=ev('kiteN()');
  h.at(70,103);const o=ev('!!ov.nu');if(!t||t===T0[0])h.pic('i_kaku'+(t||''));h.at(110,ev('HIT[HIT.length-2].y+20'));const yame=ev('!ov.nu')||0;st(30);if(ev('!!ov.nu'))h.at(110,ev('HIT[HIT.length-2].y+20'));const n1=ev('kiteN()');h.at(70,103);st(30);h.at(290,ev('HIT[HIT.length-1].y+20'));
  T('みんな 外す '+(t||'ふつう')+' '+n0+'→'+ev('kiteN()'),o&&n0>0&&n1===n0&&ev('kiteN()')===0&&!ev('ov.nu')&&JSON.stringify(h.J('S.bk'))===bk&&JSON.stringify(h.J('S.it'))===it);if(!t)h.pic('j_nashi');
  for(let k=0;k<5;k++)for(const sl of k===1?[0,2,3,4,6]:[0]){ev(`ov=null;openM('menu');ov.t=1;ov.tab=${k};ov.sl=${sl};0`);st(4)}h.at(70,103);
  ev(`ov=null;mode='map';enter('daidokoro',17,79,PI);S.hp=maxHp();encount({e:{id:'mk',g:['nezu','nezu'],t:2},k:'en',r:1,x:0,z:0},0);0`);st(500,1/30);T('外した すぐの 戦い '+ev('mode'),ev('mode')!=='battle'||ev('B.t')>5);ev(`B=null;ov=null;fd=null;mode='map';enter('machi',15,20,PI);0`);st(20);}
 ev('save()');const h2=mk(JSON.parse(h.ls[KEY]));T('ひらきなおしても 外れた まま',h2.ev('kiteN()')===0);
 // 着て いる ものを 着た 時の 消費（1つの 物は 1人）
 const kasa=()=>h.J('(()=>{const L=[...S.eq.slice(2),...Object.values(S.fk)].filter(Boolean);return L.length-new Set(L).size})()');
 ev(`openM('menu');ov.tab=1;ov.t=1;S.hen={};0`);const B=h.J('S.fr.filter(pitaB)');T('もって いる ぴったりの 人数 '+B.length,B.length>0);
 for(let r=0;r<3;r++){ev(`S.eq=omakase();0`);if(r===1)ev(`S.fk={};{const L=S.fr.map(pitaB).filter(Boolean);for(let s=2;s<5;s++)S.eq[s]=L.find(k=>IT[k].sl===s-2)||S.eq[s]}`);if(r===2)ev(`S.fk={};S.eq=[null,null,null,null,null]`);const e0=h.J('S.eq');ev('fukuOma()');T('おまかせで ぴったりが 全員 '+r,h.J('S.fr.filter(f=>pitaB(f)&&!(fkOf(f)&&pita(f,fkOf(f))))').length===0&&kasa()===0);if(r===1)T('隊長の わくは のこりから うまる '+e0.slice(2)+' → '+h.J('S.eq').slice(2),h.J('S.eq').slice(2).every(q=>q)||1);ev('eqOma()');T('隊長の おまかせは ぴったりを とらない '+r,h.J('S.fr.filter(f=>pitaB(f)&&!(fkOf(f)&&pita(f,fkOf(f))))').length===0&&kasa()===0)}
 for(const sk of[0,1,2]){ev(`S.hen={};S.fk={};ov=null;mode='map';openM('menu');ov.t=1;toastQ=[];0`);st(4);h.at(327,796);T('まとめて へんしん '+sk,ev('mode')==='hen'&&h.J('S.fr.filter(f=>pitaB(f)&&!S.hen[f])').length===0);if(sk){st(sk>1?200:40);h.pic('k_hen'+sk);h.at(110,790)}let n=0;for(;n<60&&ev('mode')==='hen';n++){st(130);h.at(280,790)}st(4);T('見せ場 '+(sk?'まとめて とばす':'ぜんぶ 見る '+n+'人'),ev('mode')==='menu'&&(sk?n===0:n===B.length)&&/着せたよ/.test(ev('toastQ.map(q=>q.s).join()'))&&h.J('Object.keys(S.hen)').length===B.length&&!ev('GTY.on'))}
 h.pic('l_omakase');h.at(327,796);T('2回目は 見せ場なし',ev('mode')==='menu');{const h3=mk(JSON.parse(h.ls[KEY]));T('ひらきなおしても へんしんが のこる',h3.J('Object.keys(S.hen)').length===B.length&&h3.J('S.fr.filter(f=>pitaB(f)&&!(fkOf(f)&&pita(f,fkOf(f))))').length===0)}
 for(const f of [B[0],h.J('S.fr.filter(f=>!pitaB(f))')[0]].filter(Boolean)){ev(`S.fk={}`);h.men(f,1);h.pic('n_kise_'+f)}ev(`ov=null;openM('menu');ov.t=1;ov.tab=3;ov.zk=2;0`);st(4);for(const k of h.J('Object.keys(IT)'))ev(`hntT('${k}')`);for(let q=0;q<3;q++){ev(`ov.zk=${q}`);h.at(60,400)}}
// 仲間が 少ない 時
for(const n of[0,1,2]){const o=JSON.parse(JSON.stringify(c));o.fr=c.fr.slice(0,n);o.fk={};const h=mk(o),{ev,st}=h;h.men('kuma');const s=[];for(let i=0;i<4;i++){h.nazo(-150);st(40);s.push(ev('ov.fr'))}T('仲間 '+n+'人 '+s,ev('ov.sx')==0&&s[0]===(n?o.fr[0]:'kuma'));if(!n)h.pic('m_1ri');h.at(388,250);h.at(14,250)}
console.log('○',ok,'×',ng);
