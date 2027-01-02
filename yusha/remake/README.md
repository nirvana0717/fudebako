# ほしのしるし：おもちゃシリーズの 見た目（画像だけ。ゲームは まだ）

- `dai.js` 土台（Node＋gl＋@napi-rs/canvas）、`kata.js` 仲間5人・魔物・世界の 物、`basho.js` 場面（nakama machi soto tatakai）、`gamen.js` 字と ボタン、`e.js` 1枚 出す。
- もとの 形は 枝 `claude/project-thread-99zrxn` の `omocharpg/`（`lib/` と `kata.js`）を そのまま 読む。場所は 環境変数 `TOYS`、道具（`npm i gl @napi-rs/canvas`、`pop.ttf` `body.ttf`＝`omocharpg/tools/ji.py` で 作る）は `PK`。
- `xvfb-run -a node e.js machi 出す先.png 3 2`（3＝iPhone の 細かさ、2＝ふちの なめらかさ）。
- 1画面 17〜38万 三角・50〜100回の 描きこみ。iPhone 本物の 速さは まだ 見て いない。
- 戦いの 決まりと 数字、お話は ファミコン版（`../game/`）の まま 使う 予定。
