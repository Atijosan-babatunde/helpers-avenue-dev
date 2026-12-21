import { site } from "@/content/site";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/client";
import { PageHero } from "@/components/sections";
import { CtaLink, Note, SectionHeader } from "@/components/ui";
import { getVacancies } from "@/sanity/client";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const revalidate = 60;

export const metadata = pageMeta({
  title: "Specialist Support Worker Careers Norfolk",
  description:
    "Exceptional people. Meaningful careers. Join a team committed to dignity, choice and meaningful everyday life for adults with specialist support needs in Norfolk.",
  path: "/careers/",
  image: img("careers-team"),
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

export default async function Careers() {
  const vacancies = await getVacancies();
  return (
    <>
      <PageHero
        image="careers-team"
        alt="Four smiling Helpers Avenue team members wearing staff lanyards outside"
        focus="55% 30%"
        h1="Careers at Helpers Avenue"
        tagline="Exceptional People. *Meaningful Careers.*"
        lead="We are building a team of compassionate, dependable people who share our commitment to dignity, choice and meaningful everyday life."
        cta="View Current Vacancies"
        ctaHref="#vacancies"
        crumb="Careers"
        cqc={false}
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-16">
          <p className="text-3xl font-extrabold leading-tight tracking-tight">
            We value relevant experience, professionalism, specialist learning and <em className="accent text-brand-600">a commitment to safe practice.</em>
          </p>
          <div className="prose-body grid gap-4">
            <p>
              We are building a team of compassionate, dependable people who share our commitment to dignity, choice and meaningful everyday life. We value relevant experience, professionalism,
              specialist learning and a commitment to safe practice.
            </p>
            <p>Recruitment is subject to appropriate suitability and role-specific checks, training and competencies. Explore our current vacancies and apply through our approved recruitment pathway.</p>
          </div>
        </div>
      </section>

      <section id="vacancies" className="scroll-mt-24 bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="Current vacancies" title="Join *our team.*" align="left" />
          {vacancies.length > 0 ? (
            <ul className="mt-12 grid gap-5 lg:grid-cols-2">
              {vacancies.map((v, i) => (
                <Reveal as="li" key={v._id} delay={(i % 2) * 80} className="card flex flex-col p-7 md:p-8">
                  <h2 className="text-2xl font-extrabold tracking-tight">{v.title}</h2>
                  <dl className="mt-4 grid gap-2 text-ink-700 sm:grid-cols-2">
                    {[
                      ["pin", "Location", v.location],
                      ["file", "Pay", v.pay],
                      ["calendar", "Hours", v.hours],
                      ["bell", "Closing date", fmt(v.closingDate)],
                    ].map(([icon, k, val]) => (
                      <div key={k} className="flex items-start gap-2">
                        <Icon name={icon} className="mt-0.5 size-4 shrink-0 text-brand-600" />
                        <div>
                          <dt className="sr-only">{k}</dt>
                          <dd>{val}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-5 flex-1 whitespace-pre-line leading-relaxed text-ink-700">{v.summary}</p>
                  <p className="mt-4 rounded-2xl bg-sand-100 px-4 py-3 text-sm text-ink-700">
                    <span className="font-bold">Eligibility: </span>
                    {v.eligibility}
                  </p>
                  <div className="mt-6">
                    <CtaLink href={v.applyUrl || `mailto:${site.email}?subject=${encodeURIComponent(`Application: ${v.title}`)}`}>Apply for this role</CtaLink>
                  </div>
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="card mt-12 flex flex-col items-center gap-4 p-10 text-center md:p-16">
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-600 text-white">
                <Icon name="briefcase" className="size-6" />
              </span>
              <h2 className="text-2xl font-bold">There are no vacancies open right now</h2>
              <p className="max-w-lg text-ink-600">
                New roles are listed here as soon as they open. You are welcome to email{" "}
                <a href={`mailto:${site.email}`} className="font-semibold text-brand-600 underline">
                  {site.email}
                </a>{" "}
                to ask about future opportunities.
              </p>
            </div>
          )}
          <Note className="mt-8" icon="lock">
            Please do not send passports, DBS certificates or other identity documents by email or through this website. Suitability and role-specific checks are carried out securely
            later in the recruitment process.
          </Note>
        </div>
      </section>

      <JsonLd data={breadcrumbLd([{ name: "Careers", path: "/careers/" }])} />
    </>
  );
}
