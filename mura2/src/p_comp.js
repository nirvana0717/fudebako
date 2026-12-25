/* ===== マップの 出入り ===== */
const ARRV={dome:()=>'うわあ……木が いっぱい！ 大きな 温室だ。どこかで「ピーピー」って 音が する！',dump:()=>S.ft==='spike'?'オイルだらけの ゴミすて場だ。スパイク ブーツなら へっちゃら！':cnt('spike')?'うわっ、オイルの ぬかるみだ！ 下の「くつ」の マスで スパイク ブーツを はこう！':'うわっ、オイルで 足が とられる……！',minato:()=>S.comp.b1?'港に ついた！':'港に ついた！ あれ……？ 水べの 西に、だれか たおれている！',metro:()=>'まっくらだ……。ヘッドライトの 明かりだけが たよりだ。',reitou:()=>!WARM.includes(S.arm)&&WARM.some(k=>cnt(k)>0)?'まっしろだ……！ さむい！ 下の「ふく」の マスで、あたたかい スーツに きがえよう。':'まっしろだ……！ 番犬ロボに 気をつけよう。',tower:()=>S.ft!=='heatboots'&&cnt('heatboots')?'あつい……！ 下の「くつ」の マスで、たいねつ ブーツに はきかえよう。':'あつい……！ のどが すぐ かわく。水を もってこよう。'};
function goMap(id,at,quiet){
 if(id==='ie')applyIe();syncMap();linkMap(id);P.kb=null;P.ax=null;P.stunT=0;
 const D=MAPS[id];if(!mapState(id).seen){mapState(id).seen=1;if(ARRV[id]&&!quiet)setTimeout(()=>{if(CUR===id&&!talking()){if(mono.on)mono.q.unshift(ARRV[id]());else monoNow(ARRV[id]());mono.lockT=Date.now()+2600}},900);spawnDropsFor(id);linkMap(id)}
 if(at){P.x=at[0]*TS;P.y=at[1]*TS}else if(id==='machi'){P.x=(FIRE.x+.5)*TS;P.y=(FIRE.y+1.6)*TS}
 unstick(P);SHOTS.length=0;FX.length=0;initMobs();buildMM();reveal();
 P.trail=[];for(const c of compHere())if(c.party){c.x=P.x;c.y=P.y+10;c.trail=[];c.worry=0}{let j=0;for(const c of compHere())if(c.party){c.x=P.x+(j%2?14:-14);c.y=P.y+(id==='ie'?-12:10);j++}}
 zoneBanner.z=null;render.low=undefined;
 if(id==='ie')ieEnter();if(PLACE)endPlace();if(id==='odori'&&QUESTS[S.q]&&QUESTS[S.q].t==='食べ物を さがそう'&&!S.flags.boarScare)setTimeout(boarScene,900);
 if(!quiet){toast(D.n);bgmTo(mapTune())}
}
function checkExit(){
 if(faint.on||checkExit.busy)return;
 if(qFlow()||talking()||ON('qb')||ON('tut'))return;
 if(PLACE&&CUR==='ie'){const e0=MAPS.ie.exits.find(e=>P.x/TS>e.x-.5&&P.x/TS<e.x+e.w+.5&&P.y/TS>e.y-.8);if(e0){P.y=Math.min(P.y,(e0.y-.9)*TS);unstick(P);if(!(checkExit.pt>T)){checkExit.pt=T+3;monoNow('家具を もったままじゃ 外に 出られない！')}}return}
 for(const e of MAPS[CUR].exits){
  if(e.on&&!e.on())continue;const tx=P.x/TS,ty=(P.y-2)/TS;
  if(tx>=e.x&&tx<e.x+e.w&&ty>=e.y-.4&&ty<e.y+e.h+.4){
   const ql=XLOCK[e.to]&&S.q<QI(XLOCK[e.to]);const bl=e.to==='odori'&&S.flags.boarScare&&S.q<QI('ロボット たいじ');if(e.need&&!e.need()||ql||bl){if(e.y<1)P.y+=10;else if(e.x<1)P.x+=10;else if(e.x>=MAPS[CUR].W-2)P.x-=10;else if(e.y+e.h<MAPS[CUR].H-1){P.y=(e.y+e.h)*TS+14}else P.y-=10;unstick(P);P.ax=null;sfx('ng');say(bl&&!(e.need&&!e.need())?[['たくみ','大通りには あの あばれローダーが いる……。ぶきが ないと あぶない！'],['たくみ',notYet()]]:[['たくみ',e.need&&!e.need()?e.no:notYet()]]);return}
   checkExit.busy=1;$('fade').classList.add('on');
   setTimeout(()=>{goMap(e.to,e.at);$('fade').classList.remove('on');checkExit.busy=0;checkQuest();save()},450);return}
 }
}
// はじめて 着いた ときの ひとりごと
const ZARR={'がれき通り':'ガラクタが いっぱい！ ここで ガラクタを 集められそうだ。','ガラクタ山':'ガラクタの 山が いっぱい！ ぬのきれや コードが とれそうだ。'};
// ゾーンに 入ったら 名前を 出す
function zoneBanner(){
 const z=curZone(),n=z?z.n:null;if(n&&S){S.flags.zv=S.flags.zv||{};if(!S.flags.zv[n]&&ZARR[n])setTimeout(()=>monoNow(ZARR[n]),600);S.flags.zv[n]=1}if(n===zoneBanner.z)return;if(n&&($('pan').classList.contains('on')||talking()))return;zoneBanner.z=n;if(!n)return;
 const b=$('zn');b.textContent=n;b.classList.remove('on');void b.offsetWidth;b.classList.add('on');
}

/* ===== ダメージ（毛皮のふくで へる） ===== */
let FIGHT_T=-9;function hurtP(atk){{const bm=(typeof MOBS!=='undefined'?MOBS:[]).find(m=>m.hp>0&&MDEF[m.k]&&MDEF[m.k].boss&&!m.dream&&Math.hypot(m.x-P.x,m.y-P.y)<320);if(bm){const lk=(BREC[MDEF[bm.k].map]||0)-(S.str||0);if(lk>0)atk=Math.round(atk*(1+.1*Math.min(4,lk)));else if(lk<0)atk=Math.round(atk*(1-.08*Math.min(5,-lk)))}}FIGHT_T=T;S.hurtT=T;const def=adef(S.arm)+(S.acc&&IT[S.acc]&&IT[S.acc][3]&&IT[S.acc][3].def||0);const dm=Math.max(1,atk-def);S.hp=Math.max(0,S.hp-dm);P.inv=1;sfx('ouch');if(navigator.vibrate)try{navigator.vibrate(60)}catch(e){}return dm}

/* ===== 仲間 ===== */
const GNAMES=['ミナ','ヒカリ','サキ','ユイ','リコ','ノノ','モモ','アヤ'];
const G1=()=>S.comp.g1?S.comp.g1.name:'女の子';
// いまの マップに いる 仲間
function compHere(){const r=[];for(const k in S.comp){const c=S.comp[k];if(!c)continue;if(c.party||(c.home===CUR&&!(CUR==='machi'&&isNight())))r.push(c)}return r}
function rescue(){
 if(!cnt('nipper')){say([['？？？','たすけてー！ あみに からまって うごけないの！'],['たくみ','あみが かたくて ほどけない……。'],['たくみ','ニッパーが あれば 切れそうだ！'],['たくみ','工作台で、ギザギザ鉄と コードを あわせて「ニッパー」を 作ろう！']]);S.flags.needKnife=1;return}
 sfx('chop');
 const name=GNAMES[Math.floor(Math.random()*GNAMES.length)];
 S.comp.g1={name,party:1,home:'machi',farm:1,x:HP.trap.x*TS+8,y:HP.trap.y*TS+12,trail:[],cd:0,kind:'girl'};
 FX.push({k:'poof',x:HP.trap.x*TS+8,y:HP.trap.y*TS+6,t:.5});
 say([['たくみ','ニッパーで あみを 切った！'],[name,'ふう……たすかった！ ありがとう！'],[name,`わたし、${name}。あなたは？`],['たくみ','ぼくは たくみ。'],[name,'たくみくん、よろしくね！ わたしも いっしょに 行く！'],['',`${name}が 仲間に なった！（はじめて はなす時に 名前を かえられるよ）`]],()=>{sfx('quest');checkQuest();save()});
}
function loveUp(c,n){const a=c.love||0,b=Math.min(10,a+n);c.love=b;if(a<5&&b>=5)setTimeout(()=>toast(c.name+'と なかよしに なった！ おくりものが ふえるよ'),400);if(a<10&&b>=10)setTimeout(()=>toast(c.name+'と さいこうの なかよし！ おくりものが もっと ふえるよ'),400)}
function talkComp(c){
 if(sqTalk(c.kind==='boy'?'b1':'g1'))return;
 const inVil=CUR==='machi',first=!c.nmDone;c.nmDone=1;if(c.ld!==S.day){c.ld=S.day;loveUp(c,1)}save();
 const snk=Object.keys(S.inv).filter(k=>IT[k]&&IT[k][2]==='f'&&!RAW.includes(k)&&!IT[k][3].cure&&S.inv[k]>0).sort((a,b)=>(isHot(b)-isHot(a))||S.inv[b]-S.inv[a])[0],lv=c.love||0;
 const lines=c.kind==='boy'?['ぼく、ガラクタを なげるのは とくいなんだ！','中央タワーの ふもとの 町、みんな ぶじかなあ……','たくみの 町、いい 町だね！','いつか ぼくも 家を たてたいな。']:['いい 天気だね！','おなかが すいたら、あつあつの ピザが いちばんだよ。','畑の 世話なら まかせて！','わたしの おばあちゃんは むかしの きかいに くわしかったの。'];
 panel(c.name,`<p class="pp">「${lines[Math.floor(Math.random()*lines.length)]}」</p>
  ${c.party?(inVil?'<button class="big" data-a="stay">町で まっていて（'+(c.kind==='boy'?'荷物を キャッチして 荷物ボックスに 入れてくれる':'畑の しごとを してくれる')+'）</button>':'<p class="pp">町に もどったら、町で まってもらうことも できるよ。</p>'):'<button class="big" data-a="go">いっしょに 行こう！</button>'}
  <div class="lov"><b>なかよし</b>${[...Array(10)].map((_,i)=>`<i class="${i<lv?'on':''}"></i>`).join('')}<small>${lv>=10?'さいこう！':lv>=5?'なかよし！':''}</small></div>
  ${snk&&c.gd!==S.day?`<button class="big b" data-a="snack">おやつを あげる（${nm(snk)}）</button>`:''}
  ${first?`<p class="pp">仲間の 名前（かえられるのは 今だけ）</p><div class="ren"><input id="rn" maxlength="6" value="${c.name}" aria-label="名前"><button data-a="ren">かえる</button></div>`:''}
  ${sqRemind(c.kind==='boy'?'b1':'g1')?`<p class="pp sqr">たのまれごと ${sqRemind(c.kind==='boy'?'b1':'g1')}</p>`:''}
  <p class="pp" style="font-size:13px">${c.kind==='boy'?'男の子は ガラクタなげが とくい。いっしょに いると ガラクタを たくさん なげて くれるよ。':'女の子は 畑の 世話が とくい。いっしょに いると ガラクタを なげて てつだってくれるよ。'}</p>`,a=>{
  if(a==='stay'){c.party=0;c.home='machi';c.x=(FIRE.x+2)*TS;c.y=(FIRE.y+1)*TS;closePanel();say([[c.name,c.kind==='boy'?'うん！ 町で 荷物を キャッチして、荷物ボックスに 入れておくね。気をつけて！':'うん！ 町で 畑の 世話を してるね。気をつけて！']]);save()}
  if(a==='snack'&&snk){take(snk,1);c.gd=S.day;closePanel();sfx('pick');say([[c.name,nm(snk)+'？ わあ、ありがとう！ おいしい！']],()=>{loveUp(c,2);save()});return}
  if(a==='go'){c.party=1;c.trail=[];closePanel();say([[c.name,'やったー！ いっしょに 行こう！']]);save()}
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
  if(c.party){const tp0=P.trail[Math.max(0,P.trail.length-8-i*7)]||[P.x,P.y];const tp=Math.hypot(tp0[0]-P.x,tp0[1]-P.y)<20?[P.x+(i%2?14:-14),P.y+10]:tp0;const dx=tp[0]-c.x,dy=tp[1]-c.y,d=Math.hypot(dx,dy);
   if(d>140){c.x=P.x;c.y=P.y+8}else if(d>4){const sp=Math.min(d,(d>40?110:70)*dt);const ox=c.x,oy=c.y;c.x+=dx/d*sp;c.y+=dy/d*sp;if(CUR==='ie'&&!freeAt(c,c.x,c.y)&&freeAt(c,ox,oy)){c.x=ox;c.y=oy}c.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');c.mv=1}
   // 近くの 動物に 石を なげて てつだう
   c.cd=(c.cd||0)-dt;if(c.cd<=0){let tg=null,bd=80;for(const m of MOBS){if(m.st==='idle'&&m.sl)continue;const dd=Math.hypot(m.x-c.x,m.y-c.y);if(dd<bd){bd=dd;tg=m}}
    if(tg&&(tg.angry||tg.st||Math.hypot(tg.x-P.x,tg.y-P.y)<60)){c.cd=c.kind==='boy'?1.1:1.8;const dd=bd||1;SHOTS.push({x:c.x,y:c.y-8,vx:(tg.x-c.x)/dd*160,vy:(tg.y-6-c.y+8)/dd*160,t:.7,id:'junk',dmg:2,comp:1,nodrop:1});sfx('swing')}else c.cd=.4}
  }else{ // 村で まっている：たき火の まわりを ぶらぶら
   c.sl=0;if(isNight()){c.wt=1;if(c.sx==null){c.sx=c.x;c.sy=c.y}c.tx=c.sx;c.ty=c.sy;if(Math.hypot(c.tx-c.x,c.ty-c.y)<=3){c.sl=1;c.dir='d';i++;continue}}else{c.sx=null}
   c.wt=(c.wt||0)-dt;if(c.wt<=0){c.wt=2+Math.random()*3;c.tx=(FIRE.x+1+Math.random()*4)*TS;c.ty=(FIRE.y-1+Math.random()*4)*TS}
   const dx=c.tx-c.x,dy=c.ty-c.y,d=Math.hypot(dx,dy);if(d>3){const sp=Math.min(d,30*dt);const ox=c.x,oy=c.y;c.x+=dx/d*sp;c.y+=dy/d*sp;if(!freeAt(c,c.x,c.y)){c.x=ox;c.y=oy;c.wt=0}c.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');c.mv=1}
  }
  i++;
 }
}

/* ===== きょだいイノシシ ===== */
const bossNear=()=>MOBS.some(m=>m.st&&!m.sl&&Math.hypot(m.x-P.x,m.y-P.y)<200);const BOSST={odori:18,dome:19,dump:20,minato:5,metro:6,reitou:7,tower:8};const bossTune=()=>bossNear()&&BOSST[CUR]||4;
function inPond(x,y){return((x/TS-14.5)/4.8)**2+((y/TS-3.8)/2.4)**2<1}
function bossSep(m){if(m.sl||m.st==='dive'||m.st==='rise'||m.st==='dash'||m.st==='lunge')return;const dd=Math.hypot(m.x-P.x,m.y-P.y),R=m.k==='gabu'?20:18;if(dd<R){const ux=dd?(P.x-m.x)/dd:1,uy=dd?(P.y-m.y)/dd:0;move(P,ux*(R-dd),0);move(P,0,uy*(R-dd))}}
function waniAI(m,dt,d){bossSep(m);
 m.t-=dt;const D=MDEF.gabu;
 if(m.sl){if(d<90){m.sl=0;S.flags.waniSeen=1;m.st='dive';m.t=1.5;sfx('ouch');say([['','メキメキッ！ 花だんの 池から 大きな 目が こちらを 見ている……！']],()=>checkQuest())}else{m.x=m.home[0]+Math.sin(T*.4)*30;m.y=m.home[1]+Math.cos(T*.3)*8}return}
 const q=QUESTS[S.q];
 if(m.st==='dive'){ // もぐって 近よる
  const tx=Math.max(10.5*TS,Math.min(18.5*TS,P.x)),ty=Math.max(2*TS,Math.min(5.6*TS,P.y-10));const k=40*dt,dd=Math.hypot(tx-m.x,ty-m.y)||1;const nx=m.x+(tx-m.x)/dd*Math.min(k,dd),ny=m.y+(ty-m.y)/dd*Math.min(k,dd);if(inPond(nx,ny)){m.x=nx;m.y=ny}
  m.f=P.x>m.x?1:-1;if(m.t<=0&&d<78){m.st='rise';m.t=.7;sfx('water')}}
 else if(m.st==='rise'){if(m.t<=0){const dd=d||1;m.dx=(P.x-m.x)/dd;m.dy=(P.y-m.y)/dd;m.f=m.dx>0?1:-1;m.st='lunge';m.t=.45;sfx('ouch');FX.push({k:'water',x:m.x,y:m.y,t:1})}}
 else if(m.st==='lunge'){const sp=190*dt,nx=m.x+m.dx*sp,ny=m.y+m.dy*sp,tx=Math.floor(nx/TS),ty=Math.floor(ny/TS);
  if(block(tx,ty)&&MAP[ty]&&MAP[ty][tx]!=='L'){m.st='stun';m.t=2.6;sfx('hit');FX.push({k:'dust',x:m.x,y:m.y-6,t:.6})}else{m.x=nx;m.y=ny}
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
 if(m.sl){if(d<(m.k==='lion'?95:70)&&(S.comp.g1||m.dream)){m.sl=0;m.st='wind';m.t=1;if(m.k==='lion'){S.flags.mamSeen=1;SHAKE=.4}say([['',m.k==='lion'?'ガオオオオーン！！ こおりの 中から コオリオンが 立ちあがった！':'ブルドガンが 目を さました！']])}return} // ねている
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
 if(m.dream){MOBS.splice(MOBS.indexOf(m),1);FX.push({k:'dust',x:m.x,y:m.y-8,t:1});$('boss').classList.remove('on');S.flags['dd_'+D.map]=1;for(let i=0;i<5;i++)S.drops.push({id:'coin',x:m.x+(Math.random()*30-15),y:m.y+(Math.random()*12-6),lt:1});S.mk[m.k]=(S.mk[m.k]||0)+1;sfx('quest');bgmTo(mapTune());say([['',`ゆめの ${MONS[m.k][0]}を たおした！`],['たくみ','ちょうろうに ほうこく しよう！']],()=>save());return}
 MOBS.splice(MOBS.indexOf(m),1);FX.push({k:'dust',x:m.x,y:m.y-8,t:1});$('boss').classList.remove('on');
 for(const[id]of D.drop){if(D.boss){give(id,1,1);continue}let x=m.x+(Math.random()*24-12),y=m.y+(Math.random()*10-5);if(block(Math.floor(x/TS),Math.floor(y/TS))){x=(m.home?m.home[0]:14.5*TS)+(Math.random()*24-12);y=m.home?m.home[1]:7.6*TS}S.drops.push({id,x,y,lt:1})}
 S.boss[D.map]=S.day;if(D.map==='odori')openNorth();if(D.map==='dome')openWest();S.mk[m.k]=(S.mk[m.k]||0)+1;if(S.mk[m.k]===1)zkNew('m',m.k);sfx('quest');bgmTo(mapTune());
 {const b=S.comp.b1?S.comp.b1.name:'？？？';const ME={minato:['metro',[[b,'やったね！ たくみ、すごい！'],[b,'そうだ……港の おくの 入り口は、タワーの 下まで つづく 地下鉄なんだ。'],[b,'町の 人が かいた 地下鉄の 地図、もってるよ。あげる！']]],metro:['reitou',[['たくみ','車こに、古い 電子カードの 地図が おちていた……！'],['たくみ','地下鉄の 先は「こおりの タワー」に つづいているみたい！']]],reitou:['tower',[['たくみ','コオリオンの いた 所に、古い 地図が あった。'],['たくみ','この 北に……中央タワーが ある！']]],dome:['dump',[['たくみ','あれ？ 花だんの そばに 何か ひっかかってる……。'],['たくみ','カードだ……地図が うつってる！'],['たくみ','西の ほうの 地図だ。「ゴミすて場」って いう ところが あるみたい！']]]}[D.map];
  const ev=ME&&!(S.maps&&S.maps[ME[0]])?ME:null;checkQuest.busy=1;
  say([['',`${MONS[m.k][0]}を たおした！`]].concat(ev?ev[1]:[]),()=>{checkQuest.busy=0;if(ev)getChizu(ev[0]);save();checkQuest()})}
}

/* ===== どうくつの 倉庫 ===== */
const MAXC=20; // 1しゅるい 20こまで もてる
const capOf=id=>99999;
let btab='in',bsel=null;
let bkey='box';const isKura=()=>bkey==='kura',kuraOk=id=>IT[id]&&(IT[id][2]==='s'||CROPS.includes(id));
function openBox(k){if(k)bkey=k;
 S[bkey]=S[bkey]||{};const IK=bkey==='ikesu';if(IK)btab='out';const SB=S[bkey],WN=IK?'荷物ボックス':isKura()?'くら':'倉庫';
 const zs=(a,b)=>zNo(a)-zNo(b);const bag=Object.keys(S.inv).filter(k=>cnt(k)>0&&IT[k]&&(!isKura()||kuraOk(k))).sort(zs),box=Object.keys(SB).filter(k=>SB[k]>0&&IT[k]).sort(zs);
 const tot=box.reduce((a,k)=>a+SB[k],0);
 const list=btab==='in'?bag:box;if(bsel&&!list.includes(bsel))bsel=null;
 const tabs=IK?`<p class="pp sm">${S.comp.b1?S.comp.b1.name:'レン'}が キャッチした 荷物が 入っているよ。タップして 出してね。</p>${Object.values(S.ikesu||{}).some(v=>v>0)?'<button class="big b" data-a="YAKI">1こ あたためて すぐ 食べる</button>':''}`:`<div class="tabs"><button data-a="Tin" class="${btab==='in'?'on':''}">しまう（もちもの ${bag.length}）</button><button data-a="Tout" class="${btab==='out'?'on':''}">とりだす（${WN} ${box.length}）</button></div>`;
 let h='';
 if(bsel){const inB=SB[bsel]||0,inI=cnt(bsel),room=capOf(bsel)-inI;
  h+=`<div class="zd bx"><img src="${iconURL(bsel)}" alt=""><div class="gr"><b>${nm(bsel)}</b><span class="bxc"><span>${px('bag')} もちもの <b>${inI}</b></span><span>${px('box')} ${WN} <b>${inB}</b></span></span><small>${ZD[bsel]||IT[bsel][1]}</small></div>
   <div class="bxb">${btab==='in'?`<button data-a="i1${bsel}" ${inI?'':'disabled'}>1こ しまう</button><button data-a="ia${bsel}" ${inI?'':'disabled'}>ぜんぶ</button>`:`<button data-a="o1${bsel}" ${inB&&room>0?'':'disabled'}>1こ 出す</button><button data-a="oa${bsel}" ${inB&&room>0?'':'disabled'}>もてるだけ</button>`}</div></div>`}
 else if(btab==='in'&&bag.length&&!isKura())h+=`<div class="zd bx ball"><div class="gr"><b>まとめて しまう</b><button class="kf ${S.flags.keepFood?'on':''}" data-a="KF">${S.flags.keepFood?'☑':'☐'} 食べ物は のこす</button></div><button class="bab" data-a="BALL">そうび いがい<br>ぜんぶ しまう</button></div>`;
 else h+=`<div class="zd bx"><img class="bxim" src="${pxURL('box')}" alt=""><div class="gr"><b>${IK?'荷物ボックス':isKura()?'作物の くら':'しまう ばしょ'}</b><span class="st">しまった 数 ${tot}こ（${box.length}しゅるい）</span><small>${btab==='in'?'しまいたい 物を タップしてね。':'出したい 物を タップしてね。'}${box.length&&S.comp&&Object.keys(S.comp).length?' 仲間も ときどき 入れてくれるよ。':''}</small></div></div>`;
 h+=mgrid(list,id=>{const n=btab==='in'?cnt(id):SB[id];const sub=btab==='in'?(SB[id]?`${px('box')}${SB[id]}`:''):(cnt(id)?`${px('bag')}${cnt(id)}`:'');const eq=btab==='in'&&(S.w===id||S.arm===id||S.acc===id);
  return`<button data-a="S${id}" class="${bsel===id?'on':''} ${eq?'eq':''}"><small class="zn">${zLabel(id)}</small><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n">${n}</b>${sub?`<small class="k">${sub}</small>`:''}</button>`},btab==='in'?'':'あき',btab==='in'?'ivg':'ivg bxg',0,0,[4,4]);
 h=`<div class="mbody">${h}</div>`;
 panel(IK?(S.comp.b1?S.comp.b1.name:'レン')+'の 荷物ボックス':isKura()?'作物の くら':S.built.box?'シェルターの ロッカー':'ロッカー（ゆかに 直おき）',tabs+h,a=>{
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
const GIFTS={girl:['jelly','jelly','nuno','code','glass','coin'],boy:['junk','pipe','tekkotsu','sheet','ha','coin']};
function compGifts(){
 S.box=S.box||{};const who=[];
 for(const k in S.comp){const c=S.comp[k];if(!c)continue;const L=GIFTS[c.kind]||GIFTS.girl,n=1+Math.floor(Math.random()*2)+((c.love||0)>=5?1:0)+((c.love||0)>=10?1:0);const got={};for(let i=0;i<n;i++){const id=L[Math.floor(Math.random()*L.length)];give(id,1,1);got[id]=(got[id]||0)+1}who.push(c.name+'（'+Object.keys(got).map(k=>nm(k)+'×'+got[k]).join('、')+'）')}
 if(who.length)setTimeout(()=>toast(`${who.join('、')}を くれた！`),2600);
}

/* ===== かべ画（たおした ボスが かかれる） ===== */
const BOSSES=[['odori','ブルドガン'],['dome','ガブリーナ'],['dump','ゴミバクーン'],['minato','クレーンガー'],['metro','ゴーストメトロ'],['reitou','コオリオン'],['tower','マザー']];
function lookKabe(vis){if(vis){if(lookKabe.busy)return;lookKabe.busy=1;setTimeout(()=>lookKabe.busy=0,1500)}
 if(!S.flags.kseen){S.flags.kseen={};const F=S.flags;[['odori','kabe'],['dome','kabe2'],['dump','kabe3'],['minato','kabe4'],['metro','kabe5'],['reitou','kabe6']].forEach(([m,f])=>{if(F[f])F.kseen[m]=1})}
 const first=vis&&!S.flags.wallSaw;if(!vis)S.flags.wallSaw=1;
 const got=BOSSES.filter(b=>S.boss[b[0]]);
 if(!got.length){S.flags.wallSaw=1;say([['たくみ','大きな 画面だ。何も うつっていない。'],['たくみ','ここに 何か うつりそうだな……。']]);return}
 const setK=()=>{S.flags.kabe=1;if(S.boss.dome)S.flags.kabe2=1;if(S.boss.dump)S.flags.kabe3=1;if(S.boss.minato)S.flags.kabe4=1;if(S.boss.metro)S.flags.kabe5=1};if(!vis)setK();
 const ex=[];if(S.boss.reitou&&!S.flags.kabe6){ex.push(['','……ザザッ……ザザザッ……！'],['たくみ','画面が 光った！ 赤い 光に つつまれた、大きな タワーが うつった……！'],['たくみ','中央タワーが また あぶなく なっている……！ さいごの ボスは、中央タワーに いるんだ！'])}
 const end=S.boss.tower&&!S.flags.kabe7;
 const nw=got.filter(b=>!S.flags.kseen[b[0]]);for(const b of got)S.flags.kseen[b[0]]=1;
 say([...(first?[['たくみ','……目の 前に、大きな 画面が うかんで 見える！'],['たくみ','画面に 絵が うつっている……。'],...nw.map(b=>['',`「${b[1]}」を たおした きろくだ。`]),['たくみ','この 画面、どこに あるんだろう？ 町の シェルターの おくに あった 画面に にている……。']]:nw.length?[['たくみ',vis?'……目の 前に、シェルターの きろくが うかんで 見える！ 新しい きろくが ふえてる！':'画面に 新しい きろくが ふえてる！'],...nw.map(b=>['',`「${b[1]}」を たおした きろくだ。`])]:[['たくみ',`きろくは ${got.length}つ。`]]),...(got.length<BOSSES.length?[['たくみ',`あと ${BOSSES.length-got.length}つ、まっくらな 画面が ある……。`]]:[['たくみ','7つ ぜんぶ そろった！']]),...ex],()=>{if(vis)setK();if(S.boss.reitou)S.flags.kabe6=1;if(ex.length){SHAKE=.6;sfx('hit')}if(end){checkQuest.busy=1;S.flags.kabe7=1;save();endingScene(()=>{S.day++;S.time=6*60;S.flags.nt=(S.flags.nt||0)+1;S.flags.dfc=0;S.flags.dfe=0;morning();villArrive(()=>{checkQuest.busy=0;checkQuest();save()})})}else{checkQuest();save()}});
}
function caveDeco(g,ox,oy,L){
 const R=(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 if(!S.built.bench&&S.q>=Q_BENCH){const x=BENCH.x*TS+ox,y=BENCH.y*TS+oy;g.strokeStyle='rgba(255,240,200,'+(.4+Math.sin(T*4)*.25)+')';g.setLineDash([3,2]);g.strokeRect(x+.5,y+.5,2*TS-1,TS-1);g.setLineDash([]);g.drawImage(SIGN,x+11,y-8)}
 // 天井の パイプ
 R('#1c2030',0+ox,3*TS+oy-3,16*TS,3);R('#6a7694',0+ox,3*TS+oy-3,16*TS,1);for(let i=0;i<8;i++)R('#ffd83a',(1+i*2)*TS+ox,3*TS+oy-2,3,1);
 // ねむっていた カプセル
 L.push({y:7.2*TS,f:()=>{const x=1.4*TS+ox,y=5.2*TS+oy;R('#140c18',x,y,34,28);R('#c8d0dc',x+1,y+1,32,26);R('#8a92a8',x+1,y+21,32,6);R('#1c2a44',x+4,y+4,26,15);R('#2a6a8a',x+5,y+5,24,13);R('#7ae0ff',x+6,y+6,22,2);R('#5affd8',x+6,y+23,4,2);if(Math.floor(T*2)%2)R('#ff4ad8',x+12,y+23,2,2);R('#e8f4ff',x+7,y+13,8,4)}});
 // ぬのの しきもの（作ってから）
 if(S.built.mat){R('#4a6aa8',6*TS+ox,7*TS+oy+4,4*TS,2*TS+4);R('#7a9ad8',6*TS+ox+2,7*TS+oy+6,4*TS-4,2*TS);R('#e8d8b8',6*TS+ox+4,7*TS+oy+8,22,12);R('#d88a6a',6*TS+ox+30,7*TS+oy+10,26,14);R('#a8c878',6*TS+ox+8,7*TS+oy+23,24,10);for(let i=0;i<7;i++)R('#ffffff',6*TS+ox+5+i*8,7*TS+oy+21,3,1)}
 else if(S.q===0){const x=6*TS+ox,y=7*TS+oy+4;g.strokeStyle='rgba(255,240,200,'+(.4+Math.sin(T*4)*.25)+')';g.setLineDash([3,2]);g.strokeRect(x+.5,y+.5,4*TS-1,2*TS-1);g.setLineDash([]);g.drawImage(SIGN,x+27,y-8)}
 // 水たまり と しずく
 R('#1c3a52',2*TS+ox,10*TS+oy+4,22,7);R('#2a6a94',2*TS+ox+2,10*TS+oy+5,18,4);{const t=(T*.7)%1;if(t<.7)R('#8ac8f0',2*TS+ox+11,3*TS+oy+t/.7*(7*TS+6),1,3);else{const r=Math.floor((t-.7)*30);R('#8ac8f0',2*TS+ox+11-r,10*TS+oy+7,1,1);R('#8ac8f0',2*TS+ox+11+r,10*TS+oy+7,1,1)}}
 // こわれた きかい
 for(const[cx,cy]of[[13.2,9.6],[13.6,4]]){const x=cx*TS+ox,y=cy*TS+oy;R('#140c18',x,y-4,16,16);R('#4a5674',x+1,y-3,14,14);R('#1c2030',x+3,y-1,10,6);if(Math.floor(T*3+cx)%5===0)R('#5affd8',x+4,y,4,1);R('#ffd83a',x+3,y+7,2,2);R('#ff5a5a',x+7,y+7,2,2)}
 // ひじょう口の ライト
 for(const tx of[4.5,11.5]){const x=Math.round(tx*TS+ox),y=Math.round(2.2*TS+oy);R('#140c18',x-4,y-1,9,6);R('#ffe9a8',x-3,y,7,4);R('#ffffff',x-1,y+1,3,1)}
 const box=S.box||{},ids=Object.keys(box).filter(k=>box[k]>0&&IT[k]).sort((a,b)=>box[b]-box[a]),tot=ids.reduce((a,k)=>a+box[k],0);
}
function drawKabe(g,ox,oy){// 7つの 画面：ボスを たおすと きろくが もどる
 const IM={odori:BULL,dome:WANI,dump:GAMA,minato:KANIB,metro:METROB,reitou:LIONB,tower:MOTHERB};
 for(let i=0;i<BOSSES.length;i++){const x=Math.round((1.4+i*2)*TS+ox),y=Math.round(.6*TS+oy),k=BOSSES[i][0];
  g.fillStyle='#140c18';g.fillRect(x-1,y-1,28,26);g.fillStyle='#8a92a8';g.fillRect(x,y,26,24);g.fillStyle='#0a1420';g.fillRect(x+2,y+2,22,18);g.fillStyle=S.boss[k]?'#5affd8':'#ff5a5a';g.fillRect(x+21,y+21,3,2);
  if(S.boss[k]){g.fillStyle='#12384a';g.fillRect(x+2,y+2,22,18);const s=IM[k][0],m=Math.min(20/s.width,16/s.height),w=Math.round(s.width*m),h=Math.round(s.height*m);g.drawImage(s,x+13-Math.round(w/2),y+19-h,w,h);g.fillStyle='rgba(120,255,240,.18)';for(let r=0;r<9;r++)g.fillRect(x+2,y+2+r*2,22,1);g.fillStyle='rgba(200,255,250,.5)';g.fillRect(x+2,y+2+Math.floor(T*9+i*5)%18,22,1)}
  else{g.fillStyle='#2a4a5a';for(let n=0;n<12;n++)g.fillRect(x+3+Math.floor(hsh(n+Math.floor(T*6),i)*19),y+3+Math.floor(hsh(i,n+Math.floor(T*6))*16),2,1);g.fillStyle='#7a9aaa';g.font='bold 10px monospace';g.textAlign='center';g.fillText('?',x+13,y+15)}}
}

/* ===== サルの キキ と お店 ===== */
function talkSaru(){
 if(!cnt('orange')){say([['','ピー……ピー……（ロボットが うずくまっている）'],['たくみ','エネルギーが なくて うごけないのかな？'],[G1(),'そういえば、オレンジの ジュースで うごく ロボットが いるって 聞いたことが あるよ。南東の 林に オレンジの 木が あったよ！']]);return}
 take('orange');sfx('eat');
 say([['たくみ','ほら、オレンジだよ。どうぞ。'],['','ウィーン……ごくごくごく……！'],['ロボット','ピピッ！ ピピーッ！（げんきに なった！）'],['ロボット','オレンジ ありがとう！ ぼく、ウルル！'],['ウルル','おれいに、これ あげる！ ドームの 地図だよ！']],()=>{mapNow('dome',[['ウルル','それから、きみの 町で お店を ひらいて あげる！ さきに 行ってるね！']]);S.flags.saru=S.day;FX.push({k:'poof',x:JG.saru.x*TS+8,y:JG.saru.y*TS+8,t:.5});save()});
}
// 品物：[しゅるい, ねだん(きれいな石), 出てくる だんかい]
const SHOP=[['junk',1,1],['pipe',1,1],['nuno',1,1],['code',1,1],['ha',2,1],['ita',2,1],['jelly',1,1],['s_tomato',2,'h'],['s_radish',2,'h'],['s_corn',3,'h'],['s_satsuma',4,'h'],
 ['tekkotsu',3,2],['cable',3,2],['orange',2,2],['sheet',5,2],['glass',2,2],
 ['gear',4,3],['rarechip',8,3],
 ['dou',8,3],['koke',3,4],['hagane',14,5],['hikarimushi',4,5],['gold',22,6],['p_fang',30,7],['f_kazari',25,7],['f_mushi',20,7],['f_glass',15,7]];
function shopRank(){let r=1;if(S.flags.saru&&S.day>S.flags.saru+1)r=2;if(S.boss.dome)r=3;if(S.boss.dump)r=4;if(S.boss.minato)r=5;if(S.boss.reitou)r=6;if(S.boss.tower)r=7;return r}
// 売る ねだん（きれいな石）
const NOSELL=['p_tsuta','boat','p_motor','p_engine','p_fang','p_claw','p_wheel','p_heart','plasmagun','oldnecklace','starbadge','sunstone','door','ita','headlight'];
// あとの マップの そざいは 高く 売れる
const SELLX={propera:6,soukou:7,lighttube:7,fpasta:3,pasta:5,warmsheet:8,drill:8,hiecore:4,icecream:4,soda:5,heattile:9,jetnozzle:10,hotiron:9,properabadge:16,suit3:18,suit4:22,drilllance:24,heatboots:24,jetbadge:28,f_hikari:16,f_fridge:14,f_stove:26};
function sellP(id){if(!IT[id]||id==='coin'||id==='gomi'||TOOLS.includes(id)||NOSELL.includes(id)||'waxk'.includes(IT[id][2]))return 0;if(SELLX[id])return SELLX[id];const sp=SHOP.find(s=>s[0]===id);if(sp)return Math.max(1,Math.floor(sp[1]/2));
 if(id==='iroglass')return 4;const t=IT[id][2],o=IT[id][3]||{};if('waxk'.includes(t))return 2+Math.floor((o.atk||o.def||0)/4);if(t==='f')return 1+Math.floor((o.hp||0)/15);if(t==='d')return 3;return 1}
let stab='b',ssel=null;
function openShop(){
 S.flags.shop=1;const r=shopRank(),k=cntA('coin');
 const opn=lv=>lv==='h'?!!S.built.hatake:lv<=r;
 const zs=(a,b)=>zNo(a)-zNo(b);
 const sellList=[...new Set([...Object.keys(S.inv),...Object.keys(S.box||{}),...Object.keys(S.kura||{})])].filter(id=>cntA(id)>0&&sellP(id)>0).sort(zs);
 const tabs=`<div class="tabs"><button data-a="Tb" class="${stab==='b'?'on':''}">かう</button><button data-a="Ts" class="${stab==='s'?'on':''}">うる</button></div>`;
 let h=`<div class="zd bx"><img class="bxim" src="${iconURL('coin')}" alt=""><div class="gr"><b style="font-size:15px;line-height:1.3">ウルル「${stab==='b'?'コインと とりかえるよ！':'いらない 物と とりかえるよ！'}」</b><span class="st">コイン ${k}こ${cntB('coin')?`（もちもの ${cnt('coin')}・くら ${cntB('coin')}）`:''}</span><small>作物の くらの 物も 使えるよ</small></div></div>`;
 if(stab==='b')h+=mgrid(SHOP,([id,p,lv])=>opn(lv)?`<button data-a="S${id}" class="${ssel===id?'on':''}"><small class="zn">${zLabel(id)}</small><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n pr">コイン${p}</b>${cntA(id)?`<small class="k">${px('bag')}${cntA(id)}</small>`:''}</button>`:`<button class="no" data-a="nop"><img src="${iconURL(id)}" alt=""><small>？？？</small><small class="k">${lv==='h'?'畑を 作ると':lv===2?'あした？':'もっと あとで'}</small></button>`,'','ivg',0,0,[4,4]);
 else h+=mgrid(sellList,id=>`<button data-a="S${id}" class="${ssel===id?'on':''}"><small class="zn">${zLabel(id)}</small><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n pr">コイン${sellP(id)}</b><small class="k">${px('bag')}${cntA(id)}</small></button>`,'','ivg',0,0,[4,4]);
 let pop='';
 if(ssel){const id=ssel,buy=stab==='b',p=buy?(SHOP.find(s=>s[0]===id)||[0,0])[1]:sellP(id),have=cntA(id),eq=[S.w,S.arm,S.acc,S.ft].includes(id),canS=Math.max(0,have-(eq?1:0)),mxB=Math.floor(k/p);
  pop=`<div class="rpop" data-a="rx"><div class="rpc" data-a="nop"><img class="ri" src="${iconURL(id)}" alt=""><b class="rn">${nm(id)}</b><p>${ZD[id]||IT[id][1]}</p><span class="rhv">もっている 数：<b>${have}こ</b>${cntB(id)?`<small>（くら ${cntB(id)}）</small>`:''}</span>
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
   let r=n;for(const kk of['box','kura']){const B=S[kk];if(!B||!B[id])continue;const u=Math.min(B[id],r);B[id]-=u;r-=u;if(B[id]<=0)delete B[id]}if(r>0)take(id,r);
   giveC('coin',p*n);sfx('pick');shopMsg=`${n}こ うって、コイン ${p*n}こ もらった！`;if(!cntA(id))ssel=null}
  openShop();save()});
 $('pan').classList.add('menu');swipeFn=d=>{if(ssel)return;const nav=$('pbody').querySelector('.pnav');const pages=nav?+nav.querySelector('span').textContent.split('/')[1]:1;
  if(d>0&&mpg<pages-1)mpg++;else if(d<0&&mpg>0)mpg--;else if(d>0&&stab==='b'){stab='s';mpg=0}else if(d<0&&stab==='s'){stab='b';mpg=99}else return;sfx('tap');openShop();return 1};
 checkQuest();
}
let shopMsg='';

// はじめての 原っぱ：イノシシに やられて にげかえる
function boarScene(){if(S.flags.boarScare||CUR!=='odori')return;LOCK=1;checkQuest.busy=1;
 say([['たくみ','ここが 大通りか……。広いなあ！'],['たくみ','……ん？ がれきの かげで 何か 動いた……？']],()=>{
  const b={k:'loader',x:P.x+70,y:P.y-40,vx:0,vy:0,t:0,f:1,hp:MDEF.loader.hp,hurt:0,cd:0,scare:1,angry:1,z:zoneAt('odori',Math.floor(P.x/TS),Math.floor(P.y/TS))||MAPS.odori.zones[0]};MOBS.push(b);const h0=S.hurtT||-9,t0=T;FX.push({k:'num',x:b.x,y:b.y-20,t:.8,v:'！'});
  const wait=()=>{if(CUR!=='odori'){LOCK=0;checkQuest.busy=0;return}
   if((S.hurtT||-9)===h0&&T-t0<3.5){setTimeout(wait,100);return}
   if((S.hurtT||-9)===h0){S.hp=Math.max(S.hp,20);hurtP(8);knock(P.x-b.x,P.y-b.y,260,.35)}
   b.cd=99;b.angry=0;b.vx=b.vy=0;S.hp=Math.max(S.hp,12);
   say([['たくみ','いたたっ！！'],['たくみ','あばれローダーだ！ 今の ぼくじゃ かなわない……！'],['たくみ','にげろーっ！']],()=>{const i=MOBS.indexOf(b);if(i>=0)MOBS.splice(i,1);
    const ex=MAPS.odori.exits.find(e=>e.to==='machi');AUTO={w:[[P.x/TS,P.y/TS+1.5],[ex?ex.pin[0]:16.9,ex?ex.pin[1]+1:39.8]],cb:()=>{goMap('machi',[16.9,2.6],1);P.dir='d';LOCK=0;S.flags.boarScare=1;checkQuest.busy=0;save();checkQuest()}}})};
  setTimeout(wait,300)})}

/* ===== 4〜7章の ぬし ===== */
function bossBar(m,d){if(d<230)$('boss').classList.add('on');$('boss').querySelector('b').textContent=(m.dream?'ゆめの ':'')+MONS[m.k][0];$('bbar').style.width=Math.max(0,m.hp/(m.hpM||MDEF[m.k].hp)*100)+'%'}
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
 else if(m.st==='dive'){m.h=Math.max(0,m.h-dt*60);move(m,m.dx*210*dt,m.dy*210*dt);if(d<20)hitP(m,D.atk,260,'ブオーッ！');if(m.t<=0&&m.rage&&!m.dbl){m.dbl=1;m.st='dive0';m.t=.3}else if(m.t<=0){m.dbl=0;m.st='tired';m.h=0;const tm=cnt('headlight');m.t=tm?1.6:1.4;if(tm)FX.push({k:'num',x:m.x,y:m.y-36,t:1,v:'まぶしくて 目を 回した！'})}}
 else if(m.st==='tired'){m.h=0;if(m.t<=0){m.st='fly';m.t=1.2+Math.random()*.6}}
 unstick(m);bossBar(m,d)}
function tokaAI(m,dt,d){bossSep(m);m.t-=dt;const D=MDEF.mother;
 if(m.sl){if(d<100){m.sl=0;S.flags.tokaSeen=1;m.st='walk';m.t=1.2;sfx('ouch');SHAKE=.4;say([['','ビー！ ビー！ 大きな コンピューター「マザー」が 目を さました！']],()=>checkQuest())}return}
 bulTick(m,dt,13);
 if(m.st==='walk'){const dx=P.x-m.x,dy=P.y-m.y,dd=d||1;move(m,dx/dd*40*dt,dy/dd*40*dt);m.f=dx>0?1:-1;if(m.t<=0){m.n++;if(m.n%3===0){m.st='rush0';m.t=.7}else{m.st='spit0';m.t=.5}}}
 else if(m.st==='spit0'){if(m.t<=0){const a0=Math.atan2(P.y-6-(m.y-12),P.x-m.x);for(const da of(m.rage?[-.6,-.4,-.2,0,.2,.4,.6]:[-.4,-.15,.15,.4]))m.bul.push({x:m.x,y:m.y-12,vx:Math.cos(a0+da)*85,vy:Math.sin(a0+da)*85,t:2.2,fire:1});sfx('swing');m.st='walk';m.t=1.3}}
 else if(m.st==='rush0'){if(m.t<=0){const dd=d||1;m.dx=(P.x-m.x)/dd;m.dy=(P.y-m.y)/dd;m.st='rush';m.t=.9;m.f=m.dx>0?1:-1;sfx('ouch')}}
 else if(m.st==='rush'){const sp=190*dt,ox=m.x,oy=m.y;move(m,m.dx*sp,m.dy*sp);if(d<24)hitP(m,D.atk,380,'ドーン！');if(Math.hypot(m.x-ox,m.y-oy)<sp*.4||m.t<=0){m.st='tired';m.t=2.4;FX.push({k:'dust',x:m.x,y:m.y-8,t:.6})}}
 else if(m.st==='tired'){if(m.t<=0){m.st='walk';m.t=1}}
 leash(m,dt,160);bossBar(m,d)}

/* ===== 男の子（2人目の 仲間） ===== */
const BNAMES=['タロ','ケン','ソラ','リク','レン','ユウ'];
function rescueBoy(){
 if(S.q<QI('たおれている 子')){say([['たくみ','だれか たおれている！']]);return}
 const food=['gohan','nikuman','pizza','jyoniku','jyooyaki','tako'].find(k=>cnt(k));
 if(!food){say([['？？？','う……ん……おなかが……すいた……'],['たくみ','たいへんだ！ あたためた 食べ物を もってこなくちゃ！']]);return}
 take(food);sfx('eat');const name=BNAMES[Math.floor(Math.random()*BNAMES.length)];
 S.comp.b1={name,party:1,home:'machi',farm:0,x:BOYP.x*TS+8,y:BOYP.y*TS+12,trail:[],cd:0,kind:'boy'};
 say([['','ウィーン……ごくごくごく……！'],[name,'ぷはーっ！ 生きかえった！ ありがとう！'],[name,`ぼく、${name}。中央タワーの ふもとの 町から 来たんだ。`],[name,'中央タワーが おかしく なって、ロボットが あばれだして……みんなで にげる とちゅう、水に おちて、ここに ながれついたんだ。'],[name,'この 港には 大きな クレーンの ロボットが いて、こわくて うごけなかった……。'],['たくみ','いっしょに 行こう！ ぼくたちの 町に おいでよ！'],[name,'うん！ ぼく、ガラクタを なげるのは とくいなんだ！']],()=>{mapNow('minato',[[name,'そうだ、これ。ぼくが 作った 港の 地図。あげる！']]);save()});
}
/* ===== むかしの かべ（くらい どうくつ） ===== */
const OLDW={x:6,y:2};
function lookOldWall(){
 if(S.flags.oldWall){say([['たくみ','赤く 光る タワーと、7つの ロボットの 絵……。']]);return}
 S.flags.oldWall=1;const b=S.comp.b1?S.comp.b1.name:'？？？';
 say([['たくみ','古い 画面に 何か うつっている……。'],['たくみ','赤く 光る タワー……にげていく 人たち……そして、7つの 大きな ロボット。'],[b,'これ……ぼくの 町に つたわる 話と 同じだ！'],[b,'「マザーが こわれる とき、7つの ロボットを 止めよ」……。'],['たくみ','町の シェルターの 画面も、まっくらな 所が 7つ あった！'],['たくみ','ボスを たおして いけば、中央タワーを 止められるのかも！']],()=>{checkQuest();save()});
}
/* ===== エンディング ===== */
function endingScene(cb){let o=$('end');if(!o){o=document.createElement('div');o.id='end';o.innerHTML='<canvas class="ec" width="150" height="62"></canvas><div class="et"></div><small>タップで つぎへ</small>';$('game').appendChild(o)}
 const L=['マザーは、しずかに 話しはじめた。','「わたしは みんなを まもりたかった。でも、長い 時間で こわれて しまったのです。」','「たくみ、あなたに むかしの 村の ゆめを 見せたのは、わたし。」','「生きる 力を、わすれないで ほしかったから……。ありがとう。」','中央タワーに やさしい 光が ともり、町の 明かりも ひとつ、また ひとつ。','ロボットたちも、人も、いっしょに わらう 町に なっていく……。','ぼうけん！村づくり2！<br><b>おしまい</b>','これからも 町づくりは つづくよ！'];
 let i=-1;const nx=()=>{i++;if(i>=L.length){o.classList.remove('on');o.onpointerdown=null;bgmTo(mapTune());cb&&cb();return}o.querySelector('.et').innerHTML=L[i];o.querySelector('.et').style.animation='none';void o.offsetWidth;o.querySelector('.et').style.animation='';if(i===6)sfx('fanfare');const cv=o.querySelector('.ec'),g=cv.getContext('2d');g.imageSmoothingEnabled=false;cv.style.opacity=1;clearInterval(o.jt);const dr=()=>{if(!o.classList.contains('on')){clearInterval(o.jt);return}const t=performance.now()/1000;g.clearRect(0,0,150,62);
  if(i<4){const b=Math.sin(t*2)*2;g.globalAlpha=.25;g.fillStyle='#ff8ad0';g.beginPath();g.arc(75,30,28+b,0,7);g.fill();g.globalAlpha=1;g.drawImage(MOTHERB[0],75-32,6);return}
  for(let k=0;k<13;k++){const h=18+Math.floor(hsh(k,3)*26),x=k*12-2;g.fillStyle=['#2a3050','#343a60','#283a58'][k%3];g.fillRect(x,54-h,11,h);for(let q=0;q<h/6-1;q++)for(let w=0;w<2;w++)if(i>4||hsh(k*5+w,q)<Math.min(1,(performance.now()-o.t0)/2600)){g.fillStyle=['#ffe08a','#7af0ff','#ff9ad8'][(k+q+w)%3];g.fillRect(x+2+w*4,54-h+3+q*6,3,3)}}
  g.fillStyle='#5c6272';g.fillRect(0,54,150,8);if(i>4){const a=(t*22)%190-20,b2=170-(t*17)%200;for(const[x,y,c]of[[a,8,'#ff5a7a'],[b2,16,'#5ac8ff']]){g.fillStyle='#140c18';g.fillRect(x,y,11,4);g.fillStyle=c;g.fillRect(x+1,y,9,3);g.fillStyle='#fff';g.fillRect(x+3,y-1,4,2)}
   const row=[VILL[0].d[0],VILL[1].d[0],MONK[0],GIRL.d[0],TK.d[0],BOY.d[0],RAB[0],VILL[3].d[0],VILL[2].d[0]];row.forEach((s,k)=>{const j=(Math.floor(t*4)+k)%2?-3:0;g.drawImage(s,Math.round(75-row.length*8+k*16),61-s.height+j)})}};dr();o.jt=setInterval(dr,90)};
 o.classList.add('on');o.t0=performance.now();if(S.snd!==0){playing=-1;play(9)}o.onpointerdown=e=>{e.stopPropagation();e.preventDefault();if(performance.now()-o.t0<700)return;o.t0=performance.now();nx()};nx()}

/* ===== エンディングの あと：火山の ふもとの 村の 人たち ===== */
const VDEF=[
 {n:'ちょうろう',hx:3,hy:3,g:['coin',5],l:['わしは 町の ちょうろうじゃ。中央タワーを 止めてくれて、ありがとう。','むかしからの 話は、ほんとう だったんじゃな……。','わかい ころは、とぶ 車で こおりの タワーへ 行った ものじゃ。']},
 {n:'おばさん',hx:-3,hy:3,g:['gohan',3],l:['すてきな 町ね！ 水べが 近くて、気持ちいいわ。','畑の 野さいで、おいしい りょうりを 作ってあげる。','うちの 子が おせわに なったわね。']},
 {n:'ちびっ子',hx:0,hy:5,g:['glass',4],l:['ねえねえ！ たくみが ボスを たおしたって ほんと？','ぼくも 大きく なったら ぼうけんする！','水べで きれいな ガラスを ひろったよ！']},
 {n:'おにいさん',hx:5,hy:0,g:['tekkotsu',5],l:['力しごとなら まかせて！ 鉄こつも 運ぶよ。','この 町に、ぼくの 家も たてたいな。','こおりの タワーの 番犬ロボも、もう こわくないね。']},
 {n:'たびの 商人',hx:-6,hy:0,g:['rarechip',1],when:()=>!!S.boss.dome,gl:'これは あいさつの しるしだよ。とっておいて！',l:['やあ！ わたしは たびの 商人。ドームの ボスが いなくなったと 聞いてね。','遠くの いろんな 町を まわっているんだ。','めずらしい 物が あったら 見せておくれ。']},
 {n:'キャッチの おじさん',hx:3,hy:-4,g:['fonigiri',3],when:()=>!!S.boss.minato,gl:'これ、けさ キャッチした 荷物だ。食べな！',l:['港の クレーンガーを たおしたのは きみか！ これで 水べも あんしんだ。','キャッチは、あせらず まつのが コツだぞ。','金色の ドローンの ケーキを キャッチしたら、見せにきてくれ。']},
 {n:'ものしり おばあさん',hx:-5,hy:-3,g:['koke',3],when:()=>!!S.boss.reitou,gl:'これは きらきらゴケ。どくオイルに きくんだよ。',l:['こおりの タワーから 来たよ。コオリオンを 止めて くれて ありがとうね。','夜の 草むらには、光る 虫の ロボットが いるんだよ。','わたしは 草や 虫の ことなら なんでも 知ってるよ。']},
];
function villOn(){return CUR==='machi'&&(!!S.flags.vill||VDEF.some(d=>d.when&&d.when()))}
function villInit(){if(villInit.done&&villInit.map===CUR)return;villInit.done=1;villInit.map=CUR;VILLS.length=0;if(!villOn())return;
 vhLoad();VDEF.forEach((d,i)=>{if(d.when?!d.when():!S.flags.vill)return;if(i===2&&S.sq&&S.sq.v_kakure===1&&(S.hide&&S.hide.n||0)<3)return;let hx=FIRE.x+d.hx,hy=FIRE.y+d.hy;for(let r=0;r<6&&block(Math.floor(hx),Math.floor(hy));r++){hx+=(i%2?1:-1);hy+=1}VILLS.push({i,x:hx*TS+8,y:hy*TS+10,hx:hx*TS+8,hy:hy*TS+10,dir:'d',t:Math.random()*2,vx:0,vy:0,mv:0})})}
const VILLS=[];
function villTick(dt){if(!villOn()||isNight()){VILLS.length=0;villInit.done=0;return}const kh=!!(S.sq&&S.sq.v_kakure===1&&(S.hide&&S.hide.n||0)<3);if(villTick.kh!==kh){villTick.kh=kh;villInit.done=0}villInit();
 for(const v of VILLS){const nt=isNight();v.sl=0;if(nt){const d=Math.hypot(v.hx-v.x,v.hy-v.y);if(d>3){v.vx=(v.hx-v.x)/d*24;v.vy=(v.hy-v.y)/d*24;v.t=1}else{v.vx=v.vy=0;v.sl=1;v.dir='d'}}v.t-=dt;if(!nt&&v.t<=0){v.t=1+Math.random()*2.5;if(Math.random()<.45){v.vx=v.vy=0}else{const a=Math.random()*6.28;v.vx=Math.cos(a)*18;v.vy=Math.sin(a)*18;if(Math.hypot(v.x-v.hx,v.y-v.hy)>40){const d=Math.hypot(v.hx-v.x,v.hy-v.y);v.vx=(v.hx-v.x)/d*18;v.vy=(v.hy-v.y)/d*18}}}
  const nx=v.x+v.vx*dt,ny=v.y+v.vy*dt;if(!block(Math.floor(nx/TS),Math.floor(ny/TS))&&Math.hypot(nx-P.x,ny-P.y)>10){v.x=nx;v.y=ny}else{v.vx=v.vy=0}
  v.mv=Math.abs(v.vx)+Math.abs(v.vy)>1;if(v.mv)v.dir=Math.abs(v.vx)>Math.abs(v.vy)?(v.vx>0?'r':'l'):(v.vy>0?'d':'u')}}
function talkVill(i){{const v=VILLS.find(v=>v.i===i);if(v&&v.sl&&!(T-(talkVill.w||0)<20&&talkVill.wi===i)){talkVill.w=T;talkVill.wi=i;say([[VDEF[i].n,'……ふわぁ。むにゃむにゃ……あ、たくみか。']],()=>talkVill(i));return}}if(S.flags.vt&&S.flags.vt[i]&&sqTalk('v'+i))return;const d=VDEF[i],v=VILLS.find(v=>v.i===i);if(v){v.vx=v.vy=0;v.t=3;v.dir=P.y<v.y-4?'u':P.x>v.x+6?'r':P.x<v.x-6?'l':'d'}
 S.flags.vt=S.flags.vt||{};const first=!S.flags.vt[i];S.flags.vt[i]=(S.flags.vt[i]||0)+1;
 if(first){say([[d.n,d.l[0]],[d.n,d.gl||'これは おれいだよ。うけとって！']],()=>{give(d.g[0],d.g[1],1);sfx('piro');toast(IT[d.g[0]][0]+' ×'+d.g[1]+' もらった！');save();if(sqAvail('v'+i))whenFree(()=>sqTalk('v'+i))});return}
 const rm=sqRemind('v'+i);if(i===1&&S.vh&&S.vh[1]){say([[d.n,rm?'「'+sqActive('v1').t+'」の こと、おねがいね！':'りょうり屋さんへ ようこそ！']],()=>openCook());return}
 say([[d.n,rm?rm.replace(/^「[^」]*」/,'')+'……おねがいね！':d.l[1+S.flags.vt[i]%(d.l.length-1)]]])}
function villArrive(cb){if(S.flags.vill){cb&&cb();return}S.flags.vill=1;villInit.done=0;const b=S.comp.b1?S.comp.b1.name:'男の子';
 (cb?f=>f():whenFree)(()=>say([['','……つぎの 日。'],[b,'たくみ！ 見て！ ぼくの 町の みんなが 来たよ！'],['','中央タワーの ふもとの 町の 人たちが、引っこしてきた！'],['たくみ','ようこそ！ みんなで いっしょに 町を 大きく しよう！']],()=>{save();cb&&cb()}))}
