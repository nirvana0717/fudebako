# 20この ゲームばこ（demo20）

4回に 分けて 作った 短い デモ 20こを、1つの 入り口から えらんで 遊べるように まとめた もの。claude.ai の 自分だけの ページに 出している（公開ページ・main には 入れていない）。元の 4つの ページと 元の 枝は そのまま。

- `list.js` … 20この 名ぼ（名前・使う 字・立体か どうか）。ならびが そのまま 入り口と「つぎの ゲーム」の じゅん番。
- `shell.js` … 入り口、読みこみ、画面の大きさ、指、音、立体の だい、あとかたづけ。`index.html` … 字の 名前と 起動だけ。
- `games/01〜20.js` … ゲーム本体。元の デモを、クリアまで 遊べる ミニゲームに 作り込んだ（20こ とも `list.js` の v:2）。1〜5 = demo5（枝 claude/project-thread-b73uvs）、6〜10 = demo5b（claude/project-thread-8x3xtr）、11〜15 = demo5c（claude/project-thread-24i1b6）、16〜20 = demo5d（claude/demo5d-games-9xsiyc）。
- `pics.webp` … 入り口の 絵。`tools/pics.js` が タイトル画面から 切りぬいて 作る。
- `three.min.js`（three.js r160、MIT）は 立体の 6・9・15・18・19 を 開く時だけ 使う。`fonts/` は 全部 SIL OFL。

## 元の デモから かえた 所
- ゲームは `DEFS[番号]=()=>{…return def}` の 形に した。はじめる たびに よび直し、やめたら 丸ごと 捨てる。だから 名前は ぶつからない。
- 同じ 名前で べつの 字だった 物は 名前を 分けた（1回目の Pop→Potta、Maru→Maru7、4回目の Maru→Maru9、3回目の Pop→Pop3）。
- `swap()` で 前の ゲームの 音・タイマー（`later`）・絵の 下じき（`mkCanvas`）・GPU に のせた 物（`stage.held`）を ぜんぶ 返す。ゲームで canvas や setTimeout を 使う 時は `mkCanvas`・`later` を 使うこと。
- 重い ゲームで 下げた 絵の 細かさは、次の ゲームで 元に もどる。
- 端末に 残すのは `demo20-clear` だけ：`{id:{v:作りの番号, s:星0〜3, g:とちゅうの きろく}}`。v が `list.js` と ちがう 記ろくは 数えない。

## ミニゲームの きまり（作り込み）
- はじまり → 面 2〜5こ（だんだん むずかしく）→ クリアの 絵。しっぱいは その面から「もういちど」。
- `shell.save({st:面,…})` … 面が すすむ たび。`shell.load()` … 開いた時。カードに「ステージ nから」と 出る。`shell.finish(星)` … クリア。
- `retryButtons(色,again)` … しっぱいの ボタン。くり返し しっぱいしたら 少し やさしく する（3 の PASS、5 の ez など）。

## ゲームを 足す・入れかえる
`list.js` に 1行、`games/` に 1ファイル、字を `index.html` と `fonts/`、絵を `tools/pics.js`。名前を かえたら `tools/fontbuild.py` で 入り口の 字を 作り直す。

## テスト（ブラウザなし）
`tools/h.js` が 土台（npm の @napi-rs/canvas と gl、xvfb-run）。先に `tools/fontbuild.py` で 字を /tmp/f に 出す。画面の きじゅんは iPhone 16 Pro（402×874、バーがある時は 高さ700くらい）。
- `p01〜p20.js 402,874 [うで 0〜1]` … 自動の 指で 始めから クリアまで。うでを つけないと 絵を /tmp/s/gNNall.png に ならべる。`fz.js 番号 rand|idle|noaudio|resize|wide` … でたらめ・放っておく・音なし・大きさ変更・横長。
- `menu.js [a|b|c]`（node --expose-gc） … 入り口、×で もどる、読みこみ しっぱい、20こを 3しゅう 出入りして のこり物が ないか、1→20の「つぎの ゲーム」。
