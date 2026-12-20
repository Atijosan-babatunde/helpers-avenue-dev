import { properties } from "@/content/properties";
import { Icon } from "@/components/Icon";
import { PropertyCard } from "@/components/PropertyCard";
import { Reveal } from "@/components/client";
import { ContactSection, PageHero } from "@/components/sections";
import { CtaLink, Note, SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Supported Living Accommodation Norfolk",
  description:
    "Explore potential supported living accommodation in Watton and Norwich, Norfolk. Housing and care agreed separately, with choice, suitability and housing rights at the centre.",
  path: "/accommodation-opportunities/",
  image: img("kitchen-tray"),
});

export default function Accommodation() {
  return (
    <>
      <PageHero
        image="kitchen-tray"
        alt="A support worker bringing tea on a tray to a woman on her sofa at home, her wheelchair beside her"
        h1="Supported Living Accommodation in Norfolk"
        tagline="A Place to *Feel at Home.*"
        lead="We recognise the importance of living somewhere that feels comfortable, secure and personal. We can explore potential housing opportunities in Watton and Norwich for individuals considering a tailored supported living arrangement."
        cta="Discuss a Placement"
        crumb="Accommodation"
      />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Our homes"
            title="Watton *and Norwich.*"
            lead="Housing and care are agreed separately, with individual choice, suitability and housing rights at the centre. Availability and suitability are considered through individual assessment."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {properties.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 100}>
                <PropertyCard p={p} />
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-3 text-sm text-ink-600">
            <Icon name="image" className="mt-0.5 size-4 shrink-0 text-brand-600" />
            All photographs are genuine and show the actual homes. Open a home to see every room.
          </p>
        </div>
      </section>

      {/* Housing and support, separate */}
      <section className="bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="How it works" title="Housing and support, *clearly separate.*" lead="Two agreements, each explained in plain words before anything is decided." align="center" />
          <div className="relative mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            {[
              { icon: "home", t: "The home", items: ["The housing agreement", "The rights that come with it", "Who provides the housing"] },
              { icon: "heart", t: "The support", items: ["The support plan, built around the person", "The staff team", "How the support is reviewed"] },
            ].map((c) => (
              <Reveal key={c.t} className="card p-8">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={c.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-2xl font-bold">{c.t}</h3>
                <ul className="mt-4 grid gap-3">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 text-ink-700">
                      <Icon name="check" className="size-4 text-brand-600" strokeWidth={3} /> {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
            <span className="chip absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 bg-gold-400 px-4 py-2 text-sm text-ink-950 shadow-lift md:inline-flex">
              <Icon name="scale" className="size-4" /> Agreed separately
            </span>
          </div>
          <ul className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {[
              ["Your home, your tenancy", "Where a home is part of an arrangement, the housing agreement and its rights are separate from the support, and we explain both clearly."],
              ["Assessment comes first", "We assess needs and suitability before any home is offered. We cannot promise a placement before then."],
              ["Genuine choice", "Individuals should have genuine choice over their care provider. Whether a home is shared is decided after assessment, with the person’s own views at the centre."],
            ].map(([t, d]) => (
              <li key={t} className="rounded-3xl bg-white/70 p-6">
                <h3 className="h-card">{t}</h3>
                <p className="mt-2 text-ink-600">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Suitability */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader eyebrow="Suitability" title="What we look at *together.*" align="left" />
            <div className="mt-8 grid gap-3">
              <Note icon="building">Commissioners and professionals can discuss a potential placement with us directly.</Note>
              <Note>Each enquiry is considered individually. We cannot promise a home or a start date before assessment.</Note>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="#contact">Discuss a Placement</CtaLink>
              <CtaLink href="/professional-referrals/" variant="ghost">
                How referrals work
              </CtaLink>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              ["clipboard", "The person’s assessed support needs"],
              ["users", "Their wishes, and how they would get on with anyone they might live with"],
              ["accessibility", "Accessibility needs and any adaptations required"],
              ["user", "The staffing the arrangement would need"],
              ["file", "Funding for the housing and the support"],
              ["scale", "The housing agreement itself"],
            ].map(([i, t], n) => (
              <Reveal as="li" key={t} delay={(n % 2) * 80} className="card flex items-start gap-4 p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={i} />
                </span>
                <p className="pt-2 font-semibold text-ink-800">{t}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactSection
        eyebrow="Accommodation"
        title="Discuss a placement *or arrange a viewing.*"
        lead="Tell us about the person and the arrangement you are exploring. Please do not include names or medical details: we agree a secure way to share those after a first conversation."
        preset={{ service: "Accommodation" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Accommodation", path: "/accommodation-opportunities/" }])} />
    </>
  );
}
