import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/sanity/env";

export { metadata, viewport } from "next-sanity/studio";
export const dynamic = "force-static";

/** The blog editor. The owner signs in here with her Sanity account to write and publish posts. */
export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="grid min-h-dvh place-items-center bg-mint-50 p-6 text-center">
        <div className="max-w-md">
          <h1 className="text-2xl font-bold">The blog editor is not switched on yet</h1>
          <p className="mt-3 text-ink-600">Add NEXT_PUBLIC_SANITY_PROJECT_ID to the website’s settings in Vercel, then redeploy.</p>
        </div>
      </div>
    );
  }
  return <NextStudio config={config} />;
}
