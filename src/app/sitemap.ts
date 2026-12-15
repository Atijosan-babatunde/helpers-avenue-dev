import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { getPosts } from "@/sanity/client";

// Rebuilt every hour so new blog posts are added for Google.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "/", ...services.map((s) => `/${s.slug}/`), "/accommodation-opportunities/", "/private-support/", "/professional-referrals/",
    "/about/", "/quality-and-safety/", "/how-we-work/", "/blog/", "/contact/", "/privacy/", "/cookies/", "/accessibility/", "/complaints/",
  ];
  const pages: MetadataRoute.Sitemap = paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p.startsWith("/specialist") || p.includes("support") ? 0.9 : 0.6,
  }));
  const posts = (await getPosts()).map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.publishedAt, changeFrequency: "yearly" as const, priority: 0.5 }));
  return [...pages, ...posts];
}
