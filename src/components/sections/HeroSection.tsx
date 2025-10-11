import { Linkedin, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center py-20 px-6">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center max-w-6xl">
        {/* Photo Section */}
        <div className="flex justify-center md:justify-end zoom-in">
          <div className="relative">
            <div className="w-72 h-72 md:w-96 md:h-96 rounded-2xl metallic-gradient p-1 blue-glow">
              <div className="w-full h-full rounded-2xl bg-muted flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop" 
                  alt="Professional headshot"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-accent/20 rounded-full blur-3xl -z-10 animate-pulse" />
          </div>
        </div>

        {/* About Me Section */}
        <div className="space-y-6 slide-in-right">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-2 metallic-text">
              John Developer
            </h1>
            <p className="text-2xl text-muted-foreground mb-4">
              Full Stack Developer & Creative Technologist
            </p>
          </div>

          <p className="text-lg text-foreground/80 leading-relaxed">
            Passionate developer with expertise in building modern web applications. 
            I specialize in creating stunning user experiences with cutting-edge technologies. 
            With a keen eye for design and a love for clean code, I transform ideas into 
            powerful digital solutions.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button 
              className="metallic-gradient border border-blue-accent hover:scale-105 hover:shadow-lg hover:shadow-blue-accent/50 transition-all duration-300"
              size="lg"
            >
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn Profile
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-blue-accent hover:bg-blue-accent/10 hover:scale-105 hover:shadow-lg hover:shadow-blue-accent/30 transition-all duration-300"
            >
              <FileDown className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6">
            <div className="metallic-card rounded-lg p-4 text-center hover-lift bounce-in" style={{ animationDelay: "0.2s" }}>
              <div className="text-3xl font-bold text-blue-accent">5+</div>
              <div className="text-sm text-muted-foreground">Years Exp.</div>
            </div>
            <div className="metallic-card rounded-lg p-4 text-center hover-lift bounce-in" style={{ animationDelay: "0.3s" }}>
              <div className="text-3xl font-bold text-blue-accent">50+</div>
              <div className="text-sm text-muted-foreground">Projects</div>
            </div>
            <div className="metallic-card rounded-lg p-4 text-center hover-lift bounce-in" style={{ animationDelay: "0.4s" }}>
              <div className="text-3xl font-bold text-blue-accent">20+</div>
              <div className="text-sm text-muted-foreground">Clients</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
