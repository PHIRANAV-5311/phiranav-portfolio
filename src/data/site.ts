export interface SocialLink {
  label: string;
  href: string;
  placeholder: boolean;
}

export const siteConfig = {
  // ============================================================================
  // PERSONAL CONFIGURATION — Updated from Phiranav S's verified CV
  // ============================================================================
  name: "Phiranav S",
  brandWordmark: "Phiranav S",
  brandTagline: "SEO & Digital Marketing",
  roleTitle: "SEO & Digital Marketing Fresher | Technical SEO | On-Page SEO | AEO & GEO",
  careerObjective:
    "Computer Science graduate seeking an entry-level opportunity in SEO and Digital Marketing. Possesses foundational knowledge of on-page, off-page and technical SEO, keyword research and content optimisation, along with introductory understanding of Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO). Eager to learn, gain hands-on experience and contribute to improving website visibility through ethical, data-informed digital marketing practices.",
  usp: "I combine Computer Science and technical DevOps knowledge with SEO strategies to build fast, search-engine-friendly websites that improve online visibility and support business growth.",
  differentiator: "Technical Expertise Meets Search Engine Optimization.",
  location: {
    locality: "Kavindapadi, Bhavani Taluk, Erode",
    region: "Tamil Nadu",
    city: "Erode, Tamil Nadu, India",
    country: "India",
    countryCode: "IN",
  },
  education: [
    {
      degree: "B.Sc. Computer Science – Distance Education",
      period: "2021 – 2024",
      institution: "Alagappa University",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      period: "June 2018 – May 2019",
      institution: "Government Boys Higher Secondary School",
    },
  ],
  careerDevelopment: {
    title: "SSC CGL – Competitive Examination Preparation",
    period: "March 2025 – August 2026",
    description:
      "Prepared for the Staff Selection Commission Combined Graduate Level examination, developing quantitative aptitude, logical reasoning, and general awareness. Now focused on building a career in SEO and Digital Marketing.",
  },
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  profileImage: "/images/profile-placeholder.svg",
  profileImageAlt: "Phiranav S — SEO and Digital Marketing",
  resumePath: "/resume.pdf",
  contact: {
    email: "phiranav.senthil@gmail.com",
    linkedin: "https://www.linkedin.com/in/phiranav-senthil-kumar-8a880b32b",
    github: "https://github.com/PHIRANAV-5311",
    whatsappNumber: "916382205686",
    whatsappDisplay: "+91 63822 05686",
    // Configure NEXT_PUBLIC_CONTACT_ENDPOINT (e.g., Formspree or Web3Forms) when ready
    formEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
    availabilityNote:
      "Computer Science graduate based in Erode, Tamil Nadu. Open to entry-level SEO / Digital Marketing roles and freelance website SEO audit projects across India.",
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
      "Computer Science graduate with a technical DevOps mindset—combining On-Page SEO, Technical SEO, AEO & GEO fundamentals, and clean web architecture to help websites improve their search visibility.",
    skillsSummary:
      "Technical SEO • On-Page SEO • Off-Page SEO • AEO & GEO • Google Ads Fundamentals",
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
      title: "Computer Science & Technical Foundation",
      description:
        "B.Sc. Computer Science background paired with Linux, Git, and deployment knowledge helps diagnose crawlability, status codes, and Core Web Vitals bottlenecks at the root.",
    },
    {
      title: "SEO-First Site Architecture",
      description:
        "Websites are structured from the ground up with clean URLs, semantic HTML (H1–H3), logical internal linking, XML sitemaps, and crawlable navigation.",
    },
    {
      title: "Core Web Vitals & Speed Discipline",
      description:
        "Attention to LCP, INP, and CLS—identifying heavy JS bundles, font loading, image optimization, and render-blocking scripts.",
    },
    {
      title: "Analytical Rigor & Documentation",
      description:
        "Quantitative aptitude, logical reasoning, and structured documentation habits applied to keyword research, search intent mapping, and prioritized audit reports.",
    },
    {
      title: "Hands-On Portfolio & Live Audit Proof",
      description:
        "Practical experience designing and deploying a GitHub Pages portfolio website (swathika1993.github.io/portfolio-S/) and auditing live Indian business sites (beautywares.in).",
    },
    {
      title: "Ethical & Transparent Practices",
      description:
        "Clear distinction between hands-on practical experience and foundational/theoretical knowledge (such as Google Ads and WordPress CMS)—zero fabricated claims.",
    },
  ],
} as const;
