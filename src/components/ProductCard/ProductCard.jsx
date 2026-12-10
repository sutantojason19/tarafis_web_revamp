import BaseCard from "../BaseCard/BaseCard";

export function ProductCard({ product, badge }) {
  return (
    <BaseCard
      imageSrc={product.image}
      title={product.title}
      description={product.description}
      href={`/products/${product.slug}`}
      badge={badge ?? product.type}
      ctaLabel="See details"
    />
  );
}

