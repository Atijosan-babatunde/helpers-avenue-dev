"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { site } from "@/content/site";
import { cn, img } from "@/lib/utils";
import { Icon } from "./Icon";

type Slide = { href: string; name: string; image: string; alt: string };
const DURATION = 7000;

/**
 * Full-screen photo slider, laid out like the current site's hero:
 * service label, headline, intro, quick links, then the two buttons on the left and the
 * pause button + numbered service tabs on the right. Phones get progress bars at the top instead.
 */
export function HeroSlider({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  const go = useCallback((n: number) => setI((n + slides.length) % slides.length), [slides.length]);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, go]);

  const s = slides[i];
  const pauseBtn = (cls: string) => (
    <button
      type="button"
      onClick={() => setPaused((p) => !p)}
      className={cn("grid shrink-0 place-items-center rounded-full text-white transition hover:bg-white/15", cls)}
      aria-label={paused ? "Play the slideshow" : "Pause the slideshow"}
    >
      {paused ? (
        <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
          <path d="M8 5v14l11-7z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="6.5" y="5" width="3.5" height="14" rx="1" />
          <rect x="14" y="5" width="3.5" height="14" rx="1" />
        </svg>
      )}
    </button>
  );

  return (
    <section aria-roledescription="carousel" aria-label="Our five services" className="relative isolate overflow-hidden bg-ink-950 text-white">
      {/* Photos */}
      {slides.map((sl, n) => (
        <div key={sl.image} aria-hidden={n !== i} className={cn("absolute inset-0 -z-20 transition-opacity duration-[1200ms] ease-out", n === i ? "opacity-100" : "opacity-0")}>
          <Image
            src={img(sl.image)}
            alt={n === i ? sl.alt : ""}
            fill
            priority={n === 0}
            sizes="100vw"
            className={cn("object-cover transition-transform duration-[8000ms] ease-out motion-reduce:transition-none", n === i ? "scale-[1.05]" : "scale-100")}
          />
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(18_15_43/0.88)_0%,rgb(18_15_43/0.62)_38%,rgb(18_15_43/0.12)_72%,rgb(18_15_43/0)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-ink-950/80 via-ink-950/30 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 hidden h-48 bg-gradient-to-b from-ink-950/40 to-transparent xl:block" />

      {/* Phone progress bars */}
      <div className="container-x absolute inset-x-0 top-5 z-10 flex items-center gap-4 xl:hidden">
        <div className="flex flex-1 gap-1.5" aria-hidden>
          {slides.map((sl, n) => (
            <span key={sl.href} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/30">
              {n < i && <span className="block h-full w-full bg-white" />}
              {n === i && (
                <span
                  key={`m-${i}-${paused}`}
                  className={cn("block h-full origin-left bg-brand-300", paused ? "w-full" : "animate-progress")}
                  style={{ animationDuration: `${DURATION}ms` }}
                />
              )}
            </span>
          ))}
        </div>
        {pauseBtn("size-11 bg-white/15 ring-1 ring-white/25 backdrop-blur")}
      </div>

      <div className="container-x flex min-h-[calc(100svh-4.75rem)] flex-col justify-end pb-10 pt-24 xl:min-h-[100svh] xl:pb-14 xl:pt-48">
        <div className="max-w-[54rem]">
          <Link
            key={s.href}
            href={s.href}
            className="group inline-flex items-center gap-4 text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-white/90 animate-fade-up"
          >
            <span className="tabular-nums">0{i + 1}</span>
            <span aria-hidden className="h-px w-10 bg-white/50" />
            <span>{s.name}</span>
            <Icon name="external" className="size-3.5 opacity-70 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
          </Link>

          <h1 className="mt-6 text-[clamp(2.4rem,5vw,4.1rem)] font-bold leading-[1.08] tracking-[-0.02em]">
            Specialist
            <br />
            Supported Living
            <br />& Complex Care in Norfolk
          </h1>

          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/85">
            Thoughtfully planned support for adults with learning disabilities, autism and complex needs. We work with individuals, families and professional teams to explore
            safe, person-centred arrangements tailored to assessed needs.
          </p>

          <p className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[0.98rem] font-semibold">
            {[
              ["Accommodation in Norwich and Watton", "/accommodation-opportunities/"],
              ["For families", "/private-support/"],
              ["For professionals", "/professional-referrals/"],
            ].map(([t, href]) => (
              <Link key={href} href={href} className="group inline-flex items-center gap-2 text-white hover:text-gold-200">
                {t} <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
              </Link>
            ))}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <Link href="#contact" className="btn btn-gold min-h-[3.4rem] rounded-xl px-6">
              Discuss a placement or support need <Icon name="arrow" className="size-4" />
            </Link>
            <Link href="#divisions" className="btn min-h-[3.4rem] rounded-xl border border-white/30 bg-ink-950/30 px-6 text-white backdrop-blur hover:bg-white/10">
              Explore our services <Icon name="arrow" className="size-4" />
            </Link>
            <a href={`mailto:${site.email}`} className="btn btn-icon min-h-[3.4rem] w-[3.4rem] rounded-xl border border-white/30 bg-ink-950/30 text-white backdrop-blur hover:bg-white/10 xl:hidden" aria-label="Email us">
              <Icon name="mail" className="size-5" />
            </a>
          </div>

          {/* Desktop: pause + numbered tabs */}
          <div className="hidden items-center gap-1 rounded-full border border-white/20 bg-ink-950/40 p-1.5 backdrop-blur-md xl:flex">
            {pauseBtn("size-11")}
            <div role="tablist" aria-label="Choose a service" className="flex items-center gap-0.5">
              {slides.map((sl, n) => (
                <button
                  key={sl.href}
                  role="tab"
                  aria-selected={n === i}
                  aria-label={`${n + 1} of ${slides.length}: ${sl.name}`}
                  onClick={() => {
                    go(n);
                    setPaused(true);
                  }}
                  className={cn(
                    "relative flex h-11 items-center gap-2 overflow-hidden rounded-full px-4 text-[0.95rem] font-semibold transition",
                    n === i ? "bg-white/15 text-white" : "text-white/80 hover:text-white",
                  )}
                >
                  <span className="tabular-nums">0{n + 1}</span>
                  {n === i && <span className="whitespace-nowrap">{sl.name}</span>}
                  {n === i && !paused && (
                    <span key={`p-${i}`} aria-hidden className="absolute inset-x-4 bottom-1 h-[2px] origin-left rounded-full bg-gold-300 animate-progress" style={{ animationDuration: `${DURATION}ms` }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
