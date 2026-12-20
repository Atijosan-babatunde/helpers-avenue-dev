import Image from "next/image";
import Link from "next/link";
import { families, professionals } from "@/content/home";
import { site } from "@/content/site";
import { cn, img } from "@/lib/utils";
import { Icon } from "./Icon";
import { Rich } from "./Rich";
import { Reveal } from "./client";
import { CheckItem, CtaLink, Eyebrow, PhoneLink, SectionHeader } from "./ui";

/** "Trusted Partnerships. Meaningful Outcomes." Used on the home page and the professional referrals page. */
export function ProfessionalsBlock({ heading = true, contactHref = "/professional-referrals/#contact" }: { heading?: boolean; contactHref?: string }) {
  const p = professionals;
  return (
    <section className="relative overflow-hidden bg-ink-950 py-20 text-white md:py-28">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-[0.06] invert" />
      <div className="container-x relative">
        {heading && (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-6">
              <Eyebrow light>{p.eyebrow}</Eyebrow>
              <h2 className="h-section mt-4 text-white">
                <Rich text={p.title} accentClass="text-gold-300" />
              </h2>
            </div>
            <div className="grid gap-4 text-lg leading-relaxed text-white/75 lg:col-span-6">
              {p.paras.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        )}
        <div className={cn("grid gap-5 lg:grid-cols-3", heading && "mt-14")}>
          <div className="rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10">
            <h3 className="text-xl font-bold">{p.partners.title}</h3>
            <p className="mt-2 text-white/70">We welcome:</p>
            <ul className="mt-5 grid gap-3 text-white/85">
              {p.partners.items.map((t) => (
                <CheckItem key={t} tone="light">
                  {t}
                </CheckItem>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-5">
            <div className="flex-1 rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10">
              <h3 className="text-xl font-bold">{p.solutions.title}</h3>
              <p className="mt-3 leading-relaxed text-white/80">{p.solutions.text}</p>
            </div>
            <div className="rounded-[1.75rem] bg-gold-400 p-7 text-ink-950">
              <Icon name="shield" className="size-6" />
              <p className="mt-3 font-semibold leading-relaxed">{p.funding}</p>
            </div>
          </div>
          <div className="rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10">
            <h3 className="text-xl font-bold">{p.understanding.title}</h3>
            <p className="mt-2 text-white/70">{p.understanding.intro}</p>
            <ul className="mt-5 grid gap-3 text-white/85">
              {p.understanding.items.map((t) => (
                <CheckItem key={t} tone="light">
                  {t}
                </CheckItem>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 grid gap-6 rounded-[1.75rem] bg-white/[0.05] p-7 ring-1 ring-white/10 lg:grid-cols-[1fr_auto] lg:items-center">
          <p className="flex items-start gap-3 text-white/80">
            <Icon name="lock" className="mt-0.5 size-5 shrink-0 text-gold-300" />
            {p.understanding.closing}
          </p>
          <div className="flex flex-wrap gap-3">
            <CtaLink href={contactHref}>Make a Professional Referral</CtaLink>
            <PhoneLink light label={`Speak to Our Team: ${site.phone.display}`} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Personalised Support. Exceptional Attention." The families block on the home page. */
export function FamiliesBlock() {
  const f = families;
  return (
    <section className="py-20 md:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-last lg:order-first">
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={img("family-hug")} alt="Two parents with their arms around their adult son, all three smiling" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 -right-4 max-w-[17rem] rounded-3xl bg-white p-5 shadow-lift md:-right-8">
            <p className="font-serif text-lg italic leading-snug text-ink-900">“{f.short}”</p>
          </div>
        </Reveal>
        <div>
          <SectionHeader eyebrow={f.eyebrow} title={f.title} align="left" />
          <p className="mt-4 font-serif text-xl italic text-brand-700">{f.strap}</p>
          <p className="prose-body mt-5">{f.text}</p>
          <ul className="mt-7 flex flex-wrap gap-2">
            {f.pillars.map((t) => (
              <li key={t} className="chip bg-mint-100 py-2 text-sm text-ink-800">
                <Icon name="check" className="size-3.5 text-brand-600" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href="/private-support/#contact">Talk to Our Team</CtaLink>
            <CtaLink href="/private-support/" variant="ghost">
              For families
            </CtaLink>
          </div>
          <p className="mt-4 text-sm font-medium text-ink-600">
            {f.note}{" "}
            <Link href="/frequently-asked-questions/" className="font-semibold text-brand-600 underline underline-offset-2">
              View All Questions
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
