/* The hidden moment: a carved maroon and gold shrine whose jali doors open as you scroll,
   revealing a gold couple in lamplight. Built entirely in code with three.js. */
import * as THREE from '/vendor/three/three.module.js';

export function cutout(src) {
  return new Promise((ok, no) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onerror = no; im.onload = () => {
    const W = im.naturalWidth, H = im.naturalHeight, c = document.createElement('canvas'); c.width = W; c.height = H;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); const D = x.getImageData(0, 0, W, H), d = D.data;
    // already transparent (a cut-out export): use it as it is
    if (d[3] < 250 || d[(W * H - 1) * 4 + 3] < 250) { ok(c); return; }
    // backdrop colour from the four corners
    let br = 0, bg = 0, bb = 0; [[2, 2], [W - 3, 2], [2, H - 3], [W - 3, H - 3]].forEach(([a, b]) => { const k = (b * W + a) * 4; br += d[k]; bg += d[k + 1]; bb += d[k + 2]; }); br /= 4; bg /= 4; bb /= 4;
    const dist = k => Math.hypot(d[k] - br, d[k + 1] - bg, d[k + 2] - bb);
    const isBg = k => { const r = d[k], g = d[k + 1], b = d[k + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b); return dist(k) < 38 || (mx - mn < 34 && mx > 165 && Math.abs((r - g) - (br - bg)) < 18); };
    const seen = new Uint8Array(W * H), q = new Int32Array(W * H); let h = 0, t = 0;
    for (let a = 0; a < W; a++) { q[t++] = a; q[t++] = (H - 1) * W + a; } for (let b = 0; b < H; b++) { q[t++] = b * W; q[t++] = b * W + W - 1; }
    while (h < t) { const p = q[h++]; if (seen[p]) continue; if (!isBg(p * 4)) continue; seen[p] = 1; d[p * 4 + 3] = 0;
      const a = p % W, b = (p / W) | 0; if (a > 0) q[t++] = p - 1; if (a < W - 1) q[t++] = p + 1; if (b > 0) q[t++] = p - W; if (b < H - 1) q[t++] = p + W; if (t > q.length - 8) { q.copyWithin(0, h, t); t -= h; h = 0; } }
    // soften the edge one pixel deep
    for (let b = 1; b < H - 1; b++) for (let a = 1; a < W - 1; a++) { const p = b * W + a; if (seen[p]) continue; if (seen[p - 1] || seen[p + 1] || seen[p - W] || seen[p + W]) d[p * 4 + 3] = Math.min(255, 90 + dist(p * 4) * 2.5); }
    x.putImageData(D, 0, 0); ok(c); }; im.src = src; });
}

export function mount(host, section, opt = {}) {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const maroon = opt.maroon ?? 0x6a1530, gold = opt.gold ?? 0xd4a54a, ivory = opt.ivory ?? 0xf6efe4;
  const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); R.outputColorSpace = THREE.SRGBColorSpace;
  R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.1; R.shadowMap.enabled = true;
  host.appendChild(R.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .1, 100);

  // warm studio reflections, generated from a tiny scene of glowing panels
  { const env = new THREE.Scene(); env.background = new THREE.Color(0x2a1410);
    [[0, 6, 4, 0xfff0d0, 6], [-5, 2, 2, 0xffc080, 3], [5, 3, -2, 0xffe0b0, 3], [0, -4, 3, 0x803020, 1]].forEach(([x, y, z, c, s]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m); });
    const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(env, .04).texture; pm.dispose(); }

  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .05, ...o });
  const MAR = M(maroon, { roughness: .6 }), GOLD = M(gold, { metalness: 1, roughness: .28 }), IVO = M(ivory, { roughness: .5 }), PEARL = M(0xfff6e6, { roughness: .25, metalness: .1 });
  const add = (g, m, x, y, z, p = scene) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const lathe = (pts, seg = 24) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);
  const onion = s => lathe([[0, 0], [.55, .05], [.8, .35], [.82, .7], [.6, 1.05], [.3, 1.3], [.08, 1.55], [0, 1.7]].map(([x, y]) => [x * s, y * s]));

  const S = new THREE.Group(); scene.add(S);
  // plinth
  add(new THREE.BoxGeometry(4.6, .35, 2.2), MAR, 0, .17, 0, S); add(new THREE.BoxGeometry(4.7, .08, 2.3), GOLD, 0, .38, 0, S);
  add(new THREE.BoxGeometry(4.2, .3, 1.9), MAR, 0, .57, 0, S); add(new THREE.BoxGeometry(4.3, .06, 2), GOLD, 0, .74, 0, S);
  // pillars
  [-1.75, 1.75].forEach(x => {
    add(new THREE.CylinderGeometry(.32, .36, 3.2, 8), MAR, x, 2.35, .45, S);
    for (let k = 0; k < 5; k++) add(new THREE.TorusGeometry(.34, .035, 6, 16), GOLD, x, 1.0 + k * .7, .45, S).rotation.x = Math.PI / 2;
    add(new THREE.CylinderGeometry(.45, .32, .35, 8), GOLD, x, 4.1, .45, S);
    add(new THREE.BoxGeometry(.9, .12, .9), MAR, x, 4.34, .45, S);
    const d = add(onion(.5), GOLD, x, 4.4, .45, S); add(new THREE.ConeGeometry(.05, .5, 6), GOLD, x, 5.45, .45, S);
    // a lamp at each pillar
    add(new THREE.CylinderGeometry(.16, .08, .1, 10), GOLD, x, 1.0, 1.0, S);
  });
  // back wall and inner niche
  add(new THREE.BoxGeometry(3.6, 4.5, .25), MAR, 0, 3.0, -.75, S);
  const glowWall = add(new THREE.PlaneGeometry(2.6, 2.8), new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0 }), 0, 2.3, -.6, S); glowWall.castShadow = false;
  // multi-foil arch, cut from a plate
  { const sh = new THREE.Shape(); sh.moveTo(-2.1, 0); sh.lineTo(2.1, 0); sh.lineTo(2.1, 1.5); sh.lineTo(-2.1, 1.5); sh.closePath();
    const hole = new THREE.Path(); hole.moveTo(-1.35, 0); hole.lineTo(-1.35, .35);
    const lobes = 7; for (let i = 0; i <= lobes; i++) { const a = Math.PI - i / lobes * Math.PI; const r = 1.35 + (i % 2 ? .12 : 0); hole.lineTo(Math.cos(a) * r, .35 + Math.sin(a) * r * .72); }
    hole.lineTo(1.35, 0); hole.closePath(); sh.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(sh, { depth: .3, bevelEnabled: true, bevelThickness: .04, bevelSize: .04, bevelSegments: 2, curveSegments: 6 });
    add(g, MAR, 0, 3.4, .25, S); const trim = add(g, GOLD, 0, 3.4, .58, S); trim.scale.set(1.02, 1.02, .15); }
  add(new THREE.BoxGeometry(4.4, .3, 1.3), GOLD, 0, 4.95, .4, S);
  add(new THREE.BoxGeometry(4.2, .45, 1.2), MAR, 0, 5.3, .4, S);
  // domes on top
  add(onion(1.05), GOLD, 0, 5.5, .2, S); add(new THREE.ConeGeometry(.07, .8, 6), GOLD, 0, 7.4, .2, S); add(new THREE.SphereGeometry(.14, 10, 8), GOLD, 0, 7.15, .2, S);
  [-1.1, 1.1].forEach(x => { add(onion(.55), GOLD, x, 5.5, .5, S); add(new THREE.ConeGeometry(.04, .45, 6), GOLD, x, 6.6, .5, S); });
  // pearl garlands across the arch
  { const pts = []; for (let s = 0; s < 3; s++) for (let k = 0; k <= 26; k++) { const f = k / 26; pts.push(new THREE.Vector3(-1.6 + f * 3.2, 4.7 - s * .18 - Math.sin(f * Math.PI) * (.55 + s * .2), .95 + s * .04)); }
    [-1.35, -.45, .45, 1.35].forEach(x => { for (let k = 0; k < 9; k++) pts.push(new THREE.Vector3(x, 4.65 - k * .13, .98)); });
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(.045, 8, 6), PEARL, pts.length); const o = new THREE.Object3D();
    pts.forEach((p, i) => { o.position.copy(p); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); scene.add(im); }

  // jali doors: a carved lattice drawn on canvas, used as colour and bump
  const jali = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 512; const x = c.getContext('2d');
    x.fillStyle = '#' + new THREE.Color(maroon).getHexString(); x.fillRect(0, 0, 256, 512);
    x.strokeStyle = '#' + new THREE.Color(gold).getHexString(); x.lineWidth = 6; x.strokeRect(10, 10, 236, 492); x.lineWidth = 3; x.strokeRect(26, 26, 204, 460);
    for (let r = 0; r < 7; r++) for (let q = 0; q < 3; q++) { const cx = 60 + q * 68, cy = 70 + r * 64; x.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; x.lineTo(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24); x.lineTo(cx + Math.cos(a + Math.PI / 8) * 12, cy + Math.sin(a + Math.PI / 8) * 12); } x.closePath(); x.stroke(); x.beginPath(); x.arc(cx, cy, 5, 0, 7); x.fillStyle = x.strokeStyle; x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const doorMat = new THREE.MeshStandardMaterial({ map: jali, roughness: .45, metalness: .35, bumpMap: jali, bumpScale: 2 });
  const doors = [-1, 1].map(s => { const hinge = new THREE.Group(); hinge.position.set(s * 1.32, .78, .62); S.add(hinge);
    const d = add(new THREE.BoxGeometry(1.32, 2.75, .08), doorMat, -s * .66, 1.375, 0, hinge);
    add(new THREE.SphereGeometry(.06, 8, 6), GOLD, -s * 1.2, 1.4, .07, hinge); return hinge; });

  // the bride and groom dolls: a real doll photograph, its cream backdrop removed in the browser
  const dollBase = add(new THREE.CylinderGeometry(.95, 1.05, .12, 32), GOLD, 0, .84, -.05, S);
  const dollMat = new THREE.MeshStandardMaterial({ transparent: true, alphaTest: .08, roughness: .85, metalness: 0, side: THREE.DoubleSide });
  const doll = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 2.6), dollMat); doll.position.set(0, .9 + 1.3, -.05); doll.visible = false; S.add(doll);
  cutout(opt.dolls || '/cards/kagaz/dolls.png').then(cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; dollMat.map = t; dollMat.needsUpdate = true; doll.visible = true; }).catch(() => {});
  // lamps: flame sprites and a light that grows as the doors open
  const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,250,225,1)'); r.addColorStop(.3, 'rgba(255,190,90,.8)'); r.addColorStop(1, 'rgba(255,120,30,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const flames = [[-1.75, 1.2, 1.0, .5], [1.75, 1.2, 1.0, .5], [-.95, 1.05, .2, .35], [.95, 1.05, .2, .35]].map(([x, y, z, s]) => { add(new THREE.CylinderGeometry(.1, .06, .08, 10), GOLD, x, y - .1, z); const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); sp.position.set(x, y + .05, z); sp.scale.setScalar(s); scene.add(sp); return sp; });
  const inner = new THREE.PointLight(0xffb35a, 0, 6, 1.5); inner.position.set(0, 2.2, .3); scene.add(inner);

  scene.add(new THREE.HemisphereLight(0xfff1dc, 0x5a2a2a, .9));
  const key = new THREE.DirectionalLight(0xfff0d8, 2.2); key.position.set(3, 6, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 8, bottom: -1 }); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffc27a, 1.2); rim.position.set(-4, 3, -3); scene.add(rim);
  const ground = add(new THREE.CircleGeometry(6, 40), new THREE.ShadowMaterial({ opacity: .18 }), 0, 0, 0); ground.rotation.x = -Math.PI / 2;

  const size = () => { const r = host.getBoundingClientRect(); R.setSize(r.width, r.height, false); R.domElement.style.width = '100%'; R.domElement.style.height = '100%'; cam.aspect = r.width / Math.max(1, r.height); cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  const cl = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let vis = false, t0 = performance.now(), px = 0, py = 0;
  loop();
  host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5; });
  function loop() {
    requestAnimationFrame(loop); const hr = host.getBoundingClientRect(); if (hr.bottom < -50 || hr.top > innerHeight + 50 || !hr.height) return;
    const t = (performance.now() - t0) / 1000;
    const p = RM ? 1 : parseFloat(getComputedStyle(section).getPropertyValue('--sc-p')) || 0;
    const open = ease(cl(p, .12, .55)), dolly = ease(cl(p, .5, .95));
    doors[0].rotation.y = -open * 1.95; doors[1].rotation.y = open * 1.95;
    inner.intensity = open * 14 + Math.sin(t * 9) * .6 * open; glowWall.material.opacity = open * .55;
    flames.forEach((f, i) => f.scale.setScalar((i < 2 ? .5 : .35) * (1 + Math.sin(t * 11 + i) * .06)));
    S.rotation.y = Math.sin(t * .35) * .06 * (1 - dolly) + px * .12;
    const aspect = cam.aspect, far = aspect < .8 ? 17 : 13.5;
    cam.position.set(Math.sin(t * .2) * .3 * (1 - dolly), THREE.MathUtils.lerp(3.6, 2.6, dolly) - py * .3, THREE.MathUtils.lerp(far, aspect < .8 ? 8.6 : 7, dolly));
    cam.lookAt(0, THREE.MathUtils.lerp(3.4, 2.15, dolly), 0);
    R.render(scene, cam);
    if (opt.onProgress) opt.onProgress(p);
  }
  return { renderer: R };
}
