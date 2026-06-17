import type { Metadata } from "next";
import { company, products, process, canonical } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading, CtaBand, PageHero, ProductCard } from "@/components/ui";
import { CheckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Products — Wholesale Fabrics",
  description: `Explore ${company.name}'s wholesale fabric range: cotton, suiting, shirting, polyester blends, denim, twills and fancy designer fabrics — available in bulk.`,
  alternates: { canonical: canonical("/products") },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        crumb="Products"
        eyebrow="Our Fabric Range"
        title="Wholesale fabrics for every garment & application"
        lead="A bulk-ready catalogue spanning everyday cottons to heavyweight denim and decorative designer weaves. All available in wholesale quantities with consistent quality."
      />

      {/* Catalogue */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Full Catalogue"
            title="Browse our wholesale fabric range"
            lead="Each variety is available in bulk quantities. Tap a fabric to enquire — we'll share samples and our best wholesale rate."
          />
          <div className="product-grid">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <ProductCard product={p} withAnchor />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Ordering info */}
      <section className="section bg-cream">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-card">
              <span className="media-card__label">Wholesale Ready</span>
              <h2 className="media-card__title">
                Bulk orders, custom quantities, and dependable stock — all year round.
              </h2>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Ordering With Us"
              title="Simple, transparent bulk buying"
            />
            <div className="feature-list">
              {[
                "Minimum order quantities to suit manufacturers & resellers",
                "Volume-based pricing — the more you buy, the better the rate",
                "Samples available before you commit to a bulk order",
                "Consistent shade, GSM and finish across batches",
                "Reliable dispatch across India",
              ].map((line) => (
                <div key={line} className="feature" style={{ alignItems: "center" }}>
                  <span className="feature__icon">
                    <CheckIcon />
                  </span>
                  <p style={{ color: "var(--navy-800)", fontWeight: 500, margin: 0 }}>
                    {line}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-navy">
        <div className="container">
          <SectionHeading
            center
            light
            eyebrow="How To Order"
            title="From enquiry to dispatch in four steps"
          />
          <div className="process-grid">
            {process.map((s) => (
              <Reveal as="article" key={s.title} className="step">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a specific fabric or quantity?"
        text="Tell us your requirement and we'll share samples and our best wholesale rate."
        primaryLabel="Get a Wholesale Quote"
        primaryHref="/contact"
        secondaryLabel="About Us"
        secondaryHref="/about"
      />
    </>
  );
}
