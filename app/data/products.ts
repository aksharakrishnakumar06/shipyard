export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: string;
  image: string; // e.g. "/products/wave-runner.jpg"
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    image: "/products/wave-runner.jpg",
  },
  // ...add your remaining ShipYard products here with their `image` paths
];

export function getProduct(id: string): Product | undefined {
  return products.find((item) => item.id === id);
}