# 公開版を 作る：python3 pub.py もとの フォルダ 出す フォルダ 版の 数字
# お試しの 印と「動きの 数字」ボタンを けし、きろくの 鍵を 公開用に する
import sys, re, shutil, os
src, out, ver = sys.argv[1:4]
os.makedirs(out, exist_ok=True)
F = [f for f in sorted(os.listdir(src)) if re.search(r'\.(js|css|woff2|html)$', f) and f != 'story.js']
for f in F:
    shutil.copy(os.path.join(src, f), os.path.join(out, f))
def ed(f, pairs):
    p = os.path.join(out, f); s = open(p, encoding='utf8').read()
    for a, b in pairs:
        assert a in s, (f, a); s = s.replace(a, b)
    open(p, 'w', encoding='utf8').write(s)
ed('core.js', [('const TRIAL=1,', 'const TRIAL=0,'), ("'omocha-heitai-save1'", "'omocha-heitai-save1'")])
s = open(os.path.join(out, 'ui.js'), encoding='utf8').read()
s, n = re.subn(r"const VER=TRIAL\?'[^']*':'[^']*'", f"const VER='{ver}'", s); assert n == 1
s = s.replace("'omocha-q'", "'omocha-heitai-q'")
open(os.path.join(out, 'ui.js'), 'w', encoding='utf8').write(s)
s = open(os.path.join(out, 'index.html'), encoding='utf8').read()
s = s.replace('「おもちゃの兵隊」の お試し。', '「おもちゃの兵隊」。')
s = re.sub(r'(src|href)="((?!three)[a-z]+\.(?:js|css))"', rf'\1="\2?v={ver}"', s)
assert 'お試し' not in s
open(os.path.join(out, 'index.html'), 'w', encoding='utf8').write(s)
print(len(F), 'files')
