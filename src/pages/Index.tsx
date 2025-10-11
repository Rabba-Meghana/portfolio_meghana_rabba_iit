import { useState, useEffect } from "react";
import { PortfolioSidebar } from "@/components/PortfolioSidebar";
import { HeroSection } from "@/components/sections/HeroSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ThemeProvider } from "next-themes";

const Index = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [flashlightMode, setFlashlightMode] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Track page views
    const trackView = () => {
      const viewCount = parseInt(localStorage.getItem("portfolioViews") || "0");
      localStorage.setItem("portfolioViews", (viewCount + 1).toString());
      console.log(`Portfolio views: ${viewCount + 1}`);
    };
    trackView();

    // Intersection Observer for active section tracking
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    // Observe all sections
    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  useEffect(() => {
    if (flashlightMode) {
      const handleMouseMove = (e: MouseEvent) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
        document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
        document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }
  }, [flashlightMode]);

  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className={`min-h-screen ${flashlightMode ? "flashlight-mode" : ""}`}>
        <PortfolioSidebar
          activeSection={activeSection}
          onNavigate={handleNavigate}
          flashlightMode={flashlightMode}
          onFlashlightToggle={() => setFlashlightMode(!flashlightMode)}
        />

        <main className="ml-20">
          <HeroSection />
          <SkillsSection />
          <EducationSection />
          <ExperienceSection />
          <ProjectsSection />
          <CertificationsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <footer className="ml-20 border-t border-border bg-card py-8 px-6">
          <div className="container mx-auto max-w-6xl text-center">
            <p className="text-muted-foreground">
              © 2024 John Developer. Built with React, TypeScript & Tailwind CSS.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Views: {localStorage.getItem("portfolioViews") || "0"}
            </p>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
};

export default Index;
