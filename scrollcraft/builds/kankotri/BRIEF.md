# Kankotri Studio: animated kankotri websites

Self-authored under explicit creative delegation. Malay asked for a pro designer, UI/UX and creative artist's work ("add creativity", "use this skill"). Evidence: his Canva kankotri templates (maroon, pink and gold, South Indian, vintage), the existing site, his rejection of the stacked-card version as "simple". Assumptions are marked.

1. Vibe: sacred, festive, handmade, intimate. References (authored): a printed Gujarati kankotri tied with mauli thread; the folded-silk gift boxes of a shagun; a temple bell at dusk.
2. Journey (authored): untie the invitation, see whose wedding it is, receive the family's blessing, walk through the days of celebration, learn the day and the place, reply, carry the couple's names away.
3. Energy: quiet ceremony at the opening, warm and calm through the blessing, loudest through the celebrations, settled and practical for the date and place, intimate at the reply and close.
4. Feeling, stage by stage, and the moment: curiosity, delight, reverence, festive anticipation (peak), certainty, belonging, tenderness. The moment: untying the thread, and then that same thread carrying you through every day of the wedding.
5. What no site does: the guest unties a real-looking kalava thread to open the card, and the thread then strings the celebrations together and ties the couple's names at the end.
6. Range: premium, not minimal. Rich colour grounds taken from each printed design, editorial type, real cultural material.
7. One world or scenes: distinct chapters, like turning the pages of a kankotri.
8. Assets: the user's Canva kankotri pages and their separated layers (lanterns, mandalas, Ganesh, couple, envelope). No generated assets.

## Grammar
Chaptered editorial. A kankotri is a printed booklet, so chapters (with a folio in the margin, Devanagari numerals) beat a film. Filmic one-shot and continuous world would hide the printed pages; live surface, gallery, split stage, typographic poster and rhythmic cutlist do not fit a guest reading an invitation once, in order.

## Feeling curve
- Opening (tied card): curiosity, because the card is closed and bound with thread.
- Title page: delight, the couple's names land in script on silk.
- I The invitation: reverence, the shloka and the parents' words beside the printed card.
- II The celebrations: festive anticipation, the days hang from one thread and knot as they arrive. PEAK, largest span.
- III The day and the place: certainty, a huge date, the days left counting up, the venue.
- IV Your reply: belonging, a paper reply card in the guest's hand.
- Colophon: tenderness, the thread draws across and ties the two names.

Peak: "You scroll and each day of the wedding swings in on the thread and gets tied on." (Chapter II)
Tell someone: "It's the invitation where you untie the thread to open it, and the same thread carries you through the whole wedding."
Authored silence: none.

## Score
| Beat | Device | Why |
|---|---|---|
| Title page | flow, ink-written names | A title page on the silk ground, nothing to scroll through |
| I Invitation | flow + parallax layers in the media column | The printed card breathes, the prose sits still beside it |
| II Celebrations | pan (span = days + 2) | Days are breadth over time, read sideways |
| III Day and place | reveal + count | The date wipes in, the countdown lands as a real number |
| IV Reply | flow + in | A working form, nothing should move under the hand |
| Colophon | pin, thread driven from --sc-p | The close holds while the thread ties the names |

Signature move: the kalava thread. Untie it to open; it carries the days in chapter II, knotting each one as it reaches the guest; it ties the names in the colophon.

## Round 2 (scroll-craft pass)
- Hero depth: the opening is now four planes. Far: scattered petals on silk. Mid: the tied card, with the thread anchored to it (it is tied around the card, so it never moves separately). Near: large blurred petals at the edges, occluding the card corners. Each moves at its own rate with tilt, the pointer, and a slow idle drift; static under reduced motion.
- Audio no longer starts on untie (hard rule). Guests turn it on with the music button.
- Harness (shoot.mjs) on phone 390x844, desktop 1440x900 and reduced motion: no dead scroll, no console errors. Contact sheets read by eye.
- Found and fixed: day tags stayed untied when the rail coasted to a stop after the last scroll event (now watched every frame while the act is on screen); the colophon knot landed on a letter (now placed in the measured gap between the names); under reduced motion the rail became a sideways strip that was easy to miss (now stacked).
- Feel check, cold: title warm, I calm, II festive and playful (largest change, most scroll room), III certain, IV involved, colophon tender and settled. Matches the intended curve.
- Not verified: a real iPhone or Android device; web fonts (blocked in the test machine).

## Round 3: interviewed brief (supersedes the self-authored parts above)
Asked Malay directly. Not premium: flat colour backgrounds, the opening, template feel, celebrations and reply, scroll craft overall. World: cinematic photography. Reference: Vuristudio (lowercase, handcrafted, "a beautiful beginning"). Assets: AI generation (Vercel AI Gateway refused the connection with 401, so Canva AI per his choice).
- Grammar: chaptered, but every chapter now lands on a photographic ground instead of flat colour (the interview overrides the title-page-without-media rule).
- Hero: pinned, three planes. Back: the design's own generated scene (haveli courtyard, rose pavilion, temple mandapam, misty garden), slow zoom and parallax. Mid: names at 1x over a scrim. Front: large blurred petals at a faster rate. Two beats: names, then the invitation line and date.
- Opening: the tied printed card sits inside the same photograph, so untying it lands in the scene.
- Celebrations: the scene softened behind the rail; each tag carries its event photograph.
- Day and place: over the venue photograph. Reply: over the design's scene. Colophon: photograph of the couple's hands tied with the kalava above the tied names.
- Lowercase chapter titles, per the reference.
