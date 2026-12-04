export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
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
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    tagline: "Grippy off-road shoes for rough terrain.",
    price: 149,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#38a169",
    description:
      "Rugged trail shoes with deep lugs, reinforced toe cap, and water-resistant panels.",
    specs: ["5mm outsole lugs", "Reinforced toe", "Rock plate", "Water-resistant"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    tagline: "A pocket speaker that fills a room.",
    price: 59,
    category: "Audio",
    emoji: "🔊",
    accent: "#dd6b20",
    description:
      "Portable wireless speaker delivering clear 360-degree sound and a rugged strap.",
    specs: ["360° sound", "12h playtime", "Bluetooth 5.3", "IP67 dust/waterproof"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    tagline: "A smartwatch that tracks everything.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#3182ce",
    description:
      "GPS-enabled smartwatch with heart-rate monitoring, workout modes, and bright OLED display.",
    specs: ["Built-in GPS", "7-day battery", "OLED display", "5ATM water rating"],
  },
  {
    id: "focus-band",
    name: "Focus Band",
    tagline: "A minimalist fitness tracker.",
    price: 69,
    category: "Wearables",
    emoji: "📿",
    accent: "#d53f8c",
    description:
      "Featherweight wrist band for sleep tracking, step counts, and gentle vibration alarms.",
    specs: ["18g lightweight", "10-day battery", "Sleep insights", "Swappable bands"],
  },
  {
    id: "power-brick",
    name: "Power Brick",
    tagline: "A fast charger for every device.",
    price: 49,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#319795",
    description:
      "Compact GaN wall charger with dual USB-C ports and foldable prongs for travel.",
    specs: ["65W USB-C PD", "GaN compact build", "Foldable prongs", "Multi-device safe"],
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    tagline: "A tiny action camera for any adventure.",
    price: 119,
    category: "Gadgets",
    emoji: "📷",
    accent: "#e53e3e",
    description:
      "Clip-on 4K action camera with magnetic mount and stabilization for hands-free capture.",
    specs: ["4K video", "Magnetic clip", "Electronic stabilization", "USB-C fast transfer"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}