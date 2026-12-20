import { futureFaqs } from "@/content/faqs";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection, PageHero } from "@/components/sections";
import { CtaLink, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

/**
 * Future services page (implementation pack, section 13). Residential care and short breaks are in
 * development and NOT available for admission or booking. Do not add booking calendars, beds, rates or
 * admission dates here until management confirms CQC approval and operational readiness.
 * The old respite URL is kept so existing links still work.
 */
export const metadata = pageMeta({
  title: "Future Specialist Residential Care & Short Breaks",
  description: "Learn about proposed specialist residential services and short breaks in development, subject to regulatory approval and readiness.",
  path: "/respite-short-breaks/",
  image: img("garden"),
});

export default function FutureServices() {
  return (
    <>
      <PageHero
        image="garden"
        alt="A woman in a wheelchair watering plants in her garden"
        focus="50% 40%"
        h1="Developing Our Specialist Residential Care and Short Break Services"
        tagline="In development. *Not yet available.*"
        lead="These services are currently in development and are not available for admission or booking."
        cta="Discuss Future Service Requirements"
        crumb="Our development"
        cqc={false}
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <p className="text-3xl font-extrabold leading-tight tracking-tight">
            As part of our commitment to meeting the evolving needs of individuals, families and commissioners,{" "}
            <em className="accent text-brand-600">Helpers Avenue is developing specialist residential care and short-break services.</em>
          </p>
          <div className="prose-body grid gap-4">
            <p>
              Our proposed services are for adults with learning disabilities, autism, mental health conditions and complex needs. They will focus on small, homely environments, personalised support and meaningful
              experiences.
            </p>
            <p>We welcome preliminary conversations with families and commissioning professionals regarding future service requirements.</p>
          </div>
        </div>

        <div className="container-x mt-14">
          <ul className="grid gap-5 md:grid-cols-3">
            {[
              ["home", "Small, homely environments", "Settings designed to feel like home, not an institution."],
              ["user", "Personalised support", "Support shaped around each person’s needs, preferences and routines."],
              ["sparkles", "Meaningful experiences", "Time spent on the activities and relationships that matter to the person."],
            ].map(([i, t, d], n) => (
              <Reveal as="li" key={t} delay={n * 80} className="card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon name={i} />
                </span>
                <h2 className="mt-5 text-xl font-bold">{t}</h2>
                <p className="mt-2 text-ink-600">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-sand-50 py-20 md:py-24">
        <div className="container-x">
          <div className="rounded-[2rem] border border-ink-900/10 bg-white p-8 shadow-soft md:p-12">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-100 text-gold-600">
                <Icon name="bell" />
              </span>
              <SectionHeader title="Important: *not available yet.*" align="left" />
            </div>
            <ul className="mt-8 grid gap-3 text-lg text-ink-700">
              {[
                "These services are not available for admission or booking.",
                "They will commence only following the required regulatory approvals and operational readiness assessments.",
                "Our current supported living homes are not registered care homes, and are not used for residential respite.",
                "A conversation about future requirements does not reserve a place.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-600">
                    <Icon name="check" className="size-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="#contact">Discuss Future Service Requirements</CtaLink>
              <CtaLink href="/specialist-supported-living/" variant="ghost">
                Our current services
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={futureFaqs} title="Questions about *our development.*" />
      <ContactSection
        eyebrow="Our development"
        title="Discuss future *service requirements.*"
        lead="We welcome preliminary conversations with families and commissioning professionals. A conversation is not a booking."
        preset={{ service: "Future service" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Our development", path: "/respite-short-breaks/" }])} />
    </>
  );
}
