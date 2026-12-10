"use client";

// React Bits / David Haz. Source: https://reactbits.dev/components/magic-bento
// Distributed under the license in ./LICENSE. Dependency-free adaptation of
// the Magic Bento card effects for an arbitrary list of cards: spotlight that
// follows the pointer, border glow that lights the edges nearest the pointer,
// star particles around the pointer, click ripple and a staggered intro.
// Each card is wrapped in <Magnet> (same magnetic pull as the hero button).
import {
  Children,
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

import styles from "./MagicBento.module.css";
import Magnet from "./Magnet";
import { useInViewOnce } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";

export interface MagicBentoProps {
  children: ReactNode;
  className?: string;
  cardClassName?: string;
  /** Cor do brilho em "r, g, b". */
  glowColor?: string;
  spotlightRadius?: number;
  enableStars?: boolean;
  particleCount?: number;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
  /** Elemento da lista de cada cartão (por omissão `li`). */
  itemAs?: "li" | "div";
  as?: "ul" | "div";
}

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  rate: number;
};

type Card = {
  element: HTMLElement;
  canvas: HTMLCanvasElement | null;
  stars: Star[];
  hot: boolean;
  /** 0..1 com fade in/out das partículas. */
  glow: number;
  x: number;
  y: number;
};

const MagicBento = ({
  children,
  className = "",
  cardClassName = "",
  glowColor = "242, 107, 29",
  spotlightRadius = 300,
  enableStars = true,
  particleCount = 24,
  clickEffect = true,
  enableMagnetism = true,
  itemAs: Item = "li",
  as: Root = "ul",
}: MagicBentoProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInViewOnce(rootRef, { threshold: 0.15 });

  useEffect(() => {
    const root = rootRef.current;

    if (!root || reduce) return;
    const cards: Card[] = Array.from(
      root.querySelectorAll<HTMLElement>("[data-mb-card]"),
    ).map((element) => {
      const canvas = element.querySelector<HTMLCanvasElement>("canvas");
      const rect = element.getBoundingClientRect();
      const stars = Array.from({ length: particleCount }, () => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 6,
        vy: -4 - Math.random() * 10,
        size: 0.6 + Math.random() * 1.1,
        phase: Math.random() * Math.PI * 2,
        rate: 1.2 + Math.random() * 2.4,
      }));

      return { element, canvas, stars, hot: false, glow: 0, x: 0, y: 0 };
    });
    let raf = 0;
    let last = 0;

    const draw = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;

      last = now;
      let running = false;

      for (const card of cards) {
        const target = card.hot ? 1 : 0;

        card.glow +=
          (target - card.glow) * (1 - Math.exp(-dt / (card.hot ? 0.3 : 0.5)));
        if (Math.abs(target - card.glow) > 0.01) running = true;
        if (card.hot) running = true;
        const canvas = card.canvas;

        if (!enableStars || !canvas) continue;
        const context = canvas.getContext("2d");

        if (!context) continue;
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        if (canvas.width !== Math.round(width * ratio)) {
          canvas.width = Math.round(width * ratio);
          canvas.height = Math.round(height * ratio);
        }
        context.setTransform(ratio, 0, 0, ratio, 0, 0);
        context.clearRect(0, 0, width, height);
        if (card.glow < 0.01) continue;
        const reach = spotlightRadius * 0.75;

        for (const star of card.stars) {
          star.x = (star.x + star.vx * dt + width) % width;
          star.y = (star.y + star.vy * dt + height) % height;
          const d = Math.hypot(star.x - card.x, star.y - card.y) / reach;
          const t = Math.min(1, Math.max(0, 1 - d));
          const falloff = t * t * (3 - 2 * t);
          const twinkle =
            0.55 + 0.45 * Math.sin(now * 0.001 * star.rate + star.phase);
          const alpha = card.glow * falloff * twinkle;

          if (alpha < 0.01) continue;
          context.beginPath();
          context.arc(star.x, star.y, star.size, 0, Math.PI * 2);
          context.fillStyle = `rgba(${glowColor}, ${alpha.toFixed(3)})`;
          context.fill();
        }
      }
      if (running) raf = requestAnimationFrame(draw);
      else last = 0;
    };

    const wake = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = root.getBoundingClientRect();
      const near =
        event.clientX > bounds.left - spotlightRadius * 0.5 &&
        event.clientX < bounds.right + spotlightRadius * 0.5 &&
        event.clientY > bounds.top - spotlightRadius * 0.5 &&
        event.clientY < bounds.bottom + spotlightRadius * 0.5;

      root.toggleAttribute("data-near", near);
      for (const card of cards) {
        const rect = card.element.getBoundingClientRect();

        card.x = event.clientX - rect.left;
        card.y = event.clientY - rect.top;
        card.element.style.setProperty("--mb-x", `${card.x.toFixed(1)}px`);
        card.element.style.setProperty("--mb-y", `${card.y.toFixed(1)}px`);
        const hot =
          card.x >= 0 &&
          card.y >= 0 &&
          card.x <= rect.width &&
          card.y <= rect.height;

        if (hot !== card.hot) {
          card.hot = hot;
          card.element.toggleAttribute("data-hot", hot);
        }
      }
      wake();
    };

    const onLeave = () => {
      root.removeAttribute("data-near");
      for (const card of cards) {
        card.hot = false;
        card.element.removeAttribute("data-hot");
      }
      wake();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [reduce, enableStars, particleCount, spotlightRadius, glowColor]);

  const onPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if (!clickEffect || reduce) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const ripple = document.createElement("span");
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const size =
      2 *
      Math.max(
        Math.hypot(x, y),
        Math.hypot(rect.width - x, y),
        Math.hypot(x, rect.height - y),
        Math.hypot(rect.width - x, rect.height - y),
      );

    ripple.className = styles.ripple;
    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top = `${y - size / 2}px`;
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.addEventListener("animationend", () => ripple.remove());
    card.appendChild(ripple);
  };

  return (
    <Root
      ref={rootRef as never}
      className={`${styles.grid} ${className}`}
      data-intro={reduce || inView ? "in" : "out"}
      style={
        {
          "--mb-glow": glowColor,
          "--mb-radius": `${spotlightRadius}px`,
          "--mb-edge-radius": `${Math.round(spotlightRadius * 0.75)}px`,
        } as CSSProperties
      }
    >
      {Children.toArray(children).map((child, index) => (
        <Item
          key={index}
          className={styles.cell}
          style={{ transitionDelay: `${index * 80}ms` }}
        >
          <Magnet
            disabled={!enableMagnetism || reduce}
            innerClassName={styles.magnetInner}
            magnetStrength={6}
            maxOffset={10}
            padding={40}
            style={{ display: "block", height: "100%" }}
          >
            <div
              data-mb-card
              className={`${styles.card} ${cardClassName}`}
              onPointerDown={onPointerDown}
            >
              {enableStars && (
                <canvas aria-hidden="true" className={styles.stars} />
              )}
              <div className={styles.content}>{child}</div>
            </div>
          </Magnet>
        </Item>
      ))}
    </Root>
  );
};

export default MagicBento;
