/* 画面と音を つなぐ。曲は うらの計算係（Worker）が作り、できたら鳴らす */
(function () {
  var cvs = document.getElementById('c'), ctx = cvs.getContext('2d'), st = PAGE.st, W = 402, H = 760, D = 2;
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  SCENES.init(function (s) { var c = mk(s.w, s.h), x = c.getContext('2d'), d = x.createImageData(s.w, s.h); s.toRGBA(d.data); x.putImageData(d, 0, 0); return c; });
  function size() { D = Math.min(4, window.devicePixelRatio || 1); W = Math.min(window.innerWidth, 460); H = Math.min(window.innerHeight, 932); cvs.width = Math.round(W * D); cvs.height = Math.round(H * D); cvs.style.width = W + 'px'; cvs.style.height = H + 'px'; }

  var AC = null, out, an, src = null, gain = null, data = {}, bufs = {}, wait = null, t0 = 0, bins = new Uint8Array(64), wk = null;
  function got(id, r) { data[id] = r; st.load[id] = 1; if (st.want === id) { st.want = null; begin(id); } }
  function startWorker() { try { var code = ['s-dot', 's-music'].map(function (i) { return document.getElementById(i).textContent; }).join('\n') + '\nonmessage=function(e){var r=MUSIC.renderNow(e.data);postMessage({id:e.data,L:r.L,R:r.R,sr:r.sr,start:r.start,end:r.end,len:r.len},[r.L.buffer,r.R.buffer]);};'; wk = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))); wk.onmessage = function (e) { got(e.data.id, e.data); }; wk.onerror = function () { wk = null; slow(); }; MUSIC.ids.forEach(function (i) { wk.postMessage(i); }); } catch (e) { wk = null; slow(); } }
  /* 計算係が使えない時：画面を止めないよう 少しずつ作る */
  function slow() { var q = MUSIC.ids.filter(function (i) { return !data[i] && !bufs[i]; }), next = function () { var id = q.shift(); if (!id) return; var r = MUSIC.render(id), k = 0, step = function () { if (k < r.jobs.length) { r.jobs[k++](); setTimeout(step, 30); } else { got(id, r.fin()); setTimeout(next, 30); } }; step(); }; next(); }
  function ready() { if (!AC) { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} AC = new (window.AudioContext || window.webkitAudioContext)(); out = AC.createGain(); out.gain.value = .9; an = AC.createAnalyser(); an.fftSize = 128; an.smoothingTimeConstant = .7; out.connect(an); an.connect(AC.destination); } if (AC.state !== 'running') { var p = AC.resume(); if (p && p.catch) p.catch(function () {}); } }
  function stop() { if (!src) return; var s = src, g = gain, n = AC.currentTime; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + .18); try { s.stop(n + .2); } catch (e) {} src = gain = null; st.play = null; }
  function begin(id) { stop(); var r = data[id], b = bufs[id]; if (!b) { b = AC.createBuffer(2, r.end, r.sr); b.getChannelData(0).set(r.L); b.getChannelData(1).set(r.R); bufs[id] = b; r.L = r.R = null; } src = AC.createBufferSource(); src.buffer = b; src.loop = true; src.loopStart = r.start / r.sr; src.loopEnd = r.end / r.sr; gain = AC.createGain(); gain.gain.setValueAtTime(0, AC.currentTime); gain.gain.linearRampToValueAtTime(1, AC.currentTime + .03); src.connect(gain); gain.connect(out); src.start(); t0 = AC.currentTime; st.play = id; }
  var audio = { toggle: function (id) { ready(); if (st.play === id) { stop(); return; } if (st.want === id) { st.want = null; return; } if (data[id]) begin(id); else { stop(); st.want = id; } }, level: function () { an.getByteFrequencyData(bins); var o = []; for (var i = 0; i < 8; i++) { var a = [1, 2, 3, 4, 6, 9, 13, 19][i], b = [2, 3, 4, 6, 9, 13, 19, 28][i], m = 0; for (var k = a; k < b; k++) m = Math.max(m, bins[k]); o.push(Math.max(0, m - 70) / 170); } return o; }, pos: function () { var r = data[st.play]; return r ? (AC.currentTime - t0) % (r.len / r.sr) / (r.len / r.sr) : 0; } };
  PAGE.init(mk, audio);

  document.addEventListener('visibilitychange', function () { if (!AC) return; if (document.hidden) AC.suspend(); else if (st.play) AC.resume(); });
  cvs.addEventListener('click', function (e) { var r = cvs.getBoundingClientRect(); if (AC && st.play && AC.state !== 'running') AC.resume(); PAGE.tap(e.clientX - r.left, e.clientY - r.top); last = 0; });
  document.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { st.tab = (st.tab + (e.key === 'ArrowRight' ? 1 : 4)) % 5; st.sel = null; } });
  window.addEventListener('resize', size);
  var last = 0, bad = 0; function loop(n) { requestAnimationFrame(loop); if (n - last < 31) return; last = n; try { PAGE.draw(ctx, W, H, D, n / 1000); } catch (e) { if (!bad++) console.error(e); } }
  size(); var go = function () { if (go.done) return; go.done = 1; document.getElementById('w').remove(); requestAnimationFrame(loop); setTimeout(startWorker, 400); }; try { document.fonts.load('16px DotG', '勇者').then(go, go); } catch (e) { go(); } setTimeout(go, 2500);
})();
