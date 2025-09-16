import type { LucideIcon } from "lucide-react";
import { Code, Database, Smartphone } from "lucide-react";

export interface Script {
  id: string;
  title: string;
  description: string;
  price: string; // Original price
  discountPrice: string; // Discounted price
  availableQuantity: number; // Maximum quantity user can select
  image: string;
  liveDemo?: string;
  whatsappNumber: string;
  icon: LucideIcon;
  offerEnds: string; // Offer end date
}

export const scriptsData: Script[] = [
  {
    id: "1",
    title: "Laravel E-commerce Script",
    description:
      "Fully functional e-commerce script with cart, payment integration, product management, and admin panel.",
    price: "৳120",
    discountPrice: "৳99",
    availableQuantity: 5,
    image:
      "https://i.ibb.co.com/FqVdrVGF/M6532fde3e6646284d70f6f1e987d2e431724331149466.png",
    liveDemo: "https://demo-ecommerce.example.com",
    whatsappNumber:
      "https://wa.me/8801827460000?text=I%20want%20Laravel%20E-commerce%20Script",
    icon: Code,
    offerEnds: "2025-09-01",
  },
  {
    id: "2",
    title: "Laravel Matrimony Script",
    description:
      "Complete matrimony website script with premium packages, advanced search filters, messaging system, and user verification.",
    price: "৳180",
    discountPrice: "৳149",
    availableQuantity: 3,
    image:
      "https://i.ibb.co.com/FqVdrVGF/M6532fde3e6646284d70f6f1e987d2e431724331149466.png",
    liveDemo: "https://demo-matrimony.example.com",
    whatsappNumber:
      "https://wa.me/8801827460000?text=I%20want%20Laravel%20Matrimony%20Script",
    icon: Database,
    offerEnds: "2025-09-03",
  },
  {
    id: "3",
    title: "Laravel Blog Script",
    description:
      "SEO-friendly blog CMS script with multiple authors, comments, categories, and easy content management.",
    price: "৳60",
    discountPrice: "৳49",
    availableQuantity: 10,
    image:
      "https://i.ibb.co.com/FqVdrVGF/M6532fde3e6646284d70f6f1e987d2e431724331149466.png",
    liveDemo: "https://demo-blog.example.com",
    whatsappNumber:
      "https://wa.me/8801827460000?text=I%20want%20Laravel%20Blog%20Script",
    icon: Smartphone,
    offerEnds: "2025-09-05",
  },
];
