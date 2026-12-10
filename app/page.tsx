import Image from "next/image";

import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Hero />

      {/* Quem somos */}
      <section
        className="relative overflow-hidden bg-gradient-to-b from-[#130d15] to-black text-white"
        id="sobre"
      >
        <Image
          alt=""
          className="pointer-events-none absolute -left-[30%] top-[-5%] h-auto w-[130%] max-w-none rotate-[10deg] object-cover opacity-90 lg:-left-[595px] lg:w-[1528px]"
          height={819}
          src="/Buraco_negro.png"
          width={1920}
        />
        <div className="relative mx-auto grid min-h-[635px] max-w-[1403px] content-center px-6 py-24 lg:pl-[439px] lg:pr-[60px]">
          <h2 className="font-display text-5xl lg:text-[60px]">Quem somos</h2>
          <p className="mt-8 max-w-[834px] text-xl font-semibold lg:ml-4 lg:text-2xl">
            A XTREME INNOVATION, LDA. é uma StartUp dedicada a venda de soluções
            digitais, consultoria e inovação tecnologica
          </p>
        </div>
      </section>

      {/* Identidade */}
      <section className="relative overflow-hidden bg-black text-white" id="contacto">
        <div className="relative z-10 mx-auto flex min-h-[635px] max-w-[1403px] items-start px-6 pt-[200px] lg:pl-[257px]">
          <h2 className="max-w-[888px] text-3xl font-semibold lg:text-[44px]">
            Digitalizar e inovar é a nossa identidade
          </h2>
        </div>
        <Image
          alt=""
          className="pointer-events-none absolute bottom-[-10%] left-1/2 h-auto w-[1866px] max-w-none -translate-x-[45%]"
          height={819}
          src="/Buraco_negro.png"
          width={1920}
        />
      </section>

      {/* Moçambicana */}
      <section className="bg-white text-black">
        <div className="mx-auto flex min-h-[635px] max-w-[1403px] flex-col justify-center px-6 lg:pl-[155px]">
          <p className="text-3xl font-semibold leading-snug lg:text-[44px]">
            É nossa cena
            <br />
            100% Moçambicana
          </p>
        </div>
      </section>
    </>
  );
}
