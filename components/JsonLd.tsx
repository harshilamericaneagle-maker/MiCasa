import { businessInfo, hoursRows, mapsSearchUrl } from "@/data/business";

export function JsonLd() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: businessInfo.name,
    servesCuisine: businessInfo.cuisine,
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=1200&q=80&auto=format&fit=crop",
    url: mapsSearchUrl,
    telephone: businessInfo.phone,
    priceRange: businessInfo.priceRangeSchema,
    address: {
      "@type": "PostalAddress",
      streetAddress: "148 S Bloomingdale Rd #104",
      addressLocality: businessInfo.city,
      addressRegion: businessInfo.state,
      postalCode: businessInfo.zip,
      addressCountry: "US",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(businessInfo.rating),
      reviewCount: String(businessInfo.reviews),
    },
    openingHoursSpecification: hoursRows.map((h) => ({
      "@type": "OpeningHoursSpecification",
      description: `${h.label}: ${h.value}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
