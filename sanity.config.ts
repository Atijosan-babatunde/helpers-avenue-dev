"use client";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schemas/post";

/** The blog editor at helpersavenue.co.uk/studio. */
export default defineConfig({
  name: "helpers-avenue",
  title: "Helpers Avenue",
  basePath: "/studio",
  projectId: projectId || "not-set-up",
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool({
      structure: (S) => S.list().title("Website").items([S.documentTypeListItem("post").title("Blog posts")]),
    }),
  ],
  document: { newDocumentOptions: (prev) => prev.filter((t) => t.templateId === "post") },
  apiVersion,
});
