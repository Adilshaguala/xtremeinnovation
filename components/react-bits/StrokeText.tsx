"use client";

// React Bits / David Haz. Source: https://reactbits.dev/text-animations/stroke-text
// Distributed under the license in ./LICENSE. Reimplemented without GSAP:
// each character's outline is drawn with stroke-dashoffset (staggered), then
// the fill is wiped in from the left. Plays once on scroll ("top 82%").
// Unlike the original, the text wraps onto several lines to fit its box.
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
} from "react";

import styles from "./StrokeText.module.css";
import { useInViewOnce } from "./use-in-view";
import { useReducedMotion } from "./use-reduced-motion";

export interface StrokeTextProps {
  text: string;
  as?: ElementType;
  /** A classe define font-size, font-weight e font-family do texto. */
  className?: string;
  strokeColor?: string;
  fillColor?: string;
  strokeWidth?: number;
  /** Segundos que cada letra demora a ser desenhada. */
  drawDuration?: number;
  /** Segundos entre o fim do traço e o início do preenchimento. */
  fillDelay?: number;
  /** Segundos entre letras. */
  stagger?: number;
  lineHeight?: number;
}

type Layout = {
  lines: string[];
  fontSize: number;
  width: number;
  font: { family: string; weight: string };
};

const measureLines = (
  text: string,
  maxWidth: number,
  font: string,
): { lines: string[]; width: number } => {
  const context = document.createElement("canvas").getContext("2d");

  if (!context) return { lines: [text], width: maxWidth };
  context.font = font;
  const lines: string[] = [];
  let line = "";

  for (const word of text.split(" ")) {
    const next = line ? `${line} ${word}` : word;

    if (line && context.measureText(next).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);

  return {
    lines,
    width: Math.max(...lines.map((l) => context.measureText(l).width)),
  };
};

const StrokeText = ({
  text,
  as: Tag = "p",
  className = "",
  strokeColor = "#A78BFA",
  fillColor = "currentColor",
  strokeWidth = 1.4,
  drawDuration = 1.6,
  fillDelay = 0.2,
  stagger = 0.05,
  lineHeight = 1.25,
}: StrokeTextProps) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInViewOnce(ref, { rootMargin: "0px 0px -18% 0px" });
  const [layout, setLayout] = useState<Layout | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;
    let cancelled = false;

    const update = () => {
      const style = getComputedStyle(element);
      const fontSize = parseFloat(style.fontSize);
      const font = `${style.fontWeight} ${fontSize}px ${style.fontFamily}`;
      const { lines, width } = measureLines(text, element.clientWidth, font);

      if (!cancelled)
        setLayout({
          lines,
          fontSize,
          width,
          font: { family: style.fontFamily, weight: style.fontWeight },
        });
    };

    const observer = new ResizeObserver(update);

    observer.observe(element);
    document.fonts?.ready.then(update);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [text]);

  const pad = layout ? Math.max(strokeWidth, layout.fontSize * 0.1) : 0;
  const lineBox = layout ? layout.fontSize * lineHeight : 0;
  const width = layout ? Math.ceil(layout.width + pad * 2) : 0;
  const height = layout
    ? Math.ceil(lineBox * layout.lines.length + pad * 2)
    : 0;
  const dash = layout ? Math.max(layout.fontSize * 7, 200) : 0;
  const fillDuration = Math.max(0.4, drawDuration * 0.5);
  let order = 0;

  const renderLines = (stroke: boolean) =>
    layout?.lines.map((line, l) => (
      <text
        key={l}
        textAnchor="middle"
        x={width / 2}
        y={pad + lineBox * l + lineBox / 2 + layout.fontSize * 0.35}
      >
        {Array.from(line).map((char, c) => {
          const delay = stroke ? order++ * stagger : 0;

          return (
            <tspan
              key={c}
              className={stroke ? styles.strokeChar : undefined}
              style={stroke ? { animationDelay: `${delay}s` } : undefined}
            >
              {char}
            </tspan>
          );
        })}
      </text>
    ));

  return (
    <Tag
      ref={ref}
      className={`${styles.root} ${className}`}
      data-state={reduce ? "static" : inView ? "in" : "out"}
      style={
        {
          "--sk-dash": dash,
          "--sk-draw": `${drawDuration}s`,
          "--sk-fill": `${fillDuration}s`,
          "--sk-fill-delay": `${drawDuration + fillDelay}s`,
        } as CSSProperties
      }
    >
      <span className={styles.srOnly}>{text}</span>
      {layout && (
        <svg
          aria-hidden="true"
          className={styles.svg}
          height={height}
          style={{
            fontFamily: layout.font.family,
            fontWeight: layout.font.weight,
            fontSize: layout.fontSize,
          }}
          viewBox={`0 0 ${width} ${height}`}
          width={width}
        >
          <g className={styles.fill} fill={fillColor}>
            {renderLines(false)}
          </g>
          <g
            fill="none"
            stroke={strokeColor}
            strokeLinejoin="round"
            strokeWidth={strokeWidth}
          >
            {renderLines(true)}
          </g>
        </svg>
      )}
    </Tag>
  );
};

export default StrokeText;
