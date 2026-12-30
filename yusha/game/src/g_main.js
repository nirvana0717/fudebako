/* 題字の画面と、毎こまの進行。どこかで まちがいが起きても、地図か題字に もどって続けられる */
(function () {
  var cvs = document.getElementById('c'), ctx = cvs.getContext('2d'), low = document.createElement('canvas'), lx = low.getContext('2d'), Z = 7, D = 3, U = UI, VER = '0.1';
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  MAPS.init(function (s) { var c = mk(s.w, s.h), x = c.getContext('2d'), d = x.createImageData(s.w, s.h); s.toRGBA(d.data); x.putImageData(d, 0, 0); return c; });
  UI.init(mk);
  function size() { D = window.devicePixelRatio || 1; var W = Math.round(Math.min(window.innerWidth, 430) * D), H = Math.round(Math.min(window.innerHeight, 932) * D); Z = Math.max(1, Math.round(W / 172)); if (Math.floor(W / Z) < 168) Z = Math.max(1, Z - 1); low.width = Math.max(168, Math.floor(W / Z)); low.height = Math.max(270, Math.floor(H / Z)); cvs.width = low.width * Z; cvs.height = low.height * Z; cvs.style.width = cvs.width / D + 'px'; cvs.style.height = cvs.height / D + 'px'; }

  /* 大きな題字：2倍の字に ふちどり */
  function logo(s, y, c, c2) { var g = U.g, w = U.w, x0 = Math.round(w / 2 - s.length * 10); s.split('').forEach(function (ch, i) { if (ch === ' ') return; var d = FONT.D[ch], r = FONT.G[d ? d[0] : ch], x = x0 + i * 20; [[-2, 0], [2, 0], [0, -2], [0, 2], [2, 2], [0, 4]].forEach(function (o) { px(r, d, x + o[0], y + o[1], '#0000bc'); }); px(r, d, x, y, c, c2); }); function px(r, d, x, y, c, c2) { for (var b = 0; b < 7; b++) for (var a = 0; a < 7; a++) if (r[b][a] === 'x') U.rect(x + a * 2, y + b * 2, 2, 2, c2 && b > 3 ? c2 : c); if (d) [[4, -4], [6, -3], [7, -4]].forEach(function (q) { U.rect(x + q[0] * 2, y + q[1] * 2, 2, 2, c); }); } }
  function where(s) { return ({ town: 'ほしみの まち', field: 'たびだちの だいち', cave1: 'ほしふりの どうくつ', cave2: 'ちかの ひろま', cave3: 'まもりの ま', vill: 'しおかぜの むら' })[s.map] || ''; }
  function title() { SND.play('title'); var a = ST.read('auto'), r = ST.read('rec'); return U.push({ guard: .4, title: 1, draw: function (t) { var w = U.w, h = U.h, me = this, by = h - U.BOT - 4, L = []; MV.stars(w, h * .6, t); var gy = Math.round(h * .53); U.img(MAPS.spr('tower', TL.tower), w / 2 - 74, gy - 80); U.img(MAPS.spr('cry' + (Math.floor(t * 1.6) & 1), function () { return TL.crystal(Math.floor(t * 1.6) & 1); }), w / 2 + 34, gy - 44); U.rect(0, gy, w, h, U.K); U.rect(0, gy, w, 2, '#00a800'); U.img(MENU.man('yusha'), w / 2 - 8, gy - 16); MV.rays(w / 2 + 50, gy - 30, t, '#3cbcfc', 10, 24, 34); logo('ほしのしるし', Math.round(h * .11), '#fcfcfc', '#3cbcfc'); U.mid('はじまりの まちから', w / 2, Math.round(h * .11) + 32, U.Y);
      if (a) L.push(['つづきから', function () { me.done(['go', a]); }, 'Lv' + a.party[0].lv + ' ' + where(a)]); if (r) L.push(['きろくから', function () { me.done(['go', r]); }, 'Lv' + r.party[0].lv + ' ' + where(r)]); L.push([a ? 'さいしょから' : 'はじめる', async function () { if (a) { var q = await U.ask('さいしょから はじめますか？|じどうの きろくは きえます。|きろくからは のこります。'.replace('きろくからは', '「きろく」は'), ['はじめる', 'やめる']); if (q) return; } me.done(['new']); }, '']); L.push(['せってい', function () { MENU.config(); }, '']); var n = L.length, bh = Math.min(38, Math.floor((by - gy - 14) / n)), y = by - bh * n; L.forEach(function (q, i) { U.btn(16, y + i * bh, w - 32, bh - 3, q[0], q[1], { sub: q[2] && bh > 28 ? q[2] : '', k: ['つづきから', 'きろくから'].indexOf(q[0]) >= 0 ? q[0] : i === n - 1 ? 'config' : 'new', edge: i ? U.W : U.Y }); }); U.right('v' + VER, w - 3, 4, U.D); U.drawToast(); } }); }

  /* いちばん外側の流れ */
  var ep = 0, errs = [];
  async function main() { var me = ++ep; while (me === ep) { U.clear(0); WD.setBusy(0); U.fade = 0; var r = await title(); if (me !== ep) return; if (r[0] === 'new') { G = ST.fresh(); await STORY.opening(); U.push(WD.layer); U.fade = 0; await WD.run(STORY.intro); } else { G = JSON.parse(JSON.stringify(r[1])); resume(); } return; } }
  function resume() { U.clear(0); U.fade = 0; WD.setBusy(0); WD.go(G.map, G.x, G.y, G.d); U.push(WD.layer); if (G.f.start && !G.f.elder) { G.x = 9; G.y = 12; WD.go('town', 9, 12, 3); WD.run(STORY.intro).catch(oops); } }
  function oops(e) { errs.push(e); try { console.error(e && e.stack || e); } catch (x) {} if (errs.length > 40) errs.shift(); recover(); }
  var last = 0, burst = 0; function recover() { var n = Date.now(); burst = n - last < 4000 ? burst + 1 : 0; last = n; ep++; try { if (G && burst < 3) { resume(); U.toast('すこし もどって つづけます', 2.5); return; } } catch (x) { errs.push(x); } var a = burst; U.clear(0); G = null; main().catch(oops); burst = a > 6 ? 0 : a; }
  if (window.addEventListener) window.addEventListener('unhandledrejection', function (e) { oops(e.reason); });

  /* 指 */
  var dn = null; function xy(e) { var r = cvs.getBoundingClientRect(); return [(e.clientX - r.left) * D / Z, (e.clientY - r.top) * D / Z]; }
  function safe(f) { try { f(); } catch (e) { oops(e); } }
  cvs.addEventListener('pointerdown', function (e) { if (dn) return; var p = xy(e); dn = { id: e.pointerId, x: p[0], y: p[1], mv: 0 }; try { cvs.setPointerCapture(e.pointerId); } catch (x) {} var l = U.top(); if (l && l.map && !WD.busy() && p[1] < U.h - U.BOT - 38) WD.down(p[0], p[1]); if (l && l.drag) l.drag(p[0], p[1]); if (e.preventDefault) e.preventDefault(); });
  cvs.addEventListener('pointermove', function (e) { if (!dn || e.pointerId !== dn.id) return; var p = xy(e); if (Math.max(Math.abs(p[0] - dn.x), Math.abs(p[1] - dn.y)) > 9) dn.mv = 1; var l = U.top(); if (l && l.map) WD.move(p[0], p[1]); if (l && l.drag) l.drag(p[0], p[1]); });
  function up(e) { if (!dn || e.pointerId !== dn.id) return; var p = xy(e), d = dn, l = U.top(); dn = null; var st = WD.up(); safe(function () { SND.ready(); if (st || (d.mv && l && l.map)) return; U.tap(d.mv ? p[0] : d.x, d.mv ? p[1] : d.y); }); }
  cvs.addEventListener('pointerup', up); cvs.addEventListener('pointercancel', function () { dn = null; WD.up(); }); cvs.addEventListener('click', function () { safe(SND.ready); }); cvs.addEventListener('touchend', function () { safe(SND.ready); }); cvs.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  /* パソコンの矢印キー */
  var KD = { ArrowDown: 0, ArrowLeft: 1, ArrowRight: 2, ArrowUp: 3 }; document.addEventListener('keydown', function (e) { if (KD[e.key] !== undefined) { var l = U.top(); if (l && l.map && !WD.busy()) { WD.down(0, 0); var v = [[0, 9], [-9, 0], [9, 0], [0, -9]][KD[e.key]]; WD.move(v[0], v[1]); } e.preventDefault(); } if (e.key === 'Enter' || e.key === ' ') { safe(function () { var l = U.top(); SND.ready(); if (l && l.map) WD.interact(); else if (l && l.tap) l.tap(U.w / 2, U.h / 2); }); e.preventDefault(); } }); document.addEventListener('keyup', function (e) { if (KD[e.key] !== undefined) WD.up(); });
  document.addEventListener('visibilitychange', function () { SND.hide(document.hidden); if (document.hidden && G && !(BT.B && BT.B()) && !WD.busy() && G.f.elder) ST.save('auto'); prev = 0; });
  window.addEventListener('resize', size);

  var prev = 0; function loop(n) { requestAnimationFrame(loop); if (n - prev < 15) return; var dt = prev ? Math.min(.05, (n - prev) / 1000) : .016; prev = n; safe(function () { U.tick(dt); }); safe(function () { if (!U.stack.length && U.fade < 1) U.fade = 0; U.draw(lx, low.width, low.height); ctx.imageSmoothingEnabled = false; ctx.drawImage(low, 0, 0, cvs.width, cvs.height); }); }
  window.GAME = { errs: errs, resume: resume, main: main, ver: VER, oops: oops };
  ST.loadSet(); size(); document.getElementById('w').remove(); main().catch(oops); requestAnimationFrame(loop); setTimeout(function () { SND.boot(); }, 300);
})();
