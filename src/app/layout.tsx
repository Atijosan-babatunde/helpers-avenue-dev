import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/fraunces/full-italic.css";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Helpers Avenue | Specialist Supported Living & Complex Care in Norfolk", template: `%s | ${site.name}` },
  description:
    "Personalised supported living and complex care for adults with learning disabilities, autism, mental health conditions and complex needs in Norwich, Watton and Norfolk.",
  applicationName: site.name,
  formatDetection: { telephone: true, email: true, address: true },
  icons: { icon: "/brand/icon.png", apple: "/brand/apple-icon.png" },
};

export const viewport: Viewport = { themeColor: "#5140c4", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
