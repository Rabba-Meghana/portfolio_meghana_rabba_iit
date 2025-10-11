import { Progress } from "@/components/ui/progress";

const skills = [
  { name: "React/Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "Tailwind CSS", level: 92, category: "Frontend" },
  { name: "Node.js", level: 88, category: "Backend" },
  { name: "Python", level: 85, category: "Backend" },
  { name: "PostgreSQL", level: 87, category: "Backend" },
  { name: "AWS/Cloud", level: 83, category: "DevOps" },
  { name: "Docker", level: 80, category: "DevOps" },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="min-h-screen py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Technical Skills
          </h2>
          <p className="text-lg text-muted-foreground">
            Expertise across the full development stack
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div 
              key={skill.name} 
              className="metallic-card rounded-xl p-6 hover:scale-105 transition-transform duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex justify-between items-center mb-3">
                <div>
                  <h3 className="text-lg font-semibold">{skill.name}</h3>
                  <span className="text-sm text-green-accent">{skill.category}</span>
                </div>
                <span className="text-2xl font-bold text-green-accent">{skill.level}%</span>
              </div>
              <Progress 
                value={skill.level} 
                className="h-3 bg-muted"
              />
            </div>
          ))}
        </div>

        {/* Skill Categories Chart */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="metallic-card rounded-xl p-8 text-center hover:green-glow transition-all duration-300">
            <div className="text-5xl font-bold text-green-accent mb-2">92%</div>
            <div className="text-lg font-semibold mb-1">Frontend</div>
            <div className="text-sm text-muted-foreground">Average Proficiency</div>
          </div>
          <div className="metallic-card rounded-xl p-8 text-center hover:green-glow transition-all duration-300">
            <div className="text-5xl font-bold text-green-accent mb-2">87%</div>
            <div className="text-lg font-semibold mb-1">Backend</div>
            <div className="text-sm text-muted-foreground">Average Proficiency</div>
          </div>
          <div className="metallic-card rounded-xl p-8 text-center hover:green-glow transition-all duration-300">
            <div className="text-5xl font-bold text-green-accent mb-2">82%</div>
            <div className="text-lg font-semibold mb-1">DevOps</div>
            <div className="text-sm text-muted-foreground">Average Proficiency</div>
          </div>
        </div>
      </div>
    </section>
  );
};
