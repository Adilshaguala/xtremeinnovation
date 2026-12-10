import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import {
  AboutSection,
  ManifestoSection,
  MozambiqueSection,
  ProjectsSection,
  ServicesSection,
} from "@/components/landing/sections";
import { ContactSection } from "@/components/landing/contact-section";
import { SiteFooter } from "@/components/landing/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Hero />
      <AboutSection />
      <ManifestoSection />
      <ServicesSection />
      <ProjectsSection />
      <MozambiqueSection />
      <ContactSection />
      <SiteFooter />
    </>
  );
}
