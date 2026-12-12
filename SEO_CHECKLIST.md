# Production SEO Launch Checklist

Use this checklist when deploying the **CSI St. John the Baptist Church, Coonoor** Next.js website to its official production domain.

---

## 1. Domain & Environment Configuration

- [ ] Confirm the official church production domain (e.g. `https://stjohnschurchcoonoor.org`) with church administration.
- [ ] Configure SSL/TLS (HTTPS) and enforce a single canonical host (either apex or `www` with 301 redirect).
- [ ] Set production environment variables in your hosting platform:
  - `NEXT_PUBLIC_SITE_URL=https://<official-domain>` (no trailing slash)
  - `NEXT_PUBLIC_ENABLE_INDEXING=true`
- [ ] Keep `NEXT_PUBLIC_ENABLE_INDEXING=false` (and `NEXT_PUBLIC_SITE_URL` unset) on all staging, preview, and development deployments so non-production environments remain `noindex`.
- [ ] Trigger a fresh production build after setting environment variables.

## 2. Verify Live Endpoints & Metadata

- [ ] Open `https://<official-domain>/robots.txt` and confirm it allows crawling (`Allow: /`) and points to `Sitemap: https://<official-domain>/sitemap.xml`.
- [ ] Open `https://<official-domain>/sitemap.xml` and verify all 8 public routes (`/`, `/about`, `/worship`, `/ministries`, `/leadership`, `/events`, `/gallery`, `/contact`) are listed with the official HTTPS domain.
- [ ] Inspect `<head>` on each page to confirm:
  - Unique `<title>` matching `Page Name | CSI St. John the Baptist Church, Coonoor`
  - Unique `<meta name="description">`
  - `<link rel="canonical" href="https://<official-domain>/...">`
  - `<meta name="robots" content="index, follow">`
  - Open Graph tags (and `og:image` once the official church exterior photograph is added to `churchInfo.heroImagePath`)
- [ ] Verify an invalid route (e.g. `/non-existent-page`) returns HTTP status `404` and renders the custom 404 page.

## 3. Structured Data (Schema.org JSON-LD) Validation

- [ ] Test the live homepage and `/events` URL in [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/).
- [ ] Confirm zero errors for `WebSite`, `Church`, `PostalAddress`, `BreadcrumbList`, and `Event` schemas.
- [ ] Once official phone number, email address, logo, church exterior photograph, and verified GPS coordinates are received, update `src/data/churchInfo.ts` and `src/lib/structuredData.ts`, redeploy, and re-validate.

## 4. Google Search Console & Local SEO

- [ ] Verify domain ownership in **Google Search Console** (DNS TXT record recommended).
- [ ] Submit `https://<official-domain>/sitemap.xml` in Google Search Console under **Sitemaps**.
- [ ] Request indexing for key landing pages (`/`, `/worship`, `/about`, `/contact`, `/events`) using the **URL Inspection** tool.
- [ ] Update the church's **Google Business Profile** (*C.S.I St. John The Baptist Church, Coonoor*) with the official website URL, confirmed Sunday worship timings, official phone number, and approved sanctuary photographs.
- [ ] Ensure Name, Address, and Phone (NAP) consistency across the website, Google Business Profile, Facebook page (`@stjohnscnr`), and YouTube channel.

## 5. Final Performance & Quality Audits

- [ ] Run **Google Lighthouse** (Mobile & Desktop) against the live production URLs (`/`, `/about`, `/worship`, `/leadership`, `/gallery`, `/contact`) and record scores for Performance, Accessibility, Best Practices, and SEO.
- [ ] Check Core Web Vitals (LCP, INP, CLS) in Lighthouse and Google Search Console after traffic accumulates.
- [ ] Verify Tamil text (`CSI புனித யோவான் ஸ்நானகர் ஆலயம்`) renders cleanly on iOS, Android, macOS, and Windows.
