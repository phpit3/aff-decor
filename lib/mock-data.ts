/**
 * Shared mock data and types for feed posts
 * Used by FeedsPage and FeedDetailPage
 */

export interface ProductTag {
  id: string;
  x: number;
  y: number;
  product_name: string;
  price?: number;
  currency?: string;
  description?: string;
  product_url?: string;
}

export interface Post {
  id: string;
  title?: string;
  description?: string;
  image_url: string;
  author_name?: string;
  category?: string;
  likes?: number;
  views?: number;
  tags?: ProductTag[];
}

export const MOCK_POSTS: Post[] = [
  {
    id: "1",
    title: "Minimalist Living Room",
    description:
      "A calm and serene space with neutral tones and natural materials Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.",
    image_url:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800",
    author_name: "Sarah Chen",
    category: "home_decor",
    likes: 234,
    views: 1250,
    tags: [
      {
        id: "t1",
        x: 30,
        y: 40,
        product_name: "Linen Sofa",
        price: 1299,
        currency: "USD",
        description: "Premium Italian linen, down-filled cushions",
        product_url: "#",
      },
      {
        id: "t2",
        x: 65,
        y: 25,
        product_name: "Pendant Light",
        price: 189,
        currency: "USD",
        description: "Handwoven rattan shade",
        product_url: "#",
      },
      {
        id: "t3",
        x: 50,
        y: 15,
        product_name: "Wow Light",
        price: 189,
        currency: "USD",
        description: "Wow rattan shade",
        product_url: "#",
      },
    ],
  },
  {
    id: "2",
    title: "Scandinavian Bedroom",
    description: "Clean lines and cozy textures for restful sleep",
    image_url:
      "https://images.unsplash.com/photo-1556912167-f556f1f39fdf?w=800",
    author_name: "Erik Larsson",
    category: "furniture",
    likes: 187,
    views: 890,
    tags: [
      {
        id: "t3",
        x: 50,
        y: 60,
        product_name: "Platform Bed",
        price: 899,
        currency: "USD",
        description: "Solid oak frame with storage",
        product_url: "#",
      },
    ],
  },
  {
    id: "3",
    title: "Urban Jungle Corner",
    description: "Bringing nature indoors with lush greenery",
    image_url:
      "https://images.unsplash.com/photo-1545241047-6083a3684587?w=800&q=80",
    author_name: "Maya Green",
    category: "lifestyle",
    likes: 412,
    views: 2100,
    tags: [
      {
        id: "t4",
        x: 25,
        y: 50,
        product_name: "Monstera Plant",
        price: 45,
        currency: "USD",
        description: "Healthy indoor plant, 2ft tall",
        product_url: "#",
      },
      {
        id: "t5",
        x: 70,
        y: 70,
        product_name: "Terracotta Pot",
        price: 32,
        currency: "USD",
        description: "Hand-painted ceramic",
        product_url: "#",
      },
    ],
  },
  {
    id: "4",
    title: "Modern Kitchen Setup",
    description: "Functional design meets aesthetic appeal",
    image_url:
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800",
    author_name: "James Cook",
    category: "home_decor",
    likes: 156,
    views: 780,
    tags: [
      {
        id: "t6",
        x: 40,
        y: 35,
        product_name: "Brass Faucet",
        price: 349,
        currency: "USD",
        description: "Brushed brass finish",
        product_url: "#",
      },
    ],
  },
  {
    id: "5",
    title: "Cozy Reading Nook",
    description: "The perfect spot for weekend reading sessions",
    image_url:
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800",
    author_name: "Emma Watson",
    category: "furniture",
    likes: 298,
    views: 1540,
    tags: [
      {
        id: "t7",
        x: 35,
        y: 55,
        product_name: "Reading Chair",
        price: 599,
        currency: "USD",
        description: "Velvet upholstery, swivel base",
        product_url: "#",
      },
      {
        id: "t8",
        x: 80,
        y: 30,
        product_name: "Floor Lamp",
        price: 129,
        currency: "USD",
        description: "Adjustable brass arm",
        product_url: "#",
      },
    ],
  },
  {
    id: "6",
    title: "Outdoor Patio Design",
    description: "Creating an outdoor oasis for relaxation",
    image_url:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    author_name: "David Kim",
    category: "outdoor",
    likes: 223,
    views: 1120,
    tags: [
      {
        id: "t9",
        x: 45,
        y: 45,
        product_name: "Teak Lounge Set",
        price: 1899,
        currency: "USD",
        description: "Weather-resistant teak wood",
        product_url: "#",
      },
    ],
  },
];

/**
 * Get a post by ID
 */
export function getPostById(id: string): Post | undefined {
  return MOCK_POSTS.find((post) => post.id === id);
}

/**
 * Currency symbol mapping
 */
export const currencySymbols: Record<string, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  VND: "₫",
  JPY: "¥",
  CAD: "C$",
  AUD: "A$",
};

/**
 * Get currency symbol from currency code
 */
export function getCurrencySymbol(currency?: string): string {
  return currency ? currencySymbols[currency] || "$" : "$";
}
