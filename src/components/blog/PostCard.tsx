import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { imageUrl, type PostSummary } from "@/sanity/client";
import { formatDate } from "./format";

export function PostCard({ post, priority }: { post: PostSummary; priority?: boolean }) {
  const src = imageUrl(post.mainImage, 800, 520);
  return (
    <li className="card group flex flex-col overflow-hidden">
      <Link href={`/blog/${post.slug}/`} className="flex h-full flex-col">
        <div className="relative aspect-[40/26] overflow-hidden bg-mint-100">
          {src ? (
            <Image src={src} alt={post.mainImage?.alt ?? ""} fill preload={priority} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="object-cover transition duration-500 group-hover:scale-[1.04]" />
          ) : (
            <span className="grid h-full place-items-center text-brand-600"><Icon name="image" className="size-8" /></span>
          )}
          {post.category && <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-brand-700 shadow-soft">{post.category}</span>}
        </div>
        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm text-ink-600"><time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time></p>
          <h3 className="mt-2 text-xl font-bold leading-snug group-hover:text-brand-600">{post.title}</h3>
          <p className="mt-3 line-clamp-3 text-ink-600">{post.excerpt}</p>
          <span className="mt-auto flex items-center gap-2 pt-5 font-bold text-brand-600">
            Read more <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </li>
  );
}
