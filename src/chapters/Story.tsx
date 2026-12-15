// The film in the couple's own words: scenes 3 to 7 of the storyline, then the scroll-scrubbed box film.
// Real photographs drop into the Polaroid slots when supplied; until then nothing pretends to be a memory.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Invitation } from '../data/types';
import { reducedMotion } from '../lib/motion';
import { Reveal } from './ui';

/** Progress (0-1) of a tall section scrolling past a sticky stage. Written to --p and returned via callback. */
function useScrub(ref: React.RefObject<HTMLElement | null>, on?: (p: number) => void) {
  useEffect(() => {
    const el = ref.current; if (!el) return;
    let raf = 0;
    const tick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect(), span = Math.max(1, el.offsetHeight - innerHeight);
      const p = Math.max(0, Math.min(1, -r.top / span));
      el.style.setProperty('--p', p.toFixed(4)); on?.(p);
    }); };
    addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
    return () => { removeEventListener('scroll', tick); removeEventListener('resize', tick); cancelAnimationFrame(raf); };
  }, []);
}

function Lines({ lines, className = '' }: { lines: string[]; className?: string }) {
  return <div className={`lines ${className}`}>{lines.map((l, i) => <Reveal key={i} as="p" delay={i * 180}>{l}</Reveal>)}</div>;
}

function Kicker({ n, title }: { n: string; title: string }) {
  return <Reveal as="header" className="kick"><span className="kick-n">{n}</span><h2 className="display">{title}</h2></Reveal>;
}

/** Scene 3: the beginning. Morning light sweeps across, film grain, one Polaroid waiting for a real photo. */
export function Beginning({ inv }: { inv: Invitation }) {
  const ph = inv.story.find(s => s.id === 'university')?.photos[0];
  return (
    <section className="sc sc-begin" aria-labelledby="sc3">
      <div className="sun" aria-hidden="true" /><div className="grain" aria-hidden="true" />
      <div className="sc-in">
        <Reveal as="p" className="caps">Scene three · It all started somewhere</Reveal>
        <Reveal as="h2" className="display" id="sc3">Marwadi University</Reveal>
        <Reveal as="p" className="hand">Where our story began.</Reveal>
        <Reveal className="pol pol-solo" delay={300}>
          <div className="pol-img">{ph ? <img src={ph.src} alt={ph.alt} loading="lazy" /> : <span aria-hidden="true">01</span>}</div>
          <figcaption><b>The first chapter</b><span>{ph ? '' : 'Our photo from campus goes here'}</span></figcaption>
        </Reveal>
        <Lines lines={['We met at Marwadi University.', 'Back then, we had no idea that the person standing beside us would one day become our favourite part of life.']} />
      </div>
    </section>
  );
}

const LITTLE = [
  ['Matching outfits', 'matching'], ['Endless conversations', 'talks'], ['Sabarmati Riverfront', 'riverfront'],
  ['Movie nights', 'movies'], ['Concert lights', 'concerts'], ['Long drives', 'drives'], ['A thousand little moments', 'moments'],
];

/** Scene 4: the little things. A horizontal film strip of Polaroids on a red thread, moved by scroll. */
export function LittleThings({ inv }: { inv: Invitation }) {
  const sec = useRef<HTMLElement>(null), strip = useRef<HTMLDivElement>(null);
  useScrub(sec, p => { const st = strip.current; if (!st || reducedMotion()) return; st.style.transform = `translate3d(${-p * Math.max(0, st.scrollWidth - innerWidth)}px,0,0)`; });
  return (
    <section className="nine" ref={sec} aria-labelledby="sc4" style={{ '--n': LITTLE.length } as any}>
      <div className="nine-pin">
        <header className="nine-head">
          <p className="caps">Scene four · Some memories never become old</p>
          <h2 id="sc4" className="display">The little things</h2>
        </header>
        <div className="strip" ref={strip}>
          <svg className="thread" preserveAspectRatio="none" viewBox="0 0 1000 40" aria-hidden="true"><path d="M0 20 C 80 0, 160 40, 250 20 S 420 0, 500 20 S 670 40, 750 20 S 920 0, 1000 20" /></svg>
          {LITTLE.map(([title, id], i) => {
            const ph = inv.story.find(s => s.id === id)?.photos[0];
            return (
              <figure key={id} className="pol" style={{ '--r': `${((i * 37) % 7) - 3}deg` } as any}>
                <div className="pol-img">{ph ? <img src={ph.src} alt={ph.alt} loading="lazy" /> : <span aria-hidden="true">{String(i + 2).padStart(2, '0')}</span>}</div>
                <figcaption><b>{title}</b></figcaption>
              </figure>
            );
          })}
        </div>
        <p className="strip-say">It was in these little moments that we found something extraordinary. <em>We found home in each other.</em></p>
      </div>
    </section>
  );
}

/** Rain running down a window, drawn on a canvas; city lights blur behind it. */
function Rain({ host }: { host: React.RefObject<HTMLElement | null> }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = cv.current, h = host.current; if (!c || !h || reducedMotion()) return;
    const g = c.getContext('2d')!; let W = 0, H = 0, run = true, vis = false;
    const dpr = Math.min(2, devicePixelRatio);
    const size = () => { W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); addEventListener('resize', size);
    const drops = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 3, v: .02 + Math.random() * .08, s: Math.random() > .7 }));
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; }); io.observe(h);
    let last = performance.now();
    const loop = (t: number) => {
      if (!run) return; requestAnimationFrame(loop);
      const dt = Math.min(.05, (t - last) / 1000); last = t; if (!vis) return;
      g.clearRect(0, 0, W, H);
      for (const d of drops) {
        if (d.s) { d.y += d.v * dt * 3; if (Math.random() < .004) d.s = false; } else if (Math.random() < .01) d.s = true;
        if (d.y > 1.05) { d.y = -.05; d.x = Math.random(); }
        const x = d.x * W, y = d.y * H;
        if (d.s) { g.strokeStyle = 'rgba(220,235,255,.10)'; g.lineWidth = d.r * .8; g.beginPath(); g.moveTo(x, y - 40 * d.v * 10); g.lineTo(x, y); g.stroke(); }
        const gr = g.createRadialGradient(x - d.r * .3, y - d.r * .3, 0, x, y, d.r * 1.6);
        gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.5, 'rgba(200,220,255,.18)'); gr.addColorStop(1, 'rgba(200,220,255,0)');
        g.fillStyle = gr; g.beginPath(); g.arc(x, y, d.r * 1.6, 0, 7); g.fill();
      }
    };
    requestAnimationFrame(loop);
    return () => { run = false; io.disconnect(); removeEventListener('resize', size); };
  }, []);
  return <canvas ref={cv} className="rain" aria-hidden="true" />;
}

const BOKEH = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37) % 100}%`, top: `${30 + ((i * 23) % 60)}%`, width: `${18 + ((i * 13) % 40)}px`, animationDelay: `${-(i % 5)}s`, animationDuration: `${3 + (i % 5)}s`,
}));

/** Scene 5: the distance. London rain, a letter, then London's cool lights warm into Ahmedabad's. */
export function Distance() {
  const sec = useRef<HTMLElement>(null);
  useScrub(sec);
  return (
    <section className="sc-dist" ref={sec} aria-labelledby="sc5">
      <div className="dist-pin">
        <div className="city london" aria-hidden="true">{BOKEH.map((st, i) => <i key={i} style={st} />)}</div>
        <div className="city amd" aria-hidden="true">{BOKEH.map((st, i) => <i key={i} style={{ ...st, left: st.top, top: st.left }} />)}</div>
        <Rain host={sec} />
        <div className="dist-in">
          <p className="caps">Scene five · Miles apart, never far from the heart</p>
          <h2 id="sc5" className="display dist-h"><span className="d-lon">London</span><span className="d-amd">Ahmedabad</span></h2>
          <div className="letter">
            <p>Some distances are measured in miles.</p>
            <p><em>Some connections are measured in memories.</em></p>
            <p className="small">For a while, London became part of our story. But distance never changed what we meant to each other.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A split-flap arrivals board: each letter flips through the alphabet before it settles. */
function Flap({ text, go, delay = 0 }: { text: string; go: boolean; delay?: number }) {
  const [shown, setShown] = useState(text.replace(/[^ ]/g, ' '));
  useEffect(() => {
    if (!go) return;
    if (reducedMotion()) { setShown(text); return; }
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:·';
    let f = 0; const start = performance.now() + delay; let raf = 0;
    const tick = (t: number) => {
      if (t < start) { raf = requestAnimationFrame(tick); return; }
      f++;
      setShown(text.split('').map((ch, i) => (ch === ' ' || f > 6 + i * 2 ? ch : A[(f * 7 + i * 3) % A.length])).join(''));
      if (f < 8 + text.length * 2) raf = requestAnimationFrame(tick); else setShown(text);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go]);
  return <span className="flap" aria-label={text}>{shown.split('').map((c, i) => <b key={i} aria-hidden="true">{c}</b>)}</span>;
}

/** Scene 6: the homecoming. */
export function Homecoming({ inv }: { inv: Invitation }) {
  const ref = useRef<HTMLElement>(null);
  const [go, setGo] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setGo(true); io.disconnect(); } }, { rootMargin: '0px 0px -30% 0px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  const ph = inv.story.find(s => s.id === 'airport')?.photos[0];
  return (
    <section className="sc sc-home" ref={ref} aria-labelledby="sc6">
      <div className="floor" aria-hidden="true" />
      <div className="sc-in">
        <p className="caps">Scene six · And then, one day, home felt closer than ever</p>
        <div className="board" role="img" aria-label="Arrivals: London to Ahmedabad, landed">
          <div className="board-h"><span>Arrivals</span><span>આગમન</span></div>
          <div className="row"><Flap text="LONDON" go={go} /><Flap text="LANDED" go={go} delay={500} /></div>
          <div className="row dim"><Flap text="AHMEDABAD" go={go} delay={250} /><Flap text="HOME" go={go} delay={800} /></div>
        </div>
        <h2 id="sc6" className="display">Ahmedabad.</h2>
        <Lines lines={['The city we call home.', 'The moment we will always remember.']} />
        {ph && <figure className="pol pol-solo"><div className="pol-img"><img src={ph.src} alt={ph.alt} loading="lazy" /></div></figure>}
        <Reveal as="p" className="quote">Sometimes the best feeling is not going somewhere new. It is coming back to where your heart belongs.</Reveal>
      </div>
    </section>
  );
}

/** Scene 7: a gold 9 draws itself with the scroll, then the line runs on into a palace arch. */
export function NineGold({ inv }: { inv: Invitation }) {
  const sec = useRef<HTMLElement>(null);
  useScrub(sec);
  const since = inv.together.since ? new Date(inv.together.since) : null;
  return (
    <section className="sc-nine" ref={sec} aria-labelledby="sc7">
      <div className="ng-pin">
        <svg className="ng" viewBox="0 0 400 520" aria-hidden="true">
          <defs><linearGradient id="ngg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#8a5f1e" /><stop offset=".35" stopColor="#f7e2a4" /><stop offset=".6" stopColor="#c8923a" /><stop offset="1" stopColor="#f3d892" /></linearGradient></defs>
          <path className="ng-9" pathLength="1" d="M262 214c-14 34-46 54-84 54-58 0-98-42-98-98s42-100 100-100c62 0 102 48 102 122 0 116-62 214-170 226" />
          <path className="ng-arch" pathLength="1" d="M60 500V330c0-70 60-118 140-138 80 20 140 68 140 138v170" />
        </svg>
        <div className="ng-text">
          <p className="caps">Scene seven · Nine years. One beautiful journey.</p>
          <h2 id="sc7" className="display"><span className="foil">9 years</span></h2>
          <p className="ng-sub">Countless memories · One story</p>
          {since && <p className="it">Together since {new Intl.DateTimeFormat(inv.locale, { month: 'long', year: 'numeric' }).format(since)}</p>}
          <p className="ng-say">Nine years of growing, learning, laughing, understanding and choosing each other. And now, we are ready to begin the chapter we have always dreamed of.</p>
        </div>
      </div>
    </section>
  );
}

/** Scene 9: the box film (Gemini/Veo), scrubbed frame by frame with the scroll. Sound version on request. */
export function BoxFilm({ inv }: { inv: Invitation }) {
  const f = inv.film; const sec = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null);
  const [watch, setWatch] = useState(false);
  const frames = useRef<HTMLImageElement[]>([]); const cur = useRef(-1);
  const n = f?.frames?.n ?? 0;
  const draw = (i: number) => {
    const c = cv.current; if (!c) return;
    let k = i; while (k >= 0 && !(frames.current[k]?.complete && frames.current[k].naturalWidth)) k--;
    if (k < 0 || k === cur.current) return; cur.current = k;
    const im = frames.current[k], g = c.getContext('2d')!;
    if (c.width !== im.naturalWidth) { c.width = im.naturalWidth; c.height = im.naturalHeight; }
    g.drawImage(im, 0, 0);
  };
  useEffect(() => {
    const el = sec.current; if (!el || !f?.frames) return;
    // start loading the frames only when the guest is getting close
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      for (let i = 0; i < n; i++) { const im = new Image(); im.decoding = 'async'; im.src = `${f.frames!.base}${String(i + 1).padStart(3, '0')}.jpg`; if (i === 0) im.onload = () => draw(0); frames.current[i] = im; }
    }, { rootMargin: '150% 0px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  useScrub(sec, p => { if (n) draw(Math.min(n - 1, Math.floor(p * 1.15 * n))); });
  if (!f) return null;
  return (
    <section className="sc-film" ref={sec} aria-labelledby="sc9">
      <div className="film-pin">
        <p className="caps film-k">Scene nine · Our next chapter begins with you</p>
        <div className="film-frame">
          <canvas ref={cv} className="film-cv" role="img" aria-label="The velvet box opens, a silver temple rises and the event cards fan out" />
          <div className="film-cap c1">Before forever, there was a blessing.</div>
          <div className="film-cap c2">Six moments. One unforgettable celebration.</div>
        </div>
        <button type="button" className="btn ghost film-btn" onClick={() => setWatch(true)}>Watch the film with sound</button>
      </div>
      {watch && (
        <div className="film-modal" role="dialog" aria-modal="true" aria-label="The invitation film" onClick={e => { if (e.target === e.currentTarget) setWatch(false); }}>
          <video src={f.src} poster={f.poster} controls autoPlay playsInline />
          <button type="button" className="film-x" onClick={() => setWatch(false)} aria-label="Close the film">×</button>
        </div>
      )}
    </section>
  );
}

export function SceneLine({ children }: { children: ReactNode }) { return <Reveal as="p" className="scene-line">{children}</Reveal>; }
