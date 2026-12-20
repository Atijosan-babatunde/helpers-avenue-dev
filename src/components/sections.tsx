import Image from "next/image";
import Link from "next/link";
import type { Faq } from "@/content/faqs";
import { getService, type ServiceSlug } from "@/content/services";
import { journey } from "@/content/journey";
import { site } from "@/content/site";
import { cn, img } from "@/lib/utils";
import { faqLd, JsonLd } from "@/lib/seo";
import { Icon } from "./Icon";
import { Rich } from "./Rich";
import { Reveal } from "./client";
import { CtaLink, CqcBadge, PhoneLink, SectionHeader, Breadcrumb } from "./ui";
import { EnquiryForm, type EnquiryPreset } from "./EnquiryForm";

/* ---------------------------------------------------------------- Page hero */
/**
 * Same look as the home page hero: on large screens the photo fills the right and fades into the
 * words on the left, so text never covers anyone's face. On phones the photo sits on top.
 */
export function PageHero({
  image,
  alt,
  focus = "60% 30%",
  h1,
  tagline,
  lead,
  cta,
  crumb,
  cqc = true,
  ctaHref = "#contact",
  secondary,
  crumbs,
}: {
  image: string;
  alt: string;
  /** CSS object-position: which part of the photo to keep in view. */
  focus?: string;
  h1: string;
  tagline: string;
  lead: string;
  cta: string;
  crumb: string;
  cqc?: boolean;
  ctaHref?: string;
  /** A second button, shown instead of the phone button. */
  secondary?: { label: string; href: string };
  /** Breadcrumb trail above the current page, if it is not directly under Home. */
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-ink-950 text-white">
      <div className="relative -z-10 aspect-[4/3] w-full overflow-hidden sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[68%] xl:top-[7.25rem]">
        <Image src={img(image)} alt={alt} fill preload sizes="(min-width: 1024px) 90vw, 135vw" className="animate-hero-settle object-cover lg:[clip-path:inset(0_0_0_3px)]" style={{ objectPosition: focus }} />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink-950 to-transparent lg:hidden" />
        <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(18_15_43)_0%,rgb(18_15_43/0.8)_16%,rgb(18_15_43/0.25)_32%,transparent_45%)] lg:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-ink-950/70 to-transparent lg:block" />
      </div>
      <div className="container-x flex items-center pb-14 pt-6 lg:min-h-[38rem] lg:py-16 xl:min-h-[46rem] xl:pt-44">
        <div className="max-w-[36rem] animate-fade-up lg:max-w-[min(32rem,38vw)]">
          <Breadcrumb items={[...(crumbs ?? []), { label: crumb }]} />
          <h1 id="page-title" className="mt-5 text-[clamp(2.1rem,3.3vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em]">
            {h1}
          </h1>
          <p className="mt-4 text-xl font-semibold text-white/90 md:text-2xl">
            <Rich text={tagline} accentClass="text-gold-300" />
          </p>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-white/85">{lead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <CtaLink href={ctaHref}>{cta}</CtaLink>
            {secondary ? (
              <CtaLink href={secondary.href} variant="ghost-light">
                {secondary.label}
              </CtaLink>
            ) : (
              <PhoneLink light />
            )}
          </div>
          {cqc && <CqcBadge light className="mt-5" />}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- The five-step journey */
/**
 * The signature five-step journey (Connect, Understand, Personalise, Prepare, Flourish), used on every
 * page that explains how support begins. Five equal cards on desktop, a vertical timeline on phones.
 * `professional` adds the referral detail under each stage.
 */
export function JourneySteps({
  eyebrow = journey.eyebrow,
  title = journey.title,
  lead = journey.lead,
  tone = "mint",
  professional,
  closing = true,
  cta,
  id = "our-approach",
}: {
  eyebrow?: string;
  title?: string;
  lead?: string;
  tone?: "mint" | "white" | "dark";
  professional?: boolean;
  closing?: boolean;
  cta?: { label: string; href: string };
  id?: string;
}) {
  const dark = tone === "dark";
  return (
    <section id={id} className={cn("relative scroll-mt-24 overflow-hidden py-20 md:py-28", tone === "mint" && "bg-mint-50", dark && "bg-ink-950 text-white")}>
      {dark && <div aria-hidden className="pointer-events-none absolute -left-40 top-10 size-[30rem] rounded-full bg-brand-600/25 blur-3xl" />}
      <div className="container-x relative">
        <SectionHeader eyebrow={eyebrow} title={title} lead={lead} light={dark} />
        <ol className="relative mt-14 grid gap-0 md:grid-cols-2 md:gap-5 lg:grid-cols-5 lg:gap-4">
          {journey.steps.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 80}
              className={cn(
                "relative flex gap-5 pb-8 last:pb-0 md:flex-col md:gap-0 md:rounded-3xl md:p-6 md:pb-6",
                dark ? "md:bg-white/[0.05] md:ring-1 md:ring-white/10" : "md:bg-white md:shadow-soft md:ring-1 md:ring-ink-900/[0.05]",
              )}
            >
              {/* phone timeline line */}
              {i < journey.steps.length - 1 && (
                <span aria-hidden className={cn("absolute left-6 top-14 bottom-0 w-px md:hidden", dark ? "bg-white/15" : "bg-brand-200")} />
              )}
              <span className={cn("relative grid size-12 shrink-0 place-items-center rounded-2xl", dark ? "bg-gold-400 text-ink-950" : "bg-brand-600 text-white")}>
                <Icon name={s.icon} className="size-5" />
              </span>
              <div className="md:mt-5">
                <p className={cn("text-xs font-bold uppercase tracking-[0.16em]", dark ? "text-gold-300" : "text-brand-600")}>Stage {i + 1}</p>
                <h3 className="mt-1 text-xl font-extrabold tracking-tight">{s.title}</h3>
                <p className={cn("mt-2 font-serif text-[1.05rem] italic leading-snug", dark ? "text-white/90" : "text-brand-700")}>{s.lead}</p>
                <p className={cn("mt-3 text-[0.95rem] leading-relaxed", dark ? "text-white/70" : "text-ink-600")}>{s.text}</p>
                {professional && s.professional && (
                  <p className={cn("mt-4 border-t pt-4 text-sm leading-relaxed", dark ? "border-white/10 text-white/80" : "border-ink-900/10 text-ink-700")}>
                    <span className="font-bold">For referrals: </span>
                    {s.professional}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </ol>
        {closing && (
          <div
            className={cn(
              "mt-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] p-8 md:flex-row md:items-center md:p-10",
              dark ? "bg-white/[0.06] ring-1 ring-white/10" : tone === "mint" ? "bg-white shadow-soft" : "bg-mint-50",
            )}
          >
            <div className="max-w-2xl">
              <p className="text-2xl font-extrabold leading-snug">{journey.closing.title}</p>
              <p className={cn("mt-2 text-lg", dark ? "text-white/75" : "text-ink-700")}>{journey.closing.text}</p>
            </div>
            {cta && (
              <CtaLink href={cta.href} variant={dark ? "gold" : "blue"} className="shrink-0">
                {cta.label}
              </CtaLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- FAQ */
export function FaqSection({
  faqs,
  title,
  eyebrow = "FAQs",
  lead,
  id = "questions",
  tone = "white",
  more = true,
  links,
}: {
  faqs: Faq[];
  title: string;
  eyebrow?: string;
  lead?: string;
  id?: string;
  tone?: "white" | "sand";
  /** Show a "View All Questions" link to the FAQ page. */
  more?: boolean;
  /** Optional "find out more" link under an answer, by its position in the list. */
  links?: Record<number, { label: string; href: string }>;
}) {
  return (
    <section id={id} className={cn("py-20 md:py-28", tone === "sand" ? "bg-sand-50" : "bg-white")}>
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionHeader eyebrow={eyebrow} title={title} align="left" lead={lead} />
            <div className="mt-8 rounded-3xl bg-ink-900 p-6 text-white">
              <p className="font-bold">Rather talk it through?</p>
              <p className="mt-1 text-sm text-white/70">Speak to our team directly.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={site.phone.href} className="btn btn-gold min-h-11 text-sm">
                  <Icon name="phone" className="size-4" /> {site.phone.display}
                </a>
                <a href={`mailto:${site.email}`} className="btn btn-ghost-light min-h-11 text-sm">
                  Email us
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <ul className="grid gap-3">
            {faqs.map((f, i) => (
              <li key={f.q} id={`${id === "faq" ? "faq" : id}-${i + 1}`}>
                <details className="group card overflow-hidden transition open:shadow-lift [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center gap-5 rounded-3xl p-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-gold-300 md:p-6">
                    <span className="flex-1 text-[1.06rem] font-bold leading-snug">{f.q}</span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mint-100 text-ink-700 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-5 pb-6 text-[1.02rem] leading-relaxed text-ink-700 md:px-6">
                    <p>{f.a}</p>
                    {links?.[i] &&
                      (links[i].href.startsWith("http") ? (
                        <a href={links[i].href} target="_blank" rel="noopener noreferrer" className="link-arrow mt-3 text-sm">
                          {links[i].label} <Icon name="external" className="size-4" />
                        </a>
                      ) : (
                        <Link href={links[i].href} className="link-arrow mt-3 text-sm">
                          {links[i].label} <Icon name="arrow" className="size-4" />
                        </Link>
                      ))}
                  </div>
                </details>
              </li>
            ))}
          </ul>
          {more && (
            <Link href="/frequently-asked-questions/" className="link-arrow mt-8">
              View All Questions <Icon name="arrow" className="size-4" />
            </Link>
          )}
        </div>
      </div>
      <JsonLd data={faqLd(faqs)} />
    </section>
  );
}

/* ---------------------------------------------------------------- Related services */
export function RelatedServices({ eyebrow, title, slugs }: { eyebrow: string; title: string; slugs: ServiceSlug[] }) {
  return (
    <section className="bg-sand-50 py-20 md:py-24">
      <div className="container-x">
        <SectionHeader eyebrow={eyebrow} title={title} />
        <ul className={cn("mt-12 grid gap-5", slugs.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3")}>
          {slugs.map((slug, i) => {
            const s = getService(slug)!;
            return (
              <Reveal as="li" key={slug} delay={i * 80}>
                <Link href={`/${slug}/`} className="group card flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={img(s.hero.image)} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-bold">{s.shortName}</h3>
                    <p className="mt-2 flex-1 text-ink-600">{s.relatedBlurb}</p>
                    <span className="link-arrow mt-5">
                      {s.home.explore} <Icon name="arrow" className="size-4 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Contact */
export function ContactSection({ eyebrow, title, lead, preset }: { eyebrow: string; title: string; lead: string; preset?: EnquiryPreset }) {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden bg-mint-50 py-20 md:py-28">
      <div aria-hidden className="bg-grid absolute inset-0 mask-fade-b opacity-60" />
      <div className="container-x relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow={eyebrow} title={title} align="left" lead={lead} />
          <ul className="mt-10 grid gap-4">
            {[
              ["shield", "Confidential", "Your enquiry goes only to the team who deal with enquiries."],
              ["message", "No obligation", "A first conversation is just that: a conversation."],
              ["lock", "No medical details needed", "We agree a secure way to share anything detailed later."],
            ].map(([icon, t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-brand-600 shadow-soft">
                  <Icon name={icon} />
                </span>
                <span>
                  <span className="block font-bold">{t}</span>
                  <span className="text-ink-600">{d}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4 rounded-3xl border border-ink-900/10 bg-white p-5">
            <div className="grid size-12 place-items-center rounded-full bg-brand-600 text-white">
              <Icon name="phone" />
            </div>
            <div>
              <p className="text-sm text-ink-600">Prefer to talk?</p>
              <a href={site.phone.href} className="text-xl font-extrabold tracking-tight hover:text-brand-600">
                {site.phone.display}
              </a>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7">
          <EnquiryForm preset={preset} />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Simple callout with image */
export function SplitImage({
  image,
  alt,
  reverse,
  children,
  illustration,
  tone = "white",
}: {
  image: string;
  alt: string;
  reverse?: boolean;
  children: React.ReactNode;
  illustration?: boolean;
  tone?: "white" | "sand" | "mint";
}) {
  return (
    <section className={cn("py-20 md:py-24", tone === "sand" && "bg-sand-50", tone === "mint" && "bg-mint-50")}>
      <div className={cn("container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20", reverse && "lg:[&>*:first-child]:order-2")}>
        <Reveal className="relative">
          <div className="group relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={img(image)} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-out group-hover:scale-[1.04]" />
            {illustration && (
              <span className="chip absolute left-4 top-4 bg-white/90 text-ink-700 backdrop-blur">
                <Icon name="image" className="size-3.5" /> Illustration
              </span>
            )}
          </div>
          <div aria-hidden className="absolute -bottom-5 -right-5 -z-10 h-2/3 w-2/3 rounded-[2rem] bg-gold-200/60" />
        </Reveal>
        <div>{children}</div>
      </div>
    </section>
  );
}
