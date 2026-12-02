import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Next.js turns this file into /robots.txt: it tells search engines what they may visit.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}