/* ===== 2の ものがたり：コア・なかま・クエスト ===== */
// ---- 7つの コア ----
const CORES=['dump','metro','dome','minato','reitou','odori','tower'];
const COREN={dump:'電気の コア',metro:'電車の コア',dome:'みどりの コア',minato:'水の コア',reitou:'電波の コア',odori:'車の コア',tower:'さいごの コア'};
const COREC={dump:'#ffd83a',metro:'#ff8a3a',dome:'#6ae05a',minato:'#4ac8ff',reitou:'#c8a0ff',odori:'#ff5a6a',tower:'#ff9ae0'};
const coreOn=id=>!!(typeof S!=='undefined'&&S&&S.flags&&S.flags['core_'+id]);
const coreN=()=>CORES.filter(coreOn).length;
const coreHave=()=>CORES.find(id=>S.boss[id]&&!coreOn(id));
// ---- ボスの 場所（ここだけで きめる） ----
const BPOS={dump:['baku',7,24,'sit'],metro:['metrobot',25.5,25.5,'fly'],dome:['gabu',17,14.4,'dive'],minato:['crane',27,20,'walk'],reitou:['lion',12,5,'idle'],odori:['bull',38,14,'idle'],tower:['mother',17,16,'walk']};
// ボスと たたかえる ように なる じょうけん
const BOSSQ={dump:()=>S.q>=QI('ゴミバクーン'),metro:()=>S.q>=QI('ゴーストメトロ'),dome:()=>!!S.comp.hana,minato:()=>!!S.comp.kai,reitou:()=>S.q>=QI('コオリオン'),odori:()=>S.q>=QI('ブルドガン'),tower:()=>S.q>=QI('マザー')};
const BZONE={dump:'ゴミの おく',metro:'電車の 車こ',dome:'まんなかの 池',minato:'クレーンの 広場',reitou:'ライオンの 間',odori:'大きな 交差点',tower:'マザーの 部屋'};

/* ---- 仲間（6人。いっしょに 歩けるのは 3人まで） ---- */
const PARTY=3;
const CDEF={
 pico:{n:'ピコ',spr:()=>PICO,cd:1.6,dmg:2,shot:'beam',ab:'小さな ビームで てつだって くれる',stay:'ひろばの みんなを 元気に してくれる',
  l:['ピピッ！ きょうも いい 天気 です！','たくみの むねの 音、ドキドキ いってます。たのしい って ことですね！','ピコは なぜか、中央タワーを 見ると むねが あつく なります……。','あかりが ふえるの、だいすき です！'],g:['jelly','coin','denchi']},
 roro:{n:'ロロ',spr:()=>RORO_S,cd:9,dmg:0,ab:'とおくの 落とし物を ひろって くれる',stay:'荷物を とどけて くれる',
  l:['まいど！ なんでも はこびます！','ゴミの 山に うまってた 時は、もう だめかと 思ったよ。','ぼくの なかまは、へんな 電波で おかしく なっちゃったんだ。','荷物は、とどけるまでが しごと なんだ。'],g:['fnikuman','sheet','coin','fudon']},
 mio:{n:'ミオ',spr:()=>MIOS,cd:1.5,dmg:2,shot:'junk',ab:'ガラクタを なげて たたかって くれる',stay:'電車の せいびを してくれる',
  l:['スパナが あれば、なんでも なおせるよ！','地下鉄の トンネルは、わたしの にわ みたいな もの。','電車の 音を 聞くと、ねむく なるんだよね。','いつか、空まで 行く 電車を 作りたいな！'],g:['pipe','code','gear','cable']},
 hana:{n:'ハナ',spr:()=>HANAS,cd:9,dmg:0,ab:'おなかが へると、少し 元気に してくれる',stay:'花の 水やりを してくれる',
  l:['花にも、すきな 音楽が あるのよ。','水と 光が あれば、どこでも みどりは 育つわ。','つかれたら、花の かおりを かいでね。','ドームの まんなかの 池、とても きれいだったの。'],g:['orange','koke','jelly','glass']},
 kai:{n:'カイ',spr:()=>BOY,cd:1.05,dmg:2,shot:'junk',ab:'すばやく ガラクタを なげて くれる',stay:'荷物を キャッチして、荷物ボックスに 入れて くれる',
  l:['キャッチなら だれにも まけない！','しおの においが すると 元気が 出るんだ。','ぼうしを 風に とばされたこと、もう 7回 あるよ。','いつか 大きな 船で たびを するんだ！'],g:['glass','fonigiri','iroglass','coin']},
 gad:{n:'ガド',spr:()=>GADS,cd:2.4,dmg:4,shot:'gear',ab:'たてで まもって くれる（まもり ＋2）',stay:'ひろばの 見はりを してくれる',
  l:['ガガ……たくみ、まもる。','こおりの 中、100年 ねてた。ながい。','ガド、花を ふまない。気をつけて 歩く。','つよい だけでは、だめ。やさしい が、いちばん。'],g:['tekkotsu','ita','soukou','junk']},
};
const CN=k=>S&&S.comp&&S.comp[k]?S.comp[k].name:CDEF[k]?CDEF[k].n:k;
const partyL=()=>Object.values(S.comp).filter(c=>c&&c.party);
const partyHas=k=>!!(S&&S.comp&&S.comp[k]&&S.comp[k].party);
function joinComp(k,x,y){const full=partyL().length>=PARTY;S.comp[k]={k,name:CDEF[k].n,party:full?0:1,home:'machi',x:x*TS+8,y:y*TS+12,trail:[],cd:0,love:0};if(full&&CUR!=='machi'){S.comp[k].x=(FIRE.x+2)*TS;S.comp[k].y=(FIRE.y+1)*TS}
 FX.push({k:'poof',x:x*TS+8,y:y*TS+6,t:.5});
 return[['',`${CDEF[k].n}が 仲間に なった！（いま ${Object.keys(S.comp).length}人）`],...(full?[['',`いっしょに 歩けるのは ${PARTY}人まで。${CDEF[k].n}は さきに ひろばへ 行ったよ。ひろばで 話すと 入れかえられる。`]]:Object.keys(S.comp).length===2?[['','仲間は 6人 いるらしい。いっしょに 歩けるのは 3人まで。とくいな ことが みんな ちがうよ！']]:[])]}

/* ---- さいしょの へや：ねむっている ピコ ---- */
const PICOP={x:4,y:7};const picoOn=()=>!!(S&&S.comp&&!S.comp.pico&&!S.flags.picoGone);
function wakePico(){const n=cntA('denchi');
 if(n<2){say([['たくみ','小さな ロボットだ。目を とじて、うごかない……。'],['たくみ',`せなかの でんちが 2こ なくなっている。へやの 中に おちていないかな？（いま ${n}こ）`]]);return}
 takeA('denchi',2);sfx('craft');const jl=joinComp('pico',PICOP.x,PICOP.y);
 say([['たくみ','よし、でんちを 入れたぞ……！'],['','ウィーン……ピッ、ピピッ！'],['@pico','おはよう ございます！ ピコです！ あなたは、たくみ ですね？'],['たくみ','えっ、どうして ぼくの 名前を しってるの？'],['@pico','カプセルに 書いて ありました。ねていた 時間は……えーと……100年 です！'],['たくみ','ひゃ、100年！？'],...jl],()=>{sfx('quest');checkQuest();save()})}
function openDoor(){S.flags.door=1;sfx('chop');SHAKE=.2;say([['たくみ','ニッパーで コードを パチン！ パチン！'],['','ゴゴゴ……ドアが 開いた！']],()=>{checkQuest();save()})}

/* ---- 出会い ---- */
function meetRoro(){if(!cnt('shovel')){S.flags.roroMet=1;say([['ゴミの 中の 声','もがもが……だれか〜！ ここから 出して〜！'],['たくみ','ゴミの 山に ロボットが うまってる！ 手では ほれないや……。'],['@pico','スコップが あれば ほれます！ 鉄パイプと 鉄の 板と コードで 作れますよ。']],()=>checkQuest());return}
 sfx('chop');P.swing={k:'shovel',t0:T};SHAKE=.2;const jl=joinComp('roro',RORO.x,RORO.y);
 say([['たくみ','スコップで ザクッ、ザクッ……。'],['','スポーン！！'],['@roro','ぷはーっ！ たすかった！ ぼく、はいたつロボの ロロ！'],['@roro','まちの ロボットが、とつぜん へんな 電波で おかしく なって……にげてたら、ゴミに うまっちゃったんだ。'],['たくみ','ほかの ロボットも、ほんとうは やさしいの？'],['@roro','うん。戦って スイッチを 切れば、もう あばれないよ。おれいに、はいたつ用の 地図を あげる！'],...jl],()=>{sfx('quest');mapNow('dump',[['@roro','これが ゴミすて場の 地図。いちばん おくに、大きいのが いるよ……。']]);save()})}
function meetMio(){say([['シャッターの むこうの 声','だれか いるの！？ わたし、ミオ！'],['ミオ','電気が 切れて、シャッターが 開かなく なっちゃったの！'],['ミオ','よこの きかいに ヒューズを 3こ 入れたら うごくはず。地下鉄の どこかに おちてるよ。青く 光るから、すぐ わかる！'],['たくみ','まってて。さがしてくる！']],()=>{S.flags.mioMet=1;checkQuest();save()})}
function shutter(){if(S.flags.shut)return;const n=cntA('fuse');if(!S.flags.mioMet){meetMio();return}
 if(n<3){say([['ミオ',`ヒューズは いくつ あった？ 3こ ひつよう なの。（いま ${n}こ）`]]);return}
 takeA('fuse',3);sfx('build');SHAKE=.3;S.flags.shut=1;applyGates();say([['たくみ','カチッ、カチッ、カチッ。3つ 入れたぞ！'],['','ウィーン……ガラガラガラ！ シャッターが 開いた！']],()=>{checkQuest();save()})}
function meetMio2(){const jl=joinComp('mio',MIOP.x,MIOP.y);say([['@mio','やったー！ 外の 空気だ！ ありがとう！'],['@mio','わたし、電車を なおす しごとを しているの。トンネルの 町から 来たんだ。'],['@mio','線路の おくの 車こに、おばけ電車が すみついて……町の 人は、みんな にげちゃった。'],['たくみ','ぼくたちが 止めるよ！'],['@mio','じゃあ わたしも 行く！ スパナなら まかせて！'],...jl],()=>{sfx('quest');mapNow('metro',[['@mio','地下鉄の 地図だよ。車この 入り口は、さびた 柱で ふさがってるの。']]);save()})}
function meetHana(){
 if(!S.flags.hanaMet){S.flags.hanaMet=1;say([['花の せわを する 人','……あら、お客さん？ めずらしいわね。'],['ハナ','わたしは ハナ。この ドームの 花を 育てているの。'],['ハナ','でも、池に へんな ロボットが すみついて、水が 止まってしまって……。花が かれそうなの。'],['ハナ','ひろばの ふん水の 水を、タンクに くんで きて くれないかしら？'],...(cnt('tank')?[]:[['たくみ','水タンクなら、鉄こつと ギザギザ鉄で 作れるぞ！']])],()=>{checkQuest();save()});return}
 if(!(S.tank>0)){say([['ハナ',cnt('tank')?'タンクが からっぽみたい。ひろばの ふん水で 水を くんで きてね。':'水タンクは、鉄こつと ギザギザ鉄で 作れるわ。さびた 柱を 切ると、鉄こつが とれるのよ。']]);return}
 S.tank=0;sfx('water');FX.push({k:'water',x:HANAP.x*TS+8,y:HANAP.y*TS+8,t:1});const jl=joinComp('hana',HANAP.x,HANAP.y);
 say([['','サーッ……。花が、ふわっと 顔を 上げた！'],['@hana','まあ……！ ありがとう。花も よろこんでるわ。'],['@hana','おれいに、わたしも てつだわせて。池の ロボット、ガブリーナを 止めたいの。'],...jl],()=>{sfx('quest');mapNow('dome',[['@hana','ドームは うずまきの 形なの。この 地図が あれば まよわないわ。']]);save()})}
function meetKai(){
 if(!S.flags.kaiMet){S.flags.kaiMet=1;S.flags.kai0=S.flags.fc||0;say([['つり人みたいな 男の子','しーっ！ いま 大物が 来そうなんだ。'],['カイ','ぼくは カイ。空の 荷物 キャッチの めいじんさ！'],['カイ','きみも じしゃくを もってるの？ じゃあ しょうぶだ！ この 港で 荷物を 2こ キャッチして みせてよ！'],['カイ','かったら、クレーンガーの ひみつを 教えて あげる。']],()=>{checkQuest();save()});return}
 const n=(S.flags.fc||0)-(S.flags.kai0||0);if(n<2){say([['カイ',`いま ${n}こ だね。2こ キャッチ できるかな？ さんばしの ちかくに キャッチ場が あるよ！`]]);return}
 const jl=joinComp('kai',KAIP.x,KAIP.y);say([['@kai','うわっ、ほんとに 2こ キャッチ したの！？ まいった！'],['@kai','やくそくだ。クレーンガーは ものすごく かたい。でも、ツメを ふりおろした あとは、ゆかに ささって うごけなく なるんだ！'],['@kai','あいつが いなくなれば、船が 出せる。ぼくも 行くよ！'],...jl],()=>{sfx('quest');mapNow('minato',[['@kai','港の 地図、あげる。はしの 場所は おぼえておいてね！']]);save()})}
const HEATF=['nikuman','pizza','gohan','tako','pasta','yakisoba','gyoza','cake','spcurry','bigramen'];
function meetGad(){const L=[];let n=0;for(const id of HEATF){const c=Math.min(3-n,cntA(id));if(c>0){L.push([id,c]);n+=c}if(n>=3)break}
 if(!S.flags.gadMet){S.flags.gadMet=1;say([['たくみ','わっ、大きな ロボットが こおってる！'],['@pico','たてロボ です。でも……泣いて いるみたい。なみだまで こおっています。'],['こおった ロボット','サム……イ……。アタタカイ モノ……。'],['たくみ',`あたためた 食べ物を 3つ、まわりに おいて あげよう！（いま ${n}こ）`]],()=>{checkQuest();save()});return}
 if(n<3){say([['こおった ロボット','サム……イ……。'],['たくみ',`あたためた 食べ物が 3つ いる。（いま ${n}こ）キッチンで 作って こよう。`]]);return}
 for(const[id,c]of L)takeA(id,c);sfx('cook');FX.push({k:'burst',x:GADP.x*TS+8,y:GADP.y*TS,t:.3});const jl=joinComp('gad',GADP.x,GADP.y);
 say([['','ほかほか……。ゆげで、こおりが とけて いく！'],['@gad','ガガ……。アッタカイ。ガド、うごける。'],['@gad','ガド、ライオンに さからった。だから こおらされた。みんなを いじめるの、いや だった。'],['たくみ','やさしいんだね。いっしょに 行こう！'],['@gad','ガド、たくみ まもる！'],...jl],()=>{sfx('quest');mapNow('reitou',[['@gad','これ、タワーの 地図。上へ 行くには、でんげんスイッチを 3つ 入れる。']]);save()})}
function meetOji(){if(S.flags.ojii)return;if(!swAll('tower')){S.flags.ojiMet=1;say([['たくみ','ガラスの カプセルの 中に、だれか ねむっている……！'],['たくみ','……おじいちゃん！！'],['',`カプセルの でんげんが 入っていない。タワーの 西と 東の ろう下に、スイッチが あるみたいだ。（${swN('tower')} / 2）`]],()=>{checkQuest();save()});return}
 S.flags.ojii=1;sfx('quest');SHAKE=.3;applyGates();say([['','プシューッ……！ カプセルが 開いた。'],['はかせ','……おお……たくみ か？ 大きく なったのう。いや、わしが ちぢんだ のかな？'],['たくみ','おじいちゃん！ 本当に おじいちゃんだ！'],['はかせ','マザーは、わしが 作った。みんなを まもる ためにな。じゃが 長い 時間で こわれ、町を 止めて しまった。'],['はかせ','さいごに のこった「やさしい 心」を、小さな ロボットに うつして にがした と、マザーの きろくに 書いて あった。'],['たくみ','小さな ロボット……それって、ピコ！？'],['はかせ','そうじゃ。心を とりもどせば、マザーは 元に もどる。いま、光の はしを 出そう。たのんだぞ！']],()=>{checkQuest();save()})}

/* ---- でんげんスイッチ・ヒューズ ---- */
function hitSw(i){S.sw=S.sw||{};const L=S.sw[CUR]=S.sw[CUR]||{};if(L[i]){monoNow('もう 入っている。青い ランプが 光っている。');return}
 if(CUR==='reitou'&&!S.comp.gad||CUR==='odori'&&S.q<QI('とまった 信号')){say([['たくみ',CUR==='reitou'?'大きな スイッチだ。こおりついて うごかない……。':'「信号の スイッチ」と 書いてある。いまは さわらないで おこう。']]);return}
 L[i]=1;sfx('build');SHAKE=.2;FX.push({k:'burst',x:SWS[CUR][i][0]*TS+8,y:SWS[CUR][i][1]*TS,t:.3});const n=swN(CUR),a=SWS[CUR].length;applyGates();
 const DONE={reitou:'ゴゴゴ……！ いちばん 上の 門が 開いた 音が した！',odori:'ピカッ！ 信号が 青に かわって、東の かべが 下がった！',tower:'カプセル室の ほうで、ブーンと 音が した！'}[CUR];
 say([['',`ガチャン！ ${SWN[CUR]}が 入った。（${n} / ${a}）`],...(n>=a?[['',DONE]]:[])],()=>{if(CUR==='odori'&&!hasMap('odori'))mapNow('odori',[['たくみ','あっ、スイッチの 画面に 大通りの 地図が うつった！']]);checkQuest();save()})}
function takeFuse(i){S.flags.fuse=S.flags.fuse||{};if(S.flags.fuse[i])return;S.flags.fuse[i]=1;give('fuse',1,1);sfx('pick');monoNow(`ヒューズを 見つけた！（${Math.min(3,cntA('fuse'))} / 3）`);checkQuest();save()}
const fuseOn=i=>CUR==='metro'&&S.flags.mioMet&&!(S.flags.fuse&&S.flags.fuse[i])&&!S.flags.shut;

/* ---- コアの 柱 ---- */
const CORET={
 dump:()=>[['','ひろばの 街灯が、ぽっ、ぽっ、ぽっ……と ともっていく！'],['たくみ','電気が ついた！'],['@pico','お店の ロボットも、フード マシンも、ゲーム マシンも、目を さましました！']],
 metro:()=>[['','ゴトン……ゴトン……。地下鉄の トンネルに 明かりが つづいていく！'],['@mio','電車が うごいた！ ……あっ、だれか のってるよ！'],['駅長さん','いやあ、100年ぶりの 朝かと 思ったよ。わたしは この 駅の 駅長だ。'],['ちびっ子','ねえねえ、ここに すんでも いい？'],['駅長さん','トンネルの 西は「みどりの ドーム」、東は「水びたしの 港」だ。どちらの 門も 開いたよ。'],['駅長さん','それと、柱の よこに「ぼうえい ベル」を つけておいた。ひろばを まもる れんしゅうに 使っておくれ。'],['','ゲーム マシンに、新しい ゲームが ふえた！']],
 dome:()=>[['','ひろばに、みどりの めが ぽんぽん 出てきた！'],['@hana','土が 生きかえったのね……。いい におい。'],['大工さん','木の においに さそわれて 来たぜ！ 家づくりなら まかせな！'],['','フード マシンの メニューが ふえた！']],
 minato:()=>[['','ザザーッ……！ ふん水から、きれいな 水が ふき上がった！'],['@kai','やったー！ 海の 水も すきとおってる！'],['コックさん','いい 水が あるなら、りょうりが できるわね。わたしも この 町で はたらくわ！'],['','ゲーム マシンに、新しい ゲームが ふえた！']],
 reitou:()=>[['','ザザッ……ザザザッ……。柱の スピーカーから、声が 聞こえる！'],['スピーカーの 声','……こちら 中央タワー……。だれか……聞こえるか……。'],['たくみ','この 声……おじいちゃん！？'],['スピーカーの 声','その 声は、たくみ か！ よかった……むかしの 村の ゆめは、とどいた ようじゃな。'],['たくみ','あの ゆめ、おじいちゃんが 見せて くれたの？'],['スピーカーの 声','生きる 知えと、力を 合わせる 楽しさを わすれて ほしくなくてな。わしは タワーで ねむっておる。……ドームの 北の 門の あんごうを 送るぞ。大通りを ぬけて、来て……くれ……。'],['','ピピピッ！ ドームの 北の 門が 開いた！'],['','ゲーム マシンに、新しい ゲームが ふえた！']],
 odori:()=>[['','ブロロロ……！ 大通りの 車が、つぎつぎに 走りだした！'],['バスの うんてんしゅさん','ひろば行きの バス、しゅっぱつ しまーす！'],['たくみ','ひろばの 北の ゲートも 開いた！ 大通りまで すぐだ。'],['@pico','のこる コアは、あと 1つ……。中央タワー です。']],
};
// さいごの コア→エンディング（とちゅうで とじても、開き直したら はじめから 見られる）
function finale(){checkQuest.busy=1;S.flags.core_tower=1;save();endingScene(()=>{S.day++;S.time=7*60;S.flags.nt=(S.flags.nt||0)+1;S.flags.dfc=0;S.flags.picoGone=0;S.comp.pico={k:'pico',name:S.flags.picoN||CDEF.pico.n,party:0,home:'machi',x:(PIL.x+1)*TS,y:(PIL.y+3)*TS,trail:[],cd:0,love:S.flags.picoL||0};morning();villArrive(()=>{checkQuest.busy=0;checkQuest();save()})});}
// 開き直した 時：とちゅうで きれた 場面を つづける
function resumeFix(){const Q=S.sq||{};
 if(S.dfh){S.hp=Math.max(1,Math.min(S.hpMax,S.dfh[0]));S.mz=S.dfh[1];delete S.dfh} // ぼうえいせんの とちゅうで とじた
 // もらえなかった ごほうび・建たなかった 家を なおす（0.3-3までに なくした きろくも）
 for(const q of SUBQ)if(Q[q.id]===2&&q.house!=null&&!(S.vh&&S.vh[q.house])){S.vh=S.vh||{};S.vh[q.house]=VHS[q.house]}
 if(Q.m_ie2===2&&!S.built.ie2){S.built.ie2=S.day;applyIe()}
 const ow=id=>(S.owe||[]).some(e=>e[0]===id);for(const t of TRES)if(S.flags[t.f]&&!S.seen[t.it[0][0]]&&!ow(t.it[0][0]))owe(t.it);
 if(S.flags.sqAll&&!S.seen.starbadge&&!ow('starbadge'))owe([['starbadge',1]]);
 if((S.owe||[]).length)whenFree(()=>{const L=payOwe();if(L.length){sfx('piro');toast('まえに もらう はずだった 物を うけとった：'+L.map(([k,n])=>nm(k)+'×'+n).join('、'));save()}});
 if(coreOn('tower')&&S.flags.picoGone){checkQuest.busy=1;setTimeout(finale,700);return}
 if(CUR==='tower'&&S.comp.pico&&S.q>=QI('川の むこう')&&!S.boss.tower)setTimeout(()=>whenFree(picoLeave),900);
 for(const[c,m]of[['roro','dump'],['mio','metro'],['hana','dome'],['kai','minato'],['gad','reitou']])if(S.comp[c]&&!hasMap(m)&&!(S.mapQ||[]).some(e=>e.id===m))mapEvent(m,[['@'+c,`そうだ、${MAPS[m].n}の 地図を わたすね！`]]);
 if(swAll('odori')&&!hasMap('odori'))mapEvent('odori',[['たくみ','スイッチの 画面に うつった 地図を、メモしておこう！']])}
function lookPil(){const id=coreHave();
 if(!id){say([['たくみ',coreN()?`コアの 柱だ。いま ${coreN()}つの コアが 光っている。（のこり ${7-coreN()}つ）`:'大きな 柱だ。丸い あなが 7つ あいている。'],...(S.flags.pil?[]:[['@pico','これは「コアの 柱」。電気や 水や 電車……町の ぜんぶの 力を おくる ところ です。'],['@pico','でも、7つの コアは ぜんぶ、あばれている ボス ロボットに とられて しまいました……。'],['たくみ','じゃあ、ボスを 止めて コアを とりかえせば、町は 元に もどるんだね！']])],()=>{S.flags.pil=1;checkQuest();save()});return}
 if(id==='tower'){finale();return}
 checkQuest.busy=1;sfx('build');P.dir='u';const fd=$('fade');say([['たくみ',`${COREN[id]}を、柱の あなに はめるぞ……。せーの！`],['','カチッ……ブゥゥゥン……！']],()=>{sfx('quest');SHAKE=.4;fd.style.background='#fff';fd.classList.add('on');setTimeout(()=>{S.flags['core_'+id]=S.day;applyGates();buildMM();villInit.done=0;fd.classList.remove('on');for(let i=0;i<6;i++)FX.push({k:'burst',x:(PIL.x+1)*TS+Math.cos(i)*18,y:PIL.y*TS+Math.sin(i)*14,t:.3});setTimeout(()=>{fd.style.background='';questBanner('clear','町の 力が もどった！',COREN[id]);sfx('fanfare');setTimeout(()=>say(CORET[id](),()=>{checkQuest.busy=0;checkQuest();save()}),2000)},700)},800)})}
function drawPil(g,x,y){const R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};
 R('rgba(20,30,40,.35)',-2,28,36,5);R('#140c18',0,14,32,18);R('#6a7694',1,15,30,16);R('#8a98ba',1,15,30,3);R('#3e4660',1,27,30,4);R('#140c18',5,-34,22,50);R('#4a5674',6,-33,20,48);R('#7a88ac',6,-33,4,48);R('#2e3850',22,-33,4,48);R('#140c18',3,-38,26,6);R('#8a98ba',4,-37,24,4);
 const P7=[[11,-30],[17,-30],[14,-22],[11,-14],[17,-14],[14,-6],[14,3]];CORES.forEach((id,i)=>{const[a,b]=P7[i],on=coreOn(id);R('#140c18',a-1,b-1,6,6);R(on?COREC[id]:'#1c2030',a,b,4,4);if(on){R('#ffffff',a+1,b+1,1,1);if(Math.floor(T*2+i)%7===0)R('#ffffff',a,b,4,1)}});
 if(coreN()>=7&&Math.floor(T*4)%2)R('#ff9ae0',14,-44,4,5);else if(coreN())R(COREC[CORES[Math.floor(T*2)%7]]||'#fff',15,-41,2,3);
 if(coreHave()&&Math.floor(T*3)%2){R('#140c18',12,-52,8,12);R('#ffd83a',14,-51,4,7);R('#ffd83a',14,-43,4,2)}}

/* ---- フード マシン（1日に 1回 ただで 食べ物が 出る） ---- */
const FMENU=[['dump',['sand','juice','jelly']],['metro',['fyaki']],['dome',['orange','fgyoza']],['minato',['framen']],['reitou',['icecream']],['odori',['fpizza']],['tower',['donut']]];
const fmPool=()=>FMENU.filter(([c])=>coreOn(c)).flatMap(x=>x[1]);
const fmN=()=>2+Math.ceil(coreN()/2);
function openFM(){
 if(!coreOn('dump')){say([['たくみ','古い じはんきみたいだ。「フード マシン」と 書いてある。電気が 来ていないから、うごかない。']]);return}
 const free=S.flags.fmD!==S.day,k=cntA('coin'),L=fmPool(),n=fmN();if(!S.flags.fm){S.flags.fm=1}
 panel('フード マシン',`<div class="zd bx"><img class="bxim" src="${iconURL('sand')}" alt=""><div class="gr"><b style="font-size:15px;line-height:1.35">${free?'「おはようございます！ きょうの ぶんを どうぞ」':'「きょうの ぶんは おわりました」'}</b><small>まいにち 1回、ただで ${n}こ 出るよ。コアが ふえると、数と メニューが ふえる！</small></div></div>${openFM.msg?`<p class="qok">${openFM.msg}</p>`:''}`+mgrid(L,id=>`<button class="${S.seen[id]?'':'no'}" data-a="nop"><img src="${iconURL(id)}" alt=""><small>${S.seen[id]?nm(id):'？？？'}</small>${cntA(id)?`<small class="k">${px('bag')}${cntA(id)}</small>`:''}</button>`,'','ivg',0,0,[4,3])+`<button class="big b" data-a="free" ${free?'':'disabled'}>${free?`きょうの ぶんを もらう（${n}こ）`:'また あした！'}</button><button class="big" data-a="coin" ${k>=3?'':'disabled'} style="margin-top:8px">コイン3こで 2こ 出す（いま ${k}こ）</button>`,a=>{
  if(a==='free'||a==='coin'){if(a==='free'){if(S.flags.fmD===S.day)return;S.flags.fmD=S.day}else{if(cntA('coin')<3)return;takeA('coin',3)}const got={};for(let i=0,m=a==='free'?n:2;i<m;i++){const id=L[Math.floor(Math.random()*L.length)];got[id]=(got[id]||0)+1}for(const id in got)give(id,got[id],1);S.flags.fmN=(S.flags.fmN||0)+1;sfx('pick');openFM.msg='ガコン！ '+Object.entries(got).map(([i,c])=>nm(i)+'×'+c).join('、');openFM();checkQuest();save()}});openFM.msg=''}
function drawFM(g,x,y){const on=coreOn('dump'),R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};R('rgba(20,30,40,.3)',-2,14,20,3);R('#140c18',-2,-15,20,31);R(on?'#3a9ad8':'#5a6272',-1,-14,18,29);R(on?'#8ad4ff':'#7a828e',-1,-14,2,28);R(on?'#fff4d8':'#8a8e96',1,-12,14,5);R(on?'#ff7a3a':'#5a5e66',3,-11,3,3);R(on?'#6ac04a':'#5a5e66',7,-11,3,3);R(on?'#ffd83a':'#5a5e66',11,-11,2,3);R('#1c2a44',1,-5,10,9);if(on){R(['#ffe08a','#ff9ad8','#8ae06a'][Math.floor(T*2)%3],2,-4,8,7)}R(on?'#5affd8':'#3a3e48',13,-4,2,2);R('#140c18',2,7,12,5);if(on&&S.flags.fmD!==S.day){R('#ffe9a8',4,8,8,3);if(Math.floor(T*3)%2)R('#ffffff',-1,-14,18,1)}}

/* ---- ウルルの お店（電気が 来たら 目を さます） ---- */
function meetShop(){say([['','ブゥン……ピピッ！ お店の ロボットの 目が 光った！'],['ウルル','いらっしゃいませ！ 100年ぶりの お客さま だ！ ぼく、ウルル！'],['ウルル','コインと 品物を とりかえるよ。町が 元気に なるほど、品物が ふえるんだ！'],['ウルル','いらない 物を うる ことも できるよ。ゆっくり 見ていってね！']],()=>{S.flags.saru=S.day;stab='b';ssel=null;mpg=0;openShop();save()})}

/* ---- ピコが いなくなる ---- */
function picoLeave(){if(S.flags.picoGone||!S.comp.pico)return;checkQuest.busy=1;const c=S.comp.pico;S.flags.picoN=c.name;S.flags.picoL=c.love||0;SHAKE=.4;sfx('hit');
 say([['','ビー！ ビー！ ビー！ タワーの 上が、赤く 光った！'],[c.name,'たくみ……。ピコ、思い出しました……。'],[c.name,'ピコは……ここで 生まれた のです。マザーが、よんで います……。'],['たくみ','ピコ！ まって！']],()=>{S.flags.picoGone=1;delete S.comp.pico;FX.push({k:'poof',x:c.x,y:c.y-6,t:.6});FX.push({k:'burst',x:c.x,y:c.y-14,t:.3});sfx('piro');say([['','ピコは 光に つつまれて、タワーの 上へ 消えて しまった……。'],['たくみ','ピコ……！ ぜったいに つれもどす！ まずは おじいちゃんを さがそう！']],()=>{checkQuest.busy=0;checkQuest();save()})})}

/* ===== クエスト ===== */
const MU=(x,y)=>[x,y,'machi'];
const GO={pil:()=>MU(PIL.x+1,PIL.y+2.6),home:()=>MU(HOUSE.x+1.5,HOUSE.y+3.2),fm:()=>MU(FMP.x+.5,FMP.y+1.6),shop:()=>MU(SHOPP.x+1,SHOPP.y+2.6),spr:()=>MU(SPRING.x+1,SPRING.y+2.4)};
const dropGo=(id,f)=>{const d=S.drops&&nearestDrop(id);return d||f};
const coreQ=(id,talk)=>({t:COREN[id],d:()=>`ひろばの「コアの 柱」に ${COREN[id]}を はめよう`,talk,chk:()=>coreOn(id),go:GO.pil});
// じゆうに えらべる 2つの 場所（先に 行った ほうが 1つめ）
const LN=i=>{const a=S&&S.flags&&S.flags.l1;return !a?null:i===1?a:a==='dome'?'minato':'dome'};
const LQ={
 dome:[
  {t:'花を 育てる 人',d:()=>S.flags.hanaMet?(cnt('tank')?(S.tank>0?'ドームの ハナに 水を とどけよう':'ひろばの ふん水で、タンクに 水を くもう'):'鉄こつ＋ギザギザ鉄 で 水タンクを 作ろう'):'みどりの ドームの うずまきの 道で、花の せわを している 人を さがそう',talk:()=>[['たくみ','うわあ、花と 木が いっぱいだ……！'],['@pico','生けがきの 道が、うずまきに なっています。おくから 水の 音が しますよ。']],chk:()=>!!S.comp.hana,go:()=>S.flags.hanaMet&&!cnt('tank')?(cntA('tekkotsu')?BENG():MU(24,6)):S.flags.hanaMet&&!(S.tank>0)?GO.spr():[HANAP.x+.5,HANAP.y+1.6,'dome']},
  {t:'どくの そなえ',d:'きらきらゴケ2＋ガラス で クリーン ドリンクを 作ろう',talk:()=>[['@hana','池へ 行くまえに、気をつけて。コードヘビの どくは とても いたいの。'],['@hana','ゴミすて場に はえる「きらきらゴケ」と ガラスで、クリーン ドリンクが 作れるわ。']],chk:()=>!!S.seen.cleandrink,go:()=>cntA('koke')<2?(CUR==='dump'&&nearestDrop('koke')||[7,15,'dump']):cntA('glass')<1?MU(26,22):BENG()},
  {t:'ガブリーナ',d:'ドームの まんなかの 池で ガブリーナを たおそう',talk:()=>[['@hana','ガブリーナは 水に もぐって、足もとから とび出して くるの。'],['たくみ','もぐっている 時は 当たらないんだね。顔を 出した 時と、かみついた あとを ねらおう！']],chk:()=>S.boss.dome,go:()=>[17,19,'dome']},
  coreQ('dome',()=>[['たくみ','ガブリーナが しずかに なった……。みどりの コアだ！'],['@hana','池が すきとおっていくわ。……ありがとう、たくみ。']]),
 ],
 minato:[
  {t:'キャッチ めいじん',d:()=>S.flags.kaiMet?`港の キャッチ場で 荷物を 2こ キャッチして、カイに 話そう（${Math.min(2,(S.flags.fc||0)-(S.flags.kai0||0))} / 2）`:'港の 北東の さんばしに いる 男の子に 話しかけよう',talk:()=>[['たくみ','道が ぜんぶ 水びたしだ……。はしを わたって すすもう。'],['@pico','北東の さんばしに、だれか すわって います！']],chk:()=>!!S.comp.kai,go:()=>[KAIP.x+.5,KAIP.y+1.6,'minato']},
  {t:'ネジ マシンガン',d:'鉄こつ＋鉄の 板 で ネジ マシンガンを 作ろう',talk:()=>[['@kai','クレーンガーは すばやく うごきまわるんだ。どんどん うてる ガンが あると いいな。'],['@mio','鉄こつと 鉄の 板で ネジ マシンガンが 作れるよ！ 小さな ネジを ダダダッと うつの。']],chk:()=>!!S.seen.nejigun,go:()=>BENG()},
  {t:'クレーンガー',d:'港の「クレーンの 広場」で クレーンガーを たおそう',talk:()=>[['@kai','クレーンガーは、島の まんなかで 荷物の 番を してる。'],['@kai','ふだんは かたくて、たまが あまり きかない。ツメが ゆかに ささった 時に、たくさん うつんだ！']],chk:()=>S.boss.minato,go:()=>[27,23,'minato']},
  coreQ('minato',()=>[['たくみ','クレーンガーが 止まった！ 中から、水の コアが 出てきた！'],['@kai','すげー！ これで また 船が 出せる！']]),
 ]};
const LG=(ln,j)=>{const f=k=>{const id=LN(ln);return id?LQ[id][j][k]:null},ev=v=>typeof v==='function'?v():v;return{get t(){return f('t')||`みち${ln}-${j+1}`},d:()=>ev(f('d'))||'',talk:()=>{const id=LN(ln),L=ev(f('talk'))||[];return j===0&&ln===2?[['たくみ',`つぎは「${MAPS[id].n}」だ！`],...L]:L},chk:()=>{const c=f('chk');return !!(c&&c())},go:()=>{const c=f('go');return c?c():null}}};
const QUESTS=[
 // ---- めざめ ----
 {t:'ねむっている ロボット',d:()=>`へやに おちている 古い でんちを 2こ ひろって（${Math.min(2,cntA('denchi'))} / 2）、小さな ロボットに 入れよう`,talk:['……ゆめ、だったのか。火を かこんで、みんなで わらって……あったかい ゆめだったな。','ここは……おじいちゃんの カプセルの へやだ。きのう、ためしに ねてみただけ なのに……なんだか ようすが へんだ。','あれ？ 小さな ロボットが たおれている。せなかの でんちが ない。へやの 中を さがしてみよう。'],chk:()=>!!S.comp.pico,go:()=>cntA('denchi')<2?(()=>{const d=CUR==='shelter'&&nearestDrop('denchi');return d||[8,8,'shelter']})():[PICOP.x+.5,PICOP.y+1.4,'shelter']},
 {t:'開かない ドア',d:()=>cnt('nipper')?'ニッパーで ドアの コードを 切ろう（ドアの 前まで 行く）':'工作台で ニッパーを 作ろう（ガラクタを 分かいして ギザギザ鉄 → ギザギザ鉄＋コード）',talk:()=>[['たくみ','とにかく、外の ようすを 見てみよう。……あれ、ドアが 開かない！'],['@pico','太い コードが からまって います。切る どうぐが いりますね。'],['@pico','ニッパーは ギザギザ鉄と コードで 作れます。ギザギザ鉄は、ガラクタを 分かいすると 出ますよ。']],chk:()=>!!S.flags.door,go:()=>cnt('nipper')?[8,11.6,'shelter']:cntA('junk')+cntA('ha')*2<2?(nearestDrop('junk')||[8,8,'shelter']):BENG()},
 {t:'100年後の ひろば',d:()=>`ひろばの 3つの 目じるしを しらべよう　${S.flags.drank?'✓':'・'}ふん水　${S.flags.pil?'✓':'・'}コアの 柱　${S.flags.seeT?'✓':'・'}こわれた 電車`,talk:()=>[['たくみ','えっ……！？ ビルが ぜんぶ こわれてる！'],['たくみ','ここ、本当に えき前の ひろば？ だれも いない……。'],['@pico','町の 明かりは、80年前に 消えた ようです。……ひろばを しらべて みましょう！']],chk:()=>S.flags.drank&&S.flags.pil&&S.flags.seeT,go:()=>!S.flags.drank?GO.spr():!S.flags.pil?GO.pil():GO.home()},
 {t:'電車を 家に しよう',d:()=>`ぬのきれ${BUILD.ie.need.nuno}・ガラクタ${BUILD.ie.need.junk}・コード${BUILD.ie.need.code} を 集めて、せんろの 電車を なおそう（${Math.min(5,cnt('nuno'))}/5・${Math.min(4,cnt('junk'))}/4・${Math.min(3,cnt('code'))}/3）`,talk:()=>[['たくみ','カプセルの へやは せまいし、電気も 来ていない。どこかに すめる 所は ないかな。'],['@pico','さっきの 電車は どうですか？ やねも、いすも、キッチンも あります！'],['たくみ','電車の 家！ いいね！ ガラクタの 山を しらべて、ざいりょうを 集めよう。']],chk:()=>!!S.built.ie,go:()=>{const n=BUILD.ie.need;if(cnt('nuno')<n.nuno||cnt('code')<n.code){const b=nearestBush();return b?MU(b[0]+.5,b[1]+1.2):dropGo(cnt('nuno')<n.nuno?'nuno':'code',MU(17,20))}if(cnt('junk')<n.junk)return CUR==='machi'?dropGo('junk',MU(17,20)):MU(17,20);return GO.home()}},
 {t:'電車の 家の 夜',d:'電車の 家に 入って、ベッドで ねよう',on:()=>{if(S.time<17*60&&S.time>=5*60)S.time=17*60+10},talk:()=>[['たくみ','ピカピカとは いかないけど……ぼくたちの 家だ！'],['@pico','もう 夕方です。ピコは ねなくても 平気ですが、たくみは ねましょう。'],['たくみ','うん。100年 ねたのに、もう ねむいや……。']],chk:()=>!!S.flags.slept1,go:()=>CUR==='ie'?[1.6,4.4,'ie']:GO.home()},
 {t:'空の 荷物',d:()=>cnt('magnet')?`こうえんの 池の「キャッチ場」で、空の 荷物を キャッチしよう`:'鉄パイプ＋コード＋ギザギザ鉄 で じしゃく キャッチャーを 作ろう',talk:()=>[['たくみ','おなかが すいた……。食べる 物が ほとんど ないや。'],['@pico','見てください！ 池の 上を、はいたつ ドローンが とんで います。100年 ずっと、とどけ先を さがして いるのです。'],['たくみ','あの 荷物、中みは 食べ物かな？ じしゃくで 引っぱれば とれるかも！']],chk:()=>(S.flags.fc||0)>=1,go:()=>cnt('magnet')?(()=>{const f=CUR==='machi'&&fishPts()[0];return f?[f.lx+.5,f.ly+.8,'machi']:MU(26,21)})():BENG()},
 {t:'100年前の ごちそう',d:'家の キッチンで あたためて、「どうぐ」から 食べよう',talk:()=>[['たくみ','やった！ れいとうの 食べ物だ！ カチカチだけど……。'],['@pico','キッチンで あたためれば、ちゃんと 食べられます！']],chk:()=>HEATF.some(k=>S.eaten[k]),go:()=>HEATF.some(k=>cnt(k))?null:IEG('k')},
 // ---- ゴミすて場 ----
 {t:'まもる ための ぶき',d:()=>cnt('pipespear')?'下の「ぶき」の マスで パイプ ガンを もとう':'鉄パイプ＋ギザギザ鉄 で パイプ ガンを 作ろう',talk:()=>[['たくみ','ごちそうさま！ 元気が 出てきたぞ。'],['@pico','いちばん 近い ボスは、西の「ゴミすて場」に います。電気の コアを もって いるのです。'],['たくみ','あぶない ロボットも いるんだよね。まずは ぶきを 用意しよう。'],['@pico','鉄パイプで「ガン」が 作れます！ 電気が なくても、ばねの 力で うてます。']],chk:()=>!!S.w,go:()=>cnt('pipespear')?null:BENG()},
 {t:'ゴミ山の 声',d:()=>S.flags.roroMet&&!cnt('shovel')?'鉄パイプ＋鉄の 板＋コード で スコップを 作って、ゴミの 中の ロボットを ほり出そう':'西の ゴミすて場で、声の する ほうへ 行ってみよう',scene:advScene,talk:()=>[['たくみ','よーし、しゅっぱつだ！'],['@pico','……ピピッ？ ゴミすて場から、だれかの 声が します！']],chk:()=>!!S.comp.roro,go:()=>S.flags.roroMet&&!cnt('shovel')?BENG():[RORO.x+.5,RORO.y+1.6,'dump']},
 {t:'でんげんを 切ろう',d:()=>`ゴミすて場で ロボットを 5たい たおそう（${Math.min(5,killSum()-(S.flags.kl0||0))} / 5）`,on:()=>{S.flags.kl0=killSum()},talk:()=>[['@roro','おくの ボスは、ものすごく 強いよ。いきなり 行ったら ぺちゃんこだ。'],['@roro','まずは このへんの ロボットで れんしゅう しよう。にげる やつは おいかけて！']],chk:()=>killSum()-(S.flags.kl0||0)>=5,go:()=>CUR==='dump'?(nearestMob('otodoke')||nearestMob('pyon')||nearestMob('slime')||[14,14,'dump']):[14,14,'dump']},
 {t:'ビリビリ ガン',d:'パイプ ガン＋ギザギザ鉄＋ケーブル で ビリビリ ガンを 作ろう（ケーブルは コード＋コード）',talk:()=>[['たくみ','だいぶ なれてきた！ でも パイプ ガンだと 時間が かかるなあ。'],['@pico','ロボットは 電気に 弱い です。パイプ ガンに ケーブルを つないで、電気の たまを うちましょう！']],chk:()=>S.seen.shocker,go:()=>BENG()},
 {t:'ぼうご スーツ',d:()=>cnt('suit1')?'下の「ふく」の マスで ぼうご スーツを きよう':'じょうぶシート2＋ケーブル で ぼうご スーツを 作ろう',talk:()=>[['@roro','いたいのは いや でしょ？ じょうぶシートで スーツを 作ると いいよ。'],['@roro','じょうぶシートは、おとどけロボが よく もってるんだ。']],chk:()=>S.arm==='suit1',go:()=>cnt('suit1')?null:cntA('sheet')<2?(CUR==='dump'?nearestMob('otodoke')||[22,24,'dump']:[22,24,'dump']):BENG()},
 {t:'がれきの かべ',d:()=>cnt('hammer')?'ゴミすて場の 南に ある、大きな がれきの かべを こわそう':'鉄パイプ＋はぐるま＋コード で ドカン ハンマーを 作ろう（はぐるまは ガラクタを 分かいすると 出る）',talk:()=>[['@roro','ボスの いる「ゴミの おく」は、がれきの かべで ふさがってるんだ。'],['たくみ','大きな ハンマーが あれば、こわせそうだ！']],chk:()=>!!(S.m.dump&&S.m.dump.rk&&Object.keys(S.m.dump.rk).length),go:()=>cnt('hammer')?[20.6,22.6,'dump']:BENG()},
 {t:'ゴミバクーン',d:'ゴミすて場の おくで ゴミバクーンを たおそう',talk:()=>[['','ゴゴゴゴ……。おくから、何かを すいこむ 音が する！'],['@pico','電気の コアの 反のうが あります。……ボスです！'],['@roro','大ジャンプの 時は、かげから にげて！ つかれて 止まった 時が チャンスだよ。']],chk:()=>S.boss.dump,go:()=>[7,24,'dump']},
 coreQ('dump',()=>[['たくみ','やったー！ ゴミバクーンの おなかから、黄色く 光る 玉が 出てきた！'],['@pico','電気の コア です！ ひろばの 柱に もどしましょう！']]),
 // ---- 地下鉄 ----
 {t:'目を さました お店',d:'ひろばの 右の お店に 行ってみよう',talk:()=>[['たくみ','夜みたいに 暗かった 町が、こんなに 明るく……！'],['@roro','あっ、お店の 前で だれかが 手を ふってるよ！']],chk:()=>S.flags.shop,go:GO.shop},
 {t:'フード マシン',d:'お店通りの「フード マシン」で、きょうの ぶんを もらおう',talk:()=>[['ウルル','お店通りの 左に ある「フード マシン」も、電気で 目を さました みたい！'],['ウルル','まいにち 1回、ただで 食べ物を 出して くれるんだ。わすれずに もらってね！']],chk:()=>!!S.flags.fmD,go:GO.fm},
 {t:'じぶんの ロボ',d:()=>`工作台の「ロボ」で、戦う ロボットを 組み立てよう（ガラクタ4・鉄パイプ2・はぐるま1）`,talk:()=>[['@roro','たくみ！ 電気が もどったから、工作台の「ロボ」が うごくように なってるよ！'],['@pico','じぶんだけの「戦う ロボット」を 作れます。部品を 組み立てて、いっしょに 戦って もらいましょう！'],['たくみ','ぼくの ロボット……！ 作る、作る！']],chk:()=>!!S.robo,go:()=>BENG()},
 {t:'ロボを かいぞうしよう',d:'工作台の「ロボ」で、部品の Lvを 上げるか、新しい 部品を つけよう',talk:()=>[['たくみ','うごいた！ よろしくね！'],['@pico','ロボは「かいぞう」すると 強くなります。うでを かえると、戦い方も かわりますよ！']],chk:()=>!!S.flags.roUp,go:()=>BENG()},
 {t:'レーザー ガン',d:'鉄パイプ＋すいこみ モーター＋ケーブル で レーザー ガンを 作ろう',talk:()=>[['たくみ','ごはんの しんぱいが なくなった！'],['@pico','つぎの コアは、地下鉄に あります。くらくて、手ごわい ロボットが いっぱい です。'],['たくみ','ゴミバクーンの モーターで、もっと 強い ぶきを 作れないかな？']],chk:()=>S.seen.laserblade,go:()=>BENG()},
 {t:'くらやみの かいだん',d:()=>cntA('headlight')?'ひろばの 下の かいだんから、地下鉄に 入ろう':'鉄パイプ＋ぬのきれ＋ケーブル で ヘッドライトを 作ろう',talk:()=>[['たくみ','ピカーッ！ レーザーが まっすぐ とんで いく！ かっこいい！'],['@pico','地下鉄の かいだんは、ひろばの いちばん 下です。でも、まっくらで 何も 見えません。'],['たくみ','ヘッドライトを 作って 行こう！']],chk:()=>!!(S.m.metro&&S.m.metro.seen),go:()=>cntA('headlight')?MU(18,25.6):BENG()},
 {t:'シャッターの むこう',d:()=>!S.flags.mioMet?'地下鉄の 北東で、シャッターの むこうの 声を 聞こう':S.flags.shut?'シャッターの むこうの 人に 話しかけよう':`青く 光る ヒューズを 3こ さがして（${Math.min(3,cntA('fuse'))} / 3）、シャッターの きかいに 入れよう`,talk:()=>[['','……ドンドン！ ドンドンドン！'],['たくみ','だれかが、シャッターを たたいている！'],['@pico','音は 北東の ほうです！']],chk:()=>!!S.comp.mio,go:()=>{if(!S.flags.mioMet||S.flags.shut||cntA('fuse')>=3)return S.flags.shut?[MIOP.x+.5,MIOP.y+1.6,'metro']:[29,12.6,'metro'];const i=FUSEP.findIndex((_,i)=>!(S.flags.fuse&&S.flags.fuse[i]));const f=FUSEP[Math.max(0,i)];return[f[0]+.5,f[1]+1,'metro']}},
 {t:'さびた 柱',d:()=>cnt('cutter')?'地下鉄の「車この 入り口」の さびた 柱を 切ろう（黄色い しるし）':'鉄パイプ＋鉄の 板 で カッターを 作ろう',talk:()=>[['@mio','車この 入り口は、南東だよ。さびた 柱が じゃまで 通れないの。'],['@mio','カッターが あれば 切れるよ。切った 柱は「鉄こつ」に なるから、とっておくと べんり！']],chk:()=>!!(S.m.metro&&Object.keys(S.m.metro.chop||{}).length),go:()=>cnt('cutter')?[24.5,18.6,'metro']:BENG()},
 {t:'ゴーストメトロ',d:'地下鉄の「電車の 車こ」で ゴーストメトロを たおそう',talk:()=>[['','ガタンゴトン……ガタンゴトン……。'],['@mio','おばけ電車、ゴーストメトロだ……！'],['@mio','とんでいる 時は、たまが かすって あまり きかない。つっこんできて、つかれた ところを ねらって！']],chk:()=>S.boss.metro,go:()=>[25.5,25,'metro']},
 coreQ('metro',()=>[['たくみ','ゴーストメトロが 止まった……。オレンジ色の コアだ！'],['@mio','これ、電車の コアだよ！ これが あれば、また 電車が 走る！']]),
 // ---- 2つの 道 ----
 {t:'ジェット シューズ',d:()=>cnt('jetshoes')?'下の「くつ」の マスで ジェット シューズを はこう':'メトロの 車りん＋じょうぶシート＋ケーブル で ジェット シューズを 作ろう',talk:()=>[['@mio','この 車りん、すごく よく 回る！ くつに つけたら、ビューンって 走れるよ！']],chk:()=>S.ft==='jetshoes'||S.ft==='spike',go:()=>cnt('jetshoes')?null:BENG()},
 {t:'ガンの 部品',d:'工作台の「ガン」で、新しい 部品を 作って ガンに つけよう',talk:()=>[['@mio','ねえ、その ガン、ちょっと 見せて！ ……うん、「つつ」や「マガジン」を かえられるよ！'],['@mio','ロング バレルなら とおくまで、ビッグ マガジンなら たまが たくさん。すきな 部品を つけてみて！']],chk:()=>!!S.flags.gmUse,go:()=>BENG()},
 {t:'西か 東か',d:'地下鉄の トンネルから、西の「みどりの ドーム」か 東の「水びたしの 港」へ 行こう（すきな ほうからで いいよ）',talk:()=>[['駅長さん','トンネルの 門は 開いているよ。西は ドーム、東は 港。'],['@pico','どちらにも コアが あります。どちらから 行っても だいじょうぶ です！'],['たくみ','どっちに しようかな……。']],chk:()=>{if(!S.flags.l1&&(CUR==='dome'||CUR==='minato'))S.flags.l1=CUR;return !!S.flags.l1},go:()=>null},
 LG(1,0),LG(1,1),LG(1,2),LG(1,3),LG(2,0),LG(2,1),LG(2,2),LG(2,3),
 {t:'水と みどりの そうび',d:()=>`スパイク ブーツ（はがねの つた＋ケーブル）と バリア シールド（クレーンの ツメ＋ケーブル）を 作ろう　${S.seen.spike?'✓':'・'}ブーツ　${S.seen.barrier?'✓':'・'}シールド`,talk:()=>[['たくみ','コアが 4つ もどった！ 半分より 多いぞ。'],['@mio','ボスから とれた「はがねの つた」と「クレーンの ツメ」、いい 部品に なりそう！']],chk:()=>S.seen.spike&&S.seen.barrier,go:()=>BENG()},
 // ---- れいとう タワー ----
 {t:'ぽかぽか スーツ',d:()=>cnt('suit2')?'下の「ふく」の マスで ぽかぽか スーツを きよう':'じょうぶシート3＋ケーブル で ぽかぽか スーツを 作ろう',talk:()=>[['@kai','つぎの コアは、港の 北の「れいとう タワー」に あるよ。'],['@kai','中は いつも ふぶき。ふつうの ふくだと、おなかが すぐ へっちゃうんだ。'],['@hana','じょうぶシートを かさねた、あたたかい スーツを 作りましょう。']],chk:()=>['suit2','suit4'].includes(S.arm),go:()=>cnt('suit2')?null:BENG()},
 {t:'こおった なみだ',d:()=>S.flags.gadMet?'あたためた 食べ物を 3つ、2かいの こおった ロボットに もっていこう':'れいとう タワーの 2かいを しらべよう',talk:()=>[['たくみ','これなら さむくない！ れいとう タワーは 港の 北だ。'],['@pico','だれかの 泣き声が 聞こえます……。タワーの 2かい です。']],chk:()=>!!S.comp.gad,go:()=>[GADP.x+.5,GADP.y+1.6,'reitou']},
 {t:'タワーの でんげん',d:()=>`れいとう タワーの 1かい・2かい・3かいの でんげんスイッチを 入れよう（${swN('reitou')} / 3）`,talk:()=>[['@gad','ライオンの へやの 門、電気で うごく。'],['@gad','スイッチ、1かい・2かい・3かいに 1つずつ。ぜんぶ 入れれば 開く。']],chk:()=>swAll('reitou'),go:()=>{const i=SWS.reitou.findIndex((_,i)=>!(S.sw&&S.sw.reitou&&S.sw.reitou[i]));const p=SWS.reitou[Math.max(0,i)];return[p[0]+.5,p[1]+1.6,'reitou']}},
 {t:'コオリオン',d:'れいとう タワーの いちばん 上で コオリオンを たおそう',talk:()=>[['','ガオオオオーン！！'],['@gad','コオリオン。つよい。でも、もう こわくない。'],['@gad','とっしん、がれきに ぶつけろ。近くに いると、しっぽが 来る。気をつけろ。']],chk:()=>S.boss.reitou,go:()=>[12,6,'reitou']},
 coreQ('reitou',()=>[['たくみ','コオリオンを 止めたぞ！ むらさき色の コアだ！'],['@pico','電波の コア です。これが あれば、とおくの 声が 聞こえるかも しれません！']]),
 // ---- 大通り ----
 {t:'ライオン キャノン',d:'ライオンの きば＋鉄こつ＋ケーブル で ライオン キャノンを 作ろう',talk:()=>[['たくみ','おじいちゃんが 生きてる……！ はやく 行かなくちゃ！'],['@gad','いそぐ 時ほど、じゅんび だいじ。'],['@mio','コオリオンの きば、すごく かたい！ いちどに 3つ うてる、大きな ガンに しよう！']],chk:()=>S.seen.lionsword,go:()=>BENG()},
 {t:'北の 門の むこう',d:'みどりの ドームの 北の 門から、こわれた 大通りへ 行こう',talk:()=>[['@pico','あんごうは うけとりました。ドームの 北の 門が 開いています！']],chk:()=>!!(S.m.odori&&S.m.odori.seen),go:()=>CUR==='odori'?null:[17,1,'dome']},
 {t:'とまった 信号',d:()=>`大通りの 3つの「信号の スイッチ」を 入れよう（${swN('odori')} / 3）`,talk:()=>[['たくみ','広い 道だ……。でも、東は かべで ふさがっている。'],['@mio','あれは、赤信号の 時に 出る かべだよ。3つの 信号の スイッチを 入れれば、青に なるはず！'],['@roro','あばれローダーの とっしんに 気をつけて。ぼくも 何回も ひかれそうに なったよ！']],chk:()=>swAll('odori'),go:()=>{const i=SWS.odori.findIndex((_,i)=>!(S.sw&&S.sw.odori&&S.sw.odori[i]));const p=SWS.odori[Math.max(0,i)];return[p[0]+.5,p[1]+1.6,'odori']}},
 {t:'大通りの うでだめし',d:()=>`あばれローダーを 3たい たおそう（${Math.min(3,kills('loader')-(S.flags.ld0||0))} / 3）`,on:()=>{S.flags.ld0=kills('loader')},talk:()=>[['@gad','東の 交差点、いちばん 大きい エンジンの 音。ブルドガン。'],['@gad','小さい ローダーで、よける れんしゅう。3たい。']],chk:()=>kills('loader')-(S.flags.ld0||0)>=3,go:()=>CUR==='odori'?(nearestMob('loader')||[18,14,'odori']):[18,14,'odori']},
 {t:'ブルドガン',d:'大通りの 東の「大きな 交差点」で ブルドガンを たおそう',talk:()=>[['@gad','よし。もう だいじょうぶ。'],['@pico','ブルドガンは、体を ゆすってから まっすぐ とっしん します。よけて、がれきに ぶつけましょう！']],chk:()=>S.boss.odori,go:()=>[38,15,'odori']},
 coreQ('odori',()=>[['たくみ','ブルドガンを 止めた！ まっかに 光る コアだ！'],['@roro','車の コアだ！ これで ぼくの なかまも、また しごとが できるよ！']]),
 // ---- 中央タワー ----
 {t:'ホバー ボート',d:'鉄こつ3＋ケーブル＋ブルの エンジン で ホバー ボートを 作ろう',talk:()=>[['たくみ','中央タワーは、大通りの 北の 川の むこうだ。'],['@kai','川を わたるなら ボートだね！ ブルドガンの エンジンが あれば、水の 上を とべるよ！']],chk:()=>!!cntA('boat'),go:()=>BENG()},
 {t:'さいごの 前の ごはん',d:()=>`あたためた 食べ物を 6こ もとう（${Math.min(6,meals())} / 6）`,talk:()=>[['@hana','いよいよ ね。おなかが すいていたら、力が 出ないわ。'],['@roro','あつあつの ごはんを たくさん もって いこう！']],chk:()=>meals()>=6,go:()=>IEG('k')},
 {t:'川の むこう',d:'大通りの 北の ボートのりばから、中央タワーへ わたろう',talk:()=>[['@mio','中央タワーは すごく あついんだって。水も わすれずにね。'],['@pico','……。'],['たくみ','ピコ？ どうしたの？'],['@pico','なんでも ありません。行きましょう。']],chk:()=>!!S.flags.picoGone,go:()=>CUR==='tower'?null:[38,1,'odori']},
 {t:'ガラスの カプセル',d:()=>S.flags.ojiMet?(swAll('tower')?'タワーの 北西の カプセルに もどろう':`タワーの 西と 東の ろう下で、カプセルの でんげんを 入れよう（${swN('tower')} / 2）`):'タワーの 北西の「カプセル室」を しらべよう',talk:()=>[['たくみ','ピコも、おじいちゃんも、ぜったい たすける！'],['@gad','北西に、ガラスの へや。人が ねむっている。'],['@gad','「光の はし」、いまは 切れている。上から まわろう。']],chk:()=>!!S.flags.ojii,go:()=>{if(S.flags.ojiMet&&!swAll('tower')){const i=SWS.tower.findIndex((_,i)=>!(S.sw&&S.sw.tower&&S.sw.tower[i]));const p=SWS.tower[Math.max(0,i)];return[p[0]+.5,p[1]+1.6,'tower']}return[OJIP.x+1.5,OJIP.y+1.4,'tower']}},
 {t:'マザー',d:'光の はしを わたって、「マザーの 部屋」で マザーを 止めよう',talk:()=>[['','光の はしが かかった！ その 先に、大きな 赤い 光が 見える……。'],['はかせ','マザーは 光の 玉を うち、まっすぐ とっしん してくる。つかれた 時が チャンスじゃ！'],['たくみ','ピコ、まってて。いま 行く！']],chk:()=>S.boss.tower,go:()=>[17,13,'tower']},
 coreQ('tower',()=>[['マザー','ピ……ピピ……。ワタシハ……ナニヲ……。'],['','赤い 光が 消えて、ももいろの コアが、たくみの 手に そっと のった。'],['はかせ','さあ、たくみ。さいごの コアを、ひろばの 柱へ！']]),
 {t:'これからも 町づくり',d:'これからも みんなで 町を 元気に していこう！',talk:()=>[['@pico','ピピッ！ 7つの コアが、ぜんぶ 光って います！'],['たくみ','まだまだ、やりたい ことが いっぱい あるぞ！'],['@pico','ひろばの みんなが、たくみに たのみたい ことが あるみたい ですよ。']],chk:()=>false,go:()=>null},
];
function killSum(){return Object.values(S.kill||{}).reduce((a,b)=>a+b,0)}
