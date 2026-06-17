"use client";

import { useEffect, useState } from "react";

/**
 * Renders the current year. Evaluated on the client after mount so the
 * copyright year stays accurate at runtime (server render shows the build
 * year, which matches the static prerender and avoids a hydration mismatch).
 */
export function Year() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year ?? new Date().getFullYear()}</>;
}
