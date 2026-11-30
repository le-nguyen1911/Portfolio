import React, { useState } from "react";
import { ContactModal } from "./components/modals/ContactModal";
import { ProjectPreviewModal } from "./components/modals/ProjectPreviewModal";
import { AboutSection } from "./components/sections/AboutSection";
import { HeroSection } from "./components/sections/HeroSection";
import { MarqueeSection } from "./components/sections/MarqueeSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { ProjectItem } from "./types/portfolio";
import { TechStackSection } from "./components/sections/TechStackSection";

export function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <div
      className="min-h-screen w-full bg-[#0C0C0C] text-[#D7E2EA]"
      style={{ overflowX: "clip" }}
    >
      <HeroSection onOpenContact={() => setIsContactOpen(true)} />
      <MarqueeSection />
      <AboutSection onOpenContact={() => setIsContactOpen(true)} />
      <ServicesSection />
      <ProjectsSection
        onSelectProject={(project) => setActiveProject(project)}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
      <ProjectPreviewModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
      <TechStackSection />
    </div>
  );
}

export default App;
