export interface EeatEvaluation {
  experience: string;
  expertise: string;
  authoritativeness: string;
  trustworthiness: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: "E-Commerce SEO Audit" | "Personal Portfolio Audit" | "Technical SEO";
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
// Case Study #1 is an illustrative pre-launch E-Commerce audit scenario (zero
// fabricated metrics). Case Study #2 is a live diagnostic audit of Swathika's
// public portfolio URL based on directly observed HTML, crawl, and DOM checks.
// =============================================================================
export const projectsData: ProjectItem[] = [
  {
    slug: "ecommerce-startup-seo-blackhat-eeat-audit",
    title: "Fresh Indian D2C E-Commerce Store: Flaws, Black-Hat Risks & E-E-A-T Audit",
    category: "E-Commerce SEO Audit",
    clientType: "Early-Stage Indian D2C Store (Illustrative Pre-Launch Scenario)",
    isPlaceholder: true,
    liveUrl: "",
    screenshot: "/images/case-study-ecommerce.svg",
    screenshotAlt:
      "Diagnostic overview of a fresh Indian D2C e-commerce store highlighting technical flaws, black-hat SEO spam risks, and E-E-A-T trust gaps",
    shortDescription:
      "Original pre-launch diagnostic audit for a newly launched Indian e-commerce business—identifying crawl traps, dangerous black-hat SEO shortcuts, E-E-A-T trust deficiencies, and a clean technical remediation roadmap.",
    objectives: [
      "Audit a fresh e-commerce storefront before paid ads or organic scaling begin.",
      "Eliminate black-hat and spam-policy risks that can trigger Google manual actions.",
      "Strengthen E-E-A-T trust signals essential for new Indian online shoppers and search engines.",
    ],
    seoStrategy: [
      "Separate indexable category and product pages from non-indexable filter/sort parameters to protect crawl efficiency.",
      "Build transactional category intent paired with authentic buyer guides and transparent Indian business policies.",
    ],
    onPageImprovements: [
      "Replace keyword-stuffed SKU titles with clean '[Brand] [Product Type] — [Key Material/Use]' patterns.",
      "Rewrite copied supplier product blurbs into original descriptions with sizing, care, and real usage details.",
      "Create unique meta titles, descriptions, and H1s per collection rather than duplicating across paginated pages.",
    ],
    technicalImplementations: [
      "Add self-referencing canonicals on primary collection/product URLs and block or canonicalize '?sort=', '?color=', and '?price=' combinations.",
      "Generate a clean XML sitemap containing only 200-status canonical collections and products (excluding cart, checkout, and internal search pages).",
      "Implement policy-compliant Product, Offer, and BreadcrumbList JSON-LD schema and compress hero/product imagery to WebP/AVIF.",
    ],
    blackHatAndSpamRisks: [
      "Fake Review & AggregateRating Schema: Injecting hardcoded 5-star ratings into JSON-LD before real customer reviews exist violates Google's structured data spam policies.",
      "Doorway City Landing Pages: Publishing dozens of identical '/buy-[product]-in-chennai', '/delhi', '/mumbai' pages with only city names swapped risks doorway-abuse penalties.",
      "Keyword Stuffing & Hidden Footer Text: Cramming repeated exact-match phrases in tiny contrast-poor footer blocks hurts readability and triggers spam signals.",
      "Automated / Paid Backlink Packages: Buying bulk forum, comment, or PBN links on a brand-new domain creates unnatural anchor profiles rather than lasting authority.",
      "Scraped Manufacturer Copy: Reusing supplier descriptions verbatim creates multi-site duplicate content with zero information gain.",
    ],
    eeatEvaluation: {
      experience:
        "Weak initially—relied exclusively on generic supplier renders with no real unboxing photos, sizing tests, or hands-on product context.",
      expertise:
        "Missing—blog section contained generic AI filler without named authors, material comparisons, or practical care advice.",
      authoritativeness:
        "Unestablished—no Organization schema, no consistent brand entity links (sameAs), and zero credible community or editorial mentions.",
      trustworthiness:
        "High friction—lacked visible founder/business identity, Indian support address/contact hours, GST/billing clarity, and clear Shipping, Return & Refund policies.",
    },
    metaOptimizationExample: {
      beforeTitle: "Buy Best Shoes Online India Cheap Running Shoes Sports Shoes",
      afterTitle: "Lightweight Running Shoes for Daily Training | [Brand Name] India",
      beforeDescription:
        "Best cheap shoes buy online India best quality shoes free shipping order now.",
      afterDescription:
        "Shop breathable everyday running shoes crafted for Indian roads. View sizing guidance, transparent 14-day return policy, and cash-on-delivery details.",
    },
    structureImprovements: [
      "Organized flat hierarchy: Home -> Category -> Sub-Category -> Product with breadcrumb navigation.",
      "Added dedicated Trust Hub links in header/footer (About Us, Contact, Shipping, Returns & Refunds, Privacy Policy).",
    ],
    toolsUsed: [
      "Screaming Frog",
      "Google Search Console",
      "PageSpeed Insights",
      "Schema.org Validator",
      "Google Keyword Planner (India)",
    ],
    verifiedResults:
      "Illustrative Pre-Launch Audit Scenario — Built as a reproducible diagnostic & remediation blueprint. No fabricated traffic, revenue, or ranking numbers.",
    caseStudy: {
      overview:
        "New e-commerce founders often launch templates packed with filter-URL bloat and fall for risky 'quick-rank' SEO shortcuts. This original case study documents how to spot technical flaws, reject black-hat traps, and build genuine E-E-A-T foundations for a fresh Indian D2C store.",
      initialRequirements: [
        "Fast, mobile-first storefront suitable for Indian 4G/5G shoppers.",
        "Clean category and product discoverability without paid link schemes.",
        "High trust clarity so first-time buyers feel confident placing orders.",
      ],
      challengesIdentified: [
        "Faceted navigation generated hundreds of crawlable '?color=' and '?sort=' duplicate URLs.",
        "Templated setup included fake 5-star review widgets, copied supplier descriptions, and missing refund/contact pages.",
        "Uncompressed 2MB+ PNG banners delayed mobile Largest Contentful Paint (LCP).",
      ],
      seoAnalysis:
        "Evaluated crawl paths, canonical behavior, URL parameter indexing, structured data spam compliance, mobile Core Web Vitals, and Google's E-E-A-T trust guidelines for transactional websites.",
      keywordStrategy:
        "Mapped commercial category terms ('[product category] India') to collection pages, specific SKU attributes to product pages, and genuine sizing/material questions to original buying guides.",
      onPageWork: [
        "Eliminated keyword stuffing from H1s, meta titles, and footer links.",
        "Replaced supplier-copied paragraphs with original product specs, fit notes, and FAQ answers.",
      ],
      technicalImprovements: [
        "Configured robots.txt to disallow cart, checkout, and internal search query URLs.",
        "Added clean XML sitemaps, canonical tags, and authentic Product + BreadcrumbList schema (omitting review stars until genuine verified reviews exist).",
      ],
      websiteOptimization: [
        "Converted heavy hero/product PNGs to WebP with explicit width/height attributes to prevent CLS.",
        "Deferred non-critical scripts and streamlined mobile collection filters.",
      ],
      finalImplementation:
        "Produced a complete pre-launch remediation checklist separating P0 spam/indexation blockers from P1 E-E-A-T trust pages and P2 content/AEO enhancements.",
      verifiedOutcomesAndLessons: [
        "Illustrative scenario: Replace this slot with real Search Console Coverage and PSI metrics once applied to a live client store.",
        "Key lesson: For a brand-new e-commerce store, transparent policies and clean canonicalization outperform every black-hat shortcut without risking domain trust.",
      ],
    },
  },
  {
    slug: "swathika-janakiraman-portfolio-seo-audit",
    title: "Personal Portfolio Live SEO & AEO Audit — Swathika Janakiraman",
    category: "Personal Portfolio Audit",
    clientType: "Swathika Janakiraman — Digital Marketer, Content & SMM Specialist (Chennai, India)",
    isPlaceholder: false,
    liveUrl: "https://swathika1993.github.io/portfolio-S/",
    screenshot: "/images/case-study-swathika.svg",
    screenshotAlt:
      "Live technical SEO, schema, and UX audit findings for swathika1993.github.io/portfolio-S/",
    shortDescription:
      "Real-world technical SEO, AEO, E-E-A-T, and UX audit of a live GitHub Pages digital marketing portfolio—uncovering CSR crawlability limits, missing robots/sitemap, schema-to-DOM gaps, and visual layout fixes.",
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
  {
    slug: "devops-backed-seo-foundation-build",
    title: "Performance-First Portfolio Architecture (DevOps × Technical SEO)",
    category: "Technical SEO",
    clientType: "Technical Portfolio Architecture (Self-Built Reference Blueprint)",
    isPlaceholder: true,
    liveUrl: "",
    screenshot: "/images/project-template-3.svg",
    screenshotAlt:
      "Architecture diagram illustrating build-time static HTML generation, sitemap automation, and Core Web Vitals checks",
    shortDescription:
      "Reference portfolio architecture demonstrating how DevOps and build-pipeline practices translate into fast static HTML rendering, automated sitemaps, zero broken links, and validated JSON-LD.",
    objectives: [
      "Eliminate client-side rendering delays on key content routes.",
      "Ensure predictable build-time generation of sitemaps, robots.txt, and canonical metadata.",
      "Maintain clean Git-tracked configuration for rapid content updates.",
    ],
    seoStrategy: [
      "Pair static-first HTML output with centralized TypeScript data configs so SEO metadata never drifts from visible content.",
    ],
    onPageImprovements: [
      "Enforce strict heading hierarchy (one H1 per route) and semantic landmark coverage across every page.",
      "Include structured comparison tables, AEO direct-answer blocks, and clear internal cross-links.",
    ],
    technicalImplementations: [
      "Static HTML export (31 routes) for instant first-paint crawlability.",
      "Automated sitemap.xml and robots.txt generation during build.",
      "Font optimization via next/font with swap behavior and zero layout shift.",
    ],
    metaOptimizationExample: {
      beforeTitle: "My Website",
      afterTitle: "Technical SEO Specialist India | DevOps-Backed SEO & AEO",
      beforeDescription: "Personal website.",
      afterDescription:
        "Fast, crawlable portfolio website engineered with static HTML delivery, clean Core Web Vitals, and structured data.",
    },
    structureImprovements: [
      "Centralized metadata, schema builders, and content modules for zero duplicate boilerplate.",
    ],
    toolsUsed: ["Next.js", "TypeScript", "Tailwind CSS", "Lighthouse", "Git & GitHub"],
    verifiedResults:
      "Local build verified: 31/31 static routes exported, 27 HTML pages audited with 0 duplicate titles/descriptions, 0 broken internal links, and 93 valid JSON-LD objects.",
    caseStudy: {
      overview:
        "Demonstrates how technical operations discipline—build automation, lightweight bundles, and clean asset pipelines—produces a reliable foundation for Technical SEO.",
      initialRequirements: [
        "Static-hosting compatibility (GitHub Pages readiness).",
        "Sub-second interaction responsiveness and clean mobile rendering.",
      ],
      challengesIdentified: [
        "Many modern React portfolios ship client-only shells that hide content pre-JS and miss sitemaps or canonicals.",
      ],
      seoAnalysis:
        "Audited bundle size, DOM render order, canonical consistency, and schema integrity across all routes.",
      keywordStrategy:
        "Targeted long-tail technical architecture and SEO-friendly development queries relevant to Indian startups and hiring teams.",
      onPageWork: [
        "Structured clear H1/H2 outlines and descriptive internal anchors.",
      ],
      technicalImprovements: [
        "Implemented static export, clean 404 page, robots.txt, sitemap.xml, and JSON-LD builders.",
      ],
      websiteOptimization: [
        "Minimized third-party scripts and honored prefers-reduced-motion.",
      ],
      finalImplementation:
        "Produced a repeatable technical SEO portfolio blueprint.",
      verifiedOutcomesAndLessons: [
        "Local checks passed cleanly; live Google Search Console coverage and field Core Web Vitals pending public deployment.",
        "Lesson learned: Engineering cleanliness and Technical SEO reinforce each other at every layer.",
      ],
    },
  },
];
