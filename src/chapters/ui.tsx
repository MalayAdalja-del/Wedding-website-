import { useEffect, useRef, useState, type ReactNode } from 'react';
import { sound } from '../lib/sound';

export function SoundToggle() {
  const [on, setOn] = useState(sound.on);
  useEffect(() => sound.subscribe(setOn), []);
  return (
    <button type="button" className="snd" aria-pressed={on} onClick={() => { sound.unlock(); sound.set(!on); }} aria-label={on ? 'Turn sound off' : 'Turn sound on'}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />{on ? <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" fill="none" strokeWidth="1.6" strokeLinecap="round" /> : <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}</svg>
    </button>
  );
}

/** Adds .in when the element scrolls into view, once. */
export function Reveal({ as: Tag = 'div', className = '', children, delay = 0, ...rest }: { as?: any; className?: string; children: ReactNode; delay?: number; [k: string]: any }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -12% 0px' });
    io.observe(el); return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`rv ${className}`} style={{ '--d': `${delay}ms` } as any} {...rest}>{children}</Tag>;
}

/** Line motifs for each event card: drawn in code, not generated art. */
export function Motif({ kind }: { kind: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const art: Record<string, ReactNode> = {
    ganesh: <g {...p}><path d="M32 52c-9 0-14-5-14-12 0-6 4-9 6-11h16c2 2 6 5 6 11 0 7-5 12-14 12z" /><path d="M24 29l-3-6h22l-3 6" /><path d="M26 23c0-6 3-11 6-14 3 3 6 8 6 14" /><path d="M29 12c1-3 2-4 3-5 1 1 2 2 3 5" /><path d="M22 40h20M24 46h16" /><circle cx="32" cy="35" r="2" /></g>,
    mehendi: <g {...p}><path d="M22 54V32c0-3 4-3 4 0v-8c0-3 4-3 4 0v-4c0-3 4-3 4 0v4c0-3 4-3 4 0v12c1-4 5-6 6-3l-4 12c-2 5-4 9-10 9h-2c-5 0-10-3-10-0" /><circle cx="31" cy="42" r="4" /><path d="M31 36v-3M31 51v-3M25 42h-3M40 42h-3" /><circle cx="31" cy="42" r="1" /></g>,
    pithi: <g {...p}><path d="M14 36h36c0 9-8 16-18 16s-18-7-18-16z" /><path d="M18 36c3-4 8-6 14-6s11 2 14 6" /><path d="M32 30v-8M28 24l4-4 4 4" /><path d="M20 44h24" /><circle cx="26" cy="40" r="1" /><circle cx="38" cy="40" r="1" /></g>,
    garba: <g {...p}><path d="M22 26c-6 4-8 10-8 15 0 8 8 13 18 13s18-5 18-13c0-5-2-11-8-15z" /><path d="M24 26h16l-2-6H26z" /><path d="M30 20c0-4 2-7 2-10 0 3 2 6 2 10" />{[0, 1, 2, 3, 4].map(i => <circle key={i} cx={20 + i * 6} cy="38" r="1.4" />)}{[0, 1, 2, 3].map(i => <circle key={i} cx={23 + i * 6} cy="45" r="1.4" />)}</g>,
    hastmelap: <g {...p}><circle cx="26" cy="34" r="11" /><circle cx="38" cy="34" r="11" /><path d="M32 23c3-6 8-9 12-9M32 23c-3-6-8-9-12-9" /><path d="M32 45v9M28 54h8" /></g>,
    reception: <g {...p}><path d="M32 10v8M18 26h28l-4 8H22z" /><path d="M22 34l-4 10h28l-4-10" /><path d="M20 44v4M28 44v6M36 44v6M44 44v4" /><circle cx="32" cy="20" r="2" /><path d="M14 22l-3-3M50 22l3-3M12 32H8M52 32h4" /></g>,
  };
  return <svg viewBox="0 0 64 64" className="motif" aria-hidden="true">{art[kind] ?? art.reception}</svg>;
}
