import { Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const certifications = [
  {
    title: "AWS Certified Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2023",
    credentialId: "AWS-123456789",
    description: "Professional-level certification demonstrating expertise in designing distributed systems on AWS."
  },
  {
    title: "Meta Front-End Developer Professional",
    issuer: "Meta (Coursera)",
    date: "2022",
    credentialId: "META-987654321",
    description: "Comprehensive program covering React, JavaScript, HTML/CSS, and modern front-end development practices."
  },
  {
    title: "Google Cloud Professional Developer",
    issuer: "Google Cloud",
    date: "2023",
    credentialId: "GCP-456789123",
    description: "Certification validating skills in building scalable applications using Google Cloud services."
  },
  {
    title: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "2022",
    credentialId: "MONGO-789123456",
    description: "Expert-level certification in MongoDB database design, optimization, and best practices."
  }
];

export const CertificationsSection = () => {
  return (
    <section id="certifications" className="min-h-screen py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Certifications
          </h2>
          <p className="text-lg text-muted-foreground">
            Professional credentials and continuous learning
          </p>
        </div>

        {/* Horizontal Scrollable Certifications */}
        <div className="relative">
          <div className="flex overflow-x-auto gap-6 pb-6 snap-x snap-mandatory scrollbar-thin">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="metallic-card rounded-xl p-6 hover:blue-glow transition-all duration-300 group min-w-[350px] md:min-w-[450px] snap-center hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-blue-accent/20 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                      <Award className="h-6 w-6 text-blue-accent" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-1">{cert.title}</h3>
                    <div className="text-blue-accent font-semibold mb-2">
                      {cert.issuer} • {cert.date}
                    </div>
                    <p className="text-sm text-foreground/70 mb-3">{cert.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        ID: {cert.credentialId}
                      </span>
                      <Button size="sm" variant="ghost" className="text-blue-accent hover:text-blue-light transition-all hover:scale-105">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        Verify
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-4">
            ← Scroll horizontally to see all certifications →
          </p>
        </div>

        {/* Job Simulations Section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold mb-8 text-center metallic-text">
            Job Simulations & Training
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="metallic-card rounded-xl p-6 text-center hover-lift hover-glow bounce-in">
              <div className="text-4xl font-bold text-blue-accent mb-2">12+</div>
              <div className="text-lg font-semibold mb-1">Simulations</div>
              <div className="text-sm text-muted-foreground">Completed job simulations on platforms like Forage</div>
            </div>
            <div className="metallic-card rounded-xl p-6 text-center hover-lift hover-glow bounce-in" style={{ animationDelay: "0.1s" }}>
              <div className="text-4xl font-bold text-blue-accent mb-2">500+</div>
              <div className="text-lg font-semibold mb-1">Hours</div>
              <div className="text-sm text-muted-foreground">Dedicated to continuous learning and skill development</div>
            </div>
            <div className="metallic-card rounded-xl p-6 text-center hover-lift hover-glow bounce-in" style={{ animationDelay: "0.2s" }}>
              <div className="text-4xl font-bold text-blue-accent mb-2">Top 5%</div>
              <div className="text-lg font-semibold mb-1">Ranking</div>
              <div className="text-sm text-muted-foreground">Among participants in technical assessments</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
