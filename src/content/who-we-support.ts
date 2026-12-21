/** "Who We Support" copy, from the owner's implementation pack (section 12). Cards are enquiry categories, not guaranteed eligibility. */

export type SupportCategory = { id: string; title: string; text: string; icon: string; href: string };

export const whoWeSupport = {
  title: "Every Individual. *A World of Possibilities.*",
  lead: "We welcome conversations about support for adults with a range of assessed needs. Every enquiry is considered individually. We explore a person’s preferences, circumstances, environment, risks, staffing requirements and professional input before agreeing whether our services may be suitable.",
  categories: [
    { id: "learning-disabilities", title: "Learning Disabilities", text: "Promoting everyday choice, practical skills, relationships and meaningful participation.", icon: "sprout", href: "/learning-disability-autism-support/" },
    { id: "autism", title: "Autism", text: "Support that recognises communication, sensory preferences, routines and individuality.", icon: "puzzle", href: "/learning-disability-autism-support/#autism-support" },
    { id: "mental-health-conditions", title: "Mental Health Conditions", text: "Person-centred supported living that promotes stability, choice, confidence and everyday independence.", icon: "smile", href: "#mental-health" },
    { id: "complex-physical-health", title: "Complex Physical Health Needs", text: "Thoughtfully coordinated arrangements around assessed physical and daily living requirements.", icon: "accessibility", href: "/specialist-complex-care/" },
    { id: "abi", title: "Acquired Brain Injury (ABI)", text: "Exploring individualised support for cognitive, physical, emotional or communication changes following a brain injury.", icon: "brain", href: "/specialist-complex-care/" },
    { id: "neurological", title: "Neurological Conditions", text: "Considering support needs in collaboration with relevant healthcare and multidisciplinary professionals.", icon: "activity", href: "/specialist-complex-care/" },
    { id: "pmld", title: "Profound and Multiple Learning Disabilities", text: "Exploring tailored support that respects communication, comfort, preferences and complex needs.", icon: "heart", href: "/learning-disability-autism-support/" },
  ] satisfies SupportCategory[],
  note: "These are enquiry categories, not guaranteed eligibility. Every enquiry is considered individually, through assessment.",
};

export const mentalHealth = {
  eyebrow: "Mental health support",
  title: "Supporting Wellbeing. *Building Independence.*",
  text: "Our mental health supported living approach is designed around individual needs, strengths and aspirations. We aim to support everyday routines, confidence, relationships, community participation and personal wellbeing, working alongside the individual and relevant professionals.",
  note: "Support is subject to assessment and does not replace specialist mental health treatment or crisis services.",
  cta: "Discuss Mental Health Support",
};
