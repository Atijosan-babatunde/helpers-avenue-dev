import Link from "next/link";
import { professionalFaqs } from "@/content/faqs";
import { professionals } from "@/content/home";
import { site } from "@/content/site";
import { Icon } from "@/components/Icon";
import { ProfessionalsBlock } from "@/components/ProfessionalsBlock";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection, JourneySteps, PageHero } from "@/components/sections";
import { SectionHeader } from "@/components/ui";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Specialist Supported Living Placements Norfolk",
  description:
    "Professional referrals and placement discussions with commissioners, NHS CHC teams, ICBs, social workers and case managers for adults with learning disabilities, autism, mental health conditions or complex needs.",
  path: "/professional-referrals/",
  image: img("complex-care"),
});

export default function ProfessionalReferrals() {
  return (
    <>
      <PageHero
        image="complex-care"
        alt="A man who uses a wheelchair and breathing equipment laughing with his support worker at home"
        h1="Professional Referrals & Placement Discussions"
        tagline={professionals.title}
        lead={professionals.paras[0]}
        cta="Make a Professional Referral"
        secondary={{ label: "Discuss a Placement", href: "#contact" }}
        crumb="For professionals"
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="eyebrow">{professionals.eyebrow}</p>
            <p className="mt-6 text-2xl font-semibold leading-snug tracking-tight md:text-3xl">
              Every individual deserves a carefully considered solution, <em className="accent text-brand-600">not simply an available placement.</em>
            </p>
          </div>
          <div className="prose-body grid content-end gap-4 lg:col-span-6">
            {professionals.paras.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </section>

      <ProfessionalsBlock heading={false} contactHref="#contact" />

      <JourneySteps
        eyebrow="How a referral works"
        title="Your Journey with *Helpers Avenue*"
        lead="The same five stages, with the referral detail professionals need under each one."
        professional
        tone="white"
      />

      <section className="bg-sand-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader
            eyebrow="Before you refer"
            title="Clear about our scope *from the start.*"
            lead="No package is accepted or promised before assessment and readiness checks."
          />
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            <Reveal className="card p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-[#e3f4ea] text-[#1f7a46]">
                <Icon name="shieldCheck" />
              </span>
              <h3 className="mt-5 text-xl font-bold">CQC registration</h3>
              <p className="mt-2 text-ink-600">
                {site.legalName} is registered with the Care Quality Commission for the regulated activity of personal care, with supported living listed as a service type. Our public CQC
                profile records an overall rating of Good.
              </p>
              <a href={site.cqc.registrationUrl} target="_blank" rel="noopener noreferrer" className="link-arrow mt-4 text-sm">
                Our CQC registration record <Icon name="external" className="size-4" />
              </a>
            </Reveal>
            <Reveal delay={80} className="card p-7">
              <h3 className="text-xl font-bold">What we don’t offer</h3>
              <ul className="mt-5 grid gap-3">
                {[
                  "Nursing care or clinical treatment: our regulated activity is personal care",
                  "Healthcare-related tasks not agreed after assessment, authorisation, training and competence checks",
                  "An emergency or same-day response service",
                  "Residential care or short breaks: these are in development and not yet available",
                  "A home, placement or start date before assessment",
                ].map((t) => (
                  <li key={t} className="flex gap-3 text-ink-700">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-red-50 text-red-700">
                      <Icon name="x" className="size-3.5" strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={160} className="card p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                <Icon name="lock" />
              </span>
              <h3 className="mt-5 text-xl font-bold">Sharing information securely</h3>
              <p className="mt-2 text-ink-600">
                Please do not send names, NHS numbers, diagnoses or reports through this website. After a first conversation we confirm who you are and agree a secure route for detailed
                assessment information.
              </p>
            </Reveal>
          </div>
          <p className="mt-8 text-ink-700">
            Exploring housing as well as support?{" "}
            <Link href="/accommodation-opportunities/" className="link-arrow">
              Our accommodation in Watton and Norwich <Icon name="arrow" className="size-4" />
            </Link>
          </p>
        </div>
      </section>

      <FaqSection faqs={professionalFaqs} title="Questions *professionals ask.*" />
      <ContactSection
        eyebrow="Professional referrals"
        title="Make a *professional referral.*"
        lead={`Tell us the broad support requirements and how we can contact you. Prefer to talk? Speak to our team on ${site.phone.display}.`}
        preset={{ as: "professional" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "For professionals", path: "/professional-referrals/" }])} />
    </>
  );
}
