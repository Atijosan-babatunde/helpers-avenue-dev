import type { SearchEntry } from "@/components/Search";
import { complexCareFaqs, coreFaqs, futureFaqs, ldaFaqs, type Faq } from "@/content/faqs";
import { properties } from "@/content/properties";
import { services } from "@/content/services";
import { plain } from "./utils";

const pages: SearchEntry[] = [
  { title: "Home", href: "/", section: "Page", text: "Specialist supported living and complex care in Norfolk." },
  { title: "Who we support", href: "/who-we-support/", section: "Page", text: "Learning disabilities, autism, mental health conditions, complex physical health needs, acquired brain injury, neurological conditions, PMLD." },
  { title: "Mental health support", href: "/who-we-support/#mental-health", section: "Section", text: "Supporting wellbeing. Building independence. Mental health supported living." },
  { title: "Accommodation", href: "/accommodation-opportunities/", section: "Page", text: "A place to feel at home. Two-bedroom bungalow in Watton and a five-bedroom bungalow in Norwich. Housing and care agreed separately." },
  { title: "For families", href: "/private-support/", section: "Page", text: "Personalised support. Exceptional attention. All funding routes welcome. Confidential consultation." },
  { title: "For professionals: referrals", href: "/professional-referrals/", section: "Page", text: "Trusted partnerships. Commissioners, NHS CHC, ICBs, social workers, case managers. Make a professional referral." },
  { title: "About & Standards", href: "/about/", section: "Page", text: "More than care. Vision, mission and values: compassion, individuality, integrity, excellence, partnership, empowerment." },
  { title: "Quality & safety", href: "/quality-and-safety/", section: "Page", text: "CQC registered for personal care, rated Good. Safer recruitment, training, safeguarding, complaints." },
  { title: "How we work", href: "/how-we-work/", section: "Page", text: "Your journey: Connect, Understand, Personalise, Prepare, Flourish." },
  { title: "Frequently asked questions", href: "/frequently-asked-questions/", section: "Page", text: "Clarity. Confidence. Peace of mind. Your questions, thoughtfully answered." },
  { title: "Careers", href: "/careers/", section: "Page", text: "Exceptional people. Meaningful careers. Current vacancies." },
  { title: "Insights & Resources", href: "/blog/", section: "Page", text: "Guides and news from Helpers Avenue." },
  { title: "Future Services: specialist residential care and short breaks", href: "/respite-short-breaks/", section: "Page", text: "In development. Not yet operational. Register your interest. Respite." },
  { title: "Contact us", href: "/contact/", section: "Page", text: "Telephone 01603 555220, email info@helpersavenue.co.uk. Based in Norwich, supporting Norfolk, Suffolk and nearby areas." },
  { title: "Compliments and complaints", href: "/complaints/", section: "Page", text: "How to raise a concern, the Ombudsman, telling the CQC and safeguarding." },
  { title: "Privacy notice", href: "/privacy/", section: "Page", text: "What we collect, why, who sees it, how long we keep it and your rights." },
  { title: "Cookie notice", href: "/cookies/", section: "Page", text: "This website does not use cookies or trackers." },
  { title: "Accessibility statement", href: "/accessibility/", section: "Page", text: "WCAG 2.2 AA, zoom, reduce motion, screen readers, other formats." },
];

const faqSets: [string, Faq[]][] = [
  ["/frequently-asked-questions/#questions", coreFaqs],
  ["/specialist-complex-care/#questions", complexCareFaqs],
  ["/learning-disability-autism-support/#questions", ldaFaqs],
  ["/respite-short-breaks/#questions", futureFaqs],
];

export function buildSearchIndex(): SearchEntry[] {
  const out: SearchEntry[] = [];
  for (const s of services) {
    out.push({ title: s.name, href: `/${s.slug}/`, section: "Page", text: `${s.hero.lead} ${s.intro.join(" ")}` });
    for (const b of s.blocks) {
      const text =
        b.kind === "prose" ? b.paras.join(" ")
        : b.kind === "features" ? b.items.map((i) => `${i.title}. ${i.text}`).join(" ")
        : b.kind === "illustrated" ? b.bullets.join(" ")
        : b.kind === "callout" ? b.paras.join(" ")
        : `${"intro" in b && b.intro ? b.intro + " " : ""}${b.items.join(". ")}`;
      const id = "id" in b ? b.id : "";
      out.push({ title: `${plain(b.title)} · ${s.shortName}`, href: `/${s.slug}/#${id}`, section: "Section", text });
    }
  }
  for (const p of properties) out.push({ title: `${p.name}: ${p.title}`, href: `/accommodation/${p.slug}/`, section: "Page", text: p.description.join(" ") });
  out.unshift(...pages);
  const seen = new Set<string>();
  for (const [href, list] of faqSets)
    for (const f of list) {
      const key = f.q;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push({ title: f.q, href, section: "Question", text: f.a });
    }
  return out;
}
