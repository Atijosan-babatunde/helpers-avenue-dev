import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { properties } from "@/content/properties";
import { site } from "@/content/site";
import { getPosts } from "@/sanity/client";

// Rebuilt every hour so new blog posts are added for Google.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "/", ...services.map((s) => `/${s.slug}/`), "/who-we-support/", "/accommodation-opportunities/", ...properties.map((p) => `/accommodation/${p.slug}/`),
    "/private-support/", "/professional-referrals/", "/about/", "/quality-and-safety/", "/how-we-work/", "/frequently-asked-questions/", "/careers/",
    "/respite-short-breaks/", "/blog/", "/contact/", "/privacy/", "/cookies/", "/accessibility/", "/complaints/",
  ];
  const pages: MetadataRoute.Sitemap = paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "/" ? 1 : p.startsWith("/specialist") || p.startsWith("/learning") || p.startsWith("/accommodation") || p === "/who-we-support/" ? 0.9 : 0.6,
  }));
  const posts = (await getPosts()).map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.publishedAt, changeFrequency: "yearly" as const, priority: 0.5 }));
  return [...pages, ...posts];
}
