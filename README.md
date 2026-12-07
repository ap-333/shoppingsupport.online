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
| Form email delivery (SMTP) | `.env.local` (see `.env.example`), logic in `src/lib/mailer.ts` |
| Copy: services, FAQs, nav | `src/lib/content.ts` |

**Phone:** while `phone` contains `X` or brackets, the number shows as plain text, no `tel:` link, no tracking. Enter a real number (e.g. `+1 (800) 555-0123` for both fields) and links activate everywhere automatically.

**Google Ads:** set `googleTagId` and/or `googleAdsId`. The tag loads only after the visitor accepts the cookie bar. Add `googleAdsCallConversionLabel` (fires on real `tel:` clicks) and `googleAdsFormConversionLabel` (fires after a confirmed form send). Leave empty to keep tracking fully off; the cookie bar and footer "Cookie Preferences" also stay hidden.

**Forms:** `/api/contact` and `/api/privacy-request` return 503 and the UI says submission is not configured until `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO` are set. Spam protection: honeypot, minimum fill time, same-origin check, in-memory rate limit (swap for a shared store if running multiple instances).

## Deploy
Any Node host or Vercel: set env vars, `npm run build`, `npm start`. Point DNS for shoppingsupport.online and serve over HTTPS.

## Launch checklist
- [ ] Real phone, email, postal address in `business.ts`
- [ ] Operator legal name and governing law in `legalConfig`; have counsel review all legal pages
- [ ] Verify the privacy policy matches actual data practices (analytics, ad tech, vendors)
- [ ] Configure SMTP and send a test submission on both forms
- [ ] Configure Google tag/Ads if used; confirm consent flow
- [ ] Confirm ad copy and landing page comply with Google Ads policies (no implied affiliation)

## Accessibility checks
With the production server running on :3111 (`npm run build && npx next start -p 3111`), run `npm run a11y` (axe-core via Puppeteer + local Chrome; override with `CHROME=` and `BASE=`).

## SEO checks
With the production server running on :3111, run `npm run seo`. Search Console verification tokens go in `src/config/analytics.ts` (`siteVerification`). Robots rules (all crawlers allowed) are in `src/app/robots.ts`.
