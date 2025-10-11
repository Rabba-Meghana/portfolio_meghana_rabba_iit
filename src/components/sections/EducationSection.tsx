import { GraduationCap, Calendar } from "lucide-react";

const education = [
  {
    degree: "Master of Computer Science",
    institution: "Illinois Institute of Technology, Chicago, IL",
    period: "Aug 2024 – May 2026 (Expected)",
    gpa: "GPA: 4.0 / 4.0",
    ta: [
      "Teaching Assistant – CS459 (Information Security), Summer 2025 & Fall 2025 under Prof. Sajad Meisami",
      "Teaching Assistant – CS331 (Data Structures & Algorithms), Spring 2025 under Prof. Xialang Wang",
    ],
  },
  {
    degree: "Bachelor of Engineering in Information Science and Engineering",
    institution: "JSS Academy of Technical Education, Bangalore, India",
    period: "Aug 2020 – May 2024",
    gpa: "Graduated with Distinction",
    ta: [],
  },
];

export const EducationSection = () => {
  return (
    <section id="education" className="min-h-screen py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Education
          </h2>
          <p className="text-lg text-muted-foreground">
            Academic excellence and teaching experience
          </p>
        </div>

        <div className="space-y-10">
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
                  <h3 className="text-2xl font-bold mb-1">{edu.degree}</h3>
                  <p className="text-blue-accent font-semibold mb-1">
                    {edu.institution}
                  </p>
                  <div className="flex items-center gap-1 text-muted-foreground mb-3">
                    <Calendar className="h-4 w-4" />
                    <span>{edu.period}</span>
                  </div>

                  <p className="text-lg font-semibold mb-2">{edu.gpa}</p>

                  <div className="space-y-2">
                    {edu.ta.map((item, i) => (
                      <p
                        key={i}
                        className="px-4 py-2 bg-blue-accent/10 border border-blue-accent rounded-lg text-sm font-medium hover:scale-[1.02] transition-transform"
                      >
                        {item}
                      </p>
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
