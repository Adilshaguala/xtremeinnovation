"use client";

// React Bits / David Haz. Source: https://reactbits.dev/text-animations/split-text
// Distributed under the license in ./LICENSE. Reimplemented without GSAP:
// effect "rise" (opacity 0, y 40px -> opacity 1, y 0; power3.out), split
// by characters with a per-character stagger, played once when the text
// enters the viewport (ScrollTrigger "top 90%-=100px").
import { useRef, type CSSProperties, type ElementType } from "react";

import styles from "./SplitText.module.css";
import { useInViewOnce } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";

export interface SplitTextProps {
  text: string;
  as?: ElementType;
  className?: string;
  /** Atraso entre caracteres, em ms. */
  delay?: number;
  /** Duração de cada carácter, em segundos. */
  duration?: number;
  /** Distância inicial (px) de onde cada carácter sobe. */
  distance?: number;
  threshold?: number;
  rootMargin?: string;
}

const SplitText = ({
  text,
  as: Tag = "p",
  className = "",
  delay = 50,
  duration = 1.25,
  distance = 40,
  threshold = 0.1,
  rootMargin = "0px 0px -10% 0px",
}: SplitTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInViewOnce(ref, { threshold, rootMargin });
  const words = text.split(" ");
  let index = 0;

  return (
    <Tag
      ref={ref}
      className={`${styles.root} ${className}`}
      data-state={reduce ? "static" : inView ? "in" : "out"}
      style={
        {
          "--st-duration": `${duration}s`,
          "--st-distance": `${distance}px`,
        } as CSSProperties
      }
    >
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            <span className={styles.word}>
              {Array.from(word).map((char) => {
                const order = index++;

                return (
                  <span
                    key={order}
                    className={styles.char}
                    style={{ animationDelay: `${(order * delay) / 1000}s` }}
                  >
                    {char}
                  </span>
                );
              })}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </Tag>
  );
};

export default SplitText;
