/** Sanity (the blog editor) settings. Set these in Vercel → Settings → Environment Variables. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2025-01-01";

/** False until a Sanity project ID has been added, so the site still builds and shows "no posts yet". */
export const isSanityConfigured = /^[a-z0-9-]+$/.test(projectId);
