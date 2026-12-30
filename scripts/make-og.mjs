// Draws the link preview image (public/og.png, 1200x630) shown by WhatsApp, LinkedIn and others. Run after changing the photo or name.
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const data = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`;
const photo = data('public/profile.webp', 'image/webp');
const font = data('node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2', 'font/woff2');

const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: B; src: url(${font}); font-weight: 200 800; }
* { margin: 0; box-sizing: border-box; font-family: B, sans-serif; }
body { width: 1200px; height: 630px; overflow: hidden; background: linear-gradient(135deg, #b4234a, #5b259f); color: #fff; display: flex; align-items: center; padding: 0 70px; gap: 60px; }
h1 { font-size: 82px; line-height: 1.02; font-weight: 800; }
p { font-size: 30px; margin-top: 22px; }
ul { display: flex; gap: 14px; padding: 0; margin-top: 40px; list-style: none; }
li { background: #fff8ef; color: #2a1530; border-radius: 20px; padding: 14px 20px; font-size: 19px; }
li b { display: block; font-size: 40px; }
img { width: 390px; height: 488px; object-fit: cover; border-radius: 36px; border: 12px solid #fff8ef; transform: rotate(3deg); box-shadow: 0 30px 60px #0006; flex: none; }
</style>
<div style="flex:1">
  <h1>Feby Putri<br>Dwi Yulianti</h1>
  <p>Social Media Specialist · Admin · Designer</p>
  <ul><li><b>39K</b>TikTok plays</li><li><b>+89%</b>followers</li><li><b>+85%</b>profile visits</li></ul>
</div>
<img src="${photo}" alt="">`;

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL ?? (process.platform === 'win32' ? 'msedge' : 'chrome') });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
console.log('og: wrote public/og.png');
