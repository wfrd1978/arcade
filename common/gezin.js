/**
 * Gezinslaag: menuknop en speeltijd-bewaking. Geen netwerk, geen tracking:
 * alles blijft in localStorage op dit apparaat.
 */
'use strict';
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

  window.addEventListener('DOMContentLoaded', () => {
    const bar = document.createElement('div');
    bar.id = 'gz-bar';
    bar.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:1em';
    const back = document.createElement('a');
    back.href = '../index.html';
    back.textContent = '← Menu';
    back.style.cssText = 'color:#fff;text-decoration:none';
    const time = document.createElement('span');
    bar.append(back, time);
    document.body.prepend(bar);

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
try { const src = document.currentScript && document.currentScript.src; if (src && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register(new URL('../sw.js', src)).catch(() => {}); } catch (e) {}
