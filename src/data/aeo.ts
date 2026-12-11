export interface AeoQuestion {
  id: string;
  question: string;
  directAnswer: string;
  practicalDetail: string;
  relatedLink?: { label: string; href: string };
}

export const aeoQuestions: AeoQuestion[] = [
  {
    id: "what-does-technical-seo-specialist-do",
    question: "What does a Technical SEO Specialist do?",
    directAnswer:
      "A Technical SEO Specialist ensures search engines can efficiently crawl, render, understand, and index a website. They audit and fix URL architecture, XML sitemaps, robots.txt rules, canonical tags, Core Web Vitals, mobile responsiveness, and structured data so quality content can compete in search.",
    practicalDetail:
      "In practice, this means combining crawler diagnostics (such as Screaming Frog and Google Search Console) with browser performance profiling (Lighthouse and PageSpeed Insights) to resolve issues like broken redirects, slow Largest Contentful Paint, accidental noindex directives, and duplicate URLs.",
    relatedLink: { label: "Explore Technical SEO Service", href: "/services/technical-seo" },
  },
  {
    id: "on-page-vs-technical-seo",
    question: "What is the difference between On-Page SEO and Technical SEO?",
    directAnswer:
      "On-Page SEO optimizes visible page elements—such as keyword placement, meta titles, meta descriptions, heading hierarchy, internal links, and search intent alignment—while Technical SEO optimizes backend and structural foundations like crawlability, indexability, site speed, canonicals, and schema markup.",
    practicalDetail:
      "Both depend on each other: excellent content cannot perform if search engines cannot index the URL or if slow mobile performance drives visitors away, while flawless infrastructure still requires clear, intent-matched copy to earn relevance.",
    relatedLink: { label: "Read On-Page vs Technical SEO Guide", href: "/blog/on-page-seo-vs-technical-seo" },
  },
  {
    id: "why-website-performance-matters",
    question: "Why is website performance important for SEO?",
    directAnswer:
      "Website performance directly affects user retention, mobile usability, and Google's Core Web Vitals signals (LCP, INP, and CLS). Faster pages reduce early bounce rates, allow search bots to crawl URLs more reliably, and improve conversion outcomes for both organic traffic and paid landing pages.",
    practicalDetail:
      "From a technical standpoint, cutting render-blocking JavaScript, preloading critical fonts, serving compressed WebP/AVIF images with explicit dimensions, and minimizing server response latency (TTFB) protect both rankings eligibility and visitor trust.",
    relatedLink: { label: "Read Website Speed & SEO Article", href: "/blog/website-speed-ux-and-seo" },
  },
  {
    id: "how-technical-knowledge-helps-seo",
    question: "How does a Computer Science background help with Technical SEO?",
    directAnswer:
      "A Computer Science background helps with Technical SEO because search performance depends heavily on clean HTML structure, HTTP status codes, rendering behavior, caching, and Core Web Vitals. Technical literacy helps diagnose root causes—like client-side rendering traps, heavy bundles, or broken canonicals—instead of only flagging surface warnings.",
    practicalDetail:
      "Understanding how browsers parse HTML, CSS, JavaScript, and structured JSON-LD makes collaboration with development teams faster, ensuring SEO requirements are embedded cleanly into templates rather than patched afterward.",
    relatedLink: { label: "Read My Transition to SEO", href: "/about" },
  },
  {
    id: "what-is-in-website-seo-audit",
    question: "What is involved in a website SEO audit?",
    directAnswer:
      "A complete website SEO audit evaluates crawlability, indexation coverage, site architecture, Core Web Vitals, mobile usability, on-page metadata, content gaps, schema markup, and backlink health—resulting in a prioritized fix list ordered by business and technical impact.",
    practicalDetail:
      "Rather than exporting raw automated checklists, a practical audit separates urgent index-blocking errors (P0) from structural improvements (P1) and semantic/schema enhancements (P2), explaining both why each issue matters and how to resolve it.",
    relatedLink: { label: "Read Practical SEO Auditing Guide", href: "/blog/practical-guide-to-website-seo-auditing" },
  },
  {
    id: "how-to-improve-search-visibility",
    question: "How do I improve my website's search visibility?",
    directAnswer:
      "Improve search visibility by ensuring every important page is crawlable and indexable, matching each page to a distinct search intent, writing clear title tags and meta descriptions, strengthening internal links, improving mobile page speed, and publishing helpful original content backed by clean schema.",
    practicalDetail:
      "Consistent monthly measurement in Google Search Console and Google Analytics 4 helps identify pages with high impressions but low click-through rates, guiding targeted title, snippet, and content refinements over time.",
    relatedLink: { label: "View My 10-Step SEO Process", href: "/services" },
  },
  {
    id: "seo-friendly-portfolio-requirements",
    question: "What should an SEO-friendly portfolio website include?",
    directAnswer:
      "An SEO-friendly portfolio website should include fast static or server-rendered HTML, one clear H1 per page, unique meta titles and descriptions, clean descriptive URLs, mobile-first layouts, optimized images with alt text, XML sitemap and robots.txt files, valid Person/WebSite schema, and real project proof.",
    practicalDetail:
      "Avoid single-page heavy JavaScript shells that hide project details behind client-only scripts; dedicated service, project, and case study URLs allow search engines and prospective clients to understand each capability clearly.",
    relatedLink: { label: "See Portfolio Projects", href: "/projects" },
  },
  {
    id: "what-is-aeo",
    question: "What is Answer Engine Optimization?",
    directAnswer:
      "Answer Engine Optimization (AEO) is the practice of structuring website content, entities, and schema markup so AI-powered search systems—such as Google AI Overviews, Google AI Mode, and Bing Copilot—can accurately retrieve, understand, and cite your explanations as direct answers.",
    practicalDetail:
      "Effective AEO does not rely on artificial tricks; it prioritizes clear question headings, 40–60 word direct summaries, structured comparison tables, factual accuracy, and consistent authorship across pages.",
    relatedLink: { label: "Read What Is AEO?", href: "/blog/what-is-answer-engine-optimization" },
  },
  {
    id: "aeo-vs-traditional-seo",
    question: "How is AEO different from traditional SEO?",
    directAnswer:
      "Traditional SEO primarily optimizes pages to rank as clickable links for keyword queries, whereas AEO optimizes passages, entity relationships, and structured facts so answer engines can synthesize and attribute direct responses—even in zero-click search journeys.",
    practicalDetail:
      "In modern Indian and global search, AEO extends rather than replaces SEO: strong technical crawlability and on-page clarity remain prerequisites before any answer engine can reliably retrieve and cite a page.",
    relatedLink: { label: "Read AI-Powered Search Visibility Guide", href: "/blog/improve-website-visibility-in-ai-powered-search" },
  },
  {
    id: "improve-website-crawlability",
    question: "How can businesses improve website crawlability?",
    directAnswer:
      "Businesses can improve website crawlability by maintaining an accurate XML sitemap, reviewing robots.txt so critical pages and assets aren't blocked, eliminating broken internal links and redirect chains, using canonical tags cleanly, and keeping important pages within three clicks of the homepage.",
    practicalDetail:
      "Verifying server response codes (200 vs 301/404/5xx) and ensuring navigation links use standard HTML anchor elements prevents search bots from missing high-value service or product pages.",
    relatedLink: { label: "Read Technical SEO Checklist", href: "/blog/technical-seo-checklist-for-beginners" },
  },
];
