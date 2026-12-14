/* Vrindavan: a kunj at dusk. Scroll walks you over a little bridge across the moonlit Yamuna, where diyas float, then along a stepping-stone
   path through a tunnel of flowering trellis arches. Fireflies gather; you come out into a clearing of kadamba trees
   hung with lanterns, where a jhula wrapped in marigolds and jasmine sways, a peacock perched on the swing's beam fans its
   tail, and the couple stands before the swing as lotus petals fall. Built in code with three.js. */
import * as THREE from '/vendor/three/three.module.js';
import { cutout } from '/kk/kits/shrine3d.js';

export function mount(host, section, opt = {}) {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6)); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.2;
  host.appendChild(R.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(52, 1, .1, 600);
  scene.fog = new THREE.Fog(0x2b2147, 22, 120);
  let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, flatShading: true, ...o });
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const glowT = tex(64, 64, g => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,250,225,1)'); r.addColorStop(.3, 'rgba(255,205,120,.75)'); r.addColorStop(1, 'rgba(255,150,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const ffT = tex(32, 32, g => { const r = g.createRadialGradient(16, 16, 0, 16, 16, 16); r.addColorStop(0, 'rgba(240,255,190,1)'); r.addColorStop(.35, 'rgba(200,255,140,.6)'); r.addColorStop(1, 'rgba(150,255,100,0)'); g.fillStyle = r; g.fillRect(0, 0, 32, 32); });
  const glow = (size, op = 1, map = glowT) => new THREE.PointsMaterial({ size, map, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const pts = (arr, mat) => { const p = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(arr, 3)), mat); scene.add(p); return p; };
  const o = new THREE.Object3D(), col = new THREE.Color();
  const inst = (geo, mat, list, colors) => { const m = new THREE.InstancedMesh(geo, mat, list.length); list.forEach(([x, y, z, s = 1, ry = 0], i) => { o.position.set(x, y, z); o.scale.setScalar(s); o.rotation.set(0, ry, 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (colors) m.setColorAt(i, col.setHex(colors[i % colors.length])); }); scene.add(m); return m; };

  // dusk sky with a big rising moon
  const MOON = new THREE.Vector3(-.25, .16, -1).normalize();
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { m: { value: MOON } },
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 m;varying vec3 v;void main(){float h=v.y;vec3 c=mix(vec3(.85,.5,.55),vec3(.42,.3,.58),smoothstep(-.02,.2,h));c=mix(c,vec3(.1,.08,.24),smoothstep(.18,.75,h));float s=dot(v,m);c=mix(c,vec3(1.,.96,.86),smoothstep(.9984,.9988,s));c+=vec3(.9,.8,.6)*pow(max(s,0.),60.)*.45;gl_FragColor=vec4(c,1.);}' })));
  { const a = []; for (let i = 0; i < 600; i++) { const t = rnd() * 6.28, f = .25 + rnd() * 1.2; a.push(Math.cos(t) * Math.cos(f) * 380, Math.sin(f) * 380, Math.sin(t) * Math.cos(f) * 380); } pts(a, new THREE.PointsMaterial({ size: 1.2, sizeAttenuation: false, color: 0xfff3de, transparent: true, opacity: .75, fog: false })); }
  scene.add(new THREE.HemisphereLight(0xc9b8f0, 0x3a4a30, 1.25));
  const moonL = new THREE.DirectionalLight(0xdcd6ff, .9); moonL.position.copy(MOON).multiplyScalar(60).setY(40); scene.add(moonL);

  // ground and the Yamuna behind you, with a path of light from the moon
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(160, 120, 60, 40), M(0x3f5a3a)); ground.rotation.x = -Math.PI / 2; ground.position.z = -10;
  { const p = ground.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, (Math.sin(x * .3) * Math.cos(y * .25)) * .25 + Math.max(0, Math.abs(x) - 14) * .12); } ground.geometry.computeVertexNormals(); }
  scene.add(ground);
  const river = new THREE.Mesh(new THREE.PlaneGeometry(200, 9), new THREE.MeshStandardMaterial({ color: 0x23356a, roughness: .12, metalness: .55 })); river.rotation.x = -Math.PI / 2; river.position.set(0, .08, 40); scene.add(river);
  const moonPath = new THREE.Mesh(new THREE.PlaneGeometry(3, 9), new THREE.MeshBasicMaterial({ color: 0xfff0d0, transparent: true, opacity: .14, blending: THREE.AdditiveBlending, depthWrite: false })); moonPath.rotation.x = -Math.PI / 2; moonPath.position.set(-4, .1, 40); scene.add(moonPath);
  const rDiya = []; for (let i = 0; i < 46; i++) rDiya.push((rnd() - .5) * 60, .3, 36.5 + rnd() * 7); const riverD = pts(rDiya, glow(1.1));
  // a wooden footbridge over the river, its rails wound with marigolds
  { const bw = M(0x7a5236); const deck = new THREE.Mesh(new THREE.BoxGeometry(2.6, .18, 11.5), bw); deck.position.set(0, .55, 40); scene.add(deck);
    const rails = []; [-1.25, 1.25].forEach(x => { for (let z = 34.5; z <= 45.5; z += 1.83) { const po = new THREE.Mesh(new THREE.CylinderGeometry(.06, .06, 1, 6), bw); po.position.set(x, 1.05, z); scene.add(po); }
      const r = new THREE.Mesh(new THREE.BoxGeometry(.08, .08, 11.5), bw); r.position.set(x, 1.5, 40); scene.add(r); for (let z = 34.4; z <= 45.6; z += .22) rails.push([x, 1.58, z, 1, 0]); });
    inst(new THREE.IcosahedronGeometry(.08, 1), M(0xff9f1c, { emissive: 0x3a1a00 }), rails); }
  // stepping-stone path lined with little diyas
  const stones = [], pathDiya = []; for (let z = 33.5; z > -4; z -= 1.3) { stones.push([Math.sin(z * .25) * .5, .08, z, .9 + rnd() * .2, rnd() * 3]); if (Math.round(z / 1.3) % 2 === 0) pathDiya.push(Math.sin(z * .25) * .5 - 1.6, .3, z, Math.sin(z * .25) * .5 + 1.6, .3, z); }
  inst(new THREE.CylinderGeometry(.55, .6, .16, 9), M(0xb9ab9a), stones);
  const pdM = glow(.8, 0); pts(pathDiya, pdM);

  // the kunj: flowering trellis arches you walk through
  const arcs = [], flowers = [], leaves = [];
  for (let k = 0; k < 9; k++) { const z = 28 - k * 2.6, arch = new THREE.Mesh(new THREE.TorusGeometry(2.4, .07, 5, 22, Math.PI), M(0x6b4a33)); arch.position.set(0, 0, z); scene.add(arch); arcs.push(arch);
    for (let i = 0; i < 90; i++) { const a = rnd() * Math.PI, r = 2.4 + (rnd() - .5) * .35, x = Math.cos(a) * r, y = Math.sin(a) * r, zz = z + (rnd() - .5) * .7;
      (rnd() < .45 ? flowers : leaves).push([x, y, zz, .7 + rnd() * .6, rnd() * 6]); } }
  inst(new THREE.IcosahedronGeometry(.09, 1), M(0xffffff, { emissive: 0x3a2a34 }), flowers, [0xf7a8c8, 0xfdf3f6, 0xffc0d8, 0xe86aa0, 0xfff4e0]);
  inst(new THREE.IcosahedronGeometry(.12, 0).scale(1, .45, 1.4), M(0xffffff, { emissive: 0x0e2412 }), leaves, [0x5a9a52, 0x6aac5e, 0x4c8a48]);

  // kadamba trees round the clearing, with orange ball flowers and lanterns
  const treeSpots = [[-7, -4], [7.5, -3], [-9, -12], [9, -12], [-4, -16], [4.5, -17], [-12, 4], [12, 5], [-11, 16], [11, 18], [-6, 22], [6.5, 24]];
  const trunks = [], crowns = [], balls = [], lantern = [];
  treeSpots.forEach(([x, z], i) => { const h = 4.5 + rnd() * 2; trunks.push([x, h / 2, z, 1, rnd() * 6]);
    for (let k = 0; k < 4; k++) { const cx = x + (rnd() - .5) * 2.4, cy = h + rnd() * 1.6, cz = z + (rnd() - .5) * 2.4; crowns.push([cx, cy, cz, 1.6 + rnd() * .8, rnd() * 6]);
      for (let b = 0; b < 7; b++) balls.push([cx + (rnd() - .5) * 3, cy + (rnd() - .4) * 2, cz + (rnd() - .5) * 3, 1, 0]); }
    if (i < 6) lantern.push(x + (rnd() - .5) * 2, h - .6, z + 1.2); });
  inst(new THREE.CylinderGeometry(.28, .45, 1, 6), M(0x4a3426), trunks.map(t => [t[0], t[1], t[2], 1, t[4]])).geometry.scale(1, 5.5, 1);
  inst(new THREE.IcosahedronGeometry(1, 1), M(0xffffff, { emissive: 0x0c1a10 }), crowns, [0x4f8a52, 0x5f9a5a, 0x447a4a]);
  inst(new THREE.IcosahedronGeometry(.17, 1), M(0xf6b13a, { emissive: 0x7a3a00 }), balls);
  const lanM = glow(1.6, 0); pts(lantern, lanM);
  const lanLights = lantern.length ? [0, 1].map(i => { const l = new THREE.PointLight(0xffb469, 0, 14, 1.5); l.position.set(lantern[i * 9], lantern[i * 9 + 1], lantern[i * 9 + 2]); scene.add(l); return l; }) : [];

  // garden wall behind the clearing, with a peacock that fans its tail
  { const w = new THREE.Mesh(new THREE.BoxGeometry(26, 2.2, .8), M(0xc9b48e)); w.position.set(0, 1.1, -14); scene.add(w);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(26.6, .25, 1.1), M(0xe8d3a6)); cap.position.set(0, 2.3, -14); scene.add(cap); }
  const peacock = new THREE.Group(); peacock.position.set(1.3, 4.6, -7); peacock.rotation.y = -.35; peacock.scale.setScalar(.85); scene.add(peacock);
  const blue = M(0x1f4fa8, { roughness: .4 }), tealM = M(0x1f8a8a);
  { const b = new THREE.Mesh(new THREE.SphereGeometry(.32, 10, 8), blue); b.scale.set(.8, .9, 1.3); b.position.y = .32; peacock.add(b);
    const nk = new THREE.Mesh(new THREE.CylinderGeometry(.08, .14, .55, 8), blue); nk.position.set(0, .7, .25); nk.rotation.x = .3; peacock.add(nk);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(.11, 8, 6), blue); hd.position.set(0, .98, .32); peacock.add(hd);
    const bk = new THREE.Mesh(new THREE.ConeGeometry(.03, .14, 5), M(0xd9c08a)); bk.rotation.x = Math.PI / 2; bk.position.set(0, .97, .46); peacock.add(bk);
    for (let k = 0; k < 3; k++) { const c = new THREE.Mesh(new THREE.SphereGeometry(.025, 5, 4), tealM); c.position.set((k - 1) * .04, 1.14, .3); peacock.add(c); } }
  const tailT = tex(512, 256, (g, W, H) => { g.translate(W / 2, H); for (let i = 0; i < 36; i++) { const a = Math.PI + (i + .5) / 36 * Math.PI; g.save(); g.rotate(a + Math.PI / 2);
      g.strokeStyle = 'rgba(60,140,70,.9)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -H + 26); g.stroke();
      g.fillStyle = '#2f8f4a'; g.beginPath(); g.ellipse(0, -H + 40, 16, 30, 0, 0, 7); g.fill(); g.fillStyle = '#e8c04a'; g.beginPath(); g.ellipse(0, -H + 40, 10, 18, 0, 0, 7); g.fill();
      g.fillStyle = '#1aa0a0'; g.beginPath(); g.ellipse(0, -H + 42, 7, 11, 0, 0, 7); g.fill(); g.fillStyle = '#16307a'; g.beginPath(); g.ellipse(0, -H + 44, 4, 6, 0, 0, 7); g.fill(); g.restore(); } });
  const tail = new THREE.Mesh(new THREE.CircleGeometry(1.7, 40, 0, Math.PI), new THREE.MeshStandardMaterial({ map: tailT, transparent: true, alphaTest: .05, side: THREE.DoubleSide, roughness: .5 }));
  { const uv = tail.geometry.attributes.uv, p = tail.geometry.attributes.position; for (let i = 0; i < p.count; i++) uv.setXY(i, .5 + p.getX(i) / 3.4, p.getY(i) / 1.7); }
  tail.position.set(0, .3, -.35); peacock.add(tail);

  // the jhula: carved frame, ropes wound with marigold and jasmine, a cushioned seat
  const swingG = new THREE.Group(); swingG.position.set(0, 0, -7); scene.add(swingG);
  const wood = M(0x7a4a2a), gold = new THREE.MeshStandardMaterial({ color: 0xe0b354, metalness: .7, roughness: .3 });
  [-2.2, 2.2].forEach(x => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.16, .2, 4.6, 8), wood); p.position.set(x, 2.3, 0); swingG.add(p); const f = new THREE.Mesh(new THREE.ConeGeometry(.22, .5, 8), gold); f.position.set(x, 4.9, 0); swingG.add(f); });
  { const beam = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, 4.8, 8), wood); beam.rotation.z = Math.PI / 2; beam.position.y = 4.5; swingG.add(beam);
  }
  const sw = new THREE.Group(); sw.position.y = 4.45; swingG.add(sw);
  { const seat = new THREE.Mesh(new THREE.BoxGeometry(2.4, .14, .9), wood); seat.position.y = -3.6; sw.add(seat);
    const cush = new THREE.Mesh(new THREE.BoxGeometry(2.2, .16, .75), M(0xb0306a)); cush.position.y = -3.48; sw.add(cush);
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.4, .7, .08), wood); back.position.set(0, -3.2, -.42); sw.add(back);
    const mg = new THREE.IcosahedronGeometry(.085, 1), mO = M(0xff9f1c, { emissive: 0x3a1a00 }), mW = M(0xfffaf0, { emissive: 0x302c28 });
    [-1.1, 1.1].forEach(x => { const r = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 3.55, 5), M(0xd9c79a)); r.position.set(x, -1.8, 0); sw.add(r);
      for (let k = 0; k < 22; k++) { const m = new THREE.Mesh(mg, k % 3 ? mO : mW); m.position.set(x + Math.cos(k * 1.3) * .07, -.1 - k * .16, Math.sin(k * 1.3) * .07); sw.add(m); } });
    for (let k = 0; k <= 26; k++) { const f = k / 26, m = new THREE.Mesh(mg, k % 2 ? mO : mW); m.position.set(-1.15 + f * 2.3, -3.05 - Math.sin(f * Math.PI) * .25, -.45); sw.add(m); } }
  // flower strands hanging from the beam
  { const st = []; for (let s = 0; s < 9; s++) { const x = -2 + s * .5, n = 5 + (s % 3) * 2; for (let k = 0; k < n; k++) st.push([x, 4.3 - k * .2, .22, 1, 0]); }
    const m = inst(new THREE.IcosahedronGeometry(.08, 1), M(0xffffff, { emissive: 0x2a2020 }), st, [0xfffaf0, 0xff9f1c, 0xf7a8c8]); m.position.z = -7; }
  const swL = new THREE.PointLight(0xffc27a, 14, 12, 1.5); swL.position.set(0, 3.5, -5); scene.add(swL);

  // the couple in front of the swing
  const dm = new THREE.SpriteMaterial({ transparent: true, alphaTest: .08 }), doll = new THREE.Sprite(dm); doll.center.set(.5, 0); doll.position.set(0, .05, -5.4); doll.visible = false; scene.add(doll);
  cutout(opt.dolls || '/cards/couples/north.png').then(c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; dm.map = t; dm.needsUpdate = true; const h = 3.4; doll.scale.set(h * c.width / c.height, h, 1); doll.visible = true; }).catch(() => {});

  // fireflies, and lotus petals for the end
  const FN = 140, ff = []; for (let i = 0; i < FN; i++) ff.push((rnd() - .5) * 18, .4 + rnd() * 4, -12 + rnd() * 44); const ffP = pts(ff, glow(.2, 0, ffT)); const ffPh = ff.map(() => rnd() * 6.28);
  const PN = 200, pp = new Float32Array(PN * 3), pv = []; for (let i = 0; i < PN; i++) { pp.set([(rnd() - .5) * 12, 2 + rnd() * 9, -7 + (rnd() - .5) * 10], i * 3); pv.push(.6 + rnd() * .7, rnd() * 6.28); }
  const petG = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pp, 3));
  const petT = tex(32, 32, g => { g.fillStyle = '#f7a8c8'; g.beginPath(); g.ellipse(16, 16, 13, 7, .7, 0, 7); g.fill(); g.fillStyle = '#fde3ee'; g.beginPath(); g.ellipse(14, 14, 6, 3, .7, 0, 7); g.fill(); });
  const petM = new THREE.PointsMaterial({ size: .3, map: petT, transparent: true, alphaTest: .2, opacity: 0 }); scene.add(new THREE.Points(petG, petM));

  const size = () => { const r = host.getBoundingClientRect(); R.setSize(r.width, r.height, false); R.domElement.style.width = '100%'; R.domElement.style.height = '100%'; cam.aspect = r.width / Math.max(1, r.height); cam.fov = cam.aspect < .8 ? 60 : 50; cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  const cl = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const path = new THREE.CatmullRomCurve3([new THREE.Vector3(-.4, 2.5, 52), new THREE.Vector3(0, 2.3, 41), new THREE.Vector3(0, 1.8, 30), new THREE.Vector3(0, 1.75, 18), new THREE.Vector3(0, 1.85, 7), new THREE.Vector3(.7, 2.1, 1.5)]);
  const look = new THREE.CatmullRomCurve3([new THREE.Vector3(-1, 1.2, 34), new THREE.Vector3(0, 1.6, 26), new THREE.Vector3(0, 1.8, 14), new THREE.Vector3(0, 2, 2), new THREE.Vector3(0, 2.2, -6), new THREE.Vector3(0, 2.3, -7)]);
  const ffA = ffP.geometry.attributes.position, t0 = performance.now(); let lastT = 0;
  (function loop() {
    requestAnimationFrame(loop); const hr = host.getBoundingClientRect(); if (hr.bottom < -50 || hr.top > innerHeight + 50 || !hr.height) return;
    const t = (performance.now() - t0) / 1000, dt = Math.min(.05, t - lastT); lastT = t;
    const p = RM ? .95 : parseFloat(getComputedStyle(section).getPropertyValue('--sc-p')) || 0, walk = ease(cl(p, 0, .92));
    const cp = path.getPoint(walk), lk = look.getPoint(walk); cam.position.set(cp.x + Math.sin(t * .4) * .08, cp.y + Math.sin(t * .9) * .03, cp.z); cam.lookAt(lk);
    pdM.opacity = cl(p, .05, .25); lanM.opacity = cl(p, .35, .6) * (.9 + Math.sin(t * 4) * .1); lanLights.forEach(l => l.intensity = cl(p, .35, .6) * 10);
    riverD.material.opacity = .9 + Math.sin(t * 2) * .1;
    ffP.material.opacity = .25 + cl(p, .15, .7) * .75;
    for (let i = 0; i < FN; i++) { const ph = ffPh[i * 3]; ffA.setX(i, ff[i * 3] + Math.sin(t * .5 + ph) * .8); ffA.setY(i, ff[i * 3 + 1] + Math.sin(t * .8 + ph * 2) * .4); ffA.setZ(i, ff[i * 3 + 2] + Math.cos(t * .4 + ph) * .8); } ffA.needsUpdate = true;
    // the swing sways; the peacock fans its tail as you reach the clearing
    sw.rotation.x = Math.sin(t * 1.1) * (.1 + cl(p, .6, .9) * .08);
    const fan = RM ? 1 : ease(cl(p, .62, .82)); tail.scale.set(.12 + fan * .88, .25 + fan * .75, 1); tail.rotation.z = Math.sin(t * 6) * .02 * fan;
    arcs.forEach((a, i) => a.rotation.z = Math.sin(t * .6 + i) * .01);
    const fall = cl(p, .76, .9); petM.opacity = fall;
    if (fall > 0) { const a = petG.attributes.position; for (let i = 0; i < PN; i++) { let y = a.getY(i) - dt * pv[i * 2]; if (y < .1) y = 9 + rnd() * 3; a.setY(i, y); a.setX(i, a.getX(i) + Math.sin(t + pv[i * 2 + 1]) * dt * .35); } a.needsUpdate = true; }
    R.render(scene, cam); if (opt.onProgress) opt.onProgress(p);
  })();
  return { renderer: R };
}
