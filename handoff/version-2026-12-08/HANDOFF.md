# Version stamp on flozit.com, 2026-12-08

Chris, 2026-12-08: the site carries its version so anyone can confirm which copy is live, with nothing visible to visitors.

1. Every page's `<head>` gets one meta tag:
   `<meta name="flozit-version" content="2026-12-08 abc1234">`
   (the site's release date in New York time, then the short commit of the site).
2. A plain text file at `/version.txt` with the same line, for example:
   `2026-12-08 abc1234`
3. Nothing on the page shows it: no footer text, no visible element.
4. It is the site's own version, not the app's. The app has its own `/version` at app.flozit.com (builder/version-stamp in the app repo).

Keeping it current: set both on each release commit of site/rebuild. If the website session prefers, a small GitHub Action on pushes to main can write them from the commit; that is its choice. The two must always match; a check that every page's meta tag equals /version.txt is welcome.
