import { CustomCursor } from "@/components/custom-cursor";
import { FloatingObject } from "@/components/floating-object";
import { Navbar } from "@/components/navbar";
import { ParticleField } from "@/components/particle-field";
import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact";
import { HeroSection } from "@/components/sections/hero";
import { ProjectsSection } from "@/components/sections/projects";
import { ServicesSection } from "@/components/sections/services";
import { SkillsSection } from "@/components/sections/skills";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gray-950 text-white">
      {/* Background effects */}
      <ParticleField />
      <CustomCursor />
      <Navbar />
      <FloatingObject />

      {/* Noise texture overlay */}
      <div className="noise-overlay" />

      {/* Main content */}
      <main className="relative z-10 overflow-x-hidden">
        <HeroSection />
        <div className="relative h-px w-full max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-emerald-500/20 to-transparent" />
        </div>
        <AboutSection />
        <div className="relative h-px w-full max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-cyan-500/20 to-transparent" />
        </div>
        <ServicesSection />
        <div className="relative h-px w-full max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-violet-500/20 to-transparent" />
        </div>
        <SkillsSection />
        <div className="relative h-px w-full max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-amber-500/20 to-transparent" />
        </div>
        <ProjectsSection />
        <div className="relative h-px w-full max-w-5xl mx-auto">
          <div className="absolute inset-0 bg-linear-to-r from-transparent via-emerald-500/20 to-transparent" />
        </div>
        <ContactSection />
      </main>
    </div>
  );
}
