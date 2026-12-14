/* Kankotri Studio: the baraat world.
   A live 3D procession at golden hour: a marigold-arched red carpet winds from the groom's town,
   past a lotus lake of floating diyas, to a lit palace. Drag to look around, pinch to zoom.
   Everything here is built from code: no models, no outside artwork. */
import * as THREE from '../vendor/three/three.module.js';

const $ = s => document.querySelector(s);
const Q = new URLSearchParams(location.search);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- couple data: the same ?c= config as the invitation ---------- */
let C = { groom: { first: 'Aarav' }, bride: { first: 'Ananya' }, wedding: { iso: '2027-02-14T20:15:00+05:30', city: 'Ahmedabad' }, venue: { name: 'Shubh Vatika Lawns' } };
try { const m = Q.get('c'); if (m) { const o = JSON.parse(decodeURIComponent(escape(atob(m.replace(/-/g, '+').replace(/_/g, '/'))))); for (const k of ['groom', 'bride', 'wedding', 'venue']) if (o[k] && typeof o[k] === 'object') C[k] = { ...C[k], ...o[k] }; } } catch (e) {}
const B = String(C.bride.first || 'Ananya').slice(0, 24), G = String(C.groom.first || 'Aarav').slice(0, 24);
const dt = new Date(C.wedding.iso || Date.now());
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const city = String(C.wedding.city || '').split(',')[0].toLowerCase().replace(/\b\w/g, x => x.toUpperCase());
const venue = String(C.venue.name || 'the venue');
const key = /^[a-z]+$/.test(Q.get('d') || '') ? Q.get('d') : 'kagaz';
const inviteURL = `../kk/?d=${key}${Q.get('c') ? '&c=' + encodeURIComponent(Q.get('c')) : ''}${Q.get('to') ? '&to=' + encodeURIComponent(Q.get('to')) : ''}&open=1`;
const T = s => { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
$('#nm').innerHTML = `${T(B)}<i>♥</i>${T(G)}`; $('#arN').innerHTML = $('#nm').innerHTML;
$('#pill').innerHTML = `${T(B)}<i>♥</i>${T(G)}`; $('#ttlN').innerHTML = `${T(B)} <i>weds</i> ${T(G)}`; $('#banN').textContent = `${B} & ${G}`;
$('#when').textContent = `${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}${city ? ', ' + city : ''}`;
$('#sub').textContent = `The baraat is on its way to ${venue}. Walk with it, all the way to the gate.`;
$('#arW').textContent = `${venue}, ${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}`;
$('#inv').href = inviteURL; $('#back').href = inviteURL; $('#errL').href = inviteURL;

/* ---------- palette per design ---------- */
const THEMES = {
  kagaz: { carpet: 0x8a1a3a, trim: 0xd9a74a, accent: 0x7a1f3a, palace: 0xf3e6cf, dome: 0xf7efe0 },
  maroon: { carpet: 0x8a1030, trim: 0xecbd5e, accent: 0x5a0f2a, palace: 0xf5e8d3, dome: 0xf8efe0 },
  maharaja: { carpet: 0x7d1324, trim: 0xe0b354, accent: 0x1f3d2b, palace: 0xf1dfc0, dome: 0xf6ead2 },
  pichwai: { carpet: 0x1f4e5f, trim: 0xe7b84c, accent: 0xb4372c, palace: 0xf4e7cd, dome: 0xf8efdc },
  vrindavan: { carpet: 0x2f6a4a, trim: 0xf0c75e, accent: 0xd06a2a, palace: 0xf6ead3, dome: 0xfaf1df },
  south: { carpet: 0x8c2a14, trim: 0xe8b33a, accent: 0x1b5e3c, palace: 0xf2e2c4, dome: 0xf7ead0 },
  goa: { carpet: 0x1d6f86, trim: 0xf2c46b, accent: 0xe07a5f, palace: 0xf8efe2, dome: 0xfcf6ec },
  minimal: { carpet: 0x9a3b3b, trim: 0xcfb27a, accent: 0x3b3b3b, palace: 0xf4efe6, dome: 0xfaf7f1 },
  vintage: { carpet: 0x6b3a2a, trim: 0xc9a56a, accent: 0x3e5a4a, palace: 0xefe3cc, dome: 0xf6eddc },
  pinkgold: { carpet: 0xb24a6e, trim: 0xe2b07a, accent: 0x8a2f52, palace: 0xfbeff0, dome: 0xfdf6f4 }
};
const TH = THEMES[key] || THEMES.kagaz;

/* ---------- renderer ---------- */
const cv = $('#w');
let R;
try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('#ld').classList.add('out'); $('#err').style.display = 'flex'; throw e; }
const LOW = Math.min(innerWidth, innerHeight) < 500;
R.setPixelRatio(Math.min(devicePixelRatio || 1, LOW ? 1.5 : 1.75));
R.setSize(innerWidth, innerHeight);
R.outputColorSpace = THREE.SRGBColorSpace;
R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
const HORIZON = new THREE.Color(0xf2b27a);
scene.fog = new THREE.Fog(HORIZON, 70, 300);
const cam = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, .3, 900);

/* progress while we build */
const pcEl = $('#pc'); let shownPc = 0, realPc = 0;
const setPc = v => { realPc = v; };
(function pcTick() { shownPc += (realPc - shownPc) * .15; pcEl.textContent = Math.round(shownPc); if (shownPc < 99.5) requestAnimationFrame(pcTick); else pcEl.textContent = 100; })();

/* ---------- helpers ---------- */
const rnd = (a, b) => a + Math.random() * (b - a);
let seed = 7; const srnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .78, metalness: 0, flatShading: true, ...o });
const GOLD = M(TH.trim, { metalness: .55, roughness: .35 });
function mesh(geo, mat, x = 0, y = 0, z = 0, parent) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; if (parent) parent.add(m); return m; }
function glowTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,248,220,1)'); r.addColorStop(.25, 'rgba(255,200,110,.85)'); r.addColorStop(.6, 'rgba(255,140,40,.22)'); r.addColorStop(1, 'rgba(255,120,30,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const GLOW = glowTex();
const glowMat = (size, color = 0xffffff, op = 1) => new THREE.PointsMaterial({ size, map: GLOW, color, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false });

/* ---------- sky ---------- */
{
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(0x2c1c4f) }, mid: { value: new THREE.Color(0xc4607a) }, bot: { value: new THREE.Color(0xffc27e) }, sun: { value: new THREE.Vector3(-.55, .12, -.83).normalize() } },
    vertexShader: 'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 top,mid,bot,sun;varying vec3 vP;void main(){float h=vP.y;vec3 c=mix(bot,mid,smoothstep(-.02,.22,h));c=mix(c,top,smoothstep(.2,.75,h));float s=max(dot(vP,sun),0.);c+=vec3(1.,.78,.45)*pow(s,40.)*1.2+vec3(1.,.55,.3)*pow(s,6.)*.35;gl_FragColor=vec4(c,1.);}'
  }));
  scene.add(sky);
  const sp = []; for (let i = 0; i < 500; i++) { const th = Math.random() * Math.PI * 2, ph = rnd(.35, 1.45); sp.push(Math.cos(th) * Math.sin(ph) * 560, Math.cos(ph) * 560 + 40, Math.sin(th) * Math.sin(ph) * 560); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  scene.add(new THREE.Points(sg, new THREE.PointsMaterial({ size: 1.6, color: 0xfff1d6, sizeAttenuation: false, transparent: true, opacity: .7, fog: false })));
}

/* ---------- light ---------- */
scene.add(new THREE.HemisphereLight(0xffd9b0, 0x4b3a5a, 1.05));
const sunL = new THREE.DirectionalLight(0xffc48a, 2.4);
sunL.position.set(-60, 40, -90); sunL.castShadow = true;
sunL.shadow.mapSize.set(LOW ? 1024 : 2048, LOW ? 1024 : 2048);
Object.assign(sunL.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 260 }); sunL.shadow.bias = -.0006;
scene.add(sunL, sunL.target);
const warm = new THREE.PointLight(0xffa04a, 40, 26, 1.6); scene.add(warm);

/* ---------- the road ---------- */
const PTS = [[-150, 120], [-118, 96], [-112, 58], [-84, 34], [-50, 40], [-22, 62], [8, 58], [32, 30], [36, -4], [18, -32], [4, -58], [0, -86]].map(([x, z]) => new THREE.Vector3(x, 0, z));
const path = new THREE.CatmullRomCurve3(PTS, false, 'centripetal');
const LEN = path.getLength();
const SAMP = path.getSpacedPoints(700);
const at = u => path.getPointAt(Math.min(1, Math.max(0, u)));
const tanAt = u => path.getTangentAt(Math.min(1, Math.max(0, u)));
const distToRoad = (x, z) => { let m = 1e9; for (let i = 0; i < SAMP.length; i += 2) { const dx = SAMP[i].x - x, dz = SAMP[i].z - z; const d = dx * dx + dz * dz; if (d < m) m = d; } return Math.sqrt(m); };
const LAKE = new THREE.Vector2(-52, 70), LR = 19;
const PALACE = new THREE.Vector3(0, 0, -112);

/* ---------- terrain ---------- */
function H(x, z) {
  const d = distToRoad(x, z);
  let h = Math.sin(x * .035) * 3.2 + Math.cos(z * .041 + 1.3) * 2.6 + Math.sin((x + z) * .09) * .9 + Math.cos(x * .13 - z * .07) * .5;
  h = h * .5 + 1.4;
  const f = THREE.MathUtils.smoothstep(d, 6, 20); h *= f;
  const lk = Math.hypot(x - LAKE.x, z - LAKE.y); if (lk < LR + 6) h = Math.min(h, THREE.MathUtils.lerp(-1.2, h, THREE.MathUtils.smoothstep(lk, LR - 2, LR + 6)));
  const pl = Math.hypot(x - PALACE.x, z - PALACE.z); if (pl < 46) h *= THREE.MathUtils.smoothstep(pl, 30, 46);
  const far = Math.hypot(x, z); if (far > 190) h += (far - 190) * .35;
  return h;
}
{
  const g = new THREE.PlaneGeometry(560, 560, 150, 150); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, col = [];
  const c1 = new THREE.Color(0x7d9a3e), c2 = new THREE.Color(0x5f7f34), c3 = new THREE.Color(0xa8a050), sand = new THREE.Color(0xd9b98a), tmp = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), h = H(x, z); p.setY(i, h);
    const lk = Math.hypot(x - LAKE.x, z - LAKE.y), pl = Math.hypot(x - PALACE.x, z - PALACE.z);
    tmp.copy(c1).lerp(c2, (Math.sin(x * .2) * Math.cos(z * .17) + 1) * .5).lerp(c3, THREE.MathUtils.clamp(h / 8, 0, .6));
    if (lk < LR + 3) tmp.lerp(sand, .7);
    if (pl < 40) tmp.lerp(new THREE.Color(0xe6d3b0), THREE.MathUtils.smoothstep(40 - pl, 0, 8));
    col.push(tmp.r, tmp.g, tmp.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
  const t = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .95 })); t.receiveShadow = true; scene.add(t);
  // lake
  const w = new THREE.Mesh(new THREE.CircleGeometry(LR, 48), new THREE.MeshStandardMaterial({ color: 0x3f7f8c, roughness: .15, metalness: .25, transparent: true, opacity: .92 }));
  w.rotation.x = -Math.PI / 2; w.position.set(LAKE.x, -.35, LAKE.y); scene.add(w);
}
setPc(25);

/* road ribbons: carpet, gold borders */
function ribbon(off0, off1, y, mat) {
  const pos = [], idx = [], uv = []; const N = SAMP.length - 1;
  for (let i = 0; i <= N; i++) {
    const u = i / N, p = SAMP[i], t = tanAt(u), n = new THREE.Vector3(-t.z, 0, t.x);
    const a = p.clone().addScaledVector(n, off0), b = p.clone().addScaledVector(n, off1);
    pos.push(a.x, y, a.z, b.x, y, b.z); uv.push(0, u * LEN / 4, 1, u * LEN / 4);
    if (i < N) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.receiveShadow = true; scene.add(m); return m;
}
{
  const c = document.createElement('canvas'); c.width = 128; c.height = 256; const x = c.getContext('2d');
  const base = new THREE.Color(TH.carpet);
  x.fillStyle = '#' + base.getHexString(); x.fillRect(0, 0, 128, 256);
  // fine woven stripes and a soft darker edge
  x.fillStyle = 'rgba(0,0,0,.06)'; for (let i = 0; i < 128; i += 6) x.fillRect(i, 0, 2, 256);
  const eg = x.createLinearGradient(0, 0, 128, 0); eg.addColorStop(0, 'rgba(0,0,0,.18)'); eg.addColorStop(.12, 'rgba(0,0,0,0)'); eg.addColorStop(.88, 'rgba(0,0,0,0)'); eg.addColorStop(1, 'rgba(0,0,0,.18)'); x.fillStyle = eg; x.fillRect(0, 0, 128, 256);
  // gold diamonds down the middle
  x.fillStyle = '#' + new THREE.Color(TH.trim).getHexString(); for (let i = 0; i < 2; i++) { const y = 64 + i * 128; x.beginPath(); x.moveTo(64, y - 22); x.lineTo(74, y); x.lineTo(64, y + 22); x.lineTo(54, y); x.closePath(); x.fill(); }
  // thin gold border lines
  x.fillRect(8, 0, 3, 256); x.fillRect(117, 0, 3, 256);
  const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
  ribbon(-3, 3, .08, new THREE.MeshStandardMaterial({ map: tx, roughness: .92 }));
  const kerb = new THREE.MeshStandardMaterial({ color: 0xfaf3e6, roughness: .6 });
  ribbon(-3.55, -3, .3, kerb); ribbon(3, 3.55, .3, kerb);
  ribbon(-3.3, -3, .31, GOLD); ribbon(3, 3.3, .31, GOLD);
  ribbon(-6.2, -3.55, .05, new THREE.MeshStandardMaterial({ color: 0xefe2c8, roughness: .95 })); ribbon(3.55, 6.2, .05, new THREE.MeshStandardMaterial({ color: 0xefe2c8, roughness: .95 }));
}

/* marigold petals on the carpet */
{
  const n = 700, g = new THREE.CircleGeometry(.1, 5); g.rotateX(-Math.PI / 2);
  const im = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: .8 }), n); const o = new THREE.Object3D(), c = new THREE.Color();
  for (let i = 0; i < n; i++) { const u = Math.random(), p = at(u), t = tanAt(u); const off = rnd(-2.7, 2.7);
    o.position.set(p.x - t.z * off, .1, p.z + t.x * off); o.rotation.y = Math.random() * 6; o.updateMatrix(); im.setMatrixAt(i, o.matrix);
    im.setColorAt(i, c.set([0xff9f1c, 0xffbf3f, 0xe8501f, 0xfff1c9][i % 4])); }
  scene.add(im);
}

/* white lamp pillars all along the road, white gateway arches with gold beams and marigold strands */
const flames = [];
{
  const WHITE = M(0xfbf5ea, { roughness: .55 }), pil = new THREE.CylinderGeometry(.26, .3, 2.6, 10), base = new THREE.BoxGeometry(.8, .5, .8), cap = new THREE.CylinderGeometry(.42, .3, .32, 10), bowl = new THREE.CylinderGeometry(.34, .2, .22, 10);
  const posts = []; for (let d = 6; d < LEN - 30; d += 8.5) { const u = d / LEN, p = at(u), t = tanAt(u); [-4.1, 4.1].forEach(off => posts.push([p.x - t.z * off, p.z + t.x * off])); }
  const o = new THREE.Object3D(), I = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.castShadow = true; scene.add(m); return m; };
  const iB = I(base, WHITE, posts.length), iP = I(pil, WHITE, posts.length), iC = I(cap, GOLD, posts.length), iW = I(bowl, GOLD, posts.length);
  posts.forEach(([x, z], i) => { [[iB, .25], [iP, 1.8], [iC, 3.25], [iW, 3.5]].forEach(([m, y]) => { o.position.set(x, y, z); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); flames.push(x, 3.95, z); });
  // gateway arches
  const mgGeo = new THREE.IcosahedronGeometry(.15, 1), mgMats = [M(0xff9f1c, { emissive: 0x401800 }), M(0xffc83f, { emissive: 0x402800 })], balls = [[], []];
  const bigP = new THREE.CylinderGeometry(.42, .48, 6, 12), beam = new THREE.BoxGeometry(9.4, .55, .7), top = new THREE.ConeGeometry(.5, 1, 10);
  const Y = new THREE.Vector3(0, 1, 0);
  for (let d = 30; d < LEN - 40; d += 44) { const u = d / LEN, p = at(u), t = tanAt(u), ang = Math.atan2(t.x, t.z);
    const a = new THREE.Group(); a.position.copy(p); a.rotation.y = ang; scene.add(a);
    [-4.4, 4.4].forEach(x => { mesh(new THREE.BoxGeometry(1.3, .6, 1.3), WHITE, x, .3, 0, a); mesh(bigP, WHITE, x, 3.6, 0, a); mesh(new THREE.CylinderGeometry(.6, .45, .4, 12), GOLD, x, 6.75, 0, a); mesh(top, GOLD, x, 7.4, 0, a); flames.push(...new THREE.Vector3(x, 8.1, 0).applyAxisAngle(Y, ang).add(p).toArray()); });
    mesh(beam, WHITE, 0, 6.2, 0, a); mesh(new THREE.BoxGeometry(9.6, .18, .8), GOLD, 0, 6.55, 0, a); mesh(new THREE.BoxGeometry(9.6, .14, .8), GOLD, 0, 5.88, 0, a);
    for (let s2 = 0; s2 < 9; s2++) { const x = -3.6 + s2 * .9, n = 5 + (s2 % 2) * 2; for (let k = 0; k < n; k++) balls[(s2 + k) % 2].push(new THREE.Vector3(x, 5.7 - k * .27, .42).applyAxisAngle(Y, ang).add(p)); }
    for (let k = 0; k <= 36; k++) { const f = k / 36; balls[k % 2].push(new THREE.Vector3(-4 + f * 8, 5.75 - Math.sin(f * Math.PI) * .9, .5).applyAxisAngle(Y, ang).add(p)); } }
  balls.forEach((arr, j) => { const im = new THREE.InstancedMesh(mgGeo, mgMats[j], arr.length); arr.forEach((v, i) => { o.position.copy(v); o.rotation.set(0, 0, 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); scene.add(im); });
}
/* rangoli circles laid on the carpet at the stops */
function rangoli(r) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'), C = 256;
  const ring = (rad, n, len, wid, fill) => { for (let i = 0; i < n; i++) { g.save(); g.translate(C, C); g.rotate(i / n * Math.PI * 2); g.beginPath(); g.moveTo(0, -rad); g.bezierCurveTo(wid, -rad - len * .3, wid * .6, -rad - len, 0, -rad - len); g.bezierCurveTo(-wid * .6, -rad - len, -wid, -rad - len * .3, 0, -rad); g.fillStyle = fill; g.fill(); g.strokeStyle = '#fff6e0'; g.lineWidth = 3; g.stroke(); g.restore(); } };
  g.fillStyle = '#' + new THREE.Color(TH.carpet).offsetHSL(0, 0, -.06).getHexString(); g.beginPath(); g.arc(C, C, 254, 0, 7); g.fill();
  g.strokeStyle = '#' + new THREE.Color(TH.trim).getHexString(); g.lineWidth = 10; g.beginPath(); g.arc(C, C, 246, 0, 7); g.stroke();
  for (let i = 0; i < 48; i++) { const q = i / 48 * Math.PI * 2; g.fillStyle = i % 2 ? '#f2b632' : '#fff6e0'; g.beginPath(); g.moveTo(C + Math.cos(q) * 200, C + Math.sin(q) * 200); g.lineTo(C + Math.cos(q + .065) * 236, C + Math.sin(q + .065) * 236); g.lineTo(C + Math.cos(q + .13) * 200, C + Math.sin(q + .13) * 200); g.fill(); }
  ring(150, 24, 46, 16, '#2f8f8a'); ring(96, 16, 52, 22, '#f2b632'); ring(44, 10, 50, 26, '#e0483a'); g.fillStyle = '#fff6e0'; g.beginPath(); g.arc(C, C, 40, 0, 7); g.fill(); g.fillStyle = '#e0483a'; g.beginPath(); g.arc(C, C, 18, 0, 7); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 64), new THREE.MeshStandardMaterial({ map: t, roughness: .9, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.x = -Math.PI / 2; m.receiveShadow = true; return m;
}
[.24, .5, .76].forEach(u => { const p = at(u), r = rangoli(5.6); r.position.set(p.x, .12, p.z); scene.add(r); });
setPc(45);

/* ---------- trees ---------- */
{
  const spots = []; let tries = 0;
  while (spots.length < 340 && tries++ < 6000) { const x = rnd(-250, 250), z = rnd(-250, 250); const d = distToRoad(x, z); if (d < 9) continue; if (Math.hypot(x - LAKE.x, z - LAKE.y) < LR + 4) continue; if (Math.hypot(x - PALACE.x, z - PALACE.z) < 44) continue; if (Math.hypot(x + 118, z - 112) < 26) continue; spots.push([x, z, d]); }
  const kinds = [
    { trunk: new THREE.CylinderGeometry(.25, .4, 2.4, 6), top: new THREE.IcosahedronGeometry(2.1, 0), ty: 3.6, cols: [0x4f7a2e, 0x5d8a34, 0x3f6a2a] },
    { trunk: new THREE.CylinderGeometry(.18, .3, 1.6, 5), top: new THREE.ConeGeometry(1.5, 5.2, 7), ty: 4, cols: [0x2f5a2e, 0x3a6a34] },
    { trunk: new THREE.CylinderGeometry(.16, .3, 4.4, 5), top: new THREE.IcosahedronGeometry(2.6, 0).scale(1.25, .38, 1.25), ty: 4.8, cols: [0x5b8a2e, 0x6f9a38, 0x7a9a3a] }
  ];
  const trunkMat = M(0x6b4a33), o = new THREE.Object3D(), c = new THREE.Color();
  kinds.forEach((k, ki) => {
    const mine = spots.filter((_, i) => i % 3 === ki);
    const tr = new THREE.InstancedMesh(k.trunk, trunkMat, mine.length), tp = new THREE.InstancedMesh(k.top, M(0xffffff, { side: THREE.DoubleSide }), mine.length);
    mine.forEach(([x, z], i) => { const s = rnd(.75, 1.35), y = H(x, z);
      o.position.set(x, y + k.trunk.parameters.height / 2 * s, z); o.scale.set(s, s, s); o.rotation.set(0, Math.random() * 6, 0); o.updateMatrix(); tr.setMatrixAt(i, o.matrix);
      o.position.set(x, y + k.ty * s, z); o.rotation.set(0, Math.random() * 6, 0); o.updateMatrix(); tp.setMatrixAt(i, o.matrix);
      tp.setColorAt(i, c.set(k.cols[i % k.cols.length]).offsetHSL(0, 0, rnd(-.04, .05))); });
    tr.castShadow = tp.castShadow = true; tr.receiveShadow = tp.receiveShadow = true; scene.add(tr, tp);
  });
}

/* ---------- the groom's town: havelis with lit windows ---------- */
{
  const cols = [0xf0d9b5, 0xe8b9a0, 0xf3e3c3, 0xd9a98a, 0xf2cfa0, 0xe0c9e0];
  const n = 34, body = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), M(0xffffff), n), roof = new THREE.InstancedMesh(new THREE.ConeGeometry(.78, .6, 4), M(0xffffff), n);
  const o = new THREE.Object3D(), c = new THREE.Color(); let i = 0;
  let tries = 0; while (i < n && tries++ < 4000) { const u = rnd(.1, .34), p = at(u), t = tanAt(u), side = Math.random() < .5 ? -1 : 1, off = side * rnd(14, 30);
    const x = p.x - t.z * off + rnd(-3, 3), z = p.z + t.x * off + rnd(-3, 3); if (distToRoad(x, z) < 13) continue;
    const w = rnd(4, 6.5), h = rnd(3.5, 7.5), d = rnd(4, 6), y = H(x, z), r = Math.atan2(t.x, t.z) + rnd(-.2, .2);
    o.position.set(x, y + h / 2, z); o.scale.set(w, h, d); o.rotation.set(0, r, 0); o.updateMatrix(); body.setMatrixAt(i, o.matrix); body.setColorAt(i, c.set(cols[i % cols.length]));
    o.position.set(x, y + h + .3 * d * .5, z); o.scale.set(w * 1.05, d * .6, d * 1.05); o.rotation.set(0, r + Math.PI / 4, 0); o.updateMatrix(); roof.setMatrixAt(i, o.matrix); roof.setColorAt(i, c.set(i % 2 ? 0xa8442e : TH.accent));
    for (let k = 0; k < 3; k++) { const fx = (k - 1) * w * .28, fy = h * rnd(.35, .75); const v = new THREE.Vector3(fx, fy, d / 2 + .05).applyAxisAngle(new THREE.Vector3(0, 1, 0), r); flames.push(x + v.x, y + v.y, z + v.z); }
    i++; }
  body.count = roof.count = i;
  body.castShadow = roof.castShadow = body.receiveShadow = true; scene.add(body, roof);
}

/* ---------- lotus lake with floating diyas ---------- */
const lakeDiyas = [];
{
  const g = new THREE.ConeGeometry(.5, .35, 8, 1, true); const pinkM = M(0xf3a6b8, { side: THREE.DoubleSide }), padM = M(0x3f7a3a);
  for (let i = 0; i < 26; i++) { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * (LR - 3), x = LAKE.x + Math.cos(a) * r, z = LAKE.y + Math.sin(a) * r;
    const grp = new THREE.Group(); grp.position.set(x, -.2, z); scene.add(grp);
    const pad = mesh(new THREE.CircleGeometry(.9, 9), padM, 0, 0, 0, grp); pad.rotation.x = -Math.PI / 2;
    if (i % 2) { const l = mesh(g, pinkM, 0, .2, 0, grp); l.rotation.x = Math.PI; } else lakeDiyas.push(grp);
    grp.userData.ph = Math.random() * 6; }
}

/* swans gliding on the lake */
const swans = [];
{ const wM = M(0xfdfbf6, { roughness: .5 }), bk = M(0xf08a24);
  for (let i = 0; i < 4; i++) { const g = new THREE.Group(); scene.add(g);
    const b = mesh(new THREE.SphereGeometry(.7, 12, 8), wM, 0, .1, 0, g); b.scale.set(.75, .55, 1.15);
    const nk = new THREE.CatmullRomCurve3([new THREE.Vector3(0, .3, .55), new THREE.Vector3(0, .9, .7), new THREE.Vector3(0, 1.35, .45), new THREE.Vector3(0, 1.45, .7)]); mesh(new THREE.TubeGeometry(nk, 10, .1, 6), wM, 0, 0, 0, g);
    mesh(new THREE.ConeGeometry(.07, .3, 6), bk, 0, 1.42, .9, g).rotation.x = Math.PI / 2;
    const tl = mesh(new THREE.ConeGeometry(.3, .6, 6), wM, 0, .35, -.8, g); tl.rotation.x = -2.2;
    g.userData = { r: 6 + i * 2.6, sp: (.05 + i * .012) * (i % 2 ? 1 : -1), ph: i * 1.7 }; swans.push(g); } }

/* ---------- the palace ---------- */
{
  const P = new THREE.Group(); P.position.copy(PALACE); scene.add(P);
  const wall = M(TH.palace), dome = M(TH.dome, { roughness: .5 }), dark = M(TH.accent);
  mesh(new THREE.BoxGeometry(46, 1.2, 34), M(0xe9dcc4), 0, .6, 0, P);
  mesh(new THREE.BoxGeometry(40, 1.2, 28), M(0xf0e4cc), 0, 1.8, 0, P);
  mesh(new THREE.BoxGeometry(28, 12, 18), wall, 0, 8.4, -2, P);
  for (let k = -2; k <= 2; k++) { const arch = mesh(new THREE.BoxGeometry(3.2, 5.5, .4), M(0x3a1622, { emissive: 0x7a3a18, emissiveIntensity: .7 }), k * 5.2, 6.2, 7.05, P); arch.castShadow = false;
    mesh(new THREE.CylinderGeometry(1.6, 1.6, .42, 16, 1, false, 0, Math.PI), M(0x3a1622, { emissive: 0x7a3a18, emissiveIntensity: .7 }), k * 5.2, 8.95, 7.05, P).rotation.set(Math.PI / 2, 0, Math.PI / 2); }
  mesh(new THREE.BoxGeometry(29, .8, 19), GOLD, 0, 14.6, -2, P);
  const dm = mesh(new THREE.SphereGeometry(7, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), dome, 0, 15, -2, P); dm.scale.y = 1.25;
  mesh(new THREE.CylinderGeometry(7.2, 7.4, 1.4, 24), wall, 0, 15, -2, P);
  mesh(new THREE.ConeGeometry(.6, 3.4, 8), GOLD, 0, 25.4, -2, P); mesh(new THREE.SphereGeometry(.7, 10, 8), GOLD, 0, 23.6, -2, P);
  [[-12, 6], [12, 6], [-12, -10], [12, -10]].forEach(([x, z]) => {
    mesh(new THREE.BoxGeometry(4.4, 16, 4.4), wall, x, 9, z, P);
    for (let a = 0; a < 4; a++) mesh(new THREE.CylinderGeometry(.22, .22, 3.2, 6), GOLD, x + (a % 2 ? 1.6 : -1.6), 18.6, z + (a < 2 ? 1.6 : -1.6), P);
    mesh(new THREE.BoxGeometry(4.6, .5, 4.6), dark, x, 17, z, P);
    const d = mesh(new THREE.SphereGeometry(2.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), dome, x, 20.2, z, P); d.scale.y = 1.15;
    mesh(new THREE.ConeGeometry(.3, 1.8, 6), GOLD, x, 23.8, z, P);
  });
  // gateway in front with an arch
  const gw = new THREE.Group(); gw.position.set(0, 0, 21); P.add(gw);
  [-6, 6].forEach(x => { mesh(new THREE.BoxGeometry(3, 11, 3), wall, x, 5.5, 0, gw); mesh(new THREE.SphereGeometry(1.7, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), dome, x, 11, 0, gw); mesh(new THREE.ConeGeometry(.25, 1.4, 6), GOLD, x, 13.3, 0, gw); });
  const ar = mesh(new THREE.TorusGeometry(4.5, .9, 8, 24, Math.PI), wall, 0, 8.6, 0, gw); ar.scale.z = 1.6;
  mesh(new THREE.BoxGeometry(15, 1.6, 3.4), wall, 0, 13.3, 0, gw); mesh(new THREE.BoxGeometry(15.4, .4, 3.8), GOLD, 0, 14.3, 0, gw);
  // string lights: from the dome finial down to the four towers and along the gateway
  const sl = []; const top = new THREE.Vector3(0, 24, -2).add(PALACE);
  [[-12, 6], [12, 6], [-12, -10], [12, -10], [-6, 21], [6, 21]].forEach(([x, z]) => { const end = new THREE.Vector3(x, 17, z).add(PALACE);
    for (let k = 1; k < 30; k++) { const f = k / 30; const v = top.clone().lerp(end, f); v.y -= Math.sin(f * Math.PI) * 2.6; sl.push(v.x, v.y, v.z); } });
  for (let k = 0; k < 40; k++) { const f = k / 39; sl.push(PALACE.x - 7.5 + f * 15, PALACE.y + 13.6 - Math.sin(f * Math.PI) * .9, PALACE.z + 22.9); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sl, 3));
  P.parent.add(new THREE.Points(sg, glowMat(1.1, 0xffe2a0)));
  // torches flanking the approach
  for (let k = 0; k < 6; k++) [-7, 7].forEach(x => { const z = PALACE.z + 26 + k * 4.2; mesh(new THREE.CylinderGeometry(.12, .2, 2.4, 6), GOLD, x, 1.2, z, scene); flames.push(x, 2.65, z); });
}
setPc(65);

function cutout(src) {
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

const DOLLS = Promise.reject(new Error('3D figures only')); DOLLS.catch(() => {});
/* doll figures: each image is cut out once, split into separate figures, and shown as sprites */
function blobs(c) {
  const W = c.width, H = c.height, st = 4, gw = Math.ceil(W / st), gh = Math.ceil(H / st), a = c.getContext('2d').getImageData(0, 0, W, H).data;
  const g = new Uint8Array(gw * gh), lab = new Int32Array(gw * gh); for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) g[y * gw + x] = a[((Math.min(H - 1, y * st)) * W + Math.min(W - 1, x * st)) * 4 + 3] > 60 ? 1 : 0;
  const out = []; let n = 0;
  for (let i = 0; i < g.length; i++) { if (!g[i] || lab[i]) continue; n++; const q = [i]; lab[i] = n; let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, ar = 0;
    while (q.length) { const p = q.pop(), x = p % gw, y = (p / gw) | 0; ar++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue; const k = ny * gw + nx; if (g[k] && !lab[k]) { lab[k] = n; q.push(k); } } }
    out.push({ x0: x0 * st, y0: y0 * st, x1: Math.min(W, (x1 + 1) * st), y1: Math.min(H, (y1 + 1) * st), ar }); }
  const big = Math.max(...out.map(b => b.ar), 1);
  // keep real figures; fold smaller detached pieces (a raised hand, a dupatta tail, a plate) into the figure they overlap
  const figs = out.filter(b => b.ar > big * .3).sort((p, q) => q.ar - p.ar);
  out.filter(b => b.ar > big * .01 && b.ar <= big * .3).forEach(b => { const cx = (b.x0 + b.x1) / 2; let best = null, bd = 1e9;
    figs.forEach(f => { const d = cx < f.x0 ? f.x0 - cx : cx > f.x1 ? cx - f.x1 : 0; if (d < bd) { bd = d; best = f; } });
    if (best && bd < (best.x1 - best.x0) * .35) { best.x0 = Math.min(best.x0, b.x0); best.x1 = Math.max(best.x1, b.x1); best.y0 = Math.min(best.y0, b.y0); best.y1 = Math.max(best.y1, b.y1); } });
  return figs.sort((p, q) => p.x0 - q.x0);
}
const IMGS = { couple: '../cards/kagaz/dolls.png', ele: '../cards/world/elephant.png', horse: '../cards/world/horse.png', guests: '../cards/world/guests.png', guests2: '../cards/world/guests2.png' };
const CUTS = {}; const cutK = k => CUTS[k] || (CUTS[k] = (k === 'couple' ? DOLLS : cutout(IMGS[k])).then(c => ({ c, b: blobs(c) })));
const shadowMat = new THREE.MeshBasicMaterial({ color: 0x2a1408, transparent: true, opacity: .28, depthWrite: false });
/* a doll sprite: key = image, idx = which figure in it (left to right), h = height in metres, faces = direction the figure faces in the image (1 right, -1 left) */
function dollSprite() { const g = new THREE.Group(); g.userData.sprite = { visible: false }; g.visible = false; return g; }
/* the bride waits on a stage at the palace gate */
let stageSt;
{
  const st = new THREE.Group(); st.position.set(PALACE.x, 0, PALACE.z + 31); scene.add(st);
  mesh(new THREE.CylinderGeometry(4.2, 4.6, .9, 32), M(TH.accent), 0, .45, 0, st); mesh(new THREE.CylinderGeometry(4.25, 4.25, .14, 32), GOLD, 0, .95, 0, st);
  mesh(new THREE.CylinderGeometry(3.4, 3.6, .5, 32), M(TH.palace), 0, 1.25, 0, st);
  for (let k = 0; k < 4; k++) { const a = -Math.PI / 2 + (k - 1.5) * .5, x = Math.cos(a) * 4.3, z = -Math.sin(a) * 4.3;
    mesh(new THREE.CylinderGeometry(.14, .18, 5.6, 8), GOLD, x * .82, 3.8, -1.6, st); }
  const can = mesh(new THREE.SphereGeometry(3.9, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), M(TH.carpet, { side: THREE.DoubleSide }), 0, 6.6, -1.4, st); can.scale.set(.9, .4, .75);
  stageSt = st;
  [-3, 3].forEach(x => flames.push(PALACE.x + x, 2.2, PALACE.z + 33.5));
}

/* all static flames in one glow cloud */
const flameGeo = new THREE.BufferGeometry(); flameGeo.setAttribute('position', new THREE.Float32BufferAttribute(flames, 3));
const flameMat = glowMat(1.9); const flamePts = new THREE.Points(flameGeo, flameMat); scene.add(flamePts);
const lakeGlowGeo = new THREE.BufferGeometry(); lakeGlowGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(lakeDiyas.length * 3), 3));
scene.add(new THREE.Points(lakeGlowGeo, glowMat(1.6)));

/* ---------- the procession ---------- */
const SKIN = [0xc68a5e, 0xb07650, 0xd29a6c, 0x9c6844];
const CLOTH = [0xe23d6a, 0xf2a531, 0x2a9d8f, 0x7b3fa0, 0xe76f51, 0x3a86ff, 0xf4d35e, 0xd62828, 0x06a77d, 0xff7aa2];
function person({ cloth, skin, safa, woman, scale = 1 }) {
  const P = new THREE.Group(), body = new THREE.Group(); P.add(body); P.scale.setScalar(scale);
  const cm = M(cloth), sm = M(skin);
  const legL = new THREE.Group(), legR = new THREE.Group(); legL.position.set(-.18, .95, 0); legR.position.set(.18, .95, 0); body.add(legL, legR);
  mesh(new THREE.CylinderGeometry(.11, .09, .95, 5), M(woman ? cloth : 0xf2e9d8), 0, -.47, 0, legL); mesh(new THREE.CylinderGeometry(.11, .09, .95, 5), M(woman ? cloth : 0xf2e9d8), 0, -.47, 0, legR);
  if (woman) { mesh(new THREE.ConeGeometry(.66, 1.3, 14), cm, 0, .68, 0, body); mesh(new THREE.TorusGeometry(.6, .05, 5, 18), GOLD, 0, .12, 0, body).rotation.x = Math.PI / 2; mesh(new THREE.CylinderGeometry(.24, .3, .6, 7), cm, 0, 1.55, 0, body); legL.visible = legR.visible = false; }
  else { mesh(new THREE.CylinderGeometry(.27, .34, 1.05, 7), cm, 0, 1.4, 0, body); }
  mesh(new THREE.SphereGeometry(.28, 12, 9), sm, 0, 2.16, 0, body);
  if (safa) { { const sf = mesh(new THREE.SphereGeometry(.31, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2), M(safa), 0, 2.24, 0, body); sf.scale.y = 1.15; mesh(new THREE.SphereGeometry(.07, 6, 4), GOLD, 0, 2.5, .26, body); } const tl = mesh(new THREE.BoxGeometry(.12, .55, .04), M(safa), 0, 1.95, -.24, body); tl.rotation.x = .2; }
  else if (woman) { const dp = mesh(new THREE.SphereGeometry(.29, 8, 5, 0, Math.PI * 2, 0, Math.PI * .6), M(new THREE.Color(cloth).offsetHSL(0, 0, .12)), 0, 2.12, -.03, body); dp.scale.z = 1.1; }
  const armL = new THREE.Group(), armR = new THREE.Group(); armL.position.set(-.36, 1.82, 0); armR.position.set(.36, 1.82, 0); body.add(armL, armR);
  [armL, armR].forEach(a => { mesh(new THREE.CylinderGeometry(.08, .07, .8, 5), cm, 0, -.38, 0, a); mesh(new THREE.SphereGeometry(.08, 5, 4), sm, 0, -.8, 0, a); });
  P.userData = { body, legL, legR, armL, armR };
  return P;
}
function horse() {
  const H0 = new THREE.Group(), w = M(0xf5f1ea), dk = M(0xd9d2c6);
  const b = mesh(new THREE.CapsuleGeometry(.62, 1.7, 4, 10), w, 0, 1.75, 0, H0); b.rotation.x = Math.PI / 2;
  const neck = mesh(new THREE.CylinderGeometry(.3, .45, 1.3, 7), w, 0, 2.5, .95, H0); neck.rotation.x = -.6;
  const head = mesh(new THREE.BoxGeometry(.38, .42, .95), w, 0, 3.05, 1.55, H0); head.rotation.x = .5;
  mesh(new THREE.BoxGeometry(.12, .35, 1.2), M(0x3a2a22), 0, 2.85, .9, H0).rotation.x = -.6;
  mesh(new THREE.BoxGeometry(1.4, .9, 1.9), M(TH.accent), 0, 1.85, 0, H0); mesh(new THREE.BoxGeometry(1.46, .12, 1.96), GOLD, 0, 1.38, 0, H0);
  mesh(new THREE.ConeGeometry(.16, .5, 5), M(TH.carpet), 0, 3.45, 1.5, H0);
  const tail = mesh(new THREE.ConeGeometry(.15, 1.2, 5), dk, 0, 1.5, -1.45, H0); tail.rotation.x = -2.6;
  const legs = [[-.36, .75], [.36, .75], [-.36, -.75], [.36, -.75]].map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 1.3, z); H0.add(g); mesh(new THREE.CylinderGeometry(.13, .1, 1.3, 5), w, 0, -.65, 0, g); return g; });
  H0.userData.legs = legs; return H0;
}
function elephant() {
  const E = new THREE.Group(), gr = M(0x8d8a8f);
  const b = mesh(new THREE.SphereGeometry(1.5, 12, 9), gr, 0, 3.1, 0, E); b.scale.set(1, .95, 1.35);
  const h = mesh(new THREE.SphereGeometry(.95, 10, 8), gr, 0, 3.7, 2.05, E);
  [-1, 1].forEach(s => { const ear = mesh(new THREE.CircleGeometry(.9, 9), M(0x847f86, { side: THREE.DoubleSide }), s * .8, 3.7, 1.8, E); ear.rotation.y = s * 1.1; E.userData['ear' + s] = ear;
    const tk = mesh(new THREE.ConeGeometry(.1, .9, 5), M(0xfaf3e3), s * .35, 3.0, 2.75, E); tk.rotation.x = 1.9; });
  const tc = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 3.5, 2.8), new THREE.Vector3(0, 2.6, 3.15), new THREE.Vector3(0, 1.6, 3.0), new THREE.Vector3(0, 1.1, 3.25)]);
  mesh(new THREE.TubeGeometry(tc, 12, .22, 6), gr, 0, 0, 0, E);
  const cl = mesh(new THREE.SphereGeometry(1.6, 18, 10, 0, Math.PI * 2, 0, Math.PI * .56), M(TH.carpet, { side: THREE.DoubleSide }), 0, 3.05, 0, E); cl.scale.set(1.02, 1, 1.38); const tr = mesh(new THREE.TorusGeometry(1.6, .07, 6, 28), GOLD, 0, 2.75, 0, E); tr.rotation.x = Math.PI / 2; tr.scale.set(1.02, 1.38, 1);
  mesh(new THREE.BoxGeometry(.9, 1.1, .08), M(TH.carpet), 0, 4.05, 2.95, E); mesh(new THREE.BoxGeometry(.95, .12, .1), GOLD, 0, 3.5, 2.97, E);
  // howdah
  mesh(new THREE.CylinderGeometry(.9, .8, .8, 12), GOLD, 0, 4.9, -.2, E); for (let a = 0; a < 4; a++) mesh(new THREE.CylinderGeometry(.06, .06, 1.2, 5), GOLD, a % 2 ? .75 : -.75, 6.1, a < 2 ? .55 : -.95, E);
  const hd = mesh(new THREE.SphereGeometry(1.05, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M(TH.accent), 0, 6.7, -.2, E); hd.scale.y = .9;
  const legs = [[-.8, 1.1], [.8, 1.1], [-.8, -1.2], [.8, -1.2]].map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 2.2, z); E.add(g); mesh(new THREE.CylinderGeometry(.42, .38, 2.2, 8), gr, 0, -1.1, 0, g); mesh(new THREE.CylinderGeometry(.42, .42, .18, 8), GOLD, 0, -1.6, 0, g); return g; });
  E.userData.legs = legs; E.scale.setScalar(.95); return E;
}
function chhatri() {
  const U = new THREE.Group(); mesh(new THREE.CylinderGeometry(.04, .04, 2.4, 5), GOLD, 0, 1.2, 0, U);
  const can = mesh(new THREE.ConeGeometry(1.2, .6, 12, 1, true), M(TH.carpet, { side: THREE.DoubleSide }), 0, 2.5, 0, U);
  mesh(new THREE.CylinderGeometry(1.22, 1.22, .3, 12, 1, true), GOLD, 0, 2.15, 0, U); mesh(new THREE.SphereGeometry(.12, 6, 5), GOLD, 0, 2.85, 0, U);
  U.userData.can = can; return U;
}

/* formation: [distance behind the head (m), lateral offset, kind] */
const crew = [];
const procession = new THREE.Group(); scene.add(procession);
const lampGlows = [];
function add(obj, back, side, kind, extra = {}) { procession.add(obj); crew.push({ obj, back, side, kind, ph: Math.random() * 6, ...extra }); return obj; }
let ci = 0; const cloth = () => CLOTH[ci++ % CLOTH.length], skin = () => SKIN[ci % SKIN.length];
// lamp bearers (the light carriers of the baraat) in two lines
for (let k = 0; k < 4; k++) [-1.9, 1.9].forEach(s => { const p = person({ cloth: 0xf4ead6, skin: skin(), safa: 0xd62828 });
  const lamp = new THREE.Group(); lamp.position.set(0, 2.55, 0); p.userData.body.add(lamp); mesh(new THREE.CylinderGeometry(.35, .2, .5, 6), GOLD, 0, .25, 0, lamp); mesh(new THREE.ConeGeometry(.3, .4, 6), GOLD, 0, .75, 0, lamp);
  lampGlows.push(lamp); add(p, k * 2.4, s, 'lamp'); const ds = dollSprite('guests', 3, 2.3, 1, p); add(ds, k * 2.4, s, 'sprite', { act: 'walk', lamp }); });
// dhol players
[-1, 1].forEach((s, i) => { const p = person({ cloth: 0xf2a531, skin: skin(), safa: 0xe23d6a });
  const d = mesh(new THREE.CylinderGeometry(.34, .34, .85, 12), M(0xb5652e), 0, 1.35, .38, p.userData.body); d.rotation.z = Math.PI / 2;
  mesh(new THREE.CylinderGeometry(.35, .35, .06, 12), M(0xf3e3c3), .44, 1.35, .38, p.userData.body).rotation.z = Math.PI / 2; mesh(new THREE.CylinderGeometry(.35, .35, .06, 12), M(0xf3e3c3), -.44, 1.35, .38, p.userData.body).rotation.z = Math.PI / 2;
  add(p, 11, s * 1.2, 'dhol'); add(dollSprite('guests', 0, 2.35, 1, p), 11, s * 1.2, 'sprite', { act: 'dhol' }); });
// dancers
const dancers = [[14, -1.8, 1], [14.5, 0, 0], [15, 1.9, 1], [17, -1, 0], [17.4, 1.1, 1], [19.5, -1.9, 0], [19.5, .2, 1], [20, 2, 0], [22, -.9, 1], [22.3, 1.2, 0]];
dancers.forEach(([b, s, w]) => { const p3 = add(person({ cloth: cloth(), skin: skin(), safa: w ? null : CLOTH[(ci + 3) % CLOTH.length], woman: !!w }), b, s, 'dance'); const di = dancers.findIndex(d => d[0] === b && d[1] === s); add(dollSprite(di % 3 === 2 ? 'guests2' : 'guests', di % 3 === 2 ? (w ? 0 : 2) : (w ? 1 : 2), 2.3, 1, p3), b, s, 'sprite', { act: 'dance' }); });
// elephant
const ele3d = add(elephant(), 28, 0, 'ele');
add(dollSprite('ele', 0, 6.6, 1, ele3d), 28, 0, 'sprite', { act: 'ele' });
// groom on the white horse, chhatri bearer beside
const hr = add(horse(), 36, 0, 'horse');
add(dollSprite('horse', 0, 4.6, 1, hr), 36, 0, 'sprite', { act: 'horse' });
{ const br = person({ cloth: 0xc8102e, skin: 0xd29a6c, woman: true, scale: 1.05 }); br.position.set(0, 1.5, .6); stageSt.add(br); br.userData.armL.rotation.x = -1.1; br.userData.armR.rotation.x = -1.1;
  const vm = new THREE.Mesh(new THREE.TorusGeometry(.42, .07, 6, 20), M(0xff9f1c, { emissive: 0x402000 })); vm.position.set(0, 1.25, .62); br.userData.body.add(vm); }
const groom = person({ cloth: 0xf6e3b4, skin: 0xc68a5e, safa: 0xd9a74a, scale: 1 }); groom.position.set(0, 1.55, -.05); hr.add(groom);
groom.userData.legL.rotation.z = .9; groom.userData.legR.rotation.z = -.9; groom.userData.armL.rotation.x = -.6; groom.userData.armR.rotation.x = -.6;
groom.visible = false;
{ const gm = new THREE.SpriteMaterial({ transparent: true, alphaTest: .08 }); const rider = new THREE.Sprite(gm); rider.center.set(.5, 0); rider.scale.set(1.25, 2.05, 1); rider.position.set(0, 2.0, -.1); rider.visible = false; hr.add(rider);
  DOLLS.then(cv => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.repeat.set(.42, .64); t.offset.set(.5, .36); gm.map = t; gm.needsUpdate = true; rider.visible = true; }).catch(() => { groom.visible = true; }); }
const sehra = new THREE.Group(); groom.userData.body.add(sehra); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; mesh(new THREE.CylinderGeometry(.018, .018, .5, 3), M(0xfff6dc, { emissive: 0x332200 }), Math.cos(a) * .27, 2.05, Math.sin(a) * .27, sehra); }
const ch = chhatri(); const bearer = add(person({ cloth: 0xd62828, skin: skin(), safa: 0xf2a531 }), 36, 1.6, 'walk'); ch.position.set(-.55, 1.6, 0); bearer.userData.body.add(ch); bearer.userData.armL.rotation.set(-2.6, 0, .3);

// family and friends behind
for (let k = 0; k < 10; k++) { const b0 = 41 + Math.floor(k / 3) * 1.8, s0 = (k % 3 - 1) * 1.6 + rnd(-.25, .25), dn = k % 4 === 0; const p3 = add(person({ cloth: cloth(), skin: skin(), safa: k % 2 ? CLOTH[(k + 2) % CLOTH.length] : null, woman: k % 2 === 0 }), b0, s0, dn ? 'dance' : 'walk'); const V = [['guests2', 0, 2.25, 'dance'], ['guests2', 1, 2.2, 'walk'], ['guests2', 2, 2.35, 'dance'], ['guests2', 3, 1.55, 'walk'], ['guests', 1, 2.25, 'dance'], ['guests', 2, 2.3, 'walk']][k % 6]; add(dollSprite(V[0], V[1], V[2] + rnd(-.08, .08), 1, p3), b0, s0, 'sprite', { act: V[3] }); }
const lampGlowGeo = new THREE.BufferGeometry(); lampGlowGeo.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(lampGlows.length * 3), 3));
const lampPts = new THREE.Points(lampGlowGeo, glowMat(2.6)); scene.add(lampPts);
procession.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = false; } });
setPc(82);

/* ---------- falling petals around the camera target ---------- */
const PETN = LOW ? 70 : 130;
const petals = new THREE.InstancedMesh(new THREE.PlaneGeometry(.13, .09), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .7 }), PETN);
const pet = []; { const c = new THREE.Color(); for (let i = 0; i < PETN; i++) { pet.push({ x: rnd(-14, 14), y: rnd(0, 16), z: rnd(-14, 14), r: Math.random() * 6, s: rnd(.6, 1.4), w: rnd(.5, 1.5) }); petals.setColorAt(i, c.set([0xff9f1c, 0xffc83f, 0xe23d6a, 0xfff1c9][i % 4])); } }
scene.add(petals);

/* ---------- fireworks ---------- */
const bursts = [];
function firework(pos) {
  const n = 110, g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), v = [];
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, b = Math.acos(rnd(-1, 1)), s = rnd(9, 13); v.push(new THREE.Vector3(Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)).multiplyScalar(s)); p.set([pos.x, pos.y, pos.z], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = glowMat(2.2, [0xffd27a, 0xff7aa2, 0x9ad1ff, 0xfff1c9, 0xff9f1c][Math.random() * 5 | 0]);
  const pts = new THREE.Points(g, m); scene.add(pts); bursts.push({ pts, v, t: 0, o: pos.clone() });
}

/* ---------- camera control: follow, palace, sky; drag to orbit, pinch to zoom ---------- */
let view = 'follow', yawU = 0, pitchU = 0, zoom = 1;
const camPos = new THREE.Vector3(-170, 40, 150), camLook = new THREE.Vector3();
{
  const ptrs = new Map(); let pinch0 = 0, z0 = 1;
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); z0 = zoom; } hideHint(); });
  cv.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p) return;
    if (ptrs.size === 1) { yawU -= (e.clientX - p.x) * .006; pitchU = THREE.MathUtils.clamp(pitchU + (e.clientY - p.y) * .004, -.55, .7); moved(); }
    p.x = e.clientX; p.y = e.clientY;
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; zoom = THREE.MathUtils.clamp(z0 * pinch0 / Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)), .3, 2.2); moved(); } });
  ['pointerup', 'pointercancel'].forEach(t => cv.addEventListener(t, e => ptrs.delete(e.pointerId)));
  cv.addEventListener('wheel', e => { e.preventDefault(); zoom = THREE.MathUtils.clamp(zoom * (1 + e.deltaY * .001), .3, 2.2); hideHint(); moved(); }, { passive: false });
  cv.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') yawU += .1; if (e.key === 'ArrowRight') yawU -= .1; if (e.key === 'ArrowUp') pitchU = Math.min(.75, pitchU + .05); if (e.key === 'ArrowDown') pitchU = Math.max(-.35, pitchU - .05); if (e.key === '+' || e.key === '=') zoom = Math.max(.45, zoom * .9); if (e.key === '-') zoom = Math.min(2.6, zoom * 1.1); });
}
let hintN = 0; const HINTS = ['Drag one finger to look around', 'Pinch with two fingers to move closer'];
const showHint = () => { const h = $('#hint'); if (hintN >= HINTS.length) { h.classList.remove('on'); return; } h.textContent = HINTS[hintN]; h.classList.add('on'); };
const hideHint = () => { const h = $('#hint'); if (!h.classList.contains('on')) return; h.classList.remove('on'); hintN++; setTimeout(showHint, 2200); };
const moved = () => { hideHint(); if (started && !arrived) $('#fol').classList.add('on'); };
$('#fol').addEventListener('click', () => { view = 'follow'; yawU = 0; pitchU = 0; zoom = 1; $('#fol').classList.remove('on'); });
const speed = 1;

/* ---------- journey: stops and captions ---------- */
const STOPS = [[0, 'Home'], [.33, 'Old town'], [.62, 'Lotus lake'], [1, 'Palace']];
const CAPS = [[.1, `${G}'s baraat sets out, dhol first`], [.22, 'Through the old town, every window lit'], [.42, 'Past the lotus lake and its floating diyas'], [.66, 'The elephant leads the way to the palace'], [.86, `${B} is waiting at the gate`]];
const stEls = () => [...document.querySelectorAll('.rail .st')];
let capI = -1, capT;
function caption(i) { if (arrived) return; const c = $('#cap'); c.classList.remove('on'); clearTimeout(capT); setTimeout(() => { if (arrived) return; c.textContent = CAPS[i][1]; c.classList.add('on'); capT = setTimeout(() => c.classList.remove('on'), 4200); }, 250); }

/* ---------- loop ---------- */
const START = 48 / LEN, END = 1 - 24 / LEN;   // head starts 48 m in, so the whole procession is on the carpet
let headU = START, started = false, arrived = false, fwT = 0, introSpin = 0;
let last = performance.now(), elapsed = 0;
const tmpV2 = new THREE.Vector3(), tmpV = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), o3 = new THREE.Object3D();
const DUR = 70;   // seconds from home to gate at 1x

function place(t, dt) {
  const hu = headU;
  crew.forEach(c => {
    const u = hu - c.back / LEN, p = at(u), tg = tanAt(u), n = tmpV.set(-tg.z, 0, tg.x);
    const moving = started && !arrived, bob = moving ? 1 : .25, k = t * (c.kind === 'ele' ? 3.2 : 6) + c.ph;
    c.obj.position.set(p.x + n.x * c.side, 0, p.z + n.z * c.side);
    c.obj.rotation.y = Math.atan2(tg.x, tg.z);
    const U = c.obj.userData;
    if (c.kind === 'sprite') { const sp = U.sprite; if (!sp.visible) return;
      const a0 = tmpV.copy(c.obj.position).project(cam).x, a1 = tmpV2.copy(c.obj.position).addScaledVector(tg, 2).project(cam).x; const dir = (a1 >= a0 ? 1 : -1) * U.faces;
      let sx = 1, y = 0, rot = 0;
      if (c.act === 'ele') { y = Math.abs(Math.sin(k * .5)) * .12 * bob; rot = Math.sin(k * .5) * .02 * bob; }
      else if (c.act === 'horse') { y = Math.abs(Math.sin(k * .9)) * .22 * bob; rot = Math.sin(k * .9) * .035 * bob; }
      else if (c.act === 'dance') { y = Math.abs(Math.sin(k * .8)) * .45; rot = Math.sin(k * .4) * .14; sx = Math.cos(k * .35); if (Math.abs(sx) < .12) sx = .12 * Math.sign(sx || 1); }
      else if (c.act === 'dhol') { y = Math.abs(Math.sin(k * 1.6)) * .14; rot = Math.sin(k * 1.6) * .05; }
      else { y = Math.abs(Math.sin(k)) * .08 * bob; rot = Math.sin(k) * .03 * bob; }
      sp.position.y = y; sp.material.rotation = rot; sp.scale.x = U.w * dir * sx;
      if (c.lamp) c.lamp.position.y = 1.4 + y; return; }
    if (U.legs) { U.legs.forEach((l, i) => l.rotation.x = Math.sin(k + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * .35 * bob); c.obj.position.y = Math.abs(Math.sin(k)) * .08 * bob;
      if (U.ear1) { U.ear1.rotation.y = 1.1 + Math.sin(t * 2.2) * .25; U['ear-1'].rotation.y = -1.1 - Math.sin(t * 2.2) * .25; } }
    if (U.body) {
      const sw = Math.sin(k);
      if (c.kind === 'dance') { U.body.position.y = Math.abs(Math.sin(k * .8)) * .35; U.body.rotation.y = Math.sin(k * .4) * .9; U.armL.rotation.z = -2.4 + Math.sin(k) * .5; U.armR.rotation.z = 2.4 - Math.sin(k + 1) * .5; U.legL.rotation.x = sw * .4; U.legR.rotation.x = -sw * .4; }
      else if (c.kind === 'dhol') { U.armL.rotation.x = -1.2 + Math.sin(k * 2) * .5; U.armR.rotation.x = -1.2 - Math.sin(k * 2) * .5; U.body.position.y = Math.abs(sw) * .12; U.legL.rotation.x = sw * .35 * bob; U.legR.rotation.x = -sw * .35 * bob; U.body.rotation.y = Math.sin(k * .5) * .3; }
      else { U.legL.rotation.x = sw * .5 * bob; U.legR.rotation.x = -sw * .5 * bob; if (c.kind !== 'walk' || c.obj !== bearer) { U.armL.rotation.x = -sw * .4 * bob; U.armR.rotation.x = sw * .4 * bob; } U.body.position.y = Math.abs(sw) * .06 * bob; }
    }
  });
  ch.userData.can.rotation.y += dt * .8;
  groom.userData.body.position.y = Math.abs(Math.sin(t * 6)) * .05;
  // lamp glows follow the lamps
  const a = lampGlowGeo.attributes.position; lampGlows.forEach((l, i) => { l.getWorldPosition(tmpV); a.setXYZ(i, tmpV.x, tmpV.y + .9, tmpV.z); }); a.needsUpdate = true;
}

function frame() {
  const now = performance.now(), dt = Math.min((now - last) / 1000, .05); last = now; elapsed += dt; const t = elapsed;
  if (started && !arrived) { headU = Math.min(END, headU + dt * speed * (END - START) / DUR); if (headU >= END) arrive(); }
  place(t, dt);
  const head = at(headU), tg = tanAt(headU);
  // the warm light and the sun's shadow box ride with the procession
  const mid = at(headU - 20 / LEN); warm.position.set(mid.x, 6, mid.z);
  sunL.target.position.copy(mid); sunL.position.copy(mid).add(tmpV.set(-60, 45, -80));
  // camera
  const heading = Math.atan2(tg.x, tg.z);
  let target, yaw, pitch, dist;
  if (!started) { introSpin += dt * .05; target = at(headU - 20 / LEN).setY(1); yaw = heading + Math.PI + .6 + Math.sin(introSpin) * .6 + yawU; pitch = .62 + pitchU; dist = 44 * zoom; }
  else if (view === 'palace') { target = tmpV.copy(PALACE).add(new THREE.Vector3(0, arrived ? 2.5 : 8, arrived ? 33 : 10)); yaw = (arrived ? .35 : Math.PI * .08) + yawU + Math.sin(t * .08) * .25; pitch = (arrived ? .55 : .5) + pitchU; dist = (arrived ? 30 : 78) * zoom; }
  else if (view === 'sky') { target = at(headU - 20 / LEN).setY(0); yaw = heading + Math.PI + yawU; pitch = 1.05 + pitchU * .3; dist = 95 * zoom; }
  else { const hu = headU - 16 / LEN, ht = tanAt(hu); target = at(hu).setY(1); yaw = Math.atan2(ht.x, ht.z) + Math.PI + .4 + Math.sin(t * .07) * .15 + yawU; pitch = .86 + pitchU; dist = 46 * zoom; }
  const want = new THREE.Vector3(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, target.y + Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  want.y = Math.max(want.y, H(want.x, want.z) + 1.5);
  const k = 1 - Math.pow(.02, dt); camPos.lerp(want, started ? k : 1); camLook.lerp(target, started ? k : 1);
  cam.position.copy(camPos); cam.lookAt(camLook);
  // flames flicker; lake diyas bob
  flameMat.size = 1.9 + Math.sin(t * 9) * .08 + Math.sin(t * 13.7) * .06;
  swans.forEach(w => { const a = w.userData.ph + t * w.userData.sp; w.position.set(LAKE.x + Math.cos(a) * w.userData.r, -.3 + Math.sin(t * 1.5 + a) * .04, LAKE.y + Math.sin(a) * w.userData.r); w.rotation.y = -a + (w.userData.sp > 0 ? 0 : Math.PI); });
  const la = lakeGlowGeo.attributes.position; lakeDiyas.forEach((g, i) => { g.position.y = -.2 + Math.sin(t * 1.3 + g.userData.ph) * .06; la.setXYZ(i, g.position.x, g.position.y + .45, g.position.z); }); la.needsUpdate = true;
  // petals drift around what the camera looks at
  petals.visible = !RM;
  if (!RM) pet.forEach((p, i) => { p.y -= dt * p.s; p.x += Math.sin(t * p.w + i) * dt * .6; p.r += dt * p.w * 2; if (p.y < 0) { p.y = 16; p.x = rnd(-14, 14); p.z = rnd(-14, 14); }
    o3.position.set(camLook.x + p.x, camLook.y - 2 + p.y, camLook.z + p.z); o3.rotation.set(p.r, p.r * .7, 0); o3.updateMatrix(); petals.setMatrixAt(i, o3.matrix); });
  petals.instanceMatrix.needsUpdate = true;
  // fireworks
  if (arrived && !RM) { fwT -= dt; if (fwT < 0) { fwT = rnd(.35, .8); firework(new THREE.Vector3(PALACE.x + rnd(-30, 30), rnd(30, 48), PALACE.z + rnd(-20, 10))); } }
  for (let i = bursts.length - 1; i >= 0; i--) { const b = bursts[i]; b.t += dt; const p = b.pts.geometry.attributes.position;
    b.v.forEach((v, j) => { const s = b.t; p.setXYZ(j, b.o.x + v.x * s, b.o.y + v.y * s - 4.9 * s * s * .6, b.o.z + v.z * s); }); p.needsUpdate = true; b.pts.material.opacity = Math.max(0, 1 - b.t / 1.8);
    if (b.t > 1.8) { scene.remove(b.pts); b.pts.geometry.dispose(); b.pts.material.dispose(); bursts.splice(i, 1); } }
  // rail and captions
  const prog = (headU - START) / (END - START);
  if (started) { let ci2 = -1; CAPS.forEach(([u], i) => { if (prog >= u) ci2 = i; }); if (ci2 !== capI && ci2 > -1) { capI = ci2; caption(ci2); } }
  R.render(scene, cam);
  requestAnimationFrame(frame);
}

function arrive() {
  arrived = true; $('#cap').classList.remove('on'); $('#fol').classList.remove('on'); $('#hint').classList.remove('on'); hintN = 9;
  view = 'palace'; yawU = 0; pitchU = 0; zoom = 1; $('#ban').classList.add('on');
  setTimeout(() => { $('#ban').classList.remove('on'); $('#ar').classList.add('on'); $('#inv').focus({ preventScroll: true }); }, 5200);
  if (navigator.vibrate) navigator.vibrate([20, 60, 20]);
}
$('#again').addEventListener('click', () => { $('#ar').classList.remove('on'); arrived = false; headU = START; capI = -1; view = 'follow'; });
$('#join').addEventListener('click', () => { started = true; $('#in').classList.add('out'); $('#hud').classList.add('on'); cv.focus({ preventScroll: true }); setTimeout(() => $('#ttl').classList.add('on'), 400); setTimeout(() => $('#ttl').classList.remove('on'), 6500); setTimeout(showHint, 7200); });

addEventListener('resize', () => { R.setSize(innerWidth, innerHeight); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); });

/* warm up: compile and draw once before showing */
place(0, 0);
R.compile(scene, cam);
setPc(100);
requestAnimationFrame(frame);
setTimeout(() => { $('#ld').classList.add('out'); $('#join').focus({ preventScroll: true }); }, 900);
window.__world = { get headU() { return headU; }, set headU(v) { headU = v; }, arrive, get arrived() { return arrived; } };
