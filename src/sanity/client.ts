import { createClient, type PortableTextBlock } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { apiVersion, dataset, isSanityConfigured, projectId } from "./env";

const client = isSanityConfigured ? createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: "published" }) : null;
const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null;

export type SanityImage = { asset?: { _ref: string }; alt?: string; caption?: string; hotspot?: { x: number; y: number } };

export type PostSummary = {
  title: string;
  slug: string;
  excerpt: string;
  category?: string;
  author?: string;
  publishedAt: string;
  mainImage?: SanityImage;
};
export type Post = PostSummary & { body: PortableTextBlock[] };

/** A picture's web address at the size we need. */
export const imageUrl = (img: SanityImage | undefined, w: number, h?: number) =>
  builder && img?.asset ? (h ? builder.image(img).width(w).height(h).fit("crop") : builder.image(img).width(w)).auto("format").quality(80).url() : null;

/** Posts are re-checked once a minute, so a newly published post appears on the site within about a minute. */
async function query<T>(groq: string, params: Record<string, string> = {}, fallback: T): Promise<T> {
  if (!client) return fallback;
  try {
    return await client.fetch<T>(groq, params, { next: { revalidate: 60, tags: ["post"] } });
  } catch (err) {
    console.error("Sanity fetch failed", err);
    return fallback;
  }
}

const summary = `title, "slug": slug.current, excerpt, category, author, publishedAt, mainImage`;

export const getPosts = () =>
  query<PostSummary[]>(`*[_type == "post" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) { ${summary} }`, {}, []);

export const getPost = (slug: string) =>
  query<Post | null>(`*[_type == "post" && slug.current == $slug && publishedAt <= now()][0] { ${summary}, body }`, { slug }, null);
