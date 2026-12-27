# Put MANAWA on your phone — deployment instructions

This guide publishes the included MANAWA website using **GitHub Pages**. GitHub Pages provides an HTTPS address, which is required for the installable/offline PWA features. The app is static HTML, CSS and JavaScript; there is no server to configure and no paid API or account system inside the app.

## What you need

- A GitHub account. Create one at https://github.com if you do not already have one.
- This ZIP file, downloaded and extracted on a computer.
- Your phone, for the final install step.

## Part 1 — Extract the ZIP

1. Download the MANAWA ZIP to your computer.
2. Right-click the ZIP and choose **Extract All** (Windows) or double-click it (Mac).
3. Open the extracted folders until you can see `index.html`, `app.js`, `styles.css`, `manifest.json`, `service-worker.js`, and the `data`, `icons`, and `poses` folders together.
4. These items are the website. You will upload the **contents of the MANAWA folder**, not the outer ZIP and not an extra folder wrapped around the website.

## Part 2 — Create a GitHub repository

1. Sign in at https://github.com.
2. Select the **+** button near the top-right, then **New repository**.
3. For Repository name, enter `manawa` (or another name you prefer).
4. Choose **Public** for the simplest free GitHub Pages setup.
5. You can leave the other options at their defaults. Select **Create repository**.

## Part 3 — Upload the website files

1. On the new, empty repository page, select **uploading an existing file**. If you do not see that link, use **Add file → Upload files**.
2. Open the extracted `MANAWA` folder on your computer.
3. Select everything *inside* that folder: `index.html`, the JavaScript and CSS files, the manifest, service worker, and the `data`, `icons`, and `poses` folders. Drag those into the GitHub upload area. Keep the folder structure intact.
4. Wait for the upload to finish. At the bottom, enter a short message such as `Upload MANAWA app`.
5. Select **Commit changes**.

Important: when you open the repository's main page, `index.html` should be visible at the top level alongside `app.js` and `styles.css`. If you only see another folder named `MANAWA`, the files were uploaded one level too deep. Move/upload the contents so `index.html` is at the repository root.

## Part 4 — Turn on GitHub Pages

1. In the repository, open **Settings**.
2. In the left sidebar, open **Pages** (under **Code and automation**).
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set **Branch** to `main` and the folder to `/(root)`.
5. Select **Save**.
6. Wait a few minutes. Refresh the Pages settings screen. GitHub should show a message that the site is live and provide its web address.

The address will usually look like:

`https://YOUR-GITHUB-USERNAME.github.io/manawa/`

Use the exact address shown by GitHub. The first publication can take several minutes.

## Part 5 — Open MANAWA on your phone

### iPhone

1. Open the published GitHub Pages address in **Safari** (not an in-app browser).
2. Tap the **Share** icon.
3. Scroll and choose **Add to Home Screen**.
4. Check the name is MANAWA, then tap **Add**.
5. Open MANAWA from the new home-screen icon.

### Android

1. Open the published address in **Chrome**.
2. Open the three-dot menu.
3. Choose **Install app** or **Add to Home screen** (the wording varies by device).
4. Confirm, then open MANAWA from the new icon.

## Part 6 — Check it is working

- Open the site and move between Today, Practice, Library, Saved and Settings.
- Open a pose and check that its illustration appears.
- Start a short practice and test pause, next and back.
- Save a pose, then check it appears under Saved.
- In Settings, use **Export** to make a backup of your local MANAWA data.
- After the first successful online visit, try opening the installed app with the phone temporarily in Airplane Mode. Previously cached app pages and assets should still open. Turn Airplane Mode off afterwards.

The first visit needs an internet connection so the app can load and cache its files. The browser may need a moment after the first visit to finish installing the offline cache.

## Updating MANAWA later

When you receive a newer MANAWA ZIP:

1. Extract it.
2. Open the same GitHub repository.
3. Upload the new files from inside the updated `MANAWA` folder, keeping all folders in place.
4. If GitHub asks whether to replace files, confirm the update. Commit the changes.
5. Wait for GitHub Pages to publish the new version.
6. Reopen MANAWA while online. If an older version remains, close the installed app completely and reopen it; service-worker updates can take a short time to activate.

Keep using the same repository and published URL so your home-screen icon does not need to be recreated. **Before replacing a version, export your MANAWA data from Settings.** App preferences, saved poses and history are stored locally in your browser on that device; they are not automatically synced between devices.

## Important notes and current limitations

- GitHub Pages hosts the app; it does not review or certify yoga content.
- The 150 pose illustrations are draft SVG line-art assets. They still need pose-by-pose anatomical review by a qualified yoga teacher before being treated as authoritative instructional drawings.
- Sequence structure and pose instructions also need qualified yoga review. Automated checks confirm data integrity, not safety or suitability for an individual.
- MANAWA currently stores personal settings and practice data on the device/browser. Clearing browser data can remove it; use Settings → Export regularly and keep the backup somewhere safe.
- Voice guidance depends on the speech voices supplied by the phone/browser and may sound different across devices.
- The moon phase is an approximate local calculation. Regionally appropriate Maramataka guidance has not been implemented.
- This is a personal prototype, not a medically validated exercise programme.

## Troubleshooting

**The GitHub Pages address shows a 404:** Check Settings → Pages is set to `main` and `/(root)`, confirm `index.html` is at the repository root, and allow a few more minutes for publishing.

**The page loads but looks unstyled or has no pose data:** The upload likely missed `styles.css`, `data/poses.js`, `data/sequences.js`, or the `poses` folder, or changed their folder structure. Upload the complete folder contents again.

**The home-screen install option is missing:** Open the HTTPS GitHub Pages address in Safari on iPhone or Chrome on Android. Do not use an embedded browser inside another app. On iPhone, use Share → Add to Home Screen.

**It does not work offline:** First open the published site while online and wait for it to finish loading. Confirm the browser allows site data/service workers. Then close and reopen the app. Offline support is provided by the service worker and is not available when opening `index.html` directly as a local file.

**An old version keeps appearing:** Open the site online, close the installed app fully, then reopen it. The service worker checks for updates; a short delay may be needed. If you make code changes, ensure the service-worker cache version is updated when necessary.

---

You do not need to buy a domain name. You can keep the free `github.io` address, and you can use the app from the phone's home screen once it is published.
