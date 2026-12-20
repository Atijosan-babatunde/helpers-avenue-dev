import { ContactSection, PageHero } from "@/components/sections";
import { SectionHeader } from "@/components/ui";
import { Icon } from "@/components/Icon";
import { PostCard } from "@/components/blog/PostCard";
import { getPosts } from "@/sanity/client";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const revalidate = 60;

export const metadata = pageMeta({
  title: "Insights & Resources",
  description: "Original, fact-checked guides and news from Helpers Avenue for families and professionals exploring supported living and complex care in Norfolk.",
  path: "/blog/",
  image: img("complex-laugh"),
});

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero
        image="complex-laugh"
        alt="A man in his wheelchair laughing with his support worker in a living room"
        focus="50% 40%"
        h1="Insights & Resources"
        tagline="Guides and news *from our team.*"
        lead="Practical, fact-checked guidance for families and professionals, and news from Helpers Avenue."
        cta="Talk to us"
        crumb="Insights & Resources"
        cqc={false}
      />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Latest" title="Insights *& resources.*" align="left" />
          {posts.length > 0 ? (
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <PostCard key={p.slug} post={p} priority={i < 3} />
              ))}
            </ul>
          ) : (
            <div className="card mt-12 flex flex-col items-center gap-4 p-10 text-center md:p-16">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-600 text-white"><Icon name="file" className="size-6" /></span>
              <h3 className="text-2xl font-bold">Our first guides are on their way</h3>
              <p className="max-w-lg text-ink-600">We will share practical guides and news here soon. In the meantime, you are always welcome to call or send us a message.</p>
            </div>
          )}
        </div>
      </section>

      <ContactSection eyebrow="Get in touch" title="Have a question? *Let’s talk.*" lead="Whether you are a family member, a professional or the person looking for support, we are happy to help." />
      <JsonLd data={breadcrumbLd([{ name: "Insights & Resources", path: "/blog/" }])} />
    </>
  );
}
