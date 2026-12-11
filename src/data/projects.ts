export interface EeatEvaluation {
  experience: string;
  expertise: string;
  authoritativeness: string;
  trustworthiness: string;
}

export interface AuditStep {
  step: string;
  detail: string;
}

export interface FreeToolEntry {
  tool: string;
  usage: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "Local Business SEO Audit" | "Personal Portfolio Audit";
  clientType: string;
  isPlaceholder: boolean;
  liveUrl: string;
  screenshot: string;
  screenshotAlt: string;
  shortDescription: string;
  objectives: string[];
  seoStrategy: string[];
  onPageImprovements: string[];
  technicalImplementations: string[];
  auditStepsFollowed?: AuditStep[];
  freeToolsUsed?: FreeToolEntry[];
  blackHatAndSpamRisks?: string[];
  eeatEvaluation?: EeatEvaluation;
  uxAndVisualFindings?: string[];
  metaOptimizationExample: {
    beforeTitle: string;
    afterTitle: string;
    beforeDescription: string;
    afterDescription: string;
  };
  structureImprovements: string[];
  toolsUsed: string[];
  verifiedResults: string;
  caseStudy: {
    overview: string;
    initialRequirements: string[];
    challengesIdentified: string[];
    seoAnalysis: string;
    keywordStrategy: string;
    onPageWork: string[];
    technicalImprovements: string[];
    websiteOptimization: string[];
    finalImplementation: string;
    verifiedOutcomesAndLessons: string[];
  };
}

// =============================================================================
// PROJECTS & CASE STUDIES
// =============================================================================
export const projectsData: ProjectItem[] = [
  {
    slug: "beautywares-coimbatore-tiles-seo-audit",
    title: "Local Tiles Showroom Live SEO Audit — BeautyWares (Coimbatore)",
    category: "Local Business SEO Audit",
    clientType: "Beauty Wares — Tiles & Sanitaryware Showroom (Ganapathy, Coimbatore, Tamil Nadu)",
    isPlaceholder: false,
    liveUrl: "https://beautywares.in/",
    screenshot: "/images/case-study-beautywares.svg",
    screenshotAlt:
      "Live technical, local SEO, JSON-LD schema, and E-E-A-T audit summary for beautywares.in in Coimbatore",
    shortDescription:
      "End-to-end live technical, on-page, schema, E-E-A-T, and Coimbatore Local SEO audit of beautywares.in—identifying a 4.50 MB JS bundle, CSR empty shell, Soft 404s, 5 broken JSON-LD blocks, NAP conflicts, and unedited template copy using free tools.",
    objectives: [
      "Audit beautywares.in across HTTP/HTTPS redirects, raw pre-JS HTML, crawlability, bundle weight, JSON-LD schema, and mobile UX.",
      "Evaluate Local SEO consistency (Name, Address, Phone, Hours, Map, Brands) for Coimbatore tile and sanitaryware searches.",
      "Deliver a prioritized P0/P1/P2 remediation roadmap using zero paid enterprise tools and zero fabricated metrics.",
    ],
    seoStrategy: [
      "Move from a 1,742-byte Client-Side Rendered (CSR) React shell with a blocking preloader to pre-rendered HTML with clean canonical URLs and complete sitemap coverage.",
      "Standardize Coimbatore NAP + operating hours across header/footer/contact/schema and replace invalid JSON-LD with verified LocalBusiness / HomeAndConstructionBusiness markup.",
    ],
    onPageImprovements: [
      "Enforce 1 visible <h1> per page (fix 4 H1s on / including 3 hidden empty H1s, 2 H1s on /about, and 6 empty H2s + 3 empty H3s).",
      "Remove unedited template copy ('employee wellbeing needs' on /contact, 'restricted movement in the restroom' under Laying Aids) and blank metric counters ('+ Happy Clients').",
      "Add descriptive alt text and explicit width/height dimensions across all 177 images (100 currently missing alt or alt='') and fix subpage badge typo ('WHERE BEAUTY WEARS').",
    ],
    technicalImplementations: [
      "Pre-render/SSR core routes and split the 4,495,482-byte (~4.50 MB) JS bundle + 691,591-byte CSS; remove redundant jQuery 3.6.0 and the 500ms setInterval DOM-removal hotfix.",
      "Return true HTTP 404 status on non-existent URLs instead of HTTP 200 Soft 404s, and fix broken API/detail routes (/api/static/blog/undefined returning 404; empty /category-list/... and August 2026 blog pages).",
      "Repair all 5 JSON-LD blocks (replace invalid @type 'Tile Shop', fix 21:30-19:30 hours and mismatched phone 8071912327, remove homepage NewsArticle with blank author/publisher, fix Organization legalName & PostalAddress).",
      "Expand sitemap.xml beyond 8 pages to include clean category, brand, and article URLs without raw MongoDB IDs, trailing hyphens, or unencoded '&'; remove duplicate meta robots tags and fix favicon MIME type.",
    ],
    auditStepsFollowed: [
      {
        step: "Step 1 — HTTP, Redirects & Server Response Audit",
        detail:
          "Tested http://, http://www., https://www., and https://beautywares.in/ with manual redirect tracing (verified 301 canonicalization to https://beautywares.in/ in 202–404 ms on Nginx) plus Soft 404 testing on non-existent paths.",
      },
      {
        step: "Step 2 — Crawl Files & Raw Pre-JS HTML Inspection",
        detail:
          "Checked robots.txt, sitemap.xml, sitemap_index.xml, and raw HTML (1,742-byte CSR <div id='root'></div> shell), uncovering the jQuery 3.6.0 script and infinite 500ms setInterval DOM mutation script.",
      },
      {
        step: "Step 3 — Asset Weight & Performance Profiling",
        detail:
          "Measured exact JS (4.50 MB) and CSS (692 KB) payload sizes and attempted Google PageSpeed Insights API checks (returned HTTP 429 rate limit—recorded transparently without inventing scores).",
      },
      {
        step: "Step 4 — Headless Browser DOM, Sub-Route & Mobile Audit",
        detail:
          "Inspected /, /category, /about, /blogmain, /contact, category-detail, brand-detail, and blog-detail routes at 1280×800 and 390×844 for headings, 177 images, JSON-LD validity, console errors, and 4xx network failures.",
      },
      {
        step: "Step 5 — Coimbatore Local SEO & E-E-A-T Verification",
        detail:
          "Cross-checked Name, Address, Phone numbers, opening hours, Google Map embed, social links, stocked brands, and trust/policy pages across header, drawer, footer, subpages, and JSON-LD.",
      },
    ],
    freeToolsUsed: [
      {
        tool: "Node.js Fetch HTTP & Redirect Inspector",
        usage:
          "Checked 301 redirect chains, response latency, Nginx headers, robots.txt, sitemap.xml, Soft 404 behavior, and exact JS/CSS byte weights.",
      },
      {
        tool: "Raw Pre-JS HTML Source Audit",
        usage:
          "Evaluated what search bots see before JavaScript runs (1,742-byte empty shell, inline scripts, and pre-hydration title).",
      },
      {
        tool: "Headless Browser (Chromium CDP) DOM & Network Inspector",
        usage:
          "Audited post-JS headings, 177 <img> tags, 5 JSON-LD blocks, sub-routes, 404 API errors, and 390×844 mobile viewport overflow.",
      },
      {
        tool: "Google PageSpeed Insights API (Rate-Limited Check)",
        usage:
          "Attempted automated mobile/desktop PSI run; returned HTTP 429 without API key, so payload weight and preloader delay were documented directly instead.",
      },
    ],
    blackHatAndSpamRisks: [
      "Unintentional Schema & Content Mismatch: Homepage outputs a NewsArticle JSON-LD block with empty author/publisher strings and whitespace logo URL alongside an invalid @type 'Tile Shop' schema with conflicting phone/hours.",
      "Duplicate / Empty Indexable Routes & Soft 404s: Invalid URLs return HTTP 200 and empty category/blog-detail routes render blank shells—risking soft-404 and thin-content quality dilution.",
      "Duplicate Carousel Headings: Repeated category <h2> tags and 3 hidden empty <h1> tags dilute semantic clarity.",
    ],
    eeatEvaluation: {
      experience:
        "Showroom claims 20,000 sq. ft. across 5 floors and 40+ years, yet omits real showroom floor photos, stocked brand logos on /brands/..., and leaves '+ Happy Clients' counters blank on / and /team.",
      expertise:
        "Older blog posts (Sep 2025) contain detailed guides, but newer top posts (dated Aug 2026) fail to load, and category/contact pages still contain leftover healthcare/HR template copy.",
      authoritativeness:
        "Invalid @type 'Tile Shop' schema, broken Instagram URL ('hhttps://...'), generic root Twitter/LinkedIn footer links, and a free Gmail address (retail.beautywares@gmail.com) weaken brand entity authority.",
      trustworthiness:
        "Has Coimbatore Google Map embed and Privacy Policy, but conflicts across 3 sets of opening hours, 2 address wordings, 3 phone numbers (2 visible vs 1 schema), and missing Terms & Conditions.",
    },
    uxAndVisualFindings: [
      "Full-screen black SVG preloader blocks first paint on page load until the 4.50 MB JS bundle hydrates.",
      "Desktop and mobile both hide all navigation behind a 30×30px 4-square icon with no semantic <header> or <nav> landmarks.",
      "Circular 'CRAFTING SURFACES...' hero badge is clipped at the bottom of the 1280×800 fold; /about renders an unconfigured 00-00-00-00 countdown timer.",
    ],
    metaOptimizationExample: {
      beforeTitle: "BeautyWares (pre-JS) -> Best Tiles Showroom in Coimbatore | BeautyWares (post-JS)",
      afterTitle: "Tiles & Sanitaryware Showroom in Coimbatore | Beauty Wares",
      beforeDescription:
        "No meta description or canonical tag in raw pre-JS HTML; duplicate meta robots tags post-JS.",
      afterDescription:
        "Pre-rendered HTML with unique title, meta description, canonical URL, and validated HomeAndConstructionBusiness JSON-LD per route.",
    },
    structureImprovements: [
      "Replace raw MongoDB IDs, trailing hyphens, and '&' in category/blog URLs with clean lowercase slugs and include all valid URLs in sitemap.xml.",
      "Expose crawlable semantic <header>/<nav> links on desktop and fix footer social URLs + Coimbatore NAP consistency.",
    ],
    toolsUsed: [
      "Node.js HTTP & Redirect Inspector",
      "Raw HTML Source Audit",
      "Headless Browser DOM & Network Audit",
      "Schema.org & Local SEO Checklist",
    ],
    verifiedResults:
      "Live Audit Completed (December 2026) — Observed 301 HTTPS redirects OK (202–404 ms), 1,742B CSR shell, 4.50 MB JS + 692 KB CSS, Soft 404s (HTTP 200 on missing paths), 100/177 missing img alt, 5 invalid/mismatched JSON-LD blocks, 1 API 404, and 3 conflicting business hours. Prioritized P0/P1/P2 roadmap delivered.",
    caseStudy: {
      overview:
        "A real-world technical, on-page, Local SEO (Coimbatore), structured data, and E-E-A-T audit of Beauty Wares (https://beautywares.in/), a tiles and sanitaryware showroom in Ganapathy, Coimbatore. Conducted entirely with free diagnostic tools to uncover hidden crawl, speed, schema, and trust barriers.",
      initialRequirements: [
        "Verify crawlability, HTTPS canonicalization, sitemap/robots configuration, and asset efficiency.",
        "Evaluate Coimbatore local visibility signals (NAP consistency, hours, brands, map, schema) and E-E-A-T trust.",
      ],
      challengesIdentified: [
        "1,742-byte CSR shell paired with a 4.50 MB JS bundle, jQuery 3.6.0, blocking preloader, and 500ms setInterval DOM hack.",
        "Soft 404 HTTP 200 responses on invalid URLs, empty dynamic category/blog-detail routes, and a 404 backend API call.",
        "5 JSON-LD blocks with invalid @type ('Tile Shop'), inverted hours (21:30–19:30), mismatched phone, and homepage NewsArticle errors.",
        "Unedited template text on /contact and Laying Aids, broken 'hhttps://' Instagram link, 100/177 images missing alt, and inconsistent Coimbatore NAP.",
      ],
      seoAnalysis:
        "Tested all 4 HTTP/HTTPS/www variants, robots.txt, sitemap.xml (8 URLs), 9 route status codes, exact JS/CSS byte weights, and rendered DOM across desktop (1280×800) and mobile (390×844).",
      keywordStrategy:
        "Align homepage with 'Tiles & Sanitaryware Showroom in Coimbatore', give each tile collection (/wall-tiles, /floor-tiles, /sanitaryware) clean slug URLs, and highlight stocked brands for high-intent local buyer searches.",
      onPageWork: [
        "Enforce single H1 per page, remove empty headings, replace leftover HR/accessibility template copy, and add descriptive alt attributes across all product/showroom images.",
      ],
      technicalImprovements: [
        "Pre-render/SSR static HTML, code-split the 4.50 MB bundle, remove jQuery and the 500ms setInterval script, return true HTTP 404s, fix JSON-LD schemas, and expand sitemap.xml.",
      ],
      websiteOptimization: [
        "Add explicit width/height on images to prevent CLS, remove blocking preloader overlay, and expose clean <nav> links instead of hiding desktop nav behind a 30px drawer icon.",
      ],
      finalImplementation:
        "Delivered a P0 (SSR/bundle split, Soft 404s, broken routes, JSON-LD) -> P1 (H1/alt fixes, template copy cleanup, Coimbatore NAP/hours/social fix, full sitemap) -> P2 (stocked brand pages, showroom proof, FAQ AEO) action plan.",
      verifiedOutcomesAndLessons: [
        "Verified directly on live site; PageSpeed Insights API returned HTTP 429 rate-limit so no Lighthouse score was guessed—bundle weight and preloader blocking were measured directly instead.",
        "Key lesson: Local showrooms often lose organic visibility not from lack of products, but from heavy single-bundle SPAs, copy-pasted template text, and conflicting NAP/schema signals.",
      ],
    },
  },
  {
    slug: "swathika-janakiraman-portfolio-seo-audit",
    title: "Digital Marketing Portfolio Build & Live SEO Audit — Swathika Janakiraman",
    category: "Personal Portfolio Audit",
    clientType: "Swathika Janakiraman — Digital Marketer, Content & SMM Specialist (Chennai, India • Built Nov 2026)",
    isPlaceholder: false,
    liveUrl: "https://swathika1993.github.io/portfolio-S/",
    screenshot: "/images/case-study-swathika.svg",
    screenshotAlt:
      "Live portfolio build and technical SEO, schema, and UX audit findings for swathika1993.github.io/portfolio-S/",
    shortDescription:
      "Designed, developed, and deployed a responsive personal portfolio on GitHub Pages in November 2026 for a Chennai Digital Marketer & SMM Specialist—plus conducted a follow-up live technical SEO, AEO, and UX audit to plan next-stage SSR, sitemap, and schema refinements.",
    objectives: [
      "Audit a live personal portfolio on GitHub Pages across raw HTML crawlability, metadata, schema, E-E-A-T, and mobile UX.",
      "Identify concrete technical gaps holding back search indexing, link previews, and answer-engine retrieval.",
      "Provide practical, prioritized improvements while preserving the creator's authentic personal voice.",
    ],
    seoStrategy: [
      "Shift from a single-page Client-Side Rendered (CSR) shell to pre-rendered static HTML with dedicated crawlable URLs for work, posters, and articles.",
      "Align structured data strictly with visible DOM content and resolve missing canonical, sitemap, and Open Graph assets.",
    ],
    onPageImprovements: [
      "Replace 3 generic 'View Focus on LinkedIn' links and duplicate lnkd.in URLs (reused across separate insight cards) with unique project/article pages or distinct source links.",
      "Fix visible copy typo in H3 ('Why 90% if B2B Buyers...' -> 'of B2B Buyers') and display actual issuing organization names on the 5 certification cards instead of generic 'LinkedIn / Issuing Platform'.",
      "Add a visible FAQ section matching the existing FAQPage schema—or remove FAQPage schema until visible Q&As exist on the page.",
    ],
    technicalImplementations: [
      "Pre-render HTML at build time (SSG) instead of shipping an empty '<div id=\"app\"></div>' body pre-JS so crawlers and AI retrievers read content immediately.",
      "Add '/portfolio-S/robots.txt' and '/portfolio-S/sitemap.xml' (both currently return HTTP 404).",
      "Add '<link rel=\"canonical\" href=\"https://swathika1993.github.io/portfolio-S/\">', 'og:url', 'og:image', and a favicon link; remove obsolete '<meta name=\"keywords\">'.",
      "Add explicit width/height attributes to all 9 visible <img> tags, remove the hidden empty 10th <img> tag, and add 'url' to Person JSON-LD.",
    ],
    auditStepsFollowed: [
      {
        step: "Step 1 — Raw Pre-JS HTML & Crawl Endpoint Check",
        detail:
          "Fetched raw server HTML (4,601 bytes) and tested /portfolio-S/robots.txt and /portfolio-S/sitemap.xml (both returned HTTP 404).",
      },
      {
        step: "Step 2 — Headless Browser DOM & Mobile Viewport Audit",
        detail:
          "Evaluated rendered headings (1 h1, 7 h2, 33 h3), 10 <img> nodes, 26 external links, JSON-LD alignment, and 390×844 mobile horizontal overflow.",
      },
      {
        step: "Step 3 — AEO, Schema & UX Review",
        detail:
          "Identified FAQPage schema without visible FAQ UI, sticky header z-index overlap, cropped posters, and duplicate article links.",
      },
    ],
    freeToolsUsed: [
      {
        tool: "Node.js Fetch Raw HTML & Status Inspector",
        usage: "Verified CSR empty <div id='app'></div> body and HTTP 404 on robots.txt and sitemap.xml.",
      },
      {
        tool: "Headless Browser DOM & Visual Audit",
        usage: "Audited all 41 headings, image alt/dimensions, link targets, z-index bugs, and mobile responsiveness.",
      },
    ],
    blackHatAndSpamRisks: [
      "Unintentional Schema-Content Mismatch: The <head> outputs FAQPage JSON-LD with 3 Q&As that are completely absent from the visible page—Google's structured data guidelines require markup to reflect visible page content.",
      "Obsolete Meta Keywords Tag: Includes '<meta name=\"keywords\">' stuffed with 12 phrases; while not a penalty on its own, it signals outdated SEO practices to technical reviewers.",
    ],
    eeatEvaluation: {
      experience:
        "Shows creative poster work and campaign themes, though 3 posters are cropped at the edges and one displays third-party agency branding ('www.praharsdigital.com'), which muddies personal attribution.",
      expertise:
        "Strong domain focus (13+ years people background + SMM/content strategy), weakened slightly by duplicate LinkedIn links across different insight cards and an H3 typo.",
      authoritativeness:
        "Good Person JSON-LD with Chennai PostalAddress and LinkedIn sameAs, but lacks a downloadable Resume/CV, dedicated case study pages, and named certification issuers.",
      trustworthiness:
        "Clear name, Chennai location, and direct mailto email; improving sticky header overlap and external credential naming will strengthen first-impression trust.",
    },
    uxAndVisualFindings: [
      "Sticky Header Z-Index Bug: On scroll (desktop and mobile), portfolio cards and poster images render in front of the sticky <header>, hiding 'Swathika Janakiraman'.",
      "Poster Cropping & Attribution: Poster 2.png cuts off embedded headline text ('...d Generation'), and poster 3.png crops near the top while showing third-party branding.",
      "Floating '↑ Top' Button Overlap: Overlaps bottom-right poster imagery and card text on scroll.",
      "Zero <nav> Landmarks & Unbalanced Grid: No header navigation links for jumping to sections, and 3 campaign cards in a 2-column grid leave an empty slot.",
    ],
    metaOptimizationExample: {
      beforeTitle: "Swathika Janakiraman | Digital Marketer, Content & SMM Specialist | Chennai",
      afterTitle: "Swathika Janakiraman | Content, SMM & Employer Branding — Chennai",
      beforeDescription:
        "Missing canonical, missing og:url, missing og:image, and empty <body><div id='app'></div></body> pre-JS.",
      afterDescription:
        "Keep the strong existing meta description, pair it with canonical + og:image + pre-rendered HTML body + sitemap.xml + robots.txt.",
    },
    structureImprovements: [
      "Add a clean <nav> with anchor or route links (About, Campaigns, Posters, Insights, Certifications, Contact) and fix header z-index (z-50).",
      "Add a dedicated Resume/CV download button and separate case study breakdowns for each of the 3 main campaigns.",
    ],
    toolsUsed: [
      "Direct Raw HTML & HTTP Inspection",
      "Headless Browser DOM Audit (1280×800 & 390×844)",
      "JSON-LD Schema Inspection",
      "On-Page & E-E-A-T Evaluation",
    ],
    verifiedResults:
      "Live Audit Completed (December 2026) — Observed HTTP 200 on main page, HTTP 404 on robots.txt & sitemap.xml, 1 h1 / 7 h2 / 33 h3, 9 visible images + 1 empty img, 0 console errors, 0 mobile horizontal overflow at 390×844. Remediation items documented for site owner.",
    caseStudy: {
      overview:
        "An end-to-end live SEO, AEO, E-E-A-T, and UX audit of Swathika Janakiraman's GitHub Pages portfolio (https://swathika1993.github.io/portfolio-S/). While the site communicates a warm Chennai-focused personal brand and clean mobile width, raw HTML inspection and live browser checks uncovered high-impact crawlability, schema, and UI polish opportunities.",
      initialRequirements: [
        "Evaluate both machine crawlability (pre-JS HTML, robots, sitemap, canonicals) and human UX/E-E-A-T perception.",
        "Document only directly observed findings—without exaggerating flaws or ignoring genuine strengths.",
      ],
      challengesIdentified: [
        "Pure Vite Client-Side Rendering leaves <div id='app'></div> empty in the initial HTTP response.",
        "Both /portfolio-S/robots.txt and /portfolio-S/sitemap.xml return HTTP 404, and <link rel='canonical'>, og:image, and favicon are missing.",
        "FAQPage JSON-LD exists in <head> with zero corresponding FAQ UI in the rendered page.",
        "Sticky header z-index, cropped poster edges, duplicate article links, and missing certification issuer names reduce polish.",
      ],
      seoAnalysis:
        "Inspected raw pre-JS HTML (4,601 bytes), HTTP status codes, JSON-LD blocks, all 41 headings, 10 <img> nodes, 26 external links, and mobile viewport behavior at 390×844.",
      keywordStrategy:
        "Preserve strong local positioning ('Digital Marketer', 'Content & SMM Specialist', 'Employer Branding', 'Chennai'), remove deprecated meta keywords, and give major focus areas dedicated indexable sections or routes.",
      onPageWork: [
        "Fix H3 typo ('if' -> 'of'), replace generic LinkedIn profile links on project/article cards with specific destination links, and name actual certificate issuers.",
        "Render a visible FAQ block if retaining FAQPage schema so structured data matches visible page text.",
      ],
      technicalImprovements: [
        "Pre-render static HTML (SSG/prerender plugin for Vite or Next.js static export) so all headings and text exist in raw HTML.",
        "Add robots.txt, sitemap.xml, self-referencing canonical tag, og:image, favicon, and explicit img width/height dimensions.",
      ],
      websiteOptimization: [
        "Raise sticky header z-index above scrolled cards, adjust poster container aspect-fit (object-contain or uncropped ratios), and offset the 'Back to top' button cleanly.",
      ],
      finalImplementation:
        "Delivered a prioritized P0 (Pre-render HTML, robots/sitemap, canonical, FAQ alignment) -> P1 (Header z-index, poster cropping, unique links, issuer names) -> P2 (OG image, img dimensions, Resume button) remediation plan.",
      verifiedOutcomesAndLessons: [
        "Strengths verified: en-IN locale, crisp meta title/description, solid Person schema base, zero console errors, and zero horizontal overflow on 390×844 mobile.",
        "Key lesson: Even a well-written single-page Vite portfolio loses crawl clarity and social preview polish when built purely client-side without robots.txt, sitemap.xml, canonicals, or schema-to-DOM alignment.",
      ],
    },
  },
];
