/* Opslag: bewaart gemaakte dingen (tekeningen, monsters, kapsels...) op dit apparaat in IndexedDB.
   Alles blijft lokaal. Gebruik: Opslag.put('tekening', {img, ...}) / Opslag.list('tekening') / Opslag.del(id) */
window.Opslag = (() => {
  let dbp;
  const db = () => dbp || (dbp = new Promise((ok, no) => { const r = indexedDB.open('arcade', 1); r.onupgradeneeded = () => { const s = r.result.createObjectStore('dingen', {keyPath: 'id'}); s.createIndex('soort', 'soort'); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
  const tx = (mode, fn) => db().then(d => new Promise((ok, no) => { const t = d.transaction('dingen', mode), s = t.objectStore('dingen'); const res = fn(s); t.oncomplete = () => ok(res && res.result !== undefined ? res.result : res); t.onerror = () => no(t.error); }));
  return {
    put(soort, data) { const item = Object.assign({soort, t: Date.now()}, data); if (!item.id) item.id = soort + '-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6); return tx('readwrite', s => s.put(item)).then(() => item); },
    list(soort) { return tx('readonly', s => soort ? s.index('soort').getAll(soort) : s.getAll()).then(a => (a || []).sort((x, y) => y.t - x.t)); },
    get(id) { return tx('readonly', s => s.get(id)); },
    del(id) { return tx('readwrite', s => s.delete(id)); },
    // Deel een plaatje (dataURL) via het deelmenu van de telefoon, anders downloaden.
    async share(dataUrl, name, title) {
      const blob = await (await fetch(dataUrl)).blob(), file = new File([blob], name, {type: blob.type});
      if (navigator.canShare && navigator.canShare({files: [file]})) { try { await navigator.share({files: [file], title: title || 'Gemaakt in Arcade'}); return 'shared'; } catch (e) { if (e && e.name === 'AbortError') return 'cancel'; } }
      const a = document.createElement('a'); a.href = dataUrl; a.download = name; document.body.appendChild(a); a.click(); a.remove(); return 'download';
    }
  };
})();
