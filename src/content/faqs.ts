export type Faq = { q: string; a: string };

/**
 * The 17 core questions from the owner's implementation pack (sections 20 to 22), word for word.
 * The first eight appear on the home page; all of them are on /frequently-asked-questions/.
 * Keep answers here only, so they stay the same on every page.
 */
export const coreFaqs: Faq[] = [
  {
    q: "Who can benefit from the services at Helpers Avenue?",
    a: "We support adults with learning disabilities, autism, mental health conditions, physical disabilities and complex support needs. Every enquiry is considered individually to establish whether our services, expertise and available resources are appropriate.",
  },
  {
    q: "What makes Helpers Avenue different?",
    a: "We believe exceptional support begins with recognising the individual. Our approach brings together personalised planning, thoughtfully considered environments, compassionate people and collaborative working to promote dignity, independence and meaningful everyday experiences.",
  },
  {
    q: "Can families approach Helpers Avenue directly?",
    a: "Absolutely. We welcome enquiries from individuals, families, advocates and professionals. You do not need a formal referral to begin an initial conversation with our team.",
  },
  {
    q: "How is my support arrangement developed?",
    a: "We follow our five-stage approach: Connect, Understand, Personalise, Prepare and Flourish. This enables us to explore individual circumstances, assess requirements, develop an appropriate proposal and review support as needs evolve.",
  },
  {
    q: "How does supported living differ from residential care?",
    a: "Supported living enables individuals to live in their own homes with separately arranged care and support, promoting independence, choice and control. Residential care combines accommodation and care within a registered residential setting.",
  },
  {
    q: "Can you support individuals with more complex needs?",
    a: "We welcome enquiries involving complex physical, neurological, behavioural and health-related support needs, including acquired brain injury. Suitability depends on comprehensive assessment, regulatory scope, staff competencies and appropriate professional involvement.",
  },
  {
    q: "Can support be provided throughout the day and night?",
    a: "Where appropriate, we can explore 24-hour support, waking nights and dedicated staffing arrangements, including 1:1, 2:1 or 3:1 support, based on assessed needs, agreed funding and operational readiness.",
  },
  {
    q: "Do you have supported living accommodation available?",
    a: "We have accommodation opportunities in Watton and Norwich, Norfolk. Each potential arrangement is considered individually, taking account of availability, personal preferences, compatibility, assessed needs and appropriate housing arrangements.",
  },
  {
    q: "Can we arrange a viewing before making a decision?",
    a: "We welcome discussions about viewing our accommodation. Visits can be arranged where appropriate, respecting the privacy, rights and wellbeing of any existing occupants.",
  },
  {
    q: "What funding arrangements do you accept?",
    a: "We welcome enquiries involving local authority funding, NHS Continuing Healthcare, joint funding, direct payments and private arrangements, subject to individual eligibility and agreement.",
  },
  {
    q: "How much does specialist support cost?",
    a: "Our support arrangements are individually designed rather than based on a standard pricing structure. Following assessment, we explain the proposed arrangements and associated costs before any agreement is made.",
  },
  {
    q: "How soon can a support arrangement begin?",
    a: "The commencement date depends on the individual’s circumstances, assessment requirements, accommodation availability, staffing, funding and transition planning. We work collaboratively with everyone involved to establish an appropriate timescale.",
  },
  {
    q: "Is Helpers Avenue registered with the Care Quality Commission?",
    a: "Yes. Helpers Avenue Ltd is registered with the Care Quality Commission for the regulated activity of personal care, with supported living listed as a service type. Our existing public CQC profile records an overall rating of Good.",
  },
  {
    q: "Do you provide nursing care?",
    a: "Our current regulated activity is personal care. Specialist healthcare-related support may be considered where appropriate, subject to assessment, lawful delegation, professional oversight and demonstrated staff competence. We do not currently advertise registered nursing services.",
  },
  {
    q: "Which geographical areas do you serve?",
    a: "We are based in Norwich, Norfolk, with supported living accommodation opportunities in Norwich and Watton. We welcome enquiries from local and out-of-area commissioning teams seeking suitable arrangements in Norfolk.",
  },
  {
    q: "How do I begin a referral or arrange a consultation?",
    a: "Simply contact our team by telephone, email or through our website enquiry form. We will listen to your requirements, explain the next steps and agree a secure process for sharing any detailed assessment information.",
  },
  {
    q: "Do you offer residential care or short breaks?",
    a: "These services are currently in development and are not available for admission or booking. They will commence only following the required regulatory approvals and operational readiness assessments.",
  },
];

/** Where each core question links on the FAQ page, so answers lead somewhere useful. */
export const coreFaqLinks: Record<number, { label: string; href: string }> = {
  0: { label: "Who we support", href: "/who-we-support/" },
  3: { label: "How we work", href: "/how-we-work/" },
  4: { label: "Specialist supported living", href: "/specialist-supported-living/" },
  5: { label: "Specialist complex care", href: "/specialist-complex-care/" },
  7: { label: "Our accommodation", href: "/accommodation-opportunities/" },
  8: { label: "Arrange a viewing", href: "/contact/#contact" },
  9: { label: "For families", href: "/private-support/" },
  12: { label: "Our CQC registration record", href: "https://www.cqc.org.uk/location/1-5469111509/registration-info" },
  13: { label: "Quality and safety", href: "/quality-and-safety/" },
  15: { label: "Make an enquiry", href: "/contact/#contact" },
  16: { label: "Our development", href: "/respite-short-breaks/" },
};

const q = (n: number) => coreFaqs[n - 1];

/** Questions 1 to 8, shown on the home page without numbers. */
export const homeFaqs: Faq[] = coreFaqs.slice(0, 8);

export const supportedLivingFaqs: Faq[] = [
  q(5),
  {
    q: "Is accommodation automatically included?",
    a: "No. Housing and care are separate arrangements. If housing is part of the arrangement, we explain who provides it, the tenancy rights that come with it and how the support is agreed separately.",
  },
  {
    q: "Can someone with complex needs live in supported living?",
    a: "Potentially. It depends on their needs, the home, staffing, input from professionals and whether the support can be provided safely.",
  },
  q(8),
  q(10),
  q(16),
];

export const complexCareFaqs: Faq[] = [
  q(6),
  q(14),
  q(7),
  {
    q: "Can you support someone with more than one condition?",
    a: "Potentially. Suitability depends on the person’s needs, a comprehensive assessment, staff competencies and the resources needed to support them safely.",
  },
  q(11),
];

export const ldaFaqs: Faq[] = [
  {
    q: "Do you support autistic adults?",
    a: "Yes. Autism is part of our supported living focus. Every enquiry is considered individually, depending on the person’s support needs, preferences and what we can provide.",
  },
  {
    q: "Can support help someone become more independent?",
    a: "Yes. Developing or keeping everyday skills and independence is often a central goal, shaped by the person’s abilities and wishes.",
  },
  {
    q: "How are communication and sensory preferences taken into account?",
    a: "From the start. The person’s communication and sensory needs shape the assessment, the support plan and the way their support is delivered.",
  },
  {
    q: "Do you use Positive Behaviour Support?",
    a: "Where appropriate, we work with relevant professionals to explore individualised Positive Behaviour Support approaches. Specialist interventions are subject to assessment, training and appropriate competency checks.",
  },
  q(3),
];

export const futureFaqs: Faq[] = [
  q(17),
  {
    q: "Can we register an interest now?",
    a: "Yes. We welcome preliminary conversations with families and commissioning professionals about future service requirements. A conversation is not a booking and does not reserve a place.",
  },
  q(5),
];

export const privateFaqs: Faq[] = [q(3), q(4), q(10), q(11), q(12)];

export const professionalFaqs: Faq[] = [
  q(6),
  q(7),
  q(10),
  q(14),
  q(16),
  {
    q: "How should detailed documents be shared?",
    a: "Please do not send names, NHS numbers, diagnoses or reports through the website. Detailed personal or clinical documentation is shared only through a secure process we agree with you.",
  },
];

export const qualityFaqs: Faq[] = [
  q(13),
  {
    q: "What does “rated Good” mean?",
    a: "Good is the second-highest of the CQC’s four ratings. It means a service is performing well and meeting the CQC’s expectations. Our inspection report was published on 19 September 2019, and a review on 6 July 2023 did not reassess the rating.",
  },
  q(14),
  {
    q: "Who is responsible for the service?",
    a: "Our Registered Manager, Abimbola Akinsiku, is responsible for the regulated service day to day. You can ask for them when you call.",
  },
  {
    q: "How do I report a safeguarding concern?",
    a: "Call us on 01603 555220, or Norfolk adult safeguarding on 0344 800 8020. If someone is in immediate danger, call 999.",
  },
];

export const howWeWorkFaqs: Faq[] = [q(4), q(3), q(16), q(11), q(12)];
