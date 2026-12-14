/* Kagaz Mahal: a royal wedding built from folded paper.
   Opening: a cloth-bound pop-up book; the paper palace springs up when it opens.
   Hero: a scroll-driven camera journey through the paper diorama (palace, mandap, baraat).
   Celebrations: folded paper cards that unfold as they arrive. */
KITS.kagaz = (() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ini = c => `${(c.b.first || '')[0] || ''} · ${(c.g.first || '')[0] || ''}`;
  // camera stops over the diorama: [progress, x%, y%, scale]
  

  function open(st, c, finish, op) {
    st.style.display = 'none';
    const hint = op.querySelector('.oph'); if (hint) hint.textContent = 'Tap the book to open it';
    const w = document.createElement('div'); w.className = 'kg-op';
    w.innerHTML = `<div class="kg-book"><div class="kg-page"><img src="${c.d.scene.plate}" alt=""></div>
      <div class="kg-cover"><div class="kg-front"><span class="kg-mono">${c.esc(ini(c))}</span><span class="kg-sh" lang="sa">॥ शुभ विवाह ॥</span><span class="kg-nm">${c.esc(c.b.first)} &amp; ${c.esc(c.g.first)}</span></div><div class="kg-back"></div></div></div>
      <button type="button" class="kg-go" aria-label="Open the book"></button>`;
    op.appendChild(w);
    // loader: real image preload progress, never shorter than 1.6 s
    const ld = document.createElement('div'); ld.className = 'kg-ld'; ld.setAttribute('role', 'status');
    ld.innerHTML = `<div class="kg-fold" aria-hidden="true"><i></i><i></i><i></i><i></i></div><p class="kg-lt">Folding the palace</p><p class="kg-pc"><b>0</b>%</p>`;
    op.appendChild(ld); w.classList.add('wait');
    const srcs = [c.d.scene.plate, '../cards/kagaz/court.jpg', '../cards/kagaz/ganesh.jpg', '../cards/kagaz/mandap.jpg', '../cards/kagaz/couple.jpg'];
    let done = 0, shown = 0; const t0 = performance.now(), pc = ld.querySelector('b');
    srcs.forEach(u => { const im = new Image(); im.onload = im.onerror = () => done++; im.src = u; });
    const step = () => { const real = done / srcs.length * 100, time = Math.min(100, (performance.now() - t0) / 16);
      shown += (Math.min(real, time) - shown) * .12; if (Math.min(real, time) >= 100 && shown > 99.4) shown = 100;
      pc.textContent = Math.round(shown);
      if (shown < 100) requestAnimationFrame(step); else { ld.classList.add('out'); w.classList.remove('wait'); setTimeout(() => ld.remove(), 900); } };
    RM ? (shown = 99.9, step()) : requestAnimationFrame(step);
    w.querySelector('.kg-go').addEventListener('click', () => {
      if (RM) { finish(300); return; }
      w.classList.add('open'); if (navigator.vibrate) navigator.vibrate(12);
      setTimeout(() => w.classList.add('pop'), 380);
      setTimeout(() => w.classList.add('in'), 1900);
      finish(2500);
    }, { once: true });
    setTimeout(() => w.querySelector('.kg-go').focus({ preventScroll: true }), 300);
  }

  function sections(H, c) {
    const { esc, b, g, dt, MON, city, list, evName, evDate, V, par } = c;
    const ti = H.findIndex(x => x.includes('id="s-title"'));
    if (ti > -1) H[ti] = `<section class="kg-hero" id="s-title" data-sc-act="pin" data-sc-span="6" aria-label="${esc(b.first)} and ${esc(g.first)}"><div data-sc-stage>
      <span class="kg-pill">${esc(ini(c))}</span>
      <div class="kg-view"><img class="kg-world" src="${c.d.scene.plate}" alt="A royal wedding made of folded paper: a palace, the mandap and a baraat with elephants"><img class="kg-close kg-c" src="../cards/kagaz/court.jpg" alt="The paper palace courtyard, with a lotus pond and a decorated elephant" loading="lazy"><img class="kg-close kg-g" src="../cards/kagaz/ganesh.jpg" alt="A paper Ganesh shrine with diyas and lotuses" loading="lazy"><img class="kg-close kg-m" src="../cards/kagaz/mandap.jpg" alt="The paper bride and groom at the sacred fire in the mandap" loading="lazy"><img class="kg-close kg-k" src="../cards/kagaz/couple.jpg" alt="A close-up of the paper bride and groom, garlanded, with a diya glowing between them" loading="lazy"></div>
      <div class="kg-cap" data-at="0"><p class="sh" lang="sa">॥ शुभ विवाह ॥</p><h1><span>${esc(b.first)}</span><i aria-hidden="true">♥</i><span>${esc(g.first)}</span></h1><p>two souls, seven vows, one forever</p><p class="cue">scroll to walk in</p></div>
      <div class="kg-cap sm" data-at="1"><p class="sh" lang="sa">॥ श्री गणेशाय नमः ॥</p><p>with the blessings of Shri Ganesh and our elders${par.length ? `, ${par.map(esc).join(' and ')}` : ''}</p></div>
      <div class="kg-cap sm" data-at="2"><p>invite you to the wedding of ${esc(b.first)} and ${esc(g.first)}</p><p class="d">${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}${city ? ', ' + esc(city) : ''}</p></div>
      <div class="kg-cap sm" data-at="3"><p>seven vows around the sacred fire, and a seat kept for you</p></div>
      <div class="kg-cap sm" data-at="4"><p class="sh" lang="sa">॥ शुभ मंगलम् ॥</p><p>${esc(b.first)} and ${esc(g.first)}, together for this life and the next</p></div>
    </div></section>`;
    const ci = H.findIndex(x => x.includes('id="s-cel"'));
    if (ci > -1) H[ci] = `<section class="ch g-paper pad kg-cel" data-sc-act="flow" data-ch="२" data-fol="the celebrations" aria-labelledby="kgC">
      <h2 id="kgC" class="kg-h">the celebrations</h2><p class="kg-sub">Every card unfolds as it arrives. Tap one for directions or to add it to your calendar.</p>
      <div class="kg-cards">${list.map((e, i) => { const q = evDate(e); return `<button type="button" class="kg-card" data-ev="${i}" style="--i:${i}">
        <span class="kg-top"><b>${q.n}</b><small>${esc(q.ml)}</small></span>
        <span class="kg-bot"><span class="nm">${esc(evName(e))}</span><span class="tm">${esc(q.w)} · ${esc(e.time || '')}</span><span class="pl">${esc(e.place || V.name || '')}</span>${e.dress ? `<span class="dr">${esc(e.dress)}</span>` : ''}</span></button>`; }).join('')}</div></section>`;
    extras(H, c);
  }

  const ins = (H, key, html, afterIt) => { const i = H.findIndex(x => x.includes(key)); if (i < 0) { H.push(html); return; } H.splice(afterIt ? i + 1 : i, 0, html); };
  function extras(H, c) {
    const { esc, b, g, dt, MON, V, C, HANDS, city } = c;
    const yt = u => { const m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m && m[1]; };
    const film = C.film ? (yt(C.film) ? `<button type="button" class="kg-play" data-yt="${yt(C.film)}" aria-label="Play our film"><img src="https://i.ytimg.com/vi/${yt(C.film)}/hqdefault.jpg" alt="" loading="lazy"><span class="kg-pb" aria-hidden="true"></span></button>`
      : `<video src="${esc(C.film)}" controls playsinline preload="metadata"></video>`)
      : `<div class="kg-reel" aria-label="A short film of the paper palace"><img src="${c.d.scene.plate}" alt=""><img src="../cards/kagaz/ganesh.jpg" alt=""><img src="../cards/kagaz/mandap.jpg" alt=""><img src="../cards/kagaz/couple.jpg" alt=""></div><p class="kg-note">Your pre-wedding film plays here. Send us a video file or a YouTube link.</p>`;
    const blessing = C.blessing || `May the two of you walk together like the seven steps around the fire: in step, in faith, and always toward home.`;
    const photo = (C.photos && C.photos[0]) || HANDS;
    const place = [V.name, V.addr].filter(Boolean).join(', ') || city || '';
    const cd = `<section class="ch g-paper pad kg-cd" data-sc-act="flow" data-ch="२" data-fol="counting down" aria-labelledby="kgD"><h2 id="kgD" class="kg-h">counting down</h2>
      <p class="kg-sub">to ${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}</p><div class="kg-tiles" aria-live="off">${['Days', 'Hours', 'Minutes', 'Seconds'].map(l => `<div class="kg-tile"><span class="kg-n" data-u="${l}"><b>00</b></span><small>${l}</small></div>`).join('')}</div></section>`;
    const fm = `<section class="ch g-paper pad kg-film" data-sc-act="flow" data-ch="२" data-fol="our film" aria-labelledby="kgF"><h2 id="kgF" class="kg-h">our film</h2><div class="kg-frame">${film}</div></section>`;
    const map = place ? `<section class="ch g-paper pad kg-map" data-sc-act="flow" data-ch="३" data-fol="finding us" aria-labelledby="kgM"><h2 id="kgM" class="kg-h">finding us</h2><p class="kg-sub">${esc(place)}</p>
      <div class="kg-mapf"><iframe title="Map of ${esc(V.name || 'the venue')}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" data-src="https://maps.google.com/maps?q=${encodeURIComponent(place)}&z=15&output=embed"></iframe></div>
      <a class="btn kg-btn" target="_blank" rel="noopener" href="${esc(V.maps || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place))}">Open in Google Maps</a></section>` : '';
    const bl = `<section class="ch g-paper pad kg-bless" data-sc-act="flow" data-ch="३" data-fol="a hidden blessing" aria-labelledby="kgB"><h2 id="kgB" class="kg-h">a hidden blessing</h2><p class="kg-sub">Scratch the gold leaf with your finger.</p>
      <div class="kg-scr"><p class="kg-bt">${esc(blessing)}</p><canvas class="kg-foil" aria-hidden="true"></canvas></div><button type="button" class="kg-show">Show it without scratching</button></section>`;
    const secret = C.secret || `${b.first} and ${g.first}, keeping a seat for you by the fire`;
    const vl = `<section class="kg-shr" data-sc-act="pin" data-sc-span="2.6" data-ch="३" data-fol="a hidden moment" aria-labelledby="kgV"><div data-sc-stage>
      <div class="kg-shh"><h2 id="kgV" class="kg-h">a hidden moment</h2><p class="kg-sub">Keep scrolling and the shrine will open.</p></div>
      <div class="kg-s3" role="img" aria-label="A carved maroon and gold shrine whose doors open to show a gold figure of the couple"><img class="kg-s3f" src="${esc(photo)}" alt="${esc(b.first)} and ${esc(g.first)}" loading="lazy" hidden></div>
      <p class="kg-sec"><span class="k">the moment, unfolding</span>${esc(secret)}</p></div></section>`;
    const fin = `<section class="kg-fin" id="kg-fin" data-sc-act="pin" data-sc-span="1.6" aria-label="Welcome"><div data-sc-stage><div class="kg-gate"><div class="kg-gc">
      <p class="sh" lang="sa">॥ पधारो ॥</p><h2>${esc(b.first)} <i aria-hidden="true">♥</i> ${esc(g.first)}</h2><p>${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}${city ? ', ' + esc(city) : ''}</p><p class="kg-wl">The doors are open. We are waiting for you.</p><a class="kg-w3" href="${'../world/?d=kagaz' + (c.C && new URLSearchParams(location.search).get('c') ? '&c=' + encodeURIComponent(new URLSearchParams(location.search).get('c')) : '')}">Walk with the baraat in 3D</a></div>
      <span class="kg-door l" aria-hidden="true"></span><span class="kg-door r" aria-hidden="true"></span><button type="button" class="kg-enter">Enter the wedding world</button><canvas class="kg-pet" aria-hidden="true"></canvas></div></div></section>`;
    ins(H, 'kg-cel', cd + fm, true);
    ins(H, 'the day and the place', map + bl + vl, true);
    ins(H, 'id="s-colo"', fin, false);
  }

  function after(story, c) {
    afterExtras(story, c);
    const hero = story.querySelector('.kg-hero'), img = story.querySelector('.kg-world'), caps = [...story.querySelectorAll('.kg-cap')];
    const crt = story.querySelector('.kg-c'), gan = story.querySelector('.kg-g'), man = story.querySelector('.kg-m'), cpl = story.querySelector('.kg-k');
    if (hero && img) {
      const cl = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a))), ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const set = (el, o, s, ox) => { if (!el) return; el.style.opacity = o.toFixed(3); el.style.transformOrigin = ox; el.style.transform = `translate3d(0,0,0) scale(${s.toFixed(4)})`; };
      // scroll film: when the build has cut a camera-flight video into frames, the hero plays those frames
      // with your scroll instead of the still pictures; coarse frames load first so it starts quickly
      const film = { n: 0, ims: [], cv: null, g: null, last: -1 };
      // wide screens (computers, tablets sideways) get the full widescreen flight; phones get the tall cut
      const wide = innerWidth / innerHeight > 1.05, dir = wide ? 'flightw' : 'flight'; if (wide) hero.classList.add('film-w');
      fetch(`../cards/kagaz/${dir}/count.json`).then(r => r.ok ? r.json() : null).then(j => {
        if (!j || !(j.n > 10)) return;
        const view = hero.querySelector('.kg-view'), cv = document.createElement('canvas'); cv.className = 'kg-flight'; cv.setAttribute('aria-hidden', 'true'); view.appendChild(cv);
        film.n = j.n; film.full = !!j.full && !wide; if (film.full) { const c = new Image(); c.decoding = 'async'; c.onload = () => { film.couple = c; film.last = -1; }; c.src = '../cards/kagaz/couple.jpg'; } film.cuts = Array.isArray(j.cuts) ? j.cuts : []; film.cv = cv; film.g = cv.getContext('2d'); film.ims = new Array(j.n);
        const fit = () => { const r = view.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); film.last = -1; };
        fit(); addEventListener('resize', fit);
        const order = []; for (const step of [16, 8, 4, 2, 1]) for (let i = 0; i < j.n; i += step) if (!order.includes(i)) order.push(i);
        let k = 0; const next = () => { if (k >= order.length) return; const i = order[k++], im = new Image(); im.decoding = 'async';
          im.onload = () => { film.ims[i] = im; if (i === 0) hero.classList.add('has-film'); film.last = -1; next(); }; im.onerror = next; im.src = `../cards/kagaz/${dir}/${String(i + 1).padStart(3, '0')}.jpg`; };
        for (let c = 0; c < 4; c++) next();
      }).catch(() => {});
      // draws the film at a fractional frame: neighbouring frames are blended so the scrub never steps, and every
      // hard cut in the footage becomes a zoom-through dissolve (the old scene pushes in and fades while the next
      // settles in from slightly closer), so the flight reads as one continuous move
      const pick = i => { i = Math.max(0, Math.min(film.n - 1, i)); if (film.ims[i]) return film.ims[i]; for (let d = 1; d < film.n; d++) { if (film.ims[i - d]) return film.ims[i - d]; if (film.ims[i + d]) return film.ims[i + d]; } return null; };
      const cover = (im, a, z) => { if (!im || a <= 0) return; const cv = film.cv, s = Math.max(cv.width / im.naturalWidth, cv.height / im.naturalHeight) * z, w = im.naturalWidth * s, h = im.naturalHeight * s;
        film.g.globalAlpha = a; film.g.drawImage(im, (cv.width - w) / 2, (cv.height - h) * .45, w, h); };
      // phones with a widescreen source: open on the whole palace (the sharp centre panel, x 341-937 of 1280)
      // across the screen width on the video's own cream and keep that size for the whole flight (zooming a 720p
      // source to full screen blurs it), so the animation plays sharp inside the calm frame
      const PANEL = [341, 937], CREAM = '#e1d5c1';
      const drawFull = (im, p) => { const cv = film.cv, g = film.g, cw = cv.width, ch = cv.height, iw = im.naturalWidth, ih = im.naturalHeight, k = iw / 1280;
        const z = 0, coverW = ih * cw / ch, srcW = (PANEL[1] - PANEL[0]) * k * (1 - z) + coverW * z, sc = cw / srcW, dh = ih * sc;
        const cx = (PANEL[0] + PANEL[1]) / 2 * k; let y0 = ch * (.41 + .09 * z) - dh / 2; if (dh >= ch) y0 = Math.min(0, Math.max(ch - dh, y0)); else y0 = Math.max(0, Math.min(ch - dh, y0));
        g.globalAlpha = 1; g.fillStyle = CREAM; g.fillRect(0, 0, cw, ch); g.drawImage(im, cw / 2 - cx * sc, y0, iw * sc, dh);
        if (dh < ch) { const f = Math.min(60 * devicePixelRatio, dh * .12); for (const [a, b] of [[y0, y0 + f], [y0 + dh, y0 + dh - f]]) { const gr = g.createLinearGradient(0, a, 0, b); gr.addColorStop(0, CREAM); gr.addColorStop(1, 'rgba(225,213,193,0)'); g.fillStyle = gr; g.fillRect(0, Math.min(a, b), cw, Math.abs(b - a)); } } };
      const W = 4;
      const drawFilm = p => { if (!film.n || !film.ims[0]) return false; const f = p * (film.n - 1), key = film.full ? Math.round(p * 4000) : Math.round(f);
        if (key === film.last) return true; film.last = key; const g = film.g; g.globalAlpha = 1;
        const c = (film.cuts || []).find(c => f > c - W && f < c + W);
        if (c !== undefined) { const t = (f - (c - W)) / (2 * W), e = t * t * (3 - 2 * t);
          cover(pick(Math.min(Math.floor(f), c - 1)), 1, 1 + e * .45);
          cover(pick(Math.max(Math.ceil(f), c)), e, 1.22 - .22 * e); }
        else if (film.full) { const vp = Math.min(1, p / .88), im = pick(Math.round(vp * (film.n - 1))); if (im) drawFull(im, vp);
          const fin = film.couple ? ease(cl(p, .86, .97)) : 0;
          if (fin > 0) { const c = film.couple, cv = film.cv, s0 = Math.max(cv.width / c.naturalWidth, cv.height / c.naturalHeight) * (1.12 - .12 * fin), w = c.naturalWidth * s0, h = c.naturalHeight * s0;
            g.globalAlpha = fin; g.drawImage(c, (cv.width - w) / 2, (cv.height - h) * .5, w, h); g.globalAlpha = 1; } }
        else cover(pick(Math.round(f)), 1, 1);   // one sharp frame at a time: blending two frames smears moving figures
        g.globalAlpha = 1; return true; };
      // smoothed scroll: the scene eases toward where you scrolled, every frame, so it glides on phones
      let sp = 0, t0 = performance.now(), lastK = -1;
      const tick = () => {
        const target = RM ? 0 : parseFloat(getComputedStyle(hero).getPropertyValue('--sc-p')) || 0;
        sp += (target - sp) * .09; if (Math.abs(target - sp) < .0004) sp = target;
        const p = sp, t = (performance.now() - t0) / 1000, drift = RM ? 0 : Math.sin(t * .35) * .012;
        if (drawFilm(p)) { // the name card greets you, then steps aside so the flight is unobstructed; was: captions follow the film: title over the palace, invitation over the courtyard, blessing at Ganesh, vows in the mandap, the couple last
          const k = film.full ? (p > .9 ? 4 : 0) : p < .28 ? 0 : -1; if (k !== lastK) { lastK = k; caps.forEach(cp => cp.classList.toggle('on', +cp.dataset.at === k)); } requestAnimationFrame(tick); return; }
        const dive = ease(cl(p, 0, .2));
        img.style.transformOrigin = '50% 46%'; img.style.transform = `translate3d(0,0,0) scale(${(1.04 + dive * 1.7 + drift).toFixed(4)})`;
        const c1 = ease(cl(p, .13, .2)), g1 = ease(cl(p, .36, .43)), m1 = ease(cl(p, .58, .65)), k1 = ease(cl(p, .8, .87));
        // each scene dissolves in from a little closer, then keeps drifting in while it is on screen
        set(crt, c1 * (1 - g1), 1.14 - .1 * c1 + .12 * cl(p, .22, .45) + drift, '50% 40%');
        set(gan, g1 * (1 - m1), 1.14 - .1 * g1 + .1 * cl(p, .45, .67) + drift, '50% 45%');
        set(man, m1 * (1 - k1), 1.14 - .1 * m1 + .12 * cl(p, .67, .89) + drift, '50% 70%');
        set(cpl, k1, 1.14 - .1 * k1 + .1 * cl(p, .89, 1) + drift, '50% 34%');
        const k = p < .1 ? 0 : p < .4 ? 1 : p < .6 ? 2 : p < .8 ? 3 : 4;
        if (k !== lastK) { lastK = k; caps.forEach(cp => cp.classList.toggle('on', +cp.dataset.at === k)); }
        requestAnimationFrame(tick);
      };
      new IntersectionObserver(es => { if (es[0].isIntersecting && !hero._run) { hero._run = 1; tick(); } }).observe(hero);
      caps[0] && caps[0].classList.add('on');
    }
    const cards = story.querySelectorAll('.kg-card');
    if (RM) cards.forEach(x => x.classList.add('in'));
    else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .4 }); cards.forEach(x => io.observe(x)); }
  }

  function afterExtras(story, c) {
    const { dt } = c, DPR = () => Math.min(2, devicePixelRatio || 1);
    // countdown: paper tiles that fold when a number changes
    const ns = [...story.querySelectorAll('.kg-n')];
    const cd = () => { let s = Math.max(0, Math.floor((dt - Date.now()) / 1000)); const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      ns.forEach((n, i) => { const t = String(v[i]).padStart(2, '0'), bb = n.querySelector('b'); if (bb.textContent !== t) { if (!RM && n._init) { n.classList.remove('flip'); void n.offsetWidth; n.classList.add('flip'); } bb.textContent = t; n._init = 1; } }); };
    if (ns.length) { cd(); setInterval(cd, 1000); }
    // film: load YouTube only when played
    story.querySelectorAll('.kg-play').forEach(bt => bt.addEventListener('click', () => { const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${bt.dataset.yt}?autoplay=1&rel=0`; f.title = 'Our film'; f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true; bt.replaceWith(f); }));
    // map: load when near
    const mf = story.querySelector('.kg-mapf iframe');
    if (mf) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { mf.src = mf.dataset.src; o.disconnect(); } }, { rootMargin: '400px' }).observe(mf);
    // scratch blessing: gold leaf on canvas
    const box = story.querySelector('.kg-scr'), cv = story.querySelector('.kg-foil');
    if (box && cv) { const g = cv.getContext('2d'); let down = false, n = 0;
      const paint = () => { const r = box.getBoundingClientRect(); if (!r.width) return; cv.width = r.width * DPR(); cv.height = r.height * DPR(); const W = cv.width, Ht = cv.height;
        const gr = g.createLinearGradient(0, 0, W, Ht); gr.addColorStop(0, '#a87b2e'); gr.addColorStop(.35, '#f2d488'); gr.addColorStop(.55, '#c99a42'); gr.addColorStop(.8, '#f6dc94'); gr.addColorStop(1, '#9a6e26');
        g.globalCompositeOperation = 'source-over'; g.fillStyle = gr; g.fillRect(0, 0, W, Ht);
        for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${Math.random() < .5 ? '255,245,210' : '120,80,20'},${Math.random() * .18})`; g.fillRect(Math.random() * W, Math.random() * Ht, 2 * DPR(), 2 * DPR()); }
        g.fillStyle = 'rgba(74,15,34,.6)'; g.font = `italic ${18 * DPR()}px Georgia, serif`; g.textAlign = 'center'; g.fillText('scratch the gold', W / 2, Ht / 2 + 6 * DPR()); };
      const clear = () => { box.classList.add('clear'); story.querySelector('.kg-show')?.remove(); };
      const check = () => { const d = g.getImageData(0, 0, cv.width, cv.height).data; let t = 0, k = 0; for (let i = 3; i < d.length; i += 160) { k++; if (d[i] < 40) t++; } if (t / k > .5) clear(); };
      const sc = e => { if (!down || box.classList.contains('clear')) return; const r = cv.getBoundingClientRect();
        g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); g.arc((e.clientX - r.left) * DPR(), (e.clientY - r.top) * DPR(), 26 * DPR(), 0, 7); g.fill(); if (++n % 12 === 0) check(); };
      box.addEventListener('pointerdown', e => { down = true; try { box.setPointerCapture(e.pointerId); } catch (x) {} sc(e); });
      box.addEventListener('pointermove', sc); ['pointerup', 'pointercancel'].forEach(t => box.addEventListener(t, () => { down = false; check(); }));
      story.querySelector('.kg-show')?.addEventListener('click', clear);
      new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { paint(); o.disconnect(); } }).observe(box); addEventListener('resize', () => { if (!box.classList.contains('clear')) paint(); }); }
    // hidden moment: the 3D shrine opens with scroll (falls back to the photo)
    const shr = story.querySelector('.kg-shr');
    if (shr) { const host = shr.querySelector('.kg-s3'), sec = shr.querySelector('.kg-sec');
      const fallback = () => { const im = host.querySelector('.kg-s3f'); im.hidden = false; sec.classList.add('on'); };
      let gl = false; try { const t = document.createElement('canvas'); gl = !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) {}
      if (!gl) fallback();
      else new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect();
        import('/kk/kits/shrine3d.js').then(m => m.mount(host, shr, { onProgress: p => { sec.classList.toggle('on', p > .86); shr.querySelector('.kg-shh').style.opacity = String(1 - Math.min(1, Math.max(0, (p - .42) / .16))); } })).catch(fallback); }, { rootMargin: '600px' }).observe(shr); }
    // final entrance: the gates close as you arrive, the button opens them with paper petals
    const fin = story.querySelector('.kg-fin'), gate = fin?.querySelector('.kg-gate');
    if (fin) { const tickF = () => { const p = parseFloat(getComputedStyle(fin).getPropertyValue('--sc-p')) || 0; if (!gate.classList.contains('open')) gate.style.setProperty('--sh', Math.min(1, p * 2.2).toFixed(3)); requestAnimationFrame(tickF); };
      if (!RM) tickF(); else gate.style.setProperty('--sh', 1);
      fin.querySelector('.kg-enter').addEventListener('click', () => { gate.classList.add('open'); gate.style.setProperty('--sh', 0); if (!RM) petals(fin.querySelector('.kg-pet'));
        const to = fin.querySelector('.kg-w3').href; if (RM) return;
        setTimeout(() => gate.classList.add('dive'), 1500); setTimeout(() => { location.href = to; }, 2600); }); }
  }
  function petals(cv) {
    const r = cv.getBoundingClientRect(), D = Math.min(2, devicePixelRatio || 1); cv.width = r.width * D; cv.height = r.height * D; const g = cv.getContext('2d');
    const C = ['#7a1f3a', '#b9903e', '#f3dca5', '#c0475f', '#fffaf2'];
    const P = Array.from({ length: 90 }, () => ({ x: cv.width / 2 + (Math.random() - .5) * 60 * D, y: cv.height * .55, vx: (Math.random() - .5) * 9 * D, vy: -(4 + Math.random() * 9) * D, r: Math.random() * 6.3, vr: (Math.random() - .5) * .3, s: (5 + Math.random() * 7) * D, c: C[Math.random() * 5 | 0] }));
    let f = 0; const fr = () => { g.clearRect(0, 0, cv.width, cv.height); P.forEach(p => { p.vy += .18 * D; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.beginPath(); g.moveTo(0, -p.s); g.lineTo(p.s * .6, 0); g.lineTo(0, p.s); g.lineTo(-p.s * .6, 0); g.fill(); g.restore(); }); if (++f < 200) requestAnimationFrame(fr); else g.clearRect(0, 0, cv.width, cv.height); }; fr();
  }

  return { open, sections, after };
})();
