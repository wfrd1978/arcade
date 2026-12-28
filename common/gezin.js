/**
 * Gezinslaag: menuknop en speeltijd-bewaking. Geen netwerk, geen tracking:
 * alles blijft in localStorage op dit apparaat.
 */
'use strict';
// Geluid op iPhone/iPad: Safari start geluid pas na een afgeronde tik (touchend/click) en
// dempt webgeluid in de stille modus. We onthouden elke AudioContext, maken ze wakker bij
// iedere tik en vragen (waar mogelijk) om 'afspelen' zodat de stille modus geen geluid wegneemt.
(() => {
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC || AC.__gz) return;
  const list = [];
  function GzAC(opts) { const c = opts ? new AC(opts) : new AC(); list.push(c); return c; }
  GzAC.prototype = AC.prototype; GzAC.__gz = true;
  window.AudioContext = GzAC; if (window.webkitAudioContext) window.webkitAudioContext = GzAC;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  const unlock = () => list.forEach(c => {
    if (c.state !== 'running') { try { c.resume(); } catch (e) {} }
    if (!c.__gzKick) { try { const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); c.__gzKick = 1; } catch (e) {} }
  });
  ['touchend', 'click', 'pointerup', 'keydown'].forEach(ev => addEventListener(ev, unlock, {capture: true, passive: true}));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) list.forEach(c => { if (c.state === 'interrupted' || c.state === 'suspended') { try { c.resume(); } catch (e) {} } }); });
})();
{
  const store = {
    get(k, d) { try { const v = localStorage.getItem('gezin.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('gezin.' + k, JSON.stringify(v)); } catch (e) {} }
  };

  function minutesLeft() {
    const limit = store.get('limit', 30);
    if (!limit) return Infinity;
    return limit - (Date.now() - store.get('start', Date.now())) / 60000;
  }

  // Tijdens een pauze kan er niet gespeeld worden.
  if (store.get('lockUntil', 0) > Date.now()) location.replace('../index.html');

  // Laatst gespeeld onthouden (voor "Verder spelen" op het startscherm).
  try { const slug = location.pathname.split('/').filter(Boolean).slice(-2, -1)[0]; if (slug) { const r = store.get('recent', []).filter(x => x !== slug); r.unshift(slug); store.set('recent', r.slice(0, 8)); } } catch (e) {}

  // Geen knip/plak-menu of tekstselectie bij tikken en vasthouden.
  const st = document.createElement('style');
  st.textContent = `html,body,*{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
input,textarea,[contenteditable]{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
html,body{touch-action:manipulation}\ninput,textarea,select{font-size:16px}
#gz-bar #gz-home{position:fixed;z-index:9999;left:max(10px,env(safe-area-inset-left));top:max(10px,env(safe-area-inset-top));width:50px;height:50px;border-radius:16px;padding:0;margin:0;color:#fff;display:grid;place-items:center;font-size:26px;line-height:1;text-decoration:none;background:rgba(8,10,28,.78);border:2px solid rgba(255,255,255,.45);box-shadow:0 4px 14px rgba(0,0,0,.45);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
#gz-bar #gz-home:active{transform:scale(.92)}
#gz-bar #gz-time{position:fixed;z-index:9998;left:calc(max(10px,env(safe-area-inset-left)) + 60px);top:calc(max(10px,env(safe-area-inset-top)) + 14px);font:700 13px 'Chakra Petch',system-ui,sans-serif;color:#fff;background:rgba(8,10,28,.6);padding:4px 10px;border-radius:99px;pointer-events:none}
#gz-bar #gz-time:empty{display:none}
.gz-help-btn{display:inline-flex;align-items:center;gap:6px;margin:8px auto 0;padding:8px 14px;border-radius:99px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff;font:700 14px 'Chakra Petch',system-ui,sans-serif;cursor:pointer}
.gz-help-hide{display:none!important}
.screen{justify-content:flex-start!important;padding-top:calc(env(safe-area-inset-top) + 70px)!important}
.screen>.card{margin-top:auto;margin-bottom:auto}`;
  document.head.appendChild(st);
  // Niet per ongeluk inzoomen (dubbeltik of knijpen).
  ['gesturestart', 'gesturechange'].forEach(ev => document.addEventListener(ev, e => e.preventDefault(), {passive: false}));
  document.addEventListener('dblclick', e => e.preventDefault(), {passive: false});
  document.addEventListener('contextmenu', e => { if (!(e.target.closest && e.target.closest('input,textarea'))) e.preventDefault(); });

  window.addEventListener('DOMContentLoaded', () => {
    const bar = document.createElement('div');
    bar.id = 'gz-bar';
    bar.style.cssText = 'display:contents';
    const back = document.createElement('a');
    back.id = 'gz-home';
    back.href = '../index.html';
    back.textContent = '🏠';
    back.setAttribute('aria-label', 'Naar het begin');
    const time = document.createElement('span');
    time.id = 'gz-time';
    bar.append(back, time);
    document.body.prepend(bar);

    // Lange uitleg verstoppen achter een knopje.
    document.querySelectorAll('.help, .how, p.hint, .panel > p').forEach(el => {
      if (el.dataset.gzDone || el.textContent.trim().length < 50) return;
      el.dataset.gzDone = 1; el.classList.add('gz-help-hide');
      const b = document.createElement('button'); b.type = 'button'; b.className = 'gz-help-btn'; b.textContent = '❓ Hoe werkt het?';
      b.onclick = () => { const h = el.classList.toggle('gz-help-hide'); b.textContent = h ? '❓ Hoe werkt het?' : '✕ Sluit uitleg'; };
      el.parentNode.insertBefore(b, el);
    });

    const tick = () => {
      const m = minutesLeft();
      if (m === Infinity) { time.textContent = ''; return; }
      if (m <= 0) {
        store.set('lockUntil', Date.now() + store.get('pause', 30) * 60000);
        location.href = '../index.html';
        return;
      }
      time.textContent = m < 1 ? 'Nog even…' : 'Nog ' + Math.ceil(m) + ' min';
    };
    tick();
    setInterval(tick, 15000);
  });
}

// Offline-versie: registreer de service worker ook als iemand direct een spel opent.
try { const src = document.currentScript && document.currentScript.src; if (src && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register(new URL('../sw.js', src)).then(r => r.update && r.update()).catch(() => {});
  // Komt er een nieuwe versie binnen, laad dan één keer opnieuw zodat je meteen de nieuwste spellen hebt.
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!had) return; try { if (sessionStorage.getItem('gz.upd')) return; sessionStorage.setItem('gz.upd', '1'); } catch (e) {} location.reload(); }); } catch (e) {}
