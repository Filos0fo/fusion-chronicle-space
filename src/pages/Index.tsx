import HeroSection from "@/components/HeroSection";
import SkillsOrbit from "@/components/SkillsOrbit";
import ProjectShowcase from "@/components/ProjectShowcase";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <SkillsOrbit />
      <ProjectShowcase />
      <ContactSection />
    </main>
  );
};

export default Index;
