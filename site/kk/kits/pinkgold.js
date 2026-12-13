/* Gulabi Mahal: a light, luxurious rose-and-ivory palace.
   Ivory doors inlaid with mirror work open in 3D onto a moving palace scene; the programme hangs on a rose-gold line
   with dress codes; a rose-gold card is scratched to reveal the date beside a live countdown. */
KITS.pinkgold = (() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DPR = () => Math.min(devicePixelRatio || 1, 2);
  const find = (H, m) => H.findIndex(x => x.includes(m));

  // one door leaf: carved ivory with gold filigree and mirror-work inlay
  const leaf = side => `<div class="gm-door ${side}"><svg viewBox="0 0 200 560" preserveAspectRatio="none" aria-hidden="true">
   <defs><linearGradient id="gmI${side}" x1="0" x2="1"><stop offset="0" stop-color="#fbf4ea"/><stop offset=".55" stop-color="#f3e6d6"/><stop offset="1" stop-color="#e7d3bd"/></linearGradient>
   <linearGradient id="gmG${side}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9cf8f"/><stop offset=".5" stop-color="#b98a3e"/><stop offset="1" stop-color="#e3c37c"/></linearGradient></defs>
   <rect width="200" height="560" fill="url(#gmI${side})"/>
   <rect x="12" y="12" width="176" height="536" fill="none" stroke="url(#gmG${side})" stroke-width="3"/>
   <rect x="22" y="22" width="156" height="516" fill="none" stroke="url(#gmG${side})" stroke-width="1"/>
   <path d="M40 250 V120 Q40 60 100 46 Q160 60 160 120 V250 Z" fill="rgba(196,107,127,.10)" stroke="url(#gmG${side})" stroke-width="2"/>
   <path d="M52 240 V126 Q52 74 100 62 Q148 74 148 126 V240 Z" fill="none" stroke="url(#gmG${side})" stroke-width=".8"/>
   ${[0,1,2,3,4,5,6,7].map(i => { const a = i / 8 * Math.PI * 2; return `<ellipse cx="${(100 + Math.cos(a) * 26).toFixed(1)}" cy="${(160 + Math.sin(a) * 26).toFixed(1)}" rx="7" ry="13" transform="rotate(${i * 45 + 90} ${(100 + Math.cos(a) * 26).toFixed(1)} ${(160 + Math.sin(a) * 26).toFixed(1)})" fill="url(#gmG${side})" opacity=".85"/>`; }).join('')}
   <circle cx="100" cy="160" r="12" class="gm-mirror"/>
   <rect x="40" y="290" width="120" height="220" rx="4" fill="rgba(196,107,127,.07)" stroke="url(#gmG${side})" stroke-width="1.6"/>
   ${[0,1,2,3].map(r => [0,1,2].map(c => `<path d="M${60 + c * 40} ${316 + r * 52} l10 14 -10 14 -10 -14z" class="gm-mirror"/>`).join('')).join('')}
   </svg></div>`;

  function open(st, c, finish, op) {
    st.style.display = 'none';
    const hint = op.querySelector('.oph'); if (hint) hint.textContent = 'Tap the doors to step inside';
    const w = document.createElement('div'); w.className = 'gm-op';
    w.innerHTML = `<div class="gm-scene" aria-hidden="true"><img src="${c.PLATE}" alt=""><i class="gm-rays"></i><canvas class="gm-dust"></canvas></div>
      <div class="gm-frame" aria-hidden="true"><div class="gm-arch"></div></div>
      <div class="gm-doors">${leaf('l')}${leaf('r')}<span class="gm-ring" aria-hidden="true"></span></div>
      <button type="button" class="gm-go" aria-label="Open the doors and step inside"></button>`;
    op.appendChild(w);
    // drifting light dust over the moving scene behind the doors
    const cv = w.querySelector('.gm-dust'); let raf = 0;
    if (!RM) {
      const g = cv.getContext('2d'); const P = [];
      const size = () => { cv.width = cv.offsetWidth * DPR(); cv.height = cv.offsetHeight * DPR(); }; size();
      for (let i = 0; i < 60; i++) P.push({ x: Math.random(), y: Math.random(), r: .6 + Math.random() * 2.2, v: .02 + Math.random() * .05, ph: Math.random() * 6 });
      const tick = t => { raf = requestAnimationFrame(tick); g.clearRect(0, 0, cv.width, cv.height);
        for (const p of P) { p.y -= p.v / 60; if (p.y < -.05) p.y = 1.05; const x = (p.x + Math.sin(t / 2400 + p.ph) * .02) * cv.width, y = p.y * cv.height;
          g.fillStyle = `rgba(255,236,200,${.35 + .35 * Math.sin(t / 700 + p.ph)})`; g.beginPath(); g.arc(x, y, p.r * DPR(), 0, 7); g.fill(); } };
      raf = requestAnimationFrame(tick);
    }
    const go = () => {
      w.querySelector('.gm-go').disabled = true;
      if (RM) { cancelAnimationFrame(raf); finish(300); return; }
      w.classList.add('ring'); if (navigator.vibrate) navigator.vibrate(12);
      setTimeout(() => w.classList.add('open'), 380);
      setTimeout(() => w.classList.add('in'), 1300);
      setTimeout(() => cancelAnimationFrame(raf), 3200);
      finish(2400);
    };
    w.querySelector('.gm-go').addEventListener('click', go);
    setTimeout(() => w.querySelector('.gm-go').focus({ preventScroll: true }), 300);
  }

  function sections(H, c) {
    const { esc, list, evName, evDate, V, dt, MON, DAYS, tm, daysLeft, phEv } = c;
    // the programme: a rose-gold line with a card for every celebration, its dress code and directions
    const ci = find(H, 'id="s-cel"');
    if (ci > -1) H[ci] = `<section class="ch g-paper pad gm-prog" id="gm-prog" data-sc-act="flow" data-ch="२" data-fol="the programme" aria-labelledby="gmP">
      <div class="gm-head"><svg class="gm-orn" viewBox="0 0 200 24" aria-hidden="true"><path d="M0 12 H80 M120 12 H200"/><path d="M100 2 l8 10 -8 10 -8 -10z"/><circle cx="86" cy="12" r="2"/><circle cx="114" cy="12" r="2"/></svg><h2 id="gmP">the programme</h2><p>${list.length} celebrations. Tap any one for directions, or to add it to your calendar.</p></div>
      <ol class="gm-line">${list.map((e, i) => { const q = evDate(e); return `<li class="gm-it" style="--i:${i}"><span class="gm-dot" aria-hidden="true"></span>
        <button type="button" class="gm-card" data-ev="${i}">${phEv(e.k) ? `<span class="gm-ph"><img src="${phEv(e.k)}" alt="" loading="lazy" onerror="this.parentNode.remove()"></span>` : ''}
        <span class="gm-tx"><span class="gm-when">${esc(q.w)}${q.n ? `, ${q.n} ${esc(q.ml)}` : ''} · ${esc(e.time || '')}</span><span class="gm-nm">${esc(evName(e))}</span><span class="gm-pl">${esc(e.place || V.name || '')}</span>
        ${e.dress ? `<span class="gm-dr"><b>Dress code</b> ${esc(e.dress)}</span>` : ''}<span class="gm-more">Directions and calendar</span></span></button></li>`; }).join('')}</ol></section>`;
    // the day: scratch the rose-gold card to reveal the date, a live countdown, and the venue
    const di = find(H, 'data-ch="३"');
    if (di > -1) H[di] = `<section class="ch g-paper pad gm-day" data-sc-act="flow" data-ch="३" data-fol="the day and the place" aria-labelledby="gmD">
      <div class="gm-head"><svg class="gm-orn" viewBox="0 0 200 24" aria-hidden="true"><path d="M0 12 H80 M120 12 H200"/><path d="M100 2 l8 10 -8 10 -8 -10z"/><circle cx="86" cy="12" r="2"/><circle cx="114" cy="12" r="2"/></svg><h2 id="gmD">the day</h2><p>The date is hidden under rose gold. Scratch it with your finger.</p></div>
      <div class="gm-scr"><div class="gm-date" aria-live="polite"><span class="w">${DAYS[dt.getDay()]}</span><b>${dt.getDate()}</b><span class="m">${MON[dt.getMonth()]} ${dt.getFullYear()}</span><span class="t">${esc(tm)}</span></div><canvas class="gm-foil" aria-hidden="true"></canvas></div>
      <button type="button" class="gm-rev">Reveal the date</button>
      <div class="gm-cd" role="timer" aria-label="Time until the wedding">${['days', 'hours', 'minutes', 'seconds'].map(u => `<div><b data-u="${u}">0</b><span>${u}</span></div>`).join('')}</div>
      <a class="gm-lnk" data-act="cal" href="#">Add it to your calendar</a>
      <div class="gm-venue"><div class="gm-vimg"><img src="${c.VENUE}" alt="" loading="lazy" onerror="this.src='${c.PLATE}'"></div><p class="k">At</p><h3>${esc(V.name || '')}</h3><p class="a">${esc(V.addr || '')}</p><a class="gm-lnk" data-act="map" href="#">Get directions</a></div></section>`;
  }

  function after(story, c) {
    // the programme cards arrive one after another
    const its = story.querySelectorAll('.gm-it');
    if (its.length) { if (RM) its.forEach(x => x.classList.add('in')); else { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .25 }); its.forEach(x => io.observe(x)); } }
    // live countdown
    const cd = story.querySelector('.gm-cd');
    if (cd) { const B = u => cd.querySelector(`[data-u=${u}]`);
      const upd = () => { let s = Math.max(0, Math.floor((c.dt - Date.now()) / 1000)); const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60); s -= m * 60;
        B('days').textContent = d; B('hours').textContent = String(h).padStart(2, '0'); B('minutes').textContent = String(m).padStart(2, '0'); B('seconds').textContent = String(s).padStart(2, '0'); };
      upd(); setInterval(upd, 1000); }
    // rose-gold scratch card
    const box = story.querySelector('.gm-scr'), cv = story.querySelector('.gm-foil'), rev = story.querySelector('.gm-rev');
    if (!box || !cv) return;
    const done = () => { box.classList.add('clear'); rev.hidden = true; };
    if (RM) { done(); return; }
    const g = cv.getContext('2d'); let W, Ht, drawn = false;
    const paint = () => { const r = box.getBoundingClientRect(); W = cv.width = Math.round(r.width * DPR()); Ht = cv.height = Math.round(r.height * DPR());
      const gr = g.createLinearGradient(0, 0, W, Ht); gr.addColorStop(0, '#e8b7a8'); gr.addColorStop(.35, '#f6d9c9'); gr.addColorStop(.6, '#d79a88'); gr.addColorStop(1, '#f2cdb9');
      g.globalCompositeOperation = 'source-over'; g.fillStyle = gr; g.fillRect(0, 0, W, Ht);
      for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * .25})`; g.fillRect(Math.random() * W, Math.random() * Ht, 1.5 * DPR(), 1.5 * DPR()); }
      g.strokeStyle = 'rgba(122,52,62,.35)'; g.lineWidth = 1.2 * DPR(); g.strokeRect(10 * DPR(), 10 * DPR(), W - 20 * DPR(), Ht - 20 * DPR());
      g.fillStyle = 'rgba(122,52,62,.55)'; g.font = `italic ${18 * DPR()}px Spectral, Georgia, serif`; g.textAlign = 'center'; g.fillText('scratch here', W / 2, Ht / 2 + 6 * DPR()); drawn = true; };
    new IntersectionObserver((es, o) => { if (es[0].isIntersecting && !drawn) { paint(); o.disconnect(); } }).observe(box);
    let down = false, n = 0;
    const scratch = e => { if (!down || box.classList.contains('clear')) return; const r = cv.getBoundingClientRect(); const p = e.touches ? e.touches[0] : e;
      const x = (p.clientX - r.left) * DPR(), y = (p.clientY - r.top) * DPR(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); g.arc(x, y, 26 * DPR(), 0, 7); g.fill();
      if (++n % 12 === 0) { const d = g.getImageData(0, 0, W, Ht).data; let clear = 0; for (let i = 3; i < d.length; i += 64) if (d[i] < 40) clear++; if (clear / (d.length / 64) > .5) done(); } };
    box.style.touchAction = 'none';
    box.addEventListener('pointerdown', e => { down = true; try { box.setPointerCapture(e.pointerId); } catch (x) {} scratch(e); });
    box.addEventListener('pointermove', scratch); ['pointerup', 'pointercancel'].forEach(t => box.addEventListener(t, () => { down = false; }));
    rev.addEventListener('click', done);
  }

  return { open, sections, after };
})();
