import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    title: "Senior Full Stack Developer",
    company: "Tech Innovations Inc.",
    period: "2021 - Present",
    description: "Lead development of scalable web applications using React, Node.js, and AWS. Mentor junior developers and architect solutions for complex business requirements.",
    technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "AWS"]
  },
  {
    title: "Full Stack Developer",
    company: "Digital Solutions Ltd.",
    period: "2019 - 2021",
    description: "Developed and maintained multiple client projects. Collaborated with designers and product managers to deliver high-quality solutions on time.",
    technologies: ["React", "Python", "Django", "MySQL", "Docker"]
  },
  {
    title: "Junior Developer",
    company: "StartUp Hub",
    period: "2018 - 2019",
    description: "Worked on various web development projects while completing degree. Gained experience in agile methodologies and modern development practices.",
    technologies: ["JavaScript", "HTML/CSS", "PHP", "MySQL"]
  }
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="min-h-screen py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Work Experience
          </h2>
          <p className="text-lg text-muted-foreground">
            Professional journey and key accomplishments
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-blue-accent/30 hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div 
                key={index}
                className="relative zoom-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-5 h-5 bg-blue-accent rounded-full border-4 border-background hidden md:block animate-pulse" />

                <div className="md:ml-20 metallic-card rounded-xl p-8 hover-glow hover-lift transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold mb-1">{exp.title}</h3>
                      <div className="flex items-center gap-2 text-blue-accent">
                        <Briefcase className="h-4 w-4" />
                        <span className="font-semibold">{exp.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground mt-2 md:mt-0">
                      <Calendar className="h-4 w-4" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <p className="text-foreground/80 mb-4">{exp.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-blue-accent/20 border border-blue-accent rounded-full text-sm font-medium hover:scale-105 transition-transform"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
