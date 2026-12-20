"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

/** Portrait video shown big in a wide frame (tall on phones), with a blurred copy of the poster filling the sides. Nothing downloads until the visitor presses play. */
export function IntroVideo({ src, poster, label, className }: { src: string; poster: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    ref.current?.play().catch(() => {});
  };

  return (
    <figure className={cn("relative", className)}>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-ink-950 shadow-lift ring-1 ring-ink-900/10 sm:aspect-[4/3] md:aspect-video">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster} alt="" aria-hidden className="absolute inset-0 size-full scale-110 object-cover opacity-90 blur-2xl saturate-150" />
        <video
          ref={ref}
          src={src}
          poster={poster}
          preload="none"
          playsInline
          controls={started}
          aria-label={label}
          className="relative size-full object-contain"
          onPlay={() => setStarted(true)}
        />
        {!started && (
          <button
            type="button"
            onClick={play}
            className="group absolute inset-0 grid place-items-center bg-ink-950/15 transition hover:bg-ink-950/5 focus-visible:outline-none"
          >
            <span className="grid size-20 place-items-center md:size-24 rounded-full bg-white/95 text-brand-600 shadow-lift ring-4 ring-white/40 transition group-hover:scale-105 group-focus-visible:ring-brand-400">
              <Icon name="play" className="ml-1 size-8 fill-current" />
            </span>
            <span className="sr-only">Play video: {label}</span>
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/80 to-transparent px-6 pb-6 pt-16 text-left text-sm font-semibold text-white md:px-8 md:pb-7 md:text-base">
              Meet Helpers Avenue · 1 min
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}
