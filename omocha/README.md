# よふかし！おもちゃ隊（omocha）

夜の おもちゃ部屋の タワーディフェンス。つみきの 道を ベッドへ 進む あくむを、道の わきに おいた おもちゃが たおす。ゲーム内の コインだけで 回す カプセルトイの ガチャで なかまと ★を ふやす（お金は いっさい かからない）。claude.ai の 本人だけの ページに 出している（main・公開ページには まだ 入れていない）。

- `data.js` 数字の もと（おもちゃ・あくむ・地図・ステージ）／`eco.js` お金・ガチャ・レベル・ごほうび／`sim.js` たたかいの 中身（画面なしで 動く）／`models.js` 立体の かたち／`view.js` たたかいの 絵（three.js）／`gacha.js` ガチャの 場面／`ui.js` 画面と 指・はじめての 説明／`story.js` お話／`sound.js` 曲と 音／`core.js` 道具・きろく。
- 立体も 絵も 音も ぜんぶ コード。`three.min.js` は three.js（MIT）。字は Mochiy Pop One と Zen Maru Gothic（SIL OFL）の 使う字だけ。せりふを 変えたら `python3 tools/font.py`。
- 端末の 保存キーは `omocha-td-save1` だけ。足す時は `eco.fresh()` に 書けば 古い きろくも そのまま 続く。
- おもちゃを 足す：`data.js` の TOYS（うしろに 足す）、`models.js` の MODELS、`view.js` の ANIM、`sim.js` の ATK と SUP。あくむは FOES と FM。ステージは MAPS と STAGES（`tools/maps.js` で たしかめ）。
- 画面は iPhone 16 Pro（402×874、バーがある時は たて 700〜760くらい）を もとに する。漢字は 小学4年生まで：`node tools/kanji.js`。
- テスト：`tools/bots.sh 6`（自動で 通して 遊ぶ。all=ガチャの おもちゃ、n=ノーマルだけ、dumb=へたな 人）、`tools/power.js`（おもちゃの 強さ くらべ）、`tools/tour.js`（画面の 絵）、`tools/fuzz.js`（でたらめに さわる）。画面の テストは 本物の Chromium（tools/h.js）。
- お話の 中身と ぬしは 本人にも 先に 言わない（ネタバレなし）。
