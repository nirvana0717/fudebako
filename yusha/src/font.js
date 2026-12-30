/* 8x8 の かな文字（このゲームのために1文字ずつ描いたもの）。てん・まるは ファミコンのように 上の段に付ける */
var FONT = (function () {
  var G = {}, src = `あ ..x.... xxxxxx. ..x.... ..xxxx. .xx.x.x x.xx..x .xx..x.
い ....... x....x. x.....x x.....x x.....x x.x.... .x.....
う ..xxx.. ....... .xxxx.. x....x. .....x. ....x.. ..xx...
え ..xx... ....... .xxxx.. ....x.. ...x... ..xxx.. xx..xxx
お ..x..x. xxxx..x ..x.... ..xxxx. .xx...x x.x...x .xx.xx.
か ..x..x. ..x...x xxxxx.x ..x..x. .x...x. .x...x. x..xx..
き ...x... .xxxxx. ...x... xxxxxxx ....x.. .x...x. ..xxx..
く ....x.. ...x... ..x.... .x..... ..x.... ...x... ....x..
け x....x. x.xxxxx x....x. x....x. x....x. x...x.. .x.x...
こ .xxxxx. .....x. ....... ....... x...... x...... .xxxxxx
さ ...x... xxxxxxx ....x.. .....x. .x..... x...... .xxxxx.
し x...... x...... x...... x...... x.....x x....x. .xxxx..
す ....x.. xxxxxxx ..xxx.. .x..x.. ..xxx.. ....x.. ..xx...
せ .x...x. .x...x. xxxxxxx .x...x. .x.xx.. .x..... ..xxxx.
そ .xxxxx. ....x.. ..xx... xxxxxxx ...x... ..x.... ...xxx.
た ..x.... xxxxx.. ..x.... .x.xxxx .x..... x.x.... x..xxxx
ち ..x.... xxxxxx. ..x.... .x.xx.. .xx..x. .....x. ..xxx..
つ ....... .xxxx.. x....x. ......x ......x .....x. ..xxx..
て xxxxxxx ....x.. ...x... ..x.... ..x.... ...x... ....xx.
と .x..... .x...x. ..xxx.. .x..... x...... x...... .xxxxx.
な ..x.... xxxx.x. ..x...x .x...x. x....x. ..xxxx. ..xx..x
に x...... x.xxxx. x...... x...... x.x.... x.x.... x..xxxx
ぬ x...x.. x.xxxx. .xx.x.x .xxx..x x.x.xxx x.x.x.x .x...xx
ね .x..... xxx.xx. .xxx..x .x....x xx.xxxx .x.x.xx .x..xx.
の ..xxx.. .x.x.x. x..x..x x..x..x x..x..x .xx..x. ....x..
は x....x. x.xxxxx x....x. x....x. x..xxx. x.x..xx x..xx..
ひ xxx.x.. ..x.xx. .x..x.x x...x.. x...x.. x..x... .xx....
ふ ..xxx.. ....x.. ...x... .x..x.. x....x. x.x...x ..xx...
へ ....... ..x.... .x.x... x...x.. .....x. ......x .......
ほ x.xxxxx x....x. x.xxxxx x....x. x..xxx. x.x..xx x..xx..
ま ...x... xxxxxxx ...x... .xxxxx. ...x... .xxxx.. .xxx.x.
み .xxx... ...x... ..x..x. .xxxxxx x.x..x. x.x..x. .x..x..
む .x..... xxxx.x. .x....x xx..... xx....x .x....x ..xxxx.
め ....x.. .x..x.. .xxxxx. .xx.x.x x.xx..x x.x...x .x..xx.
も ..x.... xxxxx.. ..x.... xxxxx.. ..x..x. ..x..x. ...xx..
や .x..x.. .x.xxx. xxx...x ..x...x ..x.xx. ...x... ...x...
ゆ x...x.. x.xxxx. xx..x.x x...x.x x.xxxx. ....x.. ...x...
よ ...x... ...xxx. ...x... ...x... .xxxx.. x..x.x. .xx...x
ら ..xx... ....x.. .x..... .x.xx.. .xx..x. .....x. ..xxx..
り .x..x.. .xx..x. .x...x. .x...x. .....x. ....x.. ..xx...
る .xxxx.. ....x.. ...x... .xxxx.. x....x. ..xx.x. ..xxx..
れ .x..... xxx.x.. .xxx.x. .xx..x. xx...x. .x...x. .x....x
ろ .xxxx.. ....x.. ...x... .xxxx.. x....x. .....x. ..xxx..
わ .x..... xxx.xx. .xxx..x .x....x xx....x .x...x. .x.xx..
を ..x.... xxxxx.. .x...x. .xxxx.. x.x.... ..x.... ...xxx.
ん ...x... ...x... ..x.... ..xx... .x..x.x .x..x.x x....x.
っ ....... ....... ....... .xxx... x...x.. ....x.. ..xx...
ゃ ....... ....... .x.x... .xxxx.. xxx..x. ..x.x.. ..x....
ゅ ....... ....... x..x... x.xxx.. xx.x.x. x.xxx.. ..x....
ょ ....... ....... ...x... ...xx.. ...x... .xxx... .xx.x..
ー ....... ....... ....... xxxxxxx ....... ....... .......
！ ...x... ...x... ...x... ...x... ...x... ....... ...x...
？ ..xxx.. .x...x. .....x. ....x.. ...x... ....... ...x...
。 ....... ....... ....... ....... .xx.... x..x... .xx....
、 ....... ....... ....... ....... ....... x...... .x.....
0 .xxxx.. x....x. x....x. x....x. x....x. x....x. .xxxx..
1 ..xx... .x.x... ...x... ...x... ...x... ...x... .xxxxx.
2 .xxxx.. x....x. .....x. ...xx.. .xx.... x...... xxxxxx.
3 .xxxx.. x....x. .....x. ..xxx.. .....x. x....x. .xxxx..
4 ...xx.. ..x.x.. .x..x.. x...x.. xxxxxx. ....x.. ....x..
5 xxxxxx. x...... xxxxx.. .....x. .....x. x....x. .xxxx..
6 .xxxx.. x...... xxxxx.. x....x. x....x. x....x. .xxxx..
7 xxxxxx. x....x. ....x.. ...x... ...x... ..x.... ..x....
8 .xxxx.. x....x. x....x. .xxxx.. x....x. x....x. .xxxx..
9 .xxxx.. x....x. x....x. .xxxxx. .....x. .....x. .xxxx..
H x....x. x....x. x....x. xxxxxx. x....x. x....x. x....x.
P xxxxx.. x....x. x....x. xxxxx.. x...... x...... x......
M x....x. xx..xx. x.xx.x. x....x. x....x. x....x. x....x.
> .x..... .xx.... .xxx... .xxxx.. .xxx... .xx.... .x.....
# .xx.xx. .xx.xx. .xx.xx. .xx.xx. .xx.xx. .xx.xx. .xx.xx.
_ ..xxxx. ..x..x. ..x..x. ..x..x. xxx.xx. xxxxxx. .x..x..
( ..xxx.. .x...x. ....... ....... ....... ....... .......`;
  src.split('\n').forEach(function (l) { var a = l.split(' '); if (a.length !== 8) throw new Error('字 ' + a[0] + a.length); a.slice(1).forEach(function (r) { if (r.length !== 7) throw new Error('字幅 ' + a[0]); }); G[a[0]] = a.slice(1); });
  var D = {}; 'がか ぎき ぐく げけ ごこ ざさ じし ずす ぜせ ぞそ だた ぢち づつ でて どと ばは びひ ぶふ べへ ぼほ'.split(' ').forEach(function (p) { D[p[0]] = [p[1], 1]; }); 'ぱは ぴひ ぷふ ぺへ ぽほ'.split(' ').forEach(function (p) { D[p[0]] = [p[1], 2]; });
  function draw(g, s, x, y, c) { g.fillStyle = c || '#fcfcfc'; for (var i = 0; i < s.length; i++) { var ch = s[i]; if (ch === ' ') continue; var d = D[ch], r = G[d ? d[0] : ch]; if (!r) throw new Error('ない字 ' + ch); for (var b = 0; b < 7; b++) for (var a = 0; a < 7; a++) if (r[b][a] === 'x') g.fillRect(x + i * 8 + a, y + b, 1, 1); if (d && d[1] === 1) { g.fillRect(x + i * 8 + 4, y - 4, 1, 1); g.fillRect(x + i * 8 + 5, y - 3, 1, 1); g.fillRect(x + i * 8 + 6, y - 4, 1, 1); g.fillRect(x + i * 8 + 7, y - 3, 1, 1); } if (d && d[1] === 2) { g.fillRect(x + i * 8 + 4, y - 5, 2, 1); g.fillRect(x + i * 8 + 3, y - 4, 1, 1); g.fillRect(x + i * 8 + 6, y - 4, 1, 1); g.fillRect(x + i * 8 + 4, y - 3, 2, 1); } } }
  return { draw: draw, has: function (c) { return c === ' ' || !!G[(D[c] || [c])[0]]; } };
})();
