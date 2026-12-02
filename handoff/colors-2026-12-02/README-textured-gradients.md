# Exploration: textured gradients and accent swaps (2026-12-02)

Exploration only. Nothing here changes the approved screens, tokens, website or app. Chris has not approved any of it.

## The three palettes

No palette images were attached, so these are Claude's reading of the three names, each as a dark-to-light gradient:

- Tottori dunes: night navy #101b33, dusk blue #1c2f52 and #45597a, sand #b79b74 to #e6d3b0. Grain texture.
- Cedar smoke: charcoal green #1c201c and #2e322b, cedar brown #4f4438, smoke #8b8378 to #c9c4ba. Halftone dots.
- Autumn ridge: plum brown #241418, rust #4a1f1c and #83381c, copper #b8662d, ochre #e3a75c. Grain texture.

Textures are CSS only: grain is an SVG noise tile blended soft-light; halftone is a 7px dot grid. Section backgrounds use the light end of each palette.

## Files

- web-*.html: flozit.com hero and the What chasing costs you section, with the site's current words.
- banner-*.html: LinkedIn banner, 1584 x 396.
- email-*.html: email header, 600 x 200.
- app-home-*.html, app-job-*.html: approved Home (83) and job overview (86), with only --accent, --accent-ink and --accent-tint swapped. No textures in the app.
- png/: every render, and the side-by-side boards (board-1 to board-7).

## Contrast

Every text block on a gradient was measured against the worst background pixel behind it (2nd percentile, so a stray grain speck doesn't count). All pass AA: 4.5 for body text, 3 for large text.

- web-tottori--1280.png: pass, lowest 'Each home gets one page with y' 8.29 (needs 4.5)
- web-tottori--375.png: pass, lowest 'Free during the beta.' 6.02 (needs 4.5)
- banner-tottori--1584.png: pass, lowest 'flozit.com · Free during the b' 11.94 (needs 4.5)
- email-tottori--600.png: pass, lowest 'For custom home builders' 10.21 (needs 4.5)
- web-cedar--1280.png: pass, lowest 'Each home gets one page with y' 6.06 (needs 4.5)
- web-cedar--375.png: pass, lowest 'Free during the beta.' 4.76 (needs 4.5)
- banner-cedar--1584.png: pass, lowest 'flozit.com · Free during the b' 7.55 (needs 4.5)
- email-cedar--600.png: pass, lowest 'For custom home builders' 6.74 (needs 4.5)
- web-autumn--1280.png: pass, lowest 'Each home gets one page with y' 8.45 (needs 4.5)
- web-autumn--375.png: pass, lowest 'Free during the beta.' 6.27 (needs 4.5)
- banner-autumn--1584.png: pass, lowest 'flozit.com · Free during the b' 12.35 (needs 4.5)
- email-autumn--600.png: pass, lowest 'For custom home builders' 10.22 (needs 4.5)

Accent options against white text on buttons and as link color on the page background:

| Option | Accent | White on accent | Accent on page | Accent ink on tint |
|---|---|---|---|---|
| Current blue | #2457c5 | 6.47 | 5.76 | 7.90 |
| Tottori navy | #1e3a66 | 11.34 | 10.09 | 11.67 |
| Autumn ridge copper | #a4501d | 5.61 | 4.99 | 7.05 |
