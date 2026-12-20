"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { heroH1, type HeroSlide } from "@/content/home";
import { cn, img } from "@/lib/utils";
import { Icon } from "./Icon";

const DURATION = 7000;

/**
 * Home page photo slider. No slide numbers: the current slide shows its name, the others a dot.
 * On large screens the photo fills the right of the hero and fades into
 * the text on the left, so the words never cover anyone's face. On phones the photo sits on top.
 * Every slide's text shares one grid cell, so the height never jumps between slides.
 */
export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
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
    <section aria-roledescription="carousel" aria-label="Introducing Helpers Avenue" className="relative isolate overflow-hidden bg-ink-950 text-white">
      <h1 className="sr-only">{heroH1}</h1>

      {/* Photos */}
      <div className="relative -z-10 aspect-[4/3] w-full overflow-hidden sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%]">
        {slides.map((sl, n) => (
          <div key={sl.image} aria-hidden={n !== i} className={cn("absolute inset-0 transition-opacity duration-[1200ms] ease-out", n === i ? "opacity-100" : "opacity-0")}>
            <Image src={img(sl.image)} alt={sl.alt} fill preload={n === 0} sizes="(min-width: 1024px) 110vw, 135vw" className="object-cover object-[60%_30%] lg:[clip-path:inset(0_0_0_3px)]" />
          </div>
        ))}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-ink-950 to-transparent lg:hidden" />
        <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(18_15_43)_0%,rgb(18_15_43/0.8)_16%,rgb(18_15_43/0.25)_32%,transparent_45%)] lg:block" />
        <div aria-hidden className="absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-ink-950/70 to-transparent lg:block" />
      </div>

      {/* Phone progress bars */}
      <div className="container-x absolute inset-x-0 top-4 z-10 flex items-center gap-4 lg:hidden">
        <div className="flex flex-1 gap-1.5 rounded-full bg-ink-950/50 p-2" aria-hidden>
          {slides.map((sl, n) => (
            <span key={sl.image} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/35">
              {n < i && <span className="block h-full w-full bg-white" />}
              {n === i && (
                <span
                  key={`m-${i}-${paused}`}
                  className={cn("block h-full origin-left bg-gold-300", paused ? "w-full" : "animate-progress")}
                  style={{ animationDuration: `${DURATION}ms` }}
                />
              )}
            </span>
          ))}
        </div>
        {pauseBtn("size-11 bg-ink-950/60 ring-1 ring-white/25")}
      </div>

      <div className="container-x flex flex-col pb-12 pt-6 lg:min-h-[calc(100svh-4.75rem)] lg:justify-end lg:pb-12 lg:pt-16 xl:min-h-[100svh] xl:pt-44">
        <div className="grid lg:my-auto">
          {slides.map((sl, n) => {
            const on = n === i;
            return (
              <div
                key={sl.image}
                role="group"
                aria-roledescription="slide"
                aria-label={`${n + 1} of ${slides.length}`}
                className={cn("max-w-[36rem] [grid-area:1/1] lg:max-w-[min(31rem,36vw)]", on ? "animate-fade-up" : "invisible")}
              >
                <h2 className="text-[clamp(2.2rem,3.9vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.02em]">{sl.title}</h2>
                <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-white/85">{sl.text}</p>
                <Link href={sl.cta.href} className="btn btn-gold mt-8 min-h-[3.4rem] rounded-xl px-6">
                  {sl.cta.label} <Icon name="arrow" className="size-4" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="flex flex-wrap gap-x-7 gap-y-3 text-[0.95rem] font-semibold">
            {[
              ["Accommodation", "/accommodation-opportunities/"],
              ["For families", "/private-support/"],
              ["For professionals", "/professional-referrals/"],
            ].map(([t, href]) => (
              <Link key={href} href={href} className="group inline-flex items-center gap-2 text-white hover:text-gold-200">
                {t} <Icon name="arrow" className="size-4 transition group-hover:translate-x-0.5" />
              </Link>
            ))}
          </p>

          {/* Desktop: pause + numbered slides */}
          <div className="hidden items-center gap-1 rounded-full border border-white/20 bg-ink-950/70 p-1.5 backdrop-blur-md lg:flex">
            {pauseBtn("size-11")}
            <div role="group" aria-label="Choose a slide" className="flex items-center gap-0.5">
              {slides.map((sl, n) => (
                <button
                  key={sl.image}
                  type="button"
                  aria-current={n === i ? "true" : undefined}
                  aria-label={`Slide ${n + 1} of ${slides.length}: ${sl.label}`}
                  onClick={() => {
                    go(n);
                    setPaused(true);
                  }}
                  className={cn(
                    "relative flex h-11 min-w-11 items-center justify-center gap-2 overflow-hidden rounded-full px-4 text-[0.95rem] font-semibold transition",
                    n === i ? "bg-white/15 text-white" : "text-white/80 hover:text-white",
                  )}
                >
                  {n === i ? <span className="whitespace-nowrap">{sl.label}</span> : <span aria-hidden className="block size-2 rounded-full bg-white/60" />}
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
