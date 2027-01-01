# Test report, 31 December 2026
## Passed
- 3 Node tests and 4 Python parser/merge tests (synthetic fixtures, not market data); JavaScript syntax.
- Headless Chromium, 375 px, temporary TEST records (removed from the package): history chart, "not comparable" warning, favorites filter, prefilled market search, category filter, message when the exchange rate cannot be loaded; no page errors.
- World Bank page read on 31 Dec 2026: the monthly workbook link matches what the fetcher looks for.
- Added this version (headless Chromium): 10 real World Bank prices on the home page, chart, dark theme kept after reload, English switch, offline reload of the market screen, no sideways scroll, seed data check.
## Not tested
Live downloads by the fetcher (WFP, World Bank workbook contents, Kalimati), successful currency conversion, GitHub Actions, APK build, PWA install, iPhone Safari, real Android, map from CDN.

## Sources
Automatic: WFP via HDX, World Bank Pink Sheet. Browser: Frankfurter. Optional, off: Kalimati. Not connected: AMPIS, FAOSTAT, FAO FPMA, UN Comtrade, USDA, IMF.

## Incomplete or limited
- Nepali mode: official country names, currency names, commodity, market and source names stay in English.
- No price alerts, product images, subcategories, dialing codes, search suggestions/history, theme switch, or About page.
- Electronics, construction and many other categories have no connected price source.
- Cross-country comparison requires matching source product names and units.
