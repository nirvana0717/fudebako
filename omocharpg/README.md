# おもちゃの兵隊RPG

小さな おためし 0.1（自分だけの ページ）。きろくの 鍵は `omocha-rpg-trial1`。

- `chizu.js` 地図（1ます＝2×2）・人・宝箱・てき・ガチャの 中身と 強さ、`tatakai.js` 戦いの 計算、`sekai.js` 立体の 世界と カメラ、`kata.js` 物の 形、`gamen.js` 字とボタンの 部品、`ui.js` 画面ごとの 絵、`main.js` 流れ、`hajime.js` 指と 立ち上げ。
- 字や ボタンは ぜんぶ canvas 2D。だから ブラウザなしで 本物と 同じ 画面を 絵に できる（`tools/h.js`：Node＋gl＋@napi-rs/canvas）。
- 確かめ：`xvfb-run -a node tools/toshi.js mid|good|bad 絵の先`（さいしょから おしまいまで 自分で 遊ぶ）、`tools/ijiwaru.js たね`（でたらめに さわる）。
- 出す：`python tools/ji.py フォントの所 出す先 使う字の ファイル…` → `python tools/pub.py dist フォントの所`。

## 構想の 絵の 道具

`gazou/` は 構想を 見せる ための 絵を 作る 道具。

- 形は `lib/`（`heitai/` 1.4 の `models.js`・`forms.js`・`heitai.js`・`data.js` の 写し）。three.js は `../heitai/three.min.js`。
- `gazou/bamen.js`：4つの 場面（bouken 冒険、tatakai 戦い、deai 出会い、machi 町）と kao（会話の 顔）。物の 場所・カメラ・明かり・ふき出し。
- `gazou/dasu.js` → `gazou/yaku.py`（Blender の bpy で 絵に する）→ `gazou/kaku.js`（字と ボタンを かく）。動く 絵は `gazou/ugoku.js` と ffmpeg。
- 字の フォントは `tools/ji.py`（@fontsource の Mochiy Pop One と Zen Maru Gothic）。
- いる物：`pip install bpy fonttools brotli`、`npm i @napi-rs/canvas`（場所は 環境変数 PK）。
- 絵は Blender で 明かりを ていねいに 計算した 見本。スマホの 本物の 画面は、影や ぼかしが 少し かんたんに なる。
