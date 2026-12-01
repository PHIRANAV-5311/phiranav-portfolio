# SEO & AEO Personal Portfolio Website

A minimalist, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **GSAP**, tailored for a professional transitioning from **DevOps & Technical Operations** into **Digital Marketing & Search Engine Optimization (India — English)**.

> **Hosting Status:** Built for **local development and review first**. No Git repository, GitHub Actions workflow, or public hosting has been configured yet. GitHub Pages deployment will only be configured after you explicitly say: `"Let's host this portfolio."`

---

## Quick Start (Local Development)

1. **Install dependencies** (already installed if `node_modules` exists):
   ```bash
   npm install
   ```
2. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.
3. **Production static build check:**
   ```bash
   npm run build
   ```
   Generates static HTML, CSS, JS, `sitemap.xml`, `robots.txt`, and `404.html` inside `out/`.

---

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── resume.pdf                     # Replace with your personal Resume PDF
│   └── images/                        # Replace profile & project screenshot SVGs
├── src/
│   ├── app/                           # App Router pages & metadata
│   │   ├── page.tsx                   # Home (/)
│   │   ├── about/page.tsx             # Career transition & timeline (/about)
│   │   ├── services/                  # Services hub + 5 dedicated subpages
│   │   ├── skills/page.tsx            # Interactive skills & tools matrix (/skills)
│   │   ├── projects/page.tsx          # Filterable portfolio builds (/projects)
│   │   ├── case-studies/              # Case studies hub + 10-step detail pages
│   │   ├── blog/                      # Insights hub + 10 AEO-ready articles
│   │   ├── contact/page.tsx           # Validated inquiry form + links (/contact)
│   │   ├── sitemap.ts                 # Build-time XML sitemap
│   │   ├── robots.ts                  # Build-time robots.txt
│   │   └── not-found.tsx              # Custom 404 page
│   ├── components/                    # Reusable UI, navigation, theme & GSAP motion
│   ├── data/                          # Centralized editable content files
│   │   ├── site.ts                    # Name, USP, email, social links, endpoints
│   │   ├── skills.ts                  # Categorized skills & tools
│   │   ├── services.ts                # 5 services + 10-step SEO work process
│   │   ├── projects.ts                # Projects & 10-part case studies
│   │   ├── blog.ts                    # 10 blog articles & categories
│   │   ├── timeline.ts                # 7-stage DevOps-to-SEO career timeline
│   │   └── aeo.ts                     # Question-based direct-answer AEO block
│   └── lib/seo.ts                     # Canonical URL, OG, and JSON-LD schema builders
├── docs/                              # Research, audits, setup & tracking docs
│   ├── competitor-research-report.md
│   ├── keyword-mapping.md
│   ├── content-strategy.md
│   ├── seo-audit-report.md
│   ├── aeo-audit-report.md
│   ├── analytics-gsc-setup.md
│   ├── monthly-tracking-template.md
│   └── customization-guide.md
├── .env.example                       # Optional analytics, GSC & form endpoint vars
├── next.config.ts                     # Configured with output: "export" for static readiness
└── package.json
```

---

## Editable Configuration

Before deploying live, update your personal information in `src/data/site.ts`, replace `public/images/profile-placeholder.svg` and `public/resume.pdf`, and review `docs/customization-guide.md`.

## Environment Variables (`.env.local`)

Copy `.env.example` to `.env.local` when you have a live domain and tracking accounts:
- `NEXT_PUBLIC_SITE_URL` — Live canonical domain (e.g., `https://yourdomain.in`)
- `NEXT_PUBLIC_CONTACT_ENDPOINT` — Formspree, Web3Forms, or webhook endpoint URL
- `NEXT_PUBLIC_GA4_MEASUREMENT_ID` — Google Analytics 4 `G-XXXXXXXXXX` ID
- `NEXT_PUBLIC_GSC_VERIFICATION` — Google Search Console verification token
- `NEXT_PUBLIC_BING_VERIFICATION` — Bing Webmaster Tools verification token
