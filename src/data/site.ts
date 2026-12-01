export interface SocialLink {
  label: string;
  href: string;
  placeholder: boolean;
}

export const siteConfig = {
  // ============================================================================
  // EDITABLE PERSONAL CONFIGURATION — Update these values with your details
  // ============================================================================
  name: "Phiranav", // Placeholder derived from project name — replace with your full name
  brandWordmark: "Phiranav",
  brandTagline: "Technical SEO & Digital Marketing",
  roleTitle: "SEO Specialist | Technical SEO | On-Page SEO | Off-Page SEO | Google Ads",
  usp: "I combine technical knowledge from DevOps with SEO strategies to build fast, search-engine-friendly websites that improve online visibility and support business growth.",
  differentiator: "Technical Expertise Meets Search Engine Optimization.",
  location: {
    city: "India", // Optionally update to your city, e.g. "Bengaluru, India"
    country: "India",
    countryCode: "IN",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  profileImage: "/images/profile-placeholder.svg",
  profileImageAlt: "Profile portrait placeholder for Technical SEO and Digital Marketing Specialist",
  resumePath: "/resume.pdf",
  contact: {
    email: "hello@your-seo-domain.example",
    linkedin: "https://www.linkedin.com/in/your-profile-placeholder",
    github: "https://github.com/your-username-placeholder",
    whatsappNumber: "", // Optional: e.g. "9198XXXXXXXX" (digits only with country code)
    whatsappDisplay: "+91 XXXXX XXXXX (Optional Placeholder)",
    // Configure NEXT_PUBLIC_CONTACT_ENDPOINT (e.g., Formspree or Web3Forms) when ready
    formEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
    availabilityNote: "Open to freelance SEO projects, SEO-friendly portfolio builds, and full-time Technical SEO / Digital Marketing roles in India.",
  },
  analytics: {
    ga4MeasurementId: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    clarityId: process.env.NEXT_PUBLIC_CLARITY_ID || "",
    gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
    bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  },
  hero: {
    eyebrowLabel: "SEO & DIGITAL MARKETING SPECIALIST",
    primaryHeadline: "Think Technical.",
    highlightedHeadline: "Rank Smarter.",
    alternativeHeadline: "Helping Businesses Grow Online Through Smart SEO Strategies",
    description:
      "Combining DevOps knowledge with SEO strategies to build search-friendly, high-performance websites that support digital growth.",
    skillsSummary:
      "Technical SEO • On-Page SEO • Off-Page SEO • Answer Engine Optimization (AEO) • Google Ads",
    primaryCta: { label: "Explore My Work", href: "/projects" },
    secondaryCta: { label: "Let's Connect", href: "/contact" },
  },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Insights", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  whyWorkWithMe: [
    {
      title: "DevOps-Trained Technical Lens",
      description:
        "Experience with Linux, server fundamentals, CI/CD, and deployments helps diagnose crawlability, status codes, caching, and Core Web Vitals bottlenecks at the root.",
    },
    {
      title: "SEO-First Site Architecture",
      description:
        "Websites are structured from the ground up with clean URLs, semantic HTML, logical internal linking, XML sitemaps, and crawlable navigation.",
    },
    {
      title: "Core Web Vitals & Speed Discipline",
      description:
        "Attention to LCP, INP, and CLS—optimizing font loading, image formats, asset delivery, and eliminating unnecessary render-blocking scripts.",
    },
    {
      title: "Structured & Repeatable Audits",
      description:
        "Every site is evaluated systematically across crawl health, indexation, on-page relevance, schema accuracy, and search intent alignment.",
    },
    {
      title: "Practical Portfolio Experience",
      description:
        "Hands-on experience designing and building SEO-optimized portfolio websites with clean metadata, fast load behavior, and structured data.",
    },
    {
      title: "Honest & Continuous Growth",
      description:
        "Clear distinction between proven implementation skills and actively expanding areas like Google Ads and off-page authority building—never overstated metrics.",
    },
  ],
} as const;
