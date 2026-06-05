import type { Metadata } from "next";
import "./globals.css";
import { entity, SITE_URL } from "@/lib/entity";
import { profilePageSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WebMCP from "@/components/WebMCP";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: entity.headline,
    template: `%s — ${entity.name}`,
  },
  description: entity.elevatorPitch,
  alternates: { canonical: "/" },
  openGraph: {
    title: entity.headline,
    description: entity.elevatorPitch,
    url: SITE_URL,
    type: "profile",
    images: [entity.image],
  },
  // Explicitly welcome AI crawlers — being blocked means being invisible to the model.
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Canonical entity definition — present on every page */}
        <JsonLd data={profilePageSchema()} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main" className="wrap">{children}</main>
        <SiteFooter />
        <WebMCP />
      </body>
    </html>
  );
}
