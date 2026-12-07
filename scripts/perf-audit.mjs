// Usage (site running on :3111): node scripts/perf-audit.mjs [mobile|desktop]
import lighthouse from "lighthouse";
import puppeteer from "puppeteer-core";

const BASE = process.env.BASE ?? "http://localhost:3111";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const pages = ["/", "/about", "/services", "/contact", "/faq", "/privacy-policy", "/terms-and-conditions", "/disclaimer", "/advertiser-disclosure", "/do-not-sell"];
const modes = process.argv[2] ? [process.argv[2]] : ["mobile", "desktop"];

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ["--no-sandbox"] });
const port = new URL(browser.wsEndpoint()).port;
const rows = []; const opps = new Map();
for (const mode of modes) {
  for (const p of pages) {
    const config = mode === "desktop" ? { extends: "lighthouse:default", settings: { formFactor: "desktop", screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } } } : undefined;
    const r = await lighthouse(BASE + p, { port: +port, output: "json", logLevel: "error", onlyCategories: ["performance", "accessibility", "best-practices", "seo"] }, config);
    const lhr = r.lhr, a = lhr.audits;
    const sc = (k) => Math.round(lhr.categories[k].score * 100);
    rows.push({ mode, p, perf: sc("performance"), a11y: sc("accessibility"), bp: sc("best-practices"), seo: sc("seo"),
      fcp: a["first-contentful-paint"].numericValue, lcp: a["largest-contentful-paint"].numericValue, tbt: a["total-blocking-time"].numericValue,
      cls: a["cumulative-layout-shift"].numericValue, si: a["speed-index"].numericValue, bytes: a["total-byte-weight"].numericValue,
      reqs: a["network-requests"].details.items.length, js: a["bootup-time"].numericValue });
    for (const [id, au] of Object.entries(a)) if (au.score !== null && au.score < 0.9 && au.scoreDisplayMode !== "informative" && au.scoreDisplayMode !== "notApplicable" && au.scoreDisplayMode !== "manual") {
      const k = `${mode}|${id}|${au.title}`; opps.set(k, [...(opps.get(k) ?? []), p]);
    }
  }
}
await browser.close();
const f = (n) => Math.round(n);
console.log("mode    page                      perf a11y  bp  seo | FCP   LCP   TBT  CLS   SI  | KB   reqs");
for (const r of rows) console.log(`${r.mode.padEnd(7)} ${r.p.padEnd(24)} ${String(r.perf).padStart(4)} ${String(r.a11y).padStart(4)} ${String(r.bp).padStart(3)} ${String(r.seo).padStart(4)} | ${String(f(r.fcp)).padStart(5)} ${String(f(r.lcp)).padStart(5)} ${String(f(r.tbt)).padStart(4)} ${r.cls.toFixed(3)} ${String(f(r.si)).padStart(5)} | ${String(f(r.bytes / 1024)).padStart(4)} ${r.reqs}`);
console.log("\nAudits scoring below 0.9:");
for (const [k, ps] of opps) console.log(`- ${k.replaceAll("|", " | ")} (${ps.length} pages: ${ps.slice(0, 4).join(", ")}${ps.length > 4 ? "…" : ""})`);
