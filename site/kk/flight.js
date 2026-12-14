/* Scroll film, shared by the designs that have one. The build (or the studio) cuts a camera-flight video into
   numbered JPEG frames plus count.json; this player draws the frame that matches the guest's scroll.
   Phones: the 720p footage stays in a sharp window (fit to the screen width, feathered into the section's own
   colour) and moves gently closer as the camera goes in, because filling a phone screen with 720p blurs it.
   Wide screens: the footage fills the screen. A second, optional film (the couple close-up) takes over for the
   finale. Coarse frames load first so it starts at once; a still stays in place if nothing loads. */
window.kkFlight = function (sec, o) {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stage = sec.querySelector('[data-sc-stage]'), cv = sec.querySelector('.kf-cv'), g = cv.getContext('2d');
  const caps = [...sec.querySelectorAll('[data-kf-at]')];
  const wide = innerWidth / innerHeight > 1.05; if (wide) sec.classList.add('kf-wide');
  const cl = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))), ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const films = {};
  const load = (key, dir) => fetch(o.base + dir + '/count.json').then(r => r.ok ? r.json() : null).then(j => {
    if (!j || !(j.n > 5)) return; const F = films[key] = { n: j.n, ims: new Array(j.n) };
    const order = []; for (const st of [16, 8, 4, 2, 1]) for (let i = 0; i < j.n; i += st) if (!order.includes(i)) order.push(i);
    let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = 'async';
      im.onload = () => { F.ims[i] = im; if (key === 'main' && i === 0) sec.classList.add('kf-on'); dirty = true; next(); }; im.onerror = next;
      im.src = `${o.base}${dir}/${String(i + 1).padStart(3, '0')}.jpg`; };
    for (let c = 0; c < 3; c++) next();
  }).catch(() => {});
  load('main', o.main); if (o.finale) setTimeout(() => load('fin', o.finale), 1500);
  const pick = (F, i) => { if (!F) return null; i = Math.max(0, Math.min(F.n - 1, i)); if (F.ims[i]) return F.ims[i]; for (let d = 1; d < F.n; d++) { if (F.ims[i - d]) return F.ims[i - d]; if (F.ims[i + d]) return F.ims[i + d]; } return null; };
  let dirty = true;
  const fit = () => { const r = stage.getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); dirty = true; };
  fit(); addEventListener('resize', fit);
  // one frame, drawn either in the sharp window (phones) or filling the screen (wide screens)
  const draw = (im, srcW, cx, a) => { if (!im || a <= 0) return; const cw = cv.width, ch = cv.height, iw = im.naturalWidth, ih = im.naturalHeight, k = iw / 1280;
    g.globalAlpha = a;
    if (wide) { const s = Math.max(cw / iw, ch / ih); g.drawImage(im, (cw - iw * s) / 2, (ch - ih * s) / 2, iw * s, ih * s); return; }
    const sc = cw / (srcW * k), dh = ih * sc, y0 = Math.max(0, Math.min(ch - dh, ch * o.y - dh / 2)); g.drawImage(im, cw / 2 - cx * k * sc, y0, iw * sc, dh); return [y0, dh]; };
  const feather = (y0, dh) => { const cw = cv.width, f = Math.min(70 * (devicePixelRatio || 1), dh * .16);
    for (const [a, b] of [[y0, y0 + f], [y0 + dh, y0 + dh - f]]) { const gr = g.createLinearGradient(0, a, 0, b); gr.addColorStop(0, o.bg); gr.addColorStop(1, o.bg + '00'); g.fillStyle = gr; g.fillRect(0, Math.min(a, b) - 1, cw, Math.abs(b - a) + 2); }
    const s = Math.min(36 * (devicePixelRatio || 1), cw * .06); for (const [a, b] of [[0, s], [cw, cw - s]]) { const gr = g.createLinearGradient(a, 0, b, 0); gr.addColorStop(0, o.bg); gr.addColorStop(1, o.bg + '00'); g.fillStyle = gr; g.fillRect(Math.min(a, b), y0, Math.abs(b - a), dh); } };
  let sp = 0, lastKey = -1, lastCap = -1;
  const tick = () => {
    requestAnimationFrame(tick); const r = sec.getBoundingClientRect(); if (r.bottom < -40 || r.top > innerHeight + 40) return;
    const target = RM ? .5 : parseFloat(getComputedStyle(sec).getPropertyValue('--sc-p')) || 0;
    sp += (target - sp) * .1; if (Math.abs(target - sp) < .0004) sp = target;
    const p = sp, M = films.main; if (!M || !M.ims[0]) return;
    const split = films.fin ? o.split : 1, vp = Math.min(1, p / split), key = Math.round(p * 3000);
    if (key !== lastKey || dirty) { lastKey = key; dirty = false;
      g.globalAlpha = 1; g.fillStyle = o.bg; g.fillRect(0, 0, cv.width, cv.height);
      const z = ease(cl(vp, .15, .9)), srcW = o.crop[0] + (o.crop[1] - o.crop[0]) * z;
      const fin = films.fin && films.fin.ims[0] ? ease(cl(p, split - .04, split + .04)) : 0;
      let box = draw(pick(M, Math.round(vp * (M.n - 1))), srcW, o.cx, 1 - fin);
      if (fin > 0) { const fp = cl(p, split, 1), b2 = draw(pick(films.fin, Math.round(fp * (films.fin.n - 1))), o.finCrop, o.finCx, fin); if (fin > .5) box = b2 || box; }
      g.globalAlpha = 1; if (box) feather(box[0], box[1]); }
    const c = films.fin && p > split + .02 ? 1 : 0; if (c !== lastCap) { lastCap = c; caps.forEach(e => e.classList.toggle('on', +e.dataset.kfAt === c)); }
  };
  requestAnimationFrame(tick);
};
