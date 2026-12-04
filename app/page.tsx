// app/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ShipYard: Gear for builders, runners, and explorers",
  description:
    "Browse sneakers, audio, wearables, and gadgets in the ShipYard catalog.",
};

export default function HomePage() {
  return (
    <main>
      <h1>Build. Run. Explore.</h1>
    </main>
  );
}