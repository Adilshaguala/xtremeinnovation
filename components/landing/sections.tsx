import type { ReactNode } from "react";

import Image from "next/image";

import styles from "./sections.module.css";

import AccordionGallery from "@/components/react-bits/AccordionGallery";
import BlurText from "@/components/react-bits/BlurText";
import MagicBento from "@/components/react-bits/MagicBento";
import ScrollFloat from "@/components/react-bits/ScrollFloat";

const services = [
  {
    title: "Consultoria em TIC",
    text: "Analisamos os seus processos e definimos a estratégia tecnológica certa para o seu negócio crescer.",
    icon: "/landing/icon-consultoria.svg",
  },
  {
    title: "Desenvolvimento de Software",
    text: "Desenvolvemos, implementamos e mantemos software e sistemas de informação à medida — web, mobile e desktop.",
    icon: "/landing/icon-software.svg",
  },
  {
    title: "Programação e Gestão de Redes",
    text: "Desenho, instalação e gestão de redes seguras, estáveis e preparadas para crescer.",
    icon: "/landing/icon-redes.svg",
  },
];

const projects = [
  {
    title: "Livaningo Construções",
    image: "/landing/project-livaningo.jpg",
    tag: "Gestão empresarial",
    text: "Sistemas de gestão de frotas e de gestão de obras e armazéns, à medida da operação do cliente.",
    blue: false,
  },
  {
    title: "FitLife",
    image: "/landing/project-fitlife.jpg",
    tag: "Saúde e fitness",
    text: "Sistema de gestão de ginásios: membros, planos, pagamentos e acompanhamento de treinos.",
    blue: false,
  },
  {
    title: "O seu projecto aqui",
    image: "/landing/project-proximo.jpg",
    tag: "O próximo é seu",
    text: "Tem uma ideia ou um processo para digitalizar? Fale connosco e vamos construí-lo juntos.",
    blue: true,
  },
];

/** Fundo contínuo partilhado pelas secções escuras (transparentes). */
export function DarkFlow({ children }: { children: ReactNode }) {
  return <div className={styles.darkFlow}>{children}</div>;
}

export function AboutSection() {
  return (
    <section aria-labelledby="sobre-title" className={styles.about} id="sobre">
      <div className={styles.container}>
        <ScrollFloat
          className={styles.aboutTitle}
          id="sobre-title"
          text="Quem somos"
        />
        <ScrollFloat
          as="p"
          className={styles.aboutText}
          text="A XTREME INNOVATION, LDA. é uma startup moçambicana dedicada à venda de soluções digitais, consultoria e inovação tecnológica."
        />
      </div>
    </section>
  );
}

export function ManifestoSection() {
  return (
    <section className={styles.manifesto}>
      <div className={styles.manifestoText}>
        {/* Sobe por trás do planeta: o texto fica abaixo da camada dele. */}
        <BlurText
          className={styles.manifestoTitle}
          delay={150}
          direction="bottom"
          rootMargin="0px 0px -30% 0px"
          text="Digitalizar e inovar é a nossa identidade"
        />
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section
      aria-labelledby="servicos-title"
      className={styles.services}
      id="servicos"
    >
      <div className={`${styles.container} ${styles.servicesInner}`}>
        <header className={styles.sectionHeader}>
          <ScrollFloat
            className={styles.sectionTitle}
            id="servicos-title"
            text="Serviços"
          />
          <ScrollFloat
            as="p"
            className={styles.sectionLead}
            text="Soluções completas em Tecnologias de Informação e Comunicação, do diagnóstico ao suporte contínuo."
          />
        </header>

        <MagicBento cardClassName={styles.serviceCard}>
          {services.map((service) => (
            <div key={service.title} className={styles.serviceBody}>
              <div aria-hidden="true" className={styles.serviceIcon}>
                <Image alt="" height={28} src={service.icon} width={28} />
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.text}</p>
            </div>
          ))}
        </MagicBento>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section
      aria-labelledby="projectos-title"
      className={styles.projects}
      id="projectos"
    >
      <div className={`${styles.container} ${styles.servicesInner}`}>
        <header className={styles.sectionHeader}>
          <p className={styles.eyebrow}>PORTEFÓLIO</p>
          <ScrollFloat
            className={styles.sectionTitle}
            id="projectos-title"
            text="Projectos"
          />
          <ScrollFloat
            as="p"
            className={styles.sectionLead}
            text="Alguns dos sistemas que estamos a construir para os nossos clientes."
          />
        </header>

        <AccordionGallery
          accentColor="#f26b1d"
          ariaLabel="Projectos"
          className={styles.projectGallery}
          defaultIndex={0}
          items={projects.map((project, i) => ({
            label: project.title,
            image: project.image,
            alt: "",
            background: project.blue
              ? "linear-gradient(152deg, #0e69c5 0%, #140f29 71.4%)"
              : "linear-gradient(152deg, #f26b1d 0%, #1f1433 71.4%)",
            badge: (
              <span className={styles.projectIndex}>
                {String(i + 1).padStart(2, "0")}
              </span>
            ),
            content: (
              <>
                <span className={styles.projectTag}>{project.tag}</span>
                <span className={styles.projectText}>{project.text}</span>
              </>
            ),
          }))}
          overlayColor="#0b0a0d"
        />
      </div>
    </section>
  );
}

export function MozambiqueSection() {
  return (
    <section className={styles.mozambique}>
      <div className={`${styles.container} ${styles.mozambiqueInner}`}>
        <div>
          <p className={styles.mozambiqueKicker}>É nossa cena</p>
          <ScrollFloat
            as="p"
            className={styles.mozambiqueTitle}
            text="100% Moçambicana"
          />
        </div>
        <ScrollFloat
          as="p"
          className={styles.mozambiqueText}
          text="Criada em Maputo, por talentos moçambicanos, para resolver desafios reais das empresas e instituições do nosso país."
        />
      </div>
    </section>
  );
}
