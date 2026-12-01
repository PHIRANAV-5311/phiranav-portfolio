export interface ProjectItem {
  slug: string;
  title: string;
  category: "Portfolio Build" | "Technical SEO" | "On-Page & AEO";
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
// EDITABLE PROJECTS & CASE STUDIES
// Replace placeholder URLs, screenshots, and verified results with your live work.
// CRITICAL: Never fabricate traffic numbers, keyword rankings, or testimonials.
// =============================================================================
export const projectsData: ProjectItem[] = [
  {
    slug: "developer-consultant-seo-portfolio",
    title: "Technical Consultant Portfolio Website (Editable Showcase #1)",
    category: "Portfolio Build",
    clientType: "Independent Technical Professional (Placeholder Client)",
    isPlaceholder: true,
    liveUrl: "",
    screenshot: "/images/project-template-1.svg",
    screenshotAlt: "Wireframe preview showing clean heading structure, metadata architecture, and Core Web Vitals layout",
    shortDescription:
      "Editable portfolio showcase representing an SEO-optimized personal website built with semantic HTML, clean URL hierarchy, metadata templates, and fast static delivery.",
    objectives: [
      "Replace a single-page template with crawlable multi-route architecture.",
      "Establish clear personal entity signals and unique metadata per page.",
      "Keep asset weight minimal for reliable mobile performance on Indian networks.",
    ],
    seoStrategy: [
      "Mapped distinct URLs for services, projects, and contact intent to avoid competing on one generic page.",
      "Structured opening summaries in plain English so visitors and search crawlers grasp expertise within seconds.",
    ],
    onPageImprovements: [
      "Replaced generic 'Home | Welcome' titles with descriptive, intent-focused titles.",
      "Enforced one primary H1 per page followed by scannable H2/H3 sections.",
      "Added descriptive alt text and contextual internal links between projects and contact CTAs.",
    ],
    technicalImplementations: [
      "Configured clean XML sitemap and robots.txt rules.",
      "Added explicit width/height and modern asset sizing to prevent layout shifts (CLS).",
      "Implemented Person and WebSite JSON-LD structured data matching visible page text.",
    ],
    metaOptimizationExample: {
      beforeTitle: "Home - Portfolio",
      afterTitle: "[Client Name] | Technical Consultant & Web Optimization",
      beforeDescription: "Welcome to my personal portfolio website.",
      afterDescription:
        "Explore projects, technical capabilities, and contact details for [Client Name], focused on fast, search-ready web implementations.",
    },
    structureImprovements: [
      "Separated About, Services, Projects, and Contact into dedicated crawlable routes.",
      "Reduced navigation depth so every project page sits within 2 clicks of the homepage.",
    ],
    toolsUsed: ["Lighthouse", "PageSpeed Insights", "Google Search Console", "Schema.org Validator", "HTML/CSS"],
    verifiedResults:
      "Placeholder — Replace with verified Google Search Console indexing status, Lighthouse audit scores, or confirmed client feedback once live.",
    caseStudy: {
      overview:
        "This case study template documents how an SEO-optimized portfolio website was structured from scratch to replace bloated template markup with clean, crawlable architecture.",
      initialRequirements: [
        "Professional, minimalist layout that highlights practical skills honestly.",
        "Fast mobile load experience without heavy JavaScript frameworks blocking content.",
        "Easy-to-update project and contact sections.",
      ],
      challengesIdentified: [
        "Initial draft hid key work details inside non-semantic containers with generic headings.",
        "Missing meta descriptions, duplicate page titles, and unoptimized hero assets.",
      ],
      seoAnalysis:
        "Audited the draft layout for heading hierarchy, crawlable anchor links, metadata uniqueness, and render-blocking resources.",
      keywordStrategy:
        "Aligned homepage and service sections around specific role + specialty terms rather than vague brand slogans.",
      onPageWork: [
        "Wrote unique page titles and concise meta descriptions for every route.",
        "Structured project cards with clear objectives, implementation steps, and internal links.",
      ],
      technicalImprovements: [
        "Added canonical links, XML sitemap, robots.txt, and semantic landmark tags (<header>, <main>, <nav>, <footer>).",
        "Validated JSON-LD structured data against visible copy.",
      ],
      websiteOptimization: [
        "Removed unused CSS/JS dependencies and preloaded core typography cleanly.",
        "Verified zero horizontal overflow across mobile and tablet widths.",
      ],
      finalImplementation:
        "Delivered a clean, responsive portfolio codebase ready for Search Console verification upon domain launch.",
      verifiedOutcomesAndLessons: [
        "Placeholder slot: Add verified indexing confirmation or client feedback after deployment.",
        "Lesson learned: Defining URL structure and metadata rules before visual styling prevents late rework.",
      ],
    },
  },
  {
    slug: "creative-specialist-seo-portfolio",
    title: "Service-Focused Portfolio Website (Editable Showcase #2)",
    category: "On-Page & AEO",
    clientType: "Freelance Specialist Portfolio (Placeholder Client)",
    isPlaceholder: true,
    liveUrl: "",
    screenshot: "/images/project-template-2.svg",
    screenshotAlt: "Structured portfolio layout highlighting service cards, direct-answer FAQs, and internal link architecture",
    shortDescription:
      "Editable showcase illustrating how an independent professional's portfolio was reorganized around service-intent pages, descriptive image SEO, and question-based AEO sections.",
    objectives: [
      "Clarify service offerings so prospective clients understand deliverables immediately.",
      "Introduce structured FAQ answers to address common client questions upfront.",
      "Improve internal linking from portfolio pieces to inquiry pathways.",
    ],
    seoStrategy: [
      "Built a hub-and-spoke internal linking flow connecting overview pages to focused service and project breakdowns.",
      "Applied 40–60 word direct answers before detailed explanations for AEO readability.",
    ],
    onPageImprovements: [
      "Rewrote vague section titles into descriptive, question-oriented H2 headings.",
      "Added descriptive alt attributes to visual previews and clean anchor text on CTAs.",
    ],
    technicalImplementations: [
      "Implemented BreadcrumbList and Service structured data.",
      "Verified mobile tap targets, semantic forms, and proper 404 fallback behavior.",
    ],
    metaOptimizationExample: {
      beforeTitle: "Services | Freelancer",
      afterTitle: "Digital & Web Optimization Services | [Client Name]",
      beforeDescription: "Check out the services I offer.",
      afterDescription:
        "Structured service overview covering website optimization, metadata improvements, and technical setup for small businesses.",
    },
    structureImprovements: [
      "Moved scattered PDF/external links into structured on-site project pages.",
      "Added clear breadcrumb trails and footer cross-links.",
    ],
    toolsUsed: ["Google Keyword Planner", "Lighthouse", "Screaming Frog", "Rich Results Test"],
    verifiedResults:
      "Placeholder — Replace with verified metrics (e.g., indexed URLs, Lighthouse checks, or client approval notes) when adding your real project.",
    caseStudy: {
      overview:
        "Reorganized a service provider's portfolio so visitors and answer engines can identify core capabilities, deliverables, and contact options without guesswork.",
      initialRequirements: [
        "Clear separation of core services and work examples.",
        "Accessible contact section with validated inputs.",
        "Clean Open Graph previews for LinkedIn sharing.",
      ],
      challengesIdentified: [
        "Visitors had to scroll through unlabelled visual blocks to understand what services were offered.",
        "Images lacked descriptive filenames or alt text.",
      ],
      seoAnalysis:
        "Evaluated information architecture, link anchor clarity, and snippet readability across desktop and mobile.",
      keywordStrategy:
        "Focused each section on one clear service topic to prevent overlapping content.",
      onPageWork: [
        "Created concise opening answers under key service headings.",
        "Standardized meta titles, descriptions, and Open Graph tags.",
      ],
      technicalImprovements: [
        "Configured clean URLs with consistent trailing-slash behavior and canonical tags.",
        "Validated BreadcrumbList JSON-LD.",
      ],
      websiteOptimization: [
        "Optimized layout spacing and typography scale for comfortable reading under 75 characters per line.",
      ],
      finalImplementation:
        "Completed a modular portfolio ready for analytics integration and Search Console tracking.",
      verifiedOutcomesAndLessons: [
        "Placeholder slot: Document verified post-launch indexing and engagement observations here.",
        "Lesson learned: Clear service scopes and honest FAQs reduce pre-call friction significantly.",
      ],
    },
  },
  {
    slug: "devops-backed-seo-foundation-build",
    title: "Performance-First Portfolio Architecture (Editable Showcase #3)",
    category: "Technical SEO",
    clientType: "Technical Portfolio Build (Placeholder / Self-Build)",
    isPlaceholder: true,
    liveUrl: "",
    screenshot: "/images/project-template-3.svg",
    screenshotAlt: "Architecture diagram illustrating build-time static HTML generation, sitemap automation, and Core Web Vitals checks",
    shortDescription:
      "Editable showcase highlighting how DevOps and build-pipeline practices translate into fast static HTML rendering, automated sitemaps, and clean Core Web Vitals.",
    objectives: [
      "Eliminate client-side rendering delays on key content routes.",
      "Ensure predictable build-time generation of sitemaps, robots.txt, and canonical metadata.",
      "Maintain clean Git-tracked configuration for rapid content updates.",
    ],
    seoStrategy: [
      "Paired static-first HTML output with centralized TypeScript data configs so SEO metadata never drifts from visible content.",
    ],
    onPageImprovements: [
      "Enforced strict heading hierarchy and semantic landmark coverage across every route.",
      "Included structured comparison tables and clear internal cross-links.",
    ],
    technicalImplementations: [
      "Static HTML export for instant first-paint crawlability.",
      "Automated sitemap.xml and robots.txt generation during build.",
      "Font optimization via next/font with swap behavior and zero layout shift.",
    ],
    metaOptimizationExample: {
      beforeTitle: "My Website",
      afterTitle: "Technical SEO & Performance Architecture | [Client Name]",
      beforeDescription: "Personal website.",
      afterDescription:
        "Fast, crawlable portfolio website engineered with static HTML delivery, clean Core Web Vitals, and structured data.",
    },
    structureImprovements: [
      "Centralized metadata, schema builders, and content modules for zero duplicate boilerplate.",
    ],
    toolsUsed: ["Next.js", "TypeScript", "Tailwind CSS", "Lighthouse", "Git & GitHub"],
    verifiedResults:
      "Placeholder — Replace with verified local/live Lighthouse checks and Search Console coverage once deployed.",
    caseStudy: {
      overview:
        "Demonstrates how technical operations discipline—build automation, lightweight bundles, and clean asset pipelines—produces a reliable foundation for Technical SEO.",
      initialRequirements: [
        "Static-hosting compatibility (future GitHub Pages readiness).",
        "Sub-second interaction responsiveness and clean mobile rendering.",
      ],
      challengesIdentified: [
        "Many modern React portfolios ship large client bundles that delay content rendering and miss basic crawlable links.",
      ],
      seoAnalysis:
        "Audited bundle size, DOM render order, canonical consistency, and schema integrity.",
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
        "Placeholder slot: Record verified Lighthouse scores and live Search Console indexing results after hosting.",
        "Lesson learned: Engineering cleanliness and Technical SEO reinforce each other at every layer.",
      ],
    },
  },
];
