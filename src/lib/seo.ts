import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
}

export function withBasePath(path: string): string {
  const base = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");
  if (!path) return base || "/";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function buildCanonicalUrl(path: string): string {
  const base = siteConfig.siteUrl.replace(/\/+$/, "");
  if (!path || path === "/") return `${base}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.endsWith("/") ? `${base}${normalized}` : `${base}${normalized}/`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageMetaOptions): Metadata {
  const canonical = buildCanonicalUrl(path);
  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: `${siteConfig.brandWordmark} — ${siteConfig.brandTagline}`,
      locale: "en_IN",
      type,
      images: [
        {
          url: `${siteConfig.siteUrl.replace(/\/+$/, "")}/images/og-cover.svg`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.brandTagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteConfig.siteUrl.replace(/\/+$/, "")}/images/og-cover.svg`],
    },
  };
}

export function getSameAsProfiles(): string[] {
  return [siteConfig.contact.linkedin, siteConfig.contact.github].filter(
    (url) => Boolean(url) && !url.includes("placeholder")
  );
}

export function buildPersonSchema() {
  const sameAs = getSameAsProfiles();
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${buildCanonicalUrl("/")}#person`,
    name: siteConfig.name,
    url: buildCanonicalUrl("/"),
    jobTitle: "SEO & Digital Marketing Fresher",
    description: siteConfig.careerObjective,
    email: `mailto:${siteConfig.contact.email}`,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Alagappa University",
    },
    knowsAbout: [
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Answer Engine Optimization (AEO)",
      "Generative Engine Optimization (GEO)",
      "Google Ads",
      "Core Web Vitals",
      "Website Architecture",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Erode",
      addressRegion: "Tamil Nadu",
      addressCountry: siteConfig.location.countryCode,
    },
    homeLocation: {
      "@type": "Country",
      name: siteConfig.location.country,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${buildCanonicalUrl("/")}#website`,
    name: `${siteConfig.brandWordmark} — ${siteConfig.brandTagline}`,
    url: buildCanonicalUrl("/"),
    inLanguage: "en-IN",
    description: siteConfig.hero.description,
    publisher: {
      "@id": `${buildCanonicalUrl("/")}#person`,
    },
  };
}

export function buildProfilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: buildCanonicalUrl("/about"),
    name: `About ${siteConfig.name} | Computer Science Graduate Transitioning to SEO & Digital Marketing`,
    mainEntity: {
      "@id": `${buildCanonicalUrl("/")}#person`,
    },
  };
}

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema(service: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: buildCanonicalUrl(service.path),
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    provider: {
      "@id": `${buildCanonicalUrl("/")}#person`,
    },
  };
}

export function buildArticleSchema(article: {
  title: string;
  description: string;
  path: string;
  publishedDate: string;
  updatedDate: string;
}) {
  const isoRegex = /^\d{4}-\d{2}-\d{2}/;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: buildCanonicalUrl(article.path),
    inLanguage: "en-IN",
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: buildCanonicalUrl("/about"),
    },
    ...(isoRegex.test(article.publishedDate) ? { datePublished: article.publishedDate } : {}),
    ...(isoRegex.test(article.updatedDate) ? { dateModified: article.updatedDate } : {}),
  };
}
