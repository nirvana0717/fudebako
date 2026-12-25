/* ===== サブクエスト ===== */
// g: たのむ 人（g1=女の子 b1=男の子 saru=キキ v0〜v3=村の 人）
// take: わたす 物 / ctr: かぞえる 数（mk=たおした 数, f=フラグの 数）/ chk: とくべつな じょうけん
const VEND=()=>!!S.flags.vill;
const SUBQ=[
 // ---- ふしぎな 石の 顔（村の 南西）----
 {id:'f_kinomi',g:'kao',t:'石の 顔の しれん1',need:()=>!!(S.maps&&S.maps.odori),d:'カプセル ゼリーを 4こ もっていこう',take:{jelly:4},rw:{coin:3,nuno:3},
  a:['……ゴゴゴ……。','わたしは、ずっと ずっと むかしから ここを 見まもる 石。','ゆめを 見た 子よ、しれんを うけて みるか？','まずは、カプセル ゼリーを 4こ もってきなさい。'],b:['よろしい。ほうびを とらせよう。']},
 {id:'f_fish',g:'kao',t:'石の 顔の しれん2',need:()=>sqDone('f_kinomi')&&!!cnt('magnet'),d:'じしゃくで 荷物を 5こ キャッチしよう',ctr:{f:'fc',n:5},rw:{coin:4,gohan:2},
  a:['つぎの しれんじゃ。','空の 荷物を 5こ キャッチして みせよ。'],b:['うむ。うでの いい キャッチじゃ。']},
 {id:'f_tree',g:'kao',t:'石の 顔の しれん3',need:()=>sqDone('f_fish')&&!!cnt('cutter'),d:'柱を 5本 切ろう',ctr:{f:'chopN',n:5},rw:{coin:4,cable:2},
  a:['カッターを 手に入れたか。','さびた 柱を 5本 切って みせよ。'],b:['よい うでじゃ。']},
 {id:'f_rock',g:'kao',t:'石の 顔の しれん4',need:()=>sqDone('f_tree')&&!!cnt('hammer'),d:'がれきを 5こ わろう',ctr:{f:'rockN',n:5},rw:{coin:5,ha:2},
  a:['ハンマーを 作ったようじゃな。','がれきを 5こ わって みせよ。'],b:['ほう、うでも 上がってきた。']},
 {id:'f_usagi',g:'kao',t:'石の 顔の しれん5',need:()=>sqDone('f_rock'),d:'おとどけロボを 4たい たおそう',ctr:{mk:'otodoke',n:4},rw:{coin:5,sheet:1},
  a:['すばやさの しれんじゃ。','おとどけロボを 4たい つかまえて みせよ。'],b:['すばやい うごきじゃった。']},
 {id:'f_boar',g:'kao',t:'石の 顔の しれん6',need:()=>sqDone('f_usagi')&&!!S.maps.odori&&S.q>=QI('あばれローダーを たおそう'),d:'あばれローダーを 3たい たおそう',ctr:{mk:'loader',n:3},rw:{coin:8,fpizza:2},
  a:['さいごの しれんじゃ。','大通りの あばれローダーを 3たい たおして みせよ。'],b:['みごと！ そなたは もう 一人前じゃ。','この 先も、町を たのんだぞ。']},
 {id:'f_himitsu',g:'kao',t:'石の 顔の ひみつ',need:()=>sqDone('f_boar'),d:'町の 西の さびた 柱を 切って、おくの 光る 場所を さがそう',chk:()=>!!S.flags.kaoTre,loc:()=>treLoc('f_himitsu'),rw:{coin:5},
  a:['……ザザッ……ザザザッ……！','（石の 顔の 目が、ピカッと 光った！）','そなたに、ひみつを おしえよう。','町の 西の 柱の おく……むかしの 人が、たからを うめた 場所が ある。','光る 地面を さがして みよ。'],b:['見つけたか。それは、ずっと むかし、ここに あった 村の 人の たからじゃ。','だいじに するのじゃぞ。']},
 {id:'f_himitsu2',g:'kao',t:'石の 顔の ひみつ2',need:()=>sqDone('f_himitsu')&&zkMob()[0]>=12,d:'大通りの「おとどけ通り」の 南西の すみで、光る 場所を さがそう',chk:()=>!!S.flags.kaoTre2,loc:()=>treLoc('f_himitsu2'),rw:{coin:8},
  a:['……ゴゴゴ……。','そなたは、たくさんの ロボットを 見てきたな。','ほうびに、もう 1つ ひみつを おしえよう。','大通りの、おとどけ通りの 南西の すみ……そこにも たからが ねむって おる。'],b:['うむ。よく 見つけたな。']},
 {id:'f_himitsu3',g:'kao',t:'石の 顔の ひみつ3',need:()=>sqDone('f_himitsu2')&&zkMob()[0]>=15,d:'ドームの「つるの 温室」の いちばん おくで、光る 場所を さがそう',chk:()=>!!S.flags.kaoTre3,loc:()=>treLoc('f_himitsu3'),rw:{coin:10},
  a:['……ゴゴゴゴゴ……！','ほとんどの ロボットを 知って おるのか！','さいごの ひみつじゃ。','ドームの、つるの 温室の いちばん おく……むかしの 人の いちばんの たからが ある。'],b:['それは「たいようの 石」。ずっと むかしの 村の まもりがみの 石じゃ。','そなたに こそ ふさわしい。']},
 // ---- 女の子 ----
 {id:'g_ryouri',g:'g1',t:'おなか ぺこぺこ',need:()=>!!S.comp.g1,d:'ほかほか 肉まん 2こ と ほかほか ごはん 2こ を もっていこう',take:{nikuman:2,gohan:2},rw:{coin:5,jelly:3},
  a:['ねえ、たくみ……おなか すいちゃった。','ほかほか 肉まんと ほかほか ごはん、2こずつ あったら うれしいな！'],b:['わあ、いい におい！ いただきまーす！','おれいに、コインを あげるね。']},
 {id:'g_usagi',g:'g1',t:'じょうぶシート あつめ',need:()=>!!S.comp.g1&&S.q>=QI('こまっている ロボット'),d:'じょうぶシートを 3まい あつめよう',take:{sheet:3},rw:{coin:6,f_tv:1},
  a:['冬に そなえて、じょうぶシートで しきものを 作りたいの。','じょうぶシートを 3まい あつめて くれる？'],b:['ふかふか！ ありがとう！','古い テレビを なおしたよ。たくみの 家に どうぞ！']},
 {id:'g_ie2',g:'g1',t:'家を 大きく しよう',need:()=>!!S.comp.g1&&!!S.built.ie&&!!S.boss.dome,d:'鉄こつ15・ぬのきれ10・ケーブル4・鉄の 板1 を もっていこう',take:{tekkotsu:15,nuno:10,cable:4,ita:1},rw:{coin:5},
  a:['たくみの 家、家具で いっぱいに なってきたね。','材料を あつめてくれたら、みんなで 家を 大きく してあげる！'],b:['よーし、みんなで 家を 大きく するよ！','……できた！ 中を 見てみて！'],fin:()=>{S.built.ie2=S.day;applyIe();sfx('build');whenFree(()=>say([['たくみ','家が 大きく なった！'],['たくみ','中も ひろく なってる。家具を もっと おけるぞ！']]))}},
 {id:'g_hatake',g:'g1',t:'畑の しゅうかく',need:()=>!!S.comp.g1&&!!S.built.hatake,d:'畑で 作物を 6回 しゅうかく しよう',ctr:{f:'hvN',n:6},rw:{coin:6,s_radish:4,s_tomato:4},
  a:['畑って たのしいよね！','たくさん そだてて、6回 しゅうかく してみて！'],b:['すごい！ りっぱな 畑に なったね！','種を たくさん あげる。また 育ててね！']},
 {id:'g_kinomi',g:'g1',t:'ドームの めぐみ',need:()=>!!S.comp.g1&&sqDone('g_usagi'),d:'カプセル ゼリー 5こ と はつか大根 3こ を もっていこう',take:{jelly:5,radish:3},rw:{coin:6,cleandrink:2},
  a:['おばあちゃんの ドリンクを 作ってみたいの。','カプセル ゼリー 5こと、はつか大根 3こ が いるんだ。'],b:['これで 作れる！ ……できた！','クリーン ドリンクよ。ゴミすて場で 使ってね！']},
 {id:'g_doku',g:'g1',t:'オイルスライム たいじ',need:()=>!!S.comp.g1&&!!S.boss.dome,d:'オイルスライムを 6たい たおそう',ctr:{mk:'slime',n:6},rw:{coin:8,cleandrink:2},
  a:['ゴミすて場の オイルスライム、こわいよね……。','6たい たいじ してきて くれる？'],b:['ありがとう！ これで ゴミすて場も あんしん！']},
 {id:'g_yuki',g:'g1',t:'スケートロボ たいじ',need:()=>!!S.comp.g1&&!!S.maps.reitou,d:'こおりの タワーで スケートロボを 3たい たおそう',ctr:{mk:'skate',n:3},rw:{coin:12,f_tv:1},
  a:['こおりの タワーに、すばやい スケートロボが いるんだって。','3たい たおしたら、町の みんなも あんしんだね！'],b:['すごい！ スケートロボを 3たいも！','おれいに、家に かざる カーペットを あげる！']},
 // ---- キキ ----
 {id:'s_banana',g:'saru',t:'オレンジ だいすき',need:()=>!!S.flags.saru,d:'オレンジを 5こ もっていこう',take:{orange:5},rw:{coin:7},
  a:['ピピッ！ オレンジ、もっと のみたい！','5こ もってきて！ おれい するよ！'],b:['ピピーッ！ オレンジ いっぱい！','コイン、あげる！']},
 {id:'s_oumu',g:'saru',t:'うるさい カラスドローン',need:()=>!!S.flags.saru&&sqDone('s_banana'),d:'カラスドローンを 5たい たおそう',ctr:{mk:'karasu',n:5},rw:{coin:7},
  a:['カラスドローンが ぼくの オレンジを とるんだ！','5たい おいはらって！'],b:['しずかに なった！ ありがとう！']},
 {id:'s_hisui',g:'saru',t:'レアチップ さがし',need:()=>!!S.flags.saru&&sqDone('s_oumu'),d:'レアチップを 2こ もっていこう（工作台で ガラクタ＋ガラクタを「ていねいに」分かいすると たまに 出る）',take:{rarechip:2},rw:{coin:12},
  a:['金色の 線の 小さな 部品、レアチップ！','2こ ほしいな。工作台で ガラクタを ていねいに 分かいすると 出てくるよ！'],b:['きれい……！ たからものに する！','たくさん おれい するね！']},
 {id:'s_akari',g:'saru',t:'ウルルの あかり',need:()=>!!S.flags.saru&&!!S.boss.metro,d:'工作台で「ライト スタンド」を 作って、ウルルに もっていこう',take:{f_lamp:1},rw:{coin:10,hagane:2},
  a:['ピピッ……地下鉄、こわかったでしょ？','お店も よるは まっくら なの。ライト スタンドを 作って くれない？'],b:['わあ、あかるい！ ありがとう、たくみ！','おれいに、はがねの かたまりを あげる。どうぐを 強く できるよ！']},
 {id:'s_ashi',g:'saru',t:'ゴミすて場の チューブ',need:()=>!!S.flags.saru&&!!S.boss.dome&&!!S.maps.dump,d:'ゴミすて場の ゴムチューブを 6本 あつめて もっていこう',take:{tube:6},rw:{coin:8,f_blind:1},
  a:['ゴミすて場に ある ゴムチューブ、ほしいな！','6本 あれば、お店の まどに ブラインドを かけられるの。'],b:['ありがとう！ すずしく なった！','あまった ブラインド、たくみの 家にも どうぞ！']},
 {id:'s_kani',g:'saru',t:'ハサミロボ たいじ',need:()=>!!S.flags.saru&&!!S.boss.minato,d:'ハサミロボを 6たい たおそう',ctr:{mk:'hasami',n:6},rw:{coin:9,glass:4},
  a:['港に 小さい ハサミロボが いるって ほんと？','6たい たおして、おはなし 聞かせて！'],b:['すごい すごい！ ウルルも 行きたいな！']},
 {id:'s_kirei',g:'saru',t:'ウルルの たから',need:()=>!!S.flags.saru&&sqDone('s_hisui')&&!!S.boss.dump,d:'コインを 80こ もって 見せに行こう（わたさなくて いいよ）',chk:()=>cntA('coin')>=80,prog:()=>[Math.min(80,cntA('coin')),80],rw:{f_kazari:1,iroglass:3},
  a:['たくみ、コイン どれくらい もってる？','80こ あつめたら、見せにきて！ ごほうび あげる！'],b:['すごーい！ お金もち だね！','ぼくの たからもの、コインの とうを あげる！']},
 // ---- 男の子 ----
 {id:'b_kai',g:'b1',t:'ガラス あつめ',need:()=>!!S.comp.b1,d:'ガラスを 8こ もっていこう',take:{glass:8},rw:{glassdish:1,coin:10},
  a:['ぼく、ガラスで かざりを 作るのが とくいなんだ！','ガラスを 8こ あつめて くれる？'],b:['ありがとう！ ガラスの おさらを 作ったよ！','あたためた 食べ物を のせると、もっと おいしく なるよ！']},
 {id:'b_umi',g:'b1',t:'水べの 荷物',need:()=>!!S.comp.b1,d:'れいとう おにぎり2こと れいとう カレー1こを もっていこう（町の 水べや 港の キャッチ場で とれるよ）',take:{fonigiri:2,fcurry:1},rw:{coin:10},
  a:['ぼくの 町では、おにぎりと カレーは ごちそう なんだ。','おにぎりと カレー……食べたいな！'],b:['うわあ、本物だ！ ありがとう！']},
 {id:'b_maru',g:'b1',t:'なげる はぐるま',need:()=>!!S.comp.b1&&sqDone('b_kai'),d:'はぐるまを 5こ もっていこう（工作台で ガラクタ＋ガラクタを 分かいすると 出るよ）',take:{gear:5},rw:{coin:12},
  a:['なげやすい、はぐるまが ほしいんだ。','5こ あれば、もっと たくさん なげられるよ！'],b:['いい はぐるまだ！ これで ばっちり！']},
 {id:'b_koumori',g:'b1',t:'コウモリドローン たいじ',need:()=>!!S.comp.b1&&!!S.boss.metro,d:'コウモリドローンを 8たい たおそう',ctr:{mk:'batdrone',n:8},rw:{coin:8,ha:5},
  a:['地下鉄の コウモリドローン、まだ たくさん いるね。','8たい たおして、とおりやすく しよう！'],b:['これで 地下鉄も こわくない！','おれいに、ギザギザ鉄を あげる。']},
 {id:'b_ookami',g:'b1',t:'番犬ロボの むれ',need:()=>!!S.comp.b1&&!!S.boss.reitou,d:'番犬ロボを 5たい たおそう',ctr:{mk:'inu',n:5},rw:{coin:10,sheet:3},
  a:['こおりの タワーの 番犬ロボ、むれで くるから あぶないよ。','5たい たいじ しよう！'],b:['たくみ、つよい！ ぼくも がんばったよ！']},
 {id:'b_furusato',g:'b1',t:'ふるさとの あじ',need:()=>!!S.comp.b1&&!!S.boss.reitou,d:'ほかほか ごはん2・トウモロコシ3・さつまいも3 を もっていこう（トウモロコシと いもは 畑で 育つよ）',take:{gohan:2,corn:3,satsuma:3},rw:{coin:12,gold:1},
  a:['ぼくの ふるさとでは、ごはんと トウモロコシと いもの りょうりを 食べてたんだ。','なつかしいなあ……もう一度 食べたいな。'],b:['これこれ！ この あじだよ！','ありがとう。これ、港で ひろった 金の かたまり。たくみに あげる！']},
 {id:'b_hitokage',g:'b1',t:'中央タワーの ようせつロボ',need:()=>!!S.comp.b1&&!!S.boss.tower,d:'ようせつロボを 6たい たおそう',ctr:{mk:'welder',n:6},rw:{coin:12},
  a:['中央タワーの ようせつロボが、まだ あばれてる。','6たい たおして、中央タワーを しずかに しよう！'],b:['中央タワーが しずかに なってきたね！']},
 // ---- たびの 人 ----
 {id:'v_shou',g:'v4',t:'めずらしい シート',need:()=>!!S.boss.dome,d:'じょうぶシートを 5まい もっていこう',take:{sheet:5},rw:{rarechip:1,s_satsuma:2},
  a:['じょうぶシートは、遠くの 町で とても よろこばれるんだ。','5まい あつめて くれたら、めずらしい なえと とりかえよう！'],b:['いい じょうぶシートだ！ やくそくの さつまいもの なえだよ。','畑に 植えてごらん。大きな いもが できるよ！']},
 {id:'v_tsuri',g:'v5',t:'金色の ケーキ',need:()=>!!S.boss.minato,d:'れいとう ケーキを 1こ もっていこう（港の キャッチ場だと よく とれる）',take:{fcake:1},rw:{coin:10,s_corn:2},
  a:['ケーキは めったに とれない 荷物なんだ。','1こ キャッチしたら、おじさんの とっておきを あげよう！'],b:['りっぱな ケーキだ！ きみは キャッチの 名人だな！','これは トウモロコシの 種。畑で 育ててみな。']},
 {id:'v_hotaru',g:'v6',t:'光る 虫',need:()=>!!S.boss.reitou,d:'ひかり虫を 3びき もっていこう（夜の 草むらに いるよ）',take:{hikarimushi:3},rw:{coin:12,f_mushi:1},
  a:['夜の 町や 大通りで、ひかり虫が 光って いるのを 見たかい？','3びき つかまえて、見せておくれ。なつかしくてねえ。'],b:['ああ、きれいだねえ……。ありがとうよ。','ひかり虫の ランプを 作ったから、家に かざっておくれ。']},
 // ---- 村の 人（エンディングの あと）----
 {id:'v_ie0',g:'v0',t:'ちょうろうの 家',need:VEND,d:'鉄こつ8・ガラクタ6・ケーブル3 を もっていこう',take:{tekkotsu:8,junk:6,cable:3},rw:{coin:10},house:0,
  a:['わしも、この 町に 家が ほしいのう。','鉄こつ8本、ガラクタ6こ、ケーブル3本 あれば、たてられるんじゃが……。'],b:['おお、りっぱな 家じゃ！ ありがとう！']},
 {id:'v_ie1',g:'v1',t:'おばさんの 家',need:()=>VEND()&&sqDone('v_ie0'),d:'鉄こつ8・ぬのきれ8・ケーブル3 を もっていこう',take:{tekkotsu:8,nuno:8,cable:3},rw:{coin:8},house:1,
  a:['家が できたら、りょうり屋さんを ひらきたいの！','鉄こつ8本、ぬのきれ8まい、ケーブル3本 おねがい！'],b:['すてき！ さっそく りょうり屋さんを ひらくわ！','いつでも 食べに きてね！']},
 {id:'v_ie2',g:'v2',t:'ちびっ子の 家',need:()=>VEND()&&sqDone('v_ie1'),d:'鉄こつ6・じょうぶシート3・ケーブル2 を もっていこう',take:{tekkotsu:6,sheet:3,cable:2},rw:{coin:8},house:2,
  a:['ぼくの ひみつきち、作りたい！','鉄こつ6本と、じょうぶシート3まいと、ケーブル2本 ちょうだい！'],b:['やったー！ ひみつきちだ！']},
 {id:'v_ie3',g:'v3',t:'おにいさんの 家',need:()=>VEND()&&sqDone('v_ie2'),d:'鉄こつ8・ガラクタ8・ケーブル3 を もっていこう',take:{tekkotsu:8,junk:8,cable:3},rw:{coin:10},house:3,
  a:['自分の 家を、自分で たてたいんだ。','鉄こつ8本、ガラクタ8こ、ケーブル3本、いっしょに あつめて くれる？'],b:['かんせいだ！ ありがとう！']},
 {id:'v_kakure',g:'v2',t:'かくれんぼ',need:()=>VEND()&&sqDone('v_ie2'),d:()=>S.hide&&S.hide.map?`ちびっ子は「${MAPS[S.hide.map].n}」に かくれているよ（${S.hide.n||0}/3）`:'ちびっ子を 3回 見つけよう',chk:()=>(S.hide&&S.hide.n||0)>=3,prog:()=>[S.hide&&S.hide.n||0,3],rw:{coin:12,iroglass:2},
  start:()=>{S.hide={n:0};hideNext()},
  a:['ねえ、かくれんぼ しよう！','ぼくが かくれるから、3回 見つけてね！ どこかの ばしょに かくれるよ！'],b:['また 見つかった〜！ たくみ、すごいね！','たのしかった！ これ あげる！']},
 {id:'v_ki',g:'v3',t:'カッター しゅぎょう',need:()=>VEND()&&sqDone('v_ie3'),d:'柱を 20本 切ろう',ctr:{f:'chopN',n:20},rw:{coin:10,tekkotsu:5},
  a:['うでを きたえるなら、柱切りが いちばん！','さびた 柱を 20本 切って みよう！'],b:['うでが ふとく なったんじゃない？']},
 {id:'v_iwa',g:'v3',t:'ハンマー しゅぎょう',need:()=>VEND()&&sqDone('v_ki'),d:'がれきを 12こ わろう',ctr:{f:'rockN',n:12},rw:{coin:12,rarechip:1},
  a:['つぎは ハンマーだ！','がれきを 12こ わって みよう！'],b:['すごい 力だ！ もう まけたよ！']},
 {id:'v_nabe',g:'v1',t:'カレーの ざいりょう',need:()=>VEND()&&sqDone('v_ie1'),d:'大通りの 水路で ハンバーグ、ゴミすて場の 池で ステーキと ラーメンを キャッチしよう',take:{fhamburg:1,fsteak:1,framen:1},rw:{coin:8,spcurry:2},
  a:['水路や 池の 荷物で、とくせい カレーを 作りたいの。','れいとうの ハンバーグ、ステーキ、ラーメン を 1こずつ おねがい！'],b:['おいしい カレーが できたわ！ おすそわけ！','りょうり屋さんにも、とくせい カレーを ならべるわね！']},
 {id:'d_odori',g:'v0',t:'ボスの ゆめ（ブルドガン）',need:()=>VEND()&&sqDone('v_ie0'),d:'大通りの おくで ゆめの ブルドガンを たおそう',chk:()=>!!S.flags.dd_odori,loc:()=>[16.5,3.6,'odori'],rw:{coin:10},star:1,
  a:['ゆうべ、ふしぎな ゆめを 見たんじゃ……。','大通りで、もっと 大きな ブルドガンが あばれる ゆめじゃ。','たしかめて きておくれ。たおせたら、たくみの ぶきを きたえてやろう。'],b:['おお、止めたか！ やくそくどおり、ぶきを きたえてやろう。']},
 {id:'d_dome',g:'saru',t:'ボスの ゆめ（ガブリーナ）',need:()=>VEND()&&sqDone('d_odori'),d:'ドームの 花だんで ゆめの ガブリーナを たおそう',chk:()=>!!S.flags.dd_dome,loc:()=>[14.5,3.8,'dome'],rw:{coin:12},star:1,
  a:['ピピッ……こわい ゆめを 見たの。','ドームの 花だんで、大きな ガブリーナが 口を あけてたんだ。','たしかめて きて！ たおせたら、ぶきを ぴかぴかに みがいて あげる！'],b:['ピピーッ！ さすが たくみ！','ぶきを みがいて おいたよ！']},
 {id:'d_dump',g:'v4',t:'ボスの ゆめ（ゴミバクーン）',need:()=>VEND()&&sqDone('d_dome'),d:'ゴミすて場の おくで ゆめの ゴミバクーンを たおそう',chk:()=>!!S.flags.dd_dump,loc:()=>[4.5,15.8,'dump'],rw:{coin:12},star:1,
  a:['やあ、たくみ。たびの とちゅうで ふしぎな ゆめを 見てね。','ゴミすて場で、大きな ゴミバクーンが あばれて いたんだ。','止めて くれたら、とっておきの どうぐで ぶきを みがいて あげよう。'],b:['ゆめの ゴミバクーンも たおしたのかい！','やくそくどおり、ぶきを みがいて おいたよ。']},
 {id:'d_minato',g:'v5',t:'ボスの ゆめ（クレーンガー）',need:()=>VEND()&&sqDone('d_dump'),d:'港の「クレーンの 広場」で ゆめの クレーンガーを たおそう',chk:()=>!!S.flags.dd_minato,loc:()=>[14,6.5,'minato'],rw:{coin:20},star:1,
  a:['ゆうべ、キャッチを している ゆめを 見たんだ……。','港で、もっと 大きな クレーンガーが あばれていてな。','ゆめが ほんとうに ならないよう、たしかめて きてくれ。'],b:['ゆめの クレーンガーを たおしたのか！ さすがだ！']},
 {id:'d_metro',g:'v3',t:'ボスの ゆめ（ゴーストメトロ）',need:()=>VEND()&&sqDone('d_minato'),d:'地下鉄の おくで ゆめの ゴーストメトロを たおそう',chk:()=>!!S.flags.dd_metro,loc:()=>[24.5,5.5,'metro'],rw:{coin:15,p_wheel:1},star:1,
  a:['なあ、たくみ。へんな ゆめを 見たんだ。','地下鉄で、大きな ゴーストメトロが はしっていた。','力しごとは とくいだけど、おばけは にがてで……たのむ！'],b:['すごいな、たくみ！ ゆめの ボスも かなわないや。']},
 {id:'d_reitou',g:'v6',t:'ボスの ゆめ（コオリオン）',need:()=>VEND()&&sqDone('d_metro'),d:'こおりの タワーで ゆめの コオリオンを たおそう',chk:()=>!!S.flags.dd_reitou,loc:()=>[15,5,'reitou'],rw:{coin:18,p_fang:1},star:1,
  a:['こおりの タワーの ゆめを 見たよ……。','コオリオンが、もっと あらあらしく なっていた……。','たしかめて きておくれ。'],b:['ふう、これで ゆっくり ねむれるよ。ありがとうね。']},
 {id:'d_tower',g:'v0',t:'ボスの ゆめ（マザー）',need:()=>VEND()&&sqDone('d_reitou'),d:'中央タワーの おくで ゆめの マザーを たおそう',chk:()=>!!S.flags.dd_tower,loc:()=>[15,5,'tower'],rw:{coin:25,p_heart:1},star:1,
  a:['さいごの ゆめじゃ……。','マザーが、まっ赤に 光って おった。','これを 止めれば、もう こわい ゆめは 見ないはずじゃ。'],b:['ありがとう、たくみ。きみは この 町の えいゆうじゃ！']},
 {id:'v_zukan',g:'v0',t:'ロボット ずかん',need:()=>VEND()&&sqDone('d_tower'),d:()=>{const[a,b]=zkMob();return `ぜんぶの ロボットを たおして ずかんに のせよう（${a}/${b}）`},chk:()=>{const[a,b]=zkMob();return a>=b},prog:zkMob,rw:{coin:30},
  a:['わしの わかい ころの ゆめはな……','この あたりの ロボット ぜんぶを 見ることじゃった。','たくみ、ずかんを ぜんぶ うめて みせておくれ。'],b:['ぜんぶ そろったか！ すばらしい！','この 町 いちばんの ものしりじゃな！']},
];
const SQGN=g=>g==='kao'?'石の 顔':g==='g1'?(S.comp.g1?S.comp.g1.name:'女の子'):g==='b1'?(S.comp.b1?S.comp.b1.name:'男の子'):g==='saru'?'ウルル':VDEF[+g[1]].n;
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
function sqTalk(g){if(!S)return false;sqS();const n=SQGN(g);
 const a=sqActive(g);
 if(a&&sqReady(a)){if(a.take)for(const[k,v]of Object.entries(a.take))takeA(k,v);S.sq[a.id]=2;if(a.fin)setTimeout(a.fin,50);
  const sw=a.star?starUp():null;say(a.b.map(t=>[n,t]).concat([['','ごほうび：'+Object.entries(a.rw).map(([k,v])=>nm(k)+'×'+v).join('、')+(sw?'、'+sw:'')]]),()=>{let ov=0;for(const[k,v]of Object.entries(a.rw)){const room=TOOLS.includes(k)?v:Math.max(0,capOf(k)-(S.inv[k]||0));if(room>0)give(k,Math.min(v,room),1);}if(a.house!=null)buildVH(a.house);questBanner('clear','たのまれごと クリア！',a.t);sfx('qclear');save()});return true}
 const q=sqAvail(g);
 if(q){S.sq[q.id]=1;if(q.ctr)S.sqb[q.id]=sqCtr(q);if(q.start)q.start();
  say(q.a.map(t=>[n,t]).concat([['','やること：'+sqD(q)]]),()=>{questBanner('new','たのまれごと',q.t);sfx('qnew');save();if(sqReady(q))whenFree(()=>{say([[n,'……おや？ もう できてるぞ！']],()=>sqTalk(g))})});return true}
 return false}
function starUp(){S.good=S.good||{};for(const id of[S.w,S.arm,S.acc])if(id&&IT[id]&&!S.good[id]){const n0=nm(id);S.good[id]=1;return n0+'が ★に なった！'}if((S.str||0)<29){S.str=(S.str||0)+1;S.hx=0;S.hpMax+=2;S.hp=S.hpMax;return 'レベルが 1つ 上がった！ おなかも いっぱい！'}give('coin',10,1);return 'コイン ×10 も もらった！'}
function sqRemind(g){const a=sqActive(g);if(!a)return null;const[x,y]=sqProg(a);return`「${a.t}」${sqD(a)}（${x}/${y}）`}
// たっせいの おしらせ
function sqTick(){if(!S||!S.sq)return;if(!S.flags.sqAll&&SUBQ.every(q=>S.sq[q.id]===2)&&!talking()){S.flags.sqAll=1;whenFree(()=>say([['','たのまれごとを ぜんぶ クリアした！'],['','みんなから、とくべつな「ほしの バッジ」が とどいた！']],()=>{give('starbadge',1);sfx('fanfare');save()}))}hideHint();for(const q of SUBQ){if(S.sq[q.id]!==1)continue;const r=sqReady(q);S.sqr=S.sqr||{};if(r&&!S.sqr[q.id]){S.sqr[q.id]=1;sfx('pick');toast(`「${q.t}」たっせい！ ${SQGN(q.g)}に ほうこく しよう`)}else if(!r&&S.sqr[q.id])S.sqr[q.id]=0}}
function sqMenu(){sqS();const act=SUBQ.filter(q=>S.sq[q.id]===1),dn=SUBQ.filter(q=>S.sq[q.id]===2).length,av=[...new Set(SUBQ.filter(q=>!S.sq[q.id]&&q.need()&&!sqActive(q.g)).map(q=>q.g))];
 return`<div class="sqm"><span class="lb">たのまれごと　クリア ${dn} / ${SUBQ.length}</span>${act.slice(0,4).map(q=>{const[x,y]=sqProg(q),r=sqReady(q);return`<div class="${r?'ok':''}"><b>${q.t}</b><small>${SQGN(q.g)}：${r?'たっせい！ ほうこく しよう':sqD(q)+'（'+x+'/'+y+'）'}</small></div>`}).join('')||'<div class="em">いま うけている たのまれごとは ないよ</div>'}${av.length?`<small class="av">？ たのみごとが ある人：${av.map(SQGN).join('、')}</small>`:''}</div>`}

/* ===== おつかい ずかん ===== */
const SQGR=[['saru','ウルル'],['g1',null],['b1',null],['kao','石の 顔'],['v','たびの 人']];
function sqZukan(){sqS();const inG=(q,g)=>g==='v'?q.g[0]==='v':q.g===g;
 const tabs=SQGR.filter(([g])=>g!=='g1'||S.comp.g1).filter(([g])=>g!=='b1'||S.comp.b1).filter(([g])=>g!=='saru'||S.flags.saru).filter(([g])=>SUBQ.some(q=>inG(q,g)));
 if(!tabs.some(([g])=>g===sqg))sqg=tabs.length?tabs[0][0]:'saru';
 const nmG=([g,n])=>n||SQGN(g);
 let h=`<div class="tabs z">${tabs.map(t=>{const av=SUBQ.some(q=>inG(q,t[0])&&!S.sq[q.id]&&q.need()&&!sqActive(q.g));return`<button data-a="Msqg_${t[0]}" class="${sqg===t[0]?'on':''} ${av?'dot':''}">${nmG(t)}</button>`}).join('')}</div>`;
 if(!tabs.length)return h+'<p class="pp">まだ だれにも たのまれて いないよ。</p><button class="big w" data-a="Msqz_0">もどる</button>';
 const L=SUBQ.filter(q=>inG(q,sqg)),dn=L.filter(q=>S.sq[q.id]===2).length,all=dn===L.length;
 h+=`<div class="zd"><div class="gr"><b>${nmG(tabs.find(t=>t[0]===sqg))}の たのまれごと　${dn} / ${L.length}</b><span class="st">${gbar(dn,L.length||1,'#ffc83a')} ${all?'<b class="sqall">ぜんぶ クリア！</b>':''}</span><small>${all?'この 人の たのまれごとは これで おしまい！':'あと '+(L.length-dn)+'こ あるよ'}</small></div></div>`;
 h+=mgrid(L,q=>{const st=S.sq[q.id];if(st===2)return`<button class="ok"><b class="n">✓</b><small>${q.t}</small><small class="k">クリア</small></button>`;
  if(st===1)return`<button class="on"><b class="n">いま</b><small>${q.t}</small><small class="k">${sqReady(q)?'ほうこく しよう':sqD(q)}</small></button>`;
  const can=q.need();return`<button class="lk"><small>？？？</small><small class="k">${can?(sqActive(q.g)?'いまの たのまれごとが おわったら':'はなしかけてみよう'):'ぼうけんが すすむと'}</small></button>`},'','sqz',9);
 return h+'<button class="big w" data-a="Msqz_0" style="margin-top:6px">もどる</button>'}

/* ===== かくれんぼ ===== */
const HIDEM=['machi','odori','dome','minato','reitou'];
function hideNext(){const ms=HIDEM.filter(id=>id==='machi'||S.maps&&S.maps[id]).filter(id=>id!==(S.hide.map||''));const id=ms[Math.floor(Math.random()*ms.length)];const D=MAPS[id];
 let sp=null;for(let t=0;t<300&&!sp;t++){const z=D.zones[Math.floor(Math.random()*D.zones.length)];const x=z.x+Math.floor(Math.random()*z.w),y=z.y+Math.floor(Math.random()*z.h);if(x<2||y<2||x>=D.W-2||y>=D.H-2)continue;const c=D.M[y][x];if(BLOCK.includes(c)||'LWbE'.includes(c))continue;if(D.exits.some(e=>Math.abs(e.x-x)<3&&Math.abs(e.y-y)<3))continue;sp=[x,y]}
 if(!sp)sp=[Math.floor(D.W/2),Math.floor(D.H/2)];S.hide.map=id;S.hide.x=sp[0];S.hide.y=sp[1];save()}
function hideOn(){return S&&S.hide&&S.hide.map===CUR&&S.sq&&S.sq.v_kakure===1&&(S.hide.n||0)<3}
function hideFound(){S.hide.n=(S.hide.n||0)+1;sfx('pick');if(S.hide.n>=3){say([['ちびっ子','あ〜あ、また 見つかっちゃった！'],['ちびっ子','町に もどって、ほうこく してね！']],()=>save());S.hide.map=null;return}
 say([['ちびっ子','見つかっちゃった〜！'],['ちびっ子',`つぎは どこに かくれようかな……（${S.hide.n}/3）`]],()=>{hideNext();toast(`ちびっ子は「${MAPS[S.hide.map].n}」に かくれたみたい！`)})}

/* ===== 村の 人の 家 ===== */
const VHS=[[21,12],[28,19],[20,4],[3,19]];
function buildVH(i){S.vh=S.vh||{};S.vh[i]=VHS[i];const d=VDEF[i];d.hx=VHS[i][0]+1-FIRE.x;d.hy=VHS[i][1]+2.4-FIRE.y;villInit.done=0;SHAKE=.3;sfx('build')}
function vhLoad(){if(!S||!S.vh)return;for(const i in S.vh)S.vh[i]=VHS[i];for(const i in S.vh){VDEF[i].hx=S.vh[i][0]+1-FIRE.x;VDEF[i].hy=S.vh[i][1]+2.4-FIRE.y}}
function vhBlock(tx,ty){try{if(MAP===MAPS.machi.M&&S&&S.built&&S.built.ie2&&tx>=HOUSE.x-2&&tx<HOUSE.x&&ty>=HOUSE.y+1&&ty<HOUSE.y+3)return true;if(MAP===MAPS.machi.M&&tx===KAO.x&&ty===KAO.y)return true;if(!S||!S.vh||MAP!==MAPS.machi.M)return false;for(const i in S.vh){const[x,y]=S.vh[i];if(tx>=x&&tx<x+3&&ty>=y&&ty<y+2)return true}}catch(e){}return false}
const VHC=[['#8a6a4a','#c8a070'],['#a84a3a','#e8c898'],['#4a7a3a','#c8b080'],['#5a5a7a','#d0b890']];
function drawVH(g,i,x,y){const[rf,wl]=VHC[i],R=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(x+a,y+b,w,h)};// カプセルハウス
 R('#140c18',3,2,42,33);R('#140c18',0,8,48,26);R(wl,1,9,46,24);R(rf,4,3,40,8);R('rgba(255,255,255,.35)',6,4,34,2);R('rgba(0,0,0,.18)',1,28,46,5);
 R('#140c18',19,17,10,17);R('#5a6480',20,18,8,15);R('#8ad4f8',22,20,4,5);const n=isNight();for(const a of[6,33]){R('#140c18',a,15,9,9);R(n?'#ffd86a':'#bfe8ff',a+1,16,7,7);R('#ffffff',a+2,17,2,2)}
 R('#c8d0dc',40,-6,1,9);R(Math.floor(T*2+i)%2?'#5affd8':'#2a8a78',39,-8,3,2)}

/* ===== おばさんの りょうり屋 ===== */
const RYORI=[['spcurry',6],['bigramen',8],['donut',4]];
function openCook(){const k=cntA('coin');
 panel('りょうり屋さん',`<div class="zd bx"><img class="bxim" src="${iconURL('coin')}" alt=""><div class="gr"><b style="font-size:15px">おばさん「コインと とりかえるわよ！」</b><span class="st">コイン ${k}こ</span></div></div>`+mgrid(RYORI.filter(([id])=>id!=='spcurry'||sqDone('v_nabe')),([id,p])=>`<button data-a="C${id}" ${k>=p?'':'class="no"'}><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n pr">コイン${p}</b>${cntA(id)?`<small class="k">${px('bag')}${cntA(id)}</small>`:''}</button>`)+`<p class="pp sm">${sqDone('v_nabe')?'':'（水路や 池の 荷物が あれば、とくせい カレーも 作れるのに……）'}</p>`,a=>{if(a&&a[0]==='C'){const id=a.slice(1),p=RYORI.find(c=>c[0]===id)[1];if(cntA('coin')<p){sfx('ng');return}takeA('coin',p);give(id,1,1);sfx('piro');toast(nm(id)+'を もらった！');openCook()}})}

/* ===== ゆめの ぬし ===== */
function dreamOn(mp){return S&&S.sq&&S.sq['d_'+mp]===1&&!S.flags['dd_'+mp]}

/* ===== かくれんぼの ヒント（近づくと くすくす 声） ===== */
function hideHint(){if(!hideOn())return;const d=Math.hypot(P.x-(S.hide.x*TS+8),P.y-(S.hide.y*TS+14))/TS;if(d>9)return;const gap=d<3?1.2:d<6?2.2:3.5;if(T-(hideHint.t||-9)<gap)return;hideHint.t=T;sfx('tap');FX.push({k:'num',x:S.hide.x*TS+8+(Math.random()*30-15),y:S.hide.y*TS-6,t:1,v:d<4?'くすくす……':'……ふふっ',good:1})}
/* ===== 大きな 地図に サブクエストの しるし ===== */
function sqMarks(g,ox,oy,s,big){if(!S||!S.sq||!big)return;const pts=[];for(const q of SUBQ){if(S.sq[q.id]!==1||sqReady(q))continue;if(q.loc){const l=q.loc();if(l[2]===CUR)pts.push([l[0],l[1]])}else if(q.ctr&&q.ctr.mk){for(const z of MAPS[CUR].zones)if(z.mobs&&z.mobs[q.ctr.mk])pts.push([z.x+z.w/2,z.y+z.h/2])}}
 if(CUR==='machi'){for(const q of SUBQ)if(S.sq[q.id]===1&&sqReady(q)){const l=sqWhere(q.g);if(l)pts.push(l)}}
 for(const[x,y]of pts){const gx=ox+x*s,gy=oy+y*s;g.fillStyle='#140c18';g.fillRect(gx-11,gy-11,22,22);g.fillStyle=Math.floor(T*3)%2?'#3a8ae8':'#5ab0ff';g.fillRect(gx-10,gy-10,20,20);g.fillStyle='#fff';g.font='bold 16px monospace';g.textAlign='center';g.fillText('★',gx,gy+6);g.textAlign='left'}}
function sqWhere(g){if(g==='kao')return[KAO.x+.5,KAO.y+.5];if(g==='saru')return[SHOPP.x+1,SHOPP.y+1];if(g[0]==='v'){const v=VILLS.find(v=>v.i===+g[1]);return v?[v.x/TS,v.y/TS]:null}return null}
function sqMapTxt(){if(!S||!S.sq)return'';const h=hideOn()||S.hide&&S.sq.v_kakure===1&&S.hide.map?`ちびっ子は「${MAPS[S.hide.map].n}」に いるよ`:'';return h}
/* ===== ふしぎな 石の 顔 ===== */
const KAO={x:8,y:20};
function drawKao(g,x,y){const eye=S&&S.sq&&(S.sq.f_himitsu===1||S.sq.f_himitsu===2);g.fillStyle='rgba(20,20,30,.3)';g.fillRect(x+1,y+13,14,3);g.fillStyle='#140c18';g.fillRect(x+2,y-12,12,26);g.fillStyle='#8a8e9a';g.fillRect(x+3,y-11,10,24);g.fillStyle='#a8acb8';g.fillRect(x+3,y-11,10,3);g.fillRect(x+3,y-11,2,24);g.fillStyle=eye?(Math.floor(T*2)%2?'#ffd83a':'#ff9a3a'):'#5a5e6a';g.fillRect(x+5,y-5,2,2);g.fillRect(x+9,y-5,2,2);g.fillStyle='#5a5e6a';g.fillRect(x+7,y-3,2,5);g.fillRect(x+5,y+4,6,1);g.fillStyle='#6a9a3a';g.fillRect(x+3,y+10,3,3);g.fillRect(x+11,y+11,2,2)}
function talkKao(){if(sqTalk('kao'))return;const rm=sqRemind('kao');say([['石の 顔',rm?rm.replace(/^「[^」]*」/,'')+'……まっておるぞ。':(S.maps&&S.maps.odori)?(sqDone('f_boar')?'……町は にぎやかに なったのう。':'……まだ その 時では ない。'):'…………（ふしぎな 石の 顔だ）']])}

/* ===== 石の 顔の ひみつの たから ===== */
const TRES=[{q:'f_himitsu',map:'machi',x:3,y:14,f:'kaoTre',it:[['oldnecklace',1],['rarechip',2]],n:'ひすいの くびかざり'},{q:'f_himitsu2',map:'odori',x:3,y:36,f:'kaoTre2',it:[['plasmagun',1],['rarechip',2]],n:'プラズマ ガン'},{q:'f_himitsu3',map:'dome',x:5,y:21,f:'kaoTre3',it:[['sunstone',1],['coin',10]],n:'たいようの 石'}];
// 光る 地面は 木の 下に ならないように、まわりが あいている 所へ
for(const t of TRES){const D=MAPS[t.map];if(!D)continue;const M=D.M,fr=(x,y)=>x>1&&y>1&&x<D.W-2&&y<D.H-2&&!BLOCK.includes(M[y][x])&&!'LWbEN'.includes(M[y][x]);const ok=(x,y)=>fr(x,y)&&fr(x,y+1)&&fr(x,y+2)&&(fr(x-1,y)||fr(x+1,y));if(ok(t.x,t.y))continue;let bt=null;for(let r=1;r<14&&!bt;r++)for(let dy=-r;dy<=r&&!bt;dy++)for(let dx=-r;dx<=r&&!bt;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&ok(t.x+dx,t.y+dy))bt=[t.x+dx,t.y+dy];if(bt){t.x=bt[0];t.y=bt[1]}}
const HIMI={x:0,y:0,t:null};const treLoc=q=>{const t=TRES.find(t=>t.q===q);return[t.x+.5,t.y+.5,t.map]};
function himiOn(){const t=S&&S.sq?TRES.find(t=>S.sq[t.q]===1&&!S.flags[t.f]&&t.map===CUR):null;HIMI.t=t||null;if(t){HIMI.x=t.x;HIMI.y=t.y}return !!t}
function digHimi(){if(!himiOn())return;const t=HIMI.t;S.flags[t.f]=1;SHAKE=.3;sfx('build');FX.push({k:'dust',x:HIMI.x*TS+8,y:HIMI.y*TS+10,t:.8});
 say([['たくみ','ここだけ 地面が 光っている……ほってみよう！'],['','ザクッ、ザクッ……カツン！'],['たくみ','古い はこが 出てきた！ 中に……'],['',`「${t.n}」を 見つけた！`]],()=>{for(const[k,n]of t.it)give(k,n,1);sfx('fanfare');questBanner('clear','ひみつの たから！',t.n);save()})}
