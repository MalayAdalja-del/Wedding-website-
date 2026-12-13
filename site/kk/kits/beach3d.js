/* Goa: a sangeet on the beach at sunset. Scroll walks you up the sand to a white-draped mandap
   where the bride and groom dolls stand; the sun sinks, the string lights come on and lanterns rise.
   Built in code with three.js; the dolls are the shared couple image. */
import * as THREE from '/vendor/three/three.module.js';
import { cutout } from '/kk/kits/shrine3d.js';

export function mount(host, section, opt = {}) {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  R.setPixelRatio(Math.min(devicePixelRatio || 1, 1.6)); R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  host.appendChild(R.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, 1, .1, 800);
  const fog = new THREE.Fog(0xf0a070, 40, 220); scene.fog = fog;
  const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .85, flatShading: true, ...o });
  const glowTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,250,225,1)'); r.addColorStop(.3, 'rgba(255,200,110,.8)'); r.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const glow = (size, op = 1) => new THREE.PointsMaterial({ size, map: glowTex, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });

  // sky with a sinking sun
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { k: { value: 0 }, sun: { value: new THREE.Vector3(0, .12, -1).normalize() } },
    vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float k;uniform vec3 sun;varying vec3 v;void main(){float h=v.y;vec3 b0=mix(vec3(1.,.78,.5),vec3(.98,.45,.42),k),m0=mix(vec3(.98,.62,.45),vec3(.55,.25,.45),k),t0=mix(vec3(.45,.55,.8),vec3(.12,.1,.3),k);vec3 c=mix(b0,m0,smoothstep(0.,.18,h));c=mix(c,t0,smoothstep(.15,.6,h));float s=max(dot(v,sun),0.);c+=vec3(1.,.85,.55)*pow(s,300.)*2.+vec3(1.,.6,.3)*pow(s,8.)*.5;gl_FragColor=vec4(c,1.);}' }));
  scene.add(sky);
  const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => { const a = Math.random() * 6.28, b = Math.random() * 1.2 + .25; return i % 3 === 0 ? Math.cos(a) * Math.cos(b) * 480 : i % 3 === 1 ? Math.sin(b) * 480 : Math.sin(a) * Math.cos(b) * 480; }), 3)), new THREE.PointsMaterial({ size: 1.4, sizeAttenuation: false, color: 0xfff3dc, transparent: true, opacity: 0, fog: false }));
  scene.add(stars);

  // sea: a rolling shader surface
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 300, 120, 60), new THREE.ShaderMaterial({ fog: false,
    uniforms: { t: { value: 0 }, k: { value: 0 } },
    vertexShader: 'uniform float t;varying float vh;varying vec2 vu;void main(){vec3 p=position;float w=sin(p.x*.08+t*1.1)*.35+sin(p.y*.15+t*1.6)*.25;p.z+=w;vh=w;vu=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
    fragmentShader: 'uniform float k;varying float vh;varying vec2 vu;void main(){vec3 d=mix(vec3(.12,.42,.5),vec3(.1,.18,.32),k),l=mix(vec3(.98,.7,.45),vec3(.85,.4,.45),k);vec3 c=mix(d,l,smoothstep(.0,.6,vh+.25)*(1.-vu.y)*.8);float glint=smoothstep(.45,.6,vh)*(1.-abs(vu.x-.5)*3.);c+=vec3(1.,.8,.5)*max(glint,0.)*.6;gl_FragColor=vec4(c,1.);}' }));
  sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.2, -170); scene.add(sea);
  // foam line
  const foam = new THREE.Mesh(new THREE.PlaneGeometry(600, 1.4), new THREE.MeshBasicMaterial({ color: 0xfff6e8, transparent: true, opacity: .7, fog: false })); foam.rotation.x = -Math.PI / 2; foam.position.set(0, -.05, -21); scene.add(foam);
  // sand
  { const g = new THREE.PlaneGeometry(300, 60, 80, 20); g.rotateX(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, Math.sin(x * .1) * .25 + Math.cos(z * .2 + x * .05) * .2 + Math.max(0, z - 10) * .08); }
    g.computeVertexNormals(); const s = new THREE.Mesh(g, M(0xe9c99a)); s.position.z = 10; scene.add(s); }

  scene.add(new THREE.HemisphereLight(0xffd6b0, 0x806050, 1.1));
  const sun = new THREE.DirectionalLight(0xffb070, 2.2); sun.position.set(0, 20, -80); scene.add(sun);

  // palms
  const palm = (x, z, h, lean) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
    const curve = new THREE.CatmullRomCurve3([0, .25, .55, 1].map(f => new THREE.Vector3(lean * f * f * h * .35, f * h, 0)));
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 16, .28, 6), M(0x8a6a4a)));
    const top = curve.getPoint(1), fronds = new THREE.Group(); fronds.position.copy(top); g.add(fronds);
    for (let k = 0; k < 8; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.1, 6, 1), M(0x3f7a3a, { side: THREE.DoubleSide }));
      const pp = f.geometry.attributes.position; for (let i = 0; i < pp.count; i++) { const xx = pp.getX(i) + 2.1; pp.setY(i, pp.getY(i) * (1 - xx / 4.6)); pp.setZ(i, -xx * xx * .09); } f.geometry.computeVertexNormals();
      f.geometry.translate(2.1, 0, 0); f.rotation.set(0, k / 8 * Math.PI * 2, -.25); fronds.add(f); }
    g.userData.fronds = fronds; return g; };
  const palms = [[-9, -6, 9, 1], [9.5, -4, 10, -1], [-16, 2, 8, .7], [15, 4, 9, -.8], [-24, -8, 11, 1], [24, -10, 10, -1], [-6, 12, 7, .5], [7, 14, 8, -.6]].map(a => palm(...a));

  // the mandap: four poles, flowing white drapes, marigold strands
  const mandap = new THREE.Group(); mandap.position.set(0, 0, -8); scene.add(mandap);
  const WHITE = M(0xfbf6ee), GOLD = M(0xe2b45a, { metalness: .6, roughness: .35, flatShading: false });
  [[-3, -2.4], [3, -2.4], [-3, 2.4], [3, 2.4]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(.12, .14, 5.2, 8), GOLD); p.position.set(x, 2.6, z); mandap.add(p); });
  const roof = new THREE.Mesh(new THREE.BoxGeometry(6.4, .18, 5), GOLD); roof.position.y = 5.2; mandap.add(roof);
  const drapes = []; [[-3, 0, 1], [3, 0, -1]].forEach(([x, , s]) => { for (const z of [-2.4, 2.4]) { const d = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 5, 6, 14), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .86, side: THREE.DoubleSide, roughness: .9 }));
    d.position.set(x + s * .5, 2.6, z); d.rotation.y = s * .4; d.userData.base = d.geometry.attributes.position.array.slice(); mandap.add(d); drapes.push(d); } });
  { const top = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 5, 10, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .8, side: THREE.DoubleSide })); top.rotation.x = Math.PI / 2; top.position.y = 5.05;
    const pp = top.geometry.attributes.position; for (let i = 0; i < pp.count; i++) pp.setZ(i, -Math.cos(pp.getX(i) / 6.4 * Math.PI) * .5 - Math.cos(pp.getY(i) / 5 * Math.PI) * .4 + .9); top.geometry.computeVertexNormals(); mandap.add(top); }
  { const pts = []; for (let s = 0; s < 3; s++) for (let k = 0; k <= 30; k++) { const f = k / 30; pts.push(new THREE.Vector3(-3 + f * 6, 5 - s * .14 - Math.sin(f * Math.PI) * (.6 + s * .2), 2.45)); }
    const im = new THREE.InstancedMesh(new THREE.SphereGeometry(.09, 6, 4), M(0xff9f1c), pts.length), o = new THREE.Object3D(); pts.forEach((p, i) => { o.position.copy(p); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); mandap.add(im); }
  const stage = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.9, .35, 40), WHITE); stage.position.y = .17; mandap.add(stage);
  // dolls
  const dm = new THREE.SpriteMaterial({ transparent: true, alphaTest: .08 }), doll = new THREE.Sprite(dm); doll.center.set(.5, 0); doll.position.set(0, .35, 0); doll.visible = false; mandap.add(doll);
  cutout(opt.dolls || '/cards/kagaz/dolls.png').then(c => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; dm.map = t; dm.needsUpdate = true; const h = 2.6; doll.scale.set(h * c.width / c.height, h, 1); doll.visible = true; }).catch(() => {});

  // string lights: between palms and the mandap, plus lanterns in jars along a sand path
  const sl = []; const hang = (a, b, n, sag) => { for (let k = 1; k < n; k++) { const f = k / n; const v = a.clone().lerp(b, f); v.y -= Math.sin(f * Math.PI) * sag; sl.push(v.x, v.y, v.z); } };
  const mtop = new THREE.Vector3(0, 5.3, -8);
  palms.slice(0, 4).forEach(p => { const t = p.userData.fronds.getWorldPosition(new THREE.Vector3()); t.y -= .4; hang(t, mtop, 26, 1.4); });
  hang(new THREE.Vector3(-9, 6, -6), new THREE.Vector3(9.5, 6, -4), 30, 1.8);
  const lights = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(sl, 3)), glow(.9, 0)); scene.add(lights);
  const jars = []; for (let k = 0; k < 14; k++) { const z = -4 + k * 2.2; [-1.6, 1.6].forEach(x => jars.push(x + Math.sin(k) * .2, .35, z)); }
  const jarPts = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(jars, 3)), glow(1.1, 0)); scene.add(jarPts);
  // sky lanterns rising over the sea
  const LN = 40, lan = new Float32Array(LN * 3), lv = []; for (let i = 0; i < LN; i++) { lan.set([THREE.MathUtils.randFloatSpread(60), -10, -20 - Math.random() * 60], i * 3); lv.push(.6 + Math.random() * .8, Math.random() * 6); }
  const lanG = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(lan, 3)); const lanP = new THREE.Points(lanG, glow(2.2, 0)); scene.add(lanP);

  const size = () => { const r = host.getBoundingClientRect(); R.setSize(r.width, r.height, false); R.domElement.style.width = '100%'; R.domElement.style.height = '100%'; cam.aspect = r.width / Math.max(1, r.height); cam.updateProjectionMatrix(); };
  size(); addEventListener('resize', size);
  const cl = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))), ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const t0 = performance.now(); let lanStart = 0;
  (function loop() {
    requestAnimationFrame(loop); const hr = host.getBoundingClientRect(); if (hr.bottom < -50 || hr.top > innerHeight + 50 || !hr.height) return;
    const t = (performance.now() - t0) / 1000, p = RM ? .8 : parseFloat(getComputedStyle(section).getPropertyValue('--sc-p')) || 0;
    const dusk = ease(cl(p, .1, .85)), walk = ease(cl(p, 0, .9));
    sky.material.uniforms.k.value = dusk; sky.material.uniforms.sun.value.set(0, .12 - dusk * .16, -1).normalize();
    sea.material.uniforms.t.value = t; sea.material.uniforms.k.value = dusk; stars.material.opacity = cl(dusk, .55, 1) * .8;
    fog.color.setRGB(.94 - dusk * .45, .63 - dusk * .4, .44 - dusk * .15); sun.intensity = 2.2 - dusk * 1.6; sun.color.setRGB(1, .7 - dusk * .2, .44 + dusk * .1);
    lights.material.opacity = cl(dusk, .25, .6) * (0.9 + Math.sin(t * 3) * .1); jarPts.material.opacity = cl(dusk, .2, .5);
    foam.position.z = -21 + Math.sin(t * .9) * .8; foam.material.opacity = .45 + Math.sin(t * .9) * .25;
    palms.forEach((g, i) => { g.userData.fronds.rotation.z = Math.sin(t * .8 + i) * .05; g.userData.fronds.rotation.x = Math.cos(t * .6 + i) * .04; });
    drapes.forEach((d, i) => { const a = d.geometry.attributes.position, b = d.userData.base; for (let k = 0; k < a.count; k++) { const y = b[k * 3 + 1]; a.setZ(k, b[k * 3 + 2] + Math.sin(t * 1.6 + y * .8 + i) * .18 * (2.5 - y) / 5); } a.needsUpdate = true; });
    // lanterns start rising once dusk falls
    if (dusk > .45) { if (!lanStart) lanStart = t; const a = lanG.attributes.position; for (let i = 0; i < LN; i++) { const s = (t - lanStart) * lv[i * 2] - lv[i * 2 + 1]; a.setY(i, s < 0 ? -10 : 2 + s * 1.2); a.setX(i, a.getX(i) + Math.sin(t * .5 + i) * .01); if (a.getY(i) > 70) a.setY(i, -10), lv[i * 2 + 1] = -(t - lanStart) * lv[i * 2]; } a.needsUpdate = true; lanP.material.opacity = 1; }
    const z = THREE.MathUtils.lerp(30, 3.2, walk), y = THREE.MathUtils.lerp(4.2, 2.1, walk), x = Math.sin(t * .15) * .6 * (1 - walk) + Math.sin(walk * Math.PI) * 3;
    cam.position.set(x, y, z); cam.lookAt(0, THREE.MathUtils.lerp(4, 2.2, walk), THREE.MathUtils.lerp(-30, -8, walk));
    R.render(scene, cam); if (opt.onProgress) opt.onProgress(p);
  })();
  return { renderer: R };
}
