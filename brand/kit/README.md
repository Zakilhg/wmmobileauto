# Within Minutes: logo kit

**The idea:** a location pin whose head is a gauge. *We come to you, and we're quick about it.*

The visual one-page guide is in `guidelines.png` (source: `guidelines.html`). The client presentation with mockups is in `presentation/` (`presentation.html`, plus slides as PNGs).

## Files

| Folder | What's inside | Use it for |
|---|---|---|
| `svg/` | Master vector files, with the wordmark already outlined (no fonts needed) | Printers, sign shops, embroidery, anything that scales |
| `png/` | Transparent PNG copies, 1200 px on the long side | Documents, slides, social media |
| `web/` | `favicon.ico`, `favicon.svg`, PNG icons (16–512), maskable icon, `site.webmanifest` | Websites and apps |

### Versions

| Version | Files | When to use it |
|---|---|---|
| Horizontal (primary) | `horizontal-{color,reversed,black,white}` | The default: headers, letterheads, invoices |
| Stacked | `stacked-{color,reversed,black,white}` | Square or tall spaces: van doors, shirts, signs |
| Symbol | `symbol-{color,black,white}` | Icons, avatars, stickers, watermarks |
| Symbol, small cut | `symbol-small`, `symbol-small-black` | Anything under 32 px (thicker ring, bigger needle) |
| Wordmark | `wordmark-{color,reversed,black,white}` | When the symbol already appears nearby |
| App icon | `app-icon` (slate tile), `app-icon-red` (red tile) | App stores, home screens, social avatars |

Colourways: **color** = red mark and slate name, for light backgrounds. **reversed** = red mark and white name, for slate or dark backgrounds. **white** = all white, for red backgrounds or photos (its ring is drawn slightly thinner, because white on dark looks heavier). **black** = one colour, for fax, stamps and engraving.

## Clear space and minimum size

- **Clear space:** keep 1 X empty on every side, where X is the thickness of the gauge ring (about 15 % of the symbol's height).
- **Minimum size:** horizontal 140 px / 35 mm wide · stacked 80 px / 20 mm wide · symbol 16 px / 6 mm tall (use the small cut below 32 px).

## Colour

| Name | HEX | RGB | CMYK | Pantone (nearest*) |
|---|---|---|---|---|
| Action Red | `#DC2626` | 220 38 38 | 0 83 83 14 | 485 C |
| Slate | `#0F172A` | 15 23 42 | 64 45 0 84 | 5395 C |
| Slate Raised | `#1E293B` | 30 41 59 | — | — |
| Steel | `#475569` | 71 85 105 | — | — |
| Paper | `#F8FAFC` | 248 250 252 | — | — |

\* The CMYK values are straight conversions and the Pantone values are the closest matches. Proof them against a printed swatch book before a print run.

**Approved backgrounds:** full colour on white or paper · reversed on slate · all white on red · black on white.

## Type

**Barlow Condensed** 600–800 (headings, wordmark) and **Barlow** 400–700 (body text). Both are under the SIL Open Font License, free on Google Fonts, and fine for logo use.

## Don't

Stretch, recolour, rotate, add shadows or outlines, put it on low-contrast or busy backgrounds, retype the wordmark, or rearrange the lockup.

## Rebuilding

```bash
pip install fonttools brotli uharfbuzz
python brand/source/build_kit.py   # regenerates svg/ from the geometry
npm run brand                      # regenerates png/ and the website icons
```

The mark geometry lives in `brand/source/build_kit.py` and is mirrored in `lib/brand.ts` (the site's live SVG logo). Change both together.

**Trademark:** this mark has not been checked for clearance. Do a professional trademark search before printing vans or signs.
