import { GraduationCap, Calendar } from "lucide-react";

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Technology",
    period: "2015 - 2019",
    description: "Focused on software engineering, algorithms, and web development. Graduated with honors.",
    achievements: ["Dean's List", "Best Capstone Project Award", "GPA: 3.8/4.0"]
  },
  {
    degree: "Full Stack Web Development Bootcamp",
    institution: "Tech Academy",
    period: "2019",
    description: "Intensive 6-month program covering modern web technologies and best practices.",
    achievements: ["Top 5% of cohort", "Built 10+ production applications"]
  }
];

export const EducationSection = () => {
  return (
    <section id="education" className="min-h-screen py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Education
          </h2>
          <p className="text-lg text-muted-foreground">
            Academic background and continuous learning
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div 
              key={index}
              className="metallic-card rounded-xl p-8 hover-glow hover-lift flip-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-blue-accent/20 flex items-center justify-center hover:rotate-12 hover:scale-110 transition-all duration-300">
                    <GraduationCap className="h-8 w-8 text-blue-accent" />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
                  <div className="flex items-center gap-2 text-blue-accent mb-3">
                    <span className="font-semibold">{edu.institution}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                  <p className="text-foreground/80 mb-4">{edu.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map((achievement, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-blue-accent/20 border border-blue-accent rounded-full text-sm hover:scale-105 transition-transform"
                      >
                        {achievement}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
