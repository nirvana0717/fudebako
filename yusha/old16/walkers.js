/* マップを歩く小さい絵（16x24）。向き d: 0=下 1=左 2=右 3=上、f: 0..3 歩き */
var WALK = (function () {
  var S = DOT.Sp, R = DOT.Ramp, C = HEROES.C;
  function w(o, d, f) { var s = new S(20, 32, 2, 6), up = f % 2, l = f === 1 ? 1 : f === 3 ? -1 : 0, y = up ? 0 : 0, sk = o.skin || C.skin, side = d === 1 || d === 2;
    if (d === 2) return w(o, 1, f).flip();
    var by = up ? -1 : 0;
    if (o.back && d !== 3) o.back(s, d, by, f);
    /* 足 */
    var ft = o.boot || C.leather, lg = o.leg || ft;
    if (o.robe) { s.put(s.poly([[4, 13 + by], [12, 13 + by], [14, 23], [2, 23]]), o.robe, { r: 4 }); if (l) s.rect(l > 0 ? 4 : 9, 23, 3, 1, ft[1]); else s.rect(4, 23, 3, 1, ft[1]).rect(9, 23, 3, 1, ft[1]); }
    else if (side) { s.put(s.tube([[7, 18, 1.5], [7 - l * 2.5, 21.6, 1.5]]), lg, { r: 2, bias: -.1 }); s.put(s.tube([[9, 18, 1.5], [9 + l * 2.5, 21.6, 1.5]]), lg, { r: 2 }); }
    else { s.put(s.tube([[5.6, 18, 1.6], [5.6, 21.8 - (l > 0 ? 1.6 : 0), 1.6]]), lg, { r: 2 }); s.put(s.tube([[10.4, 18, 1.6], [10.4, 21.8 - (l < 0 ? 1.6 : 0), 1.6]]), lg, { r: 2 }); }
    /* どう・うで */
    if (!o.robe) s.put(s.poly([[4, 12 + by], [12, 12 + by], [13, 19 + by], [3, 19 + by]]), o.body, { r: 4 });
    if (o.belt) s.line(4, 16 + by, 11, 16 + by, o.belt); if (o.front && d === 0) s.rect(7, 13 + by, 2, 7, o.front);
    var ar = o.arm || o.body || o.robe; if (side) { s.put(s.tube([[8, 13.6 + by, 1.6], [8 - l * 2, 17 + by, 1.5]]), ar, { r: 2 }); s.rect(7 - l * 2, 17 + by, 2, 2, sk[2]); }
    else { s.put(s.tube([[3, 14 + by, 1.4], [2.6, 16.6 + by - l, 1.4]]), ar, { r: 2 }); s.put(s.tube([[13, 14 + by, 1.4], [13.4, 16.6 + by + l, 1.4]]), ar, { r: 2 }); s.rect(2, 17 + by - l, 2, 1, sk[2]).rect(12, 17 + by + l, 2, 1, sk[2]); }
    if (o.mid) o.mid(s, d, by, f);
    /* 頭 */
    var hy = by; s.put(s.blob([[2, 6 + hy], [4, 1.4 + hy], [12, 1.4 + hy], [14, 6 + hy], [12.6, 11 + hy], [8, 12.6 + hy], [3.4, 11 + hy]]), d === 3 ? o.hair : sk, { r: 6, bias: d === 3 ? 0 : .1 });
    if (d === 0) { s.rect(5, 7 + hy, 1, 3, '#2a1830').rect(10, 7 + hy, 1, 3, '#2a1830').set(5, 9 + hy, o.eye || '#1d6e8e').set(10, 9 + hy, o.eye || '#1d6e8e'); s.set(3, 10 + hy, '#f39a80').set(12, 10 + hy, '#f39a80'); }
    if (d === 1) { s.rect(4, 7 + hy, 1, 3, '#2a1830').set(4, 9 + hy, o.eye || '#1d6e8e').set(5, 10 + hy, '#f39a80'); }
    if (o.head) o.head(s, d, hy); else hair(s, o.hair, d, hy, o.long);
    if (o.hat) o.hat(s, d, hy, f); if (o.fore) o.fore(s, d, by, f);
    if (o.back && d === 3) o.back(s, d, by, f);
    return s; }
  function hair(s, h, d, y, long) {
    if (d === 0) { s.put(s.blob([[1, 7 + y], [2, 2 + y], [8, -1 + y], [14, 2 + y], [15, 7 + y], [13, 8 + y], [12, 5 + y], [9, 6 + y], [7, 4.6 + y], [4, 7 + y], [3, 9 + y]]), h, { r: 4 }); if (long) s.put(s.tube([[2, 7 + y, 1.2], [1.8, 13 + y, 1.2]]), h, { r: 2 }).put(s.tube([[14, 7 + y, 1.2], [14.2, 13 + y, 1.2]]), h, { r: 2 }); }
    else if (d === 1) { s.put(s.blob([[2, 6 + y], [3, 1.6 + y], [8, -1 + y], [14, 2 + y], [15, 8 + y], [13, 12 + y], [9.6, 11 + y], [9, 6.6 + y], [6, 5 + y], [4, 7 + y]]), h, { r: 5 }); if (long) s.put(s.tube([[12, 8 + y, 2], [12.6, 15 + y, 1.6]]), h, { r: 3 }); }
    else { s.put(s.blob([[1.4, 7 + y], [2, 2 + y], [8, -1 + y], [14, 2 + y], [14.6, 7 + y], [12.6, 12 + y], [8, 12.6 + y], [3.4, 12 + y]]), h, { r: 6 }); if (long) s.put(s.blob([[3, 9 + y], [13, 9 + y], [13, 17 + y], [8, 19 + y], [3, 17 + y]]), h, { r: 5 }); }
  }
  var teal = R('#0b3444 #12606e #1d9696 #42ccb2 #aef6d6'), plum = R('#2a1038 #552066 #84388c #b85cae #f0a0d0'), blond = R('#54402c #a87e42 #dcb862 #f8e294 #fffad0'), ora = R('#4a1a14 #96381e #d8662a #f79a48 #ffd08c'), brn = R('#3c1420 #742a26 #ac4a2a #dc7c36 #fab25c'), st = R('#1a2140 #3a4a76 #6680ae #a2bcdc #f0f8ff'), fur = R('#4a2414 #8e4c24 #c87c38 #eeb060 #ffdc98'), mane = R('#2c1018 #5c1e20 #963426 #cc5a30 #f49450');
  var P = {
    yusha: { hair: brn, body: C.navy, front: '#e8ecf6', belt: '#8a5430',
      back: function (s, d, y, f) { if (d === 1) s.put(s.tube([[11, 13 + y, 1.6], [15, 14 + y + (f % 2), 1.3], [17, 16 + y, 1]]), teal, { r: 2 }); },
      fore: function (s, d, y, f) { if (d === 0) s.put(s.poly([[3.6, 11.6 + y], [12.4, 11.6 + y], [11, 14 + y], [5, 14 + y]]), teal, { r: 2 }).put(s.blob([[10, 14 + y], [15.4, 14 + y], [15, 19 + y], [12.8, 21 + y], [10.4, 19 + y]]), C.gold, { r: 2 }).rect(12, 16 + y, 2, 3, '#c8343a'); else if (d === 1) s.put(s.poly([[5, 11.4 + y], [11, 11.4 + y], [11, 13.6 + y], [5, 13.6 + y]]), teal, { r: 2 }); else s.put(s.poly([[4, 11.6 + y], [12, 11.6 + y], [11, 13.6 + y], [5, 13.6 + y]]), teal, { r: 2 }).put(s.tube([[9, 13 + y, 1.6], [11 + (f % 2), 19 + y, 1.3]]), teal, { r: 2 }); } },
    shinkan: { hair: blond, long: 1, robe: C.white, eye: '#2f8a58', skin: C.skin2,
      fore: function (s, d, y) { if (d === 0) s.rect(7, 13 + y, 2, 9, '#3f9cd4').rect(6, 12 + y, 4, 2, '#7ccdf0').set(7, 13 + y, '#f9cc4c'); s.line(d === 1 ? 3 : 2, 21, 13, 21, '#3f9cd4'); if (d !== 3) { var x = d === 1 ? 1 : 0; s.line(x, 6 + y, x, 22, '#dc942c').rect(x - 1, 3 + y, 3, 3, '#f9cc4c').set(x, 4 + y, '#7ccdf0'); } },
      hat: function (s, d, y) { s.put(s.blob([[3, 2.6 + y], [4, -1.4 + y], [12, -1.4 + y], [13, 2.6 + y], [8, 1.6 + y]]), C.white, { r: 3 }); s.line(3, 2 + y, 12, 2 + y, '#3f9cd4'); } },
    mahou: { hair: ora, long: 1, robe: plum, eye: '#8c3aa8', skin: C.skin2, 
      hat: function (s, d, y, f) { var q = d === 1 ? 2 : 0; s.put(s.blob([[4, 3 + y], [6 + q * .5, -2 + y], [10 + q, -3 + y], [14 + q, -1 + y + f % 2], [12, 3 + y]]), plum, { r: 3 }); s.put(s.ell(8, 3.4 + y, 8.4, 2), plum, { r: 2 }); s.line(4, 1 + y, 12, 1 + y, '#f9cc4c'); } },
    kishi: { hair: st, body: st, boot: st, skin: st, belt: '#dc942c',
      head: function (s, d, y) { s.put(s.blob([[1.4, 6 + y], [3, 1 + y], [8, -1 + y], [13, 1 + y], [14.6, 6 + y], [13, 11.6 + y], [8, 13 + y], [3, 11.6 + y]]), st, { r: 6 }); if (d === 0) s.rect(3, 6 + y, 10, 3, '#10101e').rect(5, 6 + y, 2, 2, '#ffe27a').rect(9, 6 + y, 2, 2, '#ffe27a').line(7, y, 7, 9 + y, '#f9cc4c').line(8, y, 8, 9 + y, '#dc942c'); if (d === 1) s.rect(1, 6 + y, 7, 3, '#10101e').rect(3, 6 + y, 2, 2, '#ffe27a'); s.put(s.blob([[7, 1 + y], [8, -2.6 + y], [13, -1.6 + y], [15.4, 4 + y], [12, 3 + y]]), C.red, { r: 3 }); },
      fore: function (s, d, y) { if (d === 0) s.put(s.blob([[-.6, 12 + y], [3, 11 + y], [6.6, 12 + y], [6.6, 19 + y], [3, 22.6 + y], [-.6, 19 + y]]), C.gold, { r: 2 }).put(s.poly([[1.4, 13.6 + y], [5, 13.6 + y], [5, 19 + y], [3, 20.6 + y], [1.4, 19 + y]]), st, { r: 3, ol: false }).line(1, 16 + y, 3, 18 + y, '#2e9464').line(4, 17 + y, 5, 16 + y, '#2e9464'); if (d === 1) s.put(s.poly([[1, 11 + y], [4, 11 + y], [4, 22 + y], [1, 22 + y]]), C.gold, { r: 2 }); if (d === 3) s.put(s.blob([[3, 12 + y], [13, 12 + y], [14, 21 + y], [2, 21 + y]]), R('#12342c #1c5e48 #2e9464 #62c884 #c0f4b0'), { r: 4 }); } },
    juujin: { hair: mane, skin: fur, body: fur, boot: fur, leg: R('#241c30 #46385a #6c5a80 #9a88a8 #cabcd0'), belt: '#c8343a',
      back: function (s, d, y) { if (d === 0 || d === 3) { s.line(13, 20 + y, 15, 6 + y, '#5e3322').line(14, 20 + y, 16, 6 + y, '#8a5430'); s.put(s.blob([[12, 3 + y], [16, 0 + y], [17.4, 6 + y], [15, 9 + y]]), C.steel, { r: 3 }); } if (d === 1) s.put(s.tube([[11, 18 + y, 1.1], [15, 17 + y, 1.1], [16, 13 + y, 1.5]]), mane, { r: 2 }); },
      head: function (s, d, y) { s.put(s.blob([[0, 7 + y], [2, 1 + y], [8, -2 + y], [14, 1 + y], [16, 7 + y], [13, 13 + y], [8, 14.6 + y], [3, 13 + y]]), mane, { r: 5 }); if (d === 0) { s.put(s.blob([[3.4, 5.4 + y], [8, 3 + y], [12.6, 5.4 + y], [12, 10 + y], [8, 12 + y], [4, 10 + y]]), fur, { r: 5, bias: .1 }); s.rect(5, 6 + y, 1, 2, '#2a1830').rect(10, 6 + y, 1, 2, '#2a1830').rect(6, 9 + y, 4, 2, '#fff0d0').rect(7, 8 + y, 2, 1, '#3a1820'); } if (d === 1) { s.put(s.blob([[2, 6 + y], [5, 3 + y], [9, 5 + y], [9, 10 + y], [5, 12 + y], [1, 10 + y]]), fur, { r: 4, bias: .1 }); s.rect(5, 6 + y, 1, 2, '#2a1830').rect(1, 9 + y, 3, 2, '#fff0d0').set(1, 8 + y, '#3a1820'); } s.put(s.ell(3, 1.4 + y, 1.6), fur, { r: 2 }); s.put(s.ell(13, 1.4 + y, 1.6), fur, { r: 2 }); } },
    /* 町の人 */
    ojii: { hair: R('#4a4a5c #8c8ca0 #c0c0d0 #e8e8f0 #ffffff'), robe: R('#1c3440 #2c5c68 #44888c #78b8ac #c0e4d0'), eye: '#3a3a5c', fore: function (s, d, y) { if (d === 0) s.put(s.blob([[4.6, 10 + y], [11.4, 10 + y], [10.4, 15 + y], [8, 18 + y], [5.6, 15 + y]]), C.white, { r: 3 }); } },
    musume: { hair: R('#2c1a2c #5a2e44 #8c4a58 #c07870 #f0b0a0'), long: 1, robe: R('#5a2418 #a04a2c #dc7c40 #f8b468 #ffe0a8'), eye: '#7a3a24', fore: function (s, d, y) { if (d === 0) s.rect(5, 15 + y, 6, 6, '#fff0de').rect(5, 20 + y, 6, 1, '#f0b698'); } },
    kodomo: { hair: R('#38281c #6c5030 #a48048 #d4b070 #f4dca4'), body: R('#1c4028 #2e6c3c #4c9c50 #8ccc6c #d0f4a0'), belt: '#5e3322', eye: '#2e6c3c' },
    shounin: { hair: R('#1c1420 #38283c #5c4458 #887080 #c0a8b0'), body: R('#4a2c14 #8a5a24 #c89038 #f0c460 #fff0a8'), belt: '#8c1c2c', front: '#fff0de', eye: '#38283c', hat: function (s, d, y) { s.put(s.blob([[2.6, 3 + y], [4, -2 + y], [12, -2 + y], [13.4, 3 + y], [8, 2.4 + y]]), C.red, { r: 3 }); } },
    gakusei: { hair: R('#142048 #26408c #4470c8 #80a8ec #c8e0ff'), robe: R('#1e1a3c #3a3568 #5a5498 #8882c8 #c4c0f0'), eye: '#26408c', skin: C.skin2, fore: function (s, d, y) { if (d === 0) s.rect(7, 13 + y, 2, 3, '#f9cc4c').line(3, 21, 12, 21, '#f9cc4c'); if (d === 0) s.put(s.poly([[4, 16 + y], [9, 16 + y], [9, 20 + y], [4, 20 + y]]), C.red, { r: 2 }); } },
    heishi: { hair: brn, body: R('#142c50 #245088 #4080c0 #80b8e8 #d0ecff'), boot: C.steel, belt: '#dc942c', eye: '#3a3a5c', hat: function (s, d, y) { s.put(s.blob([[1.6, 5 + y], [3, 0 + y], [8, -2 + y], [13, 0 + y], [14.4, 5 + y], [8, 3.4 + y]]), C.steel, { r: 4 }); s.rect(7, -4 + y, 2, 2, '#c8343a'); }, fore: function (s, d, y) { if (d !== 3) s.line(1, 2 + y, 1, 22, '#8a5430').rect(0, -1 + y, 3, 3, '#b0bfd4').set(1, -2 + y, '#f2f8ff'); } }
  };
  return { get: function (id, d, f) { return w(P[id], d, f); }, people: [['ojii', '長老'], ['musume', '宿の人'], ['kodomo', '子ども'], ['shounin', '道具屋'], ['gakusei', '魔法の生徒'], ['heishi', '門番']] };
})();
if (typeof module !== 'undefined') module.exports = WALK;
