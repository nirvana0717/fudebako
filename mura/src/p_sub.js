/* ===== サブクエスト ===== */
// g: たのむ 人（g1=女の子 b1=男の子 saru=キキ v0〜v3=村の 人）
// take: わたす 物 / ctr: かぞえる 数（mk=たおした 数, f=フラグの 数）/ chk: とくべつな じょうけん
const VEND=()=>!!S.flags.vill;
const SUBQ=[
 // ---- ふしぎな 石の 顔（村の 南西）----
 {id:'f_kinomi',g:'kao',t:'石の 顔の しれん1',need:()=>!!(S.maps&&S.maps.harappa),d:'きのみを 4こ もっていこう',take:{kinomi:4},rw:{kirei:3,kusa:3},
  a:['……ゴゴゴ……。','わたしは、むかしから この 村を 見まもる 石。','あたらしい 子よ、しれんを うけて みるか？','まずは、きのみを 4こ もってきなさい。'],b:['よろしい。ほうびを とらせよう。']},
 {id:'f_fish',g:'kao',t:'石の 顔の しれん2',need:()=>sqDone('f_kinomi')&&!!cnt('tsurizao'),d:'つりざおで 魚を 5ひき つろう',ctr:{f:'fc',n:5},rw:{kirei:4,yakizakana:2},
  a:['つぎの しれんじゃ。','魚を 5ひき つって みせよ。'],b:['うむ。海と なかよく なったな。']},
 {id:'f_tree',g:'kao',t:'石の 顔の しれん3',need:()=>sqDone('f_fish')&&!!cnt('ishiono'),d:'木を 5本 切ろう',ctr:{f:'chopN',n:5},rw:{kirei:4,nawa:2},
  a:['石の おのを 手に入れたか。','木を 5本 切って みせよ。'],b:['よい うでじゃ。']},
 {id:'f_rock',g:'kao',t:'石の 顔の しれん4',need:()=>sqDone('f_tree')&&!!cnt('hanmaa'),d:'岩を 5こ わろう',ctr:{f:'rockN',n:5},rw:{kirei:5,togari:2},
  a:['ハンマーを 作ったようじゃな。','岩を 5こ わって みせよ。'],b:['ほう、うでも 上がってきた。']},
 {id:'f_usagi',g:'kao',t:'石の 顔の しれん5',need:()=>sqDone('f_rock'),d:'うさぎを 4ひき たおそう',ctr:{mk:'rab',n:4},rw:{kirei:5,kawa:1},
  a:['かりの しれんじゃ。','うさぎを 4ひき つかまえて みせよ。'],b:['すばやい うごきじゃった。']},
 {id:'f_boar',g:'kao',t:'石の 顔の しれん6',need:()=>sqDone('f_usagi')&&!!S.maps.harappa&&S.q>=QI('イノシシを たおそう'),d:'イノシシを 3びき たおそう',ctr:{mk:'boar',n:3},rw:{kirei:8,oniku:2},
  a:['さいごの しれんじゃ。','原っぱの イノシシを 3びき たおして みせよ。'],b:['みごと！ そなたは もう 一人前じゃ。','この 先も、村を たのんだぞ。']},
 {id:'f_himitsu',g:'kao',t:'石の 顔の ひみつ',need:()=>sqDone('f_boar'),d:'村の 西の 森の 木を 切って、おくの 光る 場所を さがそう',chk:()=>!!S.flags.kaoTre,loc:()=>treLoc('f_himitsu'),rw:{kirei:5},
  a:['……ゴゴゴゴ……！','（石の 顔の 目が、ピカッと 光った！）','そなたに、ひみつを おしえよう。','村の 西の 森の おく……むかしの 人が、たからを うめた 場所が ある。','光る 地面を さがして みよ。'],b:['見つけたか。それは、むかしの 村の 人の たからじゃ。','だいじに するのじゃぞ。']},
 {id:'f_himitsu2',g:'kao',t:'石の 顔の ひみつ2',need:()=>sqDone('f_himitsu')&&zkMob()[0]>=12,d:'原っぱの「うさぎの すみか」の 南西の すみで、光る 場所を さがそう',chk:()=>!!S.flags.kaoTre2,loc:()=>treLoc('f_himitsu2'),rw:{kirei:8},
  a:['……ゴゴゴ……。','そなたは、たくさんの いきものを 見てきたな。','ほうびに、もう 1つ ひみつを おしえよう。','原っぱの、うさぎの すみかの 南西の すみ……そこにも たからが ねむって おる。'],b:['うむ。よく 見つけたな。']},
 {id:'f_himitsu3',g:'kao',t:'石の 顔の ひみつ3',need:()=>sqDone('f_himitsu2')&&zkMob()[0]>=15,d:'ジャングルの「つるの しげみ」の いちばん おくで、光る 場所を さがそう',chk:()=>!!S.flags.kaoTre3,loc:()=>treLoc('f_himitsu3'),rw:{kirei:10},
  a:['……ゴゴゴゴゴ……！','ほとんどの いきものを 知って おるのか！','さいごの ひみつじゃ。','ジャングルの、つるの しげみの いちばん おく……むかしの 人の いちばんの たからが ある。'],b:['それは「たいようの 石」。むかしの 村の まもりがみの 石じゃ。','そなたに こそ ふさわしい。']},
 // ---- 女の子 ----
 {id:'g_ryouri',g:'g1',t:'おなか ぺこぺこ',need:()=>!!S.comp.g1,d:'やき肉 2こ と やき魚 2こ を もっていこう',take:{yakiniku:2,yakizakana:2},rw:{kirei:5,kinomi:3},
  a:['ねえ、たくみ……おなか すいちゃった。','やき肉と やき魚、2こずつ あったら うれしいな！'],b:['わあ、いい におい！ いただきまーす！','おれいに、きれいな石を あげるね。']},
 {id:'g_usagi',g:'g1',t:'うさぎの 毛皮',need:()=>!!S.comp.g1&&S.q>=QI('こまっている サル'),d:'毛皮を 3まい あつめよう',take:{kawa:3},rw:{kirei:6,f_kegawa:1},
  a:['冬に そなえて、毛皮で しきものを 作りたいの。','毛皮を 3まい あつめて くれる？'],b:['ふかふか！ ありがとう！','かべかけの 毛皮を 作ったよ。たくみの 家に どうぞ！']},
 {id:'g_ie2',g:'g1',t:'家を 大きく しよう',need:()=>!!S.comp.g1&&!!S.built.ie&&!!S.boss.jungle,d:'丸太15・かれ草10・つるのなわ4・平たい石1 を もっていこう',take:{maruta:15,kusa:10,nawa:4,taira:1},rw:{kirei:5},
  a:['たくみの 家、家具で いっぱいに なってきたね。','材料を あつめてくれたら、みんなで 家を 大きく してあげる！'],b:['よーし、みんなで 家を 大きく するよ！','……できた！ 中を 見てみて！'],fin:()=>{S.built.ie2=S.day;applyIe();sfx('build');whenFree(()=>say([['たくみ','家が 大きく なった！'],['たくみ','中も ひろく なってる。家具を もっと おけるぞ！']]))}},
 {id:'g_hatake',g:'g1',t:'畑の しゅうかく',need:()=>!!S.comp.g1&&!!S.built.hatake,d:'畑で 作物を 6回 しゅうかく しよう',ctr:{f:'hvN',n:6},rw:{kirei:6,s_nobiru:4,s_awa:4},
  a:['畑って たのしいよね！','たくさん そだてて、6回 しゅうかく してみて！'],b:['すごい！ りっぱな 畑に なったね！','種を たくさん あげる。また 育ててね！']},
 {id:'g_kinomi',g:'g1',t:'森の めぐみ',need:()=>!!S.comp.g1&&sqDone('g_usagi'),d:'きのみ 5こ と のびる 3こ を もっていこう',take:{kinomi:5,nobiru:3},rw:{kirei:6,dokukeshi:2},
  a:['おばあちゃんの くすりを 作ってみたいの。','きのみ 5こと、のびる 3こ が いるんだ。'],b:['これで 作れる！ ……できた！','どくけしよ。ぬま地で 使ってね！']},
 {id:'g_doku',g:'g1',t:'どくガエル たいじ',need:()=>!!S.comp.g1&&!!S.boss.jungle,d:'どくガエルを 6ぴき たおそう',ctr:{mk:'doku',n:6},rw:{kirei:8,dokukeshi:2},
  a:['ぬま地の どくガエル、こわいよね……。','6ぴき たいじ してきて くれる？'],b:['ありがとう！ これで ぬま地も あんしん！']},
 {id:'g_yuki',g:'g1',t:'ユキヒョウ たいじ',need:()=>!!S.comp.g1&&!!S.maps.yama,d:'雪の 山で ユキヒョウを 3びき たおそう',ctr:{mk:'yukihyou',n:3},rw:{kirei:12,f_kegawa:1},
  a:['雪の 山に、すばやい ユキヒョウが いるんだって。','3びき たおしたら、村の みんなも あんしんだね！'],b:['すごい！ ユキヒョウを 3びきも！','おれいに、家に かざる 毛皮を あげる！']},
 // ---- キキ ----
 {id:'s_banana',g:'saru',t:'バナナ だいすき',need:()=>!!S.flags.saru,d:'バナナを 5本 もっていこう',take:{banana:5},rw:{kirei:7},
  a:['キキッ！ バナナ、もっと 食べたい！','5本 もってきて！ おれい するよ！'],b:['キキーッ！ バナナ いっぱい！','きれいな石、あげる！']},
 {id:'s_oumu',g:'saru',t:'うるさい オウム',need:()=>!!S.flags.saru&&sqDone('s_banana'),d:'オウムを 5わ たおそう',ctr:{mk:'oumu',n:5},rw:{kirei:7},
  a:['オウムが ぼくの バナナを とるんだ！','5わ おいはらって！'],b:['しずかに なった！ ありがとう！']},
 {id:'s_hisui',g:'saru',t:'ひすい さがし',need:()=>!!S.flags.saru&&sqDone('s_oumu'),d:'ひすいを 2こ もっていこう（作業台で 石＋石を「ていねいに」わると たまに 出る）',take:{hisui:2},rw:{kirei:12},
  a:['みどりの ぴかぴかの 石、ひすい！','2こ ほしいな。作業台で 石を ていねいに わると 出てくるよ！'],b:['きれい……！ たからものに する！','たくさん おれい するね！']},
 {id:'s_akari',g:'saru',t:'キキの あかり',need:()=>!!S.flags.saru&&!!S.boss.dokutsu2,d:'作業台で「石の ランプ」を 作って、キキに もっていこう',take:{f_lamp:1},rw:{kirei:10,tetsu:2},
  a:['キキッ……くらい どうくつ、こわかったでしょ？','お店も よるは まっくら なの。石の ランプを 作って くれない？'],b:['わあ、あかるい！ ありがとう、たくみ！','おれいに、鉄の 石を あげる。どうぐを 強く できるよ！']},
 {id:'s_ashi',g:'saru',t:'ぬま地の あし',need:()=>!!S.flags.saru&&!!S.boss.jungle&&!!S.maps.numa,d:'ぬま地の あしを 6本 あつめて もっていこう',take:{ashi:6},rw:{kirei:8,f_sudare:1},
  a:['ぬま地に はえてる あし、ほしいな！','6本 あれば、お店の まどに すだれを かけられるの。'],b:['ありがとう！ すずしく なった！','あまった すだれ、たくみの 家にも どうぞ！']},
 {id:'s_kani',g:'saru',t:'小ガニ たいじ',need:()=>!!S.flags.saru&&!!S.boss.umibe,d:'小ガニを 6ぴき たおそう',ctr:{mk:'kogani',n:6},rw:{kirei:9,kai:4},
  a:['小島に 小さい カニが いるって ほんと？','6ぴき たおして、おはなし 聞かせて！'],b:['すごい すごい！ キキも 行きたいな！']},
 {id:'s_kirei',g:'saru',t:'キキの たから',need:()=>!!S.flags.saru&&sqDone('s_hisui')&&!!S.boss.numa,d:'きれいな石を 80こ もって 見せに行こう（わたさなくて いいよ）',chk:()=>cntA('kirei')>=80,prog:()=>[Math.min(80,cntA('kirei')),80],rw:{f_kazari:1,sakuragai:3},
  a:['たくみ、きれいな石 どれくらい もってる？','80こ あつめたら、見せにきて！ ごほうび あげる！'],b:['すごーい！ お金もち だね！','ぼくの たからもの、かざり石を あげる！']},
 // ---- 男の子 ----
 {id:'b_kai',g:'b1',t:'貝がら あつめ',need:()=>!!S.comp.b1,d:'貝がらを 8こ もっていこう',take:{kai:8},rw:{kaizara:1,kirei:10},
  a:['ぼく、貝がらで かざりを 作るのが とくいなんだ！','貝がらを 8こ あつめて くれる？'],b:['ありがとう！ 貝で おさらを 作ったよ！','やいた 食べ物を のせると、もっと おいしく なるよ！']},
 {id:'b_umi',g:'b1',t:'海の 魚',need:()=>!!S.comp.b1,d:'あじ2ひきと さば1ぴきを もっていこう（村の はまべや 小島の つり場で つれるよ）',take:{aji:2,saba:1},rw:{kirei:10},
  a:['ぼくの 村では、海の 魚は ごちそう なんだ。','あじと さば……見てみたいな！'],b:['うわあ、本物の 海の 魚だ！ ありがとう！']},
 {id:'b_maru',g:'b1',t:'石なげの 石',need:()=>!!S.comp.b1&&sqDone('b_kai'),d:'まるい石を 5こ もっていこう（作業台で 石＋石を わると 出るよ）',take:{maru:5},rw:{kirei:12},
  a:['なげやすい、まるい 石が ほしいんだ。','5こ あれば、もっと たくさん なげられるよ！'],b:['いい 石だ！ これで ばっちり！']},
 {id:'b_koumori',g:'b1',t:'コウモリ たいじ',need:()=>!!S.comp.b1&&!!S.boss.dokutsu2,d:'コウモリを 8ぴき たおそう',ctr:{mk:'koumori',n:8},rw:{kirei:8,togari:5},
  a:['どうくつの コウモリ、まだ たくさん いるね。','8ぴき たおして、とおりやすく しよう！'],b:['これで どうくつも こわくない！','おれいに、とがった石を あげる。']},
 {id:'b_ookami',g:'b1',t:'オオカミの むれ',need:()=>!!S.comp.b1&&!!S.boss.yama,d:'オオカミを 5ひき たおそう',ctr:{mk:'ookami',n:5},rw:{kirei:10,kawa:3},
  a:['雪の 山の オオカミ、むれで くるから あぶないよ。','5ひき たいじ しよう！'],b:['たくみ、つよい！ ぼくも がんばったよ！']},
 {id:'b_furusato',g:'b1',t:'ふるさとの あじ',need:()=>!!S.comp.b1&&!!S.boss.yama,d:'やき魚2・まめ3・いも3 を もっていこう（まめと いもは 畑で 育つよ）',take:{yakizakana:2,mame:3,imo:3},rw:{kirei:12,kin:1},
  a:['ぼくの ふるさとでは、魚と まめと いもの りょうりを 食べてたんだ。','なつかしいなあ……もう一度 食べたいな。'],b:['これこれ！ この あじだよ！','ありがとう。これ、島で ひろった 金の 石。たくみに あげる！']},
 {id:'b_hitokage',g:'b1',t:'火山の トカゲ',need:()=>!!S.comp.b1&&!!S.boss.kazan,d:'ひふきトカゲを 6ぴき たおそう',ctr:{mk:'hitokage',n:6},rw:{kirei:12},
  a:['火山の ひふきトカゲが、まだ あばれてる。','6ぴき たおして、火山を しずかに しよう！'],b:['火山が しずかに なってきたね！']},
 // ---- たびの 人 ----
 {id:'v_shou',g:'v4',t:'めずらしい 毛皮',need:()=>!!S.boss.jungle,d:'毛皮を 5まい もっていこう',take:{kawa:5},rw:{hisui:1,s_imo:2},
  a:['毛皮は、山の 村で とても よろこばれるんだ。','5まい あつめて くれたら、めずらしい たねいもと とりかえよう！'],b:['いい 毛皮だ！ やくそくの たねいもだよ。','畑に 植えてごらん。大きな いもが できるよ！']},
 {id:'v_tsuri',g:'v5',t:'大きな たい',need:()=>!!S.boss.umibe,d:'めずらしい たいを 1ぴき もっていこう（小島の つり場だと よく つれる）',take:{tai:1},rw:{kirei:10,s_mame:2},
  a:['たいは めったに つれない 魚なんだ。','1ぴき つれたら、おじさんの とっておきを あげよう！'],b:['りっぱな たいだ！ きみは つりの 名人だな！','これは まめの 種。畑で 育ててみな。']},
 {id:'v_hotaru',g:'v6',t:'光る 虫',need:()=>!!S.boss.yama,d:'ホタルを 3びき もっていこう（夜の 草むらに いるよ）',take:{hotaru:3},rw:{kirei:12,f_hotaru:1},
  a:['夜の 村や 原っぱで、ホタルが 光って いるのを 見たかい？','3びき つかまえて、見せておくれ。なつかしくてねえ。'],b:['ああ、きれいだねえ……。ありがとうよ。','ホタルの ランプを 作ったから、家に かざっておくれ。']},
 // ---- 村の 人（エンディングの あと）----
 {id:'v_ie0',g:'v0',t:'ちょうろうの 家',need:VEND,d:'丸太8・石6・つるのなわ3 を もっていこう',take:{maruta:8,ishi:6,nawa:3},rw:{kirei:10},house:0,
  a:['わしも、この 村に 家が ほしいのう。','丸太10本、石8こ、なわ4本 あれば、たてられるんじゃが……。'],b:['おお、りっぱな 家じゃ！ ありがとう！']},
 {id:'v_ie1',g:'v1',t:'おばさんの 家',need:()=>VEND()&&sqDone('v_ie0'),d:'丸太8・かれ草8・つるのなわ3 を もっていこう',take:{maruta:8,kusa:8,nawa:3},rw:{kirei:8},house:1,
  a:['家が できたら、りょうり屋さんを ひらきたいの！','丸太10本、かれ草10たば、なわ4本 おねがい！'],b:['すてき！ さっそく りょうり屋さんを ひらくわ！','いつでも 食べに きてね！']},
 {id:'v_ie2',g:'v2',t:'ちびっ子の 家',need:()=>VEND()&&sqDone('v_ie1'),d:'丸太6・毛皮3・つるのなわ2 を もっていこう',take:{maruta:6,kawa:3,nawa:2},rw:{kirei:8},house:2,
  a:['ぼくの ひみつきち、作りたい！','丸太8本と、毛皮3まいと、なわ3本 ちょうだい！'],b:['やったー！ ひみつきちだ！']},
 {id:'v_ie3',g:'v3',t:'おにいさんの 家',need:()=>VEND()&&sqDone('v_ie2'),d:'丸太8・石8・つるのなわ3 を もっていこう',take:{maruta:8,ishi:8,nawa:3},rw:{kirei:10},house:3,
  a:['自分の 家を、自分で たてたいんだ。','丸太12本、石10こ、なわ5本、いっしょに あつめて くれる？'],b:['かんせいだ！ ありがとう！']},
 {id:'v_kakure',g:'v2',t:'かくれんぼ',need:()=>VEND()&&sqDone('v_ie2'),d:()=>S.hide&&S.hide.map?`ちびっ子は「${MAPS[S.hide.map].n}」に かくれているよ（${S.hide.n||0}/3）`:'ちびっ子を 3回 見つけよう',chk:()=>(S.hide&&S.hide.n||0)>=3,prog:()=>[S.hide&&S.hide.n||0,3],rw:{kirei:12,sakuragai:2},
  start:()=>{S.hide={n:0};hideNext()},
  a:['ねえ、かくれんぼ しよう！','ぼくが かくれるから、3回 見つけてね！ どこかの ばしょに かくれるよ！'],b:['また 見つかった〜！ たくみ、すごいね！','たのしかった！ これ あげる！']},
 {id:'v_ki',g:'v3',t:'木こり しゅぎょう',need:()=>VEND()&&sqDone('v_ie3'),d:'木を 20本 切ろう',ctr:{f:'chopN',n:20},rw:{kirei:10,maruta:5},
  a:['うでを きたえるなら、木こりが いちばん！','木を 20本 切って みよう！'],b:['うでが ふとく なったんじゃない？']},
 {id:'v_iwa',g:'v3',t:'岩わり しゅぎょう',need:()=>VEND()&&sqDone('v_ki'),d:'岩を 12こ わろう',ctr:{f:'rockN',n:12},rw:{kirei:12,hisui:1},
  a:['つぎは 岩わりだ！','岩を 12こ わって みよう！'],b:['すごい 力だ！ もう まけたよ！']},
 {id:'v_nabe',g:'v1',t:'なべの ざいりょう',need:()=>VEND()&&sqDone('v_ie1'),d:'原っぱの 小川で やまめ、ぬま地の 池で こいと なまずを つってこよう',take:{yamame:1,koi:1,namazu:1},rw:{kirei:8,sakananabe:2},
  a:['川や 池の 魚で、なべりょうりを 作りたいの。','やまめ、こい、なまず を 1ぴきずつ おねがい！'],b:['おいしい なべが できたわ！ おすそわけ！','りょうり屋さんにも、なべを ならべるわね！']},
 {id:'d_harappa',g:'v0',t:'ぬしの ゆめ（イノシシ）',need:()=>VEND()&&sqDone('v_ie0'),d:'原っぱの おくで ゆめの きょだいイノシシを たおそう',chk:()=>!!S.flags.dd_harappa,loc:()=>[16.5,3.6,'harappa'],rw:{kirei:10},star:1,
  a:['ゆうべ、ふしぎな ゆめを 見たんじゃ……。','原っぱで、もっと 大きな イノシシが あばれる ゆめじゃ。','たしかめて きておくれ。たおせたら、たくみの ぶきを きたえてやろう。'],b:['おお、しずめたか！ やくそくどおり、ぶきを きたえてやろう。']},
 {id:'d_jungle',g:'saru',t:'ぬしの ゆめ（ワニ）',need:()=>VEND()&&sqDone('d_harappa'),d:'ジャングルの 池で ゆめの きょだいワニを たおそう',chk:()=>!!S.flags.dd_jungle,loc:()=>[14.5,3.8,'jungle'],rw:{kirei:12},star:1,
  a:['キキッ……こわい ゆめを 見たの。','ジャングルの 池で、大きな ワニが 口を あけてたんだ。','たしかめて きて！ たおせたら、ぶきを ぴかぴかに みがいて あげる！'],b:['キキーッ！ さすが たくみ！','ぶきを みがいて おいたよ！']},
 {id:'d_numa',g:'v4',t:'ぬしの ゆめ（ガマ）',need:()=>VEND()&&sqDone('d_jungle'),d:'ぬま地の おくで ゆめの きょだいガマを たおそう',chk:()=>!!S.flags.dd_numa,loc:()=>[4.5,15.8,'numa'],rw:{kirei:12},star:1,
  a:['やあ、たくみ。たびの とちゅうで ふしぎな ゆめを 見てね。','ぬま地で、大きな ガマが ゲロゲロ ないていたんだ。','しずめて くれたら、とっておきの とぎ石で ぶきを といで あげよう。'],b:['ゆめの ガマも たおしたのかい！','やくそくどおり、ぶきを といで おいたよ。']},
 {id:'d_umibe',g:'v5',t:'ぬしの ゆめ（カニ）',need:()=>VEND()&&sqDone('d_numa'),d:'小島の「カニの すみか」で ゆめの きょだいカニを たおそう',chk:()=>!!S.flags.dd_umibe,loc:()=>[14,6.5,'umibe'],rw:{kirei:20},star:1,
  a:['ゆうべ、つりを している ゆめを 見たんだ……。','小島で、もっと 大きな カニが あばれていてな。','ゆめが ほんとうに ならないよう、たしかめて きてくれ。'],b:['ゆめの カニを たおしたのか！ さすがだ！']},
 {id:'d_dokutsu2',g:'v3',t:'ぬしの ゆめ（コウモリ）',need:()=>VEND()&&sqDone('d_umibe'),d:'どうくつの おくで ゆめの 大コウモリを たおそう',chk:()=>!!S.flags.dd_dokutsu2,loc:()=>[24.5,5.5,'dokutsu2'],rw:{kirei:15,tsubasa:1},star:1,
  a:['なあ、たくみ。へんな ゆめを 見たんだ。','くらい どうくつで、大きな コウモリが さけんでいた。','力しごとは とくいだけど、コウモリは にがてで……たのむ！'],b:['すごいな、たくみ！ ゆめの ぬしも かなわないや。']},
 {id:'d_yama',g:'v6',t:'ぬしの ゆめ（マンモス）',need:()=>VEND()&&sqDone('d_dokutsu2'),d:'雪の 山で ゆめの マンモスを たおそう',chk:()=>!!S.flags.dd_yama,loc:()=>[15,5,'yama'],rw:{kirei:18,mkiba:1},star:1,
  a:['雪の 山の ゆめを 見たよ……。','マンモスが、もっと あらあらしく なっていた……。','たしかめて きておくれ。'],b:['ふう、これで ゆっくり ねむれるよ。ありがとうね。']},
 {id:'d_kazan',g:'v0',t:'ぬしの ゆめ（トカゲ）',need:()=>VEND()&&sqDone('d_yama'),d:'火山の 火口で ゆめの ほのおトカゲを たおそう',chk:()=>!!S.flags.dd_kazan,loc:()=>[15,5,'kazan'],rw:{kirei:25,honoo:1},star:1,
  a:['さいごの ゆめじゃ……。','火口で、ほのおトカゲが まっ赤に もえておった。','これを しずめれば、もう ゆめは 見ないはずじゃ。'],b:['ありがとう、たくみ。きみは この 村の えいゆうじゃ！']},
 {id:'v_zukan',g:'v0',t:'いきもの ずかん',need:()=>VEND()&&sqDone('d_kazan'),d:()=>{const[a,b]=zkMob();return `ぜんぶの いきものを たおして ずかんに のせよう（${a}/${b}）`},chk:()=>{const[a,b]=zkMob();return a>=b},prog:zkMob,rw:{kirei:30},
  a:['わしの わかい ころの ゆめはな……','この あたりの いきもの ぜんぶを 見ることじゃった。','たくみ、ずかんを ぜんぶ うめて みせておくれ。'],b:['ぜんぶ そろったか！ すばらしい！','この 村 いちばんの ものしりじゃな！']},
];
const SQGN=g=>g==='kao'?'石の 顔':g==='g1'?(S.comp.g1?S.comp.g1.name:'女の子'):g==='b1'?(S.comp.b1?S.comp.b1.name:'男の子'):g==='saru'?'キキ':VDEF[+g[1]].n;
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
  const sw=a.star?starUp():null;say(a.b.map(t=>[n,t]).concat([['','ごほうび：'+Object.entries(a.rw).map(([k,v])=>nm(k)+'×'+v).join('、')+(sw?'、'+sw:'')]]),()=>{if(a.house!=null)buildVH(a.house);questBanner('clear','サブクエスト クリア！',a.t);sfx('qclear');save()});for(const[k,v]of Object.entries(a.rw))give(k,v,1);save();return true}
 const q=sqAvail(g);
 if(q){S.sq[q.id]=1;if(q.ctr)S.sqb[q.id]=sqCtr(q);if(q.start)q.start();
  say(q.a.map(t=>[n,t]).concat([['','やること：'+sqD(q)]]),()=>{questBanner('new','サブクエスト',q.t);sfx('qnew');save();if(sqReady(q))whenFree(()=>{say([[n,'……おや？ もう できてるぞ！']],()=>sqTalk(g))})});return true}
 return false}
function starUp(){S.good=S.good||{};for(const id of[S.w,S.arm,S.acc])if(id&&IT[id]&&!S.good[id]){const n0=nm(id);S.good[id]=1;return n0+'が ★に なった！'}if((S.str||0)<29){S.str=(S.str||0)+1;S.hx=0;S.hpMax+=2;S.hp=S.hpMax;return 'レベルが 1つ 上がった！ おなかも いっぱい！'}give('kirei',10,1);return 'きれいな石 ×10 も もらった！'}
function sqRemind(g){const a=sqActive(g);if(!a)return null;const[x,y]=sqProg(a);return`「${a.t}」${sqD(a)}（${x}/${y}）`}
// たっせいの おしらせ
function sqTick(){if(!S||!S.sq)return;if(!S.flags.sqAll&&SUBQ.every(q=>S.sq[q.id]===2)&&!talking()&&!sqTick.on){sqTick.on=1;whenFree(()=>{sqTick.on=0;if(S.flags.sqAll)return;S.flags.sqAll=1;say([['','サブクエストを ぜんぶ クリアした！'],['','みんなから、とくべつな「ほしの かざり」が とどいた！']],()=>{sfx('fanfare');save()});give('hoshikazari',1,1);save()})}hideHint();for(const q of SUBQ){if(S.sq[q.id]!==1)continue;const r=sqReady(q);S.sqr=S.sqr||{};if(r&&!S.sqr[q.id]){S.sqr[q.id]=1;sfx('pick');toast(`「${q.t}」たっせい！ ${SQGN(q.g)}に ほうこく しよう`)}else if(!r&&S.sqr[q.id])S.sqr[q.id]=0}}
function sqMenu(){sqS();const act=SUBQ.filter(q=>S.sq[q.id]===1),dn=SUBQ.filter(q=>S.sq[q.id]===2).length,av=[...new Set(SUBQ.filter(q=>!S.sq[q.id]&&q.need()&&!sqActive(q.g)).map(q=>q.g))];
 return`<div class="sqm"><span class="lb">サブクエスト　クリア ${dn} / ${SUBQ.length}</span>${act.slice(0,4).map(q=>{const[x,y]=sqProg(q),r=sqReady(q);return`<div class="${r?'ok':''}"><b>${q.t}</b><small>${SQGN(q.g)}：${r?'たっせい！ ほうこく しよう':sqD(q)+'（'+x+'/'+y+'）'}</small></div>`}).join('')||'<div class="em">いま うけている サブクエストは ないよ</div>'}${av.length?`<small class="av">？ たのみごとが ある人：${av.map(SQGN).join('、')}</small>`:''}</div>`}

/* ===== おつかい ずかん ===== */
const SQGR=[['saru','キキ'],['g1',null],['b1',null],['kao','石の 顔'],['v','たびの 人']];
function sqZukan(){sqS();const inG=(q,g)=>g==='v'?q.g[0]==='v':q.g===g;
 const tabs=SQGR.filter(([g])=>g!=='g1'||S.comp.g1).filter(([g])=>g!=='b1'||S.comp.b1).filter(([g])=>g!=='saru'||S.flags.saru).filter(([g])=>SUBQ.some(q=>inG(q,g)));
 if(!tabs.some(([g])=>g===sqg))sqg=tabs.length?tabs[0][0]:'saru';
 const nmG=([g,n])=>n||SQGN(g);
 let h=`<div class="tabs z">${tabs.map(t=>{const av=SUBQ.some(q=>inG(q,t[0])&&!S.sq[q.id]&&q.need()&&!sqActive(q.g));return`<button data-a="Msqg_${t[0]}" class="${sqg===t[0]?'on':''} ${av?'dot':''}">${nmG(t)}</button>`}).join('')}</div>`;
 if(!tabs.length)return h+'<p class="pp">まだ おつかいを たのまれて いないよ。</p><button class="big w" data-a="Msqz_0">もどる</button>';
 const L=SUBQ.filter(q=>inG(q,sqg)),dn=L.filter(q=>S.sq[q.id]===2).length,all=dn===L.length;
 h+=`<div class="zd"><div class="gr"><b>${nmG(tabs.find(t=>t[0]===sqg))}の おつかい　${dn} / ${L.length}</b><span class="st">${gbar(dn,L.length||1,'#ffc83a')} ${all?'<b class="sqall">ぜんぶ クリア！</b>':''}</span><small>${all?'この 人の おつかいは これで おしまい！':'あと '+(L.length-dn)+'こ あるよ'}</small></div></div>`;
 h+=mgrid(L,q=>{const st=S.sq[q.id];if(st===2)return`<button class="ok"><b class="n">✓</b><small>${q.t}</small><small class="k">クリア</small></button>`;
  if(st===1)return`<button class="on"><b class="n">いま</b><small>${q.t}</small><small class="k">${sqReady(q)?'ほうこく しよう':sqD(q)}</small></button>`;
  const can=q.need();return`<button class="lk"><small>？？？</small><small class="k">${can?(sqActive(q.g)?'いまの おつかいが おわったら':'はなしかけてみよう'):'ぼうけんが すすむと'}</small></button>`},'','sqz',9);
 return h+'<button class="big w" data-a="Msqz_0" style="margin-top:6px">もどる</button>'}

/* ===== かくれんぼ ===== */
const HIDEM=['mura','harappa','jungle','umibe','yama'];
function hideNext(){const ms=HIDEM.filter(id=>id==='mura'||S.maps&&S.maps[id]).filter(id=>id!==(S.hide.map||''));const id=ms[Math.floor(Math.random()*ms.length)];const D=MAPS[id];
 let sp=null;for(let t=0;t<300&&!sp;t++){const z=D.zones[Math.floor(Math.random()*D.zones.length)];const x=z.x+Math.floor(Math.random()*z.w),y=z.y+Math.floor(Math.random()*z.h);if(x<2||y<2||x>=D.W-2||y>=D.H-2)continue;const c=D.M[y][x];if(BLOCK.includes(c)||'LWbE'.includes(c))continue;if(D.exits.some(e=>Math.abs(e.x-x)<3&&Math.abs(e.y-y)<3))continue;sp=[x,y]}
 if(!sp)sp=[Math.floor(D.W/2),Math.floor(D.H/2)];S.hide.map=id;S.hide.x=sp[0];S.hide.y=sp[1];save()}
function hideOn(){return S&&S.hide&&S.hide.map===CUR&&S.sq&&S.sq.v_kakure===1&&(S.hide.n||0)<3}
function hideFound(){S.hide.n=(S.hide.n||0)+1;sfx('pick');if(S.hide.n>=3){say([['ちびっ子','あ〜あ、また 見つかっちゃった！'],['ちびっ子','村に もどって、ほうこく してね！']],()=>save());S.hide.map=null;return}
 say([['ちびっ子','見つかっちゃった〜！'],['ちびっ子',`つぎは どこに かくれようかな……（${S.hide.n}/3）`]],()=>{hideNext();toast(`ちびっ子は「${MAPS[S.hide.map].n}」に かくれたみたい！`)})}

/* ===== 村の 人の 家 ===== */
const VHS=[[21,12],[28,19],[20,4],[3,19]];
function buildVH(i){S.vh=S.vh||{};S.vh[i]=VHS[i];const d=VDEF[i];d.hx=VHS[i][0]+1-FIRE.x;d.hy=VHS[i][1]+2.4-FIRE.y;villInit.done=0;SHAKE=.3;sfx('build')}
const VDH0=VDEF.map(d=>[d.hx,d.hy]);function vhLoad(){VDEF.forEach((d,i)=>{d.hx=VDH0[i][0];d.hy=VDH0[i][1]});if(!S||!S.vh)return;for(const i in S.vh)S.vh[i]=VHS[i];for(const i in S.vh){VDEF[i].hx=S.vh[i][0]+1-FIRE.x;VDEF[i].hy=S.vh[i][1]+2.4-FIRE.y}}
function vhBlock(tx,ty){try{if(MAP===MAPS.mura.M&&S&&S.built&&S.built.ie2&&tx>=HOUSE.x-2&&tx<HOUSE.x&&ty>=HOUSE.y+1&&ty<HOUSE.y+3)return true;if(MAP===MAPS.mura.M&&tx===KAO.x&&ty===KAO.y)return true;if(!S||!S.vh||MAP!==MAPS.mura.M)return false;for(const i in S.vh){const[x,y]=S.vh[i];if(tx>=x&&tx<x+3&&ty>=y&&ty<y+2)return true}}catch(e){}return false}
const VHC=[['#8a6a4a','#c8a070'],['#a84a3a','#e8c898'],['#4a7a3a','#c8b080'],['#5a5a7a','#d0b890']];
function drawVH(g,i,x,y){const[rf,wl]=VHC[i];g.fillStyle='#140c18';g.fillRect(x+1,y+8,46,26);g.fillStyle=wl;g.fillRect(x+3,y+10,42,22);g.fillStyle='#8a6a42';for(let k=0;k<4;k++)g.fillRect(x+3,y+14+k*5,42,1);
 g.fillStyle='#140c18';for(let k=0;k<12;k++)g.fillRect(x+k*2-1,y+10-k,50-k*4+2,2);g.fillStyle=rf;for(let k=0;k<11;k++)g.fillRect(x+k*2+1,y+9-k,46-k*4,1);g.fillStyle='rgba(255,255,255,.2)';for(let k=0;k<11;k+=3)g.fillRect(x+k*2+2,y+9-k,46-k*4-2,1);
 g.fillStyle='#3a2010';g.fillRect(x+20,y+20,8,12);g.fillStyle='#ffd870';g.fillRect(x+8,y+16,6,5);g.fillRect(x+34,y+16,6,5);g.fillStyle='#140c18';g.fillRect(x+10,y+16,1,5);g.fillRect(x+36,y+16,1,5)}

/* ===== おばさんの りょうり屋 ===== */
const RYORI=[['sakananabe',6],['nikunabe',8],['kuridango',4]];
function openCook(){const k=cntA('kirei');
 panel('りょうり屋さん',`<div class="zd bx"><img class="bxim" src="${iconURL('kirei')}" alt=""><div class="gr"><b style="font-size:15px">おばさん「きれいな石と とりかえるわよ！」</b><span class="st">きれいな石 ${k}こ</span></div></div>`+mgrid(RYORI.filter(([id])=>id!=='sakananabe'||sqDone('v_nabe')),([id,p])=>`<button data-a="C${id}" ${k>=p?'':'class="no"'}><img src="${iconURL(id)}" alt=""><small>${nm(id)}</small><b class="n pr">石${p}</b>${cntA(id)?`<small class="k">${px('bag')}${cntA(id)}</small>`:''}</button>`)+`<p class="pp sm">${sqDone('v_nabe')?'':'（川の 魚が あれば、なべも 作れるのに……）'}</p>`,a=>{if(a&&a[0]==='C'){const id=a.slice(1),p=RYORI.find(c=>c[0]===id)[1];if(cntA('kirei')<p){sfx('ng');return}takeA('kirei',p);give(id,1,1);sfx('piro');toast(nm(id)+'を もらった！');openCook()}})}

/* ===== ゆめの ぬし ===== */
function dreamOn(mp){return S&&S.sq&&S.sq['d_'+mp]===1&&!S.flags['dd_'+mp]}

/* ===== かくれんぼの ヒント（近づくと くすくす 声） ===== */
function hideHint(){if(!hideOn())return;const d=Math.hypot(P.x-(S.hide.x*TS+8),P.y-(S.hide.y*TS+14))/TS;if(d>9)return;const gap=d<3?1.2:d<6?2.2:3.5;if(T-(hideHint.t||-9)<gap)return;hideHint.t=T;sfx('tap');FX.push({k:'num',x:S.hide.x*TS+8+(Math.random()*30-15),y:S.hide.y*TS-6,t:1,v:d<4?'くすくす……':'……ふふっ',good:1})}
/* ===== 大きな 地図に サブクエストの しるし ===== */
function sqMarks(g,ox,oy,s,big){if(!S||!S.sq||!big)return;const pts=[];for(const q of SUBQ){if(S.sq[q.id]!==1||sqReady(q))continue;if(q.loc){const l=q.loc();if(l[2]===CUR)pts.push([l[0],l[1]])}else if(q.ctr&&q.ctr.mk){for(const z of MAPS[CUR].zones)if(z.mobs&&z.mobs[q.ctr.mk])pts.push([z.x+z.w/2,z.y+z.h/2])}}
 if(CUR==='mura'){for(const q of SUBQ)if(S.sq[q.id]===1&&sqReady(q)){const l=sqWhere(q.g);if(l)pts.push(l)}}
 for(const[x,y]of pts){const gx=ox+x*s,gy=oy+y*s;g.fillStyle='#140c18';g.fillRect(gx-11,gy-11,22,22);g.fillStyle=Math.floor(T*3)%2?'#3a8ae8':'#5ab0ff';g.fillRect(gx-10,gy-10,20,20);g.fillStyle='#fff';g.font='bold 16px monospace';g.textAlign='center';g.fillText('★',gx,gy+6);g.textAlign='left'}}
function sqWhere(g){if(g==='kao')return[KAO.x+.5,KAO.y+.5];if(g==='saru')return[SHOPP.x+1,SHOPP.y+1];if(g[0]==='v'){const v=VILLS.find(v=>v.i===+g[1]);return v?[v.x/TS,v.y/TS]:null}return null}
function sqMapTxt(){if(!S||!S.sq)return'';const h=hideOn()||S.hide&&S.sq.v_kakure===1&&S.hide.map?`ちびっ子は「${MAPS[S.hide.map].n}」に いるよ`:'';return h}
/* ===== ふしぎな 石の 顔 ===== */
const KAO={x:8,y:20};
function drawKao(g,x,y){const eye=S&&S.sq&&(S.sq.f_himitsu===1||S.sq.f_himitsu===2);g.fillStyle='rgba(20,20,30,.3)';g.fillRect(x+1,y+13,14,3);g.fillStyle='#140c18';g.fillRect(x+2,y-12,12,26);g.fillStyle='#8a8e9a';g.fillRect(x+3,y-11,10,24);g.fillStyle='#a8acb8';g.fillRect(x+3,y-11,10,3);g.fillRect(x+3,y-11,2,24);g.fillStyle=eye?(Math.floor(T*2)%2?'#ffd83a':'#ff9a3a'):'#5a5e6a';g.fillRect(x+5,y-5,2,2);g.fillRect(x+9,y-5,2,2);g.fillStyle='#5a5e6a';g.fillRect(x+7,y-3,2,5);g.fillRect(x+5,y+4,6,1);g.fillStyle='#6a9a3a';g.fillRect(x+3,y+10,3,3);g.fillRect(x+11,y+11,2,2)}
function talkKao(){if(sqTalk('kao'))return;const rm=sqRemind('kao');say([['石の 顔',rm?rm.replace(/^「[^」]*」/,'')+'……まっておるぞ。':(S.maps&&S.maps.harappa)?(sqDone('f_boar')?'……村は にぎやかに なったのう。':'……まだ その 時では ない。'):'…………（ふしぎな 石の 顔だ）']])}

/* ===== 石の 顔の ひみつの たから ===== */
const TRES=[{q:'f_himitsu',map:'mura',x:3,y:14,f:'kaoTre',it:[['hisuikubi',1],['hisui',2]],n:'ひすいの くびかざり'},{q:'f_himitsu2',map:'harappa',x:3,y:36,f:'kaoTre2',it:[['hisuiyari',1],['hisui',2]],n:'ひすいの やり'},{q:'f_himitsu3',map:'jungle',x:5,y:21,f:'kaoTre3',it:[['taiyouishi',1],['kirei',10]],n:'たいようの 石'}];
// 光る 地面は 木の 下に ならないように、まわりが あいている 所へ
for(const t of TRES){const D=MAPS[t.map];if(!D)continue;const M=D.M,fr=(x,y)=>x>1&&y>1&&x<D.W-2&&y<D.H-2&&!BLOCK.includes(M[y][x])&&!'LWbEN'.includes(M[y][x]);const ok=(x,y)=>fr(x,y)&&fr(x,y+1)&&fr(x,y+2)&&(fr(x-1,y)||fr(x+1,y));if(ok(t.x,t.y))continue;let bt=null;for(let r=1;r<14&&!bt;r++)for(let dy=-r;dy<=r&&!bt;dy++)for(let dx=-r;dx<=r&&!bt;dx++)if(Math.max(Math.abs(dx),Math.abs(dy))===r&&ok(t.x+dx,t.y+dy))bt=[t.x+dx,t.y+dy];if(bt){t.x=bt[0];t.y=bt[1]}}
const HIMI={x:0,y:0,t:null};const treLoc=q=>{const t=TRES.find(t=>t.q===q);return[t.x+.5,t.y+.5,t.map]};
function himiOn(){const t=S&&S.sq?TRES.find(t=>S.sq[t.q]===1&&!S.flags[t.f]&&t.map===CUR):null;HIMI.t=t||null;if(t){HIMI.x=t.x;HIMI.y=t.y}return !!t}
function digHimi(){if(!himiOn())return;const t=HIMI.t;S.flags[t.f]=1;SHAKE=.3;sfx('build');FX.push({k:'dust',x:HIMI.x*TS+8,y:HIMI.y*TS+10,t:.8});
 say([['たくみ','ここだけ 地面が 光っている……ほってみよう！'],['','ザクッ、ザクッ……カツン！'],['たくみ','古い 土の つぼが 出てきた！ 中に……'],['',`「${t.n}」を 見つけた！`]],()=>{sfx('fanfare');questBanner('clear','ひみつの たから！',t.n);save()});for(const[k,n]of t.it)give(k,n,1);save()}
