# Avalanche Property Services — Snowblowing, Christmas Light & Junk Removal Ads

Winter ads for Avalanche Property Services (Auburn, ME · 207-713-1235), built from the business card's logo and colors.

## Ready to use (`output/`)
- `snowblowing-post-1080x1080.png` — Facebook / Instagram feed post
- `snowblowing-story-1080x1920.png` — Facebook / Instagram story or reel cover
- `snowblowing-flyer-8.5x11.png` / `.pdf` — printable flyer (300 dpi) with tear-off phone tabs
- `christmas-lights-post-1080x1080.png`, `christmas-lights-story-1080x1920.png`, `christmas-lights-flyer-8.5x11.png` / `.pdf` — the same three formats for Christmas light install & takedown
- `junk-removal-post-1080x1080.png`, `junk-removal-story-1080x1920.png`, `junk-removal-flyer-8.5x11.png` / `.pdf` — the same three formats for junk removal

## Editing
Snowblowing ads live in `ads.html`, Christmas light ads in `lights.html`, junk removal ads in `junk.html`. After editing, re-render:

```bash
node render.js          # snowblowing
node render.js lights   # Christmas lights
node render.js junk     # junk removal
```
