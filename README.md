# Biblical Life — Rise Up Ministries
Version 1.0. No build step or dependencies.

## Run locally
Extract the ZIP. Open index.html for basic browsing, or run `python -m http.server 8000` in this folder and visit http://localhost:8000 for PWA testing. Keep all files together.

## Publish free with GitHub Pages
Create a public GitHub repository, upload the contents of this folder to its root, commit, then go to Settings > Pages > Deploy from a branch > main / (root) > Save. Open the URL shown by GitHub once deployment completes. Alternatively upload the folder to any HTTPS static host. Hosting terms can change.

## Install
Android Chrome: open the published HTTPS URL, use Install app or browser menu > Add to Home screen. iPhone Safari: Share > Add to Home Screen. Desktop Chrome/Edge: use the install option if available. Browser support varies.

## Offline and privacy
After a successful first online visit and service worker installation, the app shell and all local study content work offline. External NLT links require internet. Favorites, daily checks and journal use localStorage; no account, sync or encryption. Export journal backups; clearing browser data can erase records. Do not publish exported journals. 

## Maintain
Edit data.js (category|title|references separated by semicolon-space|response|application). Keep row order stable because IDs are row indexes. Add new rows at the end. Detailed contextual notes are in app.js (deep object); other entries have guided study prompts. Update CACHE version in sw.js after edits. NLT text is linked, not bundled. Review interpretations and references before public ministry release. No AI backend or native app store package included.

## Verification
JavaScript syntax and data structure checked; real-device installation and browser interaction still require testing after deployment.
