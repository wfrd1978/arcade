// Gedeeld 3D-lichaam voor de Arcade-games (Three.js r128).
// Figure.make(opts) geeft een Group met userData {b, legs, arms, knees, elbows, head, chest}.
// De games zetten heupen (legs[i].rotation.x) en schouders (arms[i].rotation.x/z) zoals voorheen;
// Figure.update(fig, dt) laat daarna knieën, ellebogen, romp en hoofd natuurlijk meebewegen.
window.Figure = (() => {
  const V2 = (x, y) => new THREE.Vector2(x, y);
  const SKIN = [0xf3cfb0, 0xe0ac86, 0xc68a5e, 0x9a6440, 0x6e4529];
  const HAIR = [0x1b120c, 0x3b2414, 0x6b4423, 0xc9a26a, 0x111111, 0x8a3a1a];
  const matCache = {};
  function mat(color, rough, extra) {
    const k = color + '|' + rough + '|' + (extra ? JSON.stringify(extra) : '');
    if (!matCache[k]) matCache[k] = new THREE.MeshStandardMaterial(Object.assign({color, roughness: rough, metalness: 0}, extra || {}));
    return matCache[k];
  }
  const glowMat = c => mat(c, 0.4, {emissive: c, emissiveIntensity: 1.4});

  // Afgeronde, taps toelopende ledemaat die vanaf y=0 naar beneden hangt.
  const limbCache = {};
  function limbGeo(len, r1, r2, seg) {
    const k = [len, r1, r2].join();
    if (limbCache[k]) return limbCache[k];
    const pts = [], n = 6;
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; pts.push(V2(Math.max(0.0001, r2 * Math.sin(a)), -len - r2 * Math.cos(a) + r2 * 0.2)); }
    for (let i = 1; i <= 6; i++) { const t = i / 7; pts.push(V2(r2 + (r1 - r2) * t + Math.sin(t * Math.PI) * (r1 * 0.12), -len * (1 - t))); }
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; pts.push(V2(Math.max(0.0001, r1 * Math.cos(a)), r1 * Math.sin(a) * 0.8)); }
    return (limbCache[k] = new THREE.LatheGeometry(pts, seg || 14));
  }
  function limb(len, r1, r2, m, seg) { const me = new THREE.Mesh(limbGeo(len, r1, r2, seg), m); return me; }
  function sph(r, m, ws, hs) { return new THREE.Mesh(new THREE.SphereGeometry(r, ws || 16, hs || 12), m); }

  // Romp: lathe-profiel (taille → schouders), daarna afgeplat.
  function torsoGeo(w) {
    const p = [[0.0001, -0.02], [0.13, 0], [0.135, 0.08], [0.14, 0.18], [0.158, 0.28], [0.176, 0.36], [0.185, 0.41], [0.175, 0.45], [0.14, 0.485], [0.07, 0.505], [0.0001, 0.51]];
    return new THREE.LatheGeometry(p.map(([r, y]) => V2(r * w, y)), 20);
  }
  function pelvisGeo() {
    const p = [[0.0001, -0.1], [0.08, -0.09], [0.13, -0.06], [0.142, 0.0], [0.135, 0.08], [0.13, 0.12], [0.0001, 0.12]];
    return new THREE.LatheGeometry(p.map(([r, y]) => V2(r, y)), 20);
  }
  function shoeGeo() {
    const s = new THREE.Shape();
    s.moveTo(-0.05, 0); s.lineTo(0.17, 0); s.quadraticCurveTo(0.21, 0, 0.21, 0.035); s.quadraticCurveTo(0.2, 0.07, 0.12, 0.075);
    s.lineTo(0.0, 0.1); s.quadraticCurveTo(-0.07, 0.1, -0.07, 0.05); s.quadraticCurveTo(-0.07, 0, -0.05, 0);
    const g = new THREE.ExtrudeGeometry(s, {depth: 0.1, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 6});
    g.translate(0, 0, -0.05); g.rotateY(-Math.PI / 2);
    return g;
  }
  let SHOE = null;

  function make(o) {
    o = Object.assign({shirt: 0x1a1f3a, trim: 0x9dff3a, shorts: 0x14182e, socks: 0xffffff, shoes: 0x111111, skin: null, hair: null, hairStyle: null, keeper: false, height: 1.8, suit: false, shadow: true, build: 1, low: false}, o || {});
    const HI = !o.low;
    if (o.skin === null) o.skin = SKIN[Math.floor(Math.random() * SKIN.length)];
    if (o.hair === null) o.hair = HAIR[Math.floor(Math.random() * HAIR.length)];
    if (o.hairStyle === null) o.hairStyle = Math.floor(Math.random() * 4);
    const g = new THREE.Group(), root = new THREE.Group(), b = new THREE.Group();
    g.add(root); root.add(b); root.scale.setScalar(o.height / 1.8);
    const skin = mat(o.skin, 0.62), shirt = mat(o.shirt, 0.72), shorts = mat(o.shorts, 0.78), socks = mat(o.socks, 0.85), shoes = mat(o.shoes, 0.45), hair = mat(o.hair, 0.9), trim = glowMat(o.trim), dark = mat(0x1a1010, 0.4), white = mat(0xffffff, 0.3);
    const W = o.build;

    // Bekken + broek
    const pelvis = new THREE.Mesh(pelvisGeo(), o.suit ? shirt : shorts); pelvis.position.y = 0.9; pelvis.scale.set(W, 1, 0.78); b.add(pelvis);
    // Romp
    const chest = new THREE.Group(); chest.position.y = 0.99; b.add(chest);
    const torso = new THREE.Mesh(torsoGeo(W), shirt); torso.scale.z = 0.62; chest.add(torso);
    if (HI) { const belt = new THREE.Mesh(new THREE.TorusGeometry(0.133 * W, 0.012, 6, 24), trim); belt.rotation.x = Math.PI / 2; belt.scale.y = 0.62; belt.position.y = 0.02; chest.add(belt); }
    if (HI) { const collar = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 18), trim); collar.rotation.x = Math.PI / 2; collar.position.y = 0.5; chest.add(collar); }
    // Rugnummer-streep en schouderbies
    if (HI) { const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.34, 0.01), trim); stripe.position.set(0, 0.24, -0.118); chest.add(stripe); }
    // Nek + hoofd
    const neck = limb(0.09, 0.05, 0.055, skin, 10); neck.rotation.x = Math.PI; neck.position.y = 0.46; chest.add(neck);
    const head = new THREE.Group(); head.position.y = 0.64; chest.add(head);
    const skull = sph(0.108, skin, 22, 16); skull.scale.set(0.9, 1.06, 1); head.add(skull);
    const jaw = sph(0.08, skin, 16, 10); jaw.scale.set(0.95, 0.8, 1); jaw.position.set(0, -0.055, 0.025); head.add(jaw);
    if (HI) { const nose = sph(0.02, skin, 8, 6); nose.scale.set(0.8, 1.2, 1.1); nose.position.set(0, -0.01, 0.105); head.add(nose);
    [-1, 1].forEach(s => {
      const ear = sph(0.026, skin, 8, 6); ear.scale.set(0.5, 1, 0.8); ear.position.set(s * 0.098, 0, -0.005); head.add(ear);
      const eyeW = sph(0.017, white, 8, 6); eyeW.scale.set(1.2, 0.8, 0.6); eyeW.position.set(s * 0.038, 0.018, 0.093); head.add(eyeW);
      const eye = sph(0.01, dark, 8, 6); eye.position.set(s * 0.038, 0.018, 0.102); head.add(eye);
      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.008, 0.01), hair); brow.position.set(s * 0.04, 0.045, 0.1); brow.rotation.z = s * -0.12; head.add(brow);
    });
    const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.006, 0.01), mat(0x7a3a34, 0.6)); mouth.position.set(0, -0.06, 0.098); head.add(mouth); }
    else [-1, 1].forEach(s => { const eye = sph(0.014, dark, 6, 4); eye.position.set(s * 0.038, 0.018, 0.098); head.add(eye); });
    // Kapsel
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 12, 0, Math.PI * 2, 0, Math.PI * (o.hairStyle === 2 ? 0.62 : 0.5)), hair);
    cap.scale.set(0.93, 1.05, 1.06); cap.position.set(0, 0.012, -0.008); cap.rotation.x = -0.25; head.add(cap);
    if (o.hairStyle === 1) { const q = sph(0.07, hair, 12, 8); q.scale.set(1.2, 0.55, 1.1); q.position.set(0, 0.1, 0.03); head.add(q); }
    if (o.hairStyle === 2) { const back = sph(0.11, hair, 16, 10); back.scale.set(0.95, 1.15, 0.7); back.position.set(0, -0.03, -0.04); head.add(back); }
    if (o.hairStyle === 3) { const tail = limb(0.16, 0.035, 0.02, hair, 8); tail.position.set(0, 0.04, -0.1); tail.rotation.x = 0.5; head.add(tail); }

    // Benen: heup → knie → enkel
    const legs = [], knees = [], feet = [];
    [-1, 1].forEach(s => {
      const hip = new THREE.Group(); hip.position.set(s * 0.09 * W, 0.92, 0); b.add(hip);
      const thigh = limb(0.43, 0.085 * W, 0.058, skin); hip.add(thigh);
      const short = limb(0.2, 0.095 * W, 0.08, o.suit ? shirt : shorts); short.position.y = 0.02; hip.add(short);
      if (HI) { const sTrim = new THREE.Mesh(new THREE.TorusGeometry(0.079, 0.008, 6, 16), trim); sTrim.rotation.x = Math.PI / 2; sTrim.position.y = -0.2; hip.add(sTrim); }
      const knee = new THREE.Group(); knee.position.y = -0.44; hip.add(knee);
      const shin = limb(0.14, 0.055, 0.05, skin); knee.add(shin);
      const sock = limb(0.33, 0.06, 0.043, o.suit ? shirt : socks); sock.position.y = -0.08; knee.add(sock);
      const foot = new THREE.Group(); foot.position.y = -0.44; knee.add(foot);
      SHOE = SHOE || shoeGeo();
      const sh = new THREE.Mesh(SHOE, shoes); sh.position.set(0, -0.045, 0); sh.scale.set(o.suit ? 1.1 : 1, 1, 1); foot.add(sh);
      if (HI) { const lace = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.012, 0.03), trim); lace.position.set(0, 0.0, 0.1); lace.rotation.x = -0.35; foot.add(lace); }
      legs.push(hip); knees.push(knee); feet.push(foot);
    });

    // Armen: schouder → elleboog → hand
    const arms = [], elbows = [];
    [-1, 1].forEach(s => {
      const sh = new THREE.Group(); sh.position.set(s * 0.2 * W, 1.41, 0); b.add(sh);
      const ball = sph(0.065 * W, shirt, 12, 8); ball.scale.set(1, 0.9, 0.9); sh.add(ball);
      const upper = limb(0.28, 0.052 * W, 0.042, skin); sh.add(upper);
      const sleeve = limb(o.keeper || o.suit ? 0.28 : 0.14, 0.064 * W, 0.054, shirt); sleeve.position.y = 0.01; sh.add(sleeve);
      if (HI && !o.keeper && !o.suit) { const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.008, 6, 14), trim); cuff.rotation.x = Math.PI / 2; cuff.position.y = -0.14; sh.add(cuff); }
      const elbow = new THREE.Group(); elbow.position.y = -0.29; sh.add(elbow);
      elbow.add(limb(0.25, 0.042, 0.032, o.keeper || o.suit ? shirt : skin));
      const hand = o.keeper ? sph(0.065, mat(0xf4f4f4, 0.5), 12, 8) : sph(0.042, skin, 10, 8);
      hand.scale.set(o.keeper ? 1 : 0.8, o.keeper ? 1.2 : 1.25, o.keeper ? 0.6 : 0.6); hand.position.y = -0.3; elbow.add(hand);
      if (o.keeper) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 14), trim); band.rotation.x = Math.PI / 2; band.position.y = -0.25; elbow.add(band); }
      arms.push(sh); elbows.push(elbow);
    });

    if (o.shadow) {
      const sh = new THREE.Mesh(new THREE.CircleGeometry(0.32, 20), new THREE.MeshBasicMaterial({color: 0, transparent: true, opacity: 0.38, depthWrite: false}));
      sh.rotation.x = -Math.PI / 2; sh.position.y = 0.012; root.add(sh); g.userData.blob = sh;
    }
    g.traverse(m => { if (m.isMesh) m.frustumCulled = true; });
    Object.assign(g.userData, {b, legs, arms, knees, elbows, feet, head, chest, root, prev: [0, 0], kneeS: [0.1, 0.1], t: Math.random() * 10, opts: o});
    return g;
  }

  // Secundaire beweging, na het zetten van heupen en schouders aanroepen.
  function update(fig, dt, o) {
    const u = fig.userData; if (!u.legs || !dt) return;
    o = o || {};
    u.t += dt;
    for (let i = 0; i < 2; i++) {
      const hip = u.legs[i].rotation.x, vel = (hip - u.prev[i]) / dt; u.prev[i] = hip;
      // Knie buigt als het been naar voren zwaait (hersteltfase) en bij landen/hurken.
      let target = Math.min(1.9, Math.max(0, -vel * 0.17)) + 0.08 + (o.crouch || 0) * 0.9 + (o.air ? 0.7 + i * 0.4 : 0);
      if (hip > 0.2) target += hip * 0.5; // been achter: hiel omhoog
      u.kneeS[i] += (target - u.kneeS[i]) * Math.min(1, dt * 18);
      u.knees[i].rotation.x = u.kneeS[i];
      u.feet[i].rotation.x = -Math.min(0.6, u.kneeS[i] * 0.35) + (o.air ? 0.3 : 0) - hip * 0.25;
    }
    for (let i = 0; i < 2; i++) {
      const sw = u.arms[i].rotation.x;
      const bend = o.armsBend !== undefined ? o.armsBend : 0.35 + Math.min(1, Math.abs(sw)) * 0.9 + (o.run || 0) * 0.5;
      u.elbows[i].rotation.x = -bend;
    }
    // Romp draait tegen de heupen in, hoofd blijft rustig vooruit kijken.
    const twist = (u.legs[0].rotation.x - u.legs[1].rotation.x) * 0.14;
    u.chest.rotation.y = twist;
    u.chest.rotation.x = (o.lean || 0) * 0.6;
    u.head.rotation.y = -twist * 0.9;
    u.head.rotation.x = -(o.lean || 0) * 0.5 + (o.look || 0);
    // Ademhalen als stilstaand
    const breathe = Math.sin(u.t * 2.2) * 0.012 * (1 - Math.min(1, o.run || 0));
    u.chest.scale.set(1 + breathe, 1 + breathe * 0.6, 1 + breathe);
    if (u.blob) { u.blob.position.y = 0.012 - fig.position.y + (o.ground || 0); u.blob.material.opacity = Math.max(0.08, 0.38 - Math.max(0, fig.position.y - (o.ground || 0)) * 0.12); }
  }
  return {make, update, SKIN, HAIR};
})();
