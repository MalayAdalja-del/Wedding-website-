// Sound is synthesised, so there is no audio file to load, and it only ever plays after a tap.
let ctx: AudioContext | null = null;
let enabled = (() => { try { return localStorage.getItem('km-sound') !== 'off'; } catch { return true; } })();
const subs = new Set<(on: boolean) => void>();

export const sound = {
  get on() { return enabled; },
  set(on: boolean) {
    enabled = on;
    try { localStorage.setItem('km-sound', on ? 'on' : 'off'); } catch { /* private mode */ }
    if (!on) ctx?.suspend(); else ctx?.resume();
    subs.forEach(f => f(on));
  },
  subscribe(f: (on: boolean) => void) { subs.add(f); return () => { subs.delete(f); }; },
  /** Must be called from inside a user gesture the first time. */
  unlock() {
    if (!ctx) { const C = window.AudioContext || (window as any).webkitAudioContext; if (C) ctx = new C(); }
    ctx?.resume();
  },
  /** A temple bell: inharmonic partials with long, staggered decays. */
  bell(strength = 1) {
    if (!enabled || !ctx) return;
    const t = ctx.currentTime, out = ctx.createGain();
    out.gain.value = .22 * strength; out.connect(ctx.destination);
    const f0 = 392;
    [[1, 1, 4.5], [2.01, .55, 3.2], [2.76, .4, 2.4], [5.4, .22, 1.4], [8.93, .12, .8], [.5, .3, 5.5]].forEach(([r, a, d]) => {
      const o = ctx!.createOscillator(), g = ctx!.createGain();
      o.type = 'sine'; o.frequency.value = f0 * r;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d);
      o.connect(g); g.connect(out); o.start(t); o.stop(t + d + .05);
    });
  },
  /** A soft swell of warm air when the box opens. */
  swell() {
    if (!enabled || !ctx) return;
    const t = ctx.currentTime, len = 3.2;
    const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * .5;
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.linearRampToValueAtTime(1400, t + 1.6); f.frequency.linearRampToValueAtTime(500, t + len);
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.05, t + 1.4); g.gain.linearRampToValueAtTime(0, t + len);
    src.connect(f); f.connect(g); g.connect(ctx.destination); src.start(t);
  },
};
