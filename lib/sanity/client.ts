import { createClient } from "next-sanity";

const projectId = process.env.SANITY_PROJECT_ID || process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.SANITY_DATASET || process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.SANITY_API_VERSION || "2025-01-01";

/** False when no real project is configured: the site then renders built-in defaults. */
export const isSanityConfigured = Boolean(projectId && projectId !== "your-project-id");

export const client = createClient({
  projectId: isSanityConfigured ? projectId : "placeholder",
  dataset,
  apiVersion,
  useCdn: true,
});

/** How often (seconds) cached CMS content is refreshed. */
export const CMS_REVALIDATE_SECONDS = 300;
