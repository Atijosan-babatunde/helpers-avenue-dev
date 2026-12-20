import type { Faq } from "./faqs";
import { complexCareFaqs, ldaFaqs, supportedLivingFaqs } from "./faqs";

/**
 * The three current specialist services, with copy from the owner's implementation pack
 * (sections 9 to 11). Residential care and short breaks are in development and have their
 * own page at /respite-short-breaks/, so they are not listed here.
 */
export type ServiceSlug = "specialist-supported-living" | "specialist-complex-care" | "learning-disability-autism-support";

export type EnquiryService = "Supported living" | "Complex support" | "Accommodation" | "Future service" | "Other";

export type Block =
  | { kind: "prose"; id: string; nav: string; title: string; paras: string[] }
  | { kind: "checklist"; id: string; nav: string; title: string; intro?: string; items: string[]; note?: string }
  | { kind: "features"; id: string; nav: string; title: string; intro?: string; items: { icon: string; title: string; text: string }[] }
  | {
      kind: "illustrated";
      id: string;
      nav: string;
      title: string;
      bullets: string[];
      image: string;
      alt: string;
      illustration?: boolean;
      note?: string;
      link?: { label: string; href: string };
    }
  | { kind: "notOffered"; id: string; nav: string; title: string; items: string[] }
  | { kind: "callout"; id: string; title: string; paras: string[]; cta: string; link?: { label: string; href: string } };

export type Service = {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  enquiryService?: EnquiryService;
  /** Shown in the browser tab; " | Helpers Avenue" is added automatically. */
  metaTitle: string;
  metaDescription: string;
  /** Used on home page cards and in the support finder. */
  home: { tagline: string; summary: string; explore: string };
  relatedBlurb: string;
  hero: {
    image: string;
    alt: string;
    h1: string;
    tagline: string;
    lead: string;
    cta: string;
    secondary?: { label: string; href: string };
  };
  /** A short "at a glance" list beside the introduction. */
  keyPoints: string[];
  sidebarTitle: string;
  intro: string[];
  blocks: Block[];
  faqTitle: string;
  faqs: Faq[];
  related: { eyebrow: string; title: string; slugs: ServiceSlug[] };
  contact: { eyebrow: string; title: string; lead: string };
};

const notOfferedTitle = "What we *don’t offer.*";

export const services: Service[] = [
  {
    slug: "specialist-supported-living",
    name: "Specialist Supported Living",
    shortName: "Supported Living",
    enquiryService: "Supported living",
    metaTitle: "Specialist Supported Living Norfolk",
    metaDescription:
      "Explore individualised supported living for adults with learning disabilities, autism, mental health conditions and assessed complex needs in Norwich, Watton and Norfolk.",
    home: {
      tagline: "Your Home. Your Choices. Your Life.",
      summary: "Individually designed support to help people live as independently as possible.",
      explore: "Explore Supported Living",
    },
    relatedBlurb: "Individually designed support to help people live as independently as possible.",
    hero: {
      image: "hero-baking",
      alt: "A young woman mixing cake batter in her kitchen with her support worker beside her",
      h1: "Specialist Supported Living in Norfolk",
      tagline: "Your Home. Your Choices. *Your Life.*",
      lead:
        "We believe a home is more than a place to live. It is somewhere a person belongs, feels respected and has the freedom to make everyday choices.",
      cta: "Discuss Supported Living",
      secondary: { label: "View Accommodation", href: "/accommodation-opportunities/" },
    },
    keyPoints: [
      "Support designed around the individual",
      "Housing and care are separate arrangements",
      "Genuine choice over the care provider",
      "Nothing confirmed before assessment and agreement",
    ],
    sidebarTitle: "Talk to us about supported living",
    intro: [
      "We believe a home is more than a place to live. It is somewhere a person belongs, feels respected and has the freedom to make everyday choices.",
      "Our specialist supported living approach is designed around the individual, supporting adults with learning disabilities, autism, mental health conditions and other assessed needs to live as independently as possible.",
    ],
    blocks: [
      {
        kind: "features",
        id: "what-support-may-include",
        nav: "What support may include",
        title: "What support *may include.*",
        intro: "Depending on individual needs and preferences, support may include:",
        items: [
          { icon: "hand", title: "Personal care", text: "Respectful support with personal care, in the way the person prefers." },
          { icon: "calendar", title: "Everyday routines", text: "Building and keeping the routines that make daily life work." },
          { icon: "home", title: "Meal preparation and living skills", text: "Cooking, shopping, household tasks and other independent living skills." },
          { icon: "message", title: "Communication and choices", text: "Understanding how the person communicates and supporting them to manage their own choices." },
          { icon: "users", title: "Community participation", text: "Taking part in activities, interests and the life of the local community." },
          { icon: "heart", title: "Meaningful relationships", text: "Keeping in touch with family and friends and building new connections." },
        ],
      },
      {
        kind: "prose",
        id: "staffing",
        nav: "Staffing arrangements",
        title: "Support at the *right level.*",
        paras: [
          "We can explore structured support, dedicated staffing, waking nights and 24-hour arrangements, where suitable, funded and operationally achievable.",
          "Staffing is set by assessment and reviewed as needs change. It is never assumed.",
        ],
      },
      {
        kind: "illustrated",
        id: "a-home-with-choice-and-control",
        nav: "A home with choice and control",
        title: "A home with *choice and control.*",
        bullets: [
          "Housing and care are separate arrangements.",
          "We work with the person and relevant partners to explore housing suitability, tenancy rights, compatibility and separately agreed support.",
          "Individuals should have genuine choice over their care provider.",
          "No placement or start date is confirmed before the necessary assessments and agreements.",
        ],
        image: "illustration-cooking",
        alt: "Illustration: a young man with Down’s syndrome mixing food in a bowl while a supporter laughs with him",
        illustration: true,
        link: { label: "Accommodation in Norwich and Watton", href: "/accommodation-opportunities/" },
      },
      {
        kind: "checklist",
        id: "who-may-benefit",
        nav: "Who may benefit",
        title: "Who may *benefit?*",
        intro: "Specialist supported living may suit adults who:",
        items: [
          "Have learning disabilities or are autistic",
          "Live with a mental health condition",
          "Have complex or multiple support needs",
          "Want to develop or keep independent living skills",
          "Benefit from structured, consistent support",
          "Are exploring a move to a more independent way of living",
        ],
        note: "Every enquiry is considered individually. Suitability is agreed through assessment and discussion.",
      },
      {
        kind: "notOffered",
        id: "what-we-do-not-offer",
        nav: "What we don’t offer",
        title: notOfferedTitle,
        items: [
          "Nursing care or clinical treatment: our regulated activity is personal care",
          "Housing as part of the support: where a home is involved, it is agreed separately",
          "A home, a placement or a start date before assessment",
        ],
      },
      {
        kind: "callout",
        id: "explore-supported-living",
        title: "Let’s explore the right support for you or your loved one.",
        paras: ["You don’t need every answer before the first conversation. We are here to listen and help you explore the options."],
        cta: "Discuss Supported Living",
        link: { label: "View Accommodation", href: "/accommodation-opportunities/" },
      },
    ],
    faqTitle: "Questions *people often ask.*",
    faqs: supportedLivingFaqs,
    related: {
      eyebrow: "Related services",
      title: "More specialist *support.*",
      slugs: ["specialist-complex-care", "learning-disability-autism-support"],
    },
    contact: {
      eyebrow: "Specialist Supported Living",
      title: "Let’s explore the right support *for you or your loved one.*",
      lead: "Tell us the broad type of arrangement you are exploring and how we can contact you. A first conversation is not a commitment.",
    },
  },

  {
    slug: "specialist-complex-care",
    name: "Specialist Complex Care & Support",
    shortName: "Complex Care",
    enquiryService: "Complex support",
    metaTitle: "Specialist Complex Care Norfolk",
    metaDescription:
      "Discuss tailored complex support for adults with significant physical, neurological or multiple support needs in Norfolk, subject to assessment.",
    home: {
      tagline: "Complex Needs. Personalised Solutions.",
      summary: "Thoughtfully coordinated support for people with significant or multiple needs, subject to careful assessment and appropriate specialist arrangements.",
      explore: "Explore Complex Care",
    },
    relatedBlurb: "Thoughtfully coordinated support for people with significant or multiple needs, subject to careful assessment.",
    hero: {
      image: "complex-care",
      alt: "A man who uses a wheelchair and breathing equipment laughing with his support worker at home",
      h1: "Specialist Complex Care & Support in Norfolk",
      tagline: "Complex Needs. *Personalised Solutions.*",
      lead:
        "People with significant or multiple physical, neurological and health-related needs may require carefully coordinated, individually designed support. We focus on understanding the person first.",
      cta: "Discuss complex support requirements",
    },
    keyPoints: [
      "Individually designed, carefully coordinated support",
      "1:1, 2:1 or 3:1 staffing where assessed",
      "Healthcare-related tasks only within our confirmed scope",
      "We do not offer nursing care",
    ],
    sidebarTitle: "Talk to us about complex care and support",
    intro: [
      "At Helpers Avenue, we recognise that people with significant or multiple physical, neurological and health-related needs may require carefully coordinated, individually designed support.",
      "We focus on understanding the person, their routines, strengths, preferences, risks and aspirations, working collaboratively with relevant professionals to explore safe, sustainable arrangements.",
    ],
    blocks: [
      {
        kind: "illustrated",
        id: "what-we-can-explore",
        nav: "What we can explore",
        title: "What we *can explore.*",
        bullets: [
          "We welcome preliminary enquiries for adults with complex mobility requirements, epilepsy, nutritional support needs, PEG feeding and respiratory support requirements, where appropriate.",
          "Any healthcare-related task is considered individually within our confirmed regulatory scope.",
          "Before delivery, we need the necessary professional authorisation, clinical oversight, appropriate staffing, training and assessed competence.",
        ],
        note: "This is not an offer of nursing care or a guarantee that a particular intervention is available.",
        image: "kitchen-tray",
        alt: "A support worker bringing tea on a tray to a woman on her sofa at home, her wheelchair beside her",
      },
      {
        kind: "features",
        id: "staffing-and-continuity",
        nav: "Staffing and continuity",
        title: "Staffing *and continuity.*",
        intro: "Staffing can be tailored to assessed requirements, where individually assessed, agreed and operationally achievable.",
        items: [
          { icon: "users", title: "1:1, 2:1 or 3:1 support", text: "Dedicated staffing arrangements set by assessment, never assumed." },
          { icon: "calendar", title: "Waking nights and 24-hour support", text: "Day and night arrangements, where individually assessed and agreed." },
          { icon: "handshake", title: "Agreed responsibilities", text: "We work with relevant professionals to agree who does what, and how." },
          { icon: "bell", title: "Escalation arrangements", text: "Clear routes for raising concerns, agreed before support begins." },
          { icon: "route", title: "Safe transitions", text: "Moves from hospital, another service or a family home planned with everyone involved." },
          { icon: "clipboard", title: "Ongoing reviews", text: "Support is reviewed regularly and as the person’s needs change." },
        ],
      },
      {
        kind: "prose",
        id: "clinical-and-delegated-tasks",
        nav: "Healthcare-related tasks",
        title: "Healthcare-related *tasks.*",
        paras: [
          "Some people need tasks that involve extra training, clinical oversight or formal delegation from a qualified healthcare professional. We assess any such support individually.",
          "We only take on activities that sit within our confirmed registration, and only where lawful delegation, professional oversight, training and demonstrated staff competence are in place.",
          "We do not offer nursing care or clinical treatment, and we will always tell you plainly what we can and cannot do.",
        ],
      },
      {
        kind: "notOffered",
        id: "what-we-do-not-offer",
        nav: "What we don’t offer",
        title: notOfferedTitle,
        items: [
          "Nursing care or clinical treatment: our regulated activity is personal care",
          "Healthcare-related tasks we have not agreed after assessment, with the right authorisation, oversight, training and competence",
          "An emergency response service",
        ],
      },
      {
        kind: "callout",
        id: "discuss-complex-support",
        title: "Discuss complex support requirements.",
        paras: ["We welcome a preliminary conversation to explore whether an arrangement may be suitable."],
        cta: "Discuss complex support requirements",
        link: { label: "How professional referrals work", href: "/professional-referrals/" },
      },
    ],
    faqTitle: "Questions *people often ask.*",
    faqs: complexCareFaqs,
    related: {
      eyebrow: "Related services",
      title: "More specialist *support.*",
      slugs: ["specialist-supported-living", "learning-disability-autism-support"],
    },
    contact: {
      eyebrow: "Specialist Complex Care & Support",
      title: "Discuss complex *support requirements.*",
      lead: "We welcome a preliminary conversation to explore whether an arrangement may be suitable. Please do not include names or medical details in the form.",
    },
  },

  {
    slug: "learning-disability-autism-support",
    name: "Learning Disability & Autism Support",
    shortName: "Learning Disability & Autism",
    metaTitle: "Learning Disability & Autism Support Norfolk",
    metaDescription: "Respectful, individualised support for adults with learning disabilities and autism, promoting choice, communication and independence.",
    home: {
      tagline: "Celebrating Individuality. Building Confidence.",
      summary: "Respectful, strengths-based support that recognises individual communication, sensory needs and personal goals.",
      explore: "Explore Personalised Support",
    },
    relatedBlurb: "Respectful, strengths-based support that recognises individual communication, sensory needs and personal goals.",
    hero: {
      image: "hero-painting",
      alt: "A young woman painting a landscape on an easel with her support worker encouraging her",
      h1: "Learning Disability & Autism Support in Norfolk",
      tagline: "Celebrating Individuality. *Building Confidence.*",
      lead:
        "Every person has their own identity, abilities, communication preferences, experiences and aspirations. Our approach begins by getting to know the person.",
      cta: "Explore Personalised Support",
    },
    keyPoints: [
      "Strengths-based and individually planned",
      "Accessible communication and sensory adjustments",
      "Least restrictive practice",
      "Specialist approaches only where assessed and trained",
    ],
    sidebarTitle: "Talk to us about learning disability and autism support",
    intro: [
      "Every person has their own identity, abilities, communication preferences, experiences and aspirations. Our approach begins by getting to know the person.",
      "We work towards support that respects individual strengths and preferences, enables meaningful participation and promotes dignity, choice and independence.",
    ],
    blocks: [
      {
        kind: "prose",
        id: "learning-disability-support",
        nav: "Learning disability support",
        title: "Learning disability *support.*",
        paras: [
          "We aim to help adults develop or maintain everyday skills, make informed choices, pursue interests, participate in the community and build confidence.",
          "Support is individually planned in line with the person’s needs, preferences and goals.",
        ],
      },
      {
        kind: "features",
        id: "autism-support",
        nav: "Autism support",
        title: "Autism *support.*",
        intro: "We recognise that every autistic person experiences the world differently. We listen, adapt and avoid unnecessary restrictions. Support may involve:",
        items: [
          { icon: "message", title: "Accessible communication", text: "Using the methods that help the person understand and be heard." },
          { icon: "ear", title: "Sensory adjustments", text: "Understanding how noise, light, busy places and change affect the person." },
          { icon: "calendar", title: "Familiar routines", text: "Structure and familiarity where they help, while respecting choice." },
          { icon: "route", title: "Preparing for transitions", text: "Planning changes gradually, at a pace that suits the person." },
          { icon: "puzzle", title: "Activities suited to interests", text: "Time spent on the things the person enjoys and cares about." },
        ],
      },
      {
        kind: "illustrated",
        id: "positive-and-respectful-support",
        nav: "Positive and respectful support",
        title: "Positive and *respectful support.*",
        bullets: [
          "Where appropriate, we work with relevant professionals to explore individualised Positive Behaviour Support approaches.",
          "Our emphasis is on understanding distress, communication and the environment, promoting rights and least restrictive practice.",
          "Specialist interventions are subject to assessment, training and appropriate competency checks.",
        ],
        image: "illustration-painting",
        alt: "Illustration: a young man painting at an easel in a garden",
        illustration: true,
      },
      {
        kind: "features",
        id: "adjustments-and-consent",
        nav: "Adjustments and consent",
        title: "Adjustments, transitions *and consent.*",
        items: [
          { icon: "sliders", title: "Reasonable adjustments", text: "Changes to how we communicate, plan and support, made around the person rather than the service." },
          { icon: "image", title: "Communication aids", text: "Pictures, objects, signing, easy read or whatever the person uses, built into everyday support." },
          { icon: "scale", title: "Capacity and consent", text: "People make their own decisions wherever they can; otherwise we follow the Mental Capacity Act." },
        ],
      },
      {
        kind: "notOffered",
        id: "what-we-do-not-offer",
        nav: "What we don’t offer",
        title: notOfferedTitle,
        items: [
          "Nursing care or clinical treatment",
          "Specialist interventions our team has not been assessed, trained and checked as competent to provide",
          "A placement or start date before assessment",
        ],
      },
      {
        kind: "callout",
        id: "talk-to-us",
        title: "Talk to us about the individual.",
        paras: ["Tell us about the person, their interests and the support they may need."],
        cta: "Explore Personalised Support",
        link: { label: "For families", href: "/private-support/" },
      },
    ],
    faqTitle: "Questions *people often ask.*",
    faqs: ldaFaqs,
    related: {
      eyebrow: "Related services",
      title: "More specialist *support.*",
      slugs: ["specialist-supported-living", "specialist-complex-care"],
    },
    contact: {
      eyebrow: "Learning Disability & Autism Support",
      title: "Talk to us about the individual, *their interests and the support they may need.*",
      lead: "In confidence, with no obligation. Please do not include names or medical details in the form.",
    },
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
