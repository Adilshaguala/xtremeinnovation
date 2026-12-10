import Image from "next/image";

import styles from "./sections.module.css";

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
    tag: "Gestão empresarial",
    text: "Sistemas de gestão de frotas e de gestão de obras e armazéns, à medida da operação do cliente.",
    blue: false,
  },
  {
    title: "FitLife",
    tag: "Saúde e fitness",
    text: "Sistema de gestão de ginásios: membros, planos, pagamentos e acompanhamento de treinos.",
    blue: false,
  },
  {
    title: "O seu projecto aqui",
    tag: "O próximo é seu",
    text: "Tem uma ideia ou um processo para digitalizar? Fale connosco e vamos construí-lo juntos.",
    blue: true,
  },
];

export function AboutSection() {
  return (
    <section aria-labelledby="sobre-title" className={styles.about} id="sobre">
      <div className={styles.container}>
        <h2 className={styles.aboutTitle} id="sobre-title">
          Quem somos
        </h2>
        <p className={styles.aboutText}>
          A XTREME INNOVATION, LDA. é uma startup moçambicana dedicada à venda
          de soluções digitais, consultoria e inovação tecnológica.
        </p>
      </div>
    </section>
  );
}

export function ManifestoSection() {
  return (
    <section className={styles.manifesto}>
      <p className={styles.manifestoText}>
        Digitalizar e inovar é a nossa identidade
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG decorativo com filtros */}
      <img
        alt=""
        aria-hidden="true"
        className={styles.manifestoGlow}
        height={1964}
        loading="lazy"
        src="/landing/digitalizar-glow.svg"
        width={1964}
      />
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
          <h2 className={styles.sectionTitle} id="servicos-title">
            Serviços
          </h2>
          <p className={styles.sectionLead}>
            Soluções completas em Tecnologias de Informação e Comunicação, do
            diagnóstico ao suporte contínuo.
          </p>
        </header>

        <ul className={styles.cardGrid}>
          {services.map((service) => (
            <li key={service.title} className={styles.serviceCard}>
              <div aria-hidden="true" className={styles.serviceIcon}>
                <Image alt="" height={28} src={service.icon} width={28} />
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.text}</p>
            </li>
          ))}
        </ul>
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
          <h2 className={styles.sectionTitle} id="projectos-title">
            Projectos
          </h2>
          <p className={styles.sectionLead}>
            Alguns dos sistemas que estamos a construir para os nossos clientes.
          </p>
        </header>

        <ul className={styles.cardGrid}>
          {projects.map((project) => (
            <li key={project.title} className={styles.projectCard}>
              <div
                className={`${styles.projectCover} ${project.blue ? styles.projectCoverBlue : ""}`}
              >
                <span className={styles.projectTag}>{project.tag}</span>
              </div>
              <div className={styles.projectBody}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardText}>{project.text}</p>
              </div>
            </li>
          ))}
        </ul>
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
          <p className={styles.mozambiqueTitle}>100% Moçambicana</p>
        </div>
        <p className={styles.mozambiqueText}>
          Criada em Maputo, por talentos moçambicanos, para resolver desafios
          reais das empresas e instituições do nosso país.
        </p>
      </div>
    </section>
  );
}
