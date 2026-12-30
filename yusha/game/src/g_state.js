/* 冒険の きろく（セーブ）と 強さの計算 */
var G = null;
var ST = (function () {
  var KEY = 'yusha-rpg-1-', mem = {};
  function put(k, v) { mem[k] = v; try { localStorage.setItem(KEY + k, v); } catch (e) {} }
  function get(k) { try { var v = localStorage.getItem(KEY + k); if (v !== null) return v; } catch (e) {} return mem[k] || null; }
  function mk(id, lv) { var m = { id: id, lv: lv, exp: GD.EXP[lv], hp: 1, mp: 1, eq: id === 'yusha' ? { w: 'kiken', s: null, a: 'nuno', r: null } : { w: 'kitue', s: null, a: 'houi', r: null }, psn: 0 }; var s = calc(m); m.hp = s.mhp; m.mp = s.mmp; return m; }
  /* 力と守り＝自分の強さ、atk と dfn＝装備を足した 攻撃力と防御力 */
  function calc(m, eq) { var q = GD.GROW[m.id], l = m.lv - 1, e = eq || m.eq, f = function (a) { return Math.floor(a[0] + a[1] * l); }, o = { mhp: f(q.hp), mmp: f(q.mp), str: f(q.str), def: f(q.def), spd: f(q.spd), heal: 1 }, w = 0, d = 0; ['w', 's', 'a', 'r'].forEach(function (k) { var i = e[k] && GD.GEAR[e[k]]; if (!i) return; if (k === 'w') w += i.v; else d += i.v; o.str += i.str || 0; o.mmp += i.mp || 0; if (i.light) o.light = 1; if (i.heal) o.heal = i.heal; }); o.atk = o.str + w; o.dfn = o.def + d; return o; }
  function name(m) { return GD.GROW[m.id].name; }
  function spells(m) { var o = [], L = GD.LEARN[m.id]; for (var i = 1; i <= m.lv; i++) if (L[i]) o = o.concat(L[i]); return o; }
  function fresh() { return { v: 1, party: [mk('yusha', 1)], gold: 0, items: { yakusou: 3 }, gear: { kiken: 1, nuno: 1 }, f: {}, open: {}, book: {}, map: 'town', x: 10, y: 12, d: 3, home: 'town', time: 0, steps: 0, n: { win: 0, lose: 0, flee: 0 }, yoke: 0, mini: 0 }; }
  function save(slot) { if (!G) return false; put(slot, JSON.stringify(G)); return true; }
  function read(slot) { var s = get(slot); if (!s) return null; try { var o = JSON.parse(s), b = fresh(); if (!o || !o.party || !o.party.length) return null; for (var k in b) if (o[k] === undefined) o[k] = b[k]; o.party.forEach(function (m) { var c = calc(m); m.hp = Math.max(1, Math.min(c.mhp, m.hp | 0)); m.mp = Math.max(0, Math.min(c.mmp, m.mp | 0)); }); return o; } catch (e) { return null; } }
  function rest() { G.party.forEach(function (m) { var c = calc(m); m.hp = c.mhp; m.mp = c.mmp; m.psn = 0; }); }
  function add(t, id, n) { G[t][id] = Math.max(0, (G[t][id] || 0) + (n === undefined ? 1 : n)); if (!G[t][id]) delete G[t][id]; }
  function levels(m) { var o = []; while (m.lv < GD.MAXLV && m.exp >= GD.EXP[m.lv + 1]) { var a = calc(m); m.lv++; var b = calc(m), L = GD.LEARN[m.id][m.lv]; m.hp = m.hp > 0 ? m.hp + b.mhp - a.mhp : 0; m.mp += b.mmp - a.mmp; o.push({ m: m, a: a, b: b, lv: m.lv, sp: L ? [].concat(L) : [] }); } return o; }
  function set(k, v) { SET[k] = v; put('set', JSON.stringify(SET)); SND.vol(); }
  function loadSet() { try { var o = JSON.parse(get('set') || '{}'); for (var k in SET) if (typeof o[k] === 'number' && o[k] >= 0 && o[k] <= 5) SET[k] = o[k]; } catch (e) {} if (SET.text < 1 || SET.text > 3) SET.text = 2; if (SET.battle < 1 || SET.battle > 3) SET.battle = 2; }
  function wipe() { ['auto', 'rec'].forEach(function (k) { delete mem[k]; try { localStorage.removeItem(KEY + k); } catch (e) {} }); }
  return { mk: mk, calc: calc, name: name, spells: spells, fresh: fresh, save: save, read: read, rest: rest, add: add, levels: levels, set: set, loadSet: loadSet, wipe: wipe, put: put, get: get };
})();
