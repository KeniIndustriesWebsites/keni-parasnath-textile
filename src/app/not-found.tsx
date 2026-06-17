import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="hero" style={{ padding: "clamp(5rem, 12vw, 9rem) 0" }}>
      <div className="container center">
        <span className="hero__eyebrow" style={{ justifyContent: "center" }}>
          <span className="dot" />
          Error 404
        </span>
        <h1 style={{ fontSize: "clamp(3rem, 10vw, 6rem)", marginBottom: "1rem" }}>
          Page not found
        </h1>
        <p
          className="hero__lead"
          style={{ marginInline: "auto", marginBottom: "2rem" }}
        >
          The page you&rsquo;re looking for doesn&rsquo;t exist or may have been
          moved. Let&rsquo;s get you back to the fabric.
        </p>
        <div className="hero__cta" style={{ justifyContent: "center" }}>
          <Link href="/" className="btn btn--gold">
            Back to Home
            <ArrowRightIcon />
          </Link>
          <Link href="/products" className="btn btn--outline-light">
            Browse Fabrics
          </Link>
        </div>
      </div>
    </section>
  );
}
