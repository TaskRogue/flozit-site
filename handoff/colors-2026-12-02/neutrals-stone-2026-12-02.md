# Neutrals: warm stone (Chris, 2026-12-02)

Chris picked warm stone for the page, surfaces, lines and text, in light and dark, on every device and for builders and homeowners alike, so copper, the gold Waiting badges and the background read as one family. Chosen from `explorations/neutrals-2026-12-02/` over keeping the cool blue-grey and over a soft neutral grey. Copper and the status colors are unchanged (see accent-copper-2026-12-02.md).

## Values

| Token | Old (cool blue-grey) | New (warm stone) |
|---|---|---|
| Light --page | #edf2fa | #f3f1ed |
| Light --surface | #ffffff | #ffffff (unchanged) |
| Light --surface-2 | #e4ebf7 | #ebe7e1 |
| Light --rail | #e6edf9 | #eeebe6 |
| Light --line | #cfdaec | #ddd7ce |
| Light --line-soft | #dde5f2 | #e7e2da |
| Light --ink | #0f1f3d | #1c1a17 |
| Light --ink-2 | #3f5173 | #4a453e |
| Light --ink-3 | #566787 | #6a6359 |
| Dark --page | #0f141b | #141210 |
| Dark --surface | #171d26 | #1c1a17 |
| Dark --surface-2 | #1f2733 | #25221e |
| Dark --rail | #131922 | #171513 |
| Dark --line | #2a3340 | #34302a |
| Dark --line-soft | #222a35 | #2a2723 |
| Dark --ink | #eef2f7 | #f4f1ec |
| Dark --ink-2 | #b4bdc9 | #c4bdb2 |
| Dark --ink-3 | #8b96a5 | #9a9286 |

## Contrast (all pass WCAG AA)

Light: copper on page 4.97, copper on surface-2 4.55, ink-3 on page 5.26, ink-3 on surface-2 4.81, ink-3 on rail 4.99, ink-2 on surface-2 7.71, warning on page 5.66, error on page 6.88, green on page 5.09, accent ink on accent tint 7.05.
Dark: ink-3 on page 6.08, ink-3 on surface-2 5.15, copper on page 9.04, copper on surface-2 7.66, error 8.35, warning 10.94 and green 8.91 on surface.

## What changed in the design files

The same exact-value swap in every design HTML and CSS file under `docs/design/` except the explorations (50 files on the laptop): the shared styles, the components page, the website mockup, emails and the PDF. Redrawn: Home (83), job (86), Needs You (24), homeowner home (25), sign-in (94), website mockup (58), welcome email (41), components page, motion page, and every state of 171, 175 and 184. Other screens pick the colors up from the shared styles and update their PNGs when next drawn.

## For Claude Code and the website session

Swap the same values in `flozit/web/static/tokens.css`, the email and PDF templates, and the flozit.com styles, alongside the copper change. Keep token names; change values only. Recheck contrast in light and dark.
