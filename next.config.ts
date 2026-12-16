import type { NextConfig } from "next";

const isPreview = process.env.PREVIEW_EXPORT === "1";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const nextConfig: NextConfig = {
  // Keep the same URLs as the current site (/about/, /contact/ …) so no links or rankings break.
  trailingSlash: true,
  poweredByHeader: false,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Pictures added to blog posts in the editor are served from Sanity.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
    unoptimized: isPreview,
  },
  ...(isPreview
    ? { output: "export" as const }
    : {
        // The cleaning service was withdrawn: send old links and search results to the home page.
        async redirects() {
          return [{ source: "/specialist-cleaning", destination: "/", permanent: true }];
        },
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
};

export default nextConfig;
