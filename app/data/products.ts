export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  image: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    image: "/products/wave-runner-optimized.jpg",
    accent: "#6c8cff",
    description: "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "cloud-step",
    name: "Cloud Step",
    tagline: "Comfortable everyday sneakers for every journey.",
    price: 99,
    category: "Sneakers",
    emoji: "👟",
    image: "",
    accent: "#b7a5ff",
    description: "Versatile everyday sneakers designed for comfortable daily movement.",
    specs: ["Soft insole", "Breathable fabric", "Flexible sole", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    image: "/products/pulse-buds-optimized.jpg",
    accent: "#a06cff",
    description: "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancellation", "8-hour battery", "USB-C case", "IPX4 rating"],
  },
  {
    id: "studio-headphones",
    name: "Studio Headphones",
    tagline: "Clear sound for music, work, and entertainment.",
    price: 149,
    category: "Audio",
    emoji: "🎵",
    image: "",
    accent: "#69b6a2",
    description: "Comfortable over-ear headphones designed for an immersive listening experience.",
    specs: ["Over-ear design", "Wireless connection", "Soft ear cushions", "Built-in microphone"],
  },
  {
    id: "pulse-watch",
    name: "Pulse Watch",
    tagline: "A smarter companion for your everyday routine.",
    price: 179,
    category: "Wearables",
    emoji: "⌚",
    image: "",
    accent: "#e6a46c",
    description: "A modern smartwatch concept with useful everyday activity and notification features.",
    specs: ["Touch display", "Activity tracking", "Phone notifications", "Adjustable strap"],
  },
  {
    id: "fit-band",
    name: "Fit Band",
    tagline: "Simple activity tracking in a lightweight design.",
    price: 59,
    category: "Wearables",
    emoji: "📟",
    image: "",
    accent: "#e58ba5",
    description: "A lightweight fitness band concept for tracking everyday movement.",
    specs: ["Lightweight design", "Step tracking", "Sleep tracking", "Adjustable band"],
  },
  {
    id: "smart-desk-lamp",
    name: "Smart Desk Lamp",
    tagline: "Bring focused light to your workspace.",
    price: 69,
    category: "Gadgets",
    emoji: "💡",
    image: "",
    accent: "#d5aa55",
    description: "A modern desk lamp concept with adjustable lighting for your workspace.",
    specs: ["Adjustable brightness", "Flexible neck", "Touch controls", "Compact design"],
  },
  {
    id: "power-bank",
    name: "Power Bank",
    tagline: "Portable power for your everyday devices.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    image: "",
    accent: "#75a6d8",
    description: "A compact portable charger concept for keeping compatible devices powered.",
    specs: ["Compact design", "USB-C connection", "LED indicator", "Portable size"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
