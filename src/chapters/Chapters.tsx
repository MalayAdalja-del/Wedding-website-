import { useEffect, useMemo, useRef, useState } from 'react';
import type { Invitation, WeddingEvent } from '../data/types';
import { calendarUrl, fmtDate, fmtTime, TBA, whatsappRsvp } from '../lib/format';
import { Motif, Reveal } from './ui';

const Mandala = () => (
  <svg className="mandala" viewBox="0 0 400 400" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth=".8">
      {[60, 96, 140, 176, 194].map(r => <circle key={r} cx="200" cy="200" r={r} />)}
      {Array.from({ length: 24 }, (_, i) => <path key={i} transform={`rotate(${i * 15} 200 200)`} d="M200 104c14 20 14 40 0 60c-14-20-14-40 0-60zM200 24c8 14 8 30 0 46c-8-16-8-32 0-46z" />)}
      {Array.from({ length: 48 }, (_, i) => <circle key={i} cx={200 + 185 * Math.cos(i * Math.PI / 24)} cy={200 + 185 * Math.sin(i * Math.PI / 24)} r="2" />)}
    </g>
  </svg>
);

/** Chapter 3: the couple hero, framed in a jharokha. */
export function Hero({ inv }: { inv: Invitation }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { const r = el.getBoundingClientRect(); el.style.setProperty('--p', String(Math.max(-1, Math.min(1, -r.top / r.height)))); }); };
    addEventListener('scroll', on, { passive: true }); on();
    return () => removeEventListener('scroll', on);
  }, []);
  return (
    <section className="hero" ref={ref} aria-labelledby="hero-h">
      <Mandala />
      <div className="petals" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ '--i': i } as any} />)}</div>
      <Reveal className="hero-in">
        <p className="caps">Scene eight · From this moment, forever</p>
        <p className="gu blessing">{inv.blessingLine}</p>
        <div className="jharokha">
          <svg className="jh-frame" viewBox="0 0 300 380" aria-hidden="true">
            <path d="M20 370V150C20 70 90 30 150 10c60 20 130 60 130 140v220" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M34 370V154C34 84 96 48 150 26c54 22 116 58 116 128v216" fill="none" stroke="currentColor" strokeWidth=".8" />
            <path d="M150 10v-6M140 8l10-6 10 6" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <div className="jh-win">
            {inv.couplePhoto
              ? <img src={inv.couplePhoto.src} alt={inv.couplePhoto.alt} style={{ objectPosition: `${(inv.couplePhoto.focus?.[0] ?? .5) * 100}% ${(inv.couplePhoto.focus?.[1] ?? .3) * 100}%` }} />
              : <div className="jh-empty"><span className="foil mono">{inv.monogram.replace(/\s/g, '')}</span><small>Your photograph goes here</small></div>}
          </div>
        </div>
        <h2 id="hero-h" className="names"><span className="foil">{inv.groom.first}</span><em>weds</em><span className="foil">{inv.bride.first}</span></h2>
        <p className="caps sub">Two hearts · Two families · One forever</p>
        <p className="hero-say">A promise to keep choosing each other, to keep growing together, and to make every tomorrow another beautiful memory.</p>
      </Reveal>
    </section>
  );
}

const MEMORIES = [
  ['Marwadi University', 'Where our story began.'],
  ['Matching outfits', 'Some memories never become old.'],
  ['Sabarmati Riverfront', 'Evenings by the river.'],
  ['Movie nights', 'Movies that became memories.'],
  ['Concert lights', 'Music that brought us closer.'],
  ['Long drives', 'The journey mattered more than the destination.'],
  ['London', 'Miles apart, never far from the heart.'],
  ['Ahmedabad', 'And then, one day, home felt closer than ever.'],
];

/** Chapter 4: nine years, as a scroll-driven film strip tied together with a red thread. */
export function NineYears({ inv }: { inv: Invitation }) {
  const sec = useRef<HTMLElement>(null), strip = useRef<HTMLDivElement>(null);
  const items = inv.story.length ? inv.story.map(s => [s.title, s.line, s.photos[0]] as const) : MEMORIES.map(([a, b]) => [a, b, undefined] as const);
  const since = inv.together.since ? new Date(inv.together.since) : null;
  useEffect(() => {
    const s = sec.current, st = strip.current; if (!s || !st) return;
    const wide = () => matchMedia('(prefers-reduced-motion: no-preference)').matches;
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      if (!wide()) { st.style.transform = ''; return; }
      const r = s.getBoundingClientRect(), span = s.offsetHeight - innerHeight;
      const p = Math.max(0, Math.min(1, -r.top / Math.max(1, span)));
      const max = st.scrollWidth - innerWidth;
      st.style.transform = `translate3d(${-p * max}px,0,0)`; s.style.setProperty('--p', String(p));
    }); };
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); on();
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);
  return (
    <section className="nine" ref={sec} aria-labelledby="nine-h" style={{ '--n': items.length } as any}>
      <div className="nine-pin">
        <header className="nine-head">
          <p className="caps">Chapter two</p>
          <h2 id="nine-h" className="display">{inv.together.yearsLabel}. <span className="foil">One story.</span></h2>
          {since && <p className="it">Together since {new Intl.DateTimeFormat(inv.locale, { month: 'long', year: 'numeric' }).format(since)}</p>}
        </header>
        <div className="strip" ref={strip}>
          <svg className="thread" preserveAspectRatio="none" viewBox="0 0 1000 40" aria-hidden="true"><path d="M0 20 C 80 0, 160 40, 250 20 S 420 0, 500 20 S 670 40, 750 20 S 920 0, 1000 20" /></svg>
          {items.map(([title, line, photo], i) => (
            <figure key={title} className="pol" style={{ '--r': `${((i * 37) % 7) - 3}deg` } as any}>
              <div className="pol-img">{photo ? <img src={photo.src} alt={photo.alt} loading="lazy" /> : <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>}</div>
              <figcaption><b>{title}</b><span>{line}</span></figcaption>
            </figure>
          ))}
          <figure className="pol pol-nine"><div className="pol-img"><span className="foil big9">9</span></div><figcaption><b>Nine years</b><span>Countless memories, one story.</span></figcaption></figure>
        </div>
      </div>
    </section>
  );
}

/** Chapters 5 and 6: six event cards fan out of the box, then flip to show details. */
export function Celebrations({ inv }: { inv: Invitation }) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [fanned, setFanned] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setFanned(true); io.disconnect(); } }, { rootMargin: '0px 0px -30% 0px' });
    io.observe(el.querySelector('.deck')!); return () => io.disconnect();
  }, []);
  const n = inv.events.length;
  return (
    <section className={`cel${fanned ? ' fan' : ''}`} ref={ref} aria-labelledby="cel-h">
      <Reveal as="header" className="cel-head">
        <p className="caps">Scene ten · Every celebration, a memory in the making</p>
        <p className="caps">With the blessings of our families</p>
        <ul className="hosts">{inv.hosts.map(h => <li key={h}>{h}</li>)}</ul>
        <p className="caps">request the pleasure of your presence at the wedding celebrations of</p>
        <h2 id="cel-h" className="display"><span className="foil">{inv.groom.first} &amp; {inv.bride.first}</span></h2>
      </Reveal>
      <div className="deck" role="list">
        {inv.events.map((e, i) => (
          <EventCard key={e.id} e={e} inv={inv} i={i} n={n} flipped={open === e.id} onFlip={() => setOpen(open === e.id ? null : e.id)} />
        ))}
      </div>
      <p className="deck-hint">Tap a card to turn it over</p>
    </section>
  );
}

function EventCard({ e, inv, i, n, flipped, onFlip }: { e: WeddingEvent; inv: Invitation; i: number; n: number; flipped: boolean; onFlip: () => void }) {
  const t = fmtTime(e, inv), cal = calendarUrl(e, inv);
  const mid = (n - 1) / 2;
  return (
    <div role="listitem" className={`ec${flipped ? ' flip' : ''}`} style={{ '--i': i, '--o': i - mid } as any}>
      <button type="button" className="ec-in" onClick={onFlip} aria-expanded={flipped} aria-label={`${e.nameEn}: ${flipped ? 'hide' : 'show'} details`}>
        <span className={`ec-face ec-front${e.art ? ' has-art' : ''}`}>
          {e.art ? <img className="ec-art" src={e.art} alt="" loading="lazy" /> : <Motif kind={e.kind} />}
          <span className="ec-band">
            <span className="gu ec-gu">{e.nameGu}</span>
            <span className="ec-en">{e.nameEn}</span>
            <span className="ec-date">{e.date ? fmtDate(e, inv) : TBA}</span>
          </span>
          <span className="ec-no">{String(i + 1).padStart(2, '0')}</span>
        </span>
        <span className="ec-face ec-back">
          <span className="ec-en">{e.nameEn}</span>
          <dl>
            <dt>Date</dt><dd>{fmtDate(e, inv)}</dd>
            <dt>Time</dt><dd>{t ?? TBA}</dd>
            <dt>Venue</dt><dd>{e.venue ?? TBA}{e.address ? <small>{e.address}</small> : null}</dd>
            {e.dressCode && <><dt>Dress</dt><dd>{e.dressCode}</dd></>}
          </dl>
          {e.description && <span className="ec-desc">{e.description}</span>}
        </span>
      </button>
      {flipped && (e.mapUrl || cal) && (
        <div className="ec-act">
          {e.mapUrl && <a href={e.mapUrl} target="_blank" rel="noopener">Directions</a>}
          {cal && <a href={cal} target="_blank" rel="noopener">Add to calendar</a>}
        </div>
      )}
    </div>
  );
}

/** Chapter 7: RSVP. Builds a WhatsApp message; nothing is stored on a server, and the page says so. */
export function Rsvp({ inv }: { inv: Invitation }) {
  const [name, setName] = useState('');
  const [count, setCount] = useState(2);
  const [att, setAtt] = useState(true);
  const [note, setNote] = useState('');
  const [err, setErr] = useState('');
  const url = useMemo(() => whatsappRsvp(inv, name.trim(), count, att, note), [inv, name, count, att, note]);
  const send = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!name.trim()) { setErr('Please write your name so the family knows who is replying.'); return; }
    setErr(''); window.open(url, '_blank', 'noopener');
  };
  return (
    <section className="rsvp" aria-labelledby="rsvp-h">
      <Reveal className="rsvp-card">
        <p className="caps">The best memories are the ones we make together</p>
        <h2 id="rsvp-h" className="display">Will you join us?</h2>
        <p className="rsvp-say">Come celebrate with us, bless us and be part of the beginning of our forever.</p>
        <form onSubmit={send} noValidate>
          <label className="fld"><span>Your name</span><input value={name} onChange={e => setName(e.target.value)} autoComplete="name" required aria-invalid={!!err} aria-describedby={err ? 'rsvp-err' : undefined} /></label>
          <fieldset className="chips"><legend>Will you attend?</legend>
            <label><input type="radio" name="att" checked={att} onChange={() => setAtt(true)} /> <span>Joyfully yes</span></label>
            <label><input type="radio" name="att" checked={!att} onChange={() => setAtt(false)} /> <span>Sadly no</span></label>
          </fieldset>
          {att && (
            <div className="fld"><span id="cnt-l">Number of guests</span>
              <div className="step" role="group" aria-labelledby="cnt-l">
                <button type="button" onClick={() => setCount(c => Math.max(1, c - 1))} aria-label="One fewer">−</button>
                <output aria-live="polite">{count}</output>
                <button type="button" onClick={() => setCount(c => Math.min(20, c + 1))} aria-label="One more">+</button>
              </div>
            </div>
          )}
          <label className="fld"><span>A message for the couple <i>(optional)</i></span><textarea rows={3} value={note} onChange={e => setNote(e.target.value)} /></label>
          {err && <p id="rsvp-err" className="err" role="alert">{err}</p>}
          <button className="btn" type="submit">Send reply on WhatsApp</button>
          <p className="fine">Your reply opens WhatsApp with the message ready to send to the family. Nothing is saved on this website.</p>
        </form>
      </Reveal>
    </section>
  );
}

export function Closing({ inv }: { inv: Invitation }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const data = { title: inv.share.title, text: inv.share.text, url: location.href.split('?')[0] };
    if (navigator.share) { try { await navigator.share(data); } catch { /* cancelled */ } return; }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${data.text}\n${data.url}`)}`, '_blank', 'noopener');
  };
  const copy = async () => { try { await navigator.clipboard.writeText(location.href.split('?')[0]); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* blocked */ } };
  return (
    <footer className="close" aria-labelledby="close-h">
      <Reveal>
        <p className="gu blessing">{inv.closingLine}</p>
        <p className="it">With love and blessings,</p>
        <p className="fam">The Adalja and Hinglajiya families</p>
        <div className="seal-flat foil" aria-hidden="true">{inv.monogram.replace(/\s/g, '')}</div>
        <h2 id="close-h" className="display"><span className="foil">{inv.groom.first} &amp; {inv.bride.first}</span></h2>
        <p className="it">And so, forever begins.</p>
        <div className="close-act">
          <button type="button" className="btn ghost" onClick={share}>Share the invitation</button>
          <button type="button" className="btn ghost" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button>
        </div>
        <p className="made">A Kagaz Mahal signature invitation · Where stories become celebrations</p>
      </Reveal>
    </footer>
  );
}
