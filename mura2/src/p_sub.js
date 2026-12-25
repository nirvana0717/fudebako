/* ===== サブクエスト（たのまれごと） ===== */
// g: たのむ 人（pico〜gad=なかま saru=ウルル kao=ゲーム マシン v0〜v6=ひろばの 人）
// take: わたす 物 / ctr: かぞえる 数（mk=たおした 数, f=フラグの 数）/ chk: とくべつな じょうけん
const VEND=()=>coreOn('tower');
const HC=k=>()=>!!S.comp[k];
const DREAM=(m,n,to,pre,x,rw)=>({id:'d_'+m,g:'kao',t:`ボス ゲーム（${n}）`,need:()=>VEND()&&(!pre||sqDone('d_'+pre)),d:`${MAPS[m].n}で、ゲームの ${n}を たおそう`,chk:()=>!!S.flags['dd_'+m],loc:()=>[BPOS[m][1],BPOS[m][2],m],rw:{coin:x,...rw},star:1,a:['ピコーン！ ボス ゲームへ ようこそ！',`${to}に、立体えいぞうの ${n}を うつしたよ。本物より 強いぞ！`,'たおせたら、ぶきや ふくを パワーアップ！'],b:['パンパカパーン！ ゲーム クリア！','ごほうびの パワーアップだ！']});
const SUBQ=[
 // ---- ピコ ----
 {id:'p_glass',g:'pico',t:'きらきらの まど',need:()=>!!S.comp.pico&&!!S.built.ie&&S.q>=QI('まもる ための ぶき'),d:'ガラスを 4こ もっていこう',take:{glass:4},rw:{f_lamp:1,coin:3},
  a:['家の まどに、きらきらが ほしい です！','ガラスを 4こ、おねがい できますか？'],b:['ピピッ！ まどが 光って います！','へやの 明かりも 作りました。どうぞ！']},
 {id:'p_map',g:'pico',t:'地図 あつめ',need:()=>!!S.comp.pico&&coreOn('metro'),d:'地図を 4まい あつめよう',chk:()=>WARPS.filter(hasMap).length>=4,prog:()=>[Math.min(4,WARPS.filter(hasMap).length),4],rw:{coin:10,cleandrink:1},
  a:['ピコは、せかいの 形が しりたい です。','地図が 4まいに なったら、見せて くださいね！'],b:['せかいは ひろい です……！ わくわく します！']},
 {id:'p_robo',g:'pico',t:'ロボットの なまえ',need:()=>!!S.comp.pico&&sqDone('p_glass')&&coreOn('dump'),d:()=>`いろいろな ロボットを ずかんに のせよう（${Math.min(9,zkMob()[0])} / 9しゅるい）`,chk:()=>zkMob()[0]>=9,prog:()=>[Math.min(9,zkMob()[0]),9],rw:{coin:8,iroglass:2},
  a:['ピコの なかまは、なんしゅるい いるのでしょう？','9しゅるい、ずかんに のせて みてください！'],b:['こんなに たくさん！ みんな、もとは やさしい 子 なんですよね。']},
 {id:'p_mushi',g:'pico',t:'夜の 光',need:()=>!!S.comp.pico&&sqDone('p_robo'),d:'ひかり虫を 3びき もっていこう（夜の 草むらに いるよ）',take:{hikarimushi:3},rw:{f_mushi:1,coin:6},
  a:['ピコは ねないので、夜は ちょっと さびしい です。','ひかり虫が いたら、友だちに なれそう です！'],b:['ふわふわ、ぴかぴか……。もう さびしく ありません！','たくみの 家にも 1つ、どうぞ！']},
 {id:'p_tomo',g:'pico',t:'みんなと なかよし',need:()=>!!S.comp.pico&&VEND(),d:()=>`仲間 3人と「なかよし」に なろう（${Math.min(3,Object.values(S.comp).filter(c=>(c.love||0)>=5).length)} / 3人）`,chk:()=>Object.values(S.comp).filter(c=>(c.love||0)>=5).length>=3,prog:()=>[Math.min(3,Object.values(S.comp).filter(c=>(c.love||0)>=5).length),3],rw:{coin:20,iroglass:4},
  a:['まいにち お話して、おやつを あげると、なかよしに なれる そうです。','3人と なかよしに なって みませんか？'],b:['みんなが にこにこ。ピコも にこにこ です！']},
 // ---- ロロ ----
 {id:'r_kaban',g:'roro',t:'はいたつの かばん',need:HC('roro'),d:'ぬのきれ4・じょうぶシート1 を もっていこう',take:{nuno:4,sheet:1},rw:{coin:5,fudon:2},
  a:['ゴミに うまった 時、かばんが やぶれちゃったんだ。','ぬのきれ4まいと、じょうぶシート1まいが あれば なおせるよ！'],b:['新品 みたい！ さっそく 荷物を はこぶよ。まずは これ！']},
 {id:'r_todoke',g:'roro',t:'おとどけロボを 止めて',need:()=>!!S.comp.roro&&sqDone('r_kaban'),d:'おとどけロボを 5たい 止めよう',ctr:{mk:'otodoke',n:5},rw:{coin:8,jelly:3},
  a:['ぼくの 後はいたちが、へんな 荷物を はこばされているんだ。','5たい でんげんを 切って、休ませて あげて！'],b:['ありがとう。みんな、いまごろ ぐっすり だよ。']},
 {id:'r_tube',g:'roro',t:'すべらない タイヤ',need:()=>!!S.comp.roro&&sqDone('r_kaban')&&coreOn('dump'),d:'ゴミすて場の ゴムチューブを 5本 もっていこう',take:{tube:5},rw:{coin:8,cleandrink:2},
  a:['オイルの 道で、いつも つるつる すべるんだ。','ゴムチューブを 5本 まいたら、すべらない タイヤに なるよ！'],b:['ぎゅっ、ぎゅっ！ すごい、すべらない！']},
 {id:'r_hato',g:'roro',t:'空の ゆうびんやさん',need:()=>!!S.comp.roro&&!!(S.m.minato&&S.m.minato.seen),d:'ハトロボを 4わ つかまえて、手紙を 集めよう（港や 大通りに いるよ）',ctr:{mk:'hato',n:4},rw:{coin:9,nuno:4},
  a:['ハトロボは、100年前の 手紙を もったまま まいごに なってるんだ。','4わ つかまえて、手紙を 集めて くれる？'],b:['100年 おくれだけど、ぼくが ぜんぶ とどけるよ！']},
 {id:'r_hayai',g:'roro',t:'あつあつ とっきゅうびん',need:()=>!!S.comp.roro&&coreOn('dome'),d:'あつあつ ピザ2・やきたて ギョウザ1 を もっていこう',take:{pizza:2,gyoza:1},rw:{coin:12},
  a:['「さめないうちに 100年後へ」って いう ちゅうもんを 見つけたんだ！','あつあつ ピザ2こと、やきたて ギョウザ1こ、おねがい！'],b:['……はいたつ先は、この ひろば だって！ みんなで 食べよう！']},
 // ---- ミオ ----
 {id:'m_gear',g:'mio',t:'こわれた スパナ',need:HC('mio'),d:'はぐるま2・鉄パイプ3 を もっていこう（はぐるまは ガラクタの 分かいで 出るよ）',take:{gear:2,pipe:3},rw:{coin:8},
  a:['だいじな スパナが おれちゃった……。','はぐるま2こと、鉄パイプ3本で 新しいのを 作るね！'],b:['ぴったり！ これで なんでも なおせるよ！']},
 {id:'m_koumori',g:'mio',t:'トンネルの おそうじ',need:()=>!!S.comp.mio&&coreOn('metro'),d:'コウモリドローンを 7たい たおそう',ctr:{mk:'batdrone',n:7},rw:{coin:8,lighttube:2},
  a:['電車が 走る 前に、トンネルを きれいに しなくちゃ。','コウモリドローンを 7たい、おいはらって くれる？'],b:['すっきり！ 光る チューブも 見つけたよ。あげる！']},
 {id:'m_ie2',g:'mio',t:'2両目を つなごう',need:()=>!!S.comp.mio&&!!S.built.ie&&coreN()>=2&&sqDone('m_gear'),d:'鉄こつ12・ぬのきれ8・ケーブル4・鉄の 板2 を もっていこう',take:{tekkotsu:12,nuno:8,cable:4,ita:2},rw:{coin:5},
  a:['たくみの 電車の 家、もう 1両 つなげたら ひろく なるよ！','鉄こつ12・ぬのきれ8・ケーブル4・鉄の 板2。ちょっと 多いけど、がんばろう！'],b:['れんけつ よーし！ ガッチャン！','……できた！ 中を 見てみて！'],fin:()=>{S.built.ie2=S.day;applyIe();sfx('build');whenFree(()=>say([['たくみ','家が 2両に なった！'],['たくみ','中も ひろく なってる。家具を もっと おけるぞ！']]))}},
 {id:'r_na',g:'pico',t:'ロボの たんじょう日',need:()=>!!S.robo&&!!S.comp.pico,d:()=>`自分の ロボと いっしょに、ロボットを 10たい たおそう（${Math.min(10,S.flags.roK||0)} / 10）`,chk:()=>(S.flags.roK||0)>=10,prog:()=>[Math.min(10,S.flags.roK||0),10],rw:{coin:8,gear:2},
  a:[()=>`${S.robo.n}が うまれて、ピコは お兄さんに なりました！`,'いっしょに 10たい たおせたら、おいわいを しましょう！'],b:['ピピピッ！ 10たい！ すごいです！',()=>`${S.robo.n}、おめでとう！ これは プレゼントです。`]},
 {id:'r_lv',g:'mio',t:'かいぞう めいじん',need:()=>!!S.robo&&!!S.comp.mio,d:()=>`ロボの 部品を 1つ Lv3に しよう（いま Lv${S.robo?Math.max(...Object.values(S.robo.own)):0}）`,chk:()=>!!S.robo&&Math.max(...Object.values(S.robo.own))>=3,prog:()=>[Math.min(3,S.robo?Math.max(...Object.values(S.robo.own)):0),3],rw:{coin:10,rarechip:1},
  a:['わたし、かいぞうって 大すき！','部品を Lv3に すると、金色の かざりが つくんだ。見せて ほしいな！'],b:['きゃー！ ピカピカ！ かっこいい！','とっておきの チップ、あげる。もっと 強く してね！']},
 {id:'r_gun',g:'mio',t:'世界に 1つの ガン',need:()=>sqDone('r_lv')&&coreN()>=4,d:()=>`ガンの 部品を 5しゅるい 作ろう（${Math.min(5,Object.keys(S.gmo||{}).length)} / 5）`,chk:()=>Object.keys(S.gmo||{}).length>=5,prog:()=>[Math.min(5,Object.keys(S.gmo||{}).length),5],rw:{coin:14,rarechip:2},
  a:['ガンの 部品って、組み合わせで ぜんぜん ちがうんだよ。','5しゅるい 作って、いちばん すきな 組み合わせを さがして みて！'],b:['いいねえ！ たくみだけの ガンだね。','組み合わせは てきに 合わせて かえると、もっと いいよ！']},
 {id:'m_tate',g:'mio',t:'けいびロボの こうたい',need:()=>!!S.comp.mio&&sqDone('m_koumori'),d:'地下鉄の たてロボを 4たい 止めよう',ctr:{mk:'tate',n:4},rw:{coin:10,soukou:1},
  a:['地下鉄の けいびロボ、100年 ずっと はたらいてるの。','4たい 止めて、休ませて あげよう！'],b:['おつかれさま、だね。そうこうは もらって いいって！']},
 {id:'m_sora',g:'mio',t:'空まで 行く 電車',need:()=>!!S.comp.mio&&VEND(),d:'小さな プロペラ5・ジェット ノズル2 を もっていこう',take:{propera:5,jetnozzle:2},rw:{coin:20,p_wheel:1},
  a:['ゆめだった「空まで 行く 電車」の せっけい図が できたの！','小さな プロペラ5こと、ジェット ノズル2こ。おねがい！'],b:['まだ 1メートル うく だけ。でも、いつか 雲の 上まで 行くよ！']},
 // ---- ハナ ----
 {id:'h_koke',g:'hana',t:'コケの じゅうたん',need:HC('hana'),d:'きらきらゴケを 4こ もっていこう（ゴミすて場に はえるよ）',take:{koke:4},rw:{coin:6,f_plant:1},
  a:['ひろばの すみに、みどりの じゅうたんを しきたいの。','きらきらゴケを 4こ、集めて きてくれる？'],b:['ふかふかね。はちうえも 作ったから、おうちに どうぞ。']},
 {id:'h_karasu',g:'hana',t:'オレンジ どろぼう',need:()=>!!S.comp.hana&&sqDone('h_koke'),d:'カラスドローンを 5たい おいはらおう',ctr:{mk:'karasu',n:5},rw:{coin:8,orange:3},
  a:['やっと なった オレンジを、カラスドローンが つついて しまうの。','5たい おいはらって くれないかしら。'],b:['ありがとう。ほら、こんなに 実が のこったわ。']},
 {id:'h_hebi',g:'hana',t:'草むらの コードヘビ',need:()=>!!S.comp.hana&&coreOn('dome'),d:'コードヘビを 5ひき たおそう',ctr:{mk:'snake',n:5},rw:{coin:9,cleandrink:2},
  a:['草むらに 種を まきたいけど、コードヘビが こわくて……。','5ひき、おねがい できる？'],b:['これで 安心して 種が まけるわ。']},
 {id:'h_yuki',g:'hana',t:'さむさに さく 花',need:()=>!!S.comp.hana&&coreOn('reitou'),d:'ひえひえ コア2・ガラス3 を もっていこう',take:{hiecore:2,glass:3},rw:{coin:12,iroglass:2},
  a:['さむい 所にだけ さく、にじ色の 花が あるの。','ひえひえ コア2こと、ガラス3こで、小さな おんしつを 作りたいわ。'],b:['……さいた！ 花びらが、にじ色の ガラスみたいね。']},
 {id:'h_parfait',g:'hana',t:'お花見の おやつ',need:()=>!!S.comp.hana&&coreOn('odori'),d:'オレンジ パフェを 2こ もっていこう（アイスクリーム＋オレンジ）',take:{parfait:2},rw:{coin:14,bigramen:1},
  a:['花が いっぱい さいたら、みんなで お花見を しましょう。','オレンジ パフェが 2こ あれば、すてきね。'],b:['きれいで、おいしくて……しあわせね。']},
 // ---- カイ ----
 {id:'k_catch',g:'kai',t:'キャッチ しゅぎょう',need:HC('kai'),d:'空の 荷物を 6こ キャッチしよう',ctr:{f:'fc',n:6},rw:{coin:8,glass:3},
  a:['めいじんに なるには、まいにちの れんしゅうだ！','荷物を 6こ キャッチして みせてよ！'],b:['やるね！ もう ぼくの ライバルだ！']},
 {id:'k_bento',g:'kai',t:'海の べんとう',need:()=>!!S.comp.kai&&sqDone('k_catch'),d:'れいとう おにぎり2・れいとう カレー1 を もっていこう（ひろばの 池で とれるよ）',take:{fonigiri:2,fcurry:1},rw:{glassdish:1,coin:6},
  a:['船に のる 時は、べんとうが いちばんの 楽しみ なんだ。','おにぎり2こと、カレー1こが いいな！'],b:['やったー！ おれいに、ガラスの おさらを 作ったよ。ごはんが もっと おいしく なるんだ！']},
 {id:'k_hasami',g:'kai',t:'港の そうじ',need:()=>!!S.comp.kai&&coreOn('minato'),d:'ハサミロボを 6たい たおそう',ctr:{mk:'hasami',n:6},rw:{coin:10,glass:4},
  a:['ハサミロボが、船の ロープを 切っちゃうんだ。','6たい、いっしょに やっつけよう！'],b:['これで 船が 出せる！ しおかぜ、さいこう！']},
 {id:'k_cake',g:'kai',t:'金色の ドローン',need:()=>!!S.comp.kai&&sqDone('k_catch')&&coreOn('minato'),d:'れいとう ケーキを 1こ もっていこう（港の キャッチ場だと よく とれる）',take:{fcake:1},rw:{coin:12,rarechip:1},
  a:['金色の ドローン、見たこと ある？ めったに 来ないんだ！','あいつの ケーキを キャッチできたら、ほんものの めいじんだ！'],b:['うわーっ、ほんものだ！ まいりました！']},
 {id:'k_fune',g:'kai',t:'大きな 船の 部品',need:()=>!!S.comp.kai&&coreOn('odori'),d:'鉄こつ8・じょうぶシート4・ケーブル3 を もっていこう',take:{tekkotsu:8,sheet:4,cable:3},rw:{coin:14,gold:1},
  a:['いよいよ、大きな 船を 作る 時が 来た！','鉄こつ8本、じょうぶシート4まい、ケーブル3本。たのむ！'],b:['ほを 上げろー！ ……まだ 小さいけど、ぼくたちの 船だ！']},
 // ---- ガド ----
 {id:'a_gohan',g:'gad',t:'あったかい ごはん',need:HC('gad'),d:'ほかほか ごはん2・あつあつ やきそば1 を もっていこう',take:{gohan:2,yakisoba:1},rw:{coin:9},
  a:['ガド、アッタカイ ごはん、すき。','ごはん 2つ、やきそば 1つ。食べたい。'],b:['モグモグ……。ガド、しあわせ。']},
 {id:'a_inu',g:'gad',t:'むかしの なかま',need:()=>!!S.comp.gad&&coreOn('reitou'),d:'番犬ロボを 6ぴき 止めよう',ctr:{mk:'inu',n:6},rw:{coin:11,warmsheet:1},
  a:['番犬ロボ、ガドの むかしの なかま。','マザーの 電波、くるしい。6ぴき、止めて やって。'],b:['みんな、しずかに ねむった。ありがとう。']},
 {id:'a_tate',g:'gad',t:'ガドの たて',need:()=>!!S.comp.gad&&sqDone('a_gohan'),d:'あつい そうこう2・鉄の 板2 を もっていこう',take:{soukou:2,ita:2},rw:{coin:12,sheet:2},
  a:['ガドの たて、ひび、ある。','あつい そうこう 2つ、鉄の 板 2つ。なおせる。'],b:['ぴかぴか。これで、みんなを まもれる。']},
 {id:'a_skate',g:'gad',t:'はやすぎる スケートロボ',need:()=>!!S.comp.gad&&sqDone('a_inu'),d:'スケートロボを 4たい 止めよう',ctr:{mk:'skate',n:4},rw:{coin:12,drill:1},
  a:['スケートロボ、止まれない。こわがってる。','4たい、止めて やって。'],b:['もう、こわく ない。……ドリル、くれた。やる。']},
 {id:'r_gad',g:'gad',t:'ロボの うでだめし',need:()=>!!S.robo&&!!S.comp.gad,d:()=>`ロボの かいぞう Lv（4つの 部品の 合計）を 12に しよう（いま ${roLv()}）`,chk:()=>roLv()>=12,prog:()=>[Math.min(12,roLv()),12],rw:{coin:18,rarechip:2},
  a:['その ロボット、まだ つよく なれる。','かいぞう Lv、12。ガド、見たい。'],b:['つよい。りっぱ。','これで、たくみの せなか、あんしん。']},
 {id:'a_weld',g:'gad',t:'さいごの 見回り',need:()=>!!S.comp.gad&&VEND(),d:'中央タワーの ようせつロボを 6たい 止めよう',ctr:{mk:'welder',n:6},rw:{coin:15,hotiron:3},
  a:['中央タワー、まだ しらない ロボット、いる。','ようせつロボ、6たい。それで、おわり。'],b:['町、しずか。ガド、花、見に いく。']},
 // ---- ウルル ----
 {id:'s_juice',g:'saru',t:'お店の じゅんび',need:()=>!!S.flags.shop,d:'鉄パイプ3・ガラクタ4 を もっていこう',take:{pipe:3,junk:4},rw:{coin:7},
  a:['100年 ねてたら、たなが くずれちゃった！','鉄パイプ3本と、ガラクタ4こで なおして くれない？'],b:['きれいに なった！ これで 商売 はんじょう！']},
 {id:'s_slime',g:'saru',t:'べたべた オイル',need:()=>!!S.flags.shop&&sqDone('s_juice'),d:'オイルスライムを 5ひき たおそう',ctr:{mk:'slime',n:5},rw:{coin:8,dou:1},
  a:['オイルスライムが ふえて、品物が べたべた なの！','ゴミすて場で 5ひき、おねがい！'],b:['さらさら！ おれいは どうの かたまり。どうぐを 強く できるよ！']},
 {id:'s_akari',g:'saru',t:'夜の お店',need:()=>!!S.flags.shop&&coreOn('metro'),d:'工作台で「ライト スタンド」を 作って、もっていこう',take:{f_lamp:1},rw:{coin:10,hagane:1},
  a:['夜も お店を 開きたいな。でも、くらくて……。','ライト スタンドを 1つ、作って くれない？'],b:['わあ、あかるい！ おれいに、はがねの かたまりを あげる！']},
 {id:'s_neon',g:'saru',t:'ぴかぴか かんばん',need:()=>!!S.flags.shop&&sqDone('s_akari'),d:'光る チューブ3・にじ色ガラス1 を もっていこう',take:{lighttube:3,iroglass:1},rw:{coin:8,f_hikari:1},
  a:['もっと 目立つ かんばんが ほしい！','光る チューブ3本と、にじ色ガラス1まいで、ネオンに するの！'],b:['ぴっかぴか！ たくみの 家にも、1つ どうぞ！']},
 {id:'s_chip',g:'saru',t:'レアチップ さがし',need:()=>!!S.flags.shop&&sqDone('s_slime'),d:'レアチップを 2こ もっていこう（工作台で ガラクタを「ていねいに」分かいすると たまに 出る）',take:{rarechip:2},rw:{coin:14},
  a:['お店の レジが、古くて けいさんを まちがえるの。','レアチップ2こで、かしこく なるよ！'],b:['1＋1は……2！ かしこく なった！']},
 {id:'s_kirei',g:'saru',t:'おとくいさま',need:()=>!!S.flags.shop&&sqDone('s_chip'),d:'コインを 80こ もって 見せに行こう（わたさなくて いいよ）',chk:()=>cntA('coin')>=80,prog:()=>[Math.min(80,cntA('coin')),80],rw:{f_kazari:1,iroglass:3},
  a:['コインを 80こ もってる 人は、とくべつな おとくいさま！','あつめたら 見せにきて！'],b:['おとくいさま、いらっしゃーい！ きねんの コインの とうです！']},
 // ---- ゲーム マシン（お店通りの 古い ゲームき）----
 {id:'f_rock',g:'kao',t:'がれき わり ゲーム',need:()=>coreOn('dump')&&!!cnt('hammer'),d:'がれきを 5こ わろう',ctr:{f:'rockN',n:5},rw:{coin:6,ha:2},
  a:['ピコーン！ ゲーム スタート！','ステージ1：がれきを 5こ わってね！'],b:['ステージ1 クリア！ つぎも あそんでね！']},
 {id:'f_pyon',g:'kao',t:'ぴょんぴょん ゲーム',need:()=>sqDone('f_rock'),d:'ぴょんぴょんロボを 5ひき つかまえよう',ctr:{mk:'pyon',n:5},rw:{coin:7,jelly:3},
  a:['ピコーン！ ステージ2！','ゴミすて場の ぴょんぴょんロボを 5ひき つかまえてね！'],b:['ステージ2 クリア！ すばやい！']},
 {id:'f_himitsu',g:'kao',t:'たから さがし1',need:()=>sqDone('f_pyon'),d:'ひろばの 南西の「がれきの かど」で、光る 地面を さがそう',chk:()=>!!S.flags.kaoTre,loc:()=>treLoc('f_himitsu'),rw:{coin:6},
  a:['ピコーン！ とくべつ ステージ！','むかしの 人が、ひろばに たからを うめたよ。','ヒント：がれきが たくさん ある かど。光る 地面を さがしてね！'],b:['たから ゲット！ おめでとう！']},
 {id:'f_loader',g:'kao',t:'ひらり レース',need:()=>sqDone('f_himitsu')&&!!(S.m.odori&&S.m.odori.seen),d:'あばれローダーを 4たい たおそう',ctr:{mk:'loader',n:4},rw:{coin:10,fpizza:2},
  a:['ピコーン！ ステージ3！','大通りの あばれローダーを、ひらりと よけて 4たい たおしてね！'],b:['ステージ3 クリア！ まるで とうぎゅうし！']},
 {id:'f_himitsu2',g:'kao',t:'たから さがし2',need:()=>sqDone('f_loader'),d:'地下鉄の「古い 機械室」で、光る 地面を さがそう',chk:()=>!!S.flags.kaoTre2,loc:()=>treLoc('f_himitsu2'),rw:{coin:10},
  a:['ピコーン！ とくべつ ステージ2！','ヒント：くらい 地下鉄の、きかいが たくさん ある へや！'],b:['たから ゲット！ すごい ぶきだね！']},
 {id:'f_himitsu3',g:'kao',t:'たから さがし3',need:()=>sqDone('f_himitsu2')&&zkMob()[0]>=16,d:'れいとう タワーの「3かい」で、光る 地面を さがそう',chk:()=>!!S.flags.kaoTre3,loc:()=>treLoc('f_himitsu3'),rw:{coin:12},
  a:['ピコーン！ さいごの とくべつ ステージ！','ヒント：いちばん さむい タワーの、すべる ゆかの 階！'],b:['ぜんぶの たからを 見つけたね！ きみは たからさがし チャンピオン！']},
 DREAM('dump','ゴミバクーン','ゴミすて場の おく',null,12),DREAM('metro','ゴーストメトロ','地下鉄の 車こ','dump',14),DREAM('dome','ガブリーナ','ドームの 池','metro',16),DREAM('minato','クレーンガー','港の 広場','dome',18),DREAM('reitou','コオリオン','れいとう タワーの 上','minato',20,{p_fang:1}),DREAM('odori','ブルドガン','大通りの 交差点','reitou',22),DREAM('tower','マザー','中央タワーの 部屋','odori',25,{p_heart:1}),
 // ---- ひろばの 人 ----
 {id:'v_shou',g:'v4',t:'めずらしい シート',need:()=>coreOn('dump'),d:'じょうぶシートを 5まい もっていこう',take:{sheet:5},rw:{rarechip:1,coin:6},
  a:['じょうぶシートは、遠くの 町で とても よろこばれるんだ。','5まい あつめて くれたら、めずらしい チップと とりかえよう！'],b:['いい シートだ！ ほら、やくそくの チップだよ。']},
 {id:'v_pendant',g:'v0',t:'お客さんの わすれもの',need:()=>coreOn('metro'),d:'ガラスの ペンダントを 1つ もっていこう（ガラス＋ガラス＋コード）',take:{pendant:1},rw:{coin:14},
  a:['100年前の わすれものノートに「ガラスの ペンダント」と あってね。','もう 見つからないから、せめて 同じ 物を 作って あげたいんだ。'],b:['お客さまの おまごさんが、うけとりに 来て くれたよ。ありがとう！']},
 {id:'v_ie0',g:'v0',t:'小さな 駅長室',need:()=>coreOn('dome')&&sqDone('v_pendant'),d:'鉄こつ8・ガラクタ6・ケーブル3 を もっていこう',take:{tekkotsu:8,junk:6,cable:3},rw:{coin:10},house:0,
  a:['駅には やっぱり、駅長室が ないとね。','大工さんが、鉄こつ8本・ガラクタ6こ・ケーブル3本で たてて くれるそうだ。'],b:['おお、りっぱな 駅長室だ！ しゅっぱつ しんこう！']},
 {id:'v_ie1',g:'v1',t:'りょうり屋さん オープン',need:()=>coreOn('dome')&&coreOn('minato'),d:'鉄こつ8・ぬのきれ8・ケーブル3 を もっていこう',take:{tekkotsu:8,nuno:8,cable:3},rw:{coin:8},house:1,
  a:['この ひろばで、りょうり屋さんを ひらきたいの！','鉄こつ8本、ぬのきれ8まい、ケーブル3本 おねがい！'],b:['すてき！ きょうから りょうり屋さんよ！','いつでも 食べに きてね！']},
 {id:'v_nabe',g:'v1',t:'ひみつの カレー',need:()=>sqDone('v_ie1')&&coreOn('odori'),d:'れいとう ハンバーグ・れいとう うどん・オレンジ を 1こずつ もっていこう',take:{fhamburg:1,fudon:1,orange:1},rw:{coin:8,spcurry:2},
  a:['ハンバーグを のせて、うどんの だしを 入れて、オレンジで しあげるの。','大通りと ゴミすて場の 荷物、それに ドームの オレンジ。1こずつ おねがい！'],b:['おいしい カレーが できたわ！ おすそわけ！','お店にも、とくせい カレーを ならべるわね！']},
 {id:'v_ie2',g:'v2',t:'ひみつきち',need:()=>coreOn('dome')&&sqDone('v_ie0'),d:'鉄こつ6・じょうぶシート3・ケーブル2 を もっていこう',take:{tekkotsu:6,sheet:3,cable:2},rw:{coin:8},house:2,
  a:['ぼくの ひみつきち、作りたい！','鉄こつ6本と、じょうぶシート3まいと、ケーブル2本 ちょうだい！'],b:['やったー！ ひみつきちだ！ ……ひみつだよ？']},
 {id:'v_kakure',g:'v2',t:'かくれんぼ',need:()=>sqDone('v_ie2')&&coreOn('reitou'),d:()=>S.hide&&S.hide.map?`ちびっ子は「${MAPS[S.hide.map].n}」に かくれているよ（${S.hide.n||0}/3）`:'ちびっ子を 3回 見つけよう',chk:()=>(S.hide&&S.hide.n||0)>=3,prog:()=>[S.hide&&S.hide.n||0,3],rw:{coin:12,iroglass:2},
  start:()=>{S.hide={n:0};hideNext()},
  a:['ねえ、かくれんぼ しよう！','ぼくが かくれるから、3回 見つけてね！ どこかの ばしょに かくれるよ！'],b:['また 見つかった〜！ たくみ、すごいね！','たのしかった！ これ あげる！']},
 {id:'v_ki',g:'v3',t:'大工さんの うでだめし',need:()=>coreOn('dome'),d:'さびた 柱を 12本 切ろう',ctr:{f:'chopN',n:12},rw:{coin:10,tekkotsu:5},
  a:['いい うでを してるな！ 柱切りで しょうぶだ！','さびた 柱を 12本、切って みせな！'],b:['まいった！ おれの 弟子に ならないか？']},
 {id:'v_ie3',g:'v3',t:'大工さんの 家',need:()=>sqDone('v_ie0')&&sqDone('v_ki'),d:'鉄こつ8・ガラクタ8・ケーブル3 を もっていこう',take:{tekkotsu:8,junk:8,cable:3},rw:{coin:10},house:3,
  a:['人の 家ばかり たてて、自分の 家が まだ なんだ。','鉄こつ8本、ガラクタ8こ、ケーブル3本、いっしょに あつめて くれ！'],b:['かんせいだ！ いい ながめだぜ！']},
 {id:'v_iwa',g:'v3',t:'道を ひらけ',need:()=>sqDone('v_ie3'),d:'がれきを 12こ わろう',ctr:{f:'rockN',n:12},rw:{coin:12,rarechip:1},
  a:['つぎは 道づくりだ。がれきが じゃまで 車が 通れねえ。','12こ わって くれ！'],b:['ひろい 道に なったぜ！ ありがとよ！']},
 {id:'v_bus',g:'v5',t:'バスの せいび',need:()=>coreOn('odori'),d:'はぐるま3・ゴムチューブ3 を もっていこう',take:{gear:3,tube:3},rw:{coin:14},
  a:['バスの ドアが、ギーギー いうんです。','はぐるま3こと、ゴムチューブ3本で なおせると 思うんですが……。'],b:['スーッと 開いた！ たくみさんは いつでも ただで のれますよ！']},
 {id:'v_oyatsu',g:'v4',t:'つめたい おみやげ',need:()=>sqDone('v_shou')&&coreOn('reitou'),d:'ひえひえ ソーダ1・オレンジ パフェ1 を もっていこう',take:{soda:1,parfait:1},rw:{coin:12,gold:1},
  a:['つぎは あつい さばくの 町へ 行くんだ。','ひえひえ ソーダと オレンジ パフェが あれば、大よろこび されるよ！'],b:['とけないうちに 行かなくちゃ！ これは おれいの 金だよ。']},
 {id:'v_hatsumei',g:'v6',t:'はかせの はつめい',need:VEND,d:'たいねつ タイル2・ひえひえ コア2・レアチップ1 を もっていこう',take:{heattile:2,hiecore:2,rarechip:1},rw:{coin:15,f_stove:1},
  a:['100年ぶりに、はつめいを したく なったんじゃ！','たいねつ タイル2まい、ひえひえ コア2こ、レアチップ1こを たのむぞ。'],b:['できた！ あたたかくて こげない ストーブじゃ！']},
 {id:'v_zukan',g:'v6',t:'ロボット 大ずかん',need:()=>VEND()&&sqDone('v_hatsumei'),d:()=>{const[a,b]=zkMob();return `ぜんぶの ロボットを ずかんに のせよう（${a}/${b}）`},chk:()=>{const[a,b]=zkMob();return a>=b},prog:zkMob,rw:{coin:30},
  a:['わしの ゆめはな、世界中の ロボットの ずかんを 作ることじゃ。','たくみ、ぜんぶの ロボットを 見つけて くれんか？'],b:['ぜんぶ そろったか！ すばらしい！','この 町 いちばんの ものしりじゃな！']},
];
const COMPK=['pico','roro','mio','hana','kai','gad'];
const SQGN=g=>g==='kao'?'ゲーム マシン':COMPK.includes(g)?CN(g):g==='saru'?'ウルル':VDEF[+g[1]].n;
function zkMob(){const ks=Object.keys(MONS);return[ks.filter(k=>S.mk[k]>0).length,ks.length]}
function sqS(){S.sq=S.sq||{};S.sqb=S.sqb||{};return S.sq}
function sqDone(id){return sqS()[id]===2}
function sqCtr(q){const c=q.ctr;return c.mk?(S.mk[c.mk]||0):(S.flags[c.f]||0)}
function sqProg(q){if(q.prog)return q.prog();if(q.ctr)return[Math.min(q.ctr.n,sqCtr(q)-(S.sqb[q.id]||0)),q.ctr.n];if(q.take){let a=0,b=0;for(const[k,n]of Object.entries(q.take)){a+=Math.min(n,cntA(k));b+=n}return[a,b]}return[q.chk&&q.chk()?1:0,1]}
function sqReady(q){if(q.chk)return q.chk();const[a,b]=sqProg(q);return a>=b}
function sqActive(g){sqS();return SUBQ.find(q=>q.g===g&&S.sq[q.id]===1)}
function sqAvail(g){sqS();if(sqActive(g))return null;return SUBQ.find(q=>q.g===g&&!S.sq[q.id]&&q.need())}
function sqD(q){return typeof q.d==='function'?q.d():q.d}
function sqMarkOf(g){if(!S)return 0;const a=sqActive(g);if(a)return sqReady(a)?2:0;return sqAvail(g)?1:0}
function sqMark(g2,g,x,y){const m=sqMarkOf(g);if(!m)return;const b=Math.round(Math.sin(T*5)*1.5);g2.fillStyle='#140c18';g2.fillRect(x-5,y-15+b,11,12);g2.fillStyle=m===2?'#ffd83a':'#fff4d8';g2.fillRect(x-4,y-14+b,9,10);g2.fillStyle=m===2?'#c83a1a':'#3a6ad8';g2.font='bold 9px monospace';g2.textAlign='center';g2.fillText(m===2?'！':'？',x+.5,y-6+b);g2.textAlign='left'}
// たのむ 人と はなす：さいしょに サブクエストを しらべる（あつかったら true）
// わたす 約束の 物（S.owe）：会話の とちゅうで とじても、開き直した 時に わたす
function owe(it){S.owe=S.owe||[];for(const[k,n]of it)S.owe.push([k,n])}
function payOwe(){const L=S.owe||[];S.owe=[];for(const[k,n]of L)if(IT[k])giveC(k,n);return L}
function sqTalk(g){if(!S)return false;sqS();const n=SQGN(g);
 const a=sqActive(g);
 if(a&&sqReady(a)){if(a.take)for(const[k,v]of Object.entries(a.take))takeA(k,v);S.sq[a.id]=2;owe(Object.entries(a.rw));if(a.fin)setTimeout(a.fin,50);
  const sw=a.star?starUp():null;say(a.b.map(t=>[n,typeof t==="function"?t():t]).concat([['','ごほうび：'+Object.entries(a.rw).map(([k,v])=>nm(k)+'×'+v).join('、')+(sw?'、'+sw:'')]]),()=>{payOwe();if(a.house!=null)buildVH(a.house);questBanner('clear','たのまれごと クリア！',a.t);sfx('qclear');save()});save();return true}
 const q=sqAvail(g);
 if(q){S.sq[q.id]=1;if(q.ctr)S.sqb[q.id]=sqCtr(q);if(q.start)q.start();
  say(q.a.map(t=>[n,typeof t==="function"?t():t]).concat([['','やること：'+sqD(q)]]),()=>{questBanner('new','たのまれごと',q.t);sfx('qnew');save();if(sqReady(q))whenFree(()=>{say([[n,'……おや？ もう できてるぞ！']],()=>sqTalk(g))})});return true}
 return false}
function starUp(){S.good=S.good||{};for(const id of[S.w,S.arm,S.acc])if(id&&IT[id]&&!S.good[id]){const n0=nm(id);S.good[id]=1;return n0+'が ★に なった！'}if((S.str||0)<29){S.str=(S.str||0)+1;S.hx=0;S.hpMax+=2;S.hp=S.hpMax;return 'レベルが 1つ 上がった！ おなかも いっぱい！'}give('coin',10,1);return 'コイン ×10 も もらった！'}
function sqRemind(g){const a=sqActive(g);if(!a)return null;const[x,y]=sqProg(a);return`「${a.t}」${sqD(a)}（${x}/${y}）`}
// たっせいの おしらせ
function sqTick(){if(!S||!S.sq)return;if(!S.flags.sqAll&&SUBQ.every(q=>S.sq[q.id]===2)&&!talking()){S.flags.sqAll=1;owe([['starbadge',1]]);whenFree(()=>say([['','たのまれごとを ぜんぶ クリアした！'],['','みんなから、とくべつな「ほしの バッジ」が とどいた！']],()=>{payOwe();sfx('fanfare');save()}))}hideHint();for(const q of SUBQ){if(S.sq[q.id]!==1)continue;const r=sqReady(q);S.sqr=S.sqr||{};if(r&&!S.sqr[q.id]){S.sqr[q.id]=1;sfx('pick');toast(`「${q.t}」たっせい！ ${SQGN(q.g)}に ほうこく しよう`)}else if(!r&&S.sqr[q.id])S.sqr[q.id]=0}}
function sqMenu(){sqS();const act=SUBQ.filter(q=>S.sq[q.id]===1),dn=SUBQ.filter(q=>S.sq[q.id]===2).length,av=[...new Set(SUBQ.filter(q=>!S.sq[q.id]&&q.need()&&!sqActive(q.g)).map(q=>q.g))];
 return`<div class="sqm"><span class="lb">たのまれごと　クリア ${dn} / ${SUBQ.length}</span>${act.slice(0,4).map(q=>{const[x,y]=sqProg(q),r=sqReady(q);return`<div class="${r?'ok':''}"><b>${q.t}</b><small>${SQGN(q.g)}：${r?'たっせい！ ほうこく しよう':sqD(q)+'（'+x+'/'+y+'）'}</small></div>`}).join('')||'<div class="em">いま うけている たのまれごとは ないよ</div>'}${av.length?`<small class="av">？ たのみごとが ある人：${av.map(SQGN).join('、')}</small>`:''}</div>`}

/* ===== おつかい ずかん ===== */
const SQGR=[['saru','ウルル'],['c','なかま'],['kao','ゲーム マシン'],['v','ひろばの 人']];
function sqZukan(){sqS();const inG=(q,g)=>g==='v'?/^v\d$/.test(q.g):g==='c'?COMPK.includes(q.g):q.g===g;
 const tabs=SQGR.filter(([g])=>g!=='c'||Object.keys(S.comp).length).filter(([g])=>g!=='saru'||S.flags.shop).filter(([g])=>g!=='kao'||coreOn('dump')).filter(([g])=>g!=='v'||VDEF.some(d=>d.when())).filter(([g])=>SUBQ.some(q=>inG(q,g)));
 if(!tabs.some(([g])=>g===sqg))sqg=tabs.length?tabs[0][0]:'saru';
 const nmG=([g,n])=>n||SQGN(g);
 let h=`<div class="tabs z">${tabs.map(t=>{const av=SUBQ.some(q=>inG(q,t[0])&&!S.sq[q.id]&&q.need()&&!sqActive(q.g));return`<button data-a="Msqg_${t[0]}" class="${sqg===t[0]?'on':''} ${av?'dot':''}">${nmG(t)}</button>`}).join('')}</div>`;
 if(!tabs.length)return h+'<p class="pp">まだ だれにも たのまれて いないよ。</p><button class="big w" data-a="Msqz_0">もどる</button>';
 const L=SUBQ.filter(q=>inG(q,sqg)),dn=L.filter(q=>S.sq[q.id]===2).length,all=dn===L.length;
 h+=`<div class="zd"><div class="gr"><b>${nmG(tabs.find(t=>t[0]===sqg))}の たのまれごと　${dn} / ${L.length}</b><span class="st">${gbar(dn,L.length||1,'#ffc83a')} ${all?'<b class="sqall">ぜんぶ クリア！</b>':''}</span><small>${all?'ここの たのまれごとは これで おしまい！':'あと '+(L.length-dn)+'こ あるよ'}</small></div></div>`;
 h+=mgrid(L,q=>{const st=S.sq[q.id];if(st===2)return`<button class="ok"><b class="n">✓</b><small>${q.t}</small><small class="k">クリア</small></button>`;
  if(st===1)return`<button class="on"><b class="n">いま</b><small>${q.t}</small><small class="k">${sqReady(q)?SQGN(q.g)+'に ほうこく':sqD(q)}</small></button>`;
  const can=q.need();return`<button class="lk"><small>？？？</small><small class="k">${can?(sqActive(q.g)?'いまの たのまれごとが おわったら':'はなしかけてみよう'):'ぼうけんが すすむと'}</small></button>`},'','sqz',9);
 return h+'<button class="big w" data-a="Msqz_0" style="margin-top:6px">もどる</button>'}

/* ===== かくれんぼ ===== */
const HIDEM=['machi','dump','dome','minato','odori'];
function hideNext(){const ms=HIDEM.filter(id=>id==='machi'||S.m[id]&&S.m[id].seen).filter(id=>id!==(S.hide.map||''));const id=ms[Math.floor(Math.random()*ms.length)];const D=MAPS[id];
 let sp=null;for(let t=0;t<300&&!sp;t++){const z=D.zones[Math.floor(Math.random()*D.zones.length)];const x=z.x+Math.floor(Math.random()*z.w),y=z.y+Math.floor(Math.random()*z.h);if(x<2||y<2||x>=D.W-2||y>=D.H-2)continue;const c=D.M[y][x];if(BLOCK.includes(c)||'LWbE'.includes(c))continue;if(D.exits.some(e=>Math.abs(e.x-x)<3&&Math.abs(e.y-y)<3))continue;if(D.reach&&!D.reach[y*D.W+x])continue;sp=[x,y]}
 if(!sp)sp=[Math.floor(D.W/2),Math.floor(D.H/2)];S.hide.map=id;S.hide.x=sp[0];S.hide.y=sp[1];save()}
function hideOn(){return S&&S.hide&&S.hide.map===CUR&&S.sq&&S.sq.v_kakure===1&&(S.hide.n||0)<3}
function hideFound(){S.hide.n=(S.hide.n||0)+1;sfx('pick');if(S.hide.n>=3){say([['ちびっ子','あ〜あ、また 見つかっちゃった！'],['ちびっ子','ひろばに もどって、ほうこく してね！']],()=>save());S.hide.map=null;return}
 say([['ちびっ子','見つかっちゃった〜！'],['ちびっ子',`つぎは どこに かくれようかな……（${S.hide.n}/3）`]],()=>{hideNext();toast(`ちびっ子は「${MAPS[S.hide.map].n}」に かくれたみたい！`)})}

/* ===== 村の 人の 家 ===== */
const VHS=[[21,14],[31,10],[4,14],[11,4]];
function buildVH(i){S.vh=S.vh||{};S.vh[i]=VHS[i];const d=VDEF[i];d.hx=VHS[i][0]+1-FIRE.x;d.hy=VHS[i][1]+2.4-FIRE.y;villInit.done=0;SHAKE=.3;sfx('build')}
const VDH0=VDEF.map(d=>[d.hx,d.hy]);
function vhLoad(){VDEF.forEach((d,i)=>{d.hx=VDH0[i][0];d.hy=VDH0[i][1]});if(!S||!S.vh)return;for(const i in S.vh)S.vh[i]=VHS[i];for(const i in S.vh){VDEF[i].hx=S.vh[i][0]+1-FIRE.x;VDEF[i].hy=S.vh[i][1]+2.4-FIRE.y}}
function vhBlock(tx,ty){try{if(MAP===MAPS.machi.M&&S&&S.built&&S.built.ie2&&tx>=HOUSE.x+HOUSE.w&&tx<HOUSE.x+HOUSE.w+3&&ty>=HOUSE.y+1&&ty<HOUSE.y+3)return true;if(MAP===MAPS.machi.M&&tx===KAO.x&&ty===KAO.y)return true;if(!S||!S.vh||MAP!==MAPS.machi.M)return false;for(const i in S.vh){const[x,y]=S.vh[i];if(tx>=x&&tx<x+3&&ty>=y&&ty<y+2)return true}}catch(e){}return false}
const VHC=[['#8a6a4a','#c8a070'],['#a84a3a','#e8c898'],['#4a7a3a','#c8b080'],['#5a5a7a','#d0b890']];
function drawVH(g,i,x,y){const[rf,wl]=VHC[i],R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};// カプセルハウス
 R('#140c18',3,2,42,33);R('#140c18',0,8,48,26);R(wl,1,9,46,24);R(rf,4,3,40,8);R('rgba(255,255,255,.35)',6,4,34,2);R('rgba(0,0,0,.18)',1,28,46,5);
 R('#140c18',19,17,10,17);R('#5a6480',20,18,8,15);R('#8ad4f8',22,20,4,5);const n=isNight();for(const a of[6,33]){R('#140c18',a,15,9,9);R(n?'#ffd86a':'#bfe8ff',a+1,16,7,7);R('#ffffff',a+2,17,2,2)}
 R('#c8d0dc',40,-6,1,9);R(Math.floor(T*2+i)%2?'#5affd8':'#2a8a78',39,-8,3,2)}

/* ===== おばさんの りょうり屋 ===== */
const RYORI=[['spcurry',6],['bigramen',8],['donut',4]];
function openCook(){const k=cntA('coin');
 panel('りょうり屋さん',`<div class="zd bx"><img class="bxim" src="${iconURL('coin')}" alt=""><div class="gr"><b style="font-size:15px">コックさん「コインと とりかえるわよ！」</b><span class="st">コイン ${k}こ</span></div></div>`+mgrid(RYORI.filter(([id])=>id!=='spcurry'||sqDone('v_nabe')),([id,p])=>`<button data-a="C${id}" ${k>=p?'':'class="no"'}><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n pr">コイン${p}</b>${cntA(id)?`<small class="k">${px('bag')}${cntA(id)}</small>`:''}</button>`)+`<p class="pp sm">${sqDone('v_nabe')?'':'（いい ざいりょうが あれば、とくせい カレーも 作れるのに……）'}</p>`,a=>{if(a&&a[0]==='C'){const id=a.slice(1),p=RYORI.find(c=>c[0]===id)[1];if(cntA('coin')<p){sfx('ng');return}takeA('coin',p);give(id,1,1);sfx('piro');toast(nm(id)+'を もらった！');openCook()}})}

/* ===== ゆめの ぬし ===== */
function dreamOn(mp){return S&&S.sq&&S.sq['d_'+mp]===1&&!S.flags['dd_'+mp]}

/* ===== かくれんぼの ヒント（近づくと くすくす 声） ===== */
function hideHint(){if(!hideOn())return;const d=Math.hypot(P.x-(S.hide.x*TS+8),P.y-(S.hide.y*TS+14))/TS;if(d>9)return;const gap=d<3?1.2:d<6?2.2:3.5;if(T-(hideHint.t||-9)<gap)return;hideHint.t=T;sfx('tap');FX.push({k:'num',x:S.hide.x*TS+8+(Math.random()*30-15),y:S.hide.y*TS-6,t:1,v:d<4?'くすくす……':'……ふふっ',good:1})}
/* ===== 大きな 地図に サブクエストの しるし ===== */
function sqMarks(g,ox,oy,s,big){if(!S||!S.sq||!big)return;const pts=[];for(const q of SUBQ){if(S.sq[q.id]!==1||sqReady(q))continue;if(q.loc){const l=q.loc();if(l[2]===CUR)pts.push([l[0],l[1]])}else if(q.ctr&&q.ctr.mk){for(const z of MAPS[CUR].zones)if(z.mobs&&z.mobs[q.ctr.mk])pts.push([z.x+z.w/2,z.y+z.h/2])}}
 if(CUR==='machi'){for(const q of SUBQ)if(S.sq[q.id]===1&&sqReady(q)&&!COMPK.includes(q.g)){const l=sqWhere(q.g);if(l)pts.push(l)}}
 for(const[x,y]of pts){const gx=ox+x*s,gy=oy+y*s;g.fillStyle='#140c18';g.fillRect(gx-11,gy-11,22,22);g.fillStyle=Math.floor(T*3)%2?'#3a8ae8':'#5ab0ff';g.fillRect(gx-10,gy-10,20,20);g.fillStyle='#fff';g.font='bold 16px monospace';g.textAlign='center';g.fillText('★',gx,gy+6);g.textAlign='left'}}
function sqWhere(g){if(g==='kao')return[KAO.x+.5,KAO.y+.5];if(g==='saru')return[SHOPP.x+1,SHOPP.y+1];if(S.comp[g]){const c=S.comp[g];return c.party||c.home!==CUR?null:[c.x/TS,c.y/TS]}if(/^v\d$/.test(g)){const v=VILLS.find(v=>v.i===+g[1]);return v?[v.x/TS,v.y/TS]:null}return null}
function sqMapTxt(){if(!S||!S.sq)return'';const h=hideOn()||S.hide&&S.sq.v_kakure===1&&S.hide.map?`ちびっ子は「${MAPS[S.hide.map].n}」に いるよ`:'';return h}
/* ===== ゲーム マシン（お店通りの 古い ゲームき） ===== */
const KAO={x:15,y:7};
function drawKao(g,x,y){const on=coreOn('dump'),R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)},f=Math.floor(T*4)%4;R('rgba(20,20,30,.3)',0,12,18,3);R('#140c18',0,-17,16,31);R(on?'#c83a98':'#6a6478',1,-16,14,29);R(on?'#ff8ad0':'#7e788c',1,-16,2,29);R(on?(f%2?'#ffd83a':'#fff4a0'):'#8a8696',2,-15,12,4);R('#140c18',2,-10,12,10);R(on?'#0a1a3a':'#1c2030',3,-9,10,8);if(on){R('#5affd8',4+f,-3,2,2);R('#ff5a7a',10-f,-7,2,2);R('#ffd83a',7,-5,1,1)}else{R('#3a4258',4,-8,1,5)}R('#2a2440',1,0,14,4);R('#ff4a4a',3,1,2,2);R('#5a8aff',9,1,2,2);R('#ffd83a',12,1,2,2);R(on?'#8a2468':'#4a4658',1,4,14,9);R('#140c18',6,7,4,3);R('#ffd83a',7,8,2,1)}
function talkKao(){if(!coreOn('dump')){say([['たくみ','古い ゲーム マシンだ。電気が 来ていないから、画面は まっくら。']]);return}if(!S.flags.kaoMet){S.flags.kaoMet=1;say([['','ピコピコピコ……♪ 画面に「あそぼう！」と 出ている。'],['ゲーム マシン','ピコーン！ 本物の 町で あそぶ、ぼうけん ゲームだよ！'],['ゲーム マシン','ステージを クリアすると ごほうびが 出るよ。たからさがしも あるよ！']],()=>{save();if(!sqTalk('kao')&&!cnt('hammer'))say([['ゲーム マシン','さいしょの ステージは、ハンマーを もっている 人だけ！']])});return}if(sqTalk('kao'))return;const rm=sqRemind('kao');say([['ゲーム マシン',rm?rm.replace(/^「[^」]*」/,'')+' がんばれ！':sqDone('d_tower')?'ぜんぶ クリア！ きみは でんせつの チャンピオン！':!cnt('hammer')?'さいしょの ステージは、ハンマーを もっている 人だけ！':'つぎの ステージは じゅんび中。ぼうけんを すすめて また 来てね！']])}

/* ===== ゲーム マシンの たから ===== */
const TRES=[{q:'f_himitsu',map:'machi',x:6,y:26,f:'kaoTre',it:[['oldnecklace',1],['rarechip',2]],n:'ひすいの くびかざり'},{q:'f_himitsu2',map:'metro',x:8,y:25,f:'kaoTre2',it:[['plasmagun',1],['rarechip',2]],n:'プラズマ ガン'},{q:'f_himitsu3',map:'reitou',x:18,y:13,f:'kaoTre3',it:[['sunstone',1],['coin',10]],n:'たいようの 石'}];
// 光る 地面は 木の 下に ならないように、まわりが あいている 所へ
for(const t of TRES){const D=MAPS[t.map];if(!D)continue;const M=D.M,fr=(x,y)=>x>1&&y>1&&x<D.W-2&&y<D.H-2&&!BLOCK.includes(M[y][x])&&!'LWbEN'.includes(M[y][x]);const ok=(x,y)=>fr(x,y)&&fr(x,y+1)&&fr(x,y+2)&&(fr(x-1,y)||fr(x+1,y));if(ok(t.x,t.y))continue;let bt=null;for(let r=1;r<14&&!bt;r++)for(let dy=-r;dy<=r&&!bt;dy++)for(let dx=-r;dx<=r&&!bt;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&ok(t.x+dx,t.y+dy))bt=[t.x+dx,t.y+dy];if(bt){t.x=bt[0];t.y=bt[1]}}
const HIMI={x:0,y:0,t:null};const treLoc=q=>{const t=TRES.find(t=>t.q===q);return[t.x+.5,t.y+.5,t.map]};
function himiOn(){const t=S&&S.sq?TRES.find(t=>S.sq[t.q]===1&&!S.flags[t.f]&&t.map===CUR):null;HIMI.t=t||null;if(t){HIMI.x=t.x;HIMI.y=t.y}return !!t}
function digHimi(){if(!himiOn())return;const t=HIMI.t;S.flags[t.f]=1;owe(t.it);SHAKE=.3;sfx('build');FX.push({k:'dust',x:HIMI.x*TS+8,y:HIMI.y*TS+10,t:.8});
 say([['たくみ','ここだけ 地面が 光っている……しらべてみよう！'],['','ゴソゴソ……カツン！'],['たくみ','古い はこが 出てきた！ 中に……'],['',`「${t.n}」を 見つけた！`]],()=>{payOwe();sfx('fanfare');questBanner('clear','ひみつの たから！',t.n);save()})}
