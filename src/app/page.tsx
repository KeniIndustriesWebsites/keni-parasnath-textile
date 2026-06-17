import Link from "next/link";
import { company, products, stats, whyUs, process } from "@/lib/data";
import { LogoMark } from "@/components/Logo";
import { Reveal } from "@/components/Reveal";
import {
  SectionHeading,
  ProductCard,
  CtaBand,
} from "@/components/ui";
import {
  ArrowRightIcon,
  ShieldIcon,
  TagIcon,
  BoxIcon,
  TruckIcon,
  PhoneIcon,
  CheckIcon,
  SparkleIcon,
} from "@/components/Icons";

const whyIcons = [TagIcon, ShieldIcon, BoxIcon, TruckIcon];

export default function HomePage() {
  return (
    <>
      {/* ---------------- Hero ---------------- */}
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <span className="hero__eyebrow">
              <span className="dot" />
              Fabric Wholesaler &amp; Trader · Delhi
            </span>
            <h1>
              Premium Fabrics at <span className="accent">Honest Wholesale</span>{" "}
              Rates
            </h1>
            <p className="hero__lead">
              {company.name} supplies high-quality cotton, suiting, shirting,
              polyester blends, denim and designer fabrics to manufacturers,
              tailors and retailers across India. Bulk-ready stock, consistent
              quality, and fair pricing — every order.
            </p>
            <div className="hero__cta">
              <Link href="/products" className="btn btn--gold">
                Explore Our Fabrics
                <ArrowRightIcon />
              </Link>
              <Link href="/contact" className="btn btn--outline-light">
                Get Wholesale Pricing
              </Link>
            </div>
          </div>

          <div className="hero__showcase">
            <div className="hero__card">
              <LogoMark className="mark-big" />
              <h3>{company.name}</h3>
              <div className="gold-line" />
              <p>{company.tagline.toUpperCase()}</p>
            </div>
            <div className="hero__chip hero__chip--1">
              <SparkleIcon />
              50+ Fabric Varieties
            </div>
            <div className="hero__chip hero__chip--2">
              <TruckIcon />
              Pan-India Delivery
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Stats ---------------- */}
      <section className="stats">
        <div className="container">
          <div className="stats__grid">
            {stats.map((s) => (
              <Reveal as="div" key={s.label} className="stat">
                <div className="stat__num">{s.num}</div>
                <div className="stat__label">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- About preview ---------------- */}
      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-card">
              <span className="media-card__label">Since the first bolt</span>
              <h3 className="media-card__title">
                A fabric house built on trust, fair rates and consistent quality.
              </h3>
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="Your dependable partner in fabric wholesale"
              lead="From our base in Vishwas Nagar, Shahdara, we have supplied the Delhi garment trade with reliable, mill-direct fabrics. We grow with our clients — many have been with us for years."
            />
            <div className="feature-list">
              {[
                "Direct-from-source wholesale pricing",
                "Quality checked for GSM, shade & weave",
                "Deep stock across 50+ fabric varieties",
                "Trusted by manufacturers & retailers",
              ].map((line) => (
                <div key={line} className="feature" style={{ alignItems: "center" }}>
                  <span className="feature__icon" style={{ width: 40, height: 40 }}>
                    <CheckIcon />
                  </span>
                  <p style={{ color: "var(--navy-800)", fontWeight: 500, margin: 0 }}>
                    {line}
                  </p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "1.8rem" }}>
              <Link href="/about" className="btn btn--navy">
                More About Us
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Products ---------------- */}
      <section className="section bg-cream">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Our Catalogue"
            title="Fabrics for every garment & application"
            lead="A wide, bulk-ready range — from everyday cottons and suiting to heavyweight denim and decorative designer weaves."
          />
          <div className="product-grid">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div className="center" style={{ marginTop: "2.6rem" }}>
            <Link href="/products" className="btn btn--outline">
              View Full Fabric Range
              <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- Why choose us ---------------- */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="The wholesale advantage"
            lead="We make buying fabric in bulk simple, transparent and reliable."
          />
          <div className="product-grid">
            {whyUs.map((f, i) => {
              const Icon = whyIcons[i] ?? TagIcon;
              return (
                <Reveal key={f.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                  <article className="product-card">
                    <div className="product-card__icon">
                      <Icon />
                    </div>
                    <h3>{f.title}</h3>
                    <p>{f.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- Process ---------------- */}
      <section className="section bg-navy">
        <div className="container">
          <SectionHeading
            center
            light
            eyebrow="How It Works"
            title="Ordering wholesale fabric in four steps"
            lead="From your first enquiry to ongoing supply, we keep the process clear and quick."
          />
          <div className="process-grid">
            {process.map((s) => (
              <Reveal as="article" key={s.title} className="step">
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <CtaBand
        title="Ready to source quality fabric at wholesale rates?"
        text="Call us directly or visit our Vishwas Nagar showroom. Share your fabric and quantity — we'll send samples and our best wholesale quote."
        primaryLabel="Get a Wholesale Quote"
        primaryHref="/contact"
        secondaryLabel="Browse Fabrics"
        secondaryHref="/products"
      />

      {/* ---------------- Call strip ---------------- */}
      <section className="section--tight">
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "1.2rem",
              alignItems: "center",
              justifyContent: "center",
              padding: "1.5rem",
              border: "1px solid var(--line)",
              borderRadius: "var(--r-lg)",
              background: "var(--white)",
            }}
          >
            <PhoneIcon style={{ width: 28, height: 28, color: "var(--gold-500)" }} />
            <span style={{ fontWeight: 600, color: "var(--navy-800)" }}>
              Speak to us directly:
            </span>
            {company.phones.map((p) => (
              <a
                key={p.href}
                href={p.href}
                className="btn btn--outline"
                style={{ padding: "0.55rem 1.2rem", fontSize: "0.9rem" }}
              >
                {p.display}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
