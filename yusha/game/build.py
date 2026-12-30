#!/usr/bin/env python3
"""ゲーム本体を1つの index.html に組み立てる。使い方: python3 build.py （外の素材は使わない）"""
import os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); up = os.path.join(here, '..', 'src')
SH = ['dot', 'font', 'chars', 'mons', 'tiles', 'tiles2', 'maps', 'music', 'music2']; GM = ['g_ui', 'g_snd', 'g_data', 'g_state', 'g_movie', 'g_menu', 'g_battle', 'g_map', 'g_story', 'g_maps', 'g_main']
js = [(n, open(f'{up}/{n}.js', encoding='utf8').read()) for n in SH] + [(n, open(f'{here}/src/{n}.js', encoding='utf8').read()) for n in GM]
html = """<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>ほしのしるし はじまりの まちから</title>
<meta name="claude:search" content="ファミコン風の王道コマンドRPGの試作品。ゆうしゃが魔法の町を出て、洞窟をぬけ、海べの村に着くまでを、指1本で遊ぶ。まものの構えを見て選ぶ戦い、店、装備、まほう、ムービー、自動のきろくつき。">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<style>
html,body{margin:0;height:100%;background:#000;color:#fff;color-scheme:dark;overflow:hidden;overscroll-behavior:none;position:fixed;inset:0}
body{display:flex;justify-content:center;align-items:flex-start}
canvas{display:block;image-rendering:pixelated;touch-action:none;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:pointer}
#w{position:fixed;inset:0;display:grid;place-items:center;font:18px sans-serif}
</style></head><body>
<canvas id="c" role="img" aria-label="ファミコン風のロールプレイングゲーム。画面をさわって遊ぶ"></canvas><div id="w">じゅんびを しています</div>
""" + '\n'.join('<script id="s-%s">\n%s\n</script>' % q for q in js) + "\n</body></html>\n"
open(f'{here}/index.html', 'w', encoding='utf8').write(html); print('index.html', len(html) // 1024, 'KB')
