# MANAWA — personal yoga PWA

MANAWA is a phone-first static Progressive Web App built with HTML, CSS and JavaScript. It has no build step, backend, subscription, login, or paid API requirement.

## Publish it

**Start here:** open [`DEPLOY_TO_GITHUB_PAGES.md`](DEPLOY_TO_GITHUB_PAGES.md). It walks through extracting this ZIP, uploading the website files to GitHub, enabling free GitHub Pages hosting, and adding MANAWA to an iPhone or Android home screen.

The website files (`index.html`, `app.js`, `styles.css`, `manifest.json`, `service-worker.js`, and the `data`, `icons`, and `poses` folders) must all sit together at the root of the published repository. Do not upload the outer ZIP as a single file.

## Preview locally

For a quick preview, open `index.html`. For service-worker and install testing, serve the folder over localhost, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Included

- Today screen, daily affirmation and approximate locally calculated moon phase.
- Feeling and duration selection.
- 150 pose records and 50 curated practice sequences.
- 150 individual SVG pose illustration assets.
- Pose library, search, pose details, favourites and permanent exclusions.
- Practice player with per-pose timing, pause/resume, next/back/skip and completion history.
- Optional browser speech guidance.
- Local settings, history and JSON export/import.
- PWA manifest and service-worker offline cache.

## Data and privacy

The app stores preferences, favourites, exclusions and practice history in browser storage on the device. It does not sync data between devices. Use Settings → Export to create a backup. Clearing browser/site data may remove the local data.

## Content and quality status

See [`QUALITY_PASS.md`](QUALITY_PASS.md) for the automated audit and changes. The pose drawings are draft procedural SVG illustrations, not 150 individually hand-drawn or anatomically certified instructional images. Pose instructions, illustrations, accessibility variations and sequence transitions still require review by a qualified yoga teacher. Automated validation does not certify safe alignment or personal suitability.

The moon phase is approximate. Regionally appropriate Maramataka guidance has not been implemented.
