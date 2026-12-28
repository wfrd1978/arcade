// Gedeelde hulpjes voor de partyspellen: spelerslijst, geluid, avatars.
window.Party = (() => {
  const COLORS = ['#ff2a4a', '#22e6ff', '#ffc23a', '#9dff3a', '#b07bff', '#ff7a1a', '#ff6ad5', '#19e0a5', '#ffffff', '#5a8cff'];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const get = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } };
  const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  function players() { return get('party.players', null) || get('verrader.players', null) || ['Speler 1', 'Speler 2', 'Speler 3', 'Speler 4']; }
  function savePlayers(p) { set('party.players', p); set('verrader.players', p); }
  function clean(list) {
    const names = new Set();
    return list.map((p, i) => (p || '').trim() || 'Speler ' + (i + 1)).map(p => { let n = p, k = 2; while (names.has(n)) n = p + ' ' + k++; names.add(n); return n; });
  }
  const avatar = (i, name, cls) => `<span class="av ${cls || ''}" style="background:${COLORS[i % COLORS.length]}">${esc((name || '?').trim().charAt(0).toUpperCase())}</span>`;

  // Spelerseditor: tekent in el, roept onChange aan na wijziging
  function editor(el, min, max, onChange) {
    let list = players();
    const draw = () => {
      el.innerHTML = list.map((p, i) => `<div class="pl">${avatar(i, p)}<input data-i="${i}" maxlength="14" value="${esc(p)}" aria-label="Naam speler ${i + 1}" autocomplete="off">${list.length > min ? `<button class="x" data-del="${i}" aria-label="Verwijder">×</button>` : ''}</div>`).join('')
        + (list.length < max ? `<div class="row"><button class="ghost" data-add>+ Speler toevoegen</button></div>` : '');
    };
    el.addEventListener('input', e => { const i = +e.target.dataset.i; list[i] = e.target.value; savePlayers(list); e.target.previousElementSibling.outerHTML = avatar(i, list[i]); onChange && onChange(list); });
    el.addEventListener('click', e => {
      if (e.target.closest('[data-del]')) { list.splice(+e.target.closest('[data-del]').dataset.del, 1); savePlayers(list); draw(); onChange && onChange(list); }
      else if (e.target.closest('[data-add]')) { list.push('Speler ' + (list.length + 1)); savePlayers(list); draw(); onChange && onChange(list); const inp = el.querySelector(`[data-i="${list.length - 1}"]`); if (inp) { inp.focus(); inp.select(); } }
    });
    while (list.length < min) list.push('Speler ' + (list.length + 1));
    draw();
    return { get: () => { list = clean(list); savePlayers(list); return list.slice(); } };
  }

  let ac = null;
  function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } else if (ac.state === 'suspended') ac.resume(); return ac; }
  function tone(f, dur, type, vol, slide, delay) {
    if (!ac) return; const t = ac.currentTime + (delay || 0), o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    g.gain.setValueAtTime(vol || 0.1, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, vol, freq) {
    if (!ac) return; const n = ac.sampleRate * dur, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    f.type = 'lowpass'; f.frequency.value = freq || 900; s.buffer = buf; g.gain.value = vol || 0.6; s.connect(f).connect(g).connect(ac.destination); s.start();
  }
  const sfx = {
    good() { [659, 880, 1175].forEach((f, i) => tone(f, .16, 'triangle', .09, null, i * .05)); },
    skip() { tone(300, .18, 'sawtooth', .06, 180); },
    tick(hi) { tone(hi ? 1500 : 1100, .035, 'square', .05); },
    win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .3, 'sawtooth', .06, null, i * .1)); },
    boom() { noise(1.6, .9, 700); tone(80, 1.2, 'sine', .5, 30); },
    drum() { tone(70, .14, 'sine', .4, 40); }
  };
  function vibrate(p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return { esc, get, set, players, editor, avatar, audio, tone, sfx, vibrate, shuffle, COLORS };
})();
