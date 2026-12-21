import Image from "next/image";
import { futureFaqs } from "@/content/faqs";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection } from "@/components/sections";
import { Breadcrumb, CtaLink, Eyebrow, PhoneLink, SectionHeader } from "@/components/ui";
import { Rich } from "@/components/Rich";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

/**
 * Future Services: Specialist Residential Care & Short Breaks (owner's "Proposed Services" copy).
 * These services are in development and NOT operational. Do not add booking calendars, beds, rates
 * or admission dates until management confirms CQC registration and operational readiness.
 * Layout from the owner's document: full-width photo above a midnight panel, two service cards,
 * six gold-icon commitments, and a register-interest button that leads to the enquiry form.
 * The old respite URL is kept so existing links still work.
 */
export const metadata = pageMeta({
  title: "Proposed Residential Care & Short Breaks",
  description:
    "Explore Helpers Avenue’s plans for specialist residential care and short breaks in Norfolk. Register your interest in our proposed services, subject to approval.",
  path: "/respite-short-breaks/",
  image: img("development-hero"),
});

const proposed = [
  {
    title: "Specialist Residential Care",
    text: "Small, homely residential settings designed around the individual, with personalised care, meaningful daily experiences and specialist support for adults with complex needs.",
    image: "future-residential",
    alt: "A bright, homely lounge with a soft sofa, armchairs and a garden view",
    icon: "home",
  },
  {
    title: "Specialist Respite & Short Breaks",
    text: "Carefully planned short stays designed to offer individuals enriching experiences, continuity of care and personalised support, while providing families and unpaid carers with valuable time to rest and recharge.",
    image: "future-short-breaks",
    alt: "A young woman baking cakes in a kitchen with a smiling support worker beside her",
    icon: "sun",
  },
];

const intendedFor = [
  "Learning Disabilities",
  "Autism",
  "Complex Physical Health Needs",
  "Physical Disabilities",
  "Acquired Brain Injuries",
  "Complex Behavioural Support Needs",
  "Multiple and Co-existing Care Needs",
];

const commitments = [
  { icon: "sparkles", title: "Exceptional Environments", text: "Beautiful, comfortable and thoughtfully designed living spaces." },
  { icon: "heart", title: "Personalised Care", text: "Support shaped around each person’s needs, choices and aspirations." },
  { icon: "award", title: "Specialist Expertise", text: "Skilled, compassionate and responsive professionals." },
  { icon: "smile", title: "Meaningful Experiences", text: "Opportunities for enjoyment, personal development and fulfilment." },
  { icon: "handshake", title: "Trusted Partnerships", text: "Collaborative relationships with families, commissioners and professionals." },
  { icon: "shieldCheck", title: "Quality Without Compromise", text: "A commitment to dignity, safety and continuous improvement." },
];

export default function FutureServices() {
  return (
    <>
      {/* Full-width photograph above the midnight panel */}
      <section aria-labelledby="page-title" className="bg-ink-950 text-white">
        <div aria-hidden className="hidden xl:block xl:h-[7.25rem]" />
        <div className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] lg:aspect-[21/7] 2xl:aspect-[21/6]">
          <Image
            src={img("development-hero")}
            alt="A daughter with her elderly father at home, then a Helpers Avenue support worker sitting with him"
            fill
            preload
            sizes="100vw"
            className="animate-hero-settle object-cover"
            style={{ objectPosition: "50% 35%" }}
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-950 to-transparent" />
        </div>
        <div className="container-x pb-16 pt-8 md:pb-20 md:pt-10">
          <Breadcrumb items={[{ label: "Future Services" }]} />
          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
            <div className="animate-fade-up">
              <div className="flex flex-wrap items-center gap-3">
                <Eyebrow light>Our next chapter</Eyebrow>
                <span className="chip bg-gold-300/15 text-sm text-gold-200 ring-1 ring-gold-300/40">In Development</span>
              </div>
              <h1 id="page-title" className="mt-5 text-[clamp(2.4rem,4.4vw,4rem)] font-bold leading-[1.05] tracking-[-0.02em]">
                <Rich text={"Exceptional Care.\n*Meaningful Living.*"} accentClass="text-gold-300" />
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
                Thoughtfully designed environments where individuality, comfort, dignity and specialist care come together.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-white/[0.06] p-7 ring-1 ring-white/10">
              <p className="text-lg font-bold">Specialist Residential Care | Respite &amp; Short Breaks</p>
              <p className="mt-3 text-white/75">Currently in development, subject to the required regulatory approvals. Not yet operational.</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <CtaLink href="#contact">Register Your Interest</CtaLink>
                <PhoneLink light />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* A new standard */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <Eyebrow>Our vision</Eyebrow>
            <h2 className="h-section mt-4">
              <Rich text="A new standard *in specialist care.*" />
            </h2>
          </div>
          <div className="prose-body grid gap-4">
            <p>
              At Helpers Avenue, our vision extends beyond meeting care needs. We believe everyone deserves a place where they feel valued, understood, comfortable and empowered to live a meaningful life.
            </p>
            <p>
              As part of our continued development, we are working towards introducing specialist residential care and short-break services for adults who require individualised support within thoughtfully
              designed, homely environments.
            </p>
            <p>
              Our ambition is to bring together specialist expertise, compassionate care and exceptional living environments, with each person’s wellbeing, preferences and aspirations at the heart of their
              support.
            </p>
          </div>
        </div>

        {/* Two service cards */}
        <div className="container-x mt-16">
          <SectionHeader eyebrow="Our proposed services" title="Two services, *one commitment.*" align="left" />
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {proposed.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 100} className="card flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image src={img(s.image)} alt={s.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <span className="grid size-12 place-items-center rounded-2xl bg-gold-100 text-gold-600">
                    <Icon name={s.icon} />
                  </span>
                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-ink-600">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Who we intend to support */}
      <section className="bg-mint-50 py-20 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <Eyebrow>Who we intend to support</Eyebrow>
            <h2 className="h-section mt-4">
              <Rich text="Developed with *individual needs in mind.*" />
            </h2>
            <p className="lead mt-5">Our proposed services are being developed with the needs of adults with the following in mind:</p>
          </div>
          <div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {intendedFor.map((t) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold shadow-soft">
                  <Icon name="check" className="size-5 shrink-0 text-brand-600" strokeWidth={3} />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-ink-600">
              Suitability will be determined through individual assessment, professional collaboration, service capabilities and the applicable regulatory approvals.
            </p>
          </div>
        </div>
      </section>

      {/* Six commitments */}
      <section className="relative overflow-hidden bg-ink-950 py-20 text-white md:py-28">
        <div aria-hidden className="pointer-events-none absolute -right-32 top-0 size-[30rem] rounded-full bg-brand-600/25 blur-3xl" />
        <div className="container-x relative">
          <SectionHeader light eyebrow="Our signature commitments" title="What will *define our care.*" />
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {commitments.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 2) * 80} className="flex gap-5 rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-400 text-ink-950">
                  <Icon name={c.icon} />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{c.title}</h3>
                  <p className="mt-1.5 text-white/75">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Early engagement */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-10 rounded-[2rem] bg-brand-600 p-8 text-white md:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-16">
            <div>
              <Eyebrow light>Early engagement with commissioners and families</Eyebrow>
              <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-4xl">Let’s shape the possibilities together.</h2>
              <p className="mt-5 text-lg text-white/90">
                We welcome early conversations with commissioners, healthcare professionals, social workers and families who are exploring future specialist residential care or short-break arrangements.
              </p>
              <p className="mt-3 text-lg text-white/90">
                These conversations will help inform the development of our services and ensure that our proposed provision reflects the needs of the individuals and communities we aspire to serve.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <CtaLink href="#contact" className="min-h-[3.6rem] px-8 text-lg">
                Register Your Interest
              </CtaLink>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-4 rounded-[1.75rem] border border-ink-900/10 bg-sand-50 p-6 md:p-8">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold-100 text-gold-600">
              <Icon name="shield" />
            </span>
            <div>
              <h2 className="font-bold">Regulatory statement</h2>
              <p className="mt-1.5 text-ink-700">
                Our specialist residential care and accommodation-based respite services are currently in development and are not yet operational. Their commencement is subject to obtaining the required
                CQC registration or variation and completing our operational readiness arrangements.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection faqs={futureFaqs} title="Questions about *our future services.*" more={false} />
      <ContactSection
        eyebrow="Register your interest"
        title="Let’s shape *the possibilities together.*"
        lead="Tell us about the future specialist residential care or short-break arrangements you are exploring. Registering interest is not a booking and does not reserve a place."
        preset={{ service: "Future service" }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Future Services", path: "/respite-short-breaks/" }])} />
    </>
  );
}
