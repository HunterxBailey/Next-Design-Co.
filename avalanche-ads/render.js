// Renders the ads to PNG (and the flyer to PDF).
// Usage: node render.js            -> snowblowing ads (ads.html)
//        node render.js lights     -> Christmas light ads (lights.html)
//        node render.js junk       -> junk removal ads (junk.html)
const { chromium } = require('playwright');
const path = require('path');
const which = { lights: ['lights.html', 'christmas-lights'], junk: ['junk.html', 'junk-removal'] }[process.argv[2]] || ['ads.html', 'snowblowing'];
(async () => {
  const browser = await chromium.launch();
  const url = 'file://' + path.join(__dirname, which[0]);
  const p = which[1];
  const shots = [['square', 1, `${p}-post-1080x1080.png`],
                 ['story', 1, `${p}-story-1080x1920.png`],
                 ['flyer', 3, `${p}-flyer-8.5x11.png`]];
  for (const [id, scale, out] of shots) {
    const page = await browser.newPage({ viewport: { width: 1300, height: 2200 }, deviceScaleFactor: scale });
    await page.goto(url); await page.evaluate(() => document.fonts.ready);
    await page.locator('#' + id).screenshot({ path: path.join(__dirname, 'output', out) });
    await page.close();
  }
  const page = await browser.newPage();
  await page.goto(url); await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: '@page{size:8.5in 11in;margin:0} body{padding:0;gap:0;background:none} #square,#story{display:none} #flyer{width:8.5in;height:11in;zoom:.96}' });
  await page.pdf({ path: path.join(__dirname, 'output', `${p}-flyer-8.5x11.pdf`), width: '8.5in', height: '11in', printBackground: true });
  await browser.close();
})();
