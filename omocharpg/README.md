# おもちゃの兵隊RPG（構想中）

ゲーム本体は まだ ない。`gazou/` は 構想を 見せる ための 絵を 作る 道具。

- 形は `lib/`（`heitai/` 1.4 の `models.js`・`forms.js`・`heitai.js`・`data.js` の 写し）。three.js は `../heitai/three.min.js`。
- `gazou/bamen.js`：4つの 場面（bouken 冒険、tatakai 戦い、deai 出会い、machi 町）と kao（会話の 顔）。物の 場所・カメラ・明かり・ふき出し。
- `gazou/dasu.js` → `gazou/yaku.py`（Blender の bpy で 絵に する）→ `gazou/kaku.js`（字と ボタンを かく）。動く 絵は `gazou/ugoku.js` と ffmpeg。
- 字の フォントは `gazou/ji.py`（@fontsource の Mochiy Pop One と Zen Maru Gothic）。
- いる物：`pip install bpy fonttools brotli`、`npm i @napi-rs/canvas`（場所は 環境変数 PK）。
- 絵は Blender で 明かりを ていねいに 計算した 見本。スマホの 本物の 画面は、影や ぼかしが 少し かんたんに なる。
