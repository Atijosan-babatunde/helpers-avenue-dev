"use client";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemas/post";

/** The website editor at helpersavenue.co.uk/studio: Insights & Resources posts and job vacancies. */
export default defineConfig({
  name: "helpers-avenue",
  title: "Helpers Avenue",
  basePath: "/studio",
  projectId: projectId || "not-set-up",
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) => S.list().title("Website").items([S.documentTypeListItem("post").title("Insights & Resources posts"), S.documentTypeListItem("vacancy").title("Vacancies")]),
    }),
  ],
  document: { newDocumentOptions: (prev) => prev.filter((t) => t.templateId === "post" || t.templateId === "vacancy") },
  apiVersion,
});
