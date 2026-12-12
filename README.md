# CSI St. John the Baptist Church — Official Website (Next.js)

**Tamil Name:** CSI புனித யோவான் ஸ்நானகர் ஆலயம்  
**Denomination:** Church of South India (CSI), Coimbatore Diocese  
**Location:** Mount Road, Kumaran Nagar, Coonoor, The Nilgiris District, Tamil Nadu – 643102, India

---

## Technology Stack

- **Next.js 16 (App Router)** — Static pre-rendering (SSG) & Incremental Static Regeneration (ISR)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** (`@tailwindcss/postcss`)
- **Next.js Font Optimization** (`next/font/google`: Cormorant Garamond, Inter, Noto Sans Tamil)
- **Next.js Image Optimization** (`next/image` with AVIF/WebP)
- **Next.js Metadata API** + Schema.org JSON-LD (`WebSite`, `Church`, `PostalAddress`, `BreadcrumbList`, `Event`)
- **Lucide React** (icons)
- **Framer Motion** (progressive, reduced-motion-aware reveals)

This is a frontend-only architecture without a backend or database, designed for fast static delivery, strong local SEO, and straightforward future CMS integration.

---

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node v22.13.0)
- npm 10+

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` for local configuration:

```bash
cp .env.example .env.local
```

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Confirmed official production HTTPS URL (no trailing slash), e.g. `https://stjohnschurchcoonoor.org`. Localhost and preview URLs are rejected automatically. | *(empty)* |
| `NEXT_PUBLIC_ENABLE_INDEXING` | Explicit switch (`true`) to allow search engine indexing. Requires a valid production `NEXT_PUBLIC_SITE_URL`. | `false` |

### Development & Production Commands

```bash
# Start local development server (http://localhost:3000)
npm run dev

# Run TypeScript type checking
npm run typecheck

# Run ESLint
npm run lint

# Build production bundle
npm run build

# Start production server (http://localhost:3000)
npm run start
```

---

## Project Architecture

```text
├── public/
│   └── images/
│       ├── branding/       # Reserved for official church logo
│       ├── church/         # Reserved for exterior, interior, Centenary Hall photos
│       ├── committee/      # Available Pastorate Committee portraits
│       ├── events/         # Reserved for event photographs & posters
│       ├── history/        # Reserved for archival photographs
│       ├── leadership/     # Presbyter-in-Charge portrait (& future office bearers)
│       └── ministries/     # Sunday School & Youth Fellowship photographs
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, next/font, global Metadata, WebSite & Church JSON-LD
│   │   ├── globals.css         # Tailwind v4 @theme design tokens, dialog & drawer styles
│   │   ├── page.tsx            # Homepage (ISR: 1 hour)
│   │   ├── about/page.tsx      # About Us & Historical Timeline (Static)
│   │   ├── worship/page.tsx    # Worship & Services (Static)
│   │   ├── ministries/page.tsx # Ministries & Fellowship (Static)
│   │   ├── leadership/page.tsx # Leadership & Pastorate Committee (Static)
│   │   ├── events/page.tsx     # Events & Programs (ISR: 1 hour)
│   │   ├── gallery/page.tsx    # Photo Gallery (Static wrapper + interactive lightbox)
│   │   ├── contact/page.tsx    # Contact Us & Directions (Static)
│   │   ├── not-found.tsx       # Custom 404 page
│   │   ├── sitemap.ts          # Dynamic XML sitemap (/sitemap.xml)
│   │   └── robots.ts           # Dynamic robots rules (/robots.txt)
│   ├── components/             # Navbar, Footer, PageHero, Reveal, MediaPlaceholder, GalleryClient, JsonLd
│   ├── data/                   # Centrally managed structured church content
│   │   ├── churchInfo.ts       # Parish identity, address, contact details, social links, nav
│   │   ├── committee.ts        # Structured Pastorate Committee portrait records
│   │   ├── events.ts           # Events & automatic upcoming/TBA/past categorization
│   │   ├── gallery.ts          # Gallery categories & photographs
│   │   ├── history.ts          # Historical chronicle, timeline, architecture, Centenary Hall
│   │   ├── leadership.ts       # Presbyter, Secretary, Treasurer, Committee overview, Coordinators
│   │   ├── ministries.ts       # All six church ministries
│   │   └── worship.ts          # Sunday timings, Holy Communion, monthly & seasonal services
│   └── lib/
│       ├── siteConfig.ts       # Centralized site URL, indexing guard, and brand configuration
│       ├── seo.ts              # Next.js Metadata API helper with canonical & robots logic
│       └── structuredData.ts   # Schema.org JSON-LD generators
├── .env.example                # Environment variable template
├── PENDING_CONTENT.md          # Checklist of pending assets & administrative confirmations
├── SEO_CHECKLIST.md            # Production SEO launch checklist
└── README.md
```

---

## SEO, Sitemap & Robots Configuration

- **Metadata**: Every page exports unique `title` (using the template `%s | CSI St. John the Baptist Church, Coonoor`), `description`, Open Graph metadata, and indexing directives via `src/lib/seo.ts`.
- **Canonical URLs**: Generated automatically only when `NEXT_PUBLIC_SITE_URL` is configured to a valid production `https://` domain (never emitted for localhost or preview URLs).
- **Sitemap (`/sitemap.xml`)**: Dynamically generated by `src/app/sitemap.ts` for all 8 public routes once `NEXT_PUBLIC_SITE_URL` is set.
- **Robots (`/robots.txt`)**: Dynamically generated by `src/app/robots.ts`. Defaults to `Disallow: /` on local, staging, and preview deployments. Crawling and sitemap references are enabled only when **both** `NEXT_PUBLIC_SITE_URL` (valid production HTTPS domain) and `NEXT_PUBLIC_ENABLE_INDEXING=true` are configured.
- **Structured Data**: JSON-LD is rendered server-side in initial HTML (`WebSite` and `Church` globally, `BreadcrumbList` on inner pages, and `Event` on `/events` for confirmed dated events).

---

## Updating Church Content & Configuring the Production Domain

1. **Design Tokens**: Edit colour tokens in `src/app/globals.css` (`@theme inline`).
2. **Church Information & Contact Details**: Update `src/data/churchInfo.ts`. Fields currently `null` (`logoPath`, `establishedYear`, `heroImagePath`, `phone`, `email`, `officeHours`) automatically appear in the UI and JSON-LD once populated.
3. **Worship Timings**: Edit `src/data/worship.ts`.
4. **Events**: Edit `src/data/events.ts`. Events with ISO `YYYY-MM-DD` dates are automatically categorized as upcoming or past and emitted as `Event` JSON-LD.
5. **Committee Members**: Update `name` and `designation` in `src/data/committee.ts` once confirmed by the church administration.
6. **Production Domain & Deployment**:
   - Deploy to Vercel, Netlify, or any Node.js hosting platform supporting Next.js 16 (`npm run build` / `npm run start`).
   - Set `NEXT_PUBLIC_SITE_URL=https://<official-domain>` and `NEXT_PUBLIC_ENABLE_INDEXING=true` in production environment variables.
   - Follow `SEO_CHECKLIST.md` to verify Search Console, submit `/sitemap.xml`, and update Google Business Profile.
