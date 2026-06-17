"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";

interface RevealProps {
  children: ReactNode;
  delay?: 1 | 2 | 3 | 4;
  className?: string;
  as?: ElementType;
}

/**
 * Fades & lifts its children into view once when scrolled to.
 *
 * Progressive enhancement: content renders fully visible on the server / when
 * JS is disabled or hydration fails. The hidden pre-animation state is only
 * applied after mount (via the `reveal--js` class), and only while the element
 * has not yet entered the viewport. Respects prefers-reduced-motion via CSS.
 */
export function Reveal({ children, delay, className = "", as }: RevealProps) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    setMounted(true);
    const el = ref.current;
    if (!el) return;

    // Older runtimes / embedded webviews without IntersectionObserver:
    // reveal immediately instead of staying hidden.
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return createElement(
    Tag,
    {
      ref,
      className: `reveal ${mounted && !shown ? "reveal--js" : ""} ${
        shown ? "in" : ""
      } ${className}`.trim(),
      "data-delay": delay,
    },
    children
  );
}
