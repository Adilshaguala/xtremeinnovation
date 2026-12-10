"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Fica `true` (uma única vez) quando o elemento entra no ecrã, como o
 * trigger "view" dos componentes do React Bits.
 */
export function useInViewOnce(
  ref: RefObject<Element | null>,
  { threshold = 0.1, rootMargin = "0px" } = {},
) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || inView) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, inView]);

  return inView;
}
