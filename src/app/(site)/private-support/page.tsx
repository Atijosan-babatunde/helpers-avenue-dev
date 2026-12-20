import Link from "next/link";
import { privateFaqs } from "@/content/faqs";
import { families } from "@/content/home";
import { Icon } from "@/components/Icon";
import { Rich } from "@/components/Rich";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection, JourneySteps, PageHero, SplitImage } from "@/components/sections";
import { CheckItem, CtaLink, Eyebrow, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

/**
 * For Families (implementation pack, section 19). Welcoming to every funding route: private
 * funding must never be presented as buying better care.
 */
export const metadata = pageMeta({
  title: "Supported Living Guidance for Families Norfolk",
  description:
    "Personalised support, exceptional attention. Guidance for families exploring supported living and specialist support in Norfolk, whatever the funding route.",
  path: "/private-support/",
  image: img("family-hug"),
});

export default function ForFamilies() {
  return (
    <>
      <PageHero
        image="family-hug"
        alt="Two parents with their arms around their adult son, all three smiling"
        h1="For Families"
        tagline={families.title}
        lead={families.strap}
        cta="Arrange a Confidential Consultation"
        secondary={{ label: "Talk to Our Team", href: "#contact" }}
        crumb="For families"
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>{families.eyebrow}</Eyebrow>
            <h2 className="h-section mt-4">
              <Rich text={families.title} />
            </h2>
            <p className="mt-4 font-serif text-xl italic text-brand-700">{families.strap}</p>
          </div>
          <div className="lg:col-span-6">
            <p className="prose-body">{families.text}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {families.pillars.map((t) => (
                <li key={t} className="chip bg-mint-100 py-2 text-sm text-ink-800">
                  <Icon name="check" className="size-3.5 text-brand-600" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <SplitImage image="dad-laugh" alt="A young man with Down’s syndrome laughing with his father" tone="sand">
        <Eyebrow>For families</Eyebrow>
        <h2 className="h-section mt-4">
          <Rich text="Finding the Right Support, *Together.*" />
        </h2>
        <div className="prose-body mt-5 grid gap-4">
          <p>
            We respect each person’s wishes and rights. Where appropriate, family members, advocates and professionals can help shape the support with the individual’s consent or relevant
            legal authority.
          </p>
          <p>We welcome conversations about public and private funding routes, without favouring one over another.</p>
        </div>
        <ul className="mt-6 grid gap-3 text-ink-700">
          {["Local authority funding, including direct payments", "NHS Continuing Healthcare", "Joint funding", "Private arrangements"].map((t) => (
            <CheckItem key={t}>{t}</CheckItem>
          ))}
        </ul>
        <p className="mt-4 text-sm text-ink-600">All subject to individual eligibility and agreement.</p>
      </SplitImage>

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Exploring options" title="Support we can *talk through with you.*" />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["home", "Greater independence", "Planning for an adult family member to live more independently.", "Specialist supported living", "/specialist-supported-living/"],
              ["heart", "More comprehensive support", "Support for significant or multiple needs, as circumstances change.", "Specialist complex care", "/specialist-complex-care/"],
              ["sparkles", "Learning disability and autism", "Strengths-based support around communication, sensory needs and goals.", "Personalised support", "/learning-disability-autism-support/"],
              ["smile", "Mental health", "Supported living that encourages stability, confidence and everyday independence.", "Mental health support", "/who-we-support/#mental-health"],
            ].map(([icon, t, d, cta, href], i) => (
              <Reveal as="li" key={t} delay={i * 80}>
                <Link href={href} className="group card flex h-full flex-col p-7 transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={icon} />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{t}</h3>
                  <p className="mt-2 flex-1 text-ink-600">{d}</p>
                  <span className="link-arrow mt-6">
                    {cta} <Icon name="arrow" className="size-4" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <JourneySteps cta={{ label: "Arrange a Confidential Consultation", href: "#contact" }} />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Before you call" title="Your first conversation, *and your privacy.*" align="center" />
          <div className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-2">
            {[
              {
                icon: "phone",
                t: "What happens on the first call",
                items: ["We listen to what you are looking for", "We ask broad questions only: no medical details are needed", "We explain whether we may be able to help, and what happens next", families.note],
              },
              {
                icon: "lock",
                t: "How we protect your information",
                items: [
                  "We use your details only to respond to your enquiry",
                  "Our form never asks for diagnoses, reports or NHS numbers",
                  "We share information only with your agreement, or where the law requires it",
                  "Anything more detailed is shared later, in a secure way we agree with you",
                ],
              },
            ].map((c) => (
              <Reveal key={c.t} className="card p-8">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={c.icon} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{c.t}</h3>
                <ul className="mt-5 grid gap-3 text-ink-700">
                  {c.items.map((it) => (
                    <CheckItem key={it}>{it}</CheckItem>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <CtaLink href="#contact">Arrange a Confidential Consultation</CtaLink>
            <CtaLink href="/frequently-asked-questions/" variant="ghost">
              View All Questions
            </CtaLink>
          </div>
        </div>
      </section>

      <FaqSection faqs={privateFaqs} title="Questions *families often ask.*" tone="sand" />
      <ContactSection
        eyebrow="For families"
        title="Talk to *our team.*"
        lead="You don’t need every answer before the first conversation. Tell us what you are looking for and how we can contact you. The initial conversation is not a commitment."
        preset={{ as: "family" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "For families", path: "/private-support/" }])} />
    </>
  );
}
