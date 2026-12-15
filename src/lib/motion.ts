// A tiny timeline: enough for choreographed sequences without pulling in GSAP.
export const ease = {
  outCubic: (t: number) => 1 - Math.pow(1 - t, 3),
  outQuint: (t: number) => 1 - Math.pow(1 - t, 5),
  inOutCubic: (t: number) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  inOutSine: (t: number) => -(Math.cos(Math.PI * t) - 1) / 2,
  outBack: (t: number) => { const c = 1.25, d = c + 1; return 1 + d * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); },
};

export interface Track { at: number; dur: number; ease?: (t: number) => number; run: (k: number) => void; done?: boolean }

export function timeline(tracks: Track[]) {
  let t0 = -1;
  const total = Math.max(...tracks.map(t => t.at + t.dur));
  return {
    total,
    /** Call every frame with performance.now(); returns true while still playing. */
    tick(now: number) {
      if (t0 < 0) t0 = now;
      const t = (now - t0) / 1000;
      for (const tr of tracks) {
        if (tr.done || t < tr.at) continue;
        const k = tr.dur <= 0 ? 1 : Math.min(1, (t - tr.at) / tr.dur);
        tr.run((tr.ease ?? ease.inOutCubic)(k));
        if (k >= 1) tr.done = true;
      }
      return t < total;
    },
    finish() { for (const tr of tracks) { tr.run(1); tr.done = true; } },
  };
}

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
