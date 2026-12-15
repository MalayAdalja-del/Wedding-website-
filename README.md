# Kagaz Mahal

Cinematic wedding invitations. Flagship: **The Royal Heirloom** (Malay & Urvashi).

- `src/data/` the invitation data model (`types.ts`), the couple's data (`malay-urvashi.ts`) and validation. Unknown facts stay `null` and show as "To be announced".
- `src/scene/` the interactive 3D velvet box and silver mandir (three.js, vendored in `vendor/three`, loaded only when needed).
- `src/chapters/` the opener, hero, nine years, celebrations, RSVP and closing.
- `src/theme/` design tokens for the Royal and Modern themes, and the site styles.

Build: `npm run build` (esbuild into `dist/`). Deployed on Vercel from branch `kagaz-mahal`.
Gemini images and Veo clips go in `public/media/` when ready.
