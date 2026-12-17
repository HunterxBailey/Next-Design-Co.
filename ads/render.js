// Renders every Varro ad layout in ads/ad.html to PNG in assets/ads/.
// Usage: node ads/render.js            (all)
//        node ads/render.js cookies    (just one or a few layouts)
const path = require("path");
const { chromium } = require("playwright");

const out = path.join(__dirname, "..", "assets", "ads");
const ads = {
  post: "varro-instagram-post.png",
  story: "varro-story.png",
  teaser: "varro-menu-teaser.png",
  poster: "varro-mall-poster.png",
  cover: "varro-facebook-cover.png",
  cookies: "varro-food-stuffed-cookies.png",
  inside: "varro-food-see-inside.png",
  kitchen: "varro-food-kitchen.png",
  pretzels: "varro-food-pretzel-rods.png",
  breakfast: "varro-food-breakfast-prices.png",
  cookiestory: "varro-food-cookie-story.png",
  menuprint: "varro-opening-menu-print.png", // rendered at 2x: 3300x2550 (11x8.5 in at 300dpi)
};

(async () => {
  const browser = await chromium.launch();
  const p1 = await browser.newPage({ viewport: { width: 2600, height: 3400 } });
  const p2 = await browser.newPage({ viewport: { width: 1700, height: 1300 }, deviceScaleFactor: 2 });
  const only = process.argv.slice(2);
  for (const [type, file] of Object.entries(ads)) {
    if (only.length && !only.includes(type)) continue;
    const page = type === "menuprint" ? p2 : p1;
    await page.goto(`file://${path.join(__dirname, "ad.html")}?ad=${type}`);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForLoadState("networkidle");
    await page.waitForTimeout(400);
    await page.locator("#ad").screenshot({ path: path.join(out, file) });
    console.log("wrote", file);
  }
  await browser.close();
})();
