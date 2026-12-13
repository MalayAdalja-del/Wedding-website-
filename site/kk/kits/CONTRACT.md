# Kankotri Studio design kits: the contract

The invitation engine is `site/kk/index.html` (one shared engine for every design). Each of the 8 designs
gets its own **kit** so that no two invitations feel alike: a different opening, a different way of showing
the celebrations, a different date reveal, and at least one signature moment of its own.

A kit is exactly two files, and you may only create or edit these two files:

- `site/kk/kits/<key>.js`
- `site/kk/kits/<key>.css`

The page loads them in `<head>` only when `?d=<key>` (default key `maroon`). Do **not** edit `kk/index.html`,
`kk/scrollcraft.js`, other kits, or anything else in the repo. Do not git commit or deploy.

## Registering

```js
KITS.<key> = {
  open(st, ctx, finish, op) { ... },   // optional: your own opening, replaces the tied card
  sections(H, ctx) { ... },            // optional: edit the array of section HTML strings before injection
  after(story, ctx) { ... },           // optional: runs after sections are in the DOM, before the scroll engine mounts
};
```

`body` gets class `kit-<key>`: scope **every** CSS rule under `.kit-<key>`.

### open(st, ctx, finish, op)
- `op` is the full-screen `#op` overlay (fixed, z-index 50, dark ground). `st` is its default card stage, now empty;
  hide it or ignore it and append your own element to `op`. `#opG` (top line, "For <guest>") and `.oph` (hint line
  at the bottom) stay: set `op.querySelector('.oph').textContent` to your own hint ("Tap the tassel to draw the curtains").
- Build a tappable control (a real `<button>` with an aria-label, keyboard reachable), animate your opening on tap,
  then call `finish(ms)`. `finish(ms)` fades the overlay out after `ms` milliseconds and starts the site.
  Call it once, typically `finish(1600)` to `finish(2400)` after the tap. With reduced motion: no animation, `finish(300)`.
- `?open=1` removes the overlay before your kit runs; your `open` is then not called.

### sections(H, ctx)
`H` is an array of section HTML strings, in order. Find sections by a marker substring:

| marker | section |
|---|---|
| `id="s-title"` | hero (pinned, photo plate, names). Keep it. You may add layers into it with `after`. |
| `data-ch="१"` | the invitation (prose + printed card) |
| `id="s-cel"` | the celebrations (hanging tags on a thread, horizontal pan). Present only if there are events. |
| `data-ch="३"` | the day and the place (big date, countdown, venue, map buttons) |
| `id="reply"` | the reply form. **Keep it, do not change its inner form** (ids `rf rN rC rM rNo`, `.chips`, `.step`, `.thanks`). You may restyle it with CSS and add decoration around it. |
| `id="s-colo"` | ending: thread ties the two names. **Keep it** (the engine measures `.tie svg` and `.tie span`). Restyle and decorate freely. |

You may replace `s-cel` and `data-ch="३"`, edit the invitation, and insert new sections (a love story, a date
reveal, a family section, a dress-code or "know before you go" section, etc.). Replace `s-cel` with your own
celebrations section for every kit except maroon (maroon keeps its thread of tags; it is the base design).

Celebration items must stay tappable: any element with `data-ev="<index>"` opens the engine's details sheet
(directions, add to calendar) for `ctx.list[index]`. Use a `<button type="button" data-ev="i">`.

Every section needs `data-sc-act` (`flow` for normal sections, `pin` with `data-sc-span="1.5"` and a single
`<div data-sc-stage>` child for scroll-scrubbed moments, `pan` for horizontal rails), plus `data-ch` and
`data-fol` (the margin folio text, e.g. `data-ch="२" data-fol="the celebrations"`). Use class `pad` for side padding
and a ground class: `g-deep` (dark), `g-paper` (light) or `g-photo` (photo background with `<div class="bgw"><img class="bgp"></div>`).

### Scroll engine (scroll-craft) rules
- Inside a pinned act the engine sets `--sc-p` (0 to 1) on the section; drive scrubbed moments from it in CSS.
- `data-sc-reveal="up"` with `data-sc-reveal-at="0.1 0.3"` reveals an element; `data-sc-parallax="-1.2"` drifts it.
- **Never put `position:relative` (or any position) on a `[data-sc-stage]` element.** It breaks pinning.
- Pinned stages are `height:100svh;overflow:hidden`.
- Respect `prefers-reduced-motion`: no scroll-scrubbed transforms, no canvas loops, no autoplaying effects. Content must
  still read fully.
- Pause canvas/rAF loops when off screen (IntersectionObserver). Cap devicePixelRatio at 2.

## ctx

`key d b g C W V dt MON DAYS SM tm city list evDate evName esc PLATE VENUE HANDS phEv PAL guest img daysLeft famB famG par it card`

- `b`, `g`: bride and groom `{first, name}`. `par`: parents lines array. `famB`, `famG`: family surnames.
- `dt`: wedding Date. `MON[dt.getMonth()]`, `DAYS[dt.getDay()]`, `tm`: time string. `daysLeft`: number.
- `V`: venue `{name, addr, ...}`; `city`: string.
- `list`: events `[{k:'haldi'|'mehendi'|'sangeet'|'baraat'|'pheras'|'reception'|..., name?, date:'YYYY-MM-DD', time, place}]`.
  `evName(e)` display name, `evDate(e)` -> `{n:14, m:'Feb', ml:'February', w:'Sunday'}`.
- `phEv(e.k)`: absolute URL of a photo for that event (or ''). `PLATE`: hero plate photo, `VENUE`, `HANDS`.
- `img(n)`: printed card art. `card(n, html)`: printed card element. `it(num, titleHtml)`: chapter heading with a
  Devanagari numeral (use it or make your own heading style).
- `PAL`: CSS colours, also set as variables: `--deep --deep2 --paper --onDeep --onDeepSoft --onPaper --onPaperSoft --gold --pa --tA --tB`.
- `esc(s)`: HTML-escape. **Always escape couple/guest text.**
- Fonts already loaded: `var(--txt)` Spectral, `var(--serif)` Cormorant Garamond, `var(--hand)` Pinyon Script,
  `var(--script)` Great Vibes, `var(--sans)` Lato, `var(--dev)` Tiro Devanagari. Cinzel is also loaded.

## Assets
Images under `site/` (paths relative to `site/kk/` start with `../`):
- `cards/photos/`: plate-maroon, plate-maharaja, plate-pinkgold, plate-south, plate-vintage, ev-haldi, ev-mehendi,
  ev-sangeet, ev-pheras, ev-reception, venue, hands (.jpg)
- `cards/maharaja/01-06.jpg`, `cards/goa/bg00-bg10.jpg`, `cards/minimal/bg00-bg10.jpg`, `cards/temple/bg00-bg10.jpg`,
  `cards/safar/bg00-bg10.jpg`, `invite/*.webp` (Pichwai paintings: ganesh, haldi, mehendi, sangeet, baraat, couple,
  closing, frieze, seal, shrinathji, walk0-3), `vrindavan/*.webp` (cover, diya, flute, lanterns, mandap, seal),
  `cards/kw/<design>/` printed cards, `cards/designs/<design>/`.
Look at an image (Read the file) before you use it. Draw everything else yourself: SVG, CSS, canvas. No external
libraries, no CDNs, no new image files, no fonts beyond those listed. No audio (the engine's music button handles that).

## Craft bar
Each kit should feel like a different studio made it, art-directed around its world. Premium means: one
memorable opening, a signature interaction nobody else has, restrained and purposeful motion, beautiful type,
generous spacing, real depth (layers moving at different rates), and perfect phone layout at 390x844 first,
then desktop at 1440x900. Copy: warm, plain, lowercase headings, no em dashes, no eyebrow labels, no fake claims.

## Testing
Serve `site/` with `cd site && python3 -m http.server 8765` (restart it if refused) and open
`http://localhost:8765/kk/?d=<key>&to=Shah%20Family` (opening) and `...&open=1` (skip opening).
Playwright is available: in a `.mjs` file under `/home/claude/kkb/` use
`import pw from 'playwright-core';const {chromium}=pw;` and `chromium.launch({executablePath:'/usr/bin/google-chrome'})`.
Google Fonts are blocked locally (fallback fonts in screenshots only; ignore those console errors).
Check: no page errors, opening works end to end, every section renders, nothing overflows sideways
(`document.documentElement.scrollWidth === innerWidth`), celebration items open the sheet, reply form still
works, reduced motion (`page.emulateMedia({reducedMotion:'reduce'})`) reads cleanly. Look at your screenshots and fix
what looks wrong.
