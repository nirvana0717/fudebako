// しんか（2段目・クマ隊長）と とどけもの。SAVE=公園クリア後の きろく node tools/shinka_t.js [絵]
const fs=require('fs'),KEY='omocha-rpg-trial1',src=JSON.parse(fs.readFileSync(process.env.SAVE,'utf8')),P=process.argv[2];let ok=0,ng=0;const T=(n,c)=>{c?ok++:ng++;console.log(c?'○':'×だめ',n)};
const mk=o=>{const h=require('./h.js')({k:1,w:402,h:874,ls:{[KEY]:JSON.stringify(o)}}),ev=h.ev;ev('ST=59;SB=34;globalThis.__r=W3.R.render.bind(W3.R);globalThis.__d=0;W3.R.render=(a,b)=>{if(__d)__r(a,b)};0');h.st=(n=1,s=1/30)=>{for(let i=0;i<n;i++)ev(`koma(${s})`)};h.st(5);ev('HIT.main()');h.st(60,1/20);h.J=s=>JSON.parse(ev(`JSON.stringify(${s})`));h.at=(x,y)=>{h.tap(x,y);h.st(3)};h.pic=n=>{if(P){ev('for(const k in TH)delete TH[k];__d=1;koma(.001);koma(.001);__d=0');h.shot(P+'/sk_'+n+'.png')}};return h};
const cp=o=>JSON.parse(JSON.stringify(o));
// ---- 1. 商店街の とちゅう（シャッター前）・券は つかい切り・メダル 5こ
if(!process.env.ATO)for(const n of[0,3,6])for(const g of['zen','naisi','pan']){const o=cp(src);o.tic=0;o.du.medal=5;const E=Object.keys(o.evo);o.evo={};E.slice(0,n).forEach(k=>o.evo[k]=src.evo[k]);for(const k of['mdw','ev2','kuE','oku'])delete o[k];Object.assign(o.fl,{sb1:1,sb2:1,sb5:1,sb7:1});let w=6+1+2;for(let i=0;i<4;i++)if(g!=='naisi'){o.fl['tt_'+i]=1;o.fl['ht_'+i]=1;w+=2}if(g==='pan'){o.fl.pn_10=o.fl.pn_20=o.fl.pn_30=1;w+=3}
 const nm=`しんか${n}人 ${g}`,h=mk(o),{ev,st}=h;T(nm+' メダル 5→'+ev('S.du.medal')+' くんしょう '+ev('S.du.kunsho'),ev('S.du.medal')===5+w&&ev('S.du.kunsho')===1);T(nm+' 知らせが 出る',ev("mode==='get'&&ov.ic==='medal'"));if(n===6)h.pic('todoke_'+g);
 st(40);ev('HIT.main()');st(20);T(nm+' 2つめ',ev("mode==='get'&&ov.ic==='kunsho'"));if(n===6)h.pic('todoke2_'+g);st(40);ev('HIT.main()');st(40);T(nm+' 地図へ もどる',ev("mode==='map'"));ev('save()');
 const h2=mk(JSON.parse(h.ls[KEY]));h2.st(60);T(nm+' 2回めは ふえない',h2.ev('S.du.medal')===5+w&&h2.ev('S.du.kunsho')===1&&h2.ev("mode==='map'"));
 // 見せる 前に とじても へらない・ふえない
 const h3=mk(JSON.parse(h.ls[KEY]));h3.ev("fl.c_shoten=1;save()");const h4=mk(JSON.parse(h3.ls[KEY]));T(nm+' 国の くんしょうは 国ごとに 1こ',h4.ev('S.du.kunsho')===2)}
// ---- 2. キャラ画面から ぜんぶ しんか
{const o=cp(src);o.du.medal=50;o.evo={};o.du.kunsho=3;o.mdw=1;o.fl.kn_koen=1;const h=mk(o),{ev,st}=h;const btnA=(s)=>{const q=h.J(`HIT.map(q=>[q.x,q.y,q.w,q.h])`);return q};

 const L=ev("S.fr.filter(k=>evoOf(k).length).join()").split(',');T('しんか できる 子 6人',L.length===6);
 for(const k of['kuma',...L]){for(let r=0;r<(k==='kuma'?3:2);r++){const m0=ev('S.du.medal'),e0=ev('kuE()');ev("mode='map';ov=null");st(2);ev(`mode='menu';ov={t:0,tab:0,pg:0,fr:'${k}'}`);st(16);h.pic(k+'_'+r+'a');
   // しんかの ボタンを さがして おす：おす 前と 後で しんかの 段が かわる ボタン
   const Q=h.J('HIT.map((q,i)=>[i,q.x,q.y,q.w,q.h])').filter(q=>q[4]===41);let hit=0;for(const q of Q){h.at(q[1]+q[3]/2,q[2]+q[4]/2);if(ev("mode==='hen'&&!!ov.ev")){hit=1;break}}
   T(k+' '+(r+1)+'段目の ボタン',!!hit);if(!hit)continue;T(k+' メダルの へり '+(m0-ev('S.du.medal')),k==='kuma'?ev('kuE()')===e0+1:m0-ev('S.du.medal')===(r?4:1));
   const sv=JSON.parse(h.ls[KEY]);T(k+' とちゅうで とじても のこる',k==='kuma'?sv.kuE===r+1:r?sv.ev2[k]===1:!!sv.evo[k]);
   if(r%2){st(12);h.at(201,300);st(2);const w=h.J('HIT.map(q=>[q.x,q.y,q.w,q.h])').find(q=>q[2]===96);if(w){st(1);h.at(w[0]+20,w[1]+20)}T(k+' とばせる',ev("mode!=='hen'"))}else{st(38);st(40);h.pic(k+'_'+r+'b');h.at(201,874-34-45);T(k+' やったねで もどる',ev("mode!=='hen'"))}st(10);h.pic(k+'_'+r+'c')}}
 // えらびなおし：2段目の まま、もう 1つの すがたへ。メダルは へらない
 for(const k of L){const m0=ev('S.du.medal');ev(`evolve('${k}',evoOf('${k}').find(e=>e!==S.evo['${k}']))`);st(5);T(k+' えらびなおしは タダ・2段目の まま',ev('S.du.medal')===m0&&ev(`FD0('${k}').s2`)===1)}
 T('もう しんか できない',!ev('evAny()'));ev("mode='map';ov=null");st(5);fs.writeFileSync('/tmp/sk_all.json',JSON.stringify(JSON.parse(ev('JSON.stringify(S)'))));}
console.log('○',ok,'×',ng);
