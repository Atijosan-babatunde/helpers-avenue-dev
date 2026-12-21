import Image from "next/image";
import Link from "next/link";
import { homeFaqs } from "@/content/faqs";
import { approach, contactIntro, families, faqIntro, heroSlides, homeIntro, homeServices, servicesClosing, servicesIntro } from "@/content/home";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { properties } from "@/content/properties";
import { FindSupport } from "@/components/FindSupport";
import { HeroSlider } from "@/components/HeroSlider";
import { IntroVideo } from "@/components/IntroVideo";
import { Icon } from "@/components/Icon";
import { PropertyCard } from "@/components/PropertyCard";
import { Reveal } from "@/components/client";
import { ServiceJumpNav } from "@/components/motion";
import { ContactSection, FaqSection, JourneySteps } from "@/components/sections";
import { ProfessionalsBlock } from "@/components/ProfessionalsBlock";
import { CheckItem, CtaLink, Eyebrow, SectionHeader } from "@/components/ui";
import { Rich } from "@/components/Rich";
import { pageMeta } from "@/lib/seo";
import { cn, img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Helpers Avenue | Specialist Supported Living & Complex Care in Norfolk",
  description:
    "Personalised supported living and complex care for adults with learning disabilities, autism, mental health conditions and complex needs in Norwich, Watton and Norfolk.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <HeroSlider slides={heroSlides} />

      {/* Introduction */}
      <section aria-labelledby="intro-title" className="py-16 md:py-24">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="intro-title" className="h-section">
              <Rich text={homeIntro.title} />
            </h2>
            <p className="lead mt-6">{homeIntro.text}</p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink-600">
              <Icon name="play" className="size-4" /> Watch our one-minute introduction
            </p>
          </div>
          <IntroVideo
            src="/videos/helpers-avenue-intro.mp4"
            poster={img("video-poster")}
            label="Helpers Avenue introduction video, 1 minute, with captions"
            className="mx-auto mt-10 w-full max-w-md sm:max-w-none md:mt-14"
          />
        </div>
      </section>

      {/* Registration and rating */}
      <section aria-label="Registration and rating" className="border-y border-ink-900/[0.07] bg-white">
        <ul className="container-x grid divide-ink-900/[0.07] py-2 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
          {[
            { icon: "shieldCheck", t: "CQC registered, rated Good", d: `Inspection report published ${site.cqc.published}.`, href: site.cqc.url, green: true },
            { icon: "calendar", t: `Established ${site.founded}`, d: "Registered with the Care Quality Commission for personal care." },
            { icon: "users", t: "Individualised support", d: "Adults with learning disabilities, autism, mental health conditions and complex needs." },
            { icon: "pin", t: "Norwich, Watton and Norfolk", d: "Based in Norwich, supporting Watton and nearby areas." },
          ].map((x) => (
            <li key={x.t} className="flex items-start gap-4 px-2 py-6 lg:px-8 lg:first:pl-0">
              <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", x.green ? "bg-[#e3f4ea] text-[#1f7a46]" : "bg-brand-50 text-brand-600")}>
                <Icon name={x.icon} />
              </span>
              <div>
                {x.href ? (
                  <a href={x.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold hover:text-brand-600">
                    {x.t} <Icon name="external" className="size-3.5" />
                  </a>
                ) : (
                  <p className="font-bold">{x.t}</p>
                )}
                <p className="mt-0.5 text-sm text-ink-600">{x.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Services */}
      <section id="divisions" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Eyebrow>Our services</Eyebrow>
              <h2 className="h-section mt-4">
                <Rich text={servicesIntro.title} />
              </h2>
            </div>
            <div className="prose-body grid gap-4 lg:col-span-7">
              {servicesIntro.paras.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
          <ServiceJumpNav items={homeServices.map((s) => ({ id: s.id, label: s.shortName }))} />
          <ol className="mt-6 grid gap-8">
            {homeServices.map((s, i) => (
              <li key={s.id} id={s.id} className="scroll-mt-28">
                <Reveal className="group grid overflow-hidden rounded-[2rem] border border-ink-900/[0.07] bg-white shadow-soft xl:grid-cols-2">
                  {/* The photo fills its side of the top row, kept wide so nobody is cropped out. The list spans the card below. */}
                  <div className={cn("relative aspect-[4/3] md:aspect-video xl:aspect-auto xl:min-h-[25rem]", i % 2 === 1 && "xl:order-2")}>
                    <Image src={img(s.image)} alt={s.alt} fill sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.04]" style={{ objectPosition: s.focus }} />
                  </div>
                  <div className="self-center p-7 md:p-10">
                    <h3 className="text-3xl font-extrabold tracking-tight">
                      <Link href={s.href} className="hover:text-brand-600">
                        {s.name}
                      </Link>
                    </h3>
                    <p className="mt-2 font-serif text-lg italic text-brand-600">{s.tagline}</p>
                    <div className="mt-4 grid gap-3 leading-relaxed text-ink-700">
                      {s.paras.map((t) => (
                        <p key={t}>{t}</p>
                      ))}
                    </div>
                  </div>
                  <div className="bg-mint-50 p-7 md:p-10 xl:order-3 xl:col-span-2">
                    <p className="font-bold">{s.listIntro}</p>
                    <ul className="mt-4 grid gap-3 text-[0.95rem] leading-snug text-ink-700 sm:grid-cols-2 sm:gap-x-8 xl:grid-cols-3">
                      {s.items.map((t) => (
                        <CheckItem key={t}>{t}</CheckItem>
                      ))}
                    </ul>
                    <div className="mt-7 grid gap-5 border-t border-ink-900/10 pt-6 xl:grid-cols-[1fr_auto] xl:items-center xl:gap-12">
                      <p className="leading-relaxed text-ink-700">{s.closing}</p>
                      <CtaLink href={s.cta.href} className="justify-self-start py-3 text-center">
                        {s.cta.label}
                      </CtaLink>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 rounded-[2rem] bg-mint-50 p-8 md:p-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <div>
              <Eyebrow>{servicesClosing.eyebrow}</Eyebrow>
              <h2 className="h-section mt-4">
                <Rich text={servicesClosing.title} />
              </h2>
              <div className="prose-body mt-5 grid gap-4">
                {servicesClosing.paras.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <Link href={servicesClosing.link.href} className="link-arrow mt-6">
                {servicesClosing.link.label} <Icon name="arrow" className="size-4" />
              </Link>
            </div>
            <div className="self-center rounded-3xl bg-white p-7 shadow-soft md:p-8">
              <h3 className="text-2xl font-extrabold">{servicesClosing.cta.title}</h3>
              {servicesClosing.cta.paras.map((t) => (
                <p key={t} className="mt-3 text-ink-600">
                  {t}
                </p>
              ))}
              <CtaLink href="#contact" className="mt-6">
                {servicesClosing.cta.button}
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      {/* Find the right support */}
      <section id="find-support" className="relative scroll-mt-24 overflow-hidden bg-ink-950 py-20 text-white md:py-28">
        <div aria-hidden className="pointer-events-none absolute -right-32 top-0 size-[34rem] rounded-full bg-brand-600/30 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-40 bottom-0 size-[26rem] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-x relative">
          <SectionHeader
            light
            eyebrow="Find the right support"
            title="Not sure where to start? *Answer three questions.*"
            lead="We’ll suggest a good starting point and fill in the enquiry form for you. It only takes a moment, and you can always just call us."
          />
          <div className="mt-14">
            <FindSupport services={services.map((s) => ({ slug: s.slug, name: s.name, tagline: s.home.tagline, image: s.hero.image, enquiry: s.enquiryService }))} />
          </div>
        </div>
      </section>

      {/* Accommodation */}
      <section aria-labelledby="accommodation-title" className="bg-sand-50 py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Accommodation</Eyebrow>
            <h2 id="accommodation-title" className="h-section mt-4">
              <Rich text="A place to *feel at home.*" />
            </h2>
            <p className="lead mt-5">
              Explore potential supported living accommodation in Watton and Norwich, subject to individual assessment, availability and separate housing arrangements.
            </p>
            <ul className="mt-8 grid gap-4 font-semibold">
              {[
                ["image", "Genuine photographs of both homes"],
                ["scale", "Housing and care agreed separately"],
                ["clipboard", "Assessment comes first"],
              ].map(([i, t]) => (
                <li key={t} className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-xl bg-white text-brand-600 shadow-soft">
                    <Icon name={i} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <CtaLink href="/accommodation-opportunities/">Explore Our Accommodation</CtaLink>
              <CtaLink href="/accommodation-opportunities/#contact" variant="ghost">
                Discuss a Placement
              </CtaLink>
            </div>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {properties.map((p, i) => (
              <Reveal as="li" key={p.id} delay={i * 100}>
                <PropertyCard p={p} compact />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work: the owner's five-step journey */}
      <JourneySteps id="how-we-work" tone="white" cta={{ label: "See how we work", href: "/how-we-work/" }} />

      {/* Our approach */}
      <section id="our-approach" className="scroll-mt-24 bg-mint-50 py-20 md:py-28">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow>{approach.eyebrow}</Eyebrow>
              <h2 className="h-section mt-4">
                <Rich text={approach.title} />
              </h2>
              <div className="prose-body mt-6 grid gap-4">
                {approach.paras.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
            <Reveal className="relative aspect-[3/2] overflow-hidden rounded-[2rem] shadow-lift">
              <Image src={img(approach.image)} alt={approach.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </Reveal>
          </div>

          <h3 className="mt-20 text-3xl font-extrabold">{approach.guidesTitle}</h3>
          <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {approach.guides.map((g, i) => (
              <Reveal as="li" key={g.title} delay={(i % 3) * 90} className="card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={g.icon} />
                </span>
                <h4 className="mt-5 text-xl font-bold">{g.title}</h4>
                <p className="mt-2 text-ink-600">{g.text}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-ink-600">
              <Icon name="shield" className="mt-0.5 size-5 shrink-0 text-gold-600" />
              {approach.guidesNote}
            </p>
            <CtaLink href="/who-we-support/" variant="ghost" className="shrink-0">
              See who we support
            </CtaLink>
          </div>

          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-8 shadow-soft md:p-12">
              <h3 className="text-3xl font-extrabold leading-tight">
                <Rich text={approach.beyond.title} />
              </h3>
              <div className="prose-body mt-5 grid gap-4">
                {approach.beyond.paras.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] bg-ink-900 p-8 text-white md:p-12">
              <Eyebrow light>{approach.promise.title}</Eyebrow>
              <h3 className="mt-4 text-2xl font-bold leading-snug md:text-3xl">{approach.promise.lead}</h3>
              <p className="mt-5 text-lg text-white/80">{approach.promise.text}</p>
              <p className="mt-6 font-bold uppercase tracking-wide text-gold-300">{approach.promise.strap}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-brand-600 p-8 text-white md:flex-row md:items-center md:p-12">
            <div className="max-w-2xl">
              <h3 className="text-3xl font-extrabold">{approach.cta.title}</h3>
              {approach.cta.paras.map((t) => (
                <p key={t} className="mt-2 text-lg text-white/90">
                  {t}
                </p>
              ))}
            </div>
            <CtaLink href="#contact" className="shrink-0">
              {approach.cta.button}
            </CtaLink>
          </div>

          <div className="mt-16 grid gap-10 rounded-[2rem] bg-white p-8 shadow-soft md:p-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <Eyebrow>Quality and safety</Eyebrow>
              <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight">
                Quality that starts <em className="accent text-brand-600">with the individual.</em>
              </h3>
              <p className="mt-4 text-ink-600">{site.legalName} is registered with the Care Quality Commission (CQC) for the regulated activity of personal care.</p>
              <Link href="/quality-and-safety/" className="link-arrow mt-6">
                Quality, safety and governance <Icon name="arrow" className="size-4" />
              </Link>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-2xl bg-ink-900/[0.07]">
              {[
                ["Assessed individually", "Every enquiry is assessed on its own merits. We do not offer fixed, one-size-fits-all packages."],
                ["Staffing built around the person", "1:1, 2:1 or 3:1 support, waking nights or 24-hour arrangements, where assessed and operationally achievable."],
                ["Safety planned in", "Risks are talked through with the person and those around them, written into the support plan and reviewed as needs change."],
                ["Joined-up working", "We work openly with commissioners, families and the professionals who know the person, from the first conversation onwards."],
                ["Homes in Norwich and Watton", "Supported living accommodation may be explored, subject to assessment, availability and separate housing arrangements."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4 bg-white p-5">
                  <Icon name="check" className="mt-1 size-5 shrink-0 text-brand-600" strokeWidth={3} />
                  <div>
                    <h4 className="font-bold">{t}</h4>
                    <p className="mt-1 text-ink-600">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Private support */}
      <section className="py-20 md:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative order-last lg:order-first">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] shadow-lift">
              <Image src={img("family-hug")} alt="Two parents with their arms around their adult son, all three smiling" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-4 max-w-[16rem] rounded-3xl bg-white p-5 shadow-lift md:-right-8">
              <p className="font-serif text-lg italic leading-snug text-ink-900">“{families.short.split(".")[0]}.”</p>
            </div>
          </Reveal>
          <div>
            <Eyebrow>{families.eyebrow}</Eyebrow>
            <h2 className="h-section mt-4">
              <Rich text={families.title} />
            </h2>
            <p className="mt-3 font-serif text-lg italic text-brand-700">{families.strap}</p>
            <p className="lead mt-5">{families.text}</p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {families.pillars.map((t) => (
                <li key={t} className="chip bg-mint-100 py-2 text-sm text-ink-800">
                  <Icon name="check" className="size-3.5 text-brand-600" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
            <ul aria-label="You might be considering" className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                ["home", "Independent living", "For an adult family member", "/specialist-supported-living/"],
                ["heart", "More complex support", "As someone’s needs change", "/specialist-complex-care/"],
                ["smile", "Mental health support", "Stability, confidence and wellbeing", "/who-we-support/#mental-health"],
                ["file", "Privately funded", "Clear costs before you agree", "/private-support/#costs"],
              ].map(([i, t, d, href]) => (
                <li key={t}>
                  <Link href={href} className="group flex items-center gap-4 rounded-2xl border border-ink-900/10 p-4 transition hover:border-brand-600 hover:bg-brand-50">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white">
                      <Icon name={i} />
                    </span>
                    <span>
                      <span className="block font-bold">{t}</span>
                      <span className="text-sm text-ink-600">{d}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaLink href="#contact">Start a Confidential Conversation</CtaLink>
              <CtaLink href="/private-support/" variant="ghost">
                For Families
              </CtaLink>
            </div>
          </div>
        </div>
      </section>

      {/* Professionals */}
      <ProfessionalsBlock contactHref="#contact" />

      <FaqSection id="faq" faqs={homeFaqs} eyebrow={faqIntro.eyebrow} title={faqIntro.title} lead={faqIntro.lead} />

      <ContactSection eyebrow={contactIntro.eyebrow} title={contactIntro.title} lead={contactIntro.lead} />
    </>
  );
}
