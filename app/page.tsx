import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import {
  AboutSection,
  DarkFlow,
  ManifestoSection,
  MozambiqueSection,
  ProjectsSection,
  ServicesSection,
} from "@/components/landing/sections";
import { ContactSection } from "@/components/landing/contact-section";
import { PlanetStage } from "@/components/landing/planet-stage";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Hero />
      <DarkFlow>
        <AboutSection />
        <PlanetStage>
          <ManifestoSection />
          <ServicesSection />
        </PlanetStage>
        <ProjectsSection />
      </DarkFlow>
      <MozambiqueSection />
      <ContactSection />
      <SiteFooter />
    </>
  );
}
