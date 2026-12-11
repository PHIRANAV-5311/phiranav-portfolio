export interface TimelineStage {
  step: number;
  phaseLabel: string;
  title: string;
  summary: string;
  keyTakeaways: string[];
  editablePeriod: string;
}

export const careerTimeline: TimelineStage[] = [
  {
    step: 1,
    phaseLabel: "Education",
    title: "Higher Secondary Certificate (HSC)",
    editablePeriod: "June 2018 – May 2019",
    summary:
      "Completed Higher Secondary education at Government Boys Higher Secondary School, establishing academic fundamentals before pursuing Computer Science.",
    keyTakeaways: [
      "Institution: Government Boys Higher Secondary School.",
      "Built analytical and structured study habits.",
    ],
  },
  {
    step: 2,
    phaseLabel: "Undergraduate Degree",
    title: "B.Sc. Computer Science – Distance Education",
    editablePeriod: "2021 – 2024",
    summary:
      "Graduated with a B.Sc. in Computer Science from Alagappa University, building core technical understanding of programming, web structures, systems, and DevOps-aligned operations.",
    keyTakeaways: [
      "Institution: Alagappa University.",
      "Developed practical familiarity with HTML/web architecture, Git/GitHub, Linux, and technical troubleshooting.",
    ],
  },
  {
    step: 3,
    phaseLabel: "Career Development",
    title: "SSC CGL – Competitive Examination Preparation",
    editablePeriod: "March 2025 – August 2026",
    summary:
      "Prepared intensively for the Staff Selection Commission Combined Graduate Level examination, sharpening quantitative aptitude, logical reasoning, and general awareness.",
    keyTakeaways: [
      "Strengthened data interpretation, analytical problem-solving, and disciplined documentation.",
      "Clarified long-term career direction toward Digital Marketing and Search Engine Optimization.",
    ],
  },
  {
    step: 4,
    phaseLabel: "SEO & AEO Foundations",
    title: "Mastering On-Page, Technical, Off-Page SEO, AEO & GEO",
    editablePeriod: "2026",
    summary:
      "Studied keyword research, search intent analysis, meta optimization, crawlability, XML sitemaps, robots.txt, backlink fundamentals, Google Ads basics, and Answer/Generative Engine Optimization.",
    keyTakeaways: [
      "Connected Computer Science & DevOps technical thinking directly to Technical SEO and Core Web Vitals.",
      "Adopted ethical, data-informed SEO practices with zero black-hat shortcuts.",
    ],
  },
  {
    step: 5,
    phaseLabel: "Portfolio Build",
    title: "Digital Marketing Portfolio Website – Design & SEO Optimisation",
    editablePeriod: "November 2026",
    summary:
      "Designed, developed, and deployed a responsive personal portfolio site on GitHub Pages (swathika1993.github.io/portfolio-S/) for a Digital Marketer and SMM Specialist.",
    keyTakeaways: [
      "Conducted comprehensive on-page and technical SEO optimization across title tags, meta descriptions, semantic headings (H1–H3), and image alt text.",
      "Followed up with a structured live crawl & UX audit to identify SSR, sitemap, and schema improvements.",
    ],
  },
  {
    step: 6,
    phaseLabel: "Live Business Audit",
    title: "Technical & Local SEO Audit — BeautyWares (Coimbatore)",
    editablePeriod: "December 2026",
    summary:
      "Executed an independent technical, on-page, Local SEO (Coimbatore), JSON-LD schema, and E-E-A-T diagnostic audit of beautywares.in using free tools.",
    keyTakeaways: [
      "Identified CSR shell limitations, 4.50 MB JS bundle bloat, Soft 404s, broken JSON-LD schemas, and Coimbatore NAP conflicts.",
      "Delivered a prioritized P0/P1/P2 remediation roadmap.",
    ],
  },
  {
    step: 7,
    phaseLabel: "Current Focus",
    title: "Seeking Entry-Level SEO & Digital Marketing Opportunities",
    editablePeriod: "Present",
    summary:
      "Based in Kavindapadi, Erode, Tamil Nadu—actively seeking an entry-level SEO / Digital Marketing role in India and taking on hands-on website SEO audits.",
    keyTakeaways: [
      "Bringing Computer Science + DevOps technical depth to Technical SEO, On-Page SEO, AEO/GEO, and search-ready web builds.",
      "Committed to continuous hands-on learning and transparent measurement.",
    ],
  },
];
