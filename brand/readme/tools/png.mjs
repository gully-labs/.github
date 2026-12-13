import { chromium } from 'playwright-core'; import fs from 'node:fs'; import path from 'node:path'; import url from 'node:url';
const [src, dst] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const p = await b.newPage({ viewport: { width: 1280, height: 640 }, reducedMotion: 'reduce' });
for (const org of fs.readdirSync(src)) { fs.mkdirSync(path.join(dst, org), { recursive: true });
  for (const f of fs.readdirSync(path.join(src, org))) {
    fs.writeFileSync("pv.html", `<body style="margin:0;background:#000"><img src="${url.pathToFileURL(path.resolve(src, org, f)).href}" style="display:block;width:1280px;height:640px"></body>`); await p.goto(url.pathToFileURL(path.resolve("pv.html")).href);
    await p.waitForTimeout(150); await p.screenshot({ path: path.join(dst, org, f.replace('.svg', '.png')), clip: { x: 0, y: 0, width: 1280, height: 640 } }); } }
await b.close();
