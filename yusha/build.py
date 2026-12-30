#!/usr/bin/env python3
"""見本のページを1つの index.html に組み立てる。使い方: python3 build.py （外の素材は使わない。字も絵も曲もコードの中）"""
import os
here = os.path.dirname(os.path.abspath(__file__))
js = ['dot', 'font', 'chars', 'mons', 'tiles', 'tiles2', 'maps', 'music', 'page', 'main']
html = """<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>勇者の王道RPG 絵と音楽の見本</title>
<meta name="claude:search" content="王道コマンドRPGの 絵と音楽の見本ページ、ファミコン風。小さいドット絵の仲間5人と町の人8人、魔物10体、魔法のまち、外のフィールド、洞窟、海べの村、マップの部品と道具の一覧、黒い画面のコマンド戦闘を見て、4つの音だけで作った曲を4つ聴ける。ゲーム本体ではなく、下のボタンで切りかえて見る一覧。">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
html,body{margin:0;height:100%;background:#000;color:#fff;color-scheme:dark;overflow:hidden;overscroll-behavior:none}
body{display:flex;justify-content:center;align-items:flex-start}
canvas{display:block;image-rendering:pixelated;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;cursor:pointer}
#w{position:fixed;inset:0;display:grid;place-items:center;font:18px sans-serif}
</style></head><body>
<canvas id="c" role="img" aria-label="ファミコン風の絵と音楽の見本。下のボタンで、キャラ、ピース、場面、たたかい、おんがくを切りかえる"></canvas><div id="w">絵を かいています</div>
""" + '\n'.join('<script id="s-%s">\n%s\n</script>' % (n, open(f'{here}/src/{n}.js', encoding='utf8').read()) for n in js) + "\n</body></html>\n"
open(f'{here}/index.html', 'w', encoding='utf8').write(html); print('index.html', len(html) // 1024, 'KB')
