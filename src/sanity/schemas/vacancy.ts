import { defineField, defineType } from "sanity";

/**
 * A job vacancy, shown on /careers/ until its closing date. Expired posts disappear automatically.
 * Do not ask for passports or DBS certificates in the application link: those checks happen later, in person.
 */
export const vacancy = defineType({
  name: "vacancy",
  title: "Vacancy",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Job title", type: "string", validation: (r) => r.required().max(90) }),
    defineField({ name: "location", title: "Location", type: "string", description: "For example: Norwich, or Watton.", validation: (r) => r.required() }),
    defineField({ name: "pay", title: "Pay", type: "string", description: "For example: £12.60 per hour.", validation: (r) => r.required() }),
    defineField({ name: "hours", title: "Hours", type: "string", description: "For example: Full time, 37.5 hours a week, including some nights.", validation: (r) => r.required() }),
    defineField({ name: "closingDate", title: "Closing date", type: "date", validation: (r) => r.required() }),
    defineField({
      name: "summary",
      title: "About the role",
      type: "text",
      rows: 5,
      description: "A short description of the role and what the person will do.",
      validation: (r) => r.required().max(900),
    }),
    defineField({
      name: "eligibility",
      title: "Eligibility",
      type: "text",
      rows: 3,
      description:
        "Right-to-work wording must match this role exactly. Do not promise visa sponsorship unless it is genuinely offered for this role.",
      validation: (r) => r.required().max(500),
    }),
    defineField({
      name: "applyUrl",
      title: "How to apply (link)",
      type: "url",
      description: "A link to the approved application form or job advert. Leave empty to ask people to email us.",
      validation: (r) => r.uri({ scheme: ["https", "mailto"] }),
    }),
  ],
  orderings: [{ title: "Closing soonest", name: "closing", by: [{ field: "closingDate", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "closingDate" }, prepare: ({ title, subtitle }) => ({ title, subtitle: subtitle ? `Closes ${subtitle}` : "" }) },
});
