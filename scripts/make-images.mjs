// Renders static PNG assets (og-image, apple-touch-icon) with local Chrome. Run: node scripts/make-images.mjs
import puppeteer from "puppeteer-core";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const S = "M49.8 56.2C49 54.6 47.6 54 46 54C43.8 54 42.3 55.1 42.3 56.7C42.3 60.6 50 59.4 50 63.3C50 65 48.3 66.2 46 66.2C44.2 66.2 42.7 65.5 41.9 64";
const mark = (s, mic) => `<svg width="${s}" height="${s}" viewBox="8 12 76 76"><rect x="13.25" y="17.25" width="65.5" height="65.5" rx="16" fill="#08090B" stroke="#F47B20" stroke-width="2.5"/><path d="M34 47h24l-1.6 22.5a3.5 3.5 0 0 1-3.5 3.3H39.1a3.5 3.5 0 0 1-3.5-3.3z" fill="#F47B20"/><path d="M40.5 47v-3a5.5 5.5 0 0 1 11 0v3" fill="none" stroke="#F47B20" stroke-width="3" stroke-linecap="round"/><path d="${S}" fill="none" stroke="#08090B" stroke-width="2.8" stroke-linecap="round"/><path d="M26 52v-3a20 20 0 0 1 40 0v3" fill="none" stroke="#8C98A8" stroke-width="3" stroke-linecap="round"/><rect x="22" y="49.5" width="7.5" height="14" rx="3.5" fill="#8C98A8"/><rect x="62.5" y="49.5" width="7.5" height="14" rx="3.5" fill="#8C98A8"/>${mic ? '<path d="M66.25 63.5v5.5a4 4 0 0 1-4 4h-.5" fill="none" stroke="#8C98A8" stroke-width="2.2" stroke-linecap="round"/><circle cx="61.5" cy="73" r="2" fill="#8C98A8"/>' : ""}</svg>`;
const b = await puppeteer.launch({ executablePath: CHROME, headless: true });
let p = await b.newPage(); await p.setViewport({ width: 1200, height: 630 });
await p.setContent(`<body style="margin:0;width:1200px;height:630px;background:#08090B;color:#F5F6F7;font-family:Inter,Helvetica,Arial,sans-serif;display:flex;align-items:center;padding:0 90px;box-sizing:border-box;border:2px solid #292E36">${mark(260, true)}<div style="margin-left:60px"><div style="font-size:112px;font-weight:700;line-height:1.05">Shopping</div><div style="font-size:112px;line-height:1.05;color:#F47B20">Support</div><div style="font-size:30px;color:#A1A7B0;margin-top:24px">Independent online shopping assistance</div></div></body>`);
await p.screenshot({ path: "public/og-image.png" });
p = await b.newPage(); await p.setViewport({ width: 180, height: 180 });
await p.setContent(`<body style="margin:0;width:180px;height:180px;background:#08090B;display:flex;align-items:center;justify-content:center">${mark(150, false)}</body>`);
await p.screenshot({ path: "public/apple-touch-icon.png" });
await b.close();
