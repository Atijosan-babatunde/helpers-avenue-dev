/**
 * The signature five-step journey, used on every page that explains how support begins
 * (home, how we work, families, professionals and each service page).
 */
export type JourneyStep = { title: string; lead: string; text: string; icon: string; professional?: string };

export const journey = {
  eyebrow: "Our approach",
  title: "Your Journey with *Helpers Avenue*",
  lead: "Personalised from the first conversation. Thoughtfully supported at every stage.",
  closing: {
    title: "Your Life. Your Choices. Our Commitment.",
    text: "Because exceptional support is not simply about meeting needs. It is about creating opportunities to live well.",
  },
  steps: [
    {
      title: "Connect",
      lead: "Every journey begins with a conversation.",
      text: "Tell us about yourself or your loved one and the support you are looking for. We are here to listen, understand and guide you.",
      icon: "message",
      professional: "Make an initial enquiry with the broad support requirements. We agree a secure route for any detailed assessment information.",
    },
    {
      title: "Understand",
      lead: "Getting to know the person behind the needs.",
      text: "We take time to understand your circumstances, preferences, aspirations and individual support requirements, exploring suitability through appropriate assessments.",
      icon: "ear",
      professional: "Assessment information is shared securely, with input from the relevant professionals and multidisciplinary team.",
    },
    {
      title: "Personalise",
      lead: "Support designed uniquely around you.",
      text: "Where our services are suitable, we develop a bespoke support proposal that reflects your needs, lifestyle, choices and personal goals.",
      icon: "sparkles",
      professional: "Where suitable, a proposal sets out the staffing, support model and costs, for discussion of the funding route.",
    },
    {
      title: "Prepare",
      lead: "Moving forward with clarity and confidence.",
      text: "Together, we agree your support arrangements, staffing, costs, responsibilities and transition plan, ensuring everything is thoughtfully prepared.",
      icon: "clipboard",
      professional: "The commissioning agreement, transition plan and readiness checks are completed before support begins.",
    },
    {
      title: "Flourish",
      lead: "Supporting you through every stage of life.",
      text: "Your personalised support begins, with ongoing reviews to ensure it continues to reflect your changing needs, wellbeing and aspirations.",
      icon: "sprout",
      professional: "Support begins as agreed, with regular reviews shared with the commissioner and professionals involved.",
    },
  ] satisfies JourneyStep[],
};
