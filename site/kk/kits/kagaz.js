/* Kagaz Mahal: a royal wedding built from folded paper.
   Opening: a cloth-bound pop-up book; the paper palace springs up when it opens.
   Hero: a scroll-driven camera journey through the paper diorama (palace, mandap, baraat).
   Celebrations: folded paper cards that unfold as they arrive. */
KITS.kagaz = (() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ini = c => `${(c.b.first || '')[0] || ''} · ${(c.g.first || '')[0] || ''}`;
  // camera stops over the diorama: [progress, x%, y%, scale]
  const STOPS = [[0, 50, 50, 1], [0.3, 50, 18, 2.3], [0.62, 50, 40, 2.7], [1, 24, 60, 2.4]];

  function open(st, c, finish, op) {
    st.style.display = 'none';
    const hint = op.querySelector('.oph'); if (hint) hint.textContent = 'Tap the book to open it';
    const w = document.createElement('div'); w.className = 'kg-op';
    w.innerHTML = `<div class="kg-book"><div class="kg-page"><img src="${c.d.scene.plate}" alt=""></div>
      <div class="kg-cover"><div class="kg-front"><span class="kg-mono">${c.esc(ini(c))}</span><span class="kg-sh" lang="sa">॥ शुभ विवाह ॥</span><span class="kg-nm">${c.esc(c.b.first)} &amp; ${c.esc(c.g.first)}</span></div><div class="kg-back"></div></div></div>
      <button type="button" class="kg-go" aria-label="Open the book"></button>`;
    op.appendChild(w);
    w.querySelector('.kg-go').addEventListener('click', () => {
      if (RM) { finish(300); return; }
      w.classList.add('open'); if (navigator.vibrate) navigator.vibrate(12);
      setTimeout(() => w.classList.add('pop'), 650);
      setTimeout(() => w.classList.add('in'), 1900);
      finish(2500);
    }, { once: true });
    setTimeout(() => w.querySelector('.kg-go').focus({ preventScroll: true }), 300);
  }

  function sections(H, c) {
    const { esc, b, g, dt, MON, city, list, evName, evDate, V, par } = c;
    const ti = H.findIndex(x => x.includes('id="s-title"'));
    if (ti > -1) H[ti] = `<section class="kg-hero" id="s-title" data-sc-act="pin" data-sc-span="3.2" aria-label="${esc(b.first)} and ${esc(g.first)}"><div data-sc-stage>
      <span class="kg-pill">${esc(ini(c))}</span>
      <div class="kg-view"><img class="kg-world" src="${c.d.scene.plate}" alt="A royal wedding made of folded paper: a palace, the mandap and a baraat with elephants"></div>
      <div class="kg-cap" data-at="0"><p class="sh" lang="sa">॥ शुभ विवाह ॥</p><h1><span>${esc(b.first)}</span><i aria-hidden="true">♥</i><span>${esc(g.first)}</span></h1><p>two souls, seven vows, one forever</p><p class="cue">scroll to walk in</p></div>
      <div class="kg-cap sm" data-at="1"><p>with the blessings of our elders${par.length ? `, ${par.map(esc).join(' and ')}` : ''}</p></div>
      <div class="kg-cap sm" data-at="2"><p>invite you to the wedding of ${esc(b.first)} and ${esc(g.first)}</p><p class="d">${dt.getDate()} ${MON[dt.getMonth()]} ${dt.getFullYear()}${city ? ', ' + esc(city) : ''}</p></div>
      <div class="kg-cap sm" data-at="3"><p>and the whole baraat is waiting for you</p></div>
    </div></section>`;
    const ci = H.findIndex(x => x.includes('id="s-cel"'));
    if (ci > -1) H[ci] = `<section class="ch g-paper pad kg-cel" data-sc-act="flow" data-ch="२" data-fol="the celebrations" aria-labelledby="kgC">
      <h2 id="kgC" class="kg-h">the celebrations</h2><p class="kg-sub">Every card unfolds as it arrives. Tap one for directions or to add it to your calendar.</p>
      <div class="kg-cards">${list.map((e, i) => { const q = evDate(e); return `<button type="button" class="kg-card" data-ev="${i}" style="--i:${i}">
        <span class="kg-top"><b>${q.n}</b><small>${esc(q.ml)}</small></span>
        <span class="kg-bot"><span class="nm">${esc(evName(e))}</span><span class="tm">${esc(q.w)} · ${esc(e.time || '')}</span><span class="pl">${esc(e.place || V.name || '')}</span>${e.dress ? `<span class="dr">${esc(e.dress)}</span>` : ''}</span></button>`; }).join('')}</div></section>`;
  }

  function after(story) {
    const hero = story.querySelector('.kg-hero'), img = story.querySelector('.kg-world'), caps = [...story.querySelectorAll('.kg-cap')];
    if (hero && img) {
      const lerp = (a, b, t) => a + (b - a) * t, ease = t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const at = p => { let i = 0; while (i < STOPS.length - 2 && p > STOPS[i + 1][0]) i++; const [p0, x0, y0, s0] = STOPS[i], [p1, x1, y1, s1] = STOPS[i + 1]; const t = ease(Math.min(1, Math.max(0, (p - p0) / (p1 - p0)))); return [lerp(x0, x1, t), lerp(y0, y1, t), lerp(s0, s1, t), i + (t > .5 ? 1 : 0)]; };
      let last = -1;
      const tick = () => {
        const p = RM ? 0 : parseFloat(getComputedStyle(hero).getPropertyValue('--sc-p')) || 0;
        if (p !== last) { last = p; const [x, y, s, k] = at(p);
          img.style.transformOrigin = `${x}% ${y}%`; img.style.transform = `scale(${s.toFixed(3)})`;
          caps.forEach(cp => cp.classList.toggle('on', +cp.dataset.at === (p < .12 ? 0 : k))); }
        requestAnimationFrame(tick);
      };
      new IntersectionObserver(es => { if (es[0].isIntersecting && !hero._run) { hero._run = 1; tick(); } }).observe(hero);
      caps[0] && caps[0].classList.add('on');
    }
    const cards = story.querySelectorAll('.kg-card');
    if (RM) cards.forEach(x => x.classList.add('in'));
    else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .4 }); cards.forEach(x => io.observe(x)); }
  }

  return { open, sections, after };
})();
