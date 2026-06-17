/**
 * Parasnath Textile monogram — a navy/gold badge with a stylised "P"
 * and a flowing fabric fold forming the crossbar of a "T".
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      role="img"
      aria-label="Parasnath Textile logo"
    >
      <defs>
        <linearGradient id="pt-navy" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#12284c" />
          <stop offset="1" stopColor="#0a1f44" />
        </linearGradient>
        <linearGradient id="pt-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6c659" />
          <stop offset="1" stopColor="#c9a227" />
        </linearGradient>
      </defs>

      {/* Badge */}
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#pt-navy)" />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill="none"
        stroke="url(#pt-gold)"
        strokeWidth="1.4"
        opacity="0.7"
      />

      {/* Fabric fold (the drape / crossbar of the T) */}
      <path
        d="M14 27c8 5 20 5 36 0"
        stroke="url(#pt-gold)"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* "P" */}
      <path
        d="M22 27V46M22 27h11a6.5 6.5 0 0 1 0 13H22"
        stroke="#ffffff"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* "T" stem */}
      <path
        d="M32 31V46"
        stroke="url(#pt-gold)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
