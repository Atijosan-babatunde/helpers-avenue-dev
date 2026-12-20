import { defineArrayMember, defineField, defineType } from "sanity";
import { vacancy } from "./vacancy";

const altField = defineField({
  name: "alt",
  title: "Picture description",
  description: "Describe the picture in a sentence, for people who use screen readers. For example: “A support worker and a young man planting tomatoes in the garden.”",
  type: "string",
  validation: (r) => r.required().error("Please describe the picture."),
});

export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required().max(110) }),
    defineField({
      name: "slug",
      title: "Web address",
      description: "Press “Generate” to make it from the title. This is the end of the post’s link, for example helpersavenue.co.uk/blog/your-title.",
      type: "slug",
      options: { source: "title", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short summary",
      description: "One or two sentences. Shown on the blog page and in Google results.",
      type: "text",
      rows: 3,
      validation: (r) => r.required().max(220),
    }),
    defineField({
      name: "mainImage",
      title: "Main picture",
      type: "image",
      options: { hotspot: true },
      fields: [altField],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: ["News", "Guides", "Stories", "Careers"], layout: "radio", direction: "horizontal" },
      initialValue: "News",
    }),
    defineField({ name: "author", title: "Written by", type: "string", initialValue: "Helpers Avenue" }),
    defineField({ name: "publishedAt", title: "Date", type: "datetime", initialValue: () => new Date().toISOString(), validation: (r) => r.required() }),
    defineField({
      name: "body",
      title: "Post",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Small heading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
        }),
        defineArrayMember({ type: "image", options: { hotspot: true }, fields: [altField, defineField({ name: "caption", title: "Caption (optional)", type: "string" })] }),
      ],
      validation: (r) => r.required(),
    }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "category", media: "mainImage" } },
});

export const schemaTypes = [post, vacancy];
