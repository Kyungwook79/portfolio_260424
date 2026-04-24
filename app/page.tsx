import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { WorksSection } from "@/components/works-section";
import { ContactSection } from "@/components/contact-section";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center">
      <HeroSection />
      <AboutSection />
      <WorksSection />
      <ContactSection />
    </main>
  );
}
