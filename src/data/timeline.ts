export interface TimelineStage {
  step: number;
  phaseLabel: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
  /** Optional editable timeframe (left generic by default so no dates are fabricated) */
  editablePeriod: string;
}

export const careerTimeline: TimelineStage[] = [
  {
    step: 1,
    phaseLabel: "Foundation",
    title: "DevOps & Technical Operations Learning",
    editablePeriod: "Stage 01 — Editable Timeframe",
    summary:
      "Built foundational skills in Linux environments, Git/GitHub version control, Docker containers, CI/CD concepts, cloud infrastructure, and web server configuration.",
    keyTakeaways: [
      "Understood how HTTP requests, DNS, SSL/HTTPS, and caching layers operate in production.",
      "Learned automated build pipelines and clean deployment workflows.",
    ],
  },
  {
    step: 2,
    phaseLabel: "Architecture",
    title: "Understanding Website Architecture & Performance",
    editablePeriod: "Stage 02 — Editable Timeframe",
    summary:
      "Connected infrastructure decisions directly to frontend speed, server response times, static vs. dynamic rendering, and reliable HTML delivery.",
    keyTakeaways: [
      "Observed how bloated assets, unoptimized fonts, and misconfigured headers degrade user experience.",
      "Practiced optimizing static assets, semantic markup, and clean routing structures.",
    ],
  },
  {
    step: 3,
    phaseLabel: "Discovery",
    title: "Developing Interest in SEO & Digital Marketing",
    editablePeriod: "Stage 03 — Editable Timeframe",
    summary:
      "Recognized that well-engineered websites only create business value when target audiences can actually discover them on search engines.",
    keyTakeaways: [
      "Explored how search crawlers parse the same HTML, sitemaps, and server responses managed in technical operations.",
      "Committed to bridging technical execution with organic growth strategy.",
    ],
  },
  {
    step: 4,
    phaseLabel: "Core Craft",
    title: "Learning On-Page, Technical & Off-Page SEO",
    editablePeriod: "Stage 04 — Editable Timeframe",
    summary:
      "Studied keyword research, search intent mapping, meta tag optimization, heading hierarchy, canonicalization, schema markup, and ethical backlink evaluation.",
    keyTakeaways: [
      "Practiced auditing crawlability, indexability, duplicate URLs, and Core Web Vitals.",
      "Adopted human-first content structuring paired with clean technical signals.",
    ],
  },
  {
    step: 5,
    phaseLabel: "Practical Builds",
    title: "Creating SEO-Optimized Portfolio Websites",
    editablePeriod: "Stage 05 — Editable Timeframe",
    summary:
      "Applied technical and on-page SEO principles to design and build fast, search-friendly portfolio websites for users and clients.",
    keyTakeaways: [
      "Implemented clean URL hierarchies, custom metadata, Open Graph tags, XML sitemaps, and responsive layouts.",
      "Validated mobile usability, semantic HTML, and zero-console-error builds.",
    ],
  },
  {
    step: 6,
    phaseLabel: "Expansion",
    title: "Exploring Google Ads & Answer Engine Optimization (AEO)",
    editablePeriod: "Stage 06 — Editable Timeframe",
    summary:
      "Expanded into Google Search Ads fundamentals—campaign structure, keyword targeting, landing page alignment—alongside AEO for AI-powered search.",
    keyTakeaways: [
      "Structured content with direct answers, clear entities, and validated JSON-LD for AI Overviews and answer engines.",
      "Connected landing page speed and message match to paid search quality.",
    ],
  },
  {
    step: 7,
    phaseLabel: "Current Focus",
    title: "Transitioning Into a Dedicated SEO & Digital Marketing Career",
    editablePeriod: "Stage 07 — Present",
    summary:
      "Actively partnering with Indian businesses, startups, and hiring teams seeking a technically grounded SEO specialist who understands both strategy and website engineering.",
    keyTakeaways: [
      "Delivering structured technical audits, on-page improvements, and search-ready web builds.",
      "Maintaining disciplined monthly measurement and continuous learning.",
    ],
  },
];
