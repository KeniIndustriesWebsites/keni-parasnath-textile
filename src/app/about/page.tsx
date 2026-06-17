import type { Metadata } from "next";
import { company, stats, values, whyUs } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading, CtaBand, PageHero } from "@/components/ui";
import { CheckIcon, TagIcon, ShieldIcon, BoxIcon, TruckIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${company.name} — a fabric wholesaler and trader in Vishwas Nagar, Shahdara, Delhi, supplying quality fabrics at fair wholesale rates.`,
};

const whyIcons = [TagIcon, ShieldIcon, BoxIcon, TruckIcon];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About"
        eyebrow="Our Story"
        title="Built on trust, fair pricing & consistent quality"
        lead={`${company.name} is a fabric wholesaler and trader based in North East Delhi, dedicated to supplying the garment trade with dependable, mill-direct fabrics at honest wholesale rates.`}
      />

      {/* Story */}
      <section className="section">
        <div className="container split">
          <div>
            <SectionHeading
              eyebrow="Who We Are"
              title="A fabric house serving the Delhi garment trade"
            />
            <div className="feature-list">
              <p style={{ marginTop: 0 }}>
                From our location at {company.address.line1}, {company.address.line2},
                we supply a wide range of fabrics — pure and blended cotton,
                suiting, shirting, polyester blends, denim, and fancy designer
                weaves. Our customers include garment manufacturers, tailoring
                units, retailers and resellers.
              </p>
              <p>
                What sets us apart is simple: we treat wholesale as a long-term
                relationship, not a one-time transaction. The same shade, GSM and
                finish — roll after roll, order after order — at rates that stay
                fair and transparent.
              </p>
              <div className="feature" style={{ marginTop: "1rem" }}>
                <span className="feature__icon">
                  <CheckIcon />
                </span>
                <p style={{ color: "var(--navy-800)", fontWeight: 500, margin: 0 }}>
                  GST-registered business · {company.gstin}
                </p>
              </div>
            </div>
          </div>
          <Reveal className="split__media">
            <div className="media-card">
              <span className="media-card__label">Our Promise</span>
              <h3 className="media-card__title">
                Quality fabric, honest rates, and a partnership you can rely on.
              </h3>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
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

      {/* Values */}
      <section className="section bg-navy">
        <div className="container">
          <SectionHeading
            center
            light
            eyebrow="What We Stand For"
            title="The principles behind every bolt"
          />
          <div className="value-grid">
            {values.map((v) => (
              <Reveal as="article" key={v.num} className="value-card">
                <div className="value-card__num">{v.num}</div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="The Advantage"
            title="Why clients keep coming back"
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

      <CtaBand
        title="Let's build a long-term fabric partnership"
        text="Whether you need a single fabric type or a full range, we're ready to supply at wholesale rates."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="See Fabrics"
        secondaryHref="/products"
      />
    </>
  );
}
