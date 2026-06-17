import type { Product } from "@/lib/data";

/**
 * Distinct, on-brand fabric "swatch" illustrations — one per fabric type.
 * Pure SVG (no external assets), so they're crisp, lightweight and reliable.
 * Each combines a base weave/texture with a soft drape fold for a tactile feel.
 */
export function ProductImage({ type }: { type: Product["icon"] }) {
  return (
    <div className="product-card__image" aria-hidden="true">
      {type === "cotton" && <CottonSwatch />}
      {type === "suiting" && <SuitingSwatch />}
      {type === "shirting" && <ShirtingSwatch />}
      {type === "polyester" && <PolyesterSwatch />}
      {type === "denim" && <DenimSwatch />}
      {type === "designer" && <DesignerSwatch />}
      {type === "silk" && <SilkSwatch />}
      {type === "lining" && <LiningSwatch />}
    </div>
  );
}

const Fold = () => (
  <>
    <rect x="0" y="0" width="400" height="260" fill="url(#foldGrad)" />
    <path
      d="M-10 70 Q 120 30 400 90 L 400 0 L -10 0 Z"
      fill="#ffffff"
      opacity="0.06"
    />
    <path
      d="M-10 250 Q 140 210 410 250 L 410 270 L -10 270 Z"
      fill="#000000"
      opacity="0.10"
    />
  </>
);

function CottonSwatch() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="cottonBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f7f3ea" />
          <stop offset="1" stopColor="#e9e2d2" />
        </linearGradient>
        <pattern id="cottonWeave" width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="transparent" />
          <path d="M0 9h18M9 0v18" stroke="#cdbf9f" strokeWidth="1" opacity="0.5" />
          <circle cx="9" cy="9" r="1.1" fill="#cdbf9f" opacity="0.4" />
        </pattern>
        <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#cottonBg)" />
      <rect width="400" height="260" fill="url(#cottonWeave)" />
      <Fold />
    </svg>
  );
}

function SuitingSwatch() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="suitBg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#343a45" />
          <stop offset="1" stopColor="#262b34" />
        </linearGradient>
        <pattern id="suitStripe" width="26" height="26" patternUnits="userSpaceOnUse">
          <rect width="26" height="26" fill="transparent" />
          <line x1="5" y1="0" x2="5" y2="26" stroke="#5b6473" strokeWidth="1" />
          <line x1="17" y1="0" x2="17" y2="26" stroke="#444b58" strokeWidth="1" opacity="0.6" />
        </pattern>
        <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.30" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#suitBg)" />
      <rect width="400" height="260" fill="url(#suitStripe)" />
      <Fold />
    </svg>
  );
}

function ShirtingSwatch() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <pattern id="shirtCheck" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="40" height="40" fill="#dbeaef" />
          <rect width="20" height="20" fill="#bcd3dd" />
          <rect x="20" y="20" width="20" height="20" fill="#bcd3dd" />
        </pattern>
        <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#shirtCheck)" />
      <Fold />
    </svg>
  );
}

function PolyesterSwatch() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="polyBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d7dde6" />
          <stop offset="0.5" stopColor="#b9c2cf" />
          <stop offset="1" stopColor="#9aa4b3" />
        </linearGradient>
        <linearGradient id="polySheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.45" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.20" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#polyBg)" />
      <rect width="400" height="260" fill="url(#polySheen)" />
      <Fold />
    </svg>
  );
}

function DenimSwatch() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="denimBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#33508f" />
          <stop offset="1" stopColor="#243b6e" />
        </linearGradient>
        <pattern id="denimTwill" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="14" height="14" fill="transparent" />
          <line x1="0" y1="3" x2="14" y2="3" stroke="#5a78b5" strokeWidth="2" opacity="0.5" />
          <line x1="0" y1="9" x2="14" y2="9" stroke="#1c2f58" strokeWidth="2" opacity="0.5" />
        </pattern>
        <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#denimBg)" />
      <rect width="400" height="260" fill="url(#denimTwill)" />
      <Fold />
    </svg>
  );
}

function DesignerSwatch() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="desBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7b2d63" />
          <stop offset="1" stopColor="#5a2149" />
        </linearGradient>
        <pattern id="desMotif" width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="60" height="60" fill="transparent" />
          <path d="M30 14c5 8 13 8 0 16-13-8-5-8 0-16Z" fill="#d4af37" opacity="0.55" />
          <circle cx="30" cy="44" r="3" fill="#e6c659" opacity="0.6" />
          <path d="M0 30c8 4 8 12 0 0Z" fill="#2f8f8a" opacity="0.4" />
        </pattern>
        <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.18" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.26" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#desBg)" />
      <rect width="400" height="260" fill="url(#desMotif)" />
      <Fold />
    </svg>
  );
}

function SilkSwatch() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="silkBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b88a2d" />
          <stop offset="0.5" stopColor="#e3c163" />
          <stop offset="1" stopColor="#9c7320" />
        </linearGradient>
        <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#silkBg)" />
      <Fold />
    </svg>
  );
}

function LiningSwatch() {
  return (
    <svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" role="presentation">
      <defs>
        <linearGradient id="linBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2f3a" />
          <stop offset="1" stopColor="#1c2029" />
        </linearGradient>
        <pattern id="linWeave" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="transparent" />
          <path d="M0 10h20M10 0v20" stroke="#3c4250" strokeWidth="0.8" />
        </pattern>
        <linearGradient id="foldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="1" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
      </defs>
      <rect width="400" height="260" fill="url(#linBg)" />
      <rect width="400" height="260" fill="url(#linWeave)" />
      <Fold />
    </svg>
  );
}
