/* 曲と音源。16ビット機の ふんいき：32kHz・16ビット・同時に鳴るのは8音まで・エコー。
   曲は全部このゲームのために書いたもの。render(id) が くり返し用の波形を返す（計算だけ。音の部品は使わない）。
   楽譜： 音名オクターブ/長さ（16分音符いくつ分）。長さを省くと前と同じ。 - は休み。 | は小節の区切り（検査用）。 v80 は強さ */
var MUSIC = (function () {
  var SR = 32000, N = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  function midi(s) { var m = /^([a-g])([#b]?)(\d)$/.exec(s); if (!m) throw new Error('note ' + s); return N[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12; }
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function parse(str, name) { var t = 0, len = 4, v = 1, out = [], bar = 0; str.replace(/\|/g, ' | ').trim().split(/\s+/).forEach(function (k) { if (k === '|') { if (t % 16) throw new Error(name + ': bar ' + (t / 16) + ' near ' + bar); bar++; return; } if (/^v\d/.test(k)) { v = +k.slice(1) / 100; return; } var a = k.split('/'); if (a[1]) len = +a[1]; if (a[0] !== '-') out.push({ t: t, l: len, n: a[0].split('+').map(midi), v: v }); t += len; }); out.len = t; return out; }

  /* 和音 → 音 */
  function chord(c) { var m = /^([A-G][#b]?)(m7b5|maj7|m7|sus4|dim|m|7)?(?:\/([A-G][#b]?))?$/.exec(c); if (!m) throw new Error('chord ' + c); var q = { undefined: [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 10], m7: [0, 3, 10], maj7: [0, 4, 11], sus4: [0, 5, 7], dim: [0, 3, 6], m7b5: [0, 3, 6] }[m[2]], p = function (s) { return midi(s.toLowerCase() + '0') - 12; }; return { r: p(m[1]) % 12, iv: q, b: p(m[3] || m[1]) % 12, five: m[2] === 'dim' ? 6 : 7 }; }
  function bars(cs) { var o = []; cs.trim().split(/\s*\|\s*/).forEach(function (b, i) { var a = b.trim().split(/\s+/), l = 16 / a.length; a.forEach(function (c, k) { o.push({ t: i * 16 + k * l, l: l, c: chord(c) }); }); }); o.len = o[o.length - 1].t + o[o.length - 1].l; return o; }
  function near(pc, lo) { while (pc < lo) pc += 12; return pc; }
  function voicing(c, lo) { return c.iv.map(function (i) { return near((c.r + i) % 12, lo); }).sort(function (a, b) { return a - b; }); }
  function pad(cs, lo, v, from, to) { return cs.filter(function (b) { return b.t >= (from || 0) * 16 && b.t < (to || 999) * 16; }).map(function (b) { return { t: b.t, l: b.l, n: voicing(b.c, lo), v: v }; }); }
  function arp(cs, lo, pat, step, v, from, to) { var o = []; cs.forEach(function (b) { if (b.t < (from || 0) * 16 || b.t >= (to || 999) * 16) return; var u = voicing(b.c, lo), all = u.concat(u.map(function (x) { return x + 12; }), u.map(function (x) { return x + 24; })); for (var i = 0; i * step < b.l; i++) { var p = pat[i % pat.length]; if (p < 0) continue; o.push({ t: b.t + i * step, l: step, n: [all[p]], v: (v || 1) * (i % 4 === 0 ? 1 : .82) }); } }); return o; }
  function bass(cs, lo, pat, v, from, to) { var o = []; cs.forEach(function (b) { if (b.t < (from || 0) * 16 || b.t >= (to || 999) * 16) return; var r = near(b.c.b, lo), t = 0; for (var i = 0; t < b.l; i++) { var p = pat[i % pat.length]; if (p[0] !== null) o.push({ t: b.t + t, l: Math.min(p[1], b.l - t), n: [r + (p[0] === 5 ? b.c.five : p[0])], v: (v || 1) * (p[2] || 1) }); t += p[1]; } }); return o; }
  function drum(pat, from, to, v, map) { var o = [], L = pat.length; for (var t = from * 16; t < to * 16; t++) { var c = pat[t % L]; if (c !== '.' && c !== ' ') o.push({ t: t, l: 1, n: [0], v: (v || 1) * (map && map[c] || (c === 'X' ? 1 : c === 'o' ? .6 : .34)) }); } return o; }
  function join() { return [].concat.apply([], arguments); }

  /* ===== 曲 ===== */
  function songTown() { var cs = bars('F | C/E | Dm7 | Am | Bb | F/A | Gm7 | C7 | F | C/E | Dm | Am | Bb | C7 | F | F | Bb | C | Am | Dm | Gm | C7 | F | Csus4');
    var A = 'c5/6 a4/2 f5/6 e5/2 | e5/4 d5/2 c5/2 g4/8 | a4/4 d5/4 f5/6 g5/2 | e5/12 -/4 | d5/6 c5/2 d5/4 f5/4 | c5/6 a4/2 f4/4 a4/4 | bb4/4 d5/4 g5/4 f5/4 | e5/6 d5/2 c5/4 -/4 | c5/6 a4/2 f5/6 e5/2 | e5/4 g5/4 c6/6 bb5/2 | a5/6 f5/2 d5/4 f5/4 | e5/4 a5/2 g5/2 e5/8 | d5/4 f5/4 bb5/4 a5/4 | g5/6 a5/2 g5/4 e5/4 | f5/12 -/4 | -/16 |';
    var B = 'bb5/6 a5/2 g5/4 f5/4 | g5/6 f5/2 e5/4 c5/4 | a5/6 g5/2 e5/4 c5/4 | d5/4 e5/2 f5/2 a5/8 | bb5/4 a5/4 g5/4 d5/4 | e5/4 g5/4 a5/4 bb5/4 | a5/12 g5/2 f5/2 | g5/8 -/8 |';
    var rest = new Array(17).join('-/16 | ');
    return { name: '魔法のまち', note: 'ゆったり。笛と ハープ', bpm: 84, len: cs.len, echo: .3, tr: [
      { i: 'flute', v: .5, p: -.1, e: .5, n: parse(A + new Array(9).join('-/16 | '), 'townA') }, { i: 'oboe', v: .36, p: .12, e: .5, n: parse(rest + B, 'townB') },
      { i: 'harp', v: .42, p: .3, e: .45, n: arp(cs, 53, [0, 1, 2, 3, 4, 3, 2, 1], 2) }, { i: 'strings', v: .15, p: -.25, e: .4, n: pad(cs, 57, 1) }, { i: 'softbass', v: .5, p: 0, e: .1, n: bass(cs, 36, [[0, 8], [5, 8, .8]]) },
      { i: 'bell', v: .13, p: .4, e: .7, n: parse(rest.slice(0, rest.length) + '-/8 d6/8 | -/8 e6/8 | -/8 c6/8 | -/8 f6/8 | -/8 d6/8 | -/8 e6/8 | -/4 c6/4 f6/8 | -/4 c6/4 g6/8 |', 'townBell') }] }; }
  var FIELD = 'd5/6 a4/2 d5/4 e5/4 | f#5/10 e5/2 d5/4 | g5/6 f#5/2 e5/4 d5/4 | e5/12 a4/4 |';
  function songField() { var cs = bars('D | C/D | Bb/D | A | D | D/F# | G | A | Bm | F#m | G | A | D | D/F# | G | A | Bb | C | D | D | Bm | G | D | A | Bm | G | Em | A7 | D | A/C# | Bm | F#m | G | D/F# | Bb C | D');
    var R4 = '-/16 | -/16 | -/16 | -/16 | ', R8 = R4 + R4;
    var intro = '-/8 d5/2 e5/2 f#5/4 | -/8 e5/2 f#5/2 g5/4 | -/8 f5/2 g5/2 bb5/4 | a5/12 a4/4 |';
    var A1 = FIELD + ' b4/6 c#5/2 d5/4 f#5/4 | a5/8 f#5/4 c#5/4 | b4/4 d5/4 g5/4 f#5/4 | e5/12 -/4 |', A2 = 'd5/6 a4/2 d5/4 e5/4 | f#5/10 e5/2 d5/4 | g5/6 a5/2 b5/4 g5/4 | a5/12 a5/4 | bb5/6 a5/2 f5/4 d5/4 | c6/6 bb5/2 g5/4 e5/4 | d6/16 | a5/8 -/8 |';
    var B = 'f#5/8 d5/4 f#5/4 | g5/6 f#5/2 e5/4 d5/4 | a5/8 f#5/4 d5/4 | e5/12 c#5/4 | d5/4 e5/4 f#5/4 b5/4 | b5/6 a5/2 g5/4 d5/4 | e5/4 f#5/4 g5/4 b5/4 | a5/8 c#6/4 e6/4 |', C = 'd6/6 c#6/2 a5/4 f#5/4 | e5/4 a5/4 c#6/8 | d6/6 c#6/2 b5/4 f#5/4 | a5/12 f#5/4 | g5/4 b5/4 d6/6 b5/2 | a5/6 f#5/2 d5/4 f#5/4 | f5/4 bb5/4 g5/4 c6/4 | d6/14 -/2 |';
    return { name: '旅立ちの大地', note: '壮大に。ホルンと トランペット', bpm: 116, len: cs.len, echo: .24, tr: [
      { i: 'horn', v: .52, p: -.12, e: .4, n: parse(intro + A1 + R8 + R8 + R8, 'fHorn') }, { i: 'brass', v: .42, p: .1, e: .4, n: parse(R4 + R8 + A2 + R8 + C, 'fTr') }, { i: 'violin', v: .4, p: -.2, e: .5, n: parse(R4 + R8 + R8 + B + R8, 'fVn') },
      { i: 'strings', v: .17, p: .25, e: .35, n: join(pad(cs, 54, 1, 0, 20), pad(cs, 54, .8, 20, 28), pad(cs, 57, 1.1, 28, 36)), max: 3 },
      { i: 'softbass', v: .55, p: 0, e: .08, n: join(bass(cs, 38, [[0, 16]], .9, 0, 4), bass(cs, 33, [[0, 6], [0, 2, .8], [5, 4, .9], [0, 4, .85]], 1, 4, 20), bass(cs, 33, [[0, 8], [5, 8, .8]], .9, 20, 28), bass(cs, 33, [[0, 6], [0, 2, .8], [5, 4, .9], [0, 4, .85]], 1.05, 28, 36)) },
      { i: 'harp', v: .3, p: .35, e: .45, n: arp(cs, 57, [0, 1, 2, 3, 4, 3, 2, 1], 2, 1, 20, 28) },
      { i: 'snare', v: .34, p: .08, e: .25, n: join(drum('............x.xx', 2, 4), drum('X..xo.x.X..xo.xx', 4, 20), drum('X..xo.x.X..xo.xx', 28, 36)) },
      { i: 'timp', v: .6, p: -.1, e: .2, n: join([0, 1, 2].map(function (b) { return { t: b * 16, l: 4, n: [38], v: 1 }; }), [0, 2, 4, 6, 8, 10, 12, 13, 14, 15].map(function (s, i) { return { t: 48 + s, l: 1, n: [33], v: .4 + i * .06 }; }), cs.filter(function (b) { return b.t >= 64 && (b.t < 320 || b.t >= 448) && b.t % 16 === 0; }).map(function (b) { return { t: b.t, l: 4, n: [near(b.c.b, 33)], v: .75 }; }), [8, 9, 10, 11, 12, 13, 14, 15].map(function (s, i) { return { t: 432 + s, l: 1, n: [33], v: .3 + i * .08 }; })) },
      { i: 'cymbal', v: .3, p: .2, e: .2, n: [4, 12, 28].map(function (b) { return { t: b * 16, l: 8, n: [0], v: 1 }; }).concat([{ t: 19 * 16, l: 8, n: [0], v: .6 }]) }] }; }
  function songBattle() { var cs = bars('Em | Em | C | B7 | Em | Em | C | D | Em | Em | C | B7 | Am | D | G | C | F#dim | B7 | Em | E7 | Am | F | G | Em | Am | F | D | B | Em | C | D | B7 | Em | C | D | B7');
    var R4 = '-/16 | -/16 | -/16 | -/16 | ', R8 = R4 + R4;
    var I = 'e4/2 e4 g4 e4 bb4 a4 g4 f#4 | e4/2 e4 g4 e4 b4 a4 g4 f#4 | c5/2 c5 e5 c5 g5 f#5 e5 c5 | b4/2 d#5 f#5 a5 b5/8 |';
    var A = 'e5/6 b4/2 e5/4 f#5/4 | g5/4 f#5/2 e5/2 b5/8 | c6/6 b5/2 g5/4 e5/4 | f#5/6 g5/2 a5/4 f#5/4 | e5/6 b4/2 e5/4 f#5/4 | g5/4 a5/2 b5/2 e6/8 | d6/4 c6/4 g5/4 c6/4 | b5/8 a5/2 f#5/2 d#5/4 |', B = 'c6/6 b5/2 a5/4 e5/4 | a5/6 g5/2 f#5/4 d5/4 | b5/6 a5/2 g5/4 d5/4 | g5/4 e5/4 c5/4 e5/4 | f#5/4 a5/4 c6/4 a5/4 | b5/6 a5/2 f#5/4 d#5/4 | e5/4 g5/2 b5/2 e6/8 | d6/8 g#5/4 b5/4 |';
    var C = 'a5/6 e5/2 a5/4 b5/4 | c6/10 b5/2 a5/4 | d6/6 c6/2 b5/4 a5/4 | b5/12 e5/4 | a5/6 e5/2 a5/4 b5/4 | c6/10 b5/2 a5/4 | d6/6 e6/2 f#6/4 d6/4 | d#6/8 b5/4 f#5/4 |', D = 'e5/2 e5 g5 e5 a5 g5 f#5 d5 | c5/2 c5 e5 c5 g5 f#5 e5 c5 | d5/2 d5 f#5 d5 a5 g5 f#5 e5 | b4/2 d#5 f#5 a5 b5/6 -/2 | g5/2 g5 b5 g5 c6 b5 a5 f#5 | e5/2 e5 g5 e5 b5 a5 g5 e5 | f#5/2 f#5 a5 f#5 c6 b5 a5 g5 | f#5/2 a5 b5 d#6 f#6/6 -/2 |';
    return { name: '勇気の剣', note: '勇ましく。太鼓と ラッパ', bpm: 164, len: cs.len, echo: .16, tr: [
      { i: 'brass', v: .44, p: .06, e: .3, n: parse(I + A + R8 + R8 + D, 'bTr') }, { i: 'violin', v: .4, p: -.18, e: .35, n: parse(R4 + R8 + B + R8 + R8, 'bVn') }, { i: 'horn', v: .55, p: -.05, e: .35, n: parse(R4 + R8 + R8 + C + R8, 'bHn') },
      { i: 'strings', v: .15, p: .28, e: .25, n: pad(cs, 55, 1, 4, 36), max: 3 },
      { i: 'pluck', v: .22, p: -.35, e: .3, n: arp(cs, 52, [0, 2, 3, 2, 4, 3, 2, 1], 2, 1, 4, 28) },
      { i: 'pickbass', v: .52, p: 0, e: .05, n: join(bass(cs, 28, [[0, 2], [0, 2, .8], [12, 2, .9], [0, 2, .8]], 1, 0, 4), bass(cs, 28, [[0, 2], [0, 2, .8], [0, 2, .8], [12, 2, .95], [0, 2, .8], [0, 2, .8], [5, 2, .9], [12, 2, .8]], 1, 4, 36)) },
      { i: 'kick', v: .62, p: 0, e: .04, n: join(drum('X.....X.X.....X.', 0, 28), drum('X...X...X...X...', 28, 36)) },
      { i: 'snare', v: .4, p: .06, e: .15, n: join(drum('....X..x....X.xx', 0, 3), drum('X.X.X.X.XXXXXXXX', 3, 4, .8), drum('....X..x....X.x.', 4, 27), drum('....X...X.X.XXXX', 27, 28, .9), drum('..x.X.x...x.X.xx', 28, 36)) },
      { i: 'cymbal', v: .26, p: .2, e: .1, n: [4, 12, 20, 28].map(function (b) { return { t: b * 16, l: 8, n: [0], v: 1 }; }) }] }; }
  function songCave() { var cs = bars('Dm | Eb/D | Dm | Bbm/D | Dm | Eb/D | Gm/D | A | Dm | Dm | Bb/D | C/D | Bb/D | Gm/D | Eb/D | A');
    var R8 = new Array(9).join('-/16 | '), dr = [], r = DOT.rnd(77); for (var i = 0; i < 26; i++) dr.push({ t: Math.floor(r() * cs.len / 2) * 2 + 1, l: 2, n: [84 + Math.floor(r() * 5) * 3], v: .4 + r() * .6 });
    return { name: '暗がりの洞窟', note: '静かで 少し不気味。わたしの案', bpm: 66, len: cs.len, echo: .5, long: 1, tr: [
      { i: 'bell', v: .34, p: .2, e: .8, n: parse('-/4 a4/4 d5/4 f5/4 | eb5/12 -/4 | -/4 a4/4 d5/4 a5/4 | ab5/12 -/4 | g5/4 f5/4 d5/8 | eb5/4 d5/4 bb4/8 | -/4 g4/4 bb4/4 d5/4 | c#5/16 | -/8 a5/4 f5/4 | -/16 | -/8 bb5/4 f5/4 | -/16 | -/8 f5/4 d5/4 | -/16 | -/8 g5/4 eb5/4 | -/8 e5/4 c#5/4 |', 'cBell') },
      { i: 'flute', v: .34, p: -.2, e: .7, n: parse(R8 + 'd5/12 a4/4 | d5/8 e5/8 | f5/16 | e5/8 d5/8 | f5/12 e5/4 | d5/8 bb4/8 | g4/8 bb4/8 | a4/14 -/2 |', 'cFl') },
      { i: 'choir', v: .16, p: 0, e: .6, n: pad(cs, 50, 1), max: 3 }, { i: 'lowdrone', v: .4, p: 0, e: .2, n: bass(cs, 26, [[0, 16]]) }, { i: 'drop', v: .2, p: .45, e: .9, n: dr }] }; }
  var DEF = { town: songTown, field: songField, battle: songBattle, cave: songCave };

  /* ===== 音色 ===== */
  var TB = {}; function table(id, f, harm) { var oc = Math.max(0, Math.round(Math.log(f / 55) / Math.LN2 * 2)), k = id + oc; if (TB[k]) return TB[k]; var L = 1024, t = new Float32Array(L + 1), top = Math.min(48, Math.floor(11000 / (55 * Math.pow(2, (oc + .5) / 2)))), mx = 0, i, h; for (h = 1; h <= Math.max(1, top); h++) { var a = harm(h, f * h); if (Math.abs(a) < 1e-4) continue; for (i = 0; i < L; i++) t[i] += a * Math.sin(6.283185307 * h * i / L + h * h * .7); } for (i = 0; i < L; i++) mx = Math.max(mx, Math.abs(t[i])); for (i = 0; i < L; i++) t[i] /= mx; t[L] = t[0]; return TB[k] = t; }
  function fm(list) { return function (h, f) { var s = 0; list.forEach(function (q) { var d = (f - q[0]) / q[1]; s += q[2] * Math.exp(-d * d); }); return s; }; }
  var ah = fm([[700, 260, 1], [1150, 300, .6], [2800, 500, .16], [250, 260, .7]]);
  var INS = { /* h:倍音, a:立上り, d:減すい, s:のばし, r:余いん(秒), vib, det */
    flute: { h: function (h) { return [0, 1, .34, .12, .05, .02][h] || 0; }, a: .05, d: .1, s: .85, r: .12, vib: .0055, br: .018 }, oboe: { h: function (h, f) { return (1 / h) * (.35 + Math.exp(-Math.pow((f - 1300) / 900, 2)) * 1.6); }, a: .035, d: .1, s: .8, r: .1, vib: .005 },
    horn: { h: function (h) { return Math.exp(-(h - 1) * .55); }, h2: function (h) { return Math.exp(-(h - 1) * .3); }, a: .045, d: .2, s: .82, r: .14, vib: .003 }, brass: { h: function (h) { return Math.exp(-(h - 1) * .33); }, h2: function (h) { return Math.exp(-(h - 1) * .13); }, a: .022, d: .14, s: .78, r: .1, vib: .0045 },
    strings: { h: function (h) { return 1 / h; }, a: .12, d: .2, s: .9, r: .25, det: .0035, vib: .002 }, violin: { h: function (h, f) { return (1 / h) * (.6 + Math.exp(-Math.pow((f - 2600) / 1300, 2))); }, a: .055, d: .15, s: .86, r: .14, vib: .0065, det: .0022 },
    choir: { h: function (h, f) { return ah(h, f); }, a: .35, d: .3, s: .9, r: .6, det: .004, vib: .004 }, harp: { h: function (h) { return Math.pow(h, -1.5); }, k: 3.1, a: .003, r: .3 }, pluck: { h: function (h) { return Math.pow(h, -1.1) * (h % 2 ? 1 : .5); }, k: 7, a: .002, r: .06 },
    softbass: { h: function (h) { return [0, 1, .5, .22, .1, .05][h] || 0; }, a: .012, d: .3, s: .7, r: .08 }, pickbass: { h: function (h) { return Math.pow(h, -1.05) * (h < 14 ? 1 : 0); }, k: 3.4, a: .003, r: .03 }, lowdrone: { h: function (h) { return [0, 1, .6, .3, .18, .1, .06][h] || 0; }, a: .5, d: .1, s: .9, r: .5, det: .003 } };
  function voice(id, L, R, at, dur, m, vel, pan, sd) { var gl = Math.cos((pan + 1) * .7854), gr = Math.sin((pan + 1) * .7854), i, n, e, s, f = hz(m), end = L.length, rn = DOT.rnd(sd * 7919 + 13), noise = function () { return rn() * 2 - 1; };
    var add = function (i, s) { var q = at + i; if (q >= 0 && q < end) { L[q] += s * gl; R[q] += s * gr; } };
    if (id === 'snare') { n = SR * .19 | 0; var lp = 0, hp = 0; for (i = 0; i < n; i++) { e = Math.exp(-i / SR * 21); s = noise(); lp += (s - lp) * .72; hp += (lp - hp) * .12; add(i, vel * ((lp - hp) * e * .95 + Math.sin(i / SR * 6.283 * (196 - i / n * 40)) * Math.exp(-i / SR * 34) * .55) * Math.min(1, i / 24) * Math.min(1, (n - i) / 200)); } return; }
    if (id === 'kick') { n = SR * .24 | 0; var ph = 0; for (i = 0; i < n; i++) { ph += (48 + 110 * Math.exp(-i / SR * 38)) / SR; add(i, vel * Math.sin(ph * 6.283) * Math.exp(-i / SR * 12) * Math.min(1, i / 40) * Math.min(1, (n - i) / 300)); } return; }
    if (id === 'timp') { n = SR * 1 | 0; ph = 0; lp = 0; for (i = 0; i < n; i++) { ph += f * (1 + .05 * Math.exp(-i / SR * 24)) / SR; lp += (noise() - lp) * .12; add(i, vel * (Math.sin(ph * 6.283) * Math.exp(-i / SR * 4.4) + Math.sin(ph * 6.283 * 1.5) * .42 * Math.exp(-i / SR * 6.4) + Math.sin(ph * 6.283 * 1.99) * .2 * Math.exp(-i / SR * 9) + lp * Math.exp(-i / SR * 50)) * .8 * Math.min(1, i / 50) * Math.min(1, (n - i) / 1500)); } return; }
    if (id === 'cymbal') { n = SR * 1.6 | 0; hp = 0; lp = 0; for (i = 0; i < n; i++) { s = noise(); hp += (s - hp) * .62; lp += ((s - hp) - lp) * .7; add(i, vel * lp * Math.exp(-i / SR * 2.9) * Math.min(1, i / 60) * Math.min(1, (n - i) / 3000)); } return; }
    if (id === 'drop') { n = SR * .3 | 0; ph = 0; for (i = 0; i < n; i++) { ph += f * (1 + .5 * Math.min(1, i / SR * 9)) / SR; add(i, vel * Math.sin(ph * 6.283) * Math.exp(-i / SR * 20) * Math.min(1, i / 60) * Math.min(1, (n - i) / 300)); } return; }
    if (id === 'bell') { n = SR * 2.6 | 0; for (i = 0; i < n; i++) { var T = i / SR; add(i, vel * (Math.sin(6.283185 * f * T) * Math.exp(-T * 2.3) + .38 * Math.sin(6.283185 * f * 3.01 * T) * Math.exp(-T * 5) + .16 * Math.sin(6.283185 * f * 5.4 * T) * Math.exp(-T * 11)) * .75 * Math.min(1, i / 40) * Math.min(1, (n - i) / 2000)); } return; }
    var q = INS[id], tb = table(id, f, q.h), t2 = q.h2 ? table(id + '_', f, q.h2) : null, rl = Math.floor(q.r * SR), sus = Math.max(dur, 200); n = sus + rl; var A = Math.max(24, q.a * SR), p1 = 0, p2 = .37, inc = f / SR * 1024, det = q.det || 0, bn = 0, eo = 0, mb = 1.25 - m / 200;
    for (i = 0; i < n; i++) { T = i / SR; if (q.k) e = Math.exp(-T * q.k * Math.pow(2, (m - 60) / 30)); else e = q.s + (1 - q.s) * Math.exp(-Math.max(0, i - A) / (q.d * SR)); if (i < A) e *= i / A; if (i < sus) eo = e; else e = eo * Math.pow(1 - (i - sus) / rl, 2);
      var vb = q.vib ? 1 + Math.sin(T * 6.283 * 5.4) * q.vib * Math.min(1, Math.max(0, T - .22) * 3.5) : 1; p1 += inc * vb * (1 + det); while (p1 >= 1024) p1 -= 1024; var k = p1 | 0, g = p1 - k; s = tb[k] + (tb[k + 1] - tb[k]) * g;
      if (t2) { var z = t2[k] + (t2[k + 1] - t2[k]) * g, w = Math.min(1, i / A) * (.35 + .65 * Math.exp(-T * 3.2)) * Math.min(1, vel); s += (z - s) * w; }
      if (det) { p2 += inc * vb * (1 - det); while (p2 >= 1024) p2 -= 1024; k = p2 | 0; g = p2 - k; s = (s + tb[k] + (tb[k + 1] - tb[k]) * g) * .62; } if (q.br) { bn += (noise() - bn) * .3; s += bn * q.br * 3; }
      add(i, s * e * vel * mb); } }

  /* くり返し：曲の頭から len まで＋はじめの X 秒ぶんを もう一度。くり返す所は X〜X+len。つなぎ目が切れない */
  function render(id, prog) { var S = DEF[id](), st = SR * 60 / S.bpm / 4, len = Math.round(S.len * st), X = Math.round((S.long ? 11 : 6) * SR), total = len + X, L = new Float32Array(total), R = new Float32Array(total), eL = new Float32Array(total), eR = new Float32Array(total), jobs = [];
    S.tr.forEach(function (tr, ti) { var tl = new Float32Array(0); jobs.push(function () { var a = new Float32Array(total), b = new Float32Array(total); tr.n.forEach(function (ev, k) { [0, 1].forEach(function (rep) { var at = Math.round(ev.t * st) + rep * len; if (at >= total) return; ev.n.forEach(function (m, c) { voice(tr.i, a, b, at, Math.round(ev.l * st * (tr.i === 'harp' ? 2.2 : .94)), m, ev.v * tr.v, Math.max(-1, Math.min(1, tr.p + (ev.n.length > 1 ? (c - 1) * .25 : 0))), ti * 1000 + k * 3 + c); }); }); }); for (var i = 0; i < total; i++) { L[i] += a[i]; R[i] += b[i]; eL[i] += a[i] * tr.e; eR[i] += b[i] * tr.e; } }); });
    var fin = function () { /* エコー：16ビット機のような 短い こだま */ var D = Math.round(st * 3), fb = Math.min(.55, S.echo + .16), l1 = 0, l2 = 0, i, wl = new Float32Array(total), wr = new Float32Array(total); for (i = 0; i < total; i++) { var a = i >= D ? wl[i - D] : 0, b = i >= D ? wr[i - D] : 0; l1 += (a - l1) * .55; l2 += (b - l2) * .55; wl[i] = eL[i] + l2 * fb; wr[i] = eR[i] + l1 * fb; L[i] += l1 * S.echo * 1.5; R[i] += l2 * S.echo * 1.5; }
      var pk = 0, sq = 0; for (i = X; i < total; i++) { sq += L[i] * L[i] + R[i] * R[i]; } var rms = Math.sqrt(sq / (2 * len)), g = (id === 'cave' ? .085 : id === 'town' ? .115 : .135) / rms; for (i = 0; i < total; i++) { var x = L[i] * g, y = R[i] * g; x = Math.abs(x) > .6 ? (x > 0 ? 1 : -1) * (.6 + .34 * Math.tanh((Math.abs(x) - .6) / .34)) : x; y = Math.abs(y) > .6 ? (y > 0 ? 1 : -1) * (.6 + .34 * Math.tanh((Math.abs(y) - .6) / .34)) : y; L[i] = Math.round(x * 32767) / 32768; R[i] = Math.round(y * 32767) / 32768; }
      return { L: L, R: R, sr: SR, start: X, end: total, len: len, song: S }; };
    return { jobs: jobs, fin: fin, song: S }; }
  function renderNow(id) { var r = render(id); r.jobs.forEach(function (j) { j(); }); return r.fin(); }
  var info = {}; ['town', 'field', 'battle', 'cave'].forEach(function (k) { var q = DEF[k](); info[k] = { name: q.name, note: q.note, bpm: q.bpm }; });
  return { info: info, SR: SR, ids: ['town', 'field', 'battle', 'cave'], DEF: DEF, render: render, renderNow: renderNow };
})();
if (typeof module !== 'undefined') module.exports = MUSIC;
