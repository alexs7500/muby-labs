# MUBY LABS — International Web Development & Custom Software Agency

**"Technology that transforms businesses."** / **"Tecnología que transforma negocios."**

Bilingual (`/en` and `/es`) Next.js App Router platform engineered for international web development, custom software, business automation, interactive concept demos, lead management, and international SEO/GEO readiness.

---

## Architecture Overview

```text
src/
├── app/
│   ├── [lang]/                # Localized EN & ES routes (/en, /es)
│   │   ├── services/          # Web Development, Custom Software, Business Automation
│   │   ├── solutions/         # Industry Solutions & Tech Stack
│   │   ├── portfolio/         # Concept & Demo Portfolio
│   │   ├── demos/             # Interactive navigable concept demos
│   │   │   ├── dental-clinic/
│   │   │   ├── inventory-system/
│   │   │   ├── ecommerce/
│   │   │   └── crm/
│   │   ├── about/             # Mission, Vision, Values & Approach
│   │   ├── blog/              # Editorial Blog & [slug] articles with BlogPosting JSON-LD
│   │   ├── contact/           # Intelligent Bilingual Quote Form
│   │   └── privacy|terms|cookies/
│   ├── admin/                 # Protected Admin Console & /admin/login
│   ├── api/
│   │   ├── leads/             # Validated, rate-limited quote submission endpoint
│   │   └── admin/             # Auth + Leads & CMS endpoints
│   ├── icon.svg               # Original geometric 'M' favicon
│   ├── robots.ts              # Robots policy (/admin & /api disallowed)
│   └── sitemap.ts             # Localized EN/ES sitemap with hreflang alternates
├── components/
│   ├── agency/                # Reusable UI components (Header, Footer, Hero, ContactForm, etc.)
│   ├── brand/                 # Original MUBY LABS typographic & geometric logo
│   └── demos/                 # Interactive functional demos
├── lib/
│   ├── config.ts              # Runtime env configuration & integration readiness checks
│   ├── i18n/                  # Strict EN & ES dictionaries + locale routing helpers
│   ├── security/              # Rate limiter & HMAC-SHA256 admin session auth
│   └── seo.ts                 # Localized metadata, hreflang, canonical, & JSON-LD builders
└── proxy.ts                   # Next.js 16 Proxy for root language redirect & /admin guard
supabase/
└── schema.sql                 # PostgreSQL tables & Row Level Security (RLS) policies
```

---

## Required Environment Variables

Copy `.env.example` to `.env.local` and configure the following variables (both locally and in Vercel Project Settings):

| Variable | Required For | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | SEO, Sitemap, Canonicals | Public production URL (e.g. `https://mubylabs.com`) |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Floating WhatsApp & Footer | Digits only with country code (no `+`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public Contact Email | Displayed in Footer & JSON-LD |
| `NEXT_PUBLIC_LINKEDIN_URL` | Footer Social Link | Company LinkedIn URL |
| `NEXT_PUBLIC_SUPABASE_URL` | Database Persistence | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public Supabase Client | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Server Lead Writes & Admin CMS | Server-only key (never expose to browser) |
| `RESEND_API_KEY` | Email Notifications | Resend API key (server-only) |
| `RESEND_FROM_EMAIL` | Email Sender | Verified Resend sender identity |
| `CONTACT_NOTIFICATION_EMAIL` | Admin Lead Alerts | Destination email for quote notifications |
| `ADMIN_USERNAME` | `/admin` Login | Administrative username |
| `ADMIN_PASSWORD` | `/admin` Login | Strong administrative password |
| `ADMIN_SESSION_SECRET` | Session Signing | High-entropy random secret (`openssl rand -hex 32`) |

---

## Local Setup & Verification

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the Supabase SQL migration in `supabase/schema.sql` inside your Supabase SQL Editor to create `leads`, `blog_posts`, `portfolio_projects`, `site_settings`, and RLS policies.
3. Configure `.env.local` using `.env.example`.
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Build for production:
   ```bash
   npm run build
   ```

---

## Deployment to Vercel

1. Connect the GitHub repository to Vercel (or run `vercel --prod`).
2. Add all environment variables from `.env.example` in **Vercel → Project Settings → Environment Variables**.
3. Deploy and verify `/en`, `/es`, `/sitemap.xml`, `/robots.txt`, `/admin/login`, and `POST /api/leads`.
