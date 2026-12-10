"use client";

import type { FormEvent } from "react";

import { useState } from "react";

import styles from "./sections.module.css";

import ScrollFloat from "@/components/react-bits/ScrollFloat";

const CONTACT_EMAIL = "info@xtremeinnovation.co.mz";

const serviceOptions = [
  "Consultoria em TIC",
  "Desenvolvimento de Software",
  "Programação e Gestão de Redes",
  "Formação",
  "Outro",
];

/**
 * Ainda não há backend: o pedido abre o cliente de email do visitante com
 * a mensagem já preenchida, endereçada a CONTACT_EMAIL.
 */
export function ContactSection() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();

    const subject = `Pedido de orçamento — ${field("servico")}`;
    const body = [
      `Nome: ${field("nome")}`,
      `Email: ${field("email")}`,
      `Empresa: ${field("empresa") || "—"}`,
      `Serviço: ${field("servico")}`,
      "",
      field("mensagem"),
    ].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section
      aria-labelledby="contacto-title"
      className={styles.contact}
      id="contacto"
    >
      <div className={`${styles.container} ${styles.contactInner}`}>
        <div className={styles.contactInfo}>
          <p className={styles.eyebrow}>CONTACTO</p>
          <ScrollFloat
            className={styles.contactTitle}
            id="contacto-title"
            text="Vamos levar o seu negócio mais longe"
          />
          <ScrollFloat
            as="p"
            className={styles.contactLead}
            text="Conte-nos o que precisa e enviamos uma proposta à medida."
          />
          <dl className={styles.contactDetails}>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>Telefone</dt>
              <dd>+258 8X XXX XXXX</dd>
            </div>
            <div>
              <dt>Endereço</dt>
              <dd>Cidade de Maputo, Moçambique</dd>
            </div>
          </dl>
        </div>

        <form className={styles.form} onSubmit={onSubmit}>
          <div className={styles.formRow}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="contacto-nome">
                Nome
              </label>
              <input
                required
                autoComplete="name"
                className={styles.input}
                id="contacto-nome"
                name="nome"
                placeholder="O seu nome"
                type="text"
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="contacto-email">
                Email
              </label>
              <input
                required
                autoComplete="email"
                className={styles.input}
                id="contacto-email"
                name="email"
                placeholder="nome@empresa.co.mz"
                type="email"
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="contacto-empresa">
                Empresa
              </label>
              <input
                autoComplete="organization"
                className={styles.input}
                id="contacto-empresa"
                name="empresa"
                placeholder="Nome da empresa"
                type="text"
              />
            </div>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="contacto-servico">
                Serviço
              </label>
              <select
                required
                className={styles.input}
                defaultValue=""
                id="contacto-servico"
                name="servico"
              >
                <option disabled value="">
                  Seleccione um serviço
                </option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="contacto-mensagem">
              Mensagem
            </label>
            <textarea
              required
              className={styles.input}
              id="contacto-mensagem"
              name="mensagem"
              placeholder="Descreva o seu projecto ou necessidade…"
            />
          </div>

          <button className={styles.submit} type="submit">
            Enviar pedido de orçamento
          </button>
          {sent && (
            <p aria-live="polite" className={styles.formNote}>
              Abrimos o seu programa de email com o pedido preenchido. Se não
              abriu, escreva-nos para {CONTACT_EMAIL}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
