// 6つ目からの お城の 強さを、平均の 回数が ねらいに なるように さがす：node tools/fit20.js 人数 どこから どこまで ねらい
const cp = require('child_process');
if (process.argv[2] === 'w') {
  const d = require('../data.js'), eco = require('../eco.js'), { Bot, POL } = require('./camp.js'); let B = [];
  const seed = q => { let z = q; eco.setRand(() => { z = (z * 1664525 + 1013904223) >>> 0; return z / 4294967296; }); };
  process.on('message', m => {
    if (m.t === 'init') { B = m.ids.map(q => { seed(q * 7919 + 13); const s = eco.fresh(), P = Object.assign({}, POL[m.p]); Bot.form(s, 0, P); for (let i = 0; i < m.from; i++) Bot.climb(s, i, P, q + 1, 30); return { q, s, P }; }); process.send({ lv: B.map(b => b.s.lv) }); }
    if (m.t === 'try') { const S = d.STAGES[m.i]; S.h = m.h; S.a = m.a; const R = B.map(b => { const s = JSON.parse(JSON.stringify(b.s)); seed(b.q * 7919 + 13 + m.i * 101); const r = Bot.climb(s, m.i, b.P, b.q + 1, m.lim || 12); return { r, s }; }); if (m.keep) R.forEach((x, j) => B[j].s = x.s); process.send({ R: R.map(x => ({ n: x.r.ok ? x.r.n : 13, L: x.r.L, t: x.r.t, lv: x.r.lv, nb: x.s.nb, pulls: x.s.pulls })) }); }
  });
} else {
  const N = +process.argv[2] || 12, F = +process.argv[3] || 5, T = +process.argv[4] || 10, G = +process.argv[5] || 4.2, P = process.argv[6] || 'ふつう', d = require('../data.js'), W = 4, C = Array.from({ length: W }, () => cp.fork(__filename, ['w']));
  const all = m => Promise.all(C.map((c, w) => new Promise(r => { c.once('message', r); c.send(typeof m === 'function' ? m(w) : m); })));
  (async () => {
    await all(w => ({ t: 'init', p: P, from: F, ids: Array.from({ length: N }, (_, q) => q).filter(q => q % W === w) })); let g = 1; const out = [];
    for (let i = F; i < T; i++) {
      const S = d.STAGES[i], k = .52; let h0 = out.length ? out[out.length - 1] * 1.12 : S.h, lo = 0, hi = 0, best = null, h = h0;
      for (let z = 0; z < 7; z++) { const R = (await all({ t: 'try', i, h, a: h * k })).flatMap(r => r.R), m = R.reduce((a, r) => a + r.n, 0) / R.length, one = R.filter(r => r.n < 2).length; const e = Math.abs(m - G) + one * .12; if (!best || e < best.e) best = { e, h, m, one }; if (Math.abs(m - G) < .35 && one < 2) break; if (m < G) lo = h; else hi = h; h = lo && hi ? Math.sqrt(lo * hi) : lo ? lo * 1.18 : hi / 1.18; }
      const h1 = +best.h.toPrecision(3), R = (await all({ t: 'try', i, h: h1, a: +(h1 * k).toPrecision(3), keep: 1, lim: 25 })).flatMap(r => r.R); out.push(h1); const av = f => R.reduce((a, r) => a + f(r), 0) / R.length;
      console.log(i + 1, d.CAS[i].n, 'h', h1, 'a', +(h1 * k).toPrecision(3), '平均', av(r => r.n).toFixed(1), Math.min(...R.map(r => r.n)) + '-' + Math.max(...R.map(r => r.n)), av(r => r.t).toFixed(0) + 's', 'Lv' + av(r => r.lv).toFixed(0), '例', R[0].L.join('>'), '|', R[1].L.join('>'));
    } process.exit();
  })();
}
