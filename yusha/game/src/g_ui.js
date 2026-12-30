/* 画面の部品：黒い窓、かな文字、ボタン、会話。画面は「層」を重ね、いちばん上の層だけが さわれる */
var UI = (function () {
  var W = '#fcfcfc', K = '#000000', Y = '#f8b800', G = '#58d854', R = '#f83800', B = '#3cbcfc', D = '#7c7c7c', L = '#bcbcbc';
  var g = null, w = 172, h = 325, T = 0, stack = [], hits = [], waits = [], glyph = {}, mk = null, BOT = 12, me;
  function tx(s, x, y, c) { s = '' + s; c = c || W; x = Math.round(x); y = Math.round(y); for (var i = 0; i < s.length; i++) { var ch = s[i]; if (ch === ' ') continue; var k = ch + c, q = glyph[k]; if (!q) { if (!FONT.has(ch)) { me.miss[ch] = 1; continue; } q = mk(9, 13); FONT.draw(q.getContext('2d'), ch, 0, 5, c); glyph[k] = q; } g.drawImage(q, x + i * 8, y - 5); } }
  function mid(s, x, y, c) { s = '' + s; tx(s, x - s.length * 4, y, c); }
  function right(s, x, y, c) { s = '' + s; tx(s, x - s.length * 8 + 1, y, c); }
  function rect(x, y, a, b, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)); }
  function box(x, y, bw, bh, c, fill) { x = Math.round(x); y = Math.round(y); bw = Math.round(bw); bh = Math.round(bh); rect(x, y, bw, bh, K); g.fillStyle = c || W; g.fillRect(x + 2, y + 1, bw - 4, 1); g.fillRect(x + 2, y + bh - 2, bw - 4, 1); g.fillRect(x + 1, y + 2, 1, bh - 4); g.fillRect(x + bw - 2, y + 2, 1, bh - 4); if (fill) g.fillRect(x + 2, y + 2, bw - 4, bh - 4); }
  function img(c, x, y, z) { g.drawImage(c, Math.round(x), Math.round(y), c.width * (z || 1), c.height * (z || 1)); }
  function hit(x, y, a, b, f, k) { hits.push([x, y, a, b, f, k || '']); }
  /* ボタン。o: sub 2行目, off 使えない, on えらび中, c 字の色, k テスト用の名前, left 左よせ */
  function btn(x, y, bw, bh, s, f, o) { o = o || {}; var c = o.off ? D : o.on ? K : o.c || W, by = o.sub ? y + bh / 2 - 9 : y + bh / 2 - 3; box(x, y, bw, bh, o.off ? D : o.edge, o.on); if (o.left) tx(s, x + (o.ic ? 24 : 7), by, c); else mid(s, x + bw / 2, by, c); if (o.sub) { if (o.left) tx(o.sub, x + (o.ic ? 24 : 7), by + 12, o.on ? K : o.sc || L); else mid(o.sub, x + bw / 2, by + 12, o.on ? K : o.sc || L); } if (o.ic) img(o.ic, x + 4, y + bh / 2 - 8); if (o.r) right(o.r, x + bw - 6, by, o.rc || c); hit(x, y, bw, bh, function () { if (o.off) { SND.fx('no'); if (o.why) o.why(); return; } if (!o.mute) SND.fx(o.fx || 'ok'); f(); }, o.k || s); }

  function push(l) { l.t0 = T; l.p = new Promise(function (r) { l.done = function (v) { var i = stack.indexOf(l); if (i >= 0) stack.splice(i, 1); hits = []; if (stack.length) stack[stack.length - 1].t0 = T; r(v); }; }); stack.push(l); hits = []; return l.p; }
  function top() { return stack[stack.length - 1]; }
  function clear(n) { stack.length = n || 0; waits.length = 0; }
  function wait(s) { return new Promise(function (r) { waits.push([T + s, r]); }); }
  /* 毎こま fn(0〜1) を よぶ */
  function tween(s, fn) { return new Promise(function (r) { var a = T; waits.push([T + s, r, function () { fn(Math.min(1, (T - a) / s)); }]); fn(0); }); }
  function tick(dt) { T += dt; for (var i = 0; i < waits.length; i++) { var q = waits[i]; if (q[2]) q[2](); if (T >= q[0]) { waits.splice(i--, 1); q[1](); } } stack.slice().forEach(function (l) { if (l.tick) l.tick(dt, l === top()); }); }
  function draw(ctx, a, b) { g = ctx; w = a; h = b; me.w = w; me.h = h; me.g = g; g.imageSmoothingEnabled = false; rect(0, 0, w, h, K); stack.forEach(function (l) { if (!l.pass) hits = []; if (l.draw) l.draw(T - l.t0, l === top()); }); if (me.fade > 0) { /* 4段の暗転 */ var n = Math.ceil(me.fade * 4) / 4; g.globalAlpha = n; rect(0, 0, w, h, me.fadeC || K); g.globalAlpha = 1; } }
  function tap(x, y) { var l = top(); if (!l || T - l.t0 < (l.guard === undefined ? .12 : l.guard)) return; for (var i = hits.length - 1; i >= 0; i--) { var q = hits[i]; if (x >= q[0] && y >= q[1] && x < q[0] + q[2] && y < q[1] + q[3]) { q[4](); return; } } if (l.tap) l.tap(x, y); }
  function wrap(s, n) { var o = []; s.split('|').forEach(function (p) { var a = p.split(' '), c = ''; a.forEach(function (q) { if (c && c.length + 1 + q.length > n) { o.push(c); c = q; } else c = c ? c + ' ' + q : q; }); o.push(c); }); return o; }
  /* 会話の窓。name は 話す人（なくてもよい）。1つの窓に 3行まで。/ で 次の窓 */
  async function say(name, s, o) { o = o || {}; var P = s.split('/'); for (var i = 0; i < P.length; i++) { var ln = wrap(P[i].trim(), Math.floor((w - 20) / 8)); for (var k = 0; k < ln.length; k += 3) await page(name, ln.slice(k, k + 3), o); } }
  function page(name, ln, o) { var n = 0, all = ln.join('').length, blip = 0; var l = { guard: .05, pass: false, tick: function (dt) { var a = Math.floor(n); n = Math.min(all, n + dt * [0, 22, 38, 400][SET.text]); if (Math.floor(n) > a && Math.floor(n) - blip >= 3) { blip = Math.floor(n); SND.fx('talk'); } }, draw: function (t) { var bh = 62, y = o.y === undefined ? h - BOT - bh - 2 : o.y, c = Math.floor(n); box(2, y, w - 4, bh); if (name) { var nw = name.length * 8 + 12; box(6, y - 13, nw, 17); tx(name, 12, y - 7, Y); } ln.forEach(function (q, i) { if (c > 0) tx(q.slice(0, c), 10, y + 14 + i * 16); c -= q.length; }); if (n >= all && Math.floor(t * 3) & 1) tx('▼', w - 16, y + bh - 11); }, tap: function () { if (n < all) { n = all; return; } SND.fx('next'); l.done(); } }; l.say = 1; return push(l); }
  /* えらぶ窓。opts: [字,...] 返り値は番号 */
  function ask(s, opts, o) { o = o || {}; var ln = wrap(s, Math.floor((w - 20) / 8)), l = { draw: function () { var bh = 14 + ln.length * 16, th = bh + opts.length * 32 + 4, y = h - BOT - 2 - th; box(2, y, w - 4, th); ln.forEach(function (q, i) { tx(q, 10, y + 13 + i * 16); }); opts.forEach(function (q, i) { btn(8, y + bh + i * 32, w - 16, 29, q, function () { l.done(i); }, { fx: i === opts.length - 1 && opts.length > 1 && !o.eq ? 'back' : 'ok' }); }); } }; return push(l); }
  function toast(s, sec) { me.toasts.push([s, T + (sec || 1.6)]); }
  function drawToast() { me.toasts = me.toasts.filter(function (q) { return q[1] > T; }); me.toasts.slice(-2).forEach(function (q, i) { var bw = q[0].length * 8 + 16; box((w - bw) / 2, 30 + i * 22, bw, 20); mid(q[0], w / 2, 38 + i * 22); }); }
  async function fade(to, sec) { var a = me.fade; await tween(sec || .35, function (k) { me.fade = a + (to - a) * k; }); me.fade = to; }
  me = { W: W, K: K, Y: Y, GR: G, R: R, B: B, D: D, L: L, BOT: BOT, w: w, h: h, fade: 0, miss: {}, toasts: [], tx: tx, mid: mid, right: right, rect: rect, box: box, img: img, hit: hit, btn: btn, push: push, top: top, clear: clear, wait: wait, tween: tween, tick: tick, draw: draw, tap: tap, wrap: wrap, say: say, ask: ask, toast: toast, drawToast: drawToast, setFade: fade, init: function (f) { mk = f; }, time: function () { return T; }, stack: stack, hits: function () { return hits; } };
  return me;
})();
var SET = { text: 2, battle: 2, bgm: 5, se: 3 };
