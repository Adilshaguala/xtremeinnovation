"use client";

// React Bits / David Haz. Source: https://reactbits.dev/components/accordion-gallery
// Distributed under the license in ./LICENSE. Reimplemented without GSAP:
// the timeline (flex-grow, tilt, parallax, grayscale/dim and label fade,
// 0.6s power3.out, stagger 0.06s) runs as CSS transitions. Besides an image,
// each panel accepts a CSS background and rich caption content.
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import styles from "./AccordionGallery.module.css";

export interface AccordionGalleryItem {
  label: string;
  image?: string;
  alt?: string;
  /** Fundo CSS usado quando não há imagem (ex.: um gradiente). */
  background?: string;
  /** Conteúdo extra mostrado por baixo do rótulo no painel activo. */
  content?: ReactNode;
  /** Elemento sempre visível no painel (ex.: número). */
  badge?: ReactNode;
}

export interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  accentColor?: string;
  overlayColor?: string;
  textColor?: string;
  height?: number;
  gap?: number;
  radius?: number;
  /** Fracção da largura ocupada pelo painel activo. */
  expandRatio?: number;
  /** Duração, em segundos. */
  duration?: number;
  parallax?: number;
  /** Inclinação (graus) dos painéis inactivos. */
  tilt?: number;
  stagger?: number;
  trigger?: "hover" | "click";
  grayscale?: boolean;
  className?: string;
  ariaLabel?: string;
}

const AccordionGallery = ({
  items,
  defaultIndex = 0,
  accentColor = "#ffffff",
  overlayColor = "#060010",
  textColor = "#ffffff",
  height = 460,
  gap = 10,
  radius = 16,
  expandRatio = 0.52,
  duration = 0.6,
  parallax = 0.5,
  tilt = 8,
  stagger = 0.06,
  trigger = "hover",
  grayscale = true,
  className = "",
  ariaLabel = "Galeria",
}: AccordionGalleryProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const count = items.length;
  const [active, setActive] = useState(
    Math.min(Math.max(defaultIndex, 0), count - 1),
  );
  const [mediaSize, setMediaSize] = useState(320);
  const ratio = Math.min(Math.max(expandRatio, 0.2), 0.9);
  const grow = count > 1 ? (ratio * (count - 1)) / (1 - ratio) : 1;

  // Largura da imagem: maior que o painel activo, para haver parallax.
  useEffect(() => {
    const el = rootRef.current;

    if (!el) return;
    const measure = () => {
      const usable = Math.max(el.clientWidth - gap * (count - 1), 120);

      setMediaSize(Math.max(140, usable * ratio * 1.22));
    };

    measure();
    const observer = new ResizeObserver(measure);

    observer.observe(el);

    return () => observer.disconnect();
  }, [gap, count, ratio]);

  const onKeyDown = (i: number, e: KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (i + 1) % count;

      setActive(next);
      (rootRef.current?.children[next] as HTMLElement | undefined)?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (i - 1 + count) % count;

      setActive(prev);
      (rootRef.current?.children[prev] as HTMLElement | undefined)?.focus();
    }
  };

  return (
    <div
      ref={rootRef}
      aria-label={ariaLabel}
      className={`${styles.root} ${className}`}
      role="group"
      style={
        {
          "--ag-accent": accentColor,
          "--ag-overlay": overlayColor,
          "--ag-text": textColor,
          "--ag-gap": `${gap}px`,
          "--ag-radius": `${radius}px`,
          "--ag-height": `${height}px`,
          "--ag-media-size": `${mediaSize}px`,
          "--ag-duration": `${duration}s`,
          "--ag-stagger": `${stagger}s`,
        } as CSSProperties
      }
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const drift = Math.max(-1.5, Math.min(1.5, active - i));
        const shift = isActive ? 0 : drift * parallax * mediaSize * 0.06;

        return (
          <div
            key={item.label}
            aria-expanded={isActive}
            className={styles.panel}
            data-active={isActive}
            data-gray={grayscale}
            role="button"
            style={
              {
                flexGrow: isActive ? grow : 1,
                "--ag-rot": `${rot}deg`,
              } as CSSProperties
            }
            tabIndex={0}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(i, e)}
            onMouseEnter={() => trigger === "hover" && setActive(i)}
          >
            <span className={styles.frame}>
              <span
                className={styles.media}
                style={{
                  background: item.background,
                  transform: `translate(-50%, -50%) translateX(${shift.toFixed(1)}px)`,
                }}
              >
                {item.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    alt={item.alt ?? item.label}
                    draggable={false}
                    src={item.image}
                  />
                ) : null}
              </span>
              <span aria-hidden="true" className={styles.overlay} />
            </span>
            {item.badge ? (
              <span aria-hidden="true" className={styles.badge}>
                {item.badge}
              </span>
            ) : null}
            <span className={styles.label}>
              <span aria-hidden="true" className={styles.bar} />
              <span className={styles.text}>
                <span className={styles.title}>{item.label}</span>
                {item.content}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default AccordionGallery;
