import type { Metadata } from "next";
import { company, canonical } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { SectionHeading, PageHero } from "@/components/ui";
import {
  PhoneIcon,
  MailIcon,
  PinIcon,
  ClockIcon,
  ArrowRightIcon,
} from "@/components/Icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${company.name} — fabric wholesaler in Vishwas Nagar, Shahdara, Delhi. Call ${company.phones[0].display} or email ${company.email}.`,
  alternates: { canonical: canonical("/contact") },
};

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${company.mapsQuery}&output=embed`;

  return (
    <>
      <PageHero
        crumb="Contact"
        eyebrow="Get In Touch"
        title="Let's talk fabric & wholesale rates"
        lead={`Reach out by phone, email or visit us in person. We're happy to share samples and our best wholesale pricing for your requirement.`}
      />

      {/* Contact cards */}
      <section className="section">
        <div className="container">
          <SectionHeading
            center
            eyebrow="Reach Us Directly"
            title="Call, email or visit our showroom"
            lead="Pick whichever is easiest — we respond quickly and are always happy to send fabric samples."
          />

          <div className="contact-grid">
            <Reveal>
              <div className="contact-card">
                <div className="contact-card__icon">
                  <PhoneIcon />
                </div>
                <h3>Call Us</h3>
                <div className="multi">
                  {company.phones.map((p) => (
                    <a key={p.href} href={p.href}>
                      {p.display}
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div className="contact-card">
                <div className="contact-card__icon">
                  <MailIcon />
                </div>
                <h3>Email Us</h3>
                <a href={company.emailHref}>{company.email}</a>
              </div>
            </Reveal>

            <Reveal delay={3}>
              <div className="contact-card">
                <div className="contact-card__icon">
                  <ClockIcon />
                </div>
                <h3>Business Hours</h3>
                <p>{company.hours}</p>
                <p style={{ fontSize: "0.85rem", marginTop: "0.3rem" }}>
                  Closed on Sundays &amp; public holidays
                </p>
              </div>
            </Reveal>
          </div>

          {/* Details + Map */}
          <div className="split" style={{ alignItems: "stretch" }}>
            <div>
              <SectionHeading
                eyebrow="Visit Our Showroom"
                title="Find us in Vishwas Nagar, Shahdara"
                lead="Drop by our showroom to see and feel the fabrics in person — and discuss your wholesale requirements directly."
              />
              <div style={{ marginTop: "0.5rem" }}>
                <div className="contact-detail-row">
                  <span className="ico">
                    <PinIcon />
                  </span>
                  <div>
                    <h4>Registered Office</h4>
                    <p>{company.address.full}</p>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <span className="ico">
                    <PinIcon />
                  </span>
                  <div>
                    <h4>Manufacturing Unit</h4>
                    <p>{company.manufacturingAddress.full}</p>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <span className="ico">
                    <PhoneIcon />
                  </span>
                  <div>
                    <h4>Phone</h4>
                    <div className="multi" style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                      {company.phones.map((p) => (
                        <a key={p.href} href={p.href}>
                          {p.display}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <span className="ico">
                    <MailIcon />
                  </span>
                  <div>
                    <h4>Email</h4>
                    <a href={company.emailHref}>{company.email}</a>
                  </div>
                </div>

                <div className="contact-detail-row">
                  <span className="ico">
                    <ClockIcon />
                  </span>
                  <div>
                    <h4>Hours</h4>
                    <p>{company.hours}</p>
                  </div>
                </div>

                <div style={{ marginTop: "1.6rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
                  <a href={company.phones[0].href} className="btn btn--gold">
                    <PhoneIcon />
                    Call Now
                  </a>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${company.mapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                  >
                    Get Directions
                    <ArrowRightIcon />
                  </a>
                </div>
              </div>
            </div>

            <Reveal delay={2} className="split__media contact-map">
              <div className="map-wrap">
                <iframe
                  src={mapSrc}
                  title={`Map showing ${company.name} location`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reassurance band (no form) */}
      <section className="section--tight bg-navy">
        <div className="container center">
          <Reveal>
            <span className="eyebrow">Why Source From Us</span>
            <h2 style={{ color: "#fff", marginBottom: "0.6rem" }}>
              Trusted fabric wholesaler · Bulk orders welcome
            </h2>
            <p style={{ color: "rgba(248,245,238,0.8)" }}>
              Honest wholesale pricing, quality-checked stock, and reliable
              pan-India delivery — for manufacturers, tailors and retailers.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
