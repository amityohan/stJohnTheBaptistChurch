# CSI St. John the Baptist Church — Official Website (Initial Draft)

**Tamil Name:** CSI புனித யோவான் ஸ்நானகர் ஆலயம்  
**Denomination:** Church of South India (CSI), Coimbatore Diocese  
**Location:** Mount Road, Kumaran Nagar, Coonoor, The Nilgiris District, Tamil Nadu – 643102, India

---

## Technology Stack

- **React 19** + **TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router v7**
- **Lucide React** (icons)
- **Framer Motion** (subtle, reduced-motion-aware scroll reveals)

This is a frontend-only initial draft structured for clean future CMS or backend integration.

---

## Getting Started

### Prerequisites

- Node.js 20+ (tested on Node v22.13.0)
- npm 10+

### Installation & Local Development

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite (typically `http://localhost:5173`).

### Type Checking & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Project Structure

```text
├── public/
│   ├── robots.txt
│   └── images/
│       ├── branding/       # Reserved for official church logo
│       ├── church/         # Reserved for exterior, interior, Centenary Hall photos
│       ├── committee/      # Available Pastorate Committee portraits
│       ├── events/         # Reserved for event photographs & posters
│       ├── history/        # Reserved for archival photographs
│       ├── leadership/     # Presbyter-in-Charge portrait (& future office bearers)
│       └── ministries/     # Sunday School & Youth Fellowship photographs
├── src/
│   ├── components/         # Shared Layout, Navbar (+ mobile drawer), Footer, PageHero, Reveal, MediaPlaceholder
│   ├── data/               # Centrally managed structured content files
│   │   ├── churchInfo.ts   # Parish identity, address, contact details, social links, nav
│   │   ├── committee.ts    # Structured Pastorate Committee portrait records
│   │   ├── events.ts       # Events & automatic upcoming/TBA/past categorization
│   │   ├── gallery.ts      # Gallery categories & photographs
│   │   ├── history.ts      # Historical chronicle, timeline, architecture, Centenary Hall
│   │   ├── leadership.ts   # Presbyter, Secretary, Treasurer, Committee overview, Coordinators
│   │   ├── ministries.ts   # All six church ministries
│   │   └── worship.ts      # Sunday timings, Holy Communion, monthly & seasonal services
│   ├── hooks/
│   │   └── usePageMeta.ts  # Page-specific document title & meta description updates
│   ├── pages/              # Home, About, Worship, Ministries, Leadership, Events, Gallery, Contact
│   ├── App.tsx             # Route definitions
│   ├── index.css           # Design tokens (@theme), typography, native dialog & drawer styles
│   └── main.tsx            # Application entry point
├── PENDING_CONTENT.md      # Complete checklist of pending assets & administrative confirmations
└── README.md
```

---

## Updating Content & Branding

- **Design Tokens:** Edit colour and typography tokens in `src/index.css` (`@theme`).
- **Parish Information & Contact Details:** Edit `src/data/churchInfo.ts`. Unavailable fields (`logoPath`, `establishedYear`, `phone`, `email`, `officeHours`, `heroImagePath`) are gracefully handled and automatically appear once populated.
- **Worship Timings:** Edit `src/data/worship.ts`.
- **Committee Identities:** Update `name` and `designation` in `src/data/committee.ts` once confirmed by the church administration.
- **Pending Items:** See `PENDING_CONTENT.md` for a full inventory of awaiting assets and confirmations.
