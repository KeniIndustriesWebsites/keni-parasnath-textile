// Central source of truth for all company info & site content.
// Edit values here once — every page and component picks them up.

/** Canonical production origin. Used for metadata, JSON-LD, sitemap & robots. */
export const siteUrl = "https://parasnath-textile.vercel.app";

export const company = {
  name: "Parasnath Textile",
  shortName: "Parasnath",
  tagline: "Engaged in Fabric Manufacturing and Wholeselling",
  description:
    "Parasnath Textile is a trusted fabric manufacturer and wholesaler based in Shahdara, North East Delhi. We manufacture and supply premium cotton, suiting, shirting, polyester blends, denim and designer fabrics to tailors, retailers and bulk buyers across India at honest wholesale rates.",
  address: {
    line1: "29/107, Vishwas Nagar, Shahdara",
    line2: "North East Delhi - 110032",
    full: "29/107, Vishwas Nagar, Shahdara, North East Delhi - 110032",
    city: "Delhi",
    state: "Delhi",
    streetAddress: "29/107, Vishwas Nagar, Shahdara",
    locality: "Vishwas Nagar, Shahdara",
    region: "Delhi",
    postalCode: "110032",
    country: "IN",
  },
  manufacturingAddress: {
    line1: "D-18, Nagina Road, Industrial Area",
    line2: "Bijnor, Uttar Pradesh - 246701",
    full: "D-18, Nagina Road, Industrial Area, Bijnor, Uttar Pradesh - 246701",
    city: "Bijnor",
    state: "Uttar Pradesh",
    streetAddress: "D-18, Nagina Road, Industrial Area",
    locality: "Bijnor",
    region: "Uttar Pradesh",
    postalCode: "246701",
    country: "IN",
  },
  geo: { latitude: 28.6701, longitude: 77.2863 },
  openingHours: "Mo-Sa 10:00-20:00",
  phones: [
    { display: "+91 80764 35441", href: "tel:+918076435441" },
    { display: "+91 97794 06272", href: "tel:+919779406272" },
  ],
  email: "info.parasnathtextile@gmail.com",
  emailHref: "mailto:info.parasnathtextile@gmail.com",
  hours: "Mon – Sat · 10:00 AM – 8:00 PM",
  mapsQuery: "Vishwas+Nagar,+Shahdara,+North+East+Delhi,+Delhi+110032",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
] as const;

// Marketing stats — adjust freely to match the real numbers.
export const stats = [
  { num: "50+", label: "Fabric Varieties" },
  { num: "500+", label: "Wholesale Clients" },
  { num: "100%", label: "Quality Checked" },
  { num: "Pan-India", label: "Bulk Delivery" },
] as const;

export type Product = {
  slug: string;
  title: string;
  blurb: string;
  tags: string[];
  /** Remote image URL (hotlinked — not self-hosted, per request). */
  image: string;
  icon:
    | "cotton"
    | "suiting"
    | "shirting"
    | "polyester"
    | "denim"
    | "designer"
    | "silk"
    | "lining";
};

export const products: Product[] = [
  {
    slug: "cotton-fabrics",
    title: "Cotton Fabrics",
    blurb:
      "Pure and blended cotton in plain, printed and woven finishes — breathable, durable and ideal for everyday garments and uniforms.",
    tags: ["Pure Cotton", "Cotton Blends", "Cambric", "Voile"],
    image:
      "https://www.poundametre.com/cdn/shop/articles/ChatGPT_Image_Jan_10_2026_09_17_55_AM.png?v=1768036738&width=1600",
    icon: "cotton",
  },
  {
    slug: "suiting-fabrics",
    title: "Suiting Fabrics",
    blurb:
      "Polyester-viscose, wool and blended suiting with a refined fall — engineered for trousers, suits and formalwear at scale.",
    tags: ["PV Suiting", "Wool Blends", "Trouser Fabric"],
    image:
      "https://images.clericitessuto.it/w:1620/h:1080/q:90/f:best/https://shop.newtess.com/comceptw/img/suiting-fabrics-img-8281.jpg",
    icon: "suiting",
  },
  {
    slug: "shirting-fabrics",
    title: "Shirting Fabrics",
    blurb:
      "Crisp cotton and polyester shirting in solids, yarn-dyed stripes and checks — smooth hand-feel with lasting colour.",
    tags: ["Cotton Shirting", "Yarn-Dyed", "Polyester Shirting"],
    image:
      "https://d1fufvy4xao6k9.cloudfront.net/images/blog/posts/2023/09/hockerty_shirt_fabrics_9f1c9b0f_f76c_4687_9760_529f411bcd14.jpg",
    icon: "shirting",
  },
  {
    slug: "polyester-blends",
    title: "Polyester & Blends",
    blurb:
      "Economical PV and PC fabrics in bulk-ready rolls — the workhorse materials for high-volume garment production.",
    tags: ["PV Fabric", "PC Fabric", "Bulk Rolls"],
    image:
      "https://cdn.merchize.com/wp-content/uploads/2024/01/cotton-polyester-blend.jpg",
    icon: "polyester",
  },
  {
    slug: "denim-twills",
    title: "Denim & Twills",
    blurb:
      "Heavyweight denim and cotton twills for jeans, jackets and workwear — consistent shade, weight and finish.",
    tags: ["Denim", "Cotton Twill", "Workwear"],
    image:
      "https://long-john.nl/wp-content/uploads/2025/04/brokentwill-broken-twill-longjohn-long-john-denimfabric-jeansfabric-fabric-blue-rigid-unwashed-zigzag-herringbone-wrangler-western-cowboy-2.jpg",
    icon: "denim",
  },
  {
    slug: "designer-fabrics",
    title: "Fancy & Designer Fabrics",
    blurb:
      "Printed, jacquard and decorative fabrics for ethnic, fashion and home décor — the range that adds finish to any collection.",
    tags: ["Printed", "Jacquard", "Decorative"],
    image:
      "https://tapiexport.com/wp-content/uploads/2023/05/2162-2-600x600.jpg",
    icon: "designer",
  },
];

export type Feature = { title: string; text: string };

export const whyUs: Feature[] = [
  {
    title: "Honest Wholesale Pricing",
    text: "Direct-from-mill rates with transparent, volume-based pricing for every order.",
  },
  {
    title: "Quality You Can Inspect",
    text: "Every roll is checked for GSM, colour-fastness and weave before it leaves our warehouse.",
  },
  {
    title: "Bulk-Ready Stock",
    text: "Deep inventory across 50+ varieties means we ship fast — no long lead times.",
  },
  {
    title: "Pan-India Dispatch",
    text: "Reliable logistics that deliver wholesale consignments safely across the country.",
  },
];

export const values = [
  {
    num: "01",
    title: "Trust Built Over Time",
    text: "We grow with our clients — repeat wholesalers are the backbone of our business.",
  },
  {
    num: "02",
    title: "Fair, Transparent Deals",
    text: "No hidden margins. The rate you are quoted is the rate you pay.",
  },
  {
    num: "03",
    title: "Consistency at Scale",
    text: "Same shade, same GSM, same finish — roll after roll, order after order.",
  },
];

export const process = [
  {
    title: "Share Your Need",
    text: "Tell us the fabric, GSM and quantity you require.",
  },
  {
    title: "Sample & Quote",
    text: "Receive fabric samples and our best wholesale rate.",
  },
  {
    title: "Confirm & Dispatch",
    text: "Place the order — we pack and dispatch without delay.",
  },
  {
    title: "Ongoing Supply",
    text: "Build a steady, long-term wholesale partnership with us.",
  },
];

export const testimonials = [
  {
    quote:
      "Parasnath Textile has been our wholesale partner for years. The shirting quality is consistent and the rates are genuinely the best in Vishwas Nagar.",
    author: "Garment Manufacturer",
    role: "East Delhi",
  },
];

/** Absolute canonical URL for a given path. */
export function canonical(path: string): string {
  return `${siteUrl}${path}`;
}

/** schema.org LocalBusiness structured data (rendered as JSON-LD in layout). */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Store", "WholesaleStore"],
    "@id": `${siteUrl}/#business`,
    name: company.name,
    description: company.description,
    url: siteUrl,
    telephone: company.phones[0].href.replace("tel:", ""),
    email: company.email,
    image: `${siteUrl}/opengraph-image`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.streetAddress,
      addressLocality: company.address.locality,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: company.geo.latitude,
      longitude: company.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "20:00",
      },
    ],
    areaServed: { "@type": "Country", name: "India" },
    makesOffer: products.map((p) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: p.title,
        category: "Fabric",
      },
    })),
  };
}
