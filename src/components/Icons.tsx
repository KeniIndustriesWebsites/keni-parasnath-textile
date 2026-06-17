import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base: SVGProps<SVGSVGElement> = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  focusable: false,
};

export function PhoneIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

export function MailIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

export function PinIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function ClockIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export function CheckIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function ShieldIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

export function TagIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.42 0l8.58-8.58a1 1 0 0 0 0-1.42L12 2Z" />
      <circle cx="7" cy="7" r="1.4" />
    </svg>
  );
}

export function BoxIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
    </svg>
  );
}

export function TruckIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M14 18V6a1 1 0 0 0-1-1H2v13" />
      <path d="M14 9h4l3 3v6h-2" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
    </svg>
  );
}

export function ArrowRightIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function SparkleIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8" />
    </svg>
  );
}

/* ---- Product icons ---- */
export function CottonIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M6 16a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A4.5 4.5 0 0 1 18 16H6Z" />
      <path d="M9 20c0-1.5 1.5-2 3-2s3 .5 3 2" />
    </svg>
  );
}

export function SuitingIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 4h16v16H4z" />
      <path d="M4 8h16M4 12h16M4 16h16M10 4v16M16 4v16" />
    </svg>
  );
}

export function ShirtingIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="m8 3 4 3 4-3 5 3v15H3V6l5-3Z" />
      <path d="M12 6v15M3 10h18" />
    </svg>
  );
}

export function PolyesterIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M3 6c4 3 14 3 18 0M3 12c4 3 14 3 18 0M3 18c4 3 14 3 18 0" />
    </svg>
  );
}

export function DenimIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M5 3h14l-1 18H6L5 3Z" />
      <path d="M5 3 9 7M19 3 15 7M9 7h6" />
    </svg>
  );
}

export function DesignerIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M12 3 4 9v12h16V9l-8-6Z" />
      <path d="M9 21v-6h6v6" />
      <circle cx="12" cy="11" r="1.5" />
    </svg>
  );
}

export function SilkIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 4c4 2 6 6 6 8s-2 2-2 4 2 2 4 2 4-1 8-4" />
      <path d="M4 4c0 4 2 8 4 10s6 2 8 0" />
    </svg>
  );
}

export function LiningIcon(p: IconProps) {
  return (
    <svg {...base} {...p}>
      <path d="M4 4h16v16H4z" />
      <path d="M4 4 20 20M20 4 4 20" />
    </svg>
  );
}

export const productIcons = {
  cotton: CottonIcon,
  suiting: SuitingIcon,
  shirting: ShirtingIcon,
  polyester: PolyesterIcon,
  denim: DenimIcon,
  designer: DesignerIcon,
  silk: SilkIcon,
  lining: LiningIcon,
} as const;
