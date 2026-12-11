export interface ServiceOffering {
  slug: string;
  title: string;
  shortTitle: string;
  experienceTier: "Practical Delivery Experience" | "Foundational Knowledge & Guided Execution";
  tagline: string;
  aeoSummary: string;
  idealFor: string;
  technicalApproach: string;
  deliverables: string[];
  auditChecklist: string[];
  faqs: { question: string; answer: string }[];
}

export interface ProcessStep {
  step: number;
  title: string;
  phase: "Research" | "Audit" | "Execution" | "Growth";
  summary: string;
  output: string;
}

export const servicesData: ServiceOffering[] = [
  {
    slug: "technical-seo",
    title: "Technical SEO",
    shortTitle: "Technical SEO",
    experienceTier: "Practical Delivery Experience",
    tagline: "Crawlability, indexation clarity, Core Web Vitals, and structured data diagnostics.",
    aeoSummary:
      "Technical SEO ensures search engine crawlers can access, render, and index your website without friction. Combining Computer Science fundamentals with structured SEO auditing resolves speed, sitemap, canonical, and schema bottlenecks before they limit organic visibility.",
    idealFor: "Indian startups, service businesses, and portfolio sites experiencing slow load times, indexing gaps, or post-launch technical issues.",
    technicalApproach:
      "Computer Science fundamentals and practical understanding of HTTP behavior, rendering, and asset delivery help diagnose root technical causes instead of exporting generic automated checklists.",
    deliverables: [
      "Technical website audit covering crawlability and indexability",
      "XML sitemap and robots.txt verification & optimization",
      "Canonical URL and duplicate-route evaluation",
      "Core Web Vitals (LCP, INP, CLS) & mobile optimization recommendations",
      "JSON-LD structured data implementation (Person, WebSite, Service, Article, Breadcrumbs)",
      "Broken-link, redirect chain, and 404/HTTP status issue identification",
    ],
    auditChecklist: [
      "Robots.txt and sitemap alignment",
      "Single canonical URL per indexable page",
      "No accidental noindex or blocked CSS/JS assets",
      "Clean semantic HTML and heading structure",
      "Sub-second asset and font loading checks",
    ],
    faqs: [
      {
        question: "How long does a foundational technical SEO audit take?",
        answer:
          "For a typical small-to-mid-sized business or portfolio website, an initial diagnostic audit and prioritized fix roadmap usually takes 3 to 5 working days depending on site size.",
      },
      {
        question: "Do you only report issues, or help fix them too?",
        answer:
          "For modern HTML/CSS/Next.js or static websites, I can help implement metadata, sitemaps, schema markup, and performance fixes directly or provide clear developer-ready instructions.",
      },
    ],
  },
  {
    slug: "on-page-seo",
    title: "On-Page SEO",
    shortTitle: "On-Page SEO",
    experienceTier: "Practical Delivery Experience",
    tagline: "Search intent alignment, clean metadata, semantic headings, and internal linking built for human readers.",
    aeoSummary:
      "On-Page SEO optimizes each page's titles, meta descriptions, headings, content hierarchy, images, and internal links so search engines and visitors understand the exact topic and search intent without keyword stuffing.",
    idealFor: "Businesses and professionals whose service pages or articles exist online but lack clear keyword focus, structured headings, or compelling search snippets.",
    technicalApproach:
      "Familiarity with componentized templates and HTML structure ensures metadata, headings, and internal link patterns stay consistent across every route.",
    deliverables: [
      "Unique SEO title tag and meta description optimization",
      "Search intent alignment and natural keyword placement",
      "Logical H1, H2, and H3 heading hierarchy restructuring",
      "Contextual internal linking and descriptive anchor text",
      "Image optimization (alt text, dimensions, WebP/AVIF readiness)",
      "AEO-friendly direct-answer formatting for key informational sections",
    ],
    auditChecklist: [
      "One clear primary H1 per page",
      "Zero title/meta duplication across indexable pages",
      "Readable body copy with clear intent match",
      "Descriptive alt text on meaningful imagery",
    ],
    faqs: [
      {
        question: "Does On-Page SEO require rewriting my entire website?",
        answer:
          "Not always. Often, clarifying the opening answer, tightening page titles and H1/H2 hierarchy, and improving internal links creates meaningful clarity without discarding your existing voice.",
      },
      {
        question: "How do you prevent keyword cannibalization?",
        answer:
          "Every page is mapped to one distinct primary keyword and search intent in a keyword-to-page matrix before writing or updating copy.",
      },
    ],
  },
  {
    slug: "seo-website-development",
    title: "SEO-Friendly Website Development",
    shortTitle: "SEO Web Builds",
    experienceTier: "Practical Delivery Experience",
    tagline: "Fast, responsive, crawlable portfolio and business websites engineered with SEO & AEO from day one.",
    aeoSummary:
      "SEO-friendly website development builds clean HTML structure, fast Core Web Vitals, mobile-first layouts, metadata systems, sitemaps, and schema markup directly into the codebase rather than bolting SEO on after launch.",
    idealFor: "Founders, independent professionals, and small businesses in India needing a portfolio or service website that is fast, maintainable, and search-ready.",
    technicalApproach:
      "Combines static-friendly Next.js and semantic HTML architecture with predictable asset loading and clean search-ready structure.",
    deliverables: [
      "Search-engine-friendly URL and page architecture",
      "Responsive mobile-first UI with accessible semantic HTML",
      "Automated sitemap.xml, robots.txt, canonical tags, and Open Graph metadata",
      "JSON-LD structured data aligned with visible page content",
      "Performance-focused asset, font, and CSS delivery",
      "Modular content structure so text and projects stay easy to update",
    ],
    auditChecklist: [
      "Zero client-only rendering traps on core content",
      "Zero horizontal overflow on mobile viewports",
      "Clean Lighthouse SEO & Accessibility checks",
      "Editable data files without touching layout code",
    ],
    faqs: [
      {
        question: "Why build a portfolio or business site with SEO in mind from the start?",
        answer:
          "Fixing URL structure, slow JavaScript bundles, and missing heading semantics after launch takes far more effort than designing them cleanly during initial development.",
      },
      {
        question: "Can the site be hosted on GitHub Pages or modern static hosts?",
        answer:
          "Yes. Using static-export-compatible architecture keeps hosting lightweight, fast, and easy to deploy when you are ready.",
      },
    ],
  },
  {
    slug: "off-page-seo",
    title: "Off-Page SEO",
    shortTitle: "Off-Page SEO",
    experienceTier: "Foundational Knowledge & Guided Execution",
    tagline: "Ethical backlink research, competitor link evaluation, and sustainable authority building—zero spam.",
    aeoSummary:
      "Off-Page SEO strengthens a website's external trust through competitor backlink research, clean brand mentions, relevant directory and profile consistency, and shareable resources—strictly avoiding paid link schemes or automated spam.",
    idealFor: "Growing sites that have solid on-page and technical foundations and want a clean, ethical roadmap to build credible external citations.",
    technicalApproach:
      "Analytical, documentation-first approach to auditing referring domains, verifying link health, and building shareable SEO resources others naturally cite.",
    deliverables: [
      "Competitor backlink and referring-domain research",
      "Current link profile evaluation and hygiene review",
      "Ethical link-building and resource-contribution roadmap",
      "Consistent professional profile and citation recommendations",
    ],
    auditChecklist: [
      "Zero paid link networks or automated backlink blasts",
      "Relevant, verifiable profile `sameAs` consistency",
      "Focus on linkable guides, checklists, and authentic outreach",
    ],
    faqs: [
      {
        question: "Do you sell bulk backlinks or guarantee DA increases?",
        answer:
          "No. Paid link schemes and automated backlinks risk search penalties. I focus strictly on ethical research, competitor gap analysis, and credible authority-building recommendations.",
      },
    ],
  },
  {
    slug: "google-ads",
    title: "Google Ads",
    shortTitle: "Google Ads",
    experienceTier: "Foundational Knowledge & Guided Execution",
    tagline: "Intent-focused Search campaign structure, keyword targeting, and faster landing pages.",
    aeoSummary:
      "Google Search Ads capture high-intent queries immediately while organic SEO compounds. Effective campaign setup pairs structured keyword targeting and clear ad copy with fast, conversion-ready landing pages.",
    idealFor: "Indian small businesses and startups testing search demand or launching new services who want clean campaign structure and better landing page speed.",
    technicalApproach:
      "Technical landing page optimization (fast LCP, clean GA4/GTM tracking readiness, low friction) directly supports Quality Score and ad relevance.",
    deliverables: [
      "Search campaign and ad-group structure blueprint",
      "Intent-segmented keyword & negative keyword recommendations",
      "Clear, honest ad copy alignment",
      "Landing page speed, layout, and conversion-clarity audit",
      "GA4 / GTM conversion tracking readiness checklist",
    ],
    auditChecklist: [
      "Dedicated landing page alignment per ad group intent",
      "Negative keyword hygiene to reduce wasted spend",
      "Fast mobile load speed before sending paid clicks",
    ],
    faqs: [
      {
        question: "How does SEO connect with Google Ads?",
        answer:
          "Search intent research and landing page performance benefit both channels: faster, clearer pages convert better from paid clicks while simultaneously supporting organic Quality and usability.",
      },
    ],
  },
];

export const seoWorkProcess: ProcessStep[] = [
  {
    step: 1,
    title: "Website Discovery",
    phase: "Research",
    summary: "Clarify business goals, Indian or global target audience, core offerings, CMS/tech stack, and baseline analytics access.",
    output: "Project scope & priority brief",
  },
  {
    step: 2,
    title: "Website Analysis",
    phase: "Research",
    summary: "Review existing page hierarchy, URL patterns, content depth, and conversion paths from a real user perspective.",
    output: "Architecture & UX baseline",
  },
  {
    step: 3,
    title: "Keyword Research",
    phase: "Research",
    summary: "Identify high-relevance primary and long-tail English keywords tailored to the Indian search market.",
    output: "Segmented keyword inventory",
  },
  {
    step: 4,
    title: "Search Intent Analysis",
    phase: "Research",
    summary: "Classify informational, commercial, and transactional intent so each page answers what searchers actually expect.",
    output: "Intent-to-URL mapping (no cannibalization)",
  },
  {
    step: 5,
    title: "Competitor Analysis",
    phase: "Audit",
    summary: "Evaluate top-ranking Indian specialists and agencies for messaging, technical gaps, schema usage, and content depth.",
    output: "Competitor comparison & gap report",
  },
  {
    step: 6,
    title: "SEO Audit",
    phase: "Audit",
    summary: "Inspect crawlability, index coverage, speed bottlenecks, broken links, duplicate tags, and structured data validity.",
    output: "Prioritized P0 / P1 / P2 fix list",
  },
  {
    step: 7,
    title: "On-Page Optimization",
    phase: "Execution",
    summary: "Refine title tags, meta descriptions, H1–H3 hierarchy, AEO direct-answer blocks, internal links, and image alt text.",
    output: "Updated copy, metadata & links",
  },
  {
    step: 8,
    title: "Technical SEO Improvements",
    phase: "Execution",
    summary: "Implement XML sitemaps, robots.txt, canonicals, JSON-LD schema, semantic HTML, and Core Web Vitals fixes.",
    output: "Clean, crawlable technical foundation",
  },
  {
    step: 9,
    title: "Off-Page SEO Strategy",
    phase: "Growth",
    summary: "Plan ethical authority building through verified profiles, shareable technical resources, and competitor link insights.",
    output: "White-hat authority roadmap",
  },
  {
    step: 10,
    title: "Monitoring & Continuous Improvement",
    phase: "Growth",
    summary: "Track indexed pages, Search Console clicks/impressions, Core Web Vitals, and conversion behavior monthly.",
    output: "Monthly SEO & AEO tracking report",
  },
];
