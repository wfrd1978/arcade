// Gedeelde basis voor de lees- en rekenspellen: spraak, geluid, vuurwerk, sterren en levels.
window.Learn = (() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  // ---- Spraak (Nederlands) ----
  let voice = null;
  function findVoice() { try { const vs = speechSynthesis.getVoices(); voice = vs.find(v => /nl[-_]NL/i.test(v.lang)) || vs.find(v => /^nl/i.test(v.lang)) || null; } catch (e) {} }
  try { findVoice(); speechSynthesis.onvoiceschanged = findVoice; } catch (e) {}
  function say(text, rate) {
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = 'nl-NL'; if (voice) u.voice = voice; u.rate = rate || .9; u.pitch = 1.05;
      speechSynthesis.speak(u);
    } catch (e) {}
  }

  // ---- Geluid ----
  let ac = null;
  function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } else if (ac.state === 'suspended') ac.resume(); }
  function tone(f, d, type, v, delay, slide) { if (!ac) return; const t = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'triangle'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d); g.gain.setValueAtTime(v || .1, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .05); }
  const sfx = {
    good() { [784, 988, 1319].forEach((f, i) => tone(f, .18, 'triangle', .09, i * .06)); },
    bad() { tone(220, .25, 'sawtooth', .06, 0, 140); },
    tap() { tone(660, .05, 'sine', .06); },
    pop() { tone(900, .08, 'square', .05, 0, 300); },
    win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, .3, 'triangle', .08, i * .1)); },
    star(i) { tone(880 * Math.pow(1.26, i), .3, 'triangle', .09); }
  };

  // ---- Vuurwerk / confetti ----
  let cv, cx, parts = [], running = false;
  function ensureCanvas() { if (cv) return; cv = document.createElement('canvas'); cv.className = 'fx'; document.body.appendChild(cv); cx = cv.getContext('2d'); }
  function burst(x, y, n, cols) {
    ensureCanvas(); const dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = cols || ['#ffc23a', '#22e6ff', '#ff2e88', '#3ee88a', '#ffffff', '#9b5cff'];
    for (let i = 0; i < (n || 40); i++) { const a = Math.random() * 6.28, s = 3 + Math.random() * 8; parts.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 3, life: 50 + Math.random() * 40, c: cols[i % cols.length], r: 3 + Math.random() * 4, rot: Math.random() * 6, sq: Math.random() < .5}); }
    if (!running) { running = true; requestAnimationFrame(fxLoop); }
  }
  function fxLoop() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(p => { p.x += p.vx; p.y += p.vy; p.vy += .25; p.vx *= .98; p.life--; p.rot += .2; cx.globalAlpha = Math.min(1, p.life / 30); cx.fillStyle = p.c; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot); if (p.sq) cx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); else { cx.beginPath(); cx.arc(0, 0, p.r, 0, 6.28); cx.fill(); } cx.restore(); return p.life > 0; });
    cx.globalAlpha = 1;
    if (parts.length) requestAnimationFrame(fxLoop); else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
  }
  function burstAt(el, n) { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, n); }

  // ---- Spelopzet ----
  // cfg: {id, title, sub, color, levels:[{n, d, ico}], rounds, start(level), round(level, i, api) }
  function game(cfg) {
    const root = document.querySelector('main');
    const rounds = cfg.rounds || 10;
    let level = 0, i = 0, score = 0, results = [];
    const key = 'learn.' + cfg.id;
    function menu() {
      const stars = get(key, {});
      root.innerHTML = `<h1>${esc(cfg.title)}</h1><p class="sub">${esc(cfg.sub)}</p><div class="lv">${cfg.levels.map((l, k) => `<button data-l="${k}"><span class="ico" style="background:${l.c || cfg.color}">${esc(l.ico || k + 1)}</span><span><b>${esc(l.n)}</b><small>${esc(l.d)}</small></span><span class="st">${[0, 1, 2].map(s => s < (stars[k] || 0) ? '★' : '<i>★</i>').join('')}</span></button>`).join('')}</div>`;
      root.querySelector('.lv').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; audio(); level = +b.dataset.l; startLevel(); };
      scrollTo(0, 0);
    }
    function startLevel() { i = 0; score = 0; results = []; if (cfg.start) cfg.start(level); next(); }
    function header() {
      return `<div class="top"><button class="icoBtn" data-back aria-label="Terug naar levels">‹</button><div class="dots">${Array.from({length: rounds}, (_, k) => `<i class="${k < results.length ? (results[k] ? 'ok' : 'no') : k === i ? 'cur' : ''}"></i>`).join('')}</div>${cfg.speak ? '<button class="icoBtn" data-say aria-label="Nog een keer horen">🔊</button>' : ''}</div><div class="stage" id="stage"></div>`;
    }
    function next() {
      if (i >= rounds) return end();
      root.innerHTML = header();
      root.querySelector('[data-back]').onclick = () => { try { speechSynthesis.cancel(); } catch (e) {} if (cfg.stop) cfg.stop(); menu(); };
      const stage = $('stage');
      const api = {
        stage, level, i,
        // goed/fout melden; el = aangetikt element
        answer(ok, el, wait) {
          results.push(ok); if (ok) { score++; sfx.good(); if (el) { el.classList.add('good'); burstAt(el, 30); } }
          else { sfx.bad(); if (el) el.classList.add('bad'); }
          try { navigator.vibrate && navigator.vibrate(ok ? 20 : [60, 40, 60]); } catch (e) {}
          const d = root.querySelectorAll('.dots i')[i]; if (d) d.className = ok ? 'ok' : 'no';
          setTimeout(() => { i++; next(); }, wait || (ok ? 900 : 1500));
        },
        onSay(fn) { const b = root.querySelector('[data-say]'); if (b) b.onclick = () => { audio(); fn(); }; }
      };
      cfg.round(level, i, api);
    }
    function end() {
      if (cfg.stop) cfg.stop();
      const pct = score / rounds, st = pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .4 ? 1 : 0;
      const all = get(key, {}); if (st > (all[level] || 0)) { all[level] = st; set(key, all); }
      const msg = st === 3 ? 'TOPPER!' : st === 2 ? 'GOED BEZIG!' : st === 1 ? 'NIET SLECHT!' : 'NOG EEN KEER?';
      root.innerHTML = `<div class="stage end"><div class="stars">${[0, 1, 2].map(s => s < st ? `<span style="animation-delay:${s * .25}s">★</span>` : '<i>★</i>').join('')}</div><h2>${msg}</h2><p class="sub">${score} van de ${rounds} goed</p><div style="width:100%"><button class="big" id="again">NOG EEN KEER</button><div class="row">${level < cfg.levels.length - 1 && st >= 2 ? '<button class="ghost" id="nextLv">Volgend level →</button>' : ''}<button class="ghost" id="toMenu">Levels</button></div></div></div>`;
      for (let s = 0; s < st; s++) setTimeout(() => sfx.star(s), 250 * s + 100);
      if (st >= 2) { sfx.win(); setTimeout(() => burst(innerWidth / 2, innerHeight / 3, 120), 300); }
      say(msg.toLowerCase().replace('!', '') + '. Je had er ' + score + ' goed.');
      $('again').onclick = startLevel; $('toMenu').onclick = menu;
      if ($('nextLv')) $('nextLv').onclick = () => { level++; startLevel(); };
    }
    menu();
  }

  // Knoppen met opties maken
  function options(stage, list, onPick, cols) {
    const wrap = document.createElement('div'); wrap.className = 'opts'; wrap.style.setProperty('--n', cols || list.length);
    let done = false;
    list.forEach(o => { const b = document.createElement('button'); b.className = 'opt'; b.innerHTML = o.html || esc(o.label); if (o.style) b.style.cssText += o.style; b.onclick = () => { if (done) return; audio(); const ok = onPick(o, b); if (ok !== false) { done = true; wrap.querySelectorAll('.opt').forEach(x => { if (x !== b) x.disabled = true; }); } }; wrap.appendChild(b); });
    stage.appendChild(wrap); return wrap;
  }

  return {$, esc, get, set, shuffle, pick, rnd, say, audio, tone, sfx, burst, burstAt, game, options};
})();
