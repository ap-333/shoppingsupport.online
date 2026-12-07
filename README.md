# Shopping Support (shoppingsupport.online)

Next.js 16 · TypeScript · Tailwind CSS 4 · Lucide React.

## Run
```bash
npm install
npm run dev      # development
npm run build && npm start   # production
```

## Where to configure things
| What | File |
|---|---|
| Phone (TFN), email, address, domain, year | `src/config/business.ts` (`phone` + `phoneDisplay`) |
| Legal entity name, governing law | `src/config/business.ts` (`legalConfig`) and `legalLastUpdated` |
| Google tag / Ads IDs and conversion labels | `src/config/analytics.ts` |
| Contact / privacy form delivery | `src/config/forms.ts` (external form endpoints) |
| Copy: services, FAQs, nav | `src/lib/content.ts` |

**Phone:** while `phone` contains `X` or brackets, the number shows as plain text, no `tel:` link, no tracking. Enter a real number (e.g. `+1 (800) 555-0123` for both fields) and links activate everywhere automatically.

**Google Ads:** set `googleTagId` and/or `googleAdsId`. The tag loads only after the visitor accepts the cookie bar. Add `googleAdsCallConversionLabel` (fires on real `tel:` clicks) and `googleAdsFormConversionLabel` (fires after a confirmed form send). Leave empty to keep tracking fully off; the cookie bar and footer "Cookie Preferences" also stay hidden.

**Forms:** the site is a static export, so it cannot send email itself. Create a form in a service such as Formspree, paste its `https://` URL into `contactEndpoint` / `privacyEndpoint` in `src/config/forms.ts`, rebuild. Until then each form says plainly that submission is not configured. Spam protection is a hidden honeypot field plus a minimum fill time (add the service's own captcha for stronger protection).

## Deploy (GitHub Pages)
`next.config.ts` uses `output: "export"`; `npm run build` writes the site to `out/`. Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes it. One-time setup in the repo: **Settings > Pages > Build and deployment > Source: GitHub Actions**, custom domain `shoppingsupport.online` (also in `public/CNAME`), and tick **Enforce HTTPS**.
Preview locally: `npm run build && npm run preview` (serves `out/` on :3111).
Because Pages cannot set response headers, security headers (CSP, X-Frame-Options) are not sent; put the site behind Cloudflare if you need them.

## Launch checklist
- [ ] Real phone, email, postal address in `business.ts`
- [ ] Operator legal name and governing law in `legalConfig`; have counsel review all legal pages
- [ ] Verify the privacy policy matches actual data practices (analytics, ad tech, vendors)
- [ ] Set form endpoints in `src/config/forms.ts` and send a test submission on both forms
- [ ] Configure Google tag/Ads if used; confirm consent flow
- [ ] Confirm ad copy and landing page comply with Google Ads policies (no implied affiliation)

## Accessibility checks
With the static preview running on :3111 (`npm run build && npm run preview`), run `npm run a11y` (axe-core via Puppeteer + local Chrome; override with `CHROME=` and `BASE=`).

## SEO checks
With the preview running on :3111, run `npm run seo`. Search Console verification tokens go in `src/config/analytics.ts` (`siteVerification`). Robots rules (all crawlers allowed) are in `src/app/robots.ts`.
