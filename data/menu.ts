/**
 * SAMPLE MENU — Replace with official Mi Casa menu PDF / POS export when available.
 * Items are representative “Popular Style” plates for layout demo only.
 */

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  /** Visual badge on card */
  categoryBadge: string;
  /** Sample disclaimer */
  isSample: boolean;
};

export type MenuCategory = {
  id: string;
  category: string;
  items: MenuItem[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "tacos",
    category: "Tacos",
    items: [
      {
        id: "t1",
        name: "Steak Tacos (Sample Style)",
        description: "Grilled steak, onion, cilantro, and lime on warm corn tortillas.",
        price: "$10.99",
        image:
          "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Tacos",
        isSample: true,
      },
      {
        id: "t2",
        name: "Chicken Tacos (Sample Style)",
        description: "Seasoned chicken, fresh salsa, and a squeeze of lime.",
        price: "$9.99",
        image:
          "https://images.unsplash.com/photo-1613514785940-dcf0cc97a4dd?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Tacos",
        isSample: true,
      },
      {
        id: "t3",
        name: "Al Pastor Tacos (Sample Style)",
        description: "Marinated pork, pineapple notes, onion, and cilantro.",
        price: "$10.49",
        image:
          "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Tacos",
        isSample: true,
      },
      {
        id: "t4",
        name: "Carnitas Tacos (Sample Style)",
        description: "Slow-cooked pork with bright salsa and fresh lime.",
        price: "$10.49",
        image:
          "https://images.unsplash.com/photo-1599974579688-8dbdb83525e3?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Tacos",
        isSample: true,
      },
      {
        id: "t5",
        name: "Veggie Tacos (Sample Style)",
        description: "Grilled peppers, beans, avocado, and house salsa.",
        price: "$9.49",
        image:
          "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Tacos",
        isSample: true,
      },
    ],
  },
  {
    id: "burritos",
    category: "Burritos",
    items: [
      {
        id: "b1",
        name: "Steak Burrito (Sample Style)",
        description: "Steak, rice, beans, cheese, and burrito fixings, wrapped fresh.",
        price: "$12.99",
        image:
          "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Burritos",
        isSample: true,
      },
      {
        id: "b2",
        name: "Chicken Burrito (Sample Style)",
        description: "Seasoned chicken with rice, beans, cheese, and salsa.",
        price: "$11.99",
        image:
          "https://images.unsplash.com/photo-1599974579688-8dbdb83525e3?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Burritos",
        isSample: true,
      },
      {
        id: "b3",
        name: "Bean & Cheese Burrito (Sample Style)",
        description: "Comfort‑classic beans and melted cheese, grilled to perfection.",
        price: "$8.99",
        image:
          "https://images.unsplash.com/photo-1579871494447-7eee814823b7?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Burritos",
        isSample: true,
      },
      {
        id: "b4",
        name: "Super Burrito (Sample Style)",
        description: "Loaded with steak or chicken, peppers, rice, beans, and salsa.",
        price: "$14.99",
        image:
          "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Burritos",
        isSample: true,
      },
    ],
  },
  {
    id: "enchiladas",
    category: "Enchiladas",
    items: [
      {
        id: "e1",
        name: "Cheese Enchiladas (Sample Style)",
        description: "Rolled tortillas, melted cheese, and mild red sauce.",
        price: "$11.99",
        image:
          "https://images.unsplash.com/photo-1598233426681-2b36a3b5d8b4?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Enchiladas",
        isSample: true,
      },
      {
        id: "e2",
        name: "Chicken Enchiladas (Sample Style)",
        description: "Shredded chicken, sauce, and a side of rice and beans.",
        price: "$12.99",
        image:
          "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Enchiladas",
        isSample: true,
      },
    ],
  },
  {
    id: "fajitas",
    category: "Fajitas",
    items: [
      {
        id: "f1",
        name: "Steak Fajitas (Sample Style)",
        description: "Sizzling steak strips with peppers, onions, and warm tortillas.",
        price: "$16.99",
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Fajitas",
        isSample: true,
      },
      {
        id: "f2",
        name: "Chicken Fajitas (Sample Style)",
        description: "Seasoned chicken fajitas with classic accompaniments.",
        price: "$15.99",
        image:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Fajitas",
        isSample: true,
      },
    ],
  },
  {
    id: "plates",
    category: "Mexican Plates",
    items: [
      {
        id: "p1",
        name: "Taco Dinner Plate (Sample Style)",
        description: "Tacos served with rice, beans, and fresh toppings.",
        price: "$13.99",
        image:
          "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Plates",
        isSample: true,
      },
      {
        id: "p2",
        name: "Enchilada Dinner (Sample Style)",
        description: "Enchiladas paired with rice, beans, and sauce.",
        price: "$14.99",
        image:
          "https://images.unsplash.com/photo-1598233426681-2b36a3b5d8b4?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Plates",
        isSample: true,
      },
      {
        id: "p3",
        name: "Carne Asada Plate (Sample Style)",
        description: "Grilled steak with rice, beans, and fresh garnishes.",
        price: "$17.99",
        image:
          "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Plates",
        isSample: true,
      },
      {
        id: "p4",
        name: "Rice & Beans Plate (Sample Style)",
        description: "Comfort‑forward rice and beans with warm tortillas.",
        price: "$9.99",
        image:
          "https://images.unsplash.com/photo-1585937421612-70a008356f36?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Plates",
        isSample: true,
      },
    ],
  },
  {
    id: "appetizers",
    category: "Appetizers",
    items: [
      {
        id: "a1",
        name: "Chips & Salsa (Sample Style)",
        description: "Crispy chips with fresh house salsa.",
        price: "$4.99",
        image:
          "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Appetizers",
        isSample: true,
      },
      {
        id: "a2",
        name: "Guacamole (Sample Style)",
        description: "Creamy avocado dip with lime and cilantro.",
        price: "$7.99",
        image:
          "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Appetizers",
        isSample: true,
      },
      {
        id: "a3",
        name: "Quesadilla (Sample Style)",
        description: "Melted cheese in a golden tortilla; add protein if you like.",
        price: "$8.99",
        image:
          "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Appetizers",
        isSample: true,
      },
      {
        id: "a4",
        name: "Nachos (Sample Style)",
        description: "House nachos with cheese, jalapeños, and salsa.",
        price: "$9.99",
        image:
          "https://images.unsplash.com/photo-1513457566479-206fa77ce867?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Appetizers",
        isSample: true,
      },
    ],
  },
  {
    id: "drinks",
    category: "Drinks",
    items: [
      {
        id: "d1",
        name: "Horchata (Sample Style)",
        description: "Cinnamon‑rice refreshment, chilled and creamy.",
        price: "$3.99",
        image:
          "https://images.unsplash.com/photo-1546173159-315724c316db?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Drinks",
        isSample: true,
      },
      {
        id: "d2",
        name: "Jamaica (Sample Style)",
        description: "Tart hibiscus agua fresca.",
        price: "$3.49",
        image:
          "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Drinks",
        isSample: true,
      },
      {
        id: "d3",
        name: "Mexican Soda (Sample Style)",
        description: "Classic bottled soda selection.",
        price: "$3.49",
        image:
          "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Drinks",
        isSample: true,
      },
      {
        id: "d4",
        name: "Fresh Fruit Drink (Sample Style)",
        description: "Bright fruit agua fresca — ask what’s fresh today.",
        price: "$3.99",
        image:
          "https://images.unsplash.com/photo-1622597467826-863512b34849?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Drinks",
        isSample: true,
      },
    ],
  },
  {
    id: "desserts",
    category: "Desserts",
    items: [
      {
        id: "ds1",
        name: "Churros (Sample Style)",
        description: "Crispy, cinnamon‑sugar churros with dipping sauce.",
        price: "$5.99",
        image:
          "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Desserts",
        isSample: true,
      },
      {
        id: "ds2",
        name: "Flan (Sample Style)",
        description: "Silky caramel custard dessert.",
        price: "$5.49",
        image:
          "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Desserts",
        isSample: true,
      },
      {
        id: "ds3",
        name: "Tres Leches Cake (Sample Style)",
        description: "Moist cake soaked in three milks, sweet and light.",
        price: "$6.49",
        image:
          "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Desserts",
        isSample: true,
      },
    ],
  },
  {
    id: "specials",
    category: "Specials",
    items: [
      {
        id: "s1",
        name: "House Combo Special (Sample Style)",
        description: "Chef’s choice combo — great for trying a little of everything.",
        price: "$15.99",
        image:
          "https://images.unsplash.com/photo-1534952452000-923013c6d8d6?w=800&q=80&auto=format&fit=crop",
        categoryBadge: "Specials",
        isSample: true,
      },
    ],
  },
];

export type FeaturedFavorite = MenuItem & {
  badge: "Customer Favorite" | "Fresh Flavor" | "Local Favorite" | "Must Try" | "Great Value";
};

export const featuredFavorites: FeaturedFavorite[] = [
  {
    id: "ff1",
    name: "Tacos with Rice & Beans (Sample Style)",
    description: "Classic combo plate with vibrant toppings and sides.",
    price: "$13.99",
    image:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=1200&q=80&auto=format&fit=crop",
    categoryBadge: "Favorites",
    isSample: true,
    badge: "Customer Favorite",
  },
  {
    id: "ff2",
    name: "Burrito Plate (Sample Style)",
    description: "Hearty burrito cut and plated with rice and beans.",
    price: "$12.99",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=1200&q=80&auto=format&fit=crop",
    categoryBadge: "Favorites",
    isSample: true,
    badge: "Great Value",
  },
  {
    id: "ff3",
    name: "Enchiladas (Sample Style)",
    description: "Comfort‑food enchiladas with house sauce and sides.",
    price: "$14.99",
    image:
      "https://images.unsplash.com/photo-1598233426681-2b36a3b5d8b4?w=1200&q=80&auto=format&fit=crop",
    categoryBadge: "Favorites",
    isSample: true,
    badge: "Fresh Flavor",
  },
  {
    id: "ff4",
    name: "Chips & Salsa (Sample Style)",
    description: "The starter everyone shares — crisp chips, bright salsa.",
    price: "$4.99",
    image:
      "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=1200&q=80&auto=format&fit=crop",
    categoryBadge: "Favorites",
    isSample: true,
    badge: "Local Favorite",
  },
  {
    id: "ff5",
    name: "Refreshing Mexican Drink (Sample Style)",
    description: "Agua fresca / Mexican soda — perfect with spicy flavors.",
    price: "$3.99",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1200&q=80&auto=format&fit=crop",
    categoryBadge: "Favorites",
    isSample: true,
    badge: "Must Try",
  },
];

export type ReviewCard = {
  quote: string;
  rating: number;
  attribution: string;
};

export const reviewSummaries: ReviewCard[] = [
  {
    quote: "Great local Mexican food with generous portions.",
    rating: 5,
    attribution: "Local diner",
  },
  {
    quote: "Tacos, rice, and beans were flavorful and fresh.",
    rating: 5,
    attribution: "Nearby visitor",
  },
  {
    quote: "Friendly service and a comfortable place to eat.",
    rating: 5,
    attribution: "Guest review",
  },
  {
    quote: "Good value for the price.",
    rating: 5,
    attribution: "Community guest",
  },
];

export type GalleryCategory =
  | "Food"
  | "Drinks"
  | "Interior"
  | "Exterior"
  | "Customer Favorites";

export type GalleryImage = {
  src: string;
  alt: string;
  category: GalleryCategory;
  aspect: "tall" | "wide" | "square";
};

export const galleryImages: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=900&q=80&auto=format&fit=crop",
    alt: "Taco plate with rice and beans",
    category: "Food",
    aspect: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=900&q=80&auto=format&fit=crop",
    alt: "Refreshing Mexican drink",
    category: "Drinks",
    aspect: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1615876234886-fd9a39fda97f?w=900&q=80&auto=format&fit=crop",
    alt: "Chips and salsa",
    category: "Food",
    aspect: "square",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80&auto=format&fit=crop",
    alt: "Restaurant interior atmosphere",
    category: "Interior",
    aspect: "tall",
  },
  {
    src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=900&q=80&auto=format&fit=crop",
    alt: "Restaurant exterior placeholder",
    category: "Exterior",
    aspect: "wide",
  },
  {
    src: "https://images.unsplash.com/photo-1585937421612-70a008356f36?w=900&q=80&auto=format&fit=crop",
    alt: "Rice and beans plate",
    category: "Customer Favorites",
    aspect: "square",
  },
];
