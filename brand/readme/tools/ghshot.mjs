// node ghshot.mjs <url> <outprefix> : github page at 1280 and 390, light and dark; reports broken images
import { chromium } from 'playwright-core';
const [u, pre] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
for (const [w, h] of [[1280, 900], [390, 844]]) for (const scheme of ['light', 'dark']) {
  const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: scheme, deviceScaleFactor: 1 });
  await p.goto(u, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(1500);
  const art = await p.$('article.markdown-body') || await p.$('.markdown-body');
  const broken = await p.$$eval('.markdown-body img', (is) => is.filter((i) => i.complete && i.naturalWidth === 0 && i.getBoundingClientRect().width > 0).map((i) => i.alt || i.src));
  const n = await p.$$eval('.markdown-body img', (is) => is.length);
  console.log(w, scheme, 'imgs', n, 'broken', JSON.stringify(broken));
  if (art) await art.screenshot({ path: `${pre}-${w}-${scheme}.png` }).catch(e=>console.log(e.message));
  await p.close();
}
await b.close();
