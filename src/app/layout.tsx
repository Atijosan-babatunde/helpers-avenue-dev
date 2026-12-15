import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Supported Living & Complex Care Norfolk | Helpers Avenue", template: `%s | ${site.name}` },
  description:
    "Specialist supported living, complex care, learning disability and autism support, respite and specialist cleaning in Norwich, Watton and Norfolk. CQC rated Good.",
  applicationName: site.name,
  formatDetection: { telephone: true, email: true, address: true },
  icons: { icon: "/brand/logo.png", apple: "/brand/logo.png" },
};

export const viewport: Viewport = { themeColor: "#5140c4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
