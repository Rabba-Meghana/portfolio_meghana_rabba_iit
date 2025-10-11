"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    avg: 93,
    color: "text-blue-accent",
    skills: [
      { name: "TensorFlow", level: 94 },
      { name: "PyTorch", level: 92 },
      { name: "YOLOv7 / Computer Vision", level: 91 },
      { name: "Scikit-learn", level: 89 },
      { name: "XGBoost / CatBoost", level: 87 },
      { name: "LangChain / LLMs", level: 85 },
      { name: "MLOps / Model Deployment", level: 83 },
      { name: "Edge AI (Raspberry Pi)", level: 81 },
    ],
  },
  {
    title: "Frontend Development",
    avg: 91,
    color: "text-blue-accent",
    skills: [
      { name: "React.js / Next.js", level: 95 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML / CSS / JS", level: 94 },
      { name: "Framer Motion / Animations", level: 87 },
      { name: "Figma to Code", level: 85 },
      { name: "Flutter / Dart", level: 88 },
    ],
  },
  {
    title: "Backend & Databases",
    avg: 89,
    color: "text-blue-accent",
    skills: [
      { name: "Spring Boot / Java", level: 91 },
      { name: "Node.js / Express", level: 88 },
      { name: "Python / Flask", level: 86 },
      { name: "PostgreSQL", level: 88 },
      { name: "MongoDB", level: 84 },
      { name: "RESTful APIs", level: 90 },
      { name: "GraphQL (basic)", level: 75 },
    ],
  },
  {
    title: "Cloud & DevOps",
    avg: 87,
    color: "text-blue-accent",
    skills: [
      { name: "AWS / Lambda / S3", level: 89 },
      { name: "Google Cloud / Vertex AI", level: 87 },
      { name: "Docker / Kubernetes", level: 85 },
      { name: "CI/CD Pipelines (GitHub Actions)", level: 84 },
      { name: "Linux / Bash", level: 83 },
      { name: "Nginx / Reverse Proxy", level: 82 },
    ],
  },
  {
    title: "Tools & Frameworks",
    avg: 86,
    color: "text-blue-accent",
    skills: [
      { name: "Git / GitHub", level: 93 },
      { name: "Postman / API Testing", level: 90 },
      { name: "VSCode / IntelliJ", level: 88 },
      { name: "Jupyter / Colab", level: 92 },
      { name: "Notion / Trello / Slack", level: 86 },
      { name: "Figma / Canva", level: 84 },
    ],
  },
];

export const SkillsSection = () => {
  const [openCategory, setOpenCategory] = useState<number | null>(null);

  const toggleCategory = (index: number) => {
    setOpenCategory(openCategory === index ? null : index);
  };

  return (
    <section id="skills" className="min-h-screen py-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Technical Skills
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore the layers of my expertise
          </p>
        </div>

        {/* Category Accordions */}
        <div className="space-y-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="metallic-card rounded-xl p-6 transition-all duration-300 hover-glow"
            >
              <button
                onClick={() => toggleCategory(index)}
                className="w-full flex justify-between items-center"
              >
                <div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    Average Proficiency:{" "}
                    <span className={category.color}>{category.avg}%</span>
                  </p>
                </div>
                <ChevronDown
                  className={cn(
                    "h-6 w-6 text-blue-accent transition-transform",
                    openCategory === index && "rotate-180"
                  )}
                />
              </button>

              {/* Expanded Skill List */}
              <div
                className={cn(
                  "overflow-hidden transition-all duration-500",
                  openCategory === index ? "max-h-[1000px] mt-6" : "max-h-0"
                )}
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 rounded-lg bg-background/60 border border-border/40 hover:shadow-md transition-all"
                    >
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                        <span className="text-sm text-blue-accent">
                          {skill.level}%
                        </span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
