import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/sections";
import { Breadcrumb, SectionHeader } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { PostBody } from "@/components/blog/PostBody";
import { PostCard } from "@/components/blog/PostCard";
import { formatDate } from "@/components/blog/format";
import { getPost, getPosts, imageUrl } from "@/sanity/client";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { site } from "@/content/site";

export const revalidate = 60;

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return { title: "Post not found" };
  return pageMeta({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}/`, image: imageUrl(post.mainImage, 1200, 800) ?? undefined });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!post) notFound();
  const hero = imageUrl(post.mainImage, 1600, 900);
  const more = all.filter((p) => p.slug !== post.slug).slice(0, 3);
  const path = `/blog/${post.slug}/`;

  return (
    <>
      <section aria-labelledby="page-title" className="bg-ink-950 text-white">
        <div className="container-x max-w-4xl pb-14 pt-6 lg:pb-20 lg:pt-16 xl:pt-44">
          <Breadcrumb items={[{ label: "Insights & Resources", href: "/blog/" }, { label: post.title }]} />
          {post.category && <p className="mt-8 inline-block rounded-full bg-gold-300 px-3 py-1 text-sm font-bold text-ink-950">{post.category}</p>}
          <h1 id="page-title" className="mt-4 text-[clamp(2rem,4vw,3.2rem)] font-bold leading-[1.1] tracking-[-0.02em]">{post.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-white/85">{post.excerpt}</p>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-white/75">
            <span className="flex items-center gap-2"><Icon name="calendar" className="size-4" /><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></span>
            {post.author && <span className="flex items-center gap-2"><Icon name="user" className="size-4" />{post.author}</span>}
          </p>
        </div>
      </section>

      <article className="pb-20 md:pb-28">
        {hero && (
          <div className="bg-[linear-gradient(to_bottom,var(--color-ink-950)_50%,transparent_50%)]">
            <div className="container-x max-w-5xl">
              <Image src={hero} alt={post.mainImage?.alt ?? ""} width={1600} height={900} preload sizes="(min-width: 1024px) 64rem, 92vw" className="h-auto w-full rounded-3xl shadow-lift" />
            </div>
          </div>
        )}
        <div className="container-x mt-12 max-w-3xl md:mt-16">
          <PostBody value={post.body ?? []} />
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink-900/10 pt-8">
            <Link href="/blog/" className="flex items-center gap-2 font-bold text-brand-600 hover:text-brand-700">
              <Icon name="arrow" className="size-4 rotate-180" /> All posts
            </Link>
            <a href="#contact" className="font-bold text-brand-600 hover:text-brand-700">Talk to us about support</a>
          </div>
        </div>
      </article>

      {more.length > 0 && (
        <section className="bg-mint-50 py-20 md:py-28">
          <div className="container-x">
            <SectionHeader eyebrow="Keep reading" title="More from *our blog*" align="left" />
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => <PostCard key={p.slug} post={p} />)}
            </ul>
          </div>
        </section>
      )}

      <ContactSection eyebrow="Get in touch" title="Have a question? *Let’s talk.*" lead="Whether you are a family member, a professional or the person looking for support, we are happy to help." />
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Insights & Resources", path: "/blog/" }, { name: post.title, path }]),
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            author: { "@type": "Organization", name: post.author || site.name },
            publisher: { "@id": `${site.url}/#organisation` },
            mainEntityOfPage: `${site.url}${path}`,
            ...(hero ? { image: hero } : {}),
          },
        ]}
      />
    </>
  );
}
