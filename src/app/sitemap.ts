import type { MetadataRoute } from "next";
import { buildCanonicalUrl } from "@/lib/seo";
import { servicesData } from "@/data/services";
import { projectsData } from "@/data/projects";
import { blogArticles } from "@/data/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/skills", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/case-studies", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
  ];

  const serviceRoutes = servicesData.map((s) => ({
    url: buildCanonicalUrl(`/services/${s.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const caseStudyRoutes = projectsData.map((p) => ({
    url: buildCanonicalUrl(`/case-studies/${p.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const blogRoutes = blogArticles.map((b) => ({
    url: buildCanonicalUrl(`/blog/${b.slug}`),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: buildCanonicalUrl(r.path),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...serviceRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
  ];
}
