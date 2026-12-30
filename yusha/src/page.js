/* 見本の画面。全部を 1つの小さい画面（横172ドットほど）に描き、整数倍で 大きくする。 */
var PAGE = (function () {
  var st = { tab: 0, sub: [0, 0, 0, 0, 0], play: null, want: null, load: {} }, g, w, h, hits = [], audio = null, W = '#fcfcfc', K = '#000000', Y = '#f8b800';
  var TABS = ['きゃら', 'ぴーす', 'ばめん', 'たたかい', 'おんがく'], BAR = 36;
  function tune() { return st.tab === 2 ? ['town', 'field', 'cave', 'town'][st.sub[2]] : st.tab === 3 ? 'battle' : null; }
  /* 上の 切りかえボタン */
  function subs(L, W2) { var x = 2; L.forEach(function (s, i) { var on = st.sub[st.tab] === i, k = st.tab, bw = W2[i]; box(x, 2, bw, 20, on); mid(s, x + bw / 2, 9, on ? K : W); hit(x, 0, bw, 26, function () { st.sub[k] = i; follow(); }); x += bw; }); }
  function box(x, y, bw, bh, on) { g.fillStyle = K; g.fillRect(x, y, bw, bh); g.fillStyle = W; g.fillRect(x + 2, y + 1, bw - 4, 1); g.fillRect(x + 2, y + bh - 2, bw - 4, 1); g.fillRect(x + 1, y + 2, 1, bh - 4); g.fillRect(x + bw - 2, y + 2, 1, bh - 4); if (on) { g.fillRect(x + 2, y + 2, bw - 4, bh - 4); } }
  function tx(s, x, y, c) { FONT.draw(g, s, Math.round(x), Math.round(y), c); }
  function mid(s, x, y, c) { tx(s, x - s.length * 4, y, c); }
  function hit(x, y, a, b, f) { hits.push([x, y, a, b, f]); }
  function put(c, x, y, z) { z = z || 1; g.imageSmoothingEnabled = false; g.drawImage(c, Math.round(x), Math.round(y), c.width * z, c.height * z); }
  function man(id, d, f) { return MAPS.spr('m' + id + d + f, function () { return CH.get(id, d, f); }); }
  function mon(i, f) { return MAPS.spr('mo' + i + f, function () { return MO.list[i].draw(f); }); }

  function chars(t) { var u = (w - 4) / 4; subs(['なかま', 'ひと', 'まもの1', 'まもの2'], [u, u, u, u]);
    var top = 24, hh = h - BAR - top, f = Math.floor(t * 3) & 1, sb = st.sub[0];
    if (sb === 0) { var rh = Math.floor(hh / 5); CH.party.forEach(function (p, i) { var y = top + i * rh, by = y + rh - 36; g.fillStyle = '#00a800'; g.fillRect(2, by, w - 4, 34); tx(p[1], 6, by - 9); var gap = (w - 8 - 128) / 3; [0, 1, 2, 3].forEach(function (d) { put(man(p[0], d, f), 4 + d * (32 + gap), by + 1, 2); }); }); }
    else if (sb === 1) { rh = Math.floor(hh / 4); CH.town.forEach(function (p, i) { var cw = w / 2, x = (i & 1) * cw, y = top + (i >> 1) * rh, by = y + rh - 38; g.fillStyle = '#00a800'; g.fillRect(x + 2, by, cw - 4, 34); mid(p[1], x + cw / 2, by - 10); put(man(p[0], 0, f), x + cw / 2 - 36, by + 1, 2); put(man(p[0], 2, f), x + cw / 2 + 4, by + 1, 2); }); }
    else { var ch = Math.floor((hh - 6) / 3), cw = w / 2; [['kusa', 'toge', 'tobi', 'kitune', 'gor'], ['kinoko', 'koumori', 'kani', 'yoroi', 'maou']][sb - 2].forEach(function (id, i) { var k = idx(id), last = i === 4, x = last ? w / 2 : cw * (i % 2) + cw / 2, y = top + 4 + (i >> 1) * ch, c = mon(k, Math.floor(t * 2 + i * .5) & 1); if (last) { ch = hh - 6 - ch * 2; } put(c, x - c.width / 2, y + Math.max(0, ch - 14 - c.height), 1); mid(MO.list[k].name, x, y + ch - 9); }); } }
  function idx(id) { for (var i = 0; i < MO.list.length; i++) if (MO.list[i].id === id) return i; }

  /* 部品と道具の一覧。 名前=地図の記号（tile）か、it_ で始まる道具 */
  var PC = [
    { l: 'いしだたみ p|いえの かべ E|まど W|とびら D|ぶきや k|くすりや u|やどや y|まほうや h|あかやね rtm|あおやね qtm|みどりやね gtm|むらさき vtm', big: [['とう', 'tower', 0], ['すいしょう', 'crystal', 1]] },
    { l: 'くさ .|はな f|き t|もみのき T|やま m|どうくつ c|すなはま s|うみ w|はし b|さく F|ほこら hokora|かれき kareki|まち X|むら V|ふね ship|まおうじょう shiro' },
    { l: 'ゆか _|いわかべ R|たいまつ H|いわ i|のぼり U|くだり d|いしのと I|はし b|とがりいわ a|すいしょう x|ちかの みず 7|くものす kumo|たからばこ 1|あいたはこ 2|つぼ 9|われめ hibi' },
    { l: 'きの かべ K|まど z|とびら e|さかなや 3|わらの やね Stm|はたけ l|いど o|たる B|つぼ P|あみ 4|かいがら 5|かんばん 6', big: [['とうだい', 'toudai', 1], ['おおきな ふね', 'oofune', 1]] },
    { l: 'けん it_ken|たて it_tate|つえ it_tue|おの it_ono|よろい it_yoroi|ろーぶ it_robu|かぶと it_kabuto|ゆびわ it_yubiwa|やくそう it_yakusou|せいすい it_seisui|かぎ it_kagi|ちず it_tizu|おかね it_kane|まほうの ほん it_hon|ぱん it_pan|ほし it_hosi' }];
  function piece(k, f) { if (k.length === 1 || k.length === 3) return MAPS.tile(k, f); return MAPS.spr('pc' + k, function () { return TL.B[k] ? TL.B[k]() : TL[k](); }); }
  function pieces(t) { var u = w / 172; subs(['まち', 'そと', 'どうくつ', 'むら', 'どうぐ'], [28, 28, 44, 28, 40].map(function (a) { return a * (w - 4) / 168; })); var P = PC[st.sub[1]], L = P.l.split('|'), top = 26, hh = h - BAR - top - 2, rows = L.length / 4, bh = P.big ? 96 : 0, rh = Math.floor((hh - bh) / rows), cw = w / 4, f = Math.floor(t * 2) & 1;
    L.forEach(function (q, i) { var a = q.split(' '), k = a.pop(), n = a.join(''), x = cw * (i % 4) + cw / 2, y = top + (i >> 2) * rh + Math.max(0, (rh - 45) >> 1); put(piece(k, f), x - 16, y, 2); mid(n, Math.max(n.length * 4 + 1, Math.min(w - n.length * 4, x)), y + 37); });
    if (P.big) { var y = h - BAR - 12; P.big.forEach(function (b, i) { var c = MAPS.spr('pb' + b[1] + (b[2] ? f : ''), function () { return TL[b[1]](f); }), x = w * (i ? .7 : .25); put(c, x - c.width / 2, y - 4 - c.height); mid(b[0].replace(' ', ''), x, y + 2); }); } }

  function scene(t) { [MAPS.town, MAPS.field, MAPS.cave, MAPS.village][st.sub[2]](g, w, h - BAR, t, 20); subs(['まち', 'そと', 'どうくつ', 'むら'], [28, 28, 42, 28]); }

  var FOES = [['kusa', 'tobi', 'kitune'], ['kinoko', 'koumori', 'kani']], CMD = ['たたかう', 'まほう', 'ぼうぎょ', 'どうぐ', 'にげる'];
  var ACT = [{ who: 0, cmd: 0, a: 'ゆうしゃの こうげき！', b: '2に 24の だめーじ！' }, { who: 2, cmd: 1, a: 'まほうつかいは ひを はなった！', b: 'まものたちに 18の だめーじ！' }, { who: 1, cmd: 1, a: 'しんかんは いのりを ささげた！', b: 'みんなの きずが かいふくした！' }, { who: -1, cmd: 0, a: '1の こうげき！', b: 'じゅうきしが たてで うけとめた！' }];
  function battle(t) { var FOE = FOES[st.sub[3]].map(idx), nm = function (s) { return s.replace(/^[12]/, function (d) { return MO.list[FOE[+d]].name; }); }; g.fillStyle = K; g.fillRect(0, 0, w, h); var T = 4.4, n = Math.floor(t / T) % 4, a = t % T, A = ACT[n], ph = h - BAR - 82, my = ph - 40, base = Math.round(24 + (my - 24) * .72), shake = n === 3 && a > 1.7 && a < 2.1 && Math.floor(t * 20) & 1 ? 2 : 0;
    var ws = FOE.map(function (i) { return mon(i, 0).width; }), tot = ws[0] + ws[1] + ws[2], gp = Math.max(2, Math.floor((w - tot) / 4)), x = Math.floor((w - tot - gp * 2) / 2); FOE.forEach(function (id, i) { var f = Math.floor(t * 2 + i * .5) & 1, c = mon(id, f), hurt = (n === 0 && i === 2 && a > 1.6 && a < 2.3) || (n === 1 && a > 1.7 && a < 2.4), y = base - c.height - (MO.list[id].id === 'koumori' || MO.list[id].id === 'tobi' ? 14 : 0) + (n === 3 && i === 1 && a > .9 && a < 1.3 ? 6 : 0); if (!(hurt && Math.floor(t * 15) & 1)) put(c, x, y);
      if (n === 0 && i === 2 && a > 1.1 && a < 1.6) put(MAPS.spr('sl', TL.slash), x + ws[2] / 2 - 16, y + 8, 2); if (n === 1 && a > .9 && a < 1.8) put(MAPS.spr('fi' + (Math.floor(t * 10) & 1), function () { return TL.fire(Math.floor(t * 10) & 1); }), x + ws[i] / 2 - 16, y + c.height / 2 - 14, 2); x += ws[i] + gp; });
    subs(['そと', 'どうくつ'], [28, 42]);
    /* ことば */
    box(2, my, w - 4, 38); var k = Math.floor((a - .3) * 22), k2 = Math.floor((a - 1.7) * 26); if (k > 0) tx(nm(A.a).slice(0, k), 8, my + 10); if (k2 > 0) tx(nm(A.b).slice(0, k2), 8, my + 24);
    /* めいれい と なかま */
    var y = ph + shake, bh = 80; box(2, y, 54, bh); CMD.forEach(function (s, i) { tx(s, 16, y + 10 + i * 14); }); if (A.who >= 0) { if (a > .4 || Math.floor(t * 5) & 1) tx('>', 7, y + 10 + A.cmd * 14); }
    box(58, y, w - 60, bh); g.fillStyle = K; g.fillRect(w - 46, y, 44, 4); tx('HP', w - 43, y - 1); tx('MP', w - 21, y - 1, '#3cbcfc'); var hp = [[56, 12], [41, 26], [34, 31], [72, 0], [68, 0]], cured = n === 2 && a > 1.7; CH.party.forEach(function (p, i) { var yy = y + 10 + i * 14, H = hp[i][0] - (i === 3 && !(n === 3 && a < 1.7 || n === 2 && a > 1.7) ? 7 : 0); if (n === 2 && a > .9 && a < 1.7) { put(MAPS.spr('st' + (Math.floor(t * 8 + i) & 1), function () { return TL.star(Math.floor(t * 8 + i) & 1); }), w - 60 - 2 * (i & 1), yy - 5); } tx(p[1], 63, yy, A.who === i ? Y : W); var s = '' + H, m = '' + hp[i][1]; tx(s, w - 27 - s.length * 8 + 0, yy, cured ? '#58d854' : W); tx(m, w - 5 - m.length * 8, yy, '#3cbcfc'); }); }

  function note(id) { var on = st.play === id, x = w - 26; box(x, 2, 24, 20, on); if (st.want === id && Math.floor(Date.now() / 200) & 1) return; tx(on ? '#' : '_', x + 8, 8, on ? K : W); hit(x - 8, 0, 36, 32, function () { toggle(id); }); }
  function music(t) { var L = MUSIC.ids, hh = Math.floor((h - BAR - 4) / 4); L.forEach(function (id, i) { var s = MUSIC.info[id], on = st.play === id, y = 2 + i * hh; box(2, y, w - 4, hh - 2); if (on) { g.fillStyle = Y; g.fillRect(3, y + 3, 1, hh - 8); g.fillRect(w - 4, y + 3, 1, hh - 8); } var q = Math.max(9, Math.round(hh * .2)); tx(on ? '#' : '>', 10, y + q, on ? Y : W); tx(s.name, 24, y + q, on ? Y : W); tx(st.want === id ? 'まってね' : s.note, 24, y + q + 15, '#bcbcbc');
      if (on && audio) { var lv = audio.level(); [['#f83800'], ['#3cbcfc'], ['#58d854'], ['#bcbcbc']].forEach(function (c, k) { for (var e = 0; e < 15; e++) { g.fillStyle = e < lv[k] ? c[0] : '#3c3c3c'; g.fillRect(24 + e * 4 + (k & 1) * 68, y + q + 27 + (k >> 1) * 5, 3, 3); } }); }
      hit(0, y, w, hh, function () { toggle(id); }); }); }

  function draw(ctx, a, b, t) { g = ctx; w = a; h = b; hits.length = 0; g.fillStyle = K; g.fillRect(0, 0, w, h); if (st.tab === 0) chars(t); else if (st.tab === 1) pieces(t); else if (st.tab === 2) scene(t); else if (st.tab === 3) battle(t); else music(t); if (tune()) note(tune());
    g.fillStyle = K; g.fillRect(0, h - BAR, w, BAR); var TW = [32, 32, 32, 38, 38], X = 0; TABS.forEach(function (s, i) { var x = Math.round(X * w / 172), x2 = Math.round((X += TW[i]) * w / 172), on = st.tab === i; box(x, h - BAR + 2, x2 - x, 22, on); mid(s, (x + x2) / 2, h - BAR + 11, on ? K : W); hit(x, h - BAR, x2 - x, BAR, function () { st.tab = i; follow(); }); }); }
  function tap(x, y) { for (var i = hits.length - 1; i >= 0; i--) { var q = hits[i]; if (x >= q[0] && y >= q[1] && x < q[0] + q[2] && y < q[1] + q[3]) { q[4](); return true; } } return false; }
  function toggle(id) { audio.toggle(id); }
  /* 曲を鳴らしながら 場面を変えたら、その場面の曲に変える */
  function follow() { var id = tune(); if (st.play && id && id !== st.play) toggle(id); }
  return { draw: draw, tap: tap, st: st, init: function (a) { audio = a; } };
})();
