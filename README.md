# PDL Market 360
Static PWA. Run locally: `python3 -m http.server`. Test: `node --test`.

## Deploy
Uploading the ZIP itself does nothing: extract it, and put the *contents* of `PDL_MARKET_360_FINAL/` in the repository root. Try it in a new branch or test repository first; do not delete existing files until the new site works.

1. Back up the current site in a branch such as `backup-old`.
2. Upload these files to `main`, including the hidden `.github` folder.
3. Settings > Pages > Source: **GitHub Actions**.
4. Actions > "Fetch data and deploy" > Run workflow. Check its log: each source reports its series count or error. It then runs weekly.

## APK
Actions > "Build debug APK" > Run workflow, then download the artifact. It is unsigned for stores (debug build).

## iPhone
Open the site in Safari > Share > Add to Home Screen.

## Data and keys
Kalimati is off by default: confirm the Board permits automated reading, then add repository variable `KALIMATI_ENABLED` = `true` (Settings > Secrets and variables > Actions > Variables). AMPIS also has an official mobile app, "AMPIS Nepal". No API keys. WFP data: HDX, CC BY-IGO. World Bank Pink Sheet: credit the World Bank. Add countries in `scripts/fetch.py`.
AMPIS: no public API was found in one web search; use the link on the Data page and check permission before automating.

## Extend
- Product: add to `data/products.json`. Country: `data/countries.json`.
- Language: add `locales/xx.json`, add the code to `data/languages.json` and `sw.js`.
- Provider: add `providers/name.js` that returns records with the fields in `js/core.js`, call it from `js/app.js`, update `registry.js`. Check the source's terms first.
- After changes, raise the cache name in `sw.js`.
