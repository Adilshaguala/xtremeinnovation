"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import glow from "./hero-glow.module.css";

import Particles from "@/components/backgrounds/particles";
import Magnet from "@/components/react-bits/Magnet";
import ShinyText from "@/components/react-bits/ShinyText";
import SpecularButton from "@/components/react-bits/SpecularButton";
import TechText from "@/components/react-bits/TechText";
import { useReducedMotion } from "@/components/react-bits/use-reduced-motion";

const particleColors = ["#ffffff", "#cbd5e1", "#ffe0c2"];
const title = "Inovar até ao extremo";
const description =
  "Levamos a tecnologia ao extremo, para levar o seu negócio mais longe";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;
    const layers = Array.from(
      section.querySelectorAll<HTMLElement>("[data-speed]"),
    );
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let frame = 0;
    let last = 0;
    let visible = true;

    const update = (now: number) => {
      frame = 0;
      if (!visible) return;
      const elapsed = last ? Math.min(now - last, 64) : 16;
      const ease = 1 - Math.exp(-elapsed / 120);

      last = now;
      pointer.x += (pointer.targetX - pointer.x) * ease;
      pointer.y += (pointer.targetY - pointer.y) * ease;
      const scroll = reducedMotion
        ? 0
        : Math.max(
            0,
            Math.min(
              -section.getBoundingClientRect().top,
              section.offsetHeight,
            ),
          );

      for (const layer of layers) {
        const depth = reducedMotion ? 0 : Number(layer.dataset.depth || 0);
        const x = -pointer.x * depth;
        const y =
          scroll * Number(layer.dataset.speed) - pointer.y * depth * 0.6;

        layer.style.transform =
          "translate3d(" + x.toFixed(2) + "px, " + y.toFixed(2) + "px, 0)";
      }

      if (
        Math.abs(pointer.targetX - pointer.x) > 0.001 ||
        Math.abs(pointer.targetY - pointer.y) > 0.001
      ) {
        frame = requestAnimationFrame(update);
      } else {
        last = 0;
      }
    };

    const schedule = () => {
      if (!frame && visible) frame = requestAnimationFrame(update);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== "mouse") return;
      const bounds = section.getBoundingClientRect();

      pointer.targetX = Math.max(
        -1,
        Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2),
      );
      pointer.targetY = Math.max(
        -1,
        Math.min(1, ((event.clientY - bounds.top) / bounds.height - 0.5) * 2),
      );
      schedule();
    };
    const resetPointer = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      schedule();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      }
    });

    observer.observe(section);
    schedule();
    section.addEventListener("pointermove", onPointerMove, { passive: true });
    section.addEventListener("pointerleave", resetPointer);
    window.addEventListener("blur", resetPointer);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      observer.disconnect();
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", resetPointer);
      window.removeEventListener("blur", resetPointer);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion]);

  const techProps = {
    accentColor: "#a6cfff",
    bounce: 0,
    clickKick: false,
    draggable: false,
    fontSize: 100,
    fontWeight: 400,
    guides: false,
    intro: reducedMotion ? ("none" as const) : ("assemble" as const),
    introDuration: 1.2,
    labels: false,
    letterSpacing: 0,
    reach: 150,
    reveal: reducedMotion ? ("off" as const) : ("area" as const),
    selection: false,
    specks: 4,
    sweep: false,
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="landing-hero"
      id="home"
    >
      <div
        aria-hidden="true"
        className="hero-layer hero-sky"
        data-depth="4"
        data-speed="0.6"
      >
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

      <div
        aria-hidden="true"
        className="hero-layer"
        data-depth="8"
        data-speed="0.35"
      >
        <div className={glow.glow}>
          <span className={glow.light + " " + glow.blue} />
          <span className={glow.light + " " + glow.orange} />
        </div>
      </div>

      <div className="hero-content" data-speed="0.7">
        <div className="hero-copy">
          <h1
            aria-label={title}
            className="font-display hero-title"
            id="hero-title"
          >
            <span aria-hidden="true" className="hero-tech-desktop">
              <TechText {...techProps} text={title} />
            </span>
            <span aria-hidden="true" className="hero-tech-mobile">
              <TechText {...techProps} text="Inovar até" />
              <TechText {...techProps} text="ao extremo" />
            </span>
          </h1>
          <p className="hero-description">
            <ShinyText
              color="#b7b7c3"
              delay={1.5}
              disabled={reducedMotion}
              shineColor="#ffffff"
              shineWidth={35}
              speed={3}
              text={description}
            />
          </p>
          <Magnet
            disabled={reducedMotion}
            innerClassName="hero-magnet-inner"
            magnetStrength={4}
            maxOffset={14}
            padding={70}
            wrapperClassName="hero-cta-magnet"
          >
            <SpecularButton
              autoAnimate={!reducedMotion}
              baseColor="#36699b"
              className="hero-cta"
              followMouse={!reducedMotion}
              idleIntensity={0.45}
              lineColor="#c2e3ff"
              radius={999}
              size="md"
              speed={0.16}
              tint="#0e69c5"
              tintOpacity={0.9}
              onClick={() => {
                window.location.hash = "contacto";
              }}
            >
              Pedir Orçamento
            </SpecularButton>
          </Magnet>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hero-layer"
        data-depth="12"
        data-speed="0.3"
      >
        <div className="hero-mountains">
          <Image
            fill
            alt=""
            className="hero-mountains-image"
            sizes="(max-width: 599px) 700px, 110vw"
            src="/hero_montanhas.svg"
          />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="hero-layer"
        data-depth="24"
        data-speed="0.1"
      >
        <div className="hero-dunes">
          <Image
            fill
            priority
            alt=""
            className="hero-dunes-image"
            sizes="(max-width: 599px) 750px, 110vw"
            src="/hero_dunas.png"
          />
        </div>
      </div>

      <div aria-hidden="true" className="hero-bottom-fade" />
    </section>
  );
}
