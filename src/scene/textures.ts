// Every surface texture is drawn in code: no image downloads before the first frame.
import * as THREE from 'three';

const cv = (w: number, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')!] as const; };
const tex = (c: HTMLCanvasElement, srgb = false, repeat = 1) => {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat !== 1) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat); }
  t.anisotropy = 8;
  return t;
};

/** Seeded noise so every guest sees the same box. */
function rng(seed = 7) { return () => ((seed = (seed * 16807) % 2147483647) / 2147483647); }

/** Fine pile for velvet: used as a bump map so the sheen breaks up like real nap. */
export function velvetBump() {
  const [c, g] = cv(256), r = rng(11), img = g.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) { const v = 118 + r() * 40; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  g.putImageData(img, 0, 0);
  g.globalAlpha = .08; g.strokeStyle = '#fff';
  for (let i = 0; i < 160; i++) { g.beginPath(); const x = r() * 256, y = r() * 256; g.moveTo(x, y); g.lineTo(x + r() * 30 - 15, y + r() * 30 - 15); g.stroke(); }
  return tex(c, false, 6);
}

/** Dark silk ground with soft folds. */
export function silk() {
  const [c, g] = cv(1024);
  g.fillStyle = '#3a0c16'; g.fillRect(0, 0, 1024, 1024);
  const r = rng(3);
  for (let i = 0; i < 22; i++) {
    const x = r() * 1024, w = 40 + r() * 180, a = .05 + r() * .09;
    const grd = g.createLinearGradient(x - w, 0, x + w, 0);
    grd.addColorStop(0, 'rgba(255,190,190,0)'); grd.addColorStop(.5, `rgba(255,170,170,${a})`); grd.addColorStop(1, 'rgba(255,190,190,0)');
    g.save(); g.translate(512, 512); g.rotate(-.5 + r() * .3); g.translate(-512, -512); g.fillStyle = grd; g.fillRect(x - w, -300, w * 2, 1700); g.restore();
  }
  const v = g.createRadialGradient(512, 512, 120, 512, 512, 720);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.75)'); g.fillStyle = v; g.fillRect(0, 0, 1024, 1024);
  return tex(c, true);
}

/** Paisley: a teardrop with a curled tip, filled with a smaller echo and dots. */
function paisley(g: CanvasRenderingContext2D, x: number, y: number, s: number, rot: number) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const shape = (k: number) => { g.beginPath(); g.moveTo(0, -40 * k); g.bezierCurveTo(34 * k, -40 * k, 40 * k, 10 * k, 12 * k, 34 * k); g.bezierCurveTo(-4 * k, 46 * k, -30 * k, 40 * k, -30 * k, 14 * k); g.bezierCurveTo(-30 * k, -10 * k, -14 * k, -22 * k, 2 * k, -18 * k); g.bezierCurveTo(10 * k, -16 * k, 10 * k, -32 * k, 0, -40 * k); };
  g.lineWidth = 3.2; shape(1); g.stroke(); g.lineWidth = 2; shape(.62); g.stroke();
  for (let i = 0; i < 7; i++) { const a = -1.2 + i * .45; g.beginPath(); g.arc(Math.cos(a) * 22 - 6, Math.sin(a) * 22 + 10, 2.4, 0, 7); g.fill(); }
  g.restore();
}

function petalRing(g: CanvasRenderingContext2D, cx: number, cy: number, r0: number, r1: number, n: number, w: number) {
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    g.save(); g.translate(cx, cy); g.rotate(a);
    g.beginPath(); g.moveTo(0, r0); g.quadraticCurveTo(w, (r0 + r1) / 2, 0, r1); g.quadraticCurveTo(-w, (r0 + r1) / 2, 0, r0); g.stroke();
    g.restore();
  }
}

/** Gold filigree for the lid: white on black, used as alpha + bump on a gold metal plane. */
export function filigree(W = 1024, H = 724) {
  const [c, g] = cv(W, H);
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = 'round';
  // borders: double rule with bead line between
  const inset = (d: number, lw: number) => { g.lineWidth = lw; g.strokeRect(d, d, W - 2 * d, H - 2 * d); };
  inset(18, 5); inset(34, 2); inset(70, 2); inset(78, 4);
  g.fillStyle = '#fff';
  for (let x = 52; x < W - 40; x += 16) { g.beginPath(); g.arc(x, 52, 3, 0, 7); g.arc(x, H - 52, 3, 0, 7); g.fill(); }
  for (let y = 68; y < H - 40; y += 16) { g.beginPath(); g.arc(52, y, 3, 0, 7); g.arc(W - 52, y, 3, 0, 7); g.fill(); }
  // corner paisleys
  [[130, 130, .9, -.6], [W - 130, 130, .9, .6 + Math.PI / 2], [130, H - 130, .9, -.6 - Math.PI / 2], [W - 130, H - 130, .9, .6 + Math.PI]].forEach(([x, y, s, r]) => paisley(g, x, y, s, r));
  // vines along the long edges
  g.lineWidth = 2.4;
  for (const yy of [118, H - 118]) {
    g.beginPath(); for (let x = 210; x <= W - 210; x += 2) { const y = yy + Math.sin(x / 34) * 10; x === 210 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke();
    for (let x = 228; x < W - 220; x += 68) { const y = yy + Math.sin(x / 34) * 10; g.beginPath(); g.ellipse(x + 10, y - 12, 9, 4, -.7, 0, 7); g.stroke(); g.beginPath(); g.ellipse(x + 44, y + 12, 9, 4, .7, 0, 7); g.stroke(); }
  }
  // central medallion: rings of petals (the seal sits on its centre)
  const cx = W / 2, cy = H / 2;
  g.lineWidth = 2.6; petalRing(g, cx, cy, 120, 190, 16, 22);
  g.lineWidth = 2; petalRing(g, cx, cy, 196, 232, 32, 7);
  g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, 112, 0, 7); g.stroke(); g.beginPath(); g.arc(cx, cy, 240, 0, 7); g.stroke();
  for (let i = 0; i < 48; i++) { const a = i / 48 * Math.PI * 2; g.beginPath(); g.arc(cx + Math.cos(a) * 252, cy + Math.sin(a) * 252, 3.2, 0, 7); g.fill(); }
  // side paisley pairs flanking the medallion
  paisley(g, cx - 330, cy, 1.1, Math.PI / 2); paisley(g, cx + 330, cy, 1.1, -Math.PI / 2);
  return tex(c);
}

/** Bump for the M & U seal: raised monogram, beaded rim. Text drawn with a real font, never generated art. */
export function sealBump(mono: string) {
  const [c, g] = cv(512);
  const grd = g.createRadialGradient(256, 256, 0, 256, 256, 256);
  grd.addColorStop(0, '#9a9a9a'); grd.addColorStop(.86, '#7a7a7a'); grd.addColorStop(.92, '#d0d0d0'); grd.addColorStop(1, '#333');
  g.fillStyle = grd; g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#e6e6e6';
  for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; g.beginPath(); g.arc(256 + Math.cos(a) * 206, 256 + Math.sin(a) * 206, 7, 0, 7); g.fill(); }
  g.strokeStyle = '#e0e0e0'; g.lineWidth = 6; g.beginPath(); g.arc(256, 256, 186, 0, 7); g.stroke();
  g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = '150px "Rozha One", "Cormorant Garamond", Georgia, serif';
  g.shadowColor = '#000'; g.shadowBlur = 8;
  g.fillText(mono.replace(/\s/g, ''), 256, 270);
  return tex(c);
}

/** The panel behind the temple doors until a real couple photo is supplied: ivory silk with the monogram in gold. */
export function sanctumPanel(mono: string, photo?: HTMLImageElement | null) {
  const [c, g] = cv(512, 640);
  if (photo) {
    const s = Math.max(512 / photo.width, 640 / photo.height), w = photo.width * s, h = photo.height * s;
    g.drawImage(photo, (512 - w) / 2, (640 - h) / 2, w, h);
  } else {
    const grd = g.createRadialGradient(256, 300, 20, 256, 320, 420);
    grd.addColorStop(0, '#fff4dc'); grd.addColorStop(.6, '#f0d9a8'); grd.addColorStop(1, '#a8772e');
    g.fillStyle = grd; g.fillRect(0, 0, 512, 640);
    g.strokeStyle = 'rgba(138,95,30,.55)'; g.lineWidth = 2;
    petalRing(g, 256, 320, 150, 210, 24, 14);
    g.fillStyle = '#8a5f1e'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '120px "Rozha One", Georgia, serif'; g.fillText(mono.replace(/\s/g, ''), 256, 330);
  }
  return tex(c, true);
}

export function glowSprite(inner = 'rgba(255,214,140,1)', mid = 'rgba(255,150,60,.35)') {
  const [c, g] = cv(128);
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, inner); grd.addColorStop(.35, mid); grd.addColorStop(1, 'rgba(255,120,40,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  return tex(c, true);
}

export function flameSprite() {
  const [c, g] = cv(64, 128);
  const grd = g.createRadialGradient(32, 92, 2, 32, 80, 60);
  grd.addColorStop(0, 'rgba(255,255,235,1)'); grd.addColorStop(.25, 'rgba(255,214,120,1)'); grd.addColorStop(.6, 'rgba(255,120,30,.6)'); grd.addColorStop(1, 'rgba(255,80,0,0)');
  g.fillStyle = grd;
  g.beginPath(); g.moveTo(32, 6); g.bezierCurveTo(56, 60, 56, 110, 32, 120); g.bezierCurveTo(8, 110, 8, 60, 32, 6); g.fill();
  return tex(c, true);
}

/** A simple studio for reflections: warm softboxes in a dark room, so gold and silver have something to mirror. */
export function studioEnv(renderer: any) {
  const s = new THREE.Scene();
  s.background = new THREE.Color('#0a0304');
  const box = (w: number, h: number, col: string, i: number, p: [number, number, number], r: [number, number, number] = [0, 0, 0]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(...p); m.rotation.set(...r); s.add(m);
  };
  box(6, 3, '#ffe2b0', 3.2, [-4, 5, 2], [-Math.PI / 2.6, 0, -.4]);   // key softbox, upper left
  box(2, 6, '#ffcf8a', 1.6, [6, 2, -2], [0, -Math.PI / 2, 0]);        // warm rim, right
  box(8, 1.2, '#ffffff', 1.1, [0, 7, -4], [Math.PI / 2, 0, 0]);       // top strip for silver highlights
  box(10, 4, '#5a1420', .6, [0, -1, 6]);                              // maroon bounce from the silk
  const pm = new THREE.PMREMGenerator(renderer);
  const rt = pm.fromScene(s, .02);
  pm.dispose();
  return rt.texture;
}
