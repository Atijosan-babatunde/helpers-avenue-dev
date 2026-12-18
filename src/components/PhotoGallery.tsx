"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { RoomPhoto } from "@/content/properties";
import { cn, img } from "@/lib/utils";
import { Icon } from "./Icon";

/**
 * A grid of room photos. Clicking one opens it full size in a dialog,
 * with previous / next buttons, arrow keys and Escape to close.
 */
export function PhotoGallery({ photos, home }: { photos: RoomPhoto[]; home: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  const show = (i: number, el: HTMLButtonElement) => {
    opener.current = el;
    setOpen(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      setOpen(null);
      opener.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("close", onClose);
    el.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("close", onClose);
      el.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {photos.map((p, i) => {
          // On wide screens, stretch a last pair of photos so the grid ends without a gap.
          const wide = photos.length > 5 && (photos.length - 5) % 4 === 2 && i >= photos.length - 2;
          return (
          <li key={p.src} className={cn(i === 0 && "col-span-2 row-span-2", wide && "md:col-span-2")}>
            <button
              type="button"
              onClick={(e) => show(i, e.currentTarget)}
              className={cn("group relative block aspect-square w-full overflow-hidden rounded-2xl shadow-soft focus-visible:ring-4 focus-visible:ring-gold-300 md:rounded-3xl", wide && "md:aspect-[2/1]")}
              aria-label={`${p.label}: open larger photo`}
            >
              <Image
                src={img(p.src)}
                alt={p.alt}
                fill
                sizes={i === 0 || wide ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"}
                className="object-cover transition duration-500 group-hover:scale-105"
                style={p.pos ? { objectPosition: p.pos } : undefined}
              />
              <span className="chip absolute bottom-2.5 left-2.5 bg-white/95 text-ink-900 shadow-sm md:bottom-3 md:left-3">{p.label}</span>
              <span aria-hidden className="absolute right-2.5 top-2.5 grid size-9 place-items-center rounded-full bg-ink-950/60 text-white opacity-0 transition group-hover:opacity-100 md:right-3 md:top-3">
                <Icon name="expand" className="size-4" />
              </span>
            </button>
          </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        aria-label={`Photos of the ${home}`}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink-950/95 p-0 text-white backdrop:bg-ink-950/80"
      >
        {current && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-5">
              <p className="text-sm font-semibold md:text-base" aria-live="polite">
                {current.label} <span className="text-white/60">· {open! + 1} of {photos.length}</span>
              </p>
              <button type="button" onClick={close} className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close photos">
                <Icon name="x" />
              </button>
            </div>
            <div className="relative min-h-0 flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image key={current.src} src={img(current.src)} alt={current.alt} fill sizes="100vw" className="object-contain px-2 md:px-24" />
              {photos.length > 1 && (
                <>
                  <button type="button" onClick={() => step(-1)} className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ink-950/70 shadow-lift ring-1 ring-white/30 hover:bg-ink-950/90 md:left-6" aria-label="Previous photo">
                    <Icon name="arrow" className="rotate-180" />
                  </button>
                  <button type="button" onClick={() => step(1)} className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-ink-950/70 shadow-lift ring-1 ring-white/30 hover:bg-ink-950/90 md:right-6" aria-label="Next photo">
                    <Icon name="arrow" />
                  </button>
                </>
              )}
            </div>
            <p className="px-4 py-4 text-center text-sm text-white/70 md:px-8">{current.alt}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
