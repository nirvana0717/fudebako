#!/usr/bin/env python3
"""見本のページを1つの index.html に組み立てる。使い方: python3 build.py （文字は DotGothic16 / SIL OFL 1.1 を必要な字だけ埋めこむ）
FONT_DIR に @fontsource/dotgothic16 の files を指定する。"""
import base64, io, os, sys
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.merge import Merger
here = os.path.dirname(os.path.abspath(__file__)); fd = os.environ.get('FONT_DIR', '/home/user/work/node_modules/@fontsource/dotgothic16/files')
js = ['dot', 'heroes', 'monsters', 'walkers', 'tiles', 'scenes', 'music', 'page', 'main']
src = {n: '\n'.join(l for l in open(f'{here}/src/{n}.js', encoding='utf8').read().split('\n') if not l.startswith("if (typeof module")) for n in js}
chars = set(''.join(src.values())) | set(map(chr, range(32, 127)))
parts = []
for n in ('japanese', 'latin'):
    f = TTFont(f'{fd}/dotgothic16-{n}-400-normal.woff2'); o = subset.Options(); o.layout_features = []; o.notdef_outline = True
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(f); f.flavor = None; p = f'/tmp/dg_{n}.ttf'; f.save(p); parts.append(p)
m = Merger().merge(parts); m.save('/tmp/dotg.ttf'); cm = m.getBestCmap()
print('ない字:', [c for c in chars if ord(c) > 126 and ord(c) not in cm]); m.flavor = 'woff2'; b = io.BytesIO(); m.save(b); font = base64.b64encode(b.getvalue()).decode()
html = '''<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>勇者の王道RPG 絵と音楽の見本</title>
<meta name="claude:search" content="王道コマンドRPGの 絵と音楽の見本ページ。ドット絵の仲間と魔物、マップのピース一覧、魔法のまちの場面、コマンド戦闘の場面を見て、16ビット風の曲を4つ聴ける。ゲーム本体ではなく、下のボタンで切りかえて見る一覧。">
<meta name="viewport" content="width=device-width,initial-scale=1">
<style>
@font-face{font-family:DotG;src:url(data:font/woff2;base64,%s) format("woff2")}
html,body{margin:0;height:100%%;background:#10122c;color:#fff;color-scheme:dark;overflow:hidden;overscroll-behavior:none}
body{display:flex;justify-content:center;align-items:flex-start}
canvas{display:block;touch-action:manipulation;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;cursor:pointer}
#w{position:fixed;inset:0;display:grid;place-items:center;font:18px sans-serif}
</style></head><body>
<canvas id="c" role="img" aria-label="ドット絵と音楽の見本。下のボタンで、キャラ、ピース、場面、戦闘、音楽を切りかえる"></canvas><div id="w">絵を かいています</div>
%s
</body></html>
''' % (font, '\n'.join(f'<script id="s-{n}">\n{src[n]}\n</script>' for n in js))
open(f'{here}/index.html', 'w', encoding='utf8').write(html); print('index.html', len(html) // 1024, 'KB')
