import { useEffect, useRef, useState } from 'react';
import type { Invitation } from '../data/types';
import { reducedMotion } from '../lib/motion';
import { sound } from '../lib/sound';
import { SoundToggle } from './ui';

type Stage = 'loading' | 'ready' | 'opening' | 'bell' | 'temple' | 'doors' | 'done' | 'fallback';

/** Chapter 1 and 2: the royal box and the blessing. The 3D code loads separately so the page paints first. */
export function Opener({ inv, onDone }: { inv: Invitation; onDone: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const handle = useRef<{ open(): Promise<void>; dispose(): void } | null>(null);
  const [stage, setStage] = useState<Stage>('loading');

  useEffect(() => {
    let dead = false;
    const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } })();
    if (!gl) { setStage('fallback'); return; }
    import('../scene/royalBox').then(({ mountBox }) => {
      if (dead || !host.current) return;
      const h = mountBox(host.current, {
        monogram: inv.monogram, photo: inv.couplePhoto?.src ?? null, cards: inv.events.map(e => e.art).filter(Boolean) as string[], reduced: reducedMotion(),
        onStage: s => setStage(s as Stage),
      });
      handle.current = h;
      h.ready.then(() => !dead && setStage(s => (s === 'loading' ? 'ready' : s)));
    }).catch(() => setStage('fallback'));
    return () => { dead = true; handle.current?.dispose(); };
  }, [inv]);

  const open = () => {
    if (stage === 'fallback') { onDone(); return; }
    if (stage !== 'ready') return;
    sound.unlock(); setStage('opening');
    handle.current?.open().then(() => setTimeout(onDone, reducedMotion() ? 0 : 900));
  };

  const said = (s: Stage[]) => s.includes(stage) ? ' on' : '';
  return (
    <section className={`op st-${stage}`} aria-label="The invitation box">
      <div className="op-gl" ref={host} onClick={open} />
      <div className="op-vig" aria-hidden="true" />
      <header className="op-top">
        <span className="op-brand">Kagaz Mahal</span>
        <SoundToggle />
      </header>

      <div className={`op-title${said(['loading', 'ready'])}`}>
        <p className="caps">Kagaz Mahal presents</p>
        <h1 className="foil op-h">A story written in nine years</h1>
      </div>

      <div className={`op-line${said(['temple', 'doors'])}`} aria-live="polite">
        <p className="gu">{inv.blessingLine}</p>
        <p className="it">With the blessings of Lord Ganesha</p>
      </div>
      <div className={`op-line op-names${said(['done'])}`}>
        <p className="foil op-mu">{inv.groom.first} <i>weds</i> {inv.bride.first}</p>
      </div>

      <div className={`op-cta${said(['loading', 'ready', 'fallback'])}`}>
        <button type="button" className="seal-btn" onClick={open} disabled={stage === 'loading'} aria-label={stage === 'loading' ? 'Preparing the invitation' : 'Open your invitation'}>
          <span className="ring" aria-hidden="true" />
          <span>{stage === 'loading' ? 'Preparing the box' : 'Open your invitation'}</span>
        </button>
        <p className="op-hint">{stage === 'fallback' ? 'Tap to enter' : 'Tap the box, or turn it with your finger first'}</p>
      </div>
      {stage !== 'done' && stage !== 'loading' && stage !== 'ready' && stage !== 'fallback' && (
        <button type="button" className="op-skip" onClick={onDone}>Skip</button>
      )}
    </section>
  );
}
