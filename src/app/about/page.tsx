import Image from "next/image";
import Link from "next/link";
import { aboutPhotos, commitment, differences, philosophy, purpose, values, whoWeAre } from "@/content/about";
import { site } from "@/content/site";
import { Icon } from "@/components/Icon";
import { Rich } from "@/components/Rich";
import { Reveal } from "@/components/client";
import { ContactSection, PageHero, SplitImage } from "@/components/sections";
import { Eyebrow, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { cn, img, pad } from "@/lib/utils";

export const metadata = pageMeta({
  title: "About & Standards",
  description:
    "Helpers Avenue is a specialist supported living, complex care and support services provider in Norfolk. Who we are, what we believe and the standards we hold ourselves to.",
  path: "/about/",
  image: img(aboutPhotos.hero.image),
});

export default function About() {
  return (
    <>
      <PageHero
        image={aboutPhotos.hero.image}
        alt={aboutPhotos.hero.alt}
        h1="About Helpers Avenue"
        tagline="Empowering independence. *Enriching lives.*"
        lead="At Helpers Avenue, we believe everyone deserves the opportunity to live with dignity, purpose and a sense of belonging."
        cta="Discuss your support needs"
        crumb="About & Standards"
      />

      {/* Who we are */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight md:text-3xl">
              <Rich text={whoWeAre.title} />
            </h2>
            <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-[2rem] shadow-soft">
              <Image src={img(aboutPhotos.team.image)} alt={aboutPhotos.team.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
          <div className="prose-body grid gap-5 lg:col-span-6">
            {whoWeAre.paras.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="font-serif text-2xl italic text-brand-600">{whoWeAre.closing}</p>
          </div>
        </div>
      </section>

      {/* Our purpose */}
      <section className="bg-mint-50 py-20 md:py-24">
        <div className="container-x">
          <SectionHeader eyebrow="Our purpose" title={purpose.title} lead={purpose.text} align="center" />
        </div>
      </section>

      {/* Our philosophy */}
      <SplitImage image={aboutPhotos.philosophy.image} alt={aboutPhotos.philosophy.alt}>
        <Eyebrow>Our philosophy</Eyebrow>
        <h2 className="h-section mt-4">
          Choice. Independence. <em className="accent text-brand-600">Quality of Life.</em>
        </h2>
        <ul className="mt-8 grid gap-7">
          {philosophy.map((x) => (
            <li key={x.title} className="flex gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <Icon name={x.icon} />
              </span>
              <div>
                <h3 className="text-xl font-bold">{x.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-600">{x.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </SplitImage>

      {/* Our values: the photo is the sixth tile, so the grid has no gap */}
      <section className="bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Our values" title="What guides us, *every day.*" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, n) => (
              <Reveal as="li" key={v.title} delay={n * 70} className="card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={v.icon} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-ink-600">{v.text}</p>
              </Reveal>
            ))}
            <Reveal as="li" delay={350} className="relative min-h-60 overflow-hidden rounded-3xl">
              <Image src={img(aboutPhotos.values.image)} alt={aboutPhotos.values.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
            </Reveal>
          </ul>
        </div>
      </section>

      {/* What makes us different */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Why Helpers Avenue" title="What makes Helpers Avenue *different.*" />
          <ol className="mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-ink-900/[0.08] bg-ink-900/[0.08] md:grid-cols-2">
            {differences.map((d, i) => (
              <li key={d.title} className={cn("flex gap-6 bg-white p-8", i === 4 && "md:col-span-2")}>
                <span className="font-serif text-4xl italic text-brand-600">{pad(i + 1)}</span>
                <div>
                  <h3 className="text-xl font-bold">{d.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-600">{d.text}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Our commitment */}
          <div className="mt-16 grid overflow-hidden rounded-[2rem] bg-ink-900 text-white lg:grid-cols-2">
            <div className="p-8 md:p-12">
              <Eyebrow light>Our commitment</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
                <Rich text={commitment.title} accentClass="text-gold-300" />
              </h2>
              <div className="mt-6 grid gap-4 text-lg leading-relaxed text-white/80">
                {commitment.paras.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
            <div className="relative aspect-[4/3] lg:aspect-auto">
              <Image src={img(aboutPhotos.commitment.image)} alt={aboutPhotos.commitment.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Our standards" title="Clear about who we are *and what we offer.*" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "shieldCheck", t: "Rated Good by the CQC", d: `Good in all five areas in the report published ${site.cqc.published}. ${site.cqc.note}`, href: site.cqc.url, label: "See our CQC report" },
              { icon: "hand", t: "Registered for personal care", d: "Personal care is our CQC-regulated activity. We are not a nursing provider, and our cleaning service is not CQC-regulated." },
              { icon: "bell", t: "Keeping people safe", d: `Worried someone is at risk? Call us on ${site.phone.display}, or Norfolk adult safeguarding on ${site.safeguarding.display}. In an emergency, call 999.` },
              { icon: "message", t: "Honest from the start", d: "We explain what we can and cannot provide, and how housing and support are kept separate, before anything is agreed." },
            ].map((c, i) => (
              <Reveal as="li" key={c.t} delay={i * 80} className="card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={c.icon} />
                </span>
                <h3 className="h-card mt-5">{c.t}</h3>
                <p className="mt-2 text-[0.95rem] text-ink-600">{c.d}</p>
                {c.href && (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-sm">
                    {c.label} <Icon name="external" className="size-4" />
                  </a>
                )}
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 rounded-[2rem] bg-white p-8 shadow-soft">
            <p className="text-xl font-bold">Our standards in full</p>
            <p className="mt-1 text-ink-600">How we handle concerns, protect information and plan support with each person.</p>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {[
                ["shieldCheck", "Quality and safety", "Our CQC rating, registration and safeguarding.", "/quality-and-safety/"],
                ["message", "Compliments and complaints", "How to raise a concern and what happens next.", "/complaints/"],
                ["lock", "How we protect your information", "What we collect, why, and your rights.", "/privacy/"],
                ["accessibility", "Accessibility", "How we make this website work for everyone.", "/accessibility/"],
              ].map(([i, t, d, href]) => (
                <li key={href}>
                  <Link href={href} className="group flex items-center gap-4 rounded-2xl border border-ink-900/10 p-4 transition hover:border-brand-600 hover:bg-brand-50">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-mint-100 text-brand-600">
                      <Icon name={i} />
                    </span>
                    <span className="flex-1">
                      <span className="block font-bold">{t}</span>
                      <span className="text-sm text-ink-600">{d}</span>
                    </span>
                    <Icon name="arrow" className="size-4 text-brand-600 transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ContactSection
        eyebrow="About & Standards"
        title="Supporting individuals. Strengthening communities. *Creating brighter futures.*"
        lead="Whether you are exploring specialist support for yourself, a family member or someone you represent, we are here to listen, understand your requirements and help you explore suitable options."
      />
      <JsonLd data={breadcrumbLd([{ name: "About & Standards", path: "/about/" }])} />
    </>
  );
}
