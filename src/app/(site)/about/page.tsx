import Image from "next/image";
import Link from "next/link";
import { aboutPhotos, directorMessage, leadership, values, visionMission, whoWeAre } from "@/content/about";
import { site } from "@/content/site";
import { Icon } from "@/components/Icon";
import { Rich } from "@/components/Rich";
import { Reveal } from "@/components/client";
import { ContactSection, PageHero } from "@/components/sections";
import { Eyebrow, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "About & Standards",
  description:
    "Helpers Avenue Ltd is an independent specialist supported living and complex care provider in Norfolk, established in 2018. Our vision, mission, values and leadership.",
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
        tagline="More Than Care. *A Life of Possibilities.*"
        lead="An independent specialist supported living and complex care provider based in Norfolk, established in 2018."
        cta="Discuss your support needs"
        crumb="About & Standards"
      />

      {/* Who we are */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="h-section mt-4">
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
          </div>
        </div>
      </section>

      {/* Vision and mission */}
      <section className="bg-mint-50 py-20 md:py-24">
        <div className="container-x grid gap-5 md:grid-cols-2">
          {[
            ["compass", "Our vision", visionMission.vision],
            ["route", "Our mission", visionMission.mission],
          ].map(([icon, t, d], i) => (
            <Reveal key={t} delay={i * 90} className="card p-8 md:p-10">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                <Icon name={icon} />
              </span>
              <h2 className="mt-5 text-sm font-bold uppercase tracking-[0.16em] text-brand-600">{t}</h2>
              <p className="mt-3 text-2xl font-bold leading-snug tracking-tight">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Our values */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Our values" title="What guides us, *every day.*" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, n) => (
              <Reveal as="li" key={v.title} delay={(n % 3) * 70} className="card flex gap-5 p-7">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={v.icon} />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{v.title}</h3>
                  <p className="mt-1.5 text-ink-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* A message from our Director */}
      <section id="leadership" className="scroll-mt-28 bg-ink-950 py-20 text-white md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[22rem_1fr] lg:items-center lg:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem]">
            <Image src={img(leadership.people[0].image)} alt={leadership.people[0].alt} fill sizes="(min-width:1024px) 22rem, 90vw" className="object-cover object-top" />
          </div>
          <figure>
            <h2 className="h-section text-white">
              <Rich text={directorMessage.title} accentClass="text-gold-300" />
            </h2>
            <blockquote className="mt-8 grid gap-5 font-serif text-xl italic leading-relaxed text-white/90 md:text-2xl">
              {directorMessage.paras.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </blockquote>
            <figcaption className="mt-8 border-l-4 border-gold-400 pl-5">
              <span className="block text-lg font-bold">{directorMessage.name}</span>
              <span className="text-white/70">{directorMessage.role}</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Our leadership */}
      <section className="bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-14">
            <SectionHeader eyebrow="Our leadership" title={leadership.title} align="left" />
            <div className="grid gap-4 text-lg leading-relaxed text-ink-600">
              {leadership.paras.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>

          <div className="mt-14">
            <Reveal className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
              <div className="card flex-1 p-8 md:p-10">
                <h3 className="text-2xl font-bold">Our leadership commitment</h3>
                <p className="mt-2 text-ink-600">We are committed to:</p>
                <ul className="mt-6 grid gap-4">
                  {leadership.commitments.map((c) => (
                    <li key={c} className="flex gap-3">
                      <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-brand-600/10 text-brand-600">
                        <Icon name="check" className="size-4" strokeWidth={2.4} />
                      </span>
                      <span className="leading-relaxed text-ink-700">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[2rem] bg-brand-600 p-8 text-white md:p-10">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70">Looking ahead</p>
                <p className="mt-3 text-xl leading-relaxed md:text-2xl">{leadership.lookingAhead}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Our standards" title="Clear about who we are *and what we offer.*" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "shieldCheck", t: "Rated Good by the CQC", d: `Our public CQC profile records Good, with an inspection report published ${site.cqc.published}. ${site.cqc.note}`, href: site.cqc.url, label: "See our CQC report" },
              { icon: "hand", t: "Registered for personal care", d: "Personal care is our regulated activity, with supported living listed as a service type. We do not offer nursing care." },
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
        title="Let’s Start *a Conversation.*"
        lead="Whether you are looking for support for yourself, a family member or an individual you support professionally, we welcome an initial conversation."
      />
      <JsonLd data={breadcrumbLd([{ name: "About & Standards", path: "/about/" }])} />
    </>
  );
}
