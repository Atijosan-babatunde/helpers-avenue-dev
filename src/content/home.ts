/** All the client-supplied copy for the home page hero, services and approach sections. */

export type HeroSlide = { label: string; title: string; text: string; cta: { label: string; href: string }; image: string; alt: string };

export const heroSlides: HeroSlide[] = [
  {
    label: "Everyday life",
    title: "Helping Adults Live Life Their Way.",
    text: "Everyone deserves the opportunity to enjoy everyday experiences, develop new skills and make choices about their own lives.",
    cta: { label: "Discover our services", href: "#divisions" },
    image: "hero-baking",
    alt: "A young woman with Down’s syndrome whisking batter in a kitchen while her support worker smiles beside her",
  },
  {
    label: "Complex care",
    title: "Support That Sees the Person, Not Just the Need.",
    text: "We provide personalised specialist support that respects individual needs, promotes dignity and puts people at the centre of every decision.",
    cta: { label: "Explore complex care", href: "/specialist-complex-care/" },
    image: "hero-wheelchair",
    alt: "A man in a wheelchair laughing in the park with a basketball in his hands, his support worker beside him",
  },
  {
    label: "Our approach",
    title: "Every Individual Has a Life to Explore.",
    text: "From personal interests to new experiences, we encourage adults to discover their abilities, build confidence and enjoy the things that matter to them.",
    cta: { label: "Our approach", href: "#our-approach" },
    image: "hero-painting",
    alt: "A young woman with Down’s syndrome painting a lavender field at an easel, her support worker looking on",
  },
  {
    label: "Your choices",
    title: "Your Choices. Your Interests. Your Life.",
    text: "Our support is shaped around the individual, helping adults develop independence, maintain relationships and participate in everyday life.",
    cta: { label: "Contact our team", href: "#contact" },
    image: "hero-tablet",
    alt: "A young woman wearing pink headphones smiling at a tablet on the sofa with her support worker",
  },
];

export const homeIntro = {
  title: "Helping adults *live life their way.*",
  text: "At Helpers Avenue, we provide specialist supported living, complex care and support services designed around the individual. We believe in promoting independence, respecting personal choices and creating opportunities for adults to live meaningful, fulfilling lives.",
};

export const servicesIntro = {
  title: "Specialist Support *Designed Around You*",
  paras: [
    "At Helpers Avenue, we understand that every individual has different needs, abilities, preferences and aspirations. That’s why we provide personalised specialist support that recognises the person beyond their support needs.",
    "Whether someone requires assistance with everyday living, specialist complex care, support with autism or learning disabilities, or a short break, our approach is centred on dignity, choice, independence and quality of life.",
    "We work to create supportive environments where adults feel respected, understood and empowered to live life their way.",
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
    tagline: "A place to call home. Support to live independently.",
    paras: [
      "Everyone deserves a home where they feel comfortable, safe and in control of their everyday life.",
      "Our Specialist Supported Living service is designed to support adults who may need assistance to live as independently as possible. We provide personalised support that encourages individuals to develop everyday living skills, make their own decisions and participate in activities that matter to them.",
    ],
    listIntro: "Support may include:",
    items: [
      "Developing independent living skills.",
      "Assistance with everyday routines.",
      "Meal planning and preparation.",
      "Household tasks and daily responsibilities.",
      "Managing personal choices and decisions.",
      "Accessing community activities and social opportunities.",
      "Building confidence and maintaining relationships.",
    ],
    closing: "Our aim is to provide the right level of support while encouraging each individual to exercise choice, develop confidence and enjoy a meaningful life.",
    cta: { label: "Explore Specialist Supported Living", href: "/specialist-supported-living/" },
    image: "hero-baking",
    focus: "50% 50%",
    alt: "A young woman mixing cake batter in her kitchen with her support worker beside her",
  },
  {
    id: "division-complex-care",
    name: "Specialist Complex Care and Support",
    shortName: "Complex Care",
    href: "/specialist-complex-care/",
    tagline: "Individual needs. Specialist support. Dignity always.",
    paras: [
      "Some adults have complex physical, health, neurological or behavioural support needs that require a more specialised and coordinated approach.",
      "At Helpers Avenue, we recognise that complex support needs should never define a person’s opportunities or limit their ability to make choices about their life.",
      "Our approach focuses on understanding each individual’s circumstances and providing personalised support that reflects their needs, preferences and daily routines.",
    ],
    listIntro: "Depending on individual requirements, support may include:",
    items: [
      "Assistance with complex daily living needs.",
      "Support with mobility and physical needs.",
      "Support for individuals who use specialist equipment.",
      "Personalised routines and support planning.",
      "Support for individuals with neurological conditions.",
      "Collaboration with families and relevant professionals.",
      "Regular review of individual support arrangements.",
    ],
    closing: "We believe every person deserves support that recognises their individuality, protects their dignity and helps them experience the best possible quality of life.",
    cta: { label: "Discuss Your Complex Support Needs", href: "/specialist-complex-care/#contact" },
    image: "complex-care",
    focus: "56% 20%",
    alt: "A man who uses a wheelchair and breathing equipment laughing with his support worker at home",
  },
  {
    id: "division-learning-disability",
    name: "Learning Disability Support",
    shortName: "Learning Disability",
    href: "/learning-disability-autism-support/",
    tagline: "Recognising abilities. Encouraging independence. Creating opportunities.",
    paras: [
      "Adults with learning disabilities deserve opportunities to develop their skills, express themselves, build relationships and participate in everyday life.",
      "Our Learning Disability Support service is built around understanding each individual, recognising their strengths and providing assistance that reflects their abilities and support requirements.",
      "We aim to help individuals build confidence, develop practical life skills and make meaningful choices about how they spend their time.",
    ],
    listIntro: "Support may include:",
    items: [
      "Developing everyday living skills.",
      "Support with communication and decision-making.",
      "Building confidence and independence.",
      "Encouraging hobbies and personal interests.",
      "Support with social interaction and relationships.",
      "Accessing community activities.",
      "Personalised support based on individual strengths and needs.",
    ],
    closing: "We look beyond limitations and focus on the individual’s abilities, aspirations and potential.",
    cta: { label: "Discover Our Learning Disability Support", href: "/learning-disability-autism-support/" },
    image: "hero-painting",
    focus: "40% 50%",
    alt: "A young woman painting a landscape on an easel with her support worker encouraging her",
  },
  {
    id: "division-autism",
    name: "Autism Support",
    shortName: "Autism",
    href: "/learning-disability-autism-support/",
    tagline: "Understanding differences. Respecting individuality. Supporting potential.",
    paras: [
      "Every autistic person experiences the world differently. Their communication preferences, sensory experiences, routines, interests and support requirements are unique.",
      "At Helpers Avenue, we recognise the importance of understanding these differences rather than expecting everyone to fit into the same approach.",
      "Our autism support is personalised around the individual, helping adults feel understood, respected and supported in ways that work for them.",
    ],
    listIntro: "Support may include:",
    items: [
      "Individualised support planning.",
      "Respectful and accessible communication.",
      "Understanding sensory preferences and needs.",
      "Support with everyday routines and transitions.",
      "Developing life skills and confidence.",
      "Encouraging personal interests and activities.",
      "Supporting social interaction and community participation.",
      "Promoting choice, control and independence.",
    ],
    closing: "We believe effective autism support begins with listening, understanding and respecting the individual.",
    cta: { label: "Explore Our Autism Support", href: "/learning-disability-autism-support/" },
    image: "hero-tablet",
    focus: "56% 20%",
    alt: "A young woman wearing pink headphones smiling at a tablet on the sofa with her support worker",
  },
  {
    id: "division-respite",
    name: "Respite and Short Breaks",
    shortName: "Respite & Short Breaks",
    href: "/respite-short-breaks/",
    tagline: "Time to recharge. Opportunities to enjoy. Support you can trust.",
    paras: [
      "Taking a break can be important for individuals, families and unpaid carers. Respite and short breaks provide opportunities for individuals to enjoy different experiences while families and carers have time to rest and attend to other responsibilities.",
      "At Helpers Avenue, we aim to make every break comfortable, enjoyable and tailored to the individual.",
    ],
    listIntro: "Support may include:",
    items: [
      "Planned respite arrangements.",
      "Short breaks tailored to individual needs.",
      "Support with recreational and leisure activities.",
      "Community outings and experiences.",
      "Assistance with daily routines during a break.",
      "Opportunities for social interaction and personal interests.",
    ],
    closing: "We take time to understand what each individual enjoys and what support they need to feel comfortable and confident.",
    cta: { label: "Talk to Us About Respite and Short Breaks", href: "/respite-short-breaks/#contact" },
    image: "respite-handover",
    focus: "50% 40%",
    alt: "A daughter with her elderly father at home, then a Helpers Avenue support worker sitting with him while she takes a break",
  },
  {
    id: "division-cleaning",
    name: "Specialist Cleaning Services",
    shortName: "Specialist Cleaning",
    href: "/specialist-cleaning/",
    tagline: "Clean, comfortable and welcoming environments.",
    paras: [
      "A clean and well-maintained environment contributes to comfort, wellbeing and a positive everyday living experience.",
      "Helpers Avenue provides specialist cleaning services designed to support clean, hygienic and welcoming spaces.",
    ],
    listIntro: "Our cleaning support can be tailored to the requirements of the environment and may include:",
    items: [
      "General domestic cleaning.",
      "Kitchen and bathroom cleaning.",
      "Cleaning of living areas and shared spaces.",
      "Household surface cleaning.",
      "Routine cleaning arrangements.",
      "Tailored cleaning support.",
    ],
    closing: "We approach every environment with professionalism, respect and attention to detail, helping create spaces where people can feel comfortable.",
    cta: { label: "Enquire About Our Cleaning Services", href: "/specialist-cleaning/#contact" },
    image: "cleaning-kitchen",
    focus: "45% 40%",
    alt: "A Helpers Avenue cleaner in blue gloves wiping down a kitchen counter",
  },
];

export const servicesClosing = {
  eyebrow: "Our approach to support",
  title: "Because Every *Individual Matters.*",
  paras: [
    "At Helpers Avenue, our services are connected by one belief: support should be shaped around the person, not the other way around.",
    "We take the time to understand individual needs, preferences, strengths and aspirations. We believe in encouraging independence where possible, respecting personal choices and providing appropriate support when it is needed.",
    "Our commitment is to help adults feel valued, included, respected and empowered to live meaningful lives.",
  ],
  cta: {
    title: "Let’s Talk About Your Support Needs.",
    paras: [
      "Whether you are looking for support for yourself, a family member or someone you work with, our team is ready to listen.",
      "Get in touch with Helpers Avenue to discuss your requirements and explore how our services may be able to help.",
    ],
    button: "Contact Helpers Avenue",
  },
};

export const approach = {
  eyebrow: "Our approach",
  title: "Support That Starts *With the Individual.*",
  paras: [
    "At Helpers Avenue, we believe that great support begins with understanding the person.",
    "Every individual has their own personality, preferences, abilities, experiences and aspirations. We recognise that no two people are the same, which is why our approach is never one-size-fits-all.",
    "We take the time to understand what matters to each person, building support around their individual needs, choices and goals.",
    "Our aim is not simply to provide care, but to create opportunities for adults to live meaningful lives, develop their independence and feel confident in making decisions about their future.",
  ],
  image: "our-approach",
  alt: "A young man pointing to a football picture in a book of activities while his support worker smiles with him",
  guidesTitle: "What Guides Our Approach?",
  guides: [
    { icon: "user", title: "Person-Centred Support", text: "We see the individual before the support need. We listen, understand personal preferences and tailor our support to reflect what matters most to each person." },
    { icon: "compass", title: "Choice and Control", text: "People should have a voice in decisions about their own lives. We encourage individuals to express their preferences, make informed choices and remain involved in decisions that affect them." },
    { icon: "sprout", title: "Independence and Confidence", text: "We believe in supporting people to do as much as they can for themselves, at their own pace. Our approach focuses on building confidence, developing everyday skills and recognising individual abilities." },
    { icon: "shield", title: "Dignity and Respect", text: "Every individual deserves to feel valued, respected and understood. We protect personal dignity, respect privacy and recognise each person’s right to be treated with compassion." },
    { icon: "heart", title: "Meaningful Relationships", text: "Good support is built on trust. We value positive relationships, clear communication and consistency, creating an environment where individuals feel comfortable, listened to and supported." },
    { icon: "users", title: "Collaboration and Partnership", text: "We recognise the importance of working together with families, advocates, healthcare professionals and other relevant people involved in an individual’s support, where appropriate." },
  ],
  beyond: {
    title: "Beyond Support. Towards a *Meaningful Life.*",
    paras: [
      "We want adults to have opportunities to explore their interests, build relationships, participate in their communities and enjoy experiences that bring purpose and fulfilment.",
      "Whether someone needs occasional assistance or more specialist, ongoing support, our commitment remains the same: to recognise their individuality and support them to live life their way.",
    ],
  },
  promise: {
    title: "Our Promise",
    lead: "We don’t believe in fitting people around services. We believe in shaping support around people.",
    text: "At Helpers Avenue, your choices matter, your voice matters and your life matters.",
    strap: "Helping adults live life their way.",
  },
  cta: {
    title: "Let’s Start a Conversation.",
    paras: [
      "Looking for specialist support for yourself, a family member or someone you work with?",
      "Speak with our team to discuss individual needs and explore how Helpers Avenue can help.",
    ],
    button: "Contact Helpers Avenue",
  },
};
