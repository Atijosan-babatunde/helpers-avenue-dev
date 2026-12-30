/**
 * Single source of truth for company details. Change a number or address here and it
 * updates in the header, footer, every page, the structured data and the emails.
 */
export const site = {
  name: "Helpers Avenue",
  legalName: "Helpers Avenue Ltd",
  tagline: "Exceptional Support. A Life of Possibilities.",
  founded: 2018,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://helpersavenue.co.uk",
  phone: { display: "01603 555220", href: "tel:+441603555220", e164: "+441603555220" },
  email: "info@helpersavenue.co.uk",
  address: {
    line1: "33 Earlham West Centre",
    town: "Norwich",
    county: "Norfolk",
    postcode: "NR5 8AD",
    country: "GB",
    directions: "https://www.google.com/maps/search/?api=1&query=33%20Earlham%20West%20Centre%2C%20Norwich%20NR5%208AD",
    geo: { lat: 52.6346, lng: 1.2387 },
  },
  areas: ["Norwich", "Watton", "Norfolk", "Suffolk", "Nearby areas"],
  companyNumber: "11300760",
  icoNumber: "ZA350784",
  registeredIn: "England & Wales",
  registeredManager: "AbiMbola Akinsiku",
  safeguarding: { label: "Norfolk adult safeguarding", display: "0344 800 8020", href: "tel:+443448008020" },
  cqc: {
    rating: "Good",
    published: "19 September 2019",
    short: "Sep 2019",
    url: "https://www.cqc.org.uk/location/1-5469111509",
    locationId: "1-5469111509",
    registrationUrl: "https://www.cqc.org.uk/location/1-5469111509/registration-info",
    note: "A review on 6 July 2023 did not reassess the rating.",
  },
};

/** Set to true after `npm run fetch-assets` has pulled the original SVG logo. */
export const USE_SVG_LOGO = false;

export type NavLink = { label: string; href: string; description?: string };

export const serviceNav: (NavLink & { icon: string })[] = [
  {
    label: "Specialist Supported Living",
    href: "/specialist-supported-living/",
    description: "Your home. Your choices. Your life.",
    icon: "home",
  },
  {
    label: "Specialist Complex Care & Support",
    href: "/specialist-complex-care/",
    description: "Complex needs. Personalised solutions.",
    icon: "heart",
  },
  {
    label: "Learning Disability & Autism Support",
    href: "/learning-disability-autism-support/",
    description: "Celebrating individuality. Building confidence.",
    icon: "sparkles",
  },
];

/** Shown beside the three core services in menus: who we support, and services still in development. */
export const moreServiceNav: (NavLink & { icon: string })[] = [
  {
    label: "Who We Support",
    href: "/who-we-support/",
    description: "Learning disabilities, autism, mental health and complex needs.",
    icon: "users",
  },
  {
    label: "Future Services",
    href: "/respite-short-breaks/",
    description: "Specialist residential care and short breaks. In development.",
    icon: "sprout",
  },
];

export const aboutNav: NavLink[] = [
  { label: "About & Standards", href: "/about/", description: "Who we are and what we believe." },
  { label: "Our leadership", href: "/about/#leadership", description: "The people guiding our vision." },
  { label: "Quality & safety", href: "/quality-and-safety/", description: "Our CQC registration, rating and safeguarding." },
  { label: "How we work", href: "/how-we-work/", description: "Five steps, from the first conversation." },
  { label: "FAQs", href: "/frequently-asked-questions/", description: "Clear answers to common questions." },
  { label: "Careers", href: "/careers/", description: "Exceptional people. Meaningful careers." },
  { label: "Insights & Resources", href: "/blog/", description: "Guides and news from our team." },
];

export const primaryNav: NavLink[] = [
  { label: "Who We Support", href: "/who-we-support/" },
  { label: "Accommodation", href: "/accommodation-opportunities/" },
  { label: "For Families", href: "/private-support/" },
  { label: "For Professionals", href: "/professional-referrals/" },
];

/** The header's main call to action. */
export const referralLink: NavLink = { label: "Make a Referral", href: "/professional-referrals/#contact" };

export const footerExplore: NavLink[] = [
  { label: "Who we support", href: "/who-we-support/" },
  { label: "Accommodation", href: "/accommodation-opportunities/" },
  { label: "For families", href: "/private-support/" },
  { label: "For professionals", href: "/professional-referrals/" },
  { label: "About & Standards", href: "/about/" },
  { label: "Quality & safety", href: "/quality-and-safety/" },
  { label: "How we work", href: "/how-we-work/" },
  { label: "FAQs", href: "/frequently-asked-questions/" },
  { label: "Careers", href: "/careers/" },
  { label: "Insights & Resources", href: "/blog/" },
  { label: "Future Services", href: "/respite-short-breaks/" },
  { label: "Contact & make a referral", href: "/contact/" },
];

export const legalNav: NavLink[] = [
  { label: "Privacy Notice", href: "/privacy/" },
  { label: "Cookie Notice", href: "/cookies/" },
  { label: "Accessibility", href: "/accessibility/" },
  { label: "Complaints", href: "/complaints/" },
];
