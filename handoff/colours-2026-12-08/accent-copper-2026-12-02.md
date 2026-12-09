# Accent: Autumn ridge copper (Chris, 2026-12-02)

Chris picked the Autumn ridge copper from the textured-gradient exploration (`explorations/textured-gradients-2026-12-02/`) as Flozit's accent for the app, homeowner emails and PDFs, and flozit.com. The status colors were retuned so copper, waiting and late stay easy to tell apart. The neutrals (page, surfaces, lines, text) moved to warm stone later the same day; see neutrals-stone-2026-12-02.md.

## What changed in the design files

Every design HTML and CSS file under `docs/design/` (not the explorations) had these exact values swapped: `screens/_shared/redesign.css`, `screens/18-hand-check-redesign/redesign.css`, `components/components.css`, the website mockup palette, and the emails and PDF that carry inline colors (50 files).

| Token | Old | New | Checked |
|---|---|---|---|
| Light --accent | #2457c5 | #a4501d | white on it 5.61; on page 4.99; on surface-2 4.68 |
| Light --accent-ink | #1b3f8f | #7c3a12 | on tint 7.05 |
| Light --accent-tint | #dde8fb | #f7e7db | ink-3 on it 4.72 |
| Light note line | #b9ccf0 | #ecc6a6 | border only |
| Light overlay accent | #9ec1ff | #f0a36b | on the dark overlay |
| Light --warn | #a94c07 | #7a5a00 (gold) | on warn-tint 5.65; on white 6.38 |
| Light --warn-tint | #fdf1dc | #fbf1cf | |
| Light --err | #b42318 | #a3123a (crimson) | on white 7.76; on err-tint 6.59 |
| Light --err-tint | #fde8e6 | #fde7ec | |
| Light error line | #f3b8b2 | #f2b5c4 | border only |
| Light --late | #c0392b | #b0163f | on white 6.92 |
| Dark --accent | #8ab4ff | #f0a36b | on page 8.94; on surface 8.19 |
| Dark --accent-ink | #c6d8ff | #ffd0ad | on tint 10.49 |
| Dark --accent-tint | #1b2a46 | #3a2214 | |
| Dark --accent-on, button text | #0b1220 | #1d0f06 | on accent 9.04 |
| Dark note line | #2e4470 | #5a3520 | border only |
| Dark --warn | #f2bb5f | #f2c94c | on surface 10.67 |
| Dark --err | #f0a08f | #f49ab0 | on surface 8.14; on err-tint 7.46 |
| Dark --err-tint | #3a1d19 | #3a1a24 | |
| Dark error line | #5a2a24 | #5c2433 | border only |
| Dark --late | #d4584a | #e0567a | |

Hues now sit apart: copper 23 degrees, waiting gold 44, late and error crimson 343. Scheduled stays blue (#8db0e6), done stays grey, in progress stays green.

## Redrawn

Home (83), job overview (86), Needs You (24), homeowner home (25), sign-in (94), the website mockup (58), the builder welcome email (41), the components page, and every state of Approve a pick (171), the homeowner change order (175) and the WIP report (184). Other screens pick up the new tokens from the shared CSS and update their PNGs when they're next drawn.

## For Claude Code (app)

Swap the same values in `flozit/web/static/tokens.css` and any inline email or PDF colors in the templates, then run the contrast checks. Nothing in the app code was changed by this design pass.

## For the website session

flozit.com buttons and links take the light accent #a4501d (text #ffffff on it), hover #7c3a12. The hero can use the Autumn ridge textured gradient from `explorations/textured-gradients-2026-12-02/web-autumn.html`; its text contrast is measured in that folder's README.
