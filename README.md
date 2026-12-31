# PDL MARKET 360 — PWA package

This package is a static, installable web-app starter. It is designed for free static hosting (for example, GitHub Pages on a public repository), subject to the host's terms and limits.

## Publish with GitHub Pages
1. Create a **public** GitHub repository named `pdl-market-360`.
2. Upload the *contents* of this ZIP to the repository root (not the ZIP file itself). The root must contain `index.html`, `app.js`, `data.js`, `styles.css`, `manifest.webmanifest`, `sw.js`, `assets/`, and `.github/`.
3. Commit to the `main` branch.
4. In repository Settings → Pages, choose **GitHub Actions** as the build/deployment source.
5. Open Actions and wait for **Deploy PDL MARKET 360 PWA** to finish successfully.
6. The public URL will appear in the deployment summary. Open it in Chrome (Android) or Safari (iPhone), then use the browser's install/Add to Home Screen command.

The GitHub account owner must perform these steps and authorize the repository. Do not upload secrets or private data. GitHub Pages is available on GitHub Free for public repositories; check current terms and usage limits before public/commercial use.

## Data integrity
- `data.js` contains a dated AMPIS Nepal snapshot, not a live API connection. The date is stored in the data file and must remain visible.
- The refresh button opens the official AMPIS source for manual checking. It does not claim to refresh app data automatically.
- Only supported wholesale rows are included. Retail prices and unsupported commodities must remain "हाल डेटा प्राप्त छैन".
- AMPIS explains that most participating markets use the midpoint of minimum/maximum values, while Kalimati uses an arithmetic mean; those measures are not perfectly comparable. See https://ampis.gov.np/technical-note.
- Do not scrape AMPIS or imply automated synchronization unless the source provides a permitted stable interface and its terms allow the use.

## Local preview
Run `python3 -m http.server 8000` from this folder, then open `http://localhost:8000`.

## Current limitations
This is a PWA, not a compiled Android APK. No live relay/backend, retail feed, international feed, historic time-series store, push-alert service, or native Android/iOS binary is included. No paid APIs or services are used by this package.
