"use client";

// React Bits / David Haz. Source: https://reactbits.dev/text-animations/scroll-float
// Distributed under the license in ./LICENSE. Reimplemented without GSAP:
// each character goes from { opacity 0, yPercent 120, scaleY 2.3, scaleX 0.7 }
// to its natural state with ease back.inOut(2), stagger 0.03, scrubbed by the
// scroll between "center bottom+=50%" and "bottom bottom-=40%".
import { useEffect, useRef, type ElementType } from "react";

import styles from "./ScrollFloat.module.css";
import { useReducedMotion } from "./use-reduced-motion";

export interface ScrollFloatProps {
  text: string;
  as?: ElementType;
  id?: string;
  className?: string;
  /** Duração de cada carácter na timeline (unidades GSAP). */
  animationDuration?: number;
  /** Atraso entre caracteres na timeline. */
  stagger?: number;
  /** Fracção do ecrã abaixo do fundo onde começa ("bottom+=50%"). */
  startOffset?: number;
  /** Fracção do ecrã acima do fundo onde acaba ("bottom-=40%"). */
  endOffset?: number;
}

// back.inOut(2) do GSAP.
const S = 2 * 1.525;
const backInOut = (t: number) =>
  t < 0.5
    ? (Math.pow(2 * t, 2) * ((S + 1) * 2 * t - S)) / 2
    : (Math.pow(2 * t - 2, 2) * ((S + 1) * (2 * t - 2) + S) + 2) / 2;

const clamp = (v: number) => Math.min(1, Math.max(0, v));

const ScrollFloat = ({
  text,
  as: Tag = "h2",
  id,
  className = "",
  animationDuration = 1,
  stagger = 0.03,
  startOffset = 0.5,
  endOffset = 0.4,
}: ScrollFloatProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const words = text.split(" ");
  let index = 0;

  useEffect(() => {
    const root = ref.current;

    if (!root || reduce) return;
    const chars = Array.from(
      root.querySelectorAll<HTMLElement>(`.${styles.char}`),
    );
    const total = animationDuration + stagger * (chars.length - 1);
    let frame = 0;
    let last = -1;

    const update = () => {
      frame = 0;
      const rect = root.getBoundingClientRect();
      const vh = window.innerHeight;
      // start: centro do elemento em vh*(1+startOffset);
      // end: fundo do elemento em vh*(1-endOffset).
      const center = rect.top + rect.height / 2;
      const startAt = vh * (1 + startOffset);
      const endAt = vh * (1 - endOffset) - rect.height / 2;
      const progress = clamp((startAt - center) / (startAt - endAt));

      if (progress === last) return;
      last = progress;
      const time = progress * total;

      chars.forEach((char, i) => {
        const t = clamp((time - i * stagger) / animationDuration);
        const e = backInOut(t);
        const inv = 1 - e;

        char.style.opacity = String(clamp(e));
        char.style.transform = `translate3d(0, ${(inv * 120).toFixed(2)}%, 0) scale(${(1 - inv * 0.3).toFixed(4)}, ${(1 + inv * 1.3).toFixed(4)})`;
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      chars.forEach((char) => {
        char.style.opacity = "";
        char.style.transform = "";
      });
    };
  }, [reduce, animationDuration, stagger, startOffset, endOffset, text]);

  return (
    <Tag
      ref={ref}
      className={`${styles.root} ${className}`}
      data-state={reduce ? "static" : "anim"}
      id={id}
    >
      <span className={styles.srOnly}>{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            <span className={styles.word}>
              {Array.from(word).map((char) => {
                const order = index++;

                return (
                  <span key={order} className={styles.char}>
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

export default ScrollFloat;
