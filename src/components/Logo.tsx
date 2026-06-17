import Image from "next/image";

interface LogoMarkProps {
  className?: string;
}

/**
 * Parasnath Textile logo (the project's logo.png). Renders inside a sized box
 * (the className sets width/height); the image fills it with object-fit:contain.
 * Decorative — the wordmark text next to it provides the accessible name.
 */
export function LogoMark({ className }: LogoMarkProps) {
  return (
    <span className={className}>
      <Image
        src="/logo.png"
        alt=""
        fill
        sizes="120px"
        style={{ objectFit: "contain" }}
        priority
      />
    </span>
  );
}
