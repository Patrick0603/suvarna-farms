# Suvarna Farms — Premium Turmeric Commerce Platform

A production-ready Next.js 14 application for a single-farm turmeric brand.
Cinematic landing page · WhatsApp-first ordering · Simple farmer dashboard.

---

## What's inside

```
suvarna-farms/
├── app/
│   ├── layout.tsx              # Root layout + Inter/Fraunces fonts
│   ├── page.tsx                # Landing page (hero → contact)
│   ├── globals.css             # Tailwind + grain texture + marquee
│   └── dashboard/
│       ├── layout.tsx          # Sidebar shell
│       ├── page.tsx            # Overview + KPI cards + sales chart
│       ├── orders/page.tsx     # Orders table with filters + WhatsApp/Call
│       ├── inventory/page.tsx  # Stock with +/- adjusters + low-stock alerts
│       ├── customers/page.tsx  # Customer cards sorted by lifetime spend
│       └── offline/page.tsx    # Counter-style offline sale entry form
├── components/                 # Hero, Story, Products, Purity, etc.
├── data/                       # Products, testimonials, mock dashboard data
├── lib/                        # WhatsApp URL builder + classnames helper
├── public/images/              # 6 cinematic AI-generated brand photos
└── tailwind.config.ts          # Custom Suvarna palette (turmeric/forest/earth/cream)
```

---

## Run locally

```bash
cd suvarna-farms
cp .env.example .env.local      # Add your WhatsApp number
npm install
npm run dev                     # → http://localhost:3000
```

## Build & deploy (Vercel-ready)

```bash
npm run build
npm start
```

Already tested — clean production build, 9 static routes, **147 KB First Load JS** on the homepage.

---

## Environment variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | International format, no `+` (e.g. `919876543210`) |
| `NEXT_PUBLIC_PHONE_DISPLAY` | Pretty-printed phone for the UI |
| `NEXT_PUBLIC_BRAND_EMAIL` | Contact email |

Every WhatsApp CTA across the site uses `lib/whatsapp.ts` — change the number once, it propagates everywhere.

---

## Routes

| URL | Purpose |
|-----|---------|
| `/` | Public brand site — hero, story, 3 products, purity, testimonials, contact |
| `/dashboard` | Overview — new orders, weekly revenue, sales chart, quick actions |
| `/dashboard/orders` | Filterable orders list, WhatsApp/Call shortcuts per row |
| `/dashboard/inventory` | Stock units with +/− adjusters and low-stock alerts |
| `/dashboard/customers` | Customer cards with lifetime value and VIP badges |
| `/dashboard/offline` | Counter-style form to record cash/UPI walk-in sales |

---

## Design system

- **Fonts**: Fraunces (editorial serif headings) + Inter (UI body)
- **Palette**: turmeric (gold) · forest · earth · cream
- **Motion**: Framer Motion with cubic-bezier(0.22, 1, 0.36, 1) easing
- **Aesthetic**: Apple-level restraint × Aesop-level warmth × Patagonia authenticity

---

## Next steps (Phase 3)

1. Replace mock data in `/data/dashboard.ts` with Firebase / MongoDB queries
2. Wire `app/dashboard/offline/page.tsx` form submission to a real API route
3. Add authentication (NextAuth) — single user is fine, just lock `/dashboard/*`
4. Add `sitemap.xml` and `robots.txt` for SEO
5. Hook up Razorpay/UPI deep-link for in-WhatsApp payment confirmation

---

Built with care · Stone-ground, sun-cured, never adulterated.
