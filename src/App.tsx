import { useEffect, useState } from 'react';
import type { Invitation, ThemeId } from './data/types';
import { Opener } from './chapters/Opener';
import { Hero, NineYears, Celebrations, Rsvp, Closing } from './chapters/Chapters';
import { SoundToggle } from './chapters/ui';

export function App({ inv }: { inv: Invitation }) {
  const params = new URLSearchParams(location.search);
  const [opened, setOpened] = useState(params.has('open'));
  const [theme, setTheme] = useState<ThemeId>((params.get('theme') as ThemeId) || inv.theme);

  useEffect(() => { document.documentElement.dataset.theme = theme; document.querySelector('meta[name=theme-color]')?.setAttribute('content', theme === 'royal' ? '#1a0509' : '#f6f1ea'); }, [theme]);
  useEffect(() => { document.body.classList.toggle('locked', !opened); if (opened) scrollTo(0, 0); }, [opened]);

  return (
    <>
      {!opened && <Opener inv={inv} onDone={() => setOpened(true)} />}
      {opened && (
        <main className="site">
          <nav className="bar" aria-label="Invitation settings">
            <span className="bar-mono foil">{inv.monogram.replace(/\s/g, '')}</span>
            <div className="seg" role="radiogroup" aria-label="Design">
              {(['royal', 'modern'] as ThemeId[]).map(t => (
                <button key={t} type="button" role="radio" aria-checked={theme === t} onClick={() => setTheme(t)}>{t === 'royal' ? 'Royal' : 'Modern'}</button>
              ))}
            </div>
            <SoundToggle />
          </nav>
          <Hero inv={inv} />
          <NineYears inv={inv} />
          <Celebrations inv={inv} />
          <Rsvp inv={inv} />
          <Closing inv={inv} />
        </main>
      )}
    </>
  );
}
