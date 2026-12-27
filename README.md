# MANAWA — HTML5 PWA starter

This is a phone-first HTML, CSS and JavaScript Progressive Web App. It does not use React, a bundler, paid APIs, accounts or a backend.

## Run locally
For a quick preview, open `index.html`. Some browser features (especially service workers and PWA installation) require HTTPS or localhost. To test locally, run a static server from this folder, e.g. `python -m http.server 8000`, then visit `http://localhost:8000`.

## Publish free with GitHub Pages
1. Create a GitHub repository named `manawa`.
2. Upload the contents of this folder (not the containing folder itself).
3. In repository Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`.
4. Wait for GitHub Pages to publish the HTTPS site.
5. On iPhone, open the HTTPS URL in Safari → Share → Add to Home Screen.
6. On Android, open the HTTPS URL in Chrome → menu → Install app / Add to Home screen.

## Included in this first build
- Today screen, daily affirmation and locally calculated moon phase.
- Feeling and duration selection.
- Practice generator using a small curated starter sequence set.
- Timed practice player, next/back/skip, completion history and optional browser speech.
- Searchable pose library, pose detail, favourites and permanent exclusions.
- Local settings and JSON export/import.
- PWA manifest, icon and service-worker offline cache.

## Important build status
This is a working foundation, not the complete MANAWA product specified in `MANAWA_SPEC.md`. The current content set has **16 pose records and 10 curated sequences**, not 150 poses and 50 sequences. The included pose drawings are simple original SVG line sketches and have not yet had the full anatomical illustration QA required by the specification. Maramataka content is intentionally not included because it needs an appropriately sourced and regionally contextualised source. Moon phase is calculated locally and is approximate.

## Next milestones
1. Expand and medically/safety-review the pose content to 150 complete records.
2. Create and inspect 150 individual instructional-quality illustrations.
3. Expand the sequence library to 50 coherent, fully timed practices.
4. Improve per-pose timing, transitions, Savasana and duration-fit logic.
5. Add custom sequence editing and stronger substitution logic.
6. Run phone-size, accessibility, offline and end-to-end QA on actual iOS and Android devices.


## Expanded yoga library

This build contains 150 pose records, 50 curated practice sequences, and 150 separate SVG line-art files. The drawings are original starter illustrations and still require pose-by-pose anatomical review before being treated as authoritative yoga instruction. The offline cache includes the full illustration library.


## MANAWA illustration refinement

The 150 pose assets now use a consistent editorial botanical line-art treatment: warm paper ground, fine charcoal figure lines, restrained sage botanical accents, and subtle clay details. Each pose record includes a pose-family tag, accessibleVariation text, and an explicit illustration-review status. The drawings are individually composed by pose family and name cues, but they are still draft visual assets: a qualified yoga teacher should verify each depiction and its alignment before the illustrations are presented as authoritative instruction.


See `QUALITY_PASS.md` for the current content audit, timing improvements, and remaining expert-review requirements.
