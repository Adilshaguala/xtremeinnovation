"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Facebook,
  Github,
  Gitlab,
  Instagram,
  Linkedin,
  Menu,
  X,
} from "lucide-react";

import { siteConfig } from "@/config/site";

const socials = [
  { label: "GitHub", href: "https://github.com", Icon: Github },
  { label: "GitLab", href: "https://gitlab.com", Icon: Gitlab },
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="landing-header">
      <div className="landing-header-inner">
        <a
          aria-label="Xtreme Innovation — início"
          className="landing-logo"
          href="#home"
        >
          <Image
            priority
            alt="Xtreme Innovation"
            className="landing-logo-image"
            height={63}
            sizes="(max-width: 599px) 150px, (max-width: 1440px) 17vw, 234px"
            src="/logo.png"
            width={234}
          />
        </a>

        <ul aria-label="Redes sociais" className="landing-socials">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                aria-label={label}
                className="landing-social-link"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon size={28} strokeWidth={1.75} />
              </a>
            </li>
          ))}
        </ul>
        <nav aria-label="Navegação principal" className="landing-navigation">
          <ul>
            {siteConfig.navItems.map((item) => (
              <li key={item.href}>
                <a className="landing-nav-link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={menuButtonRef}
          aria-controls="mobile-navigation"
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="landing-menu-button"
          type="button"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <nav
        aria-label="Navegação móvel"
        className="landing-mobile-menu"
        hidden={!open}
        id="mobile-navigation"
      >
        <ul className="flex flex-col gap-4 text-xl text-white">
          {siteConfig.navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ul aria-label="Redes sociais" className="mt-6 flex gap-5 text-white">
          {socials.map(({ label, href, Icon }) => (
            <li key={label}>
              <a
                aria-label={label}
                className="landing-social-link"
                href={href}
                rel="noopener noreferrer"
                target="_blank"
              >
                <Icon size={24} strokeWidth={1.75} />
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
