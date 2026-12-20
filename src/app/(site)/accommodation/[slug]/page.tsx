import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProperty, properties } from "@/content/properties";
import { Icon } from "@/components/Icon";
import { PhotoGallery } from "@/components/PhotoGallery";
import { Reveal } from "@/components/client";
import { ContactSection, PageHero } from "@/components/sections";
import { CheckItem, CtaLink, Note, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const dynamicParams = false;
export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProperty((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.metaTitle, description: p.metaDescription, path: `/accommodation/${p.slug}/`, image: img(p.photos[0]) });
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function PropertyPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProperty((await params).slug);
  if (!p) notFound();
  const others = properties.filter((x) => x.slug !== p.slug);
  const photos = [{ src: p.photos[0], label: "Front of the property", alt: `The front of the ${p.title.toLowerCase()} in ${p.town}` }, ...p.rooms];

  return (
    <>
      <PageHero
        image={p.photos[0]}
        alt={`The front of the ${p.title.toLowerCase()} in ${p.town}`}
        focus="50% 50%"
        h1={`${p.name}: ${p.title}`}
        tagline={`Supported living accommodation in *${p.town}, Norfolk.*`}
        lead={p.description[0]}
        cta="Discuss This Property"
        secondary={{ label: "Arrange a Viewing", href: "#contact" }}
        crumb={p.name}
        crumbs={[{ label: "Accommodation", href: "/accommodation-opportunities/" }]}
        cqc={false}
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <SectionHeader eyebrow="About this home" title={`${p.name}, *${p.title.toLowerCase()}.*`} align="left" />
            <div className="prose-body mt-6 grid gap-4">
              {p.description.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <h2 className="mt-10 text-xl font-bold">Rooms and spaces</h2>
            <ul className="mt-4 grid gap-3 text-ink-700 sm:grid-cols-2">
              {p.features.map((f) => (
                <CheckItem key={f}>{f}</CheckItem>
              ))}
            </ul>
          </div>
          <aside className="grid content-start gap-5">
            <div className="card p-7">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-600">At a glance</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.facts.map((f) => (
                  <li key={f} className="chip bg-mint-100 text-ink-700">
                    {f}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 grid gap-4 text-[0.95rem]">
                <div>
                  <dt className="font-bold">Town</dt>
                  <dd className="text-ink-600">{p.town}, Norfolk</dd>
                </div>
                <div>
                  <dt className="font-bold">Potential occupancy</dt>
                  <dd className="text-ink-600">{p.occupancy}</dd>
                </div>
                <div>
                  <dt className="font-bold">Availability</dt>
                  <dd className="mt-1">
                    <span className="chip bg-[#e3f4ea] text-[#1f7a46]">{p.status}</span>
                    <span className="mt-2 block text-sm text-ink-500">Last reviewed {fmt(p.updated)}</span>
                  </dd>
                </div>
              </dl>
              <div className="mt-6 grid gap-2">
                <CtaLink href="#contact" className="justify-center">
                  Discuss This Property
                </CtaLink>
                <CtaLink href="#contact" variant="ghost" className="justify-center">
                  Arrange a Viewing
                </CtaLink>
              </div>
            </div>
            <Note>Housing and care are agreed separately. Suitability, compatibility and housing rights are considered through individual assessment.</Note>
          </aside>
        </div>
      </section>

      <section id="inside" aria-labelledby="inside-title" className="scroll-mt-24 bg-sand-50 py-20 md:py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeader id="inside-title" eyebrow="Photographs" title={`Inside the *${p.town} home.*`} align="left" />
            <p className="text-sm font-semibold text-ink-500">{photos.length} genuine photographs · tap any photo to see it larger</p>
          </div>
          <div className="mt-8">
            <PhotoGallery photos={photos} home={`${p.name} ${p.title.toLowerCase()}`} />
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="container-x">
          {others.map((o) => (
            <Reveal key={o.slug}>
              <Link href={`/accommodation/${o.slug}/`} className="group card flex flex-col gap-4 p-6 transition hover:shadow-lift sm:flex-row sm:items-center sm:justify-between md:p-8">
                <span>
                  <span className="text-sm font-semibold text-ink-500">Also available to discuss</span>
                  <span className="block text-xl font-bold">
                    {o.name}: {o.title.toLowerCase()}
                  </span>
                </span>
                <span className="link-arrow">
                  View this home <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactSection
        eyebrow={p.name}
        title="Discuss this property *or arrange a viewing.*"
        lead="Tell us about the arrangement you are exploring. Please do not include names or medical details: we agree a secure way to share those after a first conversation."
        preset={{ service: "Accommodation" }}
      />
      <JsonLd
        data={breadcrumbLd([
          { name: "Accommodation", path: "/accommodation-opportunities/" },
          { name: p.name, path: `/accommodation/${p.slug}/` },
        ])}
      />
    </>
  );
}
