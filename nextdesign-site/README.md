# Next Design Company — website

One-page site for Next Design Company: hero, services, "Built with Claude AI", how it works,
work gallery, FAQ and a quote form. Plain HTML, CSS and JavaScript with no build step.
Fonts and images are included in `assets/`, so it works on any host.

## Before you go live

Open `main.js` and set at the top:

- `CONTACT_EMAIL`: your business email. Without a form service, the quote form opens the visitor's
  email app with their request filled in and addressed to this email.
- `FORM_ENDPOINT` (optional): a form service URL (for example Formspree). With it, requests are
  sent straight to you and the visitor sees a thank-you message.

## Preview locally

```bash
cd nextdesign-site
python3 -m http.server 8000
```
Then open http://localhost:8000

## Hosting

Upload the whole `nextdesign-site` folder to any static host (Netlify, Vercel, GitHub Pages,
Cloudflare Pages) and connect your domain.
