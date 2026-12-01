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
  category: "SEO and Analytics" | "Digital Marketing" | "Development and DevOps";
  level: "Experienced" | "Familiar" | "Currently Learning";
  purpose: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "on-page-seo",
    title: "On-Page SEO",
    subtitle: "Search Intent, Content Structure & Relevance",
    summary:
      "Structuring visible page elements so both human visitors and search engines immediately grasp topic focus and search intent.",
    skills: [
      {
        name: "Keyword Research & Search Intent Analysis",
        description:
          "Mapping informational, commercial, and transactional queries for Indian and global English search without keyword cannibalization.",
        level: "Practical Experience",
        tools: ["Google Keyword Planner", "Google Trends", "People Also Ask"],
      },
      {
        name: "Meta Title & Meta Description Optimization",
        description:
          "Crafting concise, intent-aligned titles and descriptions that clearly communicate page value without keyword stuffing.",
        level: "Practical Experience",
        tools: ["Google Search Console", "SERP Preview Checks"],
      },
      {
        name: "Heading Hierarchy & Content Structure",
        description:
          "Enforcing a single clear H1 and logical H2/H3 outline with direct-answer openings for AEO and readability.",
        level: "Practical Experience",
        tools: ["Semantic HTML", "Lighthouse"],
      },
      {
        name: "Internal Linking & URL Structure",
        description:
          "Building clean, descriptive URL paths and contextual anchor links connecting hub pages, services, and supporting articles.",
        level: "Practical Experience",
        tools: ["Screaming Frog", "Site Architecture Maps"],
      },
      {
        name: "Image SEO & Alt Text Optimization",
        description:
          "Using descriptive filenames, meaningful alt attributes, explicit dimensions, and modern WebP/AVIF formats.",
        level: "Practical Experience",
        tools: ["PageSpeed Insights", "Next.js / WebP"],
      },
      {
        name: "Competitor Analysis & Semantic SEO Fundamentals",
        description:
          "Evaluating top-ranking pages for topic coverage, structural gaps, and related entity concepts.",
        level: "Familiar",
        tools: ["Ahrefs", "SEMrush", "Manual SERP Audits"],
      },
    ],
  },
  {
    id: "technical-seo",
    title: "Technical SEO",
    subtitle: "Crawlability, Indexing, Speed & Schema",
    summary:
      "Applying infrastructure and web-engineering discipline to remove crawling bottlenecks, protect indexation, and improve Core Web Vitals.",
    skills: [
      {
        name: "Technical SEO Auditing",
        description:
          "End-to-end site health checks covering status codes, index coverage, duplicate URLs, and prioritized engineering fixes.",
        level: "Practical Experience",
        tools: ["Screaming Frog", "Google Search Console"],
      },
      {
        name: "Crawlability & Indexability (Sitemaps, Robots.txt, Canonicals)",
        description:
          "Configuring XML sitemaps, robots.txt directives, canonical tags, redirect rules, and clean 404 handling.",
        level: "Practical Experience",
        tools: ["Google Search Console", "Bing Webmaster Tools"],
      },
      {
        name: "Website Speed & Core Web Vitals (LCP, INP, CLS)",
        description:
          "Diagnosing render-blocking assets, layout shifts, font loading, caching headers, and JavaScript payload weight.",
        level: "Practical Experience",
        tools: ["PageSpeed Insights", "Lighthouse", "Chrome DevTools"],
      },
      {
        name: "Website Architecture & Mobile-Friendly Optimization",
        description:
          "Designing shallow click-depth navigation and responsive mobile-first layouts tested across viewports.",
        level: "Practical Experience",
        tools: ["Lighthouse", "Responsive Browser Testing"],
      },
      {
        name: "Structured Data & JSON-LD Schema Markup",
        description:
          "Implementing accurate Person, WebSite, Service, Article, and BreadcrumbList markup aligned with visible content.",
        level: "Practical Experience",
        tools: ["Schema.org Validator", "Google Rich Results Test"],
      },
      {
        name: "Duplicate Content, Broken-Link & Redirect Management",
        description:
          "Detecting orphan URLs, redirect chains, 404 errors, and trailing-slash/protocol mismatches.",
        level: "Familiar",
        tools: ["Screaming Frog", "HTTP Header Inspection"],
      },
    ],
  },
  {
    id: "off-page-seo",
    title: "Off-Page SEO",
    subtitle: "Ethical Authority & Link Analysis",
    summary:
      "Developing white-hat authority strategies grounded in useful resources, verified profiles, and competitor link research.",
    skills: [
      {
        name: "Backlink & Competitor Link Profile Research",
        description:
          "Inspecting referring domains, anchor patterns, and authority gaps across competing websites.",
        level: "Familiar",
        tools: ["Ahrefs", "SEMrush", "Google Search Console"],
      },
      {
        name: "Ethical Link-Building & Digital Authority Strategies",
        description:
          "Planning editorial outreach, genuine resource contributions, and professional profile citations without spam or paid link schemes.",
        level: "Currently Learning",
        tools: ["Content Assets", "Digital PR Outreach"],
      },
    ],
  },
  {
    id: "google-ads-marketing",
    title: "Digital Marketing & Google Ads",
    subtitle: "Search Campaigns & Landing Page Alignment",
    summary:
      "Pairing search intent fundamentals with fast, relevant landing pages for measurable paid and organic acquisition.",
    skills: [
      {
        name: "Google Ads Fundamentals & Search Campaign Structure",
        description:
          "Structuring tightly themed ad groups, match types, and negative keyword lists aligned with user intent.",
        level: "Familiar",
        tools: ["Google Ads", "Google Keyword Planner"],
      },
      {
        name: "Keyword Targeting & Ad Copy Fundamentals",
        description:
          "Writing clear, relevant Responsive Search Ad copy matched to high-intent queries.",
        level: "Currently Learning",
        tools: ["Google Ads"],
      },
      {
        name: "Landing Page & Conversion Optimization Fundamentals",
        description:
          "Improving message match, mobile load speed, and clear CTA hierarchy to reduce friction on inquiry pages.",
        level: "Practical Experience",
        tools: ["Google Analytics 4", "Microsoft Clarity", "PageSpeed Insights"],
      },
    ],
  },
  {
    id: "devops-technical",
    title: "DevOps & Technical Background",
    subtitle: "Infrastructure, Deployment & Performance Foundations",
    summary:
      "Practical technical operations foundation that directly reinforces Technical SEO and fast website engineering.",
    skills: [
      {
        name: "Linux & Server Fundamentals",
        description:
          "Understanding web server behavior, routing, HTTP response headers, permissions, and basic infrastructure troubleshooting.",
        level: "Practical Experience",
        tools: ["Linux CLI", "HTTP / DNS Diagnostics"],
      },
      {
        name: "Git, GitHub & CI/CD Fundamentals",
        description:
          "Managing version-controlled releases, automated build checks, and clean deployment workflows.",
        level: "Practical Experience",
        tools: ["Git", "GitHub", "CI/CD Pipelines"],
      },
      {
        name: "Docker & Cloud Fundamentals",
        description:
          "Understanding containerized environments, static/CDN asset delivery, and cloud hosting concepts.",
        level: "Familiar",
        tools: ["Docker", "Cloud Platforms"],
      },
      {
        name: "SEO-Friendly Website Deployment",
        description:
          "Shipping static and modern web builds with clean URLs, HTTPS readiness, asset optimization, and zero console errors.",
        level: "Practical Experience",
        tools: ["Next.js", "TypeScript", "Tailwind CSS"],
      },
    ],
  },
];

export const toolsShowcase: ToolItem[] = [
  // SEO and Analytics
  {
    name: "Google Search Console",
    category: "SEO and Analytics",
    level: "Experienced",
    purpose: "Indexing checks, sitemap submission, URL inspection, and query click/impression monitoring.",
  },
  {
    name: "Google PageSpeed Insights",
    category: "SEO and Analytics",
    level: "Experienced",
    purpose: "Core Web Vitals (LCP, INP, CLS) diagnostics for mobile and desktop.",
  },
  {
    name: "Lighthouse",
    category: "SEO and Analytics",
    level: "Experienced",
    purpose: "Local performance, accessibility, SEO metadata, and best-practices auditing.",
  },
  {
    name: "Google Analytics 4",
    category: "SEO and Analytics",
    level: "Familiar",
    purpose: "Organic traffic behavior, engagement metrics, and conversion event tracking.",
  },
  {
    name: "Google Keyword Planner",
    category: "SEO and Analytics",
    level: "Familiar",
    purpose: "India-targeted keyword discovery, grouping, and search demand validation.",
  },
  {
    name: "Google Trends",
    category: "SEO and Analytics",
    level: "Experienced",
    purpose: "Regional seasonality and topic interest comparison across India.",
  },
  {
    name: "Screaming Frog",
    category: "SEO and Analytics",
    level: "Familiar",
    purpose: "Site crawling for broken links, redirect chains, duplicate titles, and canonicals.",
  },
  {
    name: "Ahrefs",
    category: "SEO and Analytics",
    level: "Currently Learning",
    purpose: "Competitor keyword gap and referring-domain analysis.",
  },
  {
    name: "SEMrush",
    category: "SEO and Analytics",
    level: "Currently Learning",
    purpose: "Topic research, site audit comparisons, and SERP feature tracking.",
  },
  // Digital Marketing
  {
    name: "Google Ads",
    category: "Digital Marketing",
    level: "Currently Learning",
    purpose: "Search campaign structuring, keyword match targeting, and ad copy fundamentals.",
  },
  {
    name: "Google Tag Manager",
    category: "Digital Marketing",
    level: "Familiar",
    purpose: "Clean deployment of GA4 events and CTA conversion triggers.",
  },
  {
    name: "Microsoft Clarity",
    category: "Digital Marketing",
    level: "Familiar",
    purpose: "Heatmaps and UX friction observation on key landing pages.",
  },
  // Development and DevOps
  {
    name: "GitHub",
    category: "Development and DevOps",
    level: "Experienced",
    purpose: "Version control, clean source management, and deployment workflows.",
  },
  {
    name: "Linux",
    category: "Development and DevOps",
    level: "Experienced",
    purpose: "Server environment familiarity, CLI tooling, and hosting diagnostics.",
  },
  {
    name: "Docker",
    category: "Development and DevOps",
    level: "Familiar",
    purpose: "Consistent local and containerized web environments.",
  },
  {
    name: "Cloud Platforms",
    category: "Development and DevOps",
    level: "Familiar",
    purpose: "Static/CDN delivery, DNS setup, and HTTPS-ready hosting.",
  },
  {
    name: "CI/CD Tools",
    category: "Development and DevOps",
    level: "Familiar",
    purpose: "Automated build checks and predictable deployment steps.",
  },
];
