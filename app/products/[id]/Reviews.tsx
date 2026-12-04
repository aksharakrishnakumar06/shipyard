// app/products/[id]/Reviews.tsx
"use client";

export default function Reviews({ productId }: { productId: string }) {
  return (
    <section aria-label="Customer reviews">
      <h2>Customer Reviews</h2>
      <p>Verified feedback for product {productId}.</p>
    </section>
  );
}