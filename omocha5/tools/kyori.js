// 役ごとの 敵からの 距離と 混みぐあいを 測る：node tools/kyori.js [フォルダ] [人数]
const dir = process.argv[2] || __dirname + '/..', N = +process.argv[3] || 2;
const { Bot } = require(require('path').resolve(dir) + '/tools/camp.js');
Bot.auto = 1;
const A = {}, add = (k, v) => { const a = A[k] = A[k] || []; a.push(v); };
let ov = 0, on = 0, hn = 0, ht = 0, idle = {}, wt = {}, on2 = 0, rows = 0;
const NM = { u: '1盾', b: '2剣', s: '3弓・魔法', c: '4大砲', h: '5回復' }, X = {};
const play0 = Bot.play;
Bot.play = (S, P) => {
  const st = S.step.bind(S); let n = 0;
  S.step = dt => {
    st(dt); if (S.over || S.mv > 0 || S.offer || ++n % 20) return;
    const L = S.live().filter(e => !S.behind(e)), F = S.fort && !S.fort.dead ? S.fort : null, near = [];
    for (const h of [...S.H, ...S.T.map(t => Object.assign({ cap: 1 }, t, { ro: t.def.ro }))]) {
      if (h.out || h.y > 33.5) continue;
      let d = 99; for (const e of L) d = Math.min(d, Math.hypot(e.x - h.x, e.y - h.y) - e.r); if (F) d = Math.min(d, h.y - F.y - F.r);
      if (!(d <= 14)) continue; const k = (h.cap ? '隊長 ' : '') + NM[h.ro]; add(k, d);
      if (!h.cap) { rows++; const fr = h.y < S.fy + 14; if (!fr) continue; wt[k] = (wt[k] || 0) + 1; if (h.d.dmg && !h.tg) idle[k] = (idle[k] || 0) + 1; near.push(h); }
    }
    for (let i = 0; i < near.length; i++) { on++; let c = 0; for (const b of near) if (b !== near[i] && Math.hypot(b.x - near[i].x, b.y - near[i].y) < .62) c++; if (c) ov++; if (c > 1) on2++; }
  };
  const r = play0(S, P); for (const k in S.hc) if (TOY[k] && TOY[k].hl && !TOY[k].main) hn += S.hc[k]; ht += S.t; return r;
};
const pct = (L, p) => L[Math.min(L.length - 1, L.length * p | 0)];
const R = []; for (let q = 0; q < N; q++) R.push(Bot.one(q, { tap: .5 }, +process.argv[4] || 12));
console.log('回数', R.map(r => r.R.map(x => x.n).join(' ')).join(' | '));
for (const k of Object.keys(A).sort()) { const L = A[k].sort((a, b) => a - b); console.log(k.padEnd(8, '　'), '近い方10% ' + pct(L, .1).toFixed(1), 'まん中 ' + pct(L, .5).toFixed(1), '遠い方10% ' + pct(L, .9).toFixed(1), '2より近い ' + (100 * L.filter(d => d < 2).length / L.length).toFixed(0) + '%'); }
console.log('かさなり', (100 * ov / on).toFixed(0) + '%', '2人以上と', (100 * on2 / on).toFixed(0) + '%', '回復 1秒に', (hn / ht).toFixed(2), '相手なし', Object.keys(wt).sort().map(k => k + ' ' + (100 * (idle[k] || 0) / wt[k]).toFixed(0) + '%').join(' '));
