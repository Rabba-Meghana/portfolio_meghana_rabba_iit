"use client";

import { useState } from "react";
import { Github, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Road Damage Detection using YOLOv7",
    image: "/roada.jpeg",
    technologies: [
      "Python",
      "YOLOv7",
      "OpenCV",
      "TensorFlow",
      "PyTorch",
      "Google Colab",
    ],
    githubUrl: "https://github.com/Rabba-Meghana/Road-Damage-Detection",
    description: `An AI-driven project that detects road surface damage using YOLOv7 with OpenCV preprocessing and TensorFlow training. 
    Features include dataset annotation, real-time inference, bounding-box overlays, and model optimization for mAP performance.`,
  },
  {
    title: "Pi-Crop – Smart Agriculture using Raspberry Pi",
    image: "crop.jpeg",
    technologies: [
      "TensorFlow Lite",
      "Raspberry Pi",
      "Python",
      "IoT Sensors",
      "MQTT",
      "Flask",
    ],
    githubUrl: "https://github.com/Rabba-Meghana/Pi-crop",
    description: `An edge AI system using Raspberry Pi and TensorFlow Lite for soil analysis and smart irrigation. 
    Integrated IoT sensors and MQTT-based live data streaming with Flask dashboard for farm analytics.`,
  },
  {
    title: "GenAI – AI Content Generator",
    image: "/ai.jpeg",
    technologies: [
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "OpenAI API",
      "Hugging Face",
    ],
    githubUrl: "https://github.com/Rabba-Meghana/genai",
    description: `A generative AI SaaS app that crafts blogs, captions, and ad copy using OpenAI and Hugging Face models. 
    Built with Next.js, Tailwind, and deployed on Vercel with token-efficient prompt handling.`,
  },
  {
    title: "Real Estate Listing & Recommendation App",
    image: "/home.jpeg",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Google Maps API",
    ],
    githubUrl: "https://github.com/Rabba-Meghana/Real-estate-app",
    description: `A full-stack real-estate web app that recommends properties based on user preferences using cosine-similarity. 
    Includes JWT authentication, Google Maps integration, and an interactive React dashboard.`,
  },
];

export const ProjectsSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="projects" className="min-h-screen py-20 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 metallic-text">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground">
            A showcase of AI, IoT, and full-stack innovation
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="metallic-card rounded-xl overflow-hidden hover-glow hover-lift transition-all duration-500"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image with dropdown */}
              <div
                className="relative cursor-pointer overflow-hidden group"
                onClick={() => toggle(index)}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ChevronDown
                    className={cn(
                      "h-10 w-10 text-blue-accent transition-transform",
                      openIndex === index && "rotate-180"
                    )}
                  />
                </div>
              </div>

              {/* Dropdown Info */}
              <div
                className={cn(
                  "overflow-hidden transition-all duration-500 bg-blue-accent/5 p-4 text-sm text-foreground/80",
                  openIndex === index ? "max-h-[300px]" : "max-h-0"
                )}
              >
                {project.description}
              </div>

              {/* Title + Tech + GitHub */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-blue-accent/20 border border-blue-accent rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="border-blue-accent hover:scale-105 transition-transform"
                >
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    GitHub Repository
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
