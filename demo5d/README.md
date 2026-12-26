# 5つの ゲーム デモ その4（demo5d）

新しい ゲームの 候補を 見くらべる ための 短い デモの 4回目。claude.ai の 自分だけの ページに 出している（公開ページ・main には 入れていない）。1回目は 枝 claude/project-thread-b73uvs の demo5/、2回目は claude/project-thread-8x3xtr の demo5b/、3回目は claude/project-thread-24i1b6 の demo5c/。

- `index.html` … 入り口。`shell.js` … 画面の大きさ・指（`multi:true` の ゲームは 2本）・音・立体の だい・えらぶ画面。
- `g1.js` ドドーン！はなびダヌキ（浮世絵。さわった所で 花火→れんさ） / `g2.js` ひかれ！ガラスのりゅう（ステンドグラス。なぞって ねらい、はなして 光線） / `g3.js` ゴシゴシ！きょうりゅうあらい（立体。形は sdf() と build() で 作る。どろは 頂点ごとの aD、あわは aF） / `g4.js` ビリビリ！ネオンよこちょう（立体の ピンボール。台の形は WALL、かんばんは ITEMS） / `g5.js` ドドドド！マンモスだいこうしん（どうくつの 壁画。指の高さへ むれが 走る、かべは れんだ）
- 絵は 全部 コードで 描く。画像ファイルなし。音も WebAudio で 作る。g3・g4 だけ `three.min.js`（three.js r160、MIT）を 使う。
- 字の ファイル（*.woff2）は 使う字だけ。せりふを 変えたら `tools/fontbuild.py` で 作り直す（元は npm の @fontsource、ライセンスは SIL OFL）。g5 の 字（Darumadrop One）は 漢字が 少ないので ひらがな だけ。
- 画面の きじゅんは iPhone 16 Pro（402×874、バーがある時は 高さ700くらい）。
- テスト：`tools/h.js` が ブラウザなしで 動かす 土台（npm の @napi-rs/canvas と gl、xvfb-run）。`p1〜p5.js` は 始めから 終わりまで、`fz.js` は でたらめに さわる・放っておく・音なし・大きさ変更、`menu.js` は えらぶ画面と あとかたづけ。
- 端末に 残すのは「あそんだ」の しるし `demo5d-done` だけ。ほかの ゲームの きろくには さわらない。
