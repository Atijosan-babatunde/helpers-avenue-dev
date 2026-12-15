import Image from "next/image";
import { PortableText, type PortableTextComponents, type PortableTextBlock } from "next-sanity";
import { imageUrl, type SanityImage } from "@/sanity/client";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2 className="!mt-12 text-3xl font-bold leading-tight tracking-tight text-ink-950">{children}</h2>,
    h3: ({ children }) => <h3 className="!mt-8 text-2xl font-bold leading-snug text-ink-950">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="!my-10 border-l-4 border-gold-400 pl-6 font-serif text-2xl italic leading-snug text-brand-700">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-2 pl-6 marker:text-brand-600">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-2 pl-6 marker:font-bold marker:text-brand-600">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-bold text-ink-950">{children}</strong>,
    link: ({ value, children }) => {
      const href: string = value?.href ?? "#";
      const external = /^https?:\/\//.test(href) && !href.includes("helpersavenue.co.uk");
      return (
        <a href={href} className="font-semibold text-brand-600 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-brand-700" {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }: { value: SanityImage }) => {
      const src = imageUrl(value, 1400);
      if (!src) return null;
      return (
        <figure className="!my-10">
          <Image src={src} alt={value.alt ?? ""} width={1400} height={933} sizes="(min-width: 768px) 46rem, 92vw" className="h-auto w-full rounded-3xl" />
          {value.caption && <figcaption className="mt-3 text-center text-sm text-ink-600">{value.caption}</figcaption>}
        </figure>
      );
    },
  },
};

export function PostBody({ value }: { value: PortableTextBlock[] }) {
  return (
    <div className="prose-body grid gap-5">
      <PortableText value={value} components={components} />
    </div>
  );
}
