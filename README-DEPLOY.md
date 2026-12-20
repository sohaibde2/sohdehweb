# SOHDEH / DzTracking website v4.3 — deploy

Upload the contents of this ZIP to Netlify (or any static host) as the site root.

## Structure
- `/` + `/ar/` `/en/` `/fr/` — SOHDEH developer homepage, static in Arabic (RTL) / English / French.
  Root `/` serves the Arabic homepage, canonical to `/ar/`.
- `/dztracking/` + `/dztracking/ar|en|fr/` — DzTracking app landing pages (static, language in the HTML).
- `/dztracking/{ar,en,fr}/guides/` — how-to guides for every feature in 3 languages.
- Legacy SEO pages under `/dztracking/*.html`, privacy pages, `bridge.html` preserved.
- Same app bar on every page: exactly three inline groups in one row — logo,
  language switcher + theme toggle, Explore/Download CTA (no wrap; social icons
  are in the footer). Language switcher links to the same page in the
  chosen language (e.g. /dztracking/en/guides/price-alerts/ → /dztracking/ar/guides/price-alerts/).

## Download links
Every download button has class `js-download-link` with a Google Play fallback href.
`assets/app.js` (tiny, deferred) fetches https://api.sohdeh.app/downloadLink and, when
`data.succes` is true, updates all download buttons to `data.link`. Telegram buttons
use the `/go` proxy with utm/fbclid passthrough.

## v4.3 fixes
- App bar: three inline groups (logo + AR/EN/FR & theme + Explore/Download), no
  flex-wrap, compact on mobile (short CTA label on small screens).
- Arabic guides label is «شروحات» (URLs unchanged).
- Dark mode works on /dztracking landings, guides and legacy pages (theme
  variables; choice persists across root and app pages).

## SEO / speed
Static HTML per language (no JS translation), hreflang ar-DZ/en/fr-DZ, geo meta,
JSON-LD (Organization/WebSite/SoftwareApplication/HowTo/FAQ/Breadcrumb), complete
sitemap with alternates, one minified CSS file, one tiny deferred JS file,
WebP screenshots with JPG fallback, lazy loading, hero preload, cache headers in netlify.toml.


v4.3: fixed Arabic RTL guide step numbers overlapping step titles (logical padding-inline-start).


v4.4: brand shown only as DzTracking everywhere, including related-guide cards in the Arabic guides (three cards in v4.3 still showed the old wording). Includes the v4.2 Arabic step-number RTL fix.
