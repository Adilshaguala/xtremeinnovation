"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import glow from "./hero-glow.module.css";

import Particles from "@/components/backgrounds/particles";

const particleColors = ["#ffffff", "#cbd5e1", "#ffe0c2"];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const layers = Array.from(
      section.querySelectorAll<HTMLElement>("[data-speed]"),
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = motionPreference.matches
        ? 0
        : Math.max(
            0,
            Math.min(
              -section.getBoundingClientRect().top,
              section.offsetHeight,
            ),
          );

      for (const layer of layers) {
        layer.style.transform = `translate3d(0, ${y * Number(layer.dataset.speed)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    motionPreference.addEventListener("change", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      motionPreference.removeEventListener("change", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="landing-hero"
      id="home"
    >
      <div aria-hidden="true" className="hero-layer hero-sky" data-speed="0.6">
        <Particles
          alphaParticles
          moveParticlesOnHover
          cameraDistance={44}
          clickBurst={false}
          glow={0.25}
          particleBaseSize={80}
          particleColors={particleColors}
          particleCount={300}
          particleHoverFactor={0.4}
          pixelRatio={1.5}
          speed={0.02}
          twinkle={0.35}
        />
        <div className="hero-sky-shade" />
      </div>

      {/* Luz do horizonte atrás das montanhas: azul que alterna com laranja */}
      <div aria-hidden="true" className="hero-layer" data-speed="0.35">
        <div className={glow.glow}>
          <span className={`${glow.light} ${glow.blue}`} />
          <span className={`${glow.light} ${glow.orange}`} />
        </div>
      </div>

      <div aria-hidden="true" className="hero-layer" data-speed="0.5">

      </div>

      <div className="hero-content" data-speed="0.7">
        <div className="hero-copy">
          <h1 className="font-display hero-title" id="hero-title">
            Inovar até ao extremo
          </h1>
          <p className="hero-description">
            Levamos a tecnologia ao extremo, para levar o seu negócio mais longe
          </p>
          <a className="hero-cta" href="#contacto">
            Pedir Orçamento
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="hero-layer" data-speed="0.3">
        <div className="hero-mountains">
          <Image
            fill
            alt=""
            className="object-fill"
            sizes="100vw"
            src="/hero_montanhas.svg"
          />
        </div>
      </div>

      <div aria-hidden="true" className="hero-layer" data-speed="0.1">
        <div className="hero-dunes">
          <Image
            fill
            alt=""
            className="hero-dunes-image"
            sizes="100vw"
            src="/hero_dunas.png"
          />
        </div>
      </div>

      <div aria-hidden="true" className="hero-bottom-fade" />
    </section>
  );
}
