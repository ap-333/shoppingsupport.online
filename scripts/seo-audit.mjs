// Usage (site running on :3111): node scripts/seo-audit.mjs
import puppeteer from "puppeteer-core";

const BASE = process.env.BASE ?? "http://localhost:3111";
const DOMAIN = "https://shoppingsupport.online";
const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const pages = ["/", "/about", "/services", "/contact", "/faq", "/privacy-policy", "/terms-and-conditions", "/disclaimer", "/advertiser-disclosure", "/do-not-sell"];
const BRANDS = /amazon|walmart|ebay|etsy|temu|shein|aliexpress|alibaba|target\b|best buy|costco|shopify|wayfair|zappos/i;

const issues = []; const notes = [];
const fail = (where, msg) => issues.push(`${where}: ${msg}`);
const get = async (path) => { const r = await fetch(BASE + path, { redirect: "manual" }); return { r, body: await r.text() }; };

// ---- site-level files
for (const f of ["/robots.txt", "/sitemap.xml", "/manifest.webmanifest", "/favicon.ico", "/icon.svg", "/icon-192.png", "/icon-512.png", "/apple-icon", "/opengraph-image", "/llms.txt", "/logo.svg"]) {
  const { r } = await get(f);
  if (r.status !== 200) fail(f, `HTTP ${r.status}`);
  else notes.push(`${f} 200 ${r.headers.get("content-type")}`);
}
const robots = (await get("/robots.txt")).body;
if (/^\s*disallow:\s*\S/im.test(robots)) fail("/robots.txt", "contains a non-empty Disallow");
if (!/user-agent:\s*\*[\s\S]*?allow:\s*\//i.test(robots)) fail("/robots.txt", "wildcard Allow: / missing");
for (const bot of ["Googlebot", "AdsBot-Google", "Bingbot", "GPTBot", "ClaudeBot", "PerplexityBot"]) if (!new RegExp(`user-agent:\\s*${bot}`, "i").test(robots)) fail("/robots.txt", `no explicit group for ${bot}`);
if (!robots.includes(`${DOMAIN}/sitemap.xml`)) fail("/robots.txt", "Sitemap line missing");
const sm = (await get("/sitemap.xml")).body;
const smUrls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (smUrls.length !== pages.length) fail("/sitemap.xml", `${smUrls.length} urls, expected ${pages.length}`);
for (const p of pages) if (!smUrls.includes(p === "/" ? DOMAIN : DOMAIN + p)) fail("/sitemap.xml", `missing ${p}`);
if (!/<lastmod>/.test(sm)) fail("/sitemap.xml", "no lastmod");
const api = await fetch(BASE + "/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
if (!/noindex/.test(api.headers.get("x-robots-tag") ?? "")) fail("/api/contact", "no X-Robots-Tag noindex");
const nf = await get("/does-not-exist-404");
if (nf.r.status !== 404) fail("404", `status ${nf.r.status}`);
if (!/noindex/i.test(nf.body)) fail("404", "404 page is missing noindex");
const sec = (await get("/")).r.headers;
for (const h of ["x-content-type-options", "referrer-policy"]) if (!sec.get(h)) fail("headers", `${h} missing`);

// ---- per-page
const browser = await puppeteer.launch({ executablePath: CHROME, headless: true });
const titles = new Map(), descs = new Map(), table = [];
for (const p of pages) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  await page.evaluateOnNewDocument(() => {
    window.__cls = 0; window.__lcp = 0;
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: "layout-shift", buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lcp = e.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
  });
  const resp = await page.goto(BASE + p, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 600));
  const d = await page.evaluate(() => {
    const m = (s, a = "content") => document.querySelector(s)?.getAttribute(a) ?? null;
    const heads = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map((h) => +h.tagName[1]);
    let skip = false; for (let i = 1; i < heads.length; i++) if (heads[i] - heads[i - 1] > 1) skip = true;
    const ld = [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent); } catch { return "INVALID"; } });
    const links = [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href"));
    return {
      lang: document.documentElement.lang, title: document.title, desc: m('meta[name="description"]'), canonical: m('link[rel="canonical"]', "href"),
      robots: m('meta[name="robots"]'), viewport: m('meta[name="viewport"]'), h1: document.querySelectorAll("h1").length, skip,
      og: Object.fromEntries(["title", "description", "url", "image", "type", "site_name", "locale"].map((k) => [k, m(`meta[property="og:${k}"]`)])),
      tw: Object.fromEntries(["card", "title", "description", "image"].map((k) => [k, m(`meta[name="twitter:${k}"]`)])),
      hreflang: m('link[rel="alternate"][hreflang]', "hreflang"),
      ld, links, imgs: [...document.images].filter((i) => !i.alt && !i.closest("[aria-hidden=true]")).length,
      tel: document.querySelectorAll('a[href^="tel:"]').length, text: document.body.innerText,
      htmlSize: document.documentElement.outerHTML.length, cls: window.__cls, lcp: window.__lcp,
      wordCount: document.querySelector("main")?.innerText.split(/\s+/).length ?? 0,
    };
  });
  const url = p === "/" ? DOMAIN : DOMAIN + p;
  if (resp.status() !== 200) fail(p, `HTTP ${resp.status()}`);
  if (d.lang !== "en") fail(p, `html lang="${d.lang}"`);
  if (!d.title) fail(p, "no <title>"); else { if (d.title.length < 25 || d.title.length > 60) fail(p, `title length ${d.title.length}: "${d.title}"`); titles.set(d.title, [...(titles.get(d.title) ?? []), p]); }
  if (!d.desc) fail(p, "no meta description"); else { if (d.desc.length < 70 || d.desc.length > 160) fail(p, `description length ${d.desc.length}`); descs.set(d.desc, [...(descs.get(d.desc) ?? []), p]); }
  if (d.canonical !== url) fail(p, `canonical "${d.canonical}" != "${url}"`);
  if (d.robots && /noindex/.test(d.robots)) fail(p, `robots meta = ${d.robots}`);
  if (!d.viewport) fail(p, "no viewport meta");
  if (d.h1 !== 1) fail(p, `${d.h1} <h1> elements`);
  if (d.skip) fail(p, "heading level skipped");
  if (d.og.title !== d.title) fail(p, "og:title != title");
  if (d.og.description !== d.desc) fail(p, "og:description != description");
  if (d.og.url !== url) fail(p, `og:url "${d.og.url}"`);
  if (!d.og.image?.startsWith(DOMAIN)) fail(p, `og:image "${d.og.image}"`);
  for (const k of ["type", "site_name", "locale"]) if (!d.og[k]) fail(p, `og:${k} missing`);
  if (d.tw.card !== "summary_large_image" || !d.tw.title || !d.tw.description || !d.tw.image) fail(p, "twitter card incomplete");
  if (d.hreflang !== "en-US") fail(p, "hreflang en-US missing");
  if (d.ld.includes("INVALID")) fail(p, "invalid JSON-LD");
  const types = d.ld.map((x) => x["@type"]);
  if (!types.includes("Organization") || !types.includes("WebSite")) fail(p, "Organization/WebSite JSON-LD missing");
  if (p !== "/" && !types.includes("BreadcrumbList")) fail(p, "BreadcrumbList JSON-LD missing");
  if ((p === "/faq" || p === "/") && !types.includes("FAQPage")) fail(p, "FAQPage JSON-LD missing");
  if (d.imgs) fail(p, `${d.imgs} <img> without alt`);
  if (d.tel) fail(p, `${d.tel} tel: links while phone is a placeholder`);
  const hay = JSON.stringify(d.ld) + d.title + d.desc + JSON.stringify(d.og) + d.text;
  if (BRANDS.test(hay)) fail(p, `third-party brand name found: ${hay.match(BRANDS)[0]}`);
  if (/(?<!no )(?<!not )\b(guarantee[sd]? (refund|resolution)|instant refund|official support|direct account access)\b/i.test(d.text)) fail(p, "prohibited claim phrase");
  // internal links
  for (const href of new Set(d.links.filter((h) => h.startsWith("/") || h.startsWith("#") || h.startsWith(DOMAIN)))) {
    if (href.startsWith("#")) continue;
    const path = href.replace(DOMAIN, "").split("#")[0] || "/";
    const r = await fetch(BASE + path, { redirect: "manual" });
    if (r.status !== 200) fail(p, `broken internal link ${href} -> ${r.status}`);
  }
  if (d.cls > 0.1) fail(p, `CLS ${d.cls.toFixed(3)}`);
  if (d.lcp > 2500) fail(p, `LCP ${Math.round(d.lcp)}ms (local, no throttling)`);
  if (d.wordCount < 150 && p !== "/") notes.push(`${p}: thin content (${d.wordCount} words)`);
  table.push(`${p.padEnd(24)} title ${String(d.title.length).padStart(2)} desc ${String(d.desc?.length).padStart(3)} h1 ${d.h1} words ${String(d.wordCount).padStart(4)} LCP ${Math.round(d.lcp)}ms CLS ${d.cls.toFixed(3)} ld [${types.join(",")}]`);
  await page.close();
}
await browser.close();
for (const [t, ps] of titles) if (ps.length > 1) fail(ps.join(","), `duplicate title "${t}"`);
for (const [t, ps] of descs) if (ps.length > 1) fail(ps.join(","), "duplicate description");

console.log(table.join("\n"));
console.log("\nFiles:\n" + notes.map((n) => "  " + n).join("\n"));
console.log(`\n${issues.length} issue(s)`);
for (const i of issues) console.log("- " + i);
process.exit(issues.length ? 1 : 0);
