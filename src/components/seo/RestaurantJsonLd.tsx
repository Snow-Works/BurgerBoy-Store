import { siteConfig } from "@/data/siteConfig";
import { siteUrl } from "@/lib/site";

// Structured data: facts about the business in a format Google understands.
// IMPORTANT: only include facts that are TRUE. When your real address, phone and
// opening hours exist, add them here. We don't publish the placeholders.
export default function RestaurantJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteUrl,
    servesCuisine: "Burgers",
  };

  return (
    <script
      type="application/ld+json"
      // Replacing "<" is a standard safety step so the text can never close the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}