"use client";

import { useState } from "react";
import ProductCard from "./components/ProductCard";
import { products, type Product } from "./data/products";

const categories: Array<"All" | Product["category"]> = [
  "All",
  "Sneakers",
  "Audio",
  "Wearables",
  "Gadgets",
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | Product["category"]
  >("All");

  const visibleProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <main className="container">
      <header className="hero">
        <h1 className="hero-title">ShipYard</h1>
        <p className="hero-sub">Gear for people who build, run, and explore.</p>
      </header>

      <section>
        <div className="section-head">
          <h2 className="section-title">
            {selectedCategory === "All" ? "All products" : selectedCategory}
          </h2>
          <span className="section-count">{visibleProducts.length} items</span>
        </div>

        <div className="filters" role="group" aria-label="Filter by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={
                selectedCategory === category
                  ? "filter-btn filter-btn-active"
                  : "filter-btn"
              }
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
