// Renders every Varro ad layout in ads/ad.html to PNG in assets/ads/.
// Usage: node ads/render.js
const path = require("path");
const { chromium } = require("playwright");

const out = path.join(__dirname, "..", "assets", "ads");
const ads = {
  post: "varro-instagram-post.png",
  story: "varro-story.png",
  teaser: "varro-menu-teaser.png",
  poster: "varro-mall-poster.png",
  cover: "varro-facebook-cover.png",
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2600, height: 3400 } });
  for (const [type, file] of Object.entries(ads)) {
    await page.goto(`file://${path.join(__dirname, "ad.html")}?ad=${type}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(400);
    await page.locator("#ad").screenshot({ path: path.join(out, file) });
    console.log("wrote", file);
  }
  await browser.close();
})();
