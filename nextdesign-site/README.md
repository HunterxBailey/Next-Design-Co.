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

## Going live on GitHub Pages (free)

The workflow `.github/workflows/deploy-nextdesign-site.yml` publishes this folder automatically.

1. On GitHub, open the repository → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Merge this work into `main`. The site publishes within a couple of minutes to
   https://hunterxbailey.github.io/Next-Design-Co./
   After that, every change to `nextdesign-site/` on `main` republishes it.

## Getting found on Google

1. Go to https://search.google.com/search-console and add the site's address as a property
   (choose **URL prefix**). Verify it with the **HTML tag** option: paste the tag Google gives you
   into `index.html` under the `<title>` line, publish, then click Verify.
2. In Search Console, open **Sitemaps** and submit `sitemap.xml`.
3. Use **URL inspection** on the homepage and click **Request indexing**.
Google usually lists a new site within a few days to a few weeks.

## Custom domain (recommended)

A domain such as `nextdesignco.com` (about $10–15 a year) looks more professional and ranks better
than a github.io address. After buying one:

1. In **Settings → Pages → Custom domain**, enter the domain and follow GitHub's DNS instructions.
2. Replace `https://hunterxbailey.github.io/Next-Design-Co./` with your domain in `index.html`,
   `robots.txt` and `sitemap.xml`. In `404.html`, change `/Next-Design-Co./` to `/`.
