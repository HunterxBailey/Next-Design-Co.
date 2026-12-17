# Varro — Opening Soon at the Auburn Mall

Grand-opening promo site and ad kit for **Varro**: cafe, specialty drinks, kitchen & bakery,
opening soon inside the **Auburn Mall**.

The look matches Varro's own opening-soon flyer: pure black background, gold-leaf lettering,
Trajan-style serif caps.

## What's here

- `index.html`, `styles.css`, `main.js`: a one-page "Opening Soon" site with a hero logo,
  the three pillars (Cafe / Specialty Drinks / Kitchen & Bakery), a location card, a
  "Golden List" email signup, a downloadable ad kit and a share button.
- `assets/varro-flyer.jpg`: the original flyer.
- `assets/varro-logo.png`: the logo cut out with a transparent background.
- `assets/ads/`: ready-to-post advertising graphics:
  - `varro-instagram-post.png`: 1080×1080 Instagram/Facebook post
  - `varro-story.png`: 1080×1920 Instagram/Facebook story or reel cover
  - `varro-menu-teaser.png`: 1080×1350 "Three Reasons to Stop In" post
  - `varro-mall-poster.png`: 8.5×11 printable poster (300 dpi)
  - `varro-facebook-cover.png`: 1640×624 Facebook page cover
- `ads/ad.html` + `ads/render.js`: editable ad templates. Change the wording, then re-render:

```bash
node ads/render.js   # needs Playwright
```

## Still to fill in

- Opening date, hours and exact store location in the mall (placeholders say "announcing soon").
- The signup form only saves to the visitor's browser for now. Connect it to a mailing service
  (Mailchimp, Square Marketing, Google Forms, etc.) before launch to actually collect emails.

## Local preview

```bash
python3 -m http.server 8000
```
