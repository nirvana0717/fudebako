/* ===== マップの 出入り ===== */
const ARRV={dome:()=>'うわあ……木が いっぱい！ うずまきみたいな 道が つづいている。',dump:()=>'うわっ、すごい においだ……。ゴミの 山が、ビルみたいに 高い！',minato:()=>'道が ぜんぶ 水びたしだ。コンテナの 間を 通って いこう。',metro:()=>'まっくらだ……。ヘッドライトの 明かりだけが たよりだ。',odori:()=>'広い……！ むかしは、車が たくさん 走っていたんだ。',reitou:()=>!WARM.includes(S.arm)&&WARM.some(k=>cnt(k)>0)?'まっしろだ……！ さむい！ 下の「ふく」の マスで、あたたかい スーツに きがえよう。':'まっしろだ……！ どこかで、だれかが 泣いている……？',tower:()=>S.ft!=='heatboots'&&cnt('heatboots')?'あつい……！ 下の「くつ」の マスで、たいねつ ブーツに はきかえよう。':'あつい……！ のどが すぐ かわく。水を もってこよう。'};
function goMap(id,at,quiet){
 if(id==='ie')applyIe();syncMap();linkMap(id);P.kb=null;P.ax=null;P.stunT=0;
 const D=MAPS[id];if(!mapState(id).seen){mapState(id).seen=1;if(ARRV[id]&&!quiet)setTimeout(()=>{if(CUR===id&&!talking()){if(mono.on)mono.q.unshift(ARRV[id]());else monoNow(ARRV[id]());mono.lockT=Date.now()+2600}},900);spawnDropsFor(id);linkMap(id)}
 if(at){P.x=at[0]*TS;P.y=at[1]*TS}else if(id==='machi'){P.x=(FIRE.x+.5)*TS;P.y=(FIRE.y+1.6)*TS}
 unstick(P);SHOTS.length=0;EB=[];RB.x=0;P.rlT=0;FX.length=0;initMobs();buildMM();reveal();
 P.trail=[];for(const c of compHere())if(c.party){c.x=P.x;c.y=P.y+10;c.trail=[];c.worry=0}{let j=0;for(const c of compHere())if(c.party){c.x=P.x+(j%2?14:-14);c.y=P.y+(id==='ie'?-12:10);j++}}
 zoneBanner.z=null;render.low=undefined;
 if(id==='ie')ieEnter();if(PLACE)endPlace();if(id==='tower'&&S.comp.pico&&S.q>=QI('川の むこう')&&!S.boss.tower)setTimeout(()=>{if(CUR==='tower')whenFree(picoLeave)},1800);
 if(!quiet){toast(D.n);bgmTo(mapTune())}
}
// 入れない 出口からは「来た ほう」へ もどす（まわりの 歩ける マスから、出口に かからない いちばん 近い 所を えらぶ）
const inExit=(x,y,m)=>MAPS[CUR].exits.some(e=>(!e.on||e.on())&&x/TS>=e.x-m&&x/TS<e.x+e.w+m&&(y-2)/TS>=e.y-.4-m&&(y-2)/TS<e.y+e.h+.4+m);
function exitBack(){const lk=checkExit.ok&&checkExit.ok[0]===CUR?checkExit.ok:null,sx=Math.floor(P.x/TS),sy=Math.floor((P.y-2)/TS),R={},q=[[sx,sy,0]];R[sx+','+sy]=1;let best=null,bd=1e9;
 while(q.length){const[x,y,n]=q.shift(),px=x*TS+8,py=y*TS+12;if(!inExit(px,py,.05)&&freeAt(P,px,py)){let d=n*8+(lk?Math.hypot(px-lk[1],py-lk[2]):Math.hypot(px-MW*TS/2,py-MH*TS/2)*.05);if(d<bd){bd=d;best=[px,py]}}
  if(n<6)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const k=(x+a)+','+(y+b);if(R[k]||x+a<0||y+b<0||x+a>=MW||y+b>=MH||block(x+a,y+b))continue;R[k]=1;q.push([x+a,y+b,n+1])}}
 if(best){const[ax,ay]=best;P.dir=Math.abs(ax-P.x)>Math.abs(ay-P.y)?(ax>P.x?'r':'l'):(ay>P.y?'d':'u');P.x=ax;P.y=ay}else unstick(P)}
function checkExit(){
 if(!inExit(P.x,P.y,0))checkExit.ok=[CUR,P.x,P.y];
 if(faint.on||checkExit.busy||DF.on)return;
 if(qFlow()||talking()||ON('qb')||ON('tut'))return;
 if(PLACE&&CUR==='ie'){const e0=MAPS.ie.exits.find(e=>P.x/TS>e.x-.5&&P.x/TS<e.x+e.w+.5&&P.y/TS>e.y-.8);if(e0){P.y=Math.min(P.y,(e0.y-.9)*TS);unstick(P);if(!(checkExit.pt>T)){checkExit.pt=T+3;monoNow('家具を もったままじゃ 外に 出られない！')}}return}
 for(const e of MAPS[CUR].exits){
  if(e.on&&!e.on())continue;const tx=P.x/TS,ty=(P.y-2)/TS;
  if(tx>=e.x&&tx<e.x+e.w&&ty>=e.y-.4&&ty<e.y+e.h+.4){
   const ql=XLOCK[e.to]&&S.q<QI(XLOCK[e.to]);if(e.need&&!e.need()||ql){if(e.to==='machi'&&CUR==='shelter'&&!S.flags.door&&cnt('nipper')){P.y-=6;unstick(P);P.ax=null;openDoor();return}exitBack();P.ax=null;joy=null;sfx('ng');say([['たくみ',e.need&&!e.need()?e.no:notYet()]]);return}
   checkExit.busy=1;$('fade').classList.add('on');
   setTimeout(()=>{goMap(e.to,e.at);$('fade').classList.remove('on');checkExit.busy=0;checkQuest();save()},450);return}
 }
}
// はじめて 着いた ときの ひとりごと
const ZARR={'ガラクタ だに':'ガラクタの 山が いっぱい！ コードの たばが 見える。あれを しらべると コードが とれそうだ。'};
// ゾーンに 入ったら 名前を 出す
function zoneBanner(){
 const z=curZone(),n=z?z.n:null;if(n&&S){S.flags.zv=S.flags.zv||{};if(!S.flags.zv[n]&&ZARR[n])setTimeout(()=>monoNow(ZARR[n]),600);S.flags.zv[n]=1}if(n===zoneBanner.z)return;if(n&&($('pan').classList.contains('on')||talking()))return;zoneBanner.z=n;if(!n)return;
 const b=$('zn');b.textContent=n;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');
}

/* ===== ダメージ（毛皮のふくで へる） ===== */
let FIGHT_T=-9;function hurtP(atk){{const bm=(typeof MOBS!=='undefined'?MOBS:[]).find(m=>m.hp>0&&MDEF[m.k]&&MDEF[m.k].boss&&!m.dream&&Math.hypot(m.x-P.x,m.y-P.y)<320);if(bm){const lk=(BREC[MDEF[bm.k].map]||0)-(S.str||0);if(lk>0)atk=Math.round(atk*(1+.1*Math.min(4,lk)));else if(lk<0)atk=Math.round(atk*(1-.08*Math.min(5,-lk)))}}if(gtOn())atk=Math.round(atk*.5);FIGHT_T=T;S.hurtT=T;const def=adef(S.arm)+(S.acc&&IT[S.acc]&&IT[S.acc][3]&&IT[S.acc][3].def||0)+(partyHas('gad')?2:0);const dm=Math.max(1,atk-def);S.hp=Math.max(0,S.hp-dm);P.inv=1;sfx('ouch');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}return dm}

/* ===== 仲間 ===== */
// いまの マップに いる 仲間
function compHere(){const r=[];for(const k in S.comp){const c=S.comp[k];if(!c)continue;if(c.party||(c.home===CUR&&!(CUR==='machi'&&isNight())))r.push(c)}return r}
function loveUp(c,n){const a=c.love||0,b=Math.min(10,a+n);c.love=b;if(a<5&&b>=5)setTimeout(()=>toast(c.name+'と なかよしに なった！ おくりものが ふえるよ'),400);if(a<10&&b>=10)setTimeout(()=>toast(c.name+'と さいこうの なかよし！ おくりものが もっと ふえるよ'),400)}
function talkComp(c){const D=CDEF[c.k];if(sqTalk(c.k))return;
 const inVil=CUR==='machi',first=!c.nmDone,full=!c.party&&partyL().length>=PARTY;c.nmDone=1;if(c.ld!==S.day){c.ld=S.day;loveUp(c,1)}save();
 const snk=Object.keys(S.inv).filter(k=>IT[k]&&IT[k][2]==='f'&&!RAW.includes(k)&&!IT[k][3].cure&&S.inv[k]>0).sort((a,b)=>(isHot(b)-isHot(a))||S.inv[b]-S.inv[a])[0],lv=c.love||0,rm=sqRemind(c.k);
 panel(c.name,`<p class="pp">「${D.l[Math.floor(Math.random()*D.l.length)]}」</p>
  ${c.party?(inVil?`<button class="big" data-a="stay">ひろばで まっていて（${D.stay}）</button>`:'<p class="pp">ひろばに もどったら、まってもらうことも できるよ。</p>'):full?`<p class="pp">いっしょに 歩けるのは ${PARTY}人まで。だれと 入れかわる？</p>${partyL().map(o=>`<button class="big b" data-a="sw_${o.k}">${o.name}と 入れかわる</button>`).join('')}`:'<button class="big" data-a="go">いっしょに 行こう！</button>'}
  <div class="lov"><b>なかよし</b>${[...Array(10)].map((_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}<small>${lv>=10?'さいこう！':lv>=5?'なかよし！':''}</small></div>
  ${snk&&c.gd!==S.day?`<button class="big b" data-a="snack">おやつを あげる（${nm(snk)}）</button>`:''}
  ${first?`<p class="pp">仲間の 名前（かえられるのは 今だけ）</p><div class="ren"><input id="rn" maxlength="6" value="${c.name}" aria-label="名前"><button data-a="ren">かえる</button></div>`:''}
  ${rm?`<p class="pp sqr">たのまれごと ${rm}</p>`:''}
  <p class="pp" style="font-size:13px">とくい：${D.ab}。</p>`,a=>{
  const rest=o=>{o.party=0;o.home='machi';o.x=(FIRE.x+1+Math.random()*3)*TS;o.y=(FIRE.y+1)*TS;unstick(o)};
  if(a==='stay'){rest(c);closePanel();say([[c.name,'うん、わかった。ひろばで まってるね。気をつけて！']]);save()}
  if(a==='snack'&&snk){take(snk,1);c.gd=S.day;closePanel();sfx('pick');say([[c.name,nm(snk)+'？ わあ、ありがとう！']],()=>{loveUp(c,2);save()});return}
  if(a==='go'){c.party=1;c.trail=[];closePanel();say([[c.name,'やったー！ いっしょに 行こう！']]);save()}
  if(a.startsWith('sw_')){const o=S.comp[a.slice(3)];if(!o)return;rest(o);c.party=1;c.trail=[];closePanel();say([[o.name,`じゃあ、${c.name}に まかせた！`],[c.name,'よし、行こう！']]);save()}
  if(a==='ren'&&$('rn')){const v=($('rn').value||'').trim().slice(0,6);if(!v){toast('名前を 入れてね');return}c.name=v;sfx('craft');closePanel();say([[c.name,`これからは「${v}」って よんでね！`]]);save()}
 });
}
function updComp(dt){visTick(dt);
 const here=compHere();if(!here.length)return;
 P.trail=P.trail||[];const lt=P.trail[P.trail.length-1];if(!lt||Math.hypot(lt[0]-P.x,lt[1]-P.y)>3)P.trail.push([P.x,P.y]);if(P.trail.length>40)P.trail.shift();
 let i=0;
 for(const c of here){if(VIS&&VIS.c===c){i++;continue}
  c.mv=0;
  if(c.party&&c.worry>0){c.worry-=dt;const dx=P.x-c.x,dy=P.y+6-c.y,d=Math.hypot(dx,dy);if(d>14){const sp=Math.min(d-12,150*dt);c.x+=dx/d*sp;c.y+=dy/d*sp;c.mv=1;c.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u')}continue}
  const D=CDEF[c.k]||CDEF.pico;if(c.party){const tp0=P.trail[Math.max(0,P.trail.length-8-i*7)]||[P.x,P.y];const tp=Math.hypot(tp0[0]-P.x,tp0[1]-P.y)<20?[P.x+[-15,15,0][i%3],P.y+(i%3===2?16:10)]:tp0;const dx=tp[0]-c.x,dy=tp[1]-c.y,d=Math.hypot(dx,dy);
   if(d>140){c.x=P.x;c.y=P.y+8}else if(d>4){const sp=Math.min(d,(d>40?110:70)*dt);const ox=c.x,oy=c.y;c.x+=dx/d*sp;c.y+=dy/d*sp;if(CUR==='ie'&&!freeAt(c,c.x,c.y)&&freeAt(c,ox,oy)){c.x=ox;c.y=oy}c.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');c.mv=1}
   // 近くの 動物に 石を なげて てつだう
   c.cd=(c.cd||0)-dt;if(D.dmg&&c.cd<=0){let tg=null,bd=80;for(const m of MOBS){if(m.st==='idle'&&m.sl)continue;const dd=Math.hypot(m.x-c.x,m.y-c.y);if(dd<bd){bd=dd;tg=m}}
    if(tg&&(tg.angry||tg.st||Math.hypot(tg.x-P.x,tg.y-P.y)<60)){c.cd=D.cd;const dd=bd||1;SHOTS.push({x:c.x,y:c.y-8,vx:(tg.x-c.x)/dd*160,vy:(tg.y-6-c.y+8)/dd*160,t:.7,id:D.shot==='beam'?'junk':D.shot,beam:D.shot==='beam'?1:0,dmg:D.dmg+((c.love||0)>=10?1:0),comp:1,nodrop:1});sfx('swing')}else c.cd=.4}
  }else{ // ひろばの まんなかを ぶらぶら
   c.sl=0;if(isNight()){c.wt=1;if(c.sx==null){c.sx=c.x;c.sy=c.y}c.tx=c.sx;c.ty=c.sy;if(Math.hypot(c.tx-c.x,c.ty-c.y)<=3){c.sl=1;c.dir='d';i++;continue}}else{c.sx=null}
   c.wt=(c.wt||0)-dt;if(c.wt<=0){c.wt=2+Math.random()*3;c.tx=(FIRE.x-3+Math.random()*7)*TS;c.ty=(FIRE.y-1+Math.random()*5)*TS}
   const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);if(d>3){const sp=Math.min(d,30*dt);const ox=c.x,oy=c.y;c.x+=dx/d*sp;c.y+=dy/d*sp;if(!freeAt(c,c.x,c.y)){c.x=ox;c.y=oy;c.wt=0}c.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');c.mv=1}
  }
  i++;
 }
}

/* ===== きょだいイノシシ ===== */
const bossNear=()=>MOBS.some(m=>m.st&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<200);const BOSST={odori:18,dome:19,dump:20,minato:5,metro:6,reitou:7,tower:8};const bossTune=()=>bossNear()&&BOSST[CUR]||4;
function inPond(x,y){const b=BPOS.dome;return((x/TS-b[1])/4.8)**2+((y/TS-b[2])/2.4)**2<1}
function bossSep(m){if(m.sl||m.st==='dive'||m.st==='rise'||m.st==='dash'||m.st==='lunge')return;const dd=Math.hypot(m.x-P.x,m.y-P.y),R=m.k==='gabu'?20:18;if(dd<R){const ux=dd?(P.x-m.x)/dd:1,uy=dd?(P.y-m.y)/dd:0;move(P,ux*(R-dd),0);move(P,0,uy*(R-dd))}}
function waniAI(m,dt,d){bossSep(m);
 m.t-=dt;const D=MDEF.gabu;
 if(m.sl){if(d<90){m.sl=0;S.flags.waniSeen=1;m.st='dive';m.t=1.5;sfx('ouch');say([['','ザバーッ！ 池の 中から、大きな 目が こちらを 見ている……！']],()=>checkQuest())}else{m.x=m.home[0]+Math.sin(T*.4)*30;m.y=m.home[1]+Math.cos(T*.3)*8}return}
 const q=QUESTS[S.q];
 if(m.st==='dive'){ // もぐって 近よる
  const tx=Math.max(m.home[0]-4*TS,Math.min(m.home[0]+4*TS,P.x)),ty=Math.max(m.home[1]-1.8*TS,Math.min(m.home[1]+1.8*TS,P.y+(P.y>m.home[1]?-10:10)));const k=40*dt,dd=Math.hypot(tx-m.x,ty-m.y)||1;const nx=m.x+(tx-m.x)/dd*Math.min(k,dd),ny=m.y+(ty-m.y)/dd*Math.min(k,dd);if(inPond(nx,ny)){m.x=nx;m.y=ny}
  m.f=P.x>m.x?1:-1;if(m.t<=0){m.pk=(m.pk||0)+1;if(d>=78||m.pk%2===0){m.st='peek';m.t=2.6;m.gc=.7;sfx('water');FX.push({k:'water',x:m.x,y:m.y,t:1})}else{m.st='rise';m.t=.7;sfx('water')}}}
 else if(m.st==='peek'){m.f=P.x>m.x?1:-1;if(m.t<=0){m.st='dive';m.t=1.1+Math.random()*.5;FX.push({k:'water',x:m.x,y:m.y,t:1})}} // 水から 顔を 出して タネを とばす（うちかえす チャンス）
 else if(m.st==='rise'){if(m.t<=0){const dd=d||1;m.dx=(P.x-m.x)/dd;m.dy=(P.y-m.y)/dd;m.f=m.dx>0?1:-1;m.st='lunge';m.t=.45;sfx('ouch');FX.push({k:'water',x:m.x,y:m.y,t:1})}}
 else if(m.st==='lunge'){const sp=190*dt,nx=m.x+m.dx*sp,ny=m.y+m.dy*sp,tx=Math.floor(nx/TS),ty=Math.floor(ny/TS);
  if(block(tx,ty)&&MAP[ty]&&!'LW'.includes(MAP[ty][tx])){m.st='stun';m.t=2.6;sfx('hit');FX.push({k:'dust',x:m.x,y:m.y-6,t:.6})}else{m.x=nx;m.y=ny}
  if(d<22&&P.inv<=0){const dm=hurtP(D.atk);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(m.dx,m.dy,240,.35);FX.push({k:'num',x:P.x,y:P.y-34,t:.9,v:'ガブッ！',bad:1});sfx('hit')}
  if(m.t<=0&&m.st==='lunge'){if(m.rage&&!m.dbl){m.dbl=1;m.st='rise';m.t=.35}else{m.dbl=0;m.st=inPond(m.x,m.y)?'dive':'stun';m.t=inPond(m.x,m.y)?1.2:2.4}}}
 else if(m.st==='stun'){ // つかれて ゆだん（チャンス）
  if(d<30&&(m.cd||0)<=0&&m.t<1.6){m.st='tail';m.t=.5;m.cd=2}
  else if(m.t<=0){m.st='back';m.t=3}}
 else if(m.st==='tail'){if(m.t<=0){if(d<40&&P.inv<=0){const dm=hurtP(Math.round(D.atk*.7));FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(P.x-m.x,P.y-m.y,200,.25)}FX.push({k:'dust',x:m.x-m.f*14,y:m.y-4,t:.5});sfx('swing');m.st='back';m.t=3}}
 else if(m.st==='back'){const dd=Math.hypot(m.home[0]-m.x,m.home[1]-m.y)||1;m.x+=(m.home[0]-m.x)/dd*46*dt;m.y+=(m.home[1]-m.y)/dd*46*dt;m.f=m.home[0]>m.x?1:-1;if(inPond(m.x,m.y)&&(Math.hypot(m.x-m.home[0],m.y-m.home[1])<TS*2.2||m.t<=0)){m.st='dive';m.t=1.4+Math.random();FX.push({k:'water',x:m.x,y:m.y,t:1})}}
 if(d<230)$('boss').classList.add('on');$('boss').querySelector('b').textContent='ガブリーナ';$('bbar').style.width=Math.max(0,m.hp/(m.hpM||D.hp)*100)+'%';
}
// きょだいガマ：ジャンプ→着地（しょうげき）→つかれ／した／どくの あわ
function gamaAI(m,dt,d){if(m.st!=='air')bossSep(m);
 m.t-=dt;const D=MDEF.baku,sp=v=>{FX.push({k:'num',x:P.x,y:P.y-34,t:.9,v,bad:1})};
 if(m.sl){m.y=m.home[1]+Math.sin(T*2)*.5;if(d<88){m.sl=0;S.flags.gamaSeen=1;m.st='sit';m.t=1.4;sfx('ouch');SHAKE=.3;say([['','ゴゴゴゴ……！！ ゴミの おくから、大きな ゴミバクーンが あらわれた！']],()=>checkQuest())}return}
 // どくの あわ
 for(const b of m.bul.slice()){b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;if(Math.hypot(b.x-P.x,b.y-(P.y-6))<9&&P.inv<=0){m.bul.splice(m.bul.indexOf(b),1);const dm=hurtP(9);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});poisonP();continue}if(b.t<=0||block(Math.floor(b.x/TS),Math.floor(b.y/TS))){m.bul.splice(m.bul.indexOf(b),1);FX.push({k:'water',x:b.x,y:b.y,t:.6})}}
 if(m.st==='sit'){m.f=P.x>m.x?1:-1;if(m.t<=0){m.n++;if(m.n%4===0){m.st='spit';m.t=.6}else if(d<56&&m.n%2){m.st='tongue0';m.t=.45;m.dx=(P.x-m.x)/(d||1);m.dy=(P.y-6-(m.y-10))/(d||1)}else{m.st='crouch';m.t=.55}}}
 else if(m.st==='crouch'){if(m.t<=0){m.st='air';m.t=.75;m.sx=m.x;m.sy=m.y;let tx=P.x,ty=P.y;const tt=Math.floor(tx/TS),ty2=Math.floor(ty/TS);if(block(tt,ty2)){tx=m.home[0];ty=m.home[1]}m.tx=tx;m.ty=ty;sfx('swing')}}
 else if(m.st==='air'){const k=1-Math.max(0,m.t)/.75;m.x=m.sx+(m.tx-m.sx)*k;m.y=m.sy+(m.ty-m.sy)*k;m.h=Math.sin(k*Math.PI)*60;
  if(m.t<=0){m.h=0;SHAKE=.35;sfx('hit');FX.push({k:'dust',x:m.x,y:m.y-4,t:1});FX.push({k:'water',x:m.x-10,y:m.y,t:.8});FX.push({k:'water',x:m.x+10,y:m.y,t:.8});
   if(d<34&&P.inv<=0){const dm=hurtP(D.atk);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(P.x-m.x,P.y-m.y,250,.4);sp('ズシーン！')}
   m.hops=(m.hops||0)+1;if(m.hops%(m.rage?3:2)===0){m.st='stun';m.t=2.4}else{m.st='sit';m.t=.7}}}
 else if(m.st==='tongue0'){if(m.t<=0){m.st='tongue';m.t=.35;m.tl=0;sfx('swing')}}
 else if(m.st==='tongue'){const k=m.t>.18?(.35-m.t)/.17:m.t/.18;m.tl=Math.max(0,k)*72;const ex=m.x+m.dx*m.tl,ey=m.y-10+m.dy*m.tl;
  if(!m.thit&&Math.hypot(ex-P.x,ey-(P.y-6))<12&&P.inv<=0){m.thit=1;const dm=hurtP(Math.round(D.atk*.7));FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(-m.dx,-m.dy,160,.25);sp('バチッ！')}
  if(m.t<=0){m.thit=0;m.tl=0;m.st='sit';m.t=.9}}
 else if(m.st==='spit'){if(m.t<=0){const a0=Math.atan2(P.y-6-(m.y-12),P.x-m.x);for(const da of(m.rage?[-.6,-.3,0,.3,.6]:[-.35,0,.35]))m.bul.push({x:m.x,y:m.y-12,vx:Math.cos(a0+da)*70,vy:Math.sin(a0+da)*70,t:2.4});sfx('water');m.st='sit';m.t=1}}
 else if(m.st==='stun'){if(m.t<=0){m.st='sit';m.t=.5}}
 if(d<230)$('boss').classList.add('on');$('boss').querySelector('b').textContent='ゴミバクーン';$('bbar').style.width=Math.max(0,m.hp/(m.hpM||D.hp)*100)+'%';
}
function bossAI(m,dt,d){bossSep(m);$('boss').querySelector('b').textContent=MONS[m.k][0];
 m.t-=dt;const D=MDEF[m.k];
 if(m.k==='lion'&&!m.sl){m.bul=m.bul||[];bulTick(m,dt,14);if(m.st==='idle'&&d>70&&d<200&&m.t<.3&&(m.n=(m.n||0)+1)%2===0){m.st='throw0';m.t=.6;FX.push({k:'num',x:m.x,y:m.y-60,t:.7,v:'こおりの たま！',bad:1})}if(m.st==='throw0'){m.vx=m.vy=0;m.f=P.x>m.x?1:-1;if(m.t<=0){const a0=Math.atan2(P.y-6-(m.y-20),P.x-m.x),sp=m.rage?[-.3,-.1,.1,.3]:[-.18,.18];for(const da of sp)m.bul.push({x:m.x,y:m.y-20,vx:Math.cos(a0+da)*95,vy:Math.sin(a0+da)*95,t:2.4});sfx('swing');m.st='rest';m.t=.8}bossBar(m,d);return}if(m.st==='idle'&&d<46&&m.t<.3){m.st='sweep0';m.t=.6}if(m.st==='sweep0'){m.vx=m.vy=0;m.f=P.x>m.x?1:-1;if(m.t<=0){m.st='sweep';m.t=.3;sfx('swing');SHAKE=.2;if(d<52&&P.inv<=0){const dm=hurtP(D.atk-2);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(P.x-m.x,P.y-m.y,320,.4);FX.push({k:'num',x:P.x,y:P.y-34,t:.9,v:'ブンッ！',bad:1})}}bossBar(m,d);return}if(m.st==='sweep'){if(m.t<=0){m.st='rest';m.t=.7}bossBar(m,d);return}}
 if(m.sl){if(d<(m.k==='lion'?95:80)){m.sl=0;m.st='wind';m.t=1;if(m.k==='lion'){S.flags.mamSeen=1;SHAKE=.4}say([['',m.k==='lion'?'ガオオオオーン！！ こおりの 中から コオリオンが 立ちあがった！':'ブルドガンが 目を さました！']])}return} // ねている
 if(m.st==='idle'){m.vx=m.vy=0;if(m.t<=0){m.st='wind';m.t=.9}}
 else if(m.st==='wind'){m.vx=m.vy=0;if(m.t<=0){const dd=d||1;m.dx=(P.x-m.x)/dd;m.dy=(P.y-m.y)/dd;m.st='dash';m.t=1.3;m.f=m.dx>0?1:-1;sfx('ouch')}}
 else if(m.st==='dash'){const sp=175*dt,ox=m.x,oy=m.y;move(m,m.dx*sp,m.dy*sp);
  if(Math.hypot(m.x-ox,m.y-oy)<sp*.4){m.st='stun';m.t=2.2;sfx('hit');FX.push({k:'dust',x:m.x,y:m.y-8,t:.6});if(navigator.vibrate)try{navigator.vibrate(120)}catch(e){}}
  else if(m.t<=0){if(m.rage&&!m.dbl&&m.k==='bull'){m.dbl=1;m.st='wind';m.t=.35;FX.push({k:'num',x:m.x,y:m.y-40,t:.8,v:'もう いっちょう！',bad:1})}else{m.dbl=0;m.st='rest';m.t=.9}}
  if(d<22&&P.inv<=0){const dm=hurtP(D.atk);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(m.dx+(P.x-m.x)/(d||1)*.4,m.dy+(P.y-m.y)/(d||1)*.4,420,.55);FX.push({k:'num',x:P.x,y:P.y-34,t:.9,v:'ドーン！',bad:1})}}
 else if(m.st==='stun'){if(m.t<=0){m.st='idle';m.t=.6}}
 else if(m.st==='rest'){if(m.t<=0){m.st='idle';m.t=.4+Math.random()*.6}}
 // ねどこから はなれすぎない
 if(m.st!=='dash'&&Math.hypot(m.x-m.home[0],m.y-m.home[1])>150){const dd=Math.hypot(m.home[0]-m.x,m.home[1]-m.y);move(m,(m.home[0]-m.x)/dd*40*dt,(m.home[1]-m.y)/dd*40*dt)}
 if(m.st==='idle'&&d>200){m.t=1}
 if(d<230)$('boss').classList.add('on');$('bbar').style.width=Math.max(0,m.hp/(m.hpM||D.hp)*100)+'%';
}
function bossDown(m){const D=MDEF[m.k];
 if(m.dream){MOBS.splice(MOBS.indexOf(m),1);FX.push({k:'dust',x:m.x,y:m.y-8,t:1});$('boss').classList.remove('on');S.flags['dd_'+D.map]=1;for(let i=0;i<5;i++)S.drops.push({id:'coin',x:m.x+(Math.random()*30-15),y:m.y+(Math.random()*12-6),lt:1});S.mk[m.k]=(S.mk[m.k]||0)+1;sfx('quest');bgmTo(mapTune());say([['',`ゲームの ${MONS[m.k][0]}を たおした！`],['たくみ','ゲーム マシンに ほうこく しよう！']],()=>save());return}
 MOBS.splice(MOBS.indexOf(m),1);FX.push({k:'dust',x:m.x,y:m.y-8,t:1});$('boss').classList.remove('on');
 for(const[id]of D.drop){if(D.boss){give(id,1,1);continue}let x=m.x+(Math.random()*24-12),y=m.y+(Math.random()*10-5);if(block(Math.floor(x/TS),Math.floor(y/TS))){x=(m.home?m.home[0]:P.x)+(Math.random()*24-12);y=m.home?m.home[1]:7.6*TS}S.drops.push({id,x,y,lt:1})}
 S.boss[D.map]=S.day;applyGates();S.mk[m.k]=(S.mk[m.k]||0)+1;if(S.mk[m.k]===1)zkNew('m',m.k);sfx('quest');bgmTo(mapTune());
 checkQuest.busy=1;
 say([['',`${MONS[m.k][0]}を たおした！`],['',`「${COREN[D.map]}」を 手に入れた！`]],()=>{checkQuest.busy=0;save();checkQuest()});
}

/* ===== どうくつの 倉庫 ===== */
const MAXC=20; // 1しゅるい 20こまで もてる
const capOf=id=>99999;
let btab='in',bsel=null;
let bkey='box';
function openBox(k){if(k)bkey=k;
 S[bkey]=S[bkey]||{};const IK=bkey==='ikesu';if(IK)btab='out';const SB=S[bkey],WN=IK?'荷物ボックス':'ロッカー';
 const zs=(a,b)=>zNo(a)-zNo(b);const bag=Object.keys(S.inv).filter(k=>cnt(k)>0&&IT[k]).sort(zs),box=Object.keys(SB).filter(k=>SB[k]>0&&IT[k]).sort(zs);
 const tot=box.reduce((a,k)=>a+SB[k],0);
 const list=btab==='in'?bag:box;if(bsel&&!list.includes(bsel))bsel=null;
 const tabs=IK?`<p class="pp sm">${CN('kai')}が キャッチした 荷物が 入っているよ。タップして 出してね。</p>${Object.values(S.ikesu||{}).some(v=>v>0)?'<button class="big b" data-a="YAKI">1こ あたためて すぐ 食べる</button>':''}`:`<div class="tabs"><button data-a="Tin" class="${btab==='in'?'on':''}">しまう（もちもの ${bag.length}）</button><button data-a="Tout" class="${btab==='out'?'on':''}">とりだす（${WN} ${box.length}）</button></div>`;
 let h='';
 if(bsel){const inB=SB[bsel]||0,inI=cnt(bsel),room=capOf(bsel)-inI;
  h+=`<div class="zd bx"><img src="${iconURL(bsel)}" alt=""><div class="gr"><b>${nm(bsel)}</b><span class="bxc"><span>${px('bag')} もちもの <b>${inI}</b></span><span>${px('box')} ${WN} <b>${inB}</b></span></span><small>${ZD[bsel]||IT[bsel][1]}</small></div>
   <div class="bxb">${btab==='in'?`<button data-a="i1${bsel}" ${inI?'':'disabled'}>1こ しまう</button><button data-a="ia${bsel}" ${inI?'':'disabled'}>ぜんぶ</button>`:`<button data-a="o1${bsel}" ${inB&&room>0?'':'disabled'}>1こ 出す</button><button data-a="oa${bsel}" ${inB&&room>0?'':'disabled'}>もてるだけ</button>`}</div></div>`}
 else if(btab==='in'&&bag.length)h+=`<div class="zd bx ball"><div class="gr"><b>まとめて しまう</b><button class="kf ${S.flags.keepFood?'on':''}" data-a="KF">${S.flags.keepFood?'☑':'☐'} 食べ物は のこす</button></div><button class="bab" data-a="BALL">そうび いがい<br>ぜんぶ しまう</button></div>`;
 else h+=`<div class="zd bx"><img class="bxim" src="${pxURL('box')}" alt=""><div class="gr"><b>${IK?'荷物ボックス':'しまう ばしょ'}</b><span class="st">しまった 数 ${tot}こ（${box.length}しゅるい）</span><small>${btab==='in'?'しまいたい 物を タップしてね。':'出したい 物を タップしてね。'}${box.length&&S.comp&&Object.keys(S.comp).length?' 仲間も ときどき 入れてくれるよ。':''}</small></div></div>`;
 h+=mgrid(list,id=>{const n=btab==='in'?cnt(id):SB[id];const sub=btab==='in'?(SB[id]?`${px('box')}${SB[id]}`:''):(cnt(id)?`${px('bag')}${cnt(id)}`:'');const eq=btab==='in'&&(S.w===id||S.arm===id||S.acc===id);
  return`<button data-a="S${id}" class="${bsel===id?'on':''} ${eq?'eq':''}"><small class="zn">${zLabel(id)}</small><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n">${n}</b>${sub?`<small class="k">${sub}</small>`:''}</button>`},btab==='in'?'':'あき',btab==='in'?'ivg':'ivg bxg',0,0,[4,4]);
 h=`<div class="mbody">${h}</div>`;
 panel(IK?CN('kai')+'の 荷物ボックス':S.built.box?'大きな ロッカー':'ロッカー（ゆかに 直おき）',tabs+h,a=>{
  if(a==='YAKI'){const f=Object.keys(S.ikesu||{}).find(k=>S.ikesu[k]>0);if(!f)return;S.ikesu[f]--;if(!S.ikesu[f])delete S.ikesu[f];closePanel();give('gohan',1,1);sfx('craft');eatItem('gohan',1);save();return}
  if(a==='p-'){mpg--;sfx('tap');openBox();return}if(a==='p+'){mpg++;sfx('tap');openBox();return}
  if(a[0]==='T'){btab=a.slice(1);bsel=null;mpg=0;sfx('tap');openBox();return}
  if(a[0]==='S'){const v=a.slice(1);bsel=bsel===v?null:v;sfx('tap');openBox();return}
  if(a==='KF'){S.flags.keepFood=S.flags.keepFood?0:1;sfx('tap');openBox();save();return}
  if(a==='BALL'){let n=0,k=0;for(const id of Object.keys(S.inv)){if(!IT[id]||S.w===id||S.arm===id||S.acc===id||S.ft===id)continue;if(S.flags.keepFood&&IT[id][2]==='f')continue;const c=Math.min(cnt(id),bkey==='box'?boxRoom(id):9999);if(c<=0)continue;take(id,c);SB[id]=(SB[id]||0)+c;n+=c;k++}sfx(n?'pick':'ng');toast(n?`${k}しゅるい ${n}こを ${WN}に しまった！`:'しまう 物が ない');openBox();save();return}
  const all=a[1]==='a',id=a.slice(2);
  if(a[0]==='i'){let n=Math.min(all?cnt(id):1,bkey==='box'?boxRoom(id):9999);if(n<=0){toast('ロッカーが いっぱい！ 箱を 作ると たくさん 入るよ');return}const eq=S.w===id||S.arm===id||S.acc===id;if(eq&&cnt(id)-n<1)n=cnt(id)-1;if(n<=0){toast('そうび中の 物は しまえない');return}take(id,n);SB[id]=(SB[id]||0)+n;sfx('pick');toast(`${nm(id)}を ${n}こ しまった`)}
  if(a[0]==='o'){let n=all?SB[id]:1;n=Math.min(n,capOf(id)-cnt(id));if(n<=0){toast('もう もてない！');return}SB[id]-=n;if(!SB[id])delete SB[id];give(id,n,1);sfx('pick');toast(`${nm(id)}を ${n}こ 出した`)}
  openBox();save()});
 $('pan').classList.add('menu');swipeFn=d=>{const nav=$('pbody').querySelector('.pnav');const pages=nav?+nav.querySelector('span').textContent.split('/')[1]:1;
  if(d>0&&mpg<pages-1)mpg++;else if(d<0&&mpg>0)mpg--;else if(d>0&&btab==='in'){btab='out';mpg=0;bsel=null}else if(d<0&&btab==='out'){btab='in';mpg=99;bsel=null}else return;sfx('tap');openBox();return 1};
}
// 仲間が 毎朝 倉庫に 物を 入れてくれる
function compGifts(){
 S.box=S.box||{};const who=[],all=Object.values(S.comp).filter(Boolean),L0=[];while(all.length&&L0.length<3)L0.push(all.splice(Math.floor(Math.random()*all.length),1)[0]);
 for(const c of L0){const L=CDEF[c.k].g,n=1+Math.floor(Math.random()*2)+((c.love||0)>=5?1:0)+((c.love||0)>=10?1:0);const got={};for(let i=0;i<n;i++){const id=L[Math.floor(Math.random()*L.length)];give(id,1,1);got[id]=(got[id]||0)+1}who.push(c.name+'（'+Object.keys(got).map(k=>nm(k)+'×'+got[k]).join('、')+'）')}
 if(who.length)setTimeout(()=>toast(`${who.join('、')}を くれた！`),2600);
}

function caveDeco(g,ox,oy,L){
 const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 // 天井の パイプ
 R('#1c2030',0+ox,3*TS+oy-3,16*TS,3);R('#6a7694',0+ox,3*TS+oy-3,16*TS,1);for(let i=0;i<8;i++)R('#ffd83a',(1+i*2)*TS+ox,3*TS+oy-2,3,1);
 // ねむっていた カプセル
 L.push({y:7.2*TS,f:()=>{const x=1.4*TS+ox,y=5.2*TS+oy;R('#140c18',x,y,34,28);R('#c8d0dc',x+1,y+1,32,26);R('#8a92a8',x+1,y+21,32,6);R('#1c2a44',x+4,y+4,26,15);R('#2a6a8a',x+5,y+5,24,13);R('#7ae0ff',x+6,y+6,22,2);R('#5affd8',x+6,y+23,4,2);if(Math.floor(T*2)%2)R('#ff4ad8',x+12,y+23,2,2);R('#e8f4ff',x+7,y+13,8,4)}});
 // 水たまり と しずく
 R('#1c3a52',2*TS+ox,10*TS+oy+4,22,7);R('#2a6a94',2*TS+ox+2,10*TS+oy+5,18,4);{const t=(T*.7)%1;if(t<.7)R('#8ac8f0',2*TS+ox+11,3*TS+oy+t/.7*(7*TS+6),1,3);else{const r=Math.floor((t-.7)*30);R('#8ac8f0',2*TS+ox+11-r,10*TS+oy+7,1,1);R('#8ac8f0',2*TS+ox+11+r,10*TS+oy+7,1,1)}}
 // こわれた きかい
 for(const[cx,cy]of[[13.2,9.6],[13.6,4]]){const x=cx*TS+ox,y=cy*TS+oy;R('#140c18',x,y-4,16,16);R('#4a5674',x+1,y-3,14,14);R('#1c2030',x+3,y-1,10,6);if(Math.floor(T*3+cx)%5===0)R('#5affd8',x+4,y,4,1);R('#ffd83a',x+3,y+7,2,2);R('#ff5a5a',x+7,y+7,2,2)}
 // ひじょう口の ライト
 for(const tx of[4.5,11.5]){const x=Math.round(tx*TS+ox),y=Math.round(2.2*TS+oy);R('#140c18',x-4,y-1,9,6);R('#ffe9a8',x-3,y,7,4);R('#ffffff',x-1,y+1,3,1)}
 const box=S.box||{},ids=Object.keys(box).filter(k=>box[k]>0&&IT[k]).sort((a,b)=>box[b]-box[a]),tot=ids.reduce((a,k)=>a+box[k],0);
}
/* ===== ウルルの お店 ===== */
// 品物：[しゅるい, ねだん(きれいな石), 出てくる だんかい]
const SHOP=[['junk',1,1],['pipe',1,1],['nuno',1,1],['code',1,1],['ha',2,1],['ita',2,1],['jelly',1,1],['denchi',2,1],
 ['tekkotsu',3,2],['cable',3,2],['orange',2,2],['sheet',5,2],['glass',2,2],
 ['gear',4,3],['rarechip',8,3],
 ['dou',8,3],['koke',3,4],['hagane',14,5],['hikarimushi',4,5],['gold',22,6],['p_fang',30,7],['f_kazari',25,7],['f_mushi',20,7],['f_glass',15,7]];
function shopRank(){const n=coreN();return n>=7?7:n>=6?6:n>=4?5:n>=3?4:n>=2?3:S.day>(S.flags.core_dump||99)?2:1}
// 売る ねだん（きれいな石）
const NOSELL=['p_tsuta','boat','p_motor','p_engine','p_fang','p_claw','p_wheel','p_heart','plasmagun','oldnecklace','starbadge','sunstone','ita','headlight','fuse'];
// あとの マップの そざいは 高く 売れる
const SELLX={propera:6,soukou:7,lighttube:7,fpasta:3,pasta:5,warmsheet:8,drill:8,hiecore:4,icecream:4,soda:5,heattile:9,jetnozzle:10,hotiron:9,properabadge:16,suit3:18,suit4:22,drilllance:24,heatboots:24,jetbadge:28,f_hikari:16,f_fridge:14,f_stove:26};
function sellP(id){if(!IT[id]||id==='coin'||id==='gomi'||TOOLS.includes(id)||NOSELL.includes(id)||'waxk'.includes(IT[id][2]))return 0;if(SELLX[id])return SELLX[id];const sp=SHOP.find(s=>s[0]===id);if(sp)return Math.max(1,Math.floor(sp[1]/2));
 if(id==='iroglass')return 4;const t=IT[id][2],o=IT[id][3]||{};if('waxk'.includes(t))return 2+Math.floor((o.atk||o.def||0)/4);if(t==='f')return 1+Math.floor((o.hp||0)/15);if(t==='d')return 3;return 1}
let stab='b',ssel=null;
function openShop(){
 S.flags.shop=1;const r=shopRank(),k=cntA('coin');
 const opn=lv=>lv<=r;
 const zs=(a,b)=>zNo(a)-zNo(b);
 const sellList=[...new Set([...Object.keys(S.inv),...Object.keys(S.box||{})])].filter(id=>cntA(id)>0&&sellP(id)>0).sort(zs);
 const tabs=`<div class="tabs"><button data-a="Tb" class="${stab==='b'?'on':''}">かう</button><button data-a="Ts" class="${stab==='s'?'on':''}">うる</button></div>`;
 let h=`<div class="zd bx"><img class="bxim" src="${iconURL('coin')}" alt=""><div class="gr"><b style="font-size:15px;line-height:1.3">ウルル「${stab==='b'?'コインと とりかえるよ！':'いらない 物と とりかえるよ！'}」</b><span class="st">コイン ${k}こ${cntB('coin')?`（もちもの ${cnt('coin')}・ロッカー ${cntB('coin')}）`:''}</span><small>コアを もどすと、品物が ふえるよ</small></div></div>`;
 if(stab==='b')h+=mgrid(SHOP,([id,p,lv])=>opn(lv)?`<button data-a="S${id}" class="${ssel===id?'on':''}"><small class="zn">${zLabel(id)}</small><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n pr">コイン${p}</b>${cntA(id)?`<small class="k">${px('bag')}${cntA(id)}</small>`:''}</button>`:`<button class="no" data-a="nop"><img src="${iconURL(id)}" alt=""><small>？？？</small><small class="k">${lv===2?'あした？':'もっと あとで'}</small></button>`,'','ivg',0,0,[4,4]);
 else h+=mgrid(sellList,id=>`<button data-a="S${id}" class="${ssel===id?'on':''}"><small class="zn">${zLabel(id)}</small><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n pr">コイン${sellP(id)}</b><small class="k">${px('bag')}${cntA(id)}</small></button>`,'','ivg',0,0,[4,4]);
 let pop='';
 if(ssel){const id=ssel,buy=stab==='b',p=buy?(SHOP.find(s=>s[0]===id)||[0,0])[1]:sellP(id),have=cntA(id),eq=[S.w,S.arm,S.acc,S.ft].includes(id),canS=Math.max(0,have-(eq?1:0)),mxB=Math.floor(k/p);
  pop=`<div class="rpop" data-a="rx"><div class="rpc" data-a="nop"><img class="ri" src="${iconURL(id)}" alt=""><b class="rn">${nm(id)}</b><p>${ZD[id]||IT[id][1]}</p><span class="rhv">もっている 数：<b>${have}こ</b>${cntB(id)?`<small>（ロッカー ${cntB(id)}）</small>`:''}</span>
   <span class="rhv">${buy?'ねだん':'うると'}：<b>コイン ${p}こ</b></span>${shopMsg?`<p class="qok">${shopMsg}</p>`:''}
   <div class="rcb">${buy?`<button data-a="B1" ${mxB>=1?'':'disabled'}><b>1こ かう</b><small>コイン ${p}${k<p?`<br><span style="color:#c0281a">あと ${p-k}こ たりない</span>`:''}</small></button><button data-a="B5" class="q" ${mxB>=5?'':'disabled'}><b>5こ かう</b><small>コイン ${p*5}${k<p*5?`<br><span style="color:#c0281a">あと ${p*5-k}こ たりない</span>`:''}</small></button>`
   :`<button data-a="X1" ${canS>=1?'':'disabled'}><b>1こ うる</b><small>コイン ＋${p}</small></button><button data-a="XA" class="q" ${canS>=2?'':'disabled'}><b>ぜんぶ うる（${canS}こ）</b><small>コイン ＋${p*canS}${eq?'（そうび中の 1こは のこす）':''}</small></button>`}</div>
   <button class="lk" data-a="rx">もどる</button></div></div>`}
 shopMsg='';
 panel('ウルルの お店',tabs+`<div class="mbody">${h}</div>`+pop,a=>{
  if(a==='nop')return;if(a==='rx'){ssel=null;sfx('tap');openShop();return}
  if(a==='p-'){mpg--;sfx('tap');openShop();return}if(a==='p+'){mpg++;sfx('tap');openShop();return}
  if(a[0]==='T'){stab=a.slice(1);ssel=null;mpg=0;sfx('tap');openShop();return}
  if(a[0]==='S'){ssel=a.slice(1);sfx('tap');openShop();return}
  const id=ssel;if(!id)return;
  if(a[0]==='B'){const p=SHOP.find(s=>s[0]===id)[1],n=+a[1];if(cntA('coin')<p*n)return;takeA('coin',p*n);giveC(id,n);sfx('pick');shopMsg=`${nm(id)}を ${n}こ かった！`;FX.push({k:'num',x:P.x,y:P.y-26,t:.9,v:`${nm(id)} +${n}`,good:1})}
  if(a[0]==='X'){const p=sellP(id),eq=[S.w,S.arm,S.acc,S.ft].includes(id),mx=cntA(id)-(eq?1:0),n=a[1]==='A'?mx:Math.min(1,mx);if(n<=0)return;
   // うる 時は 物置・くらから 先に へらす
   let r=n;for(const kk of['box']){const B=S[kk];if(!B||!B[id])continue;const u=Math.min(B[id],r);B[id]-=u;r-=u;if(B[id]<=0)delete B[id]}if(r>0)take(id,r);
   giveC('coin',p*n);sfx('pick');shopMsg=`${n}こ うって、コイン ${p*n}こ もらった！`;if(!cntA(id))ssel=null}
  openShop();save()});
 $('pan').classList.add('menu');swipeFn=d=>{if(ssel)return;const nav=$('pbody').querySelector('.pnav');const pages=nav?+nav.querySelector('span').textContent.split('/')[1]:1;
  if(d>0&&mpg<pages-1)mpg++;else if(d<0&&mpg>0)mpg--;else if(d>0&&stab==='b'){stab='s';mpg=0}else if(d<0&&stab==='s'){stab='b';mpg=99}else return;sfx('tap');openShop();return 1};
 checkQuest();
}
let shopMsg='';

/* ===== 4〜7章の ぬし ===== */
function bossBar(m,d){if(d<230)$('boss').classList.add('on');$('boss').querySelector('b').textContent=(m.dream?'ゲームの ':'')+MONS[m.k][0];$('bbar').style.width=Math.max(0,m.hp/(m.hpM||MDEF[m.k].hp)*100)+'%'}
function bulTick(m,dt,dmg){for(const b of m.bul.slice()){b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;if(Math.hypot(b.x-P.x,b.y-(P.y-6))<9&&P.inv<=0){m.bul.splice(m.bul.indexOf(b),1);const dm=hurtP(dmg);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});continue}if(b.t<=0||block(Math.floor(b.x/TS),Math.floor(b.y/TS))&&!b.fire){m.bul.splice(m.bul.indexOf(b),1);FX.push({k:b.fire?'dust':'water',x:b.x,y:b.y,t:.5})}}}
function leash(m,dt,r){if(Math.hypot(m.x-m.home[0],m.y-m.home[1])>r){const dd=Math.hypot(m.home[0]-m.x,m.home[1]-m.y);move(m,(m.home[0]-m.x)/dd*50*dt,(m.home[1]-m.y)/dd*50*dt)}}
function hitP(m,atk,pow,txt){if(P.inv>0)return;const dm=hurtP(m.dream?atk+4:atk);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(P.x-m.x,P.y-m.y,pow,.4);if(txt)FX.push({k:'num',x:P.x,y:P.y-34,t:.9,v:txt,bad:1})}
function kaniAI(m,dt,d){bossSep(m);m.t-=dt;const D=MDEF.crane;
 if(m.sl){if(d<90){m.sl=0;S.flags.kaniSeen=1;m.st='walk';m.t=1.2;sfx('ouch');SHAKE=.3;say([['','ギギギギッ！ コンテナの むこうから 大きな クレーンガーが あらわれた！']],()=>checkQuest())}return}
 bulTick(m,dt,10);
 if(m.st==='walk'){const dx=P.x-m.x,dy=P.y-m.y;move(m,Math.sign(dx)*Math.min(Math.abs(dx),55*dt),Math.sign(dy)*Math.min(Math.abs(dy),22*dt));m.f=dx>0?1:-1;if(m.t<=0){m.n++;if(m.n%3===0){m.st='bub0';m.t=.6}else{m.st='raise';m.t=.7}}}
 else if(m.st==='raise'){if(m.t<=0){m.st='slam';m.t=.25;sfx('hit');SHAKE=.25;const hx=m.x+m.f*20;FX.push({k:'dust',x:hx,y:m.y,t:.6});if(Math.hypot(P.x-hx,P.y-m.y)<32)hitP(m,D.atk,300,'ガシッ！')}}
 else if(m.st==='slam'){if(m.t<=0){m.st='stuck';m.t=2.2;FX.push({k:'num',x:m.x,y:m.y-44,t:1,v:'ツメが ささった！'})}}
 else if(m.st==='stuck'){if(m.t<=0){m.st='walk';m.t=1.4}}
 else if(m.st==='bub0'){if(m.t<=0){const nb=m.rage?12:8;for(let i=0;i<nb;i++){const a=i/nb*6.28+(m.rage?T:0);m.bul.push({x:m.x,y:m.y-10,vx:Math.cos(a)*65,vy:Math.sin(a)*65,t:2})}sfx('water');m.st='walk';m.t=1.6}}
 leash(m,dt,140);bossBar(m,d)}
function batAI(m,dt,d){m.t-=dt;const D=MDEF.metrobot;
 if(m.sl){m.h=30;if(d<100){m.sl=0;S.flags.batSeen=1;m.st='fly';m.t=2;sfx('ouch');say([['','ガタンゴトン！ くらやみから 光る 電車が とんできた！']],()=>checkQuest())}return}
 if(m.st==='fly'){m.a=(m.a||0)+dt*1.6;const tx=P.x+Math.cos(m.a)*70,ty=P.y+Math.sin(m.a)*45;m.x+=(tx-m.x)*Math.min(1,dt*2);m.y+=(ty-m.y)*Math.min(1,dt*2);m.h=22+Math.sin(T*6)*3;m.f=P.x>m.x?1:-1;if(m.t<=0){m.st='dive0';m.t=.55}}
 else if(m.st==='dive0'){m.h=26;if(m.t<=0){const dd=d||1;m.dx=(P.x-m.x)/dd;m.dy=(P.y-m.y)/dd;m.st='dive';m.t=.55;sfx('swing')}}
 else if(m.st==='dive'){m.h=Math.max(0,m.h-dt*60);move(m,m.dx*210*dt,m.dy*210*dt);if(d<20)hitP(m,D.atk,260,'ブオーッ！');if(m.t<=0&&m.rage&&!m.dbl){m.dbl=1;m.st='dive0';m.t=.3}else if(m.t<=0){m.dbl=0;m.st='tired';m.h=0;const tm=cntA('headlight');m.t=tm?2.5:2.1;if(tm)FX.push({k:'num',x:m.x,y:m.y-36,t:1,v:'まぶしくて 目を 回した！'})}}
 else if(m.st==='tired'){m.h=0;if(m.t<=0){m.st='fly';m.t=1.2+Math.random()*.6}}
 unstick(m);bossBar(m,d)}
function tokaAI(m,dt,d){bossSep(m);m.t-=dt;const D=MDEF.mother;
 if(m.sl){if(d<100){m.sl=0;S.flags.tokaSeen=1;m.st='walk';m.t=1.2;sfx('ouch');SHAKE=.4;say([['','ビー！ ビー！ 大きな コンピューター「マザー」が 目を さました！']],()=>checkQuest())}return}
 bulTick(m,dt,13);if(m.st==='bari'){bariTick(m,dt);bossBar(m,d);return}
 if(m.st==='walk'){const dx=P.x-m.x,dy=P.y-m.y,dd=d||1;move(m,dx/dd*40*dt,dy/dd*40*dt);m.f=dx>0?1:-1;if(m.t<=0){m.n++;if(m.n%3===0){m.st='rush0';m.t=.7}else{m.st='spit0';m.t=.5}}}
 else if(m.st==='spit0'){if(m.t<=0){const a0=Math.atan2(P.y-6-(m.y-12),P.x-m.x);for(const da of(m.rage?[-.6,-.4,-.2,0,.2,.4,.6]:[-.4,-.15,.15,.4]))m.bul.push({x:m.x,y:m.y-12,vx:Math.cos(a0+da)*85,vy:Math.sin(a0+da)*85,t:2.2,fire:1});sfx('swing');m.st='walk';m.t=1.3}}
 else if(m.st==='rush0'){if(m.t<=0){const dd=d||1;m.dx=(P.x-m.x)/dd;m.dy=(P.y-m.y)/dd;m.st='rush';m.t=.9;m.f=m.dx>0?1:-1;sfx('ouch')}}
 else if(m.st==='rush'){const sp=190*dt,ox=m.x,oy=m.y;move(m,m.dx*sp,m.dy*sp);if(d<24)hitP(m,D.atk,380,'ドーン！');if(Math.hypot(m.x-ox,m.y-oy)<sp*.4||m.t<=0){m.st='tired';m.t=2.4;FX.push({k:'dust',x:m.x,y:m.y-8,t:.6})}}
 else if(m.st==='tired'){if(m.t<=0){m.st='walk';m.t=1}}
 leash(m,dt,160);bossBar(m,d)}

/* ===== エンディング ===== */
function endingScene(cb){let o=$('end');if(!o){o=document.createElement('div');o.id='end';o.innerHTML='<canvas class="ec" width="150" height="62"></canvas><div class="et"></div><small>タップで つぎへ</small>';$('game').appendChild(o)}
 const L=['柱の 前で、マザーの 声が 聞こえた。','「わたしは みんなを まもりたかった。でも、長い 時間で こわれて しまったのです。」','「やさしい 心だけは、小さな ロボットに うつして、にがしました。それが、ピコ……。」','ピコ「たくみ、たのしかった です。ピコは、マザーの 中に かえります。……また、あしたね。」','7つの コアが、いっせいに 光った。町の 明かりが、ひとつ、また ひとつ。','つぎの 朝……。「ピピッ！ おはよう ございます、たくみ！」','ぼうけん！村づくり2！<br><b>おしまい</b>','これからも 町づくりは つづくよ！'];
 let i=-1;const nx=()=>{i++;if(i>=L.length){o.classList.remove('on');o.onpointerdown=null;bgmTo(mapTune());cb&&cb();return}o.querySelector('.et').innerHTML=L[i];o.querySelector('.et').style.animation='none';void o.offsetWidth;o.querySelector('.et').style.animation='';if(i===6)sfx('fanfare');const cv=o.querySelector('.ec'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;cv.style.opacity=1;clearInterval(o.jt);const dr=()=>{if(!o.classList.contains('on')){clearInterval(o.jt);return}const t=performance.now()/1000;g.clearRect(0,0,150,62);
  if(i<4){const b=Math.sin(t*2)*2;g.globalAlpha=.25;g.fillStyle='#ff8ad0';g.beginPath();g.arc(75,30,28+b,0,7);g.fill();g.globalAlpha=1;if(i<2)g.drawImage(MOTHERB[0],75-32,6);if(i>=2){g.drawImage(MOTHERB[0],8,6);const p=PICO.d[Math.floor(t*3)%2];g.imageSmoothingEnabled=false;g.drawImage(p,92,14+b,p.width*2,p.height*2)}return}
  for(let k=0;k<13;k++){const h=18+Math.floor(hsh(k,3)*26),x=k*12-2;g.fillStyle=['#2a3050','#343a60','#283a58'][k%3];g.fillRect(x,54-h,11,h);for(let q=0;q<h/6-1;q++)for(let w=0;w<2;w++)if(i>4||hsh(k*5+w,q)<Math.min(1,(performance.now()-o.t0)/2600)){g.fillStyle=['#ffe08a','#7af0ff','#ff9ad8'][(k+q+w)%3];g.fillRect(x+2+w*4,54-h+3+q*6,3,3)}}
  g.fillStyle='#5c6272';g.fillRect(0,54,150,8);if(i>4){const a=(t*22)%190-20,b2=170-(t*17)%200;for(const[x,y,c]of[[a,8,'#ff5a7a'],[b2,16,'#5ac8ff']]){g.fillStyle='#140c18';g.fillRect(x,y,11,4);g.fillStyle=c;g.fillRect(x+1,y,9,3);g.fillStyle='#fff';g.fillRect(x+3,y-1,4,2)}
   const row=[GADS.d[0],RORO_S.d[0],MIOS.d[0],PICO.d[0],TK.d[0],OJIS.d[0],HANAS.d[0],BOY.d[0],MONK[0]];row.forEach((s,k)=>{const j=(Math.floor(t*4)+k)%2?-3:0;g.drawImage(s,Math.round(75-row.length*8+k*16),61-s.height+j)})}};dr();o.jt=setInterval(dr,90)};
 o.classList.add('on');o.t0=performance.now();if(S.snd!==0){playing=-1;play(9)}o.onpointerdown=e=>{e.stopPropagation();e.preventDefault();if(performance.now()-o.t0<700)return;o.t0=performance.now();nx()};nx()}

/* ===== ひろばの 人たち（コアを もどすと やってくる） ===== */
const VDEF=[
 {n:'駅長さん',hx:-5,hy:-3,g:['coin',5],when:()=>coreOn('metro'),gl:'これは むかしの コインだよ。お店で 使えるらしい。',l:['やあ、たくみくん。わたしは この 駅の 駅長だ。電車が うごいて、ほんとうに うれしいよ。','むかしは 1日に 100本の 電車が 走っていたんだよ。','時間どおりが いちばん。でも、たまには のんびりも いいね。']},
 {n:'コックさん',hx:4,hy:-3,g:['gohan',3],when:()=>coreOn('minato'),gl:'これ、できたてよ。めしあがれ！',l:['いい 水と、いい ざいりょう。それだけで りょうりは おいしく なるの。','ここに お店を 出せたら すてきね。','オレンジを かくし味に つかうと、カレーが おいしく なるのよ。']},
 {n:'ちびっ子',hx:0,hy:4,g:['glass',4],when:()=>coreOn('metro'),gl:'ぴかぴかの ガラス、あげる！',l:['ねえねえ！ ボスを たおしたって ほんと？','ぼくも 大きく なったら、ぼうけんする！','かくれんぼなら まけないよ！']},
 {n:'大工さん',hx:4,hy:2,g:['tekkotsu',5],when:()=>coreOn('dome'),gl:'鉄こつだ。家づくりに つかいな！',l:['よう！ 家を ふやすなら、おれに まかせな。','電車を 家に するとは、いい アイデアだ！','花の ある 町は いいねえ。']},
 {n:'たびの 商人',hx:-6,hy:1,g:['rarechip',1],when:()=>coreOn('dump')&&S.day>S.flags.core_dump,gl:'これは あいさつの しるしだよ。とっておいて！',l:['やあ！ わたしは たびの 商人。遠くから この 町の 明かりが 見えてね。','遠くの いろんな 町を まわっているんだ。','めずらしい 物が あったら 見せておくれ。']},
 {n:'うんてんしゅさん',hx:7,hy:-1,g:['fonigiri',3],when:()=>coreOn('odori'),gl:'おべんとうの のこりだよ。どうぞ！',l:['ひろば行き、とうちゃく〜！ バスの うんてんしゅです。','大通りの 信号、ぴかぴかに なったねえ。','安全うんてんが いちばん だよ。']},
 {n:'はかせ',hx:2,hy:-2,g:['properabadge',1],when:()=>coreOn('tower'),gl:'わしの 作った バッジじゃ。もっていくと いい。',l:['たくみ、よく がんばったのう。わしの じまんの まごじゃ。','ピコを 見ていると、マザーの やさしい 声を 思い出すんじゃ。','さて、つぎは 何を 作ろうかのう。わくわく するわい。']},
];
function villOn(){return CUR==='machi'&&VDEF.some(d=>d.when())}
function villInit(){if(villInit.done&&villInit.map===CUR)return;villInit.done=1;villInit.map=CUR;VILLS.length=0;if(!villOn())return;
 vhLoad();VDEF.forEach((d,i)=>{if(!d.when())return;if(i===2&&S.sq&&S.sq.v_kakure===1&&(S.hide&&S.hide.n||0)<3)return;let hx=FIRE.x+d.hx,hy=FIRE.y+d.hy;for(let r=0;r<6&&block(Math.floor(hx),Math.floor(hy));r++){hx+=(i%2?1:-1);hy+=1}VILLS.push({i,x:hx*TS+8,y:hy*TS+10,hx:hx*TS+8,hy:hy*TS+10,dir:'d',t:Math.random()*2,vx:0,vy:0,mv:0})})}
const VILLS=[];
function villTick(dt){if(!villOn()||isNight()||DF.on){VILLS.length=0;villInit.done=0;return}const kh=!!(S.sq&&S.sq.v_kakure===1&&(S.hide&&S.hide.n||0)<3);if(villTick.kh!==kh){villTick.kh=kh;villInit.done=0}villInit();
 for(const v of VILLS){const nt=isNight();v.sl=0;if(nt){const d=Math.hypot(v.hx-v.x,v.hy-v.y);if(d>3){v.vx=(v.hx-v.x)/d*24;v.vy=(v.hy-v.y)/d*24;v.t=1}else{v.vx=v.vy=0;v.sl=1;v.dir='d'}}v.t-=dt;if(!nt&&v.t<=0){v.t=1+Math.random()*2.5;if(Math.random()<.45){v.vx=v.vy=0}else{const a=Math.random()*6.28;v.vx=Math.cos(a)*18;v.vy=Math.sin(a)*18;if(Math.hypot(v.x-v.hx,v.y-v.hy)>40){const d=Math.hypot(v.hx-v.x,v.hy-v.y);v.vx=(v.hx-v.x)/d*18;v.vy=(v.hy-v.y)/d*18}}}
  const nx=v.x+v.vx*dt,ny=v.y+v.vy*dt;if(!block(Math.floor(nx/TS),Math.floor(ny/TS))&&Math.hypot(nx-P.x,ny-P.y)>10){v.x=nx;v.y=ny}else{v.vx=v.vy=0}
  v.mv=Math.abs(v.vx)+Math.abs(v.vy)>1;if(v.mv)v.dir=Math.abs(v.vx)>Math.abs(v.vy)?(v.vx>0?'r':'l'):(v.vy>0?'d':'u')}}
function talkVill(i){{const v=VILLS.find(v=>v.i===i);if(v&&v.sl&&!(T-(talkVill.w||0)<20&&talkVill.wi===i)){talkVill.w=T;talkVill.wi=i;say([[VDEF[i].n,'……ふわぁ。むにゃむにゃ……あ、たくみか。']],()=>talkVill(i));return}}if(S.flags.vt&&S.flags.vt[i]&&sqTalk('v'+i))return;const d=VDEF[i],v=VILLS.find(v=>v.i===i);if(v){v.vx=v.vy=0;v.t=3;v.dir=P.y<v.y-4?'u':P.x>v.x+6?'r':P.x<v.x-6?'l':'d'}
 S.flags.vt=S.flags.vt||{};const first=!S.flags.vt[i];S.flags.vt[i]=(S.flags.vt[i]||0)+1;
 if(first){owe([d.g]);say([[d.n,d.l[0]],[d.n,d.gl||'これは おれいだよ。うけとって！']],()=>{payOwe();sfx('piro');toast(IT[d.g[0]][0]+' ×'+d.g[1]+' もらった！');save();if(sqAvail('v'+i))whenFree(()=>sqTalk('v'+i))});return}
 const rm=sqRemind('v'+i);if(i===1&&S.vh&&S.vh[1]){say([[d.n,rm?'「'+sqActive('v1').t+'」の こと、おねがいね！':'りょうり屋さんへ ようこそ！']],()=>openCook());return}
 say([[d.n,rm?rm.replace(/^「[^」]*」/,'')+'……おねがいね！':d.l[1+S.flags.vt[i]%(d.l.length-1)]]])}
function villArrive(cb){if(S.flags.vill){cb&&cb();return}S.flags.vill=1;villInit.done=0;(cb?f=>f():whenFree)(()=>say([['@pico','ピピッ！ おはよう ございます、たくみ！'],['たくみ','ピコ……！？ ピコだ！！'],['@pico','マザーが「みんなの ところへ 行きなさい」と 言って くれました。'],['はかせ','はっはっは。わしも この 町で くらす ことに したぞ。よろしくな、たくみ。'],['たくみ','やったー！ みんなで いっしょに、もっと 町を 大きく しよう！']],()=>{save();cb&&cb()}))}
