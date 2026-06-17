import type { Product } from "@/lib/data";

/**
 * Product fabric image. The source is a remote URL (hotlinked — not
 * self-hosted, per the project owner's request). The image fills a fixed
 * aspect-ratio box so there is no layout shift while it loads.
 */
export function ProductImage({ product }: { product: Product }) {
  return (
    <div className="product-card__image">
      {/* Hotlinked remote image (not self-hosted) — eslint-disable per design choice */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={product.image}
        alt={`${product.title} — available wholesale at Parasnath Textile`}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
