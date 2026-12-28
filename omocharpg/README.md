# おもちゃの兵隊RPG

1.8（公開ページも 1.8。自分だけの ページと、main の `heitai-rpg/`＝公開ページ。公開は `dist` を そのまま 写す）。5つの 国と エンディングまで。隊長 1人から はじまり、出会うたびに 行列が のびて 27人に なる。0.2の きろく（v:2）は そのまま つづく。きろくの 鍵は `omocha-rpg-trial1`。

- `nakama.js` 仲間25人・しんか・おしゃべり、`mono.js` 武器・防具・道具・ガチャと 強さの 計算、`teki.js` てきと だんかい t（1〜30。hp は 秒、atk は 元気の 割合で 決める）、`chizu.js` 地図（1ます＝2×2）・人・宝箱・お話、`kata2.js` 武器などの 形、`kata3.js` おにわ・本だな・やねうらの 物と ボスの 形、`tatakai.js` 戦いの 計算、`sekai.js` 立体の 世界と カメラ、`kata.js` 物の 形、`gamen.js` 字とボタンの 部品、`ui.js` 画面ごとの 絵、`main.js` 流れ、`hajime.js` 指と 立ち上げ。
- 戦い（1.4）：仲間は 4つの 組（`nakama.js` の `KM`・`KUMI`）。人数で 組の 力が 上がる（`kf`）。てきの うごき `ug`（空へ＝ねらい、かたまる＝とつげき、のろのろ＝おうえん、大わざ＝まもり）に 合う 号令で「ぴったり！」。合体わざは `GATT`（1・5・10・20人で 形が かわる。形は `main.js` の `gatPose`）。
- 指（1.5）：近くに だれも いない 所の タップで「隊の ノート」が 開く。`noM` の 時まで（歩いた すぐ・2本指の すぐ・話や 戦いの すぐ あと）は 開かない。呼ぶ 組は `uiAn` が 真ん中に 大きく 出して、上の 帯に うつす。
- ガチャ（1.8）：`gaP`（今 出る 物。PMAX の 物は 出ない）、`gaN`（あと なんこ）、`gaTo`（しゅるいが なくなった 時の となり）、`gaOne`（1こ きめる）。`draw(n)` は 先に ぜんぶ きめて save、`gaStep`／`gaSkip` は 見せる だけ。9回 つづけて ノーマルなら つぎは レアいじょうなので、10連には かならず 1つ 入る。のこりが 10より 少ない 時は のこりの 数と ねだん。
- うる（1.7）：お店の「うる」。ねだんは `sellV`（買う 時の 半分より 高く しない。お店に ない 物は 強さから）。`OMOK`（はじめの ばちと たて、金の ばち、お月さまの たて、メダル）と key、そうび中は 売れない。まとめて えらぶ `yowaL` は、ふしぎな 力つきと 今 お店で 買えない 物を のこす。ずかんは `S.ki`（手に した 物）を 見る。前の きろくは 読む 時に 持ち物から 作る。
- 音の 道（1.7）：曲 `bus→dk→mv`、効果音 `sb→sv→おさえ`、勝ち負けの ファンファーレ `jb→sv`。`SETR` が 効果音ごとの ばいりつ、`SEDK` が 曲を 下げる 秒。せっていは `S.vm`／`S.vs`（0〜5、3が ふつう）。本人の 耳で「BGMに対して効果音が小さい」が もと。
- 出会いの 音（1.7）：`SE.deai`（0 ふつう、1 先手、-1 うしろから、2 ボス）。戦いの 曲は 音が 終わってから（`DEAI` 秒）。
- 音（1.6）：呼ぶ 組の お知らせは `SE.an`（とつげき＝太鼓、まもり＝ラッパ、ねらい＝笛、おうえん＝鈴と タンバリン）。本人の 案。のばす 音は 使わない。
- 勝ち負けの 音（1.6）：`playEnd(k)`（1 勝ち、2 ボスに 勝ち、0 負け）。`fanf`／`pusun` の あと、結果の 曲 `kachi`／`mata`。曲として 鳴らすので、とじると いっしょに 止まる。レベルアップの 音の 間は `kaHold` で 曲を まつ。`SE.win` は 仲間入りなどに 使うので 変えない。
- 字や ボタンは ぜんぶ canvas 2D。だから ブラウザなしで 本物と 同じ 画面を 絵に できる（`tools/h.js`：Node＋gl＋@napi-rs/canvas）。
- 確かめ：`xvfb-run -a node tools/toshi.js mid|good|bad 絵の先`（さいしょから 自分で 遊ぶ。NOGACHA=1、NOSHOP=1、KUNI=2 など）、`tools/ijiwaru.js たね`（でたらめに さわる）、`tools/yubi.js`（指の 確かめ）、`tools/mayou.js`（どの 場所からも もどれるか、とじこめ さがし）。
- 出す：`python tools/ji.py フォントの所 出す先 使う字の ファイル…` → `python tools/pub.py dist フォントの所`。

## 構想の 絵の 道具

`gazou/` は 構想を 見せる ための 絵を 作る 道具。

- 形は `lib/`（`heitai/` 1.4 の `models.js`・`forms.js`・`heitai.js`・`data.js` の 写し）。three.js は `../heitai/three.min.js`。
- `gazou/bamen.js`：4つの 場面（bouken 冒険、tatakai 戦い、deai 出会い、machi 町）と kao（会話の 顔）。物の 場所・カメラ・明かり・ふき出し。
- `gazou/dasu.js` → `gazou/yaku.py`（Blender の bpy で 絵に する）→ `gazou/kaku.js`（字と ボタンを かく）。動く 絵は `gazou/ugoku.js` と ffmpeg。
- 字の フォントは `tools/ji.py`（@fontsource の Mochiy Pop One と Zen Maru Gothic）。
- いる物：`pip install bpy fonttools brotli`、`npm i @napi-rs/canvas`（場所は 環境変数 PK）。
- 絵は Blender で 明かりを ていねいに 計算した 見本。スマホの 本物の 画面は、影や ぼかしが 少し かんたんに なる。
