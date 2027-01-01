# Architecture
- Static PWA (HTML, CSS, JavaScript modules) on GitHub Pages; no server, database or keys.
- `scripts/fetch.py`, run weekly by GitHub Actions, writes `data/auto/series.json` (product, country, market, type, unit, currency, source, link, dated history). Publication date is the history date; retrieval time is file-level.
- Browser: `market.js` shows and compares series; `frankfurter.js` converts currency; `sw.js` caches for offline use.
- Favorites, settings and CSV imports stay in the browser.

## iPhone and Android
Safari: Share > Add to Home Screen. Android: Chrome menu > Install app, or the APK workflow (debug build; a release needs your own signing key). The APK holds the data as of its build and does not update until rebuilt.
