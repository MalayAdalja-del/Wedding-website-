/* South: a temple wedding at night. Scroll walks you up a stone path between brass kuthuvilakku lamps
   that light one by one while a kolam draws itself on the path, toward a painted seven-tier gopuram.
   You pass under its gateway into the inner courtyard, where the couple stands in a stone mandapam
   and jasmine and marigold petals start to fall. Built in code with three.js. */
import * as THREE from '/vendor/three/three.module.js';
import { cutout } from '/kk/kits/shrine3d.js';

export function mount(host, section, opt = {}) {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6)); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.15;
  host.appendChild(R.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, .1, 600);
  scene.fog = new THREE.Fog(0x1c1838, 30, 140);
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .9, flatShading: true, ...o });
  const canvasTex = (w, h, draw, rep) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.anisotropy = 4; return t; };
  const glowTex = canvasTex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,250,220,1)'); r.addColorStop(.25, 'rgba(255,190,90,.85)'); r.addColorStop(1, 'rgba(255,120,20,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
  const glow = (size, op = 1) => new THREE.PointsMaterial({ size, map: glowTex, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });

  // night sky: indigo gradient, stars and a low moon behind the tower
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'varying vec3 v;void main(){float h=v.y;vec3 c=mix(vec3(.36,.22,.38),vec3(.14,.13,.32),smoothstep(0.,.25,h));c=mix(c,vec3(.03,.04,.12),smoothstep(.2,.8,h));vec3 m=normalize(vec3(.35,.42,-1.));float s=max(dot(v,m),0.);c+=vec3(1.,.95,.82)*smoothstep(.9993,.9996,s)+vec3(.5,.45,.6)*pow(s,40.)*.35;gl_FragColor=vec4(c,1.);}' })));
  { const a = []; for (let i = 0; i < 700; i++) { const t = rnd() * 6.28, f = .15 + rnd() * 1.3; a.push(Math.cos(t) * Math.cos(f) * 380, Math.sin(f) * 380, Math.sin(t) * Math.cos(f) * 380); }
    scene.add(new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(a, 3)), new THREE.PointsMaterial({ size: 1.3, sizeAttenuation: false, color: 0xfff1d6, transparent: true, opacity: .8, fog: false }))); }

  scene.add(new THREE.HemisphereLight(0x8f90d0, 0x402418, .75));
  const moon = new THREE.DirectionalLight(0xbfc6ff, .7); moon.position.set(20, 30, -40); scene.add(moon);

  // ground: granite flagstones, a sand strip, the outer path
  const stone = canvasTex(512, 512, (g, w) => { g.fillStyle = '#7d7064'; g.fillRect(0, 0, w, w); for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const l = 96 + rnd() * 30 | 0; g.fillStyle = `rgb(${l + 10},${l},${l - 12})`; g.fillRect(x * 64 + 2, y * 64 + 2, 60, 60); } }, [30, 40]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 160), new THREE.MeshStandardMaterial({ map: stone, roughness: .95 })); floor.rotation.x = -Math.PI / 2; floor.position.z = -10; scene.add(floor);

  // prakaram walls with red and white kavi stripes, running from the gopuram both ways
  const stripes = canvasTex(256, 64, (g, w, h) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#f4ead8' : '#a8322a'; g.fillRect(i * 16, 0, 16, h); } g.fillStyle = '#5b4636'; g.fillRect(0, 0, w, 6); g.fillRect(0, h - 8, w, 8); }, [8, 1]);
  const wallM = new THREE.MeshStandardMaterial({ map: stripes, roughness: .9 });
  [[-21, 0, 28], [21, 0, 28], [-30, -22, 44, Math.PI / 2], [30, -22, 44, Math.PI / 2], [0, -44, 61]].forEach(([x, z, l, r = 0]) => { const w = new THREE.Mesh(new THREE.BoxGeometry(l, 5, 1.2), wallM); w.position.set(x, 2.5, z); w.rotation.y = r; scene.add(w); });

  // the gopuram: granite base with the gateway, seven painted tiers of figures, a barrel vault and gold kalasams
  const gop = new THREE.Group(); scene.add(gop);
  const GRAN = M(0x9a8a76), CREAM = M(0xf1e2c4), RIM = M(0xe8cf9a), GOLD = new THREE.MeshStandardMaterial({ color: 0xe6b04a, metalness: .75, roughness: .3 });
  const box = (w, h, d, m, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); gop.add(b); return b; };
  box(5.5, 7, 9, GRAN, -4.75, 3.5, 0); box(5.5, 7, 9, GRAN, 4.75, 3.5, 0); box(4.2, 1.6, 9, GRAN, 0, 6.2, 0);
  box(15, .5, 9.6, RIM, 0, 7.2, 0);
  // carved pilasters on the base front
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) box(.45, 6.2, .3, M(0x8a7a66), s * (2.7 + k * 1.6), 3.4, 4.6);
  // huge wooden doors folded open inside the gateway, with brass studs
  const doorM = M(0x5a2e18); for (const s of [-1, 1]) { const d = new THREE.Mesh(new THREE.BoxGeometry(2, 5.2, .2), doorM); d.geometry.translate(s * -1, 0, 0); d.position.set(s * 2, 2.6, 3); d.rotation.y = s * -1.3; gop.add(d);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 3; c++) { const st = new THREE.Mesh(new THREE.SphereGeometry(.07, 6, 4), GOLD); st.position.set(s * -(.4 + c * .6), -2.1 + r * .85, .12); d.add(st); } }
  const PAINT = [0x2f8f8a, 0xd6577a, 0xf2c14e, 0xe07a2f, 0x4f6fc4, 0x6aa84f, 0xb04a8f, 0xf4ead8];
  const figGeo = new THREE.BoxGeometry(.42, 1, .32), FN = 7 * 40, figs = new THREE.InstancedMesh(figGeo, M(0xffffff), FN), o = new THREE.Object3D(), col = new THREE.Color(); let fi = 0;
  const kudu = new THREE.InstancedMesh(new THREE.CylinderGeometry(.42, .42, .3, 10, 1, false, 0, Math.PI), RIM, 7 * 16); let ki = 0;
  let y = 7.45;
  for (let t = 0; t < 7; t++) {
    const w = 13.2 - t * 1.45, d = 7.6 - t * .62, h = 2.1 - t * .08;
    box(w, h, d, CREAM, 0, y + h / 2, 0); box(w + .6, .28, d + .6, RIM, 0, y + h + .14, 0);
    const n = Math.max(4, Math.floor(w / .95));
    for (let k = 0; k < n && fi < FN - 1; k++) for (const s of [1, -1]) { if (fi >= FN) break; const x = -w / 2 + .55 + k * (w - 1.1) / (n - 1);
      o.position.set(x, y + h * .5, s * (d / 2 + .12)); o.scale.set(1, .8 + rnd() * .35, 1); o.rotation.set(0, 0, 0); o.updateMatrix(); figs.setMatrixAt(fi, o.matrix); figs.setColorAt(fi++, col.setHex(PAINT[(rnd() * PAINT.length) | 0])); }
    for (let k = 0; k < 5 && ki < 7 * 16; k++) { o.position.set(-w / 2 + .6 + k * (w - 1.2) / 4, y + h + .4, d / 2 + .1); o.rotation.set(Math.PI / 2, 0, Math.PI / 2); o.scale.set(1, 1, 1); o.updateMatrix(); kudu.setMatrixAt(ki++, o.matrix); }
    y += h + .28;
  }
  figs.count = fi; kudu.count = ki; gop.add(figs, kudu);
  { const v2 = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 4.4, 20, 1, false, -Math.PI / 2, Math.PI), M(0xf0d9a8)); v2.rotation.z = Math.PI / 2; v2.position.set(0, y, 0); gop.add(v2);
    const face = new THREE.Mesh(new THREE.CircleGeometry(1.5, 20, 0, Math.PI), M(0xd6577a)); face.position.set(0, y, 0); gop.add(face);
    const pts = [[0, 0], [.28, .02], [.34, .18], [.22, .34], [.3, .5], [.12, .62], [.14, .78], [0, .95]].map(([a, b]) => new THREE.Vector2(a, b));
    const kal = new THREE.LatheGeometry(pts, 12); for (let k = 0; k < 7; k++) { const m = new THREE.Mesh(kal, GOLD); m.scale.setScalar(1.3); m.position.set(-1.8 + k * .6, y + 1.45, 0); gop.add(m); } }
  const gopTop = y + 2.6;
  // warm uplights washing the tower from below
  [[-6, 1, 9], [6, 1, 9]].forEach(([x, yy, z]) => { const l = new THREE.SpotLight(0xffb060, 115, 60, .55, .6, 1.4); l.position.set(x, yy, z); l.target.position.set(0, 16, 0); scene.add(l, l.target); });
  const gateL = new THREE.PointLight(0xffa050, 30, 18, 1.6); gateL.position.set(0, 3, -2); scene.add(gateL);

  // mango-leaf thoranam and jasmine strands across the gateway
  { const lf = new THREE.InstancedMesh(new THREE.ConeGeometry(.16, .55, 4), M(0x3f8a3a), 24); for (let k = 0; k < 24; k++) { const x = -3.3 + k * 6.6 / 23; o.position.set(x, 5.25 - Math.sin(k / 23 * Math.PI) * .25, 4.75); o.rotation.set(Math.PI, 0, 0); o.scale.set(1, 1, .4); o.updateMatrix(); lf.setMatrixAt(k, o.matrix); } gop.add(lf);
    const js = []; for (let s = 0; s < 2; s++) for (let k = 0; k <= 40; k++) { const f = k / 40; js.push(new THREE.Vector3(-3.4 + f * 6.8, 5.55 - s * .2 - Math.sin(f * Math.PI) * (.5 + s * .25), 4.8)); }
    const jm = new THREE.InstancedMesh(new THREE.SphereGeometry(.07, 5, 3), M(0xfffbf0, { emissive: 0x333028 }), js.length); js.forEach((p, i) => { o.position.copy(p); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); jm.setMatrixAt(i, o.matrix); }); gop.add(jm); }

  // kolam on the ground before the gateway: drawn into a canvas, revealed by a shader as you walk
  const kolam = canvasTex(1024, 1024, (g, W) => { const C = W / 2; g.clearRect(0, 0, W, W); g.lineCap = 'round'; g.lineJoin = 'round';
    const ring = (r, n, len, wid, fill, line) => { for (let i = 0; i < n; i++) { g.save(); g.translate(C, C); g.rotate(i / n * Math.PI * 2); g.beginPath(); g.moveTo(0, -r); g.bezierCurveTo(wid, -r - len * .3, wid * .6, -r - len, 0, -r - len); g.bezierCurveTo(-wid * .6, -r - len, -wid, -r - len * .3, 0, -r); if (fill) { g.fillStyle = fill; g.fill(); } g.strokeStyle = line; g.lineWidth = 5; g.stroke(); g.restore(); } };
    ring(40, 8, 90, 50, '#d9342b', '#fff8ea'); ring(140, 16, 80, 34, '#f2b632', '#fff8ea'); ring(230, 24, 70, 26, '#2f8f8a', '#fff8ea'); ring(310, 32, 80, 22, '#d6577a', '#fff8ea'); ring(400, 48, 70, 16, null, '#fff8ea');
    g.strokeStyle = '#fff8ea'; g.lineWidth = 4; [130, 220, 300, 392, 480].forEach(r => { g.beginPath(); for (let a = 0; a <= 360; a += 2) { const q = a * Math.PI / 180, rr = r + Math.sin(q * 24) * 6; g.lineTo(C + Math.cos(q) * rr, C + Math.sin(q) * rr); } g.stroke(); });
    g.fillStyle = '#fff8ea'; for (let r = 0; r < 4; r++) for (let i = 0; i < 12 + r * 8; i++) { const q = i / (12 + r * 8) * Math.PI * 2, rr = 108 + r * 92; g.beginPath(); g.arc(C + Math.cos(q) * rr, C + Math.sin(q) * rr, 6, 0, 7); g.fill(); }
    g.fillStyle = '#f2b632'; g.beginPath(); g.arc(C, C, 34, 0, 7); g.fill(); });
  // reveal: the finished kolam is copied through a growing spiral-edged clip into the texture the ground shows
  const kSrc = kolam.image, kC = document.createElement('canvas'); kC.width = kC.height = 512; const kG = kC.getContext('2d');
  const kTex = new THREE.CanvasTexture(kC); kTex.colorSpace = THREE.SRGBColorSpace; kTex.anisotropy = 4; let kLast = -1;
  const kolSet = k => { if (Math.abs(k - kLast) < .01) return; kLast = k; kG.clearRect(0, 0, 512, 512); if (k <= 0) { kTex.needsUpdate = true; return; }
    kG.save(); kG.beginPath(); for (let a = 0; a <= 360; a += 3) { const q = a * Math.PI / 180, r = Math.max(0, k * 1.2 * 256 - (a / 360) * 30); kG.lineTo(256 + Math.cos(q) * r, 256 + Math.sin(q) * r); } kG.closePath(); kG.clip(); kG.drawImage(kSrc, 0, 0, 512, 512); kG.restore(); kTex.needsUpdate = true; };
  const kolM = new THREE.MeshBasicMaterial({ map: kTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  const kol = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 5.8), kolM); kol.rotation.x = -Math.PI / 2; kol.position.set(0, .05, 33); scene.add(kol);

  // kuthuvilakku: brass lamps on stone plinths lining the path, each with five flames
  const lampPts = [new THREE.Vector2(0, 0), new THREE.Vector2(.42, 0), new THREE.Vector2(.38, .08), new THREE.Vector2(.12, .16), new THREE.Vector2(.07, .5), new THREE.Vector2(.1, .56), new THREE.Vector2(.06, .62), new THREE.Vector2(.05, 1.3), new THREE.Vector2(.1, 1.36), new THREE.Vector2(.46, 1.42), new THREE.Vector2(.44, 1.5), new THREE.Vector2(.08, 1.5), new THREE.Vector2(.05, 1.7), new THREE.Vector2(.12, 1.82), new THREE.Vector2(0, 2.05)];
  const lampGeo = new THREE.LatheGeometry(lampPts, 14), plinth = new THREE.BoxGeometry(.9, .7, .9), plM = M(0x8d7d6a);
  const lamps = [], flames = [];
  const addLamp = (x, z, s = 1) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); const pl = new THREE.Mesh(plinth, plM); pl.position.y = .35; g.add(pl); const l = new THREE.Mesh(lampGeo, GOLD); l.position.y = .7; g.add(l); scene.add(g);
    for (let k = 0; k < 5; k++) { const q = k / 5 * Math.PI * 2; flames.push(x + Math.cos(q) * .4 * s, (.7 + 1.55) * s, z + Math.sin(q) * .4 * s); } lamps.push(z); };
  for (let k = 0; k < 9; k++) { const z = 34 - k * 3.4; addLamp(-3.4, z); addLamp(3.4, z); }
  for (let k = 0; k < 4; k++) { addLamp(-4.2, -6 - k * 3); addLamp(4.2, -6 - k * 3); }
  const FL = flames.length / 3, flG = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(flames, 3)); flG.setAttribute('a', new THREE.Float32BufferAttribute(new Float32Array(FL), 1));
  const flM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { map: { value: glowTex }, t: { value: 0 }, px: { value: 1 } },
    vertexShader: 'attribute float a;uniform float t,px;varying float va;void main(){va=a;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=px*(1.1+sin(t*9.+position.x*7.+position.z*3.)*.12)*a/ -mv.z;gl_Position=projectionMatrix*mv;}',
    fragmentShader: 'uniform sampler2D map;varying float va;void main(){vec4 c=texture2D(map,gl_PointCoord);gl_FragColor=vec4(c.rgb,c.a*min(va,1.));}' });
  scene.add(new THREE.Points(flG, flM));
  // a few real lights that walk with the lit lamps
  const pathL = [0, 1, 2].map(() => { const l = new THREE.PointLight(0xffa64a, 0, 14, 1.5); scene.add(l); return l; });

  // coconut palms beyond the walls
  const palm = (x, z, h, lean) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const curve = new THREE.CatmullRomCurve3([0, .3, .6, 1].map(f => new THREE.Vector3(lean * f * f * h * .3, f * h, 0)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, .26, 6), M(0x4a3a2c)));
    const top = curve.getPoint(1), fr = new THREE.Group(); fr.position.copy(top); g.add(fr);
    for (let k = 0; k < 8; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(4, 1, 5, 1), M(0x1f3d2a, { side: THREE.DoubleSide })); const pp = f.geometry.attributes.position; for (let i = 0; i < pp.count; i++) { const xx = pp.getX(i) + 2; pp.setY(i, pp.getY(i) * (1 - xx / 4.4)); pp.setZ(i, -xx * xx * .1); } f.geometry.translate(2, 0, 0); f.geometry.computeVertexNormals(); f.rotation.set(0, k / 8 * 6.283, -.25); fr.add(f); }
    g.userData.fr = fr; return g; };
  const palms = [[-26, 8, 13, .8], [-31, -6, 15, 1], [27, 5, 14, -.8], [33, -10, 12, -1], [-25, -30, 14, .6], [26, -34, 13, -.6], [-38, 16, 12, 1], [37, 18, 13, -1]].map(a => palm(...a));
  // banana trees flanking the gateway
  for (const s of [-1, 1]) { const g = new THREE.Group(); g.position.set(s * 8.6, 0, 6); scene.add(g); { const tr = new THREE.Mesh(new THREE.CylinderGeometry(.22, .3, 3.4, 8), M(0x7f9a4a)); tr.position.y = 1.7; g.add(tr); }
    for (let k = 0; k < 6; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .8, 4, 1), M(0x5f9a3a, { side: THREE.DoubleSide })); l.geometry.translate(1.3, 0, 0); l.position.y = 3.3; l.rotation.set(0, k / 6 * 6.28, -.5 + rnd() * .3); g.add(l); } }

  // inner courtyard: a stone mandapam with the couple, oil lamps and a brass urli of flowers
  const mand = new THREE.Group(); mand.position.set(0, 0, -16); scene.add(mand);
  const pil = new THREE.CylinderGeometry(.32, .36, 4.4, 8), PM = M(0x9b8b78);
  [[-3, -2.4], [3, -2.4], [-3, 2.4], [3, 2.4]].forEach(([x, z]) => { const p = new THREE.Mesh(pil, PM); p.position.set(x, 2.8, z); mand.add(p); const c = new THREE.Mesh(new THREE.BoxGeometry(.9, .3, .9), PM); c.position.set(x, 5.05, z); mand.add(c); });
  const plat = new THREE.Mesh(new THREE.BoxGeometry(7.6, .6, 6.2), M(0x8a7a66)); plat.position.y = .3; mand.add(plat);
  const roofM = new THREE.Mesh(new THREE.BoxGeometry(7.8, .45, 6.4), M(0xc9b48e)); roofM.position.y = 5.4; mand.add(roofM);
  const rr = new THREE.Mesh(new THREE.ConeGeometry(4.6, 1.6, 4), M(0xe8cf9a)); rr.rotation.y = Math.PI / 4; rr.scale.set(1, 1, .8); rr.position.y = 6.4; mand.add(rr);
  { const fl = []; for (let s = 0; s < 3; s++) for (let k = 0; k <= 28; k++) { const f = k / 28; fl.push(new THREE.Vector3(-3 + f * 6, 5 - s * .16 - Math.sin(f * Math.PI) * (.55 + s * .2), 2.5)); }
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(.085, 5, 3), M(0xff9f1c), fl.length); fl.forEach((p, i) => { o.position.copy(p); o.rotation.set(0, 0, 0); o.scale.setScalar(1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); mand.add(im); }
  const mL = new THREE.PointLight(0xffb36b, 26, 16, 1.4); mL.position.set(0, 4, 1.5); mand.add(mL);
  const dm = new THREE.SpriteMaterial({ transparent: true, alphaTest: .08 }), doll = new THREE.Sprite(dm); doll.center.set(.5, 0); doll.position.set(0, .6, .2); doll.visible = false; mand.add(doll);
  cutout(opt.dolls || '/cards/couples/south.png').then(c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; dm.map = t; dm.needsUpdate = true; const h = 3; doll.scale.set(h * c.width / c.height, h, 1); doll.visible = true; }).catch(() => {});

  // the inner shrine behind the mandapam: a smaller vimana with a gold dome, lit from within
  { const v = new THREE.Group(); v.position.set(0, 0, -34); scene.add(v);
    const vb = new THREE.Mesh(new THREE.BoxGeometry(9, 5, 8), GRAN); vb.position.y = 2.5; v.add(vb);
    const dr = new THREE.Mesh(new THREE.PlaneGeometry(2, 3.4), new THREE.MeshBasicMaterial({ color: 0xffc36a })); dr.position.set(0, 1.7, 4.01); v.add(dr);
    let yy = 5; for (let k = 0; k < 4; k++) { const w = 8 - k * 1.6, h = 1.5; const tb = new THREE.Mesh(new THREE.BoxGeometry(w, h, w * .9), CREAM); tb.position.y = yy + h / 2; v.add(tb); const rim = new THREE.Mesh(new THREE.BoxGeometry(w + .5, .25, w * .9 + .5), RIM); rim.position.y = yy + h + .12; v.add(rim);
      for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(figGeo, M(PAINT[(rnd() * PAINT.length) | 0])); f.position.set(-w / 2 + .9 + i * (w - 1.8) / 3, yy + h / 2, w * .45 + .1); v.add(f); } yy += h + .25; }
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.5, 16, 10, 0, 6.283, 0, Math.PI / 2), GOLD); dome.position.y = yy; v.add(dome);
    const kk = new THREE.Mesh(new THREE.ConeGeometry(.3, 1.2, 10), GOLD); kk.position.y = yy + 2; v.add(kk);
    const vl = new THREE.PointLight(0xffb060, 40, 20, 1.5); vl.position.set(0, 3, 7); v.add(vl); }
  // petals: jasmine white and marigold, falling once you reach the couple
  const PN = 260, pp = new Float32Array(PN * 3), pc = new Float32Array(PN * 3), pv = [];
  for (let i = 0; i < PN; i++) { pp.set([(rnd() - .5) * 14, 12 + rnd() * 10, -16 + (rnd() - .5) * 12], i * 3); (i % 3 ? col.setHex(0xfffaf0) : col.setHex(0xffa020)).toArray(pc, i * 3); pv.push(.8 + rnd() * .8, rnd() * 6.28); }
  const petG = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pp, 3)); petG.setAttribute('color', new THREE.BufferAttribute(pc, 3));
  const petal = canvasTex(32, 32, g => { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(16, 16, 13, 7, .6, 0, 7); g.fill(); });
  const petM = new THREE.PointsMaterial({ size: .28, map: petal, vertexColors: true, transparent: true, opacity: 0, alphaTest: .2 }); scene.add(new THREE.Points(petG, petM));
  // floating motes of lamp smoke near the gate
  const mo = []; for (let i = 0; i < 80; i++) mo.push((rnd() - .5) * 10, rnd() * 6, 10 - rnd() * 30); const motes = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(mo, 3)), glow(.25, .5)); scene.add(motes);

  const size = () => { const r = host.getBoundingClientRect(); R.setSize(r.width, r.height, false); R.domElement.style.width = '100%'; R.domElement.style.height = '100%'; cam.aspect = r.width / Math.max(1, r.height); cam.fov = cam.aspect < .8 ? 58 : 48; cam.updateProjectionMatrix(); flM.uniforms.px.value = r.height * R.getPixelRatio() * .9; };
  size(); addEventListener('resize', size);
  const cl = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  // camera path: far down the path looking up at the tower, walk over the kolam, through the gate, to the mandapam
  const path = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 2.2, 44), new THREE.Vector3(.6, 2, 26), new THREE.Vector3(0, 1.9, 14), new THREE.Vector3(0, 2.1, 5), new THREE.Vector3(0, 2.5, -2), new THREE.Vector3(.5, 2.8, -5.5)]);
  const look = new THREE.CatmullRomCurve3([new THREE.Vector3(0, gopTop * .4, 0), new THREE.Vector3(0, gopTop * .48, 0), new THREE.Vector3(0, 5, 0), new THREE.Vector3(0, 3, -8), new THREE.Vector3(0, 3, -16), new THREE.Vector3(0, 3.1, -16)]);
  const fa = flG.attributes.a, t0 = performance.now(); let lastT = 0;
  (function loop() {
    requestAnimationFrame(loop); const hr = host.getBoundingClientRect(); if (hr.bottom < -50 || hr.top > innerHeight + 50 || !hr.height) return;
    const t = (performance.now() - t0) / 1000, dt = Math.min(.05, t - lastT); lastT = t;
    const p = RM ? .92 : parseFloat(getComputedStyle(section).getPropertyValue('--sc-p')) || 0, walk = ease(cl(p, 0, .95));
    const cp = path.getPoint(walk), lk = look.getPoint(walk); cam.position.set(cp.x + Math.sin(t * .3) * .12, cp.y + Math.sin(t * .7) * .04, cp.z); cam.lookAt(lk);
    // lamps light in pairs a little ahead of the walker
    const front = cp.z - 14 - cl(p, 0, .15) * 30;
    for (let i = 0; i < FL; i++) { const lz = lamps[(i / 5) | 0], on = RM ? 1 : cl(lz - front, 0, 3); fa.setX(i, THREE.MathUtils.lerp(fa.getX(i), on, .08) * (.92 + Math.sin(t * 13 + i) * .08) || 0); }
    fa.needsUpdate = true; flM.uniforms.t.value = t;
    let li = 0; for (let k = 0; k < lamps.length && li < 3; k += 2) { const lz = lamps[k]; if (lz < cp.z && lz > cp.z - 14 && lz > front) { pathL[li].position.set(0, 2.6, lz); pathL[li++].intensity = 12 + Math.sin(t * 9 + k) * 1.5; } } for (; li < 3; li++) pathL[li].intensity = 0;
    kolSet(RM ? 1 : cl(p, .02, .3));
    palms.forEach((g, i) => { g.userData.fr.rotation.z = Math.sin(t * .7 + i) * .05; });
    { const a = motes.geometry.attributes.position; for (let i = 0; i < a.count; i++) { let yy = a.getY(i) + dt * .25; if (yy > 7) yy = 0; a.setY(i, yy); } a.needsUpdate = true; }
    const fall = cl(p, .72, .88); petM.opacity = fall;
    if (fall > 0) { const a = petG.attributes.position; for (let i = 0; i < PN; i++) { let yy = a.getY(i) - dt * pv[i * 2]; if (yy < .1) yy = 11 + rnd() * 4; a.setY(i, yy); a.setX(i, a.getX(i) + Math.sin(t * 1.3 + pv[i * 2 + 1]) * dt * .4); } a.needsUpdate = true; }
    R.render(scene, cam); if (opt.onProgress) opt.onProgress(p);
  })();
  return { renderer: R };
}
