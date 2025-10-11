import { Home, User, Award, Briefcase, Code, GraduationCap, FileText, Mail, Moon, Sun, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

interface PortfolioSidebarProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  flashlightMode: boolean;
  onFlashlightToggle: () => void;
}

const sections = [
  { id: "hero", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Award },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: Code },
  { id: "certifications", label: "Certifications", icon: FileText },
  { id: "contact", label: "Contact", icon: Mail },
];

export const PortfolioSidebar = ({ 
  activeSection, 
  onNavigate, 
  flashlightMode, 
  onFlashlightToggle 
}: PortfolioSidebarProps) => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <aside className="fixed left-0 top-0 h-screen w-20 bg-sidebar border-r border-sidebar-border z-50 flex flex-col items-center py-6 gap-4">
      <div className="flex flex-col gap-2 flex-1">
        {sections.map((section) => {
          const Icon = section.icon;
          const isActive = activeSection === section.id;
          
          return (
            <Button
              key={section.id}
              variant="ghost"
              size="icon"
              onClick={() => onNavigate(section.id)}
              className={`relative group transition-all duration-300 ${
                isActive 
                  ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                  : "hover:bg-sidebar-accent/50"
              }`}
              title={section.label}
            >
              <Icon className="h-5 w-5" />
              {isActive && (
                <div className="absolute left-0 w-1 h-8 bg-blue-accent rounded-r-full animate-pulse" />
              )}
              <span className="absolute left-20 px-3 py-1 bg-sidebar-accent text-sidebar-accent-foreground text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {section.label}
              </span>
            </Button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2 border-t border-sidebar-border pt-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          className="hover:bg-sidebar-accent/50"
        >
          {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={onFlashlightToggle}
          title={flashlightMode ? "Turn light on" : "Turn light off"}
          className={`hover:bg-sidebar-accent/50 transition-all ${flashlightMode ? "text-blue-accent animate-pulse" : ""}`}
        >
          <Lightbulb className="h-5 w-5" />
        </Button>
      </div>
    </aside>
  );
};
