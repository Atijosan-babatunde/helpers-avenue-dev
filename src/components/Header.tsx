"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { aboutNav, primaryNav, serviceNav, site } from "@/content/site";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { Logo } from "./ui";
import { SearchDialog, type SearchEntry } from "./Search";

/**
 * Header in the style of the current site:
 * - desktop: a white contact strip (CQC, email, phone), a white logo tab with a slanted edge,
 *   a slanted brand-coloured menu bar and a separate search / side-menu box, all floating over the hero.
 *   On scroll the contact strip folds away and the bar stays pinned.
 * - phones and tablets: a simple white bar with the logo, search and menu.
 */
export function Header({ searchIndex }: { searchIndex: SearchEntry[] }) {
  const pathname = usePathname();
  const [services, setServices] = useState(false);
  const [panel, setPanel] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setServices(false);
    setPanel(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        setSearch(true);
      }
      if (e.key === "Escape") {
        setServices(false);
        setPanel(false);
      }
    };
    const onClick = (e: globalThis.MouseEvent) => {
      // The dropdown sits outside the button's <li>, so check both: closing on mousedown would swallow the link's click.
      const inside = [servicesRef, servicesMenuRef].some((r) => r.current?.contains(e.target as Node));
      if (!inside) setServices(false);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = panel ? "hidden" : "";
  }, [panel]);

  /** Close the menus after any link in them is used, including links to the page you are already on. */
  const closeOnLink = (e: MouseEvent<HTMLElement>) => {
    if (!(e.target as Element).closest("a")) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServices(false);
    setPanel(false);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href);
  const servicesActive = serviceNav.some((s) => pathname === s.href);
  const navLinks = [{ label: "Home", href: "/" }, ...primaryNav.map((l) => ({ ...l, label: l.label.replace(/\b\w/g, (c) => c.toUpperCase()) })), { label: "About & Standards", href: "/about/" }, { label: "Contact", href: "/contact/" }];
  const linkCls = (active: boolean) =>
    cn(
      "relative inline-flex h-full items-center gap-1 whitespace-nowrap px-2.5 text-[0.95rem] font-semibold text-white/90 transition hover:text-white 2xl:px-3",
      active && "text-white after:absolute after:bottom-3 after:left-1/2 after:size-1 after:-translate-x-1/2 after:rounded-full after:bg-white",
    );

  return (
    <>
      {/* ---------------- Desktop ---------------- */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden xl:block">
        {/* Contact strip */}
        <div
          className={cn(
            "pointer-events-auto overflow-hidden bg-white transition-[height,opacity] duration-300",
            scrolled ? "h-0 opacity-0" : "h-[3.25rem] opacity-100",
          )}
        >
          <div className="container-x flex h-[3.25rem] items-center justify-end divide-x divide-ink-900/10">
            {[
              { icon: "shieldCheck", label: "CQC rating:", value: `Good · ${site.cqc.published}`, href: site.cqc.url, ext: true },
              { icon: "mail", label: "Email us:", value: site.email, href: `mailto:${site.email}` },
              { icon: "phone", label: "Call us:", value: site.phone.display, href: site.phone.href },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-3 px-7 last:pr-0"
              >
                <span className="grid size-8 place-items-center rounded-full bg-brand-600 text-white ring-4 ring-brand-50 transition group-hover:bg-gold-500">
                  <Icon name={c.icon} className="size-4" />
                </span>
                <span className="text-sm leading-tight">
                  <span className="block text-ink-600">{c.label}</span>
                  <span className="block font-bold text-ink-900">{c.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Logo tab + menu bar + tools */}
        <div className={cn("container-x relative flex items-start transition-[margin] duration-300", scrolled ? "mt-3" : "mt-0")}>
          <Link
            href="/"
            aria-label="Helpers Avenue, home"
            className={cn(
              "pointer-events-auto relative z-10 flex shrink-0 items-center justify-center bg-white pl-12 pr-16 shadow-[0_18px_40px_-20px_rgb(28_24_64/0.45)] transition-all duration-300",
              "[clip-path:polygon(0_0,100%_0,calc(100%-1.75rem)_100%,0_100%)] rounded-bl-2xl",
              scrolled ? "-mt-0 h-16 rounded-tl-2xl" : "-mt-[3.25rem] h-[7.2rem]",
            )}
          >
            <Logo className={cn("w-auto transition-all duration-300", scrolled ? "h-12" : "h-[4.6rem]")} />
          </Link>

          <nav
            aria-label="Main"
            className="pointer-events-auto -ml-6 flex h-16 flex-1 items-center justify-center bg-brand-600 px-10 shadow-[0_18px_40px_-20px_rgb(28_24_64/0.5)] [clip-path:polygon(1.75rem_0,100%_0,calc(100%-1.75rem)_100%,0_100%)]"
          >
            <ul className="flex h-full items-center">
              <li className="h-full">
                <Link href="/" className={linkCls(isActive("/"))} aria-current={isActive("/") ? "page" : undefined}>
                  Home
                </Link>
              </li>
              <li
                className="relative h-full"
                ref={servicesRef}
                onMouseEnter={() => {
                  if (closeTimer.current) clearTimeout(closeTimer.current);
                  setServices(true);
                }}
                onMouseLeave={() => {
                  closeTimer.current = setTimeout(() => setServices(false), 160);
                }}
              >
                <button
                  type="button"
                  className={linkCls(servicesActive)}
                  aria-expanded={services}
                  aria-controls="menu-services"
                  // Hovering already opens it, so a mouse click keeps it open. The keyboard (detail 0) toggles it.
                  onClick={(e) => setServices((v) => e.detail > 0 || !v)}
                >
                  Our Services
                  <Icon name="chevron" className={cn("size-4 transition-transform", services && "rotate-180")} />
                </button>
              </li>
              {navLinks.slice(1).map((l) => (
                <li key={l.href} className="h-full">
                  <Link href={l.href} className={linkCls(isActive(l.href))} aria-current={isActive(l.href) ? "page" : undefined}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="pointer-events-auto -ml-3 flex h-16 items-center gap-1 bg-brand-600 pl-9 pr-7 shadow-[0_18px_40px_-20px_rgb(28_24_64/0.5)] [clip-path:polygon(1.75rem_0,100%_0,100%_100%,0_100%)] rounded-r-xl">
            <button type="button" onClick={() => setSearch(true)} className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10" aria-label="Search this site">
              <Icon name="search" className="size-5" />
            </button>
            <span aria-hidden className="h-6 w-px bg-white/30" />
            <button
              type="button"
              onClick={() => setPanel(true)}
              className="grid size-11 place-items-center rounded-full text-white hover:bg-white/10"
              aria-label="Open side menu"
              aria-expanded={panel}
              aria-controls="side-panel"
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>

          {/* Services mega menu */}
          <div
            id="menu-services"
            ref={servicesMenuRef}
            onClick={closeOnLink}
            hidden={!services}
            className="pointer-events-auto absolute left-1/2 top-full w-[46rem] -translate-x-1/2 pt-3"
            onMouseEnter={() => {
              if (closeTimer.current) clearTimeout(closeTimer.current);
              setServices(true);
            }}
            onMouseLeave={() => {
              closeTimer.current = setTimeout(() => setServices(false), 160);
            }}
          >
            <div className="grid grid-cols-[1fr_15rem] overflow-hidden rounded-3xl border border-ink-900/[0.08] bg-white shadow-lift animate-fade-up">
              <ul className="grid gap-1 p-3">
                {serviceNav.map((s, i) => (
                  <li key={s.href}>
                    <Link href={s.href} className={cn("group flex items-start gap-4 rounded-2xl p-3.5 transition hover:bg-mint-50", isActive(s.href) && "bg-brand-50")}>
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                        <Icon name={s.icon} />
                      </span>
                      <span>
                        <span className="flex items-center gap-2 font-bold text-ink-900">
                          <span className="text-xs font-bold tabular-nums text-ink-500">0{i + 1}</span>
                          {s.label}
                        </span>
                        <span className="mt-0.5 block text-sm text-ink-600">{s.description}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col justify-between bg-ink-900 p-6 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Not sure which?</p>
                  <p className="mt-3 text-lg font-bold leading-snug">Tell us what you need. We’ll point you the right way.</p>
                </div>
                <div className="mt-6 grid gap-2">
                  <Link href="/#find-support" className="btn btn-gold min-h-11 text-sm">
                    Find the right support
                  </Link>
                  <a href={site.phone.href} className="btn btn-ghost-light min-h-11 text-sm">
                    <Icon name="phone" className="size-4" /> {site.phone.display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ---------------- Phones and tablets ---------------- */}
      <header className={cn("sticky top-0 z-50 border-b bg-white transition-shadow xl:hidden", scrolled ? "border-ink-900/[0.06] shadow-[0_8px_30px_-12px_rgb(28_24_64/0.18)]" : "border-transparent")}>
        <div className="container-x flex h-[4.75rem] items-center gap-3">
          <Link href="/" aria-label="Helpers Avenue, home" className="mr-auto">
            <Logo className="h-12 w-auto" />
          </Link>
          <button type="button" onClick={() => setSearch(true)} className="grid size-12 place-items-center rounded-full bg-mint-100 text-ink-900" aria-label="Search this site">
            <Icon name="search" />
          </button>
          <button
            type="button"
            onClick={() => setPanel(true)}
            className="grid size-12 place-items-center rounded-full bg-mint-100 text-ink-900"
            aria-label="Open menu"
            aria-expanded={panel}
            aria-controls="side-panel"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* ---------------- Side menu (all sizes) ---------------- */}
      <div hidden={!panel} className="fixed inset-0 z-[60]">
        <div className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm" onClick={() => setPanel(false)} aria-hidden />
        <div
          id="side-panel"
          onClick={closeOnLink}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-ink-950 text-white shadow-lift animate-fade-up"
        >
          <div className="flex h-20 shrink-0 items-center justify-between px-6">
            <Logo variant="white" className="h-12" />
            <button type="button" onClick={() => setPanel(false)} className="grid size-11 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close menu">
              <Icon name="x" />
            </button>
          </div>
          <div className="px-6 pb-12 pt-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300">Our services</p>
            <ul className="mt-4 grid gap-2">
              {serviceNav.map((s, i) => (
                <li key={s.href}>
                  <Link href={s.href} className="flex items-center gap-4 rounded-2xl bg-white/[0.04] p-4 ring-1 ring-white/10 hover:bg-white/10">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-600/40 text-brand-200">
                      <Icon name={s.icon} />
                    </span>
                    <span className="font-bold">
                      <span className="mr-2 text-xs text-white/50">0{i + 1}</span>
                      {s.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-8 grid gap-1 text-xl font-bold">
              {[...navLinks, ...aboutNav.filter((a) => a.href !== "/about/")].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={cn("block py-2 hover:text-gold-300", isActive(l.href) && "text-gold-300")}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-3">
              <Link href="/contact/#contact" className="btn btn-gold">
                Arrange a consultation
              </Link>
              <div className="grid grid-cols-2 gap-3">
                <a href={site.phone.href} className="btn btn-ghost-light">
                  <Icon name="phone" className="size-4" /> Call
                </a>
                <a href={`mailto:${site.email}`} className="btn btn-ghost-light">
                  <Icon name="mail" className="size-4" /> Email
                </a>
              </div>
              <a href={site.cqc.url} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-3 rounded-2xl bg-white/[0.06] p-4 text-sm">
                <Icon name="shieldCheck" className="size-5 text-[#5fd08f]" />
                <span>
                  CQC rated <strong>Good</strong> · {site.cqc.published}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <SearchDialog open={search} onClose={() => setSearch(false)} index={searchIndex} />
    </>
  );
}
