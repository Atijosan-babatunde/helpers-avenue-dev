import Image from "next/image";
import Link from "next/link";
import type { Faq } from "@/content/faqs";
import { defaultApproach, getService, type ServiceSlug, type Step } from "@/content/services";
import { site } from "@/content/site";
import { cn, img, pad } from "@/lib/utils";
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
          <Breadcrumb items={[{ label: crumb }]} />
          <h1 id="page-title" className="mt-5 text-[clamp(2.1rem,3.3vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em]">
            {h1}
          </h1>
          <p className="mt-4 text-xl font-semibold text-white/90 md:text-2xl">
            <Rich text={tagline} accentClass="text-gold-300" />
          </p>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-white/85">{lead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <CtaLink href={ctaHref}>{cta}</CtaLink>
            <PhoneLink light />
          </div>
          {cqc && <CqcBadge light className="mt-5" />}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Approach steps */
export function ApproachSteps({ title = defaultApproach.title, steps = defaultApproach.steps, eyebrow = "Our approach" }: { title?: string; steps?: Step[]; eyebrow?: string }) {
  const icons = ["ear", "search", "clipboard", "route"];
  return (
    <section id="our-approach" className="bg-mint-50 py-20 md:py-28">
      <div className="container-x">
        <SectionHeader eyebrow={eyebrow} title={title} align="center" />
        <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <span aria-hidden className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent lg:block" />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="card relative p-7">
              <div className="flex items-center justify-between">
                <span className="relative grid size-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-[0_10px_24px_-10px_rgb(81_64_196/0.7)]">
                  <Icon name={icons[i % icons.length]} className="size-6" />
                </span>
                <span className="font-serif text-4xl italic text-ink-900/10">{pad(i + 1)}</span>
              </div>
              <h3 className="h-card mt-6">{s.title}</h3>
              <p className="mt-2 text-ink-600">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Journey (6-step) */
export function Journey({ steps, eyebrow, title, lead, footer }: { steps: Step[]; eyebrow: string; title: string; lead?: string; footer?: React.ReactNode }) {
  const icons = ["message", "phone", "search", "file", "users", "route"];
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-white md:py-28">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 size-[30rem] rounded-full bg-brand-600/25 blur-3xl" />
      <div className="container-x relative">
        <SectionHeader eyebrow={eyebrow} title={title} lead={lead} light />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 70} className="group relative bg-ink-950 p-8 transition hover:bg-ink-900">
              <div className="flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-xl bg-white/10 text-gold-300 transition group-hover:bg-gold-400 group-hover:text-ink-950">
                  <Icon name={icons[i % icons.length]} />
                </span>
                <span className="text-sm font-bold tabular-nums text-white/40">Step {pad(i + 1)}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-white/70">{s.text}</p>
            </Reveal>
          ))}
        </ol>
        {footer}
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
}: {
  faqs: Faq[];
  title: string;
  eyebrow?: string;
  lead?: string;
  id?: string;
  tone?: "white" | "sand";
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
                  <summary className="flex cursor-pointer list-none items-center gap-5 p-5 md:p-6">
                    <span className="font-serif text-lg italic text-brand-600">{pad(i + 1)}</span>
                    <span className="flex-1 text-[1.06rem] font-bold leading-snug">{f.q}</span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-mint-100 text-ink-700 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-5 pb-6 pl-[4.4rem] text-[1.02rem] leading-relaxed text-ink-700 md:px-6 md:pl-[4.9rem]">{f.a}</div>
                </details>
              </li>
            ))}
          </ul>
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
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {slugs.map((slug, i) => {
            const s = getService(slug)!;
            return (
              <Reveal as="li" key={slug} delay={i * 80}>
                <Link href={`/${slug}/`} className="group card flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image src={img(s.hero.image)} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="chip absolute left-4 top-4 bg-white/90 text-ink-900">{pad(i + 1)}</span>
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
