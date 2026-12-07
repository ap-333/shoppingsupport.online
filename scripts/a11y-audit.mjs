// Usage: npm run build && npx next start -p 3111 & node scripts/a11y-audit.mjs
import puppeteer from "puppeteer-core";
import { AxePuppeteer } from "@axe-core/puppeteer";

const BASE = process.env.BASE ?? "http://localhost:3111";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const pages = ["/", "/about", "/services", "/contact", "/faq", "/privacy-policy", "/terms-and-conditions", "/disclaimer", "/advertiser-disclosure", "/do-not-sell"];
const viewports = [{ name: "desktop", width: 1280, height: 900 }, { name: "mobile", width: 375, height: 812 }];
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const all = new Map();
for (const vp of viewports) {
  for (const p of pages) {
    const page = await browser.newPage();
    await page.setViewport(vp);
    await page.goto(BASE + p, { waitUntil: "networkidle0" });
    // Open interactive states so hidden content is also audited.
    await page.evaluate(() => { document.querySelectorAll("[aria-expanded=false]").forEach((b) => b.click()); });
    const r = await new AxePuppeteer(page).withTags(tags).analyze();
    for (const v of r.violations) {
      for (const n of v.nodes) {
        const key = `${v.id}|${n.target.join(" ")}`;
        if (!all.has(key)) all.set(key, { id: v.id, impact: v.impact, help: v.help, target: n.target.join(" "), msg: (n.any[0] ?? n.all[0] ?? n.none[0])?.message ?? "", where: new Set() });
        all.get(key).where.add(`${p}@${vp.name}`);
      }
    }
    await page.close();
  }
}
await browser.close();
const list = [...all.values()];
console.log(`Violations (unique): ${list.length}`);
for (const v of list) console.log(`- [${v.impact}] ${v.id}: ${v.target}\n    ${v.msg.slice(0, 160)}\n    ${[...v.where].slice(0, 6).join(", ")}${v.where.size > 6 ? ` +${v.where.size - 6}` : ""}`);
process.exit(list.length ? 1 : 0);
