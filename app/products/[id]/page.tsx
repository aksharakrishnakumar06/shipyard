import dynamic from "next/dynamic";
import type { Metadata } from "next";
import Image from "next/image";
import { getProduct } from "../../data/products";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p>Loading reviews…</p>,
});

type PageProps = {
  params: Promise<{ id: string }> | { id: string };
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product not found | ShipYard",
      description: "The requested product could not be found in ShipYard.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return <p>Product not found.</p>;
  }

  return (
    <main>
      <Image
        src={product.image}
        alt={product.name}
        width={460}
        height={345}
      />
      <h1>{product.name}</h1>
      <p>{product.tagline}</p>
      <p>${product.price}</p>
      <Reviews productId={product.id} />
    </main>
  );
}