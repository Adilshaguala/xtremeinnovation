"use client";

import { useEffect, useRef, type ReactNode } from "react";

import styles from "./sections.module.css";

import { useReducedMotion } from "@/components/react-bits/use-reduced-motion";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIn = (t: number) => t * t * t;

/**
 * "Buraco negro" (o planeta com aro de luz) que acompanha as secções
 * "Digitalizar" e "Serviços":
 *  - entrada: sobe por baixo, desfocado, enquanto o palco entra no ecrã;
 *  - fixo: fica preso ao fundo do ecrã, por trás do conteúdo;
 *  - saída: afunda, cresce e desvanece quando o fim de "Serviços" chega.
 * Uma máscara esbate-o nas extremidades das duas secções.
 */
export function PlanetStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    const layer = layerRef.current;
    const planet = planetRef.current;

    if (!stage || !layer || !planet) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = stage.getBoundingClientRect();
      const vh = window.innerHeight;

      if (rect.bottom <= -160 || rect.top >= vh + 160) {
        layer.style.visibility = "hidden";

        return;
      }
      layer.style.visibility = "visible";
      // Esbate o planeta nas extremidades do palco (sem cortes a direito).
      const top = rect.top;
      const bottom = rect.bottom;
      const mask = `linear-gradient(to bottom, transparent ${(top - 160).toFixed(0)}px, #000 ${(top + 120).toFixed(0)}px, #000 ${(bottom - 120).toFixed(0)}px, transparent ${(bottom + 160).toFixed(0)}px)`;

      layer.style.maskImage = mask;
      layer.style.setProperty("-webkit-mask-image", mask);

      if (reduce) {
        planet.style.transform = "translateX(-50%)";
        planet.style.opacity = "1";
        planet.style.filter = "none";

        return;
      }
      // Entrada: 0 com o topo do palco no fundo do ecrã, 1 a 30% do topo.
      const enter = easeOut(clamp01((vh - rect.top) / (vh * 0.7)));
      // Saída: começa quando o fim do palco passa o fundo do ecrã.
      const exit = easeIn(clamp01((vh - rect.bottom) / (vh * 0.55)));
      const y = (1 - enter) * 70 + exit * 45;
      const scale = 0.82 + 0.18 * enter + exit * 0.3;
      const blur = (1 - enter) * 14 + exit * 18;

      planet.style.transform = `translateX(-50%) translateY(${y.toFixed(2)}%) scale(${scale.toFixed(4)})`;
      planet.style.opacity = (enter * (1 - exit)).toFixed(3);
      planet.style.filter = blur > 0.2 ? `blur(${blur.toFixed(1)}px)` : "none";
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
    };
  }, [reduce]);

  return (
    <div ref={stageRef} className={styles.planetStage}>
      {children}
      <div ref={layerRef} aria-hidden="true" className={styles.planetLayer}>
        <div ref={planetRef} className={styles.planet}>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG decorativo com filtros */}
          <img
            alt=""
            className={styles.planetImage}
            height={435}
            src="/buraco%20negro.svg"
            width={1403}
          />
        </div>
      </div>
    </div>
  );
}
