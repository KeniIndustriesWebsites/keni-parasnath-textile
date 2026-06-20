import Link from "next/link";
import { company, nav, products } from "@/lib/data";
import { LogoMark } from "@/components/Logo";
import { Year } from "@/components/Year";
import { MailIcon, PhoneIcon, PinIcon, ClockIcon } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="brand">
              <LogoMark className="brand__mark" />
              <span className="brand__text">
                <span className="brand__name" style={{ color: "#fff" }}>
                  Parasnath<span style={{ color: "#c9a227" }}> Textile</span>
                </span>
                <span className="brand__tag">Fabric Manufacturing & Wholesale</span>
              </span>
            </span>
            <p>
              {company.tagline}. A trusted manufacturer and wholesaler of premium
              fabrics, supplying tailors, retailers and bulk buyers across
              India.
            </p>
          </div>

          <div>
            <h4>Company</h4>
            <div className="footer__links">
              {nav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4>Fabrics</h4>
            <div className="footer__links">
              {products.slice(0, 5).map((p) => (
                <Link key={p.slug} href={`/products#${p.slug}`}>
                  {p.title}
                </Link>
              ))}
              <Link href="/products">View all &rarr;</Link>
            </div>
          </div>

          <div>
            <h4>Get in Touch</h4>
            <div className="footer__contact">
              <a href={company.emailHref}>
                <MailIcon />
                {company.email}
              </a>
              {company.phones.map((p) => (
                <a key={p.href} href={p.href}>
                  <PhoneIcon />
                  {p.display}
                </a>
              ))}
              <span style={{ display: "inline-flex", alignItems: "flex-start", gap: "0.6rem" }}>
                <PinIcon style={{ width: 17, height: 17, color: "#d4af37", flexShrink: 0, marginTop: 3 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                  <span style={{ fontSize: "0.85em", color: "#d4af37", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Registered Office</span>
                  {company.address.full}
                </div>
              </span>
              <span style={{ display: "inline-flex", alignItems: "flex-start", gap: "0.6rem" }}>
                <PinIcon style={{ width: 17, height: 17, color: "#d4af37", flexShrink: 0, marginTop: 3 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                  <span style={{ fontSize: "0.85em", color: "#d4af37", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Manufacturing Unit</span>
                  {company.manufacturingAddress.full}
                </div>
              </span>
              <span style={{ display: "inline-flex", alignItems: "flex-start", gap: "0.6rem", marginTop: "0.5rem" }}>
                <ClockIcon style={{ width: 17, height: 17, color: "#d4af37", flexShrink: 0, marginTop: 3 }} />
                {company.hours}
              </span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © <Year /> {company.name}. All rights reserved.
          </span>
          <span>Registered Office: {company.address.full}</span>
        </div>
      </div>
    </footer>
  );
}
