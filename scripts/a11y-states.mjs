// Audits interactive states and keyboard behaviour. Needs the site running (see a11y-audit.mjs).
import puppeteer from "puppeteer-core";
import { AxePuppeteer } from "@axe-core/puppeteer";

const BASE = process.env.BASE ?? "http://localhost:3111";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const tags = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const report = (name, r) => {
  console.log(`\n# ${name}: ${r.violations.length} violation(s)`);
  for (const v of r.violations) for (const n of v.nodes) console.log(`- [${v.impact}] ${v.id}: ${n.target.join(" ")} :: ${(n.any[0] ?? n.all[0] ?? n.none[0])?.message?.slice(0, 140)}`);
};
const axe = (page) => new AxePuppeteer(page).withTags(tags).analyze();

// 1. Mobile menu open
let page = await browser.newPage();
await page.setViewport({ width: 375, height: 812 });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await page.click('button[aria-controls="mobile-nav"]');
report("mobile menu open", await axe(page));
await page.keyboard.press("Escape");
console.log("menu closed by Escape:", await page.$eval("#mobile-nav", (n) => n.hidden));
console.log("focus returned to menu button:", await page.evaluate(() => document.activeElement?.getAttribute("aria-controls") === "mobile-nav"));
await page.close();

// 2. Contact form: invalid submission + error messaging
page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
await page.goto(BASE + "/contact", { waitUntil: "networkidle0" });
await page.evaluate(() => { const b = document.querySelector("form button[type=submit]"); b.disabled = false; });
await page.click("form button[type=submit]");
await new Promise((r) => setTimeout(r, 400));
report("contact form with errors", await axe(page));
console.log("first invalid field focused:", await page.evaluate(() => document.activeElement?.getAttribute("aria-invalid")));
console.log("errors linked via aria-describedby:", await page.evaluate(() => [...document.querySelectorAll("[aria-invalid=true]")].every((e) => document.getElementById(e.getAttribute("aria-describedby"))?.textContent)));
await page.close();

// 3. Keyboard: tab order, skip link, visible focus on every stop
page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
for (const path of ["/", "/faq", "/contact"]) {
  await page.goto(BASE + path, { waitUntil: "networkidle0" });
  const stops = [];
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press("Tab");
    stops.push(await page.evaluate(() => {
      const e = document.activeElement; if (!e || e === document.body) return null;
      const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
      return { t: (e.getAttribute("aria-label") || e.textContent || e.tagName).trim().slice(0, 30), outline: cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) >= 2, visible: r.width > 0 && r.height > 0 };
    }));
  }
  const real = stops.filter(Boolean);
  console.log(`\n# keyboard ${path}: first stop = "${real[0]?.t}", ${real.length} stops`);
  console.log("  stops without visible focus ring:", real.filter((s) => !s.outline).map((s) => s.t));
  console.log("  stops with zero size (hidden but focusable):", real.filter((s) => !s.visible).map((s) => s.t));
}
// 4. FAQ accordion keyboard toggle
await page.goto(BASE + "/faq", { waitUntil: "networkidle0" });
const btn = await page.$("h3 button");
await btn.focus(); await page.keyboard.press("Enter");
console.log("\naccordion opens with Enter:", await page.evaluate(() => document.querySelector("h3 button").getAttribute("aria-expanded")));
await page.keyboard.press("Space");
console.log("accordion closes with Space:", await page.evaluate(() => document.querySelector("h3 button").getAttribute("aria-expanded")));
await page.close();

// 5. Reduced motion: no running animations on the home page
page = await browser.newPage();
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
await page.setViewport({ width: 1280, height: 900 });
await page.goto(BASE + "/", { waitUntil: "networkidle0" });
await new Promise((r) => setTimeout(r, 800));
console.log("\nreduced motion: running animations =", await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running" && a.effect?.getTiming().iterations === Infinity).length));
await browser.close();
