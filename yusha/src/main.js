/* 画面と音を つなぐ。曲は うらの計算係（Worker）が作り、できたら鳴らす */
(function () {
  var cvs = document.getElementById('c'), ctx = cvs.getContext('2d'), st = PAGE.st, low = document.createElement('canvas'), lx = low.getContext('2d'), Z = 7, D = 3;
  function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  MAPS.init(function (s) { var c = mk(s.w, s.h), x = c.getContext('2d'), d = x.createImageData(s.w, s.h); s.toRGBA(d.data); x.putImageData(d, 0, 0); return c; });
  /* 1ドット＝画面の Z画素（整数）。横がだいたい 172ドットになる Z を えらぶ */
  function size() { D = window.devicePixelRatio || 1; var W = Math.round(Math.min(window.innerWidth, 420) * D), H = Math.round(Math.min(window.innerHeight, 932) * D); Z = Math.max(1, Math.round(W / 172)); if (Math.floor(W / Z) < 168) Z = Math.max(1, Z - 1); low.width = Math.floor(W / Z); low.height = Math.floor(H / Z); cvs.width = low.width * Z; cvs.height = low.height * Z; cvs.style.width = cvs.width / D + 'px'; cvs.style.height = cvs.height / D + 'px'; }

  var AC = null, out, src = null, gain = null, data = {}, bufs = {}, wait = null, t0 = 0, wk = null;
  function got(id, r) { data[id] = r; st.load[id] = 1; if (st.want === id) { st.want = null; begin(id); } }
  function startWorker() { try { var code = ['s-dot', 's-music'].map(function (i) { return document.getElementById(i).textContent; }).join('\n') + '\nonmessage=function(e){var r=MUSIC.renderNow(e.data);postMessage({id:e.data,L:r.L,sr:r.sr,start:r.start,end:r.end,len:r.len,lev:r.lev},[r.L.buffer]);};'; wk = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' }))); wk.onmessage = function (e) { got(e.data.id, e.data); }; wk.onerror = function () { wk = null; slow(); }; MUSIC.ids.forEach(function (i) { wk.postMessage(i); }); } catch (e) { wk = null; slow(); } }
  /* 計算係が使えない時：画面を止めないよう 少しずつ作る */
  function slow() { var q = MUSIC.ids.filter(function (i) { return !data[i] && !bufs[i]; }), next = function () { var id = q.shift(); if (!id) return; var r = MUSIC.render(id), k = 0, step = function () { if (k < r.jobs.length) { r.jobs[k++](); setTimeout(step, 30); } else { got(id, r.fin()); setTimeout(next, 30); } }; step(); }; next(); }
  function ready() { if (!AC) { try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {} AC = new (window.AudioContext || window.webkitAudioContext)(); out = AC.createGain(); out.gain.value = .9; out.connect(AC.destination); } if (AC.state !== 'running') { var p = AC.resume(); if (p && p.catch) p.catch(function () {}); } }
  function stop() { if (!src) return; var s = src, g = gain, n = AC.currentTime; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + .18); try { s.stop(n + .2); } catch (e) {} src = gain = null; st.play = null; }
  function begin(id) { stop(); var r = data[id], b = bufs[id]; if (!b) { b = AC.createBuffer(1, r.end, r.sr); b.getChannelData(0).set(r.L); bufs[id] = b; r.L = null; } src = AC.createBufferSource(); src.buffer = b; src.loop = true; src.loopStart = r.start / r.sr; src.loopEnd = r.end / r.sr; gain = AC.createGain(); gain.gain.setValueAtTime(0, AC.currentTime); gain.gain.linearRampToValueAtTime(1, AC.currentTime + .03); src.connect(gain); gain.connect(out); src.start(); t0 = AC.currentTime; st.play = id; }
  var audio = { toggle: function (id) { ready(); if (st.play === id) { stop(); return; } if (st.want === id) { st.want = null; return; } if (data[id]) begin(id); else { stop(); st.want = id; } }, level: function () { var r = data[st.play]; if (!r) return [0, 0, 0, 0]; var p = AC.currentTime - t0, e = r.end / r.sr, L = r.len / r.sr; while (p >= e) p -= L; var k = Math.max(0, Math.floor(p * 60)); return r.lev.map(function (v) { return v[k] || 0; }); } };
  PAGE.init(audio);

  document.addEventListener('visibilitychange', function () { if (!AC) return; if (document.hidden) AC.suspend(); else if (st.play) AC.resume(); });
  cvs.addEventListener('click', function (e) { var r = cvs.getBoundingClientRect(); if (AC && st.play && AC.state !== 'running') AC.resume(); PAGE.tap((e.clientX - r.left) * D / Z, (e.clientY - r.top) * D / Z); last = 0; });
  document.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { st.tab = (st.tab + (e.key === 'ArrowRight' ? 1 : 4)) % 5; } });
  window.addEventListener('resize', size);
  var last = 0, bad = 0; function loop(n) { requestAnimationFrame(loop); if (n - last < 31) return; last = n; try { PAGE.draw(lx, low.width, low.height, n / 1000); ctx.imageSmoothingEnabled = false; ctx.drawImage(low, 0, 0, cvs.width, cvs.height); } catch (e) { if (!bad++) console.error(e); } }
  size(); var go = function () { if (go.done) return; go.done = 1; document.getElementById('w').remove(); requestAnimationFrame(loop); setTimeout(startWorker, 400); }; go();
})();
