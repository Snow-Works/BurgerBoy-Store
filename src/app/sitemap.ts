import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// Next.js turns this file into /sitemap.xml: a list of the pages that exist.
// When we build the store, product and category pages get added here.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}