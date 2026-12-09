"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

/** A thin bar along the top of the screen showing how far down the page you are. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px]">
      <div className="h-full origin-left bg-gradient-to-r from-brand-500 to-gold-400" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}

/** Round "back to top" button that appears once you have scrolled a good way down. */
export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 1400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      className={cn(
        "fixed bottom-24 right-4 z-40 grid size-12 place-items-center rounded-full bg-brand-600 text-white shadow-lift transition duration-300 hover:-translate-y-0.5 hover:bg-brand-700 active:scale-95 md:bottom-8 md:right-8",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0",
      )}
    >
      <Icon name="arrow" className="size-5 -rotate-90" strokeWidth={2.2} />
    </button>
  );
}

/**
 * The "jump to a service" chips on the home page. They stay pinned under the menu while you read
 * the services, and the chip for the service on screen lights up.
 */
export function ServiceJumpNav({ items }: { items: { id: string; label: string; n: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  // Keep the lit chip in view when the row scrolls sideways on phones.
  useEffect(() => {
    if (!active) return;
    document.querySelector(`[data-jump="${active}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Jump to a service" className="sticky top-[4.75rem] z-30 -mx-4 mt-12 bg-white/85 px-4 py-3 backdrop-blur-md xl:top-[5.25rem]">
      <ul className="no-scrollbar flex gap-2 overflow-x-auto">
        {items.map((s) => {
          const on = active === s.id;
          return (
            <li key={s.id} className="shrink-0">
              <a
                href={`#${s.id}`}
                data-jump={s.id}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "chip border py-2 text-sm transition duration-300 active:scale-95",
                  on ? "border-brand-600 bg-brand-600 text-white shadow-soft" : "border-ink-900/10 bg-white text-ink-800 hover:border-brand-600 hover:text-brand-700",
                )}
              >
                <span className={cn("font-serif italic", on ? "text-white/80" : "text-brand-600")}>{s.n}</span> {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
