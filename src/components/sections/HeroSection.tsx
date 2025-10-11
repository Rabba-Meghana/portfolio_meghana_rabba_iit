import { Linkedin, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center py-20 px-6 bg-background"
    >
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center max-w-6xl">
        {/* ---------- Photo Section ---------- */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="w-64 h-80 md:w-[21rem] md:h-[24rem] rounded-3xl metallic-gradient p-[1.5px] blue-glow overflow-hidden shadow-xl shadow-blue-accent/20">
              <img
                src="/meghana.jpg"
                alt="Meghana Rabba"
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="w-full h-full object-cover rounded-3xl select-none"
                style={{
                  imageRendering: "high-quality",
                  transform: "none",
                  backfaceVisibility: "hidden",
                  filter: "none",
                  willChange: "auto",
                }}
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-blue-accent/15 rounded-full blur-3xl -z-10 animate-pulse" />
          </div>
        </div>

        {/* ---------- Text Section ---------- */}
        <div className="space-y-6 slide-in-right">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-2 metallic-text">
              Meghana&nbsp;Rabba
            </h1>
            <p className="text-xl text-muted-foreground mb-4">
              Building ideas that think, learn, and inspire.
            </p>
          </div>

          <p className="text-lg text-foreground/80 leading-relaxed">
            Engineer. Dreamer. Creator of BioFuse&nbsp;AI , where technology meets human healing.  
            Currently exploring the edge of AI, innovation, and design to craft meaningful digital experiences.
          </p>

          {/* ---------- Buttons ---------- */}
          <div className="flex flex-wrap gap-4 pt-4">
            <Button
              asChild
              className="metallic-gradient border border-blue-accent hover:scale-105 hover:shadow-lg hover:shadow-blue-accent/50 transition-all duration-300"
              size="lg"
            >
              <a
                href="https://www.linkedin.com/in/meghanarabba/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin className="mr-2 h-5 w-5" />
                LinkedIn
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-blue-accent hover:bg-blue-accent/10 hover:scale-105 hover:shadow-lg hover:shadow-blue-accent/30 transition-all duration-300"
            >
              <a href="/m.docx" download>
                <FileDown className="mr-2 h-5 w-5" />
                Resume
              </a>
            </Button>
          </div>

          {/* ---------- Achievements ---------- */}
          <div className="grid grid-cols-3 gap-4 pt-6">
            <div
              className="metallic-card rounded-lg p-4 text-center hover-lift bounce-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="text-base font-semibold text-blue-accent">
                Founder  BioFuse&nbsp;
              </div>
              <div className="text-sm text-muted-foreground">
                Building an AI-driven implant MVP
              </div>
            </div>

            <div
              className="metallic-card rounded-lg p-4 text-center hover-lift bounce-in"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="text-base font-semibold text-blue-accent">
                Teaching Assistant
              </div>
              <div className="text-sm text-muted-foreground">
                Illinois Institute of Technology
              </div>
            </div>

            <div
              className="metallic-card rounded-lg p-4 text-center hover-lift bounce-in"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="text-base font-semibold text-blue-accent">
                Intern
              </div>
              <div className="text-sm text-muted-foreground">
                Cook County Sheriff’s Office
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
