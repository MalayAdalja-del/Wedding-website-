# Kankotri Studio: handoff (continue in a new chat)

Owner: Malay (Ahmedabad). Business: premium Indian wedding invitations (animated invitation sites + printed kankotri). Orders on WhatsApp 7567551119.
Live: https://kankotri-studio-nine.vercel.app  ·  Repo: MalayAdalja-del/Wedding-website-, branch `studio` (site in `site/`, API in `api/`).

## Standing rules
- Creativity bar: every template needs immersive 3D/cinematic work (like the 3D baraat), not layout-only pages.
- Don't copy other people's sites, artwork or code (zareqia.com, jaywedsgudiya.vercel.app); learn the level, make our own.
- No subagents (token cost). Work one task at a time. Keep usage lean: few screenshots, batch Canva work.
- Commit as: git -c user.name="Kankotri Studio" -c user.email="studio@users.noreply.github.com"
- Deploy: Vercel MCP create_deployment, teamId team_CtcSAAal4MXUcgr4B7JGuaA1, requestBody {name/project:"kankotri-studio", target:"production", gitSource:{type:"github",org:"MalayAdalja-del",repo:"Wedding-website-",ref:"studio",sha:<commit>}}; check list_deployment_events for "Deployment completed".
- Images: Canva AI (cools down often). Pipeline: generate-image -> remove-background (for dolls) -> scratch design DAHdlr8KHe4: add_page + insert_fill + commit -> export png (transparent_background for cut-outs) -> save the preview into site/cards/... and add a line `<dest> <export url>` to urls.txt (build script fetch.sh downloads full size).
- No prices on the home page. No autoplay audio. Real couple photos need consent.

## Built and live
- 10 invitation designs at /kk/?d=<key> (maroon, maharaja, pichwai, vrindavan, south, goa, minimal, pinkgold, kagaz, vintage); kits in site/kk/kits/<key>.js/.css (contract: site/kk/kits/CONTRACT.md).
- 3D baraat world: site/world/ (three.js in site/vendor/three). All procession members are doll sprites (cards/world/elephant.png, horse.png, guests.png, guests2.png, cards/kagaz/dolls.png), dolls couple on the palace stage, fireworks, camera views. Linked from the home page highlight (#baraat-3d) and every design.
- Kagaz Mahal: 4-scene papercraft camera journey, loader, countdown, film, map, scratch blessing, 3D shrine with doll couple (site/kk/kits/shrine3d.js), gate dive into the 3D world.
- 3D showpiece hook for any design: C3D map in site/kk/index.html (before story render). Goa done: site/kk/kits/beach3d.js; South done: south3d.js. Note: custom ShaderMaterials with transparency failed silently in testing, so prefer canvas-texture tricks (mount(host, section, opt); uses cutout() from shrine3d.js).
- Guest inbox (api/rsvp.js + site/inbox/, Vercel Blob), SEO design pages (site/designs/), sitemap.

## 14 Dec: Malay's direction (from his screen recording of the reference site)
- 3D world reworked to one consistent 3D style: no photo-doll sprites (dollSprite() is now a stub), high drone camera, carpet with white kerbs and gold diamonds, white lamp pillars, white gateway arches with marigold strands, rangoli circles, swans, bride on the stage, title card / hint bubbles / Follow pill / arrival banner. Rail and camera bar removed.
- Flow: home 3D section now says "Open the kankotri" -> /kk/?d=kagaz (book opens, story, RSVP, gate -> world); "Skip to the 3D baraat" kept as a small link. New preview cards/world/prev-wide.jpg rendered from the new world.
- Home opener: #kop overlay at the top of site/index.html, a gatefold kankotri (maroon flaps, gold K·S seal, inside = cards/designs/maroon/01.jpg). Once per session (sessionStorage 'kop'); ?noop skips it.
- Malay OK'd the world + flow (14 Dec). Vrindavan showpiece done; next pichwai.

- Kagaz scroll film (14 Dec): NOW the Gemini clip Malay made (20 s, 16:9): phones: Malay's second Gemini clip (10 s, 16:9; its first frames are a sharp portrait panel at x 341-937 with blurred sides), first 9.8 s, FULL 1280x720 frames at 15 fps in site/cards/kagaz/flight/ (count.json full:1); the player opens on the panel across the phone width on cream (#e1d5c1) and keeps that size for the whole flight (no zoom: 720p would blur), name card stays; finale (p .86-.97) dissolves into the full-res cards/kagaz/couple.jpg zooming to full screen, caption 4; wide screens (aspect > 1.05): full 20 s at 1280x720, 8 fps = 160 frames in site/cards/kagaz/flightw/; both COMMITTED; player draws one frame at a time (no blending) (no flight.mp4 in urls.txt any more, so the build leaves them alone). Earlier Canva videos VAHdrknacl8 / VAHdrejNkOk are spare. Name card shows only for the first 28% of the scroll. tools/frames.sh (run from fetch.sh) cuts it into site/cards/kagaz/flight/NNN.jpg + count.json at build (ffmpeg-static via npm); kagaz.js draws frames on a canvas with smoothed scroll, stills are the fallback. Canva media downloads are blocked in the sandbox, so frames only exist on Vercel.

## To do (in order)
1. DONE (14 Dec): Kagaz couple close-up (cards/kagaz/couple.jpg, Canva page 24 of DAHdlr8KHe4) is the 5th journey stop; hero span 6, also in the film reel.
2. 3D showpieces via the C3D hook (one module each, same quality as beach3d.js):
   DONE south (site/kk/kits/south3d.js: lamp path, self-drawing kolam, 7-tier gopuram, gateway, mandapam + vimana, petals); DONE vrindavan (vrindavan3d.js: footbridge over the Yamuna, flowering kunj tunnel, kadamba clearing, jhula, peacock fanning on the beam, couples/north.png); pichwai = haveli lotus pond with cows;
   pinkgold = mirror-work palace hall; maharaja = jewel box opening; maroon = palace courtyard with fireworks;
   vintage = gramophone and postal letters; minimal = floating paper lanterns.
3. Builder ("make it yourself" on home page): add fields for film link, blessing text, dress codes per event, couple photos.
4. Pending older items: QR codes for printed cards, more event types (engagement, anniversary, baby shower...), Hindi/Gujarati language switch, Royal Maharaja printed card set.
5. Waiting on Malay: live test of a guest-inbox reply; choose studio name (Kalava Studio, Mauli & Co., Gathbandhan Studio, Doro).

## Testing
Serve: cd site && python3 -m http.server 8765. Playwright scripts in tools/ (chrome at /usr/bin/google-chrome; 3D needs args --use-angle=swiftshader --enable-unsafe-swiftshader). tools/c3.mjs <key> films a design's 3D showpiece.
