// The Royal Heirloom opener: a maroon velvet box with gold filigree and an M & U seal.
// Tap: the seal catches the light, a bell rings, the lid opens on its hinges, warm light spills out,
// a silver-and-gold mandir rises, the diya lights, the temple doors open onto the couple.
// Real geometry throughout, so the guest can turn the box with a finger before opening it.
import * as THREE from 'three';
import { timeline, ease, lerp, type Track } from '../lib/motion';
import { sound } from '../lib/sound';
import * as T from './textures';

export interface BoxOptions { monogram: string; photo?: string | null; cards?: string[]; reduced: boolean; onStage?: (s: string) => void }
export interface BoxHandle { open(): Promise<void>; dispose(): void; ready: Promise<void> }

const GOLD = '#d8a64a', SILVER = '#d7d9dc', MAROON = '#420814';

export function mountBox(host: HTMLElement, o: BoxOptions): BoxHandle {
  const canvas = document.createElement('canvas');
  canvas.className = 'km-gl';
  canvas.setAttribute('aria-hidden', 'true');
  host.appendChild(canvas);

  const lowEnd = (navigator.hardwareConcurrency || 4) <= 4 && /Android|iPhone/.test(navigator.userAgent);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowEnd, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lowEnd ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  scene.environment = T.studioEnv(renderer);
  scene.environmentIntensity = .9;
  scene.background = new THREE.Color('#12030a');
  scene.fog = new THREE.Fog('#12030a', 7, 16);

  const camera = new THREE.PerspectiveCamera(32, 1, .05, 60);
  const look = new THREE.Vector3(0, .45, 0);

  // ---------- materials ----------
  const velvetBump = T.velvetBump();
  const velvet = new THREE.MeshPhysicalMaterial({
    color: MAROON, roughness: .92, metalness: 0, sheen: 1, sheenColor: new THREE.Color('#c85868'), sheenRoughness: .42,
    bumpMap: velvetBump, bumpScale: .6, envMapIntensity: .25,
  });
  const lining = new THREE.MeshPhysicalMaterial({ color: '#7a1424', roughness: .4, sheen: .6, sheenColor: new THREE.Color('#ffc0a0'), envMapIntensity: .6 });
  const gold = new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: .28, envMapIntensity: 1.6 });
  const goldSatin = new THREE.MeshStandardMaterial({ color: '#c8933c', metalness: 1, roughness: .45, envMapIntensity: 1.4 });
  const silver = new THREE.MeshStandardMaterial({ color: SILVER, metalness: .92, roughness: .24, envMapIntensity: 2.4 });
  const silverMatte = new THREE.MeshStandardMaterial({ color: '#c4c6c9', metalness: .85, roughness: .4, envMapIntensity: 2 });

  // ---------- ground ----------
  const ground = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshPhysicalMaterial({ map: T.silk(), roughness: .55, sheen: .35, sheenColor: new THREE.Color('#c86a78'), sheenRoughness: .5, color: '#8a6a6e' }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

  // ---------- the box ----------
  const W = 2.4, D = 1.7, H = .72, WALL = .08, LT = .26;
  const box = new THREE.Group(); scene.add(box);
  const wall = (w: number, h: number, d: number, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), velvet); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; box.add(m); return m;
  };
  wall(W, .06, D, 0, .03, 0);
  wall(W, H, WALL, 0, H / 2, D / 2 - WALL / 2); wall(W, H, WALL, 0, H / 2, -D / 2 + WALL / 2);
  wall(WALL, H, D - 2 * WALL, W / 2 - WALL / 2, H / 2, 0); wall(WALL, H, D - 2 * WALL, -W / 2 + WALL / 2, H / 2, 0);
  // inner satin lining and a gold rim along the top edge of the walls
  const lin = new THREE.Mesh(new THREE.BoxGeometry(W - 2 * WALL - .002, H - .06, D - 2 * WALL - .002), [lining, lining, lining, lining, lining, lining].map(m => { const c = m.clone(); c.side = THREE.BackSide; return c; }));
  lin.position.y = H / 2 + .03; lin.receiveShadow = true; box.add(lin);
  const rimShape = new THREE.Shape(); rimShape.moveTo(-W / 2, -D / 2); rimShape.lineTo(W / 2, -D / 2); rimShape.lineTo(W / 2, D / 2); rimShape.lineTo(-W / 2, D / 2);
  const hole = new THREE.Path(); hole.moveTo(-W / 2 + WALL, -D / 2 + WALL); hole.lineTo(-W / 2 + WALL, D / 2 - WALL); hole.lineTo(W / 2 - WALL, D / 2 - WALL); hole.lineTo(W / 2 - WALL, -D / 2 + WALL); rimShape.holes.push(hole);
  const rim = new THREE.Mesh(new THREE.ExtrudeGeometry(rimShape, { depth: .02, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 2 }), gold);
  rim.rotation.x = -Math.PI / 2; rim.position.y = H; box.add(rim);
  // thin gold band around the base and corner caps
  const band = new THREE.Mesh(new THREE.BoxGeometry(W + .012, .035, D + .012), gold); band.position.y = .1; box.add(band);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(.11, H + .01, .11), goldSatin); cap.position.set(sx * (W / 2 - .045), H / 2, sz * (D / 2 - .045)); cap.castShadow = true; box.add(cap);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(.07, 20, 12), gold); foot.position.set(sx * (W / 2 - .1), -.01, sz * (D / 2 - .1)); foot.scale.y = .5; box.add(foot);
  }

  // lid, hinged along the back edge
  const hinge = new THREE.Group(); hinge.position.set(0, H, -D / 2); box.add(hinge);
  const lid = new THREE.Group(); lid.position.set(0, 0, D / 2); hinge.add(lid);
  const LW = W + .08, LD = D + .08;
  const lidBody = new THREE.Mesh(new THREE.BoxGeometry(LW, LT, LD), velvet); lidBody.position.y = LT / 2; lidBody.castShadow = true; lid.add(lidBody);
  const lidUnder = new THREE.Mesh(new THREE.PlaneGeometry(LW - .16, LD - .16), lining); lidUnder.rotation.x = Math.PI / 2; lidUnder.position.y = -.001; lid.add(lidUnder);
  const lidBand = new THREE.Mesh(new THREE.BoxGeometry(LW + .01, .03, LD + .01), gold); lidBand.position.y = .02; lid.add(lidBand);
  // filigree plate: gold metal shown only where the pattern is drawn
  const fil = T.filigree();
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(LW - .1, (LW - .1) * 724 / 1024), new THREE.MeshStandardMaterial({ color: GOLD, metalness: 1, roughness: .3, alphaMap: fil, transparent: true, bumpMap: fil, bumpScale: 1.2, alphaTest: .25 }));
  plate.scale.y = (LD - .1) / ((LW - .1) * 724 / 1024);
  plate.rotation.x = -Math.PI / 2; plate.position.y = LT + .002; lid.add(plate);
  // seal: a domed gold disc with the monogram raised in relief
  const sealMat = new THREE.MeshStandardMaterial({ color: '#e0b25a', metalness: 1, roughness: .26, bumpMap: T.sealBump(o.monogram), bumpScale: 3.2 });
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(.27, .29, .05, 64), [goldSatin, sealMat, gold]);
  seal.position.y = LT + .028; seal.castShadow = true; lid.add(seal);
  // hinges
  for (const sx of [-.7, .7]) { const h = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .32, 16), gold); h.rotation.z = Math.PI / 2; h.position.set(sx, .02, -D / 2 - .03); box.add(h); h.position.y = H + .01; }

  // ---------- the mandir ----------
  const TY = .56; // the temple stands on a riser so its doors clear the box walls
  const temple = new THREE.Group(); temple.position.set(0, -2.4, -.05); box.add(temple);
  const add = (geo: any, mat: any, x = 0, y = 0, z = 0, parent: any = temple) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; parent.add(m); return m; };
  // riser: a velvet-wrapped column with gold bands, so the temple stands above the walls
  const riser = add(new THREE.BoxGeometry(1.36, 2.4, .96), velvet, 0, -1.2); riser.castShadow = false;
  add(new THREE.BoxGeometry(1.38, .025, .98), gold, 0, -.02);
  // plinth: three stepped tiers with gold edges
  add(new THREE.BoxGeometry(1.5, .1, 1.05), silverMatte, 0, .05);
  add(new THREE.BoxGeometry(1.52, .02, 1.07), gold, 0, .105);
  add(new THREE.BoxGeometry(1.32, .1, .92), silverMatte, 0, .16);
  add(new THREE.BoxGeometry(1.16, .1, .8), silver, 0, .26);
  add(new THREE.BoxGeometry(1.18, .018, .82), gold, 0, .315);
  // sanctum walls (back and sides), front left open between pillars
  const sY = .33, sH = .62;
  add(new THREE.BoxGeometry(.9, sH, .05), silverMatte, 0, sY + sH / 2, -.3);
  add(new THREE.BoxGeometry(.05, sH, .6), silverMatte, -.43, sY + sH / 2, 0);
  add(new THREE.BoxGeometry(.05, sH, .6), silverMatte, .43, sY + sH / 2, 0);
  // pillars with bulb bases and capitals
  const pillar = (x: number, z: number) => {
    add(new THREE.CylinderGeometry(.035, .04, sH - .08, 16), silver, x, sY + sH / 2, z);
    add(new THREE.SphereGeometry(.055, 16, 10), gold, x, sY + .04, z).scale.y = .7;
    add(new THREE.BoxGeometry(.11, .04, .11), gold, x, sY + sH - .02, z);
  };
  pillar(-.5, .33); pillar(.5, .33); pillar(-.5, -.2); pillar(.5, -.2);
  // lintel and cornice
  add(new THREE.BoxGeometry(1.16, .07, .78), silver, 0, sY + sH + .035, .05);
  add(new THREE.BoxGeometry(1.2, .02, .82), gold, 0, sY + sH + .08, .05);
  // the couple panel inside the sanctum
  const panelTex = T.sanctumPanel(o.monogram);
  const panel = add(new THREE.PlaneGeometry(.5, .56), new THREE.MeshStandardMaterial({ map: panelTex, emissive: '#ffe3b0', emissiveMap: panelTex, emissiveIntensity: .25, roughness: .7 }), 0, sY + .32, -.27);
  if (o.photo) { const im = new Image(); im.onload = () => { const t = T.sanctumPanel(o.monogram, im); panel.material.map = t; panel.material.emissiveMap = t; panel.material.needsUpdate = true; }; im.src = o.photo; }
  // arch frame around the doorway
  const archShape = new THREE.Shape();
  archShape.moveTo(-.3, 0); archShape.lineTo(-.3, .36); archShape.quadraticCurveTo(-.3, .5, -.16, .54); archShape.quadraticCurveTo(-.04, .56, 0, .62);
  archShape.quadraticCurveTo(.04, .56, .16, .54); archShape.quadraticCurveTo(.3, .5, .3, .36); archShape.lineTo(.3, 0);
  archShape.lineTo(.36, 0); archShape.lineTo(.36, .4); archShape.quadraticCurveTo(.36, .58, .18, .6); archShape.quadraticCurveTo(.06, .62, 0, .7);
  archShape.quadraticCurveTo(-.06, .62, -.18, .6); archShape.quadraticCurveTo(-.36, .58, -.36, .4); archShape.lineTo(-.36, 0);
  const arch = add(new THREE.ExtrudeGeometry(archShape, { depth: .03, bevelEnabled: true, bevelSize: .006, bevelThickness: .006, bevelSegments: 2 }), gold, 0, sY, .3);
  arch.scale.setScalar(.92);
  // doors: two leaves hinged at the arch jambs, silver panels framed in gold
  const doorLeaf = (side: -1 | 1) => {
    const piv = new THREE.Group(); piv.position.set(side * .27, sY, .33); temple.add(piv);
    const leaf = new THREE.Group(); leaf.position.x = -side * .135; piv.add(leaf);
    add(new THREE.BoxGeometry(.27, .5, .022), silver, 0, .25, 0, leaf);
    add(new THREE.BoxGeometry(.2, .16, .03), gold, 0, .37, 0, leaf);
    add(new THREE.BoxGeometry(.2, .2, .03), gold, 0, .14, 0, leaf);
    add(new THREE.SphereGeometry(.018, 12, 8), gold, -side * .1, .25, .02, leaf);
    return piv;
  };
  const doorL = doorLeaf(-1), doorR = doorLeaf(1);
  // shikhara: a lathed tower with an amalaka ring and kalash finial
  const prof: any[] = [];
  for (let i = 0; i <= 24; i++) { const t = i / 24; prof.push(new THREE.Vector2(.36 * (1 - Math.pow(t, 1.8)) + .04, t * .82)); }
  const shik = add(new THREE.LatheGeometry(prof, 48), silver, 0, sY + sH + .09, -.02);
  // horizontal gold courses on the tower
  for (const t of [.12, .26, .4, .54, .68]) { const r = .36 * (1 - Math.pow(t, 1.8)) + .04; add(new THREE.TorusGeometry(r, .012, 8, 48), gold, 0, sY + sH + .09 + t * .82, -.02).rotation.x = Math.PI / 2; }
  add(new THREE.TorusGeometry(.07, .03, 12, 32), gold, 0, sY + sH + .09 + .83, -.02).rotation.x = Math.PI / 2;
  const kal: any[] = []; for (let i = 0; i <= 16; i++) { const t = i / 16; kal.push(new THREE.Vector2(.045 * Math.sin(t * Math.PI) + .008 + (t > .8 ? .02 * (t - .8) * 5 : 0), t * .16)); }
  add(new THREE.LatheGeometry(kal, 24), gold, 0, sY + sH + .09 + .85, -.02);
  // four small corner domes
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const dp: any[] = []; for (let i = 0; i <= 12; i++) { const t = i / 12; dp.push(new THREE.Vector2(.09 * Math.cos(t * Math.PI / 2), .1 * Math.sin(t * Math.PI / 2))); }
    add(new THREE.LatheGeometry(dp, 24), silver, sx * .5, sY + sH + .09, sz * .3 - (sz < 0 ? .05 : 0));
    add(new THREE.ConeGeometry(.015, .07, 8), gold, sx * .5, sY + sH + .22, sz * .3 - (sz < 0 ? .05 : 0));
  }
  shik.castShadow = true;
  // diya on the step before the doors
  const diya = new THREE.Group(); diya.position.set(0, .21, .41); temple.add(diya);
  const bowl: any[] = []; for (let i = 0; i <= 12; i++) { const t = i / 12; bowl.push(new THREE.Vector2(.01 + .07 * Math.sin(t * Math.PI / 2), .035 * t)); }
  add(new THREE.LatheGeometry(bowl, 24), gold, 0, 0, 0, diya).scale.z = 1.3;
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.flameSprite(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  flame.scale.set(.05, .1, 1); flame.position.y = .085; diya.add(flame);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glowSprite(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  halo.scale.set(.5, .5, 1); halo.position.y = .08; diya.add(halo);
  const diyaLight = new THREE.PointLight('#ffb35c', 0, 2.4, 1.6); diyaLight.position.y = .12; diya.add(diyaLight);

  // ---------- event cards: they rise with the temple and fan out behind it ----------
  const fan = new THREE.Group(); fan.position.set(0, .12, -.47); temple.add(fan);
  const loader = new THREE.TextureLoader();
  const CW = .66, CH = 1.18;
  const cardGeo = new THREE.PlaneGeometry(CW, CH); cardGeo.translate(0, CH / 2, 0);
  const edgeGeo = new THREE.PlaneGeometry(CW + .03, CH + .03); edgeGeo.translate(0, CH / 2, -.002);
  const cards = (o.cards ?? []).slice(0, 6).map((src, i, arr) => {
    const piv = new THREE.Group(); piv.position.z = -i * .004; fan.add(piv);
    const tex = loader.load(src); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    const face = new THREE.Mesh(cardGeo, new THREE.MeshStandardMaterial({ map: tex, roughness: .55, metalness: .05, emissive: '#3a2a10', emissiveIntensity: .25 }));
    const edge = new THREE.Mesh(edgeGeo, gold); face.castShadow = true;
    piv.add(edge, face); piv.scale.setScalar(.001);
    return { piv, a: (i - (arr.length - 1) / 2) * .3 };
  });

  // ---------- light ----------
  const key = new THREE.SpotLight('#ffe6bf', 40, 14, .32, .65, 1.6);
  key.position.set(-2.6, 5.2, 2.4); key.target.position.set(0, .4, 0); key.castShadow = true; key.shadow.mapSize.set(lowEnd ? 1024 : 2048, lowEnd ? 1024 : 2048); key.shadow.bias = -.0004; key.shadow.radius = 4;
  scene.add(key, key.target);
  const rimL = new THREE.DirectionalLight('#ffb070', 1.2); rimL.position.set(3, 2, -3); scene.add(rimL);
  scene.add(new THREE.HemisphereLight('#3a1018', '#0a0204', .5));
  const glint = new THREE.PointLight('#fff2cf', 0, 1.6, 2); glint.position.set(-1, H + LT + .35, .6); box.add(glint);
  const inner = new THREE.PointLight('#ffc070', 0, 2.6, 1.8); inner.position.set(0, H - .1, .1); box.add(inner);
  const spill = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.glowSprite('rgba(255,224,160,.9)', 'rgba(255,170,80,.25)'), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0 }));
  spill.scale.set(2.2, 1.6, 1); spill.position.set(0, H + .5, -.1); box.add(spill);

  // ---------- drifting motes and marigold petals ----------
  const N = lowEnd ? 60 : 140, pos = new Float32Array(N * 3), seeds = new Float32Array(N);
  for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - .5) * 4; pos[i * 3 + 1] = Math.random() * 3; pos[i * 3 + 2] = (Math.random() - .5) * 3; seeds[i] = Math.random() * 100; }
  const motesGeo = new THREE.BufferGeometry(); motesGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const motes = new THREE.Points(motesGeo, new THREE.PointsMaterial({ map: T.glowSprite('rgba(255,236,190,1)', 'rgba(255,200,120,.3)'), size: .045, transparent: true, opacity: .55, blending: THREE.AdditiveBlending, depthWrite: false }));
  scene.add(motes);
  const petals: any[] = [];
  const petalMat = new THREE.MeshStandardMaterial({ color: '#f28a1a', roughness: .6, side: THREE.DoubleSide, emissive: '#6a2200', emissiveIntensity: .3 });
  const petalGeo = new THREE.CircleGeometry(.035, 10); petalGeo.scale(1, 1.6, 1);
  for (let i = 0; i < (lowEnd ? 14 : 30); i++) { const p = new THREE.Mesh(petalGeo, petalMat); p.visible = false; p.userData = { s: Math.random() * 100, x: (Math.random() - .5) * 2.4, z: (Math.random() - .5) * 1.6 + .3 }; scene.add(p); petals.push(p); }

  // ---------- camera framing ----------
  // shots are [position, look target]; framing widens on tall phone screens so the whole box fits
  let aspect = 1, opened = false, tl: ReturnType<typeof timeline> | null = null;
  const fit = (k: number) => Math.max(1, k / aspect);
  const shotA = () => { const f = fit(.95); return { p: new THREE.Vector3(0, 2.6 * f, 4.4 * f), l: new THREE.Vector3(0, .38, 0) }; };
  const shotB = () => { const f = fit(.85); return { p: new THREE.Vector3(0, 2.4 * f, 4.4 * f), l: new THREE.Vector3(0, 1.25, -.1) }; };
  const shotC = () => { const f = fit(1.15); return { p: new THREE.Vector3(0, 2 + .3 * f, 3.3 * f), l: new THREE.Vector3(0, 1.4, -.1) }; };
  let shot = shotA(); camera.position.copy(shot.p); look.copy(shot.l);

  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight; aspect = w / Math.max(1, h);
    renderer.setSize(w, h, false); camera.aspect = aspect; camera.fov = 32; camera.updateProjectionMatrix();
    if (!tl) { shot = !opened ? shotA() : shotC(); camera.position.copy(shot.p); look.copy(shot.l); }
  };
  const ro = new ResizeObserver(resize); ro.observe(host); resize();

  // pointer / tilt: turn the box a little before it opens
  let tx = 0, ty = 0, cx = 0, cy = 0;
  const onMove = (e: PointerEvent) => { const r = host.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; };
  host.addEventListener('pointermove', onMove);

  // ---------- render loop ----------
  let running = true, visible = true, clock = 0, last = performance.now();
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(host);
  const camFrom = new THREE.Vector3(), lookFrom = new THREE.Vector3();

  const frame = (now: number) => {
    if (!running) return;
    requestAnimationFrame(frame);
    if (!visible || document.hidden) { last = now; return; }
    const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt;
    if (tl && !tl.tick(now)) tl = null;
    // idle drift and finger parallax
    cx += (tx - cx) * .05; cy += (ty - cy) * .05;
    if (!opened && !o.reduced) { box.rotation.y = Math.sin(clock * .35) * .06 + cx * .22; box.rotation.x = cy * .04; }
    if (!tl) { camera.position.lerp(shot.p.clone().add(new THREE.Vector3(cx * .18, -cy * .1, 0)), .03); look.lerp(shot.l, .05); }
    camera.lookAt(look);
    // motes and petals
    const pa = motesGeo.attributes.position;
    for (let i = 0; i < N; i++) { pa.array[i * 3 + 1] += dt * (.05 + (seeds[i] % 1) * .06); pa.array[i * 3] += Math.sin(clock + seeds[i]) * dt * .03; if (pa.array[i * 3 + 1] > 3.2) pa.array[i * 3 + 1] = 0; }
    pa.needsUpdate = true;
    for (const p of petals) if (p.visible) { const u = p.userData; u.y -= dt * (.18 + (u.s % 1) * .12); p.position.set(u.x + Math.sin(clock * .8 + u.s) * .25, u.y, u.z + Math.cos(clock * .6 + u.s) * .15); p.rotation.set(clock * 1.3 + u.s, clock * .9 + u.s, clock * .4); if (u.y < .2) u.y = 2.8 + Math.random(); }
    // the diya flickers once lit
    if (flame.material.opacity > 0) { const f = .85 + Math.sin(clock * 17) * .06 + Math.sin(clock * 29 + 1) * .05 + (Math.random() - .5) * .04; flame.scale.set(.05 * f, .1 * (2 - f), 1); diyaLight.intensity = diyaLight.userData.base * f; }
    renderer.render(scene, camera);
  };
  diyaLight.userData.base = 0;
  requestAnimationFrame(frame);

  const ready = (document.fonts?.ready ?? Promise.resolve()).then(() => {
    // re-draw the monogram textures now that the display font has arrived
    sealMat.bumpMap = T.sealBump(o.monogram); sealMat.needsUpdate = true;
    if (!o.photo) { const t = T.sanctumPanel(o.monogram); panel.material.map = t; panel.material.emissiveMap = t; panel.material.needsUpdate = true; }
  });

  function setFinal() {
    hinge.rotation.x = -1.95; temple.position.y = TY; inner.intensity = 3; spill.material.opacity = .32;
    flame.material.opacity = 1; halo.material.opacity = .9; diyaLight.userData.base = 2.2; diyaLight.intensity = 2.2;
    doorL.rotation.y = -1.9; doorR.rotation.y = 1.9; shot = shotC(); camera.position.copy(shot.p); look.copy(shot.l);
    petals.forEach(p => { p.visible = true; p.userData.y = Math.random() * 2.8; });
    cards.forEach(c => { c.piv.scale.setScalar(1); c.piv.rotation.z = -c.a; });
  }

  /** A camera move that starts from wherever the camera is when it begins. */
  function camMove(at: number, dur: number, to: () => { p: any; l: any }): Track {
    let started = false;
    return { at, dur, ease: ease.inOutCubic, run: k => {
      if (!started) { started = true; camFrom.copy(camera.position); lookFrom.copy(look); }
      const s = to(); camera.position.lerpVectors(camFrom, s.p, k); look.lerpVectors(lookFrom, s.l, k); if (k >= 1) shot = s;
    } };
  }

  function open(): Promise<void> {
    if (opened) return Promise.resolve();
    opened = true; sound.unlock();
    if (o.reduced) { setFinal(); o.onStage?.('done'); return Promise.resolve(); }
    const rotY0 = box.rotation.y, rotX0 = box.rotation.x;
    return new Promise(resolve => {
      const tracks: Track[] = [
        { at: 0, dur: .6, ease: ease.outCubic, run: k => { box.rotation.y = lerp(rotY0, 0, k); box.rotation.x = lerp(rotX0, 0, k); } },
        // 1. the monogram catches the light: a glint sweeps across the seal
        { at: 0, dur: .9, ease: ease.inOutSine, run: k => { glint.intensity = Math.sin(k * Math.PI) * 6; glint.position.x = lerp(-1, 1, k); } },
        // 2. bell
        { at: .35, dur: 0, run: () => { sound.bell(); o.onStage?.('bell'); } },
        // 3. the lid lifts on its hinges, slow at first, then swings
        { at: .9, dur: 2.1, ease: ease.inOutCubic, run: k => { hinge.rotation.x = -1.95 * k; } },
        { at: 1.0, dur: 0, run: () => sound.swell() },
        // 4. warm light spills out
        { at: 1.2, dur: 1.8, ease: ease.outCubic, run: k => { inner.intensity = 3 * k; spill.material.opacity = .32 * k; key.intensity = lerp(40, 30, k); } },
        // camera rises to watch the temple come up
        camMove(1.6, 2.6, shotB),
        // 5. the mandir rises out of the box
        { at: 2.3, dur: 2.4, ease: ease.outQuint, run: k => { temple.position.y = lerp(-2.4, TY, k); } },
        { at: 2.6, dur: 0, run: () => o.onStage?.('temple') },
        // the event cards stand up behind the temple and fan open
        { at: 3.6, dur: .9, ease: ease.outCubic, run: k => cards.forEach(c => c.piv.scale.setScalar(Math.max(.001, k))) },
        { at: 4.2, dur: 1.8, ease: ease.outBack, run: k => cards.forEach(c => { c.piv.rotation.z = -c.a * k; }) },
        // 6. the diya lights
        { at: 4.5, dur: .7, ease: ease.outCubic, run: k => { flame.material.opacity = k; halo.material.opacity = .9 * k; diyaLight.userData.base = 2.2 * k; } },
        { at: 4.7, dur: 0, run: () => sound.bell(.45) },
        // 7. the doors open
        { at: 5.2, dur: 1.9, ease: ease.inOutCubic, run: k => { doorL.rotation.y = -1.9 * k; doorR.rotation.y = 1.9 * k; } },
        { at: 5.4, dur: 0, run: () => { petals.forEach(p => { p.visible = true; p.userData.y = 2.4 + Math.random() * 1.6; }); o.onStage?.('doors'); } },
        // 8. the camera moves in to the couple
        camMove(5.6, 2.6, shotC),
        { at: 8.3, dur: 0, run: () => { o.onStage?.('done'); resolve(); } },
      ];
      tl = timeline(tracks);
    });
  }

  return {
    open, ready,
    dispose() { running = false; ro.disconnect(); io.disconnect(); host.removeEventListener('pointermove', onMove); renderer.dispose(); canvas.remove(); },
  };
}
