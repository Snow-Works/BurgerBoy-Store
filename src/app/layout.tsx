import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { fontDisplay, fontLabel } from "@/lib/fonts";
import { siteUrl } from "@/lib/site";
import SmoothScroll from "@/components/motion/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RestaurantJsonLd from "@/components/seo/RestaurantJsonLd";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const title = `${siteConfig.name} | The Ultimate Burger Club`;

// Everything search engines and social apps (WhatsApp, X, Facebook) read about the site.
export const metadata: Metadata = {
  // The base that turns "/images/og.jpg" into a full web address for social previews.
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteConfig.name}`, // for future pages: "Shop | Burger Boy"
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
    url: "/",
    // Put a picture at public/images/og.jpg (see the note below).
    images: ["/images/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: siteConfig.description,
    images: ["/images/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#12372A",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontLabel.variable}`}>
      <body>
        {/* The first thing a keyboard user reaches when pressing Tab. Hidden until focused. */}
        <a href="#main" className="skip-link">
          Skip to main content
        </a>

        <SmoothScroll>
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>

        <RestaurantJsonLd />
      </body>
    </html>
  );
}