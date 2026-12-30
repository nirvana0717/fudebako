# 勇者の王道RPG：絵と音楽の見本

ゲーム本体はまだ作っていない（本人の「作って」を待つ）。ここにあるのは、あとでそのまま使える絵と音の部品と、それを見せる1ページ。

- `src/dot.js` 絵の道具箱（形を置くと、左上からの光で段かげが付く）
- `src/heroes.js` 仲間5人の戦う絵 / `src/walkers.js` 歩く小さい絵（4方向）と町の人 / `src/monsters.js` 魔物10体
- `src/tiles.js` 地面の自動つなぎ、建物、自然、洞窟、船、道具 / `src/scenes.js` 街と戦闘の場面
- `src/music.js` 4曲の楽譜と音源（32kHz・16ビット・同時8音まで）。`MUSIC.renderNow(id)` がくり返し用の波形を返す
- `src/page.js` `src/main.js` 見本ページ。`python3 build.py` で `index.html` に組み立てる
- 文字は DotGothic16（SIL Open Font License 1.1）を、使う字だけ埋めこみ
