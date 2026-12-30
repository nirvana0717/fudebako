/* ドット絵の道具箱。形（マスク）に、左上からの光で段かげを付けて置く。
   色は「暗い→明るい」の色の列（ランプ）。ランプの0番はりんかくの色。 */
var DOT = (function () {
  function rgb(h) { return parseInt(h.slice(1), 16); }
  function Ramp(s) { return s.split(' ').map(function (h) { return rgb(h[0] === '#' ? h : '#' + h); }); }
  function Sp(w, h, ox, oy) { this.w = w; this.h = h; this.ox = ox || 0; this.oy = oy || 0; /* 描く時の ずらし */ this.p = new Int32Array(w * h).fill(-1); }
  var P = Sp.prototype;
  P.set = function (x, y, c) { x = Math.floor(x) + this.ox; y = Math.floor(y) + this.oy; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.p[y * this.w + x] = typeof c === 'string' ? rgb(c) : c; return this; };
  P.get = function (x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? -1 : this.p[y * this.w + x]; };
  P.rect = function (x, y, w, h, c) { for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) this.set(x + i, y + j, c); return this; };
  P.line = function (x0, y0, x1, y1, c) { var n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (var i = 0; i <= n; i++) this.set(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), c); return this; };
  /* 文字の絵を置く。 map: 文字→色。空白は透明 */
  P.txt = function (x, y, rows, map) { for (var j = 0; j < rows.length; j++) for (var i = 0; i < rows[j].length; i++) { var c = map[rows[j][i]]; if (c !== undefined) this.set(x + i, y + j, c); } return this; };
  P.blit = function (s, x, y, flip) { for (var j = 0; j < s.h; j++) for (var i = 0; i < s.w; i++) { var c = s.p[j * s.w + (flip ? s.w - 1 - i : i)]; if (c >= 0) this.set(x + i, y + j, c); } return this; };
  P.flip = function () { var o = new Sp(this.w, this.h); o.blit(this, 0, 0, true); return o; };
  P.map = function (f) { var o = new Sp(this.w, this.h); for (var i = 0; i < this.p.length; i++) o.p[i] = this.p[i] < 0 ? -1 : f(this.p[i], i % this.w, (i / this.w) | 0); return o; };

  /* ---- 形 ---- */
  function M(s, f) { var w = s.w, h = s.h, m = new Uint8Array(w * h); for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (f(x + .5 - s.ox, y + .5 - s.oy)) m[y * w + x] = 1; return m; }
  function inPoly(pt, x, y) { var c = false; for (var i = 0, j = pt.length - 1; i < pt.length; j = i++) { var a = pt[i], b = pt[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
  function pts(s) { return s.trim().split(/\s+/).map(function (q) { var a = q.split(','); return [+a[0], +a[1]]; }); }
  function curve(pt, closed) { var o = [], n = pt.length; for (var i = 0; i < (closed ? n : n - 1); i++) { var g = function (k) { return closed ? pt[(k + n) % n] : pt[Math.max(0, Math.min(n - 1, k))]; }; var a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); for (var k = 0; k < 6; k++) { var t = k / 6, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(function (q) { return .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3); })); } } if (!closed) o.push(pt[n - 1]); return o; }
  P.poly = function (s) { var q = typeof s === 'string' ? pts(s) : s; return M(this, function (x, y) { return inPoly(q, x, y); }); };
  P.blob = function (s) { return this.poly(curve(typeof s === 'string' ? pts(s) : s, true)); };
  P.ell = function (cx, cy, rx, ry) { return M(this, function (x, y) { x = (x - cx) / rx; y = (y - cy) / (ry || rx); return x * x + y * y <= 1; }); };
  /* 太さの変わる線。 pt=[[x,y,r],...] */
  P.tube = function (pt, smooth) { var q = typeof pt === 'string' ? pt.trim().split(/\s+/).map(function (s) { return s.split(',').map(Number); }) : pt; if (smooth) { var c = curve(q), n = q.length - 1; q = c.map(function (p, i) { var f = i / (c.length - 1) * n, k = Math.min(n - 1, f | 0); return [p[0], p[1], q[k][2] + (q[k + 1][2] - q[k][2]) * (f - k)]; }); }
    return M(this, function (x, y) { for (var i = 0; i < q.length - 1; i++) { var a = q[i], b = q[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l)) : 0, r = a[2] + (b[2] - a[2]) * t, ex = x - a[0] - dx * t, ey = y - a[1] - dy * t; if (ex * ex + ey * ey <= r * r) return true; } return false; }); };
  function or(a) { for (var k = 1; k < arguments.length; k++) for (var i = 0; i < a.length; i++) a[i] |= arguments[k][i]; return a; }
  function cut(a, b) { for (var i = 0; i < a.length; i++) if (b[i]) a[i] = 0; return a; }
  function and(a, b) { for (var i = 0; i < a.length; i++) a[i] &= b[i]; return a; }

  var B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  /* マスクにかげを付けて置く。o: r=ふくらみの幅, bias=明るさ, dith=あみ点, flat=段, ol=りんかく(false で無し), k=光の強さ */
  P.put = function (m, ramp, o) {
    o = o || {}; var w = this.w, h = this.h, n = ramp.length, x, y, i;
    if (o.ol !== false) { var oc = o.olc === undefined ? ramp[0] : o.olc; for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; if (!m[i] && ((x && m[i - 1]) || (x < w - 1 && m[i + 1]) || (y && m[i - w]) || (y < h - 1 && m[i + w])) && !(o.keep && this.p[i] >= 0)) this.p[i] = oc; } }
    if (o.flat !== undefined) { for (i = 0; i < m.length; i++) if (m[i]) this.p[i] = ramp[o.flat]; return this; }
    var R = o.r || 6, d = new Float32Array(w * h), big = 1e6;
    for (i = 0; i < d.length; i++) d[i] = m[i] ? big : 0;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; if (!m[i]) continue; d[i] = Math.min(d[i], (x ? d[i - 1] : 0) + 1, (y ? d[i - w] : 0) + 1, (x && y ? d[i - w - 1] : 0) + 1.41, (y && x < w - 1 ? d[i - w + 1] : 0) + 1.41); }
    for (y = h - 1; y >= 0; y--) for (x = w - 1; x >= 0; x--) { i = y * w + x; if (!m[i]) continue; d[i] = Math.min(d[i], (x < w - 1 ? d[i + 1] : 0) + 1, (y < h - 1 ? d[i + w] : 0) + 1, (x < w - 1 && y < h - 1 ? d[i + w + 1] : 0) + 1.41, (y < h - 1 && x ? d[i + w - 1] : 0) + 1.41); }
    var H = new Float32Array(w * h); for (i = 0; i < H.length; i++) if (m[i]) { var q = 1 - Math.min(1, (d[i] - .3) / R); H[i] = Math.sqrt(1 - q * q) * R; }
    var self = this, G = function (x, y) { return x < 0 || y < 0 || x >= w || y >= h ? 0 : H[y * w + x]; };
    var L = o.l || [-.52, -.68, .52], k = o.k || 1, bias = o.bias || 0;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) { i = y * w + x; if (!m[i]) continue;
      var gx = (G(x + 1, y - 1) + 2 * G(x + 1, y) + G(x + 1, y + 1) - G(x - 1, y - 1) - 2 * G(x - 1, y) - G(x - 1, y + 1)) / 8, gy = (G(x - 1, y + 1) + 2 * G(x, y + 1) + G(x + 1, y + 1) - G(x - 1, y - 1) - 2 * G(x, y - 1) - G(x + 1, y - 1)) / 8;
      var il = 1 / Math.sqrt(gx * gx + gy * gy + 1), v = (-gx * L[0] - gy * L[1] + L[2]) * il * k * .62 + .3 + bias;
      if (o.f) v += o.f(x, y); if (o.dith) v += (B4[(y & 3) * 4 + (x & 3)] / 16 - .47) * o.dith;
      self.p[i] = ramp[Math.max(1, Math.min(n - 1, 1 + Math.floor(v * (n - 1))))]; }
    return this;
  };
  /* すでに絵がある所だけ色をぬる（もようや よごれ） */
  P.over = function (m, c) { for (var i = 0; i < m.length; i++) if (m[i] && this.p[i] >= 0) this.p[i] = typeof c === 'string' ? rgb(c) : c; return this; };
  P.mul = function (m, f, tint) { for (var i = 0; i < m.length; i++) if (m[i] && this.p[i] >= 0) this.p[i] = mix(this.p[i], tint === undefined ? 0x1a1440 : tint, f); return this; };
  function mix(a, b, t) { var r = (a >> 16) + ((b >> 16) - (a >> 16)) * t, g = (a >> 8 & 255) + ((b >> 8 & 255) - (a >> 8 & 255)) * t, l = (a & 255) + ((b & 255) - (a & 255)) * t; return (Math.round(r) << 16) | (Math.round(g) << 8) | Math.round(l); }
  function rnd(s) { return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  P.toRGBA = function (out) { out = out || new Uint8ClampedArray(this.w * this.h * 4); for (var i = 0; i < this.p.length; i++) { var c = this.p[i]; if (c >= 0) { out[i * 4] = c >> 16; out[i * 4 + 1] = c >> 8 & 255; out[i * 4 + 2] = c & 255; out[i * 4 + 3] = 255; } else out[i * 4 + 3] = 0; } return out; };
  return { Sp: Sp, Ramp: Ramp, rgb: rgb, or: or, cut: cut, and: and, mix: mix, rnd: rnd, pts: pts, curve: curve };
})();
if (typeof module !== 'undefined') module.exports = DOT;
