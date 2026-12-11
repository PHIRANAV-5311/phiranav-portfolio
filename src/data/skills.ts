export type ExperienceLevel = "Practical Experience" | "Familiar" | "Currently Learning";

export interface SkillItem {
  name: string;
  description: string;
  level: ExperienceLevel;
  tools: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  skills: SkillItem[];
}

export interface ToolItem {
  name: string;
  category: "SEO and Analytics" | "Digital Marketing & CMS" | "Development and DevOps";
  level: "Experienced" | "Familiar" | "Currently Learning";
  purpose: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "on-page-seo",
    title: "On-Page SEO",
    subtitle: "Search Intent, Content Structure & Relevance",
    summary:
      "Foundational and practical skills structuring visible page elements so visitors and search engines understand topic focus and search intent.",
    skills: [
      {
        name: "Keyword Research Fundamentals & Search Intent",
        description:
          "Identifying informational, commercial, and local Indian English queries without keyword cannibalization.",
        level: "Practical Experience",
        tools: ["Google Keyword Planner", "Google Trends", "People Also Ask"],
      },
      {
        name: "Title Tags & Meta Description Optimization",
        description:
          "Writing concise, intent-matched titles and meta descriptions for targeted search relevance.",
        level: "Practical Experience",
        tools: ["Google Search Console", "SERP Snippet Checks"],
      },
      {
        name: "Semantic Heading Structure (H1–H3) & Content Optimization",
        description:
          "Enforcing a single primary H1, logical H2/H3 outlines, and clear, readable body copy.",
        level: "Practical Experience",
        tools: ["Semantic HTML", "Lighthouse"],
      },
      {
        name: "URL Optimization, Internal Linking & Image Alt Text",
        description:
          "Designing clean descriptive URLs, contextual internal links, and meaningful alt attributes.",
        level: "Practical Experience",
        tools: ["Screaming Frog SEO Spider", "HTML / Next.js"],
      },
    ],
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    subtitle: "Crawlability, Indexability, Performance & Schema",
    summary:
      "Applying Computer Science and technical operations discipline to crawlability, indexation, sitemaps, robots.txt, and website performance.",
    skills: [
      {
        name: "Crawlability & Indexability Diagnostics",
        description:
          "Auditing pre-JS HTML vs client rendering, HTTP status codes (301, 404, Soft 404s), and canonical tags.",
        level: "Practical Experience",
        tools: ["Screaming Frog SEO Spider", "Google Search Console"],
      },
      {
        name: "XML Sitemaps & Robots.txt Configuration",
        description:
          "Creating and validating clean sitemap.xml and robots.txt files for accurate bot discovery.",
        level: "Practical Experience",
        tools: ["Google Search Console", "XML Sitemap Validation"],
      },
      {
        name: "Website Performance Fundamentals (Core Web Vitals)",
        description:
          "Evaluating LCP, INP, CLS, JS/CSS bundle sizes, font loading, and image dimensions.",
        level: "Practical Experience",
        tools: ["Google PageSpeed Insights", "Lighthouse"],
      },
      {
        name: "Structured Data (JSON-LD Schema Markup)",
        description:
          "Implementing and auditing Person, LocalBusiness, WebSite, Service, Article, and BreadcrumbList schema.",
        level: "Practical Experience",
        tools: ["Schema.org Validator", "Google Rich Results Test"],
      },
    ],
  },
  {
    id: "aeo-geo",
    title: "AEO & GEO",
    subtitle: "Answer Engine & Generative Engine Optimization",
    summary:
      "Foundational and introductory understanding of structuring content and entities for AI Overviews, Copilot, and generative search engines.",
    skills: [
      {
        name: "Answer Engine Optimization (AEO) Fundamentals",
        description:
          "Structuring concise 40–60 word direct answers under question-based headings for clean passage retrieval.",
        level: "Familiar",
        tools: ["Direct-Answer Formatting", "FAQ & Entity Markup"],
      },
      {
        name: "Generative Engine Optimization (GEO) & Entity Clarity",
        description:
          "Maintaining consistent author, brand, and sameAs signals aligned with visible page facts.",
        level: "Currently Learning",
        tools: ["Schema.org", "E-E-A-T Audits"],
      },
    ],
  },
  {
    id: "off-page-and-marketing",
    title: "Off-Page, Digital Marketing & CMS",
    subtitle: "Backlinks, Google Ads Basics & WordPress CMS",
    summary:
      "Combining foundational off-page link concepts, SEO content planning, introductory Google Ads, and CMS fundamentals.",
    skills: [
      {
        name: "Off-Page SEO & Backlink Fundamentals",
        description:
          "Understanding ethical link-building concepts, referring domain hygiene, and avoiding black-hat link schemes.",
        level: "Familiar",
        tools: ["Google Search Console", "Ethical Outreach Concepts"],
      },
      {
        name: "SEO Content Planning & Search Intent Alignment",
        description:
          "Planning hub-and-spoke content structures and readable informational guides.",
        level: "Practical Experience",
        tools: ["Google Trends", "Keyword Planner"],
      },
      {
        name: "Google Ads Fundamentals",
        description:
          "Basic understanding of Google Search campaign structure, keyword targeting, and landing page alignment.",
        level: "Currently Learning",
        tools: ["Google Ads", "Google Keyword Planner"],
      },
      {
        name: "WordPress CMS & Website Development Basics",
        description:
          "Theoretical knowledge of WordPress CMS alongside introductory hands-on website development and deployment.",
        level: "Familiar",
        tools: ["WordPress CMS (Theoretical)", "HTML/CSS", "GitHub Pages"],
      },
    ],
  },
  {
    id: "technical-and-professional",
    title: "DevOps, CS & Professional Skills",
    subtitle: "Computer Science, Documentation & Analytical Rigor",
    summary:
      "Technical foundation from B.Sc. Computer Science & DevOps workflows paired with analytical thinking, visualization, and documentation.",
    skills: [
      {
        name: "Git, GitHub, Linux & Deployment Fundamentals",
        description:
          "Managing version-controlled static builds, GitHub Pages deployments, and HTTP/DNS basics.",
        level: "Practical Experience",
        tools: ["Git", "GitHub", "Linux", "Next.js / Vite"],
      },
      {
        name: "Analytical Thinking & Data Visualisation",
        description:
          "Interpreting crawl diagnostics, quantitative patterns, and presenting clear visual audit summaries.",
        level: "Practical Experience",
        tools: ["Structured Reports", "SVG / Charts"],
      },
      {
        name: "Documentation & Communication",
        description:
          "Writing actionable P0/P1/P2 SEO audit roadmaps, clear CV/case study breakdowns, and client explanations.",
        level: "Practical Experience",
        tools: ["Markdown Audits", "Technical Specs"],
      },
    ],
  },
];

export const toolsShowcase: ToolItem[] = [
  // SEO and Analytics
  {
    name: "Google Search Console (GSC)",
    category: "SEO and Analytics",
    level: "Familiar",
    purpose: "Indexing checks, XML sitemap submission, URL inspection, and organic query tracking.",
  },
  {
    name: "Google Analytics 4 (GA4)",
    category: "SEO and Analytics",
    level: "Familiar",
    purpose: "Monitoring organic traffic behavior, engagement, and conversion events.",
  },
  {
    name: "Screaming Frog SEO Spider",
    category: "SEO and Analytics",
    level: "Familiar",
    purpose: "Crawling URLs for status codes, broken links, missing alt text, and duplicate titles.",
  },
  {
    name: "Google Keyword Planner",
    category: "SEO and Analytics",
    level: "Familiar",
    purpose: "India-targeted keyword discovery, grouping, and search intent mapping.",
  },
  {
    name: "Google PageSpeed Insights / Lighthouse",
    category: "SEO and Analytics",
    level: "Experienced",
    purpose: "Diagnosing Core Web Vitals (LCP, INP, CLS), SEO metadata, and mobile performance.",
  },
  {
    name: "Google Trends",
    category: "SEO and Analytics",
    level: "Experienced",
    purpose: "Comparing topic seasonality and regional search interest across India.",
  },
  // Digital Marketing & CMS
  {
    name: "Google Ads",
    category: "Digital Marketing & CMS",
    level: "Currently Learning",
    purpose: "Basic understanding of Search Ads campaign structure and keyword targeting.",
  },
  {
    name: "WordPress CMS",
    category: "Digital Marketing & CMS",
    level: "Currently Learning",
    purpose: "Theoretical knowledge of content management, permalinks, and on-page SEO setup.",
  },
  // Development and DevOps
  {
    name: "Git & GitHub",
    category: "Development and DevOps",
    level: "Experienced",
    purpose: "Version control, clean code workflows, and GitHub Pages portfolio deployments.",
  },
  {
    name: "HTML, CSS, Next.js & Vite",
    category: "Development and DevOps",
    level: "Experienced",
    purpose: "Building semantic, responsive, search-friendly static and modern web portfolios.",
  },
  {
    name: "Linux & Docker Fundamentals",
    category: "Development and DevOps",
    level: "Familiar",
    purpose: "Understanding server environments, HTTP responses, and deployment fundamentals.",
  },
];
