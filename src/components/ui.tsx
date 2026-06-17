import Link from "next/link";
import type { ReactNode } from "react";
import type { Product } from "@/lib/data";
import { ArrowRightIcon } from "@/components/Icons";
import { ProductImage } from "@/components/ProductImage";
import { Reveal } from "@/components/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  center,
  light,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <Reveal className={`section-head${center ? " center" : ""}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 style={light ? { color: "#fff" } : undefined}>{title}</h2>
      {lead ? <p className="lead">{lead}</p> : null}
    </Reveal>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead,
  crumb,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  crumb?: string;
}) {
  return (
    <section className="page-hero">
      <div className="container page-hero__inner">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>{crumb}</span>
        </div>
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <h1>{title}</h1>
        {lead ? <p>{lead}</p> : null}
      </div>
    </section>
  );
}

export function CtaBand({
  title,
  text,
  primaryLabel = "Get a Wholesale Quote",
  primaryHref = "/contact",
  secondaryLabel = "View Fabrics",
  secondaryHref = "/products",
}: {
  title: ReactNode;
  text?: ReactNode;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="section--tight">
      <div className="container">
        <Reveal className="cta-band">
          <div className="cta-band__inner">
            <h2>{title}</h2>
            {text ? <p>{text}</p> : null}
            <div className="hero__cta" style={{ justifyContent: "center" }}>
              <Link href={primaryHref} className="btn btn--gold">
                {primaryLabel}
                <ArrowRightIcon />
              </Link>
              <Link href={secondaryHref} className="btn btn--outline-light">
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProductCard({
  product,
  withAnchor = false,
}: {
  product: Product;
  withAnchor?: boolean;
}) {
  return (
    <article
      className="product-card"
      id={withAnchor ? product.slug : undefined}
    >
      <ProductImage type={product.icon} />
      <h3>{product.title}</h3>
      <p>{product.blurb}</p>
      <div className="product-card__tags">
        {product.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
      <Link href="/contact" className="product-card__cta">
        Enquire / Get Quote
        <ArrowRightIcon />
      </Link>
    </article>
  );
}
