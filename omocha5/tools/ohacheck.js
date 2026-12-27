// お話の 形を しらべる：人の 数（大きい てきの ほかは 4人まで）、いない 人の せりふ、長すぎる せりふ、お城の 数。node tools/ohacheck.js
const d = require('../data.js'), O = require('../ohanashi.js');
let ng = 0, lines = 0, max = 0; const bad = t => { ng++; console.log('だめ', t); };
const known = k => k.startsWith('f_') ? !!d.FOES[k.slice(2)] : !!d.TOY[k], boss = k => k.startsWith('f_') && d.FOES[k.slice(2)].boss;
if (O.TUBU.length !== 20) bad('音の つぶ ' + O.TUBU.length);
for (const [n, L] of [['p', O.OP], ['e', O.OE]]) {
  if (L.length !== 20) bad(n + ' ' + L.length);
  L.forEach((sc, i) => {
    let on = new Set(), note = 0; const id = n + (i + 1);
    if (sc[0][0] !== '@') bad(id + ' はじめに 場面が ない');
    for (const l of sc) {
      const c = l[0];
      if (c === '@') { on = new Set(); continue; }
      if (c === '+') { for (const k of l.slice(1)) { if (!known(k)) bad(id + ' 知らない ' + k); if (on.has(k)) bad(id + ' もう いる ' + k); on.add(k); } const s = [...on].filter(k => !boss(k)).length, b = on.size - s; if (s > 4 || b > 1) bad(id + ' 人が 多い ' + [...on]); continue; }
      if (c === '-') { for (const k of l.slice(1)) if (!on.delete(k)) bad(id + ' いない 人が 帰る ' + k); continue; }
      if (c === '!') continue;
      if (c === '♪') { note = l[1]; lines++; continue; }
      lines++; max = Math.max(max, l[1].length); if (l[1].length > 52) bad(id + ' 長い ' + l[1].length + ' ' + l[1]);
      if (c && !on.has(c)) bad(id + ' いない 人が 話す ' + c + ' ' + l[1]);
      if (l[2] && !'hsaokt'.includes(l[2])) bad(id + ' 顔 ' + l[2]);
    }
    if (n === 'e' && note !== i + 1) bad(id + ' 音の つぶ ' + note);
  });
}
console.log('せりふ', lines, '一番 長い', max, 'だめ', ng); process.exit(ng ? 1 : 0);
