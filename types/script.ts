export interface Script {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  price: string;
  discountPrice: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercent: number;
  icon: any;
  liveDemo?: string;
  whatsappNumber: string;
  availableQuantity: number;
  totalSold: number;
  offerEnds: string;
  category: string;
  technology: string[];
  features: string[];
  rating: number;
  reviews: number;
  isHot: boolean;
  isFeatured: boolean;
  isNew: boolean;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  deliveryTime: string;
}

export interface FilterOptions {
  category: string;
  technology: string;
  priceRange: [number, number];
  difficulty: string;
  rating: number;
}

export type SortOption =
  | "popular"
  | "price-low"
  | "price-high"
  | "rating"
  | "newest"
  | "discount";
