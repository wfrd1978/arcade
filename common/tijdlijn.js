// Tijdlijnspel: leg kaarten in de goede volgorde van jaartal. Gebruikt Party (spelers) en een lijst {t, a?, y}.
window.Tijdlijn = function (opt) {
  const P = Party, $ = id => document.getElementById(id);
  const root = document.querySelector('main');
  let G = null, target = P.get(opt.key + '.target', 8);
  function setup() {
    root.innerHTML = `<h1>${opt.title}</h1><span class="tag">${opt.tag}</span>
      <div class="panel"><p>${opt.intro}</p></div>
      <h2>SPELERS (1 TOT 6)</h2><div class="players" id="players"></div>
      ${opt.filters ? `<h2>KAARTEN</h2><div class="chips" id="filt"></div>` : ''}
      <h2>WINNEN MET</h2><div class="chips" id="tg"></div>
      <button class="big pulse" id="go">START</button>`;
    ed = P.editor($('players'), 1, 6);
    const drawChips = () => {
      $('tg').innerHTML = [5, 8, 10].map(n => `<button data-n="${n}" aria-pressed="${n === target}">${n} kaarten</button>`).join('');
      if (opt.filters) $('filt').innerHTML = opt.filters.map((f, i) => `<button data-f="${i}" aria-pressed="${i === filt}">${f.n}</button>`).join('');
    };
    drawChips();
    $('tg').onclick = e => { const b = e.target.closest('[data-n]'); if (b) { target = +b.dataset.n; P.set(opt.key + '.target', target); drawChips(); } };
    if (opt.filters) $('filt').onclick = e => { const b = e.target.closest('[data-f]'); if (b) { filt = +b.dataset.f; P.set(opt.key + '.filt', filt); drawChips(); } };
    $('go').onclick = start;
  }
  let ed = null, filt = P.get(opt.key + '.filt', 0);
  function start() {
    P.audio();
    const pool = P.shuffle(opt.data.filter(opt.filters ? opt.filters[filt].f : () => true).slice());
    const pl = ed.get();
    G = {pl: pl.map((n, i) => ({n, i, line: [pool.pop()]})), deck: pool, turn: 0, card: null};
    turn();
  }
  function line(p, interactive) {
    const L = p.line.slice().sort((a, b) => a.y - b.y);
    let h = '<div class="tl">';
    if (interactive) h += `<button class="gap" data-g="0">＋</button>`;
    L.forEach((c, k) => { h += `<div class="tc"><b>${c.y}</b><span>${P.esc(c.t)}</span>${c.a ? `<small>${P.esc(c.a)}</small>` : ''}</div>`; if (interactive) h += `<button class="gap" data-g="${k + 1}">＋</button>`; });
    return h + '</div>';
  }
  function turn() {
    if (!G.deck.length) return finish();
    const p = G.pl[G.turn % G.pl.length]; G.card = G.deck.pop();
    root.innerHTML = `<div class="who">${P.avatar(p.i, p.n)} ${P.esc(p.n)}</div><span class="tag">${p.line.length} / ${target} KAARTEN</span>
      <div class="mystery"><small>WELK JAAR?</small><b>${P.esc(G.card.t)}</b>${G.card.a ? `<span>${P.esc(G.card.a)}</span>` : ''}
      ${opt.spotify ? `<a class="spot" target="_blank" rel="noopener" href="https://open.spotify.com/search/${encodeURIComponent(G.card.t + ' ' + (G.card.a || ''))}">▶ Laat horen in Spotify</a>` : ''}</div>
      <p class="center">Tik op het plusje waar deze kaart in jouw tijdlijn hoort.</p>${line(p, true)}`;
    root.querySelector('.tl').onclick = e => { const b = e.target.closest('[data-g]'); if (b) place(p, +b.dataset.g, b); };
    const sc = root.querySelector('.tl'); sc.scrollLeft = sc.scrollWidth / 2 - sc.clientWidth / 2;
  }
  function place(p, g, btn) {
    const L = p.line.slice().sort((a, b) => a.y - b.y), lo = g > 0 ? L[g - 1].y : -1e9, hi = g < L.length ? L[g].y : 1e9;
    const ok = G.card.y >= lo && G.card.y <= hi;
    root.querySelectorAll('.gap').forEach(x => x.disabled = true);
    if (ok) { p.line.push(G.card); P.sfx.good(); P.vibrate(30); } else { P.sfx.skip(); P.vibrate([60, 40, 60]); }
    const res = document.createElement('div'); res.className = 'res ' + (ok ? 'ok' : 'no');
    res.innerHTML = `<b>${ok ? 'GOED!' : 'MIS!'}</b><span>${P.esc(G.card.t)} is van <strong>${G.card.y}</strong></span><button class="big" id="next">${p.line.length >= target ? 'BEKIJK DE WINNAAR' : 'VOLGENDE SPELER'}</button>`;
    root.appendChild(res); res.scrollIntoView({behavior: 'smooth', block: 'center'});
    $('next').onclick = () => { if (p.line.length >= target) return finish(p); G.turn++; turn(); };
  }
  function finish(w) {
    const ranked = G.pl.slice().sort((a, b) => b.line.length - a.line.length); w = w || ranked[0];
    P.sfx.win();
    root.innerHTML = `<h1 style="font-size:46px">${P.esc(w.n).toUpperCase()}</h1><span class="tag">WINT MET ${w.line.length} KAARTEN</span>${line(w, false)}
      <div class="score">${ranked.map(p => `<div>${P.avatar(p.i, p.n)}<span>${P.esc(p.n)}</span><b>${p.line.length}</b></div>`).join('')}</div>
      <button class="big" id="again">NOG EEN KEER</button>`;
    $('again').onclick = setup;
  }
  setup();
};
