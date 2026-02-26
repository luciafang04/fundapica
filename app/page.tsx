import ThemeNav from "./components/ThemeNav";
import {
  AboutSection,
  ContactSection,
  HeroSection,
  ImpactSection,
  ProgramsSection,
  TestimonialsSection,
} from "./sections";

export default function Home() {
  return (
    <main>
      <ThemeNav />
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <ImpactSection />
      <TestimonialsSection />
      <ContactSection />
    </main>
  );
}
