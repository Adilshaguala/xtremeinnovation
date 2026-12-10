import Image from "next/image";
import { Facebook, Github, Gitlab, Instagram, Linkedin } from "lucide-react";

import styles from "./sections.module.css";

// Os mesmos ícones e ligações do cabeçalho.
const socials = [
  { label: "GitHub", href: "https://github.com", Icon: Github },
  { label: "GitLab", href: "https://gitlab.com", Icon: Gitlab },
  { label: "Instagram", href: "https://instagram.com", Icon: Instagram },
  { label: "Facebook", href: "https://facebook.com", Icon: Facebook },
  { label: "LinkedIn", href: "https://linkedin.com", Icon: Linkedin },
];

// Itens sem `href` ainda não têm página/secção: ficam como texto.
const columns: { title: string; items: { label: string; href?: string }[] }[] =
  [
    {
      title: "Empresa",
      items: [
        { label: "Sobre nós", href: "#sobre" },
        { label: "Projectos", href: "#projectos" },
        { label: "Xtreme Dev" },
        { label: "Contacto", href: "#contacto" },
      ],
    },
    {
      title: "Serviços",
      items: [
        { label: "Consultoria em TIC", href: "#servicos" },
        { label: "Desenvolvimento de Software", href: "#servicos" },
        { label: "Redes", href: "#servicos" },
        { label: "Formação" },
      ],
    },
    {
      title: "Legal",
      items: [{ label: "Termos de uso" }, { label: "Privacidade" }],
    },
  ];

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <Image
              alt="Xtreme Innovation"
              className={styles.footerLogo}
              height={286}
              sizes="234px"
              src="/landing/logo.png"
              width={1057}
            />
            <p className={styles.footerTagline}>
              Inovar até ao extremo. Consultoria, software e formação em TIC a
              partir de Maputo.
            </p>
            <ul aria-label="Redes sociais" className={styles.footerSocials}>
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    aria-label={label}
                    href={href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <Icon aria-hidden="true" size={24} strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Rodapé" className={styles.footerColumns}>
            {columns.map((column) => (
              <div key={column.title} className={styles.footerColumn}>
                <p className={styles.footerHeading}>{column.title}</p>
                <ul>
                  {column.items.map((item) => (
                    <li key={item.label}>
                      {item.href ? (
                        <a href={item.href}>{item.label}</a>
                      ) : (
                        item.label
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <hr className={styles.footerDivider} />

        <div className={styles.footerBase}>
          <p>© 2026 Xtreme Innovation, Lda. Todos os direitos reservados.</p>
          <p>Maputo, Moçambique</p>
        </div>
      </div>
    </footer>
  );
}
