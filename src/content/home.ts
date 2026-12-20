/** Home page copy. Layout is unchanged from the original design; wording follows the owner's implementation pack. */

export type HeroSlide = { label: string; title: string; text: string; cta: { label: string; href: string }; image: string; alt: string };

/** The visible-to-search H1, kept in the slider. */
export const heroH1 = "Specialist Supported Living & Complex Care in Norfolk";

export const heroSlides: HeroSlide[] = [
  {
    label: "Exceptional support",
    title: "Exceptional Support. A Life of Possibilities.",
    text: "Personalised specialist care and support for adults with learning disabilities, autism, mental health conditions and complex needs in Norfolk.",
    cta: { label: "Discuss a Placement", href: "#contact" },
    image: "hero-baking",
    alt: "A young woman with Down’s syndrome whisking batter in a kitchen while her support worker smiles beside her",
  },
  {
    label: "Complex care",
    title: "Complex Needs. Personalised Solutions.",
    text: "Thoughtfully coordinated support for people with significant or multiple needs, subject to careful assessment and appropriate specialist arrangements.",
    cta: { label: "Explore Complex Care", href: "/specialist-complex-care/" },
    image: "hero-wheelchair",
    alt: "A man in a wheelchair laughing in the park with a basketball in his hands, his support worker beside him",
  },
  {
    label: "Individuality",
    title: "Celebrating Individuality. Building Confidence.",
    text: "Respectful, strengths-based support for adults with learning disabilities and autism that recognises communication, sensory needs and personal goals.",
    cta: { label: "Explore Our Services", href: "#divisions" },
    image: "hero-painting",
    alt: "A young woman with Down’s syndrome painting a lavender field at an easel, her support worker looking on",
  },
  {
    label: "Your choices",
    title: "Your Home. Your Choices. Your Life.",
    text: "Individually designed supported living that promotes dignity, independence, choice and meaningful everyday life.",
    cta: { label: "Let’s Start a Conversation", href: "#contact" },
    image: "hero-tablet",
    alt: "A young woman wearing pink headphones smiling at a tablet on the sofa with her support worker",
  },
];

export const homeIntro = {
  title: "More Than Care. *A Life of Possibilities.*",
  text: "At Helpers Avenue, we believe that every person deserves to feel safe, valued and understood. We begin by listening to the individual, recognising their strengths, interests and aspirations. Our approach is to shape the right support around the person, rather than expecting the person to fit into a service.",
};

export const servicesIntro = {
  title: "Specialist Support, *Shaped Around the Person.*",
  paras: [
    "Helpers Avenue is an independent specialist supported living and complex care and support provider for adults with learning disabilities, autism, mental health conditions and assessed complex needs.",
    "Every arrangement is designed around the individual and agreed through assessment. We take time to understand the person’s preferences, circumstances, environment, risks, staffing requirements and professional input before agreeing whether our services may be suitable.",
    "Our aim is support that promotes dignity, independence, choice and a meaningful everyday life.",
  ],
};

export type HomeService = {
  id: string;
  name: string;
  shortName: string;
  /** the service page */
  href: string;
  tagline: string;
  paras: string[];
  listIntro: string;
  items: string[];
  closing: string;
  cta: { label: string; href: string };
  image: string;
  alt: string;
  /** CSS object-position: which part of the photo to keep when it is cropped tall */
  focus: string;
};

export const homeServices: HomeService[] = [
  {
    id: "division-supported-living",
    name: "Specialist Supported Living",
    shortName: "Supported Living",
    href: "/specialist-supported-living/",
    tagline: "Your Home. Your Choices. Your Life.",
    paras: [
      "We believe a home is more than a place to live. It is somewhere a person belongs, feels respected and has the freedom to make everyday choices.",
      "Our specialist supported living approach is designed around the individual, supporting adults with learning disabilities, autism, mental health conditions and other assessed needs to live as independently as possible.",
    ],
    listIntro: "Depending on individual needs and preferences, support may include:",
    items: [
      "Respectful support with personal care.",
      "Building and keeping everyday routines.",
      "Meal preparation and independent living skills.",
      "Communication and managing personal choices.",
      "Community participation and personal interests.",
      "Keeping and building meaningful relationships.",
    ],
    closing: "Housing and care are separate arrangements. Suitability, choice of care provider, housing rights and funding are considered through individual assessment.",
    cta: { label: "Explore Supported Living", href: "/specialist-supported-living/" },
    image: "hero-baking",
    focus: "50% 50%",
    alt: "A young woman mixing cake batter in her kitchen with her support worker beside her",
  },
  {
    id: "division-complex-care",
    name: "Specialist Complex Care & Support",
    shortName: "Complex Care",
    href: "/specialist-complex-care/",
    tagline: "Complex Needs. Personalised Solutions.",
    paras: [
      "People with significant or multiple physical, neurological and health-related needs may require carefully coordinated, individually designed support.",
      "We focus on understanding the person, their routines, strengths, preferences, risks and aspirations, working collaboratively with relevant professionals to explore safe, sustainable arrangements.",
    ],
    listIntro: "Where individually assessed, agreed and operationally achievable, we can explore:",
    items: [
      "1:1, 2:1 or 3:1 staffing arrangements.",
      "Waking nights and 24-hour support.",
      "Support for complex mobility requirements.",
      "Agreed responsibilities with relevant professionals.",
      "Safe, planned transitions.",
      "Regular reviews as needs change.",
    ],
    closing: "Any healthcare-related task is considered individually within our confirmed regulatory scope. We do not offer nursing care or clinical treatment.",
    cta: { label: "Explore Complex Care", href: "/specialist-complex-care/" },
    image: "complex-care",
    focus: "56% 20%",
    alt: "A man who uses a wheelchair and breathing equipment laughing with his support worker at home",
  },
  {
    id: "division-learning-disability",
    name: "Learning Disability & Autism Support",
    shortName: "Learning Disability & Autism",
    href: "/learning-disability-autism-support/",
    tagline: "Celebrating Individuality. Building Confidence.",
    paras: [
      "Every person has their own identity, abilities, communication preferences, experiences and aspirations. Our approach begins by getting to know the person.",
      "We work towards support that respects individual strengths and preferences, enables meaningful participation and promotes dignity, choice and independence. We recognise that every autistic person experiences the world differently, so we listen, adapt and avoid unnecessary restrictions.",
    ],
    listIntro: "Support may involve:",
    items: [
      "Developing or maintaining everyday skills.",
      "Accessible communication.",
      "Sensory adjustments.",
      "Familiar routines where they help.",
      "Preparing for transitions at the person’s pace.",
      "Activities suited to personal interests.",
    ],
    closing: "Where appropriate, we work with relevant professionals to explore individualised Positive Behaviour Support approaches, subject to assessment, training and competency checks.",
    cta: { label: "Explore Personalised Support", href: "/learning-disability-autism-support/" },
    image: "hero-painting",
    focus: "40% 50%",
    alt: "A young woman painting a landscape on an easel with her support worker encouraging her",
  },
  {
    id: "division-mental-health",
    name: "Mental Health Support",
    shortName: "Mental Health",
    href: "/who-we-support/#mental-health",
    tagline: "Supporting Wellbeing. Building Independence.",
    paras: [
      "Individually tailored supported living that encourages stability, confidence, everyday independence and meaningful participation.",
      "Our mental health supported living approach is designed around individual needs, strengths and aspirations, working alongside the individual and relevant professionals.",
    ],
    listIntro: "Support may include:",
    items: [
      "Everyday routines.",
      "Building confidence.",
      "Relationships and connections.",
      "Community participation.",
      "Personal wellbeing.",
      "Working with relevant professionals.",
    ],
    closing: "Support is subject to assessment and does not replace specialist mental health treatment or crisis services.",
    cta: { label: "Discuss Mental Health Support", href: "/who-we-support/#mental-health" },
    image: "hero-tablet",
    focus: "56% 20%",
    alt: "A young woman wearing pink headphones smiling at a tablet on the sofa with her support worker",
  },
];

export const servicesClosing = {
  eyebrow: "Our development",
  title: "Developing Our Specialist *Residential Care and Short Breaks.*",
  paras: [
    "As part of our commitment to meeting the evolving needs of individuals and families, we are developing specialist residential care and short break services for adults with learning disabilities, autism, mental health conditions and complex needs.",
    "These services are currently in development and are not available for admission or booking. We are happy to hear about future requirements.",
  ],
  link: { label: "Our development", href: "/respite-short-breaks/" },
  cta: {
    title: "Let’s Start a Conversation.",
    paras: [
      "Whether you are looking for support for yourself, a family member or an individual you support professionally, we welcome an initial conversation.",
      "Tell us the broad type of arrangement you are exploring and how we can contact you.",
    ],
    button: "Discuss a Placement",
  },
};

export const approach = {
  eyebrow: "Who we support",
  title: "Every Individual. *A World of Possibilities.*",
  paras: [
    "We welcome conversations about support for adults with a range of assessed needs.",
    "Every enquiry is considered individually. We explore a person’s preferences, circumstances, environment, risks, staffing requirements and professional input before agreeing whether our services may be suitable.",
    "Our approach is to shape the right support around the person, rather than expecting the person to fit into a service.",
  ],
  image: "our-approach",
  alt: "A young man pointing to a football picture in a book of activities while his support worker smiles with him",
  guidesTitle: "Who We Support",
  guides: [
    { icon: "sprout", title: "Learning disabilities", text: "Promoting everyday choice, practical skills, relationships and meaningful participation." },
    { icon: "puzzle", title: "Autism", text: "Support that recognises communication, sensory preferences, routines and individuality." },
    { icon: "smile", title: "Mental health conditions", text: "Person-centred supported living that promotes stability, choice, confidence and everyday independence." },
    { icon: "accessibility", title: "Complex physical health needs", text: "Thoughtfully coordinated arrangements around assessed physical and daily living requirements." },
    { icon: "activity", title: "Neurological conditions", text: "Considering support needs in collaboration with relevant healthcare and multidisciplinary professionals." },
    { icon: "heart", title: "Profound and multiple learning disabilities", text: "Exploring tailored support that respects communication, comfort, preferences and complex needs." },
  ],
  guidesNote: "These are enquiry categories, not guaranteed eligibility. Every enquiry is considered individually, through assessment.",
  beyond: {
    title: "Beyond Support. *Towards a Meaningful Life.*",
    paras: [
      "Because exceptional support is not simply about meeting needs. It is about creating opportunities to live well.",
      "We aim to support everyday routines, confidence, relationships, community participation and personal wellbeing, working alongside the individual, their family and relevant professionals.",
    ],
  },
  promise: {
    title: "Our Promise",
    lead: "Every individual deserves a carefully considered solution, not simply an available placement.",
    text: "The individual remains at the centre of everything we do.",
    strap: "Exceptional Support. A Life of Possibilities.",
  },
  cta: {
    title: "Let’s Start a Conversation.",
    paras: [
      "Looking for specialist support for yourself, a family member or an individual you support professionally?",
      "Speak with our team to explore whether Helpers Avenue may be suitable.",
    ],
    button: "Speak to Our Team",
  },
};

export const accommodationIntro = {
  eyebrow: "Accommodation",
  title: "A place to *feel at home.*",
  text: "Explore potential supported living accommodation in Watton and Norwich, subject to individual assessment, availability and separate housing arrangements.",
};

export const professionals = {
  eyebrow: "Professional partnerships",
  title: "Trusted Partnerships. *Meaningful Outcomes.*",
  paras: [
    "Exceptional support begins with the right partnership. At Helpers Avenue, we work alongside commissioners, healthcare professionals, social care practitioners and families to develop thoughtfully planned specialist support arrangements.",
    "We recognise the importance of finding the right environment, the right people and the right level of support for every individual. Our approach brings together personalised assessment, collaborative planning, professional accountability and a commitment to meaningful, sustainable outcomes.",
  ],
  partners: {
    title: "Our Professional Partners",
    items: [
      "NHS Continuing Healthcare teams",
      "Integrated Care Boards",
      "Local authorities and commissioners",
      "Social workers and care coordinators",
      "Clinical and independent case managers",
      "Hospital discharge and multidisciplinary teams",
      "Solicitors and professional deputies",
      "Advocates and authorised representatives",
    ],
  },
  solutions: {
    title: "Tailored Solutions for Individual Needs",
    text: "We welcome enquiries for specialist supported living, specialist complex care, learning disability support, autism support, mental health support and bespoke staffing arrangements. Where suitable, 1:1, 2:1, 3:1, waking nights or 24-hour support may be explored, subject to assessment, funding, regulatory scope and operational capability.",
  },
  understanding: {
    title: "Understanding the Individual",
    intro:
      "A successful support arrangement begins with understanding the individual beyond their diagnosis or immediate care requirements. To explore suitable options, it is helpful to understand:",
    items: [
      "The individual’s aspirations and preferences",
      "Present living arrangements",
      "General support requirements",
      "Staffing or environmental considerations",
      "Preferred location",
      "Intended transition timescale",
      "Funding route, where known",
    ],
    closing: "We agree a secure route for detailed assessment information. Every individual deserves a carefully considered solution, not simply an available placement.",
  },
  funding:
    "No package is accepted or promised before assessment and readiness checks. We welcome NHS CHC, local authority, joint and private funding discussions, subject to eligibility and agreement.",
};

export const families = {
  eyebrow: "Private & personalised support",
  title: "Personalised Support. *Exceptional Attention.*",
  strap: "Your choices. Your priorities. Your peace of mind.",
  text: "Finding the right support for yourself or someone you love is a deeply personal decision. At Helpers Avenue, we take the time to understand what matters most to you, exploring personalised support arrangements that reflect individual needs, lifestyle preferences and future aspirations. Whether you are planning for greater independence, exploring specialist supported living or seeking more comprehensive support as circumstances change, we are here to guide you with compassion, clarity and discretion.",
  pillars: ["Thoughtfully Personalised", "Professionally Coordinated", "Respectful & Confidential"],
  short: "You don’t need every answer before the first conversation. We are here to listen and help you explore the options.",
  note: "The initial conversation is not a commitment.",
};

export const faqIntro = {
  eyebrow: "Your questions, thoughtfully answered",
  title: "Clarity. Confidence. *Peace of Mind.*",
  lead: "Choosing the right specialist support is an important decision. We believe that clear information, honest conversations and thoughtful guidance make that journey easier. Here, we answer some of the questions you may have as you explore our services and consider the next steps.",
};

export const contactIntro = {
  eyebrow: "Contact & make a referral",
  title: "Let’s Start *a Conversation.*",
  lead: "Whether you are looking for support for yourself, a family member or an individual you support professionally, we welcome an initial conversation. Tell us the broad type of arrangement you are exploring and how we can contact you. We will agree an appropriate secure route for any further information needed.",
};
