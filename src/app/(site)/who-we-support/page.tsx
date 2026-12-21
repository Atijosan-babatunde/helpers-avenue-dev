import Image from "next/image";
import Link from "next/link";
import { mentalHealth, whoWeSupport } from "@/content/who-we-support";
import { Icon } from "@/components/Icon";
import { Rich } from "@/components/Rich";
import { Reveal } from "@/components/client";
import { ContactSection, JourneySteps, PageHero } from "@/components/sections";
import { CtaLink, Eyebrow, Note, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Who We Support",
  description:
    "Adults with learning disabilities, autism, mental health conditions, complex physical health needs, neurological conditions and profound and multiple learning disabilities in Norfolk.",
  path: "/who-we-support/",
  image: img("about-park"),
});

export default function WhoWeSupport() {
  return (
    <>
      <PageHero
        image="about-park"
        alt="A support worker and a woman in a wheelchair laughing together in the park"
        h1="Who We Support"
        tagline={whoWeSupport.title}
        lead="We welcome conversations about support for adults with a range of assessed needs. Every enquiry is considered individually."
        cta="Talk to Our Team"
        crumb="Who we support"
      />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Every enquiry considered individually" title="A range of *assessed needs.*" lead={whoWeSupport.lead} />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {whoWeSupport.categories.map((c, i) => (
              <Reveal as="li" key={c.id} delay={(i % 3) * 80} className="h-full">
                <Link href={c.href} id={c.id} className="group card flex h-full scroll-mt-32 flex-col p-7 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={c.icon} />
                  </span>
                  <h2 className="mt-5 text-xl font-bold">{c.title}</h2>
                  <p className="mt-2 flex-1 text-ink-600">{c.text}</p>
                  <span className="link-arrow mt-5 text-sm">
                    Find Out More <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Note className="mt-8">{whoWeSupport.note}</Note>
        </div>
      </section>

      {/* Mental health */}
      <section id="mental-health" aria-labelledby="mental-health-title" className="scroll-mt-24 bg-sand-50 py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
              <Image src={img("hero-tablet")} alt="A young woman wearing pink headphones smiling at a tablet on the sofa with her support worker" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[56%_25%]" />
            </div>
          </Reveal>
          <div>
            <Eyebrow>{mentalHealth.eyebrow}</Eyebrow>
            <h2 id="mental-health-title" className="h-section mt-4">
              <Rich text={mentalHealth.title} />
            </h2>
            <p className="prose-body mt-6">{mentalHealth.text}</p>
            <Note className="mt-6" icon="bell">
              {mentalHealth.note}
            </Note>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="#contact">{mentalHealth.cta}</CtaLink>
              <CtaLink href="/specialist-supported-living/" variant="ghost">
                Specialist supported living
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      <JourneySteps tone="white" />

      <ContactSection
        eyebrow="Who we support"
        title="Talk to us about *the individual.*"
        lead="Tell us the broad type of arrangement you are exploring and how we can contact you. We will agree a secure route for any further information needed."
      />
      <JsonLd data={breadcrumbLd([{ name: "Who we support", path: "/who-we-support/" }])} />
    </>
  );
}
