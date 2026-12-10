"use client";

// React Bits / David Haz. Source: https://reactbits.dev/text-animations/blur-text
// Distributed under the license in ./LICENSE. Reimplemented without motion:
// the per-word keyframes run as CSS animations with a staggered delay.
import { useRef, type CSSProperties, type ElementType } from "react";

import styles from "./BlurText.module.css";
import { useInViewOnce } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";

export interface BlurTextProps {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  /** Atraso entre palavras/letras, em ms. */
  delay?: number;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
  /** Duração de cada metade do keyframe, em segundos. */
  stepDuration?: number;
  blur?: number;
  distance?: number;
  threshold?: number;
  rootMargin?: string;
}

const BlurText = ({
  text,
  as: Tag = "p",
  id,
  className = "",
  delay = 200,
  animateBy = "words",
  direction = "top",
  stepDuration = 0.35,
  blur = 10,
  distance = 50,
  threshold = 0.1,
  rootMargin = "0px",
}: BlurTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInViewOnce(ref, { threshold, rootMargin });
  const pieces =
    animateBy === "words"
      ? text.split(" ")
      : Array.from(text.replace(/ /g, " "));
  const from = direction === "top" ? -distance : distance;

  return (
    <Tag
      ref={ref}
      className={`${styles.root} ${className}`}
      data-state={reduce ? "static" : inView ? "in" : "out"}
      id={id}
      style={
        {
          "--bt-blur": `${blur}px`,
          "--bt-blur-half": `${blur / 2}px`,
          "--bt-from": `${from}px`,
          "--bt-overshoot": `${-from / 10}px`,
          "--bt-duration": `${stepDuration * 2}s`,
        } as CSSProperties
      }
    >
      <span className={styles.srOnly}>{text}</span>
      {pieces.map((piece, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={styles.piece}
          style={{ animationDelay: `${(index * delay) / 1000}s` }}
        >
          {piece}
          {animateBy === "words" && index < pieces.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
};

export default BlurText;
