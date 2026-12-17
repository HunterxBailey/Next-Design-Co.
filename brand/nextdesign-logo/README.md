# Next Design Company — Logo

An **N** and a **D** built as one shape: the N's right stem bends into the curve of a D,
the diagonal carries a Signal→Pulse gradient, and a small square (the "next pixel")
sits one step ahead.

| File | Use |
|---|---|
| `logo-horizontal.svg` / `-dark.svg` | Main logo: website header, email signature, decks |
| `logo-stacked.svg` / `-dark.svg` | Square spaces: social posts, merch, signage |
| `icon.svg` / `icon-dark.svg` | Profile pictures, app icon, favicon |
| `instagram-profile-dark.svg` / `-light.svg` | Instagram profile picture: square, symbol sized to fit the circle crop. PNGs at 1080 and 320 px in `png/` |
| `mark.svg` | Symbol only, on a transparent background |
| `png/` | High-res PNG exports of each file above |
| `brand-sheet.html` | One-page brand overview (`brand-sheet-preview.png`) |

**Colours:** Ink `#0D0D12` · Paper `#F5F2EB` · Signal `#FF4D2E` · Pulse `#FF2E7E`
**Type:** Syne ExtraBold (wordmark, headlines) · Space Grotesk SemiBold (supporting text)

All text in the SVGs is converted to outlines, so the files render the same everywhere without the fonts installed.
`source/generate.py` rebuilds the SVGs; it needs `fonttools` and the two Google Fonts TTFs.
