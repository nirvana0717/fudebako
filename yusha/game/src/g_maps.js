/* 地図の表。ここを よめば どこに何があるか分かる */
var MAPD = (function () {
  var U = UI, GR = MAPS.grids, TS = 'tTmw7F0RHWDEKkuyhze3lxaiI9BP46oOX';
  function clone(g) { return g.map(function (r) { return r.slice(); }); }
  function blk(L) { var o = {}; L.forEach(function (p) { for (var y = p[1]; y <= p[3]; y++) for (var x = p[0]; x <= p[2]; x++) o[x + ',' + y] = 1; }); return o; }
  function pic(k, f) { return MAPS.spr(k, f); }
  /* 宝箱：あけるまで きらきら */
  function chest(id, x, y, what, n) { return { x: x, y: y, solid: 1, verb: G.open[id] ? 'しらべる' : 'あける', draw: function (px, py, t) { var o = G.open[id]; U.img(pic('chest' + (o ? 1 : 0), function () { return TL.chest(o); }), px, py); if (!o) { var k = Math.floor(t * 3 + x) % 6; if (k < 3) { var a = [[2, 1], [12, 4], [7, -3]][k]; U.rect(px + a[0] - 1, py + a[1], 3, 1, '#fcfcfc'); U.rect(px + a[0], py + a[1] - 1, 1, 3, '#fcfcfc'); } } }, act: async function () { if (G.open[id]) { await U.say('', 'からっぽだ。'); return; } await STORY.open(id, what, n); this.verb = 'しらべる'; } }; }
  function heal(x, y, name) { return { x: x, y: y, solid: 1, verb: 'いのる', act: async function () { await STORY.spring(name); } }; }
  function sign(s) { return function () { return U.say('かんばん', s); }; }

  return {
    town: function () { var r = clone(GR.town); r[23] = 'tttttt..pppp..tttttt'.split(''); r[24] = 'ttttttttpppptttttttt'.split('');
      return { rows: r, name: 'ほしみの まち', song: 'town', solid: TS, out: 't', canHome: 0, cp: [10, 21, 3], block: blk([[8, 2, 11, 6], [9, 9, 10, 10]]), night: G.f.elder ? 0 : '#6878c8',
        exits: { '8,24': ['field', 14, 42, 0], '9,24': ['field', 14, 42, 0], '10,24': ['field', 14, 42, 0], '11,24': ['field', 14, 42, 0] },
        over: function (g, cx, cy, t) { U.img(MAPS.spr('tower', TL.tower), 136 - cx, 32 - cy); },
        objs: [{ x: 9, y: 10, solid: 0, draw: function (px, py, t) { var f = Math.floor(t * 1.6) & 1; U.img(pic('cry' + f, function () { return TL.crystal(f); }), px, py - 36 + 14); }, z: 4 }],
        look: function (c, x, y) { if ((x === 9 || x === 10) && (y === 9 || y === 10)) return function () { return STORY.crystal(); }; if (c === 'D') { if (y === 6) return x < 8 ? function () { return STORY.shop('buki'); } : function () { return STORY.shop('dougu'); }; return x < 8 ? function () { return STORY.innT(); } : function () { return STORY.mahouya(); }; } if (c === 'k') return function () { return STORY.shop('buki'); }; if (c === 'u') return function () { return STORY.shop('dougu'); }; if (c === 'y') return function () { return STORY.innT(); }; if (c === 'h') return function () { return STORY.mahouya(); }; if (y === 6 && x >= 9 && x <= 10) return function () { return STORY.tower(); }; return null; },
        npcs: [{ id: 'elder', spr: 'ojii', x: 12, y: 11, talk: STORY.elder }, { id: 'otoko', spr: 'otoko', x: 5, y: 9, wander: 2, talk: STORY.t1 }, { id: 'onna', spr: 'onna', x: 14, y: 11, wander: 1, talk: STORY.t2 }, { id: 'kodomo', spr: 'kodomo', x: 6, y: 17, wander: 2, sp: 3.5, talk: STORY.t3 }, { id: 'hei1', spr: 'heishi', x: 7, y: 20, still: 1, talk: STORY.t4 }, { id: 'hei2', spr: 'heishi', x: 12, y: 20, still: 1, talk: STORY.t5 }, { id: 'mahou', spr: 'mahou', x: 14, y: 16, talk: STORY.mahouya }, { id: 'buki', spr: 'mise', x: 4, y: 7, still: 1, talk: function () { return STORY.shop('buki'); } }] }; },

    field: function () { var r = clone(GD.FIELD); return { rows: r, name: 'たびだちの だいち', song: 'field', solid: 'mwO', out: 'w', canHome: 1,
        exits: { '14,41': ['town', 10, 22, 3], '11,19': ['cave1', 11, 22, 3], '22,15': G.f.boss ? ['cave3', 7, 3, 0] : null, '25,6': ['vill', 1, 15, 2] },
        enc: function (x, y) { return y > 33 ? 'south' : y > 19 ? 'mid' : 'north'; },
        objs: [chest('f1', 5, 40, 'yakusou', 3), chest('f2', 32, 42, 'hiisi', 2), chest('f3', 5, 30, 'gold', 45), chest('f4', 7, 24, 'tikawa'), chest('f5', 33, 27, 'seisui', 2), chest('f6', 31, 10, 'gold', 80), heal(34, 23, 'ほこら')],
        look: function (c, x, y) { if (c === 'O') return function () { return STORY.spring('ほこら'); }; return null; }, step: STORY.stepField,
        npcs: [{ id: 'turi', spr: 'ryoushi', x: 26, y: 33, d: 2, still: 1, talk: STORY.turi }, { id: 'tabi', spr: 'heishi', x: 13, y: 21, still: 1, talk: STORY.tabi }] }; },

    cave1: function () { var r = clone(GR.cave); r[15][2] = '_'; r[21][18] = '_'; r[14][18] = '_'; r[15][19] = 'd'; if (G.f.door) r[1][11] = '_';
      var ex = { '11,23': ['field', 11, 20, 0], '19,15': ['cave2', 17, 19, 1] }; if (G.f.door) ex['11,1'] = ['cave3', 7, 21, 3];
      return { rows: r, name: 'ほしふりの どうくつ', song: 'cave', solid: TS, out: '0', canHome: 1, exits: ex, enc: function (x, y) { return y < 6 ? null : 'cave'; }, objs: [chest('c1', 2, 15, 'yakusou', 2), chest('c2', 18, 21, 'gold', 60), chest('c3', 6, 3, 'seisui', 1)],
        look: function (c) { if (c === 'I') return STORY.door; if (c === 'x') return function () { return U.say('', 'すいしょうが かすかに|うたっている…'); }; if (c === '9') return function () { return STORY.pot('p1'); }; return null; }, step: STORY.stepCave1, npcs: [] }; },

    cave2: function () { var r = MAPS.grid(['RRRRRHRRRRRRRRHRRRRR', 'R_________RRR______R', 'R_________RRR______R', 'R_x_____x_RRR______R', 'R_________RRRx____xR', 'RRRR___RRRRRRRR__RRR', 'RRRR___RRRRRRRR__RRR', 'R_________RRR______R', 'R_________RHR______R', 'R____________777___R', 'R___________77777__R', 'R__RRHRR____77777__R', 'R__R00RR_____777___R', 'R__RRRRR___________R', 'R__________________R', 'R___i_____________aR', 'RRRRRRRRHRR____RRRRR', 'R_________R____R000R', 'R_________R____RRRRR', 'R__________________R', 'R_________R________R', 'R_________RRRRRRRRRR', 'RRRRRRRRRRR000000000']);
      r[19][18] = 'U'; return { rows: r, name: 'ちかの ひろま', song: 'cave', solid: TS, out: '0', canHome: 1, exits: { '18,19': ['cave1', 18, 15, 1] }, enc: function (x, y) { return y < 5 ? null : 'cave2'; },
        objs: [chest('d1', 16, 2, 'suishou'), chest('d2', 2, 18, 'inotue'), chest('d3', 2, 7, 'yakusou', 3), chest('d4', 17, 8, 'gold', 90), { x: 5, y: 1, solid: 1, verb: 'よむ', draw: function (px, py) { U.img(MAPS.tile('I', 0), px, py); }, act: STORY.tablet }],
        look: function (c) { if (c === 'x') return function () { return U.say('', 'すいしょうが ちいさく|ひかっている。'); }; return null; }, npcs: [] }; },

    cave3: function () { var r = MAPS.grid(['0000000000000000', 'RRRRHRR__RRHRRRR', 'R______________R', 'R______________R', 'R______________R', 'R______________R', 'R______________R', 'R______________R', 'Rx____________xR', 'R______________R', 'R______________R', 'Ra____________aR', 'RRRRR______RRRRR', '0000R______R0000', '0000H______H0000', '0000R______R0000', 'RRRRR______RRRRR', 'R______________R', 'R_x777_________R', 'R_x777_________R', 'R______________R', 'R______________R', 'RRRRRHR__RHRRRRR', '0000000000000000']); r[1][7] = r[1][8] = 'U'; r[22][7] = r[22][8] = '_';
      return { rows: r, name: 'まもりの ま', song: 'cave', solid: TS, out: '0', canHome: 1, noSong: 0, exits: { '7,22': ['cave1', 11, 2, 0], '8,22': ['cave1', 11, 2, 0], '7,1': ['field', 22, 14, 3], '8,1': ['field', 22, 14, 3] }, objs: [],
        look: function (c) { if (c === '7' || c === 'x') return function () { return STORY.spring('いずみ'); }; return null; }, step: STORY.stepCave3,
        npcs: [{ id: 'gor', big: 4, x: 6, y: 6, still: 1, talk: STORY.gor, draw: function (px, py, t) { var f = G.f.boss ? 0 : Math.floor(t * 1.5) & 1; U.img(BT.monSpr('gor', f), px, py - 48); if (!G.f.boss) for (var i = 0; i < 5; i++) { var a = t * 1.3 + i * 1.26; U.rect(px + 32 + Math.cos(a) * 36, py - 16 + Math.sin(a * 1.4) * 30, 4, 4, '#4428bc'); } } }] }; },

    vill: function () { var r = clone(GR.vill); return { rows: r, name: 'しおかぜの むら', song: 'village', solid: TS, out: 't', canHome: 0, cp: [2, 15, 2], block: blk([[18, 14, 20, 16]]), night: G.f.end ? '#6878c8' : 0,
        exits: { '0,15': ['field', 25, 7, 0], '0,16': ['field', 25, 7, 0], '0,17': ['field', 25, 7, 0], '0,14': null },
        over: function (g, cx, cy, t) { var f = Math.floor(t * 1.2) & 1; U.img(pic('ofune' + f, function () { return TL.oofune(f); }), 145 - cx, 302 + f - cy); }, glow: function (g, cx, cy, t) { if (!G.f.end) return; U.img(pic('toudai1', function () { return TL.toudai(1); }), 292 - cx, 194 - cy); },
        objs: [{ x: 18, y: 16, solid: 0, draw: function (px, py, t) { U.img(pic('toudai0', function () { return TL.toudai(0); }), px + 4, 17 * 16 - 78 - (16 * 16 - py)); } }, chest('v1', 20, 8, 'seisui', 2)],
        look: function (c, x, y) { if (x >= 18 && x <= 20 && y >= 14 && y <= 16) return STORY.toudai; if (c === '3') return function () { return STORY.shop('mura'); }; if (c === 'e') return x > 14 && y < 8 ? function () { return STORY.shop('mura'); } : x < 8 && y > 8 ? STORY.innV : function () { return U.say('', 'るすの ようだ。'); }; if (c === '6') return sign('ここは しおかぜの むら。|ふねと さかなが じまんです。'); if (c === 'o') return function () { return U.say('', 'つめたくて おいしい みずだ。'); }; if (c === 'P' || c === 'B') return function () { return STORY.pot('v' + x); }; return null; }, enter: STORY.enterVill,
        npcs: [{ id: 'son', spr: 'sonchou', x: 11, y: 8, talk: STORY.sonchou }, { id: 'ryo', spr: 'ryoushi', x: 5, y: 16, wander: 1, talk: STORY.v1 }, { id: 'ko', spr: 'kodomo', x: 6, y: 9, wander: 2, sp: 3.5, talk: STORY.v2 }, { id: 'on', spr: 'onna', x: 14, y: 9, wander: 1, talk: STORY.v3 }, { id: 'mi', spr: 'mise', x: 16, y: 8, still: 1, talk: function () { return STORY.shop('mura'); } }, { id: 'sen', spr: 'ryoushi', x: 7, y: 19, d: 0, still: 1, talk: STORY.sencho }] }; }
  };
})();
