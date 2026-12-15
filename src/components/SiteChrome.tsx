import { ViewTransition } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/client";
import { BackToTop, ScrollProgress } from "@/components/motion";
import { buildSearchIndex } from "@/lib/search-index";
import { JsonLd, organisationLd } from "@/lib/seo";

/** Header, footer and page furniture for every public page (the /studio editor has none of this). */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const searchIndex = buildSearchIndex();
  return (
    <>
      <div id="top" aria-hidden className="absolute top-0" />
      <ScrollProgress />
      <a href="#main" className="sr-only z-[100] rounded-full bg-gold-400 px-5 py-3 font-bold text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to main content
      </a>
      <Header searchIndex={searchIndex} />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Pages fade and rise gently when you move between them (browsers without support just switch). */}
        <ViewTransition enter="page-in" exit="page-out" default="none">
          {children}
        </ViewTransition>
      </main>
      <Footer />
      <MobileActionBar />
      <BackToTop />
      <JsonLd data={organisationLd()} />
    </>
  );
}
