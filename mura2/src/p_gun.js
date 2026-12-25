/* ===== 2の あたらしい たたかい：ガン・バースト・てきの たま・ガンの カスタム ===== */
// cd=つぎに うてるまで(びょう) k=1ぱつの 強さ(ぶきの こうげき×k) mag=たまの 数 rl=リロード r=とどく きょり sp=たまの 速さ
const GDEF={
 pipespear:{cd:.44,k:1.1,mag:8,rl:1,r:100,sp:230,st:'dot',c:['#fff4b0','#ffb03a'],ty:'たんぱつ',snd:1},
 shocker:{cd:.5,k:1.2,mag:10,rl:1,r:100,sp:260,st:'elec',c:['#ffffff','#ffe04a'],ty:'ビリビリ',stun:.3,snd:2},
 nejigun:{cd:.15,k:.4,mag:28,rl:1.3,r:100,sp:280,st:'dot',c:['#e8eef8','#8a98ba'],ty:'れんしゃ',snd:1,spr:.12},
 laserblade:{cd:.55,k:1.25,mag:10,rl:1.1,r:122,sp:420,st:'laser',c:['#ffffff','#5affff'],ty:'つきぬける',pierce:1,snd:2},
 plasmagun:{cd:.42,k:1,mag:12,rl:1.1,r:112,sp:190,st:'orb',c:['#ffd0f8','#ff4ad8'],ty:'おいかける',home:1,snd:2},
 drilllance:{cd:.95,k:2,mag:5,rl:1.4,r:112,sp:200,st:'drill',c:['#ffd83a','#ff7a2a'],ty:'ばくはつ',area:30,snd:3},
 lionsword:{cd:.6,k:.52,mag:9,rl:1.2,r:88,sp:260,st:'dot',c:['#fff4b0','#ff9a2a'],ty:'3ぼうこう',n:3,ang:.15,snd:3},
 megabeam:{cd:.8,k:1.8,mag:8,rl:1.2,r:140,sp:460,st:'mega',c:['#ffffff','#7af0ff'],ty:'太い ビーム',pierce:1,wide:1,snd:3}};
// ガンに つける 部品（どの ガンにも つかえる）
const GMOD={
 b0:{s:'b',n:'ふつうの つつ',d:'まっすぐ とぶ'},
 b1:{s:'b',n:'ロング バレル',d:'とおくまで とどく。強さも 少し アップ',need:{pipe:3,ita:1},c:1},
 b2:{s:'b',n:'ツイン バレル',d:'2ほん ならべて うつ',need:{pipe:4,gear:2,cable:1},c:2},
 b3:{s:'b',n:'ワイド バレル',d:'左右にも とんで いく',need:{tekkotsu:3,gear:2,rarechip:1},c:4},
 m0:{s:'m',n:'ふつうの マガジン',d:'ふつうの たまの 数'},
 m1:{s:'m',n:'ビッグ マガジン',d:'たまが 1.8ばい 入る',need:{junk:5,sheet:2},c:1},
 m2:{s:'m',n:'クイック マガジン',d:'リロードが 半分の 時間で おわる',need:{propera:2,gear:2},c:2},
 m3:{s:'m',n:'バースト マガジン',d:'バースト ゲージが はやく たまる',need:{rarechip:2,cable:2},c:4},
 c0:{s:'c',n:'なし',d:'何も つけない'},
 c1:{s:'c',n:'やけど チップ',d:'当たると しばらく もえる',need:{junk:4,denchi:2,coin:8},c:3},
 c2:{s:'c',n:'ビリビリ チップ',d:'ときどき 相手を しびれさせる',need:{cable:3,denchi:2},c:1},
 c3:{s:'c',n:'かんつう チップ',d:'たまが 相手を つきぬける',need:{glass:4,rarechip:1},c:2},
 c4:{s:'c',n:'ついび チップ',d:'たまが 相手を おいかける',need:{lighttube:2,rarechip:2},c:5}};
const GMS=[['b','つつ'],['m','マガジン'],['c','チップ']];
const gm=()=>S.gm||(S.gm={b:'b0',m:'m0',c:'c0'});const gmOwn=id=>!GMOD[id].need||!!(S.gmo&&S.gmo[id]);
function gunOf(id){const D=GDEF[id];if(!D)return null;const M=gm(),G=Object.assign({},D);
 if(M.b==='b1'){G.r*=1.35;G.k*=1.1;G.sp*=1.15}if(M.b==='b2'){G.twin=1;G.k*=.6}if(M.b==='b3'){G.n=(G.n||1)+2;G.ang=G.ang||.24;G.k*=D.n?.66:.52}
 if(M.m==='m1')G.mag=Math.round(G.mag*1.8);if(M.m==='m2')G.rl*=.5;if(M.m==='m3')G.sg=1.7;
 if(M.c==='c1')G.burn=1;if(M.c==='c2')G.stun=(G.stun||0)+.25;if(M.c==='c3')G.pierce=1;if(M.c==='c4'){G.home=1;G.k*=(G.n||1)>1?.68:.9}return G}
const gunNow=()=>S&&S.w&&GDEF[S.w]?gunOf(S.w):null;
// たまが 通れない かべ
const gwall=(tx,ty)=>{const r=MAP[ty];if(!r||!r[tx])return true;return 'TCZKHJX'.includes(r[tx])&&!(r[tx]==='T'&&S.chop&&S.chop[tx+','+ty])};
function los(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/7);for(let i=1;i<n;i++)if(gwall(Math.floor((x0+(x1-x0)*i/n)/TS),Math.floor((y0+(y1-y0)*i/n)/TS)))return false;return true}
const mMid=m=>m.y-(m.st?16:SPR2[m.k]&&SPR2[m.k].fly?14:6)-(m.h||0)*.8;
const canAim=m=>!(m.st&&(m.sl||bossLocked(m)||m.st==='bari'||m.k==='gabu'&&(m.st==='dive'||m.st==='rise')))&&!m.walkby;
let EB=[],BURST=0;
// てきが 上の かべに くっついていても ねらえる（体の まん中が かべの 絵に かさなる ため、足もとでも 見る）
const seeM=(x,y,m)=>los(x,y,m.x,mMid(m))||los(x,y,m.x,m.y-3);
function gunTarget(x,y,r){let tg=null,bd=1e9;for(const m of MOBS){if(!canAim(m))continue;let d=Math.hypot(m.x-x,mMid(m)-y);const R=MDEF[m.k].flee?Math.min(r,78):r;if(d>=R)continue;if(m.st)d-=30;else if(m.angry)d-=20;if(d<bd&&seeM(x,y,m)){bd=d;tg=m}}return tg}
function shoot(o){SHOTS.push(Object.assign({gun:1,nodrop:1,hit:[]},o))}
// たくみの ガン（近づくと 自動で うつ。うごきながら うてる）
function gunFight(dt){
 const G=gunNow();if(!G)return;if(P.amW!==S.w||P.am>G.mag){P.amW=S.w;P.am=G.mag;P.rlT=0}
 if(P.rlT){if(T>=P.rlT){P.rlT=0;P.am=G.mag;drumS('c')}else if(!(BURST>T))return}
 const y0=P.y-8,tg=gunTarget(P.x,y0,G.r);
 if(!tg){if(P.am<G.mag&&T-(P.gunT||-9)>1.4&&!P.rlT){P.rlT=T+G.rl;P.rl0=T}return}
 FIGHT_T=T;if(P.swing&&T-P.swing.t0<.32)return;const bu=BURST>T;if(T-(P.gunT||-9)<G.cd*(bu?.5:1))return;P.gunT=T;
 const dx=tg.x-P.x,dy=mMid(tg)-y0,a0=Math.atan2(dy,dx)+(G.spr?(Math.random()-.5)*2*G.spr:0);
 P.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u');P.aimT=T+.4;P.atk=.12;P.gunA=a0;
 const dmg=watk(S.w)*G.k*(bu?1.15:1),n=G.n||1;
 for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*(G.ang||0);for(const off of G.twin?[-4,4]:[0])shoot({x:P.x+Math.cos(a)*10-Math.sin(a)*off,y:y0+Math.sin(a)*8+Math.cos(a)*off,vx:Math.cos(a)*G.sp,vy:Math.sin(a)*G.sp,t:(G.r+24)/G.sp,id:S.w,dmg,G,bu,tg,me:1})}
 sfx('gun'+G.snd);if(!bu){P.am--;if(P.am<=0){P.rlT=T+G.rl;P.rl0=T;tip('reload')}}tip('gun')}
function drumS(n){if(AC&&!(S&&S.snd===0))drum(AC.currentTime,n)}
// バースト：ゲージが たまったら 画面を タップ（または ボタン）
// 人や しかけの 前では、はなす・しらべるが 先
const burstTap=()=>{if(!burstOk())return false;const h=findTarget();return !(h&&(h.npc||h.k==='ev'))};
const BNEED=100;const burstOk=()=>!!(S&&gunNow()&&(S.sp||0)>=BNEED&&!(BURST>T)&&MOBS.some(m=>{if(!canAim(m)||MDEF[m.k].flee)return false;const d=Math.hypot(m.x-P.x,m.y-P.y);return d<(m.angry||m.st?140:76)}));
function startBurst(){S.sp=0;BURST=T+4.5;P.rlT=0;P.gunT=-9;const G=gunNow();if(G)P.am=G.mag;SHAKE=.3;sfx('fanfare');P.glowT=T+1.6;FX.push({k:'num',x:P.x,y:P.y-36,t:1.4,v:'バースト！！',good:1});for(const b of EB)FX.push({k:'burst',x:b.x,y:b.y,t:.22});EB=[]}
function addSp(n){if(BURST>T)return;const a=S.sp||0;S.sp=Math.min(BNEED,a+n);if(a<BNEED&&S.sp>=BNEED){sfx('piro');FX.push({k:'num',x:P.x,y:P.y-34,t:1.3,v:'バースト OK！',good:1})}if(S.sp>=BNEED&&burstOk()){tip('burst');if(roHere()&&!(RB.ko>T))tip('gattai')}}
// たまが 当たった
function gunHit(s,m){const G=s.G,l=Math.hypot(s.vx,s.vy)||1,boss=!!m.st;let d=s.dmg;if(s.cr&&Math.random()<s.cr){d*=2;FX.push({k:'num',x:m.x,y:m.y-(boss?50:30),t:.7,v:'かいしん！',good:1})}
 const deal=(t,v)=>{hurtMob.soft=1;if(s.ro)t.byRo=1;hurtMob(t,Math.max(1,Math.round(v+Math.random()*.8)),s.vx/l*.35,s.vy/l*.35);hurtMob.soft=0;if(t.byRo&&t.hp<=0)S.flags.roK=(S.flags.roK||0)+1;t.byRo=0};
 deal(m,d);FX.push({k:'burst',x:s.x,y:s.y,t:.18});if(s.me)addSp(G.cd*3.4/(G.n||1)/(G.twin?2:1)*(G.sg||1));
 if(G.stun&&Math.random()<G.stun){if(boss)m.slw=T+.9;else m.stn=T+.8;FX.push({k:'num',x:m.x+8,y:m.y-24,t:.6,v:'ビリッ',good:2})}
 if(G.burn&&!(m.bnT>T)){m.bnT=T+3;m.bnD=Math.max(1,Math.round(s.dmg*.3));m.bnN=T+.6}
 if(G.area){SHAKE=Math.max(SHAKE,.12);FX.push({k:'dust',x:s.x,y:s.y,t:.5});for(const o of MOBS.slice())if(o!==m&&Math.hypot(o.x-m.x,o.y-m.y)<G.area&&canAim(o))deal(o,d*.6)}}
function shotTick(s,dt){const G=s.G;if(G.home){let t=s.tg&&s.tg.hp>0&&!s.hit.includes(s.tg)?s.tg:MOBS.find(m=>canAim(m)&&!s.hit.includes(m)&&Math.hypot(m.x-s.x,m.y-s.y)<70);if(t){const sp=Math.hypot(s.vx,s.vy),a=Math.atan2(s.vy,s.vx),b=Math.atan2(mMid(t)-s.y,t.x-s.x);let q=b-a;while(q>Math.PI)q-=6.283;while(q<-Math.PI)q+=6.283;const k=a+Math.max(-7*dt,Math.min(7*dt,q));s.vx=Math.cos(k)*sp;s.vy=Math.sin(k)*sp}}
 const st=Math.max(1,Math.ceil(Math.hypot(s.vx,s.vy)*dt/7));for(let i=0;i<st&&s.t>0;i++){s.x+=s.vx*dt/st;s.y+=s.vy*dt/st;s.t-=dt/st;if(gwall(Math.floor(s.x/TS),Math.floor((s.y+4)/TS))&&!MOBS.some(m=>canAim(m)&&Math.abs(m.x-s.x)<(m.st?18:8)&&s.y>mMid(m)-8&&s.y<m.y+4)){FX.push({k:'burst',x:s.x,y:s.y,t:.12});s.t=0;break}
  for(const m of MOBS.slice())if(s.t>0&&!s.hit.includes(m)&&canAim(m)&&Math.hypot(m.x-s.x,mMid(m)-s.y)<(m.st?20:G.wide?14:10)){s.hit.push(m);gunHit(s,m);if(!G.pierce)s.t=0}}}
// やけど・しびれ
function statTick(m,dt){if(m.bnT>T&&T>=m.bnN){m.bnN=T+.6;hurtMob.soft=1;hurtMob(m,m.bnD,0,0);hurtMob.soft=0;FX.push({k:'num',x:m.x-6,y:m.y-14,t:.4,v:'･',bad:1})}return m.stn>T}
/* ---- てきの たま：見てから よけられる 速さ ---- */
function eShot(x,y,a,sp,dmg,o){EB.push(Object.assign({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,t:2.6,dmg,c:'#ff7a3a'},o))}
const MSH={batdrone:{cd:2.4,r:118,sp:78,c:'#c08aff'},slime:{cd:3.4,r:84,sp:52,c:'#a05ad8',po:1},snake:{cd:3,r:96,sp:80,c:'#ffe04a'},firedrone:{cd:2,r:124,sp:88,c:'#ff7a2a'},welder:{cd:2.8,r:100,sp:74,c:'#ffb03a',n:3},hasami:{cd:3.4,r:90,sp:70,c:'#7ad0ff'}};
function mobGun(m,d,dt){const Q=MSH[m.k];if(!Q||m.stn>T)return;m.gc=m.gc==null?.8+Math.random()*1.4:m.gc-dt;if(m.gc>0||!(m.angry||d<96)||d>Q.r||d<20||!los(m.x,mMid(m),P.x,P.y-8))return;m.gc=Q.cd*(.8+Math.random()*.5);const a=Math.atan2(P.y-8-mMid(m),P.x-m.x),n=Q.n||1;for(let i=0;i<n;i++)eShot(m.x,mMid(m),a+(i-(n-1)/2)*.32,Q.sp,Math.max(4,Math.round(MDEF[m.k].atk*.5)),{c:Q.c,po:Q.po});tip('dodge')}
// ボスも とおくから うってくる
function bossGun(m,d,dt){if(m.sl||d>210)return;m.gc=m.gc==null?2:m.gc-dt;if(m.gc>0)return;const a=Math.atan2(P.y-8-(m.y-16),P.x-m.x),A=MDEF[m.k].atk*({metrobot:.32,mother:.5,baku:.45}[m.k]||.62)+(m.dream?4:0),fan=(n,w,sp,o)=>{for(let i=0;i<n;i++)eShot(m.x,m.y-16-(m.h||0)*.6,a+(i-(n-1)/2)*w,sp,Math.round(A),o)};
 if(m.k==='metrobot'&&m.st==='fly'){m.gc=1.6;fan(1,0,92,{c:'#ffe04a',big:1});return}
 if(m.k==='gabu'&&m.st==='peek'){m.gc=m.rage?.75:1.1;fan(3,.3,80,{c:'#8ae06a'});sfx('water');return}
 if(m.k==='bull'&&['idle','rest'].includes(m.st)&&d>56){m.gc=1.9;fan(3,.26,96,{c:'#ff6a3a',big:1});sfx('gun1');return}
 if(m.k==='baku'&&m.st==='sit'&&d>58){m.gc=1.9;fan(2,.3,76,{c:'#b06ae8',po:1});return}
 if(m.k==='crane'&&m.st==='walk'&&d>44){m.gc=1.7;fan(m.rage?5:3,.26,88,{c:'#7ad0ff',big:1});return}
 if(m.k==='lion'&&['idle','rest'].includes(m.st)&&d>44){m.gc=1.6;fan(m.rage?4:2,.3,100,{c:'#bfe8ff',big:1});return}
 if(m.k==='mother'&&m.st==='walk'&&d>60){m.gc=1.1;fan(m.rage?3:1,.3,104,{c:'#ff5a8a',big:1});return}
 m.gc=.3}
// 強くなっても きく たま（さいごの ボスの バリア）
function hurtPct(p){if(gtOn())p*=.5;const dm=Math.max(3,Math.round(S.hpMax*p));FIGHT_T=T;S.hurtT=T;S.hp=Math.max(0,S.hp-dm);P.inv=1;sfx('ouch');return dm}
// さいごの ボス：のこり 2/3 と 1/3で バリアを はる。光の 玉を よけきると、つかれて 大チャンス
function bariCheck(m,dmg){if(m.k!=='mother'||m.sl||bossLocked(m))return dmg;if(m.st==='bari')return 0;const M=m.hpM||MDEF.mother.hp,n=m.bn||0,th=n===0?M*2/3:n===1?M/3:-1;if(th>0&&m.hp-dmg<=th){const d=Math.max(0,Math.round(m.hp-th));m.bn=n+1;m.st='bari';m.t=5.2;m.ba=0;m.bt=.7;BURST=0;S.sp=Math.min(S.sp||0,60);SHAKE=.5;sfx('ouch');FX.push({k:'num',x:m.x,y:m.y-46,t:1.6,v:'バリア！！',bad:1});if(!S.flags.qk_bari){S.flags.qk_bari=1;monoNow('バリアだ！ 光の 玉を よけて、消えるのを まとう！')}return d}return dmg}
function bariTick(m,dt){m.x+=(m.home[0]-m.x)*Math.min(1,dt*2);m.y+=(m.home[1]-m.y)*Math.min(1,dt*2);m.bt-=dt;m.ba+=dt*(m.bn===2?-1.5:1.25);if(m.bt<=0&&m.t>.4){const n=m.bn===2?4:3;m.bt=m.bn===2?.3:.34;for(let i=0;i<n;i++)eShot(m.x,m.y-14,m.ba+i*6.283/n,m.bn===2?74:66,0,{pct:.09,c:i%2?'#ff5ad8':'#7af0ff',big:1,t:3.4})}
 if(m.t<=0){m.st='tired';m.t=3.6;sfx('quest');FX.push({k:'num',x:m.x,y:m.y-46,t:1.4,v:'バリアが 消えた！',good:1})}}
function ebTick(dt){for(let i=EB.length-1;i>=0;i--){const b=EB[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.t-=dt;let del=b.t<=0||gwall(Math.floor(b.x/TS),Math.floor((b.y+4)/TS));
  if(!del&&roHit(b))del=1;
  if(!del&&Math.hypot(b.x-P.x,b.y-(P.y-7))<(b.big?9:7.5)&&P.inv<=0){del=1;const dm=b.pct?hurtPct(b.pct):hurtP(b.dmg);FX.push({k:'num',x:P.x,y:P.y-22,t:.8,v:dm,bad:1});knock(b.vx,b.vy,60,0);if(b.po&&Math.random()<.4)poisonP()}
  if(del){FX.push({k:'burst',x:b.x,y:b.y,t:.12});EB.splice(i,1)}}}
// たてロボの たて：上げて いる 時は たまを はじく
function shieldTick(m,d,dt){if(m.k!=='tate')return;m.shT=(m.shT==null?2.2:m.shT)-dt;if(m.shT<=0){m.shd=!m.shd;m.shT=m.shd?2.4:1.9}if(m.shd==null)m.shd=true}
// さいしょの へや：しっぱいして ざいりょうが なくなっても、ニッパーが 作れるように おぎなう
function shelterFix(){if(CUR!=='shelter'||S.flags.door||T<(shelterFix.t||0)||talking()||busy()||cnt('nipper'))return;shelterFix.t=T+2;const h=id=>cntA(id)+S.drops.filter(d=>d.id===id).length,add=(id,x,y)=>S.drops.push({id,x:x*TS,y:y*TS});let n=0;if(!S.comp.pico)for(let i=h('denchi');i<2;i++){add('denchi',i?4.5:12.5,i?9.5:4.5);n=1}if(h('code')<1){add('code',10.5,4.4);n=1}if(h('ha')<1&&h('junk')<2)for(let i=h('junk');i<2;i++){add('junk',i?12.5:10.5,i?10.2:8.5);n=1}if(n&&S.comp.pico)monoNow('あれ？ まだ ざいりょうが おちてるぞ！')}
function gunCommon(dt){shelterFix();if(S.flags.newRb&&!qFlow()&&!TIPQ.length&&CUR!=='ie'&&!S.robo){S.flags.newRb=0;say([['@pico','たくみ、工作台が 新しく なりました！「ロボ」で、いっしょに 戦う ロボットを 組み立てられます。'],['@pico','「ガン」では、ガンに つける 部品を 作れますよ。あとで 見てみて ください！']]);return}ebTick(dt);if(BURST&&BURST<=T)BURST=0}

/* ---- 絵 ---- */
function drawShot(g,s,ox,oy){const x=Math.round(s.x+ox),y=Math.round(s.y+oy),C=s.bu?['#ffffff','#ff5ad8']:s.G.c,l=Math.hypot(s.vx,s.vy)||1,ux=s.vx/l,uy=s.vy/l,st=s.G.st,q=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(a),Math.round(b),w,h||w)};
 const tail=(n,gap,w)=>{for(let i=n;i>=0;i--)q(i?C[1]:C[0],x-ux*i*gap-w/2,y-uy*i*gap-w/2,w)};
 if(st==='laser')tail(5,2.4,2);else if(st==='mega')tail(8,2.4,5);else if(st==='orb'){q(C[1],x-3,y-3,6);q(C[0],x-1,y-2,2);tail(2,3,2)}else if(st==='elec'){for(let i=0;i<4;i++)q(i%2?C[1]:C[0],x-ux*i*3+(-uy)*(i%2?2:-2)-1,y-uy*i*3+ux*(i%2?2:-2)-1,2)}
 else if(st==='drill'||st==='mis'){q('#140c18',x-4,y-3,8,6);q('#e8eef8',x-3,y-2,6,4);q(C[1],x-ux*5-2,y-uy*5-2,4);q('#ff5a3a',x+ux*3-1,y+uy*3-1,3)}else tail(1,3,3)}
function drawEB(g,ox,oy){for(const m of MOBS)if(m.st==='bari'){const x=Math.round(m.x+ox),y=Math.round(m.y-14+oy),r=30+Math.sin(T*8)*2;g.globalAlpha=.28;g.fillStyle='#7af0ff';g.beginPath();g.arc(x,y,r,0,6.3);g.fill();g.globalAlpha=1;for(let i=0;i<10;i++){const a=T*2.4+i*.628;g.fillStyle=i%2?'#ff5ad8':'#c8f8ff';g.fillRect(Math.round(x+Math.cos(a)*r)-1,Math.round(y+Math.sin(a)*r)-1,3,3)}}
 for(const b of EB){const x=Math.round(b.x+ox),y=Math.round(b.y+oy),r=b.big?4:3;g.fillStyle='#140c18';g.fillRect(x-r-1,y-r,r*2+2,r*2);g.fillRect(x-r,y-r-1,r*2,r*2+2);g.fillStyle=b.c;g.fillRect(x-r,y-r,r*2,r*2);g.fillStyle=Math.floor(T*12)%2?'#fff':'#fff4c0';g.fillRect(x-r+1,y-r+1,r,r)}}
function drawGunHud(g,ox,oy){if(!S)return;const G=gunNow();if(!G)return;const sp=(S.sp||0)/BNEED,fight=T-FIGHT_T<3||P.rlT;if(!fight&&sp<1)return;const x=Math.round(P.x+ox)-11,y=Math.round(P.y+oy)+4,W=22;
 g.fillStyle='#140c18';g.fillRect(x-1,y-1,W+2,8);g.fillStyle='#3a4258';g.fillRect(x,y,W,3);g.fillRect(x,y+4,W,2);
 if(P.rlT&&!(BURST>T)){g.fillStyle='#c8d0dc';g.fillRect(x,y,Math.round(W*Math.min(1,(T-P.rl0)/(P.rlT-P.rl0))),3);g.font='bold 7px monospace';g.textAlign='center';g.fillStyle='#140c18';g.fillText('リロード',x+12,y+15);g.fillStyle='#fff';g.fillText('リロード',x+11,y+14);g.textAlign='left'}
 else{g.fillStyle=BURST>T?'#ff5ad8':P.am<=G.mag*.25?'#ff7a3a':'#ffd83a';g.fillRect(x,y,Math.round(W*(BURST>T?1:Math.max(0,P.am)/G.mag)),3)}
 g.fillStyle=sp>=1&&Math.floor(T*6)%2?'#fff':'#ff5ad8';g.fillRect(x,y+4,Math.round(W*(BURST>T?(BURST-T)/4.5:sp)),2)}
function drawShield(g,m,x,y){if(m.k!=='tate'||!m.shd)return;const s=P.x>m.x?1:-1;g.fillStyle='#140c18';g.fillRect(x+(s>0?5:-9),y-17,4,17);g.fillStyle='#6aa0e8';g.fillRect(x+(s>0?6:-8),y-16,2,15);g.fillStyle='#d8f0ff';g.fillRect(x+(s>0?6:-8),y-16,1,6)}

/* ===== 工作台「ガン」：ガンの カスタム ===== */
const GMI={b0:['..........','..........','.........','rrrrrrrrrr','rqqqqqqqqr','rrrrrrrrrr'],b1:['..........','.........','66........','rrrrrrrrrr','rqqqqqqqqU','rrrrrrrrrr','66........'],b2:['rrrrrrrrr.','rqqqqqqqo.','rrrrrrrrr.','..........','rrrrrrrrr.','rqqqqqqqo.','rrrrrrrrr.'],b3:['......rrr.','...rrrqqo.','rrrqqrrr..','rrqqqqqqo.','rrrqqrrr..','...rrrqqo.','......rrr.'],
 m0:['..rrrrr...','..rqqqr...','..r555r...','..rqqqr...','..r555r...','..rqqqr...','..rrrrr...'],m1:['.rrrrrrrr.','.rqqqqqqr.','.r555555r.','.rqqqqqqr.','.r555555r.','.rqqqqqqr.','.r555555r.','.rrrrrrrr.'],m2:['....yy....','...yyyrrr.','..yyyrqqr.','.yyyyyyqr.','...yyyr5r.','..yyyrqqr.','..yyrrrrr.','..y.......'],m3:['..33333...','..3w333...','..3y33y...','..33y33...','..3y33y...','..33333...','..33333...'],
 c0:['..........','..........','...rrrr...','...r..r...','...r..r...','...rrrr...'],c1:['....o.....','...oo.....','..ooyo....','..oyyoo...','.ooywyo...','.oyywyoo..','.ooyyyo...','..oooo....'],c2:['.....yy...','....yy....','...yyy....','..yyyyyy..','....yyy...','...yyy....','...yy.....','...y......'],c3:['..........','......6...','.......66.','rrrrrrrr66','.......66.','......6...'],c4:['..bbbbbb..','.b......b.','b...bb...b','b..bbbb..b','b..bbbb..b','b...bb...b','.b......b.','..bbbbbb..']};
const gmiU={};function gmURL(id){if(gmiU[id])return gmiU[id];const w=Math.max(...GMI[id].map(r=>r.length));const s=spr(oi(GMI[id].map(r=>r.padEnd(w,'.')).join('/')));return gmiU[id]=icoURL(s)}
function icoURL(s){const c=document.createElement('canvas');c.width=c.height=48;const g=c.getContext('2d');g.imageSmoothingEnabled=false;const k=Math.max(1,Math.floor(48/Math.max(s.width,s.height)));g.drawImage(s,Math.floor((48-s.width*k)/2),Math.floor((48-s.height*k)/2),s.width*k,s.height*k);return c.toDataURL()}
let cusSel=null;
const needOkO=o=>Object.entries(o).every(([k,n])=>cntA(k)>=n);
const needHTML=o=>`<div class="rin">${Object.entries(o).map(([k,n])=>`<span class="${cntA(k)<n?'miss':''}"><img src="${iconURL(k)}" alt="">${nm(k)}<b><small>いま</small> ${cntA(k)}　<small>いる</small> ${n}</b></span>`).join('')}</div>`;
const gmOpen=id=>!GMOD[id].c||coreN()>=GMOD[id].c;
const gmAff=()=>coreN()>=1&&Object.keys(GMOD).some(k=>!gmOwn(k)&&gmOpen(k)&&needOkO(GMOD[k].need));
function renderGun(){const w=S.w&&GDEF[S.w]?S.w:null,G=w?gunOf(w):null,M=gm();
 const bar=(n,v,mx)=>`<div class="gsr"><span>${n}</span><i><u style="width:${Math.max(6,Math.min(100,v/mx*100))}%"></u></i></div>`;
 let h=wbTabs()+`<div class="gtop"><div class="gpic">${w?`<img src="${iconURL(w)}" alt="">`:px('fist')}<b>${w?nm(w):'ガンなし'}</b><small>${G?G.ty:''}</small></div><div class="gst">${G?bar('つよさ',watk(w)*G.k*(G.n||1)*(G.twin?2:1),70)+bar('はやさ',1/G.cd,7)+bar('とどく',G.r,190)+bar('たま',G.mag,50):'<p class="pp sm">下の「ぶき」の マスで ガンを もとう</p>'}</div></div>`;
 for(const[s,sn]of GMS){h+=`<div class="gsl"><span class="lb">${sn}</span><div class="gro n${Object.keys(GMOD).filter(k=>GMOD[k].s===s).length}">${Object.keys(GMOD).filter(k=>GMOD[k].s===s).map(k=>{const D=GMOD[k],op=gmOpen(k),ow=gmOwn(k),on=M[s]===k;return`<button data-a="G${k}" class="${on?'eq':''} ${ow?'':'no'}">${!ow&&op&&needOkO(D.need)?'<b class="n ok">作れる</b>':''}<img src="${gmURL(k)}" alt="" class="${op?'':'sil'}"><small>${op?D.n:'？？？'}</small></button>`}).join('')}</div></div>`}
 h+=`<p class="gdc">${renderBench.msg||'部品を タップすると、すぐに つけかえられるよ'}</p>`;
 let pop='';if(cusSel&&GMOD[cusSel]&&!gmOwn(cusSel)){const D=GMOD[cusSel],op=gmOpen(cusSel),ok=op&&needOkO(D.need);pop=`<div class="rpop" data-a="rx"><div class="rpc" data-a="nop"><img class="ri ${op?'':'sil'}" src="${gmURL(cusSel)}" alt=""><b class="rn">${op?D.n:'？？？'}</b><p>${op?D.d:`コアを ${D.c}つ もどすと 作れるように なるよ`}</p>${op?needHTML(D.need)+(ok?'':'<p class="miss">ざいりょうが 足りない</p>')+`<div class="rcb"><button data-a="gmk" ${ok?'':'disabled'}><b>作って つける</b></button></div>`:''}<button class="rbk" data-a="rx">もどる</button></div></div>`}
 renderBench.msg='';panel('工作台',`<div class="mbody">${h}</div><button class="big w quit" data-a="close">とじる</button>${pop}`,a=>{
  if(cusCommon(a,renderGun))return;
  if(a[0]==='G'){const k=a.slice(1),D=GMOD[k];if(gmOwn(k)){gm()[D.s]=k;P.amW=null;sfx('craft');renderBench.msg=`<b>${D.n}</b>：${D.d}`;S.flags.gmUse=(D.need?1:S.flags.gmUse)||0;save()}else cusSel=k,sfx('tap');renderGun();return}
  if(a==='gmk'){const k=cusSel,D=GMOD[k];if(!needOkO(D.need))return;for(const i in D.need)takeA(i,D.need[i]);S.gmo=S.gmo||{};S.gmo[k]=1;gm()[D.s]=k;P.amW=null;S.flags.gmUse=1;cusSel=null;sfx('craft');setTimeout(()=>sfx('quest'),250);S.dex+=2;renderBench.msg=`<b>${D.n}</b>が できた！ ${D.d}`;renderGun();save();return}
 });$('pan').classList.add('menu');swipeFn=null}
function cusCommon(a,re){if(a==='close'){sfx('tap');closePanel();return 1}if(a==='nop')return 1;if(a==='rx'){cusSel=null;sfx('tap');re();return 1}if(a.startsWith('Wt_')){wbt=a.slice(3);rsel=null;cusSel=null;mpg=0;renderBench.msg='';sfx('tap');renderBench();return 1}return 0}
