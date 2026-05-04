/**
 * Mi Casa Restaurant — business data
 * Update menuUrl with your full SinglePlatform / online menu link when available.
 */

export const businessInfo = {
  name: "Mi Casa Restaurant",
  type: "Mexican Restaurant",
  cuisine: "Mexican",
  rating: 4.6,
  reviews: 279,
  priceRange: "$10–20 per person",
  priceRangeSchema: "$10–20",
  status: "Open",
  closingTime: "Closes 9 PM",
  address: "148 S Bloomingdale Rd #104, Bloomingdale, IL 60108",
  phone: "(630) 912-2180",
  /** E.164 for tel: and schema */
  phoneE164: "+16309122180",
  menuSource: "places.singleplatform.com",
  /** Replace with your live SinglePlatform menu URL when you have it */
  menuUrl: "https://places.singleplatform.com",
  city: "Bloomingdale",
  state: "IL",
  zip: "60108",
  actions: [
    "Check wait time",
    "Directions",
    "Save",
    "Share",
    "Call",
    "View Menu",
  ] as const,
};

export const hoursRows = [
  { label: "Monday – Sunday", value: "11:00 AM – 9:00 PM" },
] as const;

/** Google Maps search / place — used for directions, embed, wait time entry */
export const mapsQuery =
  "Mi+Casa+Restaurant+148+S+Bloomingdale+Rd+104+Bloomingdale+IL+60108";

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

/** Often the best “check wait / join list” entry point is the Maps listing */
export const waitTimeUrl = mapsSearchUrl;

export const reviewUrl = mapsSearchUrl;

export const seoTitle = "Mi Casa Restaurant | Mexican Food in Bloomingdale, IL";
export const seoDescription =
  "Visit Mi Casa Restaurant in Bloomingdale, IL for Mexican food, tacos, rice, beans, drinks, and local favorites. View menu, call, get directions, and see reviews.";

export const seoKeywords = [
  "Mi Casa Restaurant",
  "Mexican restaurant Bloomingdale IL",
  "tacos Bloomingdale",
  "Mexican food near me",
  "Bloomingdale Mexican food",
  "Mi Casa Bloomingdale",
] as const;

export const aboutCopy = {
  headline: "Your Local Mexican Restaurant in Bloomingdale",
  body:
    "Mi Casa Restaurant brings classic Mexican flavors to Bloomingdale with fresh ingredients, comforting plates, and a welcoming dining experience. Whether customers are stopping in for tacos, rice and beans, refreshing drinks, or a full Mexican dinner plate, the goal is simple: serve flavorful food that feels like home.",
} as const;

export const heroCopy = {
  headline: "Authentic Mexican Flavor in Bloomingdale",
  subheadline:
    "Fresh tacos, classic Mexican plates, flavorful rice and beans, refreshing drinks, and a welcoming local dining experience at Mi Casa Restaurant.",
} as const;

export const contactCopy = {
  headline: "Craving Mexican Food in Bloomingdale?",
  subheadline: "View the menu, call Mi Casa Restaurant, or get directions today.",
} as const;

export function mapsEmbedUrl(): string {
  return `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
}
