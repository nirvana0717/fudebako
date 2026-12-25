# 剣士たくみ（takumi）

デモ「すみしぶき」（筆の絵の 一対一）から 生まれた、スマホ縦画面の アクションRPG。claude.ai の 本人だけの ページに 出している（main・公開ページには まだ 入れていない）。

- 遊び：ゆびで なぞると たくみが その道を 走って 切る（battle.js）。土地の ぬしとは やじるしの むきを 見きる 一対一（duel.js）。
- 6つの 土地 × 5ステージ、クリア後に「うらの 道」30、何度でも 遊べる「むげんの 道」。
- `core.js` 画面・指・音の 部品／`art.js` 筆・人・ぶき・ぬしの 絵／`scene.js` けしき（色なし・色あり）／`mob.js` てき／`data.js` 数字の もと と セーブ／`story.js` お話／`sound.js` 曲と 音／`ui.js` 画面。
- 絵も 音も ぜんぶ コード。画像ファイルなし。端末の 保存キーは `takumi-save1` だけ（村づくりや デモとは べつ）。
- 画面は iPhone 16 Pro（402×874、バーがある時は たて 700〜760くらい）を もとに する。
- 字：Sumi（Yuji Boku・大きい字）、Body（Yusei Magic・小さい字）、Num（Potta One・数字）。使う字だけの ファイルなので、せりふを 変えたら `python3 tools/font.py`。どれも SIL OFL。
- 漢字は 小学4年生まで：`node tools/kanji.js`。
- テスト：`tools/bots.sh 30`（自動で 通して 遊び、強さと お金を 数える）、`tools/story.js`（お話ぜんぶ）、`tools/shots.js`・`tools/fight.js`（絵）、`tools/real.js`（本物の Chromium。/tmp/chromium に @sparticuz/chromium を 出しておく）。中の パスは 作業場所に 合わせる。
- お話の 中身は 本人にも 先に 言わない（ネタバレなし）。
